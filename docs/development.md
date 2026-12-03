# Development Guide

How we work in this repo. Read `docs/architecture.md` and `docs/content-plan.md` for the what and why; this is the how.

## Setup

```bash
npm install
npm run dev          # vite dev server + workerd (D1 local, miniflare underneath)
```

Local D1 is automatically provisioned by wrangler/vite plugin. Migrations:

```bash
npm run db:migrate:local     # wrangler d1 migrations apply --local
npm run db:migrate:remote    # apply to production D1
```

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Local dev (client + worker, hot reload) |
| `npm run test` | Vitest unit tests |
| `npm run typecheck` | `tsc --noEmit` across server/client/content |
| `npm run content:check` | Validate `content/` (zod + referential integrity) |
| `npm run content:sync` | Push validated content into D1 (local or remote by flag) |
| `npm run deploy` | Build + `wrangler deploy` |

## Local auth

Cloudflare Access doesn't exist in local dev. `src/server/middleware/auth.ts`:

- **Production:** verify `Cf-Access-Jwt-Assertion` (JWKS from team domain, AUD from env). Fail closed.
- **Dev only:** if `NODE_ENV !== "production"` (or a `DEV_AUTH=1` env on local wrangler), accept a fixed mock identity `{ id: "local-user", email: "dev@local" }`. There must be **no code path** where dev auth can run in the deployed Worker — guard by `env.DEV_AUTH` which is never set remotely.

## Project conventions

- **TypeScript everywhere, strict mode.** Shared types in `src/shared/` (API contracts, content schemas).
- **Zod for every boundary:** request bodies, content files, D1 rows. The database is untrusted until parsed.
- **Routes:** one file per resource in `src/server/routes/`, mounted in `src/server/index.ts`.
- **Client:** feature folders under `src/client/features/` (map, lessons, dictionary, review, exercises, stats). Small components; state via lightweight store (zustand) unless something bigger is warranted.
- **Styling:** plain CSS/Tailwind-free v1 — keep dependencies boring. Revisit if UI effort balloons.

## Testing

- Unit-test the FSRS service (state transitions, due-date math) — pure functions, cheap tests.
- Test content validation: the `content:check` pipeline has tests using fixture content (valid + intentionally broken).
- Exercise generators get golden tests: same dictionary state → deterministic sentence selection.
- No E2E framework in v1; Playwright is a follow-up if the app grows.

## Content workflow

1. Edit files under `content/`.
2. `npm run content:check` — must pass.
3. `npm run content:sync -- --local` and eyeball the lesson in the dev app (map + lesson page).
4. Commit content with the code it depends on.

## Deploy checklist

```bash
npm run typecheck && npm run test && npm run content:check
npm run db:migrate:remote
npm run content:sync -- --remote
npm run deploy
```

Then verify in the browser (through Access) and check `wrangler tail` if anything misbehaves.

## Git

- Small commits, imperative messages.
- The repo has no remote CI in v1; the pre-deploy checklist is the CI.
- `AGENTS.md` at root instructs coding agents (including future-you's agents) on these conventions — keep it in sync with this doc.

## Guardrails

- Never add a second auth path or disable JWT verification.
- Never write content into D1 by hand; the sync script is the only writer (schema constraint + audit later if needed).
- Keep the Worker free of runtime LLM/API-key dependencies in v1.
- D1 is single-user: no user-scoped tables beyond the `user_id` column retained from Access claims.
