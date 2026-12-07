# Content Plan — how we build the Spanish content

This doc defines *what* the lessons are, how they connect (the star path), and the process for authoring content. The app is only as good as the graph.

## Principles

1. **Dependency-first.** Every lesson declares what it requires. If a concept needs another to make sense, that edge exists. No orphan lessons.
2. **One concept per lesson.** Lessons are small ("regular -ar verbs, present tense", not "the present tense"). Small nodes make a legible star map.
3. **Every lesson produces vocabulary.** Each lesson tags the vocab it introduces; that vocab enters the FSRS dictionary automatically when the lesson is completed.
4. **Vocabulary is graded for use, not recognition.** The dictionary tracks whether you can *produce* the word (writing) as well as recognize it (reading).
5. **Idioms are lessons too.** They hang off grammar/vocab nodes they depend on (e.g., "tener idioms" requires "tener" + "idiom patterns").

## Authoring format

Content lives in `content/` as typed, zod-validated TS/JSON, versioned in git:

```
content/
├── graph.ts          # concept nodes + prerequisite edges (single source of truth)
├── lessons/*.ts      # lesson bodies: markdown + examples + vocab
├── exercises.ts      # authored exercise families per concept (see Practice & mastery)
├── vocab/*.ts        # seed vocabulary per theme, with example sentences
└── sentences.ts      # reading sentence bank, tagged with vocab + concepts required
```

Every node/edge/sentence is validated at sync time. Broken references (edge to a missing concept, sentence requiring unknown vocab tag) fail `content:sync` — the content pipeline is strict so the app can be loose.

## The starter star path (v1 curriculum)

Three branches, converging: **morphology (conjugation)**, **syntax/grammar**, and **lexis (vocab themes + idioms)**.

### Branch 1 — Foundations
| Concept | Requires | Introduces |
| --- | --- | --- |
| Pronunciation & stress rules | — | alphabet, vowel purity, stress/accent marks |
| Cognates & gender guesswork | pronunciation | ~40 starter nouns |
| Articles & gender agreement | cognates | el/la/un/una; pluralization |
| Subject pronouns & ser | articles | ser conjugation, basic copula sentences |
| Estar vs ser | ser | estar, location/temporary states |
| Basic TPR verbs | subject pronouns |高频 verbs: querer, poder, ir, tener |

### Branch 2 — Verb morphology (the spine)
| Concept | Requires | Introduces |
| --- | --- | --- |
| Present tense: regular -ar/-er/-ir | basic verbs | 3 endings paradigm |
| Irregular yo forms | present regular | tener→tengo, hacer→hago, ... |
| Stem-changers (e→ie, o→ue, e→i) | present regular | querer, poder, pedir families |
| Gustar & like-verbs | object pronouns | indirect-object construction |
| Preterite regular | present paradigm | past narrative begins |
| Preterite irregulars | preterite regular | fui/hice/dije... |
| Imperfect | preterite regular | background tense |
| Preterite vs imperfect choice | preterite irregulars + imperfect | the big junction |
| Future & conditional | all of the above | will/would |
| Present subjunctive formation | present paradigm + que-clauses | WEIRDO triggers |
| Subjunctive in use (doubt/wish/influence) | subjunctive formation | real usage |
| Commands (tú/usted) | present paradigm | imperative forms |
| Reflexive verbs | object pronouns | daily-routine module |

### Branch 3 — Syntax & glue
| Concept | Requires | Introduces |
| --- | --- | --- |
| Negation & questions | subject pronouns | no/nada/nadie, rising questions |
| Direct object pronouns | articles + verbs | lo/la/los/las |
| Indirect object pronouns | direct object pronouns | le/les, clitic doubling |
| Adjective agreement & placement | gender agreement | agreement rules |
| Prepositions + a/de/en/con | articles | core prepositions |
| Por vs para | prepositions | the classic fork |
| Connectors & discourse words | prepositions | porque/aunque/sin embargo → longer writing |

### Branch 4 — Idiom & usage modules (unlock progressively)
- Tener idioms (tener hambre/años/que...) ← requires tener
- Hacer time/weather expressions ← hacer + prepositions
- Dar/gustar idiom cluster ← indirect object pronouns
- "Muy español" fillers: vale, o sea, en fin, la verdad ← connectors
- Proverbs block ← connectors + subjunctive (late node, high on the map)

### Vocab themes (feed the dictionary, gated by relevant grammar)
People & family → Food & drink → Daily routine → Places & travel → Work/study → Opinions & feelings. Each theme's seed list requires only concepts already mastered by the time the theme unlocks.

## Reading ladder

Reading exercises scale with the graph:
1. **Single tagged sentences** (sentence bank) after the first 3–4 concepts.
2. **Micro-passages** (3–5 sentences) once preterite/imperfect is mastered.
3. **Authentic excerpts** (public-domain / CC text) with unknown-word glossing, after ~2,000-word dictionary.

## Writing ladder

1. **Sentence translation** (ES→EN and EN→ES) from lesson examples.
2. **Guided production**: fill prompts using specific required words (checks uses_count).
3. **Free production**: short paragraph prompts; graded against reference answer + self-review; your unknown words get harvested into the dictionary.

## Practice & mastery

Lessons end in **practice**, not a carbon-copy checkpoint: authored
typed-answer exercises (`content/exercises.ts`), one question at a time
(fill-in-the-blank and EN→ES translation), instant feedback, pass ≥ 0.8
→ mastered, which unlocks dependents. Coverage is complete: all 132
concepts have authored families (548 families, 1,122 items).

- **Families.** Each family (`ExerciseFamily`) drills ONE scenario the
  lesson teaches — its `scenario` names it ("mío/tuyo after ser",
  "el before stressed a-"). The `base` item runs in the lesson;
  `variations` are the same scenario on fresh sentences.
- **No carbon copies.** `buildBundle` rejects any exercise whose prompt
  or answer duplicates a lesson example — practice must ask fresh
  questions. Fill prompts must contain `___`; translate prompts are the
  English sentence (no `en` field).
- **Grading.** `src/server/exercises.ts::gradeExercise` — authored
  `answer` + `accept` alternates, accent-miss = 0.9, else word overlap.
- **Mistake bank.** Missed items land in `exercise_miss` (migration
  0008); mistake practice (`#/fix`) serves a fresh VARIATION of the
  missed scenario, rotating by miss count; a correct answer clears it.
- **Coverage rule.** Every usage pattern a lesson teaches should have a
  family — coverage is the authoring contract, not just item count.
  **Coverage is complete** (132/132 concepts, 2026-12); new concepts
  added to the graph must ship with their families in the same change.

## Content sources (extracted textbooks)

`content/extracted/` holds structured extractions of two textbooks — the primary reference material for authoring (noted in `AGENTS.md`, excluded from `content:check`):

- **`gramatica-a1b2/units.json`** — *Gramática de uso del español, Teoría y práctica (A1–B2)* (Aragonés & Palencia): 126 units with `title`, `topic`, `bookPage`, and full `text`. The backbone reference for grammar/conjugation nodes: match a concept to its units and draw explanations and examples from the unit text (rewritten in our lesson voice, not copied wholesale).
- **`gramatica-c1c2/units.json`** — same series, for advanced nodes (past subjunctive, reported speech…).
- **`madrigal/lessons.json` + `vocab-candidates.json`** — *Madrigal's Magic Key to Spanish*: 57 lessons; the vocab candidates are a good source when expanding vocabulary seeds.

Workflow per lesson: find the matching units here → draft in our dependency-first lesson format → pull new vocab from the unit examples and Madrigal candidates → tag reading sentences with those words.

## Content authoring workflow

Raw source material (textbooks in `raws/`) is extracted into draft material by a re-runnable pipeline — see `docs/content-sources.md` and `content/drafts/`. The workflow below applies once a draft concept has been reviewed and is being promoted into the live graph.

1. Draft in `content/` following the templates in `docs/development.md`.
2. Run `npm run content:check` (zod + referential validation).
3. Sync to D1 (`npm run content:sync`), preview locally, verify the graph renders sensibly (no crossing spaghetti, no dead ends).
4. Commit. Content PRs (even to yourself) keep history clean and let you diff curriculum changes.

## Later-content ideas (see docs/follow-up-ideas.md)

Past subjunctive, reported speech, regional variation (Spain vs LatAm), listening via TTS, sentence mining from real content you consume.
