# Discovery — design notes & future surface work

Design detail for backlog items lives here once picked up; the ranked
backlog itself is in `docs/follow-up-ideas.md`. When an item becomes the
next thing to build, promote it to its own section in `build-plan.md`
(or `content-plan.md` for content work).

## Light mode (shipped 2026-12)

The app supports both palettes. What shipped, and the standing rules:

- **The token layer exists now.** `src/client/index.css` holds both
  palettes (`:root` dark, `:root[data-theme="light"]` light) and is the
  *only* file allowed to contain raw colors — feature CSS uses
  `var(--token)` exclusively. New colors must be tokens, not literals.
- **Token vocabulary:** surfaces (`--bg`, `--bg-deep`, `--surface`,
  `--surface-2`), lines (`--border`, `--border-subtle`,
  `--border-strong`), text (`--text`, `--text-bright`, `--text-mid`,
  `--text-dim`), brand/states in two roles each (`--accent` vs
  `--accent-text`, same for `--ok/--warn/--bad/--info`) because a gold
  that reads as a button fill is invisible as text on white; plus
  `--on-accent`, chip borders (`--ok-deep` etc.), star-map node tokens,
  and washes (`--overlay`, `--hover-wash`, `--shadow`, glows).
- **Switching:** `data-theme="light"|"dark"` on `<html>`, resolved by a
  tiny inline script in `index.html` before first paint (no flash) —
  stored choice in `localStorage("ssp-theme")`, else the system
  preference (followed live until the user picks a side). Toggle lives
  in the nav (`src/client/theme.ts`); delete the stored key to return
  to system-following.
- **Status colors kept their affordances in light mode:** dim text
  stayed a step darker than background; "mastered" gold became a dark
  gold as text but kept a visible gold as fill/stroke; map node fills
  are per-status tinted light panels.
- `theme-color` metas are media-query split (light/dark); the manifest
  `background_color` is the paper tone, `theme_color` stays dark.
- QA surfaces were exercise cards, reader, conjugation feedback —
  checked via token-role review; flag anything that looks off in use.
