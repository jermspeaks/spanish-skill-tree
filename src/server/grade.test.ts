import { describe, expect, it } from "vitest";
import { gradeAnswer, normalizeAnswer, stripDiacritics, wordOverlap } from "./grade";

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
