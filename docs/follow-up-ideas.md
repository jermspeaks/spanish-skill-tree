# Follow-up Ideas

Backlog of things to explore after v1. Not commitments. Roughly ordered by expected value.

## Learning & content

- **Sentence mining.** Import sentences from real content you consume (shows, articles, podcasts); auto-extract unknown words as dictionary candidates; attach them to the graph via the concepts they exercise. Big compounding win.
- **Listening passively first.** TTS (Cloudflare Workers AI or a hosted voice) over reading passages and reviews — recognition-first, production stays text. You said no speaking *builder*; hearing the language is different and cheap to add.
- **LLM exercise generation.** Generate reading passages and writing prompts from your exact dictionary snapshot (with quality gates: vocabulary-coverage validator like the sentence bank uses). Would replace/augment the static sentence bank.
- **LLM writing feedback.** Grammar-error annotation on free writing, tied back to the concept that owns the rule ("this is a preterite/imperfect error — revisit node X").
- **Dictation & cloze.** Audio → typed answer; cloze deletions from your own past writing (spaced "rewrite your own sentence correctly").
- **Regional variation module.** Spain (vosotros, vale) vs LatAm; currently Spain-lean curriculum — make it a late branch.
- **Past subjunctive, reported speech, si-clauses** — the advanced morphology nodes the v1 graph deliberately stops short of.
- **Numbers, dates, weather micro-modules** — quick wins that unlock real-life sentences early.

## Mechanics & motivation

- **Knowledge graph as heat map.** Color nodes by *time since last use* — the star map doubles as your forgetting curve.
- **Uses-based proficiency tiers.** Promote a word to "owned" only after N correct productions across different exercise types, not just reviews.
- **Streaks-lite.** Single streak counter + daily goal (reviews + one exercise), no Duolingo-style manipulation.
- **Weekly digest.** Self-emailed (or cron-generated) summary: words owned, nodes mastered, due forecast. Via a Workers cron trigger.
- **Anki export/import.** Dump your dictionary + FSRS state into Anki format as a safety net; possibly import existing decks.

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
