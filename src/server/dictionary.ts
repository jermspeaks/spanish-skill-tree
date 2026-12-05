/**
 * Word lookup for the reader's add-word flow, layered:
 *
 *   1. our own dictionary (D1) — curated, carries gender for seed nouns
 *   2. Wiktionary — English glosses (en.wikt REST definitions) + noun
 *      gender (es.wikt wikitext "sustantivo femenino/masculino" headings)
 *   3. Workers AI translation — fallback when Wiktionary has nothing
 *
 * The parsing pieces are pure and unit-tested; the route composes them
 * with DB + fetch. Every external response is zod-validated before use.
 */

import { z } from "zod";

export type LookupEntry = { pos: string; gloss: string };

export type LookupResult = {
  source: "dictionary" | "wiktionary" | "ai" | "none";
  term: string;
  gender: "m" | "f" | null;
  entries: LookupEntry[];
};

/** Strip the article the seed dictionary prefixes to noun terms. */
export function stripArticle(term: string): string {
  return term.replace(/^(el|los|la|las)\s+/i, "");
}

/** Strip HTML tags and entities from a Wiktionary definition snippet. */
export function stripHtml(html: string): string {
  return html
    .replace(/<[^>]*>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Noun gender from es.wiktionary wikitext (POS headings carry it:
 * "==== {{sustantivo femenino|es}} ===="). Both-gender entries
 * ("masculino o femenino") are genuinely ambiguous → null.
 */
export function genderFromWikitext(wikitext: string): "m" | "f" | null {
  const both = wikitext.match(/sustantivo\s+(masculino|femenino)\s+o\s+(masculino|femenino)/);
  if (both && both[1] !== both[2]) return null;
  const f = /sustantivo\s+femenino/.test(wikitext);
  const m = /sustantivo\s+masculino/.test(wikitext);
  if (f && !m) return "f";
  if (m && !f) return "m";
  return null;
}

/** en.wiktionary definitions response: { "es": [ {partOfSpeech, definitions} ] }. */
const wiktionaryDefSchema = z.record(
  z.string(),
  z.array(
    z.object({
      partOfSpeech: z.string(),
      language: z.string(),
      definitions: z.array(z.object({ definition: z.string() })).min(1),
    }),
  ),
);

/**
 * Pick usable English glosses for the Spanish entry: real POS entries
 * only ("Noun", "Verb"…), skipping inflection-of entries — a tapped
 * inflected form ("casas") often only has those, and "inflection of
 * casar" is not a translation the user can save.
 */
export function glossesFromWiktionary(response: unknown): LookupEntry[] {
  const parsed = wiktionaryDefSchema.safeParse(response);
  if (!parsed.success) return [];
  const out: LookupEntry[] = [];
  for (const group of parsed.data.es ?? []) {
    if (group.language !== "Spanish") continue;
    const pos = group.partOfSpeech.toLowerCase();
    if (pos === "spanish") continue;
    for (const def of group.definitions.slice(0, 2)) {
      const gloss = stripHtml(def.definition);
      if (gloss.length === 0) continue;
      // Pure inflection senses ("first-person singular present indicative
      // of librar") aren't translations — skip them.
      if (/^(first|second|third|feminine|masculine|inflection)\b.*\bof\b/i.test(gloss)) continue;
      if (/^(present|past|future|conditional|imperative|plural|singular)\b.*\bof\b/i.test(gloss)) {
        continue;
      }
      out.push({ pos, gloss });
      break;
    }
  }
  return out.slice(0, 4);
}

/** Shape of the es.wiktionary raw-wikitext query response. */
const esWikitextSchema = z.object({
  query: z
    .object({
      pages: z.array(
        z.object({
          revisions: z
            .array(
              z.object({
                slots: z.object({
                  main: z.object({ content: z.string() }),
                }),
              }),
            )
            .optional(),
        }),
      ),
    })
    .optional(),
});

export function wikitextFromResponse(response: unknown): string | null {
  const parsed = esWikitextSchema.safeParse(response);
  if (!parsed.success) return null;
  return parsed.data.query?.pages[0]?.revisions?.[0]?.slots?.main?.content ?? null;
}

/** Wiktionary URLs (kept here so the route stays thin). */
export function enDefinitionUrl(term: string): string {
  return `https://en.wiktionary.org/api/rest_v1/page/definition/${encodeURIComponent(term)}`;
}

export function esWikitextUrl(term: string): string {
  return (
    "https://es.wiktionary.org/w/api.php?action=query&prop=revisions&rvslots=main" +
    `&rvprop=content&format=json&formatversion=2&redirects=1&titles=${encodeURIComponent(term)}`
  );
}

export const WIKTIONARY_UA = "spanish-star-path (personal learning app; contact via repo)";

/** Local dictionary match: exact term, article variants, or el/la-prefixed noun. */
export function localVariants(term: string): string[] {
  const lower = term.toLowerCase();
  const stripped = stripArticle(lower);
  const variants = [lower];
  if (stripped !== lower) variants.push(stripped);
  // Seed nouns are stored with the article ("el libro"); a tapped bare
  // noun needs el/la probes to reach them.
  if (!lower.startsWith("el ") && !lower.startsWith("la ")) {
    variants.push(`el ${lower}`, `la ${lower}`);
  }
  return variants;
}
