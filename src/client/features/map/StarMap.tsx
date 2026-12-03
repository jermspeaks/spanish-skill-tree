import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { GraphEdge, GraphNode, GraphPayload } from "../../../shared/graph";
import {
  fitView,
  layoutGraph,
  NODE_H,
  NODE_W,
  type NodePosition,
  type View,
} from "./layout";

const MIN_ZOOM = 0.5;
const MAX_ZOOM = 2.2;

const STATUS_META: Record<
  GraphNode["status"],
  { fill: string; stroke: string; label: string; textColor: string }
> = {
  mastered: { fill: "#2a2413", stroke: "#ffd75e", label: "★", textColor: "#ffd75e" },
  in_progress: { fill: "#15253a", stroke: "#4c9aff", label: "◐", textColor: "#9ec9ff" },
  available: { fill: "#132b1e", stroke: "#57d78b", label: "▶", textColor: "#a4ecc0" },
  locked: { fill: "#1a1e27", stroke: "#3a4150", label: "·", textColor: "#6b7385" },
};

function wrapTitle(title: string): string[] {
  const words = title.split(" ");
  const lines: string[] = [];
  let current = "";
  for (const w of words) {
    const candidate = current ? `${current} ${w}` : w;
    if (candidate.length > 16 && current) {
      lines.push(current);
      current = w;
    } else {
      current = candidate;
    }
  }
  if (current) lines.push(current);
  return lines.slice(0, 3);
}

export function StarMap({
  graph,
  onSelect,
}: {
  graph: GraphPayload;
  onSelect: (node: GraphNode) => void;
}) {
  const positions: Map<string, NodePosition> = useMemo(
    () => layoutGraph(graph.nodes, graph.edges),
    [graph],
  );

  const svgRef = useRef<SVGSVGElement | null>(null);
  const [view, setView] = useState<View & { fitted: boolean }>(() => ({
    ...fitView(positions),
    fitted: true,
  }));

  // Refit when the graph shape changes (new content syncs).
  useEffect(() => {
    setView((v) =>
      v.fitted ? { ...fitView(positions), fitted: true } : v,
    );
  }, [positions]);

  const drag = useRef<{ startX: number; startY: number; panX: number; panY: number; moved: boolean } | null>(null);

  const onPointerDown = useCallback((e: React.PointerEvent<SVGSVGElement>) => {
    (e.target as Element).setPointerCapture?.(e.pointerId);
    drag.current = {
      startX: e.clientX,
      startY: e.clientY,
      panX: view.x,
      panY: view.y,
      moved: false,
    };
  }, [view.x, view.y]);

  const onPointerMove = useCallback((e: React.PointerEvent<SVGSVGElement>) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.startX;
    const dy = e.clientY - d.startY;
    if (Math.abs(dx) + Math.abs(dy) > 4) d.moved = true;
    setView((v) => ({ ...v, x: d.panX + dx, y: d.panY + dy, fitted: false }));
  }, []);

  const onPointerUp = useCallback(() => {
    drag.current = null;
  }, []);

  const onWheel = useCallback((e: React.WheelEvent<SVGSVGElement>) => {
    e.preventDefault();
    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect) return;
    const cx = e.clientX - rect.left - rect.width / 2;
    const cy = e.clientY - rect.top - rect.height / 2;
    setView((v) => {
      const factor = e.deltaY < 0 ? 1.12 : 1 / 1.12;
      const zoom = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, v.zoom * factor));
      const s = zoom / v.zoom;
      return {
        zoom,
        x: cx - (cx - v.x) * s,
        y: cy - (cy - v.y) * s,
        fitted: false,
      };
    });
  }, []);

  const edgesInView: GraphEdge[] = graph.edges;

  return (
    <svg
      ref={svgRef}
      className="star-map"
      viewBox="-480 -270 960 540"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerLeave={onPointerUp}
      onWheel={onWheel}
      role="application"
      aria-label="Star path map"
    >
      <defs>
        <radialGradient id="starfield" cx="50%" cy="40%" r="80%">
          <stop offset="0%" stopColor="#101623" />
          <stop offset="100%" stopColor="#0b0e14" />
        </radialGradient>
      </defs>
      <rect x={-480} y={-270} width={960} height={540} fill="url(#starfield)" />
      <g transform={`translate(${view.x} ${view.y}) scale(${view.zoom})`}>
        {edgesInView.map((e) => {
          const a = positions.get(e.from);
          const b = positions.get(e.to);
          if (!a || !b) return null;
          const fromNode = graph.nodes.find((n) => n.id === e.from);
          const lit = fromNode?.status === "mastered";
          return (
            <line
              key={`${e.from}->${e.to}`}
              x1={a.x}
              y1={a.y + NODE_H / 2}
              x2={b.x}
              y2={b.y - NODE_H / 2}
              stroke={lit ? "#ffd75e" : "#2c3547"}
              strokeWidth={lit ? 2.5 : 1.5}
              opacity={lit ? 0.9 : 0.7}
            />
          );
        })}
        {graph.nodes.map((n) => {
          const p = positions.get(n.id);
          if (!p) return null;
          const meta = STATUS_META[n.status];
          const lines = wrapTitle(n.title);
          const locked = n.status === "locked";
          return (
            <g
              key={n.id}
              transform={`translate(${p.x} ${p.y})`}
              className={`node node--${n.status}`}
              style={{ cursor: locked ? "not-allowed" : "pointer" }}
              onClick={() => {
                if (!drag.current?.moved) onSelect(n);
              }}
            >
              <rect
                x={-NODE_W / 2}
                y={-NODE_H / 2}
                width={NODE_W}
                height={NODE_H}
                rx={10}
                fill={meta.fill}
                stroke={meta.stroke}
                strokeWidth={n.status === "available" ? 2 : 1.4}
                opacity={locked ? 0.6 : 1}
              />
              {n.mastery > 0 && n.status !== "mastered" && (
                <rect
                  x={-NODE_W / 2 + 6}
                  y={NODE_H / 2 - 9}
                  width={(NODE_W - 12) * n.mastery}
                  height={4}
                  rx={2}
                  fill={meta.stroke}
                />
              )}
              <text
                x={-NODE_W / 2 + 8}
                y={-NODE_H / 2 + 16}
                fontSize={13}
                fill={meta.stroke}
              >
                {meta.label}
              </text>
              {lines.map((line, i) => (
                <text
                  key={i}
                  x={0}
                  y={2 + i * 15 - ((lines.length - 1) * 15) / 2}
                  textAnchor="middle"
                  fontSize={12.5}
                  fontWeight={600}
                  fill={locked ? "#6b7385" : meta.textColor}
                >
                  {line}
                </text>
              ))}
            </g>
          );
        })}
      </g>
    </svg>
  );
}
