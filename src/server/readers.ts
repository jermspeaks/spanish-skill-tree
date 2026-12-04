import type { VocabKnowledge } from "./reading";
import { normalizeToken } from "./grade";
import { READER_STORIES } from "./readers-data.generated";
import { conjugate, reflexiveBase, TENSES, PERSONS } from "./conjugate";

/**
 * Graded-reader support. Pure functions over story token data (generated)
 * and the reader's dictionary state — unit-tested, no DB or framework here.
 *
 * Story TEXT lives in public/readers/{id}.json (client-fetched); this module
 * works from meta + distinct-token frequencies. Coverage is a soft "fit"
 * signal (no locks): how much of a story reads within the learner's
 * dictionary, counting closed-class function words as known.
 */

export type { VocabKnowledge } from "./reading";

export type StoryMeta = {
  id: string;
  level: string;
  title: string;
  wordCount: number;
  chapterCount: number;
};

export function storyById(id: string): StoryMeta | null {
  const s = READER_STORIES.find((x) => x.id === id);
  return s ? { id: s.id, level: s.level, title: s.title, wordCount: s.wordCount, chapterCount: s.chapterCount } : null;
}

export const LEVEL_ORDER = ["A1", "A2", "B1", "B2", "C1", "C2"];

/**
 * Closed-class function words counted as known for coverage: articles,
 * prepositions, conjunctions, pronouns, possessives, degree adverbs and
 * negation. These are learned in the first lessons and are not in the
 * seed dictionary, so raw coverage would otherwise be badly understated.
 */
export const FUNCTION_WORDS = new Set([
    // articles, prepositions, conjunctions, pronouns, possessives, negation
    "el", "la", "los", "las", "un", "una", "unos", "unas",
    "de", "del", "al", "a", "en", "con", "sin", "por", "para", "sobre", "entre", "hasta", "desde", "tras",
    "y", "e", "o", "u", "que", "ni", "pero", "porque",
    "yo", "tu", "usted", "ustedes", "nosotros", "nosotras", "vosotros", "vosotras", "ellos", "ellas", "ella",
    "me", "te", "se", "nos", "os", "le", "les", "lo", "su", "sus", "mi", "mis",
    "no", "si", "muy", "mas", "tambien", "ya",
    // A1 closed-class: demonstratives, indefinites, quantifiers, time words
    "este", "esto", "estos", "estas", "ese", "eso", "esos", "esas", "esa",
    "todo", "toda", "todos", "todas", "otro", "otra", "otros", "otras",
    "mismo", "misma", "mismos", "mismas", "cada", "tal", "algo", "alguien", "nada", "nadie",
    "uno", "dos", "tres", "cuatro", "cinco", "media",
    "tan", "tanto", "tanta", "tantos", "tantas", "bien",
    "cuando", "donde", "ahora", "entonces", "antes", "despues", "mientras", "durante",
    "aun", "todavia", "casi", "quiza", "ademas", "junto", "juntos",
    "algun", "alguna", "algunos", "algunas", "ningun", "ninguna",
    "así", "claro", "vale", "siquiera", "oh", "ay", "eh", "ey", "repente",
    "apenas", "cualquier", "cualquiera", "vos", "solo", "sola",
    "ninguno", "ninguna",
  ].map((w) => normalizeToken(w)),
);
/**
 * Suppletive high-frequency verb forms whose lemmas don't share a stem
 * (or are too short for stem matching). Best-effort glossing; ambiguous
 * forms are mapped to their most common reading. Keys are normalized.
 */
const SUPPLETIVE: Record<string, string> = {
  es: "ser", son: "ser", soy: "ser", eres: "ser", era: "ser", eras: "ser",
  sea: "ser", seas: "ser", seamos: "ser", sean: "ser",
  seria: "ser", serias: "ser", seriamos: "ser", serian: "ser",
  sido: "ser", fuera: "ser", fueran: "ser", fuese: "ser", fuesen: "ser",
  esta: "estar", estan: "estar", estoy: "estar",
  va: "ir", van: "ir", voy: "ir", vas: "ir", vamos: "ir",
  iba: "ir", ibas: "ir", iban: "ir",
  hay: "haber", ha: "haber", has: "haber", han: "haber",
  hubiera: "haber", hubieran: "haber", hubiese: "haber", hubiesen: "haber",
  tiene: "tener", tienen: "tener",
  fue: "ser", fueron: "ser", fui: "ser", dio: "dar", da: "dar",
  vio: "ver", vi: "ver", veces: "vez",
  hecho: "hacer", hecha: "hacer", leo: "leer",
  murio: "morir", moria: "morir",
};
/**
 * Irregular-stem prefixes (3 chars, of the SURFACE form) whose candidates
 * don't share the citation form's prefix. Values are normalized lemma
 * forms; candidates whose indexed token matches the lemma's content token
 * are accepted on the alias's evidence (stem matching fails for these).
 */
const IRREG_STEM_ALIASES: Record<string, string[]> = {
  dic: ["decir"], dij: ["decir"], dig: ["decir"], dir: ["decir"],
  hic: ["hacer"], hag: ["hacer"], har: ["hacer"],
  pue: ["poder"], pud: ["poder"],
  tuv: ["tener"], tend: ["tener"],
  qui: ["querer"],
  pus: ["poner"],
  sup: ["saber"], sep: ["saber"],
  sig: ["seguir"],
  fui: ["ser", "ir"], iba: ["ir"], vay: ["ir"], era: ["ser"],
  sald: ["salir"],
  vin: ["venir"], vend: ["venir"], veng: ["venir"],
  vei: ["ver"],
  dab: ["dar"],
  due: ["doler", "dormir"],
  duerm: ["dormir"], durm: ["dormir"],
  pid: ["pedir"],
  sient: ["sentar", "sentir"], sent: ["sentar", "sentir"],
};

/** Collapse stressed diphthongs so boot forms find their citation stems (puede → pode). */
function diphthongCollapse(token: string): string {
  return token.replace(/ue/g, "o").replace(/ie/g, "e");
}

/** Look up a normalized lemma (single- or multi-word) in the index. */
function lemmaToVocab(index: LemmaIndex, lemma: string): VocabKnowledge | null {
  const full = index.byTerm.get(lemma);
  if (full) return full;
  const toks = lemma
    .split(" ")
    .map((t) => normalizeToken(t))
    .filter((t) => t.length >= 2 && !TERM_STOP_WORDS.has(t));
  for (const tok of toks) {
    const list = index.byToken.get(tok);
    if (list && list.length > 0) {
      return list.slice().sort((a, b) => a.term.localeCompare(b.term))[0];
    }
  }
  return null;
}

export type LemmaIndex = {
  /** normalized full term → vocab */
  byTerm: Map<string, VocabKnowledge>;
  /** normalized content token of a term → vocab (multi-word terms indexed per token) */
  byToken: Map<string, VocabKnowledge[]>;
  /** 3-char prefix → (vocab, the normalized token it was indexed under) */
  stems: Map<string, { vocab: VocabKnowledge; token: string }[]>;
  /** conjugated/pluralized surface form → vocab (inflected exact matches) */
  forms: Map<string, VocabKnowledge>;
};

const TERM_STOP_WORDS = new Set(["el", "la", "los", "las", "un", "una", "de", "del", "al"]);

/** Index every vocab term by its full normalized form and its content tokens. */
export function buildLemmaIndex(vocab: VocabKnowledge[]): LemmaIndex {
  const byTerm = new Map<string, VocabKnowledge>();
  const byToken = new Map<string, VocabKnowledge[]>();
  const stems = new Map<string, { vocab: VocabKnowledge; token: string }[]>();
  const forms = new Map<string, VocabKnowledge>();
  const addStem = (tok: string, v: VocabKnowledge) => {
    const p = tok.slice(0, 3);
    const list = stems.get(p) ?? [];
    if (!list.some((x) => x.vocab.id === v.id)) list.push({ vocab: v, token: tok });
    stems.set(p, list);
  };
  for (const v of vocab) {
    const norm = normalizeToken(v.term);
    if (norm.length > 0) {
      byTerm.set(norm, v);
      addStem(norm, v);
    }
    const content: string[] = [];
    for (const tok of v.term.toLowerCase().split(/\s+/)) {
      const t = normalizeToken(tok);
      if (t.length < 2 || TERM_STOP_WORDS.has(t)) continue;
      content.push(t);
      const list = byToken.get(t) ?? [];
      if (!list.some((x) => x.id === v.id)) list.push(v);
      byToken.set(t, list);
      addStem(t, v);
    }

    // Inflected surface forms: verbs via the conjugation engine (their
    // infinitive may be multi-word — "dar una vuelta" — which the engine
    // can't conjugate, so skip those), everything else via naive plurals.
    if ((v.pos ?? "") === "verb" && content.length === 1 && content[0].length >= 3) {
      const base = reflexiveBase(v.term) ?? v.term;
      if (/^[a-záéíóúñü]+(ar|er|ir|ír)$/i.test(base)) {
        for (const tense of TENSES) {
          for (const person of PERSONS) {
            const form = normalizeToken(conjugate(base, tense, person));
            if (form.length > 0 && !forms.has(form)) forms.set(form, v);
          }
        }
      }
    } else {
      for (const tok of content) {
        for (const plural of [`${tok}s`, `${tok}es`]) {
          if (!forms.has(plural)) forms.set(plural, v);
        }
      }
    }
  }
  return { byTerm, byToken, stems, forms };
}

export type Gloss = {
  term: string;
  translation: string;
  vocabId: number;
  /** card state (null if the word has no card yet) */
  state: number | null;
  /** true when matched only fuzzily (inflected form against citation form) */
  approximate: boolean;
};

/**
 * Resolve one display token to a dictionary entry.
 * Order: suppletive map → exact normalized term → exact content-token match
 * → fuzzy stem candidates ranked by length distance. Stem-changer and
 * irregular-stem forms get there via diphthong collapse and the alias map.
 */
export function resolveLemma(token: string, index: LemmaIndex): Gloss | null {
  const norm = normalizeToken(token);
  if (norm.length === 0) return null;

  const sup = SUPPLETIVE[norm];
  if (sup) {
    const v = lemmaToVocab(index, sup);
    if (v) return { term: v.term, translation: v.translation, vocabId: v.id, state: v.state, approximate: true };
  }

  const exact = index.byTerm.get(norm);
  if (exact) {
    return { term: exact.term, translation: exact.translation, vocabId: exact.id, state: exact.state, approximate: false };
  }

  const tokenExact = index.byToken.get(norm);
  if (tokenExact && tokenExact.length === 1) {
    const v = tokenExact[0];
    return { term: v.term, translation: v.translation, vocabId: v.id, state: v.state, approximate: false };
  }
  if (tokenExact && tokenExact.length > 1) {
    // Two terms share this content token — prefer the nearest citation form.
    const best = tokenExact
      .slice()
      .sort(
        (a, b) =>
          Math.abs(normalizeToken(a.term).length - norm.length) -
            Math.abs(normalizeToken(b.term).length - norm.length) ||
          a.term.localeCompare(b.term),
      )[0];
    return { term: best.term, translation: best.translation, vocabId: best.id, state: best.state, approximate: false };
  }

  // Engine-generated inflected form (conjugations, plurals).
  const form = index.forms.get(norm);
  if (form) {
    return { term: form.term, translation: form.translation, vocabId: form.id, state: form.state, approximate: true };
  }

  // -mente adverbs resolve to their base adjective (rápidamente → rápido).
  if (norm.endsWith("mente") && norm.length > 8) {
    const base = resolveLemma(norm.slice(0, -6), index);
    if (base) return { ...base, approximate: true };
  }

  if (norm.length < 4) return null;

  // Candidate pools: the token's own prefix and its diphthong-collapsed
  // form (boot verbs). Char matching is strict 4-char agreement — verbs
  // are covered by the engine-form index above, so 3-char looseness here
  // would only cause false claims ("extraña" for "extensión").
  const collapsed = diphthongCollapse(norm);  const matches: { vocab: VocabKnowledge; token: string }[] = [];
  const addMatch = (c: { vocab: VocabKnowledge; token: string }) => {
    if (!matches.some((m) => m.vocab.id === c.vocab.id)) matches.push(c);
  };
  for (const t of [norm, collapsed]) {
    for (const c of index.stems.get(t.slice(0, 3)) ?? []) {
      if (t.slice(0, 4) === c.token.slice(0, 4) && Math.abs(t.length - c.token.length) <= 2) {
        addMatch(c);
      }
    }
    // Alias prefixes: accept candidates the alias maps to, on its evidence.
    for (const lemma of IRREG_STEM_ALIASES[t.slice(0, 3)] ?? []) {
      const lemmaNorm = normalizeToken(lemma);
      for (const c of index.stems.get(lemmaNorm.slice(0, 3)) ?? []) {
        if (normalizeToken(c.vocab.term) === lemmaNorm) addMatch(c);
      }
    }
  }
  if (matches.length === 0) return null;
  const best = matches
    .slice()
    .sort(
      (a, b) =>
        Math.abs(a.token.length - norm.length) - Math.abs(b.token.length - norm.length) ||
        a.vocab.term.localeCompare(b.vocab.term),
    )[0];
  return {
    term: best.vocab.term,
    translation: best.vocab.translation,
    vocabId: best.vocab.id,
    state: best.vocab.state,
    approximate: true,
  };
}

export type StoryFit = {
  coverage: number;
  knownDistinct: number;
  unknownDistinct: number;
  fit: "easy read" | "good stretch" | "challenging" | "hard";
};

const KNOWN_STATES = new Set([2, 3]);

/**
 * Coverage of one story against the dictionary: token-frequency-weighted
 * share of tokens that are known (function words, suppletive forms,
 * resolved entries in a review-or-better state). Character names don't
 * count against coverage.
 */
export function storyFit(storyTokens: [string, number][], index: LemmaIndex, names: string[] = []): StoryFit {
  const nameSet = new Set(names);
  let total = 0;
  let known = 0;
  const resolvedKnown = new Set<string>();
  const resolvedUnknown = new Set<string>();

  for (const [token, freq] of storyTokens) {
    const norm = normalizeToken(token);
    if (norm.length === 0 || nameSet.has(norm)) continue;
    total += freq;
    if (/^\d+([.,]\d+)?$/.test(norm) || FUNCTION_WORDS.has(norm) || SUPPLETIVE[norm]) {
      known += freq;
      resolvedKnown.add(norm);
      continue;
    }
    if (resolvedKnown.has(norm) || resolvedUnknown.has(norm)) {
      if (resolvedKnown.has(norm)) known += freq;
      continue;
    }
    const gloss = resolveLemma(token, index);
    if (gloss && gloss.state !== null && KNOWN_STATES.has(gloss.state)) {
      known += freq;
      resolvedKnown.add(norm);
    } else {
      resolvedUnknown.add(norm);
    }
  }

  const coverage = total === 0 ? 0 : Math.round((known / total) * 100) / 100;
  return {
    coverage,
    knownDistinct: resolvedKnown.size,
    unknownDistinct: resolvedUnknown.size,
    fit:
      coverage >= 0.97 ? "easy read"
      : coverage >= 0.9 ? "good stretch"
      : coverage >= 0.75 ? "challenging"
      : "hard",
  };
}
