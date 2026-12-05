import { Hono } from "hono";
import { z } from "zod";
import type { AppEnv } from "../middleware/access";
import {
  enDefinitionUrl,
  esWikitextUrl,
  genderFromWikitext,
  glossesFromWiktionary,
  localVariants,
  WIKTIONARY_UA,
  wikitextFromResponse,
} from "../dictionary";

export const dictionaryRoutes = new Hono<AppEnv>();

/**
 * Word lookup for the reader's add-word flow, and on-demand sentence
 * translation (revealed only when tapped).
 *
 * GET  /api/dictionary/lookup?term= — own dictionary → Wiktionary → AI
 * POST /api/reading/translate      — es→en via Workers AI m2m100
 */

const lookupRowSchema = z.object({
  term: z.string(),
  translation: z.string(),
  part_of_speech: z.string().nullable(),
  gender: z.string().nullable(),
});

const normGender = (g: string | null): "m" | "f" | null => (g === "m" || g === "f" ? g : null);

const aiTranslateSchema = z.object({
  translated_text: z.string(),
});

/** One Workers AI translation: a single Spanish text → English. */
async function translateOne(env: AppEnv["Bindings"], sentence: string): Promise<string> {
  const raw = await env.AI.run("@cf/meta/m2m100-1.2b", {
    text: sentence,
    source_lang: "spanish",
    target_lang: "english",
  });
  return aiTranslateSchema.parse(raw).translated_text;
}

dictionaryRoutes.get("/api/dictionary/lookup", async (c) => {
  const q = (c.req.query("term") ?? "").trim();
  if (q.length === 0 || q.length > 60) {
    return c.json({ source: "none", term: q, gender: null, entries: [] });
  }
  const db = c.env.DB;

  // Tier 1 — our own dictionary (exact, then article-stripped noun).
  for (const t of localVariants(q)) {
    const row = await db
      .prepare(
        "SELECT term, translation, part_of_speech, gender FROM vocabulary WHERE lower(term) = ? LIMIT 1",
      )
      .bind(t)
      .first();
    const parsed = lookupRowSchema.safeParse(row);
    if (parsed.success) {
      return c.json({
        source: "dictionary",
        term: parsed.data.term,
        gender: normGender(parsed.data.gender),
        entries: [{ pos: parsed.data.part_of_speech ?? "word", gloss: parsed.data.translation }],
      });
    }
  }

  // Tier 2 — Wiktionary: English glosses + noun gender, in parallel.
  const headers = { "User-Agent": WIKTIONARY_UA, Accept: "application/json" };
  const [enRes, esRes] = await Promise.allSettled([
    fetch(enDefinitionUrl(q), { headers }),
    fetch(esWikitextUrl(q), { headers }),
  ]);

  let entries: { pos: string; gloss: string }[] = [];
  if (enRes.status === "fulfilled" && enRes.value.ok) {
    const json: unknown = await enRes.value.json().catch(() => null);
    if (json) entries = glossesFromWiktionary(json);
  }
  let gender: "m" | "f" | null = null;
  if (esRes.status === "fulfilled" && esRes.value.ok) {
    const json: unknown = await esRes.value.json().catch(() => null);
    const wikitext = json ? wikitextFromResponse(json) : null;
    if (wikitext) gender = genderFromWikitext(wikitext);
  }
  if (entries.length > 0 || gender !== null) {
    return c.json({ source: "wiktionary", term: q, gender, entries });
  }

  // Tier 3 — machine translation of the bare word.
  try {
    const translation = await translateOne(c.env, q);
    if (translation) {
      return c.json({ source: "ai", term: q, gender, entries: [{ pos: "word", gloss: translation }] });
    }
  } catch {
    // AI unavailable — fall through to an empty result.
  }

  return c.json({ source: "none", term: q, gender: null, entries: [] });
});

const translateBodySchema = z.object({
  sentences: z.array(z.string().min(1).max(600)).min(1).max(10),
});

dictionaryRoutes.post("/api/reading/translate", async (c) => {
  const { sentences } = translateBodySchema.parse(await c.req.json());
  const translations: string[] = [];
  for (const s of sentences) translations.push(await translateOne(c.env, s));
  return c.json({ translations });
});
