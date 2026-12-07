import { Hono } from "hono";
import { z } from "zod";
import type { AppEnv } from "../middleware/access";
import type { GraphNodeStatus } from "../../shared/graph";
import {
  exerciseRowSchema,
  gradeExercise,
  pickVariation,
  toView,
  type ExerciseRow,
} from "../exercises";

export const exerciseRoutes = new Hono<AppEnv>();

/**
 * Lesson practice: authored typed-answer exercises, one at a time
 * (fill-in-the-blank and full translation). Pass (≥ 0.8) and the node
 * masters. Missed exercises enter a mistake bank; later practice serves
 * a fresh variation of the same scenario and clears the miss on success.
 *
 * Concepts without authored exercises yet fall back to typed vocabulary
 * recall (flashcards — never the lesson's example sentences).
 *
 * GET  /api/concept/:id/exercises   — items (answers stay server-side)
 * POST /api/concept/:id/exercises   — grade + mastery + miss recording
 * GET  /api/practice/mistakes       — missed exercises as fresh variations
 * POST /api/practice/mistakes       — grade a mistake session, clear hits
 */

const PASS_THRESHOLD = 0.8;

const conceptRowSchema = z.object({
  id: z.string(),
  title: z.string(),
  introduces_vocab: z.string(),
});

const vocabRowSchema = z.object({
  id: z.number(),
  term: z.string(),
  translation: z.string(),
});

exerciseRoutes.get("/api/concept/:id/exercises", async (c) => {
  const conceptId = c.req.param("id");
  const db = c.env.DB;
  const conceptRes = await db
    .prepare("SELECT id, title, introduces_vocab FROM concept WHERE id = ?")
    .bind(conceptId)
    .first();
  if (!conceptRes) return c.json({ error: "concept not found" }, 404);
  const concept = conceptRowSchema.parse(conceptRes);

  const res = await db
    .prepare(
      `SELECT id, concept_id, idx, family_id, variant, kind, scenario, prompt, answer, accept, en, hint
       FROM exercise WHERE concept_id = ? AND variant = 0 ORDER BY idx`,
    )
    .bind(conceptId)
    .all();

  let rows = exerciseRowSchema.array().parse(res.results);

  // No authored exercises yet → typed vocab recall as the completion path
  // (the answer-leaking example line of the old checkpoint is gone).
  let fallback = false;
  if (rows.length === 0) {
    fallback = true;
    const terms: string[] = JSON.parse(concept.introduces_vocab);
    if (terms.length > 0) {
      const placeholders = terms.map(() => "?").join(", ");
      const vocabRes = await db
        .prepare(
          `SELECT id, term, translation FROM vocabulary WHERE term IN (${placeholders}) ORDER BY id`,
        )
        .bind(...terms)
        .all();
      const vocab = vocabRowSchema.array().parse(vocabRes.results);
      return c.json({
        conceptId: concept.id,
        title: concept.title,
        fallback: true,
        items: vocab.map((v) => ({
          id: `vocab:${v.id}`,
          kind: "vocab",
          prompt: v.translation,
          en: null,
          hint: null,
        })),
      });
    }
  }

  return c.json({
    conceptId: concept.id,
    title: concept.title,
    fallback,
    items: rows.map(toView),
  });
});

const answerSchema = z.object({ itemId: z.string(), text: z.string() });
const submitSchema = z.object({ answers: z.array(answerSchema).min(1) });

/** Grade one item — no side effects (the full POST does mastery + misses). */
exerciseRoutes.post("/api/concept/:id/exercises/check", async (c) => {
  const conceptId = c.req.param("id");
  const { itemId, text } = answerSchema.parse(await c.req.json());
  const db = c.env.DB;

  const vocabMatch = /^vocab:(\d+)$/.exec(itemId);
  if (vocabMatch) {
    const v = await db
      .prepare("SELECT term FROM vocabulary WHERE id = ?")
      .bind(Number(vocabMatch[1]))
      .first<{ term: string }>();
    if (!v) return c.json({ error: "item not found" }, 404);
    const score = gradeExercise(
      {
        id: itemId,
        concept_id: conceptId,
        idx: 0,
        family_id: "vocab",
        variant: 0,
        kind: "vocab",
        scenario: "vocab recall",
        prompt: "",
        answer: v.term,
        accept: "[]",
        en: null,
        hint: null,
      },
      text,
    );
    return c.json({ expected: v.term, score: Math.round(score * 100) / 100 });
  }

  const row = await db.prepare("SELECT * FROM exercise WHERE id = ?").bind(itemId).first();
  if (!row) return c.json({ error: "item not found" }, 404);
  const ex = exerciseRowSchema.parse(row);
  const score = gradeExercise(ex, text);
  return c.json({ expected: ex.answer, score: Math.round(score * 100) / 100 });
});

/** Grade a lesson practice run; mastered when ≥ 80%. */
exerciseRoutes.post("/api/concept/:id/exercises", async (c) => {
  const conceptId = c.req.param("id");
  const { answers } = submitSchema.parse(await c.req.json());
  const db = c.env.DB;

  const [conceptRes, exRes] = await Promise.all([
    db.prepare("SELECT id FROM concept WHERE id = ?").bind(conceptId).first(),
    db
      .prepare(
        `SELECT id, concept_id, idx, family_id, variant, kind, scenario, prompt, answer, accept, en, hint
         FROM exercise WHERE concept_id = ? AND variant = 0`,
      )
      .bind(conceptId)
      .all(),
  ]);
  if (!conceptRes) return c.json({ error: "concept not found" }, 404);

  const rows = exerciseRowSchema.array().parse(exRes.results);
  const byId = new Map(rows.map((r) => [r.id, r]));

  const results: { itemId: string; kind: string; expected: string; got: string; score: number }[] = [];
  for (const a of answers) {
    const vocabMatch = /^vocab:(\d+)$/.exec(a.itemId);
    if (vocabMatch) {
      // Fallback vocab recall: look the term up by id.
      const v = await db
        .prepare("SELECT term FROM vocabulary WHERE id = ?")
        .bind(Number(vocabMatch[1]))
        .first<{ term: string }>();
      if (!v) continue;
      const vocabRow: ExerciseRow = {
        id: a.itemId,
        concept_id: conceptId,
        idx: 0,
        family_id: "vocab",
        variant: 0,
        kind: "vocab",
        scenario: "vocab recall",
        prompt: "",
        answer: v.term,
        accept: "[]",
        en: null,
        hint: null,
      };
      const score = gradeExercise(vocabRow, a.text);
      results.push({ itemId: a.itemId, kind: "vocab", expected: v.term, got: a.text, score });
      continue;
    }
    const row = byId.get(a.itemId);
    if (!row) continue;
    results.push({
      itemId: a.itemId,
      kind: row.kind,
      expected: row.answer,
      got: a.text,
      score: gradeExercise(row, a.text),
    });
  }

  const total = results.reduce((s, r) => s + r.score, 0);
  const score = results.length === 0 ? 0 : Math.round((total / results.length) * 100) / 100;
  const mastered = score >= PASS_THRESHOLD;

  await db
    .prepare(
      "INSERT INTO exercise_attempt (kind, concept_id, payload, response, score, created_at) VALUES (?, ?, ?, ?, ?, ?)",
    )
    .bind(
      "exercise",
      conceptId,
      JSON.stringify({ itemCount: results.length, passThreshold: PASS_THRESHOLD }),
      JSON.stringify({ answers }),
      score,
      Date.now(),
    )
    .run();

  const status: GraphNodeStatus = mastered ? "mastered" : "in_progress";
  await db
    .prepare(
      `INSERT INTO concept_progress (concept_id, status, mastery, completed_at)
       VALUES (?, ?, ?, ?)
       ON CONFLICT(concept_id) DO UPDATE SET
         status = excluded.status,
         mastery = excluded.mastery,
         completed_at = excluded.completed_at`,
    )
    .bind(conceptId, status, score, mastered ? Date.now() : null)
    .run();

  // Missed exercises enter the mistake bank (variations re-test them later).
  const now = Date.now();
  for (const r of results) {
    if (r.score >= 0.9 || r.kind === "vocab") continue;
    const row = byId.get(r.itemId);
    if (!row) continue;
    await db
      .prepare(
        `INSERT INTO exercise_miss (exercise_id, family_id, concept_id, misses, last_missed_at)
         VALUES (?, ?, ?, 1, ?)
         ON CONFLICT(exercise_id) DO UPDATE SET
           misses = misses + 1, last_missed_at = excluded.last_missed_at`,
      )
      .bind(row.id, row.family_id, row.concept_id, now)
      .run();
  }

  // Correct vocab production bumps uses_count — the anti-Duolingo signal.
  for (const r of results) {
    if (r.kind === "vocab" && r.score === 1) {
      const vocabId = Number(r.itemId.split(":")[1]);
      if (Number.isFinite(vocabId)) {
        await db
          .prepare("UPDATE vocab_card_state SET uses_count = uses_count + 1 WHERE vocab_id = ?")
          .bind(vocabId)
          .run();
      }
    }
  }

  // Which dependents unlocked (for the "you unlocked…" message).
  let unlocked: { id: string; title: string }[] = [];
  if (mastered) {
    const depRes = await db
      .prepare(
        `SELECT id, title FROM concept
         WHERE id IN (SELECT to_concept FROM concept_edge WHERE from_concept = ?)`,
      )
      .bind(conceptId)
      .all();
    const depRows = z.object({ id: z.string(), title: z.string() }).array().parse(depRes.results);
    for (const dep of depRows) {
      const pending = await db
        .prepare(
          `SELECT COUNT(*) AS n FROM concept_edge e
           JOIN concept_progress p ON p.concept_id = e.from_concept
           WHERE e.to_concept = ? AND p.status != 'mastered'`,
        )
        .bind(dep.id)
        .first<{ n: number }>();
      if (!pending || pending.n === 0) unlocked.push(dep);
    }
  }

  return c.json({ score, mastered, results, unlocked });
});

const missRowSchema = z.object({
  exercise_id: z.string(),
  family_id: z.string(),
  concept_id: z.string(),
  misses: z.number(),
});

/** The mistake bank as a practice session: fresh variations of what was missed. */
exerciseRoutes.get("/api/practice/mistakes", async (c) => {
  const db = c.env.DB;
  const missRes = await db
    .prepare(
      "SELECT exercise_id, family_id, concept_id, misses FROM exercise_miss ORDER BY last_missed_at DESC LIMIT 10",
    )
    .all();
  const misses = missRowSchema.array().parse(missRes.results);

  const items: {
    id: string;
    kind: string;
    prompt: string;
    en: string | null;
    hint: string | null;
    scenario: string;
    conceptId: string;
    conceptTitle: string;
    familyId: string;
  }[] = [];

  for (const m of misses) {
    const famRes = await db
      .prepare(
        `SELECT id, concept_id, idx, family_id, variant, kind, scenario, prompt, answer, accept, en, hint
         FROM exercise WHERE concept_id = ? AND family_id = ?`,
      )
      .bind(m.concept_id, m.family_id)
      .all();
    const family = exerciseRowSchema.array().parse(famRes.results);
    const chosen = pickVariation(family, m.misses);
    if (!chosen) continue;
    const titleRes = await db
      .prepare("SELECT title FROM concept WHERE id = ?")
      .bind(m.concept_id)
      .first<{ title: string }>();
    items.push({
      ...toView(chosen),
      scenario: chosen.scenario,
      conceptId: chosen.concept_id,
      conceptTitle: titleRes?.title ?? m.concept_id,
      familyId: chosen.family_id,
    });
  }

  return c.json({ items });
});

const missSubmitSchema = z.object({
  answers: z.array(
    z.object({
      familyId: z.string(),
      conceptId: z.string(),
      text: z.string(),
    }),
  ).min(1),
});

/** Grade a mistake session: a correct variation clears the miss. */
exerciseRoutes.post("/api/practice/mistakes", async (c) => {
  const { answers } = missSubmitSchema.parse(await c.req.json());
  const db = c.env.DB;

  const results: { familyId: string; expected: string; got: string; score: number }[] = [];
  for (const a of answers) {
    const exRes = await db
      .prepare("SELECT id, answer FROM exercise WHERE concept_id = ? AND family_id = ? AND variant = 0")
      .bind(a.conceptId, a.familyId)
      .first<{ id: string; answer: string }>();
    if (!exRes) continue;
    const rowsRes = await db
      .prepare(
        `SELECT id, concept_id, idx, family_id, variant, kind, scenario, prompt, answer, accept, en, hint
         FROM exercise WHERE concept_id = ? AND family_id = ?`,
      )
      .bind(a.conceptId, a.familyId)
      .all();
    const rows = exerciseRowSchema.array().parse(rowsRes.results);
    const score = Math.max(...rows.map((r) => gradeExercise(r, a.text)), 0);
    results.push({ familyId: a.familyId, expected: exRes.answer, got: a.text, score });
    if (score >= 0.9) {
      await db
        .prepare("DELETE FROM exercise_miss WHERE family_id = ? AND concept_id = ?")
        .bind(a.familyId, a.conceptId)
        .run();
    } else {
      await db
        .prepare("UPDATE exercise_miss SET misses = misses + 1, last_missed_at = ? WHERE family_id = ? AND concept_id = ?")
        .bind(Date.now(), a.familyId, a.conceptId)
        .run();
    }
  }

  return c.json({ results });
});
