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

  "noun-gender-basics": {
    body: `# Nouns: Masculine & Feminine

Every Spanish noun has a gender — and that gender controls every article and adjective around it. Storing the gender *with* the word is half of agreement.

## People: usually -o / -a

| masculine | feminine | |
|---|---|---|
| el hijo | la hija | son / daughter |
| el padre | la madre | father / mother |
| el profesor | la profesora | teacher |
| el doctor | la doctora | doctor |

Famous irregular pairs: *el actor → la actriz*, *el rey → la reina*. And some pairs are simply different words: *el hombre → la mujer*.

Invariable endings — no change at all: **-ante, -ista**: *el/la estudiante, el/la pianista*.

## Things: the pattern, then the exceptions

- **-o → masculine**: *el libro, el vaso, el teléfono*
- **-a → feminine**: *la casa, la mesa, la silla*

PERO — memorize these as chunks:

- masculine despite **-a**: *el día, el mapa, el problema, el idioma*
- feminine despite **-o**: *la mano, la foto, la moto, la radio*

**-e / consonant** nouns are either: masculine by default (*el coche, el cine, el hotel, el lápiz, el pan*), feminine for **-ción / -sión / -dad** (*la canción, la ciudad, la universidad*) plus a set to learn (*la clase, la noche, la leche, la flor*).

## The habit that pays forever

Learn the article **with** the noun: *el problema*, never bare *problema*. This dictionary stores nouns with their article for exactly this reason.`,
    examples: [
      { es: "Mi padre trabaja en la ciudad y mi madre trabaja aquí.", en: "My father works in the city and my mother works here." },
      { es: "La hija de mi hermana es una niña pequeña.", en: "My sister's daughter is a little girl." },
      { es: "El coche de mi madre está en el hotel.", en: "My mother's car is at the hotel." },
    ],
    introducesVocab: ["el padre", "la madre", "el hijo", "la hija", "el hombre", "la mujer", "el coche", "el cine", "el hotel", "la noche", "el día", "la mano"],
  },

  "indefinite-article": {
    body: `# The Indefinite Article: un, una, unos, unas

| | masculine | feminine |
|---|---|---|
| singular | **un** libro | **una** casa |
| plural | **unos** libros | **unas** casas |

## Two jobs

1. **Identify** — slotting something into a class:
   - *—¿Qué es eso? —Es un reloj.*
   - *La papaya es una fruta.*
2. **Quantity** — *un/una* = one; *unos/unas* = some, a few:
   - *Una entrada, por favor.*
   - *He comprado unos libros.*

*Unos/unas* also cover plural-only objects: *unas tijeras* (scissors), *unos vaqueros* (jeans).

## The famous trap: un before stressed a-

Feminine nouns starting with a **stressed a-** take **un** in the singular: *un águila, un aula* — but *unas águilas*, and *una pequeña hacha* (an adjective in between restores *una*).`,
    examples: [
      { es: "Es un reloj y son unas sillas.", en: "It's a clock and they're some chairs." },
      { es: "Un lápiz y una flor, por favor.", en: "A pencil and a flower, please." },
      { es: "Hay unas cajas en el coche.", en: "There are some boxes in the car." },
    ],
    introducesVocab: ["el reloj", "el lápiz", "la flor", "la silla", "la caja"],
  },

  "adjectives-agreement": {
    body: `# Adjectives & Agreement

Adjectives copy their noun — gender and number. This is the engine behind *la casa blanca / los gatos negros*.

## The forms

| ending | masculine sing. | feminine sing. | plural |
|---|---|---|---|
| -o | pequeño | pequeña | pequeños / pequeñas |
| -e | inteligente | inteligente | inteligentes |
| consonant | azul | azul | azules |
| -or / -án / -ón | encantador | encantadora | encantadores / encantadoras |

Spelling bites: *feliz → felices, joven → jóvenes, marrón → marrones*.

## Three rules

1. The adjective matches its noun: *Susana y Elena son muy trabajadoras.*
2. A mixed group (masculine + feminine) takes the **masculine plural**: *Antonio y Marta son altos.*
3. Most adjectives follow the noun: *un coche pequeño* — opposite of English word order.`,
    examples: [
      { es: "Mi hermana es inteligente y mi hermano es alto.", en: "My sister is intelligent and my brother is tall." },
      { es: "El coche es azul y la casa es pequeña.", en: "The car is blue and the house is small." },
      { es: "Los gatos negros y los perros blancos.", en: "The black cats and the white dogs." },
    ],
    introducesVocab: ["inteligente", "joven", "azul", "marrón", "viejo"],
  },

  "numbers-cardinals": {
    body: `# Numbers: uno, dos, tres…

## 0–10

cero · uno · dos · tres · cuatro · cinco · seis · siete · ocho · nueve · diez

Tens: *veinte, treinta, cuarenta, cincuenta, sesenta, setenta, ochenta, noventa*. Compounds use **y**: *treinta y dos*. The 20s are single words: *veintiuno, veintidós*.

## Bigger numbers

- **100** = *cien* — but *ciento uno* (101+)
- **200–900** agree in gender: *doscientos libros / doscientas personas*
- **1.000** = *mil* (never *un mil*); *dos mil, diez mil*
- **1.000.000** = *un millón **de*** personas; *dos millones de*

## What numbers unlock

- Age: *Tengo treinta años.*
- Dates: *Hoy es el cuatro de febrero.*
- Time: *a las tres y veinte*
- Exact quantities: *En mi clase hay catorce estudiantes.*

*Uno/una* shrink before a noun: *veintiún hombres, treinta y una libras* — see the indefinite-article node.`,
    examples: [
      { es: "Dos cafés, por favor.", en: "Two coffees, please." },
      { es: "Mi hermano tiene veinte años y mi hermana trece.", en: "My brother is twenty and my sister is thirteen." },
      { es: "La escuela tiene cien estudiantes y dos mil libros.", en: "The school has one hundred students and two thousand books." },
    ],
    introducesVocab: ["dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve", "diez", "cien"],
  },

  "interrogatives": {
    body: `# Interrogatives: quién, qué, cuál, cuándo, dónde

Question words carry a written accent — always: *¿Qué? ¿Quién? ¿Dónde?* (the accent-rules node explains why).

| word | asks about | example |
|---|---|---|
| **¿quién?** (¿quiénes?) | a person's identity | *¿Quién es esa señora?* |
| **¿qué?** | things, actions, definitions | *¿Qué tienes en la mano?* |
| **¿qué + noun?** | a kind of thing | *¿Qué queso prefieres?* |
| **¿cuál?** (¿cuáles?) | which one, from a set | *¿Cuál es tu coche?* |
| **¿cuándo?** | time | *¿Cuándo empieza la clase?* |
| **¿dónde?** | place | *¿Dónde está el hotel?* |
| **¿cómo?** | manner, state | *¿Cómo está tu hermana?* |

## Word order

- Interrogative as **subject** → question word + verb: *¿Quién ha llamado?*
- Interrogative as **complement** → question word + verb + subject: *¿Qué ha vendido Alejo?*`,
    examples: [
      { es: "¿Quién trabaja en la escuela?", en: "Who works at the school?" },
      { es: "¿Qué comes hoy y dónde?", en: "What are you eating today, and where?" },
      { es: "¿Cuál es tu teléfono? ¿Cuándo trabajas?", en: "Which is your phone? When do you work?" },
    ],
    introducesVocab: ["quién", "qué", "cuál", "cuándo", "dónde", "cómo"],
  },

  "regular-present": {
    body: `# Present Tense: Regular Verbs

Cut the infinitive ending, add the person ending. Three conjugations, one system:

| person | -ar (trabajar) | -er (comer) | -ir (vivir) |
|---|---|---|---|
| yo | trabaj**o** | com**o** | viv**o** |
| tú | trabaj**as** | com**es** | viv**es** |
| usted / él / ella | trabaj**a** | com**e** | viv**e** |
| nosotros/-as | trabaj**amos** | com**emos** | viv**imos** |
| vosotros/-as | trabaj**áis** | com**éis** | viv**ís** |
| ustedes / ellos | trabaj**an** | com**en** | viv**en** |

## What the present covers

- Facts and information: *Mi hermano trabaja en una empresa.*
- Habits: *Cenamos temprano todos los días. ¿Trabajas los domingos?*
- General truths: *La Tierra gira alrededor del Sol.*

## One built-in irregular

*ver*: **veo, ves, ve**, vemos, veis, ven — a one-letter stem plus the regular endings.`,
    examples: [
      { es: "Yo hablo español con mi familia.", en: "I speak Spanish with my family." },
      { es: "No bebo café, como pan.", en: "I don't drink coffee, I eat bread." },
      { es: "¿Dónde vives? — Vivo en la ciudad.", en: "Where do you live? — I live in the city." },
    ],
    introducesVocab: ["hablar", "vivir", "beber", "leer", "escribir"],
  },

  "stem-changers": {
    body: `# Stem-Changing Verbs (the "boot" verbs)

The endings stay regular; a stressed vowel **inside the stem** changes. *nosotros/vosotros* keep the normal stem — the changes draw a boot shape on the conjugation table.

## e → ie (querer, pensar, cerrar, empezar, preferir, entender)

| | querer |
|---|---|
| yo | **quiero** |
| tú | quieres |
| usted / él / ella | quiere |
| nosotros | **queremos** |
| vosotros | **queréis** |
| ustedes / ellos | quieren |

## o → ue (poder, dormir, contar, volver, encontrar)

*duermo, duermes, duerme… dormimos, dormís, duermen.* Also **jugar** (u→ue): *juego, juegas… jugamos.*

## e → i (only -ir verbs: pedir, seguir, repetir)

*pido, pides, pide… pedimos, pedís, piden.*

## Two outliers you already know

*venir → vengo…* and *decir → digo…* have an irregular **yo on top of** the stem change — that's the next node.`,
    examples: [
      { es: "Quiero dormir ahora.", en: "I want to sleep now." },
      { es: "¿Piensas volver a la escuela hoy?", en: "Are you thinking of coming back to the school today?" },
      { es: "No puedo cerrar la caja. Pido un café.", en: "I can't close the box. I'm ordering a coffee." },
    ],
    introducesVocab: ["pensar", "cerrar", "dormir", "volver", "pedir"],
  },

  "irregular-yo-present": {
    body: `# Irregular Yo Forms

Regular everywhere except the *yo* form — so you only memorize the yo:

| verb | yo | rest |
|---|---|---|
| hacer | **hago** | haces, hace, hacemos… |
| poner | **pongo** | pones, pone, ponemos… |
| traer | **traigo** | traes, trae, traemos… |
| salir | **salgo** | sales, sale, salimos… |
| conocer | **conozco** | conoces, conoce, conocemos… |
| conducir | **conduzco** | conduces, conduce… |
| saber | **sé** | sabes, sabe, sabemos… |
| dar | **doy** | das, da, damos… |

Two patterns worth seeing: **-go** (hago, salgo, pongo) and **-zco** after a vowel (conozco, conduzco).

## Fully irregular, but with familiar faces

- *ver*: veo, ves, ve, vemos, veis, ven
- *oír*: oigo, oyes, oye, oímos, oís, oyen
- *ir*: voy, vas, va, vamos, vais, van — already yours from the power verbs.`,
    examples: [
      { es: "Hago la comida y pongo la mesa.", en: "I make the food and set the table." },
      { es: "¿Sabes dónde está el hotel?", en: "Do you know where the hotel is?" },
      { es: "Salgo de la escuela a las cinco. Conozco a tu hermano.", en: "I leave the school at five. I know your brother." },
    ],
    introducesVocab: ["hacer", "poner", "salir", "conocer", "saber", "ver"],
  },

  "hay-impersonal": {
    body: `# Hay: There is / There are

*Hay* is *haber* in its impersonal form — it **never changes**, whatever follows.

## The pattern

- *hay* + **un/una** + singular: *Hay un vaso en la mesa.*
- *hay* + a number or plural: *Hay cinco alumnos. Hay naranjas en la nevera.*
- *hay* + non-countable: *Hay pan. ¿Hay leche? — No hay mucho.*

## Negatives

- *No hay **ningún** hotel en esta calle.* (ningún/ninguna + singular)
- *No hay árboles en mi calle.*

Ask about it: *¿Cuántos chicos hay en tu clase? — Hay nueve.*

## The junction: hay vs estar

Both put things in places, but:

- ***hay*** — **existence** (one of many, unidentified): *Hay un cine en mi barrio.*
- ***estar*** — **location** of something specific: *El cine está en la calle Mayor.*

*Hay un teléfono en la mesa* (some phone) vs *El teléfono está en la mesa* (your phone).`,
    examples: [
      { es: "Hay un gato en la mesa.", en: "There's a cat on the table." },
      { es: "En mi casa hay dos relojes.", en: "There are two clocks in my house." },
      { es: "No hay leche, pero hay pan.", en: "There's no milk, but there's bread." },
    ],
    introducesVocab: ["hay", "el pan", "la leche", "el vaso"],
  },

  "reflexive-verbs": {
    body: `# Reflexive Verbs: me, te, se

Daily-routine verbs pair the action with the doer — you wake **yourself** up, wash **yourself**. The infinitive wears *se*: *levantarse, ducharse*.

## The pronouns (before the conjugated verb)

| person | pronoun | levantarse |
|---|---|---|
| yo | **me** | me levanto |
| tú | **te** | te levantas |
| usted / él / ella | **se** | se levanta |
| nosotros/-as | **nos** | nos levantamos |
| vosotros/-as | **os** | os levantáis |
| ustedes / ellos | **se** | se levantan |

Stem changes survive the se: *despertarse → me despierto, te despiertas… nos despertamos.*

## The contrast that bites

- *Me lavo* — I wash **myself**.
- *Lavo el coche* — I wash the car. (same verb; no reflexive needed)

## The routine module

*Me despierto a las seis, me levanto, me ducho, me acuesto a las diez…* — the daily-routine vocabulary lives in this node's dictionary seed.`,
    examples: [
      { es: "Me levanto a las siete y mi hermano se levanta a las ocho.", en: "I get up at seven and my brother gets up at eight." },
      { es: "Me ducho por la mañana y me acuesto a las diez.", en: "I shower in the morning and go to bed at ten." },
      { es: "¿Te despiertas temprano? — No, nunca.", en: "Do you wake up early? — No, never." },
    ],
    introducesVocab: ["levantarse", "ducharse", "acostarse", "despertarse"],
  },

  "ir-a-future": {
    body: `# The Near Future: ir a + infinitive

You already own *ir* (voy, vas, va…). Point it at another verb and the future comes free:

**voy / vas / va / vamos / vais / van + a + infinitive**

- *Voy a estudiar esta noche.*
- *¿Qué vas a hacer esta noche? — Voy a ir al cine.*
- *Vamos a cenar en un restaurante mexicano.*

## When to use it

Plans and intentions — now, tonight, mañana, este verano: *Tengo sueño. Voy a acostarme.*

## With reflexive verbs — either position

- *Laura y Jaime **van a casarse** este verano.*
- *Laura y Jaime **se van a casar** este verano.*

Both correct: the pronoun slides in front of the conjugated verb or hangs off the infinitive.`,
    examples: [
      { es: "Voy a estudiar español esta noche.", en: "I'm going to study Spanish tonight." },
      { es: "Mi hermana va a trabajar este verano.", en: "My sister is going to work this summer." },
      { es: "¿Qué vas a hacer el fin de semana?", en: "What are you going to do on the weekend?" },
    ],
    introducesVocab: ["el verano", "el fin de semana", "esta noche"],
  },

  "negation-words": {
    body: `# Negation: no, nada, nadie, nunca

## Where no goes

Before the verb, after object pronouns: *No tengo hambre. No las encuentro.*

## Spanish stacks negatives

Unlike English, extra negative words **agree** with the no:

- *No veo **nada**.* (I don't see anything)
- *No conozco a **nadie**.* (I don't know anyone)
- **Nunca** bebo café.

When the negative word comes **before** the verb, *no* disappears:

- *Nadie está en casa.* — but *No está en casa **nadie**.*

## Coincidence: también / tampoco

- *Yo también* — me too (agreeing with an affirmative)
- *Yo tampoco* — me neither (agreeing with a negative)

*—No puedo ir hoy. —Yo tampoco.*`,
    examples: [
      { es: "No como nada por la noche.", en: "I don't eat anything at night." },
      { es: "Nunca bebo café.", en: "I never drink coffee." },
      { es: "—No puedo ir hoy. —Yo tampoco.", en: "—I can't go today. —Me neither." },
    ],
    introducesVocab: ["nada", "nadie", "nunca", "también", "tampoco"],
  },

  "core-prepositions": {
    body: `# Core Prepositions: a, de, en

## a — time, people, direction

- Time of day: *a las cinco, a mediodía*
- Personal **a** before a specific person (or pet) as object: *Veo a Pedro. Le doy la comida a los gatos.*
- Direction: *Voy a la escuela.* — and **a + el = al**: *Voy al cine.*

## de — origin, possession

- Origin: *Soy de California.*
- Possession runs **backwards** vs English: *el coche **de** mi madre* (my mother's car).

## en — place, transport, dates

- Transport: *en autobús, en tren* (not *por*)
- Months and years: *en enero, en 1492* — but *el 12 de octubre*

## desde / hasta

Start and end points in time: *Trabajo desde las ocho hasta las cinco.*`,
    examples: [
      { es: "Voy a la escuela en autobús.", en: "I go to school by bus." },
      { es: "El coche de mi madre es azul.", en: "My mother's car is blue." },
      { es: "El lunes trabajo desde las ocho hasta las cinco.", en: "On Monday I work from eight to five." },
    ],
    introducesVocab: ["el autobús", "el tren", "el lunes", "el domingo"],
  },

  "accent-rules": {
    body: `# Accent Rules: Why the Tilde Exists

Two stress rules predict most words; the tilde marks every rule-breaker.

## The two rules

1. Ends in a **vowel, n, or s** → stress the penultimate syllable: *ca-sa, ha-blan, es-tu-dian-tes*
2. Ends in any **other consonant** → stress the last syllable: *es-pa-ñol, ha-blar, re-loj*

## The tilde overrides

When the stress breaks the rules, write an accent on the strong syllable:

- *teléfono* (rule 1 would predict te-le-**fo**-no; the stress is te-**lé**-)
- *lápiz, inglés, sábado, médico, árbol, azúcar*

## Diphthongs and hiatus

Weak vowels *i, u* merge with strong vowels into one syllable — and when the weak vowel carries the stress, it gets the tilde:

- *adiós, león* (stressed weak vowel)
- *día, continúa* (the vowels split — hiatus — and the tilde marks the strong part)

## Plurals shift the accent

- *inglés → ingleses*, *autobús → autobuses* (rule 1 restored, tilde drops)
- *joven → jóvenes*, *ratón → ratones* (rule broken, tilde gained)

## Ties back

Interrogatives (*¿qué?, ¿dónde?*) always carry their accent — they are rule-breakers by design.`,
    examples: [
      { es: "El médico trabaja en el hospital.", en: "The doctor works at the hospital." },
      { es: "Hay un árbol grande en la escuela.", en: "There's a big tree at the school." },
      { es: "Mi hermana estudia inglés.", en: "My sister studies English." },
    ],
    introducesVocab: ["el médico", "el árbol", "el inglés"],
  },

  "capitalization": {
    body: `# Capitalization: Much Less Than English

Spanish capitalizes far less. Months, days of the week, languages and nationalities all stay lowercase: *el lunes, enero, inglés, español*.

## What does take a capital

1. The first word of a sentence and after a period: *He visto a Jaime. Me ha dado recuerdos para ti.*
2. After a colon opening a letter: *Querida Luis:*
3. Proper names — people, places, institutions: *Arturo Sánchez, Museo del Prado, Bolivia*
4. Titles of dignity and treatment abbreviations: *el Rey, Sra. Allende, Dr. Blanco*

## The article follows the name

When a proper name carries an article, capitalize it too: *La Paz, El Escorial, Los Álamos.*`,
    examples: [
      { es: "El lunes trabajo en la escuela.", en: "On Monday I work at the school." },
      { es: "Mi hermana estudia inglés en el verano.", en: "My sister studies English in the summer." },
      { es: "La Paz es una ciudad grande.", en: "La Paz is a big city." },
    ],
    introducesVocab: [],
  },

  "article-absence-contrast": {
    body: `# When the Article Disappears

Spanish drops **un/una** in two big situations where English keeps "a". Knowing when it comes back is the skill.

## 1. After ser with a role, no article

Profession, religion, nationality, ideology — the role is a category, not one concrete person:

- *Soy estudiante.* — I'm a student.
- *Mi hermana es abogada.* — My sister is a lawyer.
- *Es francesa.* — She's French.

**But the article returns when:**

- a qualifying adjective joins the noun: *Es una abogada muy amable.* (a very kind lawyer)
- you're identifying *which one*: *¿Quién es Almodóvar? —Es un director de cine.*

## 2. With the object as a category, not an instance

When the direct object is "the kind of thing", not a specific one:

- *No tengo coche.* — I don't have a car.
- *¿Tienes teléfono?* — Do you have a phone (at all)?
- *Mi padre escribe novelas.* — My father writes novels (as a genre).
- *¿Hay pan?* — Is there bread?

**The article returns when it's about quantity or description:**

- *Ha publicado una novela.* — She has published ONE novel.
- *Tengo una hermana.* — I have one (a) sister.
- *Tengo unos sellos muy raros.* — some very rare stamps.

## The habit to build

Ask yourself: **category or instance?** *Soy abogada* (what I am) vs *Es una abogada muy amable* (which one, described). English says "a" in both; Spanish only says it for instances.`,
    examples: [
      { es: "Soy estudiante y mi hermana es abogada.", en: "I'm a student and my sister is a lawyer." },
      { es: "No tengo coche, voy en autobús.", en: "I don't have a car, I go by bus." },
      { es: "Es una abogada muy amable.", en: "She's a very kind lawyer." },
    ],
    introducesVocab: ["el abogado", "la novela", "el sello"],
  },

  "comparative-adjectives": {
    body: `# Comparatives: más, menos, tan

## More / less than

**más / menos + adjective + que** — and the adjective agrees with what it describes:

- *Una jirafa es más alta que un oso.* — A giraffe is taller than a bear.
- *Clara es menos trabajadora que Raúl.* — Clara works less than Raúl.
- *Mis libros son más caros.* — My books are more expensive.

## The four irregulars (from viejo/bueno/malo)

| more | less |
|---|---|
| **mayor** (older) | **menor** (younger) |
| **mejor** (better) | **peor** (worse) |

- *Eva es mayor que Javi.* — Eva is older than Javi.
- *El café de mi madre es mejor que el de mi padre.* — My mother's coffee is better than my father's.
- No **más** with these: *mejor*, never *más bueno* (colloquial at best).

## As ... as

**tan + adjective + como** (or *igual de + adjective*):

- *Soy tan alto como mi hermano.* — I'm as tall as my brother.
- *Su casa es igual de pequeña.* — Her house is just as small.

## Leaving out the second half

Like English, you can stop at the adjective: *Este piso es pequeño; yo quiero uno más grande.*`,
    examples: [
      { es: "Una jirafa es más alta que un oso.", en: "A giraffe is taller than a bear." },
      { es: "Mi café es mejor que el de mi hermana.", en: "My coffee is better than my sister's." },
      { es: "Soy tan alto como mi hermano.", en: "I'm as tall as my brother." },
    ],
    introducesVocab: ["que", "como", "tan", "el oso", "la jirafa", "mejor", "peor", "mayor", "menor"],
  },

  "superlative-adjectives": {
    body: `# Superlatives: the most in the group

## The formula

**el/la/los/las (+ noun) + más/menos + adjective + de** — compare one thing against a whole group:

- *La escuela es la más grande de la ciudad.* — The school is the biggest in the city.
- *Hugo es el menos hablador de mis amigos.* — Hugo is the least talkative of my friends.
- *Soy el menor de mi familia.* — I'm the youngest in my family.

The article agrees with the noun it points at: *mi trabajo es el mejor*, *mis primas son las mayores*.

## The same four irregulars

| more | less |
|---|---|
| el/la **mayor** | el/la **menor** |
| el/la **mejor** | el/la **peor** |

- *Estas naranjas son las mejores de España.* — these oranges are the best in Spain.

## de — not que

The group takes **de**: *el más alto **de** la clase*. Save **que** for the two-way comparison from the last node. You can also drop the group entirely: *Este televisor es el más caro.*`,
    examples: [
      { es: "La escuela es la más grande de la ciudad.", en: "The school is the biggest in the city." },
      { es: "Soy el menor de mi familia.", en: "I'm the youngest in my family." },
      { es: "Mi trabajo es el mejor del mundo.", en: "My job is the best in the world." },
    ],
    introducesVocab: ["el mundo"],
  },

  "possessives": {
    body: `# Possessives: mi, tu, su... and mío

## Short forms — before the noun

They agree with the **thing possessed**, not the owner:

| owner | singular thing | plural thing |
|---|---|---|
| yo | **mi** casa | **mis** casas |
| tú | **tu** coche | **tus** coches |
| él/ella/usted | **su** escuela | **sus** libros |
| nosotros | **nuestro** coche / **nuestra** casa | **nuestros/nuestras** |
| vosotros | vuestro/vuestra | vuestros/vuestras |
| ellos/ustedes | **su** familia | **sus** hijos |

## The su trap

**su/sus** = his, her, its, their, *and* your (usted/ustedes). Context — usually the person just mentioned — tells you who owns it.

## Long forms — after ser

**mío, tuyo, suyo, nuestro...** answer "whose is it?":

- *¿Es tuyo este diccionario?* — Is this dictionary yours?
- *El coche es mío y el lápiz es tuyo.*

## Body parts break the pattern

With body parts and personal items Spanish uses **el/la**, not mi/tu: *Me duele la cabeza* (my head hurts — literally "the head hurts me"). Plant it now; the dolor construction arrives later.`,
    examples: [
      { es: "Mi casa es pequeña y tu casa es grande.", en: "My house is small and your house is big." },
      { es: "Nuestro coche es azul y su coche es negro.", en: "Our car is blue and his car is black." },
      { es: "El libro es mío y el lápiz es tuyo.", en: "The book is mine and the pencil is yours." },
    ],
    introducesVocab: ["mi", "tu", "su", "nuestro", "mío"],
  },

  "direct-object-pronouns": {
    body: `# Direct Object Pronouns: lo, la, los, las

## What they replace

The direct object — the thing the verb acts on. Ask "*whom? what?*" after the verb:

- *No encuentro el pan.* → what? → *No **lo** encuentro.*
- *¿Quieres este libro? —No, no **lo** quiero.*

## The forms (they copy the THING, not the speaker)

| | thing replaced |
|---|---|
| **lo** | a him / a masculine thing |
| **la** | a her / a feminine thing |
| **los** | them (masc, or masc+fem mixed) |
| **las** | them (fem) |

- *¿Amas a tus padres? —Sí, **los** quiero.*
- *¿Dónde está Marisa? No **la** veo.*

## Placement — always before the conjugated verb

- *No **lo** encuentro.* — never ~encuentro lo
- After an infinitive, it can attach to the end: *Quiero **comerlo** hoy.* (same meaning as *Lo quiero comer*.)

## With people, watch the personal a

People as direct objects keep the *a*: *Veo a mi hermano* → *Lo veo.* (You'll see this *a* again — it's the personal *a*.)`,
    examples: [
      { es: "¿El libro? Lo leo en la noche.", en: "The book? I read it at night." },
      { es: "No lo sé.", en: "I don't know." },
      { es: "Quiero comerlo hoy.", en: "I want to eat it today." },
    ],
    introducesVocab: ["lo", "la", "los", "las"],
  },

  "indirect-object-pronouns": {
    body: `# Indirect Object Pronouns: me, te, le...

## What they replace

The *to whom / for whom* of the sentence:

- *Luis ha regalado un reloj a Chus.* → *Luis **le** ha regalado un reloj.*

## The forms — no gender, only person + number

| person | pronoun |
|---|---|
| me | to me |
| te | to you (informal) |
| **le** | to him / to her / to you (formal) |
| nos | to us |
| os | to you all (Spain) |
| **les** | to them / to you all |

## Placement — same rule as lo/la/los/las

Before the conjugated verb, or after an infinitive:

- *Mi madre **me** escribe.* — My mother writes to me.
- *Quiero **escribirle**.* — I want to write to her.

## The le/les clarity trick

*Le* is ambiguous (him? her? you?). Spanish keeps the noun too:

- *Le leo un libro **a mi hijo**.* — I read a book to my son.

This doubling is normal, not redundant.`,
    examples: [
      { es: "Mi madre me escribe.", en: "My mother writes to me." },
      { es: "Le leo un libro a mi hijo.", en: "I read a book to my son." },
      { es: "Les hablo español.", en: "I speak Spanish to them." },
    ],
    introducesVocab: ["me", "te", "le", "les", "nos"],
  },

  "gustar-verbs": {
    body: `# Gustar: to be pleasing

## The flip

*Gustar* doesn't mean "to like" — it means **to be pleasing to**. The thing liked is the subject; the liker is an indirect object:

- *Me gusta el café.* — Coffee pleases me. (I like coffee.)
- *No **le** gusta trabajar.* — She doesn't like working.

## The number trap

**gusta** with one thing (or any infinitive), **gustan** with several:

- *Me gusta el café.* — one thing
- *Me **gustan** los gatos.* — several cats
- *Me gusta comer.* — infinitives are always singular

## Stronger: encantar

*Me encanta la comida española.* — I love Spanish food. Same construction, bigger feeling.

## The family grows

Same pattern, different meaning — these arrive as you need them:

- **doler** (to hurt): *Me duele la cabeza.* (also explains the body-part *la* from the possessives node)
- apetecer (to feel like), importar (to matter), interesar (to interest)

With people, use **a + person** for clarity: *A mi hijo le encantan los pasteles.*`,
    examples: [
      { es: "Me gusta el café.", en: "I like coffee." },
      { es: "Me gustan los gatos.", en: "I like cats." },
      { es: "No me gusta trabajar mañana.", en: "I don't like working tomorrow." },
    ],
    introducesVocab: ["gustar", "encantar", "doler", "la cabeza"],
  },

  "estar-progressive": {
    body: `# Estar + -ando/-iendo: right now

## The formula

**estar (conjugated) + gerund** — for actions happening at this moment:

- *Estoy trabajando ahora.* — I'm working right now.
- *¿Qué estás haciendo? —Estoy leyendo.* — What are you doing? I'm reading.

## Building the gerund

- **-ar → -ando**: hablar → hablando, trabajar → trabajando
- **-er / -ir → -iendo**: comer → comiendo, escribir → escribiendo

Stem-changers keep their boot: dormir → **d**urmiendo (o→ue survives), pedir → pidiendo. *Leer* goes to **leyendo** (yinsert — i between vowels won't stand).

## Hago vs estoy haciendo

- *Hago gimnasia todas las mañanas.* — habitual, the present tense
- *Estoy haciendo un rompecabezas.* — in progress right now

Don't use the progressive with state verbs — *tener, querer, saber, conocer* just use the plain present: *Tengo un perro*, never ~estoy teniendo.`,
    examples: [
      { es: "Estoy trabajando ahora.", en: "I'm working right now." },
      { es: "El perro está durmiendo.", en: "The dog is sleeping." },
      { es: "Estamos comiendo en el restaurante.", en: "We're eating at the restaurant." },
    ],
    introducesVocab: ["ahora", "estar"],
  },

  "combined-object-pronouns": {
    body: `# Two Pronouns: se lo, te lo...

## The order is fixed: indirect first, direct second

When a sentence has both — *I give it to him* — the pronouns stack, IO before DO:

- *Le doy el libro a mi hijo.* → *Se **lo** doy.* — IO (le) + DO (lo).

| IO | + | DO | → |
|---|---|---|---|
| me, te, le, nos, os, les | | lo / la / los / las | me lo, te la, nos los... |

## le becomes se

*Le lo* and *les lo* don't exist — Spanish can't have two pronouns starting with l. So le/les turn into **se** before lo/la/los/las:

- *Le he dado tu teléfono.* → *Se lo he dado.*

**se** = to/for him, her, you (formal), them — context or an *a + person* phrase says who:

- *Se lo doy **a mi hijo**.*

## Everything still parks before the verb

*Me la regaló Andrea.* (Andrea gave it to me.) After an infinitive: *Quiero dárselo* (give him it).

## One more wrinkle: lo vs le for people

For male people as direct objects, Spain often uses **le** where Latin America uses **lo** (*Le amo* / *Lo amo*). Both are understood; the app teaches **lo**.`,
    examples: [
      { es: "¿El libro? Se lo doy a mi hijo.", en: "The book? I give it to my son." },
      { es: "Mi madre me da un café por la mañana.", en: "My mother gives me a coffee in the morning." },
      { es: "Te lo escribo en español.", en: "I'm writing it to you in Spanish." },
    ],
    introducesVocab: ["dar", "se"],
  },

  "preterite-regular": {
    body: `# Preterite Regular: what happened

## The endings — a completed past event

| person | -ar (trabajar) | -er (comer) | -ir (vivir) |
|---|---|---|---|
| yo | trabaj**é** | com**í** | viv**í** |
| tú | trabaj**aste** | com**iste** | viv**iste** |
| él/ella/usted | trabaj**ó** | com**ió** | viv**ió** |
| nosotros | trabaj**amos** | com**imos** | viv**imos** |
| vosotros | trabaj**asteis** | com**isteis** | viv**isteis** |
| ellos/ustedes | trabaj**aron** | com**ieron** | viv**ieron** |

Note the accents: **-é** and **-ó** carry one (they're rule-breakers — see the accent node). The -er and -ir tables are identical.

## When to use it

One moment, finished: *ayer, anoche, la semana pasada, en 1995, hace dos meses*.

- *Ayer trabajé en la escuela.* — Yesterday I worked at the school.
- *Viví dos años en California.* — I lived in California for two years (it ended).

## The yo-form spelling fixes

-car → -qué (*saqué*), -gar → -gué (*llegué*), -zar → -cé (*empecé*) — just to keep the sound.`,
    examples: [
      { es: "Ayer trabajé en la escuela.", en: "Yesterday I worked at the school." },
      { es: "Comí sopa y pan en la noche.", en: "I ate soup and bread at night." },
      { es: "Viví dos años en California.", en: "I lived in California for two years." },
    ],
    introducesVocab: ["ayer", "anoche", "la semana pasada"],
  },

  "preterite-irregulars": {
    body: `# Preterite Irregulars: the big seven

## ser and ir are identical in the preterite

| person | ser / ir |
|---|---|
| yo | **fui** |
| tú | fuiste |
| él/ella/usted | **fue** |
| nosotros | fuimos |
| vosotros | fuisteis |
| ellos/ustedes | **fueron** |

- *Ayer **fue** mi cumpleaños.* (ser) — *Ayer **fui** a la escuela.* (ir) — context decides.

## The uv/u-pattern family — all singular-shaped, no accents

| verb | yo | él |
|---|---|---|
| estar | estuv**e** | estuv**o** |
| tener | tuv**e** | tuv**o** |
| poder | pud**e** | pud**o** |
| poner | pus**e** | pus**o** |
| saber | sup**e** | sup**o** |
| hacer | **hice** | **hizo** (z keeps the s-sound) |
| querer | quise | quiso (⚠ = "I tried / I refused to") |

Same stems take the same endings: -e, -iste, -o, -imos, -isteis, -ieron — **no accents anywhere**.

## Boot verbs and the y-change

- *pedir → pidió, pidieron* (e→i) and *dormir → durmió, durmieron* (o→u) — only in the boot.
- *leer → leyó, leyeron* (the i+y rule you met in the gerund).`,
    examples: [
      { es: "Ayer fue mi cumpleaños. Fui a la escuela.", en: "Yesterday was my birthday. I went to school." },
      { es: "Hice la comida en casa.", en: "I made the food at home." },
      { es: "Tuve un problema con el coche.", en: "I had a problem with the car." },
    ],
    introducesVocab: [],
  },

  "imperfect": {
    body: `# Imperfect: the background past

## The endings — only three irregular verbs in the whole tense

| person | -ar (trabajar) | -er (comer) / -ir (vivir) |
|---|---|---|
| yo | trabaj**aba** | com**ía** / viv**ía** |
| tú | trabajabas | comías / vivías |
| él/ella/usted | trabajaba | comía / vivía |
| nosotros | trabaj**ábamos** | comíamos / vivíamos |
| vosotros | trabajabais | comíais / vivíais |
| ellos/ustedes | trabajaban | comían / vivían |

The irregular trio, worth memorizing whole:

| ser | ir | ver |
|---|---|---|
| era, eras, era... | iba, ibas, iba... | veía, veías, veía... |

## What it's for

The imperfect paints: **habitual actions, descriptions, ongoing states** — what *used to be* or *was going on*:

- *Antes, mi familia **vivía** en California.* — used to live.
- *Siempre **comía** sopa.* — always ate (habit).
- *Mi madre **leía** novelas en la noche.* — would read (repeatedly).

Time markers: *antes, siempre, todos los días, cuando era niño*.

## The one-line split

Preterite = **events** (it happened, then it stopped). Imperfect = **background** (what things were like, what usually happened).`,
    examples: [
      { es: "Antes, mi familia vivía en California.", en: "Before, my family used to live in California." },
      { es: "Siempre comía sopa.", en: "I always used to eat soup." },
      { es: "Mi madre leía novelas en la noche.", en: "My mother used to read novels at night." },
    ],
    introducesVocab: ["antes", "siempre"],
  },

  "preterite-vs-imperfect": {
    body: `# Preterite vs Imperfect: the big junction

## Two cameras on the same past

- **Preterite** = the camera on the *action*: what happened, once, finished. (*Ayer fui al cine.*)
- **Imperfect** = the camera on the *scene*: what things were like, what usually happened. (*Antes vivía en California; ahora vivo en la ciudad.*)

## The classic pair in one sentence

- *Siempre **comía** sopa; ayer **comí** pan.* — the habit (imperfect) meets the one-time event (preterite).
- *Cuando **era** pequeño, mi familia **vivía** en California.* — description and ongoing state, both imperfect.
- *Anoche **estuve** en casa.* — one finished evening, preterite.

## When they collide

The imperfect sets the scene, the preterite is the event inside it:

- *Estaba durmiendo cuando **llegó** mi hermano.* — was sleeping (background) ... arrived (event).

## The past progressive

**estaba + gerund** = was in the middle of it: *estaba trabajando, estaba comiendo* — same gerund forms you already own, just *estaba* in front.

## Time markers as your compass

| preterite territory | imperfect territory |
|---|---|
| ayer, anoche, la semana pasada | antes, siempre, todos los días |
| en 1995, hace dos meses | cuando era pequeño |

Ask yourself: **event or background?** That's the whole fork.`,
    examples: [
      { es: "Antes vivía en California; ahora vivo en la ciudad.", en: "I used to live in California; now I live in the city." },
      { es: "Ayer fui al cine.", en: "Yesterday I went to the cinema." },
      { es: "Siempre comía sopa; ayer comí pan.", en: "I always ate soup; yesterday I ate bread." },
    ],
    introducesVocab: [],
  },

  "present-perfect": {
    body: `# Present Perfect: what has happened

## The formula: haber + participle

| person | haber | + participle (never changes) |
|---|---|---|
| yo | **he** | trabajado |
| tú | has | comido |
| él/ella/usted | **ha** | vivido |
| nosotros | hemos | |
| vosotros | habéis | |
| ellos/ustedes | **han** | |

Participles: **-ar → -ado**, **-er/-ir → -ido** (trabajado, comido, vivido, leído, hecho, visto). They never agree with anything.

## What it's for — time that reaches now

- *Hoy he trabajado en la escuela.* — today (still going)
- *Esta semana hemos comido bien.* — this week
- *¿Has estado **alguna vez** en California?* — life experiences, no date given
- *Nunca he visto California.* / *Ya he comido.* — never / already

## Preterite or perfect?

**Perfect** for a time window that includes now (*hoy, esta semana, este año*). **Preterite** for closed moments (*ayer, anoche, la semana pasada*). *Hoy comí* also works in Latin America — Spain reaches for the perfect much more.`,
    examples: [
      { es: "Hoy he trabajado en la escuela.", en: "Today I have worked at the school." },
      { es: "Ya he comido.", en: "I have already eaten." },
      { es: "¿Has estado alguna vez en California?", en: "Have you ever been to California?" },
    ],
    introducesVocab: ["haber", "ya", "alguna vez"],
  },

  "future-simple": {
    body: `# Future Simple: will

## One ending set for all three conjugations

The whole infinitive stays, then **é, ás, á, emos, éis, án**:

- hablar → hablar**é**, hablarás, hablará, hablaremos, hablaréis, hablarán
- comer → comeré... vivir → viviré...

## Irregular stems — shortened, not rebuilt

| verb | stem | yo form |
|---|---|---|
| tener | tend**r-** | tendré |
| hacer | har**-** | haré |
| poder | podr- | podré |
| decir | dir- | diré |
| salir | saldr- | saldré |
| poner | pondr- | pondré |
| querer | querr- | querré |
| saber | sabr- | sabré |
| venir | vendr- | vendré |
| haber | habr- | habrá |

## When to use it

- Future actions: *Trabajaré mañana.* — with *mañana, luego, el año que viene*.
- Predictions: *Mañana **hará** frío.* — with *probablemente, creo que*.

## vs ir a + infinitive

You already own *Voy a estudiar* — that's the near, planned future. The simple future sits farther out or forecasts: *El año que viene viviré en California* — and *creo que lloverá* (I bet it'll rain).`,
    examples: [
      { es: "Trabajaré mañana en la escuela.", en: "I will work at the school tomorrow." },
      { es: "El año que viene viviré en California.", en: "Next year I will live in California." },
      { es: "Mañana hará frío.", en: "Tomorrow it will be cold." },
    ],
    introducesVocab: ["el año que viene", "luego"],
  },

  "conditional-simple": {
    body: `# Conditional: would

## The good news: same stems as the future

Swap the future endings for **ía, ías, ía, íamos, íais, ían**:

- hablar → hablar**ía**; comer → comería; vivir → viviría
- Irregulars ride along free: **tendría, haría, podría, diría, saldría, pondría, querría, sabría, vendría, habría**

## What it's for

- **Theoretical possibility:** *Está buena, pero **estaría** mejor caliente.* (It would taste better warm.)
- **Wishes with the gustar family:** *Me **encantaría** comer en el restaurante.* — *Me gustaría* = I would like (your politest request form).
- **Advice:** *Yo no **lo** haría.* — I wouldn't do it.
- **Past conjecture:** *¿Cuántos años tenías? —No sé. **Tendría** once.* — I'd guess eleven.

## The pattern worth noticing

Conditional = the "would" half of an if-sentence. Its other half (si-clauses) arrives in a later node — this verb is the piece you'll reuse.`,
    examples: [
      { es: "Está buena, pero estaría mejor caliente.", en: "It's good, but it would be better warm." },
      { es: "Me encantaría comer en el restaurante.", en: "I would love to eat at the restaurant." },
      { es: "Yo no lo haría.", en: "I wouldn't do it." },
    ],
    introducesVocab: [],
  },

  "tu-commands": {
    body: `# Tú Commands: do it / don't

## Affirmative: easy rule, four exceptions

Positive tú commands are just the **third-person present**:

- -ar verbs: hablar → **habla** (*¡Habla español!*)
- -er / -ir verbs: comer → **come**, vivir → **vive**

The irregular shorties — worth memorizing as a set:

| verb | command | | verb | command |
|---|---|---|---|---|
| decir | **di** | | tener | **ten** |
| hacer | **haz** | | venir | **ven** |
| poner | **pon** | | salir | **sal** |
| ser | **sé** | | ir | **ve** |

## Pronouns attach to the end

*Levántate a las siete.* — get yourself up at seven. (*Levantarse* + te → levántate, accent moves back.)

## Negative: a borrowed form

Negative tú commands use the **subjunctive**: *no hables, no comas, no abras*. The subjunctive node explains *why* later — for now, take the forms: -ar verbs → *no -es*, -er/-ir verbs → *no -as*. Note the vowel flips from the affirmative (*abre* but *no abras*).`,
    examples: [
      { es: "Abre la caja, por favor.", en: "Open the box, please." },
      { es: "¡Haz la comida en casa!", en: "Make the food at home!" },
      { es: "Levántate a las siete.", en: "Get up at seven." },
    ],
    introducesVocab: ["abrir"],
  },

  "present-uses": {
    body: `# The Present Does More Than Now

## You already know: habits and facts

But Spanish present also covers:

- **Agreed near future** — plans already on the calendar: *Mañana voy al médico.* / *El autobús sale a las ocho.*
- **Instructions:** *Primero abres la caja y luego comes.* — *primero... luego* = first... then.
- **Offers and favors:** *¿Te abro la puerta?* — Shall I open the door? / *¿Me abres la ventana, por favor?*

## Time that started in the past and still runs

English says "have lived"; Spanish stays in the present:

- *Vivo en California **desde** 1998.* — I've lived in California since 1998.
- *Estudio español **desde hace** tres meses.* — I've been studying Spanish for three months.

**desde** + a point in time (since); **desde hace** + a duration (for, up to now). Both take the plain present — this is one of the top English→Spanish traps, so plant it hard.`,
    examples: [
      { es: "Mañana voy al médico.", en: "Tomorrow I'm going to the doctor." },
      { es: "Vivo en California desde 1998.", en: "I've lived in California since 1998." },
      { es: "Estudio español desde hace tres meses.", en: "I've been studying Spanish for three months." },
    ],
    introducesVocab: ["el mes", "desde", "desde hace"],
  },

  "subjunctive-regular": {
    body: `# Present Subjunctive: the other mood

## Formation: swap the vowel

**-ar verbs take e-endings; -er/-ir verbs take a-endings** — the opposite of the indicative:

| person | -ar (trabajar) | -er (comer) / -ir (vivir) |
|---|---|---|
| yo | trabaj**e** | com**a** / viv**a** |
| tú | trabaj**es** | com**as** / viv**as** |
| él/ella/usted | trabaj**e** | com**a** / viv**a** |
| nosotros | trabaj**emos** | com**amos** / viv**amos** |
| vosotros | trabaj**éis** | com**áis** / viv**áis** |
| ellos/ustedes | trabaj**en** | com**an** / viv**an** |

Sound familiar? These are exactly the forms you used in **negative commands** (*no comas*, *no abras*) — that lesson was the subjunctive in disguise.

## Small irregulars that just add accents

estar → esté, esté, estemos... · dar → dé, des... · ser → sea, seamos... · ver → vea, veamos...

## What it's for

Not facts — **wishes, hopes, doubt, emotion** attached to another clause. You can't use it alone: *Espero que trabajes mañana* — the *espero que* pulls it in. The trigger verbs arrive in the next two nodes.`,
    examples: [
      { es: "Espero que trabajes mañana.", en: "I hope you work tomorrow." },
      { es: "Quiero que vivas en California.", en: "I want you to live in California." },
      { es: "Puede que esté en casa.", en: "He may be at home." },
    ],
    introducesVocab: ["esperar"],
  },

  "subjunctive-irregular": {
    body: `# Subjunctive Irregulars: keep the boot, keep the -go

## Boot verbs keep their stem change everywhere

Same stems as the present indicative, then the subjunctive endings:

| verb | yo | nosotros (escapes the boot) |
|---|---|---|
| querer | quier**a** | quer**amos** |
| poder | pued**a** | pod**amos** |
| pedir | pid**a** | pid**amos** |
| dormir | duerm**a** | d**u**rm**amos** (special) |

## The -go/-zco verbs keep their sound

If yo says *tengo, hago, salgo, vengo, digo, pongo, conozco* — the subjunctive keeps it: **tenga, haga, salga, venga, diga, ponga, conozca** (all forms).

## The fully irregular five — memorize whole

| ser | ir | saber | haber | estar |
|---|---|---|---|---|
| sea, seamos | vaya, vayamos | sepa, sepamos | haya (invariable) | esté, estemos |

*Haber*'s **haya** is the one you'll meet constantly in compound tenses.`,
    examples: [
      { es: "Quiero que vengas a casa.", en: "I want you to come home." },
      { es: "Espero que tengas un buen trabajo.", en: "I hope you have a good job." },
      { es: "Puede que haga frío mañana.", en: "It may be cold tomorrow." },
    ],
    introducesVocab: [],
  },

  "subjunctive-wishes": {
    body: `# Wishes & Feelings: when que changes everything

## The person rule

**Same person** doing both things → infinitive, no que:

- *Tengo ganas de comer sopa.* — I feel like eating soup (me eating).
- *Quiero vivir en California.*

**Different people** → que + subjunctive:

- *Quiero que me escribas.* — I want YOU to write to me.
- *Espero que hagas la comida.* — I hope YOU make dinner.

This one rule is most of the subjunctive for the first year.

## The trigger lists

**Wishes:** querer, desear, esperar, preferir, *tener ganas de*, me gustaría...

**Feelings (same structure):** me gusta que..., me encanta que..., me molesta que...

- *Me gusta que mi familia esté aquí.* — same person? (*me gusta comer*). Different? (*me gusta que mi familia esté aquí*).

## What's next

Doubt, denial, and impersonal opinions (*no creo que...*, *es posible que...*) follow the same pattern — they arrive in the later subjunctive nodes, and the imperfect subjunctive handles the past.`,
    examples: [
      { es: "Quiero que me escribas.", en: "I want you to write to me." },
      { es: "Me gusta que mi familia esté aquí.", en: "I like it that my family is here." },
      { es: "Tengo ganas de comer sopa.", en: "I feel like eating soup." },
    ],
    introducesVocab: ["tener ganas de"],
  },

  "subjunctive-probability": {
    body: `# Maybe: probability + subjunctive

## The trigger expressions, by strength

All pull **que + subjunctive** for the present or future:

| expression | meaning |
|---|---|
| **es posible que** | it's possible that |
| **puede que** | it may be that |
| **posiblemente / probablemente** | possibly / probably |
| **quizá / tal vez** | maybe, perhaps |

- *Es posible que él trabaje mañana.*
- *Quizá **esté** en casa.* — maybe he's home.
- *Probablemente **venga** luego.* — he'll probably come later.

## Watch the mood flip

These expressions are uncertain, so the verb slips into the subjunctive — even when the same words look like statements: *Puede que haga frío* (maybe), but *Hace frío* (fact).

## For the past

Past doubt takes the imperfect subjunctive (*Era poco probable que encontrara trabajo*) — that node arrives later. For now: present/future doubt → present subjunctive.`,
    examples: [
      { es: "Es posible que él trabaje mañana.", en: "It's possible he'll work tomorrow." },
      { es: "Quizá esté en casa.", en: "Maybe he's at home." },
      { es: "Probablemente venga luego.", en: "He'll probably come later." },
    ],
    introducesVocab: ["posible", "probablemente", "quizá"],
  },

  "indicative-vs-subjunctive": {
    body: `# Creo que es / No creo que sea

## Opinion verbs: assertion → indicative, denial → subjunctive

With **creer, pensar, parecer, estar seguro de, recordar** and truth expressions (*es verdad, es cierto, está claro*):

- **Affirming** your opinion → **indicative**: *Creo que mi madre **está** en casa.*
- **Negating or questioning** it → **subjunctive**: *No creo que **esté** en casa.*

The negative flips the mood because the sentence no longer claims reality — it distances itself from it.

- *Me parece que va a nevar.* vs *No me parece que vaya a nevar.*
- *Es verdad que mi hermana estudia español.* vs *¿Es verdad que estudie...?* (questions can go either way; the negative always drops into the subjunctive)

## The habit to build

Hear yourself say **no** before an opinion verb? Reach for the subjunctive. That single reflex covers most real-life uses.`,
    examples: [
      { es: "Creo que mi madre está en casa.", en: "I think my mother is at home." },
      { es: "No creo que esté en casa.", en: "I don't think she's at home." },
      { es: "Es verdad que mi hermana estudia español.", en: "It's true that my sister studies Spanish." },
    ],
    introducesVocab: ["creer", "la verdad"],
  },

  "future-forms-contrast": {
    body: `# Three Futures: haré / voy a hacer / hago

## Pick by distance and certainty

| form | use |
|---|---|
| **ir a + infinitive** | current plans and about-to-happen: *Vamos a estudiar español este año.* |
| **simple future** (hablaré) | farther-out events and predictions: *El año que viene viviré en California.* · *Creo que hará frío.* |
| **present** | scheduled, already on the calendar: *Mañana voy al cine.* / *El autobús sale a las ocho.* |

## The certainty dial

*¡Va a estrellarse!* — you can see it happening. *Tendrá un accidente, pero no será grave* — a forecast. The closer and more certain, the more *ir a* wins; the farther or more speculative, the more the simple future wins.

## They stack in one sentence

*Mañana **voy** al cine (scheduled); luego **hablaré** con mi madre (further out).* Same tools, different distances — you own all three forms now, and this node is just choosing between them.`,
    examples: [
      { es: "Vamos a estudiar español este año.", en: "We're going to study Spanish this year." },
      { es: "Mañana voy al cine, luego hablaré con mi madre.", en: "Tomorrow I'm going to the cinema; later I'll talk with my mother." },
      { es: "El año que viene viviré en California.", en: "Next year I will live in California." },
    ],
    introducesVocab: [],
  },

  "perfect-vs-preterite": {
    body: `# Perfect vs Preterite: the time window

## Same rule as Spain uses it, now with the full contrast

**Perfect** (he comido) — the window is still open, and you're in it:

- *Hoy he trabajado en la escuela.* — today isn't over
- *Esta semana he leído una novela.* — the week is still running
- *Hace un rato... he visto a mi madre.* — very recent past

**Preterite** (comí) — the window is closed:

- *Ayer trabajé en casa.* — yesterday is done
- *La semana pasada leí dos novelas.* — last week is over
- *Hace una semana vimos a mi madre.* — a week ago is already history

## The line moves with the word, not the tense

*Hoy he comido* (Spain) but *hoy comí* (Latin America) — same sentence, different tradition. What never changes: **ayer, anoche, la semana pasada always take preterite**, and *hoy, esta semana, este año* lean perfect (in Spain).

One question settles it: **is the time window still open?** Yes → perfect. No → preterite.`,
    examples: [
      { es: "Hoy he trabajado en la escuela; ayer trabajé en casa.", en: "Today I've worked at the school; yesterday I worked at home." },
      { es: "Esta semana he leído una novela; la semana pasada leí dos.", en: "This week I've read a novel; last week I read two." },
      { es: "¿Qué has comido hoy?", en: "What have you eaten today?" },
    ],
    introducesVocab: [],
  },

  "imperfect-subjunctive": {
    body: `# Imperfect Subjunctive: the past of doubt and wishes

## The shortcut that builds it for you

Take the **ellos preterite** you already know, drop **-ron**, and add **-ra** endings:

- trabajaron → trabajara, trabajaras, trabajara, trabaj**á**ramos, trabajais, trabajan
- comieron → comiera... vivieron → viviera...

Same stems as the preterite irregulars: **tuviera, estuviera, hiciera, pudiera, pusiera, supiera, quisiera, viniera**, and **fuera** (ser + ir again).

(The -ase family — *trabajase, comiese* — means the same thing; you'll see it in Spain, but -ra is the everyday form.)

## When it shows up

- **Past wishes/hopes:** *Quería que me escribieras ayer.* — I wanted you to write (yesterday).
- **After a conditional:** *Me encantaría que vinieras.* — I'd love it if you came.
- **Unreal conditions:** *Si tuviera dinero...* — the next node's star.
- **Past doubt:** *Quizá estuviera cansado.* — maybe he was tired.

The endings never carry written accents, unlike the preterite.`,
    examples: [
      { es: "Quería que me escribieras ayer.", en: "I wanted you to write to me yesterday." },
      { es: "Esperaba que mi madre hiciera la comida.", en: "I was hoping my mother would make the food." },
      { es: "Quizá estuviera cansado.", en: "Maybe he was tired." },
    ],
    introducesVocab: [],
  },

  "conditionals-real": {
    body: `# Real Conditions: si + present

## The formula for likely things

**Si + present indicative → future, present, or imperative:**

- *Si trabajas, **tendrás** dinero.* — future consequence
- *Si el café está frío, **no lo bebo**.* — habitual consequence
- *Si vienes a casa, **come** conmigo.* — imperative consequence

Notice: the **si-clause never takes the future**. English says "if you *will* work" only in polite requests; Spanish *si* + future is wrong. The condition stays in the indicative because it's genuinely possible.

## The subjunctive stays out

Real conditions are facts-or-plausible-futures — that's indicative territory. The subjunctive enters only when the condition becomes unlikely or imaginary (next node).

*Si hay pan, lo como.* — same structure, with the impersonal *hay* you already own.`,
    examples: [
      { es: "Si trabajas, tendrás dinero.", en: "If you work, you'll have money." },
      { es: "Si el café está frío, no lo bebo.", en: "If the coffee is cold, I don't drink it." },
      { es: "Si vienes a casa, come conmigo.", en: "If you come home, eat with me." },
    ],
    introducesVocab: ["si"],
  },

  "conditionals-unreal": {
    body: `# Unreal Conditions: si + imperfect subjunctive

## The formula for unlikely or imaginary

**Si + imperfect subjunctive → conditional simple:**

- *Si **tuviera** dinero, **iría** al restaurante.* — I don't have money; I'm imagining.
- *Si tuviera un coche, no iría en autobús.*
- *Yo no lo haría si **fuera** tú.* — the classic: if I were you.

Both halves lean on machinery you already own: the si-clause uses imperfect-subjunctive stems straight from the preterite irregulars (*tuviera* ← tuve), and the consequence is the conditional whose stems are the future's.

## Real-but-improbable counts too

*Si encontrara trabajo, me casaría.* — finding work is possible, just very unlikely. The grammar is the same; only your confidence moved.

## The past version

For things that didn't happen at all (si hubiera tenido dinero...) — that's the pluperfect subjunctive, a later node.`,
    examples: [
      { es: "Si tuviera dinero, iría al restaurante.", en: "If I had money, I would go to the restaurant." },
      { es: "Si tuviera un coche, no iría en autobús.", en: "If I had a car, I wouldn't go by bus." },
      { es: "Yo no lo haría si fuera tú.", en: "I wouldn't do it if I were you." },
    ],
    introducesVocab: [],
  },

  "infinitive-vs-subjunctive": {
    body: `# Infinitive vs Subjunctive: one rule everywhere

## The person rule, generalized

You met it in the wishes node; here it is as a system. Same person → infinitive. Different people → que + subjunctive:

- *Espero **venir** mañana.* (I hope to come — I'm coming)
- *Espero **que vengas** mañana.* (I hope YOU come)

It works with the whole verb family you've collected: querer, esperar, preferir, gustar, encantar, necesitar, and the prepositioned ones (*encargarse de*, *alegrarse de* — the preposition stays, then que: *me encargo de que venga*).

## Time shifts the mood

| meaning verb | action verb | form |
|---|---|---|
| present/future wish | present/future action | **present subjunctive** (*espero que vengas*) |
| past wish | past action | **imperfect subjunctive** (*quería que me escribieras*) |
| conditional | action | **imperfect subjunctive** (*me encantaría que vinieras*) |

That table is the whole subjunctive system in miniature — everything else is vocabulary.`,
    examples: [
      { es: "Espero venir mañana.", en: "I hope to come tomorrow." },
      { es: "Espero que vengas mañana.", en: "I hope you come tomorrow." },
      { es: "Me encantaría que vinieras.", en: "I would love it if you came." },
    ],
    introducesVocab: [],
  },

  "definite-article-uses": {
    body: `# El and Los: the article's extra jobs

## With titles — on, but not in person

*El señor Alonso es mi jefe.* — but drop it when speaking to him: *Buenos días, señor Alonso.*

## With time — three different patterns

| pattern | use |
|---|---|
| **la/las** + hour | *El partido es a las nueve.* |
| **el** + weekday | one specific day: *El lunes voy al cine.* |
| **los** + weekday | every that-day: *Los domingos trabajo en casa.* |

Dates too: *el doce de junio* (no article when just answering "what day is it?": *Lunes.*)

## Instruments and subjects

- You **play** *el* piano: *Mi hermana toca el piano.*
- Subjects and languages as subjects keep it: *El chino es muy difícil* — but never after *hablar, estudiar, saber* (*hablo chino*).

## Sports use a, not el

*jugar **al** fútbol* — but *hacer gimnasia* takes nothing. Two verbs, two patterns.`,
    examples: [
      { es: "El lunes voy al cine.", en: "On Monday I'm going to the cinema." },
      { es: "Los domingos trabajo en casa.", en: "On Sundays I work at home." },
      { es: "Mi hermana toca el piano.", en: "My sister plays the piano." },
    ],
    introducesVocab: ["tocar"],
  },

  "indefinite-determiners": {
    body: `# Todos, algún, otro: the group words

## The four group sizes

| word | meaning |
|---|---|
| **todo/toda/todos/todas** | the whole group: *Todos mis libros están en casa.* |
| **algún/algunos** | part of the group: *algún día* (someday) |
| **un, una** | one unspecified member |
| **ningún/ninguna** | not a single one: *Ningún gato duerme en la mesa.* |

Watch the shortened forms before a masculine singular noun: **algún** libro, **ningún** gato (from *alguno, ninguno*).

## otro = another one (not "other")

- *Quiero **otra** sopa, por favor.* — one more (same kind).
- *Enséñeme **otros** libros.* — different books (this kind bores me).

*Otro* never takes another article: **otro libro**, never ~un otro libro — English "another" already contains "an"; Spanish follows suit.`,
    examples: [
      { es: "Todos mis libros están en casa.", en: "All my books are at home." },
      { es: "Quiero otra sopa, por favor.", en: "I want another soup, please." },
      { es: "Algún día viviré en California.", en: "Someday I'll live in California." },
    ],
    introducesVocab: ["todo", "otro"],
  },

  "reflexive-pronouns": {
    body: `# Reflexive Pronouns: the action comes back

## me, te, se, nos, os, se

The doer and the receiver are the same person — the pronoun marks it:

- *Me ducho.* — I shower (myself). *Ricardo se afeita.* — Ricardo shaves (himself).

The reflexive verbs you own (*levantarse, ducharse, acostarse, despertarse*) conjugate with exactly these pronouns in front: *me levanto, se ducha, nos acostamos*.

## Body parts keep el/la — now it clicks

The possessives node told you: body parts use **el/la**, not mi/tu — because the reflexive pronoun already says whose:

- *Me lavo **el** pelo.* — I wash my hair (the hair, being washed by me).
- *Se pone la chaqueta.* — he puts on his jacket.

## nos/se can be each other

*Nos **queremos** mucho.* — we love each other (not ourselves). Context — or *el uno al otro* — separates reciprocal from plain reflexive.`,
    examples: [
      { es: "Me lavo el pelo.", en: "I wash my hair." },
      { es: "Ricardo se afeita todas las mañanas.", en: "Ricardo shaves every morning." },
      { es: "Nos queremos mucho.", en: "We love each other a lot." },
    ],
    introducesVocab: ["lavarse", "afeitarse"],
  },

  "place-prepositions": {
    body: `# Where Things Are: compound prepositions

## The five position pairs

| | |
|---|---|
| **encima de** | on top of: *El libro está encima de la mesa.* |
| **debajo de** | under: *El gato está debajo de la silla.* |
| **dentro de / fuera de** | inside / outside of |
| **cerca de / lejos de** | near / far from: *Vivimos cerca de la escuela.* |
| **al lado de / enfrente de** | next to / across from |

## Two habits to build

1. **de follows almost all of them** — they're phrases, not single words: *encima **de** la mesa, cerca **de** la escuela* (and *del* = de + el: *cerca **del** centro*).
2. **estar** is the verb of choice — location is estar territory: *El coche está lejos de la casa.*

These stack with the core prepositions you own (*en, a, de*) — *dentro de la caja en la cocina* is a fully legal sentence.`,
    examples: [
      { es: "El libro está encima de la mesa.", en: "The book is on the table." },
      { es: "El gato está debajo de la silla.", en: "The cat is under the chair." },
      { es: "Vivimos cerca de la escuela.", en: "We live near the school." },
    ],
    introducesVocab: ["encima de", "debajo de", "dentro de", "cerca de", "lejos de"],
  },

  "por-vs-para": {
    body: `# Por vs Para: the classic fork

## PARA — the target

Destination, purpose, recipient, deadline, opinion:

- *Salimos **para** California mañana.* — headed there
- *Este regalo es **para** mi madre.* — intended recipient
- *Llámame **para** las ocho.* — deadline
- ***Para** mí, es imposible.* — in my opinion

## POR — the route and the reason

Cause, means, exchange, duration, approximate place:

- *Gracias **por** el café.* — the reason for the thanks
- *Llámame **por** teléfono.* — by means of
- *Trabajo **por** la noche.* — a stretch of time
- *Paga cinco euros **por** el libro.* — per / in exchange

## The one-line compass

**para = the arrow's tip** (where it lands, who it's for); **por = the arrow's path** (why it flew, how it traveled). When both feel possible, ask: am I describing the *point* or the *journey*?`,
    examples: [
      { es: "Este regalo es para mi madre.", en: "This gift is for my mother." },
      { es: "Llámame por teléfono esta noche.", en: "Call me by phone tonight." },
      { es: "Gracias por venir.", en: "Thank you for coming." },
    ],
    introducesVocab: ["por", "para", "llamar"],
  },

  "noun-pronominalization": {
    body: `# Standing In: el verde, uno pequeño

## The noun can disappear

When everyone knows what you're talking about, the article (or one/una) carries the meaning alone, with an adjective:

- *¿Qué libro te gusta? —**El** azul.* — the blue one (specific: that book).
- *¿Quién es tu hermana? —**La** alta.* — the tall one.
- *Quiero un coche... **uno** pequeño.* — a small one (any one, a kind).

## el vs uno — the same split as before

- **el/la/los/las** points at something specific (*la alta* = her, the tall one).
- **uno/una** points at a kind (*uno pequeño* = a small one, whichever).

The adjective agrees with the hidden noun, as always — *la alt**a*** (feminine), *unos pequeño**s***.

## Where you've already done this

Every time you said *lo quiero* instead of repeating *el libro*, you pronominalized. This node just does it with adjectives along for the ride.`,
    examples: [
      { es: "¿Qué libro te gusta? El azul.", en: "Which book do you like? The blue one." },
      { es: "¿Quién es tu hermana? La alta.", en: "Who's your sister? The tall one." },
      { es: "No quiero este café; quiero otro caliente.", en: "I don't want this coffee; I want a hot one." },
    ],
    introducesVocab: [],
  },

  "demonstratives": {
    body: `# Este, Ese, Aquel: pointing

## Three distances, full agreement

| | distance | masculine / feminine |
|---|---|---|
| **este/esta, estos/estas** | here, near me | *Este gato es negro.* |
| **ese/esa, esos/esas** | there, near you | *Ese es blanco.* |
| **aquel/aquella...** | far from both | *Aquel libro es viejo.* |

They work with a noun (*esta chica es amiga de Ana*) or alone (*¿Cuál es tu libro, **este** o **ese**?*).

## They point in time too

- **este** → now and near future: *Este año estudio mucho.*
- **ese** → a past moment already mentioned: *Ese año hubo elecciones.*
- **aquel** → remote past: *Aquel verano trabajé mucho.*

## The accent note

Modern Spanish doesn't accent este/ese/aquel anymore — the old *éste/ése* spellings are gone. Write them plain; the tilde only survives on *está* (the verb) vs *esta* (this).`,
    examples: [
      { es: "Este gato es negro y ese es blanco.", en: "This cat is black and that one is white." },
      { es: "¿Cuál es tu libro, este o ese?", en: "Which is your book, this one or that one?" },
      { es: "Este año estudio mucho.", en: "This year I'm studying a lot." },
    ],
    introducesVocab: ["este", "ese", "aquel"],
  },

  "quantity-words": {
    body: `# How Much: mucho, poco, demasiado... alguien, algo

## The four quantities — full agreement

| word | meaning | example |
|---|---|---|
| **mucho/a, muchos/as** | a lot | *No tengo mucho tiempo.* |
| **poco/a, pocos/as** | little, few | *Tengo poco tiempo.* |
| **demasiado/a** | too much | *Hay demasiada gente en el cine.* |
| **suficiente(s)** | enough | *Hay suficiente pan.* |

After *hay*, watch singular vs plural: *hay **suficiente** agua* but *hay **suficientes** sillas*.

## The identity-unknown four

- **alguien** = someone · **algo** = something
- **nadie** = no one · **nada** = nothing

Spanish loves the double negative: *No hay **nadie** en casa* and ***Nadie** está en casa* both work — you already own this from the negation node (*no veo nada*).`,
    examples: [
      { es: "No tengo mucho tiempo.", en: "I don't have much time." },
      { es: "Hay demasiada gente en el cine.", en: "There are too many people at the cinema." },
      { es: "Alguien está en casa.", en: "Someone is at home." },
    ],
    introducesVocab: ["mucho", "poco", "demasiado", "suficiente"],
  },

  "comparison-with-nouns": {
    body: `# Comparing Nouns: más libros, tanta gente

## The adjective comparison, but for quantities

| amount | pattern | example |
|---|---|---|
| more | **más** + noun (+ que) | *Tengo **más** libros que mi hermano.* |
| fewer / less | **menos** + noun (+ que) | *Hoy hay **menos** gente que ayer.* |
| as many | **tanto/a, tantos/as** + noun (+ como) | *No tengo **tantos** gatos como mi madre.* |

*Tanto* agrees with the noun — **tanta** gente, **tantos** libros — the adjective-comparison node's *tan...como* had no agreement because adjectives there described; here the quantity does.

## The same que / como split

Two-way comparison → **que**; equality → **como**. Exactly the compass from the comparatives node, now pointed at nouns: *Rodolfo tiene más vacaciones **que** tú, pero tú haces más viajes **que** él.*`,
    examples: [
      { es: "Tengo más libros que mi hermano.", en: "I have more books than my brother." },
      { es: "Hoy hay menos gente que ayer.", en: "Today there are fewer people than yesterday." },
      { es: "No tengo tantos gatos como mi madre.", en: "I don't have as many cats as my mother." },
    ],
    introducesVocab: ["tanto"],
  },

  "adverbs-place-time": {
    body: `# Here, There, Now, Then: place & time adverbs

## Place — three distances plus up/down

- **aquí** (here, by me) · **ahí** (there, by you) · **allí** (over there, far from both)
- *arriba, abajo, dentro, fuera, delante, detrás, cerca, lejos, enfrente*

They usually sit at the end: *El gato está aquí y el perro está allí.*

## Time — the calendar adverbs

You own *hoy, ayer, anoche, mañana*. Add the neighbors: **anteayer** (the day before yesterday), **pasado mañana** (the day after tomorrow), **entonces** (at that moment), **luego / después** (later, after).

- *Ahora estudio; después como.*

## The already / still pair

- **ya** = already: *Ya he comido.* — and **ya no** = no longer: *Ya no trabajo allí.*
- **todavía** = still: *Todavía trabajo en la escuela.* — and **todavía no** = not yet.

*Ya* closes, *todavía* keeps open — two tiny words that carry most of the small talk about progress.`,
    examples: [
      { es: "El gato está aquí y el perro está allí.", en: "The cat is here and the dog is there." },
      { es: "Ahora estudio; después como.", en: "Now I study; later I eat." },
      { es: "Todavía trabajo en la escuela.", en: "I still work at the school." },
    ],
    introducesVocab: ["allí", "después", "todavía"],
  },

  "prepositional-pronouns": {
    body: `# After a Preposition: mí, ti, él

## Prepositions want the stressed forms

After *a, de, para, por, sin, con...* the object pronouns change into their stressed versions:

| | | |
|---|---|---|
| para **mí** | para **ti** | para **usted / él / ella** |
| de **nosotros/as** | de **vosotros/as** | para **ustedes / ellos / ellas** |

- *Este regalo es **para** mí.* — *¿Qué has hecho con **él**?* — *Quiero hablar con **ella**.*

## The two romantic irregulars

**con + mí → conmigo** · **con + ti → contigo** — one fused word each:

- *¿Vienes **conmigo** al cine?* — *Soy muy feliz **contigo**.*

## The stubborn three

**entre, según, excepto (menos)** keep the subject pronouns — they're the exception:

- *Siéntate **entre yo y tú**.* — ***Según** tú, todo es fácil.*`,
    examples: [
      { es: "Este regalo es para mí.", en: "This gift is for me." },
      { es: "¿Vienes conmigo al cine?", en: "Are you coming with me to the cinema?" },
      { es: "Quiero hablar con ella.", en: "I want to talk with her." },
    ],
    introducesVocab: ["mí", "contigo"],
  },

  "frequency-adverbs": {
    body: `# How Often: siempre... nunca

## The frequency dial

| | |
|---|---|
| **siempre** / **casi siempre** | always / almost always |
| **a menudo, frecuentemente** | often |
| **a veces** | sometimes |
| **de vez en cuando** | once in a while |
| **casi nunca** / **nunca** | almost never / never |

Plus the *todos los días* pattern you already own for "every day".

## Placement is free

Front, after the verb, at the end, or alone — all work:

- ***Siempre** estudio por la noche.* / *Estudio **siempre** por la noche.*

## Never forget the double negative

*Nunca* behaves like the negation words you own: ***Nunca** bebo café* and *No bebo café **nunca*** are both correct — Spanish stacks negatives on purpose.`,
    examples: [
      { es: "A veces bebo café en la noche.", en: "Sometimes I drink coffee at night." },
      { es: "Comemos pescado de vez en cuando.", en: "We eat fish once in a while." },
      { es: "Mi madre nunca sale en la noche.", en: "My mother never goes out at night." },
    ],
    introducesVocab: ["a menudo", "de vez en cuando"],
  },

  "quantity-adverbs": {
    body: `# muy vs mucho: the split that bites

## muy is for adjectives and adverbs only

- *El café está **muy** caliente.* — adjective
- *Mi hermana es **muy** inteligente.*
- *Hablas **muy** bien.* — adverb

Never ~muy caliente **café** — with nouns it's **mucho/a, muchos/as**, agreeing:

- *Tengo **mucho** frío* → wait, that's a noun-feeling... exactly: *mucho frío* (a lot of cold). *Tengo **muchos** libros.*

## With the verb, no agreement

*Trabajo **mucho**.* · *Sale **bastante**.* · *Come **poco**.* · *Hablas **demasiado**.* — fixed forms, no -o/-a.

## The in-between words

**bastante** (quite), **algo / un poco** (a bit), **nada** (not at all): *No es **nada** egoísta.*

## The intensifier suffix: -ísimo

*alta → alt**ísima*** (very tall), *rápido → rapid**ísimo*** — one syllable, same meaning as *muy + adjective*. The adjective's accent rules apply (*fácil → facil**ísimo***).`,
    examples: [
      { es: "El café está muy caliente.", en: "The coffee is very hot." },
      { es: "Trabajo bastante en la noche.", en: "I work quite a lot at night." },
      { es: "Mi hermana es muy inteligente.", en: "My sister is very intelligent." },
    ],
    introducesVocab: ["muy", "bastante"],
  },

  "manner-adverbs": {
    body: `# How It Happens: -mente, bien, mal

## The -mente formula

Feminine adjective + **mente** — and if the adjective has an accent, it keeps it:

- maravillosa → **maravillosamente** · fácil → **fácilmente** · prudente → **prudentemente**

Two irregulars to memorize as pairs: **bueno → bien** (well) and **malo → mal** (badly).

- *Hablas español muy **bien**.* — *Estudio mucho, pero duermo **mal**.*

Several adverbs keep the adjective's form: *Habla **claro**, por favor* — or *claramente*. Both fine.

## Comparing adverbs — same compass, no agreement

**más / menos + adverb + que** · **tan + adverb + como**; the irregulars reuse mejor/peor/más:

- *Habla **más alto**, por favor.* — louder
- *Susana dibuja **mejor** que yo.* — better than me
- *Este tren corre **tan rápido** como el AVE.* — as fast as

And the superlative: *Camila es la que **mejor** canta.*`,
    examples: [
      { es: "Hablas español muy bien.", en: "You speak Spanish very well." },
      { es: "Estudio mucho, pero duermo mal.", en: "I study a lot, but I sleep badly." },
      { es: "Habla más alto, por favor.", en: "Speak louder, please." },
    ],
    introducesVocab: ["bien", "mal"],
  },

  "verb-prepositions": {
    body: `# Verb + Preposition: the glue pairs

## Some verbs demand their preposition

The preposition is part of the verb, not a choice — English learners trip here constantly:

| verb | pair | example |
|---|---|---|
| **pensar** | en | *Pienso en ti.* |
| **soñar** | con | *Sueño con California.* |
| **volver** | a | *Vuelvo a leer el libro.* (I read it AGAIN) |
| **ayudar** | a | *¿Me ayudas a limpiar?* |
| **encargarse** | de | *Me encargo de la comida.* |

## volver a + infinitive = to do again

You own *volver* (to return) — pointed at another verb it means *again*: *Vuelvo a leer* = I read it again. A free "re-" prefix.

## It starts mattering for the subjunctive soon

When these verb-preposition pairs drag a clause behind them, the preposition sits before **que** and the subjunctive follows: *Me encargo de **que** venga.* The subordinate-clause nodes build directly on this.`,
    examples: [
      { es: "Pienso en ti.", en: "I think about you." },
      { es: "Vuelvo a leer el libro.", en: "I read the book again." },
      { es: "Sueño con California.", en: "I dream about California." },
    ],
    introducesVocab: ["soñar"],
  },

  "connectors": {
    body: `# And, But, Because: the connectors

## The four workhorses

| word | job |
|---|---|
| **y** (→ **e**) | joins similar ideas: *Trabajo y estudio en la noche.* |
| **o** (→ **u**) | alternatives |
| **pero** | contrast: *No me gusta la carne, pero me encanta el pescado.* |
| **porque** | reason: *Estudio porque quiero viajar.* |

The vowel shifts are pure sound-preservation: **y → e** before i-/hi- words (*Isabel **e** Ignacio*), **o → u** before o-/ho- words (*siete **u** ocho*).

## ni — the negative and

*Ni* joins negative ideas and stacks like the negation words you own: *No como carne **ni** pescado.* — I eat neither.

## They build your sentences out

Two short sentences + one connector = one adult-sounding sentence. That's the whole trick: *Trabajo en un banco. Estudio español.* → *Trabajo en un banco **y** estudio español.*

The B1 subordinate-clause band (porque-clauses with full verbs, aunque, sin embargo) grows directly from this node.`,
    examples: [
      { es: "No me gusta la carne, pero me encanta el pescado.", en: "I don't like meat, but I love fish." },
      { es: "Trabajo y estudio en la noche.", en: "I work and study at night." },
      { es: "No como carne ni pescado.", en: "I eat neither meat nor fish." },
    ],
    introducesVocab: ["pero", "porque", "ni"],
  },

  "infinitive-uses": {
    body: `# The Infinitive Everywhere

## The infinitive is a noun

The dictionary form ends in -ar/-er/-ir, and it behaves like a masculine singular noun:

- *Fumar es malo.* — Smoking is bad. (Literally "to-smoke is bad")

## After another verb — same person

Verbs chain straight onto it: *Necesito descansar. Quiero vivir en California.* You've been doing this since the power-verbs node (*quiero comer*, *tengo que trabajar*).

## The special expressions — each one a meaning

| expression | meaning | example |
|---|---|---|
| **tener que** + inf | must (circumstances) | *Tengo que trabajar.* (you own this) |
| **deber** + inf | should, ought | *Debes llamar a tu madre.* |
| **soler** + inf | to usually do | *Suelo comer en casa.* |
| **acabar de** + inf | to have just done | *El autobús acaba de salir.* |
| **ponerse a** + inf | to start doing | *Me pongo a trabajar.* |

*Soler* usually appears in present or imperfect (*solía comer...* = I used to eat — a rival to the imperfect).`,
    examples: [
      { es: "Debes llamar a tu madre.", en: "You should call your mother." },
      { es: "Suelo comer en casa.", en: "I usually eat at home." },
      { es: "El autobús acaba de salir.", en: "The bus has just left." },
    ],
    introducesVocab: ["deber", "soler", "acabar de"],
  },

  "gerund-uses": {
    body: `# The Gerund: two actions, one clock

## The forms — you own them already

- -ar → **-ando** (trabajando) · -er/-ir → **-iendo** (comiendo, viviendo)
- Boot verbs keep the change: **diciendo, durmiendo, pidiendo**
- The y-rules: leer → **leyendo**, oír → **oyendo**, ir → **yendo**

## Its real job: simultaneous actions

The gerund marks an action happening **at the same time as** the main verb:

- *Mi madre salió de la escuela **hablando** por teléfono.* — she left, talking as she went.
- *Estudio **escuchando** música.* — studying and listening, same clock.

## Don't overuse it

Unlike English, Spanish does **not** use the gerund as a general noun. *Ver* (to see) — not ~viendo — is "seeing": *Ver es creer.* The progressive (estar + gerund) covers the "right now" job you already know.`,
    examples: [
      { es: "Mi madre salió de la escuela hablando por teléfono.", en: "My mother left the school talking on the phone." },
      { es: "Estoy escribiendo y mi madre está leyendo.", en: "I'm writing and my mother is reading." },
      { es: "Estudio escuchando música.", en: "I study listening to music." },
    ],
    introducesVocab: ["escuchar"],
  },

  "participle-uses": {
    body: `# The Participle: two jobs, one form

## Formation

- -ar → **-ado** · -er/-ir → **-ido** (trabajado, comido, vivido)

The irregulars are worth a set: **abierto** (abrir), **escrito** (escribir), **visto** (ver), **vuelto** (volver), **hecho** (hacer), **dicho** (decir), **puesto** (poner), **muerto** (morir), **roto** (romper).

## Job 1: with haber — never changes

*He comido, había cerrado, han vuelto* — the participle is frozen in every compound tense. You've been using this since the perfect node.

## Job 2: as an adjective — it agrees

With ser/estar the participle behaves like an adjective:

- *El restaurante está **cerrado**.* — *La caja está **abierta**.* (agrees: -o/-a)
- *La comida está **hecha**.* — made/done

## Job 3: with estar — state vs action

*La puerta está cerrada* (state now) vs *Pedro ha cerrado la puerta* (event). Same participle, two cameras — the estar/ser fork you already speak.`,
    examples: [
      { es: "El restaurante está cerrado.", en: "The restaurant is closed." },
      { es: "Mis padres han vuelto.", en: "My parents have returned." },
      { es: "La caja está abierta.", en: "The box is open." },
    ],
    introducesVocab: ["abierto", "cerrado"],
  },

  "pluscuamperfecto": {
    body: `# The Past Before the Past: había trabajado

## The formula: imperfect haber + participle

| person | form |
|---|---|
| yo | **había** trabajado |
| tú | habías |
| él/ella/usted | había |
| nosotros | habíamos |
| vosotros | habíais |
| ellos/ustedes | habían |

Every irregular participle rides along free: *había hecho, había visto, había vuelto*.

## What it's for

One past action **completed before another past action**:

- *Cuando llegué al banco, ya **había cerrado**.* — the bank closed first, I arrived second.
- *Vi a mi hermano y no lo conocí: se **había** afeitado **la** cabeza.* — the shaving came before my seeing.

## The time-line picture

*ahora ── (2) llegué ── (1) había cerrado* — pluscuamperfecto is the earlier stamp. English "had eaten" maps onto it one-to-one; *ya* and *antes de* are its favorite companions.`,
    examples: [
      { es: "Cuando llegué al banco, ya había cerrado.", en: "When I got to the bank, it had already closed." },
      { es: "Vi a mi hermano y no lo conocí: se había afeitado la cabeza.", en: "I saw my brother and didn't recognize him: he had shaved his head." },
      { es: "Antes de las ocho, ya había comido.", en: "Before eight, I had already eaten." },
    ],
    introducesVocab: [],
  },

  "numbers-ordinals": {
    body: `# Ordinals: primero, segundo...

## The first ten — they agree like adjectives

**primero/a, segundo/a, tercero/a, cuarto/a, quinto/a, sexto/a, séptimo/a, octavo/a, noveno/a, décimo/a**

- *Es mi **primer** libro.* — primero shortens to **primer** before a masculine singular noun (*primer día, el tercer piso*).
- *Vivo en el segundo piso.* — *Es la **primera** vez.*

## Use them sparingly

Spanish prefers cardinals for most real life: *el piso cinco* (floor 5), *Luis Quinto* (page 5). Ordinals shine in ranks and sequences: *Ana es mi tercera profesora de español.*`,
    examples: [
      { es: "Es mi primer libro.", en: "It's my first book." },
      { es: "Vivo en el segundo piso.", en: "I live on the second floor." },
      { es: "Es la primera vez.", en: "It's the first time." },
    ],
    introducesVocab: ["primero", "segundo"],
  },

  "exclamations": {
    body: `# Exclamations: ¡Qué...!

## The exclamation trio

| word | pattern | example |
|---|---|---|
| **¡Qué...!** | how/what a... | *¡Qué frío hace!* · *¡Qué grande es el perro!* |
| **¡Cómo...!** | how (verb does) | *¡Cómo trabaja tu madre!* |
| **¡Cuánto...!** | how much | *¡Cuántos libros!* |

¡Qué + adjective/noun, often with **más** for punch: *¡Qué casa **más** grande!* — what a big house!

## The flipped word order is the flavor

Notice *¡Qué grande es el perro!* — the adjective jumps ahead. That inversion is what makes it sound like an exclamation and not a question (and the opening **¡** marks the tone before you read a word).`,
    examples: [
      { es: "¡Qué frío hace!", en: "How cold it is!" },
      { es: "¡Qué grande es el perro!", en: "How big the dog is!" },
      { es: "¡Cuántos libros!", en: "How many books!" },
    ],
    introducesVocab: [],
  },

  "relative-clauses": {
    body: `# Relative Clauses: que, quien, donde

## que — the workhorse

*Que* welds two sentences onto one noun — no comma, no agreement:

- *Tengo un libro. El libro es bueno.* → *Tengo un libro **que** es bueno.*
- *El libro **que** leo es bueno.*

## quien — after a preposition, or for people standing alone

- *Mi madre, **con quien** hablo cada noche, vive en California.*

## donde — the place relative

- *La escuela **donde** estudio es grande.* — the school where I study.

## lo que — the thing that (no noun behind it)

- *No entiendo **lo que** dices.* — I don't understand what you're saying (the thing that you say).`,
    examples: [
      { es: "El libro que leo es bueno.", en: "The book I'm reading is good." },
      { es: "Mi madre, que vive en California, trabaja mucho.", en: "My mother, who lives in California, works a lot." },
      { es: "La casa donde vivo es pequeña.", en: "The house where I live is small." },
    ],
    introducesVocab: ["quien"],
  },

  "irregular-commands": {
    body: `# Usted Commands: the polite register

## Same third-person trick, other vowels

Usted affirmative flips the vowel from the tú form: -ar → **e**, -er/-ir → **a**:

- hablar → **hable** · comer → **coma** · vivir → **viva**

## The irregulars ride the yo-form stem

Same stems as the subjunctive (you own them all): **tenga, venga, haga, diga, salga, ponga, sea, vaya, sepa, dé, esté**.

- *Hable español, por favor.* — *Tenga cuidado.*

## Plural adds -n

Ustedes: *hable**n**, coma**n**, tengan*. And the negative is identical: *no hable, no tenga* — usted barely distinguishes the two registers.`,
    examples: [
      { es: "Hable español, por favor.", en: "Speak Spanish, please." },
      { es: "Tenga cuidado.", en: "Be careful." },
      { es: "No salga hoy.", en: "Don't go out today." },
    ],
    introducesVocab: [],
  },

  "reflexive-commands": {
    body: `# Reflexive Commands: levántate, siéntate

## Affirmative: the pronoun attaches and accents shift

*Levantarse* → *¡**Levántate**!* · *Ducharse* → *¡**Dúchate**!*

The accent moves to keep the stress where it was: *le-ván-ta-te*. Boot changes survive: *acostarse → acuéstate*, *sentarse → siéntate*.

## Negative: the pronoun jumps back in front

*No **te levantes** ahora.* · *No **te acuestes** todavía.* — indicative vowel flip returns (ar → no te levant**es**).

## Usted keeps them apart

*Siéntese, por favor.* (attach) vs *No se siente ahí.* (in front) — the formal register you own from the last node.`,
    examples: [
      { es: "¡Levántate!", en: "Get up!" },
      { es: "Siéntate aquí, por favor.", en: "Sit here, please." },
      { es: "No te acuestes ahora.", en: "Don't go to bed now." },
    ],
    introducesVocab: ["sentarse"],
  },

  "commands-pronouns": {
    body: `# Commands + Pronouns: dímelo

## Affirmative: glue them on

Pronouns attach to affirmative commands — and stacks keep the IO-first order:

- *Dime la verdad.* — tell me the truth.
- *Dímelo.* — tell me it (to me).
- *Escríbeme una carta* → *Escríbemela.*

The accent shifts back one syllable, same rule as the reflexives (*levántate*, *dí**me**lo*).

## Negative: they jump in front

*No me lo digas.* — don't tell me it. Standard pronoun placement, negative command.

## Infinitives and gerunds do the same

*Quiero decirlo.* · *Estoy escribiéndotelo.* — attach to the tail, accent moves with it. One placement rule covers all three forms.`,
    examples: [
      { es: "Dime la verdad.", en: "Tell me the truth." },
      { es: "Escríbeme mañana.", en: "Write to me tomorrow." },
      { es: "No me lo digas.", en: "Don't tell me it." },
    ],
    introducesVocab: ["decir"],
  },

  "reported-speech": {
    body: `# Reported Speech: dice que... dijo que...

## The machinery is one word: que

Someone's words become a que-clause after *decir*:

- Direct: *«Estoy cansado.»* → Reported: *Mi hermano **dice que** está cansado.*
- Past: *Mi hermano **dijo que** estaba cansado.* — the verb steps back one tense.

## The backshift ladder

| direct | reported (after dijo) |
|---|---|
| present (estoy) | imperfect (estaba) |
| preterite (fui) | imperfect subjunctive (fuera) |
| future (iré) | conditional (iría) |

Present-tense reporting (*dice que...*) keeps the original tense — only past-tense reporting pushes back.

## No pronoun puzzles

Possessives and pronouns adjust naturally: *«Mi coche está aquí»* → *Dijo que **su** coche estaba **allí*** — you already own every piece.`,
    examples: [
      { es: "Mi hermana dice que tiene un problema.", en: "My sister says she has a problem." },
      { es: "Mi madre dijo que estaba en casa.", en: "My mother said she was at home." },
      { es: "Mi padre dice que va a trabajar mañana.", en: "My father says he's going to work tomorrow." },
    ],
    introducesVocab: [],
  },

  "reported-requests": {
    body: `# Reported Requests: me pidió que...

## Orders and requests travel through pedir

An imperative becomes a que + subjunctive clause:

- Direct: *«Llama a tu madre.»* → *Mi padre **me pidió que** llamara.*
- Present: *Me **pide que** le escriba.* — he asks me to write to him.
- Polite self-request: *Te **pido que** vengas.* — I'm asking you to come.

## The tense ladder again

Present reporting → present subjunctive (*pide que venga*). Past reporting → **imperfect subjunctive** (*pidió que llamara*) — the same shift as reported statements.

## Telling someone to tell someone

*Dile que venga.* — tell him to come. One of the most-used sentences in family Spanish: an imperative to you, carrying a request to someone else.`,
    examples: [
      { es: "Mi madre me pidió que llamara.", en: "My mother asked me to call." },
      { es: "Me pide que le escriba.", en: "He asks me to write to him." },
      { es: "Te pido que vengas.", en: "I'm asking you to come." },
    ],
    introducesVocab: [],
  },

  "purpose-clauses": {
    body: `# Purpose: para and para que

## Same person → para + infinitive

*Estudio **para** trabajar en California.* — I study in order to work (I'm the one working).

## Different people → para que + subjunctive

*Te lo digo **para que lo** sepas.* — I'm telling you so that YOU know. The person rule from the subjunctive nodes, wearing its purpose hat.

## It clicks with the por/para compass

Purpose is **para** territory — the arrow's tip: *¿Para qué estudias? —Para viajar.* (What FOR). *Por* would answer the reason-behind (*por amor*), never the goal ahead.`,
    examples: [
      { es: "Estudio para trabajar en California.", en: "I study in order to work in California." },
      { es: "Te lo digo para que lo sepas.", en: "I'm telling you so that you know." },
      { es: "Vengo para comer.", en: "I've come to eat." },
    ],
    introducesVocab: [],
  },

  "time-clauses": {
    body: `# Time Clauses: cuando...

## Habitual or scheduled → indicative

*Cuando llego a casa, como.* — when I arrive (regularly), I eat. The future-scheduled version you own from the present-uses node: *Te llamo cuando llegue*... careful — that one's not scheduled yet, so it's subjunctive.

## Not-yet-real future → subjunctive

If the event hasn't happened, *cuando* pulls the subjunctive:

- *Te llamo **cuando llegue**.* — I'll call you when I arrive (it hasn't happened).
- *Comemos **cuando llegue** mi madre.*

## The family grows the same way

**antes de que** (+ subj), **después de que**, **en cuanto** (as soon as), **hasta que** (until):

- *En cuanto llegue, comemos.* — the same rule: not-yet-real → subjunctive.`,
    examples: [
      { es: "Cuando llego a casa, como.", en: "When I get home, I eat." },
      { es: "Te llamo cuando llegue.", en: "I'll call you when I arrive." },
      { es: "Cuando llegue mi madre, hablamos.", en: "When my mother arrives, we'll talk." },
    ],
    introducesVocab: ["llegar"],
  },

  "cause-clauses": {
    body: `# Cause: porque, como

## porque — the reason trails behind

*Estudio español **porque** mi familia vive en California.* — the cause comes after the fact. It always takes the **indicative**: causes are stated as facts (doubt would need a different sentence entirely).

## como — the reason comes first

*Como está cansado, no sale.* — "since/being that he's tired, he doesn't go out." Same indicative; the clause leads, so the main fact lands second — the natural "as-you-know" flavor.

## The question behind it

Both answer **¿por qué?** — and since *porque* is seeded as one word, watch the accent: *por qué* (why, question) vs *porque* (because, answer). The tilde is the whole difference — your accent-rules node in action.`,
    examples: [
      { es: "Estudio español porque mi familia vive en California.", en: "I study Spanish because my family lives in California." },
      { es: "Como está cansado, no sale.", en: "Since he's tired, he doesn't go out." },
      { es: "No salgo porque hace frío.", en: "I'm not going out because it's cold." },
    ],
    introducesVocab: [],
  },

  "concession-clauses": {
    body: `# Concession: aunque

## aunque = although / even though / even if

One word, two moods, two meanings:

- **Fact** (it really is so) → **indicative**: *Aunque **trabaja** mucho, no tiene dinero.* — even though he really does work a lot.
- **Hypothetical** (maybe it will be) → **subjunctive**: *Aunque **sea** difícil, lo haré.* — even if it turns out to be difficult.

## The a pesar de variant

*A pesar de que no estudia, aprueba.* — despite not studying. Heavier register, same mood logic.

## Why the mood matters here

The indicative concedes something **real**; the subjunctive concedes something **possible**. It's the uncertainty compass from the probability node — conessed obstacles live on the same dial.`,
    examples: [
      { es: "Aunque trabaja mucho, no tiene dinero.", en: "Even though he works a lot, he has no money." },
      { es: "Aunque es caro, lo compro.", en: "Although it's expensive, I buy it." },
      { es: "Aunque sea difícil, lo haré.", en: "Even if it's difficult, I'll do it." },
    ],
    introducesVocab: [],
  },

  "consequence-clauses": {
    body: `# Consequence: así que, por eso

## The result connectors

- ***así que*** — so: *No hay pan, **así que** como sopa.*
- ***por eso*** — that's why: *Trabajo mucho, **por eso** estoy cansado.*
- **tanto... que** — so much that: *Había **tanta** gente **que** no pudimos entrar.*

## They chain outward

Consequence clauses stack with the cause and time clauses you now own — *Como es viernes, trabajo poco, así que llego temprano.* One breath, three clauses, every piece from a node you've passed.

## The tanta...que intensifier

*Tanta gente que...* — *tanto* reappears from the noun-comparison node, now as a consequence dial: the bigger the quantity, the more inevitable the result.`,
    examples: [
      { es: "No hay pan, así que como sopa.", en: "There's no bread, so I eat soup." },
      { es: "Está cansado, así que se acuesta.", en: "He's tired, so he goes to bed." },
      { es: "Trabajo mucho, por eso estoy cansado.", en: "I work a lot, that's why I'm tired." },
    ],
    introducesVocab: ["así que"],
  },

  "impersonal-sentences": {
    body: `# Nobody in Particular: impersonal sentences

## se + third-person singular — "they/one/people"

*Aquí **se** trabaja mucho.* — people work a lot here / it's a busy place. No subject, no person named — the verb stays singular and the object keeps its article: *Se habla español* (Spanish is spoken here).

## The es + adjective + que family

Value judgments pull the subjunctive, same as the probability node:

- *Es importante **que** estudies.*
- *Es posible **que** mi hermana venga.*
- *Es necesario **que** trabajes.*

And the infinitive version when there's no different person: *Es importante **estudiar**.*

## hay que — you already own it

*Hay que estudiar.* — one must study. The impersonal obligation from the infinitive node; this node just shows it was never personal.`,
    examples: [
      { es: "Aquí se habla español.", en: "Spanish is spoken here." },
      { es: "Es importante que estudies.", en: "It's important that you study." },
      { es: "Es posible que venga mañana.", en: "He may come tomorrow." },
    ],
    introducesVocab: [],
  },

  "vos-forms": {
    body: `# Vos: the Southern Cone tú

## Where you'll meet it

Argentina, Paraguay, Uruguay (and parts of Central America) use **vos** instead of tú — same person, different endings. Ustedes covers the plural; vosotros doesn't exist there.

## The present tense: stress the last syllable

| tú | vos |
|---|---|
| trabajas | trabaj**ás** |
| comes | com**és** |
| vives | viv**ís** |
| puedes | pod**és** |
| tienes | ten**és** |

Irregulars shortcut to the vosotros stem: *ser → sos*, *ir → vas*, *haber → hay*.

## The imperative: drop the -s

tú *habla* → vos **hablá** · *come* → **comé** · *ven* → **vení**

## Why it matters

If you travel to Buenos Aires, *¿De dónde sos?* is the first sentence you'll hear. Recognize it, answer in whatever register you like — nobody will mind.`,
    examples: [
      { es: "¿De dónde sos?", en: "Where are you from? (vos)" },
      { es: "¿Vos podés venir?", en: "Can you come? (vos)" },
      { es: "Vos tenés razón.", en: "You're right. (vos)" },
    ],
    introducesVocab: [],
  },

  "c1-nouns-atypical": {
    body: `# Gender Pairs & Foreign Plurals

## Same word, two genders, two meanings

Many noun pairs differ only in gender — and the meaning splits systematically:

- **tree vs fruit:** el cerezo (cherry tree) / la cereza (cherry) — manzano/manzana, naranjo/naranja
- **person vs discipline:** el músico (musician) / la música (music) — el físico/la física
- **one vs the set:** el leño (a log) / la leña (firewood, the pile)
- **size or shape:** el barco (ship) / la barca (boat)

The lesson: **learn the article with the meaning**, not with the spelling. *La música* isn't "a female musician" — that's *la músico*? No — it's *el músico*. The article carries the sense.

## Plurals of borrowed words

Foreign endings adapt before pluralizing:

- vowel endings just take -s: *carné → carnés, kiwi → kiwis, boutique → boutiques*
- -y endings become **-í**: *penalti → penaltis, poni → ponis, samurái → samuráis*
- most consonant endings keep their form and add -s: *airbag → airbags*

English loans are everywhere in modern Spanish — they pluralize by Spanish rules, not English ones (*los tailandeses food trucks*... no: *los food trucks* — the s rides at the end).`,
    examples: [
      { es: "El músico toca la música.", en: "The musician plays the music." },
      { es: "La cereza es el fruto del cerezo.", en: "The cherry is the fruit of the cherry tree." },
      { es: "Como dos kiwis.", en: "I eat two kiwis." },
    ],
    introducesVocab: ["el músico", "la música", "el fruto", "la fruta"],
  },

  "c1-article-uses": {
    body: `# Articles at C1: the edge cases

## Category objects stay bare — but concrete ones don't

You know the rule from the article-absence node. At C1 the contrast sharpens:

- *Necesitamos patatas y huevos.* — the category (any potatoes)
- *¿Dónde están **las** llaves?* — the specific ones I lost

## Designation verbs drop the article

With verbs that assign a role — **hacer, nombrar, declarar, elegir, proclamar** — the role complement takes no article:

- *La **han hecho** directora.* — They've made her director.
- *Nos **nombraron** representantes.*

## The unique one keeps its article

*El Presidente está preocupado.* — there's exactly one President; the article marks uniqueness, not just gender. Same for *la luna, el sol* — you own *la luna* already.`,
    examples: [
      { es: "Necesitamos patatas y huevos.", en: "We need potatoes and eggs." },
      { es: "La han hecho directora.", en: "They've made her director." },
      { es: "El Presidente está preocupado.", en: "The President is worried." },
    ],
    introducesVocab: ["la patata", "el huevo"],
  },

  "c1-article-value": {
    body: `# Articles on Names: un Picasso, los Garcías

## Names usually go bare — with four exceptions

1. **With titles:** *El agente Serrano está enfermo.* — but drop it when addressing: *Agente Serrano, un trabajo para usted.*
2. **To single one out:** *El Julión que llamó no es mi primo.* — that Julión, not the other one.
3. **Family-style plurals:** *Los Garcías son muy numerosos en España.* — the Garcías (family/extended).
4. **As a model or work:** *En el museo hay **un** Picasso.* — one Picasso (a painting by him).

## un/una as an intensifier

The indefinite article can mean "a real/total...":

- *Mi madre es **una** santa.* — a total saint.
- *Están hechos **unos** hombres.* — they're proper men now.
- Colloquial boosters: ***todo** un hombre* · ***un señor** problema* (= a hell of a problem).

English almost never says "a" here — this is a Spanish-ear drill: hear *es una santa* as praise, not as a count.`,
    examples: [
      { es: "En el museo hay un Picasso.", en: "There's a Picasso in the museum." },
      { es: "Mi madre es una santa.", en: "My mother is a saint." },
      { es: "Los Garcías viven en la ciudad.", en: "The Garcías live in the city." },
    ],
    introducesVocab: [],
  },

  "c1-article-lo": {
    body: `# El and Lo with Punch: ¡El frío que hacía!

## el/la + noun + que — the amount exclamation

*¡**El frío que** hacía ayer!* — the cold we had yesterday (= it was SO cold). The article measures the amount:

- *¡La sed que tengo!* — how thirsty I am.
- *No te imaginas los dolores que tengo.*

**La de + noun** multiplies: *¡La de libros que tiene!* — what a heap of books he owns.

## lo + adjective/adverb — the quality exclamation

- *¡**Lo mal** que conduce!* — how badly he drives!
- *No sabes **lo lista** que es.* — you have no idea how smart she is.

## lo alone — "the thing that is"

You've met *lo que* (the relative). Standalone **lo + adjective** names the abstract quality: ***Lo importante** es estudiar.* — the important thing is to study. One little article, three jobs — all of them very Spanish.`,
    examples: [
      { es: "¡El frío que hacía ayer!", en: "How cold it was yesterday!" },
      { es: "Lo importante es estudiar.", en: "What matters is studying." },
      { es: "¡La de libros que tiene!", en: "What a lot of books he has!" },
    ],
    introducesVocab: [],
  },

  "c1-demonstratives-values": {
    body: `# Demonstratives with Attitude

## The space/time system you own — sharpened

*este/ese/aquel* now also works by **context**, not just distance — and with places: *En este restaurante se come muy bien* (the one we're in) vs *En aquella playa hay poca gente* (far from us both).

## ¡Esta Ana! — complaint and fondness

*este + name* expresses a moderate complaint or admiration:

- *¡**Esta** Ana! Siempre llega tarde.* — that Ana, always late!
- *¡**Este** Arroyo es encantador!* — this Arroyo fellow is charming.

## The pejorative ese

*este/ese* can put someone down: *¡**Este** tío es tonto!* · *Ese amigo tuyo no me gusta nada.* · *No quiero saber nada de **esos**.*

## The postposed position needs the article

Front: *Ese tío está loco.* Behind the noun, the article must appear: *El tío **ese** está loco.* · *La niña **esa** no tiene ni idea.* The article carries the definiteness the demonstrative lost by moving.`,
    examples: [
      { es: "¡Esta Ana! Siempre llega tarde.", en: "That Ana! She's always late." },
      { es: "El tío ese está loco.", en: "That guy is crazy." },
      { es: "Ese amigo no me gusta nada.", en: "I don't like that friend of yours at all." },
    ],
    introducesVocab: [],
  },

  "c1-adjective-values": {
    body: `# Adjectives: Position and Verbs

## Behind the noun to pick out; a short front set

Adjectives trail the noun when they **differentiate**: *No soporto a las personas egoístas.* But a small set goes in front even so: **bueno/buen, malo/mal, mejor, peor, primer, tercer, último, segundo** — *Armando es **una buena** persona.* · *Es **la mejor** profesora que tengo.*

## Adjectives with verbs beyond ser/estar

State-and-change verbs take adjectives that agree with the subject:

- *Esa casa es nueva, pero **parece** antigua.* — parece, resultar, seguir, permanecer
- *Julián se ha **vuelto** perezoso.* — volverse (become)
- *Se **quedaron** dormidos.* — quedarse + adjective
- *Nos casamos muy **viejos**.* — even with any verb, the result-adjective agrees with the subject

## The ear-skill

English adverbs sneak in where Spanish keeps an adjective: *Vivo **tranquilo*** — I live quietly, but Spanish says the adjective, agreeing with the speaker.`,
    examples: [
      { es: "Ese coche es nuevo, pero parece viejo.", en: "That car is new, but it looks old." },
      { es: "Mi hermano parece serio.", en: "My brother seems serious." },
      { es: "Carolina es una buena persona.", en: "Carolina is a good person." },
    ],
    introducesVocab: ["parecer"],
  },

  "c1-modifiers": {
    body: `# Intensifying: from muy to todo

## The degree ladder

**muy (+++) · bastante (++) · algo (+) · poco (−) · nada (−−)** + adjective:

- *Ernesto **no es nada** listo.* — not at all clever.

## The "not that... not at all..." correction move

*Nada* is the polite-contradiction tool: *No es muy buena. — Pues **no es nada mala**.* (I wouldn't say good, but it's certainly not bad.) A very Spanish way to disagree gently.

## todo + adjective — completely

For states and results, *todo/toda* means "completely" — and it agrees with the **subject**, not the adjective's logic:

- *Llegué **toda** mojada.* (feminine speaker → toda, even though "todo roto" for a man)
- *Los coches llegaron **todo** llenos de barro.* (plural subject → todo + plural adjective)

## todo + noun — the essence of

*Javier es **todo** corazón.* — all heart. *Margarita era **todo** risas.* — all smiles. The noun names what the person is made of.`,
    examples: [
      { es: "Ernesto no es nada listo.", en: "Ernesto is not at all clever." },
      { es: "Llegué toda mojada.", en: "I arrived completely soaked." },
      { es: "Mi madre es todo corazón.", en: "My mother is all heart." },
    ],
    introducesVocab: ["mojado"],
  },

  "c1-possessives-lo-mio": {
    body: `# Possessives at C1: lo mío

## The system you own, plus the neuter

*mi/mío* and *mío* after ser are old friends. The C1 addition: **lo mío** — the abstract "mine":

- *El mío está roto.* — mine (the thing) is broken.
- ***Lo mío** es la música.* — music is my thing. (No noun behind it: what's mine is music itself.)

## Possessives that mark the typical

*su/mi* can mean "the one it usually comes with" — characterizing, not owning:

- *Un reloj de cuco con **su** casita tirolesa y **su** pajarito.* — with ITS little Tyrolean house (cuckoo clocks have those).
- *Prefiero ver el fútbol en casa, en **mi** sillón, con **mi** cerveza.* — my usual armchair, my usual beer.
- *Tenía **mis** buenas razones.* — I had my own good reasons.

English doesn't put "my" there — Spanish does, and it changes the flavor from generic to personal.`,
    examples: [
      { es: "El mío está roto.", en: "Mine is broken." },
      { es: "Lo mío es la música.", en: "Music is my thing." },
      { es: "Tengo mis buenas razones.", en: "I have my own good reasons." },
    ],
    introducesVocab: [],
  },

  "c1-distributives": {
    body: `# Todos, cada, sendos

## todos/todas — the whole group

The pattern you own, extended: *todas + las/mis/estas + noun* — *Todas las habitaciones tienen ventanas a la calle.*

Standalone when context fills the gap: *Os espero **a todos**.* · *Te los puedes llevar **todos**.*

## todo + singular noun — the generic

*Todo hombre quiere ser libre.* — every man (any man at all) wants to be free. Singular + no article = the whole class in the abstract.

## preposición + todo — everything there is

*De* + todo: *Sabe **de todo**.* — he knows about everything. *Para* + todo: *Sirve **para todo**.* — it serves for anything. The preposition + *todo* covers the whole domain the preposition opens.

## sendos — the elegant distributor

*Sendos* (rarer, formal-ish) means "one each / apiece": *Les dio **sendos** regalos a los niños.* — one gift per child. Don't confuse it with *varios* — it's exactly one per head.`,
    examples: [
      { es: "Todas las casas tienen ventanas.", en: "All the houses have windows." },
      { es: "Todo hombre quiere ser libre.", en: "Every man wants to be free." },
      { es: "Sabe de todo.", en: "He knows about everything." },
    ],
    introducesVocab: [],
  },

  "c1-ser-estar-values": {
    body: `# Ser and Estar at C1: the same fact, two cameras

## The permanent/temporary split — now with emphasis

You own DOCTOR and PLACE. At C1 the point is that **estar can make a permanent-sounding fact temporary on purpose**:

- *Soy soltera, pero estoy feliz.* — being single is my situation; being happy is right now.
- *Este año estoy muy ocupado.* — this year only (normally I'm not).

## The complaint reading

*estar + adjective* can highlight that the state deviates from the usual: *Está frío* (the coffee, and that's annoying) vs *es frío* (it's a cold dish by nature).

## Identity stays ser

Identification is always *ser*, even when temporary-sounding: *Esta va a ser nuestra habitación.* · *Este soy yo cuando era pequeño.* — the photo identifies, so ser.`,
    examples: [
      { es: "Soy soltera, pero estoy feliz.", en: "I'm single, but I'm happy." },
      { es: "Mario es muy estudioso.", en: "Mario is very studious." },
      { es: "Mi madre está contenta hoy.", en: "My mother is happy today (unusually so)." },
    ],
    introducesVocab: ["contento"],
  },

  "c1-present-values": {
    body: `# The Present Does History: hace... que

## The uses you own, tightened

Permanent situations, habits, in-the-moment actions, scheduled futures, instructions, suggestions — all covered by the present-uses node. Two C1 additions:

## The historical present

Narrative past events told in the present — headlines, biographies, stories:

- *Colón **nace** en 1451.* — Columbus IS BORN in 1451.
- *En 1492 **llega** a América.* — the past becomes vivid.

## Hace + time + que — how long it hasn't happened

*Hace mucho que no como tacos.* — it's been a long time since I've eaten tacos. English reaches for the present perfect; Spanish stays present with *hace* leading. Negatives are the most common use:

- *Hace dos años que no la veo.* — I haven't seen her in two years.

Pair it with *desde/desde hace* from the present-uses node — same family, negative direction.`,
    examples: [
      { es: "Colón nace en 1451.", en: "Columbus is born in 1451." },
      { es: "Hace mucho que no como tacos.", en: "I haven't eaten tacos in a long time." },
      { es: "¿Salimos esta noche?", en: "Shall we go out tonight?" },
    ],
    introducesVocab: [],
  },

  "c1-progressives": {
    body: `# Estar + Gerund at C1: with pronouns, and when NOT to

## Pronouns ride in front

The progressive takes object pronouns like any conjugated verb — before *estar*:

- *Le estamos cuidando los gatos a Clara.* — we're looking after her cats (le + a Clara doubling, exactly as the IOP node taught).

## Fast-action narration stays in the simple present

Sports commentary and quick sequences don't use the progressive — too slow:

- *Alberto pasa la pelota. Se adentra por la banda y centra.* — each action already done as it's said.

## The annoyance reading

*estar + gerund + siempre* = a repeated action that irritates:

- *Está **siempre** llegando tarde.* — he's ALWAYS arriving late (and it bothers me).

*Siempre* + simple present is neutral; *siempre* + progressive is a complaint.`,
    examples: [
      { es: "Le estamos cuidando los gatos a Clara.", en: "We're looking after Clara's cats." },
      { es: "Está siempre llegando tarde.", en: "He's always arriving late." },
    ],
    introducesVocab: [],
  },

  "c1-past-system": {
    body: `# The Four Past Cameras: hice, hacía, he hecho, estaba haciendo

## Four tenses, four distances

| form | camera |
|---|---|
| **hice** (preterite) | the event: one moment, finished — *Anoche vi a Sofía.* |
| **hacía** (imperfect) | the background: habits, descriptions, in-progress scenes — *Cuando estudiaba ruso, fui dos veces a Rusia.* |
| **he hecho** (perfect) | the open window: today/this week/life experience — *¿Has hecho alguna vez senderismo?* |
| **estaba haciendo** (progressive) | the ongoing scene interrupted: *estaba durmiendo cuando llegó* |

## Sequences run in preterite

Chained finished actions: *Llegué a casa, me tomé una aspirina y me acosté.* — one, then the next, then the next.

## The imperfect paints the scene the preterite walks through

*Cuando **llegamos** a Oviedo, las calles **estaban** desiertas.* — arrival = event; empty streets = scene. This is the junction node's rule, exercised everywhere at C1.`,
    examples: [
      { es: "Cuando vivíamos en Viena, íbamos a la ópera.", en: "When we lived in Vienna, we went to the opera." },
      { es: "Llegué a casa y me acosté.", en: "I got home and went to bed." },
      { es: "¿Qué has hecho hoy?", en: "What have you done today?" },
    ],
    introducesVocab: [],
  },

  "c1-pluscuamperfecto-values": {
    body: `# Pluscuamperfecto at C1: the explanation tense

## The earlier-past rule you own — now with consequences

*había + participle* doesn't just sequence; it **explains** a past state:

- *¿Por qué te detuvieron? **Había robado** en una tienda.* — the robbery (earlier past) explains the arrest (past).
- *No había luz porque se **había averiado** un enchufe.*
- *Estaba triste porque **había perdido** su trabajo.*

## The time-line test

Ask which past action finished first — that one takes *había*:

- *Cuando me avisó Alberto (2), ya **había firmado** el contrato (1).*

Every irregular participle you own rides along: *había hecho, visto, vuelto, escrito, dicho.*`,
    examples: [
      { es: "Se había gastado todo el dinero.", en: "He had spent all the money." },
      { es: "Cuando llegué, ya había comido.", en: "When I arrived, I had already eaten." },
      { es: "Estaba triste porque había perdido su trabajo.", en: "He was sad because he had lost his job." },
    ],
    introducesVocab: ["perder"],
  },

  "c1-duration-expressions": {
    body: `# Duration: llevar and hacía... que

## Present duration: llevar

*Llevar* (to carry) carries **time** — how long you've been in a state:

- *Llevo dos años en California.* — I've been in California for two years.
- *Llevo una semana **estudiando** español.* — with the gerund for an ongoing activity.
- *Llevo dos años **jubilado**.* — with a participle for a settled state.

English uses the present perfect; Spanish uses the **present** of llevar. This is the natural answer to *¿Cuánto tiempo llevas aquí?*

## Past duration: hacía + time + que + imperfect

Between two past points, the imperfect carries the clock:

- ***Hacía dos años que conocía** a Sonia cuando nos casamos.* — I had known Sonia for two years when we married.
- *¡Hacía un siglo que **no nos veíamos**!* — it had been forever since we'd seen each other.
- Twin form: *No comíamos en un restaurante **desde hacía** casi un año.*

Same shape as the present's *hace... que* — shifted one tense into the past.`,
    examples: [
      { es: "Llevo dos años en California.", en: "I've been in California for two years." },
      { es: "Llevo una semana estudiando español.", en: "I've been studying Spanish for a week." },
      { es: "Hacía dos años que conocía a Sonia.", en: "I had known Sonia for two years." },
    ],
    introducesVocab: [],
  },

  "c1-future-values": {
    body: `# Future at C1: conjecture and the compound future

## The future of the present — probability

The simple future you own also guesses about **now**:

- *No ha venido. —**Estará** enfermo.* — he's probably sick.
- *Está todo cerrado. —**Estarán** de vacaciones.*
- *Ese piso **costará** una barbaridad.* — that flat must cost a fortune.

And objects/rejection with a raised eyebrow: *¡**Será** egoísta!* — he really is selfish! · *¡**Tú verás**!* — we'll see about that.

## New tense: the compound future — habrá + participle

A future action **finished before another future moment**:

- *En diciembre, ya **habrá nacido** el niño.* — by December, the baby will have been born.
- *Cuando llegues, yo ya **habré comido**.*
- *Ya te **llamaré*** — I'll call you at some point (no moment pinned) — *ya* does that job in the simple future too.`,
    examples: [
      { es: "Estarán de vacaciones.", en: "They're probably on vacation." },
      { es: "Cuando llegues, ya habré comido.", en: "By the time you arrive, I'll have already eaten." },
      { es: "Ya te llamaré.", en: "I'll call you at some point." },
    ],
    introducesVocab: [],
  },

  "c1-conditional-values": {
    body: `# Conditional at C1: past conjecture and the compound

## The conditional of the past — would have... probably

The simple conditional also guesses about the **past** (same job the future does for the present):

- *¿Dónde está Alberto? —**Estaría** en el jardín.* — he was probably in the garden.
- *¿Cuántos años tenías? —**Tendría** once.* — I'd guess eleven (you met this in the conditional node).

## New tense: the compound conditional — habría + participle

Unreal **past** results:

- *Yo **habría trabajado** en California.* — I would have worked in California (but didn't).
- *Con otro entrenador no **habríamos ganado**.* — we wouldn't have won (but we did).

## The pair in one breath

- Present unreality: *Viviríamos en California.* — we'd live there (if things were different now).
- Past unreality: *Habríamos vivido en California.* — we would have lived there (but it never happened).

These two are the consequence-half of every si-clause — the conditionals band in the subordinate-clause section supplies the *si* halves.`,
    examples: [
      { es: "Estaría en el jardín.", en: "He was probably in the garden." },
      { es: "Yo habría trabajado en California.", en: "I would have worked in California." },
      { es: "Viviríamos en California.", en: "We would live in California." },
    ],
    introducesVocab: [],
  },

  "c1-wish-formulas": {
    body: `# Wish Formulas: ¡Ojalá...! ¡Que...!

## Ojalá — the wish word

*Ojalá* (from Arabic, "God willing") + **subjunctive** — the strongest wish formula:

- *¡**Ojalá estén** en casa!* — I hope they're home!
- *¡**Ojalá tengas** suerte mañana!* — future wishes too.

It also takes compound tenses when the wish reaches back: *¡Ojalá hayan regresado!* (next band).

## ¡Que + subjuntivo! — the third-person wish

Drop the verb entirely; *que* carries the wish:

- *¡**Que tengas** buen viaje!* — have a good trip!
- *¡**Que no les pase** nada!* — may nothing happen to them!

This is the formula you'll hear constantly: *¡Que sí!* · *¡Que va a ser protagonista!* — a whole clause handed over as a hope.

## The C1 skill

Both formulas are **fixed**: no conjugating decisions, no person tracking — *ojalá/que* + whatever subjunctive form the person needs. Pure vocabulary of goodwill.`,
    examples: [
      { es: "¡Ojalá estén en casa!", en: "I hope they're home!" },
      { es: "¡Que tengas buen viaje!", en: "Have a good trip!" },
      { es: "¡Ojalá tengas suerte mañana!", en: "I hope you have luck tomorrow!" },
    ],
    introducesVocab: [],
  },

  "c1-subjunctive-values": {
    body: `# The Subjunctive's Daily Jobs

## Need, bother, shame — the trigger verbs at C1

The wishes node gave you *quiero que, espero que*. C1 adds the everyday set:

- **Need:** *Necesito **que me ayudes**.* — I need you to help me.
- **Bother:** *¿Te **molesta que fume**?* — does it bother you if I smoke? · *Me pone nervioso **que grites**.*
- **Shame/pity:** *Es una lástima **que dejes** de trabajar.*
- **Approval:** *Me parece bien **que protesten**.*

All the same shape: trigger phrase + **que** + subjunctive, different persons on each side.

## Detrás de impersonal expressions

*Es fundamental que lo hagan ellos solos.* — the impersonal *es + adjective + que* family from the impersonal node, now carrying real consequences.

## C1 practice

Recognize the trigger, reach for the subjunctive — the forms you already own do the rest.`,
    examples: [
      { es: "Necesito que me ayudes.", en: "I need you to help me." },
      { es: "Me pone nervioso que grites.", en: "It makes me nervous that you shout." },
      { es: "Es una lástima que dejes de trabajar.", en: "It's a shame that you're quitting work." },
    ],
    introducesVocab: [],
  },

  "c1-opinion-moods": {
    body: `# Opinion Moods Across Time

## The fork you own — now with a time handle

*Creo que es / No creo que sea* covered the present. C1 runs the same fork through every tense zone:

| reporting verb | assert (indicative) | deny (subjunctive) |
|---|---|---|
| present (Creo) | present/future | present subjunctive |
| past (Pensé) | imperfect/preterite | **imperfect subjunctive** |
| recent past (Creo que han...) | **perfect indicative** | **perfect subjunctive** |

- *Pensé que **estabas** en casa.* — I thought you were (asserted, so indicative).
- *No pensé que **estuvieras** en casa.* — I didn't think you were (denied → subjunctive).
- *Creo que **han tenido** suerte.* vs *No creo que **hayan** tenido suerte.*

## The one-line rule survives

**Affirm → indicative. Negate → subjunctive.** The tense just follows the reporting verb's time zone — you own all of the forms involved.`,
    examples: [
      { es: "Creo que hay entradas.", en: "I think there are tickets." },
      { es: "No creo que haya entradas.", en: "I don't think there are tickets." },
      { es: "Pensé que estabas en casa.", en: "I thought you were at home." },
    ],
    introducesVocab: [],
  },

  "c1-imperfect-subjunctive-values": {
    body: `# Imperfect Subjunctive Values: wishes in every direction

## The tense that ignores the clock

The imperfect subjunctive covers **past, present, and future** — whatever the wish or the conditional asks for:

- Past wish: *Siento que **no pudierais** venir anoche.*
- Conditional + future meaning: *Me **encantaría que vinieras**.* — I'd love it if you came (tomorrow!).
- *¡Qué más **quisiera**!* — if only! (I wish, and I don't have it.)

## The exclamations: ojalá and quién

- *¡**Ojalá lo aprobara**!* — if only he passed (the exam he had yesterday).
- *¡**Quién fuera** más joven!* — if only I were younger!
- *¡**Ni que estuviésemos** en invierno!* — as if it were winter!

## Why it feels loose

The -ra form is doing temporal double duty — past wish, present complaint, hypothetical future. English splits these across "had / were / would"; Spanish leans on one form and lets context do the rest. Reading C1 Spanish is mostly trusting it.`,
    examples: [
      { es: "¡Ojalá lo aprobara!", en: "If only he passed the exam!" },
      { es: "Quería que me ayudaras.", en: "I wanted you to help me." },
      { es: "¡Qué más quisiera!", en: "If only!" },
    ],
    introducesVocab: [],
  },

  "c1-compound-subjunctive": {
    body: `# Compound Subjunctive: haya, hubiera

## Two new tenses, one formula each

**Perfect subjunctive — haya + participle** (subjunctive haber + the participle you own):

- *¡**Ojalá hayan regresado** ya mis padres!* — I hope they've returned (recent past, uncertain).
- *Es imposible que lo **haya hecho** él.* — denial about a past action.
- *Espero que lo **hayas hecho** bien.* — hopes about this week's work.

**Pluperfect subjunctive — hubiera + participle** (imperfect subjunctive haber):

- *¡**Ojalá hubiera ganado**!* — if only he had won (he didn't — regret).
- *¡Ojalá te **hubiera hecho** caso!* — if only I had listened to you.

## Where they live

The perfect subjunctive takes the **perfect-indicative time zones** (hoy, ya, recent past) inside opinion/wish frames. The pluperfect subjunctive is the *si*-clause and regret workhorse — the other half of *habría* sentences: *Si **hubiera estudiado**, habría aprobado.*

## The opinion fork, extended

*Creo que **habían tenido**.* vs *No creo que **hubieran** tenido.* — same fork, deepest tense zone.`,
    examples: [
      { es: "¡Ojalá hayan regresado!", en: "I hope they've returned!" },
      { es: "Es imposible que lo haya hecho él.", en: "It's impossible that he did it." },
      { es: "¡Ojalá hubiera ganado!", en: "If only he had won!" },
    ],
    introducesVocab: [],
  },

  "c1-subjunctive-future-value": {
    body: `# The Indeterminate Subjunctive: alguien que hable

## Relatives that point at nobody in particular

When the noun is undefined — some person, some amount — the relative verb goes **subjunctive**:

- *Necesitan **alguien que hable** español.* — some person who speaks it (no one specific).
- *Compra **todo el pan que necesites**.* — however much bread you end up needing.
- *¿Conoces a **alguien que haya estado** en Perú?* — anyone who has (ever) been?

## The indicative contrast

Defined noun → indicative: *Conozco a **alguien que habla** español* — I know the person, they're real. Subjunctive = the person/amount **doesn't exist yet**; you're describing what would qualify.

## Cuando quieras — the free moment

Same logic in time: *Ven **cuando quieras**.* — whenever it suits you (no moment fixed). Compare *Ven **cuando puedas**... or the scheduled *cuando llegues* from the time-clauses node — unrealized time keeps the subjunctive too.`,
    examples: [
      { es: "Necesitan alguien que hable español.", en: "They need someone who speaks Spanish." },
      { es: "Compra todo el pan que necesites.", en: "Buy all the bread you need." },
      { es: "Ven cuando quieras.", en: "Come whenever you want." },
    ],
    introducesVocab: [],
  },

  "c1-pronoun-values": {
    body: `# Subject Pronouns at C1: mostly silent

## The verb ending already says it

Spanish drops *yo, tú, él...* unless they add something — contrast, emphasis, clarification:

- *Tú vives con tus padres, ¿verdad? **Nosotros** no tenemos móvil.* — the contrast forces the pronoun in.
- *¿Cuándo acabaste **tú** la carrera?* — clarifying who exactly.

## Never ellos/ellas for an unknown subject

"Their calling me" isn't ***Ellos** me han llamado* — unknown agents use **se** or a noun: *Se me ha llamado.* / *Unos vecinos me han llamado.*

## él mismo, ello

- ***Él mismo** lo hizo.* — HE did it himself (emphasis on identity).
- ***Ello** explains why...* — neuter *ello* refers to a whole idea, not a thing: *No quiero hablar más de **ello**.*

The C1 ear-skill: when a Spanish speaker says *yo/tú/él* out loud, they're signaling something — listen for what.`,
    examples: [
      { es: "Nosotros no tenemos móvil.", en: "WE don't have a phone." },
      { es: "Lo hizo él mismo.", en: "He did it himself." },
      { es: "No quiero hablar de ello.", en: "I don't want to talk about it." },
    ],
    introducesVocab: [],
  },

  "c1-object-pronouns-values": {
    body: `# Object Pronouns at C1: register and idioms

## leísmo — the accepted blur

For male people as direct objects, Spain prefers **le** (*Le han elegido Presidente*), Latin America **lo** — and inside impersonal *se* constructions, le/les is the polite standard everywhere:

- *A esta chica **la** conozco.* (Spain too) vs ***Se le** ve muy bien.* — impersonal se + le.

## le/les doubles with the name

*Le + name* stays normal at C1: ***Le** han regalado unas entradas **a mis padres**.*

## The idioms that ride on IO pronouns

- ***caer bien/mal**: *¿Os **caen bien** mis amigos?* — do my friends land well with you? (= do you like them?)
- ***hacer caso**: *No **les** hace caso nadie.* — nobody pays them any attention.

These verb+IO pairs are fixed vocabulary — learn them as chunks, exactly like *gustar*.`,
    examples: [
      { es: "Esa señora nos está mirando.", en: "That lady is watching us." },
      { es: "Me han regalado unas entradas.", en: "They've given me some tickets." },
      { es: "¿Os caen bien mis amigos?", en: "Do you like my friends?" },
    ],
    introducesVocab: ["caer bien"],
  },

  "c1-reflexive-values": {
    body: `# Me/Te/Se at C1: interest and accidents

## The reflexive you own — plus who actually does it

*Me, te, se* cover self-directed actions (*Se afeita ya*) — but also actions done **for the person's benefit**, even by someone else:

- *Los Virizuela **se han hecho** un chalé en la sierra.* — the builder built it; the se marks whose.
- *Tengo que **cortarme** el pelo.* — the hairdresser will do the cutting.
- *Me **bebí** un café.* — I drank a coffee (for myself, with relish).

## The accidental se — Spanish's best trick

Things that "happen to you" get *se + IO + verb*:

- ***Se me olvidó** el libro.* — the book forgot itself on me.
- *Se nos cayó el vaso.* — the glass fell (from us).

No blame, no agency — the event just happened to land on you. English can't say this; Spanish uses it a dozen times a day.

## para sí, consigo

*Preposiciones + sí* = third-person self: *Lo hizo **para sí**.* — for himself. **consigo** = with him/her/themselves: *Se llevó las llaves **consigo**.*`,
    examples: [
      { es: "Se han hecho un chalé en la sierra.", en: "They've had a chalet built in the mountains." },
      { es: "Se me olvidó el libro.", en: "I forgot the book." },
      { es: "Lo hizo para sí.", en: "He did it for himself." },
    ],
    introducesVocab: [],
  },

  "c1-se-constructions": {
    body: `# Se Constructions at C1: impersonal and passive

## Impersonal se — with a subjunctive too

*se + third singular* for "people in general" — and it can pull a clause into the subjunctive:

- *Cada vez **se trabaja** más y **se gana** menos.*
- ***Se esperaba que lloviera.*** — it was expected that it would rain (impersonal se + imperfect subjunctive — two machineries in one verb).

## The one prohibition

Verbs that already carry *se* can't go impersonal: ~se ducha mucho aquí is wrong — say ***La gente** se ducha...* — *la gente* is the escape hatch.

## Passive se — the agent disappears

*se + verb + a + person* (or just the object) when the doer doesn't matter:

- ***Se acusó** a los detenidos de robo.* — the detained were accused (who accused them? irrelevant).
- ***Se necesitan** extras.* — extras are needed.
- Compare the named version: *La policía acusó a los detenidos...* — same fact, agent visible.

This is how newspapers and instructions say everything without blaming anyone.`,
    examples: [
      { es: "Cada vez se trabaja más.", en: "People work more and more." },
      { es: "Se esperaba que lloviera.", en: "It was expected that it would rain." },
      { es: "Se necesitan extras.", en: "Extras are needed." },
    ],
    introducesVocab: [],
  },

  "c1-relative-clauses": {
    body: `# Relative Clauses at C1: commas and cuyo

## Restrictive vs explicative — the comma decides

**Restrictive** (identifies which one — no comma): *¿Habéis visto los documentos **que estaban** en mi mesa?* — only those documents count.

**Explicative** (extra info — commas): *Mi madre, **que vive** en California, habla español.* — she's already identified; the clause just adds color. Remove it and the sentence still points at the same person.

## With prepositions: que grows an article

*con/para/de + que* needs the article: *la chica **con la que** trabajo* — or the heavier *el cual/la cual* in writing.

## cuyo — the possessive relative

*Tengo un amigo **cuyo** padre es fotógrafo.* — whose father is a photographer. *Cuyo* agrees with the thing possessed (cuyo padre, cuya casa, cuyos libros) and sounds formal — in speech people often dodge it: *un amigo que tiene un padre fotógrafo.*`,
    examples: [
      { es: "¿Habéis visto los documentos que estaban en mi mesa?", en: "Have you seen the documents that were on my desk?" },
      { es: "Tengo un amigo cuyo padre es fotógrafo.", en: "I have a friend whose father is a photographer." },
      { es: "La chica con la que trabajo es de California.", en: "The girl I work with is from California." },
    ],
    introducesVocab: ["cuyo"],
  },

  "c1-interrogatives-values": {
    body: `# Questions at C1: general vs specific, and the temper

## quién/qué/cuál — pick by what you're asking

- **General**: *¿**Quién** ha llamado?* · *¿**Qué** es un samurái?*
- **Specific, among options**: *¿**Cuál** es tu profesor?* · *¿**Con qué** arquitecto trabajas?* (or *¿Con quién trabajas?* — person vs thing decides quién/qué)

## ¿Por qué no...? — the suggestion

*¿Por qué no llamamos a Lola?* — why don't we call her? Indicative inside; it's an invitation, not a real question about reasons.

## Interrogative + diablos/demonios — the temper

- *¿**Quién diablos** te ha vendido este coche?* — who the devil sold you this car?
- *¿**Dónde demonios** vive Mónica?* — where on earth...?
- Softer register: *¿Cómo es que...?* — how come...?

The exclamation marks and the tone do half the work — the interrogative just stands in front and lets you vent.`,
    examples: [
      { es: "¿Quién ha llamado?", en: "Who called?" },
      { es: "¿Por qué no llamamos a Lola?", en: "Why don't we call Lola?" },
      { es: "¿Qué demonios haces aquí?", en: "What the devil are you doing here?" },
    ],
    introducesVocab: [],
  },

  "c1-exclamatives": {
    body: `# Exclamatives at C1: surprise, quantity, manner

## ¡Quién iba a pensar...! — the surprise formula

*Quién + iba a / podría + infinitive* = "who would have thought":

- *¡**Quién iba a pensar** que Ana se iba a divorciar!*
- *¡**Quién pudiera** estar allí!* — if only one could be there (wish flavor).

## ¡Qué de...! ¡Cuánta...! — quantity outbursts

- *¡**Qué de** niños!* — what a lot of kids!
- *¡**Cuánta** gente!* — so many people!

## ¡Cómo + verbo! — the manner outburst

*¡**Cómo come**!* — how he eats! (context and tone decide praise or complaint: *¡Cómo canta!... preciosa* vs *...desafinado*).

## ¡Vaya...! — the all-purpose exclaimer

*¡**Vaya** casa!* — what a house! *¡Vaya día!* — what a day! *Vaya* sticks before the noun and means "some...!" — admiration or disgust, tone decides.`,
    examples: [
      { es: "¡Quién iba a pensar eso!", en: "Who'd have thought it!" },
      { es: "¡Qué de niños!", en: "What a lot of children!" },
      { es: "¡Vaya casa!", en: "What a house!" },
    ],
    introducesVocab: [],
  },

  "c1-mente-adverbs": {
    body: `# -mente at C1: stacking and shading

## The formation you own — plus the tilde rule

Feminine adjective + *mente*, keeping any written accent: *fácil → fácil**mente***, *clara → clara**mente***, *instintivamente, evidentemente*.

## Stacked adverbs: only the last one dresses up

Two -mente adverbs in a row share the tail: *Habla **lenta y claramente**.* — slowly and clearly (not ~lentamente y claramente). One of Spanish's tidier rules.

## Beyond manner: degree

-mente also scales adjectives and participles: ***locamente** enamorados* — madly in love, ***cuidadosamente** tallada* — carefully carved, ***profundamente** interesado*.

## The C1 ear-skill

English often prefers a different shape — *claramente que no* = "clearly, no"; *evidentemente* = "obviously". These sentence-adverbs open and frame whole statements rather than describing one verb.`,
    examples: [
      { es: "Me lo dijo claramente.", en: "He told me clearly." },
      { es: "Están locamente enamorados.", en: "They're madly in love." },
      { es: "Habla lenta y claramente.", en: "He speaks slowly and clearly." },
    ],
    introducesVocab: [],
  },

  "c1-imperative-values": {
    body: `# The Imperative at C1: us and interjections

## Nosotros commands — let's...

The first-person plural imperative **is the nosotros subjunctive**:

- ***Pensemos**, no **nos precipitemos**.* — let's think, let's not rush.
- *Divirtámonos ahora que podemos.* — irregulars ride along (*durmamos*).

In Latin America, *vamos a + infinitive* replaces most of these; in Spain *pensemos* sounds formal-but-normal.

## Mira / Oye / Mire — the attention getters

*Mira, creo que tienes razón.* — look, I think you're right. Also irony with a raised eyebrow: *Mira tú, el gran experto.*

## The interjection set

- *¡**Anda**!* — surprise/protest: *¡Anda, pero si estás aquí!* · softener for favors: *Déjame diez euros, **anda**.*
- *¡**Venga**!* — encouragement: *¡Venga, vamos!*
- *¡**Vaya**!* — annoyance/admiration: *¡Vaya! Ahora no encuentro las gafas.*
- *¡**Fíjate**!* — pay attention to this: *¡Fíjate lo que te digo!*
- *¡**Toma**!* · *¡**Dale**!* — here you go / go on, do it.

These little imperatives carry half of conversational warmth — pure vocabulary, no grammar decisions.`,
    examples: [
      { es: "Pensemos, no nos precipitemos.", en: "Let's think, let's not rush." },
      { es: "Mira, creo que tienes razón.", en: "Look, I think you're right." },
      { es: "¡Venga, vamos!", en: "Come on, let's go!" },
    ],
    introducesVocab: [],
  },

  "c1-infinitive-compound": {
    body: `# The Infinitive at C1: as noun, and compounded

## The infinitive is the idea of the verb

*Hablar, ser, nadar* — any person, any time, decided by context:

- *¿Cuál es tu sueño? —**Ser** feliz.* — to be happy.
- *Es peor **no querer** que **no saber**.* — not wanting is worse than not knowing (negation rides in front).

## The compound infinitive: haber + participle

An action **completed before** the main verb's time:

- ***No haber estudiado** fue un error.* — not having studied was the mistake.
- *Eso te pasa **por haber querido** engañarme.* — that's what you get for having tried to trick me.
- *No se debe cantar victoria **hasta no haber ganado**.*

English splits these into "not having studied / for having tried" — Spanish keeps one invariable form. The compound infinitive is C1 machinery precisely because it packs a whole past clause into two words.`,
    examples: [
      { es: "Es peor no querer que no saber.", en: "Not wanting is worse than not knowing." },
      { es: "No haber estudiado fue un error.", en: "Not having studied was a mistake." },
      { es: "Ser feliz es mi sueño.", en: "Being happy is my dream." },
    ],
    introducesVocab: [],
  },

  "c1-infinitive-constructions": {
    body: `# Infinitive Constructions: the C1 set

## The gustar family, formal register

*Nos **complace** invitarlos.* — we are pleased to invite you. *Me **encanta** viajar en barco. Me **interesa** saber más.* — same person, infinitive; different person, que + subjunctive, always.

## Merecer — earn it

*Merecieron **ganar**.* — they deserved to win (same subject). *Mereces **que te den** un premio.* — different subject, subjunctive.

## Creo + infinitive — the neutral middle

Reporting verbs (creer, decir, imaginar, recordar...) accept three shapes:

- *Creo **tener** razón.* — I believe myself to be right.
- *Creo **que tengo** razón.* — asserted → indicative.
- *No creo **que tenga** razón.* — denied → subjunctive.

The infinitive form sounds slightly more formal/cool; the mood rule underneath never changes.

## Tener que — the same obligation, past included

*Tuve que ir.* · *Tenía que quedarme hasta las diez.* — the obligation node's expressions, conjugated through time.`,
    examples: [
      { es: "Nos complace invitarlos.", en: "We are pleased to invite you." },
      { es: "Merecieron ganar.", en: "They deserved to win." },
      { es: "Creo tener razón.", en: "I think I'm right." },
    ],
    introducesVocab: [],
  },

  "c1-infinitive-prepositions": {
    body: `# Infinitive + Preposition: the glue at C1

## Prepositions take the bare infinitive

- *Lo hice **sin querer**.* — I did it without meaning to.
- *Eso te pasa **por no querer** ayudarme.* — that's what you get for not wanting to help.
- *Conocí a Eva **antes de casarse** ella.* — before SHE married (the infinitive takes its own subject).

## Verb + preposition + infinitive

The glue pairs from the verb-prepositions node, now at full strength:

- *Se niega **a obedecer**.* — refuses to obey. · *Begoña se ha ofrecido **a ayudar**.*
- *Me canso **de explicártelo**.* · *Acostúmbrate **a estudiar** solo.*

## Special meanings — the verb changes when the infinitive arrives

- ***romper a** + inf* = burst out: *Rompió a llorar.* — she burst out crying.
- ***llegar a** + inf* = manage to (surprisingly): *Llegué a tomarle cariño.* — I even grew fond of him.
- ***ponerse a / echar a** + inf* = start: *Se puso a trabajar.* — you own these from the infinitive-uses node.`,
    examples: [
      { es: "Lo he hecho sin querer.", en: "I did it without meaning to." },
      { es: "Se niega a obedecer.", en: "He refuses to obey." },
      { es: "Se puso a trabajar.", en: "He got down to work." },
    ],
    introducesVocab: [],
  },

  "c1-participle-values": {
    body: `# The Participle at C1: agreement everywhere

## As adjective — agrees, as always

*¿Sorprendida?* — were you surprised (a woman says sorprendida)? · *¡**Siempre cansado**!* · *Mira los platos: todos **rotos**.*

## With ser — the true passive

*La muralla árabe **fue destruida**.* — was destroyed (agrees with the subject). The agent may or may not appear; the participle copies the noun either way.

## With tener — agreeing with the OBJECT

A C1 speciality: *Tengo **ahorrados** mil euros.* — I have a thousand euros saved. The participle agrees with what's possessed, and *tener* keeps the result on the shelf:

- *Tengo las manos **manchadas**.* — my hands are (all) stained.
- *Lleva las Barbas **peinadas**.* — his beard is combed (and it shows).

## With estar — the state you own

*Está cerrado / agotada / roto* — same forms, state reading. Three auxiliaries, three behaviors: **haber** frozen, **ser** agreeing-passive, **tener/estar** agreeing-state.`,
    examples: [
      { es: "La casa fue destruida.", en: "The house was destroyed." },
      { es: "Llega agotada.", en: "She arrives exhausted." },
      { es: "¡Siempre cansado!", en: "Always tired!" },
    ],
    introducesVocab: [],
  },

  "c1-gerund-values": {
    body: `# The Gerund at C1: answers, compounds, circumstances

## The one-word answer

*¿Qué haces? —**Estudiando** un poco.* — What are you doing? Studying. The gerund answers without a verb form in sight.

## With estar through time

- Present: *Están despidiendo a mucha gente.* — happening now / temporary.
- Imperfect — the surrounding circumstance of a past event: *Cuando Tomás enfermó, **estábamos trabajando** en Madrid.*
- Perfect: *He **estado limpiando**.* — I've been cleaning (and I'm visibly done/tired).
- *Iba **conduciendo**.* — he was driving along (scene, not event).

## The compound gerund: habiendo + participle

An earlier action packed into an adverbial: ***Habiendo estudiado** mucho, aprobó.* — having studied a lot, he passed. Formal register; you'll meet it in writing more than speech.

## The use you already distrust

*Quieren hacerse ricos **comprando y vendiendo** casas.* — by buying and selling. The gerund as MEANS — the one noun-like use it never gets (~viendo es creer stays wrong).`,
    examples: [
      { es: "¿Qué haces? —Estudiando.", en: "What are you doing? —Studying." },
      { es: "He estado limpiando.", en: "I've been cleaning." },
      { es: "Iba conduciendo.", en: "He was driving along." },
    ],
    introducesVocab: [],
  },

  "c1-relatives-advanced": {
    body: `# Relatives at C1: defining, commenting, lo que

## Restrictive — the clause defines

*Un prestidigitador es una persona **que hace trucos** con las manos.* — the clause IS the definition; remove it and the noun stops pointing at anything. No commas, ever.

*Compro la fruta **que está buena**.* — I buy the fruit that's good (not the other fruit).

## Explicative — the clause comments

Commas mark it: *Mi madre, **que vive** en California, habla español.* You already own the contrast — at C1, notice how often explicatives carry judgments: *Julián, **que es más joven** que yo, quiere jubilarse.*

## lo que — the neuter relative

No noun behind it — the whole preceding idea becomes the antecedent:

- *Hago **lo que quiero**.* — I do what I want.
- *No entiendo **lo que dices**.*
- *Lo que me molesta es el ruido.* — what bothers me is the noise.

*lo que* vs *que*: *Digo **lo que** pienso* (the things that) vs *Digo **que** sí* (that-clause). The neuter article turns a clause into a thing.`,
    examples: [
      { es: "Un prestidigitador es una persona que hace trucos.", en: "A magician is a person who does tricks." },
      { es: "Hago lo que quiero.", en: "I do what I want." },
      { es: "Compro la fruta que está buena.", en: "I buy the fruit that looks good." },
    ],
    introducesVocab: [],
  },

  "c1-time-clauses": {
    body: `# Time Clauses at C1: antes de que, en cuanto

## antes de / después de — with infinitive or clause

Same subject → infinitive: *Voy al gimnasio **antes de desayunar**.* Different subject → **que + subjunctive** if not yet real: *Te lo digo **antes de que me lo preguntes**.*

## en cuanto — as soon as

Future/unrealized → subjunctive: ***En cuanto llegue**, comemos.* Habitual/past → indicative or imperfect: ***En cuanto oye** el timbre, abre.*

## The full family

| connector | mood when unrealized |
|---|---|
| cuando, en cuanto | subjunctive |
| antes de que | subjunctive (always ahead of reality) |
| después de que | subjunctive (future) / indicative (past) |
| hasta que | subjunctive (future) / indicative (past) |

The unrealized-future rule from the time-clauses node, now covering the whole family.`,
    examples: [
      { es: "Voy al gimnasio antes de desayunar.", en: "I go to the gym before breakfast." },
      { es: "Te lo digo antes de que me lo preguntes.", en: "I'm telling you before you ask." },
      { es: "En cuanto llegue, comemos.", en: "As soon as I arrive, we'll eat." },
    ],
    introducesVocab: [],
  },

  "c1-place-manner-clauses": {
    body: `# Place and Manner Clauses: donde, como

## donde as a clause head

Not just the relative — *donde* introduces full place clauses, with prepositions gluing on:

- *Aparca **donde no haya** una señal.* — park wherever there's no sign (indeterminate → subjunctive, the same rule as *alguien que hable*).
- ***De donde** hemos dejado el coche.* — from where we left it. *Por donde, hasta donde, adonde* — departure, route, destination.

## como — "the way that"

* cocina **como cocinaba** su madre.* — she cooks the way her mother used to (manner → indicative when it's a real comparison).

## The como fork, assembled

- cause: *Como está cansado, no sale.* (since)
- manner: *Lo hace **como** quiere.* (the way)
- same word, different job — the clause's verb and position disambiguate.`,
    examples: [
      { es: "Puedes sentarte donde quieras.", en: "You can sit wherever you like." },
      { es: "De donde hemos dejado el coche.", en: "From where we left the car." },
      { es: "Cocina como cocinaba su madre.", en: "She cooks the way her mother used to." },
    ],
    introducesVocab: [],
  },

  "c1-cause-clauses": {
    body: `# Cause Clauses at C1: porque and its formal cousins

## The indicative set

Causes are stated as facts — **always indicative**:

- *Te perdono **porque** me caes simpático.*
- ***Ya que** / **puesto que** trabajas aquí, ayúdanos.* — formal "given that".
- ***Gracias a que** trabajan todos, no tienen problemas.* — thanks to the fact that.

## Es que... — the spoken excuse

*—¿Por qué no vienes? —**Es que** no me gusta.* — "it's just that I don't like it." The most conversational cause of all: *es que* + the real reason, defensive flavor included.

## The por/para compass holds

*por* = the reason behind (*lo hice **por** amor*); *porque* = the clause spelling of that same reason. Purpose stays **para/para que** — the fork node's rule survives every level.`,
    examples: [
      { es: "No salimos porque hace frío.", en: "We're not going out because it's cold." },
      { es: "Es que no me gusta.", en: "It's just that I don't like it." },
      { es: "No tienen problemas gracias a que trabajan.", en: "They have no problems thanks to their working." },
    ],
    introducesVocab: [],
  },

  "c1-consequence-clauses": {
    body: `# Consequence Clauses at C1: de ahí que, tanto... que

## The standalone result connectors

- ***Así que** cállate, por favor.* — so shut it (you own this).
- ***Por eso** estoy cansado.*
- ***De ahí que** regresara.* — hence he returned — formal, and it pulls the **subjunctive** (*de ahí que* + the earlier-past flavor).

## tanto/tan... que — the measured consequence

Quantity so extreme the result follows automatically:

- *Había **tanta** gente **que** no pudimos entrar.*
- *Es **tan** alto **que** toca el techo.*

## The register ladder

*así que* (spoken) → *por eso* (neutral) → *de ahí que + subj* (written, analytic). Same logic, three altitudes — choose by how dressed-up the sentence is.`,
    examples: [
      { es: "No tengo coche, así que voy en autobús.", en: "I don't have a car, so I go by bus." },
      { es: "Perdió el trabajo; de ahí que regresara.", en: "He lost his job, hence he returned." },
      { es: "Había tanta gente que no pudimos entrar.", en: "There were so many people that we couldn't get in." },
    ],
    introducesVocab: [],
  },

  "c1-purpose-clauses": {
    body: `# Purpose Clauses at C1: the full toolkit

## para + infinitive — with motion verbs too

*Vengo **a comprarme** un libro.* — purpose with *a* after verbs of movement (ir, venir, volver a...). Otherwise **para + infinitive** covers same-subject purpose: *Estudio **para trabajar** en California.*

## para que + subjunctive — different subjects

*Trabajo **para que estudien** mis hijos.* — I work so that my kids study (they study, I don't).

## The formal set — all infinitive, all same-subject

**con el fin de, con la intención de, con (la) idea de, con el propósito de, a fin de** + infinitive:

- *Hay que reducir gastos **con el fin de** salvar la empresa.*
- *Estudio **con la intención de** viajar.*

Same meaning as plain *para*, more dress. In speech, *para* wins nine times out of ten.`,
    examples: [
      { es: "Vengo a comprarme un libro.", en: "I've come to buy a book." },
      { es: "Estudio con la intención de viajar.", en: "I study with the intention of traveling." },
      { es: "Trabajo para que estudien mis hijos.", en: "I work so that my children study." },
    ],
    introducesVocab: [],
  },

  "c1-conditionals": {
    body: `# All Five Conditionals: the complete map

## 1. Real, present/future

*Si + present → future/present/imperative:* *Si **nieva**, **habrá** mucha agua.*

## 2. Unreal, present

*Si + imperfect subjunctive → conditional simple:* *Si **tuviera** dinero, **te invitaría**.*

## 3. Unreal, past

*Si + pluperfect subjunctive → compound conditional:* *Si **hubieras estudiado**, **habrías aprobado**.*

## 4. Mixed — the C2 flex

Different time zones in one sentence:

- *Si **hubieras trabajado** antes, ahora **no tendrías** problemas.* — past condition, present consequence.
- *Si **fuera** alto, **habría** jugado en la NBA.* — present condition, past consequence.

## 5. siempre que / a menos que

*Te lo presto, **siempre que** lo devuelvas.* — provided that (subjunctive). ***A menos que** llueva, vamos.* — unless (subjunctive).

One sentence to memorize the whole system: *Si **tuviera** dinero, **habría** viajado* — and its cousin *Si **hubiera** tenido dinero, **habría** viajado*. The condition decides the tense; the consequence follows.`,
    examples: [
      { es: "Si nieva, habrá mucha agua.", en: "If it snows, there'll be a lot of water." },
      { es: "Si tuviera dinero, te invitaría.", en: "If I had money, I'd invite you." },
      { es: "Si hubieras trabajado antes, ahora no tendrías problemas.", en: "If you had worked earlier, you wouldn't have problems now." },
    ],
    introducesVocab: [],
  },

  "c1-concession-clauses": {
    body: `# Concession at C1: aunque, a pesar de, digas lo que digas

## aunque — the two-mood rule you own

Fact → indicative: *Aunque **trabajan** mucho, ganan poco.* Hypothetical → subjunctive: *Aunque **llueva**, iremos.*

## a pesar de — the noun/infinitive shape

*A pesar del calor, salimos.* — despite the cold. *A pesar de **no estar** de acuerdo, firmaron.* — the obstacle as a noun or infinitive, no mood to choose.

## por + adjective + que + subjunctive — however...

***Por** fuerte **que parezca**, no es imposible.* — however strong it may seem. The adjective between *por* and *que* makes the concession measurable.

## digas lo que digas — the double subjunctive

The C2 flourish: repeat the verb, concede everything: ***Digas lo que digas**, no cambio.* — say what you will. *Vengas o no vengas, empezamos.* — whether you come or not. Formulaic, punchy, everywhere in argument.`,
    examples: [
      { es: "Aunque no están de acuerdo, son buenos amigos.", en: "Although they don't agree, they're good friends." },
      { es: "A pesar del frío, salimos.", en: "Despite the cold, we went out." },
      { es: "Digas lo que digas, no cambio.", en: "Say what you will, I'm not changing." },
    ],
    introducesVocab: ["aunque"],
  },

  "c1-comparative-clauses": {
    body: `# Comparatives at C1: within one person, and against expectations

## más guapo que inteligente — two qualities, one person

*Es **más guapo que inteligente**.* — handsome rather than smart (he's both; the comparison ranks them). No *más... más* — the first adjective takes the comparative, the second stays bare.

## menos de lo que creía — compared to a clause

When the second term is a whole idea, use **de lo que** + verb:

- *Gano **menos de lo que creía**.* — I earn less than I thought.
- *Hay **menos gente de lo que** pensaba.*
- *Es **más difícil de lo que** parece.*

## tan... como with clauses

*Es **tan** testaruda **como** su madre.* — and with articles when the comparison picks out a type: *No es **el/la** que era.* — she's not the woman she used to be.

The adjective-comparison node's compass — más/menos + que, tan + como — now points at whole clauses.`,
    examples: [
      { es: "Es más guapo que inteligente.", en: "He's more handsome than smart." },
      { es: "Gano menos de lo que creía.", en: "I earn less than I thought." },
      { es: "Hay menos gente de lo que pensaba.", en: "There are fewer people than I thought." },
    ],
    introducesVocab: [],
  },

  "c1-reported-speech": {
    body: `# Reported Speech at C1: the full system

## Statements: dice que / dijo que + backshift

Same-time reporting keeps the tense: *Dice que **llegará** tarde.* Past reporting pushes it back one: *Dijo que **llegaría** tarde.* — future becomes conditional, present becomes imperfect, preterite becomes imperfect subjunctive. The ladder you own from the reported-speech node, now exercised everywhere.

## Questions: interrogatives keep their word order

*—¿Dónde vives?* → *Me preguntó **dónde vivía**.* — no que, no inversion; the question word stays and the verb backshifts.

- *Me han preguntado **en qué países he trabajado**.* — perfect stays perfect under present reporting.

## Orders and requests: subjunctive through decir/pedir

- *Ha dicho **que recoja**.* — he said to pick it up (present reporting → present subjunctive).
- *Os dije **que recogierais**.* — past reporting → imperfect subjunctive.

## The C1 skill: backshift on reflex

Direct → indirect is now mechanical: tense down one, person pronouns adjusted, mood by the reporting verb. Reading novels in Spanish is mostly this reflex at speed.`,
    examples: [
      { es: "Dice que llegará tarde.", en: "He says he'll be late." },
      { es: "Dijo que llegaría tarde.", en: "He said he would be late." },
      { es: "Me preguntó dónde vivía.", en: "She asked me where I lived." },
    ],
    introducesVocab: [],
  },
};
