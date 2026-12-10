import { useEffect, useMemo, useState } from "react";
import {
  api,
  fetchReaderStory,
  type LookupResult,
  type ReaderGloss,
  type ReaderStorySummary,
  type ReaderStoryText,
} from "../../api";
import { SpeakButton } from "../speak/SpeakButton";

type Sheet =
  | { kind: "loading"; token: string }
  | { kind: "gloss"; token: string; gloss: NonNullable<ReaderGloss> }
  | { kind: "unknown"; token: string }
  | null;

const POS_OPTIONS = ["noun", "verb", "adjective", "adverb", "other"];

/** Clean a tapped word into the token the gloss API expects. */
function tokenOf(word: string): string {
  return word.toLowerCase().replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "");
}

/**
 * The extracted paragraphs are line-wrapped, not sentence-aligned
 * ("Ana toma un café" + "en el bar …" is one sentence). Rebuild real
 * sentences so tap-to-translate translates whole sentences.
 */
export function splitSentences(paragraphs: string[]): string[] {
  const text = paragraphs.join(" ").replace(/\s+/g, " ").trim();
  if (text.length === 0) return [];
  return text.split(/(?<=[.!?…])\s+/).filter((s) => s.trim().length > 0);
}

/**
 * In-app chapter reader for one graded novella: tap any word for a gloss
 * (resolved against the live dictionary), tap a sentence for its English
 * translation (only when asked), add unknown words straight to the
 * dictionary (with lookup suggestions and noun gender), progress saved
 * per chapter. Story text comes from the static asset layer.
 */
export function ReaderView({ storyId }: { storyId: string }) {
  const [story, setStory] = useState<ReaderStoryText | null>(null);
  const [summary, setSummary] = useState<ReaderStorySummary | null>(null);
  const [chapter, setChapter] = useState(0);
  const [sheet, setSheet] = useState<Sheet>(null);
  const [addTerm, setAddTerm] = useState("");
  const [addTranslation, setAddTranslation] = useState("");
  const [addPos, setAddPos] = useState("other");
  const [addGender, setAddGender] = useState<"m" | "f" | null>(null);
  const [lookup, setLookup] = useState<LookupResult | null>(null);
  const [addNote, setAddNote] = useState<string | null>(null);
  const [trNote, setTrNote] = useState<string | null>(null);
  const [translations, setTranslations] = useState<Record<number, string>>({});
  const [translating, setTranslating] = useState<number | null>(null);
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
  const sentences = useMemo(() => splitSentences(paragraphs), [paragraphs]);

  // Per-chapter translation cache, persisted so revisits stay free.
  const trKey = `reader-tr:${storyId}:${chapter}`;
  useEffect(() => {
    try {
      setTranslations(JSON.parse(localStorage.getItem(trKey) ?? "{}"));
    } catch {
      setTranslations({});
    }
  }, [trKey]);

  const goChapter = async (next: number) => {
    if (!story || next < 0 || next >= story.chapters.length) return;
    setChapter(next);
    setSheet(null);
    setTrNote(null);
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
    setAddPos("other");
    setAddGender(null);
    setLookup(null);
    try {
      const r = await api.readersGloss(token);
      if (r.gloss) {
        setSheet({ kind: "gloss", token, gloss: r.gloss });
      } else {
        setSheet({ kind: "unknown", token });
        // Lookup runs alongside the sheet — suggestions land when ready.
        api
          .lookup(token)
          .then((l) => {
            setLookup(l);
            if (l.entries.length > 0) {
              setAddTranslation(l.entries[0].gloss);
              const pos = l.entries[0].pos;
              if (POS_OPTIONS.includes(pos)) setAddPos(pos);
            }
            if (l.gender) setAddGender(l.gender);
          })
          .catch(() => setLookup(null));
      }
    } catch (e) {
      setError((e as Error).message);
      setSheet(null);
    }
  };

  const addWord = async () => {
    if (addTerm.trim().length === 0 || addTranslation.trim().length === 0) return;
    try {
      await api.addWord({
        term: addTerm.trim(),
        translation: addTranslation.trim(),
        partOfSpeech: addPos === "other" ? undefined : addPos,
        gender: addPos === "noun" ? addGender : null,
        tags: ["reading"],
      });
      const g = addPos === "noun" && addGender ? (addGender === "m" ? "el " : "la ") : "";
      setAddNote(`"${g}${addTerm.trim()}" added — it starts as a fresh card`);
      setAddTerm("");
      setAddTranslation("");
      setAddPos("other");
      setAddGender(null);
    } catch (e) {
      setAddNote(
        (e as Error).message.includes("409")
          ? "That word is already in your dictionary."
          : (e as Error).message,
      );
    }
  };

  /** Toggle a sentence's translation: fetch on first tap, hide on the next. */
  const translateSentence = async (i: number, sentence: string) => {
    setTrNote(null);
    if (translations[i] !== undefined) {
      const next = { ...translations };
      delete next[i];
      setTranslations(next);
      localStorage.setItem(trKey, JSON.stringify(next));
      return;
    }
    setTranslating(i);
    try {
      const r = await api.translateSentences([sentence]);
      const tr = r.translations[0] ?? "";
      const next = { ...translations, [i]: tr };
      setTranslations(next);
      localStorage.setItem(trKey, JSON.stringify(next));
    } catch {
      setTrNote("translation unavailable — try again");
    } finally {
      setTranslating(null);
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

      {trNote && <p className="hint">{trNote}</p>}

      <div className="reader-chapter">
        <h2>{story.chapters[chapter]?.title}</h2>
        {sentences.map((s, si) => (
          <p key={si} className="reader-paragraph">
            <span
              className={`reader-sentence${translating === si ? " translating" : ""}`}
              title="tap for translation"
              onClick={() => void translateSentence(si, s)}
            >
              {s.split(/(\s+)/).map((w, wi) =>
                /^\s+$/.test(w) ? (
                  w
                ) : (
                  <span
                    key={wi}
                    className="reader-word"
                    onClick={(e) => {
                      e.stopPropagation();
                      void tap(w);
                    }}
                  >
                    {w}
                  </span>
                ),
              )}
              <SpeakButton text={s} title="hear the sentence" />
            </span>
            {translations[si] !== undefined && (
              <span className="reader-translation">{translations[si]}</span>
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
                  <SpeakButton text={sheet.gloss.term} title="hear the word" />
                  {sheet.gloss.approximate && <span className="hint"> (≈ probable form)</span>}
                </p>
                <p className="gloss-translation">
                  {sheet.gloss.gender === "m" && <span className="gender-chip">m</span>}
                  {sheet.gloss.gender === "f" && <span className="gender-chip">f</span>}
                  {sheet.gloss.translation}
                </p>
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
                {lookup && (
                  <p className="lookup-source hint">
                    {lookup.source === "dictionary" && "from your dictionary"}
                    {lookup.source === "wiktionary" && "from Wiktionary"}
                    {lookup.source === "ai" && "machine translation"}
                  </p>
                )}
                {lookup && lookup.entries.length > 1 && (
                  <div className="gloss-chips">
                    {lookup.entries.map((e, i) => (
                      <button
                        key={i}
                        className="gloss-chip"
                        onClick={() => setAddTranslation(e.gloss)}
                      >
                        {e.gloss}
                      </button>
                    ))}
                  </div>
                )}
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
                <div className="add-word-row">
                  <select
                    className="pos-select"
                    value={addPos}
                    onChange={(e) => setAddPos(e.target.value)}
                  >
                    {POS_OPTIONS.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                  {addPos === "noun" && (
                    <div className="gender-toggle">
                      <button
                        className={`gender-btn${addGender === "m" ? " on" : ""}`}
                        onClick={() => setAddGender("m")}
                      >
                        el
                      </button>
                      <button
                        className={`gender-btn${addGender === "f" ? " on" : ""}`}
                        onClick={() => setAddGender("f")}
                      >
                        la
                      </button>
                    </div>
                  )}
                </div>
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
