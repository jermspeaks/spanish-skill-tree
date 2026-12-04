#!/usr/bin/env node
/**
 * Extract the Paco Ardit "Spanish Novels" graded-reader bundles
 * (raws/{A1..C2} Bundle*.epub) into normalized JSON under
 * content/extracted/graded-readers/.
 *
 * Each bundle contains 3-5 novellas. TOC layouts vary across bundles
 * (koboSpan-style vs plain anchors; one file per story vs title page +
 * numbered chapters), so the extractor:
 *   1. parses toc.xhtml anchors in order,
 *   2. classifies labels: story titles vs "Capítulo N" chapters vs
 *      front/back matter,
 *   3. pulls paragraphs out of each story's files (one <p> = one paragraph,
 *      inline spans joined).
 *
 * Output per level:
 *   content/extracted/graded-readers/{level}.json — stories with chapters
 *     (title, paragraphs), word counts
 *   content/extracted/graded-readers/meta.json
 */
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";

const RAW = "raws";
const OUT_DIR = "content/extracted/graded-readers";

const bundles = readdirSync(RAW)
  .filter((f) => /Bundle.*\.epub$/i.test(f) && /^(A[12]|B[12]|C[12])\b/i.test(f))
  .sort();
if (bundles.length === 0) {
  console.error("no graded-reader bundles found in raws/");
  process.exit(1);
}

// --- helpers ---
const decode = (s) =>
  s
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, n) => String.fromCodePoint(parseInt(n, 16)));

const stripTags = (s) => decode(s.replace(/<[^>]+>/g, ""));

const normLabel = (s) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

// Front/back matter that is not a story title.
const SKIP_PATTERNS = [
  /^titulo$/,
  /^pagina de titulo$/,
  /spanish novels bundles/i,
  /^24 free resources/i,
  /books.*the author/i,
  /^free online/i,
  /^audiobook/i,
  /^who should read/i,
  /share your comments/i,
  /^other book/i,
  /series website/i,
  /^upper-intermediates/i,
  /^pre-intermediates/i,
  /^intermediates/i,
  /^advanced learners/i,
  /^high advanced/i,
  /how to learn/i,
  /^bonus/i,
];
const isSkip = (label) => SKIP_PATTERNS.some((re) => re.test(normLabel(label)));
const isChapterLabel = (label) => /^(cap[íi]tulo|chapter)\b/i.test(label.trim());

const tmp = mkdtempSync(join(tmpdir(), "graded-readers-"));

// --- extract heading/paragraph blocks from one xhtml file ---
// Chapter headings are <h1> in some bundles and styled <p> in others, so
// pull both in document order and let the story loop classify them.
const extractBlocks = (html) => {
  const blocks = [];
  for (const m of html.matchAll(/<(h[1-6]|p)[^>]*>([\s\S]*?)<\/\1>/gi)) {
    const text = stripTags(m[2]).replace(/\s+/g, " ").trim();
    if (text.length > 0) blocks.push(text);
  }
  return blocks;
};

const isChapterHeading = (text) => /^(cap[íi]tulo\s+\d+|chapter\s+\d+)[.:]?\s*$/i.test(text);

const countWords = (text) => (text.match(/[a-záéíóúüñ]+/gi) ?? []).length;

// --- per bundle ---
const results = [];
for (const file of bundles) {
  const level = file.match(/^(A[12]|B[12]|C[12])\b/i)[1].toUpperCase();
  const dir = join(tmp, level);
  execFileSync("ditto", ["-x", "-k", join(RAW, file), dir], { stdio: "pipe" });

  // toc.xhtml → ordered anchors {href, label}
  const tocHtml = readFileSync(join(dir, "toc.xhtml"), "utf8");
  const anchors = [];
  for (const m of tocHtml.matchAll(/<a\s+[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi)) {
    const href = m[1].replace(/#.*$/, "");
    const label = stripTags(m[2]).replace(/\s+/g, " ").trim();
    if (href && label) anchors.push({ href, label });
  }
  if (anchors.length === 0) {
    console.error(`${level}: no TOC anchors found — skipping`);
    continue;
  }

  // Walk the TOC: story titles vs chapter labels vs skip-listed matter.
  const stories = [];
  for (const a of anchors) {
    if (isSkip(a.label)) continue;
    if (isChapterLabel(a.label)) {
      const current = stories[stories.length - 1];
      if (current) current.chapterHrefs.push(a.href);
      continue;
    }
    stories.push({ title: a.label, titleHref: a.href, chapterHrefs: [] });
  }
  if (stories.length < 3) {
    console.error(`${level}: only ${stories.length} stories found — aborting this bundle`);
    continue;
  }

  // Pull text per story. A "Capítulo N" block starts a new chapter — but a
  // RUN of consecutive headings is the story's own mini-TOC (single-file
  // bundles), so only a heading followed by real content opens a chapter.
  const seen = new Set();
  for (const story of stories) {
    story.chapters = [];
    let current = { title: "", paragraphs: [] };
    let pendingHeading = null;
    const flushChapter = () => {
      if (current.paragraphs.length > 0) story.chapters.push(current);
    };
    for (const href of [story.titleHref, ...story.chapterHrefs]) {
      if (seen.has(`${level}/${href}`)) continue;
      seen.add(`${level}/${href}`);
      let html;
      try {
        html = readFileSync(join(dir, href), "utf8");
      } catch {
        continue;
      }
      for (const text of extractBlocks(html)) {
        if (isChapterHeading(text)) {
          // A pending heading followed by another heading was mini-TOC noise.
          if (pendingHeading !== null) {
            pendingHeading = null;
          } else {
            flushChapter();
          }
          current = { title: text, paragraphs: [] };
          pendingHeading = text;
          continue;
        }
        if (pendingHeading !== null) {
          pendingHeading = null; // heading confirmed by real content
        }
        if (text !== story.title) current.paragraphs.push(text);
      }
    }
    // A trailing pending heading with no content after it is noise.
    flushChapter();
    story.chapters = story.chapters.filter((c) => c.paragraphs.length > 0);
    if (story.chapters.length === 0) {
      story.chapters = [{ title: "", paragraphs: [] }];
      console.error(`${level}: no paragraphs extracted for "${story.title}"`);
    }
    story.wordCount = story.chapters.reduce(
      (n, c) => n + c.paragraphs.reduce((n2, p) => n2 + countWords(p), 0),
      0,
    );
    delete story.titleHref;
    delete story.chapterHrefs;
  }

  results.push({
    level,
    source: `raws/${file}`,
    stories,
  });
  console.log(
    `${level}: ${stories.length} stories, ${stories.reduce((n, s) => n + s.wordCount, 0).toLocaleString()} words`,
  );
}

// --- write ---
const meta = {
  series: "Spanish Novels (Paco Ardit)",
  extractedAt: new Date().toISOString().slice(0, 10),
  levels: results.map((r) => ({
    level: r.level,
    storyCount: r.stories.length,
    wordCount: r.stories.reduce((n, s) => n + s.wordCount, 0),
    source: r.source,
  })),
  note: "Spanish-only text (no translations in the readers). Use as reading material gated by level + known vocab; sentences can seed the reading bank after curation.",
};

mkdirSync(OUT_DIR, { recursive: true });
for (const r of results) {
  writeFileSync(join(OUT_DIR, `${r.level}.json`), JSON.stringify(r, null, 2) + "\n");
}
writeFileSync(join(OUT_DIR, "meta.json"), JSON.stringify(meta, null, 2) + "\n");

rmSync(tmp, { recursive: true, force: true });

const totalStories = results.reduce((n, r) => n + r.stories.length, 0);
const totalWords = results.reduce(
  (n, r) => n + r.stories.reduce((n2, s) => n2 + s.wordCount, 0),
  0,
);
console.log(`graded-readers: ${results.length} bundles, ${totalStories} stories, ${totalWords.toLocaleString()} words → ${OUT_DIR}`);
