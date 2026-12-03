import type { Edge } from "../src/shared/content";

/**
 * The star path: nodes are concepts, edges mean
 * "from (prerequisite) must be mastered to unlock to (dependent)".
 *
 * The foundations branch (v1). Later branches (verb morphology, syntax,
 * idioms) grow this file — see docs/content-plan.md.
 */
export const concepts = [
  {
    id: "pronunciation-stress",
    title: "Pronunciation & Stress Rules",
    summary: "Pure vowels, syllable chunking, and where the stress falls — the base every other lesson stands on.",
    kind: "grammar",
    sortKey: 10,
  },
  {
    id: "cognates-gender",
    title: "Cognates & Gender Guesswork",
    summary: "Thousands of words you already know, plus the -o/-a gender pattern and its famous exceptions.",
    kind: "grammar",
    sortKey: 20,
  },
  {
    id: "articles-agreement",
    title: "Articles & Gender Agreement",
    summary: "el / la / los / las and un / una — how Spanish marks every noun, and how words must agree.",
    kind: "grammar",
    sortKey: 30,
  },
  {
    id: "subject-pronouns-ser",
    title: "Subject Pronouns & Ser",
    summary: "The person system and the first essential verb: soy, eres, es… identity and origin.",
    kind: "conjugation",
    sortKey: 40,
  },
  {
    id: "estar-vs-ser",
    title: "Estar vs Ser",
    summary: "Two ways to 'be': condition and location with estar, identity and essence with ser.",
    kind: "conjugation",
    sortKey: 50,
  },
  {
    id: "basic-power-verbs",
    title: "Power Verbs: tener, querer, poder, ir",
    summary: "The four verbs that unlock the most sentences, including ir a + infinitive for the near future.",
    kind: "conjugation",
    sortKey: 60,
  },
  {
    id: "noun-gender-basics",
    title: "Nouns: Masculine & Feminine",
    summary: "People and things come in two genders — the -o/-a pattern, its famous exceptions, and pairs you just memorize.",
    kind: "grammar",
    sortKey: 70,
  },
  {
    id: "indefinite-article",
    title: "The Indefinite Article: un, una, unos, unas",
    summary: "One or 'some' — identifying things, counting one, and the un águila trap.",
    kind: "grammar",
    sortKey: 80,
  },
  {
    id: "adjectives-agreement",
    title: "Adjectives & Agreement",
    summary: "Descriptive adjectives copy their noun's gender and number — the agreement engine in full.",
    kind: "grammar",
    sortKey: 90,
  },
  {
    id: "numbers-cardinals",
    title: "Numbers: uno, dos, tres…",
    summary: "Counting to the millions — age, dates, time, and exact quantities.",
    kind: "grammar",
    sortKey: 100,
  },
  {
    id: "interrogatives",
    title: "Interrogatives: quién, qué, cuál, cuándo, dónde",
    summary: "Asking for information — and why every question word wears a tilde.",
    kind: "grammar",
    sortKey: 110,
  },
  {
    id: "regular-present",
    title: "Present Tense: Regular Verbs",
    summary: "The three-conjugation engine: -ar / -er / -ir with person endings — habits, facts, general truths.",
    kind: "conjugation",
    sortKey: 120,
  },
  {
    id: "stem-changers",
    title: "Stem-Changing Verbs (the 'boot' verbs)",
    summary: "e→ie, o→ue, e→i — the stressed vowel changes, nosotros/vosotros escape.",
    kind: "conjugation",
    sortKey: 130,
  },
  {
    id: "irregular-yo-present",
    title: "Irregular Yo Forms",
    summary: "Regular everywhere except yo: hago, pongo, salgo, conozco, sé…",
    kind: "conjugation",
    sortKey: 140,
  },
  {
    id: "hay-impersonal",
    title: "Hay: There is / There are",
    summary: "The unchanging hay for existence — and the junction with estar for location.",
    kind: "conjugation",
    sortKey: 150,
  },
  {
    id: "reflexive-verbs",
    title: "Reflexive Verbs: me, te, se",
    summary: "Daily-routine verbs that pair the action with the doer — the se pronoun system.",
    kind: "conjugation",
    sortKey: 160,
  },
  {
    id: "ir-a-future",
    title: "The Near Future: ir a + infinitive",
    summary: "You own ir already — point it at a second verb and you have the future for plans.",
    kind: "conjugation",
    sortKey: 170,
  },
  {
    id: "negation-words",
    title: "Negation: no, nada, nadie, nunca",
    summary: "Spanish stacks negatives where English doesn't — and drops the no when the negative word moves up front.",
    kind: "grammar",
    sortKey: 180,
  },
  {
    id: "core-prepositions",
    title: "Core Prepositions: a, de, en",
    summary: "Time with a, possession with de, transport and dates with en — plus the personal a.",
    kind: "grammar",
    sortKey: 190,
  },
  {
    id: "accent-rules",
    title: "Accent Rules: Why the Tilde Exists",
    summary: "Two stress rules predict most words; the tilde marks every rule-breaker, including the question words.",
    kind: "grammar",
    sortKey: 200,
  },
  {
    id: "capitalization",
    title: "Capitalization: Less Than English",
    summary: "Sentence starts and proper names only — months, days and languages stay lowercase.",
    kind: "grammar",
    sortKey: 210,
  },
  {
    id: "article-absence-contrast",
    title: "When the Article Disappears",
    summary: "Roles after ser and category objects drop un/una — and exactly when it comes back.",
    kind: "grammar",
    sortKey: 85,
  },
  {
    id: "comparative-adjectives",
    title: "Comparatives: más, menos, tan",
    summary: "More/less than with agreement, the four irregulars (mayor, menor, mejor, peor), and as…as.",
    kind: "grammar",
    sortKey: 95,
  },
  {
    id: "superlative-adjectives",
    title: "Superlatives: the most in the group",
    summary: "el/la + más/menos + adjective + de — comparing against a whole group.",
    kind: "grammar",
    sortKey: 96,
  },
  {
    id: "possessives",
    title: "Possessives: mi, tu, su... and mío",
    summary: "Short forms agree with the thing owned, the su trap, and long forms after ser.",
    kind: "grammar",
    sortKey: 97,
  },
] as const;

export const edges: Edge[] = [
  { from: "pronunciation-stress", to: "cognates-gender" },
  { from: "cognates-gender", to: "articles-agreement" },
  { from: "articles-agreement", to: "subject-pronouns-ser" },
  { from: "subject-pronouns-ser", to: "estar-vs-ser" },
  { from: "subject-pronouns-ser", to: "basic-power-verbs" },
  // Determiners & nouns band
  { from: "cognates-gender", to: "noun-gender-basics" },
  { from: "noun-gender-basics", to: "indefinite-article" },
  { from: "articles-agreement", to: "adjectives-agreement" },
  { from: "indefinite-article", to: "numbers-cardinals" },
  { from: "subject-pronouns-ser", to: "interrogatives" },
  // Present tense system
  { from: "subject-pronouns-ser", to: "regular-present" },
  { from: "regular-present", to: "stem-changers" },
  { from: "stem-changers", to: "irregular-yo-present" },
  { from: "regular-present", to: "hay-impersonal" },
  { from: "regular-present", to: "reflexive-verbs" },
  { from: "basic-power-verbs", to: "ir-a-future" },
  // Grammar glue
  { from: "regular-present", to: "negation-words" },
  { from: "articles-agreement", to: "core-prepositions" },
  // Orthography
  { from: "pronunciation-stress", to: "accent-rules" },
  { from: "accent-rules", to: "capitalization" },
  // A2 tranche: article absence + comparison chain
  { from: "indefinite-article", to: "article-absence-contrast" },
  { from: "adjectives-agreement", to: "comparative-adjectives" },
  { from: "comparative-adjectives", to: "superlative-adjectives" },
  { from: "superlative-adjectives", to: "possessives" },
];
