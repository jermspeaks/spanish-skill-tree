import { describe, expect, it } from "vitest";
import { gradeExercise, pickVariation, toView, type ExerciseRow } from "./exercises";

function row(overrides: Partial<ExerciseRow> = {}): ExerciseRow {
  return {
    id: "possessives:long-forms-mio#0",
    concept_id: "possessives",
    idx: 3,
    family_id: "long-forms-mio",
    variant: 0,
    kind: "fill",
    scenario: "mío after ser",
    prompt: "El coche es ___. (mine)",
    answer: "mío",
    accept: JSON.stringify([]),
    en: "The car is mine.",
    hint: null,
    ...overrides,
  };
}

describe("gradeExercise", () => {
  it("scores the authored answer", () => {
    expect(gradeExercise(row(), "mío")).toBe(1);
  });

  it("accepts authored alternates", () => {
    const r = row({ answer: "¿Es tuyo este diccionario?", accept: JSON.stringify(["¿Este diccionario es tuyo?"]) });
    expect(gradeExercise(r, "¿Este diccionario es tuyo?")).toBe(1);
  });

  it("gives accent-misses 0.9, wrong answers 0", () => {
    expect(gradeExercise(row(), "mio")).toBe(0.9);
    expect(gradeExercise(row(), "tuyo")).toBe(0);
  });

  it("gives multi-word translation answers accent tolerance", () => {
    const r = row({ answer: "Mi casa es pequeña y tu casa es grande." });
    expect(gradeExercise(r, "Mi casa es pequeña y tu casa es grande")).toBe(1);
    expect(gradeExercise(r, "mi casa es pequena y tu casa es grande")).toBe(0.9);
  });
});

describe("pickVariation", () => {
  it("rotates variations by the miss count, staying deterministic", () => {
    const rows = [
      row({ id: "x#0", variant: 0 }),
      row({ id: "x#1", variant: 1 }),
      row({ id: "x#2", variant: 2 }),
    ];
    expect(pickVariation(rows, 0)?.id).toBe("x#0");
    expect(pickVariation(rows, 1)?.id).toBe("x#1");
    expect(pickVariation(rows, 2)?.id).toBe("x#2");
    expect(pickVariation(rows, 3)?.id).toBe("x#0");
  });

  it("sorts by variant regardless of row order and handles empty", () => {
    const rows = [
      row({ id: "x#2", variant: 2 }),
      row({ id: "x#0", variant: 0 }),
    ];
    expect(pickVariation(rows, 1)?.id).toBe("x#2");
    expect(pickVariation([], 0)).toBeNull();
  });
});

describe("toView", () => {
  it("strips answers for the client", () => {
    const v = toView(row());
    expect(v).toEqual({
      id: "possessives:long-forms-mio#0",
      kind: "fill",
      prompt: "El coche es ___. (mine)",
      en: "The car is mine.",
      hint: null,
    });
  });
});
