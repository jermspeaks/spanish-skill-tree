import type { Sentence } from "../shared/content";

/**
 * Reading-exercise generation. Pure functions over the sentence bank and the
 * reader's dictionary state — unit-tested, no DB or framework here.
 *
 * The core product invariant lives here: a reading session may only ever
 * serve sentences whose required vocab is known (review-or-better card
 * state) and whose required concepts are mastered — plus at most ONE
 * unknown word, which the client renders as a tap-to-reveal gloss.
 */

/** What the dictionary knows about one vocab term. */
export type VocabKnowledge = {
  id: number;
  term: string;
  translation: string;
  /** vocab_card_state.state (0 new / 1 learning / 2 review / 3 relearning); null = no card yet */
  state: number | null;
  /** epoch ms the card comes due, or null */
  due: number | null;
};

export type Gloss = {
  term: string;
  translation: string;
  /** vocabulary.id, or null when the term somehow isn't in the dictionary */
  vocabId: number | null;
  inDictionary: boolean;
};

export type ReadingItem = {
  text: string;
  translation: string;
  requiresConcepts: string[];
  /** required vocab the reader already knows (review-or-better) */
  knownTerms: { term: string; translation: string }[];
  /** the single unknown word, or null when the sentence is fully known */
  gloss: Gloss | null;
  /**
   * The actual token in `text` the gloss refers to (sentences use inflected
   * forms — "Tengo" for the term "tener"), or null when no confident match
   * exists; the client then exposes the gloss through a plain reveal button.
   */
  glossWord: string | null;
};

/** Card states that count as "known" for reading: review / relearning. */
const KNOWN_STATES = new Set([2, 3]);

/** How far ahead "due soon" reaches for reinforcement ordering. */
export const DUE_SOON_WINDOW_MS = 48 * 60 * 60 * 1000;

type Candidate = {
  sentence: Sentence;
  known: VocabKnowledge[];
  /** the single unknown word (stretch candidates only) */
  unknown: VocabKnowledge | null;
  /** a known word is due (or overdue) within the reinforcement window */
  dueSoon: boolean;
};

function isKnown(v: VocabKnowledge): boolean {
  return v.state !== null && KNOWN_STATES.has(v.state);
}

/** Lowercase, strip diacritics and edge punctuation ("¿Hola?" -> "hola"). */
function normalizeToken(word: string): string {
  return word
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "");
}

/**
 * Find the token in `text` that a vocab `term` refers to. Seed terms carry
 * articles ("el café") and citation forms ("tener") while sentences use
 * inflected ones ("Tengo"), so this matches on a shared 3-char stem with a
 * bounded length difference. Conservative on purpose: when nothing matches
 * confidently we return null and the UI falls back to a reveal button.
 */
export function findGlossWord(text: string, term: string): string | null {
  const STOP_WORDS = new Set(["el", "la", "los", "las", "un", "una", "de", "del", "al"]);
  const tokens = term
    .toLowerCase()
    .split(/\s+/)
    .map(normalizeToken)
    .filter((t) => t.length > 0 && !STOP_WORDS.has(t));
  const target = tokens[0] ?? normalizeToken(term);
  if (!target) return null;

  for (const word of text.split(/\s+/)) {
    const w = normalizeToken(word);
    if (!w) continue;
    if (w === target) return word;
    // Plural: "año" -> "años", "café" -> "cafés".
    if (w === `${target}s` || target === `${w}s`) return word;
    const stemLen = Math.min(3, target.length, w.length);
    if (
      target.length >= 4 &&
      w.length >= 4 &&
      w.slice(0, stemLen) === target.slice(0, stemLen) &&
      Math.abs(w.length - target.length) <= 2
    ) {
      return word;
    }
  }
  return null;
}

/**
 * Select and order a reading session.
 *
 * Ordering mixes three pools so sessions reinforce due-soon words while
 * still sprinkling in "+1" stretch sentences:
 *   pool 1 — fully known, contains a word due (or overdue) within the window
 *   pool 2 — exactly one unknown word (the glossed stretch)
 *   pool 3 — fully known, nothing due soon
 * Pools 1 and 2 are interleaved (~one stretch every other sentence), pool 3
 * fills whatever is left. Within a pool, ordering is deterministic.
 */
export function selectReading(
  sentences: Sentence[],
  vocab: VocabKnowledge[],
  masteredConceptIds: Set<string>,
  opts: { limit: number; now: number; dueSoonWindowMs?: number },
): ReadingItem[] {
  const windowMs = opts.dueSoonWindowMs ?? DUE_SOON_WINDOW_MS;
  const byTerm = new Map(vocab.map((v) => [v.term, v]));
  const dueSoonCutoff = opts.now + windowMs;

  const pool1: Candidate[] = [];
  const pool2: Candidate[] = [];
  const pool3: Candidate[] = [];

  for (const sentence of sentences) {
    const mastered = sentence.requiresConcepts.every((c) => masteredConceptIds.has(c));
    if (!mastered) continue;

    const known: VocabKnowledge[] = [];
    const unknowns: VocabKnowledge[] = [];
    const unglossable: string[] = [];
    for (const term of sentence.requiresVocab) {
      const v = byTerm.get(term);
      if (v && isKnown(v)) {
        known.push(v);
      } else if (v) {
        unknowns.push(v);
      } else {
        // Not in the dictionary at all: no translation to gloss with.
        unglossable.push(term);
      }
    }

    if (unglossable.length > 0 || unknowns.length > 1) continue; // locked
    const dueSoon = known.some((v) => v.due !== null && v.due <= dueSoonCutoff);
    const candidate: Candidate = { sentence, known, unknown: unknowns[0] ?? null, dueSoon };
    if (unknowns.length === 1) pool2.push(candidate);
    else if (dueSoon) pool1.push(candidate);
    else pool3.push(candidate);
  }

  // Deterministic order inside each pool.
  const byText = (a: Candidate, b: Candidate) => a.sentence.text.localeCompare(b.sentence.text);
  const byUnknownDue = (a: Candidate, b: Candidate) => (a.unknown?.due ?? Infinity) - (b.unknown?.due ?? Infinity);
  pool1.sort(byText);
  pool2.sort(byUnknownDue);
  pool3.sort(byText);

  // Interleave pool 1 (reinforce) and pool 2 (stretch), then fill with pool 3.
  const interleaved: Candidate[] = [];
  const [long, short] = pool1.length >= pool2.length ? [pool1, pool2] : [pool2, pool1];
  for (let i = 0; i < long.length; i++) {
    interleaved.push(long[i]);
    if (i < short.length) interleaved.push(short[i]);
  }
  const picked = [...interleaved, ...pool3].slice(0, Math.max(0, opts.limit));

  return picked.map((c) => ({
    text: c.sentence.text,
    translation: c.sentence.translation,
    requiresConcepts: c.sentence.requiresConcepts,
    knownTerms: c.known.map((v) => ({ term: v.term, translation: v.translation })),
    gloss:
      c.unknown === null
        ? null
        : {
            term: c.unknown.term,
            translation: c.unknown.translation,
            vocabId: c.unknown.id,
            inDictionary: true,
          },
    glossWord: c.unknown === null ? null : findGlossWord(c.sentence.text, c.unknown.term),
  }));
}
