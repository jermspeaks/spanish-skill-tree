/**
 * Spanish conjugation engine (pure — unit-tested).
 *
 * Regular verbs conjugate by pattern; the seeded irregular verbs carry
 * explicit tables (full person maps for wholly irregular tenses, stem
 * overrides for future/conditional, partial maps for boot verbs and
 * irregular-yo forms). Reflexives (…se) conjugate their base and take a
 * person pronoun; gustar-type verbs only exist in third person.
 */

export type Person = "yo" | "tu" | "el" | "nosotros" | "vosotros" | "ellos";
export type Tense =
  | "present"
  | "preterite"
  | "imperfect"
  | "future"
  | "conditional"
  | "presentSubjunctive";

export type Stem = { stem: string };
type PersonMap = Partial<Record<Person, string>>;
type TenseForm = PersonMap | Stem;
type VerbIrregular = Partial<Record<Tense, TenseForm>>;

const FUTURE_ENDINGS: Record<Person, string> = {
  yo: "é", tu: "ás", el: "á", nosotros: "emos", vosotros: "éis", ellos: "án",
};
const CONDITIONAL_ENDINGS: Record<Person, string> = {
  yo: "ía", tu: "ías", el: "ía", nosotros: "íamos", vosotros: "íais", ellos: "ían",
};

const REGULAR_ENDINGS: Record<
  Tense,
  Record<"ar" | "er" | "ir", Record<Person, string>>
> = {
  present: {
    ar: { yo: "o", tu: "as", el: "a", nosotros: "amos", vosotros: "áis", ellos: "an" },
    er: { yo: "o", tu: "es", el: "e", nosotros: "emos", vosotros: "éis", ellos: "en" },
    ir: { yo: "o", tu: "es", el: "e", nosotros: "imos", vosotros: "ís", ellos: "en" },
  },
  preterite: {
    ar: { yo: "é", tu: "aste", el: "ó", nosotros: "amos", vosotros: "asteis", ellos: "aron" },
    er: { yo: "í", tu: "iste", el: "ió", nosotros: "imos", vosotros: "isteis", ellos: "ieron" },
    ir: { yo: "í", tu: "iste", el: "ió", nosotros: "imos", vosotros: "isteis", ellos: "ieron" },
  },
  imperfect: {
    ar: { yo: "aba", tu: "abas", el: "aba", nosotros: "ábamos", vosotros: "abais", ellos: "aban" },
    er: { yo: "ía", tu: "ías", el: "ía", nosotros: "íamos", vosotros: "íais", ellos: "ían" },
    ir: { yo: "ía", tu: "ías", el: "ía", nosotros: "íamos", vosotros: "íais", ellos: "ían" },
  },
  future: {
    ar: FUTURE_ENDINGS, er: FUTURE_ENDINGS, ir: FUTURE_ENDINGS,
  },
  conditional: {
    ar: CONDITIONAL_ENDINGS, er: CONDITIONAL_ENDINGS, ir: CONDITIONAL_ENDINGS,
  },
  presentSubjunctive: {
    ar: { yo: "e", tu: "es", el: "e", nosotros: "emos", vosotros: "éis", ellos: "en" },
    er: { yo: "a", tu: "as", el: "a", nosotros: "amos", vosotros: "áis", ellos: "an" },
    ir: { yo: "a", tu: "as", el: "a", nosotros: "amos", vosotros: "áis", ellos: "an" },
  },
};

/** Wholly or partially irregular forms for the seeded verbs. */
const IRREGULAR: Record<string, VerbIrregular> = {
  ser: {
    present: { yo: "soy", tu: "eres", el: "es", nosotros: "somos", vosotros: "sois", ellos: "son" },
    preterite: { yo: "fui", tu: "fuiste", el: "fue", nosotros: "fuimos", vosotros: "fuisteis", ellos: "fueron" },
    imperfect: { yo: "era", tu: "eras", el: "era", nosotros: "éramos", vosotros: "erais", ellos: "eran" },
    presentSubjunctive: { yo: "sea", tu: "seas", el: "sea", nosotros: "seamos", vosotros: "seáis", ellos: "sean" },
  },
  estar: {
    present: { yo: "estoy", tu: "estás", el: "está", nosotros: "estamos", vosotros: "estáis", ellos: "están" },
    preterite: { yo: "estuve", tu: "estuviste", el: "estuvo", nosotros: "estuvimos", vosotros: "estuvisteis", ellos: "estuvieron" },
    presentSubjunctive: { yo: "esté", tu: "estés", el: "esté", nosotros: "estemos", vosotros: "estéis", ellos: "estén" },
  },
  ir: {
    present: { yo: "voy", tu: "vas", el: "va", nosotros: "vamos", vosotros: "vais", ellos: "van" },
    preterite: { yo: "fui", tu: "fuiste", el: "fue", nosotros: "fuimos", vosotros: "fuisteis", ellos: "fueron" },
    imperfect: { yo: "iba", tu: "ibas", el: "iba", nosotros: "íbamos", vosotros: "ibais", ellos: "iban" },
    presentSubjunctive: { yo: "vaya", tu: "vayas", el: "vaya", nosotros: "vayamos", vosotros: "vayáis", ellos: "vayan" },
  },
  tener: {
    present: { yo: "tengo", tu: "tienes", el: "tiene", nosotros: "tenemos", vosotros: "tenéis", ellos: "tienen" },
    preterite: { yo: "tuve", tu: "tuviste", el: "tuvo", nosotros: "tuvimos", vosotros: "tuvisteis", ellos: "tuvieron" },
    future: { stem: "tendr" },
    conditional: { stem: "tendr" },
    presentSubjunctive: { yo: "tenga", tu: "tengas", el: "tenga", nosotros: "tengamos", vosotros: "tengáis", ellos: "tengan" },
  },
  querer: {
    present: { yo: "quiero", tu: "quieres", el: "quiere", nosotros: "queremos", vosotros: "queréis", ellos: "quieren" },
    preterite: { yo: "quise", tu: "quisiste", el: "quiso", nosotros: "quisimos", vosotros: "quisisteis", ellos: "quisieron" },
    future: { stem: "querr" },
    conditional: { stem: "querr" },
    presentSubjunctive: { yo: "quiera", tu: "quieras", el: "quiera", nosotros: "queramos", vosotros: "queráis", ellos: "quieran" },
  },
  poder: {
    present: { yo: "puedo", tu: "puedes", el: "puede", nosotros: "podemos", vosotros: "podéis", ellos: "pueden" },
    preterite: { yo: "pude", tu: "pudiste", el: "pudo", nosotros: "pudimos", vosotros: "pudisteis", ellos: "pudieron" },
    future: { stem: "podr" },
    conditional: { stem: "podr" },
    presentSubjunctive: { yo: "pueda", tu: "puedas", el: "pueda", nosotros: "podamos", vosotros: "podáis", ellos: "puedan" },
  },
  hacer: {
    present: { yo: "hago" },
    preterite: { yo: "hice", tu: "hiciste", el: "hizo", nosotros: "hicimos", vosotros: "hicisteis", ellos: "hicieron" },
    future: { stem: "har" },
    conditional: { stem: "har" },
    presentSubjunctive: { yo: "haga", tu: "hagas", el: "haga", nosotros: "hagamos", vosotros: "hagáis", ellos: "hagan" },
  },
  poner: {
    present: { yo: "pongo" },
    preterite: { yo: "puse", tu: "pusiste", el: "puso", nosotros: "pusimos", vosotros: "pusisteis", ellos: "pusieron" },
    future: { stem: "pondr" },
    conditional: { stem: "pondr" },
    presentSubjunctive: { yo: "ponga", tu: "pongas", el: "ponga", nosotros: "pongamos", vosotros: "pongáis", ellos: "pongan" },
  },
  salir: {
    present: { yo: "salgo" },
    future: { stem: "saldr" },
    conditional: { stem: "saldr" },
    presentSubjunctive: { yo: "salga", tu: "salgas", el: "salga", nosotros: "salgamos", vosotros: "salgáis", ellos: "salgan" },
  },
  saber: {
    present: { yo: "sé" },
    preterite: { yo: "supe", tu: "supiste", el: "supo", nosotros: "supimos", vosotros: "supisteis", ellos: "supieron" },
    future: { stem: "sabr" },
    conditional: { stem: "sabr" },
    presentSubjunctive: { yo: "sepa", tu: "sepas", el: "sepa", nosotros: "sepamos", vosotros: "sepáis", ellos: "sepan" },
  },
  conocer: {
    present: { yo: "conozco" },
    presentSubjunctive: { yo: "conozca", tu: "conozcas", el: "conozca", nosotros: "conozcamos", vosotros: "conozcáis", ellos: "conozcan" },
  },
  ver: {
    present: { yo: "veo" },
    preterite: { yo: "vi", tu: "viste", el: "vio", nosotros: "vimos", vosotros: "visteis", ellos: "vieron" },
    presentSubjunctive: { yo: "vea", tu: "veas", el: "vea", nosotros: "veamos", vosotros: "veáis", ellos: "vean" },
  },
  dar: {
    present: { yo: "doy" },
    preterite: { yo: "di", tu: "diste", el: "dio", nosotros: "dimos", vosotros: "disteis", ellos: "dieron" },
    presentSubjunctive: { yo: "dé", tu: "des", el: "dé", nosotros: "demos", vosotros: "deis", ellos: "dén" },
  },
  venir: {
    present: { yo: "vengo", tu: "vienes", el: "viene", nosotros: "venimos", vosotros: "venís", ellos: "vienen" },
    preterite: { yo: "vine", tu: "viniste", el: "vino", nosotros: "vinimos", vosotros: "vinisteis", ellos: "vinieron" },
    future: { stem: "vendr" },
    conditional: { stem: "vendr" },
    presentSubjunctive: { yo: "venga", tu: "vengas", el: "venga", nosotros: "vengamos", vosotros: "vengáis", ellos: "vengan" },
  },
  decir: {
    present: { yo: "digo", tu: "dices", el: "dice", nosotros: "decimos", vosotros: "decís", ellos: "dicen" },
    preterite: { yo: "dije", tu: "dijiste", el: "dijo", nosotros: "dijimos", vosotros: "dijisteis", ellos: "dijeron" },
    future: { stem: "dir" },
    conditional: { stem: "dir" },
    presentSubjunctive: { yo: "diga", tu: "digas", el: "diga", nosotros: "digamos", vosotros: "digáis", ellos: "digan" },
  },
  dormir: {
    present: { yo: "duermo", tu: "duermes", el: "duerme", nosotros: "dormimos", vosotros: "dormís", ellos: "duermen" },
    preterite: { el: "durmió", ellos: "durmieron" },
    presentSubjunctive: { yo: "duerma", tu: "duermas", el: "duerma", nosotros: "durmamos", vosotros: "durmáis", ellos: "duerman" },
  },
  pedir: {
    present: { yo: "pido", tu: "pides", el: "pide", nosotros: "pedimos", vosotros: "pedís", ellos: "piden" },
    preterite: { el: "pidió", ellos: "pidieron" },
    presentSubjunctive: { yo: "pida", tu: "pidas", el: "pida", nosotros: "pidamos", vosotros: "pidáis", ellos: "pidan" },
  },
  pensar: {
    present: { yo: "pienso", tu: "piensas", el: "piensa", nosotros: "pensamos", vosotros: "pensáis", ellos: "piensan" },
    presentSubjunctive: { yo: "piense", tu: "pienses", el: "piense", nosotros: "pensemos", vosotros: "penséis", ellos: "piensen" },
  },
  cerrar: {
    present: { yo: "cierro", tu: "cierras", el: "cierra", nosotros: "cerramos", vosotros: "cerráis", ellos: "cierran" },
    presentSubjunctive: { yo: "cierre", tu: "cierres", el: "cierre", nosotros: "cerremos", vosotros: "cerréis", ellos: "cierren" },
  },
  volver: {
    present: { yo: "vuelvo", tu: "vuelves", el: "vuelve", nosotros: "volvemos", vosotros: "volvéis", ellos: "vuelven" },
    presentSubjunctive: { yo: "vuelva", tu: "vuelvas", el: "vuelva", nosotros: "volvamos", vosotros: "volváis", ellos: "vuelvan" },
  },
  tocar: {
    presentSubjunctive: { yo: "toque", tu: "toques", el: "toque", nosotros: "toquemos", vosotros: "toquéis", ellos: "toquen" },
  },
  soler: {
    present: { yo: "suelo", tu: "sueles", el: "suele", nosotros: "solemos", vosotros: "soléis", ellos: "suelen" },
    presentSubjunctive: { yo: "suela", tu: "suelas", el: "suela", nosotros: "solamos", vosotros: "soláis", ellos: "suelen" },
  },
  // stem-changing bases of reflexives (conjugated on the stripped base)
  sentar: {
    present: { yo: "siento", tu: "sientas", el: "sienta", nosotros: "sentamos", vosotros: "sentáis", ellos: "sientan" },
    presentSubjunctive: { yo: "siente", tu: "sientes", el: "siente", nosotros: "sentemos", vosotros: "sentéis", ellos: "sienten" },
  },
  acostar: {
    present: { yo: "acuesto", tu: "acuestas", el: "acuesta", nosotros: "acostamos", vosotros: "acostáis", ellos: "acuestan" },
    presentSubjunctive: { yo: "acueste", tu: "acuestes", el: "acueste", nosotros: "acostemos", vosotros: "acostéis", ellos: "acuesten" },
  },
  despertar: {
    present: { yo: "despierto", tu: "despiertas", el: "despierta", nosotros: "despertamos", vosotros: "despertáis", ellos: "despiertan" },
    presentSubjunctive: { yo: "despierte", tu: "despiertes", el: "despierte", nosotros: "despertemos", vosotros: "despertéis", ellos: "despiertan" },
  },
  doler: {
    present: { el: "duele", ellos: "duelen" },
    presentSubjunctive: { el: "duela", ellos: "duelan" },
  },
};

export const PERSONS: Person[] = ["yo", "tu", "el", "nosotros", "vosotros", "ellos"];

/** Display pronouns (reflexive verbs get their object pronoun separately). */
export const PERSON_PRONOUN: Record<Person, string> = {
  yo: "yo",
  tu: "tú",
  el: "él / ella / usted",
  nosotros: "nosotros / nosotras",
  vosotros: "vosotros / vosotras",
  ellos: "ellos / ellas / ustedes",
};

/** Reflexive object pronoun per person. */
const REFLEXIVE_PRONOUN: Record<Person, string> = {
  yo: "me", tu: "te", el: "se", nosotros: "nos", vosotros: "os", ellos: "se",
};

/** Verbs that only exist in third person (gustar-type). */
export function isThirdPersonOnly(verb: string): boolean {
  return ["gustar", "encantar", "doler"].includes(verb);
}

/** Whether the verb is reflexive (ends in -se) and its conjugation base. */
export function reflexiveBase(verb: string): string | null {
  return verb.endsWith("se") ? verb.slice(0, -2) : null;
}

function stemType(verb: string): "ar" | "er" | "ir" {
  if (verb.endsWith("ar")) return "ar";
  if (verb.endsWith("ir") || verb.endsWith("ír")) return "ir";
  return "er";
}

function stripInfinitiveEnd(verb: string): string {
  return verb.slice(0, verb.length - 2);
}

/** Conjugate one verb in one tense for one person. */
export function conjugate(verb: string, tense: Tense, person: Person): string {
  const base = reflexiveBase(verb) ?? verb;
  const irregular = IRREGULAR[base]?.[tense];

  let form: string;
  if (irregular) {
    if ("stem" in irregular) {
      const endings = tense === "future" ? FUTURE_ENDINGS : CONDITIONAL_ENDINGS;
      form = irregular.stem + endings[person];
    } else if (irregular[person]) {
      form = irregular[person] as string;
    } else {
      form = regular(base, tense, person);
    }
  } else {
    form = regular(base, tense, person);
  }

  const refl = reflexiveBase(verb);
  return refl ? `${REFLEXIVE_PRONOUN[person]} ${form}` : form;
}

function regular(verb: string, tense: Tense, person: Person): string {
  // Future/conditional endings attach to the whole infinitive
  // (hablar-án); every other tense strips it (habl-ando).
  const stem = tense === "future" || tense === "conditional" ? verb : stripInfinitiveEnd(verb);
  return stem + REGULAR_ENDINGS[tense][stemType(verb)][person];
}

export const TENSE_CONCEPT: Record<Tense, string> = {
  present: "regular-present",
  preterite: "preterite-regular",
  imperfect: "imperfect",
  future: "future-simple",
  conditional: "conditional-simple",
  presentSubjunctive: "subjunctive-regular",
};

export const TENSE_EN: Record<Tense, string> = {
  present: "present",
  preterite: "preterite (past)",
  imperfect: "imperfect (past)",
  future: "future",
  conditional: "conditional",
  presentSubjunctive: "present subjunctive",
};

export const TENSES: Tense[] = [
  "present", "preterite", "imperfect", "future", "conditional", "presentSubjunctive",
];

/**
 * Sample a conjugation session: unique verbs, one (tense, person) each,
 * tense restricted to mastered concepts, persons restricted for
 * gustar-type verbs.
 */
export function selectConjugationSession(
  verbs: { verb: string }[],
  masteredTenses: Tense[],
  opts: { limit: number; rng?: () => number },
): { verb: string; tense: Tense; person: Person }[] {
  const rng = opts.rng ?? Math.random;
  const pool: { verb: string; tense: Tense; person: Person }[] = [];
  for (const { verb } of verbs) {
    const persons = isThirdPersonOnly(verb) ? (["el", "ellos"] as Person[]) : PERSONS;
    for (const tense of masteredTenses) {
      for (const person of persons) {
        pool.push({ verb, tense, person });
      }
    }
  }
  // Fisher-Yates with the injected rng, then take unique verbs.
  const shuffled = [...pool];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  const seen = new Set<string>();
  const out: { verb: string; tense: Tense; person: Person }[] = [];
  for (const item of shuffled) {
    if (seen.has(item.verb)) continue;
    seen.add(item.verb);
    out.push(item);
    if (out.length >= opts.limit) break;
  }
  return out;
}
