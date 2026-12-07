import { useEffect, useState } from "react";
import { api } from "../../api";
import { type GraphNode } from "../../../shared/graph";

const STATUS_LABEL: Record<string, string> = {
  available: "ready to learn",
  in_progress: "in progress",
};

/**
 * The app's major page: what to do next (max 5 lessons) and everything
 * completed so far. The full star path is the minor page (#/map).
 */
export function HomePage({
  graph,
  dueCount,
}: {
  graph: GraphNode[] | null;
  dueCount: number | null;
}) {
  const [missCount, setMissCount] = useState<number | null>(null);
  useEffect(() => {
    api
      .mistakesQueue()
      .then((r) => setMissCount(r.items.length))
      .catch(() => setMissCount(null));
  }, []);

  const next = (graph ?? [])
    .filter((n) => n.status === "available" || n.status === "in_progress")
    .sort((a, b) => a.sortKey - b.sortKey)
    .slice(0, 5);
  const completed = (graph ?? [])
    .filter((n) => n.status === "mastered")
    .sort((a, b) => b.sortKey - a.sortKey);

  return (
    <div className="home">
      <header className="topbar">
        <h1>Spanish Star Path</h1>
        <span className="subtitle">keep the streak alive</span>
      </header>

      <section className="home-section">
        <h2>Next lessons</h2>
        {next.length === 0 && (
          <p className="hint">Nothing unlocked yet — start at the top of the path.</p>
        )}
        {next.map((n) => (
          <a key={n.id} href={`#/lesson/${n.id}`} className={`lesson-row lesson-row--${n.status}`}>
            <span className="dot" />
            <span className="title">{n.title}</span>
            <span className="state">{STATUS_LABEL[n.status]}</span>
          </a>
        ))}
      </section>

      {dueCount !== null && dueCount > 0 && (
        <a href="#/review" className="lesson-row lesson-row--review">
          <span className="dot" />
          <span className="title">{dueCount} cards due</span>
          <span className="state">reviews</span>
        </a>
      )}

      {missCount !== null && missCount > 0 && (
        <a href="#/fix" className="lesson-row lesson-row--review">
          <span className="dot" />
          <span className="title">{missCount} exercises to fix</span>
          <span className="state">mistakes</span>
        </a>
      )}

      <section className="home-section">
        <h2>Previously completed</h2>
        {completed.length === 0 && <p className="hint">Your finished lessons will gather here.</p>}
        {completed.map((n) => (
          <a key={n.id} href={`#/lesson/${n.id}`} className="lesson-row lesson-row--mastered">
            <span className="dot" />
            <span className="title">{n.title}</span>
            <span className="state">{Math.round(n.mastery * 100)}%</span>
          </a>
        ))}
      </section>

      <a href="#/map" className="map-link">→ full star path</a>
    </div>
  );
}
