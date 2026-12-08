import { useEffect, useState } from "react";
import { api, type StatsPayload } from "../../api";

const FORECAST_LABEL: Record<string, string> = {
  overdue: "due now / overdue",
  today: "due today",
  next3days: "next 3 days",
  next7days: "this week",
  later: "later",
};

const STATUS_LABEL: Record<string, string> = {
  locked: "locked",
  available: "ready",
  in_progress: "in progress",
  mastered: "mastered",
};

const ATTEMPT_LABEL: Record<string, string> = {
  review: "reviews",
  checkpoint: "checkpoints",
  reading: "reading sessions",
  writing: "writing sessions",
};

/** GitHub-style daily-activity grid: 13 full weeks, oldest first. */
function HeatMap({ calendar }: { calendar: { day: string; count: number }[] }) {
  const level = (count: number) =>
    count === 0 ? 0 : count === 1 ? 1 : count <= 4 ? 2 : count <= 9 ? 3 : 4;
  // Pad the leading partial week so every column is 7 cells tall.
  const cells = [...calendar];
  while (cells.length % 7 !== 0) cells.unshift({ day: "", count: -1 });
  const weeks: { day: string; count: number }[][] = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  return (
    <div
      className="heat"
      role="img"
      aria-label="Daily activity for the last 13 weeks; darker cells are busier days"
    >
      {weeks.map((week, i) => (
        <div className="heat-col" key={i}>
          {week.map((c, j) => (
            <span
              key={j}
              className={`heat-cell ${c.count < 0 ? "heat-pad" : `heat-${level(c.count)}`}`}
              title={c.day ? `${c.day}: ${c.count === 1 ? "1 session" : `${c.count} sessions`}` : undefined}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

function WordList({ words, empty }: { words: { term: string; translation: string; uses_count: number }[]; empty: string }) {
  if (words.length === 0) return <p className="hint">{empty}</p>;
  return (
    <ul className="word-list">
      {words.map((w) => (
        <li key={w.term}>
          <span className="word-term">{w.term}</span>
          <span className="word-uses">{w.uses_count}×</span>
        </li>
      ))}
    </ul>
  );
}

/** Dashboard: streak, due forecast, dictionary growth, mastery, usage. */
export function StatsPage() {
  const [stats, setStats] = useState<StatsPayload | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api
      .stats()
      .then(setStats)
      .catch((e) => setError((e as Error).message));
  }, []);

  if (error) return <p className="error">{error}</p>;
  if (!stats) return <p className="loading">…</p>;

  const maxForecast = Math.max(1, ...Object.values(stats.forecast));
  const totalAttempts = stats.attempts.reduce((sum, a) => sum + a.n, 0);
  const masteredCount = stats.statusCounts["mastered"] ?? 0;

  return (
    <div className="stats">
      <h1>Stats</h1>

      <div className="stat-cards">
        <div className="stat-card">
          <p className="stat-value">{stats.streak}</p>
          <p className="stat-label">day streak</p>
        </div>
        <div className="stat-card">
          <p className="stat-value">{stats.dictionary.known}</p>
          <p className="stat-label">known words</p>
        </div>
        <div className="stat-card">
          <p className="stat-value">{stats.dictionary.total}</p>
          <p className="stat-label">in dictionary</p>
        </div>
        <div className="stat-card">
          <p className="stat-value">
            {masteredCount}/{stats.concepts.length}
          </p>
          <p className="stat-label">concepts mastered</p>
        </div>
      </div>

      <section className="stat-section">
        <h2>Daily rhythm</h2>
        <HeatMap calendar={stats.calendar} />
        <p className="hint">
          one lesson, review, reading or writing session keeps the streak ·
          {stats.todayActive ? " today's done ✓" : " today is still open"}
        </p>
      </section>

      <section className="stat-section">
        <h2>Due forecast</h2>
        {Object.entries(stats.forecast).map(([bucket, n]) => (
          <div key={bucket} className="forecast-row">
            <span className="forecast-label">{FORECAST_LABEL[bucket]}</span>
            <span className="forecast-bar">
              <span className="forecast-fill" style={{ width: `${(n / maxForecast) * 100}%` }} />
            </span>
            <span className="forecast-count">{n}</span>
          </div>
        ))}
        <a href="#/review" className="stat-link">→ do reviews</a>
      </section>

      <section className="stat-section">
        <h2>Star path progress</h2>
        <p className="hint">
          {Object.entries(stats.statusCounts)
            .map(([status, n]) => `${n} ${STATUS_LABEL[status] ?? status}`)
            .join(" · ")}
        </p>
        <ul className="concept-list">
          {stats.concepts.map((cpt) => (
            <li key={cpt.id} className={`concept-row concept-row--${cpt.status}`}>
              <span className="dot" />
              <a href={`#/lesson/${cpt.id}`} className="concept-title">{cpt.title}</a>
              <span className="concept-mastery">{Math.round(cpt.mastery * 100)}%</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="stat-section">
        <h2>Word usage</h2>
        <div className="usage-columns">
          <div>
            <h3>most used</h3>
            <WordList words={stats.usage.mostUsed} empty="Use words in reading & writing sessions." />
          </div>
          <div>
            <h3>least used</h3>
            <WordList words={stats.usage.leastUsed} empty="Everything you know has been used." />
          </div>
        </div>
      </section>

      <section className="stat-section">
        <h2>Dictionary growth</h2>
        <p className="hint">
          +{stats.dictionary.addedLastDay} today · +{stats.dictionary.addedLastWeek} this week · +
          {stats.dictionary.addedLastMonth} this month
        </p>
      </section>

      <section className="stat-section">
        <h2>Sessions</h2>
        <p className="hint">
          {totalAttempts} total —{" "}
          {stats.attempts.map((a) => `${a.n} ${ATTEMPT_LABEL[a.kind] ?? a.kind}`).join(" · ") || "none yet"}
        </p>
      </section>
    </div>
  );
}
