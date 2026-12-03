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

// --- HTML helpers ---
const decode = (s) =>
  s
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, n) => String.fromCodePoint(parseInt(n, 16)));

// --- parse the epub's own Contents page for titles + TOC descriptions ---
// Structure: <div class="toc_chap"><a href="FILE">TITLE</a></div> followed by
// an optional <p class="toc">DESCRIPTION</p>.
const tocHtml = read("OEBPS/Madr_9780307754875_epub_toc_r1.htm");
const tocBySrc = new Map();
{
  const entryRe =
    /<div class="toc_chap"><a class="hlink" href="([^"]+)">([\s\S]*?)<\/a><\/div>(?:\s*<p class="toc">([\s\S]*?)<\/p>)?/g;
  for (const m of tocHtml.matchAll(entryRe)) {
    const src = m[1].replace(/^OEBPS\//, "").replace(/#.*$/, "");
    const title = decode(m[2].replace(/<[^>]+>/g, "")).trim();
    const desc = m[3] ? decode(m[3].replace(/<[^>]+>/g, "")).trim() : null;
    if (!tocBySrc.has(src)) tocBySrc.set(src, { title, desc });
  }
}

// --- HTML → text ---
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

  const tocEntry = tocBySrc.get(key);
  const title = tocEntry?.title ?? (text.split("\n")[0] || key).slice(0, 80);
  const isLesson = /_c\d\d_r1\.htm$/.test(key); // chapter files: c01..c45
  lessons.push({
    order: lessons.length + 1,
    src: key,
    title,
    tocDescription: tocEntry?.desc ?? null,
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
