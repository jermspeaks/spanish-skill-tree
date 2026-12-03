/**
 * Lesson bodies for each concept. Keyed by concept id from content/graph.ts.
 * Markdown. Each lesson: short theory, worked examples, and the vocab it
 * introduces (which must exist in the vocab seed).
 */

export const lessons: Record<
  string,
  { body: string; examples: { es: string; en: string }[]; introducesVocab: string[] }
> = {
  "pronunciation-stress": {
    body: `# Pronunciation & Stress Rules

Spanish spelling is nearly phonetic. Learn five sounds and a stress rule and you can say almost anything written.

## The five vowels (always pure, never glided)

| Letter | Sound | Say it like |
|---|---|---|
| a | /a/ | "father" |
| e | /e/ | "met" |
| i | /i/ | "machine" |
| o | /o/ | "or" (shorter) |
| u | /u/ | "flute" |

Never slide vowels together the way English does: *no* is "noh", not "nou". *Mi* is "mee", not "my".

## Tricky consonants

- **h** is silent: *hola* = "OH-lah"
- **j** is a hard throaty h: *trabajo* = "trah-BAH-hoh"
- **ñ** = "ny": *mañana* = "mah-NYAH-nah"
- **ll** = "y" (or a soft "j" in Spain): *llamo* = "YAH-moh"
- **r** taps once; **rr** rolls: *pero* (but) vs *perro* (dog)
- **z** before a vowel = "s" (Latin America) or th (Spain): *cazar*
- **c** before e/i = s (LatAm) or th (Spain); otherwise "k"

## The stress rule

1. Ends in a vowel, **n**, or **s** → stress the **second-to-last** syllable: *ha-BLA*, *mu-CHA-chas*, *ta-MA-l*
2. Ends in any other consonant → stress the **last** syllable: *ha-BLAR*, *te-LE-fo-noh* breaks rule → see accent
3. A written accent (**á é í ó ú**) overrides both rules: *teléfono* = "te-LE-fo-noh", *está* = "es-TAH"

## Why this is the base node

Everything downstream — conjugations, reading aloud, hearing your own writing — relies on syllable chunking. If you can chunk *des-pa-cí-to*, you can also see *de + spa + cí + to* inside longer verbs later.`,
    examples: [
      { es: "Hola, me llamo Jeremy.", en: "Hello, my name is Jeremy." },
      { es: "Mañana trabajo.", en: "Tomorrow I work." },
      { es: "El teléfono está aquí.", en: "The telephone is here." },
    ],
    introducesVocab: ["hola", "gracias", "por favor", "sí", "no", "mañana", "el teléfono"],
  },

  "cognates-gender": {
    body: `# Cognates & Gender Guesswork

## You already know thousands of words

Spanish shares Latin roots with English. You can read much of Spanish on day one:

- *importante, familia, hospital, animal,Doctor* → importante, familia, hospital, animal, doctor
- *-ción* → -tion: *información, nación, educación*
- *-dad* → -ty: *universidad, ciudad*
- *-ía* → -y: *farmacia, agencia*

Watch out for the "falsos amigos": *embarazada* (pregnant, not embarrassed), *éxito* (success, not exit), *actualmente* (currently, not actually).

## Every noun has a gender

Most nouns ending in **-o** are masculine; most ending in **-a** are feminine:

- *el libro* (the book), *el gato* (the cat)
- *la casa* (the house), *la mesa* (the table)

Common exceptions to memorize as chunks (they come from Greek -ma/-ta):

- masculine: *el problema, el sistema, el idioma, el día*
- feminine: *la mano, la noche, la tarde, la gente*

## Plural in one second

- Ends in a vowel → add **-s**: *libro → libros, casa → casas*
- Ends in a consonant → add **-es**: *ciudad → ciudades, animal → animales*`,
    examples: [
      { es: "La información es importante.", en: "The information is important." },
      { es: "El problema es el sistema.", en: "The problem is the system." },
      { es: "Mi familia tiene un animal.", en: "My family has an animal." },
    ],
    introducesVocab: ["la familia", "la casa", "el gato", "el perro", "el libro", "la mesa", "el problema", "la ciudad", "el animal", "la noche"],
  },

  "articles-agreement": {
    body: `# Articles & Gender Agreement

## The definite articles (the)

| | masculine | feminine |
|---|---|---|
| singular | **el** libro | **la** casa |
| plural | **los** libros | **las** casas |

## The indefinite articles (a / some)

| | masculine | feminine |
|---|---|---|
| singular | **un** libro | **una** casa |
| plural | **unos** libros | **unas** casas |

## Agreement is the grammar engine

Articles, and later adjectives, copy the noun's gender and number:

- *la casa blanca* — the white house
- *los gatos negros* — the black cats
- *unas mesas pequeñas* — some small tables

## Two rules that bite later, so plant them now

1. **el** (not *la*) before a stressed *a-* feminine noun: *el agua* (but *las aguas*).
2. Nouns are always with their article in your head: learn **el problema**, not bare *problema*. The dictionary in this app stores nouns with their article for this reason.`,
    examples: [
      { es: "El gato es negro y el perro es blanco.", en: "The cat is black and the dog is white." },
      { es: "Una casa, unas mesas, un libro.", en: "A house, some tables, a book." },
      { es: "El agua de la ciudad es buena.", en: "The water from the city is good." },
    ],
    introducesVocab: ["el agua", "blanco", "negro", "grande", "pequeño", "bueno"],
  },

  "subject-pronouns-ser": {
    body: `# Subject Pronouns & Ser

## The person system

| Spanish | English | Notes |
|---|---|---|
| yo | I | |
| tú | you | informal, one person (Spain & LatAm) |
| usted (ud.) | you | formal, one person |
| él / ella | he / she | |
| nosotros / nosotras | we | -as if all-female |
| vosotros / vosotras | you all | informal plural, **Spain only** |
| ustedes (uds.) | you all | Americas (and formal Spain) |
| ellos / ellas | they | |

Latin America runs on four forms: **yo, tú, él/ella/usted, ustedes/ellos** — plus nosotros.

## Ser — the "essence" verb

| person | form |
|---|---|
| yo | **soy** |
| tú | **eres** |
| él / ella / usted | **es** |
| nosotros | **somos** |
| vosotros | **sois** |
| ellos / ustedes | **son** |

## Use ser for DOCTOR

**D**escription (*Soy alto*), **O**ccupation (*Soy estudiante*), **C**haracteristic (*Es amable*), **T**ime (*Son las dos*), **O**rigin (*Soy de California*), **R**elationship (*Ella es mi hermana*).

These six slots are permanent properties — that's the whole ser/estar fork you'll meet in the next node.`,
    examples: [
      { es: "Soy de California. Soy estudiante.", en: "I'm from California. I'm a student." },
      { es: "Ella es mi hermana. Es muy amable.", en: "She is my sister. She is very kind." },
      { es: "Nosotros somos una familia grande.", en: "We are a big family." },
    ],
    introducesVocab: ["yo", "la hermana", "el hermano", "el estudiante", "el trabajo", "alto", "amable"],
  },

  "estar-vs-ser": {
    body: `# Estar vs Ser

## Estar conjugation

| person | form |
|---|---|
| yo | **estoy** |
| tú | **estás** |
| él / ella / usted | **está** |
| nosotros | **estamos** |
| vosotros | **estáis** |
| ellos / ustedes | **están** |

## Use estar for PLACE and conditions

**P**osition (*El gato está en la mesa*), **L**ocation (*Estoy en casa*), **A**ction in progress (*Estoy trabajando*), **C**ondition (*La comida está fría*), **E**motion (*Estoy feliz hoy*).

## The fork in one line

- *Soy feliz* → I am a happy person by nature.
- *Estoy feliz* → I'm happy right now.
- *La sopa es de tomate* → it's tomato soup (essence).
- *La sopa está fría* → the soup is cold right now (condition).

## Location uses estar — even for permanent things

*Está en California.* Events: *La fiesta es en mi casa* (where it happens) but *mi casa está en la ciudad* (where it sits).`,
    examples: [
      { es: "Estoy en casa. La sopa está fría.", en: "I'm at home. The soup is cold." },
      { es: "El gato está en la mesa.", en: "The cat is on the table." },
      { es: "Estoy feliz hoy porque es mi cumpleaños.", en: "I'm happy today because it's my birthday." },
    ],
    introducesVocab: ["en casa", "la sopa", "frío", "caliente", "feliz", "triste", "cansado", "aquí"],
  },

  "basic-power-verbs": {
    body: `# Power Verbs: tener, querer, poder, ir

Four verbs cover a huge share of everyday speech. All are irregular now; their patterns recur in later nodes.

## tener — to have (age, possessions, obligations)

| person | form |
|---|---|
| yo | **tengo** |
| tú | **tienes** |
| él/ella/usted | **tiene** |
| nosotros | **tenemos** |
| vosotros | **tenéis** |
| ellos/ustedes | **tienen** |

Age is *tener*: **Tengo treinta años** (I am 30). Obligation: **tener que + inf** = must (*Tengo que trabajar*).

## querer — to want (and to love)

**quiero, quieres, quiere, queremos, queréis, quieren** (stem e→ie — you'll meet this family again).
Want to do: **quiero + infinitive** (*Quiero comer*).

## poder — can, to be able

**puedo, puedes, puede, podemos, podéis, pueden** (o→ue).
**poder + infinitive**: *No puedo ir hoy.*

## ir — to go (and the near future)

**voy, vas, va, vamos, vais, van**.
**ir a + infinitive** = going to: **Voy a estudiar español** (I'm going to study Spanish) — your first future tense, for free.`,
    examples: [
      { es: "Tengo treinta años y tengo que trabajar.", en: "I'm thirty years old and I have to work." },
      { es: "Quiero comer pero no puedo ir al restaurante.", en: "I want to eat but I can't go to the restaurant." },
      { es: "Vamos a estudiar español mañana.", en: "We're going to study Spanish tomorrow." },
    ],
    introducesVocab: ["tener", "querer", "poder", "ir", "comer", "el restaurante", "el año", "trabajar", "estudiar"],
  },
};
