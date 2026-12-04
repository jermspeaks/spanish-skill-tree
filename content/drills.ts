import type { Drill } from "../src/shared/drills";

/**
 * Grammar-rule drills: hand-authored practice for the critical forks,
 * each with its mnemonic (shown as an on-demand hint), choice items for
 * reading recognition, and write items for production.
 */
export const drills: Drill[] = [
  {
    id: "ser-vs-estar",
    title: "Ser vs Estar",
    mnemonic:
      "DOCTOR → ser: Description, Occupation, Characteristic, Time/date, Origin, Relationship. " +
      "PLACE → estar: Position, Location, Action (in progress), Condition, Emotion. " +
      "When both seem right, estar makes it temporary on purpose — and event locations take ser (La fiesta es en mi casa).",
    conceptIds: ["estar-vs-ser"],
    choice: [
      { es: "La sopa ___ fría.", options: ["está", "es"], answer: "está", en: "The soup is cold (condition)." },
      { es: "Mi madre ___ profesora.", options: ["es", "está"], answer: "es", en: "My mother is a teacher (occupation)." },
      { es: "El gato ___ en la mesa.", options: ["está", "es"], answer: "está", en: "The cat is on the table (location)." },
      { es: "Estoy feliz hoy porque ___ mi cumpleaños.", options: ["es", "está"], answer: "es", en: "Time/date takes ser." },
      { es: "La fiesta ___ en mi casa.", options: ["es", "está"], answer: "es", en: "Event location takes ser." },
      { es: "Nosotros ___ una familia grande.", options: ["somos", "estamos"], answer: "somos", en: "Description → ser." },
    ],
    write: [
      { en: "I'm at home.", es: "Estoy en casa." },
      { en: "The food is hot.", es: "La comida está caliente." },
      { en: "My mother is a teacher.", es: "Mi madre es profesora." },
    ],
  },
  {
    id: "por-vs-para",
    title: "Por vs Para",
    mnemonic:
      "para = the arrow's TIP: destination, recipient, deadline, opinion. " +
      "por = the PATH: cause, means, exchange, a stretch of time. " +
      "Gift-for → para. Thanks-for → por. By-phone → por.",
    conceptIds: ["por-vs-para"],
    choice: [
      { es: "Este regalo es ___ mi madre.", options: ["para", "por"], answer: "para", en: "Recipient → para." },
      { es: "Llámame ___ teléfono.", options: ["por", "para"], answer: "por", en: "Means → por." },
      { es: "Gracias ___ venir.", options: ["por", "para"], answer: "por", en: "The reason for thanks → por." },
      { es: "Salimos ___ California mañana.", options: ["para", "por"], answer: "para", en: "Destination → para." },
      { es: "Trabajo ___ la noche.", options: ["por", "para"], answer: "por", en: "A stretch of time → por." },
      { es: "___ mí, es imposible.", options: ["Para", "Por"], answer: "Para", en: "Opinion → para." },
    ],
    write: [
      { en: "This gift is for my mother.", es: "Este regalo es para mi madre." },
      { en: "Call me by phone tonight.", es: "Llámame por teléfono esta noche." },
      { en: "Thank you for coming.", es: "Gracias por venir." },
    ],
  },
  {
    id: "preterite-vs-imperfect",
    title: "Preterite vs Imperfect",
    mnemonic:
      "Preterite = the EVENT: once, finished (ayer, anoche, la semana pasada). " +
      "Imperfect = the BACKGROUND: habit, description, in-progress (siempre, antes, de pequeño, mientras). " +
      "The imperfect scene is where preterite events happen.",
    conceptIds: ["preterite-vs-imperfect", "preterite-regular", "imperfect"],
    choice: [
      { es: "Antes ___ en California; ahora vivo en la ciudad.", options: ["vivía", "viví"], answer: "vivía", en: "Habitual background → imperfect." },
      { es: "Ayer ___ al cine.", options: ["fui", "iba"], answer: "fui", en: "One finished event → preterite." },
      { es: "De pequeño ___ chocolate todos los días.", options: ["comía", "comí"], answer: "comía", en: "Repeated habit → imperfect." },
      { es: "Anoche no salimos; nos ___ en casa.", options: ["quedamos", "quedábamos"], answer: "quedamos", en: "One finished evening → preterite." },
      { es: "Mientras ___, el teléfono sonó.", options: ["dormía", "dormí"], answer: "dormía", en: "In-progress scene → imperfect." },
      { es: "El año pasado ___ dos veces a Rusia.", options: ["fui", "iba"], answer: "fui", en: "Closed time window → preterite." },
    ],
    write: [
      { en: "Yesterday I went to the cinema.", es: "Ayer fui al cine." },
      { en: "I always ate soup.", es: "Siempre comía sopa." },
      { en: "When I was a child, I lived in California.", es: "Cuando era niño, vivía en California." },
    ],
  },
  {
    id: "indicative-vs-subjunctive",
    title: "Creo que es / No creo que sea",
    mnemonic:
      "Affirm → indicative. Negate or doubt → subjunctive. " +
      "Creo que es / No creo que sea. Pensé que estaba / No pensé que estuviera. " +
      "The tense follows the reporting verb's time zone.",
    conceptIds: ["indicative-vs-subjunctive"],
    choice: [
      { es: "Creo que ___ entradas.", options: ["hay", "haya"], answer: "hay", en: "Asserted → indicative." },
      { es: "No creo que ___ entradas.", options: ["haya", "hay"], answer: "haya", en: "Denied → subjunctive." },
      { es: "Creo que mi madre ___ en casa.", options: ["está", "esté"], answer: "está", en: "Asserted → indicative." },
      { es: "No creo que ___ en casa.", options: ["esté", "está"], answer: "esté", en: "Denied → subjunctive." },
      { es: "Es verdad que mi hermana ___ español.", options: ["estudia", "estudie"], answer: "estudia", en: "True facts → indicative." },
      { es: "Es posible que mi hermana ___ español.", options: ["estudie", "estudia"], answer: "estudie", en: "Possibility → subjunctive." },
    ],
    write: [
      { en: "I think my mother is at home.", es: "Creo que mi madre está en casa." },
      { en: "I don't think she's at home.", es: "No creo que esté en casa." },
      { en: "It's true that my sister studies Spanish.", es: "Es verdad que mi hermana estudia español." },
    ],
  },
  {
    id: "subjunctive-triggers",
    title: "Subjunctive Triggers: que changes everything",
    mnemonic:
      "Different person + trigger (quiero que, espero que, me gusta que, es posible que) → subjunctive. " +
      "Same person → infinitive: quiero comer, tengo ganas de comer. " +
      "The person rule is most of the subjunctive for the first year.",
    conceptIds: ["subjunctive-wishes", "subjunctive-regular"],
    choice: [
      { es: "Quiero que ___ (tú, venir).", options: ["vengas", "vienes"], answer: "vengas", en: "Different person + quiero que → subjunctive." },
      { es: "Tengo ganas de ___ sopa.", options: ["comer", "coma"], answer: "comer", en: "Same person → infinitive." },
      { es: "Me gusta que mi familia ___ aquí.", options: ["esté", "está"], answer: "esté", en: "Feeling trigger → subjunctive." },
      { es: "Espero que ___ (usted, hacer) la comida.", options: ["haga", "hace"], answer: "haga", en: "Espero que → subjunctive." },
      { es: "Quiero ___ (yo, vivir) en California.", options: ["vivir", "viva"], answer: "vivir", en: "Same person → infinitive." },
      { es: "Espero que mis hijos ___ (estudiar).", options: ["estudien", "estudian"], answer: "estudien", en: "Espero que → subjunctive." },
    ],
    write: [
      { en: "I want you to write to me.", es: "Quiero que me escribas." },
      { en: "I feel like eating soup.", es: "Tengo ganas de comer sopa." },
      { en: "I hope you make the food.", es: "Espero que hagas la comida." },
    ],
  },
];
