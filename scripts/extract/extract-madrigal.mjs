#!/usr/bin/env node
/**
 * Extract Madrigal's Magic Key to Spanish (epub in raws/) into normalized JSON
 * under content/extracted/madrigal/.
 *
 * The epub is clean HTML, so this is mostly: unzip in memory, walk the spine
 * (reading order from the OPF), strip tags into markdown-ish text, and capture
 * the TOC descriptions from the NCX.
 *
 * Output:
 *   content/extracted/madrigal/lessons.json — ordered lessons with text
 *   content/extracted/madrigal/meta.json    — book info + extraction stamp
 *
 * Re-run any time; output is deterministic (derived from the epub only).
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
import path from "node:path";

const RAW = "raws";
const EPUB = "Madrigal's Magic Key to Spanish _ A Creative and Proven -- Margarita Madrigal.epub";
const OUT_DIR = "content/extracted/madrigal";

// --- unzip to a temp dir (system zip is available on macOS) ---
const tmp = path.join("raws", ".tmp-madrigal");
execFileSync("rm", ["-rf", tmp]);
execFileSync("ditto", ["-x", "-k", path.join(RAW, EPUB), tmp], { stdio: "pipe" });

const read = (p) => readFileSync(path.join(tmp, p), "utf8");

// --- parse the OPF for spine order ---
const opfPath = "Madr_9780307754875_epub_opf_r1.opf";
const opf = read(opfPath);
const manifest = new Map();
for (const m of opf.matchAll(/<item\s+[^>]*>/g)) {
  const tag = m[0];
  const id = tag.match(/id="([^"]+)"/)?.[1];
  const href = tag.match(/href="([^"]+)"/)?.[1];
  if (id && href) manifest.set(id, href);
}
const spine = [...opf.matchAll(/<itemref\s+[^>]*idref="([^"]+)"/g)].map((m) => m[1]);

// --- parse the NCX for titles + TOC descriptions ---
const ncx = read("Madr_9780307754875_epub_ncx_r1.ncx");
const toc = [];
const navPoints = [...ncx.matchAll(/<navPoint[^>]*>([\s\S]*?)<\/navPoint>/g)];
for (const np of navPoints) {
  const src = np[1].match(/content src="([^"]+)"/)?.[1] ?? "";
  const label = [...np[1].matchAll(/<text>([^<]*)<\/text>/g)].map((m) => m[1]);
  // navPoints can nest; the last <text> is the description when present
  toc.push({ src, label });
}

const tocBySrc = new Map();
for (const t of toc) {
  const key = t.src.replace(/^OEBPS\//, "");
  const prev = tocBySrc.get(key);
  // keep the longest label set per src (outer navPoint wraps children)
  if (!prev || t.label.length > prev.label.length) tocBySrc.set(key, t.label);
}

// --- HTML → text ---
const decode = (s) =>
  s
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, n) => String.fromCodePoint(parseInt(n, 16)));

const htmlToText = (html) => {
  let s = html
    .replace(/<(script|style)[\s\S]*?<\/\1>/gi, "")
    .replace(/<img[^>]*>/gi, "[img]")
    .replace(/<(h\d)[^>]*>/gi, "\n\n## ")
    .replace(/<\/h\d>/gi, "\n\n")
    .replace(/<p[^>]*>/gi, "\n\n")
    .replace(/<\/p>/gi, "")
    .replace(/<br[^>]*>/gi, "\n")
    .replace(/<li[^>]*>/gi, "\n- ")
    .replace(/<\/(div|blockquote|tr|table)>/gi, "\n")
    .replace(/<td[^>]*>/gi, " | ");
  s = decode(s).replace(/<[^>]+>/g, "");
  return s
    .replace(/[ \t]+/g, " ")
    .replace(/ *\n */g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
};

// --- walk the spine, keeping only lesson/content pages ---
const lessons = [];
for (const id of spine) {
  const href = manifest.get(id);
  if (!href) continue;
  const key = href.replace(/^OEBPS\//, "");
  const html = read(href.startsWith("OEBPS/") ? href : `OEBPS/${href}`);
  const text = htmlToText(html);
  if (text.length < 200) continue; // cover, title page, blanks

  const labels = tocBySrc.get(key) ?? [];
  // First label is the display title ("12. Lección Número Doce"); the rest
  // (when present) are the TOC description bullets.
  const isLesson = /^Lección/i.test(labels[0] ?? "") || /Lecci/i.test(key);
  lessons.push({
    order: lessons.length + 1,
    src: key,
    title: labels[0] ?? (text.split("\n")[0] || key).slice(0, 80),
    tocDescription: labels.slice(1).join(" ") || null,
    kind: isLesson ? "lesson" : "front-matter",
    text,
  });
}

const meta = {
  book: "Madrigal's Magic Key to Spanish",
  author: "Margarita Madrigal",
  source: `raws/${EPUB}`,
  extractedAt: new Date().toISOString().slice(0, 10),
  lessonCount: lessons.filter((l) => l.kind === "lesson").length,
};

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(path.join(OUT_DIR, "lessons.json"), JSON.stringify(lessons, null, 2) + "\n");
writeFileSync(path.join(OUT_DIR, "meta.json"), JSON.stringify(meta, null, 2) + "\n");
execFileSync("rm", ["-rf", tmp]);

console.log(
  `madrigal: wrote ${lessons.length} sections (${meta.lessonCount} lessons) to ${OUT_DIR}`,
);
