import type { Vocab } from "../src/shared/content";
import { madrigalVocab } from "./vocab-madrigal-generated";

/**
 * Hand-authored seed vocabulary for the dictionary. Nouns carry their
 * article in the term (see the articles lesson). Each item's example
 * sentence should stay within simpler vocabulary where possible.
 */
export const vocab: Vocab[] = [
  // core missing verbs/nouns — surfaced by graded-reader coverage analysis
  { term: "ser", translation: "to be (essence / identity)", partOfSpeech: "verb", exampleSentence: "Es muy importante.", tags: ["verbs", "core"] },
  { term: "tomar", translation: "to take / to have (a drink)", partOfSpeech: "verb", exampleSentence: "Voy a tomar café.", tags: ["verbs", "core"] },
  { term: "mirar", translation: "to look at / to watch", partOfSpeech: "verb", exampleSentence: "Mira la foto.", tags: ["verbs", "core"] },
  { term: "seguir", translation: "to follow / to keep going", partOfSpeech: "verb", exampleSentence: "Sigue derecho.", tags: ["verbs", "core"] },
  { term: "el momento", translation: "moment", partOfSpeech: "noun", exampleSentence: "Un momento, por favor.", tags: ["time", "core"] },
  { term: "la vida", translation: "life", partOfSpeech: "noun", exampleSentence: "Es la vida.", tags: ["core"] },
  { term: "la hora", translation: "hour / time of day", partOfSpeech: "noun", exampleSentence: "Es la hora.", tags: ["time", "core"] },
  { term: "el tiempo", translation: "time / weather", partOfSpeech: "noun", exampleSentence: "No tengo tiempo.", tags: ["time", "core"] },
  { term: "la tarde", translation: "afternoon / evening", partOfSpeech: "noun", exampleSentence: "Por la tarde bebo café.", tags: ["time", "core"] },
  { term: "el lugar", translation: "place", partOfSpeech: "noun", exampleSentence: "Es un lugar tranquilo.", tags: ["core"] },
  { term: "el tipo", translation: "type / guy", partOfSpeech: "noun", exampleSentence: "Es un tipo simpático.", tags: ["descriptions"] },
  { term: "la voz", translation: "voice", partOfSpeech: "noun", exampleSentence: "Es la voz del teléfono.", tags: ["descriptions"] },
  { term: "la idea", translation: "idea", partOfSpeech: "noun", exampleSentence: "Es una buena idea.", tags: ["core"] },
  { term: "el policía", translation: "police officer", partOfSpeech: "noun", exampleSentence: "El policía está en la calle.", tags: ["core"] },
  { term: "último", translation: "last / final", partOfSpeech: "adjective", exampleSentence: "El último café del día.", tags: ["descriptions", "core"] },
  { term: "empezar", translation: "to start / to begin", partOfSpeech: "verb", exampleSentence: "Empiezo el trabajo a las nueve.", tags: ["verbs", "core"] },
  { term: "dejar", translation: "to leave / to let", partOfSpeech: "verb", exampleSentence: "Dejo el libro en la mesa.", tags: ["verbs", "core"] },
  { term: "contar", translation: "to tell / to count", partOfSpeech: "verb", exampleSentence: "Te cuento la historia.", tags: ["verbs", "core"] },
  { term: "morir", translation: "to die", partOfSpeech: "verb", exampleSentence: "El viejo muere tranquilo.", tags: ["verbs"] },
  { term: "quedar", translation: "to stay / to remain", partOfSpeech: "verb", exampleSentence: "Quedo en casa hoy.", tags: ["verbs", "core"] },
  { term: "llevar", translation: "to carry / to wear", partOfSpeech: "verb", exampleSentence: "Llevo el libro a la escuela.", tags: ["verbs", "core"] },
  { term: "aparecer", translation: "to appear", partOfSpeech: "verb", exampleSentence: "El fantasma aparece de noche.", tags: ["verbs"] },
  { term: "entrar", translation: "to enter / to come in", partOfSpeech: "verb", exampleSentence: "Entro en el bar.", tags: ["verbs", "core"] },
  { term: "sentir", translation: "to feel", partOfSpeech: "verb", exampleSentence: "Siento el frío.", tags: ["verbs", "core"] },
  { term: "recordar", translation: "to remember", partOfSpeech: "verb", exampleSentence: "Recuerdo mi primera casa.", tags: ["verbs", "core"] },
  { term: "entender", translation: "to understand", partOfSpeech: "verb", exampleSentence: "No entiendo la pregunta.", tags: ["verbs", "core"] },
  { term: "preguntar", translation: "to ask", partOfSpeech: "verb", exampleSentence: "Pregunto la hora.", tags: ["verbs", "core"] },
  { term: "responder", translation: "to answer / to respond", partOfSpeech: "verb", exampleSentence: "Respondo con la verdad.", tags: ["verbs", "core"] },
  { term: "terminar", translation: "to finish / to end", partOfSpeech: "verb", exampleSentence: "Termino el trabajo a las seis.", tags: ["verbs", "core"] },
  { term: "necesitar", translation: "to need", partOfSpeech: "verb", exampleSentence: "Necesito agua.", tags: ["verbs", "core"] },
  { term: "buscar", translation: "to look for / to search", partOfSpeech: "verb", exampleSentence: "Busco mi teléfono.", tags: ["verbs", "core"] },
  { term: "olvidar", translation: "to forget", partOfSpeech: "verb", exampleSentence: "Olvido el nombre.", tags: ["verbs", "core"] },
  { term: "intentar", translation: "to try / to attempt", partOfSpeech: "verb", exampleSentence: "Intento hablar español.", tags: ["verbs", "core"] },
  { term: "correr", translation: "to run", partOfSpeech: "verb", exampleSentence: "El niño corre en el parque.", tags: ["verbs", "core"] },
  { term: "la parte", translation: "part", partOfSpeech: "noun", exampleSentence: "Es la parte buena del día.", tags: ["core"] },
  { term: "el caso", translation: "case", partOfSpeech: "noun", exampleSentence: "Es un caso difícil.", tags: ["core"] },
  { term: "único", translation: "only / unique", partOfSpeech: "adjective", exampleSentence: "Es el único libro.", tags: ["descriptions", "core"] },
  { term: "la suerte", translation: "luck / fate", partOfSpeech: "noun", exampleSentence: "Es la suerte del mundo.", tags: ["core"] },
  { term: "el mensaje", translation: "message", partOfSpeech: "noun", exampleSentence: "El mensaje es corto.", tags: ["core"] },
  { term: "el dólar", translation: "dollar", partOfSpeech: "noun", exampleSentence: "El café cuesta un dólar.", tags: ["core"] },
  { term: "el lado", translation: "side", partOfSpeech: "noun", exampleSentence: "Está al otro lado.", tags: ["core"] },
  { term: "el número", translation: "number", partOfSpeech: "noun", exampleSentence: "Mi número es el cinco.", tags: ["number", "core"] },
  { term: "el punto", translation: "point / dot", partOfSpeech: "noun", exampleSentence: "Es un punto importante.", tags: ["core"] },
  { term: "la ayuda", translation: "help", partOfSpeech: "noun", exampleSentence: "La ayuda de mi madre es buena.", tags: ["core"] },
  { term: "la obra", translation: "work (of art) / construction", partOfSpeech: "noun", exampleSentence: "La obra es famosa.", tags: ["core"] },
  { term: "la habitación", translation: "room", partOfSpeech: "noun", exampleSentence: "La habitación está limpia.", tags: ["home"] },
  { term: "justo", translation: "fair / just", partOfSpeech: "adjective", exampleSentence: "Es un precio justo.", tags: ["descriptions"] },
  { term: "el miedo", translation: "fear", partOfSpeech: "noun", exampleSentence: "Siento miedo de noche.", tags: ["descriptions"] },
  { term: "la razón", translation: "reason", partOfSpeech: "noun", exampleSentence: "Es la razón del problema.", tags: ["core"] },
  { term: "el resto", translation: "rest / remainder", partOfSpeech: "noun", exampleSentence: "El resto del día es libre.", tags: ["core"] },
  { term: "el bar", translation: "bar / café", partOfSpeech: "noun", exampleSentence: "Bebo café en el bar.", tags: ["core"] },
  { term: "el rostro", translation: "face (formal)", partOfSpeech: "noun", exampleSentence: "Su rostro es serio.", tags: ["descriptions"] },
  { term: "el final", translation: "end / ending", partOfSpeech: "noun", exampleSentence: "El final de la historia es bueno.", tags: ["time"] },
  { term: "la forma", translation: "form / way", partOfSpeech: "noun", exampleSentence: "Es la forma de hablar.", tags: ["core"] },
  { term: "la chica", translation: "girl", partOfSpeech: "noun", exampleSentence: "La chica está en el parque.", tags: ["people", "core"] },
  { term: "el celular", translation: "cell phone", partOfSpeech: "noun", exampleSentence: "Mi celular está en la mesa.", tags: ["core"] },
  { term: "la empresa", translation: "company / business", partOfSpeech: "noun", exampleSentence: "La empresa es grande.", tags: ["core"] },


  // greetings & basics
  { term: "hola", translation: "hello", partOfSpeech: "phrase", exampleSentence: "Hola, me llamo Jeremy.", tags: ["greetings", "core"] },
  { term: "gracias", translation: "thank you", partOfSpeech: "phrase", exampleSentence: "Gracias por el agua.", tags: ["greetings", "core"] },
  { term: "por favor", translation: "please", partOfSpeech: "phrase", exampleSentence: "Un café, por favor.", tags: ["greetings", "core"] },
  { term: "sí", translation: "yes", partOfSpeech: "adverb", exampleSentence: "Sí, quiero comer.", tags: ["greetings", "core"] },
  { term: "no", translation: "no / not", partOfSpeech: "adverb", exampleSentence: "No, gracias.", tags: ["greetings", "core"] },
  { term: "mañana", translation: "tomorrow / morning", partOfSpeech: "adverb", exampleSentence: "Mañana voy a estudiar.", tags: ["time", "core"] },
  { term: "hoy", translation: "today", partOfSpeech: "adverb", exampleSentence: "Hoy estoy en casa.", tags: ["time", "core"] },
  { term: "aquí", translation: "here", partOfSpeech: "adverb", exampleSentence: "El teléfono está aquí.", tags: ["place", "core"] },

  // people & family
  { term: "la familia", translation: "the family", partOfSpeech: "noun", exampleSentence: "Mi familia es grande.", tags: ["people", "core"] },
  { term: "el hermano", translation: "the brother", partOfSpeech: "noun", exampleSentence: "Mi hermano es estudiante.", tags: ["people", "core"] },
  { term: "la hermana", translation: "the sister", partOfSpeech: "noun", exampleSentence: "Mi hermana trabaja en la ciudad.", tags: ["people", "core"] },
  { term: "el amigo", translation: "the friend (m)", partOfSpeech: "noun", exampleSentence: "Mi amigo tiene un perro.", tags: ["people", "core"] },
  { term: "la amiga", translation: "the friend (f)", partOfSpeech: "noun", exampleSentence: "Mi amiga está cansada.", tags: ["people", "core"] },
  { term: "el estudiante", translation: "the student", partOfSpeech: "noun", exampleSentence: "El estudiante estudia español.", tags: ["people", "core"] },
  { term: "la gente", translation: "the people", partOfSpeech: "noun", exampleSentence: "La gente está feliz hoy.", tags: ["people", "core"] },

  // home & things
  { term: "la casa", translation: "the house", partOfSpeech: "noun", exampleSentence: "La casa es pequeña.", tags: ["home", "core"] },
  { term: "la mesa", translation: "the table", partOfSpeech: "noun", exampleSentence: "El gato está en la mesa.", tags: ["home", "core"] },
  { term: "el libro", translation: "the book", partOfSpeech: "noun", exampleSentence: "El libro es importante.", tags: ["home", "core"] },
  { term: "el teléfono", translation: "the telephone", partOfSpeech: "noun", exampleSentence: "Mi teléfono está en la mesa.", tags: ["home", "core"] },
  { term: "el agua", translation: "the water", partOfSpeech: "noun", exampleSentence: "El agua está fría.", tags: ["food", "core"] },
  { term: "la comida", translation: "the food / meal", partOfSpeech: "noun", exampleSentence: "La comida está caliente.", tags: ["food", "core"] },
  { term: "la sopa", translation: "the soup", partOfSpeech: "noun", exampleSentence: "La sopa de mi hermana está fría.", tags: ["food", "core"] },
  { term: "el café", translation: "the coffee", partOfSpeech: "noun", exampleSentence: "Un café, por favor.", tags: ["food", "core"] },
  { term: "el restaurante", translation: "the restaurant", partOfSpeech: "noun", exampleSentence: "El restaurante es pequeño.", tags: ["food", "places"] },

  // animals
  { term: "el gato", translation: "the cat", partOfSpeech: "noun", exampleSentence: "El gato está en la mesa.", tags: ["animals", "core"] },
  { term: "el perro", translation: "the dog", partOfSpeech: "noun", exampleSentence: "El perro es blanco.", tags: ["animals", "core"] },
  { term: "el animal", translation: "the animal", partOfSpeech: "noun", exampleSentence: "El animal es grande.", tags: ["animals", "core"] },
  { term: "la noche", translation: "the night", partOfSpeech: "noun", exampleSentence: "Trabajo en la noche.", tags: ["time", "core"] },

  // places
  { term: "la ciudad", translation: "the city", partOfSpeech: "noun", exampleSentence: "Mi ciudad es grande.", tags: ["places", "core"] },
  { term: "el problema", translation: "the problem", partOfSpeech: "noun", exampleSentence: "El problema es el teléfono.", tags: ["core"] },
  { term: "la escuela", translation: "the school", partOfSpeech: "noun", exampleSentence: "La escuela está en la ciudad.", tags: ["places", "core"] },

  // adjectives
  { term: "grande", translation: "big", partOfSpeech: "adjective", exampleSentence: "La casa es grande.", tags: ["descriptions", "core"] },
  { term: "pequeño", translation: "small", partOfSpeech: "adjective", exampleSentence: "El libro es pequeño.", tags: ["descriptions", "core"] },
  { term: "blanco", translation: "white", partOfSpeech: "adjective", exampleSentence: "El perro es blanco.", tags: ["descriptions", "core"] },
  { term: "negro", translation: "black", partOfSpeech: "adjective", exampleSentence: "El gato es negro.", tags: ["descriptions", "core"] },
  { term: "bueno", translation: "good", partOfSpeech: "adjective", exampleSentence: "El agua es buena.", tags: ["descriptions", "core"] },
  { term: "frío", translation: "cold", partOfSpeech: "adjective", exampleSentence: "La sopa está fría.", tags: ["descriptions", "core"] },
  { term: "caliente", translation: "hot", partOfSpeech: "adjective", exampleSentence: "El café está caliente.", tags: ["descriptions", "core"] },
  { term: "feliz", translation: "happy", partOfSpeech: "adjective", exampleSentence: "Estoy feliz hoy.", tags: ["emotions", "core"] },
  { term: "triste", translation: "sad", partOfSpeech: "adjective", exampleSentence: "Mi amiga está triste.", tags: ["emotions", "core"] },
  { term: "cansado", translation: "tired", partOfSpeech: "adjective", exampleSentence: "Estoy cansado hoy.", tags: ["emotions", "core"] },
  { term: "importante", translation: "important", partOfSpeech: "adjective", exampleSentence: "La familia es importante.", tags: ["descriptions", "core"] },
  { term: "amable", translation: "kind", partOfSpeech: "adjective", exampleSentence: "Mi hermana es amable.", tags: ["descriptions", "core"] },
  { term: "alto", translation: "tall / high", partOfSpeech: "adjective", exampleSentence: "Mi hermano es alto.", tags: ["descriptions", "core"] },

  // pronouns & little words
  { term: "yo", translation: "I", partOfSpeech: "pronoun", exampleSentence: "Yo soy de California.", tags: ["core", "pronouns"] },
  { term: "en casa", translation: "at home", partOfSpeech: "phrase", exampleSentence: "Estoy en casa.", tags: ["place", "core"] },

  // verbs
  { term: "tener", translation: "to have", partOfSpeech: "verb", exampleSentence: "Tengo un perro.", tags: ["verbs", "power"] },
  { term: "querer", translation: "to want", partOfSpeech: "verb", exampleSentence: "Quiero un café.", tags: ["verbs", "power"] },
  { term: "poder", translation: "to be able to / can", partOfSpeech: "verb", exampleSentence: "No puedo ir hoy.", tags: ["verbs", "power"] },
  { term: "ir", translation: "to go", partOfSpeech: "verb", exampleSentence: "Voy a la escuela.", tags: ["verbs", "power"] },
  { term: "comer", translation: "to eat", partOfSpeech: "verb", exampleSentence: "Quiero comer sopa.", tags: ["verbs", "core"] },
  { term: "trabajar", translation: "to work", partOfSpeech: "verb", exampleSentence: "Trabajo en la ciudad.", tags: ["verbs", "core"] },
  { term: "estudiar", translation: "to study", partOfSpeech: "verb", exampleSentence: "Estudio español hoy.", tags: ["verbs", "core"] },
  { term: "el trabajo", translation: "the work / job", partOfSpeech: "noun", exampleSentence: "El trabajo es importante.", tags: ["core"] },

  // numbers & time
  { term: "el año", translation: "the year", partOfSpeech: "noun", exampleSentence: "Tengo treinta años.", tags: ["time", "numbers"] },
  { term: "el cumpleaños", translation: "the birthday", partOfSpeech: "noun", exampleSentence: "Hoy es mi cumpleaños.", tags: ["time"] },

  // people & family (noun-gender-basics)
  { term: "el padre", translation: "the father", partOfSpeech: "noun", exampleSentence: "Mi padre trabaja en la ciudad.", tags: ["people", "family"] },
  { term: "la madre", translation: "the mother", partOfSpeech: "noun", exampleSentence: "Mi madre está en casa.", tags: ["people", "family"] },
  { term: "el hijo", translation: "the son", partOfSpeech: "noun", exampleSentence: "Su hijo es estudiante.", tags: ["people", "family"] },
  { term: "la hija", translation: "the daughter", partOfSpeech: "noun", exampleSentence: "Su hija estudia español.", tags: ["people", "family"] },
  { term: "el hombre", translation: "the man", partOfSpeech: "noun", exampleSentence: "El hombre es alto.", tags: ["people"] },
  { term: "la mujer", translation: "the woman / the wife", partOfSpeech: "noun", exampleSentence: "La mujer habla español.", tags: ["people"] },

  // places & things (noun-gender-basics)
  { term: "el coche", translation: "the car", partOfSpeech: "noun", exampleSentence: "El coche es pequeño.", tags: ["transport"] },
  { term: "el cine", translation: "the cinema", partOfSpeech: "noun", exampleSentence: "El cine está en la ciudad.", tags: ["places"] },
  { term: "el hotel", translation: "the hotel", partOfSpeech: "noun", exampleSentence: "El hotel es grande.", tags: ["places"] },
  { term: "el día", translation: "the day", partOfSpeech: "noun", exampleSentence: "Hoy es un día importante.", tags: ["time"] },
  { term: "la mano", translation: "the hand", partOfSpeech: "noun", exampleSentence: "El gato está en mi mano.", tags: ["body"] },

  // things (indefinite-article)
  { term: "el reloj", translation: "the clock / watch", partOfSpeech: "noun", exampleSentence: "El reloj está en la mesa.", tags: ["home"] },
  { term: "el lápiz", translation: "the pencil", partOfSpeech: "noun", exampleSentence: "El lápiz es pequeño.", tags: ["school"] },
  { term: "la flor", translation: "the flower", partOfSpeech: "noun", exampleSentence: "La flor es blanca.", tags: ["nature"] },
  { term: "la silla", translation: "the chair", partOfSpeech: "noun", exampleSentence: "La silla está en la escuela.", tags: ["home"] },
  { term: "la caja", translation: "the box", partOfSpeech: "noun", exampleSentence: "La caja es grande.", tags: ["home"] },

  // descriptions (adjectives-agreement)
  { term: "inteligente", translation: "intelligent", partOfSpeech: "adjective", exampleSentence: "Mi hermana es inteligente.", tags: ["descriptions"] },
  { term: "joven", translation: "young", partOfSpeech: "adjective", exampleSentence: "Mi hermano es joven.", tags: ["descriptions"] },
  { term: "azul", translation: "blue", partOfSpeech: "adjective", exampleSentence: "El coche es azul.", tags: ["descriptions"] },
  { term: "marrón", translation: "brown", partOfSpeech: "adjective", exampleSentence: "El perro es marrón.", tags: ["descriptions"] },
  { term: "viejo", translation: "old", partOfSpeech: "adjective", exampleSentence: "El hotel es viejo.", tags: ["descriptions"] },

  // numbers (numbers-cardinals)
  { term: "dos", translation: "two", partOfSpeech: "number", exampleSentence: "Dos cafés, por favor.", tags: ["numbers"] },
  { term: "tres", translation: "three", partOfSpeech: "number", exampleSentence: "Tengo tres libros.", tags: ["numbers"] },
  { term: "cuatro", translation: "four", partOfSpeech: "number", exampleSentence: "Hay cuatro sillas.", tags: ["numbers"] },
  { term: "cinco", translation: "five", partOfSpeech: "number", exampleSentence: "La clase tiene cinco estudiantes.", tags: ["numbers"] },
  { term: "seis", translation: "six", partOfSpeech: "number", exampleSentence: "Tengo seis libros.", tags: ["numbers"] },
  { term: "siete", translation: "seven", partOfSpeech: "number", exampleSentence: "El restaurante tiene siete mesas.", tags: ["numbers"] },
  { term: "ocho", translation: "eight", partOfSpeech: "number", exampleSentence: "Ocho amigos están en la escuela.", tags: ["numbers"] },
  { term: "nueve", translation: "nine", partOfSpeech: "number", exampleSentence: "Mi hermana tiene nueve libros.", tags: ["numbers"] },
  { term: "diez", translation: "ten", partOfSpeech: "number", exampleSentence: "El perro tiene diez años.", tags: ["numbers"] },
  { term: "cien", translation: "one hundred", partOfSpeech: "number", exampleSentence: "La escuela tiene cien estudiantes.", tags: ["numbers"] },

  // questions (interrogatives)
  { term: "quién", translation: "who", partOfSpeech: "pronoun", exampleSentence: "¿Quién está en casa?", tags: ["questions"] },
  { term: "qué", translation: "what", partOfSpeech: "pronoun", exampleSentence: "¿Qué comes hoy?", tags: ["questions"] },
  { term: "cuál", translation: "which", partOfSpeech: "pronoun", exampleSentence: "¿Cuál es tu teléfono?", tags: ["questions"] },
  { term: "cuándo", translation: "when", partOfSpeech: "adverb", exampleSentence: "¿Cuándo trabaja tu madre?", tags: ["questions"] },
  { term: "dónde", translation: "where", partOfSpeech: "adverb", exampleSentence: "¿Dónde está el gato?", tags: ["questions"] },
  { term: "cómo", translation: "how", partOfSpeech: "adverb", exampleSentence: "¿Cómo está tu hermana?", tags: ["questions"] },

  // verbs (regular-present)
  { term: "hablar", translation: "to speak", partOfSpeech: "verb", exampleSentence: "Hablo español con mi familia.", tags: ["verbs"] },
  { term: "vivir", translation: "to live", partOfSpeech: "verb", exampleSentence: "Vivo en la ciudad.", tags: ["verbs"] },
  { term: "beber", translation: "to drink", partOfSpeech: "verb", exampleSentence: "Bebo agua.", tags: ["verbs"] },
  { term: "leer", translation: "to read", partOfSpeech: "verb", exampleSentence: "Leo un libro.", tags: ["verbs"] },
  { term: "escribir", translation: "to write", partOfSpeech: "verb", exampleSentence: "Escribo mi nombre.", tags: ["verbs"] },

  // verbs (stem-changers)
  { term: "pensar", translation: "to think", partOfSpeech: "verb", exampleSentence: "Pienso en mi familia.", tags: ["verbs"] },
  { term: "cerrar", translation: "to close", partOfSpeech: "verb", exampleSentence: "Cierro la caja.", tags: ["verbs"] },
  { term: "dormir", translation: "to sleep", partOfSpeech: "verb", exampleSentence: "El perro duerme aquí.", tags: ["verbs"] },
  { term: "volver", translation: "to return", partOfSpeech: "verb", exampleSentence: "Vuelvo a la escuela hoy.", tags: ["verbs"] },
  { term: "pedir", translation: "to ask for / to order", partOfSpeech: "verb", exampleSentence: "Pido un café, por favor.", tags: ["verbs"] },

  // verbs (irregular-yo-present)
  { term: "hacer", translation: "to do / to make", partOfSpeech: "verb", exampleSentence: "Hago la comida.", tags: ["verbs", "power"] },
  { term: "poner", translation: "to put", partOfSpeech: "verb", exampleSentence: "Pongo la mesa.", tags: ["verbs"] },
  { term: "salir", translation: "to leave / to go out", partOfSpeech: "verb", exampleSentence: "Salgo de la escuela a las cinco.", tags: ["verbs"] },
  { term: "conocer", translation: "to know (a person / place)", partOfSpeech: "verb", exampleSentence: "Conozco tu escuela.", tags: ["verbs"] },
  { term: "saber", translation: "to know (a fact)", partOfSpeech: "verb", exampleSentence: "Sé dónde está el hotel.", tags: ["verbs"] },
  { term: "ver", translation: "to see", partOfSpeech: "verb", exampleSentence: "Veo el coche.", tags: ["verbs", "power"] },

  // hay & things (hay-impersonal)
  { term: "hay", translation: "there is / there are", partOfSpeech: "verb", exampleSentence: "Hay un gato en la mesa.", tags: ["core"] },
  { term: "el pan", translation: "the bread", partOfSpeech: "noun", exampleSentence: "El pan está en la mesa.", tags: ["food"] },
  { term: "la leche", translation: "the milk", partOfSpeech: "noun", exampleSentence: "La leche está fría.", tags: ["food"] },
  { term: "el vaso", translation: "the glass", partOfSpeech: "noun", exampleSentence: "El vaso está en la mesa.", tags: ["home"] },

  // daily routine (reflexive-verbs)
  { term: "levantarse", translation: "to get up", partOfSpeech: "verb", exampleSentence: "Me levanto a las siete.", tags: ["daily-routine"] },
  { term: "ducharse", translation: "to shower", partOfSpeech: "verb", exampleSentence: "Me ducho por la mañana.", tags: ["daily-routine"] },
  { term: "acostarse", translation: "to go to bed", partOfSpeech: "verb", exampleSentence: "Me acuesto a las diez.", tags: ["daily-routine"] },
  { term: "despertarse", translation: "to wake up", partOfSpeech: "verb", exampleSentence: "Me despierto a las seis.", tags: ["daily-routine"] },

  // time (ir-a-future)
  { term: "el verano", translation: "the summer", partOfSpeech: "noun", exampleSentence: "El verano es caliente.", tags: ["time"] },
  { term: "el fin de semana", translation: "the weekend", partOfSpeech: "phrase", exampleSentence: "Estudio el fin de semana.", tags: ["time"] },
  { term: "esta noche", translation: "tonight", partOfSpeech: "phrase", exampleSentence: "Voy a estudiar esta noche.", tags: ["time"] },

  // negation (negation-words)
  { term: "nada", translation: "nothing", partOfSpeech: "adverb", exampleSentence: "No como nada.", tags: ["negation"] },
  { term: "nadie", translation: "nobody", partOfSpeech: "pronoun", exampleSentence: "Nadie está en casa.", tags: ["negation"] },
  { term: "nunca", translation: "never", partOfSpeech: "adverb", exampleSentence: "Nunca bebo café.", tags: ["negation"] },
  { term: "también", translation: "too / also", partOfSpeech: "adverb", exampleSentence: "Mi hermana también habla español.", tags: ["negation"] },
  { term: "tampoco", translation: "neither / not either", partOfSpeech: "adverb", exampleSentence: "Yo tampoco puedo ir hoy.", tags: ["negation"] },

  // transport & days (core-prepositions)
  { term: "el autobús", translation: "the bus", partOfSpeech: "noun", exampleSentence: "Voy a la escuela en autobús.", tags: ["transport"] },
  { term: "el tren", translation: "the train", partOfSpeech: "noun", exampleSentence: "El tren está en la ciudad.", tags: ["transport"] },
  { term: "el lunes", translation: "Monday", partOfSpeech: "noun", exampleSentence: "El lunes trabajo en la escuela.", tags: ["time"] },
  { term: "el domingo", translation: "Sunday", partOfSpeech: "noun", exampleSentence: "El domingo estoy en casa.", tags: ["time"] },

  // accent examples (accent-rules)
  { term: "el médico", translation: "the doctor", partOfSpeech: "noun", exampleSentence: "El médico está aquí.", tags: ["people"] },
  { term: "el árbol", translation: "the tree", partOfSpeech: "noun", exampleSentence: "El árbol es grande.", tags: ["nature"] },
  { term: "el inglés", translation: "English (language)", partOfSpeech: "noun", exampleSentence: "Mi hermana estudia inglés.", tags: ["languages"] },

  // article-absence-contrast
  { term: "el abogado", translation: "the lawyer", partOfSpeech: "noun", exampleSentence: "El abogado trabaja en la ciudad.", tags: ["people", "work"] },
  { term: "la novela", translation: "the novel", partOfSpeech: "noun", exampleSentence: "Leo una novela en la noche.", tags: ["school"] },
  { term: "el sello", translation: "the stamp", partOfSpeech: "noun", exampleSentence: "El sello está en la caja.", tags: ["home"] },

  // comparative-adjectives
  { term: "que", translation: "than / that", partOfSpeech: "connector", exampleSentence: "El gato es más pequeño que el perro.", tags: ["comparison", "core"] },
  { term: "como", translation: "as / like", partOfSpeech: "preposition", exampleSentence: "Trabajo como abogado.", tags: ["comparison", "core"] },
  { term: "tan", translation: "as / so", partOfSpeech: "adverb", exampleSentence: "Mi hermano es tan alto como yo.", tags: ["comparison", "core"] },
  { term: "el oso", translation: "the bear", partOfSpeech: "noun", exampleSentence: "El oso es más grande que el perro.", tags: ["animals"] },
  { term: "la jirafa", translation: "the giraffe", partOfSpeech: "noun", exampleSentence: "La jirafa es más alta que el oso.", tags: ["animals"] },
  { term: "mejor", translation: "better", partOfSpeech: "adjective", exampleSentence: "Este café es mejor.", tags: ["comparison", "descriptions"] },
  { term: "peor", translation: "worse", partOfSpeech: "adjective", exampleSentence: "La sopa de hoy es peor.", tags: ["comparison", "descriptions"] },
  { term: "mayor", translation: "older / bigger", partOfSpeech: "adjective", exampleSentence: "Mi hermana es mayor que yo.", tags: ["comparison", "people"] },
  { term: "menor", translation: "younger / smaller", partOfSpeech: "adjective", exampleSentence: "Mi hermano es menor que mi hermana.", tags: ["comparison", "people"] },

  // superlative-adjectives
  { term: "el mundo", translation: "the world", partOfSpeech: "noun", exampleSentence: "El español es importante en el mundo.", tags: ["places"] },

  // possessives
  { term: "mi", translation: "my", partOfSpeech: "determiner", exampleSentence: "Mi casa es pequeña.", tags: ["possessives", "core"] },
  { term: "tu", translation: "your", partOfSpeech: "determiner", exampleSentence: "¿Dónde está tu coche?", tags: ["possessives", "core"] },
  { term: "su", translation: "his / her / their / your (formal)", partOfSpeech: "determiner", exampleSentence: "Su escuela está en la ciudad.", tags: ["possessives", "core"] },
  { term: "nuestro", translation: "our", partOfSpeech: "determiner", exampleSentence: "Nuestro coche es azul.", tags: ["possessives"] },
  { term: "mío", translation: "mine", partOfSpeech: "pronoun", exampleSentence: "El coche es mío.", tags: ["possessives"] },

  // direct-object-pronouns
  { term: "lo", translation: "him / it (m.)", partOfSpeech: "pronoun", exampleSentence: "¿El libro? Lo leo en la noche.", tags: ["pronouns", "core"] },
  { term: "la", translation: "her / it (f.)", partOfSpeech: "pronoun", exampleSentence: "La leche está fría y no la bebo.", tags: ["pronouns", "core"] },
  { term: "los", translation: "them (m. / mixed)", partOfSpeech: "pronoun", exampleSentence: "¿Los gatos? Los veo en la mesa.", tags: ["pronouns", "core"] },
  { term: "las", translation: "them (f.)", partOfSpeech: "pronoun", exampleSentence: "¿Las flores? Las veo.", tags: ["pronouns", "core"] },

  // indirect-object-pronouns
  { term: "me", translation: "me / to me", partOfSpeech: "pronoun", exampleSentence: "Mi madre me escribe.", tags: ["pronouns", "core"] },
  { term: "te", translation: "you / to you", partOfSpeech: "pronoun", exampleSentence: "Te escribo en español.", tags: ["pronouns", "core"] },
  { term: "le", translation: "to him / to her / to you (formal)", partOfSpeech: "pronoun", exampleSentence: "Le leo un libro a mi hijo.", tags: ["pronouns", "core"] },
  { term: "les", translation: "to them / to you all", partOfSpeech: "pronoun", exampleSentence: "Les hablo español.", tags: ["pronouns", "core"] },
  { term: "nos", translation: "to us", partOfSpeech: "pronoun", exampleSentence: "Mi padre nos escribe.", tags: ["pronouns", "core"] },

  // gustar-verbs
  { term: "gustar", translation: "to be pleasing (to like)", partOfSpeech: "verb", exampleSentence: "Me gusta el café.", tags: ["verbs", "power"] },
  { term: "encantar", translation: "to love / to delight", partOfSpeech: "verb", exampleSentence: "Me encanta la comida española.", tags: ["verbs"] },
  { term: "doler", translation: "to hurt", partOfSpeech: "verb", exampleSentence: "Me duele la cabeza.", tags: ["verbs", "body"] },
  { term: "la cabeza", translation: "the head", partOfSpeech: "noun", exampleSentence: "Me duele la cabeza.", tags: ["body"] },

  // estar-progressive
  { term: "ahora", translation: "right now / now", partOfSpeech: "adverb", exampleSentence: "Estoy trabajando ahora.", tags: ["time", "core"] },
  { term: "estar", translation: "to be (state / location)", partOfSpeech: "verb", exampleSentence: "Estoy en casa.", tags: ["verbs", "power"] },

  // combined-object-pronouns
  { term: "dar", translation: "to give", partOfSpeech: "verb", exampleSentence: "Mi madre me da un café.", tags: ["verbs", "power"] },
  { term: "se", translation: "to him/her/you/them (before lo/la)", partOfSpeech: "pronoun", exampleSentence: "Se lo doy a mi hijo.", tags: ["pronouns", "core"] },

  // preterite-regular / past time markers
  { term: "ayer", translation: "yesterday", partOfSpeech: "adverb", exampleSentence: "Ayer trabajé en la escuela.", tags: ["time", "past"] },
  { term: "anoche", translation: "last night", partOfSpeech: "adverb", exampleSentence: "Anoche estuve en casa.", tags: ["time", "past"] },
  { term: "la semana pasada", translation: "last week", partOfSpeech: "phrase", exampleSentence: "Estudié español la semana pasada.", tags: ["time", "past"] },

  // imperfect
  { term: "antes", translation: "before / in the past", partOfSpeech: "adverb", exampleSentence: "Antes vivía en California.", tags: ["time", "past"] },
  { term: "siempre", translation: "always", partOfSpeech: "adverb", exampleSentence: "Siempre comía sopa.", tags: ["time", "core"] },

  // present-perfect
  { term: "haber", translation: "to have (auxiliary)", partOfSpeech: "verb", exampleSentence: "He trabajado hoy.", tags: ["verbs", "power"] },
  { term: "ya", translation: "already", partOfSpeech: "adverb", exampleSentence: "Ya he comido.", tags: ["time", "core"] },
  { term: "alguna vez", translation: "ever / some time", partOfSpeech: "phrase", exampleSentence: "¿Has estado alguna vez en California?", tags: ["time"] },

  // future-simple
  { term: "el año que viene", translation: "next year", partOfSpeech: "phrase", exampleSentence: "El año que viene viviré en California.", tags: ["time", "future"] },
  { term: "luego", translation: "later", partOfSpeech: "adverb", exampleSentence: "Luego hablaré con mi madre.", tags: ["time", "future"] },

  // tu-commands
  { term: "abrir", translation: "to open", partOfSpeech: "verb", exampleSentence: "Abre la caja, por favor.", tags: ["verbs"] },

  // present-uses
  { term: "el mes", translation: "the month", partOfSpeech: "noun", exampleSentence: "Estudio español desde hace tres meses.", tags: ["time"] },
  { term: "desde", translation: "since / from", partOfSpeech: "preposition", exampleSentence: "Vivo en California desde 1998.", tags: ["time", "core"] },
  { term: "desde hace", translation: "for (up to now)", partOfSpeech: "phrase", exampleSentence: "Estudio español desde hace tres meses.", tags: ["time"] },

  // subjunctive
  { term: "esperar", translation: "to hope / to wait", partOfSpeech: "verb", exampleSentence: "Espero que trabajes mañana.", tags: ["verbs", "power"] },
  { term: "tener ganas de", translation: "to feel like", partOfSpeech: "phrase", exampleSentence: "Tengo ganas de comer sopa.", tags: ["verbs", "emotions"] },
  { term: "venir", translation: "to come", partOfSpeech: "verb", exampleSentence: "¿Vienes a casa hoy?", tags: ["verbs", "power"] },

  // subjunctive-probability
  { term: "posible", translation: "possible", partOfSpeech: "adjective", exampleSentence: "Es posible que él trabaje mañana.", tags: ["probability", "core"] },
  { term: "probablemente", translation: "probably", partOfSpeech: "adverb", exampleSentence: "Probablemente venga luego.", tags: ["probability"] },
  { term: "quizá", translation: "maybe / perhaps", partOfSpeech: "adverb", exampleSentence: "Quizá esté en casa.", tags: ["probability"] },

  // indicative-vs-subjunctive
  { term: "creer", translation: "to believe / to think", partOfSpeech: "verb", exampleSentence: "Creo que mi madre está en casa.", tags: ["verbs", "opinion"] },
  { term: "la verdad", translation: "the truth", partOfSpeech: "noun", exampleSentence: "Es verdad que mi hermana estudia español.", tags: ["core"] },

  // conditionals-real
  { term: "si", translation: "if", partOfSpeech: "connector", exampleSentence: "Si trabajo, como en casa.", tags: ["core", "conditionals"] },

  // definite-article-uses
  { term: "tocar", translation: "to play / to touch", partOfSpeech: "verb", exampleSentence: "Mi hermana toca el piano.", tags: ["verbs"] },

  // indefinite-determiners
  { term: "todo", translation: "all / every", partOfSpeech: "determiner", exampleSentence: "Todos mis libros están en casa.", tags: ["core"] },
  { term: "otro", translation: "another / other", partOfSpeech: "determiner", exampleSentence: "Quiero otra sopa, por favor.", tags: ["core"] },

  // reflexive-pronouns
  { term: "lavarse", translation: "to wash (oneself)", partOfSpeech: "verb", exampleSentence: "Me lavo el pelo.", tags: ["daily-routine"] },
  { term: "afeitarse", translation: "to shave", partOfSpeech: "verb", exampleSentence: "Ricardo se afeita todas las mañanas.", tags: ["daily-routine"] },

  // place-prepositions
  { term: "encima de", translation: "on top of", partOfSpeech: "preposition", exampleSentence: "El libro está encima de la mesa.", tags: ["place"] },
  { term: "debajo de", translation: "under", partOfSpeech: "preposition", exampleSentence: "El gato está debajo de la silla.", tags: ["place"] },
  { term: "dentro de", translation: "inside", partOfSpeech: "preposition", exampleSentence: "El pan está dentro de la caja.", tags: ["place"] },
  { term: "cerca de", translation: "near", partOfSpeech: "preposition", exampleSentence: "Vivimos cerca de la escuela.", tags: ["place", "core"] },
  { term: "lejos de", translation: "far from", partOfSpeech: "preposition", exampleSentence: "El coche está lejos de la casa.", tags: ["place"] },

  // por-vs-para
  { term: "por", translation: "by / for (reason, route)", partOfSpeech: "preposition", exampleSentence: "Llámame por teléfono.", tags: ["core", "prepositions"] },
  { term: "para", translation: "for (purpose, recipient)", partOfSpeech: "preposition", exampleSentence: "Este regalo es para mi madre.", tags: ["core", "prepositions"] },
  { term: "llamar", translation: "to call", partOfSpeech: "verb", exampleSentence: "Llámame por teléfono esta noche.", tags: ["verbs"] },

  // demonstratives
  { term: "este", translation: "this", partOfSpeech: "determiner", exampleSentence: "Este gato es negro.", tags: ["core", "determiners"] },
  { term: "ese", translation: "that", partOfSpeech: "determiner", exampleSentence: "Ese libro es viejo.", tags: ["core", "determiners"] },
  { term: "aquel", translation: "that (over there)", partOfSpeech: "determiner", exampleSentence: "Aquel coche está lejos.", tags: ["determiners"] },

  // quantity-words
  { term: "mucho", translation: "a lot / much", partOfSpeech: "adverb", exampleSentence: "No tengo mucho tiempo.", tags: ["quantity", "core"] },
  { term: "poco", translation: "little / few", partOfSpeech: "adverb", exampleSentence: "Tengo poco tiempo hoy.", tags: ["quantity"] },
  { term: "demasiado", translation: "too much", partOfSpeech: "adverb", exampleSentence: "Hay demasiada gente en el cine.", tags: ["quantity"] },
  { term: "suficiente", translation: "enough", partOfSpeech: "adjective", exampleSentence: "Hay suficiente pan.", tags: ["quantity"] },

  // comparison-with-nouns
  { term: "tanto", translation: "as much / so much", partOfSpeech: "adverb", exampleSentence: "No tengo tantos gatos como mi madre.", tags: ["comparison"] },

  // adverbs-place-time
  { term: "allí", translation: "there (far)", partOfSpeech: "adverb", exampleSentence: "El perro está allí.", tags: ["place", "core"] },
  { term: "después", translation: "after / later", partOfSpeech: "adverb", exampleSentence: "Ahora estudio; después como.", tags: ["time", "core"] },
  { term: "todavía", translation: "still / yet", partOfSpeech: "adverb", exampleSentence: "Todavía trabajo en la escuela.", tags: ["time", "core"] },

  // prepositional-pronouns
  { term: "mí", translation: "me (after a preposition)", partOfSpeech: "pronoun", exampleSentence: "Este regalo es para mí.", tags: ["pronouns", "core"] },
  { term: "contigo", translation: "with you", partOfSpeech: "preposition", exampleSentence: "¿Vienes conmigo al cine?", tags: ["pronouns"] },

  // frequency-adverbs
  { term: "a menudo", translation: "often", partOfSpeech: "adverb", exampleSentence: "Voy al cine a menudo.", tags: ["frequency"] },
  { term: "de vez en cuando", translation: "once in a while", partOfSpeech: "phrase", exampleSentence: "Comemos pescado de vez en cuando.", tags: ["frequency"] },

  // quantity-adverbs
  { term: "muy", translation: "very", partOfSpeech: "adverb", exampleSentence: "El café está muy caliente.", tags: ["quantity", "core"] },
  { term: "bastante", translation: "quite / enough", partOfSpeech: "adverb", exampleSentence: "Trabajo bastante en la noche.", tags: ["quantity"] },

  // manner-adverbs
  { term: "bien", translation: "well", partOfSpeech: "adverb", exampleSentence: "Hablas español muy bien.", tags: ["manner", "core"] },
  { term: "mal", translation: "badly", partOfSpeech: "adverb", exampleSentence: "Estudio mucho, pero duermo mal.", tags: ["manner", "core"] },

  // verb-prepositions
  { term: "soñar", translation: "to dream", partOfSpeech: "verb", exampleSentence: "Sueño con California.", tags: ["verbs"] },

  // connectors
  { term: "pero", translation: "but", partOfSpeech: "connector", exampleSentence: "No me gusta la carne, pero me encanta el pescado.", tags: ["connector", "core"] },
  { term: "porque", translation: "because", partOfSpeech: "connector", exampleSentence: "Estudio porque quiero viajar.", tags: ["connector", "core"] },
  { term: "ni", translation: "nor / not even", partOfSpeech: "connector", exampleSentence: "No como carne ni pescado.", tags: ["connector", "negation"] },

  // infinitive-uses
  { term: "deber", translation: "should / to owe", partOfSpeech: "verb", exampleSentence: "Debes llamar a tu madre.", tags: ["verbs", "power"] },
  { term: "soler", translation: "to usually do", partOfSpeech: "verb", exampleSentence: "Suelo comer en casa.", tags: ["verbs"] },
  { term: "acabar de", translation: "to have just (done)", partOfSpeech: "phrase", exampleSentence: "El autobús acaba de salir.", tags: ["verbs"] },

  // gerund-uses
  { term: "escuchar", translation: "to listen / to hear", partOfSpeech: "verb", exampleSentence: "Estudio escuchando música.", tags: ["verbs"] },

  // participle-uses
  { term: "abierto", translation: "open", partOfSpeech: "adjective", exampleSentence: "La caja está abierta.", tags: ["descriptions"] },
  { term: "cerrado", translation: "closed", partOfSpeech: "adjective", exampleSentence: "El restaurante está cerrado.", tags: ["descriptions"] },

  // numbers-ordinals
  { term: "primero", translation: "first", partOfSpeech: "number", exampleSentence: "Es mi primer libro.", tags: ["numbers"] },
  { term: "segundo", translation: "second", partOfSpeech: "number", exampleSentence: "Vivo en el segundo piso.", tags: ["numbers"] },

  // relative-clauses
  { term: "quien", translation: "who (after preposition)", partOfSpeech: "pronoun", exampleSentence: "Mi madre, con quien hablo cada noche, vive en California.", tags: ["pronouns", "core"] },

  // reflexive-commands
  { term: "sentarse", translation: "to sit down", partOfSpeech: "verb", exampleSentence: "Siéntate aquí, por favor.", tags: ["daily-routine"] },

  // commands-pronouns
  { term: "decir", translation: "to say / to tell", partOfSpeech: "verb", exampleSentence: "Dime la verdad.", tags: ["verbs", "power"] },

  // time-clauses
  { term: "llegar", translation: "to arrive", partOfSpeech: "verb", exampleSentence: "Llego a casa a las cinco.", tags: ["verbs", "power"] },

  // consequence-clauses
  // consequence-clauses
  { term: "así que", translation: "so", partOfSpeech: "connector", exampleSentence: "No hay pan, así que como sopa.", tags: ["connector"] },

  // Madrigal cognates — curated tranche 1 (content/drafts/madrigal-curated.json)
  { term: "la información", translation: "the information", partOfSpeech: "noun", exampleSentence: "La información es importante.", tags: ["madrigal", "cognates"] },
  { term: "la acción", translation: "the action", partOfSpeech: "noun", exampleSentence: "Cada acción es importante.", tags: ["madrigal", "cognates"] },
  { term: "la educación", translation: "the education", partOfSpeech: "noun", exampleSentence: "La educación es importante.", tags: ["madrigal", "cognates"] },
  { term: "la descripción", translation: "the description", partOfSpeech: "noun", exampleSentence: "La descripción del libro es buena.", tags: ["madrigal", "cognates"] },
  { term: "la solución", translation: "the solution", partOfSpeech: "noun", exampleSentence: "La solución es fácil.", tags: ["madrigal", "cognates"] },
  { term: "la posición", translation: "the position", partOfSpeech: "noun", exampleSentence: "Mi posición es importante.", tags: ["madrigal", "cognates"] },
  { term: "la sección", translation: "the section", partOfSpeech: "noun", exampleSentence: "Leo una sección del libro.", tags: ["madrigal", "cognates"] },
  { term: "la cooperación", translation: "the cooperation", partOfSpeech: "noun", exampleSentence: "Necesitamos cooperación.", tags: ["madrigal", "cognates"] },
  { term: "la invitación", translation: "the invitation", partOfSpeech: "noun", exampleSentence: "Tengo una invitación para ti.", tags: ["madrigal", "cognates"] },
  { term: "la traducción", translation: "the translation", partOfSpeech: "noun", exampleSentence: "Leo la traducción del libro.", tags: ["madrigal", "cognates"] },
  { term: "la condición", translation: "the condition", partOfSpeech: "noun", exampleSentence: "El coche está en buena condición.", tags: ["madrigal", "cognates"] },
  { term: "la canción", translation: "the song", partOfSpeech: "noun", exampleSentence: "La canción es buena.", tags: ["madrigal", "cognates"] },
  { term: "la universidad", translation: "the university", partOfSpeech: "noun", exampleSentence: "La universidad está en la ciudad.", tags: ["madrigal", "cognates"] },
  { term: "la capacidad", translation: "the ability", partOfSpeech: "noun", exampleSentence: "Tengo la capacidad para estudiar.", tags: ["madrigal", "cognates"] },
  { term: "la dificultad", translation: "the difficulty", partOfSpeech: "noun", exampleSentence: "No veo la dificultad.", tags: ["madrigal", "cognates"] },
  { term: "la felicidad", translation: "the happiness", partOfSpeech: "noun", exampleSentence: "La felicidad es importante.", tags: ["madrigal", "cognates"] },
  { term: "la posibilidad", translation: "the possibility", partOfSpeech: "noun", exampleSentence: "Hay una posibilidad.", tags: ["madrigal", "cognates"] },
  { term: "la sociedad", translation: "the society", partOfSpeech: "noun", exampleSentence: "La sociedad es importante.", tags: ["madrigal", "cognates"] },
  { term: "la actividad", translation: "the activity", partOfSpeech: "noun", exampleSentence: "Mi actividad favorita es leer.", tags: ["madrigal", "cognates"] },
  { term: "la libertad", translation: "the freedom", partOfSpeech: "noun", exampleSentence: "Vivo con libertad.", tags: ["madrigal", "cognates"] },
  { term: "el presidente", translation: "the president", partOfSpeech: "noun", exampleSentence: "El presidente trabaja mucho.", tags: ["madrigal", "cognates"] },
  { term: "el elefante", translation: "the elephant", partOfSpeech: "noun", exampleSentence: "El elefante es grande.", tags: ["madrigal", "cognates"] },
  { term: "el accidente", translation: "the accident", partOfSpeech: "noun", exampleSentence: "El accidente es un problema.", tags: ["madrigal", "cognates"] },
  { term: "el dentista", translation: "the dentist", partOfSpeech: "noun", exampleSentence: "El dentista trabaja en la ciudad.", tags: ["madrigal", "cognates"] },
  { term: "el violinista", translation: "the violinist", partOfSpeech: "noun", exampleSentence: "El violinista toca el violín.", tags: ["madrigal", "cognates"] },
  { term: "el artista", translation: "the artist", partOfSpeech: "noun", exampleSentence: "El artista es mi amigo.", tags: ["madrigal", "cognates"] },
  { term: "el periodista", translation: "the journalist", partOfSpeech: "noun", exampleSentence: "El periodista trabaja en la ciudad.", tags: ["madrigal", "cognates"] },
  { term: "la literatura", translation: "the literature", partOfSpeech: "noun", exampleSentence: "La literatura es importante.", tags: ["madrigal", "cognates"] },
  { term: "la cultura", translation: "the culture", partOfSpeech: "noun", exampleSentence: "Me gusta la cultura.", tags: ["madrigal", "cognates"] },
  { term: "la arquitectura", translation: "the architecture", partOfSpeech: "noun", exampleSentence: "La arquitectura de la ciudad es bonita.", tags: ["madrigal", "cognates"] },
  { term: "la importancia", translation: "the importance", partOfSpeech: "noun", exampleSentence: "No veo la importancia.", tags: ["madrigal", "cognates"] },
  { term: "la diferencia", translation: "the difference", partOfSpeech: "noun", exampleSentence: "Es una diferencia grande.", tags: ["madrigal", "cognates"] },
  { term: "la experiencia", translation: "the experience", partOfSpeech: "noun", exampleSentence: "Es una experiencia buena.", tags: ["madrigal", "cognates"] },
  { term: "la paciencia", translation: "the patience", partOfSpeech: "noun", exampleSentence: "Tengo paciencia.", tags: ["madrigal", "cognates"] },
  { term: "la biografía", translation: "the biography", partOfSpeech: "noun", exampleSentence: "Leo la biografía de un artista.", tags: ["madrigal", "cognates"] },
  { term: "la geografía", translation: "the geography", partOfSpeech: "noun", exampleSentence: "La geografía de California es interesante.", tags: ["madrigal", "cognates"] },
  { term: "la energía", translation: "the energy", partOfSpeech: "noun", exampleSentence: "Tengo energía hoy.", tags: ["madrigal", "cognates"] },
  { term: "el error", translation: "the mistake", partOfSpeech: "noun", exampleSentence: "Es un error.", tags: ["madrigal", "cognates"] },
  { term: "el favor", translation: "the favor", partOfSpeech: "noun", exampleSentence: "Tengo un favor para ti.", tags: ["madrigal", "cognates"] },
  { term: "el color", translation: "the color", partOfSpeech: "noun", exampleSentence: "El color del coche es azul.", tags: ["madrigal", "cognates"] },
  { term: "el motor", translation: "the motor", partOfSpeech: "noun", exampleSentence: "El motor del coche es bueno.", tags: ["madrigal", "cognates"] },
  { term: "el canal", translation: "the channel", partOfSpeech: "noun", exampleSentence: "El canal está en la ciudad.", tags: ["madrigal", "cognates"] },
  { term: "el cable", translation: "the cable", partOfSpeech: "noun", exampleSentence: "El cable está en la mesa.", tags: ["madrigal", "cognates"] },
  { term: "el secretario", translation: "the secretary", partOfSpeech: "noun", exampleSentence: "El secretario trabaja en la escuela.", tags: ["madrigal", "cognates"] },
  { term: "el minuto", translation: "the minute", partOfSpeech: "noun", exampleSentence: "Espero un minuto, por favor.", tags: ["madrigal", "cognates"] },
  { term: "el instituto", translation: "the institute", partOfSpeech: "noun", exampleSentence: "El instituto está en la ciudad.", tags: ["madrigal", "cognates"] },
  { term: "el programa", translation: "the program", partOfSpeech: "noun", exampleSentence: "El programa es bueno.", tags: ["madrigal", "cognates"] },
  { term: "el sistema", translation: "the system", partOfSpeech: "noun", exampleSentence: "El sistema es fácil.", tags: ["madrigal", "cognates"] },
  { term: "el clima", translation: "the climate", partOfSpeech: "noun", exampleSentence: "El clima de California es bueno.", tags: ["madrigal", "cognates"] },
  { term: "el público", translation: "the public", partOfSpeech: "noun", exampleSentence: "El público está en el cine.", tags: ["madrigal", "cognates"] },
  { term: "la gasolina", translation: "the gas", partOfSpeech: "noun", exampleSentence: "El coche tiene gasolina.", tags: ["madrigal", "cognates"] },

  // Madrigal cognates — curated tranche 2
  { term: "la atención", translation: "the attention", partOfSpeech: "noun", exampleSentence: "Necesito tu atención.", tags: ["madrigal", "cognates"] },
  { term: "la ambición", translation: "the ambition", partOfSpeech: "noun", exampleSentence: "Su ambición es grande.", tags: ["madrigal", "cognates"] },
  { term: "la celebración", translation: "the celebration", partOfSpeech: "noun", exampleSentence: "La celebración es en casa.", tags: ["madrigal", "cognates"] },
  { term: "la civilización", translation: "the civilization", partOfSpeech: "noun", exampleSentence: "La civilización es vieja.", tags: ["madrigal", "cognates"] },
  { term: "la colaboración", translation: "the collaboration", partOfSpeech: "noun", exampleSentence: "Necesito tu colaboración.", tags: ["madrigal", "cognates"] },
  { term: "la colección", translation: "the collection", partOfSpeech: "noun", exampleSentence: "Tengo una colección de libros.", tags: ["madrigal", "cognates"] },
  { term: "la comunicación", translation: "the communication", partOfSpeech: "noun", exampleSentence: "La comunicación es importante.", tags: ["madrigal", "cognates"] },
  { term: "la conversación", translation: "the conversation", partOfSpeech: "noun", exampleSentence: "Tengo una conversación con mi madre.", tags: ["madrigal", "cognates"] },
  { term: "la explicación", translation: "the explanation", partOfSpeech: "noun", exampleSentence: "La explicación es fácil.", tags: ["madrigal", "cognates"] },
  { term: "la nación", translation: "the nation", partOfSpeech: "noun", exampleSentence: "La nación es grande.", tags: ["madrigal", "cognates"] },
  { term: "la población", translation: "the population", partOfSpeech: "noun", exampleSentence: "La población de la ciudad es grande.", tags: ["madrigal", "cognates"] },
  { term: "la revolución", translation: "the revolution", partOfSpeech: "noun", exampleSentence: "Es una revolución nueva.", tags: ["madrigal", "cognates"] },
  { term: "la situación", translation: "the situation", partOfSpeech: "noun", exampleSentence: "La situación es buena.", tags: ["madrigal", "cognates"] },
  { term: "la decisión", translation: "the decision", partOfSpeech: "noun", exampleSentence: "Es una decisión importante.", tags: ["madrigal", "cognates"] },
  { term: "la lección", translation: "the lesson", partOfSpeech: "noun", exampleSentence: "La lección es fácil.", tags: ["madrigal", "cognates"] },
  { term: "la dirección", translation: "the address / direction", partOfSpeech: "noun", exampleSentence: "¿Cuál es la dirección?", tags: ["madrigal", "cognates"] },
  { term: "la autoridad", translation: "the authority", partOfSpeech: "noun", exampleSentence: "La autoridad está aquí.", tags: ["madrigal", "cognates"] },
  { term: "la comunidad", translation: "the community", partOfSpeech: "noun", exampleSentence: "La comunidad es grande.", tags: ["madrigal", "cognates"] },
  { term: "la curiosidad", translation: "the curiosity", partOfSpeech: "noun", exampleSentence: "Tengo curiosidad.", tags: ["madrigal", "cognates"] },
  { term: "la electricidad", translation: "the electricity", partOfSpeech: "noun", exampleSentence: "La electricidad es importante en la casa.", tags: ["madrigal", "cognates"] },
  { term: "la necesidad", translation: "the necessity", partOfSpeech: "noun", exampleSentence: "Es una necesidad.", tags: ["madrigal", "cognates"] },
  { term: "la velocidad", translation: "the speed", partOfSpeech: "noun", exampleSentence: "La velocidad del coche es alta.", tags: ["madrigal", "cognates"] },
  { term: "el agente", translation: "the agent", partOfSpeech: "noun", exampleSentence: "El agente trabaja en la ciudad.", tags: ["madrigal", "cognates"] },
  { term: "el cliente", translation: "the customer", partOfSpeech: "noun", exampleSentence: "El cliente quiere un café.", tags: ["madrigal", "cognates"] },
  { term: "el conductor", translation: "the driver", partOfSpeech: "noun", exampleSentence: "El conductor trabaja en el autobús.", tags: ["madrigal", "cognates"] },
  { term: "el hospital", translation: "the hospital", partOfSpeech: "noun", exampleSentence: "El hospital está en la ciudad.", tags: ["madrigal", "cognates"] },
  { term: "el profesor", translation: "the teacher", partOfSpeech: "noun", exampleSentence: "El profesor habla español.", tags: ["madrigal", "cognates"] },
  { term: "el paciente", translation: "the patient", partOfSpeech: "noun", exampleSentence: "El paciente está en el hospital.", tags: ["madrigal", "cognates"] },
  { term: "el instrumento", translation: "the instrument", partOfSpeech: "noun", exampleSentence: "El instrumento es nuevo.", tags: ["madrigal", "cognates"] },
  { term: "el turista", translation: "the tourist", partOfSpeech: "noun", exampleSentence: "El turista está en la ciudad.", tags: ["madrigal", "cognates"] },
  { term: "el guitarrista", translation: "the guitarist", partOfSpeech: "noun", exampleSentence: "El guitarrista toca la guitarra.", tags: ["madrigal", "cognates"] },
  { term: "el pianista", translation: "the pianist", partOfSpeech: "noun", exampleSentence: "El pianista toca el piano.", tags: ["madrigal", "cognates"] },
  { term: "el optimista", translation: "the optimist", partOfSpeech: "noun", exampleSentence: "Mi hermano es optimista.", tags: ["madrigal", "cognates"] },
  { term: "la lista", translation: "the list", partOfSpeech: "noun", exampleSentence: "Leo la lista de libros.", tags: ["madrigal", "cognates"] },
  { term: "el edificio", translation: "the building", partOfSpeech: "noun", exampleSentence: "El edificio es grande y viejo.", tags: ["madrigal", "cognates"] },
  { term: "el servicio", translation: "the service", partOfSpeech: "noun", exampleSentence: "El servicio es bueno.", tags: ["madrigal", "cognates"] },
  { term: "la distancia", translation: "the distance", partOfSpeech: "noun", exampleSentence: "La distancia es grande.", tags: ["madrigal", "cognates"] },
  { term: "la independencia", translation: "the independence", partOfSpeech: "noun", exampleSentence: "Vivo con independencia.", tags: ["madrigal", "cognates"] },
  { term: "la emergencia", translation: "the emergency", partOfSpeech: "noun", exampleSentence: "Es una emergencia.", tags: ["madrigal", "cognates"] },
  { term: "la democracia", translation: "the democracy", partOfSpeech: "noun", exampleSentence: "La democracia es importante.", tags: ["madrigal", "cognates"] },
  { term: "la medicina", translation: "the medicine", partOfSpeech: "noun", exampleSentence: "La medicina está en la mesa.", tags: ["madrigal", "cognates"] },
  { term: "la vitamina", translation: "the vitamin", partOfSpeech: "noun", exampleSentence: "La vitamina es buena.", tags: ["madrigal", "cognates"] },
  { term: "la rutina", translation: "the routine", partOfSpeech: "noun", exampleSentence: "Mi rutina es fácil.", tags: ["madrigal", "cognates"] },
  { term: "la agenda", translation: "the agenda", partOfSpeech: "noun", exampleSentence: "La agenda está en la mesa.", tags: ["madrigal", "cognates"] },
  { term: "el ingeniero", translation: "the engineer", partOfSpeech: "noun", exampleSentence: "El ingeniero trabaja en la ciudad.", tags: ["madrigal", "cognates"] },
  { term: "el precio", translation: "the price", partOfSpeech: "noun", exampleSentence: "El precio es diez.", tags: ["madrigal", "cognates"] },
  { term: "la bolsa", translation: "the bag", partOfSpeech: "noun", exampleSentence: "La bolsa está en la mesa.", tags: ["madrigal", "cognates"] },
  { term: "la tienda", translation: "the shop", partOfSpeech: "noun", exampleSentence: "La tienda está en la ciudad.", tags: ["madrigal", "cognates"] },
  { term: "la semana", translation: "the week", partOfSpeech: "noun", exampleSentence: "Estudio español cada semana.", tags: ["madrigal", "cognates"] },
  { term: "la economía", translation: "the economy", partOfSpeech: "noun", exampleSentence: "La economía es importante.", tags: ["madrigal", "cognates"] },
  { term: "la fotografía", translation: "the photograph", partOfSpeech: "noun", exampleSentence: "La fotografía es vieja.", tags: ["madrigal", "cognates"] },
  { term: "la filosofía", translation: "the philosophy", partOfSpeech: "noun", exampleSentence: "La filosofía es interesante.", tags: ["madrigal", "cognates"] },
  { term: "la entrevista", translation: "the interview", partOfSpeech: "noun", exampleSentence: "La entrevista es mañana.", tags: ["madrigal", "cognates"] },
  { term: "la revista", translation: "the magazine", partOfSpeech: "noun", exampleSentence: "Leo una revista en la noche.", tags: ["madrigal", "cognates"] },
  { term: "la frase", translation: "the sentence", partOfSpeech: "noun", exampleSentence: "La frase es fácil.", tags: ["madrigal", "cognates"] },
  { term: "la palabra", translation: "the word", partOfSpeech: "noun", exampleSentence: "Es una palabra nueva.", tags: ["madrigal", "cognates"] },
  { term: "el vehículo", translation: "the vehicle", partOfSpeech: "noun", exampleSentence: "El vehículo está en la calle.", tags: ["madrigal", "cognates"] },
  { term: "el acto", translation: "the act", partOfSpeech: "noun", exampleSentence: "Es un acto bueno.", tags: ["madrigal", "cognates"] },
  { term: "el producto", translation: "the product", partOfSpeech: "noun", exampleSentence: "El producto es bueno.", tags: ["madrigal", "cognates"] },
  { term: "el contrato", translation: "the contract", partOfSpeech: "noun", exampleSentence: "Leo el contrato.", tags: ["madrigal", "cognates"] },
  { term: "el conflicto", translation: "the conflict", partOfSpeech: "noun", exampleSentence: "El conflicto es grande.", tags: ["madrigal", "cognates"] },
  { term: "el discurso", translation: "the speech", partOfSpeech: "noun", exampleSentence: "El discurso es largo.", tags: ["madrigal", "cognates"] },
  { term: "la temperatura", translation: "the temperature", partOfSpeech: "noun", exampleSentence: "La temperatura es alta.", tags: ["madrigal", "cognates"] },
  { term: "la aventura", translation: "the adventure", partOfSpeech: "noun", exampleSentence: "Es una aventura grande.", tags: ["madrigal", "cognates"] },
  { term: "la estructura", translation: "the structure", partOfSpeech: "noun", exampleSentence: "La estructura es vieja.", tags: ["madrigal", "cognates"] },
  { term: "el idioma", translation: "the language", partOfSpeech: "noun", exampleSentence: "El idioma es fácil.", tags: ["madrigal", "cognates"] },
  { term: "el telegrama", translation: "the telegram", partOfSpeech: "noun", exampleSentence: "El telegrama está en la mesa.", tags: ["madrigal", "cognates"] },

  // Madrigal cognates — curated tranche 3
  { term: "la administración", translation: "the administration", partOfSpeech: "noun", exampleSentence: "Trabajo en la administración.", tags: ["madrigal", "cognates"] },
  { term: "la combinación", translation: "the combination", partOfSpeech: "noun", exampleSentence: "Es una combinación buena.", tags: ["madrigal", "cognates"] },
  { term: "la concentración", translation: "the concentration", partOfSpeech: "noun", exampleSentence: "Necesito concentración.", tags: ["madrigal", "cognates"] },
  { term: "la conclusión", translation: "the conclusion", partOfSpeech: "noun", exampleSentence: "La conclusión es fácil.", tags: ["madrigal", "cognates"] },
  { term: "la creación", translation: "the creation", partOfSpeech: "noun", exampleSentence: "Es una creación nueva.", tags: ["madrigal", "cognates"] },
  { term: "la declaración", translation: "the declaration", partOfSpeech: "noun", exampleSentence: "Leo la declaración.", tags: ["madrigal", "cognates"] },
  { term: "la definición", translation: "the definition", partOfSpeech: "noun", exampleSentence: "La definición es fácil.", tags: ["madrigal", "cognates"] },
  { term: "la elección", translation: "the election", partOfSpeech: "noun", exampleSentence: "Es una elección importante.", tags: ["madrigal", "cognates"] },
  { term: "la emoción", translation: "the emotion", partOfSpeech: "noun", exampleSentence: "Es una emoción buena.", tags: ["madrigal", "cognates"] },
  { term: "la excepción", translation: "the exception", partOfSpeech: "noun", exampleSentence: "Es una excepción.", tags: ["madrigal", "cognates"] },
  { term: "la expresión", translation: "the expression", partOfSpeech: "noun", exampleSentence: "La expresión es fácil.", tags: ["madrigal", "cognates"] },
  { term: "la formación", translation: "the formation", partOfSpeech: "noun", exampleSentence: "La formación es importante.", tags: ["madrigal", "cognates"] },
  { term: "la generación", translation: "the generation", partOfSpeech: "noun", exampleSentence: "Es la nueva generación.", tags: ["madrigal", "cognates"] },
  { term: "la imaginación", translation: "the imagination", partOfSpeech: "noun", exampleSentence: "Tengo imaginación.", tags: ["madrigal", "cognates"] },
  { term: "la institución", translation: "the institution", partOfSpeech: "noun", exampleSentence: "La institución está en la ciudad.", tags: ["madrigal", "cognates"] },
  { term: "la instrucción", translation: "the instruction", partOfSpeech: "noun", exampleSentence: "Leo la instrucción.", tags: ["madrigal", "cognates"] },
  { term: "la intención", translation: "the intention", partOfSpeech: "noun", exampleSentence: "Mi intención es buena.", tags: ["madrigal", "cognates"] },
  { term: "la introducción", translation: "the introduction", partOfSpeech: "noun", exampleSentence: "Leo la introducción del libro.", tags: ["madrigal", "cognates"] },
  { term: "la investigación", translation: "the investigation", partOfSpeech: "noun", exampleSentence: "La investigación es importante.", tags: ["madrigal", "cognates"] },
  { term: "la opinión", translation: "the opinion", partOfSpeech: "noun", exampleSentence: "Es mi opinión.", tags: ["madrigal", "cognates"] },
  { term: "la relación", translation: "the relation", partOfSpeech: "noun", exampleSentence: "La relación es buena.", tags: ["madrigal", "cognates"] },
  { term: "la satisfacción", translation: "the satisfaction", partOfSpeech: "noun", exampleSentence: "Tengo satisfacción.", tags: ["madrigal", "cognates"] },
  { term: "la tradición", translation: "the tradition", partOfSpeech: "noun", exampleSentence: "Es una tradición de la familia.", tags: ["madrigal", "cognates"] },
  { term: "la reunión", translation: "the meeting", partOfSpeech: "noun", exampleSentence: "La reunión es mañana.", tags: ["madrigal", "cognates"] },
  { term: "la identidad", translation: "the identity", partOfSpeech: "noun", exampleSentence: "Es mi identidad.", tags: ["madrigal", "cognates"] },
  { term: "la humanidad", translation: "the humanity", partOfSpeech: "noun", exampleSentence: "La humanidad es importante.", tags: ["madrigal", "cognates"] },
  { term: "la realidad", translation: "the reality", partOfSpeech: "noun", exampleSentence: "Es la realidad.", tags: ["madrigal", "cognates"] },
  { term: "la unidad", translation: "the unity", partOfSpeech: "noun", exampleSentence: "La unidad es importante.", tags: ["madrigal", "cognates"] },
  { term: "la variedad", translation: "the variety", partOfSpeech: "noun", exampleSentence: "Hay una variedad grande.", tags: ["madrigal", "cognates"] },
  { term: "la responsabilidad", translation: "the responsibility", partOfSpeech: "noun", exampleSentence: "Es mi responsabilidad.", tags: ["madrigal", "cognates"] },
  { term: "la utilidad", translation: "the utility", partOfSpeech: "noun", exampleSentence: "La utilidad es grande.", tags: ["madrigal", "cognates"] },
  { term: "el taxi", translation: "the taxi", partOfSpeech: "noun", exampleSentence: "El taxi está en la calle.", tags: ["madrigal", "cognates"] },
  { term: "el aeropuerto", translation: "the airport", partOfSpeech: "noun", exampleSentence: "El aeropuerto está en la ciudad.", tags: ["madrigal", "cognates"] },
  { term: "la farmacia", translation: "the pharmacy", partOfSpeech: "noun", exampleSentence: "La farmacia está en la ciudad.", tags: ["madrigal", "cognates"] },
  { term: "la crema", translation: "the cream", partOfSpeech: "noun", exampleSentence: "La crema está en la mesa.", tags: ["madrigal", "cognates"] },
  { term: "la carne", translation: "the meat", partOfSpeech: "noun", exampleSentence: "Yo como carne.", tags: ["madrigal", "cognates"] },
  { term: "el sombrero", translation: "the hat", partOfSpeech: "noun", exampleSentence: "El sombrero es azul.", tags: ["madrigal", "cognates"] },
  { term: "la blusa", translation: "the blouse", partOfSpeech: "noun", exampleSentence: "La blusa es blanca.", tags: ["madrigal", "cognates"] },
  { term: "la disciplina", translation: "the discipline", partOfSpeech: "noun", exampleSentence: "La disciplina es importante.", tags: ["madrigal", "cognates"] },
  { term: "la doctrina", translation: "the doctrine", partOfSpeech: "noun", exampleSentence: "La doctrina es vieja.", tags: ["madrigal", "cognates"] },
  { term: "el suéter", translation: "the sweater", partOfSpeech: "noun", exampleSentence: "Mi suéter es marrón.", tags: ["madrigal", "cognates"] },
  { term: "el estilo", translation: "the style", partOfSpeech: "noun", exampleSentence: "Me gusta el estilo.", tags: ["madrigal", "cognates"] },
  { term: "el periódico", translation: "the newspaper", partOfSpeech: "noun", exampleSentence: "Leo el periódico en la noche.", tags: ["madrigal", "cognates"] },
  { term: "la columna", translation: "the column", partOfSpeech: "noun", exampleSentence: "La columna es vieja.", tags: ["madrigal", "cognates"] },
  { term: "la geometría", translation: "the geometry", partOfSpeech: "noun", exampleSentence: "La geometría es fácil.", tags: ["madrigal", "cognates"] },
  { term: "la ironía", translation: "the irony", partOfSpeech: "noun", exampleSentence: "Es una ironía.", tags: ["madrigal", "cognates"] },
  { term: "la melodía", translation: "the melody", partOfSpeech: "noun", exampleSentence: "La melodía es buena.", tags: ["madrigal", "cognates"] },
  { term: "el músculo", translation: "the muscle", partOfSpeech: "noun", exampleSentence: "El músculo es fuerte.", tags: ["madrigal", "cognates"] },
  { term: "el obstáculo", translation: "the obstacle", partOfSpeech: "noun", exampleSentence: "Es un obstáculo grande.", tags: ["madrigal", "cognates"] },
  { term: "el espectáculo", translation: "the show", partOfSpeech: "noun", exampleSentence: "El espectáculo es bueno.", tags: ["madrigal", "cognates"] },
  { term: "la vista", translation: "the view", partOfSpeech: "noun", exampleSentence: "La vista de la ciudad es bonita.", tags: ["madrigal", "cognates"] },
  { term: "el círculo", translation: "the circle", partOfSpeech: "noun", exampleSentence: "El círculo es pequeño.", tags: ["madrigal", "cognates"] },
  { term: "la actriz", translation: "the actress", partOfSpeech: "noun", exampleSentence: "La actriz trabaja en el cine.", tags: ["madrigal", "cognates"] },
  { term: "la pantalla", translation: "the screen", partOfSpeech: "noun", exampleSentence: "La pantalla es grande.", tags: ["madrigal", "cognates"] },
  { term: "la mayoría", translation: "the majority", partOfSpeech: "noun", exampleSentence: "La mayoría está aquí.", tags: ["madrigal", "cognates"] },
  { term: "la terraza", translation: "the terrace", partOfSpeech: "noun", exampleSentence: "La terraza es grande.", tags: ["madrigal", "cognates"] },
  { term: "la luna", translation: "the moon", partOfSpeech: "noun", exampleSentence: "La luna es blanca.", tags: ["madrigal", "cognates"] },
  { term: "el concierto", translation: "the concert", partOfSpeech: "noun", exampleSentence: "El concierto es mañana.", tags: ["madrigal", "cognates"] },
  { term: "el distrito", translation: "the district", partOfSpeech: "noun", exampleSentence: "El distrito es viejo.", tags: ["madrigal", "cognates"] },
  { term: "el insecto", translation: "the insect", partOfSpeech: "noun", exampleSentence: "El insecto está en la mesa.", tags: ["madrigal", "cognates"] },
  { term: "el proyecto", translation: "the project", partOfSpeech: "noun", exampleSentence: "El proyecto es importante.", tags: ["madrigal", "cognates"] },
  { term: "el defecto", translation: "the fault", partOfSpeech: "noun", exampleSentence: "Es un defecto del coche.", tags: ["madrigal", "cognates"] },
  { term: "la figura", translation: "the figure", partOfSpeech: "noun", exampleSentence: "La figura es pequeña.", tags: ["madrigal", "cognates"] },
  { term: "la fractura", translation: "the fracture", partOfSpeech: "noun", exampleSentence: "Es una fractura pequeña.", tags: ["madrigal", "cognates"] },
  { term: "el poema", translation: "the poem", partOfSpeech: "noun", exampleSentence: "El poema es bueno.", tags: ["madrigal", "cognates"] },
  { term: "el general", translation: "the general", partOfSpeech: "noun", exampleSentence: "El general trabaja mucho.", tags: ["madrigal", "cognates"] },
  { term: "el inventor", translation: "the inventor", partOfSpeech: "noun", exampleSentence: "El inventor es inteligente.", tags: ["madrigal", "cognates"] },
  { term: "la conveniencia", translation: "the convenience", partOfSpeech: "noun", exampleSentence: "Es una conveniencia.", tags: ["madrigal", "cognates"] },
  { term: "la justicia", translation: "the justice", partOfSpeech: "noun", exampleSentence: "La justicia es importante.", tags: ["madrigal", "cognates"] },
  { term: "la tendencia", translation: "the tendency", partOfSpeech: "noun", exampleSentence: "Es una tendencia nueva.", tags: ["madrigal", "cognates"] },
  { term: "la agencia", translation: "the agency", partOfSpeech: "noun", exampleSentence: "La agencia está en la ciudad.", tags: ["madrigal", "cognates"] },

  // c1-nouns-atypical
  { term: "el músico", translation: "the musician", partOfSpeech: "noun", exampleSentence: "El músico toca la música.", tags: ["people"] },
  { term: "la música", translation: "the music", partOfSpeech: "noun", exampleSentence: "La música es buena.", tags: ["culture"] },
  { term: "el fruto", translation: "the fruit (botanical)", partOfSpeech: "noun", exampleSentence: "El fruto del árbol es bueno.", tags: ["nature"] },
  { term: "la fruta", translation: "the fruit (to eat)", partOfSpeech: "noun", exampleSentence: "La fruta está en la mesa.", tags: ["food"] },

  // c1-article-uses
  { term: "la patata", translation: "the potato", partOfSpeech: "noun", exampleSentence: "Necesitamos patatas.", tags: ["food"] },
  { term: "el huevo", translation: "the egg", partOfSpeech: "noun", exampleSentence: "Como dos huevos.", tags: ["food"] },

  // c1-adjective-values
  { term: "parecer", translation: "to seem", partOfSpeech: "verb", exampleSentence: "Ese coche parece viejo.", tags: ["verbs", "power"] },

  // c1-modifiers
  { term: "mojado", translation: "wet / soaked", partOfSpeech: "adjective", exampleSentence: "Llegué toda mojada.", tags: ["descriptions"] },

  // c1-ser-estar-values
  { term: "contento", translation: "happy / glad", partOfSpeech: "adjective", exampleSentence: "Mi madre está contenta hoy.", tags: ["emotions"] },

  // c1-pluscuamperfecto-values
  { term: "perder", translation: "to lose", partOfSpeech: "verb", exampleSentence: "No quiero perder el libro.", tags: ["verbs", "power"] },

  // c1-opinion-moods
  { term: "más", translation: "more", partOfSpeech: "adverb", exampleSentence: "Quiero más café, por favor.", tags: ["quantity", "core"] },
  { term: "menos", translation: "less", partOfSpeech: "adverb", exampleSentence: "Hoy como menos.", tags: ["quantity", "core"] },

  // c1-object-pronouns-values
  { term: "caer bien", translation: "to be liked (of a person)", partOfSpeech: "phrase", exampleSentence: "¿Os caen bien mis amigos?", tags: ["idioms"] },

  // c1-relative-clauses
  { term: "cuyo", translation: "whose", partOfSpeech: "determiner", exampleSentence: "Tengo un amigo cuyo padre es fotógrafo.", tags: ["pronouns", "core"] },

  // c1-concession-clauses
  { term: "aunque", translation: "although / even if", partOfSpeech: "connector", exampleSentence: "Aunque llueva, iremos.", tags: ["connector", "core"] },

  // Madrigal generated supplement (script-curated cognates + everyday words).
  ...madrigalVocab,
];
