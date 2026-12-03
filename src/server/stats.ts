/**
 * Stats computations. Pure functions — unit-tested, no DB here.
 * All day math is UTC; the single user's streak is about daily rhythm,
 * not timezone precision.
 */

/** The UTC date string ("2026-12-03") for an epoch-ms timestamp. */
export function utcDay(ts: number): string {
  return new Date(ts).toISOString().slice(0, 10);
}

/** UTC midnight of the day containing `ts`. */
export function startOfUtcDay(ts: number): number {
  return Math.floor(ts / 86_400_000) * 86_400_000;
}

/**
 * Consecutive-day streak ending at `now`. A day counts as active if any
 * attempt or review happened on it. If today has no activity yet, the
 * streak is still alive as long as yesterday was active — it just ends
 * at yesterday until today's first session lands.
 */
export function computeStreak(activityTimestamps: number[], now: number): number {
  const days = new Set(activityTimestamps.map(utcDay));
  if (days.size === 0) return 0;

  const today = startOfUtcDay(now);
  const todayActive = days.has(utcDay(now));
  const cursor = todayActive ? today : today - 86_400_000;

  // Count consecutive active days ending at the cursor.
  let streak = 0;
  let day = cursor;
  while (days.has(utcDay(day))) {
    streak += 1;
    day -= 86_400_000;
  }
  return streak;
}

export type DueBucket = "overdue" | "today" | "next3days" | "next7days" | "later";

/** Which forecast bucket a due timestamp falls into. */
export function dueBucket(due: number, now: number): DueBucket {
  if (due <= now) return "overdue";
  const endOfToday = startOfUtcDay(now) + 86_400_000;
  if (due < endOfToday) return "today";
  if (due < now + 3 * 86_400_000) return "next3days";
  if (due < now + 7 * 86_400_000) return "next7days";
  return "later";
}

/** Count cards per forecast bucket, in display order. */
export function dueForecast(dues: number[], now: number): Record<DueBucket, number> {
  const forecast: Record<DueBucket, number> = {
    overdue: 0,
    today: 0,
    next3days: 0,
    next7days: 0,
    later: 0,
  };
  for (const due of dues) forecast[dueBucket(due, now)] += 1;
  return forecast;
}

/** true when a card state counts as "known" (review / relearning). */
export function isKnownState(state: number | null): boolean {
  return state === 2 || state === 3;
}
