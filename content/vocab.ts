import type { Vocab } from "../src/shared/content";

/**
 * Seed vocabulary for the dictionary. Nouns carry their article in the
 * term (see the articles lesson). Each item's example sentence should stay
 * within simpler vocabulary where possible.
 */
export const vocab: Vocab[] = [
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
];
