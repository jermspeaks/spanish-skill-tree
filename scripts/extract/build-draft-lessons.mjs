#!/usr/bin/env node
/**
 * Build content/drafts/lessons-draft.json from the source map + extracted
 * book units: one entry per concept node with its source material (unit
 * titles/topics + theory-page text) ready for lesson authoring.
 *
 * This file is the review surface: read it, edit, and promote approved
 * lessons into content/lessons.ts (or content/lessons/*.ts per the content
 * plan). It is NOT loaded by the app.
 */
import { readFileSync, writeFileSync } from "node:fs";

const map = JSON.parse(readFileSync("content/drafts/source-map.json", "utf8"));
const units = JSON.parse(
  readFileSync("content/extracted/gramatica-a1b2/units.json", "utf8"),
);
const byUnit = new Map(units.map((u) => [u.unit, u]));

// Theory page ≈ first page of the unit; keep a bounded excerpt.
const excerpt = (text, max = 3500) => {
  // Drop the exercise half when we can (form-feed split = left/right page).
  const left = text.split("\n\n\f\n\n")[0] ?? text;
  const trimmed = left.length > max ? left.slice(0, max) + " …[truncated]" : left;
  return trimmed;
};

const drafts = [];
for (const node of map.nodes) {
  const sources = node.units.map((n) => {
    const u = byUnit.get(n);
    return {
      unit: n,
      title: u?.title ?? "",
      topic: u?.topic ?? "",
      bookPage: u?.bookPage ?? null,
      excerpt: u ? excerpt(u.text) : null,
    };
  });
  drafts.push({
    conceptId: node.id,
    status: "needs-authoring",
    level: node.level,
    band: node.band,
    requires: node.requires,
    sources,
  });
}

// Existing v1 concepts (content/graph.ts) are handled at promotion time;
// this draft covers only the new nodes from the book units.

writeFileSync("content/drafts/lessons-draft.json", JSON.stringify(drafts, null, 2) + "\n");
console.log(
  `lessons-draft: ${drafts.length} entries (${drafts.filter((d) => d.status === "needs-authoring").length} to author)`,
);
