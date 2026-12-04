import { useEffect, useState } from "react";
import { api, type ReaderStorySummary } from "../../api";

const FIT_CLASS: Record<string, string> = {
  "easy read": "fit-easy",
  "good stretch": "fit-stretch",
  challenging: "fit-challenge",
  hard: "fit-hard",
};

/** Graded-reader library: 26 novellas, sorted readable-first per level. */
export function ReadersLibrary() {
  const [stories, setStories] = useState<ReaderStorySummary[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api
      .readersLibrary()
      .then((r) => setStories(r.stories))
      .catch((e) => setError((e as Error).message));
  }, []);

  if (error) return <p className="error">{error}</p>;
  if (stories === null) return <p className="loading">…</p>;

  // Group by level, preserving server order (level asc, coverage desc).
  const byLevel = new Map<string, ReaderStorySummary[]>();
  for (const s of stories) {
    const list = byLevel.get(s.level) ?? [];
    list.push(s);
    byLevel.set(s.level, list);
  }

  return (
    <div className="readers-library">
      <p className="hub-intro">
        Graded novellas, Spanish-only. Coverage is how much of each story reads
        within your dictionary — pick anything, but easy reads flow best.
      </p>
      {[...byLevel.entries()].map(([level, list]) => (
        <section key={level} className="reader-level">
          <h2>{level}</h2>
          {list.map((s) => (
            <a key={s.id} className="reader-row" href={`#/reading/readers/${s.id}`}>
              <span className="reader-title">
                {s.title}
                {s.chapter > 1 && <span className="reader-continue"> · cap. {s.chapter}</span>}
              </span>
              <span className="reader-meta">
                <span className={`fit ${FIT_CLASS[s.fit] ?? ""}`}>{s.fit}</span>
                <span className="coverage">{Math.round(s.coverage * 100)}% readable</span>
                <span className="reader-words">
                  {s.wordCount.toLocaleString()} words · {s.chapterCount} ch.
                </span>
              </span>
            </a>
          ))}
        </section>
      ))}
    </div>
  );
}
