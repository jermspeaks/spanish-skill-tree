import {
  createEmptyCard,
  fsrs,
  generatorParameters,
  type Card,
  type Grade,
  type RecordLogItem,
  type State,
} from "ts-fsrs";
import { z } from "zod";

/**
 * FSRS scheduling service. Pure functions over card rows — unit-tested.
 * The Worker computes the next card state on every grade submission;
 * D1 just stores it.
 */

const params = generatorParameters({ enable_fuzz: false });
const scheduler = fsrs(params);

/** Shape of a vocab_card_state row (mirrors ts-fsrs Card + uses_count). */
export const cardStateRowSchema = z.object({
  vocab_id: z.number(),
  due: z.number(),
  stability: z.number(),
  difficulty: z.number(),
  elapsed_days: z.number(),
  scheduled_days: z.number(),
  reps: z.number(),
  lapses: z.number(),
  state: z.number(), // 0 new / 1 learning / 2 review / 3 relearning
  last_review: z.number().nullable(),
  uses_count: z.number(),
  learning_steps: z.number(),
});

export type CardStateRow = z.infer<typeof cardStateRowSchema>;

/** Row -> ts-fsrs Card. */
export function rowToCard(row: CardStateRow): Card {
  return {
    due: new Date(row.due),
    stability: row.stability,
    difficulty: row.difficulty,
    elapsed_days: row.elapsed_days,
    scheduled_days: row.scheduled_days,
    reps: row.reps,
    lapses: row.lapses,
    state: row.state as State,
    last_review: row.last_review ? new Date(row.last_review) : undefined,
    learning_steps: row.learning_steps,
  };
}

/** ts-fsrs Card -> row fields (everything except vocab_id / uses_count). */
export function cardToRowFields(card: Card): Omit<CardStateRow, "vocab_id" | "uses_count"> {
  return {
    due: card.due.getTime(),
    stability: card.stability,
    difficulty: card.difficulty,
    elapsed_days: card.elapsed_days,
    scheduled_days: card.scheduled_days,
    reps: card.reps,
    lapses: card.lapses,
    state: card.state,
    last_review: card.last_review ? card.last_review.getTime() : null,
    learning_steps: card.learning_steps,
  };
}

/** A fresh card for a newly-introduced word. */
export function newCard(now: Date = new Date()): Card {
  return createEmptyCard(now);
}

/** Apply a grade (1 again / 2 hard / 3 good / 4 easy) at `now`. */
export function reviewCard(card: Card, grade: Grade, now: Date): RecordLogItem {
  return scheduler.repeat(card, now)[grade];
}
