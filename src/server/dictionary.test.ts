import { describe, expect, it } from "vitest";
import {
  genderFromWikitext,
  glossesFromWiktionary,
  localVariants,
  stripArticle,
  stripHtml,
  wikitextFromResponse,
} from "./dictionary";

describe("stripHtml", () => {
  it("reduces wikilink definitions to their text", () => {
    expect(stripHtml('<a rel="mw:WikiLink" href="/wiki/house" title="house">house</a>')).toBe(
      "house",
    );
  });

  it("decodes entities and collapses whitespace", () => {
    expect(stripHtml("dog&#39;s &amp; cats\n <b>home</b>")).toBe("dog's & cats home");
  });
});

describe("genderFromWikitext", () => {
  it("reads es.wiktionary POS headings", () => {
    expect(genderFromWikitext("==== {{sustantivo femenino|es}} ====\n{{es.sust}}")).toBe("f");
    expect(genderFromWikitext("==== {{sustantivo masculino|es}} ====")).toBe("m");
  });

  it("returns null for both-gender and non-noun entries", () => {
    expect(genderFromWikitext("{{sustantivo masculino o femenino|es}}")).toBeNull();
    expect(genderFromWikitext("=== {{verbo|es}} ===\nhacer")).toBeNull();
    expect(genderFromWikitext("")).toBeNull();
  });
});

describe("glossesFromWiktionary", () => {
  it("keeps Spanish entries and drops inflection-only ones", () => {
    const result = glossesFromWiktionary({
      es: [
        {
          partOfSpeech: "Noun",
          language: "Spanish",
          definitions: [{ definition: '<a href="/wiki/house">house</a>' }],
        },
        {
          partOfSpeech: "Verb",
          language: "Spanish",
          definitions: [
            {
              definition:
                "inflection of <i>casar</i>: third-person singular present indicative",
            },
          ],
        },
        {
          partOfSpeech: "Verb",
          language: "Spanish",
          definitions: [
            {
              definition:
                "first-person singular present indicative of <i>librar</i>",
            },
          ],
        },
        {
          partOfSpeech: "Noun",
          language: "English",
          definitions: [{ definition: "an English sense, ignored" }],
        },
      ],
      pt: [
        {
          partOfSpeech: "Noun",
          language: "Portuguese",
          definitions: [{ definition: "casa portuguesa" }],
        },
      ],
    });
    expect(result).toEqual([{ pos: "noun", gloss: "house" }]);
  });

  it("returns [] for malformed responses", () => {
    expect(glossesFromWiktionary(null)).toEqual([]);
    expect(glossesFromWiktionary({})).toEqual([]);
  });
});

describe("wikitextFromResponse", () => {
  it("extracts the Spanish wikitext slot", () => {
    expect(
      wikitextFromResponse({
        query: { pages: [{ revisions: [{ slots: { main: { content: "== casa ==" } } }] }] },
      }),
    ).toBe("== casa ==");
  });

  it("handles missing pages and revisions", () => {
    expect(wikitextFromResponse({ query: { pages: [{}] } })).toBeNull();
    expect(wikitextFromResponse(null)).toBeNull();
  });
});

describe("localVariants", () => {
  it("probes el/la prefixes to reach article-bearing seed terms", () => {
    expect(localVariants("casa")).toEqual(["casa", "el casa", "la casa"]);
    expect(localVariants("el libro")).toEqual(["el libro", "libro"]);
  });
});

describe("stripArticle", () => {
  it("removes the seed-dictionary article", () => {
    expect(stripArticle("La ventana")).toBe("ventana");
    expect(stripArticle("los ojos")).toBe("ojos");
  });
});
