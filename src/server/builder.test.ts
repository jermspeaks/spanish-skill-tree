import { describe, expect, it } from "vitest";
import {
  nextUtcMidnight,
  rankFor,
  remainingToday,
  selectBuilderWords,
  startOfUtcDay,
  type BuilderCandidate,
  type ConceptStatus,
} from "./builder";

const DAY = 86_400_000;
const NOW = Date.UTC(2026, 11, 4, 12, 0, 0);

function candidate(id: number, term: string): BuilderCandidate {
  return { id, term, translation: `${term} (en)`, exampleSentence: `${term} ejemplo.` };
}

const concepts: ConceptStatus[] = [
  { id: "mastered-c", introducesVocab: ["la familia", "el café"], status: "mastered" },
  { id: "current-c", introducesVocab: ["gustar"], status: "in_progress" },
  { id: "locked-c", introducesVocab: ["el subjuntivo"], status: "locked" },
];

describe("rankFor", () => {
  it("ranks words from reached concepts as 0", () => {
    expect(rankFor("la familia", concepts)).toBe(0);
    expect(rankFor("gustar", concepts)).toBe(0);
  });

  it("ranks locked-concept and orphan words as 1", () => {
    expect(rankFor("el subjuntivo", concepts)).toBe(1);
    expect(rankFor("whatever", concepts)).toBe(1);
  });
});

describe("selectBuilderWords", () => {
  it("puts reached-concept words first, both groups by id", () => {
    const cands = [
      candidate(4, "el subjuntivo"), // locked concept
      candidate(2, "gustar"), // in-progress concept
      candidate(1, "la familia"), // mastered concept
      candidate(3, "orphan"),
    ];
    const picked = selectBuilderWords(cands, concepts, { limit: 10 });
    expect(picked.map((c) => c.id)).toEqual([1, 2, 3, 4]);
  });

  it("respects the limit", () => {
    const cands = [1, 2, 3, 4, 5].map((i) => candidate(i, `w${i}`));
    expect(selectBuilderWords(cands, [], { limit: 3 })).toHaveLength(3);
  });
});

describe("remainingToday", () => {
  it("counts only today's learned words against the limit", () => {
    const learned = [NOW - 1000, NOW - DAY - 1000, NOW - 2 * DAY];
    expect(remainingToday(learned, NOW, 30)).toEqual({ remaining: 29, learnedToday: 1 });
  });

  it("caps the remaining at zero", () => {
    const learned = [NOW - 1000, NOW - 2000];
    expect(remainingToday(learned, NOW, 1).remaining).toBe(0);
  });
});

describe("day boundaries", () => {
  it("startOfUtcDay floors to midnight", () => {
    expect(startOfUtcDay(Date.UTC(2026, 11, 4, 15, 30))).toBe(Date.UTC(2026, 11, 4));
  });

  it("nextUtcMidnight is tomorrow's due time", () => {
    expect(nextUtcMidnight(Date.UTC(2026, 11, 4, 15, 0))).toBe(Date.UTC(2026, 11, 5));
  });
});
