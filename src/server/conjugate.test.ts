import { describe, expect, it } from "vitest";
import {
  conjugate,
  acceptedAlternates,
  isThirdPersonOnly,
  reflexiveBase,
  selectConjugationSession,
  TENSES,
} from "./conjugate";

describe("regular verbs", () => {
  it("conjugates -ar across tenses", () => {
    expect(conjugate("hablar", "present", "yo")).toBe("hablo");
    expect(conjugate("hablar", "present", "vosotros")).toBe("habláis");
    expect(conjugate("trabajar", "preterite", "el")).toBe("trabajó");
    expect(conjugate("estudiar", "imperfect", "nosotros")).toBe("estudiábamos");
    expect(conjugate("hablar", "future", "ellos")).toBe("hablarán");
    expect(conjugate("hablar", "conditional", "tu")).toBe("hablarías");
    expect(conjugate("hablar", "presentSubjunctive", "nosotros")).toBe("hablemos");
  });

  it("conjugates -er and -ir across tenses", () => {
    expect(conjugate("comer", "present", "nosotros")).toBe("comemos");
    expect(conjugate("vivir", "present", "vosotros")).toBe("vivís");
    expect(conjugate("comer", "preterite", "tu")).toBe("comiste");
    expect(conjugate("vivir", "preterite", "ellos")).toBe("vivieron");
    expect(conjugate("comer", "imperfect", "yo")).toBe("comía");
    expect(conjugate("escribir", "imperfect", "ellos")).toBe("escribían");
    expect(conjugate("comer", "presentSubjunctive", "el")).toBe("coma");
    expect(conjugate("vivir", "presentSubjunctive", "nosotros")).toBe("vivamos");
  });
});

describe("irregular verbs", () => {
  it("conjugates ser, estar, ir", () => {
    expect(conjugate("ser", "present", "yo")).toBe("soy");
    expect(conjugate("ser", "preterite", "el")).toBe("fue");
    expect(conjugate("ser", "imperfect", "nosotros")).toBe("éramos");
    expect(conjugate("estar", "present", "ellos")).toBe("están");
    expect(conjugate("estar", "preterite", "tu")).toBe("estuviste");
    expect(conjugate("estar", "presentSubjunctive", "yo")).toBe("esté");
    expect(conjugate("ir", "present", "nosotros")).toBe("vamos");
    expect(conjugate("ir", "imperfect", "ellos")).toBe("iban");
    expect(conjugate("ir", "presentSubjunctive", "vosotros")).toBe("vayáis");
  });

  it("conjugates the u-verbs and stem changes", () => {
    expect(conjugate("tener", "present", "yo")).toBe("tengo");
    expect(conjugate("tener", "future", "el")).toBe("tendrá");
    expect(conjugate("querer", "conditional", "nosotros")).toBe("querríamos");
    expect(conjugate("poder", "preterite", "ellos")).toBe("pudieron");
    expect(conjugate("hacer", "preterite", "el")).toBe("hizo");
    expect(conjugate("hacer", "future", "yo")).toBe("haré");
    expect(conjugate("poner", "presentSubjunctive", "yo")).toBe("ponga");
    expect(conjugate("salir", "future", "tu")).toBe("saldrás");
    expect(conjugate("saber", "preterite", "ellos")).toBe("supieron");
    expect(conjugate("conocer", "present", "yo")).toBe("conozco");
    expect(conjugate("dar", "presentSubjunctive", "yo")).toBe("dé");
    expect(conjugate("venir", "conditional", "ellos")).toBe("vendrían");
    expect(conjugate("decir", "preterite", "ellos")).toBe("dijeron");
  });

  it("conjugates boot verbs with nosotros escaping the boot", () => {
    expect(conjugate("dormir", "present", "el")).toBe("duerme");
    expect(conjugate("dormir", "present", "nosotros")).toBe("dormimos");
    expect(conjugate("dormir", "preterite", "el")).toBe("durmió");
    expect(conjugate("dormir", "presentSubjunctive", "nosotros")).toBe("durmamos");
    expect(conjugate("pedir", "preterite", "el")).toBe("pidió");
    expect(conjugate("pensar", "present", "ellos")).toBe("piensan");
    expect(conjugate("cerrar", "presentSubjunctive", "nosotros")).toBe("cerremos");
    expect(conjugate("volver", "present", "ellos")).toBe("vuelven");
    expect(conjugate("tocar", "presentSubjunctive", "yo")).toBe("toque");
    expect(conjugate("soler", "present", "yo")).toBe("suelo");
  });

  it("conjugates gustar-type verbs in third person only", () => {
    expect(conjugate("gustar", "present", "el")).toBe("gusta");
    expect(conjugate("gustar", "present", "ellos")).toBe("gustan");
    expect(conjugate("doler", "present", "el")).toBe("duele");
    expect(conjugate("doler", "presentSubjunctive", "ellos")).toBe("duelan");
  });
});

describe("imperfect subjunctive (derived from the preterite)", () => {
  it("conjugates -ra forms for regulars and irregulars", () => {
    expect(conjugate("hablar", "imperfectSubjunctive", "yo")).toBe("hablara");
    expect(conjugate("hablar", "imperfectSubjunctive", "nosotros")).toBe("habláramos");
    expect(conjugate("hablar", "imperfectSubjunctive", "ellos")).toBe("hablaran");
    expect(conjugate("tener", "imperfectSubjunctive", "tu")).toBe("tuvieras");
    expect(conjugate("tener", "imperfectSubjunctive", "nosotros")).toBe("tuviéramos");
    expect(conjugate("hacer", "imperfectSubjunctive", "el")).toBe("hiciera");
    expect(conjugate("dormir", "imperfectSubjunctive", "el")).toBe("durmiera");
    expect(conjugate("pedir", "imperfectSubjunctive", "ellos")).toBe("pidieran");
    expect(conjugate("decir", "imperfectSubjunctive", "nosotros")).toBe("dijéramos");
  });

  it("accepts the -se variant as an alternate", () => {
    expect(acceptedAlternates("hablar", "imperfectSubjunctive", "el")).toEqual(["hablase"]);
    expect(acceptedAlternates("hablar", "imperfectSubjunctive", "nosotros")).toEqual([
      "hablásemos",
    ]);
    expect(acceptedAlternates("ser", "imperfectSubjunctive", "vosotros")).toEqual(["fueseis"]);
    expect(acceptedAlternates("estar", "imperfectSubjunctive", "yo")).toEqual(["estuviese"]);
    expect(acceptedAlternates("hablar", "present", "yo")).toEqual([]);
  });

  it("keeps the reflexive pronoun", () => {
    expect(conjugate("levantarse", "imperfectSubjunctive", "yo")).toBe("me levantara");
    expect(acceptedAlternates("levantarse", "imperfectSubjunctive", "yo")).toEqual([
      "me levantase",
    ]);
  });
});

describe("imperatives", () => {
  it("uses the eight irregular tú forms and 3rd-person present otherwise", () => {
    expect(conjugate("hablar", "imperative", "tu")).toBe("habla");
    expect(conjugate("tener", "imperative", "tu")).toBe("ten");
    expect(conjugate("decir", "imperative", "tu")).toBe("di");
    expect(conjugate("hacer", "imperative", "tu")).toBe("haz");
    expect(conjugate("poner", "imperative", "tu")).toBe("pon");
    expect(conjugate("salir", "imperative", "tu")).toBe("sal");
    expect(conjugate("ser", "imperative", "tu")).toBe("sé");
    expect(conjugate("ir", "imperative", "tu")).toBe("ve");
    expect(conjugate("venir", "imperative", "tu")).toBe("ven");
    expect(conjugate("dormir", "imperative", "tu")).toBe("duerme"); // boot kept
    expect(conjugate("tocar", "imperative", "tu")).toBe("toca");
  });

  it("derives usted/ustedes from the subjunctive and vosotros mechanically", () => {
    expect(conjugate("hablar", "imperative", "el")).toBe("hable");
    expect(conjugate("hablar", "imperative", "el" === "el" ? "ellos" : "ellos")).toBe("hablen");
    expect(conjugate("comer", "imperative", "nosotros")).toBe("comamos");
    expect(conjugate("hablar", "imperative", "vosotros")).toBe("hablad");
    expect(conjugate("comer", "imperative", "vosotros")).toBe("comed");
    expect(conjugate("escribir", "imperative", "vosotros")).toBe("escribid");
    expect(conjugate("tener", "imperative", "vosotros")).toBe("tened");
    expect(conjugate("ser", "imperative", "vosotros")).toBe("sed");
    expect(conjugate("ir", "imperative", "vosotros")).toBe("id");
    expect(conjugate("estar", "imperative", "nosotros")).toBe("estemos");
    expect(conjugate("poner", "imperative", "el")).toBe("ponga");
  });

  it("negatives are no + subjunctive, reflexive pronouns first", () => {
    expect(conjugate("hablar", "negativeImperative", "tu")).toBe("no hables");
    expect(conjugate("tener", "negativeImperative", "el")).toBe("no tenga");
    expect(conjugate("levantarse", "negativeImperative", "tu")).toBe("no te levantes");
    expect(conjugate("acostarse", "negativeImperative", "nosotros")).toBe("no nos acostemos");
  });

  it("attaches reflexive pronouns with stress-preserving accents", () => {
    expect(conjugate("levantarse", "imperative", "tu")).toBe("levántate");
    expect(conjugate("ducharse", "imperative", "tu")).toBe("dúchate");
    expect(conjugate("acostarse", "imperative", "tu")).toBe("acuéstate");
    expect(conjugate("sentarse", "imperative", "tu")).toBe("siéntate");
    expect(conjugate("despertarse", "imperative", "tu")).toBe("despiértate");
    expect(conjugate("lavarse", "imperative", "tu")).toBe("lávate");
    expect(conjugate("acostarse", "imperative", "el")).toBe("acuéstese");
    expect(conjugate("levantarse", "imperative", "ellos")).toBe("levántense");
    expect(conjugate("sentarse", "imperative", "nosotros")).toBe("sentémosnos");
    expect(conjugate("acostarse", "imperative", "nosotros")).toBe("acostémosnos");
    expect(conjugate("levantarse", "imperative", "vosotros")).toBe("levantaos");
    expect(conjugate("ducharse", "imperative", "vosotros")).toBe("duchaos");
  });

  it("monosyllabic and diacritic imperatives lose no accent placement", () => {
    expect(conjugate("hacerse", "imperative", "tu")).toBe("hazte");
    expect(conjugate("ponerse", "imperative", "tu")).toBe("ponte");
    expect(conjugate("irse", "imperative", "tu")).toBe("vete");
    expect(conjugate("darse", "imperative", "el")).toBe("dese");
  });

  it("uses vamos for the nosotros imperative of ir", () => {
    expect(conjugate("ir", "imperative", "nosotros")).toBe("vamos");
    expect(conjugate("irse", "imperative", "nosotros")).toBe("vámonos");
  });
});

describe("perfect tenses", () => {
  it("builds participles, regular and irregular", () => {
    expect(conjugate("hablar", "presentPerfect", "yo")).toBe("he hablado");
    expect(conjugate("comer", "presentPerfect", "vosotros")).toBe("habéis comido");
    expect(conjugate("hacer", "pastPerfect", "tu")).toBe("habías hecho");
    expect(conjugate("decir", "pastPerfect", "el")).toBe("había dicho");
    expect(conjugate("ver", "futurePerfect", "nosotros")).toBe("habremos visto");
    expect(conjugate("escribir", "conditionalPerfect", "ellos")).toBe("habrían escrito");
    expect(conjugate("poner", "presentPerfectSubjunctive", "yo")).toBe("haya puesto");
    expect(conjugate("volver", "pastPerfectSubjunctive", "el")).toBe("hubiera vuelto");
    expect(conjugate("morir", "presentPerfect", "ellos")).toBe("han muerto");
  });

  it("accents ído after vowel stems and keeps reflexive pronouns first", () => {
    expect(conjugate("leer", "presentPerfect", "yo")).toBe("he leído");
    expect(conjugate("vivir", "presentPerfect", "tu")).toBe("has vivido");
    expect(conjugate("levantarse", "pastPerfect", "yo")).toBe("me había levantado");
  });
});

describe("progressives", () => {
  it("uses estar + gerund with the -ir boot and y-changes", () => {
    expect(conjugate("hablar", "presentProgressive", "yo")).toBe("estoy hablando");
    expect(conjugate("comer", "presentProgressive", "el")).toBe("está comiendo");
    expect(conjugate("dormir", "presentProgressive", "tu")).toBe("estás durmiendo");
    expect(conjugate("pedir", "presentProgressive", "el")).toBe("está pidiendo");
    expect(conjugate("leer", "presentProgressive", "nosotros")).toBe("estamos leyendo");
    expect(conjugate("seguir", "presentProgressive", "ellos")).toBe("están siguiendo");
  });

  it("puts reflexive pronouns before estar", () => {
    expect(conjugate("levantarse", "presentProgressive", "yo")).toBe("me estoy levantando");
    expect(conjugate("ducharse", "pastProgressive", "el")).toBe("se estaba duchando");
  });
});

describe("reflexives", () => {
  it("strips the se and adds the person pronoun", () => {
    expect(reflexiveBase("levantarse")).toBe("levantar");
    expect(conjugate("levantarse", "present", "yo")).toBe("me levanto");
    expect(conjugate("ducharse", "imperfect", "el")).toBe("se duchaba");
    expect(conjugate("acostarse", "present", "ellos")).toBe("se acuestan");
    expect(conjugate("sentarse", "present", "tu")).toBe("te sientas");
    expect(conjugate("despertarse", "presentSubjunctive", "nosotros")).toBe("nos despertemos");
  });
});

describe("selectConjugationSession", () => {
  it("restricts gustar-type verbs to third persons", () => {
    expect(isThirdPersonOnly("gustar")).toBe(true);
    const items = selectConjugationSession(
      [{ verb: "gustar" }],
      ["present" as const],
      { limit: 5, rng: () => 0.5 },
    );
    expect(items.every((i) => i.person === "el" || i.person === "ellos")).toBe(true);
  });

  it("gives unique verbs up to the limit", () => {
    const verbs = ["hablar", "comer", "vivir", "tener", "ser"].map((verb) => ({ verb }));
    const items = selectConjugationSession(verbs, TENSES, { limit: 4, rng: () => 0.5 });
    expect(items).toHaveLength(4);
    expect(new Set(items.map((i) => i.verb)).size).toBe(4);
    expect(items.every((i) => TENSES.includes(i.tense))).toBe(true);
  });
});
