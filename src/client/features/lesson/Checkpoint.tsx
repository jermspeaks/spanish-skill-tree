import { useState } from "react";
import { api, type ExerciseResult } from "../../api";

type Item = { id: string; kind: string; prompt: string; en: string | null; hint: string | null };
type Phase =
  | { name: "idle"; fallback: boolean; count: number }
  | { name: "loading" }
  | { name: "active"; items: Item[]; index: number }
  | { name: "result"; result: ExerciseResult }
  | { name: "empty" };

const KIND_LABEL: Record<string, string> = {
  fill: "complete the sentence",
  translate: "translate to Spanish",
  vocab: "how do you say",
};

/**
 * Lesson practice — the way a lesson is *completed*. One question at a
 * time, typed answer, instant feedback. Pass (≥ 0.8) and the node
 * masters; missed items enter the mistake bank for later variation
 * practice.
 */
export function Checkpoint({
  conceptId,
  onMastered,
}: {
  conceptId: string;
  onMastered?: () => void;
}) {
  const [phase, setPhase] = useState<Phase>({ name: "idle", fallback: false, count: 0 });
  const [input, setInput] = useState("");
  const [feedback, setFeedback] = useState<{ correct: boolean; expected: string; got: string } | null>(null);
  const [answers, setAnswers] = useState<{ itemId: string; text: string }[]>([]);
  const [hint, setHint] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const start = async () => {
    setPhase({ name: "loading" });
    setError(null);
    try {
      const cp = await api.exercises(conceptId);
      if (cp.items.length === 0) {
        setPhase({ name: "empty" });
        return;
      }
      setPhase({ name: "idle", fallback: cp.fallback, count: cp.items.length });
      setAnswers([]);
      setInput("");
      setFeedback(null);
      setHint(false);
      setPhase({ name: "active", items: cp.items, index: 0 });
    } catch (e) {
      setError((e as Error).message);
      setPhase({ name: "idle", fallback: false, count: 0 });
    }
  };

  const current = phase.name === "active" ? phase.items[phase.index] : null;

  /** Check the current answer (no side effects), show the verdict, stay on the card. */
  const check = async () => {
    if (!current || input.trim().length === 0 || feedback !== null) return;
    setError(null);
    const text = input;
    try {
      const r = await api.checkExercise(conceptId, current.id, text);
      setAnswers((a) => [...a, { itemId: current.id, text }]);
      setFeedback({ correct: r.score >= 0.9, expected: r.expected, got: text });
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
      void finish();
    }
  };

  /** Full submit once at the end: grade, record the attempt, update mastery. */
  const finish = async () => {
    if (phase.name !== "active") return;
    setPhase({ name: "loading" });
    try {
      const r = await api.submitExercises(conceptId, answers);
      setPhase({ name: "result", result: r });
      if (r.mastered) onMastered?.();
    } catch (e) {
      setError((e as Error).message);
      setPhase({ name: "idle", fallback: false, count: 0 });
    }
  };

  if (phase.name === "idle") {
    return (
      <section className="checkpoint">
        <h2>Practice</h2>
        <p className="hint">
          {phase.fallback
            ? `Type the lesson's vocabulary (${phase.count} words). New sentence exercises land here as they're written.`
            : "One question at a time — type your answer. Score 80%+ to master this node. Misses come back later as fresh variations."}
        </p>
        {error && <p className="error">{error}</p>}
        <button className="checkpoint-start" onClick={start}>
          Start practice
        </button>
      </section>
    );
  }

  if (phase.name === "loading") return <p className="loading">…</p>;

  if (phase.name === "empty") {
    return (
      <section className="checkpoint">
        <h2>Practice</h2>
        <p className="hint">This lesson has no exercises yet.</p>
      </section>
    );
  }

  if (phase.name === "result") {
    const { result } = phase;
    return (
      <section className="checkpoint">
        <h2>Practice</h2>
        <p className={`checkpoint-score ${result.mastered ? "pass" : "fail"}`}>
          {Math.round(result.score * 100)}% {result.mastered ? "— mastered! ★" : "— not yet (need 80%)"}
        </p>
        {result.mastered && result.unlocked.length > 0 && (
          <p className="unlocked">
            Unlocked: {result.unlocked.map((u) => u.title).join(", ")}
          </p>
        )}
        {!result.mastered && (
          <p className="hint">Missed items go to the mistake bank — re-practice them on the home page.</p>
        )}
        <ul className="checkpoint-results">
          {result.results.map((r) => (
            <li key={r.itemId} className={r.score >= 0.9 ? "ok" : r.score > 0 ? "partial" : "miss"}>
              <span className="expected">{r.expected}</span>
              {r.score < 1 && r.got.trim() && <span className="got">you: {r.got}</span>}
            </li>
          ))}
        </ul>
        {!result.mastered && (
          <button className="checkpoint-start" onClick={start}>
            Try again
          </button>
        )}
        <a href="#/" className="back">← home</a>
      </section>
    );
  }

  if (!current) return <p className="loading">…</p>;
  const answered = feedback !== null;

  return (
    <section className="checkpoint">
      <h2>Practice</h2>
      <p className="hint">
        {phase.index + 1} / {phase.items.length}
      </p>
      <div className={`exercise-card${answered ? " exercise-card--done" : ""}`}>
        <p className="exercise-kind">{KIND_LABEL[current.kind] ?? current.kind}</p>
        <p className="exercise-prompt">{current.prompt}</p>
        {current.en && <p className="exercise-en">{current.en}</p>}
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
            {feedback.correct
              ? "✓ correct"
              : `expected: ${feedback.expected}`}
          </p>
        )}
      </div>
      {current.hint && (
        <>
          <button className="hint-toggle" onClick={() => setHint((h) => !h)}>
            {hint ? "hide the rule" : "hint: the rule"}
          </button>
          {hint && <p className="mnemonic">{current.hint}</p>}
        </>
      )}
      <div className="checkpoint-actions">
        {!answered ? (
          <button className="checkpoint-start" onClick={check} disabled={input.trim().length === 0}>
            check
          </button>
        ) : (
          <button className="checkpoint-start" onClick={next}>
            {phase.index + 1 < phase.items.length ? "next" : "finish"}
          </button>
        )}
        <button
          className="checkpoint-cancel"
          onClick={() => {
            setPhase({ name: "idle", fallback: false, count: 0 });
            setError(null);
          }}
        >
          Cancel
        </button>
      </div>
    </section>
  );
}
