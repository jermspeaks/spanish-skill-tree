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
  tiny inline script in `index.html` before first paint (no flash). The
  nav toggle cycles **system → light → dark → system**
  (`src/client/theme.ts`): "system" removes the stored
  `localStorage("ssp-theme")` key and follows the OS setting live;
  light/dark pin a side.
- **Status colors kept their affordances in light mode:** dim text
  stayed a step darker than background; "mastered" gold became a dark
  gold as text but kept a visible gold as fill/stroke; map node fills
  are per-status tinted light panels.
- `theme-color` metas are media-query split (light/dark); the manifest
  `background_color` is the paper tone, `theme_color` stays dark.
- QA surfaces were exercise cards, reader, conjugation feedback —
  checked via token-role review; flag anything that looks off in use.

## TTS (Phonon) — integration notes (shipped 2026-12)

- `src/client/tts.ts` is the only place that configures Phonon
  (`phonon-tts` npm): `lang: "es"`, `quant: "q8"`, model files served
  same-origin from `/models/phonon-es/*` (R2 `MODELS` binding → bucket
  `spanish-star-path-models`, files under `phonon-es/`). The route is
  allowlisted in `src/server/routes/models.ts`.
- Voices: `Iker` (catalog voice, the one in Gradium's Spanish samples)
  is the default; the repo's `default-voice.safetensors` is also
  wired. More voices = upload one small `.safetensors` (250 KB each)
  from `gradium/phonon-voices` to R2 + add it to the `voices` map.
- Speed: multi-threaded WASM needs cross-origin isolation (COOP/COEP
  headers). Not enabled yet — single-threaded is already fast for
  sentences. If enabling, remember COEP constrains cross-origin
  subresources (Wiktionary lookups would need CORS opt-in or
  `credentialless`).
- GraphonSTT ships in the same package for a future dictation exercise
  (hear a word/sentence, type it). Its model files would be served the
  same way.
