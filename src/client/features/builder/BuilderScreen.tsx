import { useEffect, useState } from "react";
import { api } from "../../api";
import type { BuilderCandidate } from "../../../server/builder";

type Phase = "loading" | "building" | "done" | "empty";

const GRADES: { grade: 1 | 2 | 3 | 4; label: string; hint: string }[] = [
  { grade: 1, label: "No idea", hint: "again — soon" },
  { grade: 2, label: "Barely", hint: "hard" },
  { grade: 3, label: "Knew it", hint: "good" },
  { grade: 4, label: "Instantly", hint: "easy — longer gap" },
];

function dueLabel(due: number): string {
  const mins = Math.round((due - Date.now()) / 60000);
  if (mins < 60) return `again in ${Math.max(1, mins)} min`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `again in ${hours} h`;
  return `again in ${Math.round(hours / 24)} days`;
}

/**
 * Vocabulary builder: introduce new words (word → reveal meaning → rate
 * recall), ~30 a day. Each introduction is a real first FSRS review — the
 * algorithm schedules the next step, so words return when they should.
 */
export function BuilderScreen() {
  const [batch, setBatch] = useState<BuilderCandidate[]>([]);
  const [learnedToday, setLearnedToday] = useState(0);
  const [dailyLimit, setDailyLimit] = useState(30);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [lastDue, setLastDue] = useState<string | null>(null);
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

  const learn = async (grade: 1 | 2 | 3 | 4) => {
    if (!current) return;
    setSaving(true);
    try {
      const r = await api.builderLearn(current.id, grade);
      setLearnedToday((n) => n + 1);
      setLastDue(dueLabel(r.due));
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
        <a href="#/" className="back">← home</a>
      </div>
    );
  }

  if (phase === "done") {
    return (
      <div className="builder">
        <h1>Vocabulary builder</h1>
        <p className="done">
          Batch done — {learnedToday} word{learnedToday === 1 ? "" : "s"} introduced today
          (limit {dailyLimit}). FSRS has scheduled each one — check the review queue later today.
        </p>
        <a href="#/review" className="stat-link">→ review queue</a>
        <br />
        <a href="#/" className="back">← home</a>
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
        <p className="card-prompt">{current.group ? `New word · ${current.group}` : "New word"}</p>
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
        <>
          <p className="hint">how well did you know it before the reveal?</p>
          <div className="builder-actions">
            {GRADES.map((g) => (
              <button
                key={g.grade}
                className={`grade grade--${g.label.toLowerCase().replace(/\s/g, "")}`}
                onClick={() => learn(g.grade)}
                disabled={saving}
                title={g.hint}
              >
                {g.label}
              </button>
            ))}
          </div>
        </>
      ) : (
        <p className="hint">tap the card to see the meaning</p>
      )}

      {lastDue && phase === "building" && <p className="hint">last word: {lastDue}</p>}
      <p className="hint">
        {remainingToday > 0
          ? `${remainingToday} left in today's batch`
          : "last one of today's batch"}
      </p>
    </div>
  );
}
