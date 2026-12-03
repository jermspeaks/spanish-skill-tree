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
