import { Hono } from "hono";
import { z } from "zod";
import type { AppEnv } from "../middleware/access";
import { containsTerm } from "../grade";
import {
  gradeWriting,
  selectWriting,
  type KnownVocab,
  type MasteredConcept,
  type WritingItem,
} from "../writing";

export const writingRoutes = new Hono<AppEnv>();

/**
 * Writing exercises: EN -> ES translation from mastered concepts' examples
 * plus guided production on known vocab's example sentences.
 *
 * GET  /api/writing/session — build a session (item ids encode references).
 * POST /api/writing/check   — grade a single answer, word diff included.
 * POST /api/writing/complete — re-grade authoritatively, record the attempt,
 *   and bump uses_count for words the writer used correctly.
 */

const vocabRowSchema = z.object({
  id: z.number(),
  term: z.string(),
  translation: z.string(),
  example_sentence: z.string().nullable(),
  state: z.number().nullable(),
  due: z.number().nullable(),
});

const conceptRowSchema = z.object({
  id: z.string(),
  title: z.string(),
  examples: z.string(),
});

const examplePairSchema = z.object({ es: z.string(), en: z.string() });

async function loadState(db: AppEnv["Bindings"]["DB"]) {
  const [conceptRes, vocabRes, masteredRes] = await Promise.all([
    db
      .prepare("SELECT id, title, introduces_vocab, examples FROM concept")
      .all(),
    db
      .prepare(
        `SELECT v.id, v.term, v.translation, v.example_sentence, s.state, s.due
         FROM vocabulary v LEFT JOIN vocab_card_state s ON s.vocab_id = v.id`,
      )
      .all(),
    db
      .prepare("SELECT concept_id FROM concept_progress WHERE status = 'mastered'")
      .all<{ concept_id: string }>(),
  ]);

  const masteredIds = new Set(
    z.object({ concept_id: z.string() }).array().parse(masteredRes.results).map((r) => r.concept_id),
  );

  // Only mastered concepts carry examples a writer can be asked for.
  const concepts: MasteredConcept[] = conceptRowSchema
    .array()
    .parse(conceptRes.results)
    .filter((c) => masteredIds.has(c.id))
    .map((c) => ({
      id: c.id,
      title: c.title,
      examples: examplePairSchema.array().parse(JSON.parse(c.examples)),
    }));

  const vocab: KnownVocab[] = vocabRowSchema.array().parse(vocabRes.results).map((r) => ({
    id: r.id,
    term: r.term,
    translation: r.translation,
    exampleSentence: r.example_sentence,
  }));
  const cardStates = new Map(
    vocabRowSchema
      .array()
      .parse(vocabRes.results)
      .map((r) => [r.id, { state: r.state, due: r.due }]),
  );

  return { concepts, vocab, cardStates, masteredIds };
}

/** Build a writing session from what you know. */
writingRoutes.get("/api/writing/session", async (c) => {
  const limit = Math.min(Number(c.req.query("limit") ?? 8), 15);
  const state = await loadState(c.env.DB);
  const items: WritingItem[] = selectWriting(
    state.concepts,
    state.vocab,
    state.cardStates,
    state.masteredIds,
    { limit, now: Date.now() },
  );
  return c.json({ items });
});

const checkSchema = z.object({
  itemId: z.string().min(1),
  text: z.string(),
});

/** Grade one answer against its re-derived reference. */
writingRoutes.post("/api/writing/check", async (c) => {
  const { itemId, text } = checkSchema.parse(await c.req.json());
  const state = await loadState(c.env.DB);
  const conceptsById = new Map(state.concepts.map((cc) => [cc.id, cc]));
  const vocabById = new Map(state.vocab.map((v) => [v.id, v]));

  const result = gradeWriting(itemId, text, conceptsById, vocabById);
  if (!result) return c.json({ error: "unknown item" }, 404);
  return c.json({ result });
});

const completeSchema = z.object({
  results: z
    .array(
      z.object({
        itemId: z.string().min(1),
        text: z.string(),
        /** writer confirmed their answer even if the diff isn't perfect */
        accepted: z.boolean().default(false),
      }),
    )
    .min(1),
});

/**
 * Finish the session: re-grade everything server-side (authoritative),
 * record one exercise_attempt, and bump uses_count for correctly used
 * words — the anti-Duolingo signal.
 */
writingRoutes.post("/api/writing/complete", async (c) => {
  const { results } = completeSchema.parse(await c.req.json());
  const db = c.env.DB;
  const state = await loadState(db);
  const conceptsById = new Map(state.concepts.map((cc) => [cc.id, cc]));
  const vocabById = new Map(state.vocab.map((v) => [v.id, v]));

  const graded = [];
  for (const r of results) {
    const g = gradeWriting(r.itemId, r.text, conceptsById, vocabById);
    if (g) graded.push({ ...g, accepted: r.accepted });
  }
  if (graded.length === 0) return c.json({ error: "no gradable items" }, 400);

  // Words the writer produced correctly: target word used (produce items),
  // or any known term appearing in a high-scoring/accepted answer.
  const bumpIds = new Set<number>();
  const knownTerms = state.vocab.filter((v) => {
    const card = state.cardStates.get(v.id);
    return card?.state != null && (card.state === 2 || card.state === 3);
  });
  for (const g of graded) {
    const credited = g.score >= 0.9 || g.accepted;
    if (!credited) continue;
    if (g.kind === "produce" && g.usedTarget) {
      bumpIds.add(Number(g.itemId.split(":")[1]));
    } else if (g.kind === "translate") {
      for (const v of knownTerms) {
        if (containsTerm(g.got, v.term)) bumpIds.add(v.id);
      }
    }
  }
  for (const vocabId of bumpIds) {
    await db
      .prepare("UPDATE vocab_card_state SET uses_count = uses_count + 1 WHERE vocab_id = ?")
      .bind(vocabId)
      .run();
  }

  const score =
    Math.round((graded.reduce((sum, g) => sum + g.score, 0) / graded.length) * 100) / 100;

  await db
    .prepare(
      "INSERT INTO exercise_attempt (kind, concept_id, payload, response, score, created_at) VALUES (?, ?, ?, ?, ?, ?)",
    )
    .bind(
      "writing",
      null,
      JSON.stringify({ itemCount: graded.length }),
      JSON.stringify({ results: graded, usedVocabIds: [...bumpIds] }),
      score,
      Date.now(),
    )
    .run();

  return c.json({ score, results: graded, usedVocabIds: [...bumpIds] });
});
