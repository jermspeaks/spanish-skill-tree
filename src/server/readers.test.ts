import { describe, expect, it } from "vitest";
import { buildLemmaIndex, resolveLemma, storyById, storyFit, type VocabKnowledge } from "./readers";

const vocab = (
  id: number,
  term: string,
  translation: string,
  state: number | null,
  pos: string | null = null,
): VocabKnowledge => ({ id, term, translation, state, due: null, pos });

const INDEX = buildLemmaIndex([
  vocab(1, "tener", "to have", 2, "verb"),
  vocab(2, "casa", "house", 2, "noun"),
  vocab(3, "la cena", "dinner", 2, "noun"),
  vocab(4, "hablar", "to speak", 0, "verb"), // in dictionary, not learned
  vocab(5, "tomate", "tomato", 2, "noun"),
  vocab(6, "ser", "to be (essence)", 2, "verb"),
  vocab(7, "estar", "to be (state)", 2, "verb"),
  vocab(8, "tomar", "to take", 2, "verb"),
]);

describe("resolveLemma", () => {
  it("matches exact terms", () => {
    const g = resolveLemma("casa", INDEX);
    expect(g?.term).toBe("casa");
    expect(g?.approximate).toBe(false);
  });

  it("resolves suppletive forms", () => {
    expect(resolveLemma("es", INDEX)?.term).toBe("ser");
    expect(resolveLemma("están", INDEX)?.term).toBe("estar");
  });

  it("matches inflected forms fuzzily, nearest citation form first", () => {
    const g = resolveLemma("tengo", INDEX);
    expect(g?.term).toBe("tener");
    expect(g?.approximate).toBe(true);
  });

  it("resolves conjugated forms via the engine, not loose prefix matching", () => {
    // tomaba is the imperfect of tomar — NOT a form of tomate.
    expect(resolveLemma("tomaba", INDEX)?.term).toBe("tomar");
    expect(resolveLemma("tomamos", INDEX)?.term).toBe("tomar");
    expect(resolveLemma("hablamos", INDEX)?.term).toBe("hablar");
  });

  it("rejects noun false-positives across similar prefixes", () => {
    expect(resolveLemma("extraña", INDEX)).toBeNull();
    expect(resolveLemma("xyz", INDEX)).toBeNull();
  });

  it("matches content tokens of multi-word terms", () => {
    expect(resolveLemma("cena", INDEX)?.term).toBe("la cena");
    expect(resolveLemma("cenas", INDEX)?.term).toBe("la cena");
  });

  it("avoids cross-matching wrong words", () => {
    expect(resolveLemma("computadora", INDEX)).toBeNull();
    expect(resolveLemma("xyz", INDEX)).toBeNull();
  });

  it("returns unknown-state words so the UI can say not learned", () => {
    const g = resolveLemma("hablamos", INDEX);
    expect(g?.term).toBe("hablar");
    expect(g?.state).toBe(0);
  });

  it("ignores punctuation-wrapped tokens consistently with the tokenizer", () => {
    expect(resolveLemma("«casa»", INDEX)?.term).toBe("casa");
  });
});

describe("storyFit", () => {
  it("counts function words as known and weights by frequency", () => {
    const fit = storyFit(
      [
        ["el", 5],
        ["casas", 3],
        ["casa", 2],
      ],
      INDEX,
    );
    // 10 tokens, all known (el = function word; casas fuzzy → casa, exact casa)
    expect(fit.coverage).toBe(1);
    expect(fit.fit).toBe("easy read");
  });

  it("treats unlearned dictionary words as unknown", () => {
    const fit = storyFit(
      [
        ["el", 5],
        ["habla", 5],
      ],
      INDEX,
    );
    expect(fit.coverage).toBe(0.5);
    expect(fit.fit).toBe("hard");
  });

  it("labels bands", () => {
    expect(storyFit([["el", 97], ["zzz", 3]], INDEX).fit).toBe("easy read");
    expect(storyFit([["el", 92], ["zzz", 8]], INDEX).fit).toBe("good stretch");
    expect(storyFit([["el", 80], ["zzz", 20]], INDEX).fit).toBe("challenging");
    expect(storyFit([["el", 50], ["zzz", 50]], INDEX).fit).toBe("hard");
  });
});

describe("storyById", () => {
  it("finds generated stories", () => {
    const s = storyById("a1-ana-estudiante");
    expect(s?.level).toBe("A1");
    expect(s?.chapterCount).toBeGreaterThan(0);
  });

  it("returns null for unknown ids", () => {
    expect(storyById("nope")).toBeNull();
  });
});
