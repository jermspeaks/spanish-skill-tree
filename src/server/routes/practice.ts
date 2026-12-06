import { Hono } from "hono";
import { z } from "zod";
import type { AppEnv } from "../middleware/access";
import { gradeAnswer, normalizeAnswer } from "../grade";

export const practiceRoutes = new Hono<AppEnv>();

/**
 * Grammar-rule practice: fork-style choice items (ser/estar...) with the
 * rule's mnemonic as an on-demand hint, plus write items graded against a
 * reference answer. One exercise_attempt per completed session.
 *
 * GET  /api/practice            — the drill list with counts.
 * GET  /api/practice/:id        — a session (choice items, shuffled
 *                                 options; answers included for instant
 *                                 client feedback, re-graded server-side
 *                                 on submit).
 * POST /api/practice/:id/submit — record the session.
 */

const drillRowSchema = z.object({
  id: z.string(),
  title: z.string(),
  mnemonic: z.string(),
  concept_ids: z.string(),
  choice: z.string(),
  write: z.string(),
});

type DrillRow = z.infer<typeof drillRowSchema>;
type ChoiceItem = { es: string; options: string[]; answer: string; en: string };
type WriteItem = { en: string; es: string };

async function loadDrill(db: AppEnv["Bindings"]["DB"], id: string): Promise<DrillRow | null> {
  const row = await db.prepare("SELECT * FROM rule_drill WHERE id = ?").bind(id).first();
  return row ? drillRowSchema.parse(row) : null;
}

function parseDrill(row: DrillRow) {
  return {
    id: row.id,
    title: row.title,
    mnemonic: row.mnemonic,
    conceptIds: JSON.parse(row.concept_ids) as string[],
    choice: JSON.parse(row.choice) as ChoiceItem[],
    write: JSON.parse(row.write) as WriteItem[],
  };
}

practiceRoutes.get("/api/practice", async (c) => {
  const db = c.env.DB;
  const [res, masteredRes] = await Promise.all([
    db.prepare("SELECT id, title, concept_ids, choice, write, mnemonic FROM rule_drill ORDER BY id").all(),
    db
      .prepare("SELECT concept_id FROM concept_progress WHERE status = 'mastered'")
      .all<{ concept_id: string }>(),
  ]);
  const rows = drillRowSchema.array().parse(res.results);
  // Only drills whose lessons are all completed (mastered) — practice
  // reviews what you've learned, it doesn't preview what you haven't.
  const mastered = new Set(masteredRes.results.map((r) => r.concept_id));
  const rules = rows
    .map(parseDrill)
    .filter((d) => d.conceptIds.every((id) => mastered.has(id)))
    .map((d) => ({
      id: d.id,
      title: d.title,
      choiceCount: d.choice.length,
      writeCount: d.write.length,
    }));
  return c.json({ rules });
});

practiceRoutes.get("/api/practice/:id", async (c) => {
  const row = await loadDrill(c.env.DB, c.req.param("id"));
  if (!row) return c.json({ error: "drill not found" }, 404);
  const d = parseDrill(row);

  // Same gate as the list: only completed lessons practice here.
  const masteredRes = await c.env.DB
    .prepare(
      `SELECT count(*) AS n FROM concept_progress
       WHERE status = 'mastered' AND concept_id IN (${d.conceptIds.map(() => "?").join(",") || "NULL"})`,
    )
    .bind(...d.conceptIds)
    .first<{ n: number }>();
  if ((masteredRes?.n ?? 0) < d.conceptIds.length) {
    return c.json({ error: "drill not unlocked yet" }, 403);
  }

  // Shuffle the fork options per request; item ids stay stable (index in
  // the stored order) so the submit endpoint can re-derive answers.
  const items = [
    ...d.choice.map((item, i) => ({
      itemId: `choice:${i}`,
      kind: "choice" as const,
      es: item.es,
      options: [...item.options].sort(() => Math.random() - 0.5),
      answer: item.answer,
      en: item.en,
    })),
    ...d.write.map((item, i) => ({
      itemId: `write:${i}`,
      kind: "write" as const,
      en: item.en,
    })),
  ];

  return c.json({
    id: d.id,
    title: d.title,
    mnemonic: d.mnemonic,
    conceptIds: d.conceptIds,
    items,
  });
});

const choiceAnswerSchema = z.object({
  itemId: z.string().regex(/^choice:\d+$/),
  chosen: z.string(),
});

const writeAnswerSchema = z.object({
  itemId: z.string().regex(/^write:\d+$/),
  text: z.string(),
});

const submitSchema = z.object({
  choice: z.array(choiceAnswerSchema).default([]),
  write: z.array(writeAnswerSchema).default([]),
});

/** Record the session: grade everything server-side, one attempt. */
practiceRoutes.post("/api/practice/:id/submit", async (c) => {
  const { choice, write } = submitSchema.parse(await c.req.json());
  const row = await loadDrill(c.env.DB, c.req.param("id"));
  if (!row) return c.json({ error: "drill not found" }, 404);
  const d = parseDrill(row);

  const results: { itemId: string; kind: string; expected: string; got: string; score: number }[] = [];

  for (const a of choice) {
    const idx = Number(a.itemId.split(":")[1]);
    const item = d.choice[idx];
    if (!item) continue;
    const score = normalizeAnswer(a.chosen) === normalizeAnswer(item.answer) ? 1 : 0;
    results.push({ itemId: a.itemId, kind: "choice", expected: item.answer, got: a.chosen, score });
  }
  for (const a of write) {
    const idx = Number(a.itemId.split(":")[1]);
    const item = d.write[idx];
    if (!item) continue;
    const score = gradeAnswer(item.es, a.text);
    results.push({ itemId: a.itemId, kind: "write", expected: item.es, got: a.text, score });
  }
  if (results.length === 0) return c.json({ error: "no answers submitted" }, 400);

  const score = Math.round((results.reduce((s, r) => s + r.score, 0) / results.length) * 100) / 100;

  await c.env.DB
    .prepare(
      "INSERT INTO exercise_attempt (kind, concept_id, payload, response, score, created_at) VALUES (?, ?, ?, ?, ?, ?)",
    )
    .bind(
      "practice",
      null,
      JSON.stringify({ drillId: d.id, itemCount: results.length }),
      JSON.stringify({ results }),
      score,
      Date.now(),
    )
    .run();

  return c.json({ score, results });
});
