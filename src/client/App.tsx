import { useEffect, useState } from "react";
import { api } from "./api";
import { StarMap } from "./features/map/StarMap";
import { LessonPage } from "./features/lesson/LessonPage";
import { useRoute } from "./useRoute";
import type { GraphPayload, LessonPayload } from "../shared/graph";
import "./features/map/map.css";
import "./features/lesson/lesson.css";

const STATUS_LABEL: Record<string, string> = {
  available: "ready to learn",
  in_progress: "in progress",
};

export default function App() {
  const route = useRoute();
  const [graph, setGraph] = useState<GraphPayload | null>(null);
  const [lesson, setLesson] = useState<LessonPayload | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api
      .graph()
      .then(setGraph)
      .catch((e) => setError((e as Error).message));
  }, []);

  useEffect(() => {
    if (route.name !== "lesson") {
      setLesson(null);
      return;
    }
    let cancelled = false;
    setLesson(null);
    api
      .lesson(route.id)
      .then((l) => {
        if (!cancelled) {
          setLesson(l);
          // Opening a lesson may flip it to in_progress; refresh the map data.
          api.graph().then(setGraph).catch(() => {});
        }
      })
      .catch((e) => {
        if (!cancelled) setError((e as Error).message);
      });
    return () => {
      cancelled = true;
    };
  }, [route]);

  if (error) {
    return (
      <main className="app">
        <h1>Spanish Star Path</h1>
        <p className="error">{error}</p>
      </main>
    );
  }

  if (route.name === "lesson") {
    return (
      <main className="app">
        {lesson ? (
          <LessonPage lesson={lesson} />
        ) : (
          <p className="loading">loading lesson…</p>
        )}
      </main>
    );
  }

  const suggested = (graph?.nodes ?? [])
    .filter((n) => n.status === "available" || n.status === "in_progress")
    .sort((a, b) => a.sortKey - b.sortKey);

  return (
    <main className="app app--map">
      <header className="topbar">
        <h1>Spanish Star Path</h1>
        <span className="subtitle">master a node to unlock the next</span>
      </header>

      {graph ? (
        <StarMap
          graph={graph}
          onSelect={(n) => {
            if (n.status !== "locked") {
              window.location.hash = `#/lesson/${n.id}`;
            }
          }}
        />
      ) : (
        <p className="loading">loading star path…</p>
      )}

      <aside className="suggested">
        <h2>Suggested next</h2>
        {suggested.length === 0 && <p className="hint">Nothing unlocked yet — start at the top of the path.</p>}
        {suggested.map((n) => (
          <a key={n.id} href={`#/lesson/${n.id}`} className={`suggested-item suggested-item--${n.status}`}>
            <span className="dot" />
            <span className="title">{n.title}</span>
            <span className="state">{STATUS_LABEL[n.status]}</span>
          </a>
        ))}
      </aside>
    </main>
  );
}
