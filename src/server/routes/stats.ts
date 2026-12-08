import { Hono } from "hono";
import { z } from "zod";
import type { AppEnv } from "../middleware/access";
import { activityCalendar, computeStreak, dueForecast, isDayActive, isKnownState } from "../stats";

export const statsRoutes = new Hono<AppEnv>();

/**
 * GET /api/stats — the dashboard payload: streak, due forecast, dictionary
 * growth, per-branch mastery, and most/least-used words.
 */
statsRoutes.get("/api/stats", async (c) => {
  const db = c.env.DB;
  const now = Date.now();

  const [attemptTsRes, reviewRes, vocabRes, progressRes, kindsRes] = await Promise.all([
    db.prepare("SELECT created_at FROM exercise_attempt").all<{ created_at: number }>(),
    db
      .prepare("SELECT last_review, due, state FROM vocab_card_state")
      .all<{ last_review: number | null; due: number; state: number }>(),
    db
      .prepare(
        "SELECT term, translation, added_at FROM vocabulary ORDER BY added_at DESC",
      )
      .all<{ term: string; translation: string; added_at: number }>(),
    db
      .prepare(
        `SELECT c.id, c.title, c.sort_key, p.status, p.mastery
         FROM concept c
         LEFT JOIN concept_progress p ON p.concept_id = c.id
         ORDER BY c.sort_key`,
      )
      .all<{ id: string; title: string; sort_key: number; status: string | null; mastery: number | null }>(),
    db
      .prepare("SELECT kind, COUNT(*) AS n FROM exercise_attempt GROUP BY kind")
      .all<{ kind: string; n: number }>(),
  ]);

  // Streak: any attempt or review counts as a day's activity.
  const activity = [
    ...attemptTsRes.results.map((r) => r.created_at),
    ...reviewRes.results.filter((r) => r.last_review !== null).map((r) => r.last_review as number),
  ];
  const streak = computeStreak(activity, now);
  const calendar = activityCalendar(activity, now, 91);
  const todayActive = isDayActive(activity, now);

  const dues = reviewRes.results.map((r) => r.due);
  const forecast = dueForecast(dues, now);

  // Dictionary growth.
  const dayAgo = now - 86_400_000;
  const weekAgo = now - 7 * 86_400_000;
  const monthAgo = now - 30 * 86_400_000;
  const knownWords = reviewRes.results.filter((r) => isKnownState(r.state)).length;

  // Per-branch mastery, in star-path order.
  const conceptRow = z.object({
    id: z.string(),
    title: z.string(),
    sort_key: z.number(),
    status: z.string().nullable(),
    mastery: z.number().nullable(),
  });
  const concepts = conceptRow.array().parse(progressRes.results).map((r) => ({
    id: r.id,
    title: r.title,
    sortKey: r.sort_key,
    status: r.status ?? "locked",
    mastery: r.mastery ?? 0,
  }));
  const statusCounts = concepts.reduce<Record<string, number>>((acc, cpt) => {
    acc[cpt.status] = (acc[cpt.status] ?? 0) + 1;
    return acc;
  }, {});

  // Most / least used known words — the anti-Duolingo signal at a glance.
  const usesRes = await db
    .prepare(
      `SELECT v.term, v.translation, s.uses_count, s.reps
       FROM vocabulary v JOIN vocab_card_state s ON s.vocab_id = v.id
       WHERE s.state IN (2, 3)`,
    )
    .all<{ term: string; translation: string; uses_count: number; reps: number }>();
  const uses = z
    .object({ term: z.string(), translation: z.string(), uses_count: z.number(), reps: z.number() })
    .array()
    .parse(usesRes.results);
  const mostUsed = [...uses].sort((a, b) => b.uses_count - a.uses_count || b.reps - a.reps).slice(0, 5);
  const leastUsed = [...uses]
    .filter((u) => u.reps > 0)
    .sort((a, b) => a.uses_count - b.uses_count || a.reps - b.reps)
    .slice(0, 5);

  const attemptKinds = z
    .object({ kind: z.string(), n: z.number() })
    .array()
    .parse(kindsRes.results);

  return c.json({
    streak,
    calendar,
    todayActive,
    forecast,
    dictionary: {
      total: vocabRes.results.length,
      known: knownWords,
      addedLastDay: vocabRes.results.filter((v) => v.added_at > dayAgo).length,
      addedLastWeek: vocabRes.results.filter((v) => v.added_at > weekAgo).length,
      addedLastMonth: vocabRes.results.filter((v) => v.added_at > monthAgo).length,
    },
    concepts,
    statusCounts,
    usage: { mostUsed, leastUsed },
    attempts: attemptKinds,
    ts: now,
  });
});
