import { useEffect, useState } from "react";
import { api, type MistakeItem } from "../../api";

type Phase =
  | { name: "loading" }
  | { name: "active"; items: MistakeItem[]; index: number }
  | { name: "done" }
  | { name: "empty" };

const KIND_LABEL: Record<string, string> = {
  fill: "complete the sentence",
  translate: "translate to Spanish",
};

/**
 * Mistake practice: every missed lesson exercise comes back as a FRESH
 * variation of the same scenario — you answer a new sentence, not the one
 * you already saw. A correct answer clears the miss.
 */
export function MistakesScreen() {
  const [phase, setPhase] = useState<Phase>({ name: "loading" });
  const [input, setInput] = useState("");
  const [feedback, setFeedback] = useState<{ correct: boolean; expected: string } | null>(null);
  const [hint, setHint] = useState(false);
  const [cleared, setCleared] = useState(0);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api
      .mistakesQueue()
      .then((r) =>
        setPhase(
          r.items.length === 0 ? { name: "empty" } : { name: "active", items: r.items, index: 0 },
        ),
      )
      .catch((e) => setError((e as Error).message));
  }, []);

  const current = phase.name === "active" ? phase.items[phase.index] : null;

  const check = async () => {
    if (!current || input.trim().length === 0 || feedback !== null) return;
    setError(null);
    try {
      const r = await api.submitMistakes([
        { familyId: current.familyId, conceptId: current.conceptId, text: input },
      ]);
      const last = r.results[r.results.length - 1];
      setFeedback({ correct: (last?.score ?? 0) >= 0.9, expected: last?.expected ?? "?" });
      if (last && last.score >= 0.9) setCleared((n) => n + 1);
    } catch (e) {
      setError((e as Error).message);
    }
  };

  const next = () => {
    if (phase.name !== "active") return;
    if (phase.index + 1 < phase.items.length) {
      setInput("");
      setFeedback(null);
      setHint(false);
      setPhase({ ...phase, index: phase.index + 1 });
    } else {
      setPhase({ name: "done" });
    }
  };

  if (error) return <p className="error">{error}</p>;
  if (phase.name === "loading") return <p className="loading">…</p>;

  if (phase.name === "empty") {
    return (
      <div className="practice">
        <h1>Mistakes</h1>
        <p className="hint">Nothing to fix — your mistake bank is empty.</p>
        <a href="#/" className="back">← home</a>
      </div>
    );
  }

  if (phase.name === "done") {
    return (
      <div className="practice">
        <h1>Mistakes</h1>
        <p className="done">
          Session done — {cleared} cleared. Anything missed returns with another variation.
        </p>
        <a href="#/" className="back">← home</a>
      </div>
    );
  }

  const answered = feedback !== null;

  return (
    <div className="practice">
      <header className="practice-head">
        <h1>Mistakes</h1>
        <span className="count">
          {phase.index + 1} / {phase.items.length}
        </span>
      </header>
      <p className="hint">{current?.conceptTitle} — {current?.scenario}</p>

      <div className={`exercise-card${answered ? " exercise-card--done" : ""}`}>
        <p className="exercise-kind">{KIND_LABEL[current?.kind ?? ""] ?? current?.kind}</p>
        <p className="exercise-prompt">{current?.prompt}</p>
        {current?.en && <p className="exercise-en">{current.en}</p>}
        <input
          className="answer-input"
          placeholder="en español…"
          value={input}
          disabled={answered}
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") void (answered ? next() : check());
          }}
        />
        {feedback && (
          <p className={feedback.correct ? "result-ok" : "result-bad"}>
            {feedback.correct ? "✓ correct — cleared" : `expected: ${feedback.expected}`}
          </p>
        )}
      </div>
      {current?.hint && (
        <>
          <button className="hint-toggle" onClick={() => setHint((h) => !h)}>
            {hint ? "hide the rule" : "hint: the rule"}
          </button>
          {hint && <p className="mnemonic">{current.hint}</p>}
        </>
      )}

      <div className="practice-actions">
        {!answered ? (
          <button className="grade grade--good" onClick={check} disabled={input.trim().length === 0}>
            check
          </button>
        ) : (
          <button className="grade grade--good" onClick={next}>
            {phase.index + 1 < phase.items.length ? "next" : "finish"}
          </button>
        )}
      </div>
    </div>
  );
}
