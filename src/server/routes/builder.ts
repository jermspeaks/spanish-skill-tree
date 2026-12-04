import { Hono } from "hono";
import { z } from "zod";
import type { AppEnv } from "../middleware/access";
import { cardToRowFields, newCard } from "../fsrs";
import {
  DAILY_LIMIT,
  nextUtcMidnight,
  remainingToday,
  selectBuilderWords,
  startOfUtcDay,
  type BuilderCandidate,
  type ConceptStatus,
} from "../builder";

export const builderRoutes = new Hono<AppEnv>();

/**
 * Vocabulary builder: introduces ~30 new words a day, separate from the
 * FSRS review queue. A word is introduced by creating its card with due
 * set to tomorrow (UTC), so it enters tomorrow's reviews — today is for
 * seeing the word, meaning, and example; tomorrow tests recall.
 *
 * GET  /api/builder/queue — today's batch (unlearned words, ranked by
 *                           concept reachability) + daily-cap info.
 * POST /api/builder/learn — mark one word as introduced (creates the card).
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
        `SELECT c.id, c.introduces_vocab, p.status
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
    }),
  );
  const concepts = conceptRowSchema.array().parse(conceptRes.results).map(
    (r): ConceptStatus => ({
      id: r.id,
      introducesVocab: JSON.parse(r.introduces_vocab) as string[],
      status: r.status ?? "locked",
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
});

/** Introduce one word: create its FSRS card, due tomorrow. */
builderRoutes.post("/api/builder/learn", async (c) => {
  const { vocabId } = learnSchema.parse(await c.req.json());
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

  // Card starts as a fresh FSRS card but comes due tomorrow, so today is
  // introduction-only and tomorrow's review queue tests recall.
  const card = newCard(now);
  const fields = cardToRowFields({ ...card, due: new Date(nextUtcMidnight(now.getTime())) });

  await db
    .prepare(
      `INSERT INTO vocab_card_state (vocab_id, due, stability, difficulty, elapsed_days,
         scheduled_days, reps, lapses, state, last_review, uses_count, learning_steps, source, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, NULL, 0, ?, 'builder', ?)`,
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
      fields.learning_steps,
      now.getTime(),
    )
    .run();

  return c.json({
    learned: vocabId,
    due: nextUtcMidnight(now.getTime()),
    dailyLimit: DAILY_LIMIT,
  });
});
