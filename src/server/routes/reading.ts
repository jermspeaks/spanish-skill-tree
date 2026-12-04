import { Hono } from "hono";
import { z } from "zod";
import type { AppEnv } from "../middleware/access";
import { cardToRowFields, newCard, reviewCard, rowToCard, cardStateRowSchema } from "../fsrs";
import { sentenceSchema } from "../../shared/content";
import {
  selectReading,
  type VocabKnowledge,
  type ReadingItem,
} from "../reading";

export const readingRoutes = new Hono<AppEnv>();

/**
 * Reading exercises generated from the known dictionary.
 *
 * GET /api/reading/session — build a session from the sentence bank.
 * POST /api/reading/complete — record the attempt; "I knew it" on a glossed
 * unknown word enters (or advances) its FSRS card so the word becomes part
 * of the known dictionary going forward.
 */

const sentenceRowSchema = z.object({
  id: z.number(),
  text: z.string(),
  translation: z.string(),
  requires_vocab: z.string(),
  requires_concepts: z.string(),
});

const vocabRowSchema = z.object({
  id: z.number(),
  term: z.string(),
  translation: z.string(),
  state: z.number().nullable(),
  due: z.number().nullable(),
});

function toKnowledge(r: z.infer<typeof vocabRowSchema>): VocabKnowledge {
  return {
    id: r.id,
    term: r.term,
    translation: r.translation,
    state: r.state,
    due: r.due,
  };
}

/** Build a reading session: sentence bank filtered by what you actually know. */
readingRoutes.get("/api/reading/session", async (c) => {
  const limit = Math.min(Number(c.req.query("limit") ?? 10), 25);
  const db = c.env.DB;

  const [sentRes, vocabRes, masteredRes] = await Promise.all([
    db.prepare("SELECT id, text, translation, requires_vocab, requires_concepts FROM sentence").all(),
    db
      .prepare(
        `SELECT v.id, v.term, v.translation, s.state, s.due
         FROM vocabulary v LEFT JOIN vocab_card_state s ON s.vocab_id = v.id`,
      )
      .all(),
    db
      .prepare("SELECT concept_id FROM concept_progress WHERE status = 'mastered'")
      .all<{ concept_id: string }>(),
  ]);

  const sentences = z
    .array(sentenceRowSchema)
    .parse(sentRes.results)
    .map((r) =>
      sentenceSchema.parse({
        text: r.text,
        translation: r.translation,
        requiresVocab: JSON.parse(r.requires_vocab),
        requiresConcepts: JSON.parse(r.requires_concepts),
      }),
    );
  const vocab = vocabRowSchema.array().parse(vocabRes.results).map(toKnowledge);
  const mastered = new Set(
    z.object({ concept_id: z.string() }).array().parse(masteredRes.results).map((r) => r.concept_id),
  );

  const items: ReadingItem[] = selectReading(sentences, vocab, mastered, {
    limit,
    now: Date.now(),
  });
  return c.json({ items });
});

const completeSchema = z.object({
  results: z
    .array(
      z.object({
        text: z.string().min(1),
        understood: z.boolean(),
        /** what the reader did with the glossed unknown word, if any */
        unknown: z
          .object({
            term: z.string().min(1),
            action: z.enum(["knew-it", "added", "skipped"]),
          })
          .nullable()
          .default(null),
      }),
    )
    .min(1),
});

/** Record the session; "I knew it" pushes the word into the known dictionary. */
readingRoutes.post("/api/reading/complete", async (c) => {
  const { results } = completeSchema.parse(await c.req.json());
  const db = c.env.DB;
  const now = new Date();

  const terms = results
    .map((r) => (r.unknown && r.unknown.action === "knew-it" ? r.unknown.term : null))
    .filter((t): t is string => t !== null);
  const uniqueTerms = [...new Set(terms)];

  for (const term of uniqueTerms) {
    const row = await db
      .prepare("SELECT id FROM vocabulary WHERE term = ?")
      .bind(term)
      .first<{ id: number }>();
    if (!row) continue;

    const existing = await db
      .prepare("SELECT * FROM vocab_card_state WHERE vocab_id = ?")
      .bind(row.id)
      .first();
    if (existing) {
      // Already tracked — grade it (Easy: the reader claimed to know it).
      const card = cardStateRowSchema.parse(existing);
      const next = reviewCard(rowToCard(card), 4, now).card;
      const f = cardToRowFields(next);
      await db
        .prepare(
          `UPDATE vocab_card_state
           SET due = ?, stability = ?, difficulty = ?, elapsed_days = ?,
               scheduled_days = ?, reps = ?, lapses = ?, state = ?, last_review = ?
           WHERE vocab_id = ?`,
        )
        .bind(f.due, f.stability, f.difficulty, f.elapsed_days, f.scheduled_days, f.reps, f.lapses, f.state, f.last_review, row.id)
        .run();
    } else {
      // "I knew it" on a card-less word: enter FSRS in a review state.
      const card = reviewCard(newCard(now), 4, now).card;
      const f = cardToRowFields(card);
      await db
        .prepare(
          `INSERT INTO vocab_card_state (vocab_id, due, stability, difficulty, elapsed_days,
             scheduled_days, reps, lapses, state, last_review, uses_count, learning_steps, source, created_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?, 'reading', ?)`,
        )
        .bind(row.id, f.due, f.stability, f.difficulty, f.elapsed_days, f.scheduled_days, f.reps, f.lapses, f.state, f.last_review, f.learning_steps, now.getTime())
        .run();
    }
  }

  const understood = results.filter((r) => r.understood).length;
  const score = Math.round((understood / results.length) * 100) / 100;

  await db
    .prepare(
      "INSERT INTO exercise_attempt (kind, concept_id, payload, response, score, created_at) VALUES (?, ?, ?, ?, ?, ?)",
    )
    .bind(
      "reading",
      null,
      JSON.stringify({ sessionSize: results.length }),
      JSON.stringify({ results }),
      score,
      Date.now(),
    )
    .run();

  return c.json({ recorded: true, score });
});
