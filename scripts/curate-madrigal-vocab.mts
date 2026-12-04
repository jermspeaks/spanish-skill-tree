/**
 * Curate Madrigal vocab candidates: dedupe against the seed, derive English
 * from Madrigal's word-formation categories (plus ending-based inference for
 * mis-harvested entries), filter harvest junk, apply hand translations, and
 * emit content/vocab-madrigal-generated.ts — the generated seed supplement.
 *
 * Run: npm run vocab:curate
 * Outputs:
 *   content/drafts/madrigal-curated.json        (analysis: ready / manual)
 *   content/vocab-madrigal-generated.ts         (seed supplement — GENERATED,
 *                                                do not edit by hand)
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { vocab } from "../content/vocab";

type Candidate = {
  term: string;
  article: string;
  category: string | null;
  englishHint: string | null;
  lessons: number[];
};

/**
 * Madrigal's word-formation categories (lessons 1-5). Each rule maps the
 * Spanish ending to its English counterpart with high confidence — these
 * are systematic cognates, not guesses.
 */
const CATEGORY_RULES: Record<string, { name: string; suffix: RegExp; toEnglish: (es: string) => string | null }> = {
  I: { name: "-or", suffix: /or$/, toEnglish: (s) => s }, // actor → actor
  II: { name: "identical", suffix: /./, toEnglish: (s) => s }, // animal → animal, canal → canal
  III: { name: "-ble", suffix: /ble$/, toEnglish: (s) => s }, // cable → cable
  IV: { name: "-ico → -ic", suffix: /ico$|ica$/, toEnglish: (s) => s.replace(/ica$/, "ic").replace(/ico$/, "ic") },
  V: { name: "-ante/-ente → -ant/-ent", suffix: /ante$|ente$/, toEnglish: (s) => s.replace(/ante$/, "ant").replace(/ente$/, "ent") },
  VI: { name: "-ista → -ist", suffix: /ista$/, toEnglish: (s) => s.replace(/ista$/, "ist") },
  VIII: { name: "-ción → -tion", suffix: /ción$/, toEnglish: (s) => s.replace(/ción$/, "tion") },
  IX: { name: "-dad → -ty", suffix: /dad$/, toEnglish: (s) => s.replace(/dad$/, "ty") },
  X: { name: "-ario → -ary", suffix: /ario$/, toEnglish: (s) => s.replace(/ario$/, "ary") },
  XI: { name: "-ma/-ema (drop final a)", suffix: /ma$|ema$/, toEnglish: (s) => s.slice(0, -1) },
  XII: { name: "-ancia → -ance", suffix: /ancia$/, toEnglish: (s) => s.replace(/ancia$/, "ance") },
  XIII: { name: "-encia → -ence", suffix: /encia$/, toEnglish: (s) => s.replace(/encia$/, "ence") },
  XIV: { name: "-ina → -ine", suffix: /ina$/, toEnglish: (s) => s.replace(/ina$/, "ine") },
  XVI: { name: "-ía → -y", suffix: /ía$/, toEnglish: (s) => s.replace(/ía$/, "y") },
  XVII: { name: "-cto → -ct", suffix: /cto$/, toEnglish: (s) => s.replace(/cto$/, "ct") },
  XVIII: { name: "-ura → -ure", suffix: /ura$/, toEnglish: (s) => s.replace(/ura$/, "ure") },
  XIX: { name: "-uto → -ute", suffix: /uto$/, toEnglish: (s) => s.replace(/uto$/, "ute") },
  SION: { name: "-sión/-ión → -sion/-ion", suffix: /ión$|sión$/, toEnglish: (s) => s.replace(/ión$/, "ion") },
};

/**
 * Ending-based fallback for candidates whose category tag is missing or
 * mis-harvested. Most of the manual bucket is systematic -ción/-dad nouns
 * whose article came through mangled.
 */
const ENDING_RULES: { suffix: RegExp; category: string }[] = [
  { suffix: /ción$/, category: "VIII" },
  { suffix: /sión$/, category: "SION" },
  { suffix: /ión$/, category: "SION" },
  { suffix: /dad$/, category: "IX" },
  { suffix: /ancia$/, category: "XII" },
  { suffix: /encia$/, category: "XIII" },
  { suffix: /(ante|ente)$/, category: "V" },
  { suffix: /ista$/, category: "VI" },
  { suffix: /ario$/, category: "X" },
  { suffix: /ina$/, category: "XIV" },
  { suffix: /ía$/, category: "XVI" },
  { suffix: /cto$/, category: "XVII" },
  { suffix: /ura$/, category: "XVIII" },
  { suffix: /uto$/, category: "XIX" },
  { suffix: /ble$/, category: "III" },
  { suffix: /or$/, category: "I" },
];

function inferCategory(bare: string): string | null {
  for (const r of ENDING_RULES) if (r.suffix.test(bare)) return r.category;
  return null;
}

/** Nouns whose article came through mangled get the gender-correct one. */
const FEMININE_ENDINGS = /(ción|sión|dad|ancia|encia|ura|ía|ina)$/;
/** -a is usually feminine, except the Greek -ma masculine set. */
function isFeminine(bare: string, harvestedArticle: string): boolean {
  if (harvestedArticle === "la" || harvestedArticle === "una") return true;
  if (FEMININE_ENDINGS.test(bare)) return true;
  return /[a]$/.test(bare) && !/ma$/.test(bare);
}

/**
 * Hand translations for the everyday words harvested from Madrigal's later
 * lesson tables (no word-formation category applies). Keys are normalized
 * (article stripped); values are the English translations.
 */
const HAND: Record<string, string> = {
  mono: "the monkey",
  clase: "the class",
  cena: "the dinner",
  avión: "the airplane",
  fiesta: "the party",
  teatro: "the theater",
  rancho: "the ranch",
  grupo: "the group",
  dinero: "the money",
  drama: "the drama",
  banco: "the bank / the bench",
  vocabulario: "the vocabulary",
  automóvil: "the automobile",
  radio: "the radio",
  fonógrafo: "the phonograph",
  diablo: "the devil",
  infierno: "the hell",
  oficina: "the office",
  club: "the club",
  mecánico: "the mechanic",
  ambulancia: "the ambulance",
  coincidencia: "the coincidence",
  boleto: "the ticket",
  fábrica: "the factory",
  sábado: "Saturday",
  martes: "Tuesday",
  miércoles: "Wednesday",
  jueves: "Thursday",
  viernes: "Friday",
  calendario: "the calendar",
  diccionario: "the dictionary",
  diario: "the diary",
  dormitorio: "the bedroom",
  carta: "the letter",
  secretaria: "the secretary (f)",
  notario: "the notary",
  obituario: "the obituary",
  directorio: "the directory",
  despacho: "the office / the desk",
  pluma: "the pen",
  escritorio: "the desk",
  correo: "the mail",
  tinta: "the ink",
  paquete: "the package",
  estampilla: "the stamp",
  sobre: "the envelope",
  buzón: "the mailbox",
  papel: "the paper",
  cartero: "the mailman",
  guitarra: "the guitar",
  persona: "the person",
  parque: "the park",
  planta: "the plant",
  artículo: "the article",
  metal: "the metal",
  río: "the river",
  país: "the country",
  maestra: "the teacher (f)",
  museo: "the museum",
  biblioteca: "the library",
  cárcel: "the jail",
  librería: "the bookstore",
  botica: "the pharmacy",
  comedia: "the comedy",
  tomate: "the tomato",
  jardín: "the garden",
  fin: "the end",
  papa: "the potato (LatAm)",
  coliflor: "the cauliflower",
  éxito: "the success",
  cóctel: "the cocktail",
  comedor: "the dining room",
  cortina: "the curtain",
  sala: "the living room",
  cocina: "the kitchen",
  sábana: "the sheet",
  cocinera: "the cook (f)",
  criada: "the maid",
  cama: "the bed",
  escalera: "the staircase",
  lámpara: "the lamp",
  almohada: "the pillow",
  alfombra: "the rug",
  mercado: "the market",
  playa: "the beach",
  tarjeta: "the card",
  efecto: "the effect",
  película: "the movie",
  luz: "the light",
  tango: "the tango",
  baño: "the bathroom",
  corredor: "the hallway",
  cuarto: "the room",
  cigarrillo: "the cigarette",
  puro: "the cigar",
  pipa: "the pipe",
  cigarro: "the cigarette",
  desayuno: "the breakfast",
  almuerzo: "the lunch",
  jugo: "the juice",
  té: "the tea",
  vez: "the time / the occasion",
  servilleta: "the napkin",
  taza: "the cup",
  mantel: "the tablecloth",
  plato: "the plate",
  propina: "the tip",
  máquina: "the machine",
  avenida: "the avenue",
  departamento: "the apartment",
  calle: "the street",
  esquina: "the corner",
  chofer: "the driver",
  ómnibus: "the bus",
  camión: "the truck",
  elevador: "the elevator",
  acera: "the sidewalk",
  política: "the politics",
  pantalones: "the pants",
  cortesía: "the courtesy",
  falda: "the skirt",
  camisa: "the shirt",
  señorita: "the young lady",
  voto: "the vote",
  uso: "the use",
  canto: "the singing",
  progreso: "the progress",
  robo: "the robbery",
  estudio: "the study",
  beso: "the kiss",
  insulto: "the insult",
  peso: "the peso",
  odio: "the hatred",
  refresco: "the soft drink",
  triunfo: "the triumph",
  anuncio: "the announcement",
  archivo: "the file",
  cepillo: "the brush",
  dibujo: "the drawing",
  fracaso: "the failure",
  grito: "the shout",
  saludo: "the greeting",
  cambio: "the change",
  camino: "the road",
  abrazo: "the hug",
  arreglo: "the repair",
  cita: "the appointment",
  primavera: "the spring (season)",
  nota: "the note",
  duda: "the doubt",
  envidia: "the envy",
  firma: "the signature",
  visita: "the visit",
  renuncia: "the resignation",
  pregunta: "the question",
  copia: "the copy",
  culpa: "the blame",
  compra: "the purchase",
  carga: "the load",
  causa: "the cause",
  crítica: "the criticism",
  cosa: "the thing",
  cielo: "the sky",
  curva: "the curve",
  orquesta: "the orchestra",
  palmera: "the palm tree",
  menta: "the mint",
  lancha: "the boat",
  barco: "the ship",
  plan: "the plan",
  llave: "the key",
  cuenta: "the bill / the account",
  viaje: "the trip",
  viajero: "the traveler",
  tierra: "the earth",
  colonia: "the colony",
  bicicleta: "the bicycle",
  vestido: "the dress",
  renta: "the rent",
  piano: "the piano",
  violín: "the violin",
  órgano: "the organ",
  flauta: "the flute",
  acordeón: "the accordion",
  puerta: "the door",
  timbre: "the doorbell",
  chiste: "the joke",
  cuento: "the story",
  ventana: "the window",
  nombre: "the name",
  diseño: "the design",
  gobierno: "the government",
  hielo: "the ice",
  vuelo: "the flight",
  consuelo: "the consolation",
  descuento: "the discount",
  sueño: "the dream",
  trueno: "the thunder",
  encuentro: "the meeting",
  recuerdo: "the memory",
  juego: "the game",
  apuesta: "the bet",
  muestra: "the sample",
  prueba: "the test",
  rueda: "the wheel",
  caballo: "the horse",
  ropa: "the clothes",
  limonada: "the lemonade",
  disco: "the record",
  regalo: "the gift",
  cámara: "the camera",
  sofá: "the sofa",
  botella: "the bottle",
  corbata: "the tie",
  muchacho: "the boy",
  muchacha: "the girl",
  sol: "the sun",
  lechuga: "the lettuce",
  arroz: "the rice",
  postre: "the dessert",
  pollo: "the chicken",
  legumbre: "the vegetable",
  zanahoria: "the carrot",
  señor: "the gentleman",
  chuleta: "the chop",
  chocolate: "the chocolate",
  tocino: "the bacon",
  jamón: "the ham",
  ajo: "the garlic",
  sal: "the salt",
  pimienta: "the pepper",
  azúcar: "the sugar",
  cuchara: "the spoon",
  cuchillo: "the knife",
  tenedor: "the fork",
  cara: "the face",
  jabón: "the soap",
  pelo: "the hair",
  peine: "the comb",
  toalla: "the towel",
  calcetín: "the sock",
  saco: "the jacket",
  media: "the stocking",
  fondo: "the bottom",
  traje: "the suit",
  abrigo: "the coat",
  guante: "the glove",
  zapato: "the shoe",
  bufanda: "the scarf",
  chaleco: "the vest",
  cinturón: "the belt",
  impermeable: "the raincoat",
  compañía: "the company",
  iglesia: "the church",
  lavandería: "the laundry",
  ferrocarril: "the railroad",
  joyería: "the jewelry store",
  carnicería: "the butcher shop",
  zapatería: "the shoe store",
  colegio: "the school",
  paraguas: "the umbrella",
  vaca: "the cow",
  docena: "the dozen",
  tela: "the fabric",
  tabla: "the board",
  seda: "the silk",
  lana: "the wool",
  fortuna: "the fortune",
  antena: "the antenna",
  noticiario: "the newscast",
  región: "the region",
  misión: "the mission",
  pensión: "the pension",
  sándwich: "the sandwich",
  ensalada: "the salad",
  canasta: "the basket",
  marina: "the navy",
  publicista: "the publicist",
  naturalista: "the naturalist",
  español: "the Spanish language",
};

/** OCR-mangled Spanish spellings from the scanned book. */
const SPELLING: Record<string, string> = {
  initiación: "iniciación",
  digesción: "digestión",
  congesción: "congestión",
  indigesción: "indigestión",
};

/** Rule outputs that don't match real English — hand corrections. */
const OVERRIDE: Record<string, string> = {
  paciente: "the patient",
  penicilina: "the penicillin",
  caridad: "the charity",
  castidad: "the chastity",
  afinidad: "the affinity",
  autoridad: "the authority",
  celebridad: "the celebrity",
  imposibilidad: "the impossibility",
  imparcialidad: "the impartiality",
  inmensidad: "the immensity",
  inmoralidad: "the immorality",
  inmortalidad: "the immortality",
  nacionalidad: "the nationality",
  clasificación: "the classification",
  asociación: "the association",
  recomendación: "the recommendation",
  instalación: "the installation",
  guitarrista: "the guitarist",
  novelista: "the novelist",
  optimista: "the optimist",
  socialista: "the socialist",
  divorcio: "the divorce",
  palacio: "the palace",
  prefacio: "the preface",
  vicio: "the vice",
  aristocracia: "the aristocracy",
  burocracia: "the bureaucracy",
  diplomacia: "the diplomacy",
  eficacia: "the efficacy",
  decencia: "the decency",
  iniciación: "the initiation",
  digestión: "the digestion",
  congestión: "the congestion",
  indigestión: "the indigestion",
  atributo: "the attribute",
  conducto: "the duct",
  exageración: "the exaggeration",
  ilustración: "the illustration",
  comisión: "the commission",
  compresión: "the compression",
  confesión: "the confession",
  depresión: "the depression",
  discusión: "the discussion",
  impresión: "the impression",
  posesión: "the possession",
  procesión: "the procession",
  profesión: "the profession",
  reflexión: "the reflection",
  ocasión: "the occasion",
  compasión: "the compassion",
  concesión: "the concession",
  refrigerador: "the refrigerator",
};

/** Harvest junk: conjugated verb forms, artifacts, diminutives, dupes. */
const SKIP = new Set(
  [
    "la visité", "la recomendé", "la ví", "los invité", "la invitó", "la cuid",
    "los he", "los estoy", "la voy", "la means", "la compadezco", "la lechem",
    "el nümero", "los estádos", "la leccion", "el olán", "el nene", "la navidad",
    "el ref", "una pepsi", "el capitalists", "un programma", "el rosbif",
    "el biftec", "el bruto", "el atlántico", "el canario", "el telegrafista",
    "el pugilista", "el evangelista", "el metodista", "el oculista",
    "el moralista", "el modernista", "el sombrerito", "la casita",
    "los sombreritos", "un gatito", "las mesitas", "el tercer", "el primer",
    "la primera", "la segunda", "la tercera", "la cuarta", "la quinta",
    "el quinto", "el sexto", "el séptimo", "el octavo", "el noveno", "el décimo",
    "las camelias", "las noticias", "el permanente", "el explosivo",
  ].map(normalized),
);

/** Lowercase and drop the leading article, for dedupe matching. */
function normalized(term: string): string {
  return term
    .toLowerCase()
    .trim()
    .replace(/^(el|la|los|las|un|una|unos|unas)\s+/, "");
}

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

const candidates: Candidate[] = JSON.parse(
  readFileSync(join(import.meta.dirname, "../content/extracted/madrigal/vocab-candidates.json"), "utf8"),
).candidates;

const seedTerms = new Set(vocab.map((v) => normalized(v.term)));

// Dedupe candidates among themselves: "el actor" and "un actor" are one word.
// Prefer the definite-article form as the canonical term.
const byNorm = new Map<string, Candidate>();
for (const c of candidates) {
  const key = normalized(c.term);
  const existing = byNorm.get(key);
  if (!existing || (existing.article === "un" && c.article === "el")) {
    byNorm.set(key, c);
  }
}

type Entry = {
  term: string;
  translation: string;
  partOfSpeech: "noun";
  exampleSentence: string;
  tags: string[];
};

/** Plural candidates whose singular exists are duplicates. */
function pluralOfSingular(key: string): string | null {
  if (!key.endsWith("s")) return null;
  const candidates2 = [key.slice(0, -2), key.slice(0, -1)]; // -es, -s
  return candidates2.find((s) => s.length > 2) ?? null;
}

const generated: Entry[] = [];
const seenInBatch = new Set<string>();
const skipped: { term: string; reason: string }[] = [];

// First pass: collect normalized keys of everything that will be generated,
// so plural-vs-singular checks see the whole batch.
const wants = new Map<string, Candidate>();
for (const [key, c] of byNorm) {
  if (seedTerms.has(key)) continue;
  if (SKIP.has(key)) {
    skipped.push({ term: c.term, reason: "harvest junk / duplicate" });
    continue;
  }
  wants.set(key, c);
}

const pluralKeys = new Set<string>();
for (const key of wants.keys()) {
  const sing = pluralOfSingular(key);
  if (sing && (seedTerms.has(sing) || wants.has(sing))) pluralKeys.add(key);
}

// Second pass: build entries.
let i = 0;
for (const [key, c] of wants) {
  if (pluralKeys.has(key)) {
    skipped.push({ term: c.term, reason: "plural of a term already in the batch/seed" });
    continue;
  }

  // Translation: override → hand map → rule (category, then inferred) → hint.
  if (process.env.DBG === "1" && ["reflexión","pasión","adhesión"].includes(key)) console.error("DBG", key, "cat:", c.category, "inferred:", inferCategory(SPELLING[key] ?? key), "hint:", c.englishHint);
  const spellingFixed = SPELLING[key] ?? key;
  let translation = OVERRIDE[spellingFixed] ?? HAND[key] ?? null;
  if (!translation) {
    // Try the harvested category first, then the ending-based inference.
    const categories = [c.category, inferCategory(spellingFixed)];
    for (const category of categories) {
      const rule = category ? CATEGORY_RULES[category] : null;
      const english = rule && rule.suffix.test(spellingFixed) ? rule.toEnglish(spellingFixed) : null;
      if (english) {
        translation = capitalize(english);
        break;
      }
    }
    translation = translation ?? c.englishHint ?? null;
  }
  if (!translation) {
    skipped.push({ term: c.term, reason: "no translation available" });
    continue;
  }

  const bare = SPELLING[key] ?? key;
  const isAbstract = /(ción|sión|dad|ancia|encia|ía)$/.test(bare);
  const isPerson = /(ista|nte|or)$/.test(bare);
  const plural = /s$/.test(bare) && !/(ción|sión|ía)$/.test(bare); // los pantalones
  const fem = isFeminine(bare, c.article);
  const art = fem ? "La" : "El";
  const un = fem ? "una" : "un";
  const term = `${fem ? "la" : "el"} ${bare}`;
  const t = term;

  // Rotate a small set of shape-appropriate templates so the generated
  // examples don't read as one repeated line. Adjective agreement follows
  // the term's gender.
  const quality = fem ? "buena" : "bueno";
  const shapes: string[] = isAbstract
    ? [`${art} ${bare} es importante.`, `Es ${un} ${bare} nueva.`, `No entiendo ${t}.`]
    : isPerson
      ? [`${art} ${bare} trabaja en la ciudad.`, `${art} ${bare} es mi amigo.`, `¿Dónde está ${t}?`]
      : plural
        ? [`Los ${bare} están aquí.`, `Tengo los ${bare}.`]
        : [`${art} ${bare} está en la mesa.`, `Tengo ${un} ${bare}, por favor.`, `¿Dónde está ${t}?`, `${art} ${bare} es ${quality}.`];

  generated.push({
    term,
    translation,
    partOfSpeech: "noun",
    exampleSentence: shapes[i % shapes.length],
    tags: ["madrigal", "cognates"],
  });
  seenInBatch.add(key);
  i += 1;
}

generated.sort((a, b) => a.term.localeCompare(b.term));

// --- write the generated seed supplement ---
const header = `/**
 * GENERATED by npm run vocab:curate — do not edit by hand.
 *
 * Madrigal seed supplement: the remaining harvested candidates with
 * rule-derived translations (word-formation categories), hand translations
 * for everyday words from the later lesson tables, and template example
 * sentences rotated per shape. Source of truth for the analysis:
 * content/drafts/madrigal-curated.json.
 */

export type MadrigalVocabEntry = {
  term: string;
  translation: string;
  partOfSpeech: "noun";
  exampleSentence: string;
  tags: string[];
};

export const madrigalVocab: MadrigalVocabEntry[] = [
`;

const body = generated
  .map(
    (e) =>
      `  { term: ${JSON.stringify(e.term)}, translation: ${JSON.stringify(e.translation)}, partOfSpeech: "noun", exampleSentence: ${JSON.stringify(e.exampleSentence)}, tags: ${JSON.stringify(e.tags)} },`,
  )
  .join("\n");

writeFileSync(
  join(import.meta.dirname, "../content/vocab-madrigal-generated.ts"),
  header + body + "\n];\n",
);

// --- analysis output (curated JSON) ---
const out = {
  generatedAt: new Date().toISOString(),
  source: "content/extracted/madrigal/vocab-candidates.json",
  seedSize: vocab.length,
  counts: {
    candidates: candidates.length,
    uniqueAfterDedupe: byNorm.size,
    alreadyInSeed: [...byNorm.keys()].filter((k) => seedTerms.has(k)).length,
    generated: generated.length,
    skipped: skipped.length,
  },
  generated,
  skipped,
};

mkdirSync(join(import.meta.dirname, "../content/drafts"), { recursive: true });
writeFileSync(
  join(import.meta.dirname, "../content/drafts/madrigal-curated.json"),
  JSON.stringify(out, null, 2) + "\n",
);

console.log(
  `madrigal curation: ${out.counts.candidates} candidates → ` +
    `${out.counts.alreadyInSeed} already in seed, ${generated.length} generated ` +
    `(${skipped.length} skipped), wrote content/vocab-madrigal-generated.ts`,
);
