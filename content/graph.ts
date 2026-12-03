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
] as const;

export const edges: Edge[] = [
  { from: "pronunciation-stress", to: "cognates-gender" },
  { from: "cognates-gender", to: "articles-agreement" },
  { from: "articles-agreement", to: "subject-pronouns-ser" },
  { from: "subject-pronouns-ser", to: "estar-vs-ser" },
  { from: "subject-pronouns-ser", to: "basic-power-verbs" },
];
