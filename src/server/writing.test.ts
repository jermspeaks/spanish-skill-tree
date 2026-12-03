import { describe, expect, it } from "vitest";
import {
  gradeWriting,
  referenceFor,
  selectWriting,
  type KnownVocab,
  type MasteredConcept,
} from "./writing";

const HOUR = 60 * 60 * 1000;
const NOW = 1_700_000_000_000;

function concept(id: string, examples: [string, string][]): MasteredConcept {
  return {
    id,
    title: id,
    examples: examples.map(([es, en]) => ({ es, en })),
  };
}

function vocab(id: number, term: string, exampleSentence: string | null): KnownVocab {
  return { id, term, translation: `${term} (en)`, exampleSentence };
}

const concepts = [
  concept("c1", [
    ["Yo soy de California.", "I am from California."],
    ["Mi familia es grande.", "My family is big."],
  ]),
  concept("c2", [["Estoy en casa.", "I'm at home."]]),
];
const conceptsById = new Map(concepts.map((c) => [c.id, c]));

describe("referenceFor", () => {
  it("resolves a translate reference from the concept examples", () => {
    const ref = referenceFor("example:c1:1", conceptsById, new Map());
    expect(ref).toEqual({ kind: "translate", expected: "Mi familia es grande.", term: null });
  });

  it("rejects out-of-range example indexes and unknown ids", () => {
    expect(referenceFor("example:c1:5", conceptsById, new Map())).toBeNull();
    expect(referenceFor("example:zz:0", conceptsById, new Map())).toBeNull();
    expect(referenceFor("produce:1", conceptsById, new Map())).toBeNull();
  });

  it("resolves a produce reference from the vocab example sentence", () => {
    const vocabById = new Map([[1, vocab(1, "tener", "Tengo un perro.")]]);
    const ref = referenceFor("produce:1", conceptsById, vocabById);
    expect(ref).toEqual({ kind: "produce", expected: "Tengo un perro.", term: "tener" });
  });

  it("rejects produce items without an example sentence", () => {
    const vocabById = new Map([[2, vocab(2, "feliz", null)]]);
    expect(referenceFor("produce:2", conceptsById, vocabById)).toBeNull();
  });
});

describe("gradeWriting", () => {
  const vocabById = new Map([[1, vocab(1, "tener", "Tengo un perro en casa.")]]);

  it("grades a translate item with a word diff", () => {
    const r = gradeWriting("example:c1:0", "Yo soy de California.", conceptsById, vocabById)!;
    expect(r.kind).toBe("translate");
    expect(r.score).toBe(1);
    expect(r.diff.every((op) => op.kind === "match")).toBe(true);
    expect(r.usedTarget).toBe(false);
  });

  it("detects target-word usage in produce items, inflection-tolerant", () => {
    const r = gradeWriting("produce:1", "Tengo dos gatos.", conceptsById, vocabById)!;
    expect(r.kind).toBe("produce");
    expect(r.usedTarget).toBe(true);
    expect(r.score).toBeLessThan(1);
  });

  it("flags a produce answer that never uses the target word", () => {
    const r = gradeWriting("produce:1", "Hay un perro en casa.", conceptsById, vocabById)!;
    expect(r.usedTarget).toBe(false);
  });

  it("returns null for unresolvable item ids", () => {
    expect(gradeWriting("produce:99", "x", conceptsById, vocabById)).toBeNull();
  });
});

describe("selectWriting", () => {
  const cardStates = (entries: [number, number | null, number | null][]) =>
    new Map(entries.map(([id, state, due]) => [id, { state, due }]));

  it("builds translate items only from mastered concepts", () => {
    const items = selectWriting(
      concepts,
      [],
      new Map(),
      new Set(["c1"]),
      { limit: 4, now: NOW, rng: () => 0.5 },
    );
    expect(items.length).toBeGreaterThan(0);
    expect(items.every((i) => i.kind === "translate" && i.conceptId === "c1")).toBe(true);
  });

  it("builds produce items only from review-or-better vocab", () => {
    const vs = [
      vocab(1, "tener", "Tengo un perro."),
      vocab(2, "feliz", "Estoy feliz."),
    ];
    const items = selectWriting(
      [],
      vs,
      cardStates([
        [1, 2, NOW + HOUR],
        [2, 0, NOW + HOUR],
      ]),
      new Set(),
      { limit: 4, now: NOW, rng: () => 0.5 },
    );
    expect(items).toHaveLength(1);
    expect(items[0].kind).toBe("produce");
    if (items[0].kind === "produce") expect(items[0].vocabId).toBe(1);
  });

  it("puts due-soon produce words first", () => {
    const vs = [vocab(1, "tener", "Tengo un perro."), vocab(2, "querer", "Quiero un café.")];
    const items = selectWriting(
      [],
      vs,
      cardStates([
        [1, 2, NOW + 30 * 24 * HOUR],
        [2, 2, NOW + HOUR],
      ]),
      new Set(),
      { limit: 4, now: NOW, rng: () => 0.5 },
    );
    expect(items).toHaveLength(2);
    expect(items[0].kind === "produce" && items[0].vocabId).toBe(2);
  });

  it("splits roughly half translate / half produce and tops up", () => {
    const vs = [1, 2, 3, 4, 5, 6].map((n) => vocab(n, `t${n}`, `Tengo ${n}.`));
    const states = cardStates(vs.map((v) => [v.id, 2 as const, NOW + HOUR]));
    const items = selectWriting(concepts, vs, states, new Set(["c1", "c2"]), {
      limit: 5,
      now: NOW,
      rng: () => 0.5,
    });
    expect(items).toHaveLength(5);
    const kinds = items.map((i) => i.kind);
    expect(kinds.filter((k) => k === "translate").length).toBeGreaterThanOrEqual(2);
    expect(kinds.filter((k) => k === "produce").length).toBeGreaterThanOrEqual(2);
  });

  it("respects the limit and an empty state", () => {
    expect(selectWriting([], [], new Map(), new Set(), { limit: 5, now: NOW, rng: () => 0.5 })).toHaveLength(0);
    const vs = [vocab(1, "tener", "Tengo un perro.")];
    const states = cardStates([[1, 2, NOW]]);
    expect(selectWriting([], vs, states, new Set(), { limit: 3, now: NOW, rng: () => 0.5 })).toHaveLength(1);
  });
});
