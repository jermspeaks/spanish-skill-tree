import { useEffect, useState } from "react";
import { api } from "../../api";
import type { WritingItem, WritingResult } from "../../../server/writing";

type Phase = "loading" | "writing" | "done" | "empty";
type AnswerState = {
  text: string;
  result: WritingResult | null; // set after a check; drives accept/edit UI
  accepted: boolean;
};

/**
 * Writing session: translate from mastered lessons + guided production with
 * known vocab. Word-level diff on check; accept your own variant or edit.
 * "I wanted to say…" adds the missing word straight to the dictionary.
 */
export function WritingSession() {
  const [items, setItems] = useState<WritingItem[]>([]);
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>("loading");
  const [error, setError] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<string, AnswerState>>({});
  const [checking, setChecking] = useState(false);
  const [finishing, setFinishing] = useState(false);
  const [summary, setSummary] = useState<{ score: number; used: number } | null>(null);

  // "I wanted to say X" inline add-word flow.
  const [addOpen, setAddOpen] = useState(false);
  const [addTerm, setAddTerm] = useState("");
  const [addTranslation, setAddTranslation] = useState("");
  const [addNote, setAddNote] = useState<string | null>(null);

  useEffect(() => {
    api
      .writingSession(8)
      .then((r) => {
        setItems(r.items);
        setPhase(r.items.length === 0 ? "empty" : "writing");
      })
      .catch((e) => setError((e as Error).message));
  }, []);

  const current = items[index];
  const answer = current ? answers[current.id] ?? { text: "", result: null, accepted: false } : null;

  const setAnswer = (patch: Partial<AnswerState>) => {
    if (!current) return;
    setAnswers((a) => ({
      ...a,
      [current.id]: {
        ...(a[current.id] ?? { text: "", result: null, accepted: false }),
        ...patch,
      },
    }));
  };

  const check = async () => {
    if (!current || !answer || answer.text.trim().length === 0) return;
    setChecking(true);
    try {
      const { result } = await api.checkWriting(current.id, answer.text);
      setAnswer({ result });
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setChecking(false);
    }
  };

  const accept = () => setAnswer({ accepted: true });

  /** Advance; on the last item, record the attempt and show the summary. */
  const next = async () => {
    if (!current || !answer?.accepted) return;
    if (index + 1 < items.length) {
      setIndex(index + 1);
      setAddOpen(false);
      setAddNote(null);
    } else {
      setPhase("loading");
      setFinishing(true);
      try {
        const results = items.map((item) => ({
          itemId: item.id,
          text: answers[item.id]?.text ?? "",
          accepted: answers[item.id]?.accepted ?? false,
        }));
        const r = await api.completeWriting(results);
        setSummary({
          score: r.score,
          used: r.usedVocabIds.length,
        });
        setPhase("done");
      } catch (e) {
        setError((e as Error).message);
      } finally {
        setFinishing(false);
      }
    }
  };

  const addMissingWord = async () => {
    if (addTerm.trim().length === 0 || addTranslation.trim().length === 0) return;
    try {
      await api.addWord({ term: addTerm.trim(), translation: addTranslation.trim(), tags: ["writing"] });
      setAddNote(`"${addTerm.trim()}" added — it starts as a fresh card`);
      setAddTerm("");
      setAddTranslation("");
      setAddOpen(false);
    } catch (e) {
      setAddNote(
        (e as Error).message.includes("409")
          ? "That word is already in your dictionary."
          : (e as Error).message,
      );
    }
  };

  if (error) return <p className="error">{error}</p>;
  if (phase === "loading") {
    return <p className="loading">{finishing ? "saving session…" : "…"}</p>;
  }

  if (phase === "empty") {
    return (
      <div className="writing">
        <h1>Writing</h1>
        <p>Nothing to write yet — master a concept or learn a few more words first.</p>
        <a href="#/" className="back">← back to star path</a>
      </div>
    );
  }

  if (phase === "done" && summary) {
    return (
      <div className="writing">
        <h1>Writing</h1>
        <p className="done">
          Session done — score {Math.round(summary.score * 100)}%. {summary.used} word
          {summary.used === 1 ? "" : "s"} used correctly; their usage counts went up.
        </p>
        <a href="#/" className="back">← back to star path</a>
      </div>
    );
  }

  if (!current || !answer) return <p className="loading">…</p>;

  const result = answer.result;
  const isProduce = current.kind === "produce";

  return (
    <div className="writing">
      <header className="writing-head">
        <h1>Writing</h1>
        <span className="count">
          {index + 1} / {items.length}
        </span>
      </header>

      <div className="prompt-card">
        <p className="prompt-kind">
          {isProduce ? "produce" : `translate — ${current.kind === "translate" ? current.conceptTitle : ""}`}
        </p>
        {current.kind === "translate" ? (
          <p className="prompt-text">{current.prompt}</p>
        ) : (
          <>
            <p className="prompt-text">{current.prompt}</p>
            <p className="prompt-hint">
              &ldquo;{current.termTranslation}&rdquo; — write one full sentence
            </p>
          </>
        )}

        <textarea
          className="answer-input"
          placeholder="Escribe en español…"
          value={answer.text}
          disabled={result !== null && answer.accepted}
          onChange={(e) => setAnswer({ text: e.target.value, result: null, accepted: false })}
          onKeyDown={(e) => {
            if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) void check();
          }}
        />

        {!result && (
          <button className="grade grade--good check-button" onClick={check} disabled={checking}>
            {checking ? "checking…" : "check"}
          </button>
        )}

        {result && (
          <div className="diff-box">
            <p className="diff-score">
              {Math.round(result.score * 100)}% match
              {result.kind === "produce" &&
                (result.usedTarget ? " — used the target word" : " — target word missing")}
            </p>
            <p className="diff-line">
              {result.diff.map((op, i) =>
                op.kind === "match" ? (
                  <span key={i} className="diff-match">{op.got} </span>
                ) : op.kind === "missing" ? (
                  <span key={i} className="diff-missing">[{op.expected}] </span>
                ) : (
                  <span key={i} className="diff-extra">{op.got} </span>
                ),
              )}
            </p>
            <p className="diff-expected">reference: {result.expected}</p>
            {result.score < 1 && (
              <p className="hint">
                a valid alternative? accept it — or edit and check again
              </p>
            )}
          </div>
        )}
      </div>

      <div className="writing-actions">
        {result && !answer.accepted && (
          <>
            <button className="grade grade--good" onClick={accept}>
              accept
            </button>
            <button className="grade" onClick={() => setAnswer({ result: null, accepted: false })}>
              edit
            </button>
          </>
        )}
        {answer.accepted && (
          <button className="grade grade--good" onClick={next}>
            {index + 1 < items.length ? "next" : "finish"}
          </button>
        )}
      </div>

      <div className="wanted">
        {!addOpen ? (
          <button className="wanted-toggle" onClick={() => setAddOpen(true)}>
            I wanted to say something I don't know…
          </button>
        ) : (
          <div className="wanted-form">
            <input
              className="wanted-input"
              placeholder="la palabra (español)"
              value={addTerm}
              onChange={(e) => setAddTerm(e.target.value)}
            />
            <input
              className="wanted-input"
              placeholder="the word (english)"
              value={addTranslation}
              onChange={(e) => setAddTranslation(e.target.value)}
            />
            <div className="wanted-actions">
              <button className="grade grade--good" onClick={addMissingWord}>add word</button>
              <button className="grade" onClick={() => setAddOpen(false)}>cancel</button>
            </div>
          </div>
        )}
        {addNote && <p className="hint">{addNote}</p>}
      </div>

      <p className="hint">⌘/ctrl + enter to check</p>
    </div>
  );
}
