import { describe, expect, it } from "vitest";
import {
  conjugate,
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
