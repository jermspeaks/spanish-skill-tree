# Follow-up Ideas

Backlog of things to explore after v1. Not commitments. Roughly ordered by expected value.

## Proficiency practice ideas (how to move a word to "owned")

The dictionary's `uses_count` should rise only through varied *production*, not recognition. Ideas to rotate as exercise types:

1. **Directional flashcards** — ES→EN (recall meaning) vs EN→ES (recall word); only EN→ES counts toward production.
2. **Type the word in context** — show a sentence with the target word blanked; typing it (with correct accents) is the minimum production bar.
3. **Conjugation drills** — given a verb + person + tense, type the form; feeds both the word and the owning concept's mastery.
4. **Sentence building** — given 4–6 known words, compose a grammatical sentence; self-checked against reference or (later) LLM feedback.
5. **Translation ladder** — EN→ES sentences that require one specific new word plus only known grammar; direct uses_count signal.
6. **Cloze on your own writing** — occasionally re-ask sentences you wrote in the free-writing surface, with a word blanked (your past errors are the best source).
7. **Word family probes** — for a verb you "own", ask for a related form (noun, another tense) to test generalization.
8. **Listening-first variants** (later, with TTS) — hear the word, type it (dictation); hearing feeds recognition, typing feeds production.

Proficiency tier proposal: *new → learned (review state) → used (produced correctly ≥1×) → owned (produced correctly ≥3× across ≥2 exercise types)*. "Owned" words stop appearing in easy queues but stay in periodic maintenance reviews.


## Learning & content

- **Sentence mining.** Import sentences from real content you consume (shows, articles, podcasts); auto-extract unknown words as dictionary candidates; attach them to the graph via the concepts they exercise. Big compounding win.
- **Listening passively first.** TTS (Cloudflare Workers AI or a hosted voice) over reading passages and reviews — recognition-first, production stays text. You said no speaking *builder*; hearing the language is different and cheap to add.
- **LLM exercise generation.** Use AI to generate more exercises from your exact dictionary snapshot: new sentence-bank entries (reading), fresh EN→ES prompts and guided-production targets (writing), extra checkpoint items, and eventually whole micro-passages at the reading ladder's next rung. Quality gate everything: same validators as the static bank (vocabulary-coverage, requiresVocab ⊆ seed, concepts exist), so generated content can't weaken the known-dictionary invariant. Ship it as (a) an occasional agent/MCP job that authors candidates into `content/` for manual review, and later (b) an on-demand generator that writes straight into a review queue. Would replace/augment the static sentence bank.
- **LLM writing feedback.** Grammar-error annotation on free writing, tied back to the concept that owns the rule ("this is a preterite/imperfect error — revisit node X").
- **Dictation & cloze.** Audio → typed answer; cloze deletions from your own past writing (spaced "rewrite your own sentence correctly").
- **Regional variation module.** Spain (vosotros, vale) vs LatAm; currently Spain-lean curriculum — make it a late branch.
- **Past subjunctive, reported speech, si-clauses** — the advanced morphology nodes the v1 graph deliberately stops short of.
- **Numbers, dates, weather micro-modules** — quick wins that unlock real-life sentences early.

## Mechanics & motivation

- **Vocabulary builder (Anki-style daily intake).** A dedicated flow that introduces ~30 new words a day (from the dictionary's unlearned pool, themed sets, or harvested from reading/writing), separate from the FSRS review queue: preview word → meaning → first examples, then the words enter FSRS tomorrow. The dictionary is already FSRS-ready; this is the intake surface it lacks.
- **Timing on the review buttons.** Show how long the answer took on the flip (and optionally per grade), feeding a speed signal into grading suggestions or stats — Anki shows card time; cheap and useful.
- **Knowledge graph as heat map.** Color nodes by *time since last use* — the star map doubles as your forgetting curve.
- **Uses-based proficiency tiers.** Promote a word to "owned" only after N correct productions across different exercise types, not just reviews.
- **Streaks-lite.** Single streak counter + daily goal (reviews + one exercise), no Duolingo-style manipulation.
- **Weekly digest.** Self-emailed (or cron-generated) summary: words owned, nodes mastered, due forecast. Via a Workers cron trigger.
- **Anki export/import.** Dump your dictionary + FSRS state into Anki format as a safety net; possibly import existing decks.

## Exercises backlog (brainstorm)

- ~~**Conjugation practice.**~~ **Shipped 2026-12:** `#/conjugate` with 17 tenses (simple six, imperfect subjunctive with both variants accepted, imperative + negative incl. affirmative reflexives with attached-pronoun accent rules, four perfects, two progressives), gated by mastered concepts and learned verbs, with a tense picker (persisted; "mix all" default). Deliberate exclusion: future subjunctive (archaic).

- **Author lesson exercises for the remaining concepts.** The exercise-family system (content/exercises.ts — one family per scenario, base + variations, no lesson-example copies, mistake bank re-serves variations) is the lesson-completion flow. Authored coverage: **86/132 concepts** (2026-12) — batch 1 covered the learner's band + A2/B1 morphology; batch 2 the full B2 band (por-vs-para, object pronouns, adverbs, connectors, verb-prepositions, infinitive/gerund/participle, pluscuamperfecto, relative clauses, commands family, reported speech, subordinate clauses, impersonal); batch 3 the subjunctive system + conditionals + vos + noun comparisons. **Remaining 46 — all C1:** c1-article-uses through c1-reported-speech. Many are "values"-style review lessons of earlier concepts; authoring can lean on the base bands. The Gramática C1–C2 extractions in content/extracted/ are the reference.

- ~~**Reader word lookup / gender.**~~ **Shipped 2026-12:** the reader's add-word flow runs a layered lookup (own dictionary with el/la probes → Wiktionary glosses + `sustantivo femenino/masculino` gender → Workers AI m2m100 fallback); suggestions prefill as chips, POS select + el/la toggle save gender (`vocabulary.gender`, migration 0007; seed nouns derive it from their article). Gloss cards + dictionary show gender. Open: no server-side lookup cache (each lookup re-fetches Wiktionary); machine-translation quality is m2m100-1.2b grade — passable, not native.
- ~~**Graded readers.**~~ **Shipped 2026-12:** library + in-app chapter reader over the 26 Paco Ardit novellas, coverage-fit signal, tap-to-gloss, inline add-word, per-chapter progress. Deferred parts: linking readers to the grammar lessons they exercise, and harvesting the ~32k Spanish-only sentence candidates into the drill bank (still needs translations — author or generate).
- **Video ear-training.** Watch a clip with a transcript; unknown key words get one-tap added to vocab; after, comprehension questions. Transcript → vocab pipeline could reuse the sentence-mining idea.
- **Key phrases & idioms.** A phrase bank (idioms, collocations, conversational chunks) as first-class dictionary entries with usage notes; practice via fill-in and translation like vocab.
- **Open question — what other exercise types?** Cloze/dictation, listening-first flashcards, sentence rebuilding, error correction (spot the mistake in a generated sentence), dialogue completion. Worth a pass over the follow-up doc when adding any new surface.

## Home & navigation ideas

- **Dashboard home.** The home page becomes a dashboard: today's suggested next lesson, due reviews, reading/writing suggestion, streak — and the star path gets its own full-height page (`#/map`). The map is beautiful but eats the whole screen; daily planning shouldn't require panning a graph.
- (Nav/dropdown hamburger already shipped.)

## Platform

- **PWA install + offline reviews.** Queue review grades locally, sync when online.
- **Keyboard-first review flow.** vim-style grading keys; the review screen is the most-used surface.
- **Multiple content branches/curricula.** The graph schema supports it; maybe a second language later with the same engine (the app is really a "star-path learner" engine — Spanish is instance #1).
- **Session export.** JSON export of all state; you own your data.
- **Cron-triggered maintenance jobs:** recompute graph statuses nightly, decay mastery, rebuild due queues.

## Deliberately parked

- Voice/speaking exercises (builder) — out until explicitly wanted.
- Multi-user/shared accounts — Access makes this a config change anyway.
- Native mobile apps — PWA should be enough.

## Human ideas

- MCP for agents to continue to make new exercises
- after successful lessons for the day with exercises, spawn an agent for review for creating the next day's review content.
- **Recap-exercise review agent.** Checkpoint and recap answers are visible right above the exercise (vocab recall answers come from the lesson's vocab table; example translations from the lesson's examples), so the learner can copy instead of recall. Idea: a recurring agent job that reviews authored content and regenerates/recap exercises with fresh prompts — new example sentences built from the same concept's patterns, reordered item kinds, added distractor contexts — so the answer isn't sitting above the question. Same quality gates as everything else (requiresVocab ⊆ seed, concepts exist), writing into `content/` for review before promotion. Pairs with the LLM-exercise-generation idea above; could start as a manual agent run after each new tranche, later a scheduled cron.
