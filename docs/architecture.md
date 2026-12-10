# Architecture

**Spanish Star Path** — a single-user Spanish learning app: a Khan-Academy-style dependency graph of lessons, a spaced-repetition vocabulary dictionary (FSRS), and reading/writing exercises generated from what you actually know.

## Constraints & context

- **One user.** No accounts, no signup, no multi-tenancy. Identity comes from Cloudflare Access; the app trusts it and stores the user id from the Access JWT claim (kept in the data model so nothing breaks if it's ever shared later).
- **Deployed on Cloudflare Workers** at `spanish.05152024.xyz`, protected by **Cloudflare Zero Trust (Access)** in front of the whole app.
- **No Next.js.** Stack is Hono + Vite + React.

## Stack

| Layer | Choice | Why |
| --- | --- | --- |
| Runtime | Cloudflare Workers | Single deploy target; pairs with D1 |
| API/server | Hono | Small, TS-first, runs natively on Workers |
| Frontend | React SPA built with Vite | Proficient-stack; interactive star map needs a real client |
| Build/deploy | `@cloudflare/vite-plugin` + `wrangler` | One Worker serves both static assets and the API — no separate CORS/hosting story |
| Database | Cloudflare D1 (SQLite) | Vocab, FSRS card states, lesson graph, exercise history |
| Scheduling math | `ts-fsrs` | FSRS-4.5+ implementation in TS; runs in the Worker, no external service |
| Text-to-speech | `phonon-tts` (WASM, on-device) + R2 (`MODELS` binding) | Phonon 40m-es speaks Spanish entirely in the browser; model files re-hosted in R2, streamed same-origin via `/models/*` |
| Auth | Cloudflare Access JWT validation | Zero trust enforced at edge + verified in-app (defense in depth) |

## High-level shape

```
Browser (React SPA)
  │  https://spanish.05152024.xyz
  ▼
Cloudflare Access (Zero Trust)  ← blocks everyone but you
  │  Cf-Access-Jwt-Assertion header
  ▼
Worker (Hono)
  ├── GET /*assets → static React app (built by Vite)
  ├── /api/* → JSON API
  │      ├── /vocabulary  (CRUD + review scheduling)
  │      ├── /graph       (concept nodes/edges + progress)
  │      ├── /lessons     (lesson content + completion)
  │      ├── /api/stats     (streak, due forecast, mastery, usage)
  │      │      └── reading/writing generation + grading:
  │      │      ├── /api/reading/session   (reading session generation)
  │      │      ├── /api/reading/complete  (attempt recording + "I knew it")
  │      │      ├── /api/writing/session   (writing prompt generation)
  │      │      ├── /api/writing/check     (single-item grading + word diff)
  │      │      └── /api/writing/complete  (authoritative re-grade + uses_count)
  │      └── /stats       (proficiency, streaks, usage counts)
  ▼
D1 database
```

## Auth model

1. Cloudflare Access is configured for `spanish.05152024.xyz/*` with a policy allowing only your email (One-time PIN by default).
2. Access injects the signed JWT in the `Cf-Access-Jwt-Assertion` header on every request it forwards.
3. The Hono `requireAccess` middleware (`src/server/middleware/access.ts`) verifies it with `hono/jwt`'s `verifyWithJwks`: RS256 against the team's JWKS (`<team>.cloudflareaccess.com/cdn-cgi/access/certs`, edge-cached 1h), issuer locked to `ACCESS_TEAM_DOMAIN` (a Worker var), audience checked against `ACCESS_AUD`, and exposes `user.email` to handlers.
4. We do **not** use the Worker-native `ctx.access`: Workers with Static Assets run behind an internal router Worker that does not forward `ctx.access` to the user Worker, so it is always undefined in production. The JWT header path is the only reliable one. (In local dev, `access.dev` in `wrangler.jsonc` populates `ctx.access`, which the middleware accepts as the dev-only fallback.)
5. No fallback auth path exists in production. Fail closed on missing header, bad issuer, bad signature, or audience mismatch.

## Data model (D1)

```sql
-- Vocabulary: the dictionary you build over time
CREATE TABLE vocabulary (
  id INTEGER PRIMARY KEY,
  term TEXT NOT NULL UNIQUE,          -- Spanish
  translation TEXT NOT NULL,          -- English
  part_of_speech TEXT,                -- noun/verb/adj/phrase/...
  example_sentence TEXT,              -- Spanish example using ONLY simpler vocab ideally
  tags TEXT,                          -- JSON array: ["food","A1"]
  added_at INTEGER NOT NULL
);

-- FSRS state per vocab item (mirrors ts-fsrs Card)
CREATE TABLE vocab_card_state (
  vocab_id INTEGER PRIMARY KEY REFERENCES vocabulary(id),
  due INTEGER NOT NULL,               -- epoch ms
  stability REAL NOT NULL,
  difficulty REAL NOT NULL,
  elapsed_days INTEGER NOT NULL,
  scheduled_days INTEGER NOT NULL,
  reps INTEGER NOT NULL,
  lapses INTEGER NOT NULL,
  state INTEGER NOT NULL,             -- 0 new / 1 learning / 2 review / 3 relearning
  last_review INTEGER,
  uses_count INTEGER DEFAULT 0        -- times used correctly in exercises
);

-- Star path: concepts are nodes, prerequisites are edges
CREATE TABLE concept (
  id TEXT PRIMARY KEY,                -- slug, e.g. "present-tense-ar"
  title TEXT NOT NULL,
  summary TEXT NOT NULL,
  kind TEXT NOT NULL,                 -- conjugation/grammar/vocab-theme/idiom
  content TEXT NOT NULL,              -- markdown lesson body (or ref into content bundle)
  sort_key INTEGER NOT NULL
);

CREATE TABLE concept_edge (
  from_concept TEXT REFERENCES concept(id),  -- prerequisite
  to_concept TEXT REFERENCES concept(id),
  PRIMARY KEY (from_concept, to_concept)
);

CREATE TABLE concept_progress (
  concept_id TEXT PRIMARY KEY REFERENCES concept(id),
  status TEXT NOT NULL,               -- locked | available | in_progress | mastered
  mastery REAL DEFAULT 0,             -- 0..1, from checkpoint exercise scores
  completed_at INTEGER
);

-- Exercise history (both directions)
CREATE TABLE exercise_attempt (
  id INTEGER PRIMARY KEY,
  kind TEXT NOT NULL,                 -- reading | writing | review | checkpoint
  concept_id TEXT,                    -- nullable, for checkpoint exercises
  payload TEXT NOT NULL,              -- JSON: the exercise itself
  response TEXT,                      -- JSON: what you answered
  score REAL,                         -- 0..1
  created_at INTEGER NOT NULL
);
```

Content (lessons, graph edges, seed vocabulary, sentence bank) lives **in the repo** under `content/` as typed TS/JSON, is validated with zod, and is **synced into D1 by a script** (`npm run content:sync`). Rationale: content is versioned, reviewable, and re-seedable; D1 stays the store for *state* only.

## The star path (concept graph)

- A directed acyclic graph, rendered as a zoomable map (Khan-style: nodes with mastery states, edges showing what unlocks what).
- Statuses are computed: a concept is `available` when all its prerequisites are `mastered`.
- Each concept has a **checkpoint exercise** (auto-generated from its content + related vocab) that gates mastery. Passing raises `mastery`; spaced checkpoints keep it fresh.
- Initial graph is seeded from `content/graph.ts` — see `docs/content-plan.md`.

## Vocabulary & FSRS

- Scheduling uses `ts-fsrs`: each vocab item has a card; `POST /api/vocabulary/review` submits a grade (again/hard/good/easy), the Worker computes the next state and due date and persists it.
- "Proficiency" surfaced in UI = card state + stability + lapses + `uses_count` (how often you've *used* the word correctly in exercises, not just reviewed it — this is the anti-Duolingo signal).
- A background "due queue" powers the daily review screen.

## Reading exercises from your known dictionary

- A curated **sentence bank** in `content/sentences.ts`: each sentence is tagged with the vocab items and grammar concepts it requires.
- The generator (`src/server/reading.ts`, pure + unit-tested) serves sentences where every required vocab item is in a review-or-better state and every required concept is mastered → then picks sentences with a small "next target" sprinkled in (comprehensible input +1).
- Session ordering reinforces due-soon words (48h window) and interleaves stretch sentences into due-soon-heavy pools; selection is deterministic within a session.
- Unkown-but-inferable words are allowed at a low ratio and get a tap-to-reveal gloss; the server resolves the inflected token in the sentence text (`findGlossWord`) so the client can underline it. Since all bank vocab is seed-synced into the dictionary, glosses come from dictionary rows; "I knew it" on a gloss seeds or grades the word's FSRS card so it counts as known from the next session.
- `GET /api/reading/session` builds a session; `POST /api/reading/complete` records one `exercise_attempt` (kind `reading`, score = understood fraction) and applies the "I knew it" actions.
- No LLM required for v1 (deterministic, free, fast). LLM-generated passages are a follow-up idea.

## Writing exercises

- Prompts are generated from mastered concepts + known vocab (`src/server/writing.ts`, pure + unit-tested): EN → ES translation from mastered lessons' examples, and guided production ("write a sentence using X") from review-or-better vocab's example sentences, due-soon words first.
- Grading in v1 is self-assisted with server-authoritative scoring: `POST /api/writing/check` re-derives the reference from the item id (`example:<conceptId>:<i>` / `produce:<vocabId>`) and returns a word-level LCS diff (`wordDiff` in `grade.ts`); the writer accepts their own valid variant or edits and re-checks. `POST /api/writing/complete` re-grades everything, records one `exercise_attempt` (kind `writing`), and bumps `uses_count` — for produce items when the target word was used, for translate items for any known term in a credited answer.
- Words you *want* to use but don't know can be added to the dictionary from the writing surface ("I wanted to say…").
- LLM feedback is a follow-up (kept out of v1 to avoid a dependency and cost).

## Repo layout

```
spanish-star-path/
├── AGENTS.md
├── docs/                    # this documentation
├── content/                 # lessons, graph, vocab seeds, sentence bank (zod-validated)
├── src/
│   ├── server/              # Hono app, middleware, routes, fsrs service, content sync
│   └── client/              # React SPA (star map, reviews, exercises, dictionary)
├── migrations/              # D1 SQL migrations
├── scripts/                 # content sync, seed, deploy helpers
├── wrangler.jsonc
└── vite.config.ts
```

## Deployment

- `wrangler deploy` (via `npm run deploy`) pushes the Worker with static assets.
- D1 migrations: `wrangler d1 migrations apply spanish-db --remote`.
- Config: D1 binding + `ACCESS_AUD` var + custom-domain route (`spanish.05152024.xyz`) live in `wrangler.jsonc`; `workers_dev: false` disables the workers.dev bypass so Access is the only door.
- Zero Trust means the app itself is only reachable by you; standard header/CSP hygiene still recommended.
