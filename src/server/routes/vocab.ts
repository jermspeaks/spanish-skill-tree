import { Hono } from "hono";
import { z } from "zod";
import type { AppEnv } from "../middleware/access";
import { cardToRowFields, newCard, reviewCard, rowToCard } from "../fsrs";
import type { VocabEntry } from "../../shared/vocab";

export const vocabRoutes = new Hono<AppEnv>();

const vocabRowSchema = z.object({
  id: z.number(),
  term: z.string(),
  translation: z.string(),
  part_of_speech: z.string().nullable(),
  gender: z.string().nullable(),
  example_sentence: z.string().nullable(),
  tags: z.string(),
});

const joinedRowSchema = z.object({
  ...vocabRowSchema.shape,
  vocab_id: z.number().nullable(),
  due: z.number().nullable(),
  stability: z.number().nullable(),
  difficulty: z.number().nullable(),
  elapsed_days: z.number().nullable(),
  scheduled_days: z.number().nullable(),
  reps: z.number().nullable(),
  lapses: z.number().nullable(),
  state: z.number().nullable(),
  last_review: z.number().nullable(),
  uses_count: z.number().nullable(),
});

function toEntry(r: z.infer<typeof joinedRowSchema>): VocabEntry {
  const card =
    r.vocab_id !== null && r.due !== null
      ? {
          due: r.due,
          state: r.state ?? 0,
          reps: r.reps ?? 0,
          lapses: r.lapses ?? 0,
          stability: r.stability ?? 0,
          difficulty: r.difficulty ?? 0,
          usesCount: r.uses_count ?? 0,
        }
      : null;
  return {
    id: r.id,
    term: r.term,
    translation: r.translation,
    partOfSpeech: r.part_of_speech,
    gender: r.gender,
    exampleSentence: r.example_sentence,
    tags: JSON.parse(r.tags),
    card,
  };
}

const JOIN_SELECT = `
  SELECT v.id, v.term, v.translation, v.part_of_speech, v.gender, v.example_sentence, v.tags,
         s.vocab_id, s.due, s.stability, s.difficulty, s.elapsed_days,
         s.scheduled_days, s.reps, s.lapses, s.state, s.last_review, s.uses_count
  FROM vocabulary v
  LEFT JOIN vocab_card_state s ON s.vocab_id = v.id`;

/** Full dictionary with card state. */
vocabRoutes.get("/api/vocabulary", async (c) => {
  const res = await c.env.DB.prepare(`${JOIN_SELECT} ORDER BY v.term`).all();
  const rows = joinedRowSchema.array().parse(res.results);
  return c.json({ entries: rows.map(toEntry) });
});

/** Today's review queue: cards due now or earlier, soonest first. */
vocabRoutes.get("/api/review/queue", async (c) => {
  const now = Date.now();
  const limit = Math.min(Number(c.req.query("limit") ?? 20), 50);
  const res = await c.env.DB.prepare(
    `${JOIN_SELECT} WHERE s.due IS NOT NULL AND s.due <= ? ORDER BY s.due LIMIT ?`,
  )
    .bind(now, limit)
    .all();
  const rows = joinedRowSchema.array().parse(res.results);
  return c.json({ entries: rows.map(toEntry), ts: now });
});

const addBodySchema = z.object({
  term: z.string().min(1),
  translation: z.string().min(1),
  partOfSpeech: z.string().optional(),
  gender: z.enum(["m", "f"]).nullable().optional(),
  exampleSentence: z.string().optional(),
  tags: z.array(z.string()).default([]),
});

/** Add a word; it starts as a fresh FSRS card. */
vocabRoutes.post("/api/vocabulary", async (c) => {
  const body = addBodySchema.parse(await c.req.json());
  const db = c.env.DB;

  const existing = await db
    .prepare("SELECT id FROM vocabulary WHERE term = ?")
    .bind(body.term)
    .first<{ id: number }>();
  if (existing) {
    return c.json({ error: "term already in dictionary", id: existing.id }, 409);
  }

  const inserted = await db
    .prepare(
      "INSERT INTO vocabulary (term, translation, part_of_speech, gender, example_sentence, tags, added_at) VALUES (?, ?, ?, ?, ?, ?, ?)",
    )
    .bind(
      body.term,
      body.translation,
      body.partOfSpeech ?? null,
      body.gender ?? null,
      body.exampleSentence ?? null,
      JSON.stringify(body.tags),
      Date.now(),
    )
    .run();

  const id = inserted.meta.last_row_id;
  const card = newCard();
  const now = Date.now();
  await db
    .prepare(
      "INSERT INTO vocab_card_state (vocab_id, due, stability, difficulty, elapsed_days, scheduled_days, reps, lapses, state, last_review, uses_count, learning_steps, source, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?, 'user', ?)",
    )
    .bind(
      id,
      card.due.getTime(),
      card.stability,
      card.difficulty,
      card.elapsed_days,
      card.scheduled_days,
      card.reps,
      card.lapses,
      card.state,
      null,
      card.learning_steps,
      now,
    )
    .run();

  return c.json({ id }, 201);
});

const gradeBodySchema = z.object({
  grade: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
});

/** Submit a review grade (1 again / 2 hard / 3 good / 4 easy). */
vocabRoutes.post("/api/vocabulary/:id/review", async (c) => {
  const vocabId = Number(c.req.param("id"));
  const { grade } = gradeBodySchema.parse(await c.req.json());
  const db = c.env.DB;

  const row = await db
    .prepare("SELECT * FROM vocab_card_state WHERE vocab_id = ?")
    .bind(vocabId)
    .first();
  if (!row) {
    return c.json({ error: "card not found" }, 404);
  }
  const parsed = z
    .object({
      vocab_id: z.number(),
      due: z.number(),
      stability: z.number(),
      difficulty: z.number(),
      elapsed_days: z.number(),
      scheduled_days: z.number(),
      reps: z.number(),
      lapses: z.number(),
      state: z.number(),
      last_review: z.number().nullable(),
      uses_count: z.number(),
      learning_steps: z.number(),
    })
    .parse(row);

  const now = new Date();
  const next = reviewCard(rowToCard(parsed), grade, now).card;
  const f = cardToRowFields(next);

  await db
    .prepare(
      `UPDATE vocab_card_state
       SET due = ?, stability = ?, difficulty = ?, elapsed_days = ?,
           scheduled_days = ?, reps = ?, lapses = ?, state = ?, last_review = ?
       WHERE vocab_id = ?`,
    )
    .bind(
      f.due,
      f.stability,
      f.difficulty,
      f.elapsed_days,
      f.scheduled_days,
      f.reps,
      f.lapses,
      f.state,
      f.last_review,
      vocabId,
    )
    .run();

  return c.json({ card: f, gradedAt: now.getTime() });
});
