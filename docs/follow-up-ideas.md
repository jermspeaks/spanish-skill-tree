# Follow-up Ideas — ranked backlog

Re-ranked 2026-12 after the exercise system went complete (132/132
concepts). The top of **Next up** is what we build when we ask "what's
next". Design constraints for picked-up items live in `docs/discovery.md`
(light mode) and `docs/content-sources.md` (content pipeline). Ranking
weighs: daily learner value × effort × compounding; items that are
already realizable with existing primitives beat items needing new
pipelines.

## Next up (in order)

1. ~~**Light mode** (requested 2026-12)~~ **Shipped 2026-12:** token
   layer in `src/client/index.css` (the only file with raw colors —
   both palettes live there), `data-theme` switching resolved before
   first paint, nav toggle, theme-aware star map. Design notes:
   `docs/discovery.md`.

2. **Production ladder → proficiency tiers** — the core product
   promise's next step: moving a word from *learned* to *owned* through
   varied **production**, never recognition. The primitives all exist
   (exercise engine, FSRS, `uses_count`), so this is wiring, not
   invention. Build in order:

   1. **Directional flashcards** — ES→EN (recall meaning) vs EN→ES
      (recall word); only EN→ES counts toward production.
   2. **Type the word in context** — sentence with the target blanked;
      correct accents are the minimum production bar.
   3. **Conjugation drills** — given verb + person + tense, type the
      form; feeds the word and the owning concept's mastery.
   4. **Translation ladder** — EN→ES sentences needing one specific new
      word plus only known grammar; the most direct `uses_count` signal.
   5. **Sentence building** (later) — compose from 4–6 known words;
      self-checked or LLM-graded.
   6. **Cloze on your own writing** (later) — re-ask sentences you wrote
      with a word blanked; past errors are the best source.
   7. **Word family probes** (later) — for an owned verb, produce a
      related form (noun, another tense).
   8. **Listening dictation** (later, with TTS) — hear it, type it.

   Tier ladder: *new → learned → used (produced correctly ≥1×) → owned
   (≥3× across ≥2 exercise types)*. Owned words leave the easy queues
   but stay in maintenance reviews. Why second: every review session
   gets more effective, and the reading invariant's "known dictionary"
   gets a sharper definition of *known*.

3. ~~**TTS listening pass**~~ **Shipped 2026-12, via Phonon on-device**
   — instead of Workers AI, the app uses **Phonon 40m-es**
   (gradium): 40M-param Spanish TTS running in the browser (WASM CPU
   worker, no server calls). The ~75 MB model is re-hosted in R2
   (`spanish-star-path-models`, gated on HF — re-hosting is the
   documented path under its CC BY-NC licence) and streamed same-origin
   via `/models/*` behind Access. Play buttons (🔊) on lesson examples,
   vocab terms, the review card's Spanish side, reader sentences, and
   gloss cards; first use downloads once into the browser Cache API,
   then it works offline. Measured on the user's Mac: 4.3 s of audio in
   ~1.2 s CPU incl. model load; blog's sustained figure ~35× real-time.
   The same package bundles **GraphonSTT** (on-device speech-to-text) —
   the dictation exercise type (production ladder #8) is now unlocked.

## Bigger bets (after the above)

4. **Content that compounds** — three related ways to grow the bank
   from your own dictionary, roughly in order:
   - **Recap-regen agent / LLM exercise generation** — recurring agent
     job that rewrites exercises whose answers sit copyable in the
     lesson above them (older vocab-recall items read answers off the
     lesson's vocab table; translation items off the lesson's examples).
     Fresh prompts built from the same concept's patterns, same quality
     gates (`requiresVocab ⊆ seed`, concepts exist, no carbon copies),
     written into `content/` for review before promotion. Later: an
     on-demand generator writing straight into the review queue.
   - **Readers harvest** — the ~32k Spanish-only sentence candidates
     extracted from the Paco Ardit novellas need translations (author
     or generate) before they can enter the drill bank.
   - **Sentence mining** — import sentences from real content you
     consume; auto-extract unknown words as dictionary candidates,
     attach to graph concepts. Biggest compounding win, biggest
     pipeline. Do last of the three.

5. **LLM writing feedback** — grammar-error annotation on free writing,
   tied back to the owning concept ("this is a preterite/imperfect
   error — revisit node X"). High value once free writing is a daily
   habit; also needs a quality gate so wrong corrections don't teach
   errors.

## Cheap polish (grab whenever in the mood)

- ~~**Nav decluttering**~~ **Shipped 2026-12** (user feedback): the
  daily drivers stay inline (home, dictionary, reading, writing,
  reviews pill, theme) and stats/build/practice/conjugate/star path
  live behind a desktop "more ▾" dropdown that dissolves into the
  mobile hamburger via `display: contents`.
- ~~**Timing on review buttons**~~ **Shipped 2026-12:** the review card
  shows "recalled in N.Ns" on the flip (card shown → revealed). A
  speed signal into grading/statistics is a later step once there's
  history to use.
- ~~**Heat-map star map / streaks-lite**~~ **Replaced & shipped
  2026-12** — user redirected the heat idea: the heat that matters is
  the *daily rhythm*, so stats has a GitHub-style 91-day activity
  calendar (one session of any kind = a lit day, intensity by count)
  and home's subtitle is streak-aware ("🔥 N-day streak" / "do one
  today to keep it"). The time-since-last-use map coloring stays an
  idea.
- **Server-side Wiktionary cache** — *held (2026-12, user call)*; each
  reader lookup re-fetches, a small D1-backed cache is the fix when
  picked back up.
- **Per-group quotas for the builder** — *later (2026-12, user call)*.
- **Keyboard-first review flow** — plan (2026-12, not built yet):
  the review screen is the most-typed surface. Phase 1: number keys
  1–4 grade the revealed card, Space/Enter reveals (already works),
  Esc → home. Phase 2: same on exercise cards (Enter submits, Esc
  reveals the hint) and conjugation. Phase 3: a one-line key legend on
  each surface; no global keymap UI. Guard: keys must never fire while
  a text input is focused.
- **Numbers, dates, weather micro-modules** — small vocab sets that
  unlock real-life sentences early.

## Platform (later)

- **PWA install + offline reviews** — queue review grades locally,
  sync when online.
- **Weekly digest** — Workers cron self-email: words owned, nodes
  mastered, due forecast.
- **Cron maintenance jobs** — recompute graph statuses nightly, decay
  mastery, rebuild due queues.
- **Anki export** — dump dictionary + FSRS state as a safety net;
  session export (JSON) alongside. You own your data.
- **Video ear-training** — clip + transcript, one-tap vocab adds,
  comprehension questions; reuses the mining pipeline.
- **Key phrases & idioms** — phrase bank as first-class dictionary
  entries (idioms, collocations, chunks) with usage notes; practiced
  like vocab.
- **Regional variation module** — Spain (vosotros, vale) vs LatAm;
  curriculum is Spain-lean; a late branch.
- **Multiple content branches/curricula** — the schema supports it;
  the app is really a "star-path learner" engine, Spanish is
  instance #1.

## Deliberately parked

- Voice/speaking exercises (builder) — out until explicitly wanted.
- Multi-user/shared accounts — Access makes this a config change anyway.
- Native mobile apps — PWA should be enough.

## Shipped / closed out (2026-12)

- ~~Conjugation practice~~ — `#/conjugate`, 17 tenses, gated + tense picker.
- ~~Exercise authoring~~ — complete: 132/132 concepts, 548 families,
  1,122 items; mistake bank re-serves misses as fresh variations.
- ~~Reader word lookup / gender~~ — layered lookup (dictionary →
  Wiktionary gloss + gender → Workers AI), `vocabulary.gender`.
- ~~Graded readers~~ — 26 novellas, tap-to-gloss, add-word, chapter
  progress.
- ~~Vocabulary builder~~ — shipped: words grouped by introducing
  concept, first-FSRS-review intake flow.
- ~~Dashboard home~~ — shipped: `#/` is the daily planner (next ≤5
  lessons, reviews, mistakes row); map at `#/map`.
- ~~Past subjunctive, reported speech, si-clauses~~ — no longer "v1
  stops short": the graph reaches C2 and all three have authored
  concepts + exercises.
