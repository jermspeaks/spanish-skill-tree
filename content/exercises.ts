/**
 * Authored exercises per concept, keyed by concept id from content/graph.ts.
 *
 * Each family tests ONE scenario of the lesson (its `scenario` names it).
 * The base item runs in the lesson's practice; when missed, a variation —
 * the same scenario on a fresh sentence — comes back in mistake practice.
 * Prompts must NOT copy the lesson's example sentences (validated in
 * buildBundle); every usage pattern the lesson teaches should have a family.
 *
 * fill: Spanish sentence with ___, answer = the missing word/form.
 * translate: English sentence, answer = the full Spanish.
 */
import type { ExerciseFamily } from "../src/shared/content";

export const exercises: Record<string, ExerciseFamily[]> = {
  "pronunciation-stress": [
    {
      id: "accent-override",
      scenario: "words whose stress breaks the rules carry a written accent",
      kind: "fill",
      base: { prompt: "El ___ trabaja en el hospital. (doctor)", answer: "médico", en: "The doctor works at the hospital.", hint: "mé-di-co stresses the antepenultimate syllable — a rule breaker, so the tilde marks it." },
      variations: [
        { prompt: "Mi hermana estudia ___. (English)", answer: "inglés", en: "My sister studies English." },
        { prompt: "El ___ es azul. (pencil)", answer: "lápiz", en: "The pencil is blue." },
      ],
    },
    {
      id: "accent-override-2",
      scenario: "accent placement on esdrújula and aguda words",
      kind: "fill",
      base: { prompt: "Hay un ___ grande en la escuela. (tree)", answer: "árbol", en: "There's a big tree at the school." },
      variations: [
        { prompt: "El ___ es el mejor día de la semana. (Saturday)", answer: "sábado", en: "Saturday is the best day of the week." },
      ],
    },
  ],

  "cognates-gender": [
    {
      id: "cion-feminine",
      scenario: "-ción / -dad / -ía nouns are feminine",
      kind: "fill",
      base: { prompt: "___ información es importante.", answer: "La", en: "The information is important.", hint: "-ción words are feminine: la información, la educación." },
      variations: [
        { prompt: "___ universidad es grande.", answer: "La", en: "The university is big." },
        { prompt: "___ ciudad es bonita.", answer: "La", en: "The city is pretty." },
      ],
    },
    {
      id: "greek-masculine",
      scenario: "Greek -ma/-ta endings are masculine (el problema, el idioma)",
      kind: "fill",
      base: { prompt: "___ problema es el sistema.", answer: "El", en: "The problem is the system.", hint: "Nouns from Greek -ma are masculine despite the -a: el problema, el idioma, el sistema." },
      variations: [
        { prompt: "___ idioma es difícil.", answer: "El", en: "The language is difficult." },
      ],
    },
    {
      id: "translate-familia",
      scenario: "cognate nouns in a simple sentence",
      kind: "translate",
      base: { prompt: "My family is very important.", answer: "Mi familia es muy importante." },
      variations: [
        { prompt: "The information is in the hospital.", answer: "La información está en el hospital." },
      ],
    },
  ],

  "articles-agreement": [
    {
      id: "definite-el-la",
      scenario: "definite articles el/la by gender",
      kind: "fill",
      base: { prompt: "___ gato es negro y ___ perro es blanco.", answer: "El, el", en: "The cat is black and the dog is white.", accept: ["el, el"], hint: "el for masculine, la for feminine — the article copies the noun." },
      variations: [
        { prompt: "___ casa es pequeña y ___ coche es grande.", answer: "La, el", accept: ["la, el"], en: "The house is small and the car is big." },
      ],
    },
    {
      id: "definite-plural",
      scenario: "plural definite articles los/las",
      kind: "fill",
      base: { prompt: "___ mesas son pequeñas.", answer: "Las", en: "The tables are small.", hint: "Plural: los libros, las mesas." },
      variations: [
        { prompt: "___ libros son buenos.", answer: "Los", en: "The books are good." },
      ],
    },
    {
      id: "el-agua",
      scenario: "el before stressed a- feminine nouns (el agua, las aguas)",
      kind: "fill",
      base: { prompt: "___ agua está fría.", answer: "El", en: "The water is cold.", hint: "Stressed a- takes el in the singular even though the noun is feminine — but las aguas in the plural." },
      variations: [
        { prompt: "___ agua de la ciudad es buena.", answer: "El", en: "The city's water is good." },
      ],
    },
    {
      id: "agreement-np",
      scenario: "article + noun + adjective all agree",
      kind: "translate",
      base: { prompt: "The black cats are big.", answer: "Los gatos negros son grandes." },
      variations: [
        { prompt: "The white house is small.", answer: "La casa blanca es pequeña." },
      ],
    },
  ],

  "subject-pronouns-ser": [
    {
      id: "ser-forms",
      scenario: "ser conjugation soy/eres/es/son",
      kind: "fill",
      base: { prompt: "Yo ___ estudiante.", answer: "soy", hint: "ser: soy, eres, es, somos, sois, son." },
      variations: [
        { prompt: "Ella ___ mi hermana.", answer: "es", en: "She is my sister." },
        { prompt: "Ellos ___ de California.", answer: "son", en: "They are from California." },
      ],
    },
    {
      id: "ser-nosotros",
      scenario: "nosotros form of ser",
      kind: "fill",
      base: { prompt: "Nosotros ___ una familia grande.", answer: "somos", en: "We are a big family." },
      variations: [
        { prompt: "Vosotros ___ estudiantes. (Spain, informal)", answer: "sois", en: "You all are students." },
      ],
    },
    {
      id: "usted-ser",
      scenario: "usted takes the third-person form",
      kind: "translate",
      base: { prompt: "You (formal) are very kind.", answer: "Usted es muy amable.", accept: ["Es usted muy amable."], hint: "usted rides the third person: usted es." },
      variations: [
        { prompt: "You (formal) are a doctor.", answer: "Usted es doctor.", accept: ["Es usted doctor.", "Usted es un doctor."] },
      ],
    },
    {
      id: "ser-origin",
      scenario: "ser for origin (soy de…)",
      kind: "translate",
      base: { prompt: "I'm from California and I'm a student.", answer: "Soy de California y soy estudiante." },
      variations: [
        { prompt: "She is my sister and she is very kind.", answer: "Ella es mi hermana y es muy amable." },
      ],
    },
  ],

  "estar-vs-ser": [
    {
      id: "estar-condition",
      scenario: "estar for conditions right now",
      kind: "fill",
      base: { prompt: "La sopa ___ fría.", answer: "está", en: "The soup is cold (right now).", hint: "Condition right now → estar. Essence → ser. Estoy, estás, está…" },
      variations: [
        { prompt: "El café ___ caliente.", answer: "está", en: "The coffee is hot (right now)." },
      ],
    },
    {
      id: "ser-essence",
      scenario: "ser for essence and identity",
      kind: "fill",
      base: { prompt: "Mi padre ___ profesor.", answer: "es", en: "My father is a teacher (that's what he is).", hint: "Occupation is a permanent property — ser." },
      variations: [
        { prompt: "La sopa ___ de tomate.", answer: "es", en: "The soup is tomato soup (essence)." },
      ],
    },
    {
      id: "estar-location",
      scenario: "estar for location — even permanent",
      kind: "fill",
      base: { prompt: "El gato ___ en la mesa.", answer: "está", en: "The cat is on the table.", hint: "Where things sit → estar, even if it never moves." },
      variations: [
        { prompt: "Mi casa ___ en la ciudad.", answer: "está", en: "My house is in the city." },
      ],
    },
    {
      id: "ser-event-location",
      scenario: "ser for where an event happens",
      kind: "fill",
      base: { prompt: "La fiesta ___ en mi casa.", answer: "es", en: "The party is at my house (where it happens).", hint: "Events are ser even for location: la fiesta ES en mi casa; where the house SITS is mi casa ESTÁ en la ciudad." },
      variations: [
        { prompt: "El concierto ___ en el hotel.", answer: "es", en: "The concert is at the hotel." },
      ],
    },
    {
      id: "estar-emotion",
      scenario: "estar for emotions right now",
      kind: "fill",
      base: { prompt: "Yo ___ feliz hoy.", answer: "estoy", en: "I'm happy today (right now).", hint: "Soy feliz = a happy person by nature; estoy feliz = happy right now." },
      variations: [
        { prompt: "Hoy ___ cansado.", answer: "estoy", en: "Today I'm tired." },
      ],
    },
    {
      id: "translate-estar",
      scenario: "choosing the fork inside a translation",
      kind: "translate",
      base: { prompt: "We are at home.", answer: "Estamos en casa.", hint: "Location → estar: estamos." },
      variations: [
        { prompt: "The cat is on the table and the dog is here.", answer: "El gato está en la mesa y el perro está aquí." },
      ],
    },
  ],

  "basic-power-verbs": [
    {
      id: "tener-age",
      scenario: "tener for age (tengo … años)",
      kind: "fill",
      base: { prompt: "Yo ___ treinta años.", answer: "tengo", hint: "Age is tener: tengo treinta años — never soy." },
      variations: [
        { prompt: "Mi hermano ___ veinte años.", answer: "tiene", en: "My brother is twenty." },
      ],
    },
    {
      id: "tener-que",
      scenario: "tener que + infinitive = obligation",
      kind: "fill",
      base: { prompt: "Tengo ___ trabajar hoy.", answer: "que", en: "I have to work today.", hint: "tener QUE + infinitive = must do it." },
      variations: [
        { prompt: "Ella tiene ___ estudiar esta noche.", answer: "que", en: "She has to study tonight." },
      ],
    },
    {
      id: "poder-infinitive",
      scenario: "poder + infinitive = can",
      kind: "fill",
      base: { prompt: "No ___ ir hoy. (I can't)", answer: "puedo", hint: "poder: puedo, puedes, puede — o→ue in the boot." },
      variations: [
        { prompt: "¿___ comer ahora? (can I)", answer: "Puedo", en: "Can I eat now?" },
      ],
    },
    {
      id: "querer-infinitive",
      scenario: "querer + infinitive = want to",
      kind: "fill",
      base: { prompt: "___ comer ahora. (I want to)", answer: "Quiero", hint: "querer: quiero, quieres, quiere — e→ie in the boot." },
      variations: [
        { prompt: "¿___ ir al cine? (do you want to)", answer: "Quieres", en: "Do you want to go to the cinema?" },
      ],
    },
    {
      id: "translate-power",
      scenario: "power verbs in a real sentence",
      kind: "translate",
      base: { prompt: "She has to work tomorrow.", answer: "Tiene que trabajar mañana." },
      variations: [
        { prompt: "We can't go to the restaurant.", answer: "No podemos ir al restaurante." },
      ],
    },
  ],

  "noun-gender-basics": [
    {
      id: "people-pairs",
      scenario: "person pairs switch -o/-a (profesor/profesora, doctor/doctora)",
      kind: "translate",
      base: { prompt: "My mother is a doctor.", answer: "Mi madre es doctora.", accept: ["Mi madre es doctora."], hint: "Person pairs: el doctor → la doctora; el profesor → la profesora." },
      variations: [
        { prompt: "My father is a teacher.", answer: "Mi padre es profesor." },
      ],
    },
    {
      id: "exceptions-a-masculine",
      scenario: "el día, el mapa, el problema — masculine despite -a",
      kind: "fill",
      base: { prompt: "___ día es el sábado.", answer: "El", en: "The day is Saturday.", hint: "el día, el mapa, el problema, el idioma — masculine -a nouns to memorize as chunks." },
      variations: [
        { prompt: "___ mapa es bueno.", answer: "El", en: "The map is good." },
      ],
    },
    {
      id: "exceptions-o-feminine",
      scenario: "la mano, la foto, la moto, la radio — feminine despite -o",
      kind: "fill",
      base: { prompt: "___ mano duele.", answer: "La", en: "The hand hurts.", hint: "la mano, la foto, la moto, la radio — feminine -o nouns." },
      variations: [
        { prompt: "___ foto es pequeña.", answer: "La", en: "The photo is small." },
      ],
    },
    {
      id: "cion-dad-feminine",
      scenario: "-ción/-sión/-dad nouns are feminine",
      kind: "fill",
      base: { prompt: "___ canción es bonita.", answer: "La", en: "The song is pretty.", hint: "-ción/-sión/-dad are feminine: la canción, la ciudad, la universidad." },
      variations: [
        { prompt: "___ universidad está en la ciudad.", answer: "La", en: "The university is in the city." },
      ],
    },
    {
      id: "translate-family",
      scenario: "family nouns in a sentence",
      kind: "translate",
      base: { prompt: "My mother works here and my father works in the city.", answer: "Mi madre trabaja aquí y mi padre trabaja en la ciudad." },
      variations: [
        { prompt: "My sister's daughter is little.", answer: "La hija de mi hermana es pequeña." },
      ],
    },
  ],

  "indefinite-article": [
    {
      id: "un-una",
      scenario: "un/una by gender",
      kind: "fill",
      base: { prompt: "Es ___ reloj y son ___ sillas.", answer: "un, unas", en: "It's a clock and they're some chairs.", hint: "un libro, una casa, unos libros, unas casas." },
      variations: [
        { prompt: "Hay ___ lápiz y ___ flor en la mesa.", answer: "un, una", accept: ["un, una"], en: "There's a pencil and a flower on the table." },
      ],
    },
    {
      id: "unos-unas",
      scenario: "unos/unas = some",
      kind: "fill",
      base: { prompt: "Hay ___ cajas en el coche.", answer: "unas", en: "There are some boxes in the car.", hint: "unos/unas = some, a few." },
      variations: [
        { prompt: "Hay ___ libros en la casa.", answer: "unos", en: "There are some books in the house." },
      ],
    },
    {
      id: "un-aguila",
      scenario: "un before stressed a- feminine nouns",
      kind: "fill",
      base: { prompt: "Hay ___ águila en el árbol.", answer: "un", en: "There's an eagle in the tree.", hint: "Stressed a- takes un in the singular (un águila), unas in the plural." },
      variations: [
        { prompt: "Necesito ___ lápiz y ___ agua.", answer: "un, un", accept: ["un, un"], en: "I need a pencil and some water." },
      ],
    },
    {
      id: "translate-indefinite",
      scenario: "identifying with un/una",
      kind: "translate",
      base: { prompt: "There are some chairs in the house.", answer: "Hay unas sillas en la casa." },
      variations: [
        { prompt: "It's a clock.", answer: "Es un reloj." },
      ],
    },
  ],

  "adjectives-agreement": [
    {
      id: "agreement-gender",
      scenario: "adjective matches the noun's gender",
      kind: "fill",
      base: { prompt: "La casa es ___. (white)", answer: "blanca", hint: "-o adjectives: blanco → blanca, blanca → blancas." },
      variations: [
        { prompt: "El coche es ___. (white)", answer: "blanco", en: "The car is white." },
        { prompt: "Los gatos son ___. (black)", answer: "negros", en: "The cats are black." },
      ],
    },
    {
      id: "agreement-plural",
      scenario: "adjective pluralizes with its noun",
      kind: "fill",
      base: { prompt: "Las casas son ___. (small)", answer: "pequeñas", hint: "Match gender AND number: la casa pequeña → las casas pequeñas." },
      variations: [
        { prompt: "Los perros son ___. (big)", answer: "grandes", en: "The dogs are big." },
      ],
    },
    {
      id: "mixed-group",
      scenario: "a mixed group takes masculine plural",
      kind: "fill",
      base: { prompt: "Antonio y Marta son ___. (tall)", answer: "altos", en: "Antonio and Marta are tall.", hint: "Mixed group (one man + one woman) → masculine plural." },
      variations: [
        { prompt: "Susana y Elena son muy ___. (hardworking)", answer: "trabajadoras", en: "Susana and Elena are very hardworking.", accept: ["trabajadoras"] },
      ],
    },
    {
      id: "e-invariable",
      scenario: "-e and consonant adjectives keep one form, add -es for plural",
      kind: "fill",
      base: { prompt: "El coche es ___. (blue)", answer: "azul", hint: "-e adjectives don't change for gender: inteligente, azul — plural adds -s: azules." },
      variations: [
        { prompt: "Las casas son ___. (blue)", answer: "azules", en: "The houses are blue." },
      ],
    },
    {
      id: "spelling-bites",
      scenario: "z→c and add -es (feliz → felices)",
      kind: "fill",
      base: { prompt: "Los estudiantes son ___. (happy)", answer: "felices", hint: "feliz → felices (z→c); joven → jóvenes." },
      variations: [
        { prompt: "Mis abuelos son ___. (old → viejos)", answer: "viejos", en: "My grandparents are old." },
      ],
    },
    {
      id: "translate-agreement",
      scenario: "agreement inside a full sentence",
      kind: "translate",
      base: { prompt: "My brother is intelligent and young.", answer: "Mi hermano es inteligente y joven." },
      variations: [
        { prompt: "The small house is blue.", answer: "La casa pequeña es azul." },
      ],
    },
  ],

  "comparative-adjectives": [
    {
      id: "mas-que",
      scenario: "más + adjective + que — adjective agrees",
      kind: "fill",
      base: { prompt: "Una jirafa es más ___ que un oso. (tall)", answer: "alta", hint: "más/menos + adjective + que; the adjective agrees with its noun." },
      variations: [
        { prompt: "Mis libros son más ___. (expensive)", answer: "caros", en: "My books are more expensive." },
      ],
    },
    {
      id: "irregulars",
      scenario: "mejor/peor/mayor/menor — no más",
      kind: "fill",
      base: { prompt: "Este café es ___ que el otro. (better)", answer: "mejor", hint: "From bueno/malo/viejo/joven: mejor, peor, mayor, menor — never más bueno." },
      variations: [
        { prompt: "Mi hermana es ___ que yo. (older)", answer: "mayor", en: "My sister is older than me." },
      ],
    },
    {
      id: "tan-como",
      scenario: "as … as = tan + adjective + como",
      kind: "fill",
      base: { prompt: "Soy ___ alto ___ mi hermano.", answer: "tan, como", accept: ["tan, como"], hint: "tan … como = as … as; igual de + adjective also works." },
      variations: [
        { prompt: "Mi casa es ___ pequeña ___ la tuya.", answer: "tan, como", accept: ["tan, como"], en: "My house is as small as yours." },
      ],
    },
    {
      id: "translate-comparative",
      scenario: "comparative in a full sentence",
      kind: "translate",
      base: { prompt: "My coffee is better than my sister's coffee.", answer: "Mi café es mejor que el café de mi hermana.", accept: ["Mi café es mejor que el de mi hermana."] },
      variations: [
        { prompt: "A bear is less tall than a giraffe.", answer: "Un oso es menos alto que una jirafa." },
      ],
    },
  ],

  "superlative-adjectives": [
    {
      id: "superlative-de",
      scenario: "el/la más + adjective + de (the group takes de)",
      kind: "fill",
      base: { prompt: "La escuela es la más grande ___ la ciudad.", answer: "de", en: "The school is the biggest in the city.", hint: "Superlative group takes DE; QUE is for two-way comparisons." },
      variations: [
        { prompt: "Es el más alto ___ la clase.", answer: "de", en: "He's the tallest in the class." },
      ],
    },
    {
      id: "superlative-irregular",
      scenario: "el mejor / la mejor without más",
      kind: "fill",
      base: { prompt: "Es el ___ restaurante de la ciudad. (best)", answer: "mejor", hint: "el/la mejor, el/la peor, el/la mayor, el/la menor." },
      variations: [
        { prompt: "Estas naranjas son ___ mejores de España.", answer: "las", en: "These oranges are the best in Spain." },
      ],
    },
    {
      id: "translate-superlative",
      scenario: "superlative in a full sentence",
      kind: "translate",
      base: { prompt: "My house is the smallest in the street.", answer: "Mi casa es la más pequeña de la calle." },
      variations: [
        { prompt: "I'm the youngest in my family.", answer: "Soy el menor de mi familia.", accept: ["Soy la menor de mi familia."] },
      ],
    },
  ],

  "hay-impersonal": [
    {
      id: "hay-un",
      scenario: "hay + un/una for singular existence",
      kind: "fill",
      base: { prompt: "___ un gato en la mesa.", answer: "Hay", hint: "hay never changes — there is / there are." },
      variations: [
        { prompt: "___ un vaso en la mesa.", answer: "Hay", en: "There's a glass on the table." },
      ],
    },
    {
      id: "hay-plural",
      scenario: "hay stays fixed with plurals and numbers",
      kind: "fill",
      base: { prompt: "En mi casa ___ dos relojes.", answer: "hay", en: "In my house there are two clocks.", hint: "hay for one, two, or two thousand — it never conjugates." },
      variations: [
        { prompt: "___ cinco alumnos en la clase.", answer: "Hay", en: "There are five students in the class." },
      ],
    },
    {
      id: "no-hay-ningun",
      scenario: "no hay + ningún/ninguna + singular",
      kind: "fill",
      base: { prompt: "No hay ___ hotel en esta calle.", answer: "ningún", en: "There's no hotel on this street.", hint: "No hay NINGÚN + singular (no hay árboles for plurals)." },
      variations: [
        { prompt: "No hay ___ problema.", answer: "ningún", en: "There's no problem." },
      ],
    },
    {
      id: "hay-uncountable",
      scenario: "hay with non-countables (hay pan, hay leche)",
      kind: "fill",
      base: { prompt: "___ pan, pero no hay leche.", answer: "Hay", en: "There's bread, but there's no milk." },
      variations: [
        { prompt: "¿___ leche en la nevera?", answer: "Hay", en: "Is there milk in the fridge?" },
      ],
    },
    {
      id: "hay-vs-estar",
      scenario: "hay (existence) vs estar (location of something specific)",
      kind: "translate",
      base: { prompt: "There are some books on the table.", answer: "Hay unos libros en la mesa.", hint: "hay = one of many, unidentified; el libro está en la mesa = your specific book." },
      variations: [
        { prompt: "The clock is on the table.", answer: "El reloj está en la mesa." },
      ],
    },
  ],

  "regular-present": [
    {
      id: "ar-endings",
      scenario: "-ar present: o, as, a, amos, áis, an",
      kind: "fill",
      base: { prompt: "Yo ___ (hablar) español con mi familia.", answer: "hablo", hint: "hablar: hablo, hablas, habla, hablamos, habláis, hablan." },
      variations: [
        { prompt: "Ella ___ (trabajar) en la escuela.", answer: "trabaja", en: "She works at the school." },
        { prompt: "Nosotros ___ (trabajar) mucho.", answer: "trabajamos", en: "We work a lot." },
      ],
    },
    {
      id: "er-endings",
      scenario: "-er present: o, es, e, emos, éis, en",
      kind: "fill",
      base: { prompt: "Yo ___ (comer) pan.", answer: "como", hint: "comer: como, comes, come, comemos, coméis, comen." },
      variations: [
        { prompt: "Nosotros ___ (beber) agua.", answer: "bebemos", en: "We drink water." },
        { prompt: "¿Tú ___ (beber) café?", answer: "bebes", en: "Do you drink coffee?" },
      ],
    },
    {
      id: "ir-endings",
      scenario: "-ir present: o, es, e, imos, ís, en",
      kind: "fill",
      base: { prompt: "Yo ___ (vivir) en la ciudad.", answer: "vivo", hint: "vivir: vivo, vives, vive, vivimos, vivís, viven." },
      variations: [
        { prompt: "Ellos ___ (vivir) aquí.", answer: "viven", en: "They live here." },
      ],
    },
    {
      id: "ver-irregular",
      scenario: "ver: veo, ves, ve…",
      kind: "fill",
      base: { prompt: "Yo ___ la televisión. (ver)", answer: "veo", hint: "ver is almost regular: veo, ves, ve, vemos, veis, ven." },
      variations: [
        { prompt: "Nosotros ___ la televisión.", answer: "vemos", en: "We watch TV." },
      ],
    },
    {
      id: "translate-present",
      scenario: "regular present in a full sentence",
      kind: "translate",
      base: { prompt: "We don't drink coffee.", answer: "No bebemos café.", hint: "Negation goes before the verb." },
      variations: [
        { prompt: "Do you live in this city?", answer: "¿Vives en esta ciudad?" },
      ],
    },
  ],

  "possessives": [
    {
      id: "short-forms",
      scenario: "mi/tu/su + noun — agrees with the thing, not the owner",
      kind: "fill",
      base: { prompt: "___ casa es blanca. (my)", answer: "Mi", hint: "Short forms go before the noun and agree with the THING possessed: mi casa, mis casas." },
      variations: [
        { prompt: "___ coche es negro. (your — tú)", answer: "Tu", en: "Your car is black." },
        { prompt: "___ escuela es pequeña. (his)", answer: "Su", en: "His school is small." },
      ],
    },
    {
      id: "nuestro-agreement",
      scenario: "nuestro/nuestra/nuestros/nuestras — the only one with full agreement",
      kind: "fill",
      base: { prompt: "___ coches son negros. (our)", answer: "Nuestros", hint: "nuestro behaves like an adjective: nuestro coche, nuestra casa, nuestros coches, nuestras casas." },
      variations: [
        { prompt: "___ casa es grande. (our)", answer: "Nuestra", en: "Our house is big." },
      ],
    },
    {
      id: "su-trap",
      scenario: "su/sus covers his, her, its, their, AND your (usted)",
      kind: "fill",
      base: { prompt: "Ella tiene un coche. ___ coche es negro.", answer: "Su", en: "She has a car. Her car is black.", hint: "su = his/her/its/their and your (usted) — context says who owns it." },
      variations: [
        { prompt: "Ellos tienen dos hijos. ___ hijos son altos.", answer: "Sus", en: "They have two children. Their children are tall." },
      ],
    },
    {
      id: "long-forms-mio",
      scenario: "mío/tuyo/suyo after ser — whose is it?",
      kind: "fill",
      base: { prompt: "El coche es ___. (mine)", answer: "mío", hint: "Long forms go AFTER ser and agree with the thing: el coche es mío, la casa es mía." },
      variations: [
        { prompt: "La casa es ___. (mine)", answer: "mía", en: "The house is mine." },
        { prompt: "El lápiz es ___. (yours — tú)", answer: "tuyo", en: "The pencil is yours." },
      ],
    },
    {
      id: "long-form-question",
      scenario: "¿Es tuyo…? — asking whose it is",
      kind: "translate",
      base: { prompt: "Is this dictionary yours?", answer: "¿Es tuyo este diccionario?", accept: ["¿Este diccionario es tuyo?"], hint: "Long form after ser: ¿es tuyo…? The thing (masc sing) → tuyo." },
      variations: [
        { prompt: "The book is mine and the pencil is yours.", answer: "El libro es mío y el lápiz es tuyo." },
      ],
    },
    {
      id: "body-parts-article",
      scenario: "body parts take el/la, not mi/tu (me duele la cabeza)",
      kind: "fill",
      base: { prompt: "Me duele ___ cabeza.", answer: "la", en: "My head hurts (literally: the head hurts me).", hint: "With body parts and personal items Spanish uses the article, not a possessive." },
      variations: [
        { prompt: "Ella se lava ___ manos.", answer: "las", en: "She washes her hands." },
      ],
    },
    {
      id: "translate-possessives",
      scenario: "short forms inside a full sentence",
      kind: "translate",
      base: { prompt: "My school is big and your school is small.", answer: "Mi escuela es grande y tu escuela es pequeña." },
      variations: [
        { prompt: "Our car is blue.", answer: "Nuestro coche es azul." },
      ],
    },
  ],

  "core-prepositions": [
    {
      id: "a-el-al",
      scenario: "a + el = al",
      kind: "fill",
      base: { prompt: "Voy ___ cine.", answer: "al", hint: "a + el contracts: voy al cine — but a la escuela stays separate." },
      variations: [
        { prompt: "Voy ___ escuela.", answer: "a", en: "I go to the school." },
      ],
    },
    {
      id: "de-possession",
      scenario: "de for possession — runs backwards vs English",
      kind: "fill",
      base: { prompt: "El coche ___ mi madre es azul.", answer: "de", en: "My mother's car is blue.", hint: "Possession is X de Y: el coche DE mi madre." },
      variations: [
        { prompt: "La casa ___ mi hermana es pequeña.", answer: "de", en: "My sister's house is small." },
      ],
    },
    {
      id: "personal-a",
      scenario: "personal a before a specific person as object",
      kind: "fill",
      base: { prompt: "Veo ___ Pedro.", answer: "a", en: "I see Pedro.", hint: "Specific person (or pet) as object takes personal a: Veo A Pedro." },
      variations: [
        { prompt: "Le doy la comida ___ los gatos.", answer: "a", en: "I give the food to the cats." },
      ],
    },
    {
      id: "en-transport",
      scenario: "en for transport and months (not por)",
      kind: "fill",
      base: { prompt: "Voy a la escuela ___ autobús.", answer: "en", hint: "Transport is en: en autobús, en tren, en coche." },
      variations: [
        { prompt: "___ enero trabajo mucho.", answer: "En", en: "In January I work a lot." },
      ],
    },
    {
      id: "desde-hasta",
      scenario: "desde … hasta = from … to (time)",
      kind: "fill",
      base: { prompt: "Trabajo desde las ocho ___ las cinco.", answer: "hasta", en: "I work from eight to five.", hint: "desde = from, hasta = until/to." },
      variations: [
        { prompt: "Estudio desde las seis ___ las ocho.", answer: "hasta", en: "I study from six to eight." },
      ],
    },
    {
      id: "translate-prepositions",
      scenario: "prepositions in a full sentence",
      kind: "translate",
      base: { prompt: "I go to the cinema by bus.", answer: "Voy al cine en autobús.", hint: "al cine (a + el) + en autobús." },
      variations: [
        { prompt: "My mother's car is blue.", answer: "El coche de mi madre es azul." },
      ],
    },
  ],

  "numbers-cardinals": [
    {
      id: "small-numbers",
      scenario: "0–10 in quantities",
      kind: "fill",
      base: { prompt: "___ cafés, por favor. (2)", answer: "Dos", hint: "dos, tres, cuatro, cinco…" },
      variations: [
        { prompt: "Hay ___ gatos. (7)", answer: "siete", en: "There are seven cats." },
      ],
    },
    {
      id: "tens-y",
      scenario: "compounds use y: treinta y dos",
      kind: "fill",
      base: { prompt: "Mi hermano tiene ___ años. (32)", answer: "treinta y dos", hint: "Tens: treinta, cuarenta… compounds use y — treinta y dos. The 20s are single words: veintidós." },
      variations: [
        { prompt: "Mi hermana tiene ___ años. (45)", answer: "cuarenta y cinco", en: "My sister is 45." },
      ],
    },
    {
      id: "cien-mil",
      scenario: "cien (but ciento uno), mil (never un mil)",
      kind: "fill",
      base: { prompt: "La escuela tiene ___ estudiantes. (100)", answer: "cien", hint: "100 = cien; 101+ = ciento uno. 1000 = mil, never un mil." },
      variations: [
        { prompt: "La escuela tiene ___ libros. (2000)", answer: "dos mil", en: "The school has 2000 books." },
      ],
    },
    {
      id: "translate-numbers",
      scenario: "numbers for age",
      kind: "translate",
      base: { prompt: "My sister is thirteen years old.", answer: "Mi hermana tiene trece años." },
      variations: [
        { prompt: "There are fourteen students in my class.", answer: "En mi clase hay catorce estudiantes." },
      ],
    },
  ],

  "accent-rules": [
    {
      id: "tilde-rulebreakers",
      scenario: "the tilde marks every rule-breaker",
      kind: "fill",
      base: { prompt: "El ___ trabaja en el hospital. (doctor)", answer: "médico", hint: "médico stresses te-LÉ — the rules predict te-le-FO, so the tilde fixes it." },
      variations: [
        { prompt: "Hay un ___ grande en la escuela. (tree)", answer: "árbol", en: "There's a big tree at the school." },
      ],
    },
    {
      id: "accent-plural-shift",
      scenario: "plurals restore rule 1 and drop the tilde (inglés → ingleses)",
      kind: "fill",
      base: { prompt: "Mi hermana estudia ___. (English)", answer: "inglés", hint: "agudas ending in s/n/vowel keep the accent: inglés, además." },
      variations: [
        { prompt: "El autobús llega ___ la escuela. (a + el → write the contraction)", answer: "al", en: "The bus arrives at the school.", accept: ["al"] },
      ],
    },
    {
      id: "translate-accent",
      scenario: "accented words inside a sentence",
      kind: "translate",
      base: { prompt: "My father is a doctor.", answer: "Mi padre es médico.", hint: "médico stresses te-LÉ — the tilde marks the rule-breaker." },
      variations: [
        { prompt: "The tree is in the street.", answer: "El árbol está en la calle." },
      ],
    },
  ],

  "capitalization": [
    {
      id: "lowercase-languages",
      scenario: "languages and nationalities stay lowercase",
      kind: "fill",
      base: { prompt: "Mi hermana estudia ___ en el verano. (Spanish)", answer: "español", hint: "Languages, nationalities, months, days: all lowercase in Spanish." },
      variations: [
        { prompt: "Hablo ___ (English) y español.", answer: "inglés", en: "I speak English and Spanish." },
      ],
    },
    {
      id: "lowercase-days-months",
      scenario: "days and months stay lowercase",
      kind: "translate",
      base: { prompt: "I study Spanish in January.", answer: "Estudio español en enero.", hint: "Months take no capital: enero, febrero…" },
      variations: [
        { prompt: "On Monday I work at the school.", answer: "El lunes trabajo en la escuela." },
      ],
    },
    {
      id: "proper-names",
      scenario: "proper names (and their article) take the capital",
      kind: "fill",
      base: { prompt: "___ es una ciudad grande. (the capital of Bolivia)", answer: "La Paz", hint: "When a place name carries an article, capitalize it too: La Paz, El Escorial." },
      variations: [
        { prompt: "___ es un museo famoso. (the Prado museum)", answer: "El Museo del Prado", en: "The Prado is a famous museum." },
      ],
    },
  ],

  "article-absence-contrast": [
    {
      id: "ser-role-no-article",
      scenario: "after ser, a role takes no article (soy estudiante)",
      kind: "translate",
      base: { prompt: "I'm a student.", answer: "Soy estudiante.", hint: "Category, not instance: after ser, professions/nationalities drop un/una. English keeps 'a'; Spanish doesn't." },
      variations: [
        { prompt: "My sister is a lawyer.", answer: "Mi hermana es abogada." },
        { prompt: "She's French.", answer: "Es francesa." },
      ],
    },
    {
      id: "object-category",
      scenario: "the object as a category takes no article (no tengo coche)",
      kind: "translate",
      base: { prompt: "I don't have a car.", answer: "No tengo coche.", hint: "'A car at all' — category. The article returns for quantity: tengo UN coche." },
      variations: [
        { prompt: "Do you have a phone?", answer: "¿Tienes teléfono?", accept: ["¿Tienes un teléfono?"] },
      ],
    },
    {
      id: "article-returns",
      scenario: "the article returns with a qualifying adjective or quantity",
      kind: "translate",
      base: { prompt: "He's a very kind teacher.", answer: "Es un profesor muy amable.", hint: "An adjective between them restores un/una: un profesor muy amable." },
      variations: [
        { prompt: "I have one sister.", answer: "Tengo una hermana.", hint: "Quantity brings the article back." },
      ],
    },
  ],

  "c1-nouns-atypical": [
    {
      id: "gender-pairs-person",
      scenario: "same word, two genders: el músico (person) vs la música (discipline)",
      kind: "fill",
      base: { prompt: "El ___ toca la ___. (musician plays the music)", answer: "músico, música", accept: ["músico, música"], hint: "The article carries the sense: el músico = the musician, la música = the music." },
      variations: [
        { prompt: "La ___ es interesante y el ___ es alto. (physics / physicist)", answer: "física, físico", accept: ["física, físico"], en: "Physics is interesting and the physicist is tall." },
      ],
    },
    {
      id: "gender-pairs-tree",
      scenario: "tree vs fruit: el cerezo / la cereza",
      kind: "fill",
      base: { prompt: "La cereza es el fruto del ___. (cherry tree)", answer: "cerezo", hint: "Tree (-o, masc) vs fruit (-a, fem): manzano/manzana, naranjo/naranja." },
      variations: [
        { prompt: "La ___ es el fruto del manzano. (apple)", answer: "manzana", en: "The apple is the fruit of the apple tree." },
      ],
    },
    {
      id: "loan-plurals",
      scenario: "foreign words pluralize by Spanish rules (penalti → penaltis, poni → ponis)",
      kind: "fill",
      base: { prompt: "Como dos ___. (kiwis)", answer: "kiwis", hint: "Vowel endings just take -s: carnés, kiwis, boutiques." },
      variations: [
        { prompt: "Dos ___. (ponies)", answer: "ponis", accept: ["ponys"], en: "Two ponies." },
      ],
    },
    {
      id: "translate-atypical",
      scenario: "gender pairs in a sentence",
      kind: "translate",
      base: { prompt: "I eat three kiwis.", answer: "Como tres kiwis." },
      variations: [
        { prompt: "The musician plays music.", answer: "El músico toca la música." },
      ],
    },
  ],

  "adverbs-place-time": [
    {
      id: "place-distance",
      scenario: "aquí / ahí / allí — three distances",
      kind: "fill",
      base: { prompt: "El gato está ___ (here) y el perro está ___ (over there, far).", answer: "aquí, allí", accept: ["aquí, allí"], hint: "aquí = by me, ahí = by you, allí = far from both." },
      variations: [
        { prompt: "El hotel está ___, muy lejos. (over there)", answer: "allí", en: "The hotel is over there, very far." },
      ],
    },
    {
      id: "time-adverbs",
      scenario: "luego / después = later",
      kind: "fill",
      base: { prompt: "Ahora estudio; ___ como. (later)", answer: "después", hint: "después / luego = later; anteayer = the day before yesterday; pasado mañana = the day after tomorrow." },
      variations: [
        { prompt: "___ estudio español. (later)", answer: "Después", en: "Later I study Spanish.", accept: ["Luego"] },
      ],
    },
    {
      id: "ya-vs-todavia",
      scenario: "ya (already) / ya no (no longer) / todavía (still)",
      kind: "fill",
      base: { prompt: "___ trabajo en la escuela. (still)", answer: "Todavía", hint: "ya = already; ya no = no longer; todavía = still; todavía no = not yet." },
      variations: [
        { prompt: "___ no trabajo allí. (no longer)", answer: "Ya", en: "I no longer work there.", accept: ["Ya"] },
      ],
    },
    {
      id: "translate-adverbs",
      scenario: "time adverbs in a sentence",
      kind: "translate",
      base: { prompt: "I still study Spanish.", answer: "Todavía estudio español." },
      variations: [
        { prompt: "I no longer live in this city.", answer: "Ya no vivo en esta ciudad." },
      ],
    },
  ],

  "interrogatives": [
    {
      id: "quien-que",
      scenario: "¿quién? (person) vs ¿qué? (thing)",
      kind: "fill",
      base: { prompt: "¿___ es esa señora? (who)", answer: "Quién", hint: "Question words always carry their accent: ¿Quién? ¿Qué? ¿Dónde?" },
      variations: [
        { prompt: "¿___ tienes en la mano? (what)", answer: "Qué", en: "What do you have in your hand?" },
      ],
    },
    {
      id: "cual-cuando",
      scenario: "¿cuál? (which one) vs ¿cuándo? (when)",
      kind: "fill",
      base: { prompt: "¿___ es tu coche? (which)", answer: "Cuál", hint: "cuál = which one from a set; cuándo = when." },
      variations: [
        { prompt: "¿___ empieza la clase? (when)", answer: "Cuándo", en: "When does the class start?" },
      ],
    },
    {
      id: "donde-como",
      scenario: "¿dónde? (where) vs ¿cómo? (how)",
      kind: "fill",
      base: { prompt: "¿___ está el hotel? (where)", answer: "Dónde", hint: "dónde = where; cómo = how / what state." },
      variations: [
        { prompt: "¿___ está tu hermana? (how)", answer: "Cómo", en: "How is your sister?" },
      ],
    },
    {
      id: "translate-questions",
      scenario: "question words in a full question",
      kind: "translate",
      base: { prompt: "Who lives in this house?", answer: "¿Quién vive en esta casa?", hint: "Interrogative as subject → question word + verb." },
      variations: [
        { prompt: "Which is your phone?", answer: "¿Cuál es tu teléfono?" },
      ],
    },
  ],

  "stem-changers": [
    {
      id: "e-ie",
      scenario: "e→ie in the boot (quiero, piensa), nosotros escapes",
      kind: "fill",
      base: { prompt: "Yo ___ (querer) dormir ahora.", answer: "quiero", hint: "Endings stay regular; the stressed vowel changes: querer → quiero. Nosotros keeps the stem: queremos." },
      variations: [
        { prompt: "¿___ (pensar, tú) volver hoy?", answer: "piensas", en: "Are you thinking of coming back today?" },
        { prompt: "Nosotros ___ (entender) la lección.", answer: "entendemos", en: "We understand the lesson." },
      ],
    },
    {
      id: "o-ue",
      scenario: "o→ue in the boot (puedo, duerme), jugar u→ue",
      kind: "fill",
      base: { prompt: "No ___ (poder) cerrar la caja.", answer: "puedo", hint: "o→ue: puedo, duerme, cuenta; nosotros/vosotros escape: podemos, dormimos." },
      variations: [
        { prompt: "Él ___ (dormir) ocho horas.", answer: "duerme", en: "He sleeps eight hours." },
        { prompt: "Nosotros ___ (dormir) poco.", answer: "dormimos", en: "We sleep little." },
      ],
    },
    {
      id: "e-i",
      scenario: "e→i only in -ir verbs (pedir, seguir, repetir)",
      kind: "fill",
      base: { prompt: "Yo ___ (pedir) un café.", answer: "pido", hint: "e→i appears only in -ir verbs: pido, pides, pide… pedimos, pedís, piden." },
      variations: [
        { prompt: "Ellos ___ (repetir) la lección.", answer: "repiten", en: "They repeat the lesson." },
      ],
    },
    {
      id: "translate-stem",
      scenario: "boot verbs in a full sentence",
      kind: "translate",
      base: { prompt: "I can't sleep tonight.", answer: "No puedo dormir esta noche.", hint: "puedo (o→ue) + dormir (o→ue)." },
      variations: [
        { prompt: "We want to come back to the school.", answer: "Queremos volver a la escuela." },
      ],
    },
  ],

  "reflexive-verbs": [
    {
      id: "pronoun-position",
      scenario: "reflexive pronouns go before the conjugated verb",
      kind: "fill",
      base: { prompt: "Yo ___ levanto a las siete.", answer: "me", hint: "me, te, se, nos, os, se — before the verb: me levanto." },
      variations: [
        { prompt: "Ella ___ levanta a las ocho.", answer: "se", en: "She gets up at eight." },
        { prompt: "Nosotros ___ levantamos tarde.", answer: "nos", en: "We get up late." },
      ],
    },
    {
      id: "reflexive-boot",
      scenario: "stem changes survive the se (me despierto)",
      kind: "fill",
      base: { prompt: "Me ___ (despertar) a las seis.", answer: "despierto", hint: "despertarse boot: me despierto, te despiertas… nos despertamos." },
      variations: [
        { prompt: "¿Te ___ temprano? (despertar)", answer: "despiertas", en: "Do you wake up early?" },
      ],
    },
    {
      id: "reflexive-routine",
      scenario: "routine verbs me ducho, me acuesto",
      kind: "fill",
      base: { prompt: "Me ___ por la mañana. (ducharse)", answer: "ducho", hint: "Me ducho = I shower (myself); duchar = to shower someone else." },
      variations: [
        { prompt: "Me ___ a las diez. (acostarse)", answer: "acuesto", en: "I go to bed at ten." },
      ],
    },
    {
      id: "reflexive-vs-not",
      scenario: "same verb, reflexive or not: me lavo vs lavo el coche",
      kind: "translate",
      base: { prompt: "I wash the car.", answer: "Lavo el coche.", hint: "No reflexive here — the car isn't yourself. Me lavo = I wash myself." },
      variations: [
        { prompt: "I get up at seven.", answer: "Me levanto a las siete." },
      ],
    },
  ],

  "numbers-ordinals": [
    {
      id: "primer-apocope",
      scenario: "primero/tercero shorten before masculine nouns (primer libro, tercer piso)",
      kind: "fill",
      base: { prompt: "Es mi ___ libro. (first)", answer: "primer", hint: "primero → primer before a masculine singular noun; la primera vez keeps it full." },
      variations: [
        { prompt: "Es el ___ piso. (third)", answer: "tercer", en: "It's the third floor." },
      ],
    },
    {
      id: "ordinals-agree",
      scenario: "ordinals agree like adjectives (la primera vez)",
      kind: "fill",
      base: { prompt: "Es la ___ vez. (first)", answer: "primera", hint: "Ordinals copy their noun: primer día, primera vez, segundo piso." },
      variations: [
        { prompt: "Ana es mi ___ profesora de español. (third)", answer: "tercera", en: "Ana is my third Spanish teacher." },
      ],
    },
    {
      id: "translate-ordinals",
      scenario: "ordinals in a sentence",
      kind: "translate",
      base: { prompt: "It's my first day.", answer: "Es mi primer día." },
      variations: [
        { prompt: "I live on the second floor.", answer: "Vivo en el segundo piso." },
      ],
    },
  ],

  "ir-a-future": [
    {
      id: "ir-a-pattern",
      scenario: "ir a + infinitive = going to",
      kind: "fill",
      base: { prompt: "Voy ___ estudiar esta noche.", answer: "a", hint: "voy / vas / va / vamos / vais / van + A + infinitive." },
      variations: [
        { prompt: "Vamos ___ cenar en un restaurante.", answer: "a", en: "We're going to have dinner at a restaurant." },
      ],
    },
    {
      id: "ir-a-persons",
      scenario: "ir conjugation inside the future (vas, vamos)",
      kind: "fill",
      base: { prompt: "¿Qué ___ hacer esta noche? (are you going to)", answer: "vas", hint: "ir: voy, vas, va, vamos, vais, van." },
      variations: [
        { prompt: "___ a estudiar español. (we're going to)", answer: "Vamos", en: "We're going to study Spanish." },
      ],
    },
    {
      id: "ir-a-reflexive",
      scenario: "reflexives: both pronoun positions work (se van a casar / van a casarse)",
      kind: "fill",
      base: { prompt: "Laura y Jaime se ___ a casar este verano.", answer: "van", hint: "Pronoun before the conjugated verb (se van a casar) or on the infinitive (van a casarse) — both correct." },
      variations: [
        { prompt: "Voy a ___ (acostarme — attach to the infinitive).", answer: "acostarme", en: "I'm going to go to bed.", accept: ["acostarme"] },
      ],
    },
    {
      id: "translate-near-future",
      scenario: "plans with ir a",
      kind: "translate",
      base: { prompt: "I'm going to work tomorrow.", answer: "Voy a trabajar mañana." },
      variations: [
        { prompt: "What are you going to do this weekend?", answer: "¿Qué vas a hacer este fin de semana?" },
      ],
    },
  ],

  "negation-words": [
    {
      id: "no-nada",
      scenario: "negatives stack: no + nada",
      kind: "fill",
      base: { prompt: "No veo ___ (anything).", answer: "nada", hint: "Spanish agrees the negatives: no veo NADA — not 'no veo algo'." },
      variations: [
        { prompt: "No como ___ por la noche. (anything)", answer: "nada", en: "I don't eat anything at night." },
      ],
    },
    {
      id: "nadie-nunca",
      scenario: "nadie / nunca before the verb drop the no",
      kind: "fill",
      base: { prompt: "___ bebo café. (never)", answer: "Nunca", hint: "Negative word BEFORE the verb → no disappears: Nunca bebo café." },
      variations: [
        { prompt: "___ está en casa. (nobody)", answer: "Nadie", en: "Nobody is at home." },
      ],
    },
    {
      id: "tambien-tampoco",
      scenario: "también (me too) vs tampoco (me neither)",
      kind: "fill",
      base: { prompt: "—No puedo ir hoy. —Yo ___ (me neither).", answer: "tampoco", hint: "también agrees with affirmative, tampoco with negative." },
      variations: [
        { prompt: "—Estudio español. —Yo ___ (me too).", answer: "también", en: "—I study Spanish. —Me too." },
      ],
    },
    {
      id: "translate-negation",
      scenario: "negation in a full sentence",
      kind: "translate",
      base: { prompt: "I never eat meat.", answer: "Nunca como carne." },
      variations: [
        { prompt: "I don't know anyone here.", answer: "No conozco a nadie aquí.", hint: "Personal a survives: a nadie." },
      ],
    },
  ],

  "irregular-yo-present": [
    {
      id: "go-yo",
      scenario: "-go yo forms (hago, pongo, salgo)",
      kind: "fill",
      base: { prompt: "Yo ___ la comida. (hacer)", answer: "hago", hint: "Regular everywhere except yo: hago, pongo, salgo, traigo." },
      variations: [
        { prompt: "Yo ___ la mesa. (poner)", answer: "pongo", en: "I set the table." },
        { prompt: "Yo ___ de la escuela a las cinco. (salir)", answer: "salgo", en: "I leave the school at five." },
      ],
    },
    {
      id: "zco-yo",
      scenario: "-zco after a vowel (conozco, conduzco)",
      kind: "fill",
      base: { prompt: "Yo ___ a tu hermano. (conocer)", answer: "conozco", hint: "After a vowel the yo takes -zco: conozco, conduzco." },
      variations: [
        { prompt: "Yo ___ (conducir) el coche de mi madre.", answer: "conduzco", en: "I drive my mother's car." },
      ],
    },
    {
      id: "se-doy",
      scenario: "the odd two: sé and doy",
      kind: "fill",
      base: { prompt: "Yo ___ dónde está el hotel. (saber)", answer: "sé", hint: "saber → sé (with accent); dar → doy." },
      variations: [
        { prompt: "Yo ___ mi teléfono a mi hermano. (dar)", answer: "doy", en: "I give my phone to my brother." },
      ],
    },
    {
      id: "oigo",
      scenario: "oír: oigo, oyes…",
      kind: "fill",
      base: { prompt: "Yo ___ la música. (oír)", answer: "oigo", hint: "oír: oigo, oyes, oye, oímos, oís, oyen." },
      variations: [
        { prompt: "Yo no ___ nada. (oír)", answer: "oigo", en: "I don't hear anything." },
      ],
    },
    {
      id: "translate-irregular-yo",
      scenario: "irregular yo in a full sentence",
      kind: "translate",
      base: { prompt: "I know where the hotel is.", answer: "Sé dónde está el hotel." },
      variations: [
        { prompt: "I make the food and set the table.", answer: "Hago la comida y pongo la mesa." },
      ],
    },
  ],

  "direct-object-pronouns": [
    {
      id: "replace-masc",
      scenario: "lo replaces a masculine thing, before the verb",
      kind: "fill",
      base: { prompt: "No encuentro el pan. → No ___ encuentro.", answer: "lo", hint: "The thing the verb acts on: ask 'what?'. lo/la/los/las copy the THING, not the speaker." },
      variations: [
        { prompt: "¿El libro? ___ leo en la noche.", answer: "Lo", en: "The book? I read it at night." },
      ],
    },
    {
      id: "replace-fem",
      scenario: "la replaces a feminine thing or person",
      kind: "fill",
      base: { prompt: "¿Dónde está Marisa? No ___ veo.", answer: "la", hint: "Marisa is feminine → la, before the verb." },
      variations: [
        { prompt: "La casa? No ___ veo.", answer: "la", en: "The house? I don't see it." },
      ],
    },
    {
      id: "replace-plural",
      scenario: "los/las for plural things (mixed group → los)",
      kind: "fill",
      base: { prompt: "¿Amas a tus padres? —Sí, ___ quiero.", answer: "los", hint: "Plural: los (masc or mixed), las (fem)." },
      variations: [
        { prompt: "¿Las mesas? No ___ veo.", answer: "las", en: "The tables? I don't see them." },
      ],
    },
    {
      id: "infinitive-attach",
      scenario: "after an infinitive the pronoun attaches (comerlo)",
      kind: "translate",
      base: { prompt: "I want to read it tonight.", answer: "Quiero leerlo esta noche.", accept: ["Lo quiero leer esta noche."], hint: "Before the conjugated verb (lo quiero leer) or attached to the infinitive (querer leerlo) — both correct." },
      variations: [
        { prompt: "I want to eat it now.", answer: "Quiero comerlo ahora.", accept: ["Lo quiero comer ahora."] },
      ],
    },
    {
      id: "translate-dop",
      scenario: "direct object pronoun in a full sentence",
      kind: "translate",
      base: { prompt: "I don't see her.", answer: "No la veo." },
      variations: [
        { prompt: "I don't know (it).", answer: "No lo sé." },
      ],
    },
  ],

  "indirect-object-pronouns": [
    {
      id: "me-te",
      scenario: "me/te for to me / to you",
      kind: "fill",
      base: { prompt: "Mi madre ___ escribe. (to me)", answer: "me", hint: "IO pronouns mark the to-whom: me, te, le, nos, os, les — no gender." },
      variations: [
        { prompt: "Mi madre ___ escribe. (to you)", answer: "te", en: "My mother writes to you." },
      ],
    },
    {
      id: "le-les",
      scenario: "le/les — no gender, only person + number",
      kind: "fill",
      base: { prompt: "Luis ___ ha regalado un reloj. (to her)", answer: "le", hint: "le = to him / to her / to you (formal); les = to them / to you all." },
      variations: [
        { prompt: "___ hablo español. (to them)", answer: "Les", en: "I speak Spanish to them." },
      ],
    },
    {
      id: "le-doubling",
      scenario: "le + a + person keeps both (clarity doubling)",
      kind: "fill",
      base: { prompt: "___ leo un libro a mi hijo. (to him)", answer: "Le", hint: "Le is ambiguous — Spanish keeps the noun too: le leo un libro A MI HIJO. Normal, not redundant." },
      variations: [
        { prompt: "Les hablo ___ mis amigos. (to them — my friends)", answer: "a", en: "I speak Spanish to my friends." },
      ],
    },
    {
      id: "translate-iop",
      scenario: "IO pronoun in a full sentence",
      kind: "translate",
      base: { prompt: "I want to write to her.", answer: "Quiero escribirle.", accept: ["Le quiero escribir."], hint: "Before the verb or attached to the infinitive — both correct." },
      variations: [
        { prompt: "My mother writes to me.", answer: "Mi madre me escribe." },
      ],
    },
  ],

  "gustar-verbs": [
    {
      id: "gusta-singular",
      scenario: "gusta with one thing (the thing is the subject)",
      kind: "fill",
      base: { prompt: "Me ___ el café.", answer: "gusta", hint: "Gustar = to be pleasing. The LIKED thing is the subject: one thing → gusta." },
      variations: [
        { prompt: "No ___ trabajar mañana. (to me)", answer: "gusta", en: "I don't like working tomorrow — infinitives are always singular." },
      ],
    },
    {
      id: "gustan-plural",
      scenario: "gustan with several things",
      kind: "fill",
      base: { prompt: "Me ___ los gatos.", answer: "gustan", hint: "Several things → gustan." },
      variations: [
        { prompt: "Me ___ los libros. (I like)", answer: "gustan", en: "I like books." },
      ],
    },
    {
      id: "encanta",
      scenario: "encantar — the same construction, bigger feeling",
      kind: "fill",
      base: { prompt: "Me ___ la comida española. (I love)", answer: "encanta", hint: "encantar rides the same rails: me encanta (one), me encantan (many)." },
      variations: [
        { prompt: "Me ___ los pasteles. (I love)", answer: "encantan", en: "I love pastries." },
      ],
    },
    {
      id: "doler",
      scenario: "doler — the hurt twin (me duele la cabeza)",
      kind: "fill",
      base: { prompt: "Me ___ la cabeza. (hurts)", answer: "duele", hint: "doler works like gustar: the hurting thing is the subject — me duele, me duelen." },
      variations: [
        { prompt: "Me ___ los pies. (hurt)", answer: "duelen", en: "My feet hurt." },
      ],
    },
    {
      id: "a-person",
      scenario: "a + person for clarity with the gustar family",
      kind: "fill",
      base: { prompt: "___ mi hijo le encantan los pasteles.", answer: "A", hint: "With people, name them with a: A mi hijo le encanta…" },
      variations: [
        { prompt: "___ mi madre le gusta el café.", answer: "A", en: "My mother likes coffee." },
      ],
    },
    {
      id: "translate-gustar",
      scenario: "gustar in a full sentence",
      kind: "translate",
      base: { prompt: "I love Spanish food.", answer: "Me encanta la comida española." },
      variations: [
        { prompt: "She doesn't like working.", answer: "No le gusta trabajar." },
      ],
    },
  ],

  "estar-progressive": [
    {
      id: "gerund-ando",
      scenario: "-ar → -ando",
      kind: "fill",
      base: { prompt: "Estoy ___ (trabajar) ahora.", answer: "trabajando", hint: "estar + gerund: -ar → -ando, -er/-ir → -iendo." },
      variations: [
        { prompt: "Estoy ___ (hablar) con mi madre.", answer: "hablando", en: "I'm talking with my mother." },
      ],
    },
    {
      id: "gerund-iendo",
      scenario: "-er/-ir → -iendo",
      kind: "fill",
      base: { prompt: "Estamos ___ (comer) en el restaurante.", answer: "comiendo", hint: "comer → comiendo, escribir → escribiendo." },
      variations: [
        { prompt: "Estoy ___ (escribir) un libro.", answer: "escribiendo", en: "I'm writing a book." },
      ],
    },
    {
      id: "gerund-boots",
      scenario: "boot verbs keep their change (durmiendo, pidiendo); leer → leyendo",
      kind: "fill",
      base: { prompt: "El perro está ___ (dormir).", answer: "durmiendo", hint: "dormir → durmiendo (o→ue survives); pedir → pidiendo; leer → leyendo." },
      variations: [
        { prompt: "Estoy ___ (leer) una novela.", answer: "leyendo", en: "I'm reading a novel." },
      ],
    },
    {
      id: "state-verbs-trap",
      scenario: "state verbs take the plain present, never the progressive",
      kind: "translate",
      base: { prompt: "I have a dog.", answer: "Tengo un perro.", hint: "tener, querer, saber, conocer don't go progressive: tengo, never estoy teniendo." },
      variations: [
        { prompt: "I know the city.", answer: "Conozco la ciudad." },
      ],
    },
    {
      id: "translate-progressive",
      scenario: "right-now action in a full sentence",
      kind: "translate",
      base: { prompt: "What are you doing?", answer: "¿Qué estás haciendo?" },
      variations: [
        { prompt: "The dog is sleeping.", answer: "El perro está durmiendo." },
      ],
    },
  ],

  "combined-object-pronouns": [
    {
      id: "io-do-order",
      scenario: "IO first, DO second: me lo, te la, nos los",
      kind: "fill",
      base: { prompt: "Mi madre da un café a mí. → ___ da por la mañana.", answer: "Me lo", accept: ["me lo"], hint: "Indirect first, direct second: me lo, te la, nos los." },
      variations: [
        { prompt: "Te doy el libro. → ___ doy.", answer: "Te lo", accept: ["te lo"], en: "I give you the book → I give it to you." },
      ],
    },
    {
      id: "le-becomes-se",
      scenario: "le/les → se before lo/la/los/las",
      kind: "fill",
      base: { prompt: "Le doy el libro a mi hijo. → ___ doy.", answer: "Se lo", accept: ["se lo"], hint: "le lo doesn't exist — two l-words can't stack: le becomes SE." },
      variations: [
        { prompt: "Les he dado el teléfono. → ___ he dado.", answer: "Se lo", accept: ["se lo"], en: "I've given them the phone → I've given it to them." },
      ],
    },
    {
      id: "se-lo-clarity",
      scenario: "an a-phrase says who se is",
      kind: "fill",
      base: { prompt: "¿El libro? Se lo doy ___ mi hijo.", answer: "a", hint: "se hides who — restore the person with a: se lo doy A MI HIJO." },
      variations: [
        { prompt: "Se lo escribo ___ mi madre. (to my mother)", answer: "a", en: "I write it to my mother." },
      ],
    },
    {
      id: "translate-combined",
      scenario: "both pronouns in a full sentence",
      kind: "translate",
      base: { prompt: "I give it to my son.", answer: "Se lo doy a mi hijo.", accept: ["Se lo doy."] },
      variations: [
        { prompt: "I want to give it to him.", answer: "Quiero dárselo.", accept: ["Se lo quiero dar."], hint: "Both pronouns attach to the infinitive: dar + se + lo → dárselo." },
      ],
    },
  ],

  "preterite-regular": [
    {
      id: "preterite-ar",
      scenario: "-ar preterite: é, aste, ó, amos, asteis, aron",
      kind: "fill",
      base: { prompt: "Ayer ___ (trabajar, yo) en la escuela.", answer: "trabajé", hint: "One completed event: trabajé, trabajaste, trabajó — the é and ó carry accents." },
      variations: [
        { prompt: "Ellos ___ (hablar) con mi madre.", answer: "hablaron", en: "They spoke with my mother." },
        { prompt: "Nosotros ___ (trabajar) el sábado.", answer: "trabajamos", en: "We worked on Saturday." },
      ],
    },
    {
      id: "preterite-er-ir",
      scenario: "-er and -ir share one table: í, iste, ió, imos, isteis, ieron",
      kind: "fill",
      base: { prompt: "Ayer ___ (comer, yo) sopa.", answer: "comí", hint: "-er and -ir are identical in the preterite: comí, viví; comiste, viviste." },
      variations: [
        { prompt: "___ (vivir, tú) dos años en California?", answer: "Viviste", en: "Did you live in California for two years?" },
        { prompt: "Ella ___ (comer) pan.", answer: "comió", en: "She ate bread." },
      ],
    },
    {
      id: "spelling-fixes",
      scenario: "yo-form spelling fixes: -car→qué, -gar→gué, -zar→cé",
      kind: "fill",
      base: { prompt: "Yo ___ (empezar) la escuela en 2010.", answer: "empecé", hint: "Just to keep the sound: sacar → saqué, llegar → llegué, empezar → empecé." },
      variations: [
        { prompt: "Yo ___ (llegar) tarde.", answer: "llegué", en: "I arrived late." },
      ],
    },
    {
      id: "translate-preterite-regular",
      scenario: "a finished event in a full sentence",
      kind: "translate",
      base: { prompt: "Yesterday I ate soup and bread.", answer: "Ayer comí sopa y pan." },
      variations: [
        { prompt: "I lived in California for two years.", answer: "Viví dos años en California." },
      ],
    },
  ],

  "preterite-irregulars": [
    {
      id: "fui-fue",
      scenario: "ser and ir are identical in the preterite (fui, fue, fueron)",
      kind: "fill",
      base: { prompt: "Ayer ___ a la escuela. (ir)", answer: "fui", hint: "ser and ir share one preterite: fui, fuiste, fue, fuimos, fuisteis, fueron — context decides." },
      variations: [
        { prompt: "Ayer ___ mi cumpleaños. (ser)", answer: "fue", en: "Yesterday was my birthday." },
      ],
    },
    {
      id: "uv-family",
      scenario: "the uv/u family: tuve, pude, puse, supe — no accents",
      kind: "fill",
      base: { prompt: "___ un problema con el coche. (tener, yo)", answer: "Tuve", hint: "estuve, tuve, pude, puse, supe — same endings, no accents anywhere." },
      variations: [
        { prompt: "No ___ ir. (poder, yo)", answer: "pude", en: "I couldn't go." },
        { prompt: "No ___ la respuesta. (saber, él)", answer: "supo", en: "He didn't know the answer." },
      ],
    },
    {
      id: "hice-hizo",
      scenario: "hice/hizo — the z keeps the s-sound",
      kind: "fill",
      base: { prompt: "Yo ___ la comida en casa. (hacer)", answer: "hice", hint: "hice, hiciste, hizo (never hizo with z-sound broken), hicimos, hicieron." },
      variations: [
        { prompt: "Él ___ la comida.", answer: "hizo", en: "He made the food." },
      ],
    },
    {
      id: "preterite-boots",
      scenario: "boot verbs in the preterite: pidió, durmió; leer → leyó",
      kind: "fill",
      base: { prompt: "___ un café. (pedir, yo)", answer: "Pedí", hint: "e→i and o→u appear only in the boot: pidió, durmió, leyó." },
      variations: [
        { prompt: "El perro ___ en la cama anoche. (dormir)", answer: "durmió", en: "The dog slept in the bed last night." },
      ],
    },
    {
      id: "translate-preterite-irregulars",
      scenario: "preterite irregulars in a full sentence",
      kind: "translate",
      base: { prompt: "I couldn't go to the cinema.", answer: "No pude ir al cine." },
      variations: [
        { prompt: "We went to the cinema.", answer: "Fuimos al cine." },
      ],
    },
  ],

  "imperfect": [
    {
      id: "aba-endings",
      scenario: "-ar imperfect: -aba (accent only in ábamos)",
      kind: "fill",
      base: { prompt: "Antes, mi madre ___ (trabajar) en la escuela.", answer: "trabajaba", hint: "-aba everywhere: trabajaba, trabajabas… only nosotros takes the accent (trabajábamos)." },
      variations: [
        { prompt: "Antes ___ (hablar, nosotros) español en casa.", answer: "hablábamos", en: "We used to speak Spanish at home." },
      ],
    },
    {
      id: "ia-endings",
      scenario: "-er/-ir imperfect: -ía",
      kind: "fill",
      base: { prompt: "Mi madre ___ (leer) novelas en la noche.", answer: "leía", hint: "comía, vivía, leía — only three irregular verbs in the whole tense (ser, ir, ver)." },
      variations: [
        { prompt: "Mi familia ___ (vivir) en California.", answer: "vivía", en: "My family used to live in California." },
      ],
    },
    {
      id: "imperfect-trio",
      scenario: "the irregular trio: era, iba, veía",
      kind: "fill",
      base: { prompt: "Cuando ___ pequeño... (ser, yo)", answer: "era", hint: "ser → era; ir → iba; ver → veía. That's the whole irregular list." },
      variations: [
        { prompt: "Todos los días nosotros ___ al parque. (ir)", answer: "íbamos", en: "Every day we went to the park." },
      ],
    },
    {
      id: "translate-imperfect",
      scenario: "background past in a full sentence",
      kind: "translate",
      base: { prompt: "When I was little, we lived in a small house.", answer: "Cuando era pequeño, vivíamos en una casa pequeña.", accept: ["Cuando era pequeña, vivíamos en una casa pequeña."] },
      variations: [
        { prompt: "My mother always read at night.", answer: "Mi madre siempre leía en la noche." },
      ],
    },
  ],

  "preterite-vs-imperfect": [
    {
      id: "habit-vs-event",
      scenario: "habit (imperfect) meets one-time event (preterite)",
      kind: "fill",
      base: { prompt: "Siempre ___ sopa; ayer ___ pan. (comer)", answer: "comía, comí", accept: ["comía, comí"], hint: "Imperfect = background/habit; preterite = the finished event." },
      variations: [
        { prompt: "Antes ___ mucho; ayer no ___ nada. (trabajar)", answer: "trabajaba, trabajé", accept: ["trabajaba, trabajé"], en: "I used to work a lot; yesterday I didn't work at all." },
      ],
    },
    {
      id: "description-vs-event",
      scenario: "description and ongoing state take imperfect",
      kind: "fill",
      base: { prompt: "Cuando ___ pequeño, mi familia ___ en California.", answer: "era, vivía", accept: ["era, vivía"], hint: "Description + ongoing state → both imperfect." },
      variations: [
        { prompt: "Anoche ___ en casa. (estar — one finished evening)", answer: "estuve", en: "Last night I was at home." },
      ],
    },
    {
      id: "collision",
      scenario: "the imperfect sets the scene, the preterite is the event inside it",
      kind: "fill",
      base: { prompt: "Estaba durmiendo cuando ___ mi hermano. (llegar)", answer: "llegó", hint: "Background (estaba durmiendo) + event (llegó)." },
      variations: [
        { prompt: "Leía cuando ___ mi madre. (llegar)", answer: "llegó", en: "I was reading when my mother arrived." },
      ],
    },
    {
      id: "translate-fork",
      scenario: "choosing the camera in a full sentence",
      kind: "translate",
      base: { prompt: "I was sleeping when my brother arrived.", answer: "Estaba durmiendo cuando llegó mi hermano." },
      variations: [
        { prompt: "Last week I read two novels.", answer: "La semana pasada leí dos novelas." },
      ],
    },
  ],

  "present-perfect": [
    {
      id: "haber-forms",
      scenario: "haber: he, has, ha, hemos, habéis, han",
      kind: "fill",
      base: { prompt: "Hoy ___ trabajado en la escuela. (yo)", answer: "he", hint: "haber + participle: he, has, ha, hemos, habéis, han." },
      variations: [
        { prompt: "Mi madre ___ comido bien esta semana.", answer: "ha", en: "My mother has eaten well this week." },
        { prompt: "Ellos ___ visto la película.", answer: "han", en: "They have seen the film." },
      ],
    },
    {
      id: "participle-invariable",
      scenario: "participles never agree (-ado/-ido, hecho, visto)",
      kind: "fill",
      base: { prompt: "Ellas han ___ (comer).", answer: "comido", hint: "The participle never changes: han comido — even with ellas." },
      variations: [
        { prompt: "He ___ la comida. (hacer)", answer: "hecho", en: "I have made the food." },
      ],
    },
    {
      id: "perfect-window",
      scenario: "open time windows take the perfect (hoy, esta semana, alguna vez)",
      kind: "translate",
      base: { prompt: "I have already worked today.", answer: "Ya he trabajado hoy.", hint: "The window (today) is still open → perfect." },
      variations: [
        { prompt: "Have you ever eaten in this restaurant?", answer: "¿Has comido alguna vez en este restaurante?" },
      ],
    },
  ],

  "future-simple": [
    {
      id: "future-endings",
      scenario: "the whole infinitive + é, ás, á, emos, éis, án",
      kind: "fill",
      base: { prompt: "___ (hablar, yo) español mañana.", answer: "Hablaré", hint: "One ending set for all verbs: the whole infinitive + é (hablaré, comeré, viviré)." },
      variations: [
        { prompt: "El año que viene ___ (vivir, yo) en California.", answer: "viviré", en: "Next year I'll live in California." },
      ],
    },
    {
      id: "future-stems",
      scenario: "irregular stems: tendré, haré, podré, diré…",
      kind: "fill",
      base: { prompt: "Mañana ___ frío. (hacer)", answer: "hará", hint: "Shortened stems, not rebuilt: har-, tend-, podr-, dir-, saldr-." },
      variations: [
        { prompt: "___ (tener, yo) treinta años el mes que viene.", answer: "Tendré", en: "I'll be thirty next month." },
      ],
    },
    {
      id: "translate-future",
      scenario: "prediction in a full sentence",
      kind: "translate",
      base: { prompt: "I will study Spanish next year.", answer: "Estudiaré español el año que viene." },
      variations: [
        { prompt: "I'll be able to go tomorrow.", answer: "Podré ir mañana." },
      ],
    },
  ],

  "conditional-simple": [
    {
      id: "conditional-endings",
      scenario: "future stems + ía, ías, ía…",
      kind: "fill",
      base: { prompt: "___ (comer, yo) en el restaurante, pero está cerrado.", answer: "comería", hint: "Same stems as the future; endings become ía: hablaría, tendría, haría." },
      variations: [
        { prompt: "Nosotros ___ (vivir) en California.", answer: "viviríamos", en: "We would live in California." },
      ],
    },
    {
      id: "gustaria",
      scenario: "me gustaría / me encantaría — the polite request",
      kind: "fill",
      base: { prompt: "Me ___ comer en el restaurante. (I would love)", answer: "encantaría", hint: "Me gustaría = I would like; me encantaría = I would love." },
      variations: [
        { prompt: "Me ___ un café. (I would like)", answer: "gustaría", en: "I would like a coffee." },
      ],
    },
    {
      id: "translate-conditional",
      scenario: "would in a full sentence",
      kind: "translate",
      base: { prompt: "I would like to eat at the restaurant.", answer: "Me gustaría comer en el restaurante." },
      variations: [
        { prompt: "It would be better warm.", answer: "Estaría mejor caliente." },
      ],
    },
  ],

  "tu-commands": [
    {
      id: "affirmative-regular",
      scenario: "affirmative tú = third-person present",
      kind: "fill",
      base: { prompt: "___ la caja, por favor. (abrir — tú)", answer: "Abre", hint: "Positive tú commands are just the 3rd-person present: habla, come, vive, abre." },
      variations: [
        { prompt: "___ la sopa. (comer)", answer: "Come", en: "Eat the soup." },
      ],
    },
    {
      id: "irregular-shorties",
      scenario: "the eight: di, haz, ve, pon, sal, sé, ten, ven",
      kind: "fill",
      base: { prompt: "___ la comida en casa. (hacer — tú)", answer: "Haz", hint: "di, haz, ve, pon, sal, sé, ten, ven." },
      variations: [
        { prompt: "___ paciencia. (tener)", answer: "Ten", en: "Have patience." },
        { prompt: "___ el teléfono en la mesa. (poner)", answer: "Pon", en: "Put the phone on the table." },
      ],
    },
    {
      id: "negative-subjunctive",
      scenario: "negative tú = subjunctive, vowel flips (abre → no abras)",
      kind: "fill",
      base: { prompt: "No ___ la caja. (abrir)", answer: "abras", hint: "-ar verbs → no -es; -er/-ir verbs → no -as. The vowel flips from the affirmative." },
      variations: [
        { prompt: "No ___ español. (hablar)", answer: "hables", en: "Don't speak Spanish." },
      ],
    },
    {
      id: "pronoun-attach",
      scenario: "pronouns attach to affirmative commands (levántate)",
      kind: "fill",
      base: { prompt: "___ a las siete. (levantarse — tú)", answer: "Levántate", hint: "Pronoun hangs on the end and the accent moves back: levanta + te → levántate." },
      variations: [
        { prompt: "___ las manos. (lavarse — tú)", answer: "Lávate", en: "Wash your hands." },
      ],
    },
    {
      id: "translate-commands",
      scenario: "command in a full sentence",
      kind: "translate",
      base: { prompt: "Eat the soup.", answer: "Come la sopa." },
      variations: [
        { prompt: "Don't speak English.", answer: "No hables inglés." },
      ],
    },
  ],

  "present-uses": [
    {
      id: "scheduled-present",
      scenario: "the present for agreed near-future plans",
      kind: "fill",
      base: { prompt: "Mañana ___ al médico.", answer: "voy", hint: "Plans already on the calendar stay in the present: mañana voy al médico." },
      variations: [
        { prompt: "El autobús ___ a las ocho. (salir)", answer: "sale", en: "The bus leaves at eight." },
      ],
    },
    {
      id: "desde-present",
      scenario: "desde + point → plain present (I've lived … since)",
      kind: "fill",
      base: { prompt: "___ en California desde 1998. (I've lived — NOT he vivido)", answer: "Vivo", hint: "Time that started in the past and still runs stays in the PRESENT: vivo desde 1998." },
      variations: [
        { prompt: "___ español desde enero. (estudiar, yo)", answer: "Estudio", en: "I've been studying Spanish since January." },
      ],
    },
    {
      id: "desde-hace",
      scenario: "desde hace + duration → plain present (I've been … for)",
      kind: "fill",
      base: { prompt: "___ español desde hace tres meses. (estudiar, yo)", answer: "Estudio", hint: "desde = since (a point); desde hace = for (a duration up to now). Both plain present." },
      variations: [
        { prompt: "___ aquí desde hace dos años. (trabajar, yo)", answer: "Trabajo", en: "I've been working here for two years." },
      ],
    },
    {
      id: "translate-present-uses",
      scenario: "desde patterns in a full sentence",
      kind: "translate",
      base: { prompt: "I've studied Spanish since January.", answer: "Estudio español desde enero." },
      variations: [
        { prompt: "I've been working here for three months.", answer: "Trabajo aquí desde hace tres meses." },
      ],
    },
  ],

  "subjunctive-regular": [
    {
      id: "subj-ar",
      scenario: "-ar verbs swap to e-endings",
      kind: "fill",
      base: { prompt: "Espero que ___ (trabajar, tú) mañana.", answer: "trabajes", hint: "-ar takes e-endings: trabaje, trabajes… (the opposite of the indicative)." },
      variations: [
        { prompt: "Espero que ___ (hablar, nosotros) español.", answer: "hablemos", en: "I hope we speak Spanish." },
      ],
    },
    {
      id: "subj-er-ir",
      scenario: "-er/-ir verbs swap to a-endings",
      kind: "fill",
      base: { prompt: "Quiero que ___ (comer, tú) bien.", answer: "comas", hint: "-er/-ir take a-endings: coma, comas, comamos, coman." },
      variations: [
        { prompt: "Espero que ___ (vivir, tú) aquí.", answer: "vivas", en: "I hope you live here." },
      ],
    },
    {
      id: "subj-small-irregulars",
      scenario: "esté, dé, sea, vea — accents on top of regular endings",
      kind: "fill",
      base: { prompt: "Puede que ___ en casa. (estar)", answer: "esté", hint: "estar → esté; dar → dé; ser → sea; ver → vea." },
      variations: [
        { prompt: "Espero que la comida ___ buena. (ser)", answer: "sea", en: "I hope the food is good." },
      ],
    },
    {
      id: "translate-subjunctive",
      scenario: "wish trigger + subjunctive in a full sentence",
      kind: "translate",
      base: { prompt: "I hope you eat well.", answer: "Espero que comas bien." },
      variations: [
        { prompt: "I want you to speak Spanish.", answer: "Quiero que hables español." },
      ],
    },
  ],

  "future-forms-contrast": [
    {
      id: "plan-ir-a",
      scenario: "current plans → ir a + infinitive",
      kind: "fill",
      base: { prompt: "Este año ___ (estudiar, nosotros — plan) español.", answer: "vamos a estudiar", hint: "Near, planned → ir a: vamos a estudiar." },
      variations: [
        { prompt: "Esta noche ___ (comer, yo — plan) en casa.", answer: "voy a comer", en: "Tonight I'm going to eat at home." },
      ],
    },
    {
      id: "far-future",
      scenario: "farther-out events and predictions → simple future",
      kind: "fill",
      base: { prompt: "El año que viene ___ (vivir, yo) en California.", answer: "viviré", hint: "Farther out or speculative → simple future: viviré, hará frío." },
      variations: [
        { prompt: "Creo que ___ frío mañana. (hacer)", answer: "hará", en: "I think it'll be cold tomorrow." },
      ],
    },
    {
      id: "scheduled",
      scenario: "scheduled, on the calendar → plain present",
      kind: "fill",
      base: { prompt: "Mañana ___ al cine. (ir, yo — on the calendar)", answer: "voy", hint: "Already scheduled → present: mañana voy al cine." },
      variations: [
        { prompt: "El tren ___ a las ocho. (salir)", answer: "sale", en: "The train leaves at eight." },
      ],
    },
    {
      id: "translate-contrast",
      scenario: "stacking the three futures in one sentence",
      kind: "translate",
      base: { prompt: "This year I'm going to work, but next year I'll study.", answer: "Este año voy a trabajar, pero el año que viene estudiaré." },
      variations: [
        { prompt: "Tomorrow I'm going to the cinema.", answer: "Mañana voy al cine." },
      ],
    },
  ],

  "perfect-vs-preterite": [
    {
      id: "open-window",
      scenario: "open windows (hoy, esta semana) take the perfect",
      kind: "fill",
      base: { prompt: "Esta semana ___ leído una novela. (yo)", answer: "he", hint: "The window is still open → perfect: he leído." },
      variations: [
        { prompt: "Hoy ___ comido bien. (nosotros)", answer: "hemos", en: "Today we've eaten well." },
      ],
    },
    {
      id: "closed-window",
      scenario: "closed windows (ayer, la semana pasada) take the preterite",
      kind: "fill",
      base: { prompt: "La semana pasada ___ dos novelas. (leer, yo)", answer: "leí", hint: "The window is closed → preterite: leí, comí, trabajé." },
      variations: [
        { prompt: "Ayer ___ (trabajar, yo) en casa.", answer: "trabajé", en: "Yesterday I worked at home." },
      ],
    },
    {
      id: "translate-window",
      scenario: "the window question in a full sentence",
      kind: "translate",
      base: { prompt: "What have you read this week?", answer: "¿Qué has leído esta semana?" },
      variations: [
        { prompt: "What did you eat yesterday?", answer: "¿Qué comiste ayer?" },
      ],
    },
  ],

  "imperfect-subjunctive": [
    {
      id: "ra-derivation",
      scenario: "ellos preterite minus -ron + -ra",
      kind: "fill",
      base: { prompt: "Quería que ___ (escribir, tú) ayer.", answer: "escribieras", hint: "trabajaron → trabajara; the endings carry no written accents (except nosotros: habláramos)." },
      variations: [
        { prompt: "Esperaba que mi madre ___ (hacer) la comida.", answer: "hiciera", en: "I was hoping my mother would make the food." },
      ],
    },
    {
      id: "ra-irregular-stems",
      scenario: "same stems as the preterite irregulars: tuviera, fuera, estuviera",
      kind: "fill",
      base: { prompt: "Si ___ dinero... (tener, yo)", answer: "tuviera", hint: "tuviera, estuviera, hiciera, pudiera, quisiera, viniera, fuera — the preterite stems ride along." },
      variations: [
        { prompt: "Quería que ___ mi amigo. (ser, él)", answer: "fuera", en: "I wanted him to be my friend." },
      ],
    },
    {
      id: "past-doubt",
      scenario: "past wishes, doubt, unreal conditions",
      kind: "fill",
      base: { prompt: "Quizá ___ cansado. (estar, él)", answer: "estuviera", hint: "Past wishes, doubt, unreal if-clauses all pull the imperfect subjunctive." },
      variations: [
        { prompt: "Me encantaría que ___ (venir, tú).", answer: "vinieras", en: "I'd love it if you came." },
      ],
    },
    {
      id: "translate-imperfect-subj",
      scenario: "past wish in a full sentence",
      kind: "translate",
      base: { prompt: "I wanted you to come.", answer: "Quería que vinieras." },
      variations: [
        { prompt: "Maybe he was tired.", answer: "Quizá estuviera cansado.", accept: ["Quizá estaba cansado."] },
      ],
    },
  ],

  "definite-article-uses": [
    {
      id: "titles",
      scenario: "el with titles when talking ABOUT someone (dropped when addressing)",
      kind: "fill",
      base: { prompt: "___ señor Alonso es mi jefe.", answer: "El", hint: "Titles take the article when talking about someone; drop it in person: Buenos días, señor Alonso." },
      variations: [
        { prompt: "___ doctora Ríos trabaja aquí.", answer: "La", en: "Doctor Ríos works here." },
      ],
    },
    {
      id: "hour-weekday",
      scenario: "a las + hour; el + weekday; los + habitual weekday",
      kind: "fill",
      base: { prompt: "___ domingos trabajo en casa.", answer: "Los", hint: "los domingos = every Sunday; el lunes = this coming Monday; a las nueve = at nine." },
      variations: [
        { prompt: "___ lunes voy al cine.", answer: "El", en: "On Monday I'm going to the cinema." },
      ],
    },
    {
      id: "instruments-sports",
      scenario: "tocar EL piano, but jugar AL fútbol",
      kind: "fill",
      base: { prompt: "Mi hermana toca ___ piano.", answer: "el", hint: "Instruments take el: tocar el piano. Sports take a: jugar al fútbol." },
      variations: [
        { prompt: "Jugar ___ fútbol es divertido.", answer: "al", en: "Playing football is fun." },
      ],
    },
    {
      id: "translate-article-uses",
      scenario: "the article's extra jobs in a sentence",
      kind: "translate",
      base: { prompt: "On Saturdays I play the piano.", answer: "Los sábados toco el piano." },
      variations: [
        { prompt: "The party is at nine.", answer: "La fiesta es a las nueve." },
      ],
    },
  ],

  "indefinite-determiners": [
    {
      id: "todos",
      scenario: "todo/toda/todos/todas — the whole group",
      kind: "fill",
      base: { prompt: "___ mis libros están en casa.", answer: "Todos", hint: "todo agrees: todos mis libros, toda la familia." },
      variations: [
        { prompt: "___ la familia vive aquí.", answer: "Toda", en: "The whole family lives here." },
      ],
    },
    {
      id: "algun-ningun",
      scenario: "algún/ningún shorten before masculine singular",
      kind: "fill",
      base: { prompt: "___ día viviré en California. (someday)", answer: "Algún", hint: "algún libro, ningún gato — the -o drops before a masculine singular noun." },
      variations: [
        { prompt: "___ gato duerme en la mesa. (not a single one)", answer: "Ningún", en: "No cat sleeps on the table." },
      ],
    },
    {
      id: "otro",
      scenario: "otro = another one — never with an article",
      kind: "fill",
      base: { prompt: "Quiero ___ sopa, por favor. (another)", answer: "otra", hint: "otro libro — NEVER un otro libro. English 'another' already contains 'an'." },
      variations: [
        { prompt: "Enséñeme ___ libros. (other ones — different)", answer: "otros", en: "Show me other books." },
      ],
    },
    {
      id: "translate-determiners",
      scenario: "group words in a full sentence",
      kind: "translate",
      base: { prompt: "Another coffee, please.", answer: "Otro café, por favor." },
      variations: [
        { prompt: "Someday I'll live in California.", answer: "Algún día viviré en California." },
      ],
    },
  ],

  "reflexive-pronouns": [
    {
      id: "reflexive-pronoun-forms",
      scenario: "me, te, se, nos, os, se — doer and receiver are the same",
      kind: "fill",
      base: { prompt: "Ricardo ___ afeita todas las mañanas.", answer: "se", hint: "me ducho, te lavas, se afeita, nos acostamos, os levantáis, se levantan." },
      variations: [
        { prompt: "Nosotros ___ acostamos a las diez.", answer: "nos", en: "We go to bed at ten." },
      ],
    },
    {
      id: "body-article-clicks",
      scenario: "body parts take el/la — the reflexive pronoun already says whose",
      kind: "fill",
      base: { prompt: "Me lavo ___ pelo.", answer: "el", hint: "Not mi pelo — me lavo EL pelo: the pronoun marks the owner, the article marks the part." },
      variations: [
        { prompt: "Se pone ___ chaqueta.", answer: "la", en: "He puts on his jacket." },
      ],
    },
    {
      id: "reciprocal",
      scenario: "nos/se can mean each other",
      kind: "fill",
      base: { prompt: "___ queremos mucho.", answer: "Nos", hint: "nos queremos = we love each other (or ourselves) — context decides." },
      variations: [
        { prompt: "___ vemos mañana. (each other — we)", answer: "Nos", en: "We'll see each other tomorrow." },
      ],
    },
    {
      id: "translate-reflexive-pronouns",
      scenario: "reflexive pronouns in a full sentence",
      kind: "translate",
      base: { prompt: "We get up late.", answer: "Nos levantamos tarde." },
      variations: [
        { prompt: "She washes her hands.", answer: "Se lava las manos." },
      ],
    },
  ],

  "place-prepositions": [
    {
      id: "position-pairs",
      scenario: "encima de / debajo de / dentro de",
      kind: "fill",
      base: { prompt: "El libro está ___ la mesa. (on top of)", answer: "encima de", hint: "They're phrases, not single words — the de follows: encima de, debajo de, dentro de." },
      variations: [
        { prompt: "El gato está ___ la silla. (under)", answer: "debajo de", en: "The cat is under the chair." },
      ],
    },
    {
      id: "cerca-lejos",
      scenario: "cerca de / lejos de (and del contraction)",
      kind: "fill",
      base: { prompt: "Vivimos ___ la escuela. (near)", answer: "cerca de", hint: "cerca de la escuela; cerca DEL centro (de + el)." },
      variations: [
        { prompt: "El cine está cerca ___ centro.", answer: "del", en: "The cinema is near downtown." },
      ],
    },
    {
      id: "estar-location-prep",
      scenario: "location compounds ride with estar",
      kind: "fill",
      base: { prompt: "El coche está ___ la casa. (far from)", answer: "lejos de", hint: "Location is estar territory: está lejos de…" },
      variations: [
        { prompt: "El hotel está ___ del centro. (next to — al lado)", answer: "al lado", en: "The hotel is next to downtown.", accept: ["al lado"] },
      ],
    },
    {
      id: "translate-place-preps",
      scenario: "compound prepositions in a sentence",
      kind: "translate",
      base: { prompt: "We live near the cinema.", answer: "Vivimos cerca del cine." },
      variations: [
        { prompt: "The cat is inside the box.", answer: "El gato está dentro de la caja." },
      ],
    },
  ],

  "demonstratives": [
    {
      id: "three-distances",
      scenario: "este (near me) / ese (near you) / aquel (far from both)",
      kind: "fill",
      base: { prompt: "___ gato es negro. (this)", answer: "Este", hint: "este/esta here; ese/esa there (by you); aquel/aquella far from both." },
      variations: [
        { prompt: "___ libro es viejo. (that one — far away)", answer: "Aquel", en: "That book (over there) is old." },
      ],
    },
    {
      id: "demonstrative-agreement",
      scenario: "full agreement, with a noun or alone",
      kind: "fill",
      base: { prompt: "___ chica es amiga de Ana. (that girl — near you)", answer: "Esa", hint: "Ese/esa agree with the noun; they also stand alone: ¿este o ese?" },
      variations: [
        { prompt: "___ casas son pequeñas. (those — far from both)", answer: "Aquellas", en: "Those houses (far away) are small." },
      ],
    },
    {
      id: "time-pointing",
      scenario: "este año (now) / ese año (that mentioned past) / aquel verano (remote)",
      kind: "fill",
      base: { prompt: "___ año estudio mucho. (this year)", answer: "Este", hint: "Time points too: este año = now; aquel verano = a remote past." },
      variations: [
        { prompt: "___ verano trabajé mucho. (that summer — remote)", answer: "Aquel", en: "That summer I worked a lot." },
      ],
    },
    {
      id: "translate-demonstratives",
      scenario: "demonstratives in a full sentence",
      kind: "translate",
      base: { prompt: "This house is small and that one (near you) is big.", answer: "Esta casa es pequeña y esa es grande." },
      variations: [
        { prompt: "This year I'm studying a lot.", answer: "Este año estudio mucho." },
      ],
    },
  ],

  "quantity-words": [
    {
      id: "mucho-poco",
      scenario: "mucho/poco with full agreement",
      kind: "fill",
      base: { prompt: "No tengo ___ tiempo. (a lot)", answer: "mucho", hint: "mucho/a, muchos/as agree with the noun: mucho tiempo, muchas personas." },
      variations: [
        { prompt: "Tengo ___ tiempo. (little)", answer: "poco", en: "I have little time." },
        { prompt: "Hay ___ personas. (many)", answer: "muchas", en: "There are many people." },
      ],
    },
    {
      id: "demasiado-suficiente",
      scenario: "demasiado (too much) and suficiente(s)",
      kind: "fill",
      base: { prompt: "Hay ___ gente en el cine. (too much)", answer: "demasiada", hint: "demasiado agrees: demasiada gente; suficiente pan, suficientes sillas." },
      variations: [
        { prompt: "Hay ___ sillas. (enough)", answer: "suficientes", en: "There are enough chairs." },
      ],
    },
    {
      id: "alguien-nadie",
      scenario: "alguien/algo vs nadie/nada",
      kind: "fill",
      base: { prompt: "___ está en casa. (someone)", answer: "Alguien", hint: "alguien = someone; algo = something; nadie = no one; nada = nothing." },
      variations: [
        { prompt: "No hay ___ en casa. (no one)", answer: "nadie", en: "There's no one at home." },
      ],
    },
    {
      id: "translate-quantity",
      scenario: "quantity words in a full sentence",
      kind: "translate",
      base: { prompt: "I have little time.", answer: "Tengo poco tiempo." },
      variations: [
        { prompt: "Someone is at home.", answer: "Alguien está en casa." },
      ],
    },
  ],

  "por-vs-para": [
    {
      id: "para-recipient",
      scenario: "para = the arrow's tip: recipient, destination, deadline, opinion",
      kind: "fill",
      base: { prompt: "Este libro es ___ mi hermana. (for)", answer: "para", hint: "para = the target: who it's for, where it lands, the deadline, the opinion (para mí)." },
      variations: [
        { prompt: "Salimos ___ la escuela a las ocho. (destination)", answer: "para", en: "We leave for school at eight." },
        { prompt: "___ mí, es imposible. (in my opinion)", answer: "Para", en: "For me, it's impossible." },
      ],
    },
    {
      id: "por-cause-means",
      scenario: "por = the arrow's path: cause, means, exchange",
      kind: "fill",
      base: { prompt: "Gracias ___ la comida. (the reason for the thanks)", answer: "por", hint: "por = why it flew, how it traveled: thanks FOR, by means of, in exchange." },
      variations: [
        { prompt: "Paga cinco euros ___ el libro. (in exchange)", answer: "por", en: "He pays five euros for the book." },
        { prompt: "Llámame ___ teléfono. (by means of)", answer: "por", en: "Call me by phone." },
      ],
    },
    {
      id: "por-duration",
      scenario: "por for a stretch of time (trabajo por la noche)",
      kind: "fill",
      base: { prompt: "Trabajo ___ la noche.", answer: "por", hint: "A stretch of time (in the night hours) → por; a deadline (by eight) → para." },
      variations: [
        { prompt: "Estudio ___ la mañana. (a stretch of time)", answer: "por", en: "I study in the morning." },
      ],
    },
    {
      id: "translate-por-para",
      scenario: "choosing the compass in a full sentence",
      kind: "translate",
      base: { prompt: "This book is for my sister.", answer: "Este libro es para mi hermana." },
      variations: [
        { prompt: "Thank you for the food.", answer: "Gracias por la comida." },
      ],
    },
  ],

  "noun-pronominalization": [
    {
      id: "el-blue-one",
      scenario: "the specific one: el/la + adjective standing alone",
      kind: "fill",
      base: { prompt: "¿Qué libro te gusta? — ___ azul. (the blue one)", answer: "El", hint: "The article stands in for the noun: el azul = that specific blue one." },
      variations: [
        { prompt: "___ pequeña es mía. (the small one — fem)", answer: "La", en: "The small one is mine." },
      ],
    },
    {
      id: "uno-small-one",
      scenario: "a kind, not specific: uno/una + adjective",
      kind: "fill",
      base: { prompt: "Quiero un coche... ___ pequeño. (a small one)", answer: "uno", hint: "uno pequeño = a small one, whichever — the same el/uno split, standing alone." },
      variations: [
        { prompt: "Necesito ___ grande. (a big one — fem, una casa)", answer: "una", en: "I need a big one." },
      ],
    },
    {
      id: "agreement-hidden-noun",
      scenario: "the adjective agrees with the hidden noun",
      kind: "fill",
      base: { prompt: "___ pequeñas son mías. (the small ones — fem plural)", answer: "Las", hint: "las pequeñas — the article and adjective both carry the hidden noun's gender and number." },
      variations: [
        { prompt: "___ alto es mi hermano. (the tall one — masc)", answer: "El", en: "The tall one is my brother." },
      ],
    },
    {
      id: "translate-pronominalization",
      scenario: "standing-in nouns in a full sentence",
      kind: "translate",
      base: { prompt: "I don't want this book; I want a new one.", answer: "No quiero este libro; quiero uno nuevo." },
      variations: [
        { prompt: "Which car do you want? — The small one.", answer: "¿Qué coche quieres? — El pequeño." },
      ],
    },
  ],

  "prepositional-pronouns": [
    {
      id: "stressed-forms",
      scenario: "after a preposition: mí, ti, él, ella — not me, te",
      kind: "fill",
      base: { prompt: "Este regalo es para ___ (me).", answer: "mí", hint: "Prepositions take the stressed forms: para mí, para ti, con él, con ella." },
      variations: [
        { prompt: "Quiero hablar con ___ (her).", answer: "ella", en: "I want to talk with her." },
        { prompt: "¿Qué has hecho con ___ (him)?", answer: "él", en: "What have you done with him?" },
      ],
    },
    {
      id: "conmigo-contigo",
      scenario: "con fuses: conmigo, contigo",
      kind: "fill",
      base: { prompt: "¿Vienes ___ al cine? (with me)", answer: "conmigo", hint: "con + mí → conmigo; con + ti → contigo — one word each." },
      variations: [
        { prompt: "Soy muy feliz ___ (with you).", answer: "contigo", en: "I'm very happy with you." },
      ],
    },
    {
      id: "stubborn-three",
      scenario: "entre, según keep the subject pronouns",
      kind: "fill",
      base: { prompt: "___ tú, todo es fácil. (according to)", answer: "Según", hint: "entre, según, excepto keep yo/tú: según tú, entre yo y tú." },
      variations: [
        { prompt: "___ yo y tú, es fácil. (between)", answer: "Entre", en: "Between you and me, it's easy." },
      ],
    },
    {
      id: "translate-prep-pronouns",
      scenario: "stressed pronouns in a full sentence",
      kind: "translate",
      base: { prompt: "The gift is for me.", answer: "El regalo es para mí." },
      variations: [
        { prompt: "Are you coming with me?", answer: "¿Vienes conmigo?" },
      ],
    },
  ],

  "frequency-adverbs": [
    {
      id: "frequency-dial",
      scenario: "siempre / a veces / de vez en cuando / nunca",
      kind: "fill",
      base: { prompt: "___ estudio por la noche. (always)", answer: "Siempre", hint: "The dial: siempre → a menudo → a veces → de vez en cuando → casi nunca → nunca." },
      variations: [
        { prompt: "___ bebo café. (sometimes)", answer: "A veces", en: "Sometimes I drink coffee." },
        { prompt: "Voy al cine ___ (often).", answer: "a menudo", en: "I often go to the cinema." },
      ],
    },
    {
      id: "placement-free",
      scenario: "frequency adverbs can sit front, middle, or end",
      kind: "fill",
      base: { prompt: "Estudio por la noche ___. (always — at the end)", answer: "siempre", hint: "Placement is free: siempre estudio = estudio siempre." },
      variations: [
        { prompt: "___ comemos pescado. (we eat fish once in a while — de vez en cuando)", answer: "De vez en cuando", en: "Once in a while we eat fish." },
      ],
    },
    {
      id: "nunca-double-negative",
      scenario: "nunca stacks: nunca bebo = no bebo nunca",
      kind: "fill",
      base: { prompt: "No bebo café ___. (never — at the end)", answer: "nunca", hint: "Like the other negation words: nunca before the verb drops the no; after it, both stay." },
      variations: [
        { prompt: "___ como carne. (never — before the verb)", answer: "Nunca", en: "I never eat meat." },
      ],
    },
    {
      id: "translate-frequency",
      scenario: "frequency in a full sentence",
      kind: "translate",
      base: { prompt: "I always study at night.", answer: "Siempre estudio por la noche.", accept: ["Estudio siempre por la noche."] },
      variations: [
        { prompt: "My mother never goes out at night.", answer: "Mi madre nunca sale en la noche.", accept: ["Mi madre no sale nunca en la noche."] },
      ],
    },
  ],

  "quantity-adverbs": [
    {
      id: "muy-adjectives",
      scenario: "muy only for adjectives and adverbs",
      kind: "fill",
      base: { prompt: "Mi hermana es ___ alta. (very)", answer: "muy", hint: "muy never touches a noun: muy alta, muy bien — but MUCHO frío." },
      variations: [
        { prompt: "Hablas ___ bien. (very)", answer: "muy", en: "You speak very well." },
      ],
    },
    {
      id: "mucho-nouns",
      scenario: "mucho/a for quantities of nouns (with agreement)",
      kind: "fill",
      base: { prompt: "Tengo ___ libros. (many)", answer: "muchos", hint: "Nouns take mucho/a/muchos/as with agreement: mucho frío, muchos libros." },
      variations: [
        { prompt: "No tengo ___ tiempo. (much)", answer: "mucho", en: "I don't have much time." },
      ],
    },
    {
      id: "verb-mucho",
      scenario: "with the verb: fixed form, no agreement (trabajo mucho)",
      kind: "fill",
      base: { prompt: "Trabajo ___. (a lot)", answer: "mucho", hint: "With the verb it's frozen: trabajo mucho, come poco, hablas demasiado." },
      variations: [
        { prompt: "Come ___. (little)", answer: "poco", en: "He eats little." },
      ],
    },
    {
      id: "intensifier-isimo",
      scenario: "-ísimo = very + adjective (facilísimo, altísima)",
      kind: "fill",
      base: { prompt: "El libro es ___ (very easy — intensifier).", answer: "facilísimo", hint: "alta → altísima; fácil → facilísimo (the accent rules apply)." },
      variations: [
        { prompt: "Mi hermana es ___ (very tall — intensifier).", answer: "altísima", en: "My sister is very tall." },
      ],
    },
    {
      id: "translate-quantity-adverbs",
      scenario: "quantity words in a full sentence",
      kind: "translate",
      base: { prompt: "I work quite a lot.", answer: "Trabajo bastante." },
      variations: [
        { prompt: "The coffee is very hot.", answer: "El café está muy caliente." },
      ],
    },
  ],

  "manner-adverbs": [
    {
      id: "mente-formula",
      scenario: "feminine adjective + mente; accents survive",
      kind: "fill",
      base: { prompt: "Ella habla ___ (slowly — lenta)", answer: "lentamente", hint: "lenta + mente; fácil → fácilmente keeps its accent." },
      variations: [
        { prompt: "Abro la puerta ___ (easily — fácil)", answer: "fácilmente", en: "I open the door easily." },
      ],
    },
    {
      id: "bien-mal",
      scenario: "the two irregulars: bien, mal",
      kind: "fill",
      base: { prompt: "Hablas español muy ___ (well).", answer: "bien", hint: "bueno → bien, malo → mal — memorize the pairs." },
      variations: [
        { prompt: "Duermo ___ (badly).", answer: "mal", en: "I sleep badly." },
      ],
    },
    {
      id: "adverb-comparison",
      scenario: "más/menos + adverb + que; tan … como; mejor/peor",
      kind: "fill",
      base: { prompt: "Habla ___, por favor. (louder)", answer: "más alto", hint: "Same compass as adjectives, no agreement: más alto, tan rápido como, mejor." },
      variations: [
        { prompt: "Susana dibuja ___ que yo. (better)", answer: "mejor", en: "Susana draws better than me." },
        { prompt: "Corre ___ rápido ___ tú. (as fast as)", answer: "tan, como", accept: ["tan, como"], en: "He runs as fast as you." },
      ],
    },
    {
      id: "translate-manner",
      scenario: "manner adverbs in a full sentence",
      kind: "translate",
      base: { prompt: "She sings very well.", answer: "Canta muy bien." },
      variations: [
        { prompt: "Speak louder, please.", answer: "Habla más alto, por favor." },
      ],
    },
  ],

  "verb-prepositions": [
    {
      id: "pensar-en",
      scenario: "pensar en — the preposition is part of the verb",
      kind: "fill",
      base: { prompt: "Pienso ___ mi familia. (about)", answer: "en", hint: "The preposition is glued on: pensar EN, soñar CON, volver A, ayudar A, encargarse DE." },
      variations: [
        { prompt: "Sueño ___ mi casa nueva. (about)", answer: "con", en: "I dream about my new house." },
      ],
    },
    {
      id: "volver-a",
      scenario: "volver a + infinitive = to do it again",
      kind: "fill",
      base: { prompt: "___ a leer el libro. (I read it again)", answer: "Vuelvo", hint: "A free 're-' prefix: vuelvo a leer = I read it AGAIN." },
      variations: [
        { prompt: "¿Me ayudas ___ limpiar? (the preposition)", answer: "a", en: "Will you help me clean?" },
      ],
    },
    {
      id: "encargarse-de",
      scenario: "encargarse de — and the de que + subjunctive bridge",
      kind: "fill",
      base: { prompt: "Me encargo ___ la comida. (of)", answer: "de", hint: "encargarse DE; with a clause the preposition sits before que: me encargo de que venga." },
      variations: [
        { prompt: "Me encargo de ___ venga. (that he comes — the bridge word)", answer: "que", en: "I'll take care of him coming." },
      ],
    },
    {
      id: "translate-verb-preps",
      scenario: "verb-preposition pairs in a full sentence",
      kind: "translate",
      base: { prompt: "I think about my mother every night.", answer: "Pienso en mi madre cada noche." },
      variations: [
        { prompt: "I dream about California.", answer: "Sueño con California." },
      ],
    },
  ],

  "connectors": [
    {
      id: "y-e-shift",
      scenario: "y → e before i-/hi- words",
      kind: "fill",
      base: { prompt: "Isabel ___ Ignacio trabajan aquí.", answer: "e", hint: "y changes to e before i-/hi- sounds: madre e hija." },
      variations: [
        { prompt: "Trabajo ___ estudio. (and — no shift needed)", answer: "y", en: "I work and study." },
      ],
    },
    {
      id: "o-u-shift",
      scenario: "o → u before o-/ho- words",
      kind: "fill",
      base: { prompt: "¿Siete ___ ocho? (or)", answer: "u", hint: "o changes to u before o-/ho-: siete u ocho." },
      variations: [
        { prompt: "¿Café ___ té? (or)", answer: "o", en: "Coffee or tea?" },
      ],
    },
    {
      id: "pero-ni",
      scenario: "pero for contrast; ni joins negatives",
      kind: "fill",
      base: { prompt: "No como carne ___ pescado. (neither)", answer: "ni", hint: "ni = the negative 'and': no… ni… stacks like the negation words." },
      variations: [
        { prompt: "Es caro, ___ lo compro. (but)", answer: "pero", en: "It's expensive, but I buy it." },
      ],
    },
    {
      id: "porque",
      scenario: "porque = the reason (never the accented question form)",
      kind: "fill",
      base: { prompt: "Estudio ___ quiero viajar. (because)", answer: "porque", hint: "porque = because (answer); ¿por qué? = why (question) — the tilde is the whole difference." },
      variations: [
        { prompt: "¿___ estudias? (why — the question)", answer: "Por qué", en: "Why do you study?" },
      ],
    },
    {
      id: "translate-connectors",
      scenario: "connectors in a full sentence",
      kind: "translate",
      base: { prompt: "I study Spanish and I work in a bank.", answer: "Estudio español y trabajo en un banco." },
      variations: [
        { prompt: "I don't like coffee, but I love tea.", answer: "No me gusta el café, pero me encanta el té." },
      ],
    },
  ],

  "infinitive-uses": [
    {
      id: "infinitive-noun",
      scenario: "the infinitive acts as a masculine noun (fumar es malo)",
      kind: "fill",
      base: { prompt: "___ es malo. (smoking)", answer: "Fumar", hint: "The -ar/-er/-ir form is the noun: fumar es malo, ver es creer." },
      variations: [
        { prompt: "___ es bueno. (reading — leer)", answer: "Leer", en: "Reading is good." },
      ],
    },
    {
      id: "deber-soler",
      scenario: "deber + inf = should; soler + inf = usually do",
      kind: "fill",
      base: { prompt: "___ comer en casa. (I usually — soler)", answer: "Suelo", hint: "deber = should, ought; soler = to usually do (suelo comer)." },
      variations: [
        { prompt: "___ llamar a tu madre. (you should)", answer: "Debes", en: "You should call your mother." },
      ],
    },
    {
      id: "acabar-ponerse",
      scenario: "acabar de = just did; ponerse a = get started",
      kind: "fill",
      base: { prompt: "El autobús ___ salir. (has just)", answer: "acaba de", hint: "acabar de + infinitive = to have just done it; ponerse a = to start doing." },
      variations: [
        { prompt: "Me ___ a trabajar. (I get started)", answer: "pongo", en: "I get to work." },
      ],
    },
    {
      id: "translate-infinitive-uses",
      scenario: "infinitive expressions in a full sentence",
      kind: "translate",
      base: { prompt: "Smoking is bad.", answer: "Fumar es malo." },
      variations: [
        { prompt: "I usually eat at home.", answer: "Suelo comer en casa." },
      ],
    },
  ],

  "gerund-uses": [
    {
      id: "simultaneous",
      scenario: "the gerund marks an action on the same clock as the main verb",
      kind: "fill",
      base: { prompt: "Estudio ___ música. (listening — escuchar)", answer: "escuchando", hint: "The gerund = at the same time as: estudio escuchando música." },
      variations: [
        { prompt: "Salió ___ por teléfono. (talking — hablar)", answer: "hablando", en: "She left talking on the phone." },
      ],
    },
    {
      id: "gerund-forms",
      scenario: "-ando/-iendo, the y-forms (leyendo, oyendo, yendo)",
      kind: "fill",
      base: { prompt: "Estoy ___ la radio. (oír)", answer: "oyendo", hint: "leer → leyendo, oír → oyendo, ir → yendo — the i becomes y between vowels." },
      variations: [
        { prompt: "Sigo ___ el libro. (leer → reading)", answer: "leyendo", en: "I keep reading the book." },
      ],
    },
    {
      id: "not-a-noun",
      scenario: "Spanish never uses the gerund as a noun (ver, not viendo)",
      kind: "translate",
      base: { prompt: "Seeing is believing.", answer: "Ver es creer.", hint: "As a noun, the INFINITIVE does the job — never the gerund." },
      variations: [
        { prompt: "Smoking is bad.", answer: "Fumar es malo." },
      ],
    },
    {
      id: "translate-gerund",
      scenario: "simultaneous actions in a full sentence",
      kind: "translate",
      base: { prompt: "She left talking on the phone.", answer: "Salió hablando por teléfono." },
      variations: [
        { prompt: "I study listening to music.", answer: "Estudio escuchando música." },
      ],
    },
  ],

  "participle-uses": [
    {
      id: "adjective-agrees",
      scenario: "as an adjective the participle agrees (cerrado → cerrada → cerradas)",
      kind: "fill",
      base: { prompt: "El restaurante está ___ (closed).", answer: "cerrado", hint: "With estar/ser it acts like an adjective: cerrado, cerrada, cerradas." },
      variations: [
        { prompt: "La caja está ___ (open).", answer: "abierta", en: "The box is open." },
        { prompt: "Las puertas están ___ (closed).", answer: "cerradas", en: "The doors are closed." },
      ],
    },
    {
      id: "irregular-participles",
      scenario: "the irregular set: hecho, visto, vuelto, puesto, escrito…",
      kind: "fill",
      base: { prompt: "La comida está ___ (hacer → made/done).", answer: "hecha", hint: "hecho → hecha; abierto, escrito, visto, vuelto, muerto, roto also agree." },
      variations: [
        { prompt: "El libro está ___ (escribir → written).", answer: "escrito", en: "The book is written." },
      ],
    },
    {
      id: "frozen-haber",
      scenario: "with haber the participle never changes",
      kind: "fill",
      base: { prompt: "Mis padres han ___ (volver → returned).", answer: "vuelto", hint: "In compound tenses the participle is frozen: han vuelto — even with 'mis padres'." },
      variations: [
        { prompt: "Ellas han ___ la comida. (hacer)", answer: "hecho", en: "They have made the food." },
      ],
    },
    {
      id: "state-vs-event",
      scenario: "estar + participle = state now; haber + participle = the event",
      kind: "translate",
      base: { prompt: "The doors are open.", answer: "Las puertas están abiertas.", hint: "State (están abiertas) vs event (han abierto) — the estar/ser fork again." },
      variations: [
        { prompt: "My parents have returned.", answer: "Mis padres han vuelto." },
      ],
    },
  ],

  "pluscuamperfecto": [
    {
      id: "habia-forms",
      scenario: "imperfect haber + participle: había, habías, había…",
      kind: "fill",
      base: { prompt: "Antes de las ocho, yo ya ___ (comer).", answer: "había comido", hint: "había + participle — the earlier stamp on the past time-line." },
      variations: [
        { prompt: "Cuando llegué, ellos ya ___ (comer).", answer: "habían comido", en: "When I arrived, they had already eaten." },
      ],
    },
    {
      id: "earlier-past",
      scenario: "one past action completed BEFORE another past action",
      kind: "fill",
      base: { prompt: "Cuando llegué al banco, ya ___ (cerrar).", answer: "había cerrado", hint: "The bank closed first (había cerrado), I arrived second (llegué)." },
      variations: [
        { prompt: "Mi madre ___ la comida cuando llegué. (hacer)", answer: "había hecho", en: "My mother had made the food when I arrived." },
      ],
    },
    {
      id: "ya-antes-companions",
      scenario: "ya and antes de are its favorite companions",
      kind: "fill",
      base: { prompt: "No lo conocí: se ___ afeitado la cabeza.", answer: "había", hint: "The shaving came before my seeing — pluscuamperfecto stamps it earlier." },
      variations: [
        { prompt: "___ de las ocho, ya había comido. (before)", answer: "Antes", en: "Before eight, I had already eaten." },
      ],
    },
    {
      id: "translate-pluscuamperfecto",
      scenario: "the past before the past in a full sentence",
      kind: "translate",
      base: { prompt: "When I arrived, it had already closed.", answer: "Cuando llegué, ya había cerrado." },
      variations: [
        { prompt: "Before eight, I had already eaten.", answer: "Antes de las ocho, ya había comido." },
      ],
    },
  ],

  "exclamations": [
    {
      id: "que-adj",
      scenario: "¡Qué…! with an adjective — inverted word order",
      kind: "fill",
      base: { prompt: "¡___ grande es el perro! (how big)", answer: "Qué", hint: "¡Qué + adjective — and the adjective jumps ahead: ¡Qué grande es el perro!" },
      variations: [
        { prompt: "¡___ frío hace! (how)", answer: "Qué", en: "How cold it is!" },
      ],
    },
    {
      id: "cuentos",
      scenario: "¡Cuánto…! for how much/how many",
      kind: "fill",
      base: { prompt: "¡___ libros! (how many)", answer: "Cuántos", hint: "¡Cuántos libros! — it agrees like the interrogatives." },
      variations: [
        { prompt: "¡___ trabaja tu madre! (how — with a verb)", answer: "Cómo", en: "How your mother works!" },
      ],
    },
    {
      id: "que-mas",
      scenario: "¡Qué + noun + más + adjective! for punch",
      kind: "fill",
      base: { prompt: "¡Qué casa ___ grande! (what a big house)", answer: "más", hint: "más inside the exclamation adds the punch: ¡Qué casa más grande!" },
      variations: [
        { prompt: "¡Qué libro ___ bueno! (what a good book)", answer: "más", en: "What a good book!" },
      ],
    },
    {
      id: "translate-exclamations",
      scenario: "exclamations in a full sentence",
      kind: "translate",
      base: { prompt: "How big the house is!", answer: "¡Qué grande es la casa!" },
      variations: [
        { prompt: "How many books!", answer: "¡Cuántos libros!" },
      ],
    },
  ],

  "relative-clauses": [
    {
      id: "que-workhorse",
      scenario: "que welds two sentences onto one noun",
      kind: "fill",
      base: { prompt: "Tengo un amigo ___ vive en California.", answer: "que", hint: "No comma, no agreement: un libro que es bueno, un amigo que vive…" },
      variations: [
        { prompt: "El libro ___ leo es bueno.", answer: "que", en: "The book I'm reading is good." },
      ],
    },
    {
      id: "donde",
      scenario: "donde = the place relative",
      kind: "fill",
      base: { prompt: "La escuela ___ estudio es grande. (where)", answer: "donde", hint: "donde replaces 'in which' for places: la escuela donde estudio." },
      variations: [
        { prompt: "La casa ___ vivo es pequeña. (where)", answer: "donde", en: "The house where I live is small." },
      ],
    },
    {
      id: "quien-preposition",
      scenario: "quien after a preposition (con quien)",
      kind: "fill",
      base: { prompt: "Mi madre, ___ hablo cada noche, vive en California. (with whom)", answer: "con quien", hint: "After a preposition, people take quien: con quien hablo." },
      variations: [
        { prompt: "El amigo ___ hablo es español. (to whom — a)", answer: "a quien", en: "The friend I speak to is Spanish." },
      ],
    },
    {
      id: "lo-que",
      scenario: "lo que = the thing that (no noun behind it)",
      kind: "fill",
      base: { prompt: "No entiendo ___ dices. (what you're saying)", answer: "lo que", hint: "No noun to attach to → lo que: the thing that you say." },
      variations: [
        { prompt: "___ dices es verdad. (what you say)", answer: "Lo que", en: "What you say is true." },
      ],
    },
    {
      id: "translate-relatives",
      scenario: "relative clauses in a full sentence",
      kind: "translate",
      base: { prompt: "I have a friend that lives in California.", answer: "Tengo un amigo que vive en California." },
      variations: [
        { prompt: "The school where I study is big.", answer: "La escuela donde estudio es grande." },
      ],
    },
  ],

  "irregular-commands": [
    {
      id: "usted-vowel-flip",
      scenario: "usted flips the vowel: hable, coma, viva",
      kind: "fill",
      base: { prompt: "___ español, por favor. (hablar — usted)", answer: "Hable", hint: "-ar → e; -er/-ir → a: hable, coma, viva. The negative is identical." },
      variations: [
        { prompt: "___ bien. (comer — usted)", answer: "Coma", en: "Eat well." },
      ],
    },
    {
      id: "usted-irregulars",
      scenario: "irregulars ride the yo stem: tenga, venga, haga, salga",
      kind: "fill",
      base: { prompt: "___ cuidado. (tener — usted)", answer: "Tenga", hint: "Same stems as the subjunctive: tenga, venga, haga, diga, salga, ponga, sea, vaya, sepa, dé, esté." },
      variations: [
        { prompt: "No ___ hoy. (salir — usted)", answer: "salga", en: "Don't go out today." },
      ],
    },
    {
      id: "ustedes-plural",
      scenario: "ustedes just adds -n",
      kind: "fill",
      base: { prompt: "___ español, por favor. (hablar — ustedes)", answer: "Hablen", hint: "ustedes = usted + n: hablen, coman, tengan." },
      variations: [
        { prompt: "___ aquí. (estar — ustedes)", answer: "Estén", en: "Be here (you all)." },
      ],
    },
    {
      id: "translate-usted-commands",
      scenario: "the polite register in a full sentence",
      kind: "translate",
      base: { prompt: "Eat well, please.", answer: "Coma bien, por favor." },
      variations: [
        { prompt: "Be careful.", answer: "Tenga cuidado." },
      ],
    },
  ],

  "reflexive-commands": [
    {
      id: "attach-accent",
      scenario: "affirmative: pronoun attaches, accent shifts (levántate, dúchate)",
      kind: "fill",
      base: { prompt: "___ ahora. (ducharse — tú)", answer: "Dúchate", hint: "ducha + te → dúchate; the accent keeps the stress where it was." },
      variations: [
        { prompt: "¡___! (levantarse — tú)", answer: "Levántate", en: "Get up!" },
      ],
    },
    {
      id: "boot-commands",
      scenario: "boot changes survive: acuéstate, siéntate",
      kind: "fill",
      base: { prompt: "___ aquí, por favor. (sentarse — tú)", answer: "Siéntate", hint: "sentarse → siéntate (the ie survives the attach); acostarse → acuéstate." },
      variations: [
        { prompt: "___ (acostarse — tú, boot + attach).", answer: "Acuéstate", en: "Go to bed." },
      ],
    },
    {
      id: "negative-pronoun-front",
      scenario: "negative: the pronoun jumps in front (no te acuestes)",
      kind: "fill",
      base: { prompt: "No te ___ ahora. (acostar — subjunctive vowel)", answer: "acuestes", hint: "no te acuestes — indicative vowel flip returns: ar → no te levantEs." },
      variations: [
        { prompt: "No te ___ todavía. (levantar)", answer: "levantes", en: "Don't get up yet." },
      ],
    },
    {
      id: "usted-reflexive",
      scenario: "usted: siéntese (attach) vs no se siente (front)",
      kind: "fill",
      base: { prompt: "___, por favor. (sentarse — usted, attach)", answer: "Siéntese", hint: "Formal register: siéntese (attach) / no se siente (in front)." },
      variations: [
        { prompt: "No se ___ ahí. (sentar — usted, negative)", answer: "siente", en: "Don't sit there." },
      ],
    },
    {
      id: "translate-reflexive-commands",
      scenario: "reflexive commands in a full sentence",
      kind: "translate",
      base: { prompt: "Don't get up yet.", answer: "No te levantes todavía." },
      variations: [
        { prompt: "Sit here, please.", answer: "Siéntate aquí, por favor." },
      ],
    },
  ],

  "commands-pronouns": [
    {
      id: "dime-dimelo",
      scenario: "affirmative: pronouns glue on, IO first (dímelo)",
      kind: "fill",
      base: { prompt: "___ la verdad. (decir → tell me)", answer: "Dime", hint: "di + me → dime; stacks keep IO-first: dímelo (me-lo)." },
      variations: [
        { prompt: "___ (tell me it — di + me + lo, with the accent)", answer: "Dímelo", en: "Tell me it." },
      ],
    },
    {
      id: "stack-accent",
      scenario: "double pronoun attaches: escríbemela",
      kind: "fill",
      base: { prompt: "Escríbeme una carta. → ___ (write me it — fem)", answer: "Escríbemela", hint: "IO first (me), DO second (la); the accent shifts back with them." },
      variations: [
        { prompt: "Dame el libro. → ___ (give me it — masc)", answer: "Dámelo", en: "Give me it." },
      ],
    },
    {
      id: "negative-front",
      scenario: "negative: pronouns jump in front (no me lo digas)",
      kind: "fill",
      base: { prompt: "No ___ lo digas.", answer: "me", hint: "Standard placement: the pronouns sit before the verb — no me lo digas." },
      variations: [
        { prompt: "No me ___ (tell it — subjunctive of decir, tú).", answer: "digas", en: "Don't tell me it." },
      ],
    },
    {
      id: "infinitive-gerund-attach",
      scenario: "infinitives and gerunds attach too (decirlo, escribiéndotelo)",
      kind: "fill",
      base: { prompt: "Quiero ___ (decir — attach it: say it)", answer: "decirlo", hint: "One placement rule covers commands, infinitives, and gerunds." },
      variations: [
        { prompt: "Quiero ___ (dárselo — give him it, both pronouns).", answer: "dárselo", en: "I want to give it to him.", accept: ["dárselo"] },
      ],
    },
    {
      id: "translate-command-pronouns",
      scenario: "command + pronouns in a full sentence",
      kind: "translate",
      base: { prompt: "Give me it.", answer: "Dámelo." },
      variations: [
        { prompt: "Tell me it tomorrow.", answer: "Dímelo mañana." },
      ],
    },
  ],

  "reported-speech": [
    {
      id: "dice-que",
      scenario: "the machinery is one word: que after decir",
      kind: "fill",
      base: { prompt: "Mi hermano ___ que está cansado. (says)", answer: "dice", hint: "Someone's words become a que-clause: dice que está cansado." },
      variations: [
        { prompt: "Mi hermana dice que ___ un problema. (tiene)", answer: "tiene", en: "My sister says she has a problem." },
      ],
    },
    {
      id: "backshift",
      scenario: "past reporting steps the verb back: dijo que estaba",
      kind: "fill",
      base: { prompt: "Mi madre dijo que ___ en casa. (estar — stepped back)", answer: "estaba", hint: "present → imperfect after dijo: estoy → estaba." },
      variations: [
        { prompt: "Mi hermano dijo que ___ cansado. (estar)", answer: "estaba", en: "My brother said he was tired." },
      ],
    },
    {
      id: "backshift-ladder",
      scenario: "future → conditional; preterite → imperfect subjunctive",
      kind: "fill",
      base: { prompt: "Mi padre dijo que ___ trabajar mañana. (iré → ?)", answer: "iría", hint: "iré → iría (future → conditional); fui → fuera (preterite → imperfect subjunctive)." },
      variations: [
        { prompt: "Dijo que ___ a la escuela. (fui → ?)", answer: "fuera", en: "He said he had gone to school." },
      ],
    },
    {
      id: "pronoun-adjust",
      scenario: "possessives and pronouns adjust naturally (mi → su, aquí → allí)",
      kind: "fill",
      base: { prompt: "«Mi coche está aquí» → Dijo que ___ coche estaba allí.", answer: "su", hint: "mi → su when reporting someone else's words." },
      variations: [
        { prompt: "«Estoy cansado» → Dice que ___ cansado. (I → he)", answer: "está", en: "He says he's tired." },
      ],
    },
    {
      id: "translate-reported",
      scenario: "reported speech in a full sentence",
      kind: "translate",
      base: { prompt: "My brother said he was tired.", answer: "Mi hermano dijo que estaba cansado." },
      variations: [
        { prompt: "My father said he would work tomorrow.", answer: "Mi padre dijo que trabajaría mañana." },
      ],
    },
  ],

  "reported-requests": [
    {
      id: "pidio-que",
      scenario: "requests travel through pedir: me pidió que + subjunctive",
      kind: "fill",
      base: { prompt: "Mi madre me ___ que llamara. (asked)", answer: "pidió", hint: "Past reporting → imperfect subjunctive: me pidió que llamara." },
      variations: [
        { prompt: "Me ___ que le escriba. (asks — present reporting)", answer: "pide", en: "He asks me to write to him." },
      ],
    },
    {
      id: "present-pide",
      scenario: "present reporting → present subjunctive",
      kind: "fill",
      base: { prompt: "Te ___ que vengas. (I ask)", answer: "pido", hint: "pido que vengas — polite self-request, present subjunctive." },
      variations: [
        { prompt: "Te pido que ___ (venir — subjunctive).", answer: "vengas", en: "I'm asking you to come." },
      ],
    },
    {
      id: "dile-que",
      scenario: "telling someone to tell someone: dile que venga",
      kind: "fill",
      base: { prompt: "___ que venga. (tell him to come)", answer: "Dile", hint: "An imperative to you, carrying a request to someone else — one of the most-used family sentences." },
      variations: [
        { prompt: "___ que venga. (tell her to come)", answer: "Dile", en: "Tell her to come." },
      ],
    },
    {
      id: "translate-requests",
      scenario: "reported requests in a full sentence",
      kind: "translate",
      base: { prompt: "Tell her to come.", answer: "Dile que venga." },
      variations: [
        { prompt: "I'm asking you to come.", answer: "Te pido que vengas." },
      ],
    },
  ],

  "purpose-clauses": [
    {
      id: "para-infinitive",
      scenario: "same person → para + infinitive",
      kind: "fill",
      base: { prompt: "Trabajo ___ comprar una casa. (in order to)", answer: "para", hint: "You're the one working → para + infinitive: para comprar." },
      variations: [
        { prompt: "Estudio ___ viajar. (in order to)", answer: "para", en: "I study in order to travel." },
      ],
    },
    {
      id: "para-que",
      scenario: "different people → para que + subjunctive",
      kind: "fill",
      base: { prompt: "Te lo digo ___ lo sepas. (so that you know)", answer: "para que", hint: "The person rule in its purpose hat: different subject → para que + subjunctive." },
      variations: [
        { prompt: "Te lo explico ___ lo entiendas. (so that you understand)", answer: "para que", en: "I explain it to you so that you understand it." },
      ],
    },
    {
      id: "para-que-question",
      scenario: "¿para qué? = what FOR (the arrow's tip)",
      kind: "fill",
      base: { prompt: "¿___ qué estudias? (what for)", answer: "Para", hint: "Purpose is para territory; por would give the reason behind (por amor), never the goal." },
      variations: [
        { prompt: "—¿Para qué estudias? —___ viajar. (in order to)", answer: "Para", en: "—What do you study for? —To travel." },
      ],
    },
    {
      id: "translate-purpose",
      scenario: "purpose in a full sentence",
      kind: "translate",
      base: { prompt: "I work to travel.", answer: "Trabajo para viajar." },
      variations: [
        { prompt: "I'm telling you so that you know.", answer: "Te lo digo para que lo sepas." },
      ],
    },
  ],

  "time-clauses": [
    {
      id: "habitual-indicative",
      scenario: "habitual or scheduled cuando → indicative",
      kind: "fill",
      base: { prompt: "Cuando ___ a casa, como. (llegar — regularly)", answer: "llego", hint: "It happens every time → plain present: cuando llego, como." },
      variations: [
        { prompt: "Cuando ___ (trabajar, yo), no como en casa.", answer: "trabajo", en: "When I work, I don't eat at home." },
      ],
    },
    {
      id: "future-subjunctive",
      scenario: "not-yet-real future cuando → subjunctive",
      kind: "fill",
      base: { prompt: "Te llamo cuando ___ (llegar — it hasn't happened yet).", answer: "llegue", hint: "Not yet real → subjunctive: cuando llegue." },
      variations: [
        { prompt: "Cuando ___ mi madre, hablamos. (llegar — not yet real)", answer: "llegue", en: "When my mother arrives, we'll talk." },
      ],
    },
    {
      id: "family-connections",
      scenario: "antes de que / en cuanto / hasta que follow the same rule",
      kind: "fill",
      base: { prompt: "___ llegue, comemos. (as soon as)", answer: "En cuanto", hint: "en cuanto, antes de que, hasta que — same compass: not-yet-real → subjunctive." },
      variations: [
        { prompt: "Espero ___ llegues. (until)", answer: "hasta que", en: "I'll wait until you arrive." },
      ],
    },
    {
      id: "translate-time-clauses",
      scenario: "time clauses in a full sentence",
      kind: "translate",
      base: { prompt: "We'll eat when he arrives.", answer: "Comemos cuando llegue." },
      variations: [
        { prompt: "When I get home, I eat.", answer: "Cuando llego a casa, como." },
      ],
    },
  ],

  "cause-clauses": [
    {
      id: "porque-trails",
      scenario: "porque = the reason trails behind, always indicative",
      kind: "fill",
      base: { prompt: "No salgo ___ hace frío. (because)", answer: "porque", hint: "Causes are stated as facts → indicative: porque hace frío." },
      variations: [
        { prompt: "Estudio español ___ mi familia vive en California.", answer: "porque", en: "I study Spanish because my family lives in California." },
      ],
    },
    {
      id: "como-leads",
      scenario: "como = the reason comes first (as-you-know flavor)",
      kind: "fill",
      base: { prompt: "___ está cansado, no sale. (since)", answer: "Como", hint: "como leads, the main fact lands second: Como está cansado, no sale." },
      variations: [
        { prompt: "___ hace frío, estudio en casa. (since)", answer: "Como", en: "Since it's cold, I study at home." },
      ],
    },
    {
      id: "porque-vs-porque",
      scenario: "¿por qué? (question) vs porque (answer) — the tilde",
      kind: "fill",
      base: { prompt: "¿___ no estudias?", answer: "Por qué", hint: "The question carries the accent: ¿Por qué? The answer is one word: porque." },
      variations: [
        { prompt: "¿___ está cansado? (why)", answer: "Por qué", en: "Why is he tired?" },
      ],
    },
    {
      id: "translate-cause",
      scenario: "cause clauses in a full sentence",
      kind: "translate",
      base: { prompt: "I study at home because it's cold.", answer: "Estudio en casa porque hace frío." },
      variations: [
        { prompt: "Since he's tired, he doesn't go out.", answer: "Como está cansado, no sale." },
      ],
    },
  ],

  "concession-clauses": [
    {
      id: "aunque-fact",
      scenario: "although + fact → indicative",
      kind: "fill",
      base: { prompt: "Aunque ___ mucho, no tiene dinero. (trabajar — it's a fact)", answer: "trabaja", hint: "It really is so → indicative: aunque trabaja mucho." },
      variations: [
        { prompt: "Aunque ___ caro, lo compro. (ser — it really is expensive)", answer: "es", en: "Although it's expensive, I buy it." },
      ],
    },
    {
      id: "aunque-hypothetical",
      scenario: "even if + hypothetical → subjunctive",
      kind: "fill",
      base: { prompt: "Aunque ___ difícil, lo haré. (ser — maybe it will be)", answer: "sea", hint: "Not yet real → subjunctive: aunque sea difícil." },
      variations: [
        { prompt: "Aunque ___, voy a ir. (llover — hypothetical → subjunctive)", answer: "llueva", en: "Even if it rains, I'll go." },
      ],
    },
    {
      id: "a-pesar-de",
      scenario: "a pesar de que — the heavier register",
      kind: "fill",
      base: { prompt: "___ de que no estudia, aprueba. (despite)", answer: "A pesar", hint: "a pesar de que + clause; heavier register, same mood logic." },
      variations: [
        { prompt: "___ de que trabaja, no tiene dinero. (despite)", answer: "A pesar", en: "Despite working, he has no money." },
      ],
    },
    {
      id: "translate-concession",
      scenario: "concession in a full sentence",
      kind: "translate",
      base: { prompt: "Although he's tired, he works.", answer: "Aunque está cansado, trabaja." },
      variations: [
        { prompt: "Even if it's difficult, I'll do it.", answer: "Aunque sea difícil, lo haré." },
      ],
    },
  ],

  "consequence-clauses": [
    {
      id: "asi-que",
      scenario: "así que = so (the result lands after)",
      kind: "fill",
      base: { prompt: "Hace frío, ___ no salgo. (so)", answer: "así que", hint: "así que and por eso both lead to the result." },
      variations: [
        { prompt: "No hay leche, ___ bebo agua. (so)", answer: "así que", en: "There's no milk, so I drink water." },
      ],
    },
    {
      id: "por-eso",
      scenario: "por eso = that's why",
      kind: "fill",
      base: { prompt: "Trabajo mucho, ___ estoy cansado. (that's why)", answer: "por eso", hint: "por eso points back at the cause and announces the result." },
      variations: [
        { prompt: "Está cansado, ___ se acuesta. (that's why)", answer: "por eso", en: "He's tired, that's why he goes to bed." },
      ],
    },
    {
      id: "tanta-que",
      scenario: "tanto… que = so much that",
      kind: "fill",
      base: { prompt: "Había ___ gente que no pudimos entrar. (so much)", answer: "tanta", hint: "tanto/tanta/tantos/tantas + que — the quantity dials up the inevitability." },
      variations: [
        { prompt: "Trabajo ___ que estoy cansado. (so much)", answer: "tanto", en: "I work so much that I'm tired." },
      ],
    },
    {
      id: "translate-consequence",
      scenario: "consequence in a full sentence",
      kind: "translate",
      base: { prompt: "There's no milk, so I drink water.", answer: "No hay leche, así que bebo agua." },
      variations: [
        { prompt: "I work a lot, that's why I'm tired.", answer: "Trabajo mucho, por eso estoy cansado." },
      ],
    },
  ],

  "impersonal-sentences": [
    {
      id: "se-impersonal",
      scenario: "se + third-person singular: people in general",
      kind: "fill",
      base: { prompt: "Aquí ___ trabaja mucho. (people work a lot here)", answer: "se", hint: "No subject, verb stays singular: se trabaja mucho, se habla español." },
      variations: [
        { prompt: "___ habla español aquí. (Spanish is spoken here)", answer: "Se", en: "Spanish is spoken here." },
      ],
    },
    {
      id: "es-adjective-que",
      scenario: "es + adjective + que pulls the subjunctive",
      kind: "fill",
      base: { prompt: "Es importante ___ estudies. (that)", answer: "que", hint: "es importante que, es posible que, es necesario que — value judgments pull the subjunctive." },
      variations: [
        { prompt: "Es posible que mi hermana ___ (venir — subjunctive).", answer: "venga", en: "My sister may come." },
      ],
    },
    {
      id: "es-infinitive",
      scenario: "no different person → the infinitive instead",
      kind: "fill",
      base: { prompt: "Es importante ___ (estudiar — no different person).", answer: "estudiar", hint: "Same subject or no subject → infinitive: es importante estudiar." },
      variations: [
        { prompt: "Es necesario ___ (trabajar — infinitive).", answer: "trabajar", en: "It's necessary to work." },
      ],
    },
    {
      id: "hay-que",
      scenario: "hay que = one must (obligation with nobody in particular)",
      kind: "fill",
      base: { prompt: "___ que estudiar. (one must)", answer: "Hay", hint: "hay que + infinitive — impersonal obligation, never personal." },
      variations: [
        { prompt: "Hay que ___ (trabajar — infinitive).", answer: "trabajar", en: "One must work." },
      ],
    },
    {
      id: "translate-impersonal",
      scenario: "impersonal sentences in a full sentence",
      kind: "translate",
      base: { prompt: "One must study.", answer: "Hay que estudiar." },
      variations: [
        { prompt: "It's important that you study.", answer: "Es importante que estudies." },
      ],
    },
  ],

  "subjunctive-irregular": [
    {
      id: "boot-survives",
      scenario: "boot verbs keep the stem change in the subjunctive (vengas, tenga)",
      kind: "fill",
      base: { prompt: "Quiero que ___ (venir, tú) a casa.", answer: "vengas", hint: "Same stems as the present, subjunctive endings: venga, tenga, pueda, pida." },
      variations: [
        { prompt: "Espero que ___ (tener, tú) un buen trabajo.", answer: "tengas", en: "I hope you have a good job." },
      ],
    },
    {
      id: "go-keeps",
      scenario: "-go/-zco yo verbs keep their sound (haga, salga, conozca)",
      kind: "fill",
      base: { prompt: "Puede que ___ frío mañana. (hacer)", answer: "haga", hint: "If yo says hago/tengo/salgo, every subjunctive form keeps it: haga, tenga, salga." },
      variations: [
        { prompt: "Quiero que me lo ___ (decir, tú).", answer: "digas", en: "I want you to tell me it." },
      ],
    },
    {
      id: "nosotros-escapes",
      scenario: "nosotros escapes the boot (podamos, durmamos)",
      kind: "fill",
      base: { prompt: "Espero que ___ (poder, nosotros) ir.", answer: "podamos", hint: "The boot escape works here too: queramos, podamos, durmamos." },
      variations: [
        { prompt: "Espero que ___ (dormir, nosotros) bien.", answer: "durmamos", en: "I hope we sleep well." },
      ],
    },
    {
      id: "fully-irregular-five",
      scenario: "the fully irregular five: sea, vaya, sepa, haya, esté",
      kind: "fill",
      base: { prompt: "No creo que ___ (saber, tú) la respuesta.", answer: "sepas", hint: "sea, vaya, sepa, haya (invariable), esté — memorize whole." },
      variations: [
        { prompt: "Espero que mi familia ___ aquí. (estar)", answer: "esté", en: "I hope my family is here." },
        { prompt: "Es importante que ___ (haber) paz.", answer: "haya", en: "It's important that there be peace." },
      ],
    },
    {
      id: "translate-subj-irregular",
      scenario: "irregular subjunctive in a full sentence",
      kind: "translate",
      base: { prompt: "I want you to eat well.", answer: "Quiero que comas bien." },
      variations: [
        { prompt: "I want you to speak Spanish.", answer: "Quiero que hables español." },
      ],
    },
  ],

  "subjunctive-wishes": [
    {
      id: "same-person-infinitive",
      scenario: "same person doing both things → infinitive, no que",
      kind: "fill",
      base: { prompt: "Tengo ganas de ___ (comer — me eating).", answer: "comer", hint: "Same person → infinitive: tengo ganas de comer, quiero vivir." },
      variations: [
        { prompt: "Quiero ___ (vivir — I live in California).", answer: "vivir", en: "I want to live in California." },
      ],
    },
    {
      id: "different-people-que",
      scenario: "different people → que + subjunctive",
      kind: "fill",
      base: { prompt: "Quiero que ___ (escribir, tú) a mí.", answer: "escribas", hint: "YOU do the action → que + subjunctive: quiero que escribas." },
      variations: [
        { prompt: "Espero que ___ (hacer, tú) la comida.", answer: "hagas", en: "I hope you make dinner." },
      ],
    },
    {
      id: "feelings-triggers",
      scenario: "me gusta que / me encanta que / me molesta que",
      kind: "fill",
      base: { prompt: "Me gusta que mi familia ___ aquí. (estar)", answer: "esté", hint: "Feelings ride the same structure: me gusta que + subjunctive." },
      variations: [
        { prompt: "Me encanta que ___ (venir, tú).", answer: "vengas", en: "I love it that you're coming." },
      ],
    },
    {
      id: "translate-wishes",
      scenario: "the wish triggers in a full sentence",
      kind: "translate",
      base: { prompt: "I hope you make dinner.", answer: "Espero que hagas la comida." },
      variations: [
        { prompt: "I feel like eating at home.", answer: "Tengo ganas de comer en casa." },
      ],
    },
  ],

  "subjunctive-probability": [
    {
      id: "es-posible",
      scenario: "es posible que + subjunctive",
      kind: "fill",
      base: { prompt: "Es posible que ___ (trabajar, él) mañana.", answer: "trabaje", hint: "es posible que / puede que / probablemente / quizá — all pull the subjunctive." },
      variations: [
        { prompt: "Es posible que ___ (llover — it may rain)", answer: "llueva", en: "It may rain." },
      ],
    },
    {
      id: "quiza",
      scenario: "quizá / tal vez + subjunctive",
      kind: "fill",
      base: { prompt: "Quizá ___ cansado. (estar — maybe he is)", answer: "esté", hint: "Uncertain → subjunctive: quizá esté. A fact → indicative: está." },
      variations: [
        { prompt: "Tal ___ esté en casa. (maybe — tal vez)", answer: "vez", en: "Maybe she's at home." },
      ],
    },
    {
      id: "probablemente",
      scenario: "probablemente + subjunctive",
      kind: "fill",
      base: { prompt: "Probablemente ___ luego. (venir)", answer: "venga", hint: "probablemente + subjunctive: probablemente venga." },
      variations: [
        { prompt: "___ que haga frío. (it may be that — puede)", answer: "Puede", en: "It may be cold." },
      ],
    },
    {
      id: "translate-probability",
      scenario: "probability expressions in a full sentence",
      kind: "translate",
      base: { prompt: "Maybe it's cold tomorrow.", answer: "Quizá haga frío mañana." },
      variations: [
        { prompt: "It's possible she works tomorrow.", answer: "Es posible que trabaje mañana." },
      ],
    },
  ],

  "indicative-vs-subjunctive": [
    {
      id: "creo-que-indicative",
      scenario: "affirming an opinion → indicative",
      kind: "fill",
      base: { prompt: "Creo que mi madre ___ en casa. (estar — I think she IS)", answer: "está", hint: "Affirming → indicative: creo que está." },
      variations: [
        { prompt: "Creo que mi hermano ___ mucho. (trabajar)", answer: "trabaja", en: "I think my brother works a lot." },
      ],
    },
    {
      id: "no-creo-que-subjunctive",
      scenario: "negating an opinion → subjunctive",
      kind: "fill",
      base: { prompt: "No creo que ___ en casa. (estar)", answer: "esté", hint: "The negative distances from reality → subjunctive: no creo que esté." },
      variations: [
        { prompt: "No creo que ___ cansada. (estar — she)", answer: "esté", en: "I don't think she's tired." },
      ],
    },
    {
      id: "verdad-certainty",
      scenario: "es verdad / es cierto → indicative",
      kind: "fill",
      base: { prompt: "Es verdad que mi hermana ___ español. (estudiar)", answer: "estudia", hint: "Truth expressions assert reality → indicative." },
      variations: [
        { prompt: "No es verdad que ___ rico. (ser — he)", answer: "sea", en: "It's not true that he's rich." },
      ],
    },
    {
      id: "translate-moods",
      scenario: "the mood flip in a full sentence",
      kind: "translate",
      base: { prompt: "I don't think she's tired.", answer: "No creo que esté cansada." },
      variations: [
        { prompt: "I think my brother works a lot.", answer: "Creo que mi hermano trabaja mucho." },
      ],
    },
  ],

  "conditionals-real": [
    {
      id: "si-present-future",
      scenario: "si + present → future consequence",
      kind: "fill",
      base: { prompt: "Si trabajas, ___ dinero. (you'll have)", answer: "tendrás", hint: "si + present indicative → future: si trabajas, tendrás." },
      variations: [
        { prompt: "Si estudias, ___ español. (you'll speak)", answer: "hablarás", en: "If you study, you'll speak Spanish." },
      ],
    },
    {
      id: "si-habitual",
      scenario: "si + present → habitual or imperative consequence",
      kind: "fill",
      base: { prompt: "Si el café está frío, no lo ___. (I don't drink it)", answer: "bebo", hint: "Likely things stay in the indicative: si está frío, no lo bebo." },
      variations: [
        { prompt: "Si vienes a casa, ___ conmigo. (eat!)", answer: "come", en: "If you come home, eat with me." },
      ],
    },
    {
      id: "si-never-future",
      scenario: "the si-clause NEVER takes the future",
      kind: "fill",
      base: { prompt: "Si mañana ___ frío, no salgo. (hacer — NOT hará)", answer: "hace", hint: "English 'if it will be' is a trap: Spanish si + future is wrong. Si HACE frío." },
      variations: [
        { prompt: "Si ___ tiempo, vamos. (hay — there is)", answer: "hay", en: "If there's time, we'll go." },
      ],
    },
    {
      id: "translate-real-conditions",
      scenario: "real conditions in a full sentence",
      kind: "translate",
      base: { prompt: "If you study, you'll speak Spanish.", answer: "Si estudias, hablarás español." },
      variations: [
        { prompt: "If there's bread, I'll eat it.", answer: "Si hay pan, lo como." },
      ],
    },
  ],

  "conditionals-unreal": [
    {
      id: "si-tuviera",
      scenario: "si + imperfect subjunctive → conditional simple",
      kind: "fill",
      base: { prompt: "Si ___ dinero, iría al restaurante. (tener — I don't)", answer: "tuviera", hint: "Unlikely or imaginary: si + imperfect subjunctive (tuviera ← tuve)." },
      variations: [
        { prompt: "Si ___ un coche, no iría en autobús. (tener)", answer: "tuviera", en: "If I had a car, I wouldn't go by bus." },
      ],
    },
    {
      id: "fuera-tu",
      scenario: "the classic: si fuera tú",
      kind: "fill",
      base: { prompt: "Yo no lo haría si ___ tú. (ser)", answer: "fuera", hint: "ser/ir → fuera in the unreal if-clause." },
      variations: [
        { prompt: "Si ___ tú, hablaría con ella. (ser)", answer: "fuera", en: "If I were you, I'd talk to her." },
      ],
    },
    {
      id: "conditional-consequence",
      scenario: "the consequence takes the conditional (iría, tendría)",
      kind: "fill",
      base: { prompt: "Si tuviera dinero, ___ al restaurante. (ir)", answer: "iría", hint: "The other half is the conditional whose stems are the future's." },
      variations: [
        { prompt: "Si fuera rico, ___ en California. (vivir — I would live)", answer: "viviría", en: "If I were rich, I'd live in California." },
      ],
    },
    {
      id: "translate-unreal",
      scenario: "unreal conditions in a full sentence",
      kind: "translate",
      base: { prompt: "If I had money, I would travel.", answer: "Si tuviera dinero, viajaría." },
      variations: [
        { prompt: "I wouldn't do it if I were you.", answer: "Yo no lo haría si fuera tú." },
      ],
    },
  ],

  "infinitive-vs-subjunctive": [
    {
      id: "same-person",
      scenario: "same person → infinitive (espero venir)",
      kind: "fill",
      base: { prompt: "Espero ___ mañana. (venir — I'm the one coming)", answer: "venir", hint: "Same person does both things → infinitive, no que." },
      variations: [
        { prompt: "Quiero ___ (viajar — I travel).", answer: "viajar", en: "I want to travel." },
      ],
    },
    {
      id: "different-person",
      scenario: "different people → que + subjunctive (espero que vengas)",
      kind: "fill",
      base: { prompt: "Espero que ___ mañana. (venir — YOU come)", answer: "vengas", hint: "Someone else does it → que + subjunctive." },
      variations: [
        { prompt: "Espero que me ___ (escribir, tú).", answer: "escribas", en: "I hope you write to me." },
      ],
    },
    {
      id: "time-shifts-mood",
      scenario: "past wish or conditional → imperfect subjunctive",
      kind: "fill",
      base: { prompt: "Quería que ___ (venir, tú) ayer.", answer: "vinieras", hint: "Past wish → imperfect subjunctive: quería que vinieras." },
      variations: [
        { prompt: "Me encantaría que ___ (comer, tú) con nosotros.", answer: "comas", en: "I'd love it if you ate with us." },
      ],
    },
    {
      id: "translate-inf-vs-subj",
      scenario: "the person rule in a full sentence",
      kind: "translate",
      base: { prompt: "I want to live in California.", answer: "Quiero vivir en California." },
      variations: [
        { prompt: "I hope to come tomorrow.", answer: "Espero venir mañana." },
      ],
    },
  ],

  "vos-forms": [
    {
      id: "sos",
      scenario: "vos present: stress the last syllable; ser → sos",
      kind: "fill",
      base: { prompt: "¿De dónde ___? (ser — vos)", answer: "sos", hint: "tú trabajas → vos trabajás; ser → sos, ir → vas, haber → hay." },
      variations: [
        { prompt: "Vos ___ (hablar — hablás)", answer: "hablás", en: "You (vos) speak." },
      ],
    },
    {
      id: "ves-tenes",
      scenario: "podés, tenés, comés, vivís",
      kind: "fill",
      base: { prompt: "¿Vos ___ venir? (poder — vos)", answer: "podés", hint: "puedes → podés; tienes → tenés; comes → comés; vives → vivís." },
      variations: [
        { prompt: "Vos ___ razón. (tener)", answer: "tenés", en: "You're right." },
      ],
    },
    {
      id: "vos-imperative",
      scenario: "vos imperative: drop the -s (hablá, comé, vení)",
      kind: "fill",
      base: { prompt: "___ (hablar — vos imperative)", answer: "hablá", hint: "tú habla → vos hablá; come → comé; ven → vení." },
      variations: [
        { prompt: "___ (venir — vos imperative)", answer: "vení", en: "Come (vos)." },
      ],
    },
    {
      id: "translate-vos",
      scenario: "vos in a full sentence",
      kind: "translate",
      base: { prompt: "Do you work today? (vos)", answer: "¿Vos trabajás hoy?" },
      variations: [
        { prompt: "You live here. (vos)", answer: "Vos vivís aquí." },
      ],
    },
  ],

  "comparison-with-nouns": [
    {
      id: "mas-menos-nouns",
      scenario: "más/menos + noun + que",
      kind: "fill",
      base: { prompt: "Ella tiene ___ vacaciones que tú. (more)", answer: "más", hint: "Quantities: más/menos + noun + que." },
      variations: [
        { prompt: "Tengo ___ tiempo que antes. (less)", answer: "menos", en: "I have less time than before." },
      ],
    },
    {
      id: "tanto-agreement",
      scenario: "tanto/a, tantos/as + noun + como — it agrees",
      kind: "fill",
      base: { prompt: "No tengo ___ gatos como mi madre. (as many)", answer: "tantos", hint: "Tanto agrees with the noun: tantos gatos, tanta gente, tantas personas." },
      variations: [
        { prompt: "Hay ___ gente como en Madrid. (as much — fem)", answer: "tanta", en: "There are as many people as in Madrid." },
      ],
    },
    {
      id: "que-como-split",
      scenario: "two-way → que; equality → como",
      kind: "fill",
      base: { prompt: "Tengo tantos libros ___ tú. (as — equality)", answer: "como", hint: "Same compass as adjectives: que for more/less, como for as-many." },
      variations: [
        { prompt: "Tengo más libros ___ tú. (than)", answer: "que", en: "I have more books than you." },
      ],
    },
    {
      id: "translate-noun-comparison",
      scenario: "noun comparisons in a full sentence",
      kind: "translate",
      base: { prompt: "I have fewer cats than my sister.", answer: "Tengo menos gatos que mi hermana." },
      variations: [
        { prompt: "She has as much work as I do.", answer: "Ella tiene tanto trabajo como yo." },
      ],
    },
  ],
};
