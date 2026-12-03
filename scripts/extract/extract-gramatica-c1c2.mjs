#!/usr/bin/env node
/**
 * Extract "Gramática de uso del español — C1-C2" (scanned PDF, OCR'd by
 * scripts/extract/ocr-gramatica-c1c2.sh into raws/ocr/c1c2/pg-NNN.txt) into
 * normalized JSON under content/extracted/gramatica-c1c2/.
 *
 * Same strategy as the A1-B2 extractor: parse the TOC for the unit list
 * (title/topic), slice unit text by book page (units are 2-page spreads),
 * and verify each unit's slice actually leads with its heading (shifting
 * past section-divider pages when needed). Body headings here are
 * "<N> <title>" (no "Unidad" prefix).
 *
 * OCR noise is heavy; the unit list and page anchors are what matter for
 * mapping — body text is draft material.
 *
 * Output:
 *   content/extracted/gramatica-c1c2/units.json
 *   content/extracted/gramatica-c1c2/meta.json
 */
import { readFileSync, readdirSync, writeFileSync, mkdirSync } from "node:fs";
import path from "node:path";

const OCR_DIR = "raws/ocr/c1c2";
const OUT_DIR = "content/extracted/gramatica-c1c2";
const BASE_PAGE = 10; // unit 1 starts on book page 10

const txtFiles = readdirSync(OCR_DIR)
  .filter((f) => /^pg-\d+\.txt$/.test(f))
  .sort();
if (txtFiles.length < 20) {
  console.error(`OCR incomplete in ${OCR_DIR} (${txtFiles.length} pages) — run npm run extract:c1c2 first`);
  process.exit(1);
}
const pdfPages = txtFiles.map((f) => readFileSync(path.join(OCR_DIR, f), "utf8"));

const norm = (s) => s.replace(/\s+/g, " ").trim();
const loose = (s) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]/g, "");
const dehyphen = (s) => s.replace(/-\s?\n/g, "");

// --- find TOC pages (dense with "Unidad N:") ---
const tocPageIdx = pdfPages
  .map((t, i) => [i, (t.match(/Unidad\s*\d{1,3}\s*:/g) ?? []).length])
  .filter(([, c]) => c >= 3)
  .map(([i]) => i);
const isTocPage = (i) => tocPageIdx.includes(i);
if (tocPageIdx.length === 0) {
  console.error("no TOC pages found — OCR text missing or unusable");
  process.exit(1);
}
const tocStream = dehyphen(tocPageIdx.map((i) => pdfPages[i]).join("\n"));

// --- parse TOC blocks: split on "Unidad N:" ---
const blocks = [];
{
  const re = /Unidad\s*(\d{1,3})\s*:\s*([^\n]*)/g;
  const starts = [];
  for (const m of tocStream.matchAll(re)) {
    starts.push({ num: parseInt(m[1], 10), titleStart: m[2], idx: m.index, after: m.index + m[0].length });
  }
  for (let i = 0; i < starts.length; i++) {
    const s = starts[i];
    const end = i + 1 < starts.length ? starts[i + 1].idx : tocStream.length;
    blocks.push({ num: s.num, text: s.titleStart + "\n" + tocStream.slice(s.after, end) });
  }
}

// Validate the sequence 1..N (allow the OCR to have mangled a number by
// checking continuity of the parsed digits).
let prev = 0;
const entries = [];
for (const b of blocks) {
  const lines = b.text.split("\n").map(norm).filter(Boolean);
  // Title = first line + continuation lines that carry no dotted leader and
  // no trailing page number.
  let title = lines[0].replace(/[.,;:]+$/, "");
  let li = 1;
  while (
    li < lines.length &&
    !/\.{2,}|\s\d{1,3}$/.test(lines[li]) &&
    lines[li].length > 0 &&
    title.length < 90
  ) {
    title += " " + lines[li];
    li++;
  }
  // Topic = next line, minus dotted leader; page = trailing number of the
  // topic line, else a following bare number line.
  let topic = "";
  let page = null;
  const topicLine = lines[li] ?? "";
  const pageInTopic = topicLine.match(/(?:\.{2,}|\s)(\d{1,3})\s*$/);
  topic = topicLine.replace(/\.{2,}.*$/, "").replace(/\s*\d{1,3}\s*$/, "").replace(/[.,;:]+$/, "");
  // OCR sometimes turns the dotted leader into letter garbage: drop any
  // trailing run of ≥8 non-space characters.
  topic = topic.replace(/\s+[a-zàáéíóúüñç]{8,}\s*$/i, "").trim();
  if (pageInTopic) page = parseInt(pageInTopic[1], 10);
  else if (lines[li + 1] && /^\d{1,3}$/.test(lines[li + 1])) page = parseInt(lines[li + 1], 10);
  // OCR digits can be mangled; trust only when plausible vs computed page.
  const computed = BASE_PAGE + (b.num - 1) * 2;
  if (page !== null && (page < computed - 4 || page > computed + 6)) page = null;
  if (b.num !== prev + 1) {
    // OCR can eat a whole entry (e.g. unit 47's line was garbled). Tolerate
    // the gap in draft mode; record it in meta.
    if (b.num <= prev) continue; // duplicate — keep first
    if (b.num > prev + 3) break; // past the real unit list (index/solutions pages repeat "Unidad" refs)
    console.warn(`note: TOC gap — no entry parsed for unit(s) ${prev + 1}..${b.num - 1}`);
  }
  entries.push({ unit: b.num, title, topic, bookPageHint: page });
  prev = b.num;
}

if (entries.length < 40) {
  console.error(`only ${entries.length} TOC entries parsed — aborting`);
  process.exit(1);
}

// --- slice unit text: window-search each unit's heading page ---
const loosePages = pdfPages.map((t) => loose(dehyphen(t)));
const leadsWithHeading = (idx, title) => {
  if (idx < 0 || idx >= pdfPages.length || isTocPage(idx)) return false;
  return loosePages[idx].slice(0, 300).includes(loose(title).slice(0, 12));
};

let offset = null;
{
  const t1 = entries[0];
  for (let i = 0; i < pdfPages.length; i++) {
    if (isTocPage(i)) continue;
    if (leadsWithHeading(i, t1.title)) {
      offset = i - BASE_PAGE;
      break;
    }
  }
  if (offset === null) {
    console.error("could not anchor unit 1 in OCR text");
    process.exit(1);
  }
}

// The scan drifts from the book's page numbering somewhere mid-book (a
// divider/insertion), so a constant offset is not enough. For each unit,
// search a window around the expected page for the one whose start matches
// the unit title; fall back to the expected page and warn.
const findUnitPage = (expectedIdx, title) => {
  const key = loose(title).slice(0, 12);
  let best = null;
  for (let d = 0; best === null && d <= 8; d++) {
    for (const i of [expectedIdx - d, expectedIdx + d]) {
      if (leadsWithHeading(i, title)) {
        best = i;
        break;
      }
    }
  }
  return best;
};

const units = [];
const warnings = [];
const missingUnits = [];let lastFound = null;
for (const e of entries) {
  for (let g = (units[units.length - 1]?.unit ?? 0) + 1; g < e.unit; g++) {
    missingUnits.push(g);
    units.push({
      unit: g,
      title: "",
      topic: "",
      bookPage: BASE_PAGE + (g - 1) * 2,
      pdfPages: [],
      text: "",
      level: null,
      tocEntryLost: true,
    });
  }
  const expected = BASE_PAGE + (e.unit - 1) * 2 + offset;
  // monotonic search: never land before the previous unit's page
  const floor = lastFound !== null ? lastFound : expected - 10;
  let found = findUnitPage(expected, e.title);
  if (found !== null && found < floor) found = null;
  if (found === null) {
    // fallback: monotonic forward scan for the heading
    for (let i = Math.max(0, floor + 1); i < pdfPages.length; i++) {
      if (leadsWithHeading(i, e.title)) {
        found = i;
        break;
      }
      if (i > expected + 12) break;
    }
  }
  if (found === null) {
    found = expected;
    warnings.push(e.unit);
  }
  lastFound = found;
  const left = pdfPages[found]?.trim() ?? "";
  const right = pdfPages[found + 1]?.trim() ?? "";
  units.push({
    unit: e.unit,
    title: e.title,
    topic: e.topic,
    bookPage: found - offset,
    pdfPages: [found + 1, found + 2], // 1-based, as stored
    text: [dehyphen(left), dehyphen(right)].filter((s) => s.length > 0).join("\n\n\f\n\n"),
    level: null,
  });
}

// --- recover units whose TOC entry was lost to OCR, from body headings ---
// Body headings look like "47 En diciembre, ya habrá nacido el niño."
// followed by the topic on the next line.
for (const u of units.filter((x) => x.tocEntryLost)) {
  const neighbors = units.filter((x) => !x.tocEntryLost && Math.abs(x.unit - u.unit) <= 2);
  const guess = neighbors.length
    ? Math.round(neighbors.reduce((a, n) => a + n.pdfPages[0] - 1, 0) / neighbors.length)
    : BASE_PAGE + (u.unit - 1) * 2 + offset;
  const headingRe = new RegExp(`^\\s*${u.unit}[\\s.]+([^\\n]{4,90})`, "m");
  for (let d = 0; d <= 6 && !u.title; d++) {
    for (const i of d === 0 ? [guess] : [guess - d, guess + d]) {
      if (i < 0 || i >= pdfPages.length || isTocPage(i)) continue;
      const m = pdfPages[i].match(headingRe);
      if (m) {
        u.title = norm(m[1]).replace(/[.,;:]+$/, "");
        const lines = pdfPages[i].split("\n").map(norm).filter(Boolean);
        const li = lines.findIndex((l) => l.startsWith(m[1].slice(0, 10)));
        u.topic = (lines[li + 1] ?? "")
          .replace(/\.{2,}.*$/, "")
          .replace(/\s+[a-zàáéíóúüñç]{8,}\s*$/i, "")
          .replace(/[.,;:]+$/, "");
        u.pdfPages = [i + 1, i + 2];
        u.text = [dehyphen(pdfPages[i]?.trim() ?? ""), dehyphen(pdfPages[i + 1]?.trim() ?? "")]
          .filter((s) => s.length > 0)
          .join("\n\n\f\n\n");
        break;
      }
    }
  }
  if (!u.title) u.title = `(unrecoverable — TOC line lost, unit ${u.unit})`;
}

const meta = {
  book: "Gramática de uso del español — Teoría y práctica (C1-C2)",
  author: "Luis Aragonés, Ramón Palencia",
  source: "raws/Gramática de uso del español Teoría y práctica Con solucionario. C1-C2 -- Aragonés Luis, Palencia Ramón.pdf",
  ocrDir: OCR_DIR,
  extractedAt: new Date().toISOString().slice(0, 10),
  unitCount: units.length,
  pdfPageOffset: offset,
  headingNotConfirmed: warnings,
  tocEntryLost: missingUnits,
  note: "Text from tesseract OCR (spa, 200dpi) of a scanned PDF; noisier than the A1-B2 layer. Draft material only.",
};

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(path.join(OUT_DIR, "units.json"), JSON.stringify(units, null, 2) + "\n");
writeFileSync(path.join(OUT_DIR, "meta.json"), JSON.stringify(meta, null, 2) + "\n");

console.log(
  `gramatica-c1c2: ${units.length} units, pdf offset ${offset >= 0 ? "+" : ""}${offset}, ` +
    `${warnings.length ? warnings.length + " headings unconfirmed" : "all headings confirmed"}` +
    `${missingUnits.length ? `, ${missingUnits.length} TOC entries lost to OCR (${missingUnits.join(",")})` : ""}, wrote ${OUT_DIR}`,
);
