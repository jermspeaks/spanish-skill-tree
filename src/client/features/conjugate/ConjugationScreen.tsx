import { useEffect, useState } from "react";
import { api, type ConjugateItem } from "../../api";

type Phase =
  | { name: "loading" }
  | { name: "session"; items: ConjugateItem[]; index: number }
  | { name: "result"; score: number; results: { verb: string; expected: string; alsoAccepted?: string[]; text: string; score: number }[] }
  | { name: "empty"; message: string };

type Answer = { verb: string; tense: string; person: string; text: string };

const PICKER_KEY = "conjugate-tense-pick";

/**
 * Conjugation practice: pronoun + verb + tense → the Spanish form.
 * Verbs limited to learned ones (review-or-better cards); tenses to
 * mastered concepts, with a picker to focus the round on one or a few.
 * Correct forms bump uses_count.
 */
export function ConjugationScreen() {
  const [phase, setPhase] = useState<Phase>({ name: "loading" });
  const [error, setError] = useState<string | null>(null);
  const [input, setInput] = useState("");
  const [expected, setExpected] = useState<string | null>(null);
  const [alsoAccepted, setAlsoAccepted] = useState<string[]>([]);
  const [correct, setCorrect] = useState<boolean | null>(null);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [saving, setSaving] = useState(false);
  const [available, setAvailable] = useState<string[]>([]);
  const [picked, setPicked] = useState<string[]>(() => {
    try {
      const v = JSON.parse(localStorage.getItem(PICKER_KEY) ?? "[]");
      return Array.isArray(v) ? v.filter((t) => typeof t === "string") : [];
    } catch {
      return [];
    }
  });

  const loadSession = (tenses: string[]) => {
    setPhase({ name: "loading" });
    api
      .conjugateSession(12, tenses)
      .then((r) => {
        setAvailable(r.availableTenses);
        setPhase(
          r.items.length === 0
            ? {
                name: "empty",
                message:
                  r.availableTenses.length === 0
                    ? "Master a tense first (present, preterite, imperfect…)."
                    : "No items for this selection — pick another tense or learn more verbs.",
              }
            : { name: "session", items: r.items, index: 0 },
        );
      })
      .catch((e) => setError((e as Error).message));
  };

  useEffect(() => {
    loadSession(picked);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const pick = (tense: string) => {
    const next = picked.includes(tense)
      ? picked.filter((t) => t !== tense)
      : [...picked, tense];
    setPicked(next);
    localStorage.setItem(PICKER_KEY, JSON.stringify(next));
    setExpected(null);
    setAlsoAccepted([]);
    setCorrect(null);
    setInput("");
    setAnswers([]);
    loadSession(next);
  };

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
      setAlsoAccepted(r.alsoAccepted ?? []);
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
      setAlsoAccepted([]);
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
              {r.verb} —{" "}
              {r.score >= 0.9
                ? "✓"
                : `expected: ${r.expected}${r.alsoAccepted?.length ? ` (${r.alsoAccepted.join(", ")} ok)` : ""}`}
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

      <div className="tense-picker">
        <span className="tense-picker-label">focus:</span>
        <button
          className={`tense-chip${picked.length === 0 ? " on" : ""}`}
          onClick={() => {
            if (picked.length === 0) return;
            setPicked([]);
            localStorage.setItem(PICKER_KEY, JSON.stringify([]));
            setExpected(null);
            setAlsoAccepted([]);
            setCorrect(null);
            setInput("");
            setAnswers([]);
            loadSession([]);
          }}
        >
          mix all
        </button>
        {available.map((t) => (
          <button
            key={t}
            className={`tense-chip${picked.includes(t) ? " on" : ""}`}
            onClick={() => pick(t)}
          >
            {t}
          </button>
        ))}
      </div>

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
          {correct
            ? "✓ correct"
            : `expected: ${expected}${alsoAccepted.length > 0 ? ` (${alsoAccepted.join(", ")} also accepted)` : ""}`}
        </p>
      )}
    </div>
  );
}
