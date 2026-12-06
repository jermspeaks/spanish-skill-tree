/**
 * Vocabulary-builder word selection. Pure functions — unit-tested.
 *
 * The builder introduces new words (dictionary entries with no FSRS card
 * yet), preferring words tied to concepts the learner has reached: words
 * from mastered or in-progress concepts come first, locked-concept words
 * trail. Words are grouped by the concept (functional theme) that
 * introduces them so a day's batch is coherent rather than scattered.
 * Deterministic within a group.
 */

export type BuilderCandidate = {
  id: number;
  term: string;
  translation: string;
  exampleSentence: string | null;
  /** functional group: title of the concept introducing this word */
  group: string | null;
};

export type ConceptStatus = {
  id: string;
  introducesVocab: string[];
  status: string; // locked | available | in_progress | mastered
  title: string;
  sortKey: number;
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

/** The concept introducing this word (any status), or null. */
export function groupFor(
  term: string,
  concepts: ConceptStatus[],
): { title: string; sortKey: number } | null {
  const norm = term.toLowerCase();
  let any: { title: string; sortKey: number } | null = null;
  for (const c of concepts) {
    if (!c.introducesVocab.some((t) => t.toLowerCase() === norm)) continue;
    const reached =
      c.status === "mastered" || c.status === "in_progress" || c.status === "available";
    if (reached) return { title: c.title, sortKey: c.sortKey };
    any ??= { title: c.title, sortKey: c.sortKey };
  }
  return any;
}

/**
 * Order candidates: reached-concept words first, grouped by theme
 * (curriculum order), then the rest. Candidates are already the no-card
 * pool — selection just ranks, groups, and slices.
 */
export function selectBuilderWords(
  candidates: BuilderCandidate[],
  concepts: ConceptStatus[],
  opts: { limit: number },
): BuilderCandidate[] {
  const sortKeyByTerm = new Map<string, number>();
  const reached: BuilderCandidate[] = [];
  const rest: BuilderCandidate[] = [];
  for (const c of candidates) {
    const rank = rankFor(c.term, concepts);
    const group = groupFor(c.term, concepts);
    if (group) sortKeyByTerm.set(c.term.toLowerCase(), group.sortKey);
    (rank === 0 ? reached : rest).push({ ...c, group: group?.title ?? null });
  }
  const byGroupThenId = (a: BuilderCandidate, b: BuilderCandidate) =>
    (sortKeyByTerm.get(a.term.toLowerCase()) ?? 1e12) -
      (sortKeyByTerm.get(b.term.toLowerCase()) ?? 1e12) ||
    a.id - b.id;
  reached.sort(byGroupThenId);
  rest.sort(byGroupThenId);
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

export const DAILY_LIMIT = 30;
