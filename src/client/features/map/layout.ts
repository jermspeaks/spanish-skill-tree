import type { GraphEdge, GraphNode } from "../../../shared/graph";

export type NodePosition = { x: number; y: number };

export const NODE_W = 168;
export const NODE_H = 76;
export const LEVEL_H = 170;
export const COL_W = 210;

/** StarMap viewBox fallback before the container is measured. */
export const VB_W = 960;
export const VB_H = 540;

export type ViewBox = { w: number; h: number };

export type View = { zoom: number; x: number; y: number };

/** Compute the pan/zoom that fits the whole graph in the viewBox. */
export function fitView(
  positions: Map<string, NodePosition>,
  vb: ViewBox,
): View {
  if (positions.size === 0) return { zoom: 1, x: 0, y: 0 };
  const b = graphBounds(positions);
  const w = b.maxX - b.minX + NODE_W + 120;
  const h = b.maxY - b.minY + NODE_H + 120;
  const zoom = Math.max(
    0.4,
    Math.min(1, Math.min((vb.w - 24) / w, (vb.h - 24) / h)),
  );
  const cx = (b.minX + b.maxX) / 2;
  const cy = (b.minY + b.maxY) / 2;
  return { zoom, x: -cx * zoom, y: -cy * zoom };
}

/**
 * Mobile-first initial view: if fitting the whole graph would make node
 * text unreadable, zoom to a readable level centered on the node the user
 * should work on next (first available/in-progress by sort order).
 * `vb` is in screen pixels (dynamic viewBox), so zoom 1 == natural size.
 */
export function focusView(
  positions: Map<string, NodePosition>,
  nodes: { id: string; sortKey: number; status: string }[],
  vb: ViewBox,
): View {
  const fit = fitView(positions, vb);
  if (fit.zoom >= 0.72) return fit;
  const target = [...nodes]
    .filter((n) => n.status === "available" || n.status === "in_progress")
    .sort((a, b) => a.sortKey - b.sortKey)[0];
  const p = target
    ? positions.get(target.id)
    : positions.values().next().value;
  if (!p) return fit;
  const zoom = Math.max(fit.zoom, 0.85);
  return { zoom, x: -p.x * zoom, y: -p.y * zoom };
}

/**
 * Deterministic layered layout for the star map.
 *
 * Depth = longest path from any root (prerequisite chain length). Within a
 * level, nodes are ordered by the average x of their parents (barycenter),
 * which keeps children roughly under their prerequisites. Roots keep the
 * given sort order.
 *
 * Returns positions centered on x=0 so the canvas can be fit to view.
 */
export function layoutGraph(
  nodes: GraphNode[],
  edges: GraphEdge[],
): Map<string, NodePosition> {
  const byId = new Map(nodes.map((n) => [n.id, n]));

  // Longest-path depth via topological order (graph is validated acyclic).
  const deps = new Map<string, string[]>();
  for (const e of edges) {
    const list = deps.get(e.to) ?? [];
    list.push(e.from);
    deps.set(e.to, list);
  }

  const depth = new Map<string, number>();
  const resolve = (id: string): number => {
    const cached = depth.get(id);
    if (cached !== undefined) return cached;
    const list = deps.get(id) ?? [];
    const d = list.length === 0 ? 0 : Math.max(...list.map(resolve)) + 1;
    depth.set(id, d);
    return d;
  };
  for (const n of nodes) resolve(n.id);

  // Group into levels, preserving sort order within each level.
  const levels = new Map<number, GraphNode[]>();
  for (const n of nodes) {
    const d = depth.get(n.id) ?? 0;
    const list = levels.get(d) ?? [];
    list.push(n);
    levels.set(d, list);
  }

  const positions = new Map<string, NodePosition>();

  for (const level of [...levels.keys()].sort((a, b) => a - b)) {
    const levelNodes = levels.get(level)!;

    // Barycenter of already-placed parents; roots keep their sort order.
    const orderKey = new Map<string, number>();
    for (const n of levelNodes) {
      const parents = (deps.get(n.id) ?? [])
        .map((p) => positions.get(p)?.x)
        .filter((x): x is number => x !== undefined);
      orderKey.set(
        n.id,
        parents.length > 0
          ? parents.reduce((a, b) => a + b, 0) / parents.length
          : 0,
      );
    }

    const sorted = [...levelNodes].sort((a, b) => {
      const ba = orderKey.get(a.id)!;
      const bb = orderKey.get(b.id)!;
      if (Math.abs(ba - bb) > 1e-9) return ba - bb;
      return a.sortKey - b.sortKey;
    });

    const total = sorted.length * COL_W;
    sorted.forEach((n, i) => {
      positions.set(n.id, {
        x: -total / 2 + COL_W / 2 + i * COL_W,
        y: level * LEVEL_H,
      });
    });
  }

  // Unused but keeps byId referenced for future layout refinements.
  void byId;
  return positions;
}

/** Bounding box of all node positions (in graph coordinates). */
export function graphBounds(positions: Map<string, NodePosition>): {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
} {
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  for (const { x, y } of positions.values()) {
    minX = Math.min(minX, x);
    maxX = Math.max(maxX, x);
    minY = Math.min(minY, y);
    maxY = Math.max(maxY, y);
  }
  return { minX, maxX, minY, maxY };
}
