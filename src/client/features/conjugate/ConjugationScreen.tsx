import { useEffect, useState } from "react";
import { api, type ConjugateItem } from "../../api";

type Phase =
  | { name: "loading" }
  | { name: "session"; items: ConjugateItem[]; index: number }
  | { name: "result"; score: number; results: { verb: string; expected: string; text: string; score: number }[] }
  | { name: "empty"; message: string };

type Answer = { verb: string; tense: string; person: string; text: string };

/**
 * Conjugation practice: pronoun + verb + tense → the Spanish form.
 * Verbs limited to learned ones (review-or-better cards); tenses to
 * mastered concepts. Correct forms bump uses_count.
 */
export function ConjugationScreen() {
  const [phase, setPhase] = useState<Phase>({ name: "loading" });
  const [error, setError] = useState<string | null>(null);
  const [input, setInput] = useState("");
  const [expected, setExpected] = useState<string | null>(null);
  const [correct, setCorrect] = useState<boolean | null>(null);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api
      .conjugateSession(12)
      .then((r) =>
        setPhase(
          r.items.length === 0
            ? {
                name: "empty",
                message:
                  r.availableTenses.length === 0
                    ? "Master a tense first (present, preterite, imperfect…)."
                    : "Learn a few verbs first — they need review-or-better cards.",
              }
            : { name: "session", items: r.items, index: 0 },
        ),
      )
      .catch((e) => setError((e as Error).message));
  }, []);

  const current = phase.name === "session" ? phase.items[phase.index] : null;

  /** Check the current item against the engine, show the expected form. */
  const check = async () => {
    if (!current || input.trim().length === 0 || expected !== null) return;
    try {
      const r = await api.conjugateCheck({
        verb: current.verb,
        tense: current.tense,
        person: current.person,
        text: input,
      });
      setExpected(r.expected);
      setCorrect(r.score >= 0.9);
      setAnswers((a) => [
        ...a,
        { verb: current.verb, tense: current.tense, person: current.person, text: input },
      ]);
    } catch (e) {
      setError((e as Error).message);
    }
  };

  const advance = async (index: number, items: ConjugateItem[], allAnswers: Answer[]) => {
    if (index + 1 < items.length) {
      setInput("");
      setExpected(null);
      setCorrect(null);
      setPhase({ name: "session", items, index: index + 1 });
      return;
    }
    setPhase({ name: "loading" });
    setSaving(true);
    try {
      const r = await api.conjugateComplete(allAnswers);
      setPhase({ name: "result", score: r.score, results: r.results });
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSaving(false);
    }
  };

  if (error) return <p className="error">{error}</p>;
  if (phase.name === "loading") return <p className="loading">{saving ? "saving…" : "…"}</p>;

  if (phase.name === "empty") {
    return (
      <div className="conjugate">
        <h1>Conjugation</h1>
        <p>{phase.message}</p>
        <a href="#/" className="back">← back to star path</a>
      </div>
    );
  }

  if (phase.name === "result") {
    const got = phase.results.filter((r) => r.score >= 0.9).length;
    return (
      <div className="conjugate">
        <h1>Conjugation</h1>
        <p className="done">
          Session done — {got} / {phase.results.length} right ({Math.round(phase.score * 100)}%).
        </p>
        <ul className="result-list">
          {phase.results.map((r, i) => (
            <li key={i} className={r.score >= 0.9 ? "result-ok" : "result-bad"}>
              {r.verb} — {r.score >= 0.9 ? "✓" : `expected: ${r.expected}`}
            </li>
          ))}
        </ul>
        <a href="#/conjugate" className="back">← another round</a>
        <br />
        <a href="#/" className="back">← back to star path</a>
      </div>
    );
  }

  if (!current) return <p className="loading">…</p>;
  const answered = expected !== null;

  return (
    <div className="conjugate">
      <header className="conjugate-head">
        <h1>Conjugation</h1>
        <span className="count">
          {phase.index + 1} / {phase.items.length}
        </span>
      </header>

      <div className="prompt-card">
        <p className="prompt-kind">{current.tenseEn}</p>
        <p className="prompt-text">
          {current.pronoun} — {current.verbEn}
        </p>
        <p className="prompt-hint">verb: {current.verb}</p>

        <input
          className="answer-input conjugate-input"
          placeholder="forma correcta…"
          value={input}
          disabled={answered}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") void check();
          }}
        />
      </div>

      <div className="conjugate-actions">
        {!answered ? (
          <button className="grade grade--good" onClick={check}>
            check
          </button>
        ) : (
          <button
            className="grade grade--good"
            onClick={() => phase.name === "session" && advance(phase.index, phase.items, answers)}
          >
            {phase.index + 1 < phase.items.length ? "next" : "finish"}
          </button>
        )}
      </div>

      {expected !== null && (
        <p className={correct ? "result-ok" : "result-bad"}>
          {correct ? "✓ correct" : `expected: ${expected}`}
        </p>
      )}
    </div>
  );
}
