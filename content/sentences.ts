import type { Sentence } from "../src/shared/content";

/**
 * The reading sentence bank (v1, foundations).
 * Each sentence is tagged with the vocab terms and concepts a reader must
 * have. The reading generator only serves sentences whose requirements are
 * satisfied by the reader's dictionary + mastered concepts.
 */
export const sentences: Sentence[] = [
  // pronunciation-stress level
  { text: "Hola, me llamo Jeremy.", translation: "Hello, my name is Jeremy.", requiresVocab: ["hola"], requiresConcepts: ["pronunciation-stress"] },
  { text: "Gracias por el café.", translation: "Thank you for the coffee.", requiresVocab: ["gracias", "el café"], requiresConcepts: ["pronunciation-stress"] },
  { text: "El teléfono está aquí.", translation: "The telephone is here.", requiresVocab: ["el teléfono", "aquí"], requiresConcepts: ["pronunciation-stress", "estar-vs-ser"] },
  { text: "No, gracias.", translation: "No, thank you.", requiresVocab: ["no", "gracias"], requiresConcepts: ["pronunciation-stress"] },

  // cognates level
  { text: "La información es importante.", translation: "The information is important.", requiresVocab: ["importante"], requiresConcepts: ["cognates-gender"] },
  { text: "Mi familia es importante.", translation: "My family is important.", requiresVocab: ["la familia", "importante"], requiresConcepts: ["cognates-gender"] },
  { text: "El animal es grande.", translation: "The animal is big.", requiresVocab: ["el animal", "grande"], requiresConcepts: ["cognates-gender"] },
  { text: "La ciudad es grande y el restaurante es pequeño.", translation: "The city is big and the restaurant is small.", requiresVocab: ["la ciudad", "el restaurante", "grande", "pequeño"], requiresConcepts: ["cognates-gender"] },

  // articles/agreement level
  { text: "El gato es negro y el perro es blanco.", translation: "The cat is black and the dog is white.", requiresVocab: ["el gato", "el perro", "negro", "blanco"], requiresConcepts: ["articles-agreement"] },
  { text: "La casa es blanca.", translation: "The house is white.", requiresVocab: ["la casa", "blanco"], requiresConcepts: ["articles-agreement"] },
  { text: "El agua está fría.", translation: "The water is cold.", requiresVocab: ["el agua", "frío"], requiresConcepts: ["articles-agreement", "estar-vs-ser"] },
  { text: "El café está caliente y la sopa está fría.", translation: "The coffee is hot and the soup is cold.", requiresVocab: ["el café", "la sopa", "caliente", "frío"], requiresConcepts: ["articles-agreement", "estar-vs-ser"] },
  { text: "Un libro, una mesa, un teléfono.", translation: "A book, a table, a telephone.", requiresVocab: ["el libro", "la mesa", "el teléfono"], requiresConcepts: ["articles-agreement"] },

  // ser level
  { text: "Yo soy de California.", translation: "I am from California.", requiresVocab: ["yo"], requiresConcepts: ["subject-pronouns-ser"] },
  { text: "Mi hermana es amable.", translation: "My sister is kind.", requiresVocab: ["la hermana", "amable"], requiresConcepts: ["subject-pronouns-ser"] },
  { text: "Mi hermano es alto y mi amiga es pequeña.", translation: "My brother is tall and my friend is small.", requiresVocab: ["el hermano", "la amiga", "alto", "pequeño"], requiresConcepts: ["subject-pronouns-ser"] },
  { text: "El estudiante estudia español.", translation: "The student studies Spanish.", requiresVocab: ["el estudiante", "estudiar"], requiresConcepts: ["subject-pronouns-ser"] },
  { text: "Nosotros somos una familia grande.", translation: "We are a big family.", requiresVocab: ["la familia", "grande"], requiresConcepts: ["subject-pronouns-ser"] },
  { text: "Soy estudiante y trabajo en la ciudad.", translation: "I'm a student and I work in the city.", requiresVocab: ["estudiar", "trabajar", "el trabajo", "la ciudad"], requiresConcepts: ["subject-pronouns-ser"] },

  // estar level
  { text: "Estoy en casa.", translation: "I'm at home.", requiresVocab: ["en casa"], requiresConcepts: ["estar-vs-ser"] },
  { text: "Estoy cansado hoy.", translation: "I'm tired today.", requiresVocab: ["cansado", "hoy"], requiresConcepts: ["estar-vs-ser"] },
  { text: "Mi amiga está triste porque no está aquí.", translation: "My friend is sad because she isn't here.", requiresVocab: ["la amiga", "triste", "aquí"], requiresConcepts: ["estar-vs-ser"] },
  { text: "Estoy feliz hoy porque es mi cumpleaños.", translation: "I'm happy today because it's my birthday.", requiresVocab: ["feliz", "hoy", "el cumpleaños"], requiresConcepts: ["estar-vs-ser"] },
  { text: "La comida está caliente.", translation: "The food is hot.", requiresVocab: ["la comida", "caliente"], requiresConcepts: ["estar-vs-ser"] },

  // power verbs level
  { text: "Tengo treinta años.", translation: "I'm thirty years old.", requiresVocab: ["tener", "el año"], requiresConcepts: ["basic-power-verbs"] },
  { text: "Tengo que trabajar mañana.", translation: "I have to work tomorrow.", requiresVocab: ["tener", "trabajar", "mañana"], requiresConcepts: ["basic-power-verbs"] },
  { text: "Quiero comer en el restaurante.", translation: "I want to eat at the restaurant.", requiresVocab: ["querer", "comer", "el restaurante"], requiresConcepts: ["basic-power-verbs"] },
  { text: "No puedo ir a la escuela hoy.", translation: "I can't go to school today.", requiresVocab: ["poder", "ir", "la escuela", "hoy"], requiresConcepts: ["basic-power-verbs"] },
  { text: "Voy a estudiar español mañana.", translation: "I'm going to study Spanish tomorrow.", requiresVocab: ["ir", "estudiar", "mañana"], requiresConcepts: ["basic-power-verbs"] },
  { text: "Mi hermano tiene un perro y dos gatos.", translation: "My brother has a dog and two cats.", requiresVocab: ["el hermano", "tener", "el perro", "el gato"], requiresConcepts: ["basic-power-verbs", "articles-agreement"] },
  { text: "La gente está feliz porque la comida es buena.", translation: "The people are happy because the food is good.", requiresVocab: ["la gente", "feliz", "la comida", "bueno"], requiresConcepts: ["basic-power-verbs", "estar-vs-ser"] },
];
