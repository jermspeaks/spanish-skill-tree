import { useEffect, useRef, useState } from "react";
import { api } from "../../api";
import { SpeakButton } from "../speak/SpeakButton";
import type { VocabEntry } from "../../../shared/vocab";

type Phase = "loading" | "question" | "answer" | "done" | "empty";

/**
 * FSRS review session: flip card, grade 1–4, next card from the due queue.
 * Direction is EN -> ES by default (production practice); press "reveal".
 */
export function ReviewScreen() {
  const [queue, setQueue] = useState<VocabEntry[]>([]);
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>("loading");
  const [graded, setGraded] = useState({ good: 0, again: 0 });
  const [error, setError] = useState<string | null>(null);
  // Recall timing: when the card was shown → when it was revealed.
  const shownAtRef = useRef(0);
  const [recallSecs, setRecallSecs] = useState<number | null>(null);

  useEffect(() => {
    api
      .reviewQueue(25)
      .then((r) => {
        setQueue(r.entries);
        setPhase(r.entries.length === 0 ? "empty" : "question");
      })
      .catch((e) => setError((e as Error).message));
  }, []);

  // New card on screen: restart the clock.
  useEffect(() => {
    shownAtRef.current = Date.now();
    setRecallSecs(null);
  }, [index]);

  const current = queue[index];

  const reveal = () => {
    if (phase !== "question" || !current) return;
    setRecallSecs((Date.now() - shownAtRef.current) / 1000);
    setPhase("answer");
  };

  const submitGrade = async (grade: 1 | 2 | 3 | 4) => {
    if (!current) return;
    setPhase("loading");
    try {
      await api.grade(current.id, grade);
      setGraded((g) => ({
        good: grade >= 3 ? g.good + 1 : g.good,
        again: grade <= 2 ? g.again + 1 : g.again,
      }));
      if (index + 1 >= queue.length) {
        setPhase("done");
      } else {
        setIndex(index + 1);
        setPhase("question");
      }
    } catch (e) {
      setError((e as Error).message);
    }
  };

  if (error) return <p className="error">{error}</p>;

  if (phase === "loading") return <p className="loading">…</p>;

  if (phase === "empty") {
    return (
      <div className="review">
        <h1>Reviews</h1>
        <p>Nothing due right now. The queue refills as cards come due.</p>
        <a href="#/" className="back">← home</a>
      </div>
    );
  }

  if (phase === "done") {
    return (
      <div className="review">
        <h1>Reviews</h1>
        <p className="done">
          Session done — {graded.good} good, {graded.again} to relearn. See you when the next card comes due.
        </p>
        <a href="#/" className="back">← home</a>
      </div>
    );
  }

  const showAnswer = phase === "answer";

  return (
    <div className="review">
      <header className="review-head">
        <h1>Reviews</h1>
        <span className="count">
          {index + 1} / {queue.length}
        </span>
      </header>

      <div
        className={`card ${showAnswer ? "card--revealed" : ""}`}
        onClick={reveal}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") reveal();
        }}
      >
        <p className="card-prompt">How do you say…</p>
        <p className="card-question">{current.translation}</p>
        {showAnswer && (
          <>
            <hr />
            <p className="card-answer">
              {current.term}
              <SpeakButton text={current.term} title="hear the word" />
            </p>
            {recallSecs !== null && <p className="card-time">recalled in {recallSecs.toFixed(1)}s</p>}
            {current.exampleSentence && (
              <p className="card-example">{current.exampleSentence}</p>
            )}
          </>
        )}
      </div>

      {showAnswer ? (
        <div className="grades">
          <button className="grade grade--again" onClick={() => submitGrade(1)}>Again</button>
          <button className="grade grade--hard" onClick={() => submitGrade(2)}>Hard</button>
          <button className="grade grade--good" onClick={() => submitGrade(3)}>Good</button>
          <button className="grade grade--easy" onClick={() => submitGrade(4)}>Easy</button>
        </div>
      ) : (
        <p className="hint">tap the card to reveal</p>
      )}
    </div>
  );
}
