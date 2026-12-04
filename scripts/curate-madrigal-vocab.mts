/**
 * Curate Madrigal vocab candidates: dedupe against the seed, derive English
 * translations from Madrigal's word-formation categories, and emit a
 * ready / needs-manual split for hand review.
 *
 * Run: npm run vocab:curate
 * Output: content/drafts/madrigal-curated.json (never auto-promoted —
 * per docs/content-sources.md, curation is editorial, the script is data).
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { vocab } from "../content/vocab";

type Candidate = {
  term: string;
  article: string;
  category: string | null;
  englishHint: string | null;
  lessons: number[];
};

/**
 * Madrigal's word-formation categories (lessons 1-5). Each rule maps the
 * Spanish ending to its English counterpart with high confidence — these
 * are systematic cognates, not guesses.
 */
const CATEGORY_RULES: Record<string, { name: string; toEnglish: (es: string) => string | null }> = {
  I: { name: "-or", toEnglish: (s) => s }, // actor → actor
  II: { name: "identical", toEnglish: (s) => s }, // animal → animal, canal → canal
  III: { name: "-ble", toEnglish: (s) => s }, // cable → cable
  IV: { name: "-ico → -ic", toEnglish: (s) => s.replace(/ica$/, "ic").replace(/ico$/, "ic") },
  V: { name: "-ante/-ente → -ant/-ent", toEnglish: (s) => s.replace(/ante$/, "ant").replace(/ente$/, "ent") },
  VI: { name: "-ista → -ist", toEnglish: (s) => s.replace(/ista$/, "ist") },
  VIII: { name: "-ción → -tion", toEnglish: (s) => s.replace(/ción$/, "tion") },
  IX: { name: "-dad → -ty", toEnglish: (s) => s.replace(/dad$/, "ty") },
  X: { name: "-ario → -ary", toEnglish: (s) => s.replace(/ario$/, "ary") },
  XI: { name: "-ma/-ema (drop final a)", toEnglish: (s) => (s.endsWith("ma") || s.endsWith("ema") ? s.slice(0, -1) : null) },
  XII: { name: "-ancia → -ance", toEnglish: (s) => s.replace(/ancia$/, "ance") },
  XIII: { name: "-encia → -ence", toEnglish: (s) => s.replace(/encia$/, "ence") },
  XIV: { name: "-ina → -ine", toEnglish: (s) => s.replace(/ina$/, "ine") },
  XVI: { name: "-ía → -y", toEnglish: (s) => s.replace(/ía$/, "y") },
  XVII: { name: "-cto → -ct", toEnglish: (s) => s.replace(/cto$/, "ct") },
  XVIII: { name: "-ura → -ure", toEnglish: (s) => s.replace(/ura$/, "ure") },
  XIX: { name: "-uto → -ute", toEnglish: (s) => s.replace(/uto$/, "ute") },
};

/** Lowercase and drop the leading article, for dedupe matching. */
function normalized(term: string): string {
  return term
    .toLowerCase()
    .trim()
    .replace(/^(el|la|los|las|un|una|unos|unas)\s+/, "");
}

/** Capitalize the first letter of a lowercase English rendering. */
function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

const candidates: Candidate[] = JSON.parse(
  readFileSync(join(import.meta.dirname, "../content/extracted/madrigal/vocab-candidates.json"), "utf8"),
).candidates;

const seedTerms = new Set(vocab.map((v) => normalized(v.term)));

// Dedupe candidates among themselves: "el actor" and "un actor" are one word.
const byNorm = new Map<string, Candidate>();
for (const c of candidates) {
  const key = normalized(c.term);
  // Prefer the definite-article form as the canonical term.
  const existing = byNorm.get(key);
  if (!existing || (existing.article === "un" && c.article === "el")) {
    byNorm.set(key, c);
  }
}

const ready: {
  term: string;
  translation: string;
  partOfSpeech: "noun";
  tags: string[];
  category: string;
  lessons: number[];
}[] = [];
const needsManual: { term: string; reason: string; lessons: number[] }[] = [];

for (const [key, c] of byNorm) {
  if (seedTerms.has(key)) continue; // already in the dictionary
  const bare = normalized(c.term); // "actor", "acción" — without article
  const rule = c.category ? CATEGORY_RULES[c.category] : null;

  // englishHint overrides when present (harvested from the book's tables).
  if (c.englishHint) {
    ready.push({
      term: c.term,
      translation: capitalize(c.englishHint),
      partOfSpeech: "noun",
      tags: ["madrigal", `cat-${c.category ?? "none"}`],
      category: c.category ?? "none",
      lessons: c.lessons,
    });
    continue;
  }

  if (rule) {
    const english = rule.toEnglish(bare);
    if (english) {
      ready.push({
        term: c.term,
        translation: capitalize(english),
        partOfSpeech: "noun",
        tags: ["madrigal", `cat-${c.category}`],
        category: c.category,
        lessons: c.lessons,
      });
      continue;
    }
  }

  needsManual.push({
    term: c.term,
    reason: c.category ? `rule "${CATEGORY_RULES[c.category]?.name}" failed` : "no category (from a later lesson's tables)",
    lessons: c.lessons,
  });
}

// Sort ready list alphabetically for hand review.
ready.sort((a, b) => a.term.localeCompare(b.term));

const out = {
  generatedAt: new Date().toISOString(),
  source: "content/extracted/madrigal/vocab-candidates.json",
  seedSize: vocab.length,
  counts: {
    candidates: candidates.length,
    uniqueAfterDedupe: byNorm.size,
    alreadyInSeed: [...byNorm.keys()].filter((k) => seedTerms.has(k)).length,
    ruleReady: ready.length,
    needsManual: needsManual.length,
  },
  ready,
  needsManual,
};

mkdirSync(join(import.meta.dirname, "../content/drafts"), { recursive: true });
writeFileSync(
  join(import.meta.dirname, "../content/drafts/madrigal-curated.json"),
  JSON.stringify(out, null, 2) + "\n",
);

console.log(
  `madrigal curation: ${out.counts.candidates} candidates → ` +
    `${out.counts.uniqueAfterDedupe} unique (${out.counts.alreadyInSeed} already in seed) → ` +
    `${out.counts.ruleReady} rule-ready, ${out.counts.needsManual} need manual translation`,
);
console.log(`wrote content/drafts/madrigal-curated.json`);
