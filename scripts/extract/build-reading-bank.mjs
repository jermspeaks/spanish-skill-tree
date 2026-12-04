#!/usr/bin/env node
/**
 * Derive reading-bank sentence candidates from the extracted graded readers
 * (content/extracted/graded-readers/{level}.json).
 *
 * Paragraphs in these novellas are short poem-style lines that often break
 * mid-sentence, so paragraphs are joined per chapter and the text is split
 * on sentence terminators. Output is DERIVED data (not curated): candidates
 * for the reading bank, tagged with level/story/chapter, Spanish-only (the
 * readers carry no translations).
 *
 * Output:
 *   content/extracted/graded-readers/sentences.json
 */
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const DIR = "content/extracted/graded-readers";
const OUT = join(DIR, "sentences.json");

const levels = readdirSync(DIR)
  .filter((f) => /^(A[12]|B[12]|C[12])\.json$/.test(f))
  .sort();

// Sentence split: after . ! ? … followed by a capital, an opening question/
// exclamation mark, or a quote/dash (dialogue-heavy).
const splitSentences = (blob) =>
  blob
    .split(/(?<=[.!?…])\s+(?=[A-ZÁÉÍÓÚÜÑ¿¡"“\-–—])/)
    .map((s) => s.trim())
    .filter(Boolean);

const sentences = [];
let total = 0;
for (const file of levels) {
  const data = JSON.parse(readFileSync(join(DIR, file), "utf8"));
  for (const story of data.stories) {
    let chapterNo = 0;
    for (const chapter of story.chapters) {
      chapterNo++;
      const blob = chapter.paragraphs.join(" ");
      const parts = splitSentences(blob);
      for (let i = 0; i < parts.length; i++) {
        const text = parts[i];
        if (text.length < 15 || text.length > 240) continue;
        sentences.push({
          level: data.level,
          story: story.title,
          chapter: chapterNo,
          text,
        });
        total++;
      }
    }
  }
}

const byLevel = {};
for (const s of sentences) byLevel[s.level] = (byLevel[s.level] ?? 0) + 1;

writeFileSync(
  OUT,
  JSON.stringify(
    {
      derivedFrom: "content/extracted/graded-readers/",
      status: "candidates",
      note: "Spanish-only sentence candidates from graded readers. Curation needed before entering the reading bank (dedupe, length, gating by known vocab + concepts; the readers carry no translations).",
      counts: byLevel,
      total,
      sentences,
    },
    null,
    2,
  ) + "\n",
);
console.log(
  `reading-bank candidates: ${total} sentences (${Object.entries(byLevel).map(([k, v]) => `${k}:${v}`).join(" ")}) → ${OUT}`,
);
