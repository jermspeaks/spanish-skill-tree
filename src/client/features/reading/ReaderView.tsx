import { useEffect, useMemo, useState } from "react";
import {
  api,
  fetchReaderStory,
  type ReaderGloss,
  type ReaderStorySummary,
  type ReaderStoryText,
} from "../../api";

type Sheet =
  | { kind: "loading"; token: string }
  | { kind: "gloss"; token: string; gloss: NonNullable<ReaderGloss> }
  | { kind: "unknown"; token: string }
  | null;

/** Clean a tapped word into the token the gloss API expects. */
function tokenOf(word: string): string {
  return word.toLowerCase().replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "");
}

/**
 * In-app chapter reader for one graded novella: tap any word for a gloss
 * (resolved against the live dictionary), add unknown words straight to
 * the dictionary (they start as fresh FSRS cards), progress saved per
 * chapter. Story text comes from the static asset layer.
 */
export function ReaderView({ storyId }: { storyId: string }) {
  const [story, setStory] = useState<ReaderStoryText | null>(null);
  const [summary, setSummary] = useState<ReaderStorySummary | null>(null);
  const [chapter, setChapter] = useState(0);
  const [sheet, setSheet] = useState<Sheet>(null);
  const [addTerm, setAddTerm] = useState("");
  const [addTranslation, setAddTranslation] = useState("");
  const [addNote, setAddNote] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([fetchReaderStory(storyId), api.readersLibrary()])
      .then(([text, lib]) => {
        setStory(text);
        const s = lib.stories.find((x) => x.id === storyId) ?? null;
        setSummary(s);
        if (s && s.chapter > 1 && s.chapter <= text.chapters.length) setChapter(s.chapter - 1);
      })
      .catch((e) => setError((e as Error).message));
  }, [storyId]);

  const paragraphs = useMemo(
    () => story?.chapters[chapter]?.paragraphs ?? [],
    [story, chapter],
  );

  const goChapter = async (next: number) => {
    if (!story || next < 0 || next >= story.chapters.length) return;
    setChapter(next);
    setSheet(null);
    try {
      await api.readersProgress(storyId, next + 1);
    } catch {
      // progress is best-effort
    }
  };

  const tap = async (word: string) => {
    const token = tokenOf(word);
    if (token.length === 0) return;
    setSheet({ kind: "loading", token });
    setAddNote(null);
    setAddTerm(token);
    setAddTranslation("");
    try {
      const r = await api.readersGloss(token);
      setSheet(r.gloss ? { kind: "gloss", token, gloss: r.gloss } : { kind: "unknown", token });
    } catch (e) {
      setError((e as Error).message);
      setSheet(null);
    }
  };

  const addWord = async () => {
    if (addTerm.trim().length === 0 || addTranslation.trim().length === 0) return;
    try {
      await api.addWord({ term: addTerm.trim(), translation: addTranslation.trim(), tags: ["reading"] });
      setAddNote(`"${addTerm.trim()}" added — it starts as a fresh card`);
      setAddTerm("");
      setAddTranslation("");
    } catch (e) {
      setAddNote(
        (e as Error).message.includes("409")
          ? "That word is already in your dictionary."
          : (e as Error).message,
      );
    }
  };

  if (error) return <p className="error">{error}</p>;
  if (!story) return <p className="loading">…</p>;

  const isLast = chapter + 1 >= story.chapters.length;

  return (
    <div className="reader">
      <header className="reader-head">
        <a href="#/reading/readers" className="back">← library</a>
        <h1>{story.title}</h1>
        {summary && (
          <span className="reader-summary">
            {story.level} · {Math.round(summary.coverage * 100)}% readable · cap. {chapter + 1} de{" "}
            {story.chapters.length}
          </span>
        )}
      </header>

      <div className="reader-chapter">
        <h2>{story.chapters[chapter]?.title}</h2>
        {paragraphs.map((p, pi) => (
          <p key={pi} className="reader-paragraph">
            {p.split(/(\s+)/).map((w, wi) =>
              /^\s+$/.test(w) ? (
                w
              ) : (
                <span key={wi} className="reader-word" onClick={() => tap(w)}>
                  {w}
                </span>
              ),
            )}
          </p>
        ))}
      </div>

      <div className="reader-nav">
        {chapter > 0 && (
          <button className="grade grade--neutral" onClick={() => goChapter(chapter - 1)}>
            ← anterior
          </button>
        )}
        {!isLast && (
          <button className="grade grade--good" onClick={() => goChapter(chapter + 1)}>
            siguiente →
          </button>
        )}
        {isLast && <span className="hint">fin del cuento — try another from the library</span>}
      </div>

      {sheet !== null && (
        <div className="gloss-sheet" onClick={() => setSheet(null)}>
          <div className="gloss-card" onClick={(e) => e.stopPropagation()}>
            <p className="gloss-word">{sheet.token}</p>
            {sheet.kind === "loading" && <p className="hint">…</p>}
            {sheet.kind === "gloss" && (
              <>
                <p className="gloss-term">
                  {sheet.gloss.term}
                  {sheet.gloss.approximate && <span className="hint"> (≈ probable form)</span>}
                </p>
                <p className="gloss-translation">{sheet.gloss.translation}</p>
                <p className="hint">
                  {sheet.gloss.state !== null && [2, 3].includes(sheet.gloss.state)
                    ? "in your reviews ✓"
                    : "in your dictionary — not learned yet"}
                </p>
              </>
            )}
            {sheet.kind === "unknown" && (
              <>
                <p className="hint">not in your dictionary — add it?</p>
                <input
                  className="answer-input"
                  placeholder="word (edit the form)"
                  value={addTerm}
                  onChange={(e) => setAddTerm(e.target.value)}
                />
                <input
                  className="answer-input"
                  placeholder="translation…"
                  value={addTranslation}
                  onChange={(e) => setAddTranslation(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") void addWord();
                  }}
                />
                <button className="grade grade--good" onClick={addWord}>
                  add to dictionary
                </button>
              </>
            )}
            {addNote && <p className="hint">{addNote}</p>}
          </div>
        </div>
      )}
    </div>
  );
}
