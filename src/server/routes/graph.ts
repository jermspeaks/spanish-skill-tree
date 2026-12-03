import { Hono } from "hono";
import { z } from "zod";
import type { AppEnv } from "../middleware/access";

export const graphRoutes = new Hono<AppEnv>();

const conceptRowSchema = z.object({
  id: z.string(),
  title: z.string(),
  summary: z.string(),
  kind: z.string(),
  sort_key: z.number(),
});

const edgeRowSchema = z.object({
  from_concept: z.string(),
  to_concept: z.string(),
});

const progressRowSchema = z.object({
  concept_id: z.string(),
  status: z.string(),
  mastery: z.number(),
});

export type GraphNodeStatus =
  | "locked"
  | "available"
  | "in_progress"
  | "mastered";

export type GraphNode = {
  id: string;
  title: string;
  summary: string;
  kind: string;
  sortKey: number;
  prereqs: string[];
  status: GraphNodeStatus;
  mastery: number;
};

/**
 * The star path payload: nodes + prerequisite edges + computed status.
 * Status is derived, never trusted from storage:
 *   mastered > in_progress (stored) > available (all prereqs mastered) > locked
 */
graphRoutes.get("/api/graph", async (c) => {
  const db = c.env.DB;

  const [conceptRes, edgeRes, progressRes] = await Promise.all([
    db
      .prepare(
        "SELECT id, title, summary, kind, sort_key FROM concept ORDER BY sort_key",
      )
      .all(),
    db.prepare("SELECT from_concept, to_concept FROM concept_edge").all(),
    db
      .prepare("SELECT concept_id, status, mastery FROM concept_progress")
      .all(),
  ]);

  const concepts = conceptRowSchema.array().parse(conceptRes.results);
  const edges = edgeRowSchema.array().parse(edgeRes.results);
  const progress = progressRowSchema.array().parse(progressRes.results);

  const progressById = new Map(progress.map((p) => [p.concept_id, p]));
  const mastered = new Set(
    progress.filter((p) => p.status === "mastered").map((p) => p.concept_id),
  );

  const prereqsByConcept = new Map<string, string[]>();
  for (const e of edges) {
    const list = prereqsByConcept.get(e.to_concept) ?? [];
    list.push(e.from_concept);
    prereqsByConcept.set(e.to_concept, list);
  }

  const nodes: GraphNode[] = concepts.map((row) => {
    const prereqs = prereqsByConcept.get(row.id) ?? [];
    const stored = progressById.get(row.id);

    let status: GraphNodeStatus;
    if (stored?.status === "mastered") {
      status = "mastered";
    } else if (stored?.status === "in_progress") {
      status = "in_progress";
    } else if (prereqs.every((p) => mastered.has(p))) {
      status = "available";
    } else {
      status = "locked";
    }

    return {
      id: row.id,
      title: row.title,
      summary: row.summary,
      kind: row.kind,
      sortKey: row.sort_key,
      prereqs,
      status,
      mastery: stored?.mastery ?? 0,
    };
  });

  return c.json({ nodes, edges });
});
