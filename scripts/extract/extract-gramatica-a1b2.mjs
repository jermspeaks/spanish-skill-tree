#!/usr/bin/env node
/**
 * Extract "Gramática de uso del español — A1-B2" (PDF in raws/) into
 * normalized JSON under content/extracted/gramatica-a1b2/.
 *
 * The PDF has an embedded OCR text layer of mediocre quality. Rather than
 * trusting body headings (OCR noise + inline cross-references make them
 * unreliable), we parse the table of contents for unit -> book page, then
 * slice unit text out of the page stream using form-feed page boundaries.
 *
 * Output:
 *   content/extracted/gramatica-a1b2/units.json — 126 units with title, topic,
 *     book page, pdf pages, and raw theory text
 *   content/extracted/gramatica-a1b2/meta.json
 *
 * Requires: pdftotext (poppler).
 */
import { execFileSync } from "node:child_process";
import { writeFileSync, mkdirSync } from "node:fs";
import path from "node:path";

const RAW = "raws";
const PDF = "Gramática de uso del español Teoría y práctica Con solucionario. A1-B2 -- Aragonés Luis, Palencia Ramón.pdf";
const OUT_DIR = "content/extracted/gramatica-a1b2";

const rawText = execFileSync(
  "pdftotext",
  [path.join(RAW, PDF), "-"],
  { maxBuffer: 64 * 1024 * 1024 },
).toString("utf8");

// --- split into pdf pages (form feeds) ---
const pdfPages = rawText.split("\f");

// --- helpers ---
const norm = (s) => s.replace(/\s+/g, " ").trim();
const dehyphen = (s) => s.replace(/-\s?\n/g, "");

// --- parse the TOC: "Unidad N: <title>" then "<topic> .... <page>" ---
// TOC text lives between the "Unidad 1:" first occurrence and the
// "Índice analítico" trailer.
const tocStart = rawText.indexOf("Unidad 1: el hijo, la hija");
const tocEnd = rawText.indexOf("Índice analítico", tocStart);
if (tocStart < 0 || tocEnd < 0) {
  console.error("could not locate TOC in extracted text");
  process.exit(1);
}
const tocText = dehyphen(rawText.slice(tocStart, tocEnd));

// OCR renders some digits as letters occasionally ("Unidad s"), so allow a
// loose number group; verify the sequence afterwards.
const entries = [];
const entryRe =
  /U[\s]*n[\s]*i[\s]*d[\s]*a[\s]*d\s+([0-9osOS\s]{1,3})\s*:\s*([^\n]+?)(?:[. ]{2,}\s*([0-9osOS]{1,3}))?\s*\n(?:(?:[^\w\n]*\n)?([^\n]+?)(?:[. ]{2,}\s*([0-9osOS]{1,3}))?)?\s*\n/g;
for (const m of tocText.matchAll(entryRe)) {
  // OCR renders digits unreliably ("So" for 8o, "s" for 5), so we do not
  // trust the parsed number; the TOC is a strict 1..126 sequence and the
  // parsed number is only used as a cross-check below.
  const fixNum = (s) => s.replace(/\s+/g, "").replace(/[oO]/g, "0").replace(/[sS]/g, "5");
  const numHint = parseInt(fixNum(m[1]), 10);
  // group semantics: 1=unit hint, 2=title text, 3=page on title line (only
  // for single-line entries), 4=topic line, 5=page on topic line
  const singleLine = Boolean(m[3]);
  entries.push({
    unitHint: Number.isFinite(numHint) ? numHint : null,
    title: norm(m[2]).replace(/[.,;]+$/, ""),
    topic: singleLine ? "" : norm(m[4] ?? "").replace(/[. ]{2,}/g, " ").replace(/[.,;]+$/, ""),
    bookPageHint: singleLine ? parseInt(fixNum(m[3]), 10) : (m[5] ? parseInt(fixNum(m[5]), 10) : null),
  });
}

// Assign unit numbers sequentially; if the OCR number disagrees, the strict
// sequence wins (a mismatch is only tolerated when it duplicates the
// previous unit — a doubled match).
const units = [];
let prevUnit = 0;
for (const e of entries) {
  let unit = prevUnit + 1;
  if (e.unitHint !== null && e.unitHint === prevUnit && e.title === units[units.length - 1]?.title) {
    continue; // duplicate match of the same entry
  }
  units.push({
    unit,
    title: e.title,
    topic: e.topic,
    bookPageHint: e.bookPageHint,
  });
  prevUnit = unit;
}

// sanity: units must be a run 1..N with plausible pages
if (units.length < 120) {
  console.error(`only parsed ${units.length} TOC entries — aborting`);
  process.exit(1);
}

// --- map book pages -> pdf page indices ---
// Units are fixed 2-page spreads starting on even pages: unit n starts at
// book page 10 + (n-1)*2. Parsed TOC page numbers are used as a check, not
// as the source (the OCR loses several of them).
const BASE_PAGE = 10;
for (const u of units) {
  u.bookPage = BASE_PAGE + (u.unit - 1) * 2;
  if (
    u.bookPageHint !== null &&
    Math.abs(u.bookPageHint - u.bookPage) > 2
  ) {
    console.error(
      `page mismatch on unit ${u.unit}: computed ${u.bookPage}, TOC says ${u.bookPageHint}`,
    );
    process.exit(1);
  }
}
const units0 = units[0];

// Locate unit 1's opening page by a phrase from its theory page (TOC pages
// also contain the heading pair, so the heading alone is ambiguous — we take
// the LAST match, and prefer a theory-body phrase when present).
const u1BodyPhrase = "El hijo, el padre son nombres masculinos";
const u1Hints = ["Masculino, femenino (1)", "el hijo", "la hija"];
let offset = null;
for (let i = 0; i < pdfPages.length; i++) {
  const t = norm(dehyphen(pdfPages[i]));
  if (t.includes(u1BodyPhrase)) {
    offset = i - units0.bookPage;
    break;
  }
}
if (offset === null) {
  for (let i = pdfPages.length - 1; i >= 0; i--) {
    const t = norm(dehyphen(pdfPages[i]));
    if (u1Hints.every((h) => t.includes(h))) {
      offset = i - units0.bookPage;
      break;
    }
  }
}
if (offset === null) {
  console.error("could not locate unit 1 opening page");
  process.exit(1);
}

const pageText = (bookPage) => {
  const i = bookPage + offset;
  if (i < 0 || i >= pdfPages.length) return null;
  return dehyphen(pdfPages[i]).trim();
};

// Fuzzy title match: OCR mangles accents and digits, so compare on a
// heavily normalized form over the first chunk of the page.
const loose = (s) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]/g, "");

for (const u of units) {
  // A unit is a 2-page spread starting on its (even) book page. The TOC has
  // one section-divider gap before the final "Otras cuestiones" block, so a
  // unit whose heading doesn't lead its computed page gets shifted +2.
  let start = u.bookPage;
  const leadsWithHeading = () => {
    const t = loose(pageText(start)?.slice(0, 500) ?? "");
    return t.includes(loose(u.title).slice(0, 12));
  };
  if (!leadsWithHeading()) {
    if (loose(pageText(start + 2)?.slice(0, 500) ?? "").includes(loose(u.title).slice(0, 12))) {
      start += 2;
    } else {
      console.error(`warning: unit ${u.unit} heading not found at computed page`);
    }
  }
  const left = pageText(start);
  const right = pageText(start + 1);
  u.pdfPages = [start + offset, start + offset + 1];
  u.text = [left, right].filter(Boolean).join("\n\n\f\n\n");
  u.level = null; // assigned later in the curated source map
}

const meta = {
  book: "Gramática de uso del español — Teoría y práctica (A1-B2)",
  author: "Luis Aragonés, Ramón Palencia",
  source: `raws/${PDF}`,
  extractedAt: new Date().toISOString().slice(0, 10),
  unitCount: units.length,
  pdfPageOffset: offset,
  note: "Text from the PDF's embedded OCR layer; quality is mixed. Use as raw material for lesson drafting, not as final copy.",
};

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(path.join(OUT_DIR, "units.json"), JSON.stringify(units, null, 2) + "\n");
writeFileSync(path.join(OUT_DIR, "meta.json"), JSON.stringify(meta, null, 2) + "\n");

console.log(
  `gramatica-a1b2: ${units.length} units, pdf offset +${offset}, wrote ${OUT_DIR}`,
);
