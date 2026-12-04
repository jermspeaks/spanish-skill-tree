#!/usr/bin/env node
/**
 * Build the draft curriculum map (content/drafts/source-map.json) from the
 * extracted Gramática A1-B2 units.
 *
 * The mapping below is CURATED, not heuristic: each entry folds one or more
 * book units into one concept node of the star path. The book's internal
 * sequence is kept as the backbone chain within each band (branch); a few
 * cross-branch edges encode the classic pedagogical junctions.
 *
 * Everything emitted here is a DRAFT for review in-app: nothing in this file
 * is wired into the live graph until promoted by hand.
 *
 * Entry shape (array of bands; entries chain to the previous node in-band
 * unless `req` is given):
 *   { id, units: number[], lvl, req?: string[] }
 * `req` REPLACES the default chain edge for that node.
 */
import { writeFileSync, mkdirSync } from "node:fs";

// Existing v1 foundation concepts (content/graph.ts) that book units map onto.
const EXISTING = {
  "pronunciation-stress": { lvl: "A1" },
  "cognates-gender": { lvl: "A1" },
  "articles-agreement": { lvl: "A1" },
  "subject-pronouns-ser": { lvl: "A1" },
  "estar-vs-ser": { lvl: "A1" },
  "basic-power-verbs": { lvl: "A1" },
};

const BANDS = [
  {
    name: "Determiners & nouns",
    entries: [
      { id: "noun-gender-basics", units: [1, 2], lvl: "A1", req: ["cognates-gender"] },
      { id: "indefinite-article", units: [4], lvl: "A1" },
      { id: "article-absence-contrast", units: [5, 7], lvl: "A2" },
      { id: "definite-article-uses", units: [8, 9, 10], lvl: "A2" },
      { id: "noun-pronominalization", units: [11], lvl: "A2" },
      { id: "demonstratives", units: [12], lvl: "A2" },
    ],
  },
  {
    name: "Adjectives & quantity",
    entries: [
      { id: "adjectives-agreement", units: [13, 14], lvl: "A1", req: ["articles-agreement"] },
      { id: "comparative-adjectives", units: [15, 16], lvl: "A2" },
      { id: "superlative-adjectives", units: [17], lvl: "A2" },
      { id: "possessives", units: [18, 19], lvl: "A2" },
      { id: "indefinite-determiners", units: [20, 21], lvl: "A2" },
      { id: "quantity-words", units: [22, 23], lvl: "A2" },
      { id: "comparison-with-nouns", units: [24], lvl: "A2" },
    ],
  },
  {
    name: "Numbers & questions",
    entries: [
      { id: "numbers-cardinals", units: [25, 26], lvl: "A1", req: ["indefinite-article"] },
      { id: "numbers-ordinals", units: [27], lvl: "A2" },
      { id: "interrogatives", units: [30, 31, 32], lvl: "A1", req: ["subject-pronouns-ser"] },
      { id: "exclamations", units: [33], lvl: "A2" },
      { id: "relative-clauses", units: [28, 29], lvl: "B1", req: ["interrogatives", "regular-present"] },
    ],
  },
  {
    name: "Pronouns",
    entries: [
      { id: "direct-object-pronouns", units: [35], lvl: "A2", req: ["articles-agreement", "regular-present"] },
      { id: "indirect-object-pronouns", units: [36], lvl: "A2" },
      { id: "combined-object-pronouns", units: [37, 38], lvl: "A2" },
      { id: "reflexive-pronouns", units: [40], lvl: "A2" },
      { id: "prepositional-pronouns", units: [41], lvl: "A2" },
    ],
  },
  {
    name: "Present tense system",
    entries: [
      { id: "regular-present", units: [48], lvl: "A1", req: ["subject-pronouns-ser"] },
      { id: "stem-changers", units: [49], lvl: "A1" },
      { id: "irregular-yo-present", units: [50], lvl: "A1" },
      { id: "hay-impersonal", units: [46, 47], lvl: "A1", req: ["regular-present"] },
      { id: "present-uses", units: [51, 52], lvl: "A2" },
      { id: "reflexive-verbs", units: [53, 54], lvl: "A1", req: ["regular-present"] },
      { id: "gustar-verbs", units: [55], lvl: "A2", req: ["indirect-object-pronouns"] },
      { id: "estar-progressive", units: [56, 57], lvl: "A2" },
    ],
  },
  {
    name: "Past tenses",
    entries: [
      { id: "preterite-regular", units: [58], lvl: "A2", req: ["regular-present"] },
      { id: "preterite-irregulars", units: [59], lvl: "A2" },
      { id: "present-perfect", units: [60, 61], lvl: "A2" },
      { id: "perfect-vs-preterite", units: [62], lvl: "B1" },
      { id: "imperfect", units: [63], lvl: "A2", req: ["preterite-regular"] },
      { id: "preterite-vs-imperfect", units: [64, 65], lvl: "B1", req: ["preterite-irregulars", "imperfect"] },
      { id: "pluscuamperfecto", units: [66], lvl: "B1" },
    ],
  },
  {
    name: "Future & conditional",
    entries: [
      { id: "ir-a-future", units: [69], lvl: "A1", req: ["basic-power-verbs"] },
      { id: "future-simple", units: [67, 68], lvl: "A2", req: ["regular-present"] },
      { id: "future-forms-contrast", units: [70], lvl: "B1" },
      { id: "conditional-simple", units: [71, 72], lvl: "A2", req: ["future-simple"] },
    ],
  },
  {
    name: "Imperative",
    entries: [
      { id: "tu-commands", units: [73, 74], lvl: "A2", req: ["regular-present"] },
      { id: "irregular-commands", units: [75, 76], lvl: "A2" },
      { id: "reflexive-commands", units: [77], lvl: "A2", req: ["reflexive-verbs"] },
      { id: "commands-pronouns", units: [39, 78], lvl: "A2", req: ["combined-object-pronouns"] },
    ],
  },
  {
    name: "Subjunctive",
    entries: [
      { id: "subjunctive-regular", units: [79], lvl: "B1", req: ["regular-present"] },
      { id: "subjunctive-irregular", units: [80, 81], lvl: "B1" },
      { id: "subjunctive-wishes", units: [84, 86], lvl: "B1" },
      { id: "subjunctive-probability", units: [85], lvl: "B1" },
      { id: "indicative-vs-subjunctive", units: [87], lvl: "B1" },
      { id: "imperfect-subjunctive", units: [82, 83], lvl: "B2", req: ["subjunctive-irregular", "imperfect"] },
      { id: "conditionals-real", units: [91], lvl: "B1", req: ["future-simple"] },
      { id: "conditionals-unreal", units: [92], lvl: "B2", req: ["imperfect-subjunctive", "conditional-simple"] },
      { id: "infinitive-vs-subjunctive", units: [97], lvl: "B1" },
      { id: "reported-speech", units: [88, 89], lvl: "B2" },
      { id: "reported-requests", units: [90], lvl: "B2" },
    ],
  },
  {
    name: "Non-finite forms",
    entries: [
      { id: "infinitive-uses", units: [93, 94, 95, 96], lvl: "B1", req: ["regular-present"] },
      { id: "gerund-uses", units: [98], lvl: "B1" },
      { id: "participle-uses", units: [99], lvl: "B1" },
    ],
  },
  {
    name: "Adverbs",
    entries: [
      { id: "adverbs-place-time", units: [100, 101, 102], lvl: "A2" },
      { id: "frequency-adverbs", units: [103], lvl: "A2" },
      { id: "quantity-adverbs", units: [104, 105], lvl: "A2" },
      { id: "manner-adverbs", units: [106, 107], lvl: "A2" },
      { id: "negation-words", units: [108, 109], lvl: "A1", req: ["regular-present"] },
    ],
  },
  {
    name: "Prepositions & connectors",
    entries: [
      { id: "core-prepositions", units: [110, 111, 113], lvl: "A1", req: ["articles-agreement"] },
      { id: "place-prepositions", units: [112], lvl: "A2" },
      { id: "por-vs-para", units: [114], lvl: "B1", req: ["core-prepositions"] },
      { id: "verb-prepositions", units: [115], lvl: "B1" },
      { id: "connectors", units: [116], lvl: "A2" },
    ],
  },
  {
    name: "Subordinate clauses",
    entries: [
      { id: "purpose-clauses", units: [117], lvl: "B1", req: ["subjunctive-regular", "connectors"] },
      { id: "time-clauses", units: [118], lvl: "B1", req: ["subjunctive-regular"] },
      { id: "cause-clauses", units: [119], lvl: "B1" },
      { id: "concession-clauses", units: [120], lvl: "B2" },
      { id: "consequence-clauses", units: [121], lvl: "B1" },
      { id: "impersonal-sentences", units: [122], lvl: "B1" },
    ],
  },
  {
    name: "Orthography",
    entries: [
      { id: "accent-rules", units: [123, 124], lvl: "A1", req: ["pronunciation-stress"] },
      { id: "capitalization", units: [125], lvl: "A1" },
      { id: "vos-forms", units: [126], lvl: "B2" },
    ],
  },
];

// --- build nodes + edges ---
const nodes = [];
const edges = [];
const unitToConcept = new Map();

for (const band of BANDS) {
  let prev = null;
  for (const e of band.entries) {
    const req = e.req ?? (prev ? [prev] : []);
    nodes.push({ id: e.id, units: e.units, level: e.lvl, band: band.name, requires: req });
    for (const r of req) edges.push({ from: r, to: e.id });
    for (const u of e.units) {
      if (unitToConcept.has(u)) {
        console.error(`unit ${u} mapped twice (${unitToConcept.get(u)}, ${e.id})`);
        process.exit(1);
      }
      unitToConcept.set(u, e.id);
    }
    prev = e.id;
  }
}

// --- map existing foundation nodes onto their book units ---
const existingMap = [
  ["pronunciation-stress", []], // covered by Madrigal + basics; no book units
  ["cognates-gender", []], // Madrigal lessons 1-11 (word-formation categories)
  ["articles-agreement", [3, 6]], // plural + definite/indefinite basics
  ["subject-pronouns-ser", [34, 42]],
  ["estar-vs-ser", [43, 44]],
  ["basic-power-verbs", [45]], // tener; querer/poder appear in units 49 (stem-changers)
];
for (const [id, units] of existingMap) {
  for (const u of units) {
    if (unitToConcept.has(u)) {
      console.error(`unit ${u} mapped twice`);
      process.exit(1);
    }
    unitToConcept.set(u, id);
  }
}

// --- coverage check: all 126 units accounted for ---
const missing = [];
for (let u = 1; u <= 126; u++) if (!unitToConcept.has(u)) missing.push(u);
if (missing.length) {
  console.error(`unmapped units: ${missing.join(", ")}`);
  process.exit(1);
}

// --- cross-check edges point at real nodes ---
const ids = new Set([...Object.keys(EXISTING), ...nodes.map((n) => n.id)]);
for (const e of edges) {
  if (!ids.has(e.from) || !ids.has(e.to)) {
    console.error(`bad edge ${JSON.stringify(e)}`);
    process.exit(1);
  }
}

const out = {
  generatedFrom: "content/extracted/gramatica-a1b2/units.json",
  status: "draft",
  counts: { concepts: Object.keys(EXISTING).length + nodes.length, edges: edges.length, unitsMapped: 126 },
  bands: BANDS.map((b) => b.name),
  nodes,
  edges,
  unitToConcept: Object.fromEntries(unitToConcept),
};

mkdirSync("content/drafts", { recursive: true });
writeFileSync("content/drafts/source-map.json", JSON.stringify(out, null, 2) + "\n");
console.log(
  `source-map: ${out.counts.concepts} concepts (${nodes.length} new), ${out.counts.edges} edges, 126 units mapped`,
);

// ---------------------------------------------------------------------------
// C1-C2 book (Gramática de uso del español C1-C2, 106 units). Same entry
// shape; ids carry a c1- prefix so they can't collide with the A1-B2 graph.
// The book revisits B1-B2 topics at a nuance level (values, register, less
// regular patterns), so most prereqs chain within-band off a solid B1/B2
// concept as the band's entry point.
// ---------------------------------------------------------------------------

const C1C2_BANDS = [
  {
    name: "Nouns & articles (C1)",
    entries: [
      { id: "c1-nouns-atypical", units: [1, 2], lvl: "C1", req: ["noun-gender-basics"] },
      { id: "c1-article-uses", units: [3], lvl: "C1", req: ["article-absence-contrast"] },
      { id: "c1-article-value", units: [4, 5], lvl: "C1", req: ["c1-article-uses", "indefinite-article"] },
      { id: "c1-article-lo", units: [6], lvl: "C1", req: ["c1-article-value", "noun-pronominalization"] },
    ],
  },
  {
    name: "Determiners & adjectives (C1)",
    entries: [
      { id: "c1-demonstratives-values", units: [7, 8], lvl: "C1", req: ["demonstratives"] },
      { id: "c1-adjective-values", units: [9, 10], lvl: "C1", req: ["adjectives-agreement"] },
      { id: "c1-modifiers", units: [11, 12], lvl: "C1", req: ["quantity-adverbs"] },
      { id: "c1-possessives-lo-mio", units: [13], lvl: "C1", req: ["possessives"] },
      { id: "c1-distributives", units: [14], lvl: "C1", req: ["indefinite-determiners"] },
    ],
  },
  {
    name: "Pronouns (C1)",
    entries: [
      { id: "c1-pronoun-values", units: [15], lvl: "C1", req: ["prepositional-pronouns"] },
      { id: "c1-object-pronouns-values", units: [16, 17], lvl: "C1", req: ["combined-object-pronouns"] },
      { id: "c1-reflexive-values", units: [18, 19], lvl: "C1", req: ["reflexive-pronouns"] },
      { id: "c1-se-constructions", units: [20, 21], lvl: "C1", req: ["impersonal-sentences"] },
    ],
  },
  {
    name: "Relative & interrogative (C1)",
    entries: [
      { id: "c1-relative-clauses", units: [22, 23, 24], lvl: "C1", req: ["relative-clauses"] },
      { id: "c1-interrogatives-values", units: [25, 26], lvl: "C1", req: ["interrogatives"] },
      { id: "c1-exclamatives", units: [27, 28, 29], lvl: "C1", req: ["exclamations"] },
    ],
  },
  {
    name: "Adverbs (C1)",
    entries: [
      { id: "c1-mente-adverbs", units: [30, 31], lvl: "C1", req: ["manner-adverbs"] },
    ],
  },
  {
    name: "Verb tenses (C1)",
    entries: [
      { id: "c1-ser-estar-values", units: [32], lvl: "C1", req: ["estar-vs-ser"] },
      { id: "c1-present-values", units: [33, 34, 35, 36], lvl: "C1", req: ["present-uses"] },
      { id: "c1-progressives", units: [38], lvl: "C1", req: ["estar-progressive"] },
      { id: "c1-past-system", units: [39, 40, 41, 42], lvl: "C1", req: ["preterite-vs-imperfect", "present-perfect"] },
      { id: "c1-pluscuamperfecto-values", units: [43], lvl: "C1", req: ["pluscuamperfecto"] },
      { id: "c1-duration-expressions", units: [37, 44], lvl: "C1", req: ["present-uses", "preterite-vs-imperfect"] },
      { id: "c1-future-values", units: [45, 46, 47, 48], lvl: "C1", req: ["future-forms-contrast", "present-perfect"] },
      { id: "c1-conditional-values", units: [49, 50, 51], lvl: "C1", req: ["conditional-simple", "present-perfect"] },
    ],
  },
  {
    name: "Imperative (C1)",
    entries: [
      { id: "c1-imperative-values", units: [52, 53, 54, 55, 56], lvl: "C1", req: ["commands-pronouns"] },
    ],
  },
  {
    name: "Subjunctive (C1)",
    entries: [
      { id: "c1-wish-formulas", units: [57], lvl: "C1", req: ["subjunctive-wishes"] },
      { id: "c1-subjunctive-values", units: [58, 59, 60], lvl: "C1", req: ["subjunctive-regular"] },
      { id: "c1-opinion-moods", units: [61, 64, 67], lvl: "C1", req: ["indicative-vs-subjunctive"] },
      { id: "c1-imperfect-subjunctive-values", units: [62, 63], lvl: "C1", req: ["imperfect-subjunctive"] },
      { id: "c1-compound-subjunctive", units: [65, 66, 68, 69], lvl: "C2", req: ["present-perfect", "imperfect-subjunctive"] },
      { id: "c1-subjunctive-future-value", units: [70], lvl: "C1", req: ["time-clauses"] },
    ],
  },
  {
    name: "Non-finite forms (C1)",
    entries: [
      { id: "c1-infinitive-compound", units: [71], lvl: "C1", req: ["infinitive-uses"] },
      { id: "c1-infinitive-constructions", units: [72, 73, 74, 78], lvl: "C1", req: ["infinitive-uses"] },
      { id: "c1-infinitive-prepositions", units: [75, 76, 77], lvl: "C1", req: ["verb-prepositions"] },
      { id: "c1-participle-values", units: [79, 80], lvl: "C1", req: ["participle-uses"] },
      { id: "c1-gerund-values", units: [81, 82], lvl: "C1", req: ["gerund-uses"] },
    ],
  },
  {
    name: "Subordinate clauses (C1)",
    entries: [
      { id: "c1-relatives-advanced", units: [83, 84], lvl: "C1", req: ["relative-clauses"] },
      { id: "c1-time-clauses", units: [85, 86], lvl: "C1", req: ["time-clauses"] },
      { id: "c1-place-manner-clauses", units: [87], lvl: "C1", req: ["core-prepositions"] },
      { id: "c1-cause-clauses", units: [88, 89], lvl: "C1", req: ["cause-clauses"] },
      { id: "c1-consequence-clauses", units: [90, 91, 92], lvl: "C1", req: ["consequence-clauses"] },
      { id: "c1-purpose-clauses", units: [93], lvl: "C1", req: ["purpose-clauses"] },
      { id: "c1-conditionals", units: [94, 95, 96, 97, 98], lvl: "C2", req: ["conditionals-unreal"] },
      { id: "c1-concession-clauses", units: [99, 100, 101], lvl: "C1", req: ["concession-clauses"] },
      { id: "c1-comparative-clauses", units: [102, 103], lvl: "C1", req: ["comparison-with-nouns"] },
    ],
  },
  {
    name: "Reported speech (C1)",
    entries: [
      { id: "c1-reported-speech", units: [104, 105, 106], lvl: "C1", req: ["reported-requests"] },
    ],
  },
];

const c1c2Nodes = [];
const c1c2Edges = [];
const c1c2UnitToConcept = new Map();

for (const band of C1C2_BANDS) {
  let prev = null;
  for (const e of band.entries) {
    const req = e.req ?? (prev ? [prev] : []);
    c1c2Nodes.push({ id: e.id, units: e.units, level: e.lvl, band: band.name, requires: req });
    for (const r of req) c1c2Edges.push({ from: r, to: e.id });
    for (const u of e.units) {
      if (c1c2UnitToConcept.has(u)) {
        console.error(`c1-c2 unit ${u} mapped twice (${c1c2UnitToConcept.get(u)}, ${e.id})`);
        process.exit(1);
      }
      c1c2UnitToConcept.set(u, e.id);
    }
    prev = e.id;
  }
}

const c1c2Missing = [];
for (let u = 1; u <= 106; u++) if (!c1c2UnitToConcept.has(u)) c1c2Missing.push(u);
if (c1c2Missing.length) {
  console.error(`c1-c2 unmapped units: ${c1c2Missing.join(", ")}`);
  process.exit(1);
}

// Cross-check edges point at real nodes (own nodes + the A1-B2 graph they
// hang off of).
const c1c2Ids = new Set([
  ...Object.keys(EXISTING),
  ...nodes.map((n) => n.id),
  ...c1c2Nodes.map((n) => n.id),
]);
for (const e of c1c2Edges) {
  if (!c1c2Ids.has(e.from) || !c1c2Ids.has(e.to)) {
    console.error(`bad c1-c2 edge ${JSON.stringify(e)}`);
    process.exit(1);
  }
}

const c1c2Out = {
  generatedFrom: "content/extracted/gramatica-c1c2/units.json",
  status: "draft",
  counts: { concepts: c1c2Nodes.length, edges: c1c2Edges.length, unitsMapped: 106 },
  bands: C1C2_BANDS.map((b) => b.name),
  nodes: c1c2Nodes,
  edges: c1c2Edges,
  unitToConcept: Object.fromEntries(c1c2UnitToConcept),
};

writeFileSync("content/drafts/source-map-c1c2.json", JSON.stringify(c1c2Out, null, 2) + "\n");
console.log(
  `source-map-c1c2: ${c1c2Nodes.length} concepts, ${c1c2Edges.length} edges, 106 units mapped`,
);
