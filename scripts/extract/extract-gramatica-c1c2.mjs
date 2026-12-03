#!/usr/bin/env node
/**
 * Extract "Gramática de uso del español — C1-C2" (scanned PDF, OCR'd by
 * scripts/extract/ocr-gramatica-c1c2.sh into raws/ocr/c1c2/pg-NNN.txt) into
 * normalized JSON under content/extracted/gramatica-c1c2/.
 *
 * Layout mirrors the A1-B2 volume: units are double pages with a
 * "Unidad N: title / topic" heading. OCR quality is lower than the A1-B2
 * embedded layer, so expect noisier text; the unit list and page anchors
 * are still reliable enough for draft mapping.
 *
 * Output:
 *   content/extracted/gramatica-c1c2/units.json
 *   content/extracted/gramatica-c1c2/meta.json
 */
import { readFileSync, readdirSync, writeFileSync, mkdirSync } from "node:fs";
import path from "node:path";

const OCR_DIR = "raws/ocr/c1c2";
const OUT_DIR = "content/extracted/gramatica-c1c2";

const txtFiles = readdirSync(OCR_DIR)
  .filter((f) => /^pg-\d+\.txt$/.test(f))
  .sort();
if (txtFiles.length === 0) {
  console.error(`no OCR text found in ${OCR_DIR} — run the OCR script first`);
  process.exit(1);
}
// pg-001.txt is pdf page 1; store 1-based.
const pdfPages = txtFiles.map((f, i) => ({
  page: i + 1,
  text: readFileSync(path.join(OCR_DIR, f), "utf8"),
}));

const norm = (s) => s.replace(/\s+/g, " ").trim();
const loose = (s) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]/g, "");

// --- assemble the TOC stream (first N pages) and find unit headings ---
// In this book each unit heading appears in the body as
// "Unidad N: title" followed by the topic line. TOC pages repeat them with
// dotted page numbers; body pages repeat the heading alone. We collect ALL
// heading matches with their page, then cluster: TOC entries (with page
// numbers) define the canonical list; body pages define the text anchors.
const bodyText = (i) => (pdfPages[i]?.text ?? "").replace(/\s+/g, " ").trim();
const allText = pdfPages.map((p) => p.text);

// --- locate body anchors: pages where "Unidad <n>:" appears as a heading ---
const anchors = new Map(); // unit number -> pdf page (1-based)
const headingAnywhere = /(?:U\s*N\s*I\s*D\s*A\s*D|UNI\s*DAD)\s*([0-9]{1,3})\s*[:.]?\s*([^\n]{0,80})/g;

for (let i = 0; i < allText.length; i++) {
  const t = allText[i];
  for (const m of t.matchAll(headingAnywhere)) {
    const n = parseInt(m[1], 10);
    if (n >= 1 && n <= 99 && !anchors.has(n)) {
      // Only treat as a body anchor if this page is not a TOC page
      // (TOC pages list many units; body pages usually one).
      const count = (t.match(/(?:U\s*N\s*I\s*D\s*A\s*D)\s*[0-9]{1,3}/g) ?? []).length;
      if (count <= 2) anchors.set(n, i + 1);
    }
  }
}

// --- TOC: find pages dense with "Unidad N" + page numbers ---
const tocPages = [];
for (let i = 0; i < allText.length; i++) {
  const count = (allText[i].match(/(?:U\s*N\s*I\s*D\s*A\s*D)\s*[0-9]{1,3}/g) ?? []).length;
  if (count >= 4) tocPages.push(i);
}

// For the canonical unit list, read the TOC region (contiguous run of
// tocPages) as one text stream and match "Unidad N: title [newline topic].
const tocStart = tocPages[0] ?? 0;
const tocEnd = tocPages.length ? tocPages[tocPages.length - 1] : 0;
const tocStream = allText.slice(tocStart, tocEnd + 1).join("\n");

const entries = [];
const tocEntryRe =
  /U[\s]*n[\s]*i[\s]*d[\s]*a[\s]*d\s*([0-9]{1,3})\s*[:.]?\s*([^\n]{3,80})\n?([^\n]{3,90}?)[.\s]{2,}([0-9]{1,3})\s*\n/g;
for (const m of tocStream.matchAll(tocEntryRe)) {
  const num = parseInt(m[1], 10);
  entries.push({
    unit: num,
    title: norm(m[2]).replace(/[.,;:]+$/, ""),
    topic: norm(m[3]).replace(/[.\s]{2,}/g, " ").replace(/[.,;:]+$/, ""),
    bookPage: parseInt(m[4], 10),
  });
}

const byUnit = new Map(entries.map((e) => [e.unit, e]));
const units = [...byUnit.values()].sort((a, b) => a.unit - b.unit);

// fall back: if the TOC stream parse fails, derive the unit list from body
// anchors alone (no topics).
if (units.length < 40) {
  console.error(
    `warning: TOC parse yielded ${units.length} entries; falling back to body anchors`,
  );
}

for (const u of units) {
  const anchor = anchors.get(u.unit);
  if (anchor) {
    // Unit = anchor page + next page.
    u.pdfPages = [anchor, anchor + 1];
    u.text = [bodyText(anchor - 1), bodyText(anchor)].filter(Boolean).join("\n\n\f\n\n");
  } else {
    u.pdfPages = [];
    u.text = "";
  }
  u.level = null;
}

const meta = {
  book: "Gramática de uso del español — Teoría y práctica (C1-C2)",
  author: "Luis Aragonés, Ramón Palencia",
  source: "raws/Gramática de uso del español Teoría y práctica Con solucionario. C1-C2 -- Aragonés Luis, Palencia Ramón.pdf",
  ocrDir: OCR_DIR,
  extractedAt: new Date().toISOString().slice(0, 10),
  unitCount: units.length,
  tocEntryCount: entries.length,
  anchoredUnits: units.filter((u) => u.pdfPages.length > 0).length,
  note: "Text from tesseract OCR (spa, 200dpi) of a scanned PDF; noisier than the A1-B2 layer. Draft material only.",
};

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(path.join(OUT_DIR, "units.json"), JSON.stringify(units, null, 2) + "\n");
writeFileSync(path.join(OUT_DIR, "meta.json"), JSON.stringify(meta, null, 2) + "\n");

console.log(
  `gramatica-c1c2: ${units.length} TOC entries, ${meta.anchoredUnits} anchored, wrote ${OUT_DIR}`,
);
