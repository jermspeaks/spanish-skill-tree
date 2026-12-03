import { Hono } from "hono";
import { z } from "zod";
import type { AppEnv } from "../middleware/access";
import { gradeAnswer } from "../grade";
import type { GraphNodeStatus } from "../../shared/graph";

export const checkpointRoutes = new Hono<AppEnv>();

const PASS_THRESHOLD = 0.8;

/**
 * Checkpoint generation is deterministic (no randomness): given the same
 * content rows, the client and the server always build the same item list,
 * so the POST can re-derive the expected answers for grading.
 */
type CheckpointItem =
  | { id: string; kind: "vocab"; prompt: string; answer: string; example: string | null }
  | { id: string; kind: "translate"; prompt: string; answer: string };

export const conceptRowSchema = z.object({
  id: z.string(),
  title: z.string(),
  introduces_vocab: z.string(),
  examples: z.string(),
});

const vocabRowSchema = z.object({
  id: z.number(),
  term: z.string(),
  translation: z.string(),
  example_sentence: z.string().nullable(),
});

async function buildItems(
  db: AppEnv["Bindings"]["DB"],
  conceptId: string,
): Promise<{ items: CheckpointItem[]; concept: z.infer<typeof conceptRowSchema> } | null> {
  const conceptRes = await db
    .prepare("SELECT id, title, introduces_vocab, examples FROM concept WHERE id = ?")
    .bind(conceptId)
    .first();
  if (!conceptRes) return null;
  const concept = conceptRowSchema.parse(conceptRes);

  const items: CheckpointItem[] = [];

  // 1) Vocab recall: every word the lesson introduced (seed order).
  const terms: string[] = JSON.parse(concept.introduces_vocab);
  if (terms.length > 0) {
    const placeholders = terms.map(() => "?").join(", ");
    const vocabRes = await db
      .prepare(
        `SELECT id, term, translation, example_sentence FROM vocabulary
         WHERE term IN (${placeholders}) ORDER BY id`,
      )
      .bind(...terms)
      .all();
    const vocab = vocabRowSchema.array().parse(vocabRes.results);
    for (const v of vocab) {
      items.push({
        id: `vocab:${v.id}`,
        kind: "vocab",
        prompt: v.translation,
        answer: v.term,
        example: v.example_sentence,
      });
    }
  }

  // 2) Example translation: first two lesson examples, ES -> EN recall.
  const examples = z
    .object({ es: z.string(), en: z.string() })
    .array()
    .parse(JSON.parse(concept.examples));
  for (const [i, ex] of examples.slice(0, 2).entries()) {
    items.push({
      id: `example:${i}`,
      kind: "translate",
      prompt: ex.en,
      answer: ex.es,
    });
  }

  return { items, concept };
}

/** Get the checkpoint for a concept (items only — answers stay server-side). */
checkpointRoutes.get("/api/concept/:id/checkpoint", async (c) => {
  const built = await buildItems(c.env.DB, c.req.param("id"));
  if (!built) return c.json({ error: "concept not found" }, 404);
  const { items, concept } = built;
  return c.json({
    conceptId: concept.id,
    title: concept.title,
    items: items.map((i) => ({ id: i.id, kind: i.kind, prompt: i.prompt, example: "example" in i ? i.example : null })),
  });
});

const submitSchema = z.object({
  answers: z
    .array(
      z.object({
        itemId: z.string(),
        text: z.string(),
      }),
    )
    .min(1),
});

/** Submit answers: grade, record the attempt, update mastery/progress. */
checkpointRoutes.post("/api/concept/:id/checkpoint", async (c) => {
  const conceptId = c.req.param("id");
  const { answers } = submitSchema.parse(await c.req.json());
  const db = c.env.DB;

  const built = await buildItems(db, conceptId);
  if (!built) return c.json({ error: "concept not found" }, 404);
  const { items } = built;

  const answerMap = new Map(answers.map((a) => [a.itemId, a.text]));
  const results: {
    itemId: string;
    kind: string;
    expected: string;
    got: string;
    score: number;
  }[] = [];

  let total = 0;
  let answered = 0;
  for (const item of items) {
    const got = answerMap.get(item.id) ?? "";
    const score = gradeAnswer(item.answer, got);
    total += score;
    answered += 1;
    results.push({ itemId: item.id, kind: item.kind, expected: item.answer, got, score });
  }
  const score = answered === 0 ? 0 : Math.round((total / answered) * 100) / 100;
  const mastered = score >= PASS_THRESHOLD;

  // Record the attempt.
  await db
    .prepare(
      "INSERT INTO exercise_attempt (kind, concept_id, payload, response, score, created_at) VALUES (?, ?, ?, ?, ?, ?)",
    )
    .bind(
      "checkpoint",
      conceptId,
      JSON.stringify({ itemCount: items.length, passThreshold: PASS_THRESHOLD }),
      JSON.stringify({ answers }),
      score,
      Date.now(),
    )
    .run();

  // Update progress: mastered unlocks dependents; otherwise keep learning.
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

  // Which dependents unlocked (for the UI's "you unlocked..." message).
  let unlocked: { id: string; title: string }[] = [];
  if (mastered) {
    const depRes = await db
      .prepare(
        `SELECT id, title FROM concept
         WHERE id IN (SELECT to_concept FROM concept_edge WHERE from_concept = ?)`,
      )
      .bind(conceptId)
      .all();
    const rows = z.object({ id: z.string(), title: z.string() }).array().parse(depRes.results);
    // Only list ones that are now fully unlocked (all prereqs mastered).
    const unlockedList: { id: string; title: string }[] = [];
    for (const row of rows) {
      const pending = await db
        .prepare(
          `SELECT COUNT(*) AS n FROM concept_edge e
           JOIN concept_progress p ON p.concept_id = e.from_concept
           WHERE e.to_concept = ? AND p.status != 'mastered'`,
        )
        .bind(row.id)
        .first<{ n: number }>();
      if (!pending || pending.n === 0) unlockedList.push(row);
    }
    unlocked = unlockedList;
  }

  return c.json({ score, mastered, results, unlocked });
});
