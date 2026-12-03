import { useState } from "react";
import { api } from "../../api";
import type { CheckpointResult } from "../../api";

type Item = { id: string; kind: string; prompt: string; example: string | null };
type Phase = "idle" | "active" | "grading" | "result";

/**
 * Lesson checkpoint: the way a lesson is *completed*. Pass (≥ 0.8) and the
 * node masters — dependents unlock on the star map.
 */
export function Checkpoint({
  conceptId,
  onMastered,
}: {
  conceptId: string;
  onMastered?: () => void;
}) {
  const [phase, setPhase] = useState<Phase>("idle");
  const [items, setItems] = useState<Item[]>([]);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<CheckpointResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const start = async () => {
    setPhase("grading");
    try {
      const cp = await api.checkpoint(conceptId);
      setItems(cp.items);
      setAnswers({});
      setResult(null);
      setPhase("active");
    } catch (e) {
      setError((e as Error).message);
      setPhase("idle");
    }
  };

  const submit = async () => {
    setPhase("grading");
    try {
      const payload = items.map((i) => ({ itemId: i.id, text: answers[i.id] ?? "" }));
      const r = await api.submitCheckpoint(conceptId, payload);
      setResult(r);
      setPhase("result");
      if (r.mastered) onMastered?.();
    } catch (e) {
      setError((e as Error).message);
      setPhase("active");
    }
  };

  if (phase === "idle") {
    return (
      <section className="checkpoint">
        <h2>Checkpoint</h2>
        <p className="hint">
          Translate the lesson's vocabulary and examples. Score 80%+ to master this node and unlock the next ones.
        </p>
        {error && <p className="error">{error}</p>}
        <button className="checkpoint-start" onClick={start}>
          Start checkpoint
        </button>
      </section>
    );
  }

  if (phase === "grading") return <p className="loading">…</p>;

  if (phase === "result" && result) {
    return (
      <section className="checkpoint">
        <h2>Checkpoint</h2>
        <p className={`checkpoint-score ${result.mastered ? "pass" : "fail"}`}>
          {Math.round(result.score * 100)}% {result.mastered ? "— mastered! ★" : "— not yet (need 80%)"}
        </p>
        {result.mastered && result.unlocked.length > 0 && (
          <p className="unlocked">
            Unlocked: {result.unlocked.map((u) => u.title).join(", ")}
          </p>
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
        <a href="#/" className="back">← back to star path</a>
      </section>
    );
  }

  return (
    <section className="checkpoint">
      <h2>Checkpoint</h2>
      <ol className="checkpoint-items">
        {items.map((i) => (
          <li key={i.id}>
            <label className="cp-prompt" htmlFor={`cp-${i.id}`}>
              {i.kind === "vocab" ? "How do you say" : "Translate to Spanish"}
              <strong> {i.prompt}</strong>
            </label>
            <input
              id={`cp-${i.id}`}
              value={answers[i.id] ?? ""}
              onChange={(e) => setAnswers((a) => ({ ...a, [i.id]: e.target.value }))}
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
            />
            {i.example && <p className="cp-example">e.g. {i.example}</p>}
          </li>
        ))}
      </ol>
      {error && <p className="error">{error}</p>}
      <div className="checkpoint-actions">
        <button className="checkpoint-start" onClick={submit}>Submit</button>
        <button
          className="checkpoint-cancel"
          onClick={() => {
            setPhase("idle");
            setError(null);
          }}
        >
          Cancel
        </button>
      </div>
    </section>
  );
}
