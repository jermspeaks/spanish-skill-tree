# Initial Build Plan

Phased plan for v1. Each phase ends with something deployed and usable. Estimate in days of evenings, not sprints.

Status: **v1 complete (Phases 0–8 done), deployed.** Phase 8 shipped the stats dashboard (streak, due forecast, dictionary growth, per-branch mastery, most/least-used words) and PWA installability (manifest, icons, service worker, mobile meta). Phases 6–7 shipped reading/writing exercises from the known dictionary. Post-v1 additions: rule-drill practice, conjugation practice across **17 tenses** (simple six + imperfect subjunctive, imperatives incl. affirmative reflexives with attached-pronoun accents, perfects with participles, progressives — each gated on its real concept node; tense picker for focused rounds), the vocabulary builder (first-FSRS-review flow, words grouped by introducing concept), and graded readers (2026-12) with layered word lookup (own dictionary → Wiktionary gloss+gender → Workers AI) and tap-for-sentence translation (Workers AI m2m100, revealed only when asked). **Home (#/) is the major page** (next ≤5 lessons + completed history + mistakes-to-fix); the star path is a minor page at #/map. Rule practice serves only drills whose lessons are all mastered. Lessons end in **authored exercise practice** (typed cards, one at a time, per-scenario families; missed items return as fresh variations via the mistake bank — see `docs/content-plan.md`, "Practice & mastery"). Content pipeline: **complete** — all 132 concepts authored (A1→C2, both *Gramática de uso* books), the full Madrigal harvest curated, and the six graded-reader bundles extracted, for 1,175 seed vocab and 566 tagged reading sentences (see `docs/content-sources.md`). Deployed at spanish.05152024.xyz. Light mode (2026-12): design-token
layer in `src/client/index.css` (the only raw colors in the app), both
palettes, `data-theme` switching + nav toggle — see `docs/discovery.md`.

## Phase 0 — Scaffold & deploy pipeline (0.5 day)
- Vite + React + TS scaffold with `@cloudflare/vite-plugin`, Hono server in `src/server`, empty SPA shell.
- `wrangler.jsonc` with D1 binding; create the D1 database.
- Deploy to Workers; wire custom domain `spanish.05152024.xyz`.
- **Done when:** the app is reachable at the domain (behind Access) and `/api/health` returns ok.

## Phase 1 — Zero Trust auth middleware (0.5 day)
- Access JWT validation middleware on the Hono app (team domain + AUD via env vars).
- Local dev mode: `--x-remote-bindings` or a dev-only signed mock identity (documented in `docs/development.md`), never enabled in production.
- **Done when:** the browser session shows your email; curl without a service token gets 401.

## Phase 2 — Data model + content pipeline (1 day)
- D1 migrations for all tables (see `docs/architecture.md`).
- `content/` skeleton: `graph.ts` with the **foundations branch only** (first ~6 concepts), zod schemas, `content:check` + `content:sync` scripts.
- Seed initial vocabulary (~150 words across first themes).
- **Done when:** `content:sync` round-trips; `/api/graph` returns nodes/edges with statuses.

## Phase 3 — Star path UI (1.5 days)
- Zoomable concept map (pan/zoom canvas; React + SVG initially — no heavy graph lib unless needed).
- Node states: locked / available / in-progress / mastered, with mastery ring.
- Click → lesson page (markdown body, examples, vocab list).
- "Suggested next" panel: available checkpoints + due reviews.
- **Done when:** you can open the app, see the map, open a lesson.

## Phase 4 — Dictionary + FSRS reviews (1.5 days)
- Dictionary CRUD UI (add word with translation, POS, example, tags).
- `ts-fsrs` integration; review screen (card flip, grade 1–4); due queue for today.
- Word proficiency display: state, stability, lapses, uses_count.
- **Done when:** completing a lesson introduces its vocab, and daily reviews schedule correctly.

## Phase 5 — Lesson completion + checkpoints (1 day)
- Checkpoint generation per concept (from lesson examples + its vocab + sentence bank).
- Mastery gating: score ≥ 0.8 → dependents unlock; mastery ring updates.
- **Done when:** the graph actually progresses — the reason this app exists.

## Phase 6 — Reading exercises (1.5 days)
- Sentence bank seeded (~200 tagged sentences matched to known vocab).
- Generator: filter by known vocab + mastered concepts, sprinkle ≤1 unknown glossed word, spaced across due-soon words to reinforce.
- Reading surface: tap-to-gloss, "I knew it" / "add to dictionary" on unknown words.
- **Done when:** a reading session only ever shows words you've met (or glossed).
- **Shipped (2026-12):** 180-sentence bank across all 21 concepts; pure generator in `src/server/reading.ts`; `GET /api/reading/session` + `POST /api/reading/complete` in `src/server/routes/reading.ts`; `#/reading` surface in `src/client/features/reading/`. Unknown glosses come from dictionary rows (all bank vocab is seed-synced), so "add to dictionary" only applies to genuinely unlisted words; "I knew it" seeds or grades the word's FSRS card so it counts as known next session.
- **Graded readers (2026-12, post-v1):** `#/reading` became a hub — "drill" (this sentence practice) and "readers". The 26 Paco Ardit novellas are served as static assets (`public/readers/{id}.json`, client-fetched) with server-side coverage fitting (`src/server/readers.ts`, pure + tested; story meta + token frequencies generated by `npm run build:readers` into `src/server/readers-data.generated.ts`). The reader view (`ReaderView.tsx`) does tap-to-gloss — lemmas resolved against the live dictionary via the conjugation engine + suppletive/alias maps — inline add-word (typed translation, `tags: ["reading"]`, fresh FSRS card), and forward-only chapter progress (migration 0006). Coverage is a soft signal, never a lock (user decision).

## Phase 7 — Writing exercises (1.5 days)
- Translation and guided-production prompts from lesson content.
- Grading: word-level diff vs reference answer + accept/edit; correct usage increments `uses_count`.
- "I wanted to say X" → inline add-word flow.
- **Done when:** a writing session can move words up the proficiency scale.
- **Shipped (2026-12):** pure generator + graders in `src/server/writing.ts`; `GET /api/writing/session`, `POST /api/writing/check` (word-level LCS diff from `grade.ts`), `POST /api/writing/complete` (authoritative re-grade, attempt recording, `uses_count` bumps — produce items when the target word is used, translate items for any known term appearing in a credited answer) in `src/server/routes/writing.ts`; `#/writing` surface in `src/client/features/writing/` with check → diff → accept/edit and the inline add-word flow.

## Phase 8 — Stats & polish (1 day)
- Dashboard: streak, due forecast, dictionary growth, per-branch mastery, most/least-used words.
- PWA manifest + mobile-friendly layout (reviews on phone matter).
- **Done when:** v1 complete; deploy; start actually learning.
- **Shipped (2026-12):** pure streak/forecast helpers in `src/server/stats.ts`; `GET /api/stats`; `#/stats` dashboard in `src/client/features/stats/`; PWA manifest + rasterized star-path icons + cache-less passthrough service worker + `viewport-fit=cover` / theme-color / apple meta.

## Explicit non-goals for v1
- Speaking/listening/TTS, LLM grading or passage generation, multi-user anything, Anki import/export (follow-up doc), gamification beyond streak.

## What we deliberately skip and why
- **No auth system of our own** — Access is the auth.
- **No CMS/admin UI for content** — git + sync script is the authoring UX.
- **No server-side rendering** — the app is for one logged-in person; SPA is fine.
