import type { Sentence } from "../src/shared/content";

/**
 * The reading sentence bank. Each sentence is tagged with the vocab terms
 * and concepts a reader must have; the reading generator only serves
 * sentences whose requirements are satisfied by the reader's dictionary
 * (review-or-better cards) and mastered concepts.
 *
 * Every requiresVocab term must exist in content/vocab.ts (enforced by
 * content:check). Words outside the bank's tags are function words,
 * cognates, or inflections of tagged terms — nothing a reader can't
 * infer or already knows.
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

  // noun-gender-basics
  { text: "Mi padre es alto y mi madre es alta.", translation: "My father is tall and my mother is tall.", requiresVocab: ["el padre", "la madre", "alto"], requiresConcepts: ["noun-gender-basics"] },
  { text: "El hombre es alto y la mujer es alta.", translation: "The man is tall and the woman is tall.", requiresVocab: ["el hombre", "la mujer", "alto"], requiresConcepts: ["noun-gender-basics"] },
  { text: "Mi hermana es inteligente y mi hermano es joven.", translation: "My sister is intelligent and my brother is young.", requiresVocab: ["la hermana", "el hermano", "inteligente", "joven"], requiresConcepts: ["noun-gender-basics"] },
  { text: "El hotel es grande y viejo.", translation: "The hotel is big and old.", requiresVocab: ["el hotel", "grande", "viejo"], requiresConcepts: ["noun-gender-basics"] },
  { text: "La mano de mi madre es pequeña.", translation: "My mother's hand is small.", requiresVocab: ["la mano", "la madre", "pequeño"], requiresConcepts: ["noun-gender-basics"] },
  { text: "Mi hija estudia español y mi hijo trabaja.", translation: "My daughter studies Spanish and my son works.", requiresVocab: ["la hija", "el hijo", "estudiar", "trabajar"], requiresConcepts: ["noun-gender-basics"] },
  { text: "Hoy es un día importante.", translation: "Today is an important day.", requiresVocab: ["hoy", "el día", "importante"], requiresConcepts: ["noun-gender-basics"] },
  { text: "El cine está en la ciudad.", translation: "The cinema is in the city.", requiresVocab: ["el cine", "la ciudad"], requiresConcepts: ["noun-gender-basics"] },
  { text: "Mi madre bebe café y mi padre bebe agua.", translation: "My mother drinks coffee and my father drinks water.", requiresVocab: ["la madre", "el padre", "beber", "el café", "el agua"], requiresConcepts: ["noun-gender-basics"] },
  { text: "El gato de mi hija es pequeño y blanco.", translation: "My daughter's cat is small and white.", requiresVocab: ["el gato", "la hija", "pequeño", "blanco"], requiresConcepts: ["noun-gender-basics"] },

  // indefinite-article
  { text: "Un café y una sopa, por favor.", translation: "A coffee and a soup, please.", requiresVocab: ["el café", "la sopa", "por favor"], requiresConcepts: ["indefinite-article"] },
  { text: "Quiero un libro y un lápiz.", translation: "I want a book and a pencil.", requiresVocab: ["querer", "el libro", "el lápiz"], requiresConcepts: ["indefinite-article"] },
  { text: "Mi hermana tiene una casa grande.", translation: "My sister has a big house.", requiresVocab: ["la hermana", "tener", "la casa", "grande"], requiresConcepts: ["indefinite-article"] },
  { text: "Un hombre está en la escuela.", translation: "A man is at the school.", requiresVocab: ["el hombre", "la escuela"], requiresConcepts: ["indefinite-article"] },
  { text: "Quiero comer en un restaurante pequeño.", translation: "I want to eat at a small restaurant.", requiresVocab: ["querer", "comer", "el restaurante", "pequeño"], requiresConcepts: ["indefinite-article"] },
  { text: "Yo estudio en una escuela grande.", translation: "I study at a big school.", requiresVocab: ["yo", "estudiar", "la escuela", "grande"], requiresConcepts: ["indefinite-article"] },
  { text: "Es una familia amable.", translation: "It's a kind family.", requiresVocab: ["la familia", "amable"], requiresConcepts: ["indefinite-article"] },
  { text: "Tengo un teléfono y una mesa en casa.", translation: "I have a telephone and a table at home.", requiresVocab: ["tener", "el teléfono", "la mesa", "en casa"], requiresConcepts: ["indefinite-article"] },
  { text: "Hay un problema con el coche.", translation: "There's a problem with the car.", requiresVocab: ["hay", "el problema", "el coche"], requiresConcepts: ["indefinite-article", "hay-impersonal"] },

  // adjectives-agreement
  { text: "Las casas son blancas y grandes.", translation: "The houses are white and big.", requiresVocab: ["la casa", "blanco", "grande"], requiresConcepts: ["adjectives-agreement"] },
  { text: "Mis amigas son inteligentes y amables.", translation: "My friends are intelligent and kind.", requiresVocab: ["la amiga", "inteligente", "amable"], requiresConcepts: ["adjectives-agreement"] },
  { text: "El coche azul es de mi padre.", translation: "The blue car is my father's.", requiresVocab: ["el coche", "azul", "el padre"], requiresConcepts: ["adjectives-agreement"] },
  { text: "Los gatos negros duermen aquí.", translation: "The black cats sleep here.", requiresVocab: ["el gato", "negro", "dormir", "aquí"], requiresConcepts: ["adjectives-agreement"] },
  { text: "La leche está fría pero el pan está caliente.", translation: "The milk is cold but the bread is hot.", requiresVocab: ["la leche", "el pan", "frío", "caliente"], requiresConcepts: ["adjectives-agreement", "estar-vs-ser"] },
  { text: "Mi padre es alto y mi madre es inteligente.", translation: "My father is tall and my mother is intelligent.", requiresVocab: ["el padre", "la madre", "alto", "inteligente"], requiresConcepts: ["adjectives-agreement"] },
  { text: "Los estudiantes son jóvenes.", translation: "The students are young.", requiresVocab: ["el estudiante", "joven"], requiresConcepts: ["adjectives-agreement"] },
  { text: "Las flores blancas están en la mesa.", translation: "The white flowers are on the table.", requiresVocab: ["la flor", "blanco", "la mesa"], requiresConcepts: ["adjectives-agreement"] },
  { text: "El agua está fría y la comida está buena.", translation: "The water is cold and the food is good.", requiresVocab: ["el agua", "la comida", "frío", "bueno"], requiresConcepts: ["adjectives-agreement", "estar-vs-ser"] },
  { text: "Mis libros son pequeños pero importantes.", translation: "My books are small but important.", requiresVocab: ["el libro", "pequeño", "importante"], requiresConcepts: ["adjectives-agreement"] },

  // numbers-cardinals
  { text: "Tengo dos hermanos y tres hermanas.", translation: "I have two brothers and three sisters.", requiresVocab: ["tener", "dos", "tres", "el hermano", "la hermana"], requiresConcepts: ["numbers-cardinals"] },
  { text: "El restaurante tiene cinco mesas.", translation: "The restaurant has five tables.", requiresVocab: ["el restaurante", "cinco", "la mesa"], requiresConcepts: ["numbers-cardinals"] },
  { text: "Hay cuatro sillas en la escuela.", translation: "There are four chairs at the school.", requiresVocab: ["hay", "cuatro", "la silla", "la escuela"], requiresConcepts: ["numbers-cardinals", "hay-impersonal"] },
  { text: "La caja tiene tres libros.", translation: "The box has three books.", requiresVocab: ["la caja", "tres", "el libro"], requiresConcepts: ["numbers-cardinals"] },
  { text: "Quiero dos cafés, por favor.", translation: "I want two coffees, please.", requiresVocab: ["querer", "dos", "el café", "por favor"], requiresConcepts: ["numbers-cardinals"] },
  { text: "Hay diez libros en la mesa.", translation: "There are ten books on the table.", requiresVocab: ["hay", "diez", "el libro", "la mesa"], requiresConcepts: ["numbers-cardinals", "hay-impersonal"] },
  { text: "La escuela tiene cien estudiantes.", translation: "The school has a hundred students.", requiresVocab: ["la escuela", "cien", "el estudiante"], requiresConcepts: ["numbers-cardinals"] },
  { text: "El perro tiene tres años.", translation: "The dog is three years old.", requiresVocab: ["el perro", "tener", "tres", "el año"], requiresConcepts: ["numbers-cardinals"] },
  { text: "Mi amiga tiene ocho libros.", translation: "My friend has eight books.", requiresVocab: ["la amiga", "tener", "ocho", "el libro"], requiresConcepts: ["numbers-cardinals"] },
  { text: "Estudio español seis días de la semana." , translation: "I study Spanish six days of the week.", requiresVocab: ["estudiar", "seis"], requiresConcepts: ["numbers-cardinals"] },

  // interrogatives
  { text: "¿Quién está en casa?", translation: "Who is at home?", requiresVocab: ["quién", "en casa"], requiresConcepts: ["interrogatives"] },
  { text: "¿Qué comes hoy?", translation: "What are you eating today?", requiresVocab: ["qué", "comer", "hoy"], requiresConcepts: ["interrogatives"] },
  { text: "¿Cuál es el problema?", translation: "Which is the problem?", requiresVocab: ["cuál", "el problema"], requiresConcepts: ["interrogatives"] },
  { text: "¿Cuándo trabaja tu padre?", translation: "When does your father work?", requiresVocab: ["cuándo", "trabajar", "el padre"], requiresConcepts: ["interrogatives"] },
  { text: "¿Dónde está el gato?", translation: "Where is the cat?", requiresVocab: ["dónde", "el gato"], requiresConcepts: ["interrogatives"] },
  { text: "¿Cómo está tu madre?", translation: "How is your mother?", requiresVocab: ["cómo", "la madre"], requiresConcepts: ["interrogatives", "estar-vs-ser"] },
  { text: "¿Quién es ella?", translation: "Who is she?", requiresVocab: ["quién"], requiresConcepts: ["interrogatives"] },
  { text: "¿Qué lee tu hermana?", translation: "What is your sister reading?", requiresVocab: ["qué", "leer", "la hermana"], requiresConcepts: ["interrogatives"] },
  { text: "¿Dónde vive tu familia?", translation: "Where does your family live?", requiresVocab: ["dónde", "vivir", "la familia"], requiresConcepts: ["interrogatives"] },
  { text: "¿Cuándo es tu cumpleaños?", translation: "When is your birthday?", requiresVocab: ["cuándo", "el cumpleaños"], requiresConcepts: ["interrogatives"] },

  // regular-present
  { text: "Mi familia habla español.", translation: "My family speaks Spanish.", requiresVocab: ["la familia", "hablar"], requiresConcepts: ["regular-present"] },
  { text: "Leo un libro en la noche.", translation: "I read a book at night.", requiresVocab: ["leer", "el libro", "la noche"], requiresConcepts: ["regular-present"] },
  { text: "Escribo en el libro.", translation: "I write in the book.", requiresVocab: ["escribir", "el libro"], requiresConcepts: ["regular-present"] },
  { text: "Bebo agua por la mañana.", translation: "I drink water in the morning.", requiresVocab: ["beber", "el agua", "mañana"], requiresConcepts: ["regular-present"] },
  { text: "Mi hermana vive en la ciudad.", translation: "My sister lives in the city.", requiresVocab: ["la hermana", "vivir", "la ciudad"], requiresConcepts: ["regular-present"] },
  { text: "Trabajo en la escuela y estudio en la noche.", translation: "I work at the school and study at night.", requiresVocab: ["trabajar", "la escuela", "estudiar", "la noche"], requiresConcepts: ["regular-present"] },
  { text: "Yo como sopa y pan.", translation: "I eat soup and bread.", requiresVocab: ["comer", "la sopa", "el pan"], requiresConcepts: ["regular-present"] },
  { text: "Vivimos en una casa pequeña.", translation: "We live in a small house.", requiresVocab: ["vivir", "la casa", "pequeño"], requiresConcepts: ["regular-present"] },
  { text: "Mi madre lee y mi padre escribe.", translation: "My mother reads and my father writes.", requiresVocab: ["la madre", "leer", "el padre", "escribir"], requiresConcepts: ["regular-present"] },
  { text: "¿Hablas español con tu familia?", translation: "Do you speak Spanish with your family?", requiresVocab: ["hablar", "la familia"], requiresConcepts: ["regular-present"] },

  // stem-changers
  { text: "Pienso en mi familia.", translation: "I think about my family.", requiresVocab: ["pensar", "la familia"], requiresConcepts: ["stem-changers"] },
  { text: "Cierro la caja a las ocho.", translation: "I close the box at eight.", requiresVocab: ["cerrar", "la caja", "ocho"], requiresConcepts: ["stem-changers"] },
  { text: "El perro duerme en la casa.", translation: "The dog sleeps in the house.", requiresVocab: ["el perro", "dormir", "la casa"], requiresConcepts: ["stem-changers"] },
  { text: "Vuelvo a la escuela el lunes.", translation: "I return to the school on Monday.", requiresVocab: ["volver", "la escuela", "el lunes"], requiresConcepts: ["stem-changers"] },
  { text: "Pido un café, por favor.", translation: "I'll have a coffee, please.", requiresVocab: ["pedir", "el café", "por favor"], requiresConcepts: ["stem-changers"] },
  { text: "Mi hermana piensa en el verano.", translation: "My sister is thinking about the summer.", requiresVocab: ["la hermana", "pensar", "el verano"], requiresConcepts: ["stem-changers"] },
  { text: "El gato duerme en la silla.", translation: "The cat sleeps on the chair.", requiresVocab: ["el gato", "dormir", "la silla"], requiresConcepts: ["stem-changers"] },
  { text: "La escuela cierra a las cinco.", translation: "The school closes at five.", requiresVocab: ["la escuela", "cerrar", "cinco"], requiresConcepts: ["stem-changers"] },
  { text: "Quiero volver a casa.", translation: "I want to go back home.", requiresVocab: ["querer", "volver", "en casa"], requiresConcepts: ["stem-changers"] },
  { text: "El perro no duerme en la noche.", translation: "The dog doesn't sleep at night.", requiresVocab: ["el perro", "dormir", "la noche", "no"], requiresConcepts: ["stem-changers"] },

  // irregular-yo-present
  { text: "Hago la comida en casa.", translation: "I make the food at home.", requiresVocab: ["hacer", "la comida", "en casa"], requiresConcepts: ["irregular-yo-present"] },
  { text: "Pongo la mesa en la noche.", translation: "I set the table at night.", requiresVocab: ["poner", "la mesa", "la noche"], requiresConcepts: ["irregular-yo-present"] },
  { text: "Salgo de la escuela a las cinco.", translation: "I leave the school at five.", requiresVocab: ["salir", "la escuela", "cinco"], requiresConcepts: ["irregular-yo-present"] },
  { text: "Conozco a tu familia.", translation: "I know your family.", requiresVocab: ["conocer", "la familia"], requiresConcepts: ["irregular-yo-present"] },
  { text: "Sé dónde está el hotel.", translation: "I know where the hotel is.", requiresVocab: ["saber", "dónde", "el hotel"], requiresConcepts: ["irregular-yo-present", "interrogatives"] },
  { text: "Veo el coche de mi padre.", translation: "I see my father's car.", requiresVocab: ["ver", "el coche", "el padre"], requiresConcepts: ["irregular-yo-present"] },
  { text: "No conozco a tu hermano.", translation: "I don't know your brother.", requiresVocab: ["conocer", "el hermano", "no"], requiresConcepts: ["irregular-yo-present"] },
  { text: "Hago mi trabajo hoy.", translation: "I'm doing my work today.", requiresVocab: ["hacer", "el trabajo", "hoy"], requiresConcepts: ["irregular-yo-present"] },
  { text: "Salgo con mis amigos el fin de semana.", translation: "I go out with my friends on the weekend.", requiresVocab: ["salir", "el amigo", "el fin de semana"], requiresConcepts: ["irregular-yo-present"] },
  { text: "¿Sabes dónde está el cine?", translation: "Do you know where the cinema is?", requiresVocab: ["saber", "dónde", "el cine"], requiresConcepts: ["irregular-yo-present", "interrogatives"] },

  // hay-impersonal
  { text: "Hay un gato en la silla.", translation: "There's a cat on the chair.", requiresVocab: ["hay", "el gato", "la silla"], requiresConcepts: ["hay-impersonal"] },
  { text: "Hay un problema con el teléfono.", translation: "There's a problem with the telephone.", requiresVocab: ["hay", "el problema", "el teléfono"], requiresConcepts: ["hay-impersonal"] },
  { text: "Hay leche y pan en la mesa.", translation: "There's milk and bread on the table.", requiresVocab: ["hay", "la leche", "el pan", "la mesa"], requiresConcepts: ["hay-impersonal"] },
  { text: "No hay nada en el vaso.", translation: "There's nothing in the glass.", requiresVocab: ["hay", "nada", "el vaso", "no"], requiresConcepts: ["hay-impersonal"] },
  { text: "Hay tres escuelas en la ciudad.", translation: "There are three schools in the city.", requiresVocab: ["hay", "tres", "la escuela", "la ciudad"], requiresConcepts: ["hay-impersonal", "numbers-cardinals"] },
  { text: "Hay una flor en la caja.", translation: "There's a flower in the box.", requiresVocab: ["hay", "la flor", "la caja"], requiresConcepts: ["hay-impersonal"] },
  { text: "¿Hay un hotel en esta ciudad?", translation: "Is there a hotel in this city?", requiresVocab: ["hay", "el hotel", "la ciudad"], requiresConcepts: ["hay-impersonal"] },
  { text: "Hay mucha gente en el cine.", translation: "There are a lot of people at the cinema.", requiresVocab: ["hay", "la gente", "el cine"], requiresConcepts: ["hay-impersonal"] },
  { text: "En mi casa hay un reloj viejo.", translation: "In my house there's an old clock.", requiresVocab: ["hay", "el reloj", "viejo", "la casa"], requiresConcepts: ["hay-impersonal"] },
  { text: "No hay nadie en la escuela hoy.", translation: "There's nobody at the school today.", requiresVocab: ["hay", "nadie", "la escuela", "hoy", "no"], requiresConcepts: ["hay-impersonal"] },

  // reflexive-verbs
  { text: "Me levanto a las seis de la mañana.", translation: "I get up at six in the morning.", requiresVocab: ["levantarse", "seis", "mañana"], requiresConcepts: ["reflexive-verbs"] },
  { text: "Me ducho por la mañana.", translation: "I shower in the morning.", requiresVocab: ["ducharse", "mañana"], requiresConcepts: ["reflexive-verbs"] },
  { text: "Me acuesto a las diez de la noche.", translation: "I go to bed at ten at night.", requiresVocab: ["acostarse", "diez", "la noche"], requiresConcepts: ["reflexive-verbs"] },
  { text: "Me despierto a las seis.", translation: "I wake up at six.", requiresVocab: ["despertarse", "seis"], requiresConcepts: ["reflexive-verbs"] },
  { text: "Mi hermano se ducha en la mañana.", translation: "My brother showers in the morning.", requiresVocab: ["el hermano", "ducharse", "mañana"], requiresConcepts: ["reflexive-verbs"] },
  { text: "Mi madre se despierta a las cinco.", translation: "My mother wakes up at five.", requiresVocab: ["la madre", "despertarse", "cinco"], requiresConcepts: ["reflexive-verbs"] },
  { text: "Mi padre se levanta y bebe café.", translation: "My father gets up and drinks coffee.", requiresVocab: ["el padre", "levantarse", "beber", "el café"], requiresConcepts: ["reflexive-verbs"] },
  { text: "Me despierto, me levanto y me ducho.", translation: "I wake up, get up, and shower.", requiresVocab: ["despertarse", "levantarse", "ducharse"], requiresConcepts: ["reflexive-verbs"] },
  { text: "Mi familia se acuesta a las diez.", translation: "My family goes to bed at ten.", requiresVocab: ["la familia", "acostarse", "diez"], requiresConcepts: ["reflexive-verbs"] },
  { text: "No me ducho en la noche.", translation: "I don't shower at night.", requiresVocab: ["ducharse", "la noche", "no"], requiresConcepts: ["reflexive-verbs"] },

  // ir-a-future
  { text: "Voy a estudiar esta noche.", translation: "I'm going to study tonight.", requiresVocab: ["ir", "estudiar", "esta noche"], requiresConcepts: ["ir-a-future"] },
  { text: "Voy a comer en el restaurante.", translation: "I'm going to eat at the restaurant.", requiresVocab: ["ir", "comer", "el restaurante"], requiresConcepts: ["ir-a-future"] },
  { text: "Mi hermana va a trabajar mañana.", translation: "My sister is going to work tomorrow.", requiresVocab: ["la hermana", "ir", "trabajar", "mañana"], requiresConcepts: ["ir-a-future"] },
  { text: "Vamos a leer un libro.", translation: "We're going to read a book.", requiresVocab: ["ir", "leer", "el libro"], requiresConcepts: ["ir-a-future"] },
  { text: "Voy a beber agua.", translation: "I'm going to drink water.", requiresVocab: ["ir", "beber", "el agua"], requiresConcepts: ["ir-a-future"] },
  { text: "Mi padre va a trabajar en la ciudad mañana.", translation: "My father is going to work in the city tomorrow.", requiresVocab: ["el padre", "ir", "trabajar", "la ciudad", "mañana"], requiresConcepts: ["ir-a-future"] },
  { text: "Voy a hablar con mi madre.", translation: "I'm going to talk with my mother.", requiresVocab: ["ir", "hablar", "la madre"], requiresConcepts: ["ir-a-future"] },
  { text: "Voy a dormir en la noche.", translation: "I'm going to sleep at night.", requiresVocab: ["ir", "dormir", "la noche"], requiresConcepts: ["ir-a-future"] },
  { text: "No voy a salir hoy.", translation: "I'm not going to go out today.", requiresVocab: ["ir", "salir", "hoy", "no"], requiresConcepts: ["ir-a-future"] },
  { text: "Vamos a ver la ciudad.", translation: "We're going to see the city.", requiresVocab: ["ir", "ver", "la ciudad"], requiresConcepts: ["ir-a-future"] },

  // negation-words
  { text: "No como nada en la noche.", translation: "I don't eat anything at night.", requiresVocab: ["comer", "nada", "la noche", "no"], requiresConcepts: ["negation-words"] },
  { text: "Nadie está en casa.", translation: "Nobody is at home.", requiresVocab: ["nadie", "en casa"], requiresConcepts: ["negation-words", "estar-vs-ser"] },
  { text: "Nunca bebo café.", translation: "I never drink coffee.", requiresVocab: ["nunca", "beber", "el café"], requiresConcepts: ["negation-words"] },
  { text: "Mi hermana también habla español.", translation: "My sister also speaks Spanish.", requiresVocab: ["la hermana", "también", "hablar"], requiresConcepts: ["negation-words"] },
  { text: "Yo tampoco puedo ir hoy.", translation: "I can't go today either.", requiresVocab: ["yo", "tampoco", "poder", "ir", "hoy"], requiresConcepts: ["negation-words", "basic-power-verbs"] },
  { text: "No hay nadie en la escuela.", translation: "There's nobody at the school.", requiresVocab: ["hay", "nadie", "la escuela", "no"], requiresConcepts: ["negation-words", "hay-impersonal"] },
  { text: "No veo nada.", translation: "I don't see anything.", requiresVocab: ["ver", "nada", "no"], requiresConcepts: ["negation-words"] },
  { text: "Nunca como en el restaurante.", translation: "I never eat at the restaurant.", requiresVocab: ["nunca", "comer", "el restaurante"], requiresConcepts: ["negation-words"] },
  { text: "Mi padre tampoco bebe café.", translation: "My father doesn't drink coffee either.", requiresVocab: ["el padre", "tampoco", "beber", "el café"], requiresConcepts: ["negation-words"] },
  { text: "No conozco a nadie en la ciudad.", translation: "I don't know anyone in the city.", requiresVocab: ["conocer", "nadie", "la ciudad", "no"], requiresConcepts: ["negation-words"] },

  // core-prepositions
  { text: "Voy a la escuela en autobús.", translation: "I go to the school by bus.", requiresVocab: ["ir", "la escuela", "el autobús"], requiresConcepts: ["core-prepositions"] },
  { text: "El libro de mi hermana está en la mesa.", translation: "My sister's book is on the table.", requiresVocab: ["el libro", "la hermana", "la mesa"], requiresConcepts: ["core-prepositions"] },
  { text: "Trabajo el lunes y estudio el domingo.", translation: "I work on Monday and study on Sunday.", requiresVocab: ["trabajar", "el lunes", "estudiar", "el domingo"], requiresConcepts: ["core-prepositions"] },
  { text: "La escuela está en la ciudad.", translation: "The school is in the city.", requiresVocab: ["la escuela", "la ciudad"], requiresConcepts: ["core-prepositions"] },
  { text: "Voy a la escuela a las ocho.", translation: "I go to the school at eight.", requiresVocab: ["ir", "la escuela", "ocho"], requiresConcepts: ["core-prepositions"] },
  { text: "El coche de mi padre es azul.", translation: "My father's car is blue.", requiresVocab: ["el coche", "el padre", "azul"], requiresConcepts: ["core-prepositions"] },
  { text: "Estudio español en el verano.", translation: "I study Spanish in the summer.", requiresVocab: ["estudiar", "el verano"], requiresConcepts: ["core-prepositions"] },
  { text: "El trabajo de mi madre es importante.", translation: "My mother's work is important.", requiresVocab: ["el trabajo", "la madre", "importante"], requiresConcepts: ["core-prepositions"] },
  { text: "Voy en tren a la ciudad el domingo.", translation: "I go by train to the city on Sunday.", requiresVocab: ["ir", "el tren", "la ciudad", "el domingo"], requiresConcepts: ["core-prepositions"] },
  { text: "El cumpleaños de mi madre es hoy.", translation: "My mother's birthday is today.", requiresVocab: ["el cumpleaños", "la madre", "hoy"], requiresConcepts: ["core-prepositions"] },

  // accent-rules
  { text: "El médico está aquí.", translation: "The doctor is here.", requiresVocab: ["el médico", "aquí"], requiresConcepts: ["accent-rules"] },
  { text: "El árbol está en la escuela.", translation: "The tree is at the school.", requiresVocab: ["el árbol", "la escuela"], requiresConcepts: ["accent-rules"] },
  { text: "Mi hermana estudia el inglés.", translation: "My sister studies English.", requiresVocab: ["la hermana", "estudiar", "el inglés"], requiresConcepts: ["accent-rules"] },
  { text: "Sí, quiero un café.", translation: "Yes, I want a coffee.", requiresVocab: ["sí", "querer", "el café"], requiresConcepts: ["accent-rules"] },
  { text: "El lápiz es marrón.", translation: "The pencil is brown.", requiresVocab: ["el lápiz", "marrón"], requiresConcepts: ["accent-rules"] },
  { text: "La sopa está fría.", translation: "The soup is cold.", requiresVocab: ["la sopa", "frío"], requiresConcepts: ["accent-rules", "estar-vs-ser"] },
  { text: "El teléfono está aquí, en la mesa.", translation: "The telephone is here, on the table.", requiresVocab: ["el teléfono", "aquí", "la mesa"], requiresConcepts: ["accent-rules"] },
  { text: "Tampoco quiero dormir.", translation: "I don't want to sleep either.", requiresVocab: ["tampoco", "querer", "dormir"], requiresConcepts: ["accent-rules", "negation-words"] },
  { text: "¿Dónde está el árbol?", translation: "Where is the tree?", requiresVocab: ["dónde", "el árbol"], requiresConcepts: ["accent-rules", "interrogatives"] },
  { text: "El médico habla español.", translation: "The doctor speaks Spanish.", requiresVocab: ["el médico", "hablar"], requiresConcepts: ["accent-rules"] },

  // capitalization
  { text: "Estudio el inglés en el verano.", translation: "I study English in the summer.", requiresVocab: ["estudiar", "el inglés", "el verano"], requiresConcepts: ["capitalization"] },
  { text: "El domingo trabajo en la escuela.", translation: "On Sunday I work at the school.", requiresVocab: ["el domingo", "trabajar", "la escuela"], requiresConcepts: ["capitalization"] },
  { text: "Mi hermano vive en California.", translation: "My brother lives in California.", requiresVocab: ["el hermano", "vivir"], requiresConcepts: ["capitalization"] },
  { text: "Mi familia habla español y inglés.", translation: "My family speaks Spanish and English.", requiresVocab: ["la familia", "hablar", "el inglés"], requiresConcepts: ["capitalization"] },
  { text: "El lunes leo un libro.", translation: "On Monday I read a book.", requiresVocab: ["el lunes", "leer", "el libro"], requiresConcepts: ["capitalization"] },
  { text: "Vivo en California con mi familia.", translation: "I live in California with my family.", requiresVocab: ["vivir", "la familia"], requiresConcepts: ["capitalization"] },
  { text: "El fin de semana trabajo en la noche.", translation: "On the weekend I work at night.", requiresVocab: ["el fin de semana", "trabajar", "la noche"], requiresConcepts: ["capitalization"] },
  { text: "El inglés es importante para el trabajo.", translation: "English is important for work.", requiresVocab: ["el inglés", "importante", "el trabajo"], requiresConcepts: ["capitalization"] },
  { text: "Mi hermana estudia inglés y yo estudio español.", translation: "My sister studies English and I study Spanish.", requiresVocab: ["la hermana", "estudiar", "el inglés"], requiresConcepts: ["capitalization"] },
  { text: "El verano es caliente en California.", translation: "The summer is hot in California.", requiresVocab: ["el verano", "caliente"], requiresConcepts: ["capitalization"] },

  // article-absence-contrast
  { text: "Soy estudiante y mi hermana es abogada.", translation: "I'm a student and my sister is a lawyer.", requiresVocab: ["el estudiante", "la hermana", "el abogado"], requiresConcepts: ["article-absence-contrast"] },
  { text: "No tengo coche, voy en autobús.", translation: "I don't have a car, I go by bus.", requiresVocab: ["tener", "el coche", "ir", "el autobús"], requiresConcepts: ["article-absence-contrast"] },
  { text: "Mi padre escribe novelas.", translation: "My father writes novels.", requiresVocab: ["el padre", "escribir", "la novela"], requiresConcepts: ["article-absence-contrast"] },
  { text: "Es una abogada muy amable.", translation: "She's a very kind lawyer.", requiresVocab: ["el abogado", "amable"], requiresConcepts: ["article-absence-contrast"] },
  { text: "¿Hay pan en la mesa?", translation: "Is there bread on the table?", requiresVocab: ["hay", "el pan", "la mesa"], requiresConcepts: ["article-absence-contrast", "hay-impersonal"] },
  { text: "Mi madre trabaja como abogada en la ciudad.", translation: "My mother works as a lawyer in the city.", requiresVocab: ["la madre", "trabajar", "como", "el abogado", "la ciudad"], requiresConcepts: ["article-absence-contrast"] },

  // comparative-adjectives
  { text: "Una jirafa es más alta que un oso.", translation: "A giraffe is taller than a bear.", requiresVocab: ["la jirafa", "alto", "que", "el oso"], requiresConcepts: ["comparative-adjectives"] },
  { text: "El gato es más pequeño que el perro.", translation: "The cat is smaller than the dog.", requiresVocab: ["el gato", "pequeño", "que", "el perro"], requiresConcepts: ["comparative-adjectives"] },
  { text: "Mi hermana es mayor que yo.", translation: "My sister is older than me.", requiresVocab: ["la hermana", "mayor", "que", "yo"], requiresConcepts: ["comparative-adjectives"] },
  { text: "Mi hermano es menor que mi hermana.", translation: "My brother is younger than my sister.", requiresVocab: ["el hermano", "menor", "que", "la hermana"], requiresConcepts: ["comparative-adjectives"] },
  { text: "Soy tan alto como mi hermano.", translation: "I'm as tall as my brother.", requiresVocab: ["tan", "como", "alto", "el hermano"], requiresConcepts: ["comparative-adjectives"] },
  { text: "El café de mi madre es mejor que el de mi padre.", translation: "My mother's coffee is better than my father's.", requiresVocab: ["el café", "la madre", "mejor", "que", "el padre"], requiresConcepts: ["comparative-adjectives"] },

  // superlative-adjectives
  { text: "La escuela es la más grande de la ciudad.", translation: "The school is the biggest in the city.", requiresVocab: ["la escuela", "grande", "el mundo"], requiresConcepts: ["superlative-adjectives"] },
  { text: "Soy el menor de mi familia.", translation: "I'm the youngest in my family.", requiresVocab: ["menor", "la familia"], requiresConcepts: ["superlative-adjectives"] },
  { text: "Mi trabajo es el mejor del mundo.", translation: "My job is the best in the world.", requiresVocab: ["el trabajo", "mejor", "el mundo"], requiresConcepts: ["superlative-adjectives"] },
  { text: "El español es importante en el mundo.", translation: "Spanish is important in the world.", requiresVocab: ["el mundo", "importante"], requiresConcepts: ["superlative-adjectives"] },

  // possessives
  { text: "Mi casa es pequeña y tu casa es grande.", translation: "My house is small and your house is big.", requiresVocab: ["mi", "tu", "la casa", "pequeño", "grande"], requiresConcepts: ["possessives"] },
  { text: "Nuestro coche es azul y su coche es negro.", translation: "Our car is blue and his car is black.", requiresVocab: ["nuestro", "su", "el coche", "azul", "negro"], requiresConcepts: ["possessives"] },
  { text: "El libro es mío y el lápiz es tuyo.", translation: "The book is mine and the pencil is yours.", requiresVocab: ["mío", "el libro", "el lápiz"], requiresConcepts: ["possessives"] },
  { text: "Mi hermana estudia en su escuela.", translation: "My sister studies at her school.", requiresVocab: ["mi", "la hermana", "estudiar", "su", "la escuela"], requiresConcepts: ["possessives"] },

  // direct-object-pronouns
  { text: "¿El libro? Lo leo en la noche.", translation: "The book? I read it at night.", requiresVocab: ["el libro", "lo", "leer", "la noche"], requiresConcepts: ["direct-object-pronouns"] },
  { text: "No lo sé.", translation: "I don't know.", requiresVocab: ["lo", "saber", "no"], requiresConcepts: ["direct-object-pronouns"] },
  { text: "Quiero comerlo hoy.", translation: "I want to eat it today.", requiresVocab: ["querer", "comer", "lo", "hoy"], requiresConcepts: ["direct-object-pronouns"] },
  { text: "¿Los gatos? Los veo en la mesa.", translation: "The cats? I see them on the table.", requiresVocab: ["el gato", "los", "ver", "la mesa"], requiresConcepts: ["direct-object-pronouns"] },
  { text: "La leche está fría y no la bebo.", translation: "The milk is cold and I don't drink it.", requiresVocab: ["la leche", "la", "beber", "frío"], requiresConcepts: ["direct-object-pronouns", "estar-vs-ser"] },

  // indirect-object-pronouns
  { text: "Mi madre me escribe.", translation: "My mother writes to me.", requiresVocab: ["la madre", "me", "escribir"], requiresConcepts: ["indirect-object-pronouns"] },
  { text: "Te escribo en español.", translation: "I'm writing to you in Spanish.", requiresVocab: ["te", "escribir"], requiresConcepts: ["indirect-object-pronouns"] },
  { text: "Le leo un libro a mi hijo.", translation: "I read a book to my son.", requiresVocab: ["le", "leer", "el libro", "el hijo"], requiresConcepts: ["indirect-object-pronouns", "core-prepositions"] },
  { text: "Les hablo español.", translation: "I speak Spanish to them.", requiresVocab: ["les", "hablar"], requiresConcepts: ["indirect-object-pronouns"] },
  { text: "Mi padre nos escribe.", translation: "My father writes to us.", requiresVocab: ["el padre", "nos", "escribir"], requiresConcepts: ["indirect-object-pronouns"] },

  // gustar-verbs
  { text: "Me gusta el café.", translation: "I like coffee.", requiresVocab: ["gustar", "el café"], requiresConcepts: ["gustar-verbs"] },
  { text: "Me gustan los gatos.", translation: "I like cats.", requiresVocab: ["gustar", "el gato"], requiresConcepts: ["gustar-verbs"] },
  { text: "No me gusta trabajar mañana.", translation: "I don't like working tomorrow.", requiresVocab: ["gustar", "trabajar", "mañana", "no"], requiresConcepts: ["gustar-verbs"] },
  { text: "Me encanta la comida española.", translation: "I love Spanish food.", requiresVocab: ["encantar", "la comida"], requiresConcepts: ["gustar-verbs"] },
  { text: "Me duele la cabeza.", translation: "My head hurts.", requiresVocab: ["doler", "la cabeza"], requiresConcepts: ["gustar-verbs"] },

  // estar-progressive
  { text: "Estoy trabajando ahora.", translation: "I'm working right now.", requiresVocab: ["estar", "trabajar", "ahora"], requiresConcepts: ["estar-progressive"] },
  { text: "El perro está durmiendo.", translation: "The dog is sleeping.", requiresVocab: ["estar", "el perro", "dormir"], requiresConcepts: ["estar-progressive"] },
  { text: "Estamos comiendo en el restaurante.", translation: "We're eating at the restaurant.", requiresVocab: ["estar", "comer", "el restaurante"], requiresConcepts: ["estar-progressive"] },
  { text: "Estoy leyendo una novela.", translation: "I'm reading a novel.", requiresVocab: ["estar", "leer", "la novela"], requiresConcepts: ["estar-progressive"] },
  { text: "Mi madre está escribiendo a mi padre.", translation: "My mother is writing to my father.", requiresVocab: ["estar", "la madre", "escribir", "el padre"], requiresConcepts: ["estar-progressive", "core-prepositions"] },

  // combined-object-pronouns
  { text: "¿El libro? Se lo doy a mi hijo.", translation: "The book? I give it to my son.", requiresVocab: ["el libro", "dar", "se", "el hijo"], requiresConcepts: ["combined-object-pronouns"] },
  { text: "Mi madre me da un café por la mañana.", translation: "My mother gives me a coffee in the morning.", requiresVocab: ["la madre", "dar", "me", "el café"], requiresConcepts: ["combined-object-pronouns"] },
  { text: "Te lo escribo en español.", translation: "I'm writing it to you in Spanish.", requiresVocab: ["te", "escribir"], requiresConcepts: ["combined-object-pronouns"] },
  { text: "Las flores? Se las doy a mi madre.", translation: "The flowers? I give them to my mother.", requiresVocab: ["la flor", "dar", "la madre"], requiresConcepts: ["combined-object-pronouns"] },

  // preterite-regular
  { text: "Ayer trabajé en la escuela.", translation: "Yesterday I worked at the school.", requiresVocab: ["ayer", "trabajar", "la escuela"], requiresConcepts: ["preterite-regular"] },
  { text: "Comí sopa y pan en la noche.", translation: "I ate soup and bread at night.", requiresVocab: ["comer", "la sopa", "el pan", "la noche"], requiresConcepts: ["preterite-regular"] },
  { text: "Viví dos años en California.", translation: "I lived in California for two years.", requiresVocab: ["vivir", "dos", "el año"], requiresConcepts: ["preterite-regular"] },
  { text: "Estudié español la semana pasada.", translation: "I studied Spanish last week.", requiresVocab: ["estudiar", "la semana pasada"], requiresConcepts: ["preterite-regular"] },
  { text: "Mi hermana bebió agua fría.", translation: "My sister drank cold water.", requiresVocab: ["la hermana", "beber", "el agua", "frío"], requiresConcepts: ["preterite-regular"] },

  // preterite-irregulars
  { text: "Ayer fue mi cumpleaños.", translation: "Yesterday was my birthday.", requiresVocab: ["ayer", "el cumpleaños"], requiresConcepts: ["preterite-irregulars"] },
  { text: "Fui a la escuela ayer.", translation: "I went to school yesterday.", requiresVocab: ["ir", "la escuela", "ayer"], requiresConcepts: ["preterite-irregulars"] },
  { text: "Hice la comida en casa.", translation: "I made the food at home.", requiresVocab: ["hacer", "la comida", "en casa"], requiresConcepts: ["preterite-irregulars"] },
  { text: "Tuve un problema con el coche.", translation: "I had a problem with the car.", requiresVocab: ["tener", "el problema", "el coche"], requiresConcepts: ["preterite-irregulars"] },
  { text: "Anoche estuve en casa.", translation: "Last night I was at home.", requiresVocab: ["anoche", "estar", "en casa"], requiresConcepts: ["preterite-irregulars"] },

  // imperfect
  { text: "Antes, mi familia vivía en California.", translation: "Before, my family used to live in California.", requiresVocab: ["antes", "la familia", "vivir"], requiresConcepts: ["imperfect"] },
  { text: "Siempre comía sopa.", translation: "I always used to eat soup.", requiresVocab: ["siempre", "comer", "la sopa"], requiresConcepts: ["imperfect"] },
  { text: "Mi madre leía novelas en la noche.", translation: "My mother used to read novels at night.", requiresVocab: ["la madre", "leer", "la novela", "la noche"], requiresConcepts: ["imperfect"] },
  { text: "La escuela era pequeña.", translation: "The school was small.", requiresVocab: ["la escuela", "pequeño"], requiresConcepts: ["imperfect"] },
  { text: "Mi padre trabajaba mucho.", translation: "My father used to work a lot.", requiresVocab: ["el padre", "trabajar"], requiresConcepts: ["imperfect"] },

  // preterite-vs-imperfect
  { text: "Antes vivía en California; ahora vivo en la ciudad.", translation: "I used to live in California; now I live in the city.", requiresVocab: ["antes", "vivir", "ahora", "la ciudad"], requiresConcepts: ["preterite-vs-imperfect"] },
  { text: "Ayer fui al cine.", translation: "Yesterday I went to the cinema.", requiresVocab: ["ayer", "ir", "el cine"], requiresConcepts: ["preterite-vs-imperfect"] },
  { text: "Siempre comía sopa; ayer comí pan.", translation: "I always ate soup; yesterday I ate bread.", requiresVocab: ["siempre", "comer", "la sopa", "ayer", "el pan"], requiresConcepts: ["preterite-vs-imperfect"] },
  { text: "Anoche hice la comida.", translation: "Last night I made the food.", requiresVocab: ["anoche", "hacer", "la comida"], requiresConcepts: ["preterite-vs-imperfect", "preterite-irregulars"] },

  // present-perfect
  { text: "Hoy he trabajado en la escuela.", translation: "Today I have worked at the school.", requiresVocab: ["hoy", "haber", "trabajar", "la escuela"], requiresConcepts: ["present-perfect"] },
  { text: "Ya he comido.", translation: "I have already eaten.", requiresVocab: ["ya", "haber", "comer"], requiresConcepts: ["present-perfect"] },
  { text: "¿Has estado alguna vez en California?", translation: "Have you ever been to California?", requiresVocab: ["haber", "alguna vez", "estar"], requiresConcepts: ["present-perfect"] },
  { text: "Mi madre ha leído una novela.", translation: "My mother has read a novel.", requiresVocab: ["la madre", "haber", "leer", "la novela"], requiresConcepts: ["present-perfect"] },
  { text: "Nunca he visto California.", translation: "I have never seen California.", requiresVocab: ["nunca", "haber", "ver"], requiresConcepts: ["present-perfect"] },

  // future-simple
  { text: "Trabajaré mañana en la escuela.", translation: "I will work at the school tomorrow.", requiresVocab: ["trabajar", "mañana", "la escuela"], requiresConcepts: ["future-simple"] },
  { text: "El año que viene viviré en California.", translation: "Next year I will live in California.", requiresVocab: ["el año que viene", "vivir"], requiresConcepts: ["future-simple"] },
  { text: "Luego hablaré con mi madre.", translation: "I will talk with my mother later.", requiresVocab: ["luego", "hablar", "la madre"], requiresConcepts: ["future-simple"] },
  { text: "Mañana hará frío.", translation: "Tomorrow it will be cold.", requiresVocab: ["mañana", "hacer", "frío"], requiresConcepts: ["future-simple"] },
  { text: "El coche estará aquí mañana.", translation: "The car will be here tomorrow.", requiresVocab: ["el coche", "estar", "aquí", "mañana"], requiresConcepts: ["future-simple"] },

  // conditional-simple
  { text: "Está buena, pero estaría mejor caliente.", translation: "It's good, but it would be better warm.", requiresVocab: ["bueno", "mejor", "caliente"], requiresConcepts: ["conditional-simple"] },
  { text: "Me encantaría comer en el restaurante.", translation: "I would love to eat at the restaurant.", requiresVocab: ["encantar", "comer", "el restaurante"], requiresConcepts: ["conditional-simple", "gustar-verbs"] },
  { text: "Yo no lo haría.", translation: "I wouldn't do it.", requiresVocab: ["lo", "hacer", "no"], requiresConcepts: ["conditional-simple", "direct-object-pronouns"] },
  { text: "¿Comerías sopa hoy?", translation: "Would you eat soup today?", requiresVocab: ["comer", "la sopa", "hoy"], requiresConcepts: ["conditional-simple"] },
  { text: "Me gustaría vivir en California.", translation: "I would like to live in California.", requiresVocab: ["gustar", "vivir"], requiresConcepts: ["conditional-simple", "gustar-verbs"] },

  // tu-commands
  { text: "Abre la caja, por favor.", translation: "Open the box, please.", requiresVocab: ["abrir", "la caja", "por favor"], requiresConcepts: ["tu-commands"] },
  { text: "¡Haz la comida en casa!", translation: "Make the food at home!", requiresVocab: ["hacer", "la comida", "en casa"], requiresConcepts: ["tu-commands"] },
  { text: "Levántate a las siete.", translation: "Get up at seven.", requiresVocab: ["levantarse", "siete"], requiresConcepts: ["tu-commands", "reflexive-verbs"] },
  { text: "No comas sopa hoy.", translation: "Don't eat soup today.", requiresVocab: ["comer", "la sopa", "hoy", "no"], requiresConcepts: ["tu-commands"] },
  { text: "Estudia español cada día.", translation: "Study Spanish every day.", requiresVocab: ["estudiar"], requiresConcepts: ["tu-commands"] },

  // present-uses
  { text: "Mañana voy al médico.", translation: "Tomorrow I'm going to the doctor.", requiresVocab: ["mañana", "ir", "el médico"], requiresConcepts: ["present-uses"] },
  { text: "Vivo en California desde 1998.", translation: "I've lived in California since 1998.", requiresVocab: ["vivir", "desde"], requiresConcepts: ["present-uses"] },
  { text: "Estudio español desde hace tres meses.", translation: "I've been studying Spanish for three months.", requiresVocab: ["estudiar", "desde hace", "tres", "el mes"], requiresConcepts: ["present-uses"] },
  { text: "¿Me abres la puerta, por favor?", translation: "Will you open the door for me, please?", requiresVocab: ["abrir", "por favor"], requiresConcepts: ["present-uses"] },
  { text: "El autobús sale a las ocho.", translation: "The bus leaves at eight.", requiresVocab: ["el autobús", "salir", "ocho"], requiresConcepts: ["present-uses"] },

  // subjunctive-regular
  { text: "Espero que trabajes mañana.", translation: "I hope you work tomorrow.", requiresVocab: ["esperar", "trabajar", "mañana"], requiresConcepts: ["subjunctive-regular"] },
  { text: "Quiero que vivas en California.", translation: "I want you to live in California.", requiresVocab: ["querer", "vivir"], requiresConcepts: ["subjunctive-regular"] },
  { text: "Puede que esté en casa.", translation: "He may be at home.", requiresVocab: ["estar", "en casa"], requiresConcepts: ["subjunctive-regular"] },
  { text: "No me gusta que mi hermana coma mucho.", translation: "I don't like it that my sister eats a lot.", requiresVocab: ["gustar", "la hermana", "comer"], requiresConcepts: ["subjunctive-regular", "gustar-verbs"] },

  // subjunctive-irregular
  { text: "Quiero que vengas a casa.", translation: "I want you to come home.", requiresVocab: ["querer", "venir", "en casa"], requiresConcepts: ["subjunctive-irregular"] },
  { text: "Espero que tengas un buen trabajo.", translation: "I hope you have a good job.", requiresVocab: ["esperar", "tener", "el trabajo"], requiresConcepts: ["subjunctive-irregular"] },
  { text: "Puede que haga frío mañana.", translation: "It may be cold tomorrow.", requiresVocab: ["hacer", "frío", "mañana"], requiresConcepts: ["subjunctive-irregular"] },
  { text: "Espero que mi madre salga a las cinco.", translation: "I hope my mother leaves at five.", requiresVocab: ["esperar", "la madre", "salir", "cinco"], requiresConcepts: ["subjunctive-irregular"] },

  // subjunctive-wishes
  { text: "Quiero que me escribas.", translation: "I want you to write to me.", requiresVocab: ["querer", "escribir"], requiresConcepts: ["subjunctive-wishes"] },
  { text: "Me gusta que mi familia esté aquí.", translation: "I like it that my family is here.", requiresVocab: ["gustar", "la familia", "estar", "aquí"], requiresConcepts: ["subjunctive-wishes", "gustar-verbs"] },
  { text: "Tengo ganas de comer sopa.", translation: "I feel like eating soup.", requiresVocab: ["tener", "comer", "la sopa"], requiresConcepts: ["subjunctive-wishes"] },
  { text: "Espero que hagas la comida.", translation: "I hope you make the food.", requiresVocab: ["esperar", "hacer", "la comida"], requiresConcepts: ["subjunctive-wishes"] },

  // subjunctive-probability
  { text: "Es posible que él trabaje mañana.", translation: "It's possible he'll work tomorrow.", requiresVocab: ["posible", "trabajar", "mañana"], requiresConcepts: ["subjunctive-probability"] },
  { text: "Quizá esté en casa.", translation: "Maybe he's at home.", requiresVocab: ["quizá", "estar", "en casa"], requiresConcepts: ["subjunctive-probability"] },
  { text: "Probablemente venga luego.", translation: "He'll probably come later.", requiresVocab: ["probablemente", "venir", "luego"], requiresConcepts: ["subjunctive-probability"] },
  { text: "Puede que haga frío hoy.", translation: "It may be cold today.", requiresVocab: ["hacer", "frío", "hoy"], requiresConcepts: ["subjunctive-probability"] },
  { text: "Tal vez coma sopa.", translation: "Maybe she'll eat soup.", requiresVocab: ["comer", "la sopa"], requiresConcepts: ["subjunctive-probability"] },

  // indicative-vs-subjunctive
  { text: "Creo que mi madre está en casa.", translation: "I think my mother is at home.", requiresVocab: ["creer", "la madre", "estar", "en casa"], requiresConcepts: ["indicative-vs-subjunctive"] },
  { text: "No creo que esté en casa.", translation: "I don't think she's at home.", requiresVocab: ["creer", "estar"], requiresConcepts: ["indicative-vs-subjunctive"] },
  { text: "Es verdad que mi hermana estudia español.", translation: "It's true that my sister studies Spanish.", requiresVocab: ["la verdad", "la hermana", "estudiar"], requiresConcepts: ["indicative-vs-subjunctive"] },
  { text: "Creo que el café es mejor.", translation: "I think the coffee is better.", requiresVocab: ["creer", "el café", "mejor"], requiresConcepts: ["indicative-vs-subjunctive"] },

  // future-forms-contrast
  { text: "Vamos a estudiar español este año.", translation: "We're going to study Spanish this year.", requiresVocab: ["ir", "estudiar", "el año"], requiresConcepts: ["future-forms-contrast"] },
  { text: "Mañana voy al cine, luego hablaré con mi madre.", translation: "Tomorrow I'm going to the cinema; later I'll talk with my mother.", requiresVocab: ["ir", "el cine", "luego", "hablar", "la madre"], requiresConcepts: ["future-forms-contrast"] },
  { text: "Creo que hará frío mañana.", translation: "I think it will be cold tomorrow.", requiresVocab: ["creer", "hacer", "frío", "mañana"], requiresConcepts: ["future-forms-contrast"] },

  // perfect-vs-preterite
  { text: "Hoy he trabajado en la escuela; ayer trabajé en casa.", translation: "Today I've worked at the school; yesterday I worked at home.", requiresVocab: ["hoy", "haber", "trabajar", "la escuela", "ayer"], requiresConcepts: ["perfect-vs-preterite"] },
  { text: "Esta semana he leído una novela; la semana pasada leí dos.", translation: "This week I've read a novel; last week I read two.", requiresVocab: ["haber", "leer", "la novela", "la semana pasada", "dos"], requiresConcepts: ["perfect-vs-preterite"] },
  { text: "¿Qué has comido hoy?", translation: "What have you eaten today?", requiresVocab: ["qué", "haber", "comer", "hoy"], requiresConcepts: ["perfect-vs-preterite"] },
  { text: "No he comido nada hoy.", translation: "I haven't eaten anything today.", requiresVocab: ["haber", "comer", "nada", "hoy"], requiresConcepts: ["perfect-vs-preterite", "negation-words"] },

  // imperfect-subjunctive
  { text: "Quería que me escribieras ayer.", translation: "I wanted you to write to me yesterday.", requiresVocab: ["querer", "escribir", "ayer"], requiresConcepts: ["imperfect-subjunctive"] },
  { text: "Esperaba que mi madre hiciera la comida.", translation: "I was hoping my mother would make the food.", requiresVocab: ["esperar", "la madre", "hacer", "la comida"], requiresConcepts: ["imperfect-subjunctive"] },
  { text: "Quizá estuviera cansado.", translation: "Maybe he was tired.", requiresVocab: ["quizá", "cansado"], requiresConcepts: ["imperfect-subjunctive"] },

  // conditionals-real
  { text: "Si trabajas, tendrás dinero.", translation: "If you work, you'll have money.", requiresVocab: ["si", "trabajar", "tener"], requiresConcepts: ["conditionals-real"] },
  { text: "Si el café está frío, no lo bebo.", translation: "If the coffee is cold, I don't drink it.", requiresVocab: ["el café", "estar", "frío", "lo", "beber", "no"], requiresConcepts: ["conditionals-real", "direct-object-pronouns"] },
  { text: "Si vienes a casa, come conmigo.", translation: "If you come home, eat with me.", requiresVocab: ["venir", "en casa", "comer"], requiresConcepts: ["conditionals-real"] },
  { text: "Si hay pan, lo como.", translation: "If there's bread, I eat it.", requiresVocab: ["hay", "el pan", "lo", "comer"], requiresConcepts: ["conditionals-real", "hay-impersonal"] },

  // conditionals-unreal
  { text: "Si tuviera dinero, iría al restaurante.", translation: "If I had money, I would go to the restaurant.", requiresVocab: ["tener", "ir", "el restaurante"], requiresConcepts: ["conditionals-unreal"] },
  { text: "Si tuviera un coche, no iría en autobús.", translation: "If I had a car, I wouldn't go by bus.", requiresVocab: ["tener", "el coche", "ir", "el autobús", "no"], requiresConcepts: ["conditionals-unreal"] },
  { text: "Yo no lo haría si fuera tú.", translation: "I wouldn't do it if I were you.", requiresVocab: ["lo", "hacer", "no"], requiresConcepts: ["conditionals-unreal", "direct-object-pronouns"] },

  // infinitive-vs-subjunctive
  { text: "Espero venir mañana.", translation: "I hope to come tomorrow.", requiresVocab: ["esperar", "venir", "mañana"], requiresConcepts: ["infinitive-vs-subjunctive"] },
  { text: "Espero que vengas mañana.", translation: "I hope you come tomorrow.", requiresVocab: ["esperar", "venir", "mañana"], requiresConcepts: ["infinitive-vs-subjunctive"] },
  { text: "Me encantaría que vinieras.", translation: "I would love it if you came.", requiresVocab: ["encantar", "venir"], requiresConcepts: ["infinitive-vs-subjunctive", "gustar-verbs"] },

  // definite-article-uses
  { text: "El lunes voy al cine.", translation: "On Monday I'm going to the cinema.", requiresVocab: ["el lunes", "ir", "el cine"], requiresConcepts: ["definite-article-uses"] },
  { text: "Los domingos trabajo en casa.", translation: "On Sundays I work at home.", requiresVocab: ["el domingo", "trabajar", "en casa"], requiresConcepts: ["definite-article-uses"] },
  { text: "Mi hermana toca el piano.", translation: "My sister plays the piano.", requiresVocab: ["la hermana", "tocar"], requiresConcepts: ["definite-article-uses"] },
  { text: "El partido es a las nueve.", translation: "The match is at nine.", requiresVocab: ["nueve"], requiresConcepts: ["definite-article-uses"] },

  // indefinite-determiners
  { text: "Todos mis libros están en casa.", translation: "All my books are at home.", requiresVocab: ["todo", "el libro", "estar", "en casa"], requiresConcepts: ["indefinite-determiners"] },
  { text: "Quiero otra sopa, por favor.", translation: "I want another soup, please.", requiresVocab: ["otro", "querer", "la sopa", "por favor"], requiresConcepts: ["indefinite-determiners"] },
  { text: "Algún día viviré en California.", translation: "Someday I'll live in California.", requiresVocab: ["vivir"], requiresConcepts: ["indefinite-determiners"] },
  { text: "Ningún gato duerme en la mesa.", translation: "Not a single cat sleeps on the table.", requiresVocab: ["el gato", "dormir", "la mesa"], requiresConcepts: ["indefinite-determiners"] },

  // reflexive-pronouns
  { text: "Me lavo el pelo.", translation: "I wash my hair.", requiresVocab: ["lavarse"], requiresConcepts: ["reflexive-pronouns"] },
  { text: "Ricardo se afeita todas las mañanas.", translation: "Ricardo shaves every morning.", requiresVocab: ["afeitarse"], requiresConcepts: ["reflexive-pronouns"] },
  { text: "Nos queremos mucho.", translation: "We love each other a lot.", requiresVocab: ["nos"], requiresConcepts: ["reflexive-pronouns"] },
  { text: "Mi padre se afeita por la mañana.", translation: "My father shaves in the morning.", requiresVocab: ["el padre", "afeitarse", "mañana"], requiresConcepts: ["reflexive-pronouns"] },

  // place-prepositions
  { text: "El libro está encima de la mesa.", translation: "The book is on the table.", requiresVocab: ["el libro", "encima de", "la mesa"], requiresConcepts: ["place-prepositions"] },
  { text: "El gato está debajo de la silla.", translation: "The cat is under the chair.", requiresVocab: ["el gato", "debajo de", "la silla"], requiresConcepts: ["place-prepositions"] },
  { text: "Vivimos cerca de la escuela.", translation: "We live near the school.", requiresVocab: ["vivir", "cerca de", "la escuela"], requiresConcepts: ["place-prepositions"] },
  { text: "El coche está lejos de la casa.", translation: "The car is far from the house.", requiresVocab: ["el coche", "lejos de", "la casa"], requiresConcepts: ["place-prepositions"] },

  // por-vs-para
  { text: "Este regalo es para mi madre.", translation: "This gift is for my mother.", requiresVocab: ["para", "la madre"], requiresConcepts: ["por-vs-para"] },
  { text: "Llámame por teléfono esta noche.", translation: "Call me by phone tonight.", requiresVocab: ["llamar", "por", "esta noche"], requiresConcepts: ["por-vs-para"] },
  { text: "Gracias por venir.", translation: "Thank you for coming.", requiresVocab: ["gracias", "por", "venir"], requiresConcepts: ["por-vs-para"] },
  { text: "Salimos para California mañana.", translation: "We leave for California tomorrow.", requiresVocab: ["salir", "para", "mañana"], requiresConcepts: ["por-vs-para"] },

  // noun-pronominalization
  { text: "¿Qué libro te gusta? El azul.", translation: "Which book do you like? The blue one.", requiresVocab: ["qué", "el libro", "azul"], requiresConcepts: ["noun-pronominalization", "interrogatives"] },
  { text: "¿Quién es tu hermana? La alta.", translation: "Who's your sister? The tall one.", requiresVocab: ["quién", "la hermana", "alto"], requiresConcepts: ["noun-pronominalization", "interrogatives"] },
  { text: "No quiero este café; quiero otro caliente.", translation: "I don't want this coffee; I want a hot one.", requiresVocab: ["querer", "el café", "otro", "caliente"], requiresConcepts: ["noun-pronominalization"] },

  // demonstratives
  { text: "Este gato es negro y ese es blanco.", translation: "This cat is black and that one is white.", requiresVocab: ["este", "ese", "el gato", "negro", "blanco"], requiresConcepts: ["demonstratives"] },
  { text: "¿Cuál es tu libro, este o ese?", translation: "Which is your book, this one or that one?", requiresVocab: ["cuál", "el libro", "este", "ese"], requiresConcepts: ["demonstratives", "interrogatives"] },
  { text: "Este año estudio mucho.", translation: "This year I'm studying a lot.", requiresVocab: ["este", "estudiar", "el año"], requiresConcepts: ["demonstratives"] },

  // quantity-words
  { text: "No tengo mucho tiempo.", translation: "I don't have much time.", requiresVocab: ["tener", "mucho", "no"], requiresConcepts: ["quantity-words"] },
  { text: "Hay demasiada gente en el cine.", translation: "There are too many people at the cinema.", requiresVocab: ["hay", "la gente", "el cine", "demasiado"], requiresConcepts: ["quantity-words", "hay-impersonal"] },
  { text: "Alguien está en casa.", translation: "Someone is at home.", requiresVocab: ["estar", "en casa"], requiresConcepts: ["quantity-words"] },
  { text: "Como demasiado chocolate.", translation: "I eat too much chocolate.", requiresVocab: ["comer", "demasiado"], requiresConcepts: ["quantity-words"] },

  // comparison-with-nouns
  { text: "Tengo más libros que mi hermano.", translation: "I have more books than my brother.", requiresVocab: ["tener", "el libro", "que", "el hermano"], requiresConcepts: ["comparison-with-nouns"] },
  { text: "Hoy hay menos gente que ayer.", translation: "Today there are fewer people than yesterday.", requiresVocab: ["hay", "la gente", "ayer"], requiresConcepts: ["comparison-with-nouns", "hay-impersonal"] },
  { text: "No tengo tantos gatos como mi madre.", translation: "I don't have as many cats as my mother.", requiresVocab: ["tener", "el gato", "como", "la madre", "tanto"], requiresConcepts: ["comparison-with-nouns"] },

  // adverbs-place-time
  { text: "El gato está aquí y el perro está allí.", translation: "The cat is here and the dog is there.", requiresVocab: ["el gato", "estar", "el perro", "aquí", "allí"], requiresConcepts: ["adverbs-place-time"] },
  { text: "Ahora estudio; después como.", translation: "Now I study; later I eat.", requiresVocab: ["estudiar", "comer", "después"], requiresConcepts: ["adverbs-place-time"] },
  { text: "Todavía trabajo en la escuela.", translation: "I still work at the school.", requiresVocab: ["trabajar", "la escuela", "todavía"], requiresConcepts: ["adverbs-place-time"] },
  { text: "Pasado mañana voy al cine.", translation: "The day after tomorrow I'm going to the cinema.", requiresVocab: ["ir", "el cine"], requiresConcepts: ["adverbs-place-time"] },

  // prepositional-pronouns
  { text: "Este regalo es para mí.", translation: "This gift is for me.", requiresVocab: ["para"], requiresConcepts: ["prepositional-pronouns", "por-vs-para"] },
  { text: "¿Vienes conmigo al cine?", translation: "Are you coming with me to the cinema?", requiresVocab: ["venir", "el cine", "contigo"], requiresConcepts: ["prepositional-pronouns"] },
  { text: "Quiero hablar con ella.", translation: "I want to talk with her.", requiresVocab: ["hablar"], requiresConcepts: ["prepositional-pronouns"] },
  { text: "Tengo algo para ti.", translation: "I have something for you.", requiresVocab: ["tener", "para"], requiresConcepts: ["prepositional-pronouns", "quantity-words"] },

  // frequency-adverbs
  { text: "A veces bebo café en la noche.", translation: "Sometimes I drink coffee at night.", requiresVocab: ["beber", "el café", "la noche"], requiresConcepts: ["frequency-adverbs"] },
  { text: "Mi madre nunca sale en la noche.", translation: "My mother never goes out at night.", requiresVocab: ["la madre", "nunca", "salir"], requiresConcepts: ["frequency-adverbs", "negation-words"] },
  { text: "Siempre estudio español en la noche.", translation: "I always study Spanish at night.", requiresVocab: ["siempre", "estudiar"], requiresConcepts: ["frequency-adverbs"] },
  { text: "Comemos pescado de vez en cuando.", translation: "We eat fish once in a while.", requiresVocab: ["comer", "de vez en cuando"], requiresConcepts: ["frequency-adverbs"] },

  // quantity-adverbs
  { text: "El café está muy caliente.", translation: "The coffee is very hot.", requiresVocab: ["el café", "estar", "caliente", "muy"], requiresConcepts: ["quantity-adverbs"] },
  { text: "Trabajo bastante en la noche.", translation: "I work quite a lot at night.", requiresVocab: ["trabajar", "bastante"], requiresConcepts: ["quantity-adverbs"] },
  { text: "Mi hermana es muy inteligente.", translation: "My sister is very intelligent.", requiresVocab: ["la hermana", "inteligente", "muy"], requiresConcepts: ["quantity-adverbs"] },
  { text: "Hay suficiente pan en la mesa.", translation: "There's enough bread on the table.", requiresVocab: ["hay", "el pan", "suficiente", "la mesa"], requiresConcepts: ["quantity-adverbs", "hay-impersonal"] },

  // manner-adverbs
  { text: "Hablas español muy bien.", translation: "You speak Spanish very well.", requiresVocab: ["hablar", "muy", "bien"], requiresConcepts: ["manner-adverbs"] },
  { text: "Estudio mucho, pero duermo mal.", translation: "I study a lot, but I sleep badly.", requiresVocab: ["estudiar", "mucho", "dormir", "mal"], requiresConcepts: ["manner-adverbs", "quantity-adverbs"] },
  { text: "Habla más alto, por favor.", translation: "Speak louder, please.", requiresVocab: ["hablar", "alto", "por favor"], requiresConcepts: ["manner-adverbs"] },

  // verb-prepositions
  { text: "Pienso en ti.", translation: "I think about you.", requiresVocab: ["pensar"], requiresConcepts: ["verb-prepositions"] },
  { text: "Vuelvo a leer el libro.", translation: "I read the book again.", requiresVocab: ["volver", "leer", "el libro"], requiresConcepts: ["verb-prepositions"] },
  { text: "Sueño con California.", translation: "I dream about California.", requiresVocab: ["soñar"], requiresConcepts: ["verb-prepositions"] },

  // connectors
  { text: "No me gusta la carne, pero me encanta el pescado.", translation: "I don't like meat, but I love fish.", requiresVocab: ["gustar", "encantar", "pero"], requiresConcepts: ["connectors"] },
  { text: "Trabajo y estudio en la noche.", translation: "I work and study at night.", requiresVocab: ["trabajar", "estudiar", "la noche"], requiresConcepts: ["connectors"] },
  { text: "No como carne ni pescado.", translation: "I eat neither meat nor fish.", requiresVocab: ["comer", "ni"], requiresConcepts: ["connectors", "negation-words"] },
  { text: "Isabel e Ignacio estudian español.", translation: "Isabel and Ignacio study Spanish.", requiresVocab: ["estudiar"], requiresConcepts: ["connectors"] },

  // infinitive-uses
  { text: "Debes llamar a tu madre.", translation: "You should call your mother.", requiresVocab: ["deber", "llamar"], requiresConcepts: ["infinitive-uses"] },
  { text: "Suelo comer en casa.", translation: "I usually eat at home.", requiresVocab: ["soler", "comer", "en casa"], requiresConcepts: ["infinitive-uses"] },
  { text: "El autobús acaba de salir.", translation: "The bus has just left.", requiresVocab: ["el autobús", "acabar de", "salir"], requiresConcepts: ["infinitive-uses"] },
  { text: "Hay que estudiar español.", translation: "One has to study Spanish.", requiresVocab: ["hay", "estudiar"], requiresConcepts: ["infinitive-uses", "hay-impersonal"] },

  // gerund-uses
  { text: "Mi madre salió de la escuela hablando por teléfono.", translation: "My mother left the school talking on the phone.", requiresVocab: ["la madre", "salir", "la escuela", "hablar", "el teléfono"], requiresConcepts: ["gerund-uses"] },
  { text: "Estoy escribiendo y mi madre está leyendo.", translation: "I'm writing and my mother is reading.", requiresVocab: ["escribir", "estar", "leer", "la madre"], requiresConcepts: ["gerund-uses", "estar-progressive"] },
  { text: "Estudio escuchando música.", translation: "I study listening to music.", requiresVocab: ["estudiar", "escuchar"], requiresConcepts: ["gerund-uses"] },

  // participle-uses
  { text: "El restaurante está cerrado.", translation: "The restaurant is closed.", requiresVocab: ["el restaurante", "estar", "cerrado"], requiresConcepts: ["participle-uses"] },
  { text: "Mis padres han vuelto.", translation: "My parents have returned.", requiresVocab: ["el padre", "haber", "volver"], requiresConcepts: ["participle-uses", "present-perfect"] },
  { text: "La caja está abierta.", translation: "The box is open.", requiresVocab: ["la caja", "estar", "abierto"], requiresConcepts: ["participle-uses"] },

  // pluscuamperfecto
  { text: "Cuando llegué al banco, ya había cerrado.", translation: "When I got to the bank, it had already closed.", requiresVocab: ["ya", "cerrar"], requiresConcepts: ["pluscuamperfecto"] },
  { text: "Vi a mi hermano y no lo conocí: se había afeitado la cabeza.", translation: "I saw my brother and didn't recognize him: he had shaved his head.", requiresVocab: ["ver", "el hermano", "conocer", "lo", "afeitarse", "la cabeza"], requiresConcepts: ["pluscuamperfecto", "preterite-irregulars"] },
  { text: "Antes de las ocho, ya había comido.", translation: "Before eight, I had already eaten.", requiresVocab: ["antes", "ya", "comer"], requiresConcepts: ["pluscuamperfecto"] },

  // numbers-ordinals
  { text: "Es mi primer libro.", translation: "It's my first book.", requiresVocab: ["primero", "el libro"], requiresConcepts: ["numbers-ordinals"] },
  { text: "Vivo en el segundo piso.", translation: "I live on the second floor.", requiresVocab: ["segundo", "vivir"], requiresConcepts: ["numbers-ordinals"] },
  { text: "Es la primera vez.", translation: "It's the first time.", requiresVocab: ["primero"], requiresConcepts: ["numbers-ordinals"] },

  // exclamations
  { text: "¡Qué frío hace!", translation: "How cold it is!", requiresVocab: ["frío", "hacer"], requiresConcepts: ["exclamations"] },
  { text: "¡Qué grande es el perro!", translation: "How big the dog is!", requiresVocab: ["grande", "el perro"], requiresConcepts: ["exclamations"] },
  { text: "¡Cuántos libros!", translation: "How many books!", requiresVocab: ["el libro"], requiresConcepts: ["exclamations"] },

  // relative-clauses
  { text: "El libro que leo es bueno.", translation: "The book I'm reading is good.", requiresVocab: ["el libro", "leer", "bueno"], requiresConcepts: ["relative-clauses"] },
  { text: "Mi madre, que vive en California, trabaja mucho.", translation: "My mother, who lives in California, works a lot.", requiresVocab: ["la madre", "vivir", "trabajar"], requiresConcepts: ["relative-clauses"] },
  { text: "La casa donde vivo es pequeña.", translation: "The house where I live is small.", requiresVocab: ["dónde", "la casa", "vivir", "pequeño"], requiresConcepts: ["relative-clauses"] },

  // irregular-commands
  { text: "Hable español, por favor.", translation: "Speak Spanish, please.", requiresVocab: ["hablar", "por favor"], requiresConcepts: ["irregular-commands"] },
  { text: "Tenga cuidado.", translation: "Be careful.", requiresVocab: ["tener"], requiresConcepts: ["irregular-commands"] },
  { text: "No salga hoy.", translation: "Don't go out today.", requiresVocab: ["salir", "hoy", "no"], requiresConcepts: ["irregular-commands"] },

  // reflexive-commands
  { text: "¡Levántate!", translation: "Get up!", requiresVocab: ["levantarse"], requiresConcepts: ["reflexive-commands"] },
  { text: "Siéntate aquí, por favor.", translation: "Sit here, please.", requiresVocab: ["sentarse", "aquí", "por favor"], requiresConcepts: ["reflexive-commands"] },
  { text: "No te acuestes ahora.", translation: "Don't go to bed now.", requiresVocab: ["acostarse", "ahora", "no"], requiresConcepts: ["reflexive-commands"] },

  // commands-pronouns
  { text: "Dime la verdad.", translation: "Tell me the truth.", requiresVocab: ["decir", "la verdad"], requiresConcepts: ["commands-pronouns"] },
  { text: "Escríbeme mañana.", translation: "Write to me tomorrow.", requiresVocab: ["escribir", "mañana"], requiresConcepts: ["commands-pronouns"] },
  { text: "No me lo digas.", translation: "Don't tell me it.", requiresVocab: ["lo", "decir", "no"], requiresConcepts: ["commands-pronouns", "direct-object-pronouns"] },

  // reported-speech
  { text: "Mi hermana dice que tiene un problema.", translation: "My sister says she has a problem.", requiresVocab: ["la hermana", "decir", "tener", "el problema"], requiresConcepts: ["reported-speech"] },
  { text: "Mi madre dijo que estaba en casa.", translation: "My mother said she was at home.", requiresVocab: ["la madre", "decir", "estar", "en casa"], requiresConcepts: ["reported-speech"] },
  { text: "Mi padre dice que va a trabajar mañana.", translation: "My father says he's going to work tomorrow.", requiresVocab: ["el padre", "decir", "ir", "trabajar", "mañana"], requiresConcepts: ["reported-speech"] },

  // reported-requests
  { text: "Mi madre me pidió que llamara.", translation: "My mother asked me to call.", requiresVocab: ["la madre", "pedir", "llamar"], requiresConcepts: ["reported-requests"] },
  { text: "Me pide que le escriba.", translation: "He asks me to write to him.", requiresVocab: ["pedir", "escribir"], requiresConcepts: ["reported-requests"] },
  { text: "Te pido que vengas.", translation: "I'm asking you to come.", requiresVocab: ["pedir", "venir"], requiresConcepts: ["reported-requests"] },

  // purpose-clauses
  { text: "Estudio para trabajar en California.", translation: "I study in order to work in California.", requiresVocab: ["estudiar", "para", "trabajar"], requiresConcepts: ["purpose-clauses"] },
  { text: "Te lo digo para que lo sepas.", translation: "I'm telling you so that you know.", requiresVocab: ["decir", "lo", "saber", "para"], requiresConcepts: ["purpose-clauses"] },
  { text: "Vengo para comer.", translation: "I've come to eat.", requiresVocab: ["venir", "para", "comer"], requiresConcepts: ["purpose-clauses"] },

  // time-clauses
  { text: "Cuando llego a casa, como.", translation: "When I get home, I eat.", requiresVocab: ["llegar", "en casa", "comer"], requiresConcepts: ["time-clauses"] },
  { text: "Te llamo cuando llegue.", translation: "I'll call you when I arrive.", requiresVocab: ["llamar", "llegar"], requiresConcepts: ["time-clauses"] },
  { text: "Cuando llegue mi madre, hablamos.", translation: "When my mother arrives, we'll talk.", requiresVocab: ["llegar", "la madre", "hablar"], requiresConcepts: ["time-clauses"] },

  // cause-clauses
  { text: "Estudio español porque mi familia vive en California.", translation: "I study Spanish because my family lives in California.", requiresVocab: ["estudiar", "porque", "la familia", "vivir"], requiresConcepts: ["cause-clauses"] },
  { text: "Como está cansado, no sale.", translation: "Since he's tired, he doesn't go out.", requiresVocab: ["estar", "cansado", "salir", "no"], requiresConcepts: ["cause-clauses"] },
  { text: "No salgo porque hace frío.", translation: "I'm not going out because it's cold.", requiresVocab: ["salir", "porque", "frío", "no"], requiresConcepts: ["cause-clauses"] },

  // concession-clauses
  { text: "Aunque trabaja mucho, no tiene dinero.", translation: "Even though he works a lot, he has no money.", requiresVocab: ["trabajar", "mucho", "tener", "no"], requiresConcepts: ["concession-clauses"] },
  { text: "Aunque es caro, lo compro.", translation: "Although it's expensive, I buy it.", requiresVocab: ["lo", "comer", "no"], requiresConcepts: ["concession-clauses"] },
  { text: "Aunque sea difícil, lo haré.", translation: "Even if it's difficult, I'll do it.", requiresVocab: ["lo", "hacer"], requiresConcepts: ["concession-clauses", "subjunctive-irregular"] },

  // consequence-clauses
  { text: "No hay pan, así que como sopa.", translation: "There's no bread, so I eat soup.", requiresVocab: ["hay", "el pan", "así que", "comer", "la sopa"], requiresConcepts: ["consequence-clauses"] },
  { text: "Está cansado, así que se acuesta.", translation: "He's tired, so he goes to bed.", requiresVocab: ["estar", "cansado", "así que", "acostarse"], requiresConcepts: ["consequence-clauses", "reflexive-verbs"] },
  { text: "Trabajo mucho, por eso estoy cansado.", translation: "I work a lot, that's why I'm tired.", requiresVocab: ["trabajar", "mucho", "estar", "cansado"], requiresConcepts: ["consequence-clauses"] },

  // impersonal-sentences
  { text: "Aquí se habla español.", translation: "Spanish is spoken here.", requiresVocab: ["aquí", "hablar"], requiresConcepts: ["impersonal-sentences"] },
  { text: "Es importante que estudies.", translation: "It's important that you study.", requiresVocab: ["estudiar"], requiresConcepts: ["impersonal-sentences", "subjunctive-regular"] },
  { text: "Es posible que venga mañana.", translation: "He may come tomorrow.", requiresVocab: ["venir", "mañana"], requiresConcepts: ["impersonal-sentences", "subjunctive-irregular"] },

  // vos-forms
  { text: "¿De dónde sos?", translation: "Where are you from? (vos)", requiresVocab: ["dónde"], requiresConcepts: ["vos-forms"] },
  { text: "¿Vos podés venir?", translation: "Can you come? (vos)", requiresVocab: ["venir"], requiresConcepts: ["vos-forms"] },
  { text: "Vos tenés razón.", translation: "You're right. (vos)", requiresVocab: ["tener"], requiresConcepts: ["vos-forms"] },

  // c1-nouns-atypical
  { text: "El músico toca la música.", translation: "The musician plays the music.", requiresVocab: ["el músico", "la música", "tocar"], requiresConcepts: ["c1-nouns-atypical"] },
  { text: "La fruta está en la mesa.", translation: "The fruit is on the table.", requiresVocab: ["la fruta"], requiresConcepts: ["c1-nouns-atypical"] },
  { text: "Como dos kiwis.", translation: "I eat two kiwis.", requiresVocab: ["comer", "dos"], requiresConcepts: ["c1-nouns-atypical"] },

  // c1-article-uses
  { text: "Quiero patatas y huevos.", translation: "I want potatoes and eggs.", requiresVocab: ["querer", "la patata", "el huevo"], requiresConcepts: ["c1-article-uses"] },
  { text: "La han hecho directora.", translation: "They've made her director.", requiresVocab: ["la"], requiresConcepts: ["c1-article-uses", "direct-object-pronouns"] },
  { text: "El presidente está preocupado.", translation: "The President is worried.", requiresVocab: ["el presidente", "estar"], requiresConcepts: ["c1-article-uses"] },

  // c1-article-value
  { text: "En el museo hay un Picasso.", translation: "There's a Picasso in the museum.", requiresVocab: ["hay"], requiresConcepts: ["c1-article-value", "hay-impersonal"] },
  { text: "Mi madre es una santa.", translation: "My mother is a saint.", requiresVocab: ["mi", "la madre"], requiresConcepts: ["c1-article-value", "possessives"] },
  { text: "Los Garcías viven en la ciudad.", translation: "The Garcías live in the city.", requiresVocab: ["vivir", "la ciudad"], requiresConcepts: ["c1-article-value"] },

  // c1-article-lo
  { text: "¡El frío que hacía ayer!", translation: "How cold it was yesterday!", requiresVocab: ["frío", "ayer"], requiresConcepts: ["c1-article-lo"] },
  { text: "Lo importante es estudiar.", translation: "What matters is studying.", requiresVocab: ["importante", "estudiar"], requiresConcepts: ["c1-article-lo"] },
  { text: "¡La de libros que tiene!", translation: "What a lot of books he has!", requiresVocab: ["el libro"], requiresConcepts: ["c1-article-lo"] },

  // c1-demonstratives-values
  { text: "¡Esta Ana! Siempre llega tarde.", translation: "That Ana! She's always late.", requiresVocab: ["siempre"], requiresConcepts: ["c1-demonstratives-values"] },
  { text: "El tío ese está loco.", translation: "That guy is crazy.", requiresVocab: ["estar"], requiresConcepts: ["c1-demonstratives-values"] },
  { text: "Ese amigo no me gusta nada.", translation: "I don't like that friend at all.", requiresVocab: ["gustar", "no"], requiresConcepts: ["c1-demonstratives-values", "gustar-verbs"] },

  // c1-adjective-values
  { text: "Ese coche es nuevo, pero parece viejo.", translation: "That car is new, but it looks old.", requiresVocab: ["el coche", "parecer", "viejo", "pero"], requiresConcepts: ["c1-adjective-values"] },
  { text: "Mi hermano parece serio.", translation: "My brother seems serious.", requiresVocab: ["el hermano", "parecer"], requiresConcepts: ["c1-adjective-values"] },
  { text: "Carolina es una buena persona.", translation: "Carolina is a good person.", requiresVocab: ["bueno"], requiresConcepts: ["c1-adjective-values"] },

  // c1-modifiers
  { text: "Ernesto no es nada listo.", translation: "Ernesto is not at all clever.", requiresVocab: ["no"], requiresConcepts: ["c1-modifiers"] },
  { text: "Llegué toda mojada.", translation: "I arrived completely soaked.", requiresVocab: ["llegar", "mojado"], requiresConcepts: ["c1-modifiers"] },
  { text: "Mi madre es todo corazón.", translation: "My mother is all heart.", requiresVocab: ["mi", "la madre", "todo"], requiresConcepts: ["c1-modifiers", "possessives"] },

  // c1-possessives-lo-mio
  { text: "El mío está roto.", translation: "Mine is broken.", requiresVocab: ["estar"], requiresConcepts: ["c1-possessives-lo-mio"] },
  { text: "Lo mío es la música.", translation: "Music is my thing.", requiresVocab: ["la música"], requiresConcepts: ["c1-possessives-lo-mio"] },
  { text: "Tengo mis buenas razones.", translation: "I have my own good reasons.", requiresVocab: ["tener", "mi"], requiresConcepts: ["c1-possessives-lo-mio", "possessives"] },

  // c1-distributives
  { text: "Todas las casas tienen ventanas.", translation: "All the houses have windows.", requiresVocab: ["la casa"], requiresConcepts: ["c1-distributives"] },
  { text: "Todo hombre quiere ser libre.", translation: "Every man wants to be free.", requiresVocab: ["querer"], requiresConcepts: ["c1-distributives"] },
  { text: "Sabe de todo.", translation: "He knows about everything.", requiresVocab: ["saber"], requiresConcepts: ["c1-distributives"] },

  // c1-ser-estar-values
  { text: "Soy soltera, pero estoy feliz.", translation: "I'm single, but I'm happy.", requiresVocab: ["feliz"], requiresConcepts: ["c1-ser-estar-values"] },
  { text: "Mario es muy estudioso.", translation: "Mario is very studious.", requiresVocab: ["muy"], requiresConcepts: ["c1-ser-estar-values"] },
  { text: "Mi madre está contenta hoy.", translation: "My mother is happy today.", requiresVocab: ["la madre", "estar", "contento", "hoy"], requiresConcepts: ["c1-ser-estar-values"] },

  // c1-present-values
  { text: "Hace mucho que no como tacos.", translation: "I haven't eaten tacos in a long time.", requiresVocab: ["mucho", "comer", "no"], requiresConcepts: ["c1-present-values"] },
  { text: "¿Salimos esta noche?", translation: "Shall we go out tonight?", requiresVocab: ["salir", "esta noche"], requiresConcepts: ["c1-present-values"] },
  { text: "Colón nace en 1451.", translation: "Columbus is born in 1451.", requiresVocab: [], requiresConcepts: ["c1-present-values"] },

  // c1-progressives
  { text: "Le estamos cuidando los gatos a Clara.", translation: "We're looking after Clara's cats.", requiresVocab: ["los"], requiresConcepts: ["c1-progressives", "indirect-object-pronouns"] },
  { text: "Está siempre llegando tarde.", translation: "He's always arriving late.", requiresVocab: ["siempre"], requiresConcepts: ["c1-progressives", "frequency-adverbs"] },

  // c1-past-system
  { text: "Cuando vivíamos en Viena, íbamos a la ópera.", translation: "When we lived in Vienna, we went to the opera.", requiresVocab: ["vivir"], requiresConcepts: ["c1-past-system"] },
  { text: "Llegué a casa y me acosté.", translation: "I got home and went to bed.", requiresVocab: ["en casa"], requiresConcepts: ["c1-past-system", "reflexive-verbs"] },
  { text: "¿Qué has hecho hoy?", translation: "What have you done today?", requiresVocab: ["hacer", "hoy"], requiresConcepts: ["c1-past-system", "present-perfect"] },

  // c1-pluscuamperfecto-values
  { text: "Se había gastado todo el dinero.", translation: "He had spent all the money.", requiresVocab: ["todo"], requiresConcepts: ["c1-pluscuamperfecto-values"] },
  { text: "Cuando llegué, ya había comido.", translation: "When I arrived, I had already eaten.", requiresVocab: ["llegar", "ya", "comer"], requiresConcepts: ["c1-pluscuamperfecto-values"] },
  { text: "Estaba triste porque había perdido su trabajo.", translation: "He was sad because he had lost his job.", requiresVocab: ["triste", "el trabajo"], requiresConcepts: ["c1-pluscuamperfecto-values"] },

  // c1-duration-expressions
  { text: "Llevo dos años en California.", translation: "I've been in California for two years.", requiresVocab: ["dos", "el año"], requiresConcepts: ["c1-duration-expressions"] },
  { text: "Llevo una semana estudiando español.", translation: "I've been studying Spanish for a week.", requiresVocab: ["estudiar"], requiresConcepts: ["c1-duration-expressions", "gerund-uses"] },
  { text: "Hacía dos años que conocía a Sonia.", translation: "I had known Sonia for two years.", requiresVocab: ["conocer"], requiresConcepts: ["c1-duration-expressions"] },

  // c1-future-values
  { text: "Estarán de vacaciones.", translation: "They're probably on vacation.", requiresVocab: ["estar"], requiresConcepts: ["c1-future-values"] },
  { text: "Cuando llegues, ya habré comido.", translation: "By the time you arrive, I'll have already eaten.", requiresVocab: ["llegar", "ya", "comer"], requiresConcepts: ["c1-future-values"] },
  { text: "Ya te llamaré.", translation: "I'll call you at some point.", requiresVocab: ["llamar", "ya"], requiresConcepts: ["c1-future-values"] },

  // c1-conditional-values
  { text: "Estaría en el jardín.", translation: "He was probably in the garden.", requiresVocab: ["estar"], requiresConcepts: ["c1-conditional-values"] },
  { text: "Yo habría trabajado en California.", translation: "I would have worked in California.", requiresVocab: ["trabajar"], requiresConcepts: ["c1-conditional-values"] },
  { text: "Viviríamos en California.", translation: "We would live in California.", requiresVocab: ["vivir"], requiresConcepts: ["c1-conditional-values"] },

  // c1-wish-formulas
  { text: "¡Ojalá estén en casa!", translation: "I hope they're home!", requiresVocab: ["estar", "en casa"], requiresConcepts: ["c1-wish-formulas"] },
  { text: "¡Que tengas buen viaje!", translation: "Have a good trip!", requiresVocab: ["tener"], requiresConcepts: ["c1-wish-formulas"] },
  { text: "¡Ojalá tengas suerte mañana!", translation: "I hope you have luck tomorrow!", requiresVocab: ["tener", "mañana"], requiresConcepts: ["c1-wish-formulas"] },

  // c1-subjunctive-values
  { text: "Necesito que me ayudes.", translation: "I need you to help me.", requiresVocab: ["tener", "gustar"], requiresConcepts: ["c1-subjunctive-values"] },
  { text: "Me pone nervioso que grites.", translation: "It makes me nervous that you shout.", requiresVocab: ["poner"], requiresConcepts: ["c1-subjunctive-values"] },
  { text: "Es una lástima que dejes de trabajar.", translation: "It's a shame that you're quitting work.", requiresVocab: ["trabajar", "no"], requiresConcepts: ["c1-subjunctive-values"] },

  // c1-opinion-moods
  { text: "Creo que hay entradas.", translation: "I think there are tickets.", requiresVocab: ["creer", "hay"], requiresConcepts: ["c1-opinion-moods", "hay-impersonal"] },
  { text: "No creo que haya entradas.", translation: "I don't think there are tickets.", requiresVocab: ["creer", "hay", "no"], requiresConcepts: ["c1-opinion-moods", "hay-impersonal"] },
  { text: "Pensé que estabas en casa.", translation: "I thought you were at home.", requiresVocab: ["estar", "en casa"], requiresConcepts: ["c1-opinion-moods"] },

  // c1-imperfect-subjunctive-values
  { text: "¡Ojalá lo aprobara!", translation: "If only he passed the exam!", requiresVocab: ["lo"], requiresConcepts: ["c1-imperfect-subjunctive-values"] },
  { text: "Quería que me ayudaras.", translation: "I wanted you to help me.", requiresVocab: ["querer"], requiresConcepts: ["c1-imperfect-subjunctive-values"] },
  { text: "¡Qué más quisiera!", translation: "If only!", requiresVocab: ["querer", "más"], requiresConcepts: ["c1-imperfect-subjunctive-values"] },

  // c1-compound-subjunctive
  { text: "¡Ojalá hayan regresado!", translation: "I hope they've returned!", requiresVocab: ["volver"], requiresConcepts: ["c1-compound-subjunctive"] },
  { text: "Es imposible que lo haya hecho él.", translation: "It's impossible that he did it.", requiresVocab: ["posible", "lo", "hacer"], requiresConcepts: ["c1-compound-subjunctive", "subjunctive-probability"] },
  { text: "¡Ojalá hubiera ganado!", translation: "If only he had won!", requiresVocab: [], requiresConcepts: ["c1-compound-subjunctive"] },

  // c1-subjunctive-future-value
  { text: "Necesitan alguien que hable español.", translation: "They need someone who speaks Spanish.", requiresVocab: ["hablar"], requiresConcepts: ["c1-subjunctive-future-value"] },
  { text: "Compra todo el pan que necesites.", translation: "Buy all the bread you need.", requiresVocab: ["todo", "el pan"], requiresConcepts: ["c1-subjunctive-future-value", "indefinite-determiners"] },
  { text: "Ven cuando quieras.", translation: "Come whenever you want.", requiresVocab: ["querer"], requiresConcepts: ["c1-subjunctive-future-value", "time-clauses"] },

  // c1-pronoun-values
  { text: "Nosotros no tenemos móvil.", translation: "WE don't have a phone.", requiresVocab: ["tener", "no"], requiresConcepts: ["c1-pronoun-values"] },
  { text: "Lo hizo él mismo.", translation: "He did it himself.", requiresVocab: ["lo", "hacer"], requiresConcepts: ["c1-pronoun-values"] },
  { text: "No quiero hablar de ello.", translation: "I don't want to talk about it.", requiresVocab: ["hablar", "no"], requiresConcepts: ["c1-pronoun-values"] },

  // c1-object-pronouns-values
  { text: "Esa señora nos está mirando.", translation: "That lady is watching us.", requiresVocab: ["nos", "estar"], requiresConcepts: ["c1-object-pronouns-values"] },
  { text: "Me han regalado unas entradas.", translation: "They've given me some tickets.", requiresVocab: ["me", "haber"], requiresConcepts: ["c1-object-pronouns-values", "present-perfect"] },
  { text: "¿Os caen bien mis amigos?", translation: "Do you like my friends?", requiresVocab: ["caer bien", "mi"], requiresConcepts: ["c1-object-pronouns-values"] },

  // c1-reflexive-values
  { text: "Se han hecho un chalé en la sierra.", translation: "They've had a chalet built in the mountains.", requiresVocab: [], requiresConcepts: ["c1-reflexive-values"] },
  { text: "Se me olvidó el libro.", translation: "I forgot the book.", requiresVocab: ["el libro"], requiresConcepts: ["c1-reflexive-values"] },
  { text: "Lo hizo para sí.", translation: "He did it for himself.", requiresVocab: ["lo", "hacer", "para"], requiresConcepts: ["c1-reflexive-values", "por-vs-para"] },

  // c1-se-constructions
  { text: "Cada vez se trabaja más.", translation: "People work more and more.", requiresVocab: ["trabajar", "más"], requiresConcepts: ["c1-se-constructions"] },
  { text: "Se esperaba que lloviera.", translation: "It was expected that it would rain.", requiresVocab: [], requiresConcepts: ["c1-se-constructions", "imperfect-subjunctive"] },
  { text: "Se necesitan extras.", translation: "Extras are needed.", requiresVocab: [], requiresConcepts: ["c1-se-constructions"] },

  // c1-relative-clauses
  { text: "¿Habéis visto los documentos que estaban en mi mesa?", translation: "Have you seen the documents that were on my desk?", requiresVocab: ["mi", "ver"], requiresConcepts: ["c1-relative-clauses", "present-perfect"] },
  { text: "Tengo un amigo cuyo padre es fotógrafo.", translation: "I have a friend whose father is a photographer.", requiresVocab: ["cuyo"], requiresConcepts: ["c1-relative-clauses"] },
  { text: "La chica con la que trabajo es de California.", translation: "The girl I work with is from California.", requiresVocab: ["trabajar"], requiresConcepts: ["c1-relative-clauses"] },

  // c1-interrogatives-values
  { text: "¿Quién ha llamado?", translation: "Who called?", requiresVocab: ["quién", "haber"], requiresConcepts: ["c1-interrogatives-values", "present-perfect"] },
  { text: "¿Por qué no llamamos a Lola?", translation: "Why don't we call Lola?", requiresVocab: ["porque"], requiresConcepts: ["c1-interrogatives-values"] },
  { text: "¿Qué demonios haces aquí?", translation: "What the devil are you doing here?", requiresVocab: ["hacer", "aquí"], requiresConcepts: ["c1-interrogatives-values"] },

  // c1-exclamatives
  { text: "¡Quién iba a pensar eso!", translation: "Who'd have thought it!", requiresVocab: ["pensar"], requiresConcepts: ["c1-exclamatives"] },
  { text: "¡Qué de niños!", translation: "What a lot of children!", requiresVocab: [], requiresConcepts: ["c1-exclamatives"] },
  { text: "¡Vaya casa!", translation: "What a house!", requiresVocab: ["la casa"], requiresConcepts: ["c1-exclamatives"] },

  // c1-mente-adverbs
  { text: "Me lo dijo claramente.", translation: "He told me clearly.", requiresVocab: ["lo", "decir"], requiresConcepts: ["c1-mente-adverbs", "combined-object-pronouns"] },
  { text: "Están locamente enamorados.", translation: "They're madly in love.", requiresVocab: [], requiresConcepts: ["c1-mente-adverbs"] },
  { text: "Habla lenta y claramente.", translation: "He speaks slowly and clearly.", requiresVocab: ["hablar"], requiresConcepts: ["c1-mente-adverbs"] },

  // c1-imperative-values
  { text: "Pensemos, no nos precipitemos.", translation: "Let's think, let's not rush.", requiresVocab: [], requiresConcepts: ["c1-imperative-values"] },
  { text: "Mira, creo que tienes razón.", translation: "Look, I think you're right.", requiresVocab: ["creer", "tener", "la verdad"], requiresConcepts: ["c1-imperative-values", "c1-opinion-moods"] },
  { text: "¡Venga, vamos!", translation: "Come on, let's go!", requiresVocab: ["ir"], requiresConcepts: ["c1-imperative-values"] },

  // c1-infinitive-compound
  { text: "Es peor no querer que no saber.", translation: "Not wanting is worse than not knowing.", requiresVocab: ["querer", "saber", "no"], requiresConcepts: ["c1-infinitive-compound"] },
  { text: "No haber estudiado fue un error.", translation: "Not having studied was a mistake.", requiresVocab: ["estudiar"], requiresConcepts: ["c1-infinitive-compound"] },
  { text: "Ser feliz es mi sueño.", translation: "Being happy is my dream.", requiresVocab: ["mi", "feliz"], requiresConcepts: ["c1-infinitive-compound", "possessives"] },

  // c1-infinitive-constructions
  { text: "Nos complace invitarlos.", translation: "We are pleased to invite you.", requiresVocab: ["nos"], requiresConcepts: ["c1-infinitive-constructions"] },
  { text: "Merecieron ganar.", translation: "They deserved to win.", requiresVocab: [], requiresConcepts: ["c1-infinitive-constructions"] },
  { text: "Creo tener razón.", translation: "I think I'm right.", requiresVocab: ["creer", "la verdad"], requiresConcepts: ["c1-infinitive-constructions"] },

  // c1-infinitive-prepositions
  { text: "Lo he hecho sin querer.", translation: "I did it without meaning to.", requiresVocab: ["lo", "hacer", "querer", "no"], requiresConcepts: ["c1-infinitive-prepositions"] },
  { text: "Se niega a obedecer.", translation: "He refuses to obey.", requiresVocab: [], requiresConcepts: ["c1-infinitive-prepositions"] },
  { text: "Se puso a trabajar.", translation: "He got down to work.", requiresVocab: ["poner", "trabajar"], requiresConcepts: ["c1-infinitive-prepositions"] },

  // c1-participle-values
  { text: "La casa fue destruida.", translation: "The house was destroyed.", requiresVocab: ["la casa"], requiresConcepts: ["c1-participle-values"] },
  { text: "Llega agotada.", translation: "She arrives exhausted.", requiresVocab: [], requiresConcepts: ["c1-participle-values"] },
  { text: "¡Siempre cansado!", translation: "Always tired!", requiresVocab: ["siempre", "cansado"], requiresConcepts: ["c1-participle-values"] },

  // c1-gerund-values
  { text: "¿Qué haces? —Estudiando.", translation: "What are you doing? —Studying.", requiresVocab: ["qué", "estudiar"], requiresConcepts: ["c1-gerund-values", "interrogatives"] },
  { text: "He estado limpiando.", translation: "I've been cleaning.", requiresVocab: ["haber", "estar"], requiresConcepts: ["c1-gerund-values", "present-perfect"] },
  { text: "Iba conduciendo.", translation: "He was driving along.", requiresVocab: [], requiresConcepts: ["c1-gerund-values"] },

  // c1-relatives-advanced
  { text: "Un prestidigitador es una persona que hace trucos.", translation: "A magician is a person who does tricks.", requiresVocab: [], requiresConcepts: ["c1-relatives-advanced"] },
  { text: "Hago lo que quiero.", translation: "I do what I want.", requiresVocab: ["hacer", "querer"], requiresConcepts: ["c1-relatives-advanced"] },
  { text: "Compro la fruta que está buena.", translation: "I buy the fruit that looks good.", requiresVocab: ["la fruta", "estar", "bueno"], requiresConcepts: ["c1-relatives-advanced"] },

  // c1-time-clauses
  { text: "Voy al gimnasio antes de desayunar.", translation: "I go to the gym before breakfast.", requiresVocab: ["ir"], requiresConcepts: ["c1-time-clauses"] },
  { text: "Te lo digo antes de que me lo preguntes.", translation: "I'm telling you before you ask.", requiresVocab: ["decir", "lo"], requiresConcepts: ["c1-time-clauses", "combined-object-pronouns"] },
  { text: "En cuanto llegue, comemos.", translation: "As soon as I arrive, we'll eat.", requiresVocab: ["llegar", "comer"], requiresConcepts: ["c1-time-clauses"] },

  // c1-place-manner-clauses
  { text: "Puedes sentarte donde quieras.", translation: "You can sit wherever you like.", requiresVocab: ["dónde", "querer"], requiresConcepts: ["c1-place-manner-clauses"] },
  { text: "De donde hemos dejado el coche.", translation: "From where we left the car.", requiresVocab: ["el coche"], requiresConcepts: ["c1-place-manner-clauses", "present-perfect"] },
  { text: "Cocina como cocinaba su madre.", translation: "She cooks the way her mother used to.", requiresVocab: ["como"], requiresConcepts: ["c1-place-manner-clauses"] },

  // c1-cause-clauses
  { text: "No salimos porque hace frío.", translation: "We're not going out because it's cold.", requiresVocab: ["salir", "porque", "frío", "no"], requiresConcepts: ["c1-cause-clauses"] },
  { text: "Es que no me gusta.", translation: "It's just that I don't like it.", requiresVocab: ["gustar", "no"], requiresConcepts: ["c1-cause-clauses", "gustar-verbs"] },
  { text: "No tienen problemas gracias a que trabajan.", translation: "They have no problems thanks to their working.", requiresVocab: ["trabajar", "no"], requiresConcepts: ["c1-cause-clauses"] },

  // c1-consequence-clauses
  { text: "No tengo coche, así que voy en autobús.", translation: "I don't have a car, so I go by bus.", requiresVocab: ["tener", "no", "ir", "el autobús", "así que"], requiresConcepts: ["c1-consequence-clauses"] },
  { text: "Perdió el trabajo; de ahí que regresara.", translation: "He lost his job, hence he returned.", requiresVocab: ["perder", "el trabajo"], requiresConcepts: ["c1-consequence-clauses"] },
  { text: "Había tanta gente que no pudimos entrar.", translation: "There were so many people that we couldn't get in.", requiresVocab: ["hay", "tanto", "la gente"], requiresConcepts: ["c1-consequence-clauses", "quantity-words"] },

  // c1-purpose-clauses
  { text: "Vengo a comprarme un libro.", translation: "I've come to buy a book.", requiresVocab: ["venir", "el libro"], requiresConcepts: ["c1-purpose-clauses", "combined-object-pronouns"] },
  { text: "Estudio con la intención de viajar.", translation: "I study with the intention of traveling.", requiresVocab: ["estudiar"], requiresConcepts: ["c1-purpose-clauses"] },
  { text: "Trabajo para que estudien mis hijos.", translation: "I work so that my children study.", requiresVocab: ["trabajar", "para"], requiresConcepts: ["c1-purpose-clauses", "por-vs-para"] },

  // c1-conditionals
  { text: "Si nieva, habrá mucha agua.", translation: "If it snows, there'll be a lot of water.", requiresVocab: ["si"], requiresConcepts: ["c1-conditionals"] },
  { text: "Si tuviera dinero, te invitaría.", translation: "If I had money, I'd invite you.", requiresVocab: ["tener", "si"], requiresConcepts: ["c1-conditionals", "conditionals-unreal"] },
  { text: "Si hubieras trabajado antes, ahora no tendrías problemas.", translation: "If you had worked earlier, you wouldn't have problems now.", requiresVocab: ["trabajar", "si", "ahora"], requiresConcepts: ["c1-conditionals", "conditionals-unreal"] },

  // c1-concession-clauses
  { text: "Aunque no están de acuerdo, son buenos amigos.", translation: "Although they don't agree, they're good friends.", requiresVocab: ["aunque", "no"], requiresConcepts: ["c1-concession-clauses"] },
  { text: "A pesar del frío, salimos.", translation: "Despite the cold, we went out.", requiresVocab: ["frío", "salir"], requiresConcepts: ["c1-concession-clauses"] },
  { text: "Digas lo que digas, no cambio.", translation: "Say what you will, I'm not changing.", requiresVocab: ["decir", "lo", "no"], requiresConcepts: ["c1-concession-clauses"] },

  // c1-comparative-clauses
  { text: "Es más guapo que inteligente.", translation: "He's more handsome than smart.", requiresVocab: ["más", "que"], requiresConcepts: ["c1-comparative-clauses"] },
  { text: "Gano menos de lo que creía.", translation: "I earn less than I thought.", requiresVocab: ["trabajar", "menos"], requiresConcepts: ["c1-comparative-clauses"] },
  { text: "Hay menos gente de lo que pensaba.", translation: "There are fewer people than I thought.", requiresVocab: ["hay", "la gente"], requiresConcepts: ["c1-comparative-clauses", "quantity-words"] },

  // c1-reported-speech
  { text: "Dice que llegará tarde.", translation: "He says he'll be late.", requiresVocab: ["decir"], requiresConcepts: ["c1-reported-speech"] },
  { text: "Dijo que llegaría tarde.", translation: "He said he would be late.", requiresVocab: ["decir"], requiresConcepts: ["c1-reported-speech"] },
  { text: "Me preguntó dónde vivía.", translation: "She asked me where I lived.", requiresVocab: ["dónde"], requiresConcepts: ["c1-reported-speech"] },
];
