import { describe, expect, it } from "vitest";
import {
  DUE_SOON_WINDOW_MS,
  findGlossWord,
  selectReading,
  type VocabKnowledge,
} from "./reading";
import type { Sentence } from "../shared/content";

const HOUR = 60 * 60 * 1000;
const NOW = 1_700_000_000_000;

function vocab(
  term: string,
  state: number | null,
  due: number | null = null,
  id = 1,
): VocabKnowledge {
  return { id, term, translation: `${term} (en)`, state, due };
}

function sentence(
  text: string,
  requiresVocab: string[],
  requiresConcepts: string[] = [],
): Sentence {
  return { text, translation: `${text} (en)`, requiresVocab, requiresConcepts };
}

const mastered = new Set(["c1"]);

describe("selectReading", () => {
  it("serves fully-known sentences", () => {
    const items = selectReading(
      [sentence("Hola.", ["hola"], ["c1"])],
      [vocab("hola", 2)],
      mastered,
      { limit: 10, now: NOW },
    );
    expect(items).toHaveLength(1);
    expect(items[0].gloss).toBeNull();
    expect(items[0].knownTerms).toEqual([{ term: "hola", translation: "hola (en)" }]);
  });

  it("counts relearning cards as known", () => {
    const items = selectReading(
      [sentence("Hola.", ["hola"], [])],
      [vocab("hola", 3)],
      mastered,
      { limit: 10, now: NOW },
    );
    expect(items).toHaveLength(1);
  });

  it("excludes sentences with two or more unknown words (the invariant)", () => {
    const items = selectReading(
      [sentence("Dos palabras nuevas.", ["hola", "gracias"], [])],
      [vocab("hola", 0), vocab("gracias", 1)],
      mastered,
      { limit: 10, now: NOW },
    );
    expect(items).toHaveLength(0);
  });

  it("excludes sentences whose concepts are not mastered", () => {
    const items = selectReading(
      [sentence("Hola.", ["hola"], ["c1", "c2"])],
      [vocab("hola", 2)],
      mastered,
      { limit: 10, now: NOW },
    );
    expect(items).toHaveLength(0);
  });

  it("glosses the single unknown word as a stretch item", () => {
    const items = selectReading(
      [sentence("El café.", ["hola", "el café"], ["c1"])],
      [vocab("hola", 2, undefined, 1), vocab("el café", 0, undefined, 2)],
      mastered,
      { limit: 10, now: NOW },
    );
    expect(items).toHaveLength(1);
    expect(items[0].gloss).toEqual({
      term: "el café",
      translation: "el café (en)",
      vocabId: 2,
      inDictionary: true,
    });
  });

  it("drops sentences whose required term is not in the dictionary at all", () => {
    const items = selectReading(
      [sentence("Palabra fantasma.", ["fantasma"], [])],
      [vocab("hola", 2)],
      mastered,
      { limit: 10, now: NOW },
    );
    expect(items).toHaveLength(0);
  });

  it("puts due-soon reinforcement sentences before plain known ones", () => {
    const items = selectReading(
      [
        sentence("B.", ["hola"], []),
        sentence("A.", ["gracias"], []),
      ],
      [
        vocab("hola", 2, NOW + DUE_SOON_WINDOW_MS - HOUR, 1),
        vocab("gracias", 2, NOW + 30 * 24 * HOUR, 2),
      ],
      mastered,
      { limit: 10, now: NOW },
    );
    expect(items.map((i) => i.text)).toEqual(["B.", "A."]);
  });

  it("includes overdue (due now) words in the reinforcement pool", () => {
    const items = selectReading(
      [sentence("Hola.", ["hola"], [])],
      [vocab("hola", 2, NOW - HOUR)],
      mastered,
      { limit: 10, now: NOW },
    );
    expect(items).toHaveLength(1);
  });

  it("interleaves stretch sentences into a due-soon-heavy session", () => {
    const sents = ["a", "b", "c", "d"].map((t) => sentence(t, [t], []));
    const vs: VocabKnowledge[] = sents.map((_, i) =>
      vocab(sents[i].requiresVocab[0], 2, NOW + 24 * HOUR, i + 1),
    );
    // One stretch candidate whose unknown is in the dictionary, not yet learned.
    sents.push(sentence("nueva", ["nueva"], []));
    vs.push(vocab("nueva", 0, undefined, 9));

    const items = selectReading(sents, vs, mastered, { limit: 5, now: NOW });
    const texts = items.map((i) => i.text);
    expect(texts).toContain("nueva");
    expect(items).toHaveLength(5);
    // Interleaved: stretch appears before the last due-soon sentences.
    expect(texts.indexOf("nueva")).toBeLessThan(4);
  });

  it("orders stretch sentences by the unknown word's due date first", () => {
    const items = selectReading(
      [
        sentence("Z.", ["z"], []),
        sentence("A.", ["a"], []),
      ],
      [
        vocab("z", 1, NOW + HOUR, 1),
        vocab("a", 1, NOW + 2 * HOUR, 2),
      ],
      mastered,
      { limit: 10, now: NOW },
    );
    expect(items.map((i) => i.text)).toEqual(["Z.", "A."]);
  });

  it("respects the limit", () => {
    const sents = ["a", "b", "c", "d", "e"].map((t) => sentence(t, [t], []));
    const vs = sents.map((s, i) => vocab(s.requiresVocab[0], 2, undefined, i + 1));
    const items = selectReading(sents, vs, mastered, { limit: 3, now: NOW });
    expect(items).toHaveLength(3);
  });

  it("returns nothing for an empty bank", () => {
    const items = selectReading([], [], mastered, { limit: 10, now: NOW });
    expect(items).toHaveLength(0);
  });
});

describe("findGlossWord", () => {
  it("matches the inflected form against the citation-form term", () => {
    expect(findGlossWord("Tengo que trabajar mañana.", "tener")).toBe("Tengo");
    expect(findGlossWord("Mi hermano trabaja en la ciudad.", "trabajar")).toBe("trabaja");
  });

  it("ignores the article in noun terms", () => {
    expect(findGlossWord("Hoy es mi cumpleaños.", "el cumpleaños")).toBe("cumpleaños.");
    expect(findGlossWord("El café está caliente.", "el café")).toBe("café");
  });

  it("matches accent-insensitively", () => {
    expect(findGlossWord("Tengo treinta años.", "el año")).toBe("años.");
  });

  it("returns null when there is no confident match", () => {
    // querer -> quiero (stem change breaks the 3-char stem)
    expect(findGlossWord("Quiero comer en el restaurante.", "querer")).toBeNull();
    expect(findGlossWord("Estoy en casa.", "la familia")).toBeNull();
  });
});
