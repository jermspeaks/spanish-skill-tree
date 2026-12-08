import { z } from "zod";
import type { GraphPayload, LessonPayload } from "../shared/graph";
import type { VocabEntry } from "../shared/vocab";
import type { ReadingItem } from "../server/reading";
import type { WritingItem, WritingResult } from "../server/writing";
import type { DueBucket } from "../server/stats";
import type { BuilderCandidate } from "../server/builder";

export type ConjugateItem = {
  id: string;
  verb: string;
  verbEn: string;
  tense: string;
  tenseEn: string;
  person: string;
  pronoun: string;
};

export type ConjugateSession = { items: ConjugateItem[]; availableTenses: string[] };

export type ConjugateCheck = { expected: string; alsoAccepted?: string[]; score: number };

export type ConjugateComplete = {
  score: number;
  results: { verb: string; tense: string; person: string; expected: string; alsoAccepted?: string[]; text: string; score: number }[];
};

export type ReaderStorySummary = {
  id: string;
  level: string;
  title: string;
  wordCount: number;
  chapterCount: number;
  coverage: number;
  unknownDistinct: number;
  fit: string;
  chapter: number;
};

export type ReaderGloss = {
  term: string;
  translation: string;
  vocabId: number;
  state: number | null;
  gender?: string | null;
  approximate: boolean;
} | null;

export type ReaderChapter = { title: string; paragraphs: string[] };

export type ReaderStoryText = {
  id: string;
  level: string;
  title: string;
  chapters: ReaderChapter[];
};

/** Dictionary lookup result for the add-word flow. */
export type LookupResult = {
  source: "dictionary" | "wiktionary" | "ai" | "none";
  term: string;
  gender: "m" | "f" | null;
  entries: { pos: string; gloss: string }[];
};

export type PracticeRule = { id: string; title: string; choiceCount: number; writeCount: number };

export type PracticeItem =
  | { itemId: string; kind: "choice"; es: string; options: string[]; answer: string; en: string }
  | { itemId: string; kind: "write"; en: string };

export type PracticeSession = {
  id: string;
  title: string;
  mnemonic: string;
  conceptIds: string[];
  items: PracticeItem[];
};

export type PracticeSubmitResult = {
  score: number;
  results: { itemId: string; kind: string; expected: string; got: string; score: number }[];
};

async function request<T>(method: string, path: string, body?: unknown): Promise<T> {
  const r = await fetch(path, {
    method,
    headers: body ? { "Content-Type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return (await r.json()) as T;
}

export const api = {
  graph: () => request<GraphPayload>("GET", "/api/graph"),
  lesson: (id: string) => request<LessonPayload>("GET", `/api/lesson/${id}`),
  exercises: (conceptId: string) =>
    request<ExercisePayload>("GET", `/api/concept/${conceptId}/exercises`),
  checkExercise: (conceptId: string, itemId: string, text: string) =>
    request<{ expected: string; score: number }>(
      "POST",
      `/api/concept/${conceptId}/exercises/check`,
      { itemId, text },
    ),
  submitExercises: (
    conceptId: string,
    answers: { itemId: string; text: string }[],
  ) =>
    request<ExerciseResult>("POST", `/api/concept/${conceptId}/exercises`, { answers }),
  mistakesQueue: () => request<{ items: MistakeItem[] }>("GET", "/api/practice/mistakes"),
  submitMistakes: (
    answers: { familyId: string; conceptId: string; text: string }[],
  ) =>
    request<{ results: { familyId: string; expected: string; got: string; score: number }[] }>(
      "POST",
      "/api/practice/mistakes",
      { answers },
    ),
  me: () => request<{ email: string }>("GET", "/api/me"),
  vocabulary: () => request<{ entries: VocabEntry[] }>("GET", "/api/vocabulary"),
  reviewQueue: (limit = 20) =>
    request<{ entries: VocabEntry[]; ts: number }>("GET", `/api/review/queue?limit=${limit}`),
  addWord: (body: {
    term: string;
    translation: string;
    partOfSpeech?: string;
    gender?: "m" | "f" | null;
    exampleSentence?: string;
    tags?: string[];
  }) => request<{ id: number }>("POST", "/api/vocabulary", body),
  grade: (vocabId: number, grade: 1 | 2 | 3 | 4) =>
    request<{ card: unknown }>("POST", `/api/vocabulary/${vocabId}/review`, { grade }),
  readingSession: (limit = 10) =>
    request<{ items: ReadingItem[] }>("GET", `/api/reading/session?limit=${limit}`),
  completeReading: (
    results: {
      text: string;
      understood: boolean;
      unknown: { term: string; action: "knew-it" | "added" | "skipped" } | null;
    }[],
  ) => request<{ recorded: boolean; score: number }>("POST", "/api/reading/complete", { results }),
  writingSession: (limit = 8) =>
    request<{ items: WritingItem[] }>("GET", `/api/writing/session?limit=${limit}`),
  checkWriting: (itemId: string, text: string) =>
    request<{ result: WritingResult }>("POST", "/api/writing/check", { itemId, text }),
  completeWriting: (
    results: { itemId: string; text: string; accepted: boolean }[],
  ) =>
    request<{ score: number; results: WritingResult[]; usedVocabIds: number[] }>(
      "POST",
      "/api/writing/complete",
      { results },
    ),
  stats: () => request<StatsPayload>("GET", "/api/stats"),
  builderQueue: () =>
    request<{
      items: BuilderCandidate[];
      learnedToday: number;
      dailyLimit: number;
      remaining: number;
    }>("GET", "/api/builder/queue"),
  builderLearn: (vocabId: number, grade: 1 | 2 | 3 | 4) =>
    request<{ learned: number; due: number; state: number }>(
      "POST",
      "/api/builder/learn",
      { vocabId, grade },
    ),
  practiceRules: () => request<{ rules: PracticeRule[] }>("GET", "/api/practice"),
  practiceSession: (id: string) => request<PracticeSession>("GET", `/api/practice/${id}`),
  submitPractice: (
    id: string,
    body: {
      choice: { itemId: string; chosen: string }[];
      write: { itemId: string; text: string }[];
    },
  ) => request<PracticeSubmitResult>("POST", `/api/practice/${id}/submit`, body),
  conjugateSession: (limit = 12, tenses: string[] = []) =>
    request<ConjugateSession>(
      "GET",
      `/api/conjugate/session?limit=${limit}${tenses.length > 0 ? `&tenses=${tenses.join(",")}` : ""}`,
    ),
  conjugateCheck: (body: { verb: string; tense: string; person: string; text: string }) =>
    request<ConjugateCheck>("POST", "/api/conjugate/check", body),
  conjugateComplete: (
    results: { verb: string; tense: string; person: string; text: string }[],
  ) => request<ConjugateComplete>("POST", "/api/conjugate/complete", { results }),
  readersLibrary: () => request<{ stories: ReaderStorySummary[] }>("GET", "/api/readers/library"),
  readersGloss: (token: string) => request<{ gloss: ReaderGloss }>("POST", "/api/readers/gloss", { token }),
  readersProgress: (storyId: string, chapter: number) =>
    request<{ saved: boolean }>("POST", "/api/readers/progress", { storyId, chapter }),
  lookup: (term: string) =>
    request<LookupResult>(
      "GET",
      `/api/dictionary/lookup?term=${encodeURIComponent(term)}`,
    ),
  translateSentences: (sentences: string[]) =>
    request<{ translations: string[] }>("POST", "/api/reading/translate", { sentences }),
};

/** Static story asset — fetched outside `request` and validated with zod. */
export const readerChapterSchema: z.ZodType<ReaderChapter> = z.object({
  title: z.string(),
  paragraphs: z.array(z.string()),
});

export async function fetchReaderStory(id: string): Promise<ReaderStoryText> {
  const res = await fetch(`/readers/${encodeURIComponent(id)}.json`);
  if (!res.ok) throw new Error(`story not found (${res.status})`);
  const body = z
    .object({
      id: z.string(),
      level: z.string(),
      title: z.string(),
      chapters: z.array(readerChapterSchema),
    })
    .parse(await res.json());
  return body;
}

export type StatsPayload = {
  streak: number;
  calendar: { day: string; count: number }[];
  todayActive: boolean;
  forecast: Record<DueBucket, number>;
  dictionary: {
    total: number;
    known: number;
    addedLastDay: number;
    addedLastWeek: number;
    addedLastMonth: number;
  };
  concepts: { id: string; title: string; sortKey: number; status: string; mastery: number }[];
  statusCounts: Record<string, number>;
  usage: {
    mostUsed: { term: string; translation: string; uses_count: number; reps: number }[];
    leastUsed: { term: string; translation: string; uses_count: number; reps: number }[];
  };
  attempts: { kind: string; n: number }[];
  ts: number;
};

type ExercisePayload = {
  conceptId: string;
  title: string;
  fallback: boolean;
  items: { id: string; kind: string; prompt: string; en: string | null; hint: string | null }[];
};

export type ExerciseResult = {
  score: number;
  mastered: boolean;
  results: { itemId: string; kind: string; expected: string; got: string; score: number }[];
  unlocked: { id: string; title: string }[];
};

export type MistakeItem = {
  id: string;
  kind: string;
  prompt: string;
  en: string | null;
  hint: string | null;
  scenario: string;
  conceptId: string;
  conceptTitle: string;
  familyId: string;
};
