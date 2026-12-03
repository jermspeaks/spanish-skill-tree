import { describe, expect, it } from "vitest";
import {
  containsTerm,
  gradeAnswer,
  normalizeAnswer,
  normalizeToken,
  stemMatch,
  stripDiacritics,
  wordDiff,
  wordOverlap,
} from "./grade";

describe("normalizeAnswer", () => {
  it("trims, lowercases, and strips surrounding punctuation", () => {
    expect(normalizeAnswer("  ¡Hola! ")).toBe("hola");
    expect(normalizeAnswer("¿Cómo estás?")).toBe("cómo estás");
    expect(normalizeAnswer("Estoy bien.")).toBe("estoy bien");
  });

  it("collapses inner whitespace", () => {
    expect(normalizeAnswer("el  gato\n negro")).toBe("el gato negro");
  });
});

describe("stripDiacritics", () => {
  it("removes accents", () => {
    expect(stripDiacritics("está aquí")).toBe("esta aqui");
    expect(stripDiacritics("mañana")).toBe("manana");
  });
});

describe("gradeAnswer", () => {
  it("gives full credit for an exact answer", () => {
    expect(gradeAnswer("el gato negro", "el gato negro")).toBe(1);
    expect(gradeAnswer("Estoy bien.", "estoy bien")).toBe(1);
  });

  it("gives 0.9 when only accents differ", () => {
    expect(gradeAnswer("está aquí", "esta aqui")).toBe(0.9);
    expect(gradeAnswer("teléfono", "telefono")).toBe(0.9);
  });

  it("gives partial credit by word overlap", () => {
    expect(gradeAnswer("el gato negro", "el gato")).toBe(0.67);
    // overlap below 0.5 floors to zero
    expect(gradeAnswer("el gato negro", "gato")).toBe(0);
  });

  it("gives zero for nonsense", () => {
    expect(gradeAnswer("el gato", "xyz")).toBe(0);
    expect(gradeAnswer("el gato", "")).toBe(0);
  });

  it("scores order-insensitive token matches", () => {
    expect(gradeAnswer("el gato negro", "negro el gato")).toBe(1);
  });
});

describe("wordOverlap", () => {
  it("penalizes extra wrong words", () => {
    expect(wordOverlap("el gato", "el gato perro grande")).toBe(2 / 4);
  });
});

describe("normalizeToken", () => {
  it("folds case, accents, and edge punctuation", () => {
    expect(normalizeToken("¿Teléfono?")).toBe("telefono");
    expect(normalizeToken("años.")).toBe("anos");
  });
});

describe("stemMatch", () => {
  it("matches exact and plural forms", () => {
    expect(stemMatch("gato", "gato")).toBe(true);
    expect(stemMatch("anos", "ano")).toBe(true);
  });

  it("matches inflections via a shared stem", () => {
    expect(stemMatch("tengo", "tener")).toBe(true);
    expect(stemMatch("trabajo", "trabajar")).toBe(true);
    expect(stemMatch("alta", "alto")).toBe(true);
  });

  it("rejects unrelated words", () => {
    expect(stemMatch("perro", "gato")).toBe(false);
    expect(stemMatch("quiero", "querer")).toBe(false); // stem change breaks the 3-char stem
  });
});

describe("containsTerm", () => {
  it("detects the term across articles and inflection", () => {
    expect(containsTerm("Tengo dos gatos.", "tener")).toBe(true);
    expect(containsTerm("Tengo dos gatos.", "el gato")).toBe(true);
    expect(containsTerm("Trabajo en la ciudad.", "trabajar")).toBe(true);
  });

  it("returns false when the term is absent", () => {
    expect(containsTerm("Tengo un perro.", "el gato")).toBe(false);
    expect(containsTerm("", "tener")).toBe(false);
  });
});

describe("wordDiff", () => {
  it("marks every token as matching for identical answers", () => {
    const ops = wordDiff("El gato es negro.", "El gato es negro.");
    expect(ops).toEqual([
      { kind: "match", expected: "El", got: "El" },
      { kind: "match", expected: "gato", got: "gato" },
      { kind: "match", expected: "es", got: "es" },
      { kind: "match", expected: "negro.", got: "negro." },
    ]);
  });

  it("reports missing and extra tokens in order", () => {
    const ops = wordDiff("El gato es negro y grande.", "El gato negro.");
    expect(ops).toEqual([
      { kind: "match", expected: "El", got: "El" },
      { kind: "match", expected: "gato", got: "gato" },
      { kind: "missing", expected: "es" },
      { kind: "match", expected: "negro", got: "negro." },
      { kind: "missing", expected: "y" },
      { kind: "missing", expected: "grande." },
    ]);
  });

  it("keeps raw tokens for display while matching through accents", () => {
    const ops = wordDiff("El teléfono está aquí.", "El telefono esta aqui.");
    expect(ops.filter((op) => op.kind === "match")).toHaveLength(4);
    expect(ops[1]).toEqual({ kind: "match", expected: "teléfono", got: "telefono" });
  });

  it("emits extras for a fully different answer", () => {
    const ops = wordDiff("el gato", "xyz");
    expect(ops).toEqual([
      { kind: "missing", expected: "el" },
      { kind: "missing", expected: "gato" },
      { kind: "extra", got: "xyz" },
    ]);
  });
});
