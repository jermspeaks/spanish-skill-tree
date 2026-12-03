import { describe, expect, it } from "vitest";
import type { GraphEdge, GraphNode } from "../../../shared/graph";
import { graphBounds, layoutGraph } from "./layout";

function node(id: string, sortKey: number, prereqs: string[]): GraphNode {
  return {
    id,
    title: id,
    summary: "",
    kind: "grammar",
    sortKey,
    prereqs,
    status: "available",
    mastery: 0,
  };
}

const nodes = [
  node("pronunciation-stress", 10, []),
  node("cognates-gender", 20, ["pronunciation-stress"]),
  node("articles-agreement", 30, ["cognates-gender"]),
  node("subject-pronouns-ser", 40, ["articles-agreement"]),
  node("estar-vs-ser", 50, ["subject-pronouns-ser"]),
  node("basic-power-verbs", 60, ["subject-pronouns-ser"]),
];

const edges: GraphEdge[] = [
  { from: "pronunciation-stress", to: "cognates-gender" },
  { from: "cognates-gender", to: "articles-agreement" },
  { from: "articles-agreement", to: "subject-pronouns-ser" },
  { from: "subject-pronouns-ser", to: "estar-vs-ser" },
  { from: "subject-pronouns-ser", to: "basic-power-verbs" },
];

describe("layoutGraph", () => {
  it("places the root above its chain (y grows with depth)", () => {
    const pos = layoutGraph(nodes, edges);
    expect(pos.get("pronunciation-stress")!.y).toBe(0);
    expect(pos.get("cognates-gender")!.y).toBeGreaterThan(
      pos.get("pronunciation-stress")!.y,
    );
    expect(pos.get("subject-pronouns-ser")!.y).toBeGreaterThan(
      pos.get("articles-agreement")!.y,
    );
  });

  it("centers siblings under their parent", () => {
    const pos = layoutGraph(nodes, edges);
    const parentX = pos.get("subject-pronouns-ser")!.x;
    const left = pos.get("estar-vs-ser")!.x;
    const right = pos.get("basic-power-verbs")!.x;
    const mid = (left + right) / 2;
    expect(Math.abs(mid - parentX)).toBeLessThan(1e-6);
    expect(left).toBeLessThan(right);
  });

  it("is deterministic", () => {
    const a = layoutGraph(nodes, edges);
    const b = layoutGraph(nodes, edges);
    expect([...a.entries()]).toEqual([...b.entries()]);
  });

  it("produces a non-overlapping spread on one level", () => {
    const pos = layoutGraph(nodes, edges);
    const level = ["estar-vs-ser", "basic-power-verbs"].map(
      (id) => pos.get(id)!.x,
    );
    expect(Math.abs(level[1] - level[0])).toBeGreaterThan(100);
  });

  it("bounds cover all nodes", () => {
    const pos = layoutGraph(nodes, edges);
    const bounds = graphBounds(pos);
    expect(bounds.minY).toBeLessThanOrEqual(bounds.maxY);
    for (const { x, y } of pos.values()) {
      expect(x).toBeGreaterThanOrEqual(bounds.minX);
      expect(y).toBeLessThanOrEqual(bounds.maxY);
    }
  });
});
