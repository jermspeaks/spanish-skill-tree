import { useEffect, useState } from "react";
import { api } from "./api";
import { StarMap } from "./features/map/StarMap";
import { HomePage } from "./features/home/HomePage";
import { LessonPage } from "./features/lesson/LessonPage";
import { ReviewScreen } from "./features/review/ReviewScreen";
import { ReadingHub } from "./features/reading/ReadingHub";
import { WritingSession } from "./features/writing/WritingSession";
import { StatsPage } from "./features/stats/StatsPage";
import { BuilderScreen } from "./features/builder/BuilderScreen";
import { PracticeScreen } from "./features/practice/PracticeScreen";
import { MistakesScreen } from "./features/practice/MistakesScreen";
import { ConjugationScreen } from "./features/conjugate/ConjugationScreen";
import { DictionaryPage } from "./features/dictionary/DictionaryPage";
import { Nav } from "./features/nav/Nav";
import { useRoute } from "./useRoute";
import type { GraphPayload, LessonPayload } from "../shared/graph";
import "./features/map/map.css";
import "./features/home/home.css";
import "./features/lesson/lesson.css";
import "./features/review/review.css";
import "./features/reading/reading.css";
import "./features/writing/writing.css";
import "./features/stats/stats.css";
import "./features/builder/builder.css";
import "./features/practice/practice.css";
import "./features/conjugate/conjugate.css";
import "./features/dictionary/dictionary.css";

const STATUS_LABEL: Record<string, string> = {
  available: "ready to learn",
  in_progress: "in progress",
};

export default function App() {
  const route = useRoute();
  const [graph, setGraph] = useState<GraphPayload | null>(null);
  const [lesson, setLesson] = useState<LessonPayload | null>(null);
  const [dueCount, setDueCount] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Refetch when returning home or to the map (a checkpoint may have
    // mastered a node); also on first load.
    if (route.name === "map" || route.name === "home") {
      api
        .graph()
        .then(setGraph)
        .catch((e) => setError((e as Error).message));
    }
  }, [route]);

  // Due count for the reviews badge; refresh when route changes (a session
  // may have drained the queue).
  useEffect(() => {
    api
      .reviewQueue(50)
      .then((r) => setDueCount(r.entries.length))
      .catch(() => setDueCount(null));
  }, [route]);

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
        <Nav route={route} dueCount={dueCount} />
        <h1>Spanish Star Path</h1>
        <p className="error">{error}</p>
      </main>
    );
  }

  if (route.name === "lesson") {
    return (
      <main className="app">
        <Nav route={route} dueCount={dueCount} />
        {lesson ? (
          <LessonPage lesson={lesson} />
        ) : (
          <p className="loading">loading lesson…</p>
        )}
      </main>
    );
  }

  if (route.name === "review") {
    return (
      <main className="app">
        <Nav route={route} dueCount={dueCount} />
        <ReviewScreen />
      </main>
    );
  }

  if (route.name === "reading") {
    return (
      <main className="app">
        <Nav route={route} dueCount={dueCount} />
        <ReadingHub path={route.path} />
      </main>
    );
  }

  if (route.name === "writing") {
    return (
      <main className="app">
        <Nav route={route} dueCount={dueCount} />
        <WritingSession />
      </main>
    );
  }

  if (route.name === "stats") {
    return (
      <main className="app">
        <Nav route={route} dueCount={dueCount} />
        <StatsPage />
      </main>
    );
  }

  if (route.name === "builder") {
    return (
      <main className="app">
        <Nav route={route} dueCount={dueCount} />
        <BuilderScreen />
      </main>
    );
  }

  if (route.name === "practice") {
    return (
      <main className="app">
        <Nav route={route} dueCount={dueCount} />
        <PracticeScreen />
      </main>
    );
  }

  if (route.name === "mistakes") {
    return (
      <main className="app">
        <Nav route={route} dueCount={dueCount} />
        <MistakesScreen />
      </main>
    );
  }

  if (route.name === "conjugate") {
    return (
      <main className="app">
        <Nav route={route} dueCount={dueCount} />
        <ConjugationScreen />
      </main>
    );
  }

  if (route.name === "dictionary") {
    return (
      <main className="app">
        <Nav route={route} dueCount={dueCount} />
        <DictionaryPage />
      </main>
    );
  }

  if (route.name === "map") {
    const suggested = (graph?.nodes ?? [])
      .filter((n) => n.status === "available" || n.status === "in_progress")
      .sort((a, b) => a.sortKey - b.sortKey);

    return (
      <main className="app app--map">
        <Nav route={route} dueCount={dueCount} />
        <header className="topbar">
          <h1>Star path</h1>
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
          {dueCount !== null && dueCount > 0 && (
            <a href="#/review" className="suggested-item suggested-item--review">
              <span className="dot" />
              <span className="title">{dueCount} cards due</span>
              <span className="state">reviews</span>
            </a>
          )}
        </aside>
      </main>
    );
  }

  return (
    <main className="app app--home">
      <Nav route={route} dueCount={dueCount} />
      <HomePage graph={graph?.nodes ?? null} dueCount={dueCount} />
    </main>
  );
}
