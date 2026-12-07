import { useEffect, useState } from "react";
import { api, type PracticeItem, type PracticeRule, type PracticeSession } from "../../api";

type Phase =
  | { name: "loading" }
  | { name: "list"; rules: PracticeRule[] }
  | { name: "session"; session: PracticeSession; index: number }
  | { name: "result"; score: number; results: Map<string, number>; expected: Map<string, string> }
  | { name: "empty" };

type ChoicePick = { itemId: string; chosen: string; correct: boolean };
type WriteAnswer = { itemId: string; text: string };

/**
 * Grammar-rule practice: fork-style choices (ser/estar...) with the rule's
 * mnemonic as an on-demand hint, plus write items. Instant feedback on
 * choices; write items graded server-side at the end.
 */
export function PracticeScreen() {
  const [phase, setPhase] = useState<Phase>({ name: "loading" });
  const [error, setError] = useState<string | null>(null);
  const [picks, setPicks] = useState<ChoicePick[]>([]);
  const [writes, setWrites] = useState<WriteAnswer[]>([]);
  const [revealedHint, setRevealedHint] = useState(false);
  const [currentWrite, setCurrentWrite] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api
      .practiceRules()
      .then((r) =>
        setPhase(r.rules.length === 0 ? { name: "empty" } : { name: "list", rules: r.rules }),
      )
      .catch((e) => setError((e as Error).message));
  }, []);

  const start = (rule: PracticeRule) => {
    setPicks([]);
    setWrites([]);
    setRevealedHint(false);
    setCurrentWrite("");
    api
      .practiceSession(rule.id)
      .then((session) => setPhase({ name: "session", session, index: 0 }))
      .catch((e) => setError((e as Error).message));
  };

  const pickChoice = (item: Extract<PracticeItem, { kind: "choice" }>, chosen: string) => {
    if (picks.some((p) => p.itemId === item.itemId)) return;
    setPicks((p) => [
      ...p,
      { itemId: item.itemId, chosen, correct: chosen === item.answer },
    ]);
  };

  const current = phase.name === "session" ? phase.session.items[phase.index] : null;

  const advance = (session: PracticeSession, index: number) => {
    if (index + 1 < session.items.length) {
      setRevealedHint(false);
      setCurrentWrite("");
      setPhase({ name: "session", session, index: index + 1 });
    } else {
      // Final item answered — submit for grading + attempt recording.
      setPhase({ name: "loading" });
      setSaving(true);
      api
        .submitPractice(session.id, { choice: picks, write: writes })
        .then((r) => {
          const scores = new Map<string, number>();
          const expected = new Map<string, string>();
          for (const res of r.results) {
            scores.set(res.itemId, res.score);
            expected.set(res.itemId, res.expected);
          }
          setPhase({ name: "result", score: r.score, results: scores, expected });
        })
        .catch((e) => setError((e as Error).message))
        .finally(() => setSaving(false));
    }
  };

  /** Record the final item and advance (choices already picked inline). */
  const finishItem = (item: PracticeItem) => {
    if (phase.name !== "session") return;
    if (item.kind === "choice") {
      const pick = picks.find((p) => p.itemId === item.itemId);
      if (!pick) return;
      advance(phase.session, phase.index);
      return;
    }
    if (currentWrite.trim().length === 0) return;
    setWrites((w) => [...w, { itemId: item.itemId, text: currentWrite }]);
    // Optimistically advance; the picked/write arrays above are up to date.
    const updated = [...writes, { itemId: item.itemId, text: currentWrite }];
    if (phase.index + 1 < phase.session.items.length) {
      setRevealedHint(false);
      setCurrentWrite("");
      setPhase({ name: "session", session: phase.session, index: phase.index + 1 });
    } else {
      setPhase({ name: "loading" });
      setSaving(true);
      api
        .submitPractice(phase.session.id, { choice: picks, write: updated })
        .then((r) => {
          const scores = new Map<string, number>();
          const expected = new Map<string, string>();
          for (const res of r.results) {
            scores.set(res.itemId, res.score);
            expected.set(res.itemId, res.expected);
          }
          setPhase({ name: "result", score: r.score, results: scores, expected });
        })
        .catch((e) => setError((e as Error).message))
        .finally(() => setSaving(false));
    }
  };

  if (error) return <p className="error">{error}</p>;
  if (phase.name === "loading") return <p className="loading">{saving ? "grading…" : "…"}</p>;
  if (phase.name === "empty") {
    return <p className="loading">No drills available.</p>;
  }

  if (phase.name === "list") {
    return (
      <div className="practice">
        <h1>Rule practice</h1>
        <p className="hint">
          Critical grammar forks — pick the right word, or write the sentence. The rule's
          mnemonic is one tap away when you need it.
        </p>
        <div className="drill-list">
          {phase.rules.map((r) => (
            <button key={r.id} className="drill-item" onClick={() => start(r)}>
              <span className="dot" />
              <span className="title">{r.title}</span>
              <span className="state">
                {r.choiceCount} choices · {r.writeCount} writes
              </span>
            </button>
          ))}
        </div>
        <a href="#/fix" className="stat-link" style={{ marginTop: "1rem" }}>
          → fix mistakes (fresh variations of what you missed)
        </a>
        <a href="#/" className="back">← home</a>
      </div>
    );
  }

  if (phase.name === "result") {
    const total = phase.results.size;
    const got = [...phase.results.values()].filter((s) => s >= 0.9).length;
    return (
      <div className="practice">
        <h1>Rule practice</h1>
        <p className="done">
          Session done — {got} / {total} right ({Math.round(phase.score * 100)}%).
        </p>
        <ul className="result-list">
          {[...phase.results.entries()].map(([itemId, score]) => (
            <li key={itemId} className={score >= 0.9 ? "result-ok" : "result-bad"}>
              {itemId} — {score >= 0.9 ? "✓" : `expected: ${phase.expected.get(itemId) ?? "?"}`}
            </li>
          ))}
        </ul>
        <button className="grade" onClick={() => setPhase({ name: "loading" })}>
          back to the list
        </button>{" "}
        <a href="#/" className="back">← home</a>
      </div>
    );
  }

  // Session item
  if (phase.name !== "session" || !current) return <p className="loading">…</p>;
  const pick = current.kind === "choice" ? picks.find((p) => p.itemId === current.itemId) : null;
  const answered = current.kind === "choice" ? pick !== undefined : writes.some((w) => w.itemId === current.itemId);

  return (
    <div className="practice">
      <header className="practice-head">
        <h1>{phase.session.title}</h1>
        <span className="count">
          {phase.index + 1} / {phase.session.items.length}
        </span>
      </header>

      <button className="hint-toggle" onClick={() => setRevealedHint((h) => !h)}>
        {revealedHint ? "hide the rule" : "hint: the rule"}
      </button>
      {revealedHint && <p className="mnemonic">{phase.session.mnemonic}</p>}

      {current.kind === "choice" ? (
        <>
          <div className="prompt-card">
            <p className="prompt-text">{current.es}</p>
            <div className="fork-options">
              {current.options.map((opt) => {
                const chosen = pick?.chosen === opt;
                const isAnswer = pick && opt === current.answer;
                const showState = pick !== undefined;
                return (
                  <button
                    key={opt}
                    className={`grade fork ${showState ? (isAnswer ? "grade--good" : chosen ? "grade--again" : "") : ""}`}
                    onClick={() => pickChoice(current, opt)}
                    disabled={showState}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            {pick && <p className="hint">{current.en}</p>}
          </div>
          <div className="practice-actions">
            <button
              className="grade grade--good"
              onClick={() => finishItem(current)}
              disabled={!answered}
            >
              next
            </button>
          </div>
        </>
      ) : (
        <>
          <div className="prompt-card">
            <p className="prompt-kind">write</p>
            <p className="prompt-text">{current.en}</p>
            <textarea
              className="answer-input"
              placeholder="Escribe en español…"
              value={writes.find((w) => w.itemId === current.itemId)?.text ?? currentWrite}
              onChange={(e) => setCurrentWrite(e.target.value)}
            />
          </div>
          <div className="practice-actions">
            <button className="grade grade--good" onClick={() => finishItem(current)} disabled={saving}>
              {saving ? "grading…" : phase.index + 1 < phase.session.items.length ? "next" : "finish"}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
