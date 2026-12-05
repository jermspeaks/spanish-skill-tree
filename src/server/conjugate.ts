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
  | "presentSubjunctive"
  | "imperfectSubjunctive"
  | "imperative"
  | "negativeImperative"
  | "presentPerfect"
  | "pastPerfect"
  | "futurePerfect"
  | "conditionalPerfect"
  | "presentPerfectSubjunctive"
  | "pastPerfectSubjunctive"
  | "presentProgressive"
  | "pastProgressive";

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

/** Tenses conjugated by regular endings (everything else dispatches first). */
type SimpleTense =
  | "present"
  | "preterite"
  | "imperfect"
  | "future"
  | "conditional"
  | "presentSubjunctive";

const REGULAR_ENDINGS: Record<
  SimpleTense,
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

/** Persons that imperative forms exist for (no first person singular). */
export const IMPERATIVE_PERSONS: Person[] = ["tu", "el", "nosotros", "vosotros", "ellos"];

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
  // Perfect tenses: (reflexive pronoun) + haber + participle.
  const haberForms = PERFECT_HABER[tense];
  if (haberForms) {
    const aux = haberForms[person];
    const part = participle(verb);
    const refl = reflexiveBase(verb);
    return refl ? `${REFLEXIVE_PRONOUN[person]} ${aux} ${part}` : `${aux} ${part}`;
  }

  // Progressives: (reflexive pronoun) + estar + gerund.
  if (tense === "presentProgressive" || tense === "pastProgressive") {
    const estarForm =
      tense === "presentProgressive"
        ? conjugate("estar", "present", person)
        : conjugate("estar", "imperfect", person);
    const refl = reflexiveBase(verb);
    const ger = gerund(verb);
    return refl ? `${REFLEXIVE_PRONOUN[person]} ${estarForm} ${ger}` : `${estarForm} ${ger}`;
  }

  // Imperatives. Affirmative reflexives are excluded upstream (attached
  // pronouns need accent handling); negative ones use subjunctive + "no".
  if (tense === "imperative") {
    return imperativeForm(verb, person);
  }
  if (tense === "negativeImperative") {
    return `no ${conjugate(verb, "presentSubjunctive", person)}`;
  }

  // Imperfect subjunctive is derived from the preterite — no data tables.
  // Canonical form is -ra (dominant in Latin America); -se is accepted too
  // (see acceptedAlternates).
  if (tense === "imperfectSubjunctive") {
    const base = reflexiveBase(verb) ?? verb;
    const form = imperfectSubjunctive(base, "ra", person);
    const refl = reflexiveBase(verb);
    return refl ? `${REFLEXIVE_PRONOUN[person]} ${form}` : form;
  }

  const base = reflexiveBase(verb) ?? verb;
  const simple = tense as SimpleTense;
  const irregular = IRREGULAR[base]?.[simple];

  let form: string;
  if (irregular) {
    if ("stem" in irregular) {
      const endings = simple === "future" ? FUTURE_ENDINGS : CONDITIONAL_ENDINGS;
      form = irregular.stem + endings[person];
    } else if (irregular[person]) {
      form = irregular[person] as string;
    } else {
      form = regular(base, simple, person);
    }
  } else {
    form = regular(base, simple, person);
  }

  const refl = reflexiveBase(verb);
  return refl ? `${REFLEXIVE_PRONOUN[person]} ${form}` : form;
}

function regular(verb: string, tense: SimpleTense, person: Person): string {
  // Future/conditional endings attach to the whole infinitive
  // (hablar-án); every other tense strips it (habl-ando).
  const stem = tense === "future" || tense === "conditional" ? verb : stripInfinitiveEnd(verb);
  return stem + REGULAR_ENDINGS[tense][stemType(verb)][person];
}

/** Acute-accent a vowel (for imperfect-subjunctive nosotros/vosotros). */
function acute(v: string): string {
  return { a: "á", e: "é", i: "í", o: "ó", u: "ú" }[v] ?? v;
}

function accentLastVowel(s: string): string {
  const m = /[aeiou](?=[^aeiou]*$)/.exec(s);
  if (!m || m.index === undefined) return s;
  return s.slice(0, m.index) + acute(m[0]) + s.slice(m.index + 1);
}

/**
 * Imperfect subjunctive, both variants, derived from the preterite:
 * the stem is the preterite ellos form minus -ron (tuvieron → tuvie-),
 * which is exactly the special stem for every irregular verb.
 * -ra: tuviera, tuvieras, tuviera, tuviéramos, tuvierais, tuvieran
 * -se: tuviese, tuvieses, tuviese, tuviésemos, tuvieseis, tuviesen
 */
function imperfectSubjunctive(base: string, variant: "ra" | "se", person: Person): string {
  const stem = conjugate(base, "preterite", "ellos").replace(/ron$/, "");
  if (person === "nosotros" || person === "vosotros") {
    // Only the nosotros form is esdrújula (habláramos/fuésemos); vosotros
    // forms are llanas — hablarais, fueseis — and take no written accent.
    if (person === "nosotros") {
      return accentLastVowel(stem) + (variant === "ra" ? "ramos" : "semos");
    }
    return stem + (variant === "ra" ? "rais" : "seis");
  }
  const endings = variant === "ra" ? ["ra", "ras", "ra", "", "", "ran"] : ["se", "ses", "se", "", "", "sen"];
  return stem + endings[PERSONS.indexOf(person)];
}

/** Irregular tú imperatives (the classic eight); everything else is the 3rd-person present. */
const TU_IMPERATIVE: Record<string, string> = {
  tener: "ten", decir: "di", hacer: "haz", poner: "pon",
  salir: "sal", ser: "sé", ir: "ve", venir: "ven",
};

/** Diacritic-marked monosyllables lose their accent when a pronoun attaches. */
const DIACRITIC_IMPERATIVES = new Set(["sé", "dé"]);

/**
 * Attach a reflexive pronoun to an affirmative imperative form, keeping
 * the original stress: the written accent lands on the stressed vowel,
 * which is the last vowel of the form's penultimate syllable.
 *
 * Vowel runs are split into syllable nuclei: diphthongs (ue, ie, oi —
 * one weak + one strong) accent their strong vowel; strong+strong runs
 * are hiatus and split (sea → séase). Monosyllables take no accent
 * (hazte, vente, tente); diacritics drop (dese, sete); vosotros drops
 * the -d (levantaos) and accents only -id stems (dormíos).
 */
export function attachReflexiveImperative(form: string, pronoun: string): string {
  if (pronoun === "os") {
    const stem = form.endsWith("d") ? form.slice(0, -1) : form;
    if (stem.endsWith("i")) return `${stem.slice(0, -1)}íos`;
    return `${stem}os`;
  }
  if (DIACRITIC_IMPERATIVES.has(form)) {
    return `${form.slice(0, -1)}e${pronoun}`;
  }
  const runs = [...form.matchAll(/[aeiouáéíóúü]+/g)];
  if (runs.length < 2) return form + pronoun;
  if (/[áéíóú]/.test(form)) return form + pronoun; // stress already marked (estése)
  const penult = runs[runs.length - 2][0];
  const strong = penult.match(/[aeoáéíó]/);
  const nucleus = strong ? strong[0] : penult[penult.length - 1];
  const accented = nucleus.replace(/[aeoiu]/, (c) => ({ a: "á", e: "é", i: "í", o: "ó", u: "ú" })[c] ?? c);
  const start = runs[runs.length - 2].index ?? 0;
  return (
    form.slice(0, start + penult.indexOf(nucleus)) +
    accented +
    form.slice(start + penult.indexOf(nucleus) + 1) +
    pronoun
  );
}

function imperativeForm(verb: string, person: Person): string {
  const base = reflexiveBase(verb) ?? verb;
  const refl = reflexiveBase(verb);
  let form: string;
  if (person === "tu") {
    form = TU_IMPERATIVE[base] ?? conjugate(base, "present", "el");
  } else if (person === "el" || person === "ellos" || person === "nosotros") {
    // usted / ustedes / nosotros come from the present subjunctive,
    // except ir (vamos, not vayamos; reflexive vámonos elides the -os).
    if (base === "ir" && person === "nosotros") {
      if (refl) return "vámonos"; // pronoun already included
      form = "vamos";
    } else {
      form = conjugate(base, "presentSubjunctive", person);
    }
  } else {
    // vosotros: infinitive minus -r plus -d (hablad, tened, sed, id).
    form = `${base.slice(0, -1)}d`;
  }
  // Affirmative reflexives attach the pronoun with stress-preserving
  // accents (levántate, siéntense, vámonos); negative ones keep it first.
  return refl ? attachReflexiveImperative(form, REFLEXIVE_PRONOUN[person]) : form;
}

/** Irregular past participles; everything else is -ado/-ido. */
const PARTICIPLE_IRREGULAR: Record<string, string> = {
  hacer: "hecho", decir: "dicho", ver: "visto", escribir: "escrito",
  poner: "puesto", volver: "vuelto", morir: "muerto",
};

export function participle(verb: string): string {
  const base = reflexiveBase(verb) ?? verb;
  const irregular = PARTICIPLE_IRREGULAR[base];
  if (irregular) return irregular;
  const stem = stripInfinitiveEnd(base);
  // Stem ends in a vowel (leer, oír, creer) → accented ído.
  return /[aeiouáéíóú]$/.test(stem) ? `${stem}ído` : `${stem}${stemType(base) === "ar" ? "ado" : "ido"}`;
}

/** Gerunds: regular -ando/-iendo plus the -ir boot and y-changes. */
const GERUND_OVERRIDE: Record<string, string> = {
  dormir: "durmiendo", morir: "muriendo", pedir: "pidiendo",
  sentir: "sintiendo", seguir: "siguiendo", leer: "leyendo",
};

export function gerund(verb: string): string {
  const base = reflexiveBase(verb) ?? verb;
  const override = GERUND_OVERRIDE[base];
  if (override) return override;
  const stem = stripInfinitiveEnd(base);
  return stem + (stemType(base) === "ar" ? "ando" : "iendo");
}

/** haber in the tenses compounds need (present perfect → past perfect subjunctive). */
const PERFECT_HABER: Partial<Record<Tense, Record<Person, string>>> = {
  presentPerfect: {
    yo: "he", tu: "has", el: "ha", nosotros: "hemos", vosotros: "habéis", ellos: "han",
  },
  pastPerfect: {
    yo: "había", tu: "habías", el: "había", nosotros: "habíamos", vosotros: "habíais", ellos: "habían",
  },
  futurePerfect: {
    yo: "habré", tu: "habrás", el: "habrá", nosotros: "habremos", vosotros: "habréis", ellos: "habrán",
  },
  conditionalPerfect: {
    yo: "habría", tu: "habrías", el: "habría", nosotros: "habríamos", vosotros: "habríais", ellos: "habrían",
  },
  presentPerfectSubjunctive: {
    yo: "haya", tu: "hayas", el: "haya", nosotros: "hayamos", vosotros: "hayáis", ellos: "hayan",
  },
  pastPerfectSubjunctive: {
    yo: "hubiera", tu: "hubieras", el: "hubiera", nosotros: "hubiéramos", vosotros: "hubierais", ellos: "hubieran",
  },
};

export const TENSE_CONCEPT: Record<Tense, string> = {
  present: "regular-present",
  preterite: "preterite-regular",
  imperfect: "imperfect",
  future: "future-simple",
  conditional: "conditional-simple",
  presentSubjunctive: "subjunctive-regular",
  imperfectSubjunctive: "imperfect-subjunctive",
  imperative: "tu-commands",
  negativeImperative: "tu-commands",
  presentPerfect: "present-perfect",
  pastPerfect: "pluscuamperfecto",
  futurePerfect: "future-simple",
  conditionalPerfect: "conditional-simple",
  presentPerfectSubjunctive: "c1-compound-subjunctive",
  pastPerfectSubjunctive: "c1-pluscuamperfecto-values",
  presentProgressive: "estar-progressive",
  pastProgressive: "c1-progressives",
};

export const TENSE_EN: Record<Tense, string> = {
  present: "present",
  preterite: "preterite (past)",
  imperfect: "imperfect (past)",
  future: "future",
  conditional: "conditional",
  presentSubjunctive: "present subjunctive",
  imperfectSubjunctive: "imperfect subjunctive",
  imperative: "imperative",
  negativeImperative: "negative imperative",
  presentPerfect: "present perfect",
  pastPerfect: "past perfect",
  futurePerfect: "future perfect",
  conditionalPerfect: "conditional perfect",
  presentPerfectSubjunctive: "present perfect subjunctive",
  pastPerfectSubjunctive: "past perfect subjunctive",
  presentProgressive: "present progressive",
  pastProgressive: "past progressive",
};

export const TENSES: Tense[] = [
  "present", "preterite", "imperfect", "future", "conditional", "presentSubjunctive",
  "imperfectSubjunctive", "imperative", "negativeImperative",
  "presentPerfect", "pastPerfect", "futurePerfect", "conditionalPerfect",
  "presentPerfectSubjunctive", "pastPerfectSubjunctive",
  "presentProgressive", "pastProgressive",
];

/**
 * Additional accepted answers beyond conjugate()'s canonical form —
 * the imperfect subjunctive is drilled as one tense but both -ra and
 * -se variants are correct Spanish.
 */
export function acceptedAlternates(verb: string, tense: Tense, person: Person): string[] {
  if (tense === "imperfectSubjunctive") {
    const base = reflexiveBase(verb) ?? verb;
    const form = imperfectSubjunctive(base, "se", person);
    return [reflexiveBase(verb) ? `${REFLEXIVE_PRONOUN[person]} ${form}` : form];
  }
  return [];
}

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
