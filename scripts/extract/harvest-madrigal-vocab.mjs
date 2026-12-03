#!/usr/bin/env node
/**
 * Harvest candidate vocabulary from the extracted Madrigal lessons into
 * content/extracted/madrigal/vocab-candidates.json.
 *
 * Madrigal's method presents Spanish words in tables ("| el actor") and in
 * equivalence lines ("the actor = el actor"). This script collects those
 * tokens per lesson + category as CANDIDATE seed vocab: terms carry their
 * article (app convention), and every candidate still needs a translation +
 * example sentence before it may enter the FSRS dictionary (content:sync
 * validates that).
 *
 * Output entry: { term, article, lesson, category, englishHint? }
 */
import { readFileSync, writeFileSync } from "node:fs";

const lessons = JSON.parse(readFileSync("content/extracted/madrigal/lessons.json", "utf8"));

const candidates = [];
for (const lesson of lessons.filter((l) => l.kind === "lesson")) {
  const lessonNum = parseInt(lesson.title.match(/^(\d+)\./)?.[1] ?? "0", 10);
  let category = null;
  const lines = lesson.text.split("\n");
  for (const line of lines) {
    const catMatch = line.match(/^#+\s*CATEGORY\s+([IVXLC0-9]+)/i);
    if (catMatch) {
      category = catMatch[1];
      continue;
    }
    // "| el actor | el doctor" table rows
    for (const m of line.matchAll(/(?:^|\|\s*)((?:el|la|un|una|los|las)\s+[a-záéíóúñü]{2,30})/gi)) {
      const term = m[1].toLowerCase().replace(/\s+/g, " ").trim();
      if (term.split(" ").length < 4) {
        candidates.push({
          term,
          article: term.split(" ")[0],
          lesson: lessonNum,
          category,
          englishHint: null,
        });
      }
    }
    // "the actor = el actor" / "an X = un X" equivalence lines
    for (const m of line.matchAll(
      /(?:the|an|a)\s+([a-zA-Z' ]{2,25}?)\s*=\s*((?:el|la|un|una)\s+[a-záéíóúñü]{2,30})/gi,
    )) {
      const es = m[2].toLowerCase().replace(/\s+/g, " ").trim();
      candidates.push({
        term: es,
        article: es.split(" ")[0],
        lesson: lessonNum,
        category,
        englishHint: m[1].trim().toLowerCase(),
      });
    }
  }
}

// de-dup by term+lesson (same word may appear in several lessons; keep first
// per term overall, but record all lessons it appears in)
const byTerm = new Map();
for (const c of candidates) {
  const prev = byTerm.get(c.term);
  if (prev) {
    if (!prev.lessons.includes(c.lesson)) prev.lessons.push(c.lesson);
  } else {
    byTerm.set(c.term, { ...c, lessons: [c.lesson] });
    delete byTerm.get(c.term).lesson;
  }
}

const out = [...byTerm.values()];
writeFileSync(
  "content/extracted/madrigal/vocab-candidates.json",
  JSON.stringify({ count: out.length, candidates: out }, null, 2) + "\n",
);
console.log(`madrigal vocab candidates: ${out.length} unique terms`);
