import { Hono } from "hono";
import { z } from "zod";
import type { AppEnv } from "../middleware/access";
import type { GraphNodeStatus, LessonPayload } from "../../shared/graph";
import { newCard } from "../fsrs";

export const lessonRoutes = new Hono<AppEnv>();

const conceptRowSchema = z.object({
  id: z.string(),
  title: z.string(),
  summary: z.string(),
  kind: z.string(),
  content: z.string(),
  introduces_vocab: z.string(),
  examples: z.string(),
});

const exampleSchema = z.object({
  es: z.string(),
  en: z.string(),
});

const progressRowSchema = z.object({
  concept_id: z.string(),
  status: z.string(),
  mastery: z.number(),
});

/**
 * Lesson page payload. Opening a lesson marks it in_progress (unless it's
 * already further along) — that's what the star map reacts to.
 */
lessonRoutes.get("/api/lesson/:id", async (c) => {
  const id = c.req.param("id");
  const db = c.env.DB;

  const conceptRes = await db
    .prepare(
      "SELECT id, title, summary, kind, content, introduces_vocab, examples FROM concept WHERE id = ?",
    )
    .bind(id)
    .first();
  if (!conceptRes) {
    return c.json({ error: "concept not found" }, 404);
  }
  const concept = conceptRowSchema.parse(conceptRes);

  const introducedTerms: string[] = JSON.parse(concept.introduces_vocab);
  const examples = exampleSchema.array().parse(JSON.parse(concept.examples));

  let vocab: LessonPayload["vocab"] = [];
  if (introducedTerms.length > 0) {
    const placeholders = introducedTerms.map(() => "?").join(", ");
    const vocabRes = await db
      .prepare(
        `SELECT term, translation, part_of_speech, example_sentence
         FROM vocabulary WHERE term IN (${placeholders})`,
      )
      .bind(...introducedTerms)
      .all();
    const rows = z
      .object({
        term: z.string(),
        translation: z.string(),
        part_of_speech: z.string(),
        example_sentence: z.string(),
      })
      .array()
      .parse(vocabRes.results);
    vocab = rows.map((v) => ({
      term: v.term,
      translation: v.translation,
      partOfSpeech: v.part_of_speech,
      exampleSentence: v.example_sentence,
    }));
  }

  const progressRes = await db
    .prepare(
      "SELECT concept_id, status, mastery FROM concept_progress WHERE concept_id = ?",
    )
    .bind(id)
    .first();
  const progress = progressRes
    ? progressRowSchema.parse(progressRes)
    : undefined;

  if (!progress || progress.status === "available" || progress.status === "locked") {
    await db
      .prepare(
        `INSERT INTO concept_progress (concept_id, status, mastery) VALUES (?, 'in_progress', 0)
         ON CONFLICT(concept_id) DO NOTHING`,
      )
      .bind(id)
      .run();
  }

  // Seed fresh FSRS cards for this lesson's vocabulary (first open only).
  if (vocab.length > 0) {
    const terms = vocab.map((v) => v.term);
    const placeholders = terms.map(() => "?").join(", ");
    const card = newCard();
    const now = Date.now();
    await db
      .prepare(
        `INSERT INTO vocab_card_state (vocab_id, due, stability, difficulty, elapsed_days, scheduled_days, reps, lapses, state, last_review, uses_count, learning_steps, source, created_at)
         SELECT id, ?, ?, ?, ?, ?, ?, ?, ?, NULL, 0, ?, 'lesson', ? FROM vocabulary WHERE term IN (${placeholders})
         ON CONFLICT(vocab_id) DO NOTHING`,
      )
      .bind(
        card.due.getTime(),
        card.stability,
        card.difficulty,
        card.elapsed_days,
        card.scheduled_days,
        card.reps,
        card.lapses,
        card.state,
        card.learning_steps,
        now,
        ...terms,
      )
      .run();
  }

  const storedStatus = (progress?.status ?? "available") as GraphNodeStatus;
  const status: GraphNodeStatus =
    storedStatus === "mastered" ? "mastered" : "in_progress";

  const payload: LessonPayload = {
    id: concept.id,
    title: concept.title,
    summary: concept.summary,
    kind: concept.kind,
    body: concept.content,
    examples,
    vocab,
    status,
  };

  return c.json(payload);
});
