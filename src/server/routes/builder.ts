import { Hono } from "hono";
import { z } from "zod";
import type { AppEnv } from "../middleware/access";
import { cardToRowFields, newCard, reviewCard } from "../fsrs";
import {
  DAILY_LIMIT,
  remainingToday,
  selectBuilderWords,
  startOfUtcDay,
  type BuilderCandidate,
  type ConceptStatus,
} from "../builder";

export const builderRoutes = new Hono<AppEnv>();

/**
 * Vocabulary builder: introduces ~30 new words a day, separate from the
 * FSRS review queue. Introduction is a real first FSRS review: the reader
 * sees the word, reveals the meaning, then rates recall — the algorithm
 * schedules the next step (learning steps keep same-day words in today's
 * review queue; no artificial "come back tomorrow").
 *
 * GET  /api/builder/queue — today's batch (unlearned words, ranked by
 *                           concept reachability) + daily-cap info.
 * POST /api/builder/learn — create the card and apply the first FSRS grade.
 */

const candidateRowSchema = z.object({
  id: z.number(),
  term: z.string(),
  translation: z.string(),
  example_sentence: z.string().nullable(),
});

const conceptRowSchema = z.object({
  id: z.string(),
  introduces_vocab: z.string(),
  status: z.string().nullable(),
  title: z.string(),
  sort_key: z.number(),
});

/** Today's batch: unlearned words, ranked by concept reachability. */
builderRoutes.get("/api/builder/queue", async (c) => {
  const db = c.env.DB;
  const now = Date.now();

  const [candRes, conceptRes, learnedRes] = await Promise.all([
    db
      .prepare(
        `SELECT v.id, v.term, v.translation, v.example_sentence
         FROM vocabulary v LEFT JOIN vocab_card_state s ON s.vocab_id = v.id
         WHERE s.vocab_id IS NULL ORDER BY v.id`,
      )
      .all(),
    db
      .prepare(
        `SELECT c.id, c.introduces_vocab, c.title, c.sort_key, p.status
         FROM concept c LEFT JOIN concept_progress p ON p.concept_id = c.id`,
      )
      .all(),
    db
      .prepare(
        `SELECT created_at FROM vocab_card_state
         WHERE source = 'builder' AND created_at >= ?`,
      )
      .bind(startOfUtcDay(now))
      .all<{ created_at: number }>(),
  ]);

  const candidates = candidateRowSchema.array().parse(candRes.results).map(
    (r): BuilderCandidate => ({
      id: r.id,
      term: r.term,
      translation: r.translation,
      exampleSentence: r.example_sentence,
      group: null, // filled in by selectBuilderWords
    }),
  );
  const concepts = conceptRowSchema.array().parse(conceptRes.results).map(
    (r): ConceptStatus => ({
      id: r.id,
      introducesVocab: JSON.parse(r.introduces_vocab) as string[],
      status: r.status ?? "locked",
      title: r.title,
      sortKey: r.sort_key,
    }),
  );
  const learnedTimestamps = learnedRes.results.map((r) => r.created_at);
  const { remaining, learnedToday } = remainingToday(learnedTimestamps, now, DAILY_LIMIT);

  const items = selectBuilderWords(candidates, concepts, { limit: remaining });
  return c.json({
    items,
    learnedToday,
    dailyLimit: DAILY_LIMIT,
    remaining,
  });
});

const learnSchema = z.object({
  vocabId: z.number(),
  /** First-recall self-assessment: 1 again / 2 hard / 3 good / 4 easy. */
  grade: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
});

/** Introduce one word: create the card and apply the first FSRS grade. */
builderRoutes.post("/api/builder/learn", async (c) => {
  const { vocabId, grade } = learnSchema.parse(await c.req.json());
  const db = c.env.DB;
  const now = new Date();

  const vocab = await db
    .prepare("SELECT id FROM vocabulary WHERE id = ?")
    .bind(vocabId)
    .first<{ id: number }>();
  if (!vocab) return c.json({ error: "word not found" }, 404);

  const existing = await db
    .prepare("SELECT vocab_id FROM vocab_card_state WHERE vocab_id = ?")
    .bind(vocabId)
    .first();
  if (existing) return c.json({ error: "word already has a card" }, 409);

  // Fresh card, then the first FSRS grade — the algorithm schedules the
  // next step (learning steps are same-day; Easy may jump days).
  const card = newCard(now);
  const { card: graded } = reviewCard(card, grade, now);
  const fields = cardToRowFields(graded);

  await db
    .prepare(
      `INSERT INTO vocab_card_state (vocab_id, due, stability, difficulty, elapsed_days,
         scheduled_days, reps, lapses, state, last_review, uses_count, learning_steps, source, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?, 'builder', ?)`,
    )
    .bind(
      vocabId,
      fields.due,
      fields.stability,
      fields.difficulty,
      fields.elapsed_days,
      fields.scheduled_days,
      fields.reps,
      fields.lapses,
      fields.state,
      fields.last_review,
      fields.learning_steps,
      now.getTime(),
    )
    .run();

  return c.json({
    learned: vocabId,
    due: fields.due,
    state: fields.state,
  });
});
