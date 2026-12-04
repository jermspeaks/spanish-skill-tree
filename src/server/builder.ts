/**
 * Vocabulary-builder word selection. Pure functions — unit-tested.
 *
 * The builder introduces new words (dictionary entries with no FSRS card
 * yet), preferring words tied to concepts the learner has reached: words
 * from mastered or in-progress concepts come first, locked-concept words
 * trail. Deterministic (by id within a rank) so sessions are stable.
 */

export type BuilderCandidate = {
  id: number;
  term: string;
  translation: string;
  exampleSentence: string | null;
};

export type ConceptStatus = {
  id: string;
  introducesVocab: string[];
  status: string; // locked | available | in_progress | mastered
};

/** Rank for a word: 0 = reached concept (mastered/in-progress/available), 1 = locked or no concept. */
export function rankFor(term: string, concepts: ConceptStatus[]): 0 | 1 {
  const norm = term.toLowerCase();
  for (const c of concepts) {
    const reached = c.status === "mastered" || c.status === "in_progress" || c.status === "available";
    if (!reached) continue;
    if (c.introducesVocab.some((t) => t.toLowerCase() === norm)) return 0;
  }
  return 1;
}

/**
 * Order candidates: reached-concept words first, then the rest; both
 * groups in dictionary (id) order. Candidates are already the no-card
 * pool — selection just ranks and slices.
 */
export function selectBuilderWords(
  candidates: BuilderCandidate[],
  concepts: ConceptStatus[],
  opts: { limit: number },
): BuilderCandidate[] {
  const reached: BuilderCandidate[] = [];
  const rest: BuilderCandidate[] = [];
  for (const c of candidates) {
    (rankFor(c.term, concepts) === 0 ? reached : rest).push(c);
  }
  const byId = (a: BuilderCandidate, b: BuilderCandidate) => a.id - b.id;
  reached.sort(byId);
  rest.sort(byId);
  return [...reached, ...rest].slice(0, Math.max(0, opts.limit));
}

/** UTC midnight of the day containing `ts` — the daily-limit boundary. */
export function startOfUtcDay(ts: number): number {
  return Math.floor(ts / 86_400_000) * 86_400_000;
}

/** How many builder words may still be introduced today. */
export function remainingToday(
  learnedTimestamps: number[],
  now: number,
  dailyLimit: number,
): { remaining: number; learnedToday: number } {
  const start = startOfUtcDay(now);
  const learnedToday = learnedTimestamps.filter((t) => t >= start).length;
  return { remaining: Math.max(0, dailyLimit - learnedToday), learnedToday };
}

/** Tomorrow's UTC midnight — when builder-introduced cards come due. */
export function nextUtcMidnight(ts: number): number {
  return startOfUtcDay(ts) + 86_400_000;
}

export const DAILY_LIMIT = 30;
