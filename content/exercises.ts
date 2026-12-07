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
};
