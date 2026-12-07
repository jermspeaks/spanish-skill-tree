import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { GraphEdge, GraphNode, GraphPayload } from "../../../shared/graph";
import {
  fitView,
  focusView,
  layoutGraph,
  NODE_H,
  NODE_W,
  VB_H,
  VB_W,
  type NodePosition,
  type View,
  type ViewBox,
} from "./layout";

const MIN_ZOOM = 0.5;
const MAX_ZOOM = 2.2;

const STATUS_META: Record<
  GraphNode["status"],
  { fill: string; stroke: string; label: string; textColor: string }
> = {
  mastered: { fill: "var(--node-mastered-fill)", stroke: "var(--node-mastered-stroke)", label: "★", textColor: "var(--node-mastered-text)" },
  in_progress: { fill: "var(--node-in-progress-fill)", stroke: "var(--node-in-progress-stroke)", label: "◐", textColor: "var(--node-in-progress-text)" },
  available: { fill: "var(--node-available-fill)", stroke: "var(--node-available-stroke)", label: "▶", textColor: "var(--node-available-text)" },
  locked: { fill: "var(--node-locked-fill)", stroke: "var(--node-locked-stroke)", label: "·", textColor: "var(--node-locked-text)" },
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
  const [viewBox, setViewBox] = useState<ViewBox>({ w: VB_W, h: VB_H });

  // Keep 1 viewBox unit == 1 screen pixel so zoom is device-independent.
  useEffect(() => {
    const el = svgRef.current;
    if (!el) return;
    const update = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setViewBox((prev) =>
          Math.abs(prev.w - rect.width) > 1 || Math.abs(prev.h - rect.height) > 1
            ? { w: rect.width, h: rect.height }
            : prev,
        );
      }
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const [view, setView] = useState<View & { fitted: boolean; mode?: "fit" | "focus" }>(() => {
    const isMobile = window.innerWidth < 700;
    const vb = { w: window.innerWidth - 16, h: window.innerHeight * 0.68 };
    return isMobile
      ? { ...focusView(positions, graph.nodes, vb), fitted: true, mode: "focus" }
      : { ...fitView(positions, { w: VB_W, h: VB_H }), fitted: true, mode: "fit" };
  });

  // Refit when the graph shape or canvas size changes — same mode
  // (fit on desktop, focus on mobile) that the view started with.
  useEffect(() => {
    setView((v) => {
      if (!v.fitted) return v;
      return v.mode === "focus"
        ? { ...focusView(positions, graph.nodes, viewBox), fitted: true, mode: "focus" }
        : { ...fitView(positions, viewBox), fitted: true, mode: "fit" };
    });
  }, [positions, graph.nodes, viewBox]);

  // Multi-touch state: track active pointers; two = pinch zoom.
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const pinch = useRef<{
    dist: number;
    zoom: number;
    midX: number;
    midY: number;
    panX: number;
    panY: number;
  } | null>(null);
  const drag = useRef<{ startX: number; startY: number; panX: number; panY: number; moved: boolean } | null>(null);

  const onPointerDown = useCallback((e: React.PointerEvent<SVGSVGElement>) => {
    (e.target as Element).setPointerCapture?.(e.pointerId);
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointers.current.size === 2) {
      // Second finger down: switch from drag to pinch.
      drag.current = null;
      const [a, b] = [...pointers.current.values()];
      pinch.current = {
        dist: Math.hypot(a.x - b.x, a.y - b.y),
        zoom: view.zoom,
        midX: (a.x + b.x) / 2,
        midY: (a.y + b.y) / 2,
        panX: view.x,
        panY: view.y,
      };
      return;
    }

    drag.current = {
      startX: e.clientX,
      startY: e.clientY,
      panX: view.x,
      panY: view.y,
      moved: false,
    };
  }, [view.x, view.y, view.zoom]);

  const onPointerMove = useCallback((e: React.PointerEvent<SVGSVGElement>) => {
    if (!pointers.current.has(e.pointerId)) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    const p = pinch.current;
    if (p && pointers.current.size >= 2) {
      const [a, b] = [...pointers.current.values()];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      const factor = dist / Math.max(p.dist, 1);
      const rect = svgRef.current?.getBoundingClientRect();
      if (!rect) return;
      const midX = (a.x + b.x) / 2 - rect.left - rect.width / 2;
      const midY = (a.y + b.y) / 2 - rect.top - rect.height / 2;
      setView(() => {
        const zoom = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, p.zoom * factor));
        const s = zoom / p.zoom;
        return {
          zoom,
          x: midX - (midX - p.panX) * s,
          y: midY - (midY - p.panY) * s,
          fitted: false,
        };
      });
      return;
    }

    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.startX;
    const dy = e.clientY - d.startY;
    if (Math.abs(dx) + Math.abs(dy) > 4) d.moved = true;
    setView((v) => ({ ...v, x: d.panX + dx, y: d.panY + dy, fitted: false }));
  }, []);

  const onPointerUp = useCallback((e: React.PointerEvent<SVGSVGElement>) => {
    pointers.current.delete(e.pointerId);
    if (pointers.current.size < 2) pinch.current = null;
    if (pointers.current.size === 0) drag.current = null;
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
      viewBox={`${-viewBox.w / 2} ${-viewBox.h / 2} ${viewBox.w} ${viewBox.h}`}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onPointerLeave={onPointerUp}
      onWheel={onWheel}
      role="application"
      aria-label="Star path map"
    >
      <defs>
        <radialGradient id="starfield" cx="50%" cy="40%" r="80%">
          <stop offset="0%" className="sky-hi" />
          <stop offset="100%" className="sky-lo" />
        </radialGradient>
      </defs>
      <rect
        x={-viewBox.w / 2}
        y={-viewBox.h / 2}
        width={viewBox.w}
        height={viewBox.h}
        fill="url(#starfield)"
      />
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
              style={{ stroke: lit ? "var(--accent)" : "var(--border)" }}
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
                style={{ fill: meta.fill, stroke: meta.stroke }}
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
                  style={{ fill: meta.stroke }}
                />
              )}
              <text
                x={-NODE_W / 2 + 8}
                y={-NODE_H / 2 + 16}
                fontSize={13}
                style={{ fill: meta.stroke }}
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
                  style={{ fill: locked ? "var(--text-dim)" : meta.textColor }}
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
