/**
 * Lesson exercise grading + mistake-practice variation picking. Pure —
 * unit-tested; the route composes these with DB rows.
 */

import { z } from "zod";
import { gradeAnswer } from "./grade";

export const exerciseRowSchema = z.object({
  id: z.string(),
  concept_id: z.string(),
  idx: z.number(),
  family_id: z.string(),
  variant: z.number(),
  kind: z.string(),
  scenario: z.string(),
  prompt: z.string(),
  answer: z.string(),
  accept: z.string(),
  en: z.string().nullable(),
  hint: z.string().nullable(),
});

export type ExerciseRow = z.infer<typeof exerciseRowSchema>;

/** An exercise as the client sees it (no answers). */
export type ExerciseView = {
  id: string;
  kind: string;
  prompt: string;
  en: string | null;
  hint: string | null;
};

export function toView(row: ExerciseRow): ExerciseView {
  return {
    id: row.id,
    kind: row.kind,
    prompt: row.prompt,
    en: row.en,
    hint: row.hint,
  };
}

/**
 * Grade one exercise: the authored answer plus its accept-alternates all
 * count, best score wins. 1.0 exact / 0.9 accent-ignored / word overlap.
 */
export function gradeExercise(row: ExerciseRow, got: string): number {
  const accepted = JSON.parse(row.accept) as string[];
  const scores = [row.answer, ...accepted].map((a) => gradeAnswer(a, got));
  return Math.max(...scores, 0);
}

/** Which variation mistake practice serves for a family (rotates by misses). */
export function pickVariation(rows: ExerciseRow[], misses: number): ExerciseRow | null {
  if (rows.length === 0) return null;
  const variants = rows.slice().sort((a, b) => a.variant - b.variant);
  return variants[misses % variants.length];
}
