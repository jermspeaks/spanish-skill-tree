import { describe, expect, it } from "vitest";
import { computeStreak, dueBucket, dueForecast, isKnownState, utcDay } from "./stats";

const DAY = 86_400_000;
const NOW = Date.UTC(2026, 11, 3, 15, 0, 0); // Dec 3 2026, 15:00 UTC

describe("computeStreak", () => {
  it("counts consecutive active days ending today", () => {
    const ts = [NOW, NOW - DAY, NOW - 2 * DAY];
    expect(computeStreak(ts, NOW)).toBe(3);
  });

  it("is still alive when today has no activity but yesterday did", () => {
    const ts = [NOW - DAY, NOW - 2 * DAY];
    expect(computeStreak(ts, NOW)).toBe(2);
  });

  it("breaks at the first gap", () => {
    const ts = [NOW, NOW - DAY, NOW - 3 * DAY];
    expect(computeStreak(ts, NOW)).toBe(2);
  });

  it("is zero with no activity", () => {
    expect(computeStreak([], NOW)).toBe(0);
  });

  it("collapses multiple sessions on one day", () => {
    const ts = [NOW, NOW - 3_600_000, NOW - DAY, NOW - DAY - 1];
    expect(computeStreak(ts, NOW)).toBe(2);
  });
});

describe("dueBucket / dueForecast", () => {
  it("sorts dues into the right buckets", () => {
    expect(dueBucket(NOW - 1, NOW)).toBe("overdue");
    expect(dueBucket(NOW + 3_600_000, NOW)).toBe("today");
    expect(dueBucket(NOW + 2 * DAY, NOW)).toBe("next3days");
    expect(dueBucket(NOW + 5 * DAY, NOW)).toBe("next7days");
    expect(dueBucket(NOW + 9 * DAY, NOW)).toBe("later");
  });

  it("rolls the forecast up in display order", () => {
    const f = dueForecast([NOW - 1, NOW - 2, NOW + 3_600_000, NOW + 2 * DAY, NOW + 5 * DAY, NOW + 9 * DAY], NOW);
    expect(f).toEqual({ overdue: 2, today: 1, next3days: 1, next7days: 1, later: 1 });
    expect(dueForecast([], NOW)).toEqual({ overdue: 0, today: 0, next3days: 0, next7days: 0, later: 0 });
  });
});

describe("helpers", () => {
  it("utcDay buckets by UTC date", () => {
    expect(utcDay(Date.UTC(2026, 11, 3, 23, 59))).toBe("2026-12-03");
    expect(utcDay(Date.UTC(2026, 11, 4, 0, 0))).toBe("2026-12-04");
  });

  it("isKnownState matches review/relearning only", () => {
    expect(isKnownState(2)).toBe(true);
    expect(isKnownState(3)).toBe(true);
    expect(isKnownState(0)).toBe(false);
    expect(isKnownState(1)).toBe(false);
    expect(isKnownState(null)).toBe(false);
  });
});
