# Discovery — design notes & future surface work

Design detail for backlog items lives here once picked up; the ranked
backlog itself is in `docs/follow-up-ideas.md`. When an item becomes the
next thing to build, promote it to its own section in `build-plan.md`
(or `content-plan.md` for content work).

## Light mode (next up — backlog #1)

The app is currently dark-only. Light mode is planned — treat these as
constraints discovered while building dark-only:

- **Every color is a raw hex literal.** There is no token layer: CSS in
  each feature folder hardcodes `#1a1f2c`, `#0b0e14`, `#ffd75e`,
  `#dfe3ec` and friends (builder, conjugate, dictionary, home, lesson,
  map, nav, practice, reading, review, stats, writing). Light mode
  therefore starts with a **token extraction pass**: define CSS custom
  properties (`--bg`, `--surface`, `--border`, `--text`, `--text-dim`,
  `--accent`, `--ok`, `--bad`) on `:root`, swap every literal for a var,
  THEN add a `light` palette. Do not bolt a second stylesheet on top.
- **The star map's glow/color coding carries meaning** (status colors:
  locked/available/in-progress/mastered). Light-mode equivalents need
  the same affordances — dim ≠ invisible; gold "mastered" must stay
  distinct on white.
- **The exercise/gloss cards use color to signal state** (correct/wrong,
  revealed/unrevealed). Same rule as above.
- **The service worker/manifest carry `theme_color` and
  `background_color`** — these need to switch or pick a neutral that
  works for both.
- `prefers-color-scheme` media query is the natural default; a manual
  toggle stored in localStorage can follow.
- QA priority: exercise cards, reader (tap-to-gloss + inline
  translations), and conjugation feedback — the highest-traffic
  surfaces — first.
