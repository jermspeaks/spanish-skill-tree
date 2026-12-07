# AGENTS.md

Guidance for AI coding agents working in this repository.

## What this is

**Spanish Star Path** — a single-user Spanish learning app on Cloudflare Workers: a Khan-Academy-style concept graph (star path), an FSRS-based vocabulary dictionary, and reading/writing exercises generated from the user's known dictionary. Protected by Cloudflare Zero Trust (Access); deployed at `spanish.05152024.xyz`.

## Content sources

`content/extracted/` contains structured dissections of two textbooks (produced by a separate agent — do not regenerate or reformat them casually):

- `gramatica-a1b2/` — *Gramática de uso del español A1–B2* (Aragonés & Palencia): 126 units, unit text + page hints
- `gramatica-c1c2/` — same series, C1–C2
- `madrigal/` — *Madrigal's Magic Key to Spanish*: 57 lessons + `vocab-candidates.json`

These are **reference source material** for authoring lessons and vocabulary in `content/` — they are not synced to D1 and are outside the content validation pipeline. When writing or expanding a lesson, check the matching units/lessons here first (see `docs/content-plan.md`).

The extraction pipeline (scripts, commands, draft→live promotion workflow, OCR caveats) is documented in **`docs/content-sources.md`**. `content/drafts/` holds the curated unit→concept map and per-concept lesson drafts; promote drafts into the live graph by hand only. Re-run extraction with `npm run extract:all` (and `npm run extract:c1c2` for the OCR'd C1–C2 volume, `npm run extract:readers` for the graded-reader bundles).

## Read first

- `docs/architecture.md` — stack, data model, auth model. **The data model and auth model are decisions, not suggestions.**
- `docs/content-plan.md` — curriculum structure, star path, authoring format.
- `docs/build-plan.md` — current phase and what "done" means per phase. Check this before large changes.
- `docs/development.md` — commands, conventions, testing, deploy checklist.
- `docs/discovery.md` — requested-but-unscheduled design work (light mode). Read it before restyling anything.
- `docs/follow-up-ideas.md` — parked ideas. Do not implement from this doc unless asked.

## Stack (do not substitute)

- Hono + React SPA via Vite, deployed as one Worker with `@cloudflare/vite-plugin` + wrangler.
- D1 for state; content lives in `content/` (typed, zod-validated) and is synced by script — never hand-edit D1 rows.
- `ts-fsrs` for scheduling.
- TypeScript strict everywhere. No Next.js. No new heavy dependencies without a stated reason.

## Non-negotiables

1. **Auth fail-closed.** The only auth path in production is Access JWT verification. Dev mock identity must be gated on an env var never set remotely.
2. **Single-user.** No accounts, roles, invitations, or rate-limiting for "other users."
3. **Validate every boundary** with zod (API bodies, content files, DB rows).
4. **Exercises must respect the known dictionary.** Reading exercises may only use vocab in a learned state, plus ≤1 glossed unknown. This invariant is the core product promise — never weaken it in code, generators, or tests.
5. **Run before declaring done:** `npm run typecheck`, `npm run test`, `npm run content:check` (when content changed).

## Commands

```bash
npm run dev              # local dev
npm run test             # vitest
npm run typecheck        # tsc --noEmit
npm run content:check    # validate content/
npm run content:sync     # load content into D1 (local by default)
npm run deploy           # build + wrangler deploy (ask before deploying)
```

## Style

- Small modules; routes per resource in `src/server/routes/`; feature folders in `src/client/features/`.
- Prefer boring solutions. This is a personal tool: optimize for maintainability, not scale.
- Update the relevant `docs/*.md` when a decision changes — docs drift is the main risk in an agent-maintained repo.
