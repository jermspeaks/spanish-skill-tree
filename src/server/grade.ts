/**
 * Answer grading for checkpoints. Pure functions so they're unit-testable.
 *
 * Scoring philosophy: exact (accent-correct) production earns full credit;
 * a missing accent still counts (0.9) because it's a common keyboard
 * limitation, but anything sloppier is scored by word overlap.
 */

const PUNCT = /^[¡¿.,;:!?()"']+/;

export function stripDiacritics(s: string): string {
  return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

/** Lowercase, trim, drop surrounding punctuation, collapse spaces. */
export function normalizeAnswer(s: string): string {
  let t = s.trim().toLowerCase();
  t = t.replace(PUNCT, "").replace(/[.,;:!?()"']+$/g, "");
  return t.replace(/\s+/g, " ");
}

/** Tokenized word overlap between 0 and 1 (order-insensitive). */
export function wordOverlap(expected: string, got: string): number {
  const a = normalizeAnswer(expected).split(" ").filter(Boolean);
  const b = normalizeAnswer(got).split(" ").filter(Boolean);
  if (a.length === 0 || b.length === 0) return 0;
  const remaining = new Set(b);
  let hits = 0;
  for (const w of a) {
    if (remaining.has(w)) {
      hits += 1;
      remaining.delete(w);
    }
  }
  return hits / Math.max(a.length, b.length);
}

/**
 * Grade one translation answer against the expected text.
 * 1.0  exact (after punctuation/case normalization)
 * 0.9  exact ignoring accents
 * else word-overlap ratio, floored at 0
 */
export function gradeAnswer(expected: string, got: string): number {
  const e = normalizeAnswer(expected);
  const g = normalizeAnswer(got);
  if (g.length === 0) return 0;
  if (e === g) return 1;
  if (stripDiacritics(e) === stripDiacritics(g)) return 0.9;
  const overlap = wordOverlap(expected, got);
  return overlap >= 0.5 ? Math.round(overlap * 100) / 100 : 0;
}

/** Lowercase, fold accents, strip edge punctuation — for token matching. */
export function normalizeToken(word: string): string {
  return stripDiacritics(word.toLowerCase())
    .replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "");
}

/**
 * Does a normalized word match a normalized target, tolerating inflection?
 * Exact match, plural -s ("año"/"años"), or a shared 3-char stem with a
 * bounded length difference ("tener"/"tengo", "trabajar"/"trabajo").
 */
export function stemMatch(a: string, b: string): boolean {
  if (a === b) return true;
  if (a === `${b}s` || b === `${a}s`) return true;
  const stemLen = Math.min(3, a.length, b.length);
  return (
    a.length >= 4 &&
    b.length >= 4 &&
    a.slice(0, stemLen) === b.slice(0, stemLen) &&
    Math.abs(a.length - b.length) <= 2
  );
}

/** Tokens of a term, dropping articles and little words. */
function termTokens(term: string): string[] {
  const STOP_WORDS = new Set(["el", "la", "los", "las", "un", "una", "de", "del", "al"]);
  return term
    .toLowerCase()
    .split(/\s+/)
    .map(normalizeToken)
    .filter((t) => t.length > 0 && !STOP_WORDS.has(t));
}

/**
 * Does the answer use the (possibly inflected) term? Accent- and
 * stem-tolerant: "Tengo dos gatos" uses "tener" and "el gato".
 */
export function containsTerm(answer: string, term: string): boolean {
  const targets = termTokens(term);
  if (targets.length === 0) return false;
  const answerTokens = answer
    .split(/\s+/)
    .map(normalizeToken)
    .filter(Boolean);
  return answerTokens.some((w) => targets.some((t) => stemMatch(w, t)));
}

/** One aligned piece of a word-level diff between a reference and an answer. */
export type DiffOp =
  | { kind: "match"; expected: string; got: string }
  | { kind: "missing"; expected: string }
  | { kind: "extra"; got: string };

/**
 * Word-level diff (LCS on normalized tokens) for the writing surface:
 * green = matched, missing = in the reference but not the answer,
 * extra = in the answer but not the reference. Display keeps the raw
 * tokens; comparison folds case, accents, and punctuation.
 */
export function wordDiff(expected: string, got: string): DiffOp[] {
  const e = expected.split(/\s+/).filter(Boolean);
  const g = got.split(/\s+/).filter(Boolean);
  const eNorm = e.map(normalizeToken);
  const gNorm = g.map(normalizeToken);

  // LCS table.
  const m = e.length;
  const n = g.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      dp[i][j] =
        eNorm[i] === gNorm[j]
          ? dp[i + 1][j + 1] + 1
          : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }

  // Walk the table to emit ops.
  const ops: DiffOp[] = [];
  let i = 0;
  let j = 0;
  while (i < m && j < n) {
    if (eNorm[i] === gNorm[j]) {
      ops.push({ kind: "match", expected: e[i], got: g[j] });
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      ops.push({ kind: "missing", expected: e[i] });
      i++;
    } else {
      ops.push({ kind: "extra", got: g[j] });
      j++;
    }
  }
  while (i < m) ops.push({ kind: "missing", expected: e[i++] });
  while (j < n) ops.push({ kind: "extra", got: g[j++] });
  return ops;
}
