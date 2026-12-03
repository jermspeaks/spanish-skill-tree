import { useEffect, useState } from "react";
import { api } from "../../api";
import type { ReadingItem } from "../../../server/reading";

type Phase = "loading" | "reading" | "done" | "empty";
type GlossAction = "knew-it" | "added" | "skipped";

/**
 * Reading session: one sentence at a time from the known dictionary.
 * Unknown words are tap-to-gloss; "I knew it" moves the word into the
 * FSRS rotation so it counts as known from the next session on.
 */
export function ReadingSession() {
  const [items, setItems] = useState<ReadingItem[]>([]);
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>("loading");
  const [error, setError] = useState<string | null>(null);

  // Per-sentence state: revealed translation, gloss taps, unknown actions.
  const [showTranslation, setShowTranslation] = useState(false);
  const [glossRevealed, setGlossRevealed] = useState<Set<string>>(new Set());
  const [actions, setActions] = useState<Record<string, GlossAction>>({});
  const [understood, setUnderstood] = useState<Record<number, boolean>>({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api
      .readingSession(10)
      .then((r) => {
        setItems(r.items);
        setPhase(r.items.length === 0 ? "empty" : "reading");
      })
      .catch((e) => setError((e as Error).message));
  }, []);

  const current = items[index];
  const revealed = current?.gloss ? glossRevealed.has(current.gloss.term) : false;
  const action = current?.gloss ? actions[current.gloss.term] ?? null : null;

  const revealGloss = () => {
    if (!current?.gloss) return;
    setGlossRevealed((s) => new Set(s).add(current.gloss!.term));
  };

  const markUnknown = (a: GlossAction) => {
    if (!current?.gloss) return;
    revealGloss();
    setActions((prev) => ({ ...prev, [current.gloss!.term]: prev[current.gloss!.term] ?? a }));
  };

  /** Answer a sentence and advance; completes the session on the last one. */
  const answer = (wasUnderstood: boolean) => {
    setUnderstood((u) => ({ ...u, [index]: wasUnderstood }));
    if (index + 1 < items.length) {
      setIndex(index + 1);
      setShowTranslation(false);
    } else {
      setPhase("loading");
      setSaving(true);
      api
        .completeReading(
          items.map((item, i) => ({
            text: item.text,
            understood: i === index ? wasUnderstood : understood[i] ?? false,
            unknown: item.gloss
              ? { term: item.gloss.term, action: actions[item.gloss.term] ?? "skipped" }
              : null,
          })),
        )
        .then(() => setPhase("done"))
        .catch((e) => {
          setError((e as Error).message);
          setSaving(false);
        });
    }
  };

  if (error) return <p className="error">{error}</p>;
  if (phase === "loading") return <p className="loading">{saving ? "saving session…" : "…"}</p>;

  if (phase === "empty") {
    return (
      <div className="reading">
        <h1>Reading</h1>
        <p>Nothing readable yet — master a concept or learn a few more words to unlock sentences.</p>
        <a href="#/" className="back">← back to star path</a>
      </div>
    );
  }

  if (phase === "done") {
    const claimed = Object.values(actions).filter((a) => a === "knew-it").length;
    const got = Object.values(understood).filter(Boolean).length;
    return (
      <div className="reading">
        <h1>Reading</h1>
        <p className="done">
          Session done — {got} / {items.length} understood, {claimed} new word
          {claimed === 1 ? "" : "s"} claimed. They'll count as known from now on.
        </p>
        <a href="#/" className="back">← back to star path</a>
      </div>
    );
  }

  const words = current.text.split(/\s+/);

  return (
    <div className="reading">
      <header className="reading-head">
        <h1>Reading</h1>
        <span className="count">
          {index + 1} / {items.length}
        </span>
      </header>

      <div className="passage">
        <p className="passage-text">
          {words.map((word, i) =>
            current.glossWord !== null && word === current.glossWord ? (
              <button key={i} className="gloss-word" onClick={revealGloss}>
                {word}
              </button>
            ) : (
              <span key={i}>{word} </span>
            ),
          )}
        </p>
        {current.gloss && !current.glossWord && (
          <button className="gloss-trigger" onClick={revealGloss}>
            gloss the new word
          </button>
        )}
        {revealed && current.gloss && (
          <div className="gloss-card">
            <p className="gloss-term">{current.gloss.term}</p>
            <p className="gloss-translation">{current.gloss.translation}</p>
            {action === null && (
              <div className="gloss-actions">
                <button className="grade grade--good" onClick={() => markUnknown("knew-it")}>
                  I knew it
                </button>
              </div>
            )}
            {action === "knew-it" && <p className="hint">claimed — joins your review rotation</p>}
            {action === "skipped" && <p className="hint">marked as new — it stays in lessons</p>}
          </div>
        )}
      </div>

      <div className="reading-actions">
        <button className="grade grade--good" onClick={() => answer(true)}>
          Understood it
        </button>
        <button className="grade grade--again" onClick={() => answer(false)}>
          Not quite
        </button>
        <button className="grade" onClick={() => setShowTranslation((s) => !s)}>
          {showTranslation ? "hide translation" : "translation"}
        </button>
      </div>
      {showTranslation && <p className="passage-translation">{current.translation}</p>}

      {current.gloss && <p className="hint">dotted words are new — tap to gloss</p>}
    </div>
  );
}
