/**
 * «Inglés para hostelería», nivel A2: 8 lecciones de sala, cada una con su
 * práctica por voz. Fuente única; se sube con scripts/seed-lecciones.mjs.
 * Criterios de nivel (A2): 5 palabras y 3 frases por lección, 10 palabras como
 * máximo en frases y ejemplos, ejemplos siempre traducidos, sin modismos, y un
 * personaje que habla con frases cortas y trae un solo problema sencillo.
 */
export const COURSE_REF = "course-ingles-para-hosteleria";
export const ID_PREFIX = "lesson-hosteleria";

const A2 =
  "LANGUAGE LEVEL: the learner has elementary (A2) English. Say ONE short sentence per turn, 10 words at most, with very common words. Ask one thing at a time. Speak slowly and clearly. No idioms. If there is a silence, or the learner says 'sorry?', say the same thing again with simpler words. Be warm and patient: small mistakes in English are never a problem. ";
const FACE_TO_FACE =
  "This is a FACE-TO-FACE conversation in a restaurant in Spain, not a phone call: never mention phones, calls or hanging up. The learner is your waiter. ";
const PHONE = "This is a phone call to a restaurant in Spain. The learner works there and answers the phone. ";
const REAL =
  "You are a real customer: never mention AI, role-play or characters, and never correct the learner's English. ";

const ARRIVE = "La llegada";
const TABLE = "En la mesa";
const END = "Problemas y cuenta";

export const lessons = [
  // ───────────────────────── 1 ─────────────────────────
  {
    slug: "recibir-a-los-clientes",
    section: ARRIVE,
    order: 1,
    free: true,
    duration: "15 min",
    title: "Recibir a los clientes en inglés | aprendoingles.online",
    h1: "Recibir a los clientes y llevarlos a su mesa",
    metaDescription:
      "Saluda, pregunta si hay reserva y acompaña a la mesa en inglés. Lección de nivel A2 para camareros, con frases cortas y práctica por voz.",
    description: "Saludar, preguntar si tienen reserva y cuántos son, y acompañarlos a la mesa.",
    intro:
      "Los primeros treinta segundos se repiten en cada mesa: saludas, preguntas si hay reserva, preguntas cuántos son y acompañas. Siempre igual. Eso es una ventaja: con tres frases bien aprendidas tienes la llegada resuelta. Sonríe, habla despacio y señala con la mano. El gesto también es inglés.",
    vocabulary: [
      { term: "Booking", definition: "Reserva. En Estados Unidos dicen «reservation». Ejemplo: «Tengo una reserva para las nueve».", example: "I have a booking for nine o'clock." },
      { term: "Inside", definition: "Dentro, en el interior. Ejemplo: «Tenemos una mesa dentro».", example: "We have a table inside." },
      { term: "Outside", definition: "Fuera, en la terraza. Ejemplo: «¿Quieren sentarse fuera?».", example: "Would you like to sit outside?" },
      { term: "Full", definition: "Lleno, completo. Ejemplo: «Lo siento, la terraza está llena».", example: "Sorry, the terrace is full." },
      { term: "Menu", definition: "La carta. Ojo: el «menú del día» es «set menu». Ejemplo: «Aquí tiene la carta».", example: "Here is the menu." },
    ],
    keyPhrases: [
      { phrase: "Good evening. Do you have a booking?", translation: "Buenas noches. ¿Tienen reserva?", context: "«Good evening» es para saludar. «Good night» es para despedirse." },
      { phrase: "A table for how many people?", translation: "¿Una mesa para cuántas personas?", context: "Si te cuesta, basta con «How many people?»." },
      { phrase: "This way, please.", translation: "Por aquí, por favor.", context: "Acompáñalo con la mano y camina delante." },
    ],
    exercise: {
      instruction: "Elige lo que dirías en la puerta del restaurante.",
      questions: [
        { question: "Son las nueve de la noche y entra una pareja. ¿Cómo saludas?", options: ["Good night.", "Good evening.", "Goodbye."], correct: 1 },
        { question: "Completa: Do you have a ___?", options: ["booking", "book", "books"], correct: 0 },
        { question: "La terraza está llena. ¿Qué dices?", options: ["The terrace is fool.", "The terrace is closed for you.", "Sorry, the terrace is full."], correct: 2 },
        { question: "¿Cuál está bien ordenada?", options: ["For how many people a table?", "A table for how many people?", "How many a table for people?"], correct: 1 },
        { question: "Quieres que te sigan hasta la mesa. ¿Qué dices?", options: ["This way, please.", "Go there.", "Come on!"], correct: 0 },
      ],
    },
    practice: {
      key: "hospitality-welcome",
      inPerson: true,
      title: "Recibe a Susan y a su familia",
      brief:
        "Son las nueve de la noche. Susan Walker entra en tu restaurante con su familia. La terraza está llena, pero tienes una mesa libre dentro.",
      mission: "Salúdala y pregunta si tiene reserva, pregunta cuántos son y llévalos a una mesa de dentro.",
      mustUse: ["Good evening. Do you have a booking?", "A table for how many people?", "This way, please."],
      characterName: "Susan Walker",
      characterRole: "Turista británica, cena con su familia",
      voiceId: "pFZP5JQG7iQjIQuC4Bku",
      firstMessage: "Hello! Do you have a table, please?",
      persona: "Susan Walker, 45, a British tourist on holiday in Spain with her husband and her son. Friendly, relaxed and a little hungry.",
      scenario:
        FACE_TO_FACE + REAL +
        "You arrive at the restaurant at nine in the evening. Facts, to be given only when asked: you don't have a booking; you are three people, two adults and one child; you want to sit outside.",
      learnerGoal:
        "The learner must greet you, ask if you have a booking, ask how many people you are, and take you to a table inside because the terrace is full.",
      behaviour:
        A2 +
        "Answer each question with one fact only: 'No, sorry, no booking.' or 'We are three.'\nWhen they know how many you are, ask: 'Can we sit outside, please?'\nIf they say the terrace is full, say: 'No problem. Inside is fine.'\nIf they don't ask how many you are, wait and smile: 'So, is there a table?'\nWhen they show you the table or say 'this way', say: 'Thank you very much!' and end. After three minutes, thank them and end.",
      skillCriteria: [
        "Greets the customer politely.",
        "Asks if there is a booking.",
        "Asks how many people they are.",
        "Says the terrace is full and offers a table inside.",
        "Takes them to the table with a polite phrase.",
      ],
    },
    imageAlt: "Un camarero recibe con una sonrisa a una familia en la puerta de un restaurante y les señala una mesa del interior.",
    imageScene: "Single scene at the entrance of a cosy Spanish restaurant in the evening: a smiling young Spanish waiter in a dark apron welcoming a British woman of 45, her husband and their son, his open hand showing the way to a free table inside; a full terrace behind them",
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    slug: "reserva-por-telefono",
    section: ARRIVE,
    order: 2,
    free: false,
    duration: "15 min",
    title: "Coger una reserva por teléfono en inglés | aprendoingles.online",
    h1: "Coger una reserva por teléfono",
    metaDescription:
      "Coge una reserva por teléfono en inglés: hora, número de personas y nombre deletreado. Lección de nivel A2 para hostelería, con práctica por voz.",
    description: "La hora, cuántos son y el nombre, letra a letra. Y repetirlo todo al final.",
    intro:
      "Por teléfono no hay manos ni sonrisas, así que asusta más. Pero una reserva son cuatro datos: día, hora, personas y nombre. Pregunta uno, apúntalo y pasa al siguiente. Al final, repítelo todo. Si te has equivocado, el cliente te corrige y no pasa nada. Y si no entiendes el nombre, pide que lo deletree: lo hacen también entre ellos.",
    vocabulary: [
      { term: "To book", definition: "Reservar. Ejemplo: «Quiero reservar una mesa».", example: "I want to book a table." },
      { term: "Tonight", definition: "Esta noche. Ejemplo: «¿Es para esta noche?».", example: "Is it for tonight?" },
      { term: "Half past eight", definition: "Las ocho y media. Primero la media, después la hora. Ejemplo: «Tenemos mesa a las ocho y media».", example: "We have a table at half past eight." },
      { term: "To spell", definition: "Deletrear. Ejemplo: «¿Puede deletrearlo, por favor?».", example: "Can you spell that, please?" },
      { term: "Phone number", definition: "Número de teléfono. Se dice cifra a cifra. Ejemplo: «¿Cuál es su número de teléfono?».", example: "What is your phone number?" },
    ],
    keyPhrases: [
      { phrase: "What time would you like?", translation: "¿A qué hora le gustaría?", context: "Más amable que «What time?», y solo son dos palabras más." },
      { phrase: "Can you spell your name, please?", translation: "¿Puede deletrear su nombre, por favor?", context: "Pídelo siempre, aunque creas que lo has entendido." },
      { phrase: "So, a table for four at nine.", translation: "Entonces, una mesa para cuatro a las nueve.", context: "Repite los datos: así se corrigen los errores a tiempo." },
    ],
    exercise: {
      instruction: "Elige la mejor opción para coger la reserva.",
      questions: [
        { question: "«Half past eight» son...", options: ["las ocho y media", "las siete y media", "las ocho menos cuarto"], correct: 0 },
        { question: "Completa: What time ___ you like?", options: ["do", "are", "would"], correct: 2 },
        { question: "No entiendes el apellido. ¿Qué dices?", options: ["Your name is difficult.", "Can you spell your name, please?", "Speak Spanish, please."], correct: 1 },
        { question: "A las ocho no queda mesa, pero a las nueve sí. ¿Qué dices?", options: ["Eight is full. We have a table at nine.", "No tables. Goodbye.", "Eight is OK."], correct: 0 },
        { question: "¿Cuál es la mejor forma de terminar?", options: ["OK, bye.", "Good night, table.", "So, a table for four at nine. See you tonight!"], correct: 2 },
      ],
    },
    practice: {
      key: "hospitality-phone-booking",
      title: "Coge la reserva de Peter",
      brief:
        "Suena el teléfono del restaurante. Es Peter Hughes, que quiere cenar esta noche. A las ocho lo tienes todo lleno; a las nueve te quedan mesas.",
      mission: "Pregunta cuántos son y a qué hora, ofrécele las nueve, apunta su nombre y repite la reserva.",
      mustUse: ["What time would you like?", "Can you spell your name, please?", "So, a table for four at nine."],
      characterName: "Peter Hughes",
      characterRole: "Cliente británico que llama para reservar",
      voiceId: "JBFqnCBsd6RMkjVDRZzb",
      firstMessage: "Hello! Can I book a table for tonight?",
      persona: "Peter Hughes, 52, a polite British man on holiday in Spain. Calm and easy to talk to.",
      scenario:
        PHONE + REAL +
        "You want to have dinner there tonight. Facts, to be given only when asked: you are four people; you want a table at eight o'clock; your surname is Hughes, spelled H, U, G, H, E, S; if they ask for your phone number, it is six, one, two, three, four, five, six, seven, eight.",
      learnerGoal:
        "The learner must ask how many people and what time, say that eight o'clock is full and offer nine, ask for your name and its spelling, and repeat the booking.",
      behaviour:
        A2 +
        "Give one fact per answer. Say letters and numbers slowly, one by one.\nThe only problem: eight o'clock is full. When they offer nine, say: 'Nine is fine, thank you.'\nIf they say it is full but offer nothing, ask: 'Do you have another time?'\nIf they repeat a wrong number, time or letter, correct it kindly: 'No, sorry. Four people.'\nWhen they repeat the booking correctly, say: 'Perfect. See you tonight!' and end the call. After three minutes, say thank you and end.",
      skillCriteria: [
        "Asks what time and how many people.",
        "Says that eight o'clock is full and offers nine.",
        "Asks for the name and how to spell it.",
        "Repeats the complete booking: people, time and name.",
      ],
    },
    imageAlt: "Una camarera apunta una reserva al teléfono en la barra mientras un cliente llama desde su apartamento de vacaciones.",
    imageScene: "Split scene with a thin golden diagonal divider, linked by a dotted golden sound-wave line. Left side: a Spanish waitress at a restaurant bar holding a phone and writing in a booking notebook with blank pages. Right side: a polite British man of 52 calling from a sunny holiday balcony",
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    slug: "pedir-las-bebidas",
    section: TABLE,
    order: 3,
    free: false,
    duration: "15 min",
    title: "Tomar nota de las bebidas en inglés | aprendoingles.online",
    h1: "Tomar nota de las bebidas",
    metaDescription:
      "Pregunta qué quieren beber, ofrece agua con o sin gas y repite el pedido en inglés. Lección de nivel A2 para camareros, con práctica por voz.",
    description: "Qué quieren beber, agua con gas o sin gas y qué decir cuando algo no queda.",
    intro:
      "Las bebidas son el mejor sitio para coger confianza: palabras cortas, siempre las mismas, y muchas ya las conoces. El truco está en ofrecer dos opciones: «still or sparkling?», «glass or bottle?». El cliente solo tiene que elegir, y tú sabes qué respuesta va a llegar. Al final repites el pedido y a la barra.",
    vocabulary: [
      { term: "Still water", definition: "Agua sin gas. Ejemplo: «Una botella de agua sin gas, por favor».", example: "One bottle of still water, please." },
      { term: "Sparkling water", definition: "Agua con gas. Ejemplo: «El agua con gas está muy fría».", example: "The sparkling water is very cold." },
      { term: "Glass", definition: "Vaso o copa. Ejemplo: «¿Una copa o una botella de vino?».", example: "A glass or a bottle of wine?" },
      { term: "Ice", definition: "Hielo. Se pronuncia «ais». Ejemplo: «¿Con hielo y limón?».", example: "With ice and lemon?" },
      { term: "Anything else?", definition: "¿Algo más? Ejemplo: «Una cerveza. ¿Algo más?».", example: "One beer. Anything else?" },
    ],
    keyPhrases: [
      { phrase: "What would you like to drink?", translation: "¿Qué les gustaría beber?", context: "La frase que más vas a usar. «What do you want?» suena brusco." },
      { phrase: "Sorry, we don't have orange juice today.", translation: "Lo siento, hoy no tenemos zumo de naranja.", context: "Después ofrece otra cosa: «We have apple juice»." },
      { phrase: "So, one water, one beer and one apple juice.", translation: "Entonces, un agua, una cerveza y un zumo de manzana.", context: "Repite el pedido antes de irte de la mesa." },
    ],
    exercise: {
      instruction: "Elige lo que dirías al tomar nota de las bebidas.",
      questions: [
        { question: "¿Qué pregunta es más amable?", options: ["What do you want?", "Drink?", "What would you like to drink?"], correct: 2 },
        { question: "El cliente quiere agua con gas. ¿Qué te pide?", options: ["Still water.", "Sparkling water.", "Hot water."], correct: 1 },
        { question: "Completa: With ___ and lemon?", options: ["ice", "eyes", "eight"], correct: 0 },
        { question: "No queda zumo de naranja. ¿Qué dices?", options: ["Orange juice is no.", "Sorry, we don't have orange juice today. We have apple juice.", "You can't drink juice."], correct: 1 },
        { question: "«Anything else?» quiere decir...", options: ["¿Algo más?", "¿Está todo bien?", "¿Alguien más?"], correct: 0 },
      ],
    },
    practice: {
      key: "hospitality-drinks",
      inPerson: true,
      title: "Toma nota de las bebidas de Karen",
      brief:
        "Karen Mills y su marido acaban de sentarse. Hoy no te queda zumo de naranja, pero sí de manzana. Te acercas a la mesa.",
      mission: "Pregunta qué quieren beber, ofrece otra cosa en lugar del zumo de naranja y repite el pedido.",
      mustUse: ["What would you like to drink?", "Sorry, we don't have orange juice today.", "So, one water, one beer and one apple juice."],
      characterName: "Karen Mills",
      characterRole: "Turista estadounidense, cena con su marido",
      voiceId: "XrExE9yKIg1WjnnlVkGX",
      firstMessage: "Hi! Can we order some drinks?",
      persona: "Karen Mills, 50, an American tourist having dinner with her husband. Cheerful and patient. She orders for both.",
      scenario:
        FACE_TO_FACE + REAL +
        "You have just sat down with your husband. You order the drinks for both, one by one: first a bottle of water, then a small beer for your husband, then an orange juice for you. If they ask, the water is sparkling.",
      learnerGoal:
        "The learner must ask what you want to drink, ask what kind of water, say there is no orange juice and offer apple juice, and repeat the order.",
      behaviour:
        A2 +
        "Order only one drink per turn. For the water, say just: 'A bottle of water, please.' and wait for the question.\nIf they don't ask, say: 'Do you have sparkling water?'\nThe only problem: there is no orange juice. When they offer apple juice, say: 'Apple juice is great, thanks.'\nIf they say no but offer nothing, ask: 'What juice do you have?'\nIf they repeat the order with a mistake, correct it kindly.\nWhen the order is correct, say: 'Yes, that's all. Thank you!' and end. After three minutes, thank them and end.",
      skillCriteria: [
        "Asks politely what they would like to drink.",
        "Asks if the water is still or sparkling.",
        "Says there is no orange juice and offers another drink.",
        "Repeats the complete order.",
      ],
    },
    imageAlt: "Una camarera toma nota de las bebidas de una pareja en una mesa con una jarra de agua y dos copas.",
    imageScene: "Single scene in a warm Spanish restaurant: a Spanish waitress with a small blank notepad taking a drinks order; an American woman of 50 smiling and pointing at her glass, her husband beside her; water bottle, glasses and lemon on the table",
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    slug: "tomar-la-comanda",
    section: TABLE,
    order: 4,
    free: false,
    duration: "15 min",
    title: "Tomar la comanda en inglés | aprendoingles.online",
    h1: "Tomar la comanda sin equivocarte",
    metaDescription:
      "Entrantes, segundos y el punto de la carne en inglés: toma la comanda y repítela sin errores. Lección de nivel A2, con práctica por voz.",
    description: "Entrante, segundo y el punto de la carne. Y repetirlo todo antes de ir a cocina.",
    intro:
      "Una comanda equivocada cuesta un plato, un rato de cocina y una disculpa. Por eso la regla es la misma que en las bebidas: preguntar poco a poco y repetir al final. Si el cliente habla rápido, no asientas por educación. Di «sorry, one moment» y apunta. Nadie se enfada con quien apunta bien.",
    vocabulary: [
      { term: "Starter", definition: "Entrante, primer plato. En Estados Unidos, «appetizer». Ejemplo: «La ensalada es un entrante».", example: "The salad is a starter." },
      { term: "Main course", definition: "Plato principal, el segundo. Ejemplo: «¿Y de segundo?».", example: "And for your main course?" },
      { term: "To share", definition: "Compartir. Ejemplo: «¿Es para compartir?».", example: "Is it to share?" },
      { term: "Medium", definition: "Al punto. «Rare» es poco hecho y «well done», muy hecho. Ejemplo: «Un filete al punto, por favor».", example: "One steak, medium, please." },
      { term: "Chicken", definition: "Pollo. No lo confundas con «kitchen», que es la cocina. Ejemplo: «El pollo lleva patatas».", example: "The chicken comes with potatoes." },
    ],
    keyPhrases: [
      { phrase: "Are you ready to order?", translation: "¿Ya saben lo que van a pedir?", context: "Si dicen «not yet», contesta «No problem» y vuelve luego." },
      { phrase: "How would you like your steak?", translation: "¿Cómo quiere el filete?", context: "Espera una de estas: «rare», «medium» o «well done»." },
      { phrase: "So, one steak, medium, and one chicken.", translation: "Entonces, un filete al punto y un pollo.", context: "Repite plato a plato, mirando la libreta." },
    ],
    exercise: {
      instruction: "Elige la mejor opción para tomar la comanda.",
      questions: [
        { question: "El cliente quiere la carne muy hecha. ¿Qué te dice?", options: ["Rare.", "Medium.", "Well done."], correct: 2 },
        { question: "Completa: Are you ___ to order?", options: ["ready", "really", "red"], correct: 0 },
        { question: "Quieres saber qué toman de segundo. ¿Qué dices?", options: ["The second is what?", "And for your main course?", "Number two, please?"], correct: 1 },
        { question: "«Chicken» y «kitchen» son...", options: ["lo mismo", "pollo y cocina", "cocina y pollo"], correct: 1 },
        { question: "El cliente habla muy rápido. ¿Qué haces?", options: ["Digo «Sorry, one moment» y apunto.", "Digo «yes, yes» y me voy.", "Digo «You speak bad»."], correct: 0 },
      ],
    },
    practice: {
      key: "hospitality-food-order",
      inPerson: true,
      title: "Toma la comanda de Robert",
      brief:
        "Robert Allen y su mujer han leído la carta. El pescado se ha acabado, pero te queda pollo. Vas a la mesa a tomar nota.",
      mission: "Toma nota del entrante y de los segundos, ofrece pollo en lugar de pescado y repite la comanda.",
      mustUse: ["Are you ready to order?", "How would you like your steak?", "So, one steak, medium, and one chicken."],
      characterName: "Robert Allen",
      characterRole: "Cliente estadounidense, cena con su mujer",
      voiceId: "pqHfZKP75CvOlQylNhV4",
      firstMessage: "Hello! We are ready, I think.",
      persona: "Robert Allen, 66, a retired American on holiday with his wife. Slow, kind and polite. He orders for both.",
      scenario:
        FACE_TO_FACE + REAL +
        "You have read the menu. You order one thing at a time: first a tomato salad to share, then a steak for you, then the fish for your wife. If they ask, you like your steak medium.",
      learnerGoal:
        "The learner must take the order for the starter and the main courses, ask how you like the steak, say there is no fish and offer chicken, and repeat the order.",
      behaviour:
        A2 +
        "Order one dish per turn. For the steak, say only: 'A steak for me, please.' and wait for the question.\nThe only problem: there is no fish. When they offer chicken, say: 'Chicken is fine for my wife.'\nIf they say no but offer nothing, ask: 'What else do you have?'\nIf they repeat the order with a mistake, correct it kindly: 'Sorry, one salad, not two.'\nWhen the order is correct, say: 'That's right. Thank you!' and end. After three minutes, thank them and end.",
      skillCriteria: [
        "Asks if they are ready or what they would like, politely.",
        "Asks how the customer wants the steak.",
        "Says there is no fish and offers chicken.",
        "Repeats the complete order: salad, steak and chicken.",
      ],
    },
    imageAlt: "Un camarero apunta la comanda de una pareja mayor que mira la carta en una mesa junto a la ventana.",
    imageScene: "Single scene by a restaurant window at dusk: a Spanish waiter in his thirties writing an order in a small notepad; a kind retired American man of 66 holding an open menu with blank pages, his wife smiling next to him",
  },

  // ───────────────────────── 5 ─────────────────────────
  {
    slug: "explicar-un-plato",
    section: TABLE,
    order: 5,
    free: false,
    duration: "15 min",
    title: "Explicar y recomendar un plato en inglés | aprendoingles.online",
    h1: "Explicar un plato y recomendar otro",
    metaDescription:
      "Explica en inglés qué es un gazpacho y recomienda un plato con frases sencillas. Lección de nivel A2 para hostelería, con práctica por voz.",
    description: "Qué es, qué lleva y qué recomiendas, con frases de seis palabras.",
    intro:
      "«What is gazpacho?» Te lo van a preguntar mil veces. No busques la traducción perfecta: no existe. Usa siempre el mismo molde: qué es, y qué lleva. «It's a cold soup with tomatoes». Listo, ya lo ven. Prepara esa frase para los cinco platos que más se piden en tu local y tendrás media carta explicada.",
    vocabulary: [
      { term: "Grilled", definition: "A la plancha o a la parrilla. Ejemplo: «El pescado es a la plancha».", example: "The fish is grilled." },
      { term: "Fried", definition: "Frito. Ejemplo: «Las patatas son fritas».", example: "The potatoes are fried." },
      { term: "Ham", definition: "Jamón. Ejemplo: «Las croquetas llevan jamón».", example: "The croquettes have ham." },
      { term: "Vegetables", definition: "Verduras. La segunda «e» casi no suena: «véchtabols». Ejemplo: «Es arroz con verduras».", example: "It's rice with vegetables." },
      { term: "Spicy", definition: "Picante. «Hot» también se usa, pero puede ser «caliente». Ejemplo: «No es picante».", example: "It isn't spicy." },
    ],
    keyPhrases: [
      { phrase: "It's a cold soup with tomatoes.", translation: "Es una sopa fría con tomate.", context: "El molde: «It's a... with...». Sirve para casi todo." },
      { phrase: "I recommend the rice with vegetables.", translation: "Le recomiendo el arroz con verduras.", context: "«I recommend» y el plato. Sin «you» en medio." },
      { phrase: "It's very popular here.", translation: "Aquí gusta mucho.", context: "Anima a probar sin insistir." },
    ],
    exercise: {
      instruction: "Elige la mejor forma de explicar o recomendar un plato.",
      questions: [
        { question: "Te preguntan: «What is gazpacho?». ¿Qué contestas?", options: ["It's gazpacho.", "It's a cold soup with tomatoes.", "It's hot meat."], correct: 1 },
        { question: "¿Cuál es correcta?", options: ["I recommend you the fish.", "I recommend to the fish.", "I recommend the fish."], correct: 2 },
        { question: "«Grilled fish» es pescado...", options: ["a la plancha", "frito", "crudo"], correct: 0 },
        { question: "Un cliente no come carne. ¿Qué plato NO le recomiendas?", options: ["Rice with vegetables.", "Croquettes with ham.", "Tomato salad."], correct: 1 },
        { question: "Completa: It's rice ___ vegetables.", options: ["of", "at", "with"], correct: 2 },
      ],
    },
    practice: {
      key: "hospitality-explain-dish",
      inPerson: true,
      title: "Ayuda a Adam a elegir",
      brief:
        "Adam Collins está de viaje y cena solo. No conoce la comida española. En tu carta hay gazpacho (sopa fría de tomate), croquetas de jamón, pescado a la plancha y arroz con verduras.",
      mission: "Explica qué es el gazpacho, averigua qué no come y recomiéndale un plato que le vaya bien.",
      mustUse: ["It's a cold soup with tomatoes.", "I recommend the rice with vegetables.", "It's very popular here."],
      characterName: "Adam Collins",
      characterRole: "Viajero estadounidense, cena solo",
      voiceId: "bIHbv24MWmeRgasZH58o",
      firstMessage: "Hi! Can you help me with the menu?",
      persona: "Adam Collins, 27, an American traveller, alone in Spain for the first time. Curious and friendly. He is a vegetarian.",
      scenario:
        FACE_TO_FACE + REAL +
        "You are looking at the menu and you don't know Spanish food. You want to know what gazpacho is, and you want one more dish. You are a vegetarian: you don't eat meat or fish. Say it only when they recommend meat or fish, or when they ask what you like.",
      learnerGoal:
        "The learner must explain what gazpacho is, find out that you don't eat meat or fish, and recommend a dish you can eat, such as the rice with vegetables.",
      behaviour:
        A2 +
        "First ask: 'What is gazpacho?' If the answer is clear, say: 'Nice! One gazpacho, please.'\nThen ask: 'And what do you recommend?'\nThe only problem: you are a vegetarian. If they offer ham, meat or fish, say: 'Sorry, I don't eat meat or fish.'\nIf they recommend the rice, ask: 'Is it spicy?'\nWhen you have a dish you can eat, say: 'Perfect, I want that. Thank you!' and end. After three minutes, choose the salad, thank them and end.",
      skillCriteria: [
        "Explains gazpacho in a simple and correct way.",
        "Finds out, or listens to, what the customer doesn't eat.",
        "Recommends a dish without meat or fish.",
        "Answers the question about the dish clearly.",
      ],
    },
    imageAlt: "Una camarera explica un plato de la carta a un viajero que cena solo, con un cuenco de gazpacho en la mesa.",
    imageScene: "Single scene in a charming Spanish tavern: a Spanish waitress explaining a dish with her hands; an American man of 27, a traveller, with a small backpack on the chair, curious, looking at a bowl of red gazpacho; tomatoes and bread on the table",
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    slug: "alergias-en-el-restaurante",
    section: TABLE,
    order: 6,
    free: false,
    duration: "15 min",
    title: "Alergias en el restaurante, en inglés | aprendoingles.online",
    h1: "Atender a un cliente con alergia",
    metaDescription:
      "Pregunta por las alergias en inglés, di qué lleva un plato y consulta en cocina si no lo sabes. Nivel A2 para hostelería, con práctica por voz.",
    description: "Preguntar por las alergias, decir qué lleva un plato y consultar cuando no lo sabes.",
    intro:
      "Aquí la regla va antes que el inglés: si no lo sabes, no lo digas. Ni «I think so» ni «no problem». Pregunta en cocina y mira la lista de alérgenos del local. Un cliente con alergia no espera un inglés perfecto; espera que te lo tomes en serio. Con tres frases cortas y una lista en la mano lo haces muy bien. Esta lección es de inglés: el protocolo de alérgenos es el de tu restaurante.",
    vocabulary: [
      { term: "Allergic to", definition: "Alérgico a. Siempre con «to». Ejemplo: «Soy alérgica a los frutos secos».", example: "I'm allergic to nuts." },
      { term: "Nuts", definition: "Frutos secos: nueces, almendras, avellanas... Ejemplo: «La tarta lleva frutos secos».", example: "The cake has nuts." },
      { term: "Seafood", definition: "Marisco (a veces incluye el pescado). Ejemplo: «El arroz lleva marisco».", example: "The rice has seafood." },
      { term: "Gluten-free", definition: "Sin gluten. Ejemplo: «Tenemos pan sin gluten».", example: "We have gluten-free bread." },
      { term: "Allergen list", definition: "Lista de alérgenos. Ejemplo: «Aquí tiene la lista de alérgenos».", example: "Here is the allergen list." },
    ],
    keyPhrases: [
      { phrase: "Do you have any allergies?", translation: "¿Tiene alguna alergia?", context: "Pregúntalo siempre antes de ir a cocina." },
      { phrase: "Sorry, this cake has nuts.", translation: "Lo siento, esta tarta lleva frutos secos.", context: "Corto y claro. Cambia «cake» y «nuts» por lo que toque." },
      { phrase: "I'm not sure. I'll ask the kitchen.", translation: "No estoy seguro. Voy a preguntar en cocina.", context: "La frase más importante de la lección." },
    ],
    exercise: {
      instruction: "Elige la respuesta más segura para el cliente.",
      questions: [
        { question: "No sabes si la salsa lleva gluten. ¿Qué dices?", options: ["I think it's OK.", "No problem!", "I'm not sure. I'll ask the kitchen."], correct: 2 },
        { question: "Completa: I'm allergic ___ nuts.", options: ["to", "at", "of"], correct: 0 },
        { question: "Una almendra es...", options: ["seafood", "a nut", "gluten-free"], correct: 1 },
        { question: "¿Cuál está bien ordenada?", options: ["Do you have any allergies?", "You any allergies have?", "Have allergies any you?"], correct: 0 },
        { question: "La tarta lleva almendra y la clienta es alérgica. ¿Qué dices?", options: ["Only a little. It's fine.", "Sorry, this cake has nuts.", "It's very good!"], correct: 1 },
      ],
    },
    practice: {
      key: "hospitality-allergies",
      inPerson: true,
      title: "Helen quiere postre",
      brief:
        "Helen Carter ha terminado de cenar y quiere postre. Antes de salir a la mesa, cocina te ha confirmado dos cosas: la tarta de chocolate lleva almendra y la fruta fresca no lleva frutos secos y se prepara aparte. De lo demás no sabes nada.",
      mission: "Pregunta si tiene alergias, avísala sobre la tarta, ofrécele la fruta y, si no sabes algo, di que preguntas en cocina.",
      mustUse: ["Do you have any allergies?", "Sorry, this cake has nuts.", "I'm not sure. I'll ask the kitchen."],
      characterName: "Helen Carter",
      characterRole: "Clienta británica, alérgica a los frutos secos",
      voiceId: "Xb7hH8MSUJpSbSDYk0k2",
      firstMessage: "Hello! Can I have the chocolate cake, please?",
      persona: "Helen Carter, 38, a British customer. Calm and polite. She has a serious allergy to nuts and always listens carefully.",
      scenario:
        FACE_TO_FACE + REAL +
        "You have finished dinner and want a dessert. You are allergic to nuts. Say it when they ask about allergies; if they don't ask, say it after they accept your order. You also want a coffee, and it comes with a small biscuit.",
      learnerGoal:
        "The learner must ask about allergies, tell you that the chocolate cake has nuts, offer the fresh fruit, and say they will ask the kitchen about the biscuit, because they don't know.",
      behaviour:
        A2 +
        "If they ask about allergies, say: 'Yes, I'm allergic to nuts.'\nIf they accept the cake without asking, say: 'I'm allergic to nuts. Is it OK?'\nWhen they offer fruit, say: 'Fruit is good, thank you.'\nThen the only problem: ask 'And the biscuit with the coffee?' The learner doesn't know. If they say they will ask the kitchen, say: 'Thank you. That's very kind.' and end.\nIf they say it is safe without checking, ask: 'Are you sure?'\nNever accept a dish if they only say 'I think so'. After three minutes, say 'Just a coffee, please.' and end.",
      skillCriteria: [
        "Asks about allergies, or takes the allergy seriously as soon as it is mentioned.",
        "Says clearly that the chocolate cake has nuts.",
        "Offers the fresh fruit as another option.",
        "Doesn't guess about the biscuit: says they will ask the kitchen. Saying it is safe without checking is dangerous and is the main mistake.",
      ],
    },
    imageAlt: "Un camarero muestra una lista a una clienta y señala la cocina, con una tarta de chocolate y un plato de fruta en la barra.",
    imageScene: "Single scene in a restaurant: an attentive Spanish waiter holding a plain blank card and pointing towards the open kitchen where a chef looks up; a calm British woman of 38 at the table listening carefully; on a counter, a chocolate cake with almonds and a separate plate of fresh fruit",
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    slug: "resolver-un-problema",
    section: END,
    order: 7,
    free: false,
    duration: "15 min",
    title: "Resolver un problema en la mesa, en inglés | aprendoingles.online",
    h1: "La sopa está fría: resolver un problema en la mesa",
    metaDescription:
      "Pide perdón, cambia el plato y comprueba que todo está bien, en inglés sencillo. Lección de nivel A2 para camareros, con práctica por voz.",
    description: "Pedir perdón, decir qué vas a hacer y volver a preguntar.",
    intro:
      "Un cliente con la sopa fría no quiere una explicación. Quiere una sopa caliente. Así que tres pasos, y en este orden: perdón, solución y tiempo. «I'm very sorry. I'll change it. Five minutes». No hace falta contar qué ha pasado en cocina. Y cuando vuelvas con el plato, pregunta si ahora está bien. Ese último paso es el que se recuerda.",
    vocabulary: [
      { term: "Cold", definition: "Frío. Ejemplo: «La sopa está fría».", example: "The soup is cold." },
      { term: "Wrong", definition: "Equivocado. La «w» no suena. Ejemplo: «Este es el plato equivocado».", example: "This is the wrong dish." },
      { term: "To change", definition: "Cambiar. Ejemplo: «¿Puede cambiarlo, por favor?».", example: "Can you change it, please?" },
      { term: "Right now", definition: "Ahora mismo. Ejemplo: «Voy a la cocina ahora mismo».", example: "I'm going to the kitchen right now." },
      { term: "Minute", definition: "Minuto. Se pronuncia «mínit». Ejemplo: «Son solo cinco minutos».", example: "It's only five minutes." },
    ],
    keyPhrases: [
      { phrase: "I'm very sorry about that.", translation: "Lo siento mucho.", context: "Lo primero, siempre. Antes de cualquier explicación." },
      { phrase: "I'll change it right now.", translation: "Se lo cambio ahora mismo.", context: "«I'll» sirve para lo que decides en ese momento." },
      { phrase: "Is everything OK now?", translation: "¿Está todo bien ahora?", context: "Dilo al volver con el plato, mirando al cliente." },
    ],
    exercise: {
      instruction: "Elige la mejor respuesta ante un problema.",
      questions: [
        { question: "Un cliente dice: «My soup is cold». ¿Qué dices primero?", options: ["I'm very sorry about that.", "It's not cold.", "The kitchen is slow."], correct: 0 },
        { question: "Completa: I'll ___ it right now.", options: ["changed", "changing", "change"], correct: 2 },
        { question: "«This is the wrong dish» quiere decir que...", options: ["el plato está malo", "no es el plato que pidió", "el plato está roto"], correct: 1 },
        { question: "Te pregunta: «How long?». ¿Qué contestas?", options: ["Two metres.", "Yes, long.", "Five minutes."], correct: 2 },
        { question: "Vuelves con la sopa caliente. ¿Qué preguntas?", options: ["Is everything OK now?", "Are you happy, yes or no?", "Another problem?"], correct: 0 },
      ],
    },
    practice: {
      key: "hospitality-problem",
      inPerson: true,
      title: "La sopa de David está fría",
      brief:
        "David Moore te hace un gesto desde su mesa. Hace diez minutos que le llevaste una sopa y casi no la ha tocado. Cocina puede sacar otra en cinco minutos.",
      mission: "Pide perdón, dile qué vas a hacer y cuánto tarda, y comprueba que al final está todo bien.",
      mustUse: ["I'm very sorry about that.", "I'll change it right now.", "Is everything OK now?"],
      characterName: "David Moore",
      characterRole: "Cliente británico con la sopa fría",
      voiceId: "onwK4e9ZLuTAKqWW03F9",
      firstMessage: "Excuse me. My soup is cold.",
      persona: "David Moore, 48, a British customer. Tired after a long day, but polite. He relaxes quickly when someone helps him.",
      scenario:
        FACE_TO_FACE + REAL +
        "Your soup is cold and you are hungry. You want a hot soup. You don't want your money back. When the learner says 'here you are', 'here is your soup' or something similar, imagine that the hot soup is now on your table.",
      learnerGoal:
        "The learner must say sorry, offer to change the soup, say how long it takes (five minutes), bring it back and check that everything is OK.",
      behaviour:
        A2 +
        "You are a little serious at first, never rude.\nIf they say sorry and offer to change it, ask: 'How long, please?'\nIf they only say sorry, ask: 'Can you change it, please?'\nIf they say five minutes, say: 'OK, five minutes is fine.' Then wait for them to come back. If they don't, say: 'Is that my soup?'\nWhen the new soup arrives, say: 'Mmm, it's hot now.'\nIf they ask if everything is OK, say: 'Yes, very good. Thank you!' and end. After three minutes, thank them and end.",
      skillCriteria: [
        "Says sorry first, without excuses.",
        "Says what they are going to do: change the soup.",
        "Says how long it takes.",
        "Comes back and checks that everything is OK.",
      ],
    },
    imageAlt: "Una camarera pide disculpas a un cliente y retira un plato de sopa para cambiarlo.",
    imageScene: "Single scene in a restaurant: a Spanish waitress with an apologetic, helpful expression taking away a bowl of soup; a tired but polite British man of 48 at the table with a spoon in his hand; behind them a kitchen with warm steam",
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    slug: "cobrar-la-cuenta",
    section: END,
    order: 8,
    free: false,
    duration: "15 min",
    title: "Cobrar la cuenta en inglés | aprendoingles.online",
    h1: "Cobrar la cuenta y despedirte",
    metaDescription:
      "Lleva la cuenta, cobra con tarjeta o en efectivo y despídete en inglés. Lección de nivel A2 para hostelería, con práctica por voz.",
    description: "La cuenta, tarjeta o efectivo, qué decir si la tarjeta falla y una buena despedida.",
    intro:
      "En muchos países la cuenta llega sola a la mesa. En España se espera a que la pidan, y más de un turista piensa que te has olvidado de él. Si ves que miran alrededor, acércate. Di el total despacio, pregunta cómo pagan y despídete con una sonrisa. La despedida es lo último que se llevan, y lo primero que recuerdan al escribir la reseña.",
    vocabulary: [
      { term: "Bill", definition: "Cuenta. En Estados Unidos dicen «check». Ejemplo: «¿Nos trae la cuenta, por favor?».", example: "Can we have the bill, please?" },
      { term: "Cash", definition: "Efectivo. Ejemplo: «¿Tarjeta o efectivo?».", example: "Card or cash?" },
      { term: "Receipt", definition: "Recibo, tique. La «p» no suena: «risít». Ejemplo: «Aquí tiene su recibo».", example: "Here is your receipt." },
      { term: "Another", definition: "Otro, otra. Ejemplo: «¿Tiene otra tarjeta?».", example: "Do you have another card?" },
      { term: "Forty-six euros", definition: "Cuarenta y seis euros. «Forty» se escribe sin «u». Ejemplo: «Son cuarenta y seis euros».", example: "It's forty-six euros." },
    ],
    keyPhrases: [
      { phrase: "Here is your bill.", translation: "Aquí tiene la cuenta.", context: "Después, el total: «It's forty-six euros»." },
      { phrase: "Would you like to pay by card?", translation: "¿Quiere pagar con tarjeta?", context: "«By card», pero «in cash»." },
      { phrase: "Thank you. Have a nice evening!", translation: "Gracias. ¡Que pasen buena noche!", context: "A mediodía: «Have a nice day!»." },
    ],
    exercise: {
      instruction: "Elige la mejor opción a la hora de cobrar.",
      questions: [
        { question: "Una clienta estadounidense pide «the check». ¿Qué quiere?", options: ["La carta.", "La cuenta.", "El abrigo."], correct: 1 },
        { question: "Completa: Would you like to pay ___ card?", options: ["by", "in", "at"], correct: 0 },
        { question: "La tarjeta no funciona. ¿Qué dices?", options: ["You have no money.", "Your card is bad.", "Sorry, it isn't working. Do you have another card?"], correct: 2 },
        { question: "El total es 46 €. ¿Qué dices?", options: ["It's forty-six euros.", "It's fourteen-six euros.", "It's sixty-four euros."], correct: 0 },
        { question: "Se van después de cenar. ¿Cómo te despides?", options: ["Good evening!", "Have a nice evening!", "Goodbye forever!"], correct: 1 },
      ],
    },
    practice: {
      key: "hospitality-bill",
      inPerson: true,
      title: "Cobra la cena de Linda",
      brief:
        "Linda Parker ha terminado de cenar y quiere pagar. El total es de 46 euros. Su primera tarjeta no va a funcionar.",
      mission: "Llévale la cuenta y di el total, cobra aunque falle la primera tarjeta y despídete.",
      mustUse: ["Here is your bill.", "Would you like to pay by card?", "Thank you. Have a nice evening!"],
      characterName: "Linda Parker",
      characterRole: "Clienta estadounidense que quiere pagar",
      voiceId: "EXAVITQu4vr4xnSDxMaL",
      firstMessage: "Hi! Can I have the check, please?",
      persona: "Linda Parker, 41, an American customer. Happy with the dinner and in no hurry. She is a little embarrassed when her card doesn't work.",
      scenario:
        FACE_TO_FACE + REAL +
        "You have finished dinner and want to pay. You don't know the total. You have two cards and no cash. Your first card doesn't work; the second one works.",
      learnerGoal:
        "The learner must bring the bill, say the total (forty-six euros), ask how you want to pay, solve the problem with the first card, and say goodbye politely.",
      behaviour:
        A2 +
        "If they don't say the total, ask: 'How much is it, please?'\nIf they ask how you want to pay, say: 'By card. Here you are.'\nThe only problem: your first card doesn't work. If they don't mention it, ask: 'Is the card OK?'\nIf they ask for another card, say: 'Yes, try this one, please.'\nIf they ask for cash, say: 'Sorry, I don't have cash.'\nThen say: 'Dinner was very good!' and wait for the goodbye.\nWhen they say goodbye, say: 'Thank you! Good night!' and end. After three minutes, thank them and end.",
      skillCriteria: [
        "Brings the bill and says the total correctly.",
        "Asks how the customer would like to pay.",
        "Solves the card problem politely, asking for another card.",
        "Says thank you and goodbye in a friendly way.",
      ],
    },
    imageAlt: "Un camarero acerca el datáfono a una clienta que sonríe con la tarjeta en la mano al final de la cena.",
    imageScene: "Single scene at the end of a dinner in a Spanish restaurant: a friendly Spanish waiter holding a card reader with a blank screen; an American woman of 41 smiling with a bank card in her hand; an empty dessert plate, a coffee cup and a small tray on the table",
  },
];
