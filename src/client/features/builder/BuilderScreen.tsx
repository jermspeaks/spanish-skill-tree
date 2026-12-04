import { useEffect, useState } from "react";
import { api } from "../../api";
import type { BuilderCandidate } from "../../../server/builder";

type Phase = "loading" | "building" | "done" | "empty";

/**
 * Vocabulary builder: introduce new words (meaning + example), ~30 a day.
 * Each word gets its FSRS card with due tomorrow — today is introduction,
 * tomorrow's review queue does the recall.
 */
export function BuilderScreen() {
  const [batch, setBatch] = useState<BuilderCandidate[]>([]);
  const [learnedToday, setLearnedToday] = useState(0);
  const [dailyLimit, setDailyLimit] = useState(30);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [phase, setPhase] = useState<Phase>("loading");
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api
      .builderQueue()
      .then((r) => {
        setBatch(r.items);
        setLearnedToday(r.learnedToday);
        setDailyLimit(r.dailyLimit);
        setPhase(r.items.length === 0 ? "empty" : "building");
      })
      .catch((e) => setError((e as Error).message));
  }, []);

  const current = batch[index];

  const learn = async () => {
    if (!current) return;
    setSaving(true);
    try {
      await api.builderLearn(current.id);
      setLearnedToday((n) => n + 1);
      setRevealed(false);
      if (index + 1 < batch.length) {
        setIndex(index + 1);
      } else {
        setPhase("done");
      }
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSaving(false);
    }
  };

  if (error) return <p className="error">{error}</p>;
  if (phase === "loading") return <p className="loading">…</p>;

  if (phase === "empty") {
    return (
      <div className="builder">
        <h1>Vocabulary builder</h1>
        <p>
          Every word in the dictionary already has a card — {learnedToday} introduced today.
          Come back tomorrow, or learn the next grammar node to unlock more words.
        </p>
        <a href="#/" className="back">← back to star path</a>
      </div>
    );
  }

  if (phase === "done") {
    return (
      <div className="builder">
        <h1>Vocabulary builder</h1>
        <p className="done">
          Batch done — {learnedToday} word{learnedToday === 1 ? "" : "s"} introduced today
          (limit {dailyLimit}). They all come due in tomorrow's review queue.
        </p>
        <a href="#/review" className="stat-link">→ tomorrow's reviews await</a>
        <br />
        <a href="#/" className="back">← back to star path</a>
      </div>
    );
  }

  const remainingToday = dailyLimit - learnedToday;

  return (
    <div className="builder">
      <header className="builder-head">
        <h1>Vocabulary builder</h1>
        <span className="count">
          {index + 1} / {batch.length} · {learnedToday}/{dailyLimit} today
        </span>
      </header>

      <div
        className={`card ${revealed ? "card--revealed" : ""}`}
        onClick={() => setRevealed(true)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") setRevealed(true);
        }}
      >
        <p className="card-prompt">New word</p>
        <p className="card-question">{current.term}</p>
        {revealed && (
          <>
            <hr />
            <p className="card-answer">{current.translation}</p>
            {current.exampleSentence && (
              <p className="card-example">{current.exampleSentence}</p>
            )}
          </>
        )}
      </div>

      {revealed ? (
        <div className="builder-actions">
          <button className="grade grade--good" onClick={learn} disabled={saving}>
            {saving ? "saving…" : "Got it — review it tomorrow"}
          </button>
        </div>
      ) : (
        <p className="hint">tap the card to see the meaning</p>
      )}

      <p className="hint">
        {remainingToday > 0
          ? `${remainingToday} left in today's batch`
          : "last one of today's batch"}
      </p>
    </div>
  );
}
