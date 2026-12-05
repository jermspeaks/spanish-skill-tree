export type VocabCardState = {
  due: number;
  state: number; // 0 new / 1 learning / 2 review / 3 relearning
  reps: number;
  lapses: number;
  stability: number;
  difficulty: number;
  usesCount: number;
};

export type VocabEntry = {
  id: number;
  term: string;
  translation: string;
  partOfSpeech: string | null;
  /** noun gender: m / f / null */
  gender: string | null;
  exampleSentence: string | null;
  tags: string[];
  card: VocabCardState | null;
};

export const CARD_STATE_LABEL: Record<number, string> = {
  0: "new",
  1: "learning",
  2: "review",
  3: "relearning",
};
