import { Hono } from "hono";
import { z } from "zod";
import type { AppEnv } from "../middleware/access";
import {
  buildLemmaIndex,
  LEVEL_ORDER,
  resolveLemma,
  storyById,
  storyFit,
  type VocabKnowledge,
} from "../readers";
import { READER_STORIES } from "../readers-data.generated";

export const readersRoutes = new Hono<AppEnv>();

/**
 * Graded readers: 26 Paco Ardit novellas (A1-C2). Story TEXT ships as
 * public/readers/{id}.json (client-fetched static assets); this API serves
 * meta + soft "fit" signals (no locks — coverage is advisory), tap-to-gloss
 * resolution against the live dictionary, and chapter progress.
 *
 * GET  /api/readers/library       — stories with coverage + progress.
 * POST /api/readers/gloss         — resolve one tapped token.
 * POST /api/readers/progress      — save chapter reached.
 */

const vocabRowSchema = z.object({
  id: z.number(),
  term: z.string(),
  translation: z.string(),
  state: z.number().nullable(),
  due: z.number().nullable(),
  pos: z.string().nullable().optional(),
  gender: z.string().nullable().optional(),
});

/** Full dictionary state for the lemma index + coverage. */
async function loadVocab(db: Env["DB"]): Promise<VocabKnowledge[]> {
  const res = await db
    .prepare(
      `SELECT v.id, v.term, v.translation, v.part_of_speech AS pos, v.gender, s.state, s.due
       FROM vocabulary v LEFT JOIN vocab_card_state s ON s.vocab_id = v.id`,
    )
    .all();
  return vocabRowSchema.array().parse(res.results);
}

const progressRowSchema = z.object({
  story_id: z.string(),
  chapter: z.number(),
});

readersRoutes.get("/api/readers/library", async (c) => {
  const db = c.env.DB;
  const [vocabRes, progressRes] = await Promise.all([
    loadVocab(db),
    db.prepare("SELECT story_id, chapter FROM reading_progress").all(),
  ]);
  const vocab = vocabRes;
  const progress = progressRowSchema.array().parse(progressRes.results);
  const progressByStory = new Map(progress.map((p) => [p.story_id, p.chapter]));

  const index = buildLemmaIndex(vocab);
  const stories = READER_STORIES.map((s) => {
    const fit = storyFit(s.tokens, index, s.names);
    return {
      id: s.id,
      level: s.level,
      title: s.title,
      wordCount: s.wordCount,
      chapterCount: s.chapterCount,
      coverage: fit.coverage,
      unknownDistinct: fit.unknownDistinct,
      fit: fit.fit,
      chapter: progressByStory.get(s.id) ?? 0,
    };
  }).sort(
    (a, b) =>
      LEVEL_ORDER.indexOf(a.level) - LEVEL_ORDER.indexOf(b.level) ||
      b.coverage - a.coverage ||
      a.title.localeCompare(b.title),
  );

  return c.json({ stories });
});

const glossSchema = z.object({ token: z.string().min(1).max(40) });

/** Resolve one tapped token against the live dictionary. */
readersRoutes.post("/api/readers/gloss", async (c) => {
  const { token } = glossSchema.parse(await c.req.json());
  const vocab = await loadVocab(c.env.DB);
  const gloss = resolveLemma(token, buildLemmaIndex(vocab));
  return c.json({ gloss });
});

const progressSchema = z.object({
  storyId: z.string(),
  chapter: z.number().min(1),
});

/** Save chapter reached (client posts on chapter navigation). */
readersRoutes.post("/api/readers/progress", async (c) => {
  const { storyId, chapter } = progressSchema.parse(await c.req.json());
  if (!storyById(storyId)) return c.json({ error: "story not found" }, 404);

  const existing = await c.env.DB
    .prepare("SELECT chapter FROM reading_progress WHERE story_id = ?")
    .bind(storyId)
    .first<{ chapter: number }>();
  // Progress only moves forward.
  if (existing && existing.chapter >= chapter) return c.json({ saved: false });

  await c.env.DB
    .prepare(
      `INSERT INTO reading_progress (story_id, chapter, updated_at) VALUES (?, ?, ?)
       ON CONFLICT (story_id) DO UPDATE SET chapter = excluded.chapter, updated_at = excluded.updated_at
       WHERE excluded.chapter > reading_progress.chapter`,
    )
    .bind(storyId, chapter, Date.now())
    .run();
  return c.json({ saved: true });
});
