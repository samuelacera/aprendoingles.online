/**
 * «Inglés para fuerzas y cuerpos de seguridad», bloque A2 (lecciones 1-8):
 * atención al ciudadano, sin detenciones ni emergencias. El bloque B1
 * (lecciones 9-16) está en policial-b1.mjs.
 * Criterios de nivel (A2): 5 palabras y 3 frases por lección, 10 palabras como
 * máximo en frases y ejemplos, ejemplos siempre traducidos, sin modismos, y un
 * personaje que habla con frases cortas y trae un solo problema sencillo.
 * Se comprueba con: node scripts/check-policial.mjs policial-a2
 *
 * PENDIENTE: que lo revise un agente con experiencia y buen inglés.
 *
 * Personas, calles, hoteles y horarios son inventados. La lección enseña
 * inglés, no derecho: en caso de duda, manda el procedimiento de cada unidad.
 *
 * Fuentes (consultadas el 31-12-2026):
 * - Trato correcto, auxilio al ciudadano e información sobre las causas y la
 *   finalidad de cada intervención: LO 2/1986, art. 5.2,
 *   https://www.boe.es/buscar/act.php?id=BOE-A-1986-6859
 * - Cuándo se puede pedir la identificación, y deber de informar de las razones
 *   de modo inmediato y comprensible: LO 4/2015, art. 16.1 y 16.2. Personas
 *   extranjeras: deben llevar su documentación, pero pueden demostrar su
 *   identidad por otro medio si no la llevan encima: art. 13,
 *   https://www.boe.es/buscar/act.php?id=BOE-A-2015-3442
 * - Objetos encontrados sin dueño conocido, a disposición del alcalde: Código
 *   Civil, art. 615, https://www.boe.es/buscar/act.php?id=BOE-A-1889-4763
 * - Ruido: los ayuntamientos aprueban las ordenanzas. Ley 37/2003, art. 6,
 *   https://www.boe.es/buscar/act.php?id=BOE-A-2003-20976
 * - La denuncia identifica a quien denuncia: LECrim, art. 265.2,
 *   https://www.boe.es/buscar/act.php?id=BOE-A-1882-6036
 * - Copia de la denuncia, asistencia lingüística gratuita e intérprete al
 *   declarar: Ley 4/2015, arts. 6 y 9,
 *   https://www.boe.es/buscar/act.php?id=BOE-A-2015-4606
 * - SATE (atención a turistas extranjeros, con intérpretes) en algunas zonas
 *   turísticas: folleto de la Policía Nacional,
 *   https://www.policia.es/miscelanea/participacion_ciudadana/consejos_turistas.pdf
 */
export const COURSE_REF = "course-ingles-para-fuerzas-seguridad";
export const ID_PREFIX = "lesson-policial";
export const SECTION = "Nivel A2 · Atención al ciudadano";

const A2 =
  "LANGUAGE LEVEL: the learner has elementary (A2) English. Say ONE short sentence per turn, 10 words at most, with very common words. Ask one thing at a time. Speak slowly and clearly. No idioms. If there is a silence, or the learner says 'sorry?', say the same thing again with simpler words. Be warm and patient: small mistakes in English are never a problem. ";
const FACE_TO_FACE =
  "This is a FACE-TO-FACE conversation in a town in Spain, not a phone call: never mention being on a call or hanging up. The learner is a police officer in uniform, on duty. ";
const REAL =
  "You are a real member of the public: never mention AI, role-play or characters, and never correct the learner's English. You are calm and you cooperate: this is not an emergency and nobody is arrested. ";

export const lessons = [
  // ───────────────────────── 1 ─────────────────────────
  {
    slug: "saludar-y-ofrecer-ayuda",
    order: 1,
    free: true,
    duration: "15 min",
    title: "Saludar y ofrecer ayuda a un turista en inglés | aprendoingles.online",
    h1: "Saludar y ofrecer ayuda a una turista perdida",
    metaDescription:
      "Inglés para policías: saluda, ofrece ayuda y pregunta a un turista adónde quiere ir. Lección de nivel A2, con frases cortas y práctica por voz.",
    description: "Saludar, ofrecer ayuda, preguntar adónde quiere ir y decir que está cerca.",
    intro:
      "Alguien da vueltas en la plaza, mira las calles y te mira a ti. Todavía no ha preguntado nada, pero ya sabes lo que viene. Adelántate: saluda, ofrece ayuda y pregunta adónde quiere ir. Son tres frases y no hace falta más. El uniforme impone un poco, así que la sonrisa y el «good morning» van siempre primero.",
    vocabulary: [
      { term: "Officer", definition: "Agente. Así te van a llamar, seas del cuerpo que seas. Ejemplo: «Disculpe, agente».", example: "Excuse me, officer." },
      { term: "Lost", definition: "Perdido, perdida. Ejemplo: «Creo que me he perdido».", example: "I think I'm lost." },
      { term: "Near", definition: "Cerca. Lo contrario es «far», lejos. Ejemplo: «El museo está muy cerca».", example: "The museum is very near." },
      { term: "Building", definition: "Edificio. Se dice «BÍL-ding»: la «u» no suena. Ejemplo: «Es el edificio amarillo».", example: "It's the yellow building." },
      { term: "To need", definition: "Necesitar. Ejemplo: «¿Necesita ayuda?».", example: "Do you need help?" },
    ],
    keyPhrases: [
      { phrase: "Good morning. Can I help you?", translation: "Buenos días. ¿Puedo ayudarle?", context: "Primero el saludo. «What do you want?» suena brusco aunque sonrías." },
      { phrase: "Where do you want to go?", translation: "¿Adónde quiere ir?", context: "Una sola pregunta. Después, espera la respuesta." },
      { phrase: "It's very near. It's over there.", translation: "Está muy cerca. Está allí.", context: "Dilo mientras señalas con la mano abierta. El gesto hace la mitad del trabajo." },
    ],
    exercise: {
      instruction: "Elige la mejor opción para ayudar a una persona perdida.",
      questions: [
        { question: "Ves a una turista perdida. ¿Cómo empiezas?", options: ["What do you want?", "Good morning. Can I help you?", "Where are you?"], correct: 1 },
        { question: "Completa: Where do you want ___ go?", options: ["to", "for", "at"], correct: 0 },
        { question: "Te dice «I'm lost». ¿Qué le pasa?", options: ["Ha perdido el móvil.", "Llega tarde.", "Se ha perdido."], correct: 2 },
        { question: "¿Cuál está bien escrita?", options: ["Need you help?", "Do you needs help?", "Do you need help?"], correct: 2 },
        { question: "Quieres decir que está allí, y lo señalas. ¿Qué dices?", options: ["It's over there.", "It's far.", "It's here."], correct: 0 },
      ],
    },
    practice: {
      key: "police-a2-offer-help",
      inPerson: true,
      title: "Ayuda a Nora en la plaza",
      brief: "Estás de servicio en la plaza mayor, por la mañana. Una señora con una maleta pequeña mira a todos lados: es Nora Kelly y parece perdida. La oficina de turismo está al otro lado de la plaza, en el edificio amarillo.",
      mission: "Saluda, ofrece ayuda, averigua adónde quiere ir y dile dónde está.",
      mustUse: ["Good morning. Can I help you?", "Where do you want to go?", "It's over there."],
      characterName: "Nora Kelly",
      characterRole: "Turista irlandesa, 68 años",
      voiceId: "MiL1BpyB6cgn4Az2CPc8",
      firstMessage: "Oh, hello, officer.",
      persona: "Nora Kelly, 68, a retired teacher from Ireland. Cheerful and polite. She travels alone and she likes it.",
      scenario:
        FACE_TO_FACE + REAL +
        "You are in the main square with a small suitcase, and you are lost. It is the morning. Facts, to be given only when asked: you want to go to the tourist office; you don't have a map. You don't know where the tourist office is.",
      learnerGoal: "The learner must greet you, offer help, ask where you want to go, say that the tourist office is near, and tell you which building it is.",
      behaviour:
        A2 +
        "If they only greet you, say: 'It's a beautiful square.' Then wait.\nWhen they offer help, say: 'Yes, please. I'm lost.'\nWhen they ask where you want to go, say: 'To the tourist office.'\nThe only problem: ask once, 'Is it far? I don't have a map.'\nIf they don't say which building it is, ask: 'Which building is it?'\nWhen you know that it is near and which building it is, say: 'Oh, I see it! Thank you, officer!' and end the conversation. After three minutes, thank them and end.",
      skillCriteria: [
        "Greets Nora politely.",
        "Offers help.",
        "Asks where she wants to go.",
        "Says that the tourist office is near.",
        "Says which building it is.",
      ],
      steps: [
        "Saluda con educación",
        "Ofrécele ayuda",
        "Pregúntale adónde quiere ir",
        "Dile que está cerca",
        "Dile qué edificio es",
      ],
      notes: [
        [["Saludo", "Good morning", "buenos días"]],
        [["Ofrécete", "Can I help you?", "¿puedo ayudarle?"]],
        [
          ["Pregunta", "Where do you want to go?", "¿adónde quiere ir?"],
          ["Si no lo oyes", "Sorry, can you repeat that?", "perdone, ¿puede repetirlo?"],
        ],
        [["La distancia", "It's very near", "está muy cerca"]],
        [
          ["Señala", "It's over there", "está allí"],
          ["El edificio", "It's the yellow building", "es el edificio amarillo"],
        ],
      ],
      stance: [
        ["Tu objetivo", "Que Nora sepa dónde está lo que busca"],
        ["No sabes", "Adónde quiere ir: pregúntaselo"],
      ],
    },
    imageAlt: "Una agente sonríe y señala un edificio amarillo a una turista mayor con una maleta pequeña en una plaza.",
    imageScene: "Single scene in a sunny Spanish old-town square in the morning: a friendly Spanish policewoman of 30 in a plain dark-blue uniform with no text or badges, pointing with an open hand to a yellow building across the square; next to her, a cheerful grey-haired Irish woman of 68 with a small suitcase looks where she points",
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    slug: "dar-indicaciones-a-pie",
    order: 2,
    free: false,
    duration: "15 min",
    title: "Dar indicaciones en inglés en la calle | aprendoingles.online",
    h1: "Dar indicaciones a pie: recto, izquierda, derecha",
    metaDescription:
      "Da indicaciones en inglés a pie: recto, a la izquierda, al lado de y cuánto se tarda. Lección A2 de inglés para policías, con práctica por voz.",
    description: "Decir por dónde se va, dónde girar y cuánto se tarda andando.",
    intro:
      "Te lo van a preguntar mil veces: «¿la estación?». El truco no es saber mucho inglés, es dar pocas indicaciones. Primero, recto. Después, un giro y un punto que se vea bien: un banco, una farmacia, un parque. Y para terminar, cuánto se tarda. Si el camino tiene cinco giros, da los dos primeros y que vuelva a preguntar.",
    vocabulary: [
      { term: "Straight on", definition: "Todo recto. «Straight» se dice «streit»: la «gh» no suena. Ejemplo: «Siga recto cinco minutos».", example: "Go straight on for five minutes." },
      { term: "Left", definition: "Izquierda. Ejemplo: «El banco está a la izquierda».", example: "The bank is on the left." },
      { term: "Right", definition: "Derecha. También significa «correcto»; por el contexto se entiende. Ejemplo: «Gire a la derecha aquí».", example: "Turn right here." },
      { term: "Next to", definition: "Al lado de. Ejemplo: «Está al lado del mercado».", example: "It's next to the market." },
      { term: "On foot", definition: "A pie, andando. Ejemplo: «Puede ir a pie».", example: "You can go on foot." },
    ],
    keyPhrases: [
      { phrase: "Go straight on.", translation: "Siga todo recto.", context: "Para indicar, empieza por el verbo. En inglés no suena a orden." },
      { phrase: "Turn left at the bank.", translation: "Gire a la izquierda en el banco.", context: "Un giro y un sitio que se vea. Cambia «left» por «right» si hace falta." },
      { phrase: "It's about ten minutes on foot.", translation: "Son unos diez minutos a pie.", context: "«About» es «más o menos». Te cubre si la otra persona pasea." },
    ],
    exercise: {
      instruction: "Elige la mejor opción para indicar el camino.",
      questions: [
        { question: "Quieres decir «siga todo recto». ¿Qué dices?", options: ["Go right.", "Turn left.", "Go straight on."], correct: 2 },
        { question: "Completa: Turn left ___ the bank.", options: ["at", "of", "for"], correct: 0 },
        { question: "«It's next to the market» significa que está...", options: ["lejos del mercado", "al lado del mercado", "dentro del mercado"], correct: 1 },
        { question: "¿Cuál está bien escrita?", options: ["Are ten minutes in foot.", "It's ten minutes on foot.", "It's ten minutes with foot."], correct: 1 },
        { question: "Hay que girar a la izquierda. Te pregunta: «Left or right?». ¿Qué respondes?", options: ["Left, at the bank.", "Yes, please.", "Right."], correct: 0 },
      ],
    },
    practice: {
      key: "police-a2-directions",
      inPerson: true,
      title: "Indica a Anders cómo llegar a la estación",
      brief: "Anders Lind busca la estación de autobuses y va a pie. El camino: todo recto hasta un banco (de los de dinero) y ahí a la izquierda. La estación está al lado del mercado, a unos diez minutos.",
      mission: "Dile por dónde se va, dónde tiene que girar, dónde está la estación y cuánto se tarda.",
      mustUse: ["Go straight on.", "Turn left at the bank.", "It's about ten minutes on foot."],
      characterName: "Anders Lind",
      characterRole: "Turista sueco que va a la estación",
      voiceId: "QiXK9tnNgbiiVrsXurVo",
      firstMessage: "Excuse me, officer. Where is the bus station?",
      persona: "Anders Lind, 44, a nurse from Sweden on holiday. Calm and polite. He likes to check everything twice.",
      scenario:
        FACE_TO_FACE + REAL +
        "You are in the street, on foot, with a backpack. You want to go to the bus station and you don't know the way. Fact, to be given only when asked: your bus leaves in one hour, so you have time.",
      learnerGoal: "The learner must tell you to go straight on, tell you where to turn, say where the station is, and say how long it takes on foot.",
      behaviour:
        A2 +
        "Repeat each direction in a few words: 'OK, straight on.' If you repeat a direction, repeat exactly what the learner said.\nIf they stop too soon, ask: 'And then?'\nThe only problem: after they tell you where to turn, ask once: 'Sorry, is it left or right?'\nIf they don't say where the station is, ask: 'Where is the station, exactly?'\nIf they don't say how long it takes, ask: 'Is it far?'\nWhen you know the way and the time, say: 'Perfect. Thank you very much!' and end the conversation. After three minutes, thank them and end.",
      skillCriteria: [
        "Tells Anders to go straight on.",
        "Tells him where to turn, and says left clearly.",
        "Says that the station is next to the market.",
        "Says how long it takes on foot.",
      ],
      steps: [
        "Dile que siga todo recto",
        "Dile dónde girar y hacia qué lado",
        "Dile al lado de qué está la estación",
        "Dile cuánto se tarda a pie",
      ],
      notes: [
        [["Primero", "Go straight on", "siga todo recto"]],
        [
          ["El giro", "Turn left at the bank", "gire a la izquierda en el banco"],
          ["Si duda", "Left, not right", "a la izquierda, no a la derecha"],
        ],
        [["La estación", "It's next to the market", "está al lado del mercado"]],
        [["Cuánto tarda", "It's about ten minutes on foot", "unos diez minutos a pie"]],
      ],
      stance: [
        ["Tu objetivo", "Que Anders llegue a la estación sin volver a preguntar"],
        ["Evita", "Dar todo el camino de golpe: una indicación cada vez"],
      ],
    },
    imageAlt: "Un agente indica el camino con el brazo a un viajero con mochila en una calle comercial.",
    imageScene: "Single scene in a lively Spanish shopping street in the afternoon: a Spanish policeman of 45 in a plain dark-blue uniform with no text or badges, his arm stretched out to show the way along the street; a tall Swedish man of 44 with a backpack listens and points in the same direction, a small market with awnings in the distance",
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    slug: "pedir-la-documentacion",
    order: 3,
    free: false,
    duration: "15 min",
    title: "Pedir la documentación en inglés con educación | aprendoingles.online",
    h1: "Pedir la documentación con educación y decir por qué",
    metaDescription:
      "Pide la documentación en inglés con educación, explica el motivo y pregunta cómo se escribe un apellido. Lección A2 para policías, con práctica por voz.",
    description: "Pedir un documento, explicar el motivo, preguntar el apellido y dar las gracias.",
    intro:
      "Pedir la documentación en otro idioma suena más duro de lo que quieres. Se arregla con dos cosas: «please» y el motivo. El motivo, además, no es un detalle: la ley pide que expliques por qué la solicitas, al momento y de forma que se entienda. Si la persona no lleva el pasaporte encima, puede demostrar quién es por otro medio. Para comprobarlo, sigue el procedimiento de tu unidad.",
    vocabulary: [
      { term: "ID", definition: "Documento de identidad. Se dice letra a letra: «ai-di». Ejemplo: «¿Lleva algún documento?».", example: "Do you have any ID?" },
      { term: "Passport", definition: "Pasaporte. Ejemplo: «Mi pasaporte está en el hotel».", example: "My passport is at the hotel." },
      { term: "Driving licence", definition: "Permiso de conducir. En Estados Unidos y Canadá dicen «driver's license». Ejemplo: «Este es mi permiso de conducir».", example: "This is my driving licence." },
      { term: "Surname", definition: "Apellido. También oirás «last name». Ejemplo: «¿Cuál es su apellido?».", example: "What is your surname?" },
      { term: "To spell", definition: "Deletrear. Ejemplo: «¿Cómo se escribe su apellido?».", example: "How do you spell your surname?" },
    ],
    keyPhrases: [
      { phrase: "Can I see your ID, please?", translation: "¿Me enseña su documentación, por favor?", context: "«ID» vale para cualquier documento. «Give me your passport» suena a enfado." },
      { phrase: "There were some thefts here last night.", translation: "Anoche hubo algunos robos aquí.", context: "Di el motivo pronto. «Theft» es un robo sin violencia." },
      { phrase: "Thank you for your help. Good night.", translation: "Gracias por su colaboración. Buenas noches.", context: "Dilo al devolver el documento. «Good night» solo sirve para despedirse." },
    ],
    exercise: {
      instruction: "Elige la mejor opción para pedir la documentación.",
      questions: [
        { question: "Quieres ver su documento. ¿Qué dices?", options: ["Can I see your ID, please?", "Give me your papers!", "Who are you?"], correct: 0 },
        { question: "Completa: How do you ___ your surname?", options: ["speak", "spell", "tell"], correct: 1 },
        { question: "«Surname» es...", options: ["el nombre de pila", "la dirección", "el apellido"], correct: 2 },
        { question: "Te pregunta: «Is there a problem?». ¿Cómo explicas el motivo?", options: ["No questions, please.", "There were some thefts here last night.", "Yes, you."], correct: 1 },
        { question: "Es de noche y acabas de llegar. ¿Cómo saludas?", options: ["Good night.", "Goodbye.", "Good evening."], correct: 2 },
      ],
    },
    practice: {
      key: "police-a2-ask-for-id",
      inPerson: true,
      title: "Pide la documentación a Ben",
      brief: "Son las diez de la noche. Anoche robaron en varios coches de este aparcamiento. Ves a un hombre que mira por las ventanillas con la luz del móvil. Es Ben Fraser y está tranquilo.",
      mission: "Saluda, pídele la documentación, explícale el motivo, pregunta cómo se escribe su apellido y despídete.",
      mustUse: ["Can I see your ID, please?", "There were some thefts here last night.", "Thank you for your help."],
      characterName: "Ben Fraser",
      characterRole: "Turista canadiense en un aparcamiento",
      voiceId: "bIHbv24MWmeRgasZH58o",
      firstMessage: "Oh! Good evening, officer.",
      persona: "Ben Fraser, 29, a cook from Canada on holiday. Friendly, a little embarrassed. He has nothing to hide.",
      scenario:
        FACE_TO_FACE + REAL +
        "It is ten at night. You are in a car park and you look through car windows with the light of your phone, because you can't find your rental car. There are many white cars and yours is white too. Facts, to be given only when asked: your passport is at the hotel; you have your driver's license with you; your surname is Fraser, F, R, A, S, E, R.",
      learnerGoal: "The learner must greet you, ask politely to see your ID, explain the reason, ask how to spell your surname, and thank you at the end.",
      behaviour:
        A2 +
        "The only problem: when they ask for your ID, say: 'My passport is at the hotel. Is my driver's license OK?'\nIf they say yes, say: 'Here you are.' If they say no or don't answer, ask: 'What can I show you?'\nIf they don't give a reason, ask once: 'Is there a problem?'\nWhen they give the reason, say: 'Oh, I understand. I can't find my rental car.'\nIf they ask your surname, say 'Fraser'. Spell it slowly only if they ask how to spell it.\nWhen they thank you or give back your license, say: 'No problem. Good night, officer.' and end the conversation. After three minutes, thank them and end.",
      skillCriteria: [
        "Greets Ben politely.",
        "Asks to see his ID politely.",
        "Explains the reason for asking.",
        "Asks how to spell his surname.",
        "Gives the document back and thanks him.",
      ],
      steps: [
        "Saluda con educación",
        "Pídele la documentación",
        "Explícale el motivo",
        "Pregunta cómo se escribe su apellido",
        "Devuélvele el documento y dale las gracias",
      ],
      notes: [
        [["Saludo", "Good evening, sir", "buenas noches, señor"]],
        [
          ["Pídela", "Can I see your ID, please?", "¿me enseña su documentación?"],
          ["Su permiso vale", "Yes, that's OK", "sí, está bien"],
        ],
        [["El motivo", "There were some thefts here last night", "anoche hubo robos aquí"]],
        [
          ["Pregunta", "What is your surname?", "¿cuál es su apellido?"],
          ["Las letras", "How do you spell it?", "¿cómo se escribe?"],
        ],
        [
          ["Al devolverlo", "Here is your driving licence", "aquí tiene su permiso"],
          ["Despedida", "Thank you for your help. Good night", "gracias por su colaboración"],
        ],
      ],
      stance: [
        ["Tu objetivo", "Saber quién es y que entienda por qué se lo pides"],
        ["Puedes aceptar", "Otro documento, si no lleva el pasaporte: en esta práctica vale"],
        ["Evita", "Acusarle: solo estás comprobando"],
      ],
    },
    imageAlt: "Una agente habla con calma con un hombre joven que le enseña un documento en un aparcamiento de noche.",
    imageScene: "Single scene in a well-lit open-air car park at night: a calm Spanish policewoman of 38 in a plain dark-blue uniform with no text or badges, speaking politely to a fair-haired Canadian man of 29 who holds out a small blank card with an embarrassed smile, his phone light on in the other hand; several similar white cars behind them, warm lamp light",
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    slug: "un-objeto-perdido",
    order: 4,
    free: false,
    duration: "15 min",
    title: "Atender un objeto perdido en inglés | aprendoingles.online",
    h1: "Un objeto perdido: cómo es, qué lleva y dónde preguntar",
    metaDescription:
      "Pregunta en inglés cómo es un objeto perdido, qué hay dentro y dónde estaba, e indica dónde reclamarlo. Lección A2 para policías, con práctica por voz.",
    description: "Preguntar cómo es, qué hay dentro y dónde lo vio, e indicar dónde reclamarlo.",
    intro:
      "Una mochila perdida es un drama pequeño, pero es el drama de alguien. Tres preguntas lo ordenan: cómo es, qué hay dentro y dónde la vio por última vez. Después, dile adónde ir. El Código Civil dice que lo que se encuentra sin dueño conocido se entrega al ayuntamiento, pero la oficina y el horario cambian en cada municipio. Apréndete los del tuyo en inglés: los vas a repetir todo el verano.",
    vocabulary: [
      { term: "Backpack", definition: "Mochila. En Reino Unido también dicen «rucksack». Ejemplo: «Es una mochila pequeña».", example: "It's a small backpack." },
      { term: "Colour", definition: "Color. Se dice «CÁ-ler». Ejemplo: «¿De qué color es?».", example: "What colour is it?" },
      { term: "Inside", definition: "Dentro. Ejemplo: «Mis llaves están dentro».", example: "My keys are inside." },
      { term: "Town hall", definition: "Ayuntamiento, el edificio. Ejemplo: «El ayuntamiento está en la plaza».", example: "The town hall is in the square." },
      { term: "To lose", definition: "Perder. En pasado, «lost». Ejemplo: «Perdí mi cámara ayer».", example: "I lost my camera yesterday." },
    ],
    keyPhrases: [
      { phrase: "What does it look like?", translation: "¿Cómo es?", context: "Sirve para describir cualquier cosa: color, tamaño, forma." },
      { phrase: "What is inside?", translation: "¿Qué hay dentro?", context: "Ayuda a saber si la mochila que aparezca es la suya." },
      { phrase: "Go to the lost property office.", translation: "Vaya a la oficina de objetos perdidos.", context: "En Estados Unidos dicen «lost and found». Si no te entienden, prueba así." },
    ],
    exercise: {
      instruction: "Elige la mejor opción para ayudar a quien ha perdido algo.",
      questions: [
        { question: "Quieres saber cómo es la mochila. ¿Qué preguntas?", options: ["How are you?", "What does it look like?", "Do you like it?"], correct: 1 },
        { question: "Completa: What is ___?", options: ["into", "between", "inside"], correct: 2 },
        { question: "«Lost property office» es...", options: ["la oficina de objetos perdidos", "la oficina de turismo", "una agencia inmobiliaria"], correct: 0 },
        { question: "¿Cuál está bien escrita?", options: ["Where did you lost it?", "Where did you lose it?", "Where you lost it?"], correct: 1 },
        { question: "La oficina cierra a las ocho. ¿Qué dices?", options: ["It opens at eight.", "It's open from eight.", "It's open until eight."], correct: 2 },
      ],
    },
    practice: {
      key: "police-a2-lost-property",
      inPerson: true,
      title: "Ayuda a Meera a buscar su mochila",
      brief: "Estás en el mostrador de la comisaría. Entra Meera Nair: ha perdido una mochila esta mañana. En esta ciudad, la oficina de objetos perdidos está en el ayuntamiento y hoy abre hasta las ocho.",
      mission: "Averigua cómo es la mochila, qué hay dentro y dónde la perdió, y dile adónde ir.",
      mustUse: ["What does it look like?", "What is inside?", "Go to the lost property office."],
      characterName: "Meera Nair",
      characterRole: "Ingeniera india, de vacaciones",
      voiceId: "TBAcbgwNIigqazR5GisB",
      firstMessage: "Hello, officer. I lost my backpack this morning.",
      persona: "Meera Nair, 34, an engineer from India on holiday. Organised and polite, a little worried today.",
      scenario:
        FACE_TO_FACE + REAL +
        "You are at the front desk of a police station. You lost your backpack; nobody stole it. Facts, to be given only when asked: it is small and blue; there is a camera and a book inside; you left it on a bench in the park. Your passport and your money are safe with you.",
      learnerGoal: "The learner must ask what the backpack looks like, what is inside and where you lost it, and tell you to go to the lost property office, where it is and when it closes.",
      behaviour:
        A2 +
        "Give one fact per answer. If they ask what it looks like, say: 'It's small and blue.'\nThe only problem: when they tell you about the lost property office, say once: 'My flight is tomorrow. Is it open today?'\nIf they don't say where the office is, ask: 'Where is the office?'\nWhen you know where the office is and when it closes, say: 'I'm going there now. Thank you!' and end the conversation. After three minutes, thank them and end.",
      skillCriteria: [
        "Asks what the backpack looks like.",
        "Asks what is inside.",
        "Asks where she lost it.",
        "Tells her to go to the lost property office, in the town hall.",
        "Says that it is open until eight today.",
      ],
      steps: [
        "Pregunta cómo es la mochila",
        "Pregunta qué hay dentro",
        "Pregunta dónde la perdió",
        "Dile a qué oficina ir y dónde está",
        "Dile hasta qué hora abre hoy",
      ],
      notes: [
        [
          ["Pregunta", "What does it look like?", "¿cómo es?"],
          ["Si falta algo", "What colour is it?", "¿de qué color es?"],
        ],
        [["Pregunta", "What is inside?", "¿qué hay dentro?"]],
        [["Pregunta", "Where did you lose it?", "¿dónde la perdió?"]],
        [
          ["Adónde ir", "Go to the lost property office", "vaya a la oficina de objetos perdidos"],
          ["Dónde está", "It's in the town hall", "está en el ayuntamiento"],
        ],
        [["El horario", "It's open until eight today", "hoy abre hasta las ocho"]],
      ],
      stance: [
        ["Tu objetivo", "Tener la descripción y que Meera sepa adónde ir hoy"],
        ["Evita", "Prometerle que la mochila va a aparecer"],
      ],
    },
    imageAlt: "Un agente toma nota en el mostrador mientras una viajera explica con las manos el tamaño de su mochila.",
    imageScene: "Single scene at the bright front desk of a small Spanish police station: a friendly Spanish policeman of 52 with glasses, in a plain dark-blue uniform with no text or badges, writing in a notebook with blank pages; across the desk, an Indian woman of 34 in casual holiday clothes shows the size of a small backpack with her hands",
  },

  // ───────────────────────── 5 ─────────────────────────
  {
    slug: "una-calle-cortada",
    order: 5,
    free: false,
    duration: "15 min",
    title: "Explicar una calle cortada en inglés | aprendoingles.online",
    h1: "Una calle cortada: por dónde se puede pasar",
    metaDescription:
      "Explica en inglés que una calle está cortada, por qué, hasta cuándo y por dónde se puede pasar. Lección A2 para policías, con práctica por voz.",
    description: "Decir que la calle está cortada, por qué, hasta cuándo y qué alternativa hay.",
    intro:
      "Estás junto a la valla y para un coche. Quien conduce no ve una carrera popular: ve que no llega a su hotel. Si solo dices «closed», se queda ahí. Si dices por qué, hasta cuándo y por dónde ir, se marcha. No basta con decir «por aquí no». La frase útil es «por aquí sí».",
    vocabulary: [
      { term: "Closed", definition: "Cerrado, cortada. Se dice «clóusd», en una sola sílaba. Ejemplo: «La calle está cortada».", example: "The street is closed." },
      { term: "Race", definition: "Carrera, la de correr. La de estudiar es «degree». Ejemplo: «Hoy hay una carrera».", example: "There is a race today." },
      { term: "Until", definition: "Hasta, para horas y días. Ejemplo: «Está cerrado hasta las dos».", example: "It's closed until two o'clock." },
      { term: "Square", definition: "Plaza de una ciudad. Ejemplo: «Hay un hotel en la plaza».", example: "There is a hotel in the square." },
      { term: "To park", definition: "Aparcar. El sitio donde se aparca es «car park», no «parking». Ejemplo: «No puede aparcar aquí».", example: "You can't park here." },
    ],
    keyPhrases: [
      { phrase: "This street is closed today.", translation: "Esta calle está cortada hoy.", context: "Empieza por el hecho. El motivo va justo después." },
      { phrase: "You can't drive here, but you can walk.", translation: "No puede pasar en coche, pero sí andando.", context: "Marca bien la «t» de «can't». Si dudas, di «cannot»." },
      { phrase: "Take the next street on the right.", translation: "Coja la siguiente calle a la derecha.", context: "«Take» sirve para calles, autobuses y taxis." },
    ],
    exercise: {
      instruction: "Elige la mejor opción para explicar el corte.",
      questions: [
        { question: "Para un coche delante de la valla. ¿Qué dices primero?", options: ["Go home, please.", "Where is your hotel?", "This street is closed today."], correct: 2 },
        { question: "Completa: It's closed ___ two o'clock.", options: ["until", "to the", "since"], correct: 0 },
        { question: "«There is a race today» significa que hoy...", options: ["hay una fiesta", "hay una carrera", "hay obras"], correct: 1 },
        { question: "Se puede pasar a pie, pero no en coche. ¿Qué dices?", options: ["You can't drive here, but you can walk.", "You can drive here, but you can't walk.", "You can't walk here."], correct: 0 },
        { question: "«Take the next street on the right» significa...", options: ["siga todo recto", "coja la siguiente a la izquierda", "coja la siguiente a la derecha"], correct: 2 },
      ],
    },
    practice: {
      key: "police-a2-closed-street",
      inPerson: true,
      title: "Explica a Diane por dónde pasar",
      brief: "Hay una carrera popular y la calle está cortada al tráfico hasta las dos. A pie se puede pasar. Diane Cooper para el coche a tu lado y baja la ventanilla. La alternativa: la siguiente calle a la derecha y aparcar en la plaza.",
      mission: "Dile que la calle está cortada, por qué y hasta cuándo, y explícale por dónde ir.",
      mustUse: ["This street is closed today.", "You can't drive here, but you can walk.", "Take the next street on the right."],
      characterName: "Diane Cooper",
      characterRole: "Turista estadounidense, en un coche de alquiler",
      voiceId: "XrExE9yKIg1WjnnlVkGX",
      firstMessage: "Hello, officer. Can I drive down this street?",
      persona: "Diane Cooper, 52, a shop owner from the United States. Polite and practical, a little tired after a long drive.",
      scenario:
        FACE_TO_FACE + REAL +
        "You are in your rental car next to a barrier, with the window down. The street in front of you is closed and you don't know why. Facts, to be given only when asked: your hotel is on this street; you have one small suitcase; you can walk without problems.",
      learnerGoal: "The learner must say that the street is closed, why and until when, and tell you to take the next street on the right, park in the square and walk to the hotel.",
      behaviour:
        A2 +
        "If they don't give a reason, ask: 'Why is it closed?'\nThe only problem: when you know that it is closed, say once: 'But my hotel is on this street!'\nIf they don't say until when, ask: 'What time does it open?'\nIf they don't give another way, ask: 'Where can I go?'\nIf they don't say where to park, ask: 'And where can I park?'\nWhen you know the way and where to park, say: 'OK, I can walk. Thank you, officer!' and end the conversation. After three minutes, thank them and end.",
      skillCriteria: [
        "Says that the street is closed today.",
        "Gives the reason: there is a race.",
        "Says until when it is closed.",
        "Tells Diane which street to take.",
        "Tells her to park in the square and walk to the hotel.",
      ],
      steps: [
        "Di que la calle está cortada",
        "Explica el motivo",
        "Di hasta qué hora",
        "Dile qué calle tiene que coger",
        "Dile dónde aparcar y que puede ir andando",
      ],
      notes: [
        [["El corte", "This street is closed today", "esta calle está cortada hoy"]],
        [["El motivo", "There is a race", "hay una carrera"]],
        [["La hora", "It's closed until two o'clock", "está cortada hasta las dos"]],
        [["Otra calle", "Take the next street on the right", "la siguiente a la derecha"]],
        [
          ["El coche", "Park in the square", "aparque en la plaza"],
          ["A pie", "You can't drive here, but you can walk", "en coche no, andando sí"],
        ],
      ],
      stance: [
        ["Tu objetivo", "Que Diane se vaya sabiendo por dónde ir"],
        ["Puedes ofrecer", "Aparcar en la plaza y volver andando"],
        ["No aceptes", "Que pase con el coche antes de las dos"],
      ],
    },
    imageAlt: "Una agente junto a una valla explica el desvío a una conductora mientras pasan corredores por la calle.",
    imageScene: "Single scene on a sunny Spanish street closed with a simple plain barrier: a Spanish policewoman of 27 in a plain dark-blue uniform with no text or badges, leaning slightly towards the open window of a small car and pointing to the next street; an American woman of 52 at the wheel listens; behind the barrier, blurred popular runners of all ages in colourful plain shirts without numbers",
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    slug: "pedir-que-bajen-la-musica",
    order: 6,
    free: false,
    duration: "15 min",
    title: "Pedir que bajen la música en inglés | aprendoingles.online",
    h1: "Pedir que bajen la música sin estropear la noche",
    metaDescription:
      "Pide en inglés que bajen la música: di que está muy alta, que los vecinos no pueden dormir y despídete bien. Lección A2 para policías, con práctica por voz.",
    description: "Decir que la música está alta, explicar por qué molesta y pedir que la bajen.",
    intro:
      "Un piso turístico, una fiesta y un vecino que madruga. La mayoría de las veces nadie quiere molestar: no se han dado cuenta. Explica primero el problema y pide después. «Could you...?» es la llave: educado, claro y difícil de rechazar. Los horarios y los límites de ruido los marca la ordenanza de cada municipio, así que aquí solo aprendes a pedirlo bien.",
    vocabulary: [
      { term: "Loud", definition: "Alto, fuerte, para sonidos. No uses «high». Ejemplo: «La televisión está muy alta».", example: "The TV is very loud." },
      { term: "Neighbour", definition: "Vecino, vecina. Se dice «NÉI-ber». Ejemplo: «Mi vecina es muy amable».", example: "My neighbour is very nice." },
      { term: "Noise", definition: "Ruido. Ejemplo: «Hay mucho ruido aquí».", example: "There is a lot of noise here." },
      { term: "Quiet", definition: "Silencioso, tranquilo. Ejemplo: «Es una calle tranquila».", example: "It's a quiet street." },
      { term: "To turn down", definition: "Bajar el volumen. Lo contrario es «turn up». Ejemplo: «Baje la radio, por favor».", example: "Turn down the radio, please." },
    ],
    keyPhrases: [
      { phrase: "The music is very loud.", translation: "La música está muy alta.", context: "Empieza por el hecho, sin acusar a nadie." },
      { phrase: "Your neighbours can't sleep.", translation: "Sus vecinos no pueden dormir.", context: "El motivo, en cuatro palabras. No digas qué vecino ha llamado." },
      { phrase: "Could you turn it down, please?", translation: "¿Podría bajarla, por favor?", context: "«Could you» es más suave que «can you». «It» es la música." },
    ],
    exercise: {
      instruction: "Elige la mejor opción para pedir silencio con educación.",
      questions: [
        { question: "Quieres que bajen la música. ¿Qué dices?", options: ["Stop the party now!", "Could you turn it down, please?", "Could you turn it up, please?"], correct: 1 },
        { question: "Completa: The music is very ___.", options: ["loud", "high", "tall"], correct: 0 },
        { question: "«Neighbours» son...", options: ["los invitados", "los sobrinos", "los vecinos"], correct: 2 },
        { question: "¿Cuál está bien escrita?", options: ["Your neighbours can't sleep.", "Your neighbours can't to sleep.", "Your neighbours no can sleep."], correct: 0 },
        { question: "Te piden una canción más y la respuesta es no. ¿Qué dices?", options: ["Of course.", "No, sorry. It's very late.", "What song?"], correct: 1 },
      ],
    },
    practice: {
      key: "police-a2-loud-music",
      inPerson: true,
      title: "Pide a Peter que baje la música",
      brief: "Es la una de la madrugada. Un vecino ha llamado por la música de un piso turístico. Abre la puerta Peter Ellwood, que cumple 62 años y canta con sus amigos de siempre.",
      mission: "Preséntate, explica el problema, pide que baje la música y di que no a una canción más.",
      mustUse: ["The music is very loud.", "Your neighbours can't sleep.", "Could you turn it down, please?"],
      characterName: "Peter Ellwood",
      characterRole: "Turista británico, celebra su cumpleaños",
      voiceId: "eco1uQaywu8bl5XXX7Cl",
      firstMessage: "Oh, hello! Is everything OK?",
      persona: "Peter Ellwood, 62, a British bus driver on holiday with four old friends. Cheerful and very polite. He didn't know that the music was a problem.",
      scenario:
        FACE_TO_FACE + REAL +
        "It is one in the morning. You are at the door of your holiday flat. It is your birthday and you are singing old songs with your friends. Facts, to be given only when asked: there are five people in the flat; the windows are open. You are sober, friendly and happy to help.",
      learnerGoal: "The learner must greet you and say that they are the police, explain that the music is loud and the neighbours can't sleep, ask you to turn it down, and say no to one more song.",
      behaviour:
        A2 +
        "If they only say that the music is loud, say: 'Oh! Is it a problem?'\nWhen they say that the neighbours can't sleep, say: 'Oh, I'm so sorry.'\nThe only problem: when they ask you to turn it down, ask once: 'Can we sing one more song?'\nIf they say no, answer: 'You're right. It's late.' If they say yes, ask: 'Is that OK for the neighbours?' and wait.\nWhen they have asked you to turn it down and answered about the song, say: 'No more music. Good night, officer!' and end the conversation. After three minutes, thank them and end.",
      skillCriteria: [
        "Greets Peter and says that they are the police.",
        "Says that the music is very loud.",
        "Explains that the neighbours can't sleep.",
        "Asks him politely to turn it down.",
        "Says no to one more song, politely.",
      ],
      steps: [
        "Saluda y di que eres de la policía",
        "Di que la música está muy alta",
        "Explica por qué es un problema",
        "Pídele que la baje",
        "Di que no a una canción más",
      ],
      notes: [
        [
          ["Saludo", "Good evening, sir", "buenas noches, señor"],
          ["Quién eres", "I'm a police officer", "soy agente de policía"],
        ],
        [["El hecho", "The music is very loud", "la música está muy alta"]],
        [["El motivo", "Your neighbours can't sleep", "sus vecinos no pueden dormir"]],
        [["Pídelo", "Could you turn it down, please?", "¿podría bajarla, por favor?"]],
        [
          ["Una más", "No, sorry. It's one o'clock", "no, lo siento, es la una"],
          ["Un detalle", "Happy birthday, and good night", "feliz cumpleaños y buenas noches"],
        ],
      ],
      stance: [
        ["Tu objetivo", "Que la música baje ahora y que nadie se enfade"],
        ["No aceptes", "Una canción más: es la una de la madrugada"],
        ["Evita", "Decir qué vecino ha llamado"],
      ],
    },
    imageAlt: "Un agente habla con educación en la puerta de un piso con un hombre mayor que lleva un gorro de cumpleaños.",
    imageScene: "Single scene on the landing of a Spanish apartment building at night: a polite Spanish policeman of 33 in a plain dark-blue uniform with no text or badges, one hand making a gentle lower-the-volume gesture; at the open door, a cheerful British man of 62 with a paper party hat and an apologetic smile; behind him, four friends of the same age around a guitar and a birthday cake in warm light",
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    slug: "primeros-datos-de-un-robo",
    order: 7,
    free: false,
    duration: "15 min",
    title: "Primeros datos de un robo en inglés | aprendoingles.online",
    h1: "Primeros datos de un robo: qué, dónde y cuándo",
    metaDescription:
      "Pregunta en inglés qué se han llevado, dónde y cuándo ha sido, y di que avisas a un compañero. Lección A2 para policías, con práctica por voz.",
    description: "Preguntar qué, dónde y cuándo, y decir que vas a avisar a un compañero.",
    intro:
      "Alguien viene hacia ti con prisa y con las manos vacías. Antes de preguntar por el robo, pregunta por la persona: «Are you OK?». Después, tres datos y en este orden: qué, dónde y cuándo. Con eso ya puedes avisar a un compañero. La denuncia completa vendrá luego; ahora solo necesitas lo justo para ponerte en marcha.",
    vocabulary: [
      { term: "Theft", definition: "Hurto, robo sin violencia. Si hay violencia o amenazas, es «robbery». Ejemplo: «Hoy ha habido un robo aquí».", example: "There was a theft here today." },
      { term: "Bag", definition: "Bolso o bolsa. Ejemplo: «Mi bolso es marrón».", example: "My bag is brown." },
      { term: "Wallet", definition: "Cartera, la del dinero. Ejemplo: «Mi cartera estaba en el bolso».", example: "My wallet was in the bag." },
      { term: "Colleague", definition: "Compañero o compañera de trabajo. Se dice «CÓ-lig». Ejemplo: «Mi compañera viene ahora».", example: "My colleague is coming now." },
      { term: "To steal", definition: "Robar algo. En pasado, «stole». Ejemplo: «Alguien me robó el móvil».", example: "Someone stole my phone." },
    ],
    keyPhrases: [
      { phrase: "What did they take?", translation: "¿Qué se han llevado?", context: "Se usa «they» aunque sea una sola persona: aún no sabes quién fue." },
      { phrase: "Where and when did it happen?", translation: "¿Dónde y cuándo ha pasado?", context: "Si te contesta solo a una, repite la otra: «And when?»." },
      { phrase: "I'm going to call my colleague now.", translation: "Voy a avisar ahora a un compañero.", context: "Dilo antes de usar la radio. Así sabe que ya te estás moviendo." },
    ],
    exercise: {
      instruction: "Elige la mejor opción para recoger los primeros datos.",
      questions: [
        { question: "Llega una persona muy nerviosa. ¿Qué preguntas primero?", options: ["Are you OK?", "Are you sure?", "Is it expensive?"], correct: 0 },
        { question: "Completa: What did they ___?", options: ["took", "taken", "take"], correct: 2 },
        { question: "«Someone stole my wallet» significa...", options: ["he perdido la cartera", "alguien me ha robado la cartera", "alguien ha encontrado mi cartera"], correct: 1 },
        { question: "Quieres saber la hora del robo. ¿Qué preguntas?", options: ["Where did it happen?", "What happened?", "When did it happen?"], correct: 2 },
        { question: "Vas a avisar a un compañero. ¿Cuál está bien escrita?", options: ["I going to call my colleague.", "I'm going to call my colleague.", "I'm go to call my colleague."], correct: 1 },
      ],
    },
    practice: {
      key: "police-a2-theft-first-facts",
      inPerson: true,
      title: "Recoge los primeros datos de Daniel",
      brief: "Patrullas a pie por el centro. Daniel Osei viene hacia ti con prisa: acaban de robarle algo. No hubo violencia.",
      mission: "Pregunta si está bien, averigua qué se han llevado, dónde y cuándo, y dile que avisas a un compañero.",
      mustUse: ["What did they take?", "Where and when did it happen?", "I'm going to call my colleague now."],
      characterName: "Daniel Osei",
      characterRole: "Profesor de Londres, de viaje",
      voiceId: "onwK4e9ZLuTAKqWW03F9",
      firstMessage: "Officer, please help me! Someone stole my things!",
      persona: "Daniel Osei, 41, a teacher from London, on a short trip. Worried now, but polite and clear.",
      scenario:
        FACE_TO_FACE + REAL +
        "Someone stole your bag from your chair. You didn't see who did it. Nobody touched you and you are not hurt. Facts, to be given only when asked: they took your brown bag; your wallet and your laptop were inside; it was at the café in the square; it was twenty minutes ago. Your phone and your passport are safe in your pocket.",
      learnerGoal: "The learner must ask if you are OK, find out what they took, where and when it happened, and say that they are going to call a colleague.",
      behaviour:
        A2 +
        "Give one fact per answer. If they ask where and when together, answer only: 'At the café in the square.' Give the time only if they ask again about the time.\nIf they ask who did it, say: 'I don't know. I didn't see.'\nIf they ask if you are OK, say: 'Yes, I'm OK, thank you.'\nThe only problem: when they know what, where and when, ask once: 'Can you find my bag?' Accept any honest answer.\nIf they don't say what they are going to do, ask: 'What happens now?'\nWhen they say that they are going to call a colleague, say: 'Thank you, officer. I can wait here.' and end the conversation. After three minutes, thank them and end.",
      skillCriteria: [
        "Asks if Daniel is OK.",
        "Asks what they took.",
        "Finds out where it happened.",
        "Finds out when it happened.",
        "Says that they are going to call a colleague.",
      ],
      steps: [
        "Pregunta si está bien",
        "Pregunta qué se han llevado",
        "Averigua dónde ha pasado",
        "Averigua cuándo ha pasado",
        "Dile que avisas a un compañero",
      ],
      notes: [
        [["Lo primero", "Are you OK?", "¿está bien?"]],
        [
          ["Pregunta", "What did they take?", "¿qué se han llevado?"],
          ["Y además", "What was inside?", "¿qué había dentro?"],
        ],
        [["Pregunta", "Where and when did it happen?", "¿dónde y cuándo ha pasado?"]],
        [["Si falta la hora", "And when did it happen?", "¿y cuándo ha pasado?"]],
        [
          ["Avisa", "I'm going to call my colleague now", "voy a avisar a un compañero"],
          ["Si pregunta", "I don't know, but we can look for it", "no lo sé, pero podemos buscarlo"],
        ],
      ],
      stance: [
        ["Tu objetivo", "Qué, dónde y cuándo, para avisar a un compañero"],
        ["No sabes", "Qué le han robado: pregunta y escucha"],
        ["Evita", "Prometerle que vais a recuperarlo"],
      ],
    },
    imageAlt: "Una agente escucha a un hombre preocupado en la calle y lleva la mano a la radio para avisar a un compañero.",
    imageScene: "Single scene in a Spanish city street in the late afternoon: an attentive Spanish policewoman of 35 in a plain dark-blue uniform with no text or badges, one hand on her shoulder radio and a small blank notebook in the other; a worried Black British man of 41 in a light jacket explains with open empty hands; an outdoor café with an empty chair in the background",
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    slug: "donde-denunciar-y-pedir-interprete",
    order: 8,
    free: false,
    duration: "15 min",
    title: "Dónde denunciar y pedir un intérprete en inglés | aprendoingles.online",
    h1: "Dónde y cuándo poner una denuncia, y pedir un intérprete",
    metaDescription:
      "Explica en inglés dónde y hasta qué hora denunciar, qué documento llevar y que el intérprete es gratuito. Lección A2 para policías, con práctica por voz.",
    description: "Decir dónde denunciar, hasta qué hora, qué documento llevar y que hay intérprete.",
    intro:
      "Mucha gente de fuera no denuncia porque no sabe adónde ir o porque teme no entenderse. Dos frases tuyas lo cambian. La ley da a las víctimas que no hablan el idioma asistencia lingüística gratuita al denunciar y una copia de la denuncia. Algunas zonas turísticas tienen además una oficina de la Policía Nacional para turistas, el SATE. Los horarios cambian en cada sitio: confírmalos antes de mandar a nadie.",
    vocabulary: [
      { term: "Police station", definition: "Comisaría o cuartel. Ejemplo: «La comisaría está cerca».", example: "The police station is near here." },
      { term: "Interpreter", definition: "Intérprete, quien traduce hablando. Se dice «in-TÉR-pre-ter». Ejemplo: «Necesito un intérprete, por favor».", example: "I need an interpreter, please." },
      { term: "Language", definition: "Idioma. Ejemplo: «¿Qué idioma habla?».", example: "What language do you speak?" },
      { term: "Free", definition: "Gratis. También significa «libre». Ejemplo: «El mapa es gratis».", example: "The map is free." },
      { term: "To report", definition: "Denunciar, dar parte de algo. No uses «denounce». Ejemplo: «Quiero denunciar un robo».", example: "I want to report a theft." },
    ],
    keyPhrases: [
      { phrase: "You can report it at the police station.", translation: "Puede denunciarlo en la comisaría.", context: "Después di siempre la calle y la hora de cierre." },
      { phrase: "You can ask for a free interpreter.", translation: "Puede pedir un intérprete gratuito.", context: "Dilo aunque no te pregunten. Mucha gente no lo sabe." },
      { phrase: "Please bring a passport or ID card.", translation: "Traiga un pasaporte o un documento de identidad, por favor.", context: "En la denuncia consta quién denuncia. Un documento lo pone fácil." },
    ],
    exercise: {
      instruction: "Elige la mejor opción para explicar cómo denunciar.",
      questions: [
        { question: "Quieres decir dónde se puede denunciar. ¿Qué dices?", options: ["You can report it at the police station.", "You can repeat it at the police station.", "You can repair it at the police station."], correct: 0 },
        { question: "Completa: What ___ do you speak?", options: ["tongue", "interpreter", "language"], correct: 2 },
        { question: "«A free interpreter» es...", options: ["un intérprete que está de vacaciones", "un intérprete gratuito", "un intérprete rápido"], correct: 1 },
        { question: "¿Cuál está bien escrita?", options: ["Please bring a passport.", "Please to bring a passport.", "Please you bring a passport."], correct: 0 },
        { question: "Una persona no habla español y quiere denunciar. ¿Qué le dices?", options: ["Come back with a friend.", "You can ask for a free interpreter.", "Only Spanish here."], correct: 1 },
      ],
    },
    practice: {
      key: "police-a2-report-interpreter",
      inPerson: true,
      title: "Explica a Claire dónde denunciar",
      brief: "Estás de patrulla. Claire Chen se acerca con su madre: a la madre le han robado el móvil esta mañana. La comisaría está en la Calle Mayor, 15, y hoy recoge denuncias hasta las diez de la noche.",
      mission: "Dile dónde y hasta qué hora denunciar, pregunta qué idioma habla su madre, ofrécele un intérprete y pide que lleve un documento.",
      mustUse: ["You can report it at the police station.", "You can ask for a free interpreter.", "Please bring a passport or ID card."],
      characterName: "Claire Chen",
      characterRole: "Turista estadounidense, viaja con su madre",
      voiceId: "cgSgspJ2msm6clMCkdW9",
      firstMessage: "Hello, officer. Someone stole my mother's phone this morning.",
      persona: "Claire Chen, 30, an accountant from the United States, on holiday with her mother. Kind and patient. She wants to help her mother.",
      scenario:
        FACE_TO_FACE + REAL +
        "You are in the street with your mother, Mei, 63. Someone stole her phone from her bag this morning, without violence. She is fine. You don't know where to report it. Facts, to be given only when asked: your mother speaks only Mandarin Chinese; she has her passport at the hotel; you are free this afternoon.",
      learnerGoal: "The learner must tell you to report it at the police station, say where it is and until what time, ask what language your mother speaks, tell you that there is a free interpreter, and ask you to bring a passport or ID card.",
      behaviour:
        A2 +
        "If they only say sorry, ask: 'Where can we report it?'\nIf they don't give the address, ask: 'Where is the police station?'\nIf they don't give a time, ask: 'Is it open this afternoon?'\nThe only problem: when you know where to go, say once: 'My mother doesn't speak English or Spanish.'\nIf they ask what language she speaks, say: 'She speaks Mandarin Chinese.'\nWhen they tell you about the interpreter, say: 'Oh, that's great!' Then ask once: 'Do we need anything?'\nWhen they tell you to bring a document, say: 'OK, her passport. Thank you, officer!' and end the conversation. After three minutes, thank them and end.",
      skillCriteria: [
        "Says that they can report it at the police station.",
        "Says where the police station is and until what time it is open today.",
        "Asks what language Claire's mother speaks.",
        "Says that they can ask for a free interpreter.",
        "Asks them to bring a passport or ID card.",
      ],
      steps: [
        "Di que pueden denunciarlo en la comisaría",
        "Di en qué calle está y hasta qué hora abre",
        "Pregunta qué idioma habla su madre",
        "Di que pueden pedir un intérprete gratuito",
        "Pide que lleven un documento",
      ],
      notes: [
        [
          ["Primero", "I'm sorry about that", "lo siento"],
          ["Dónde", "You can report it at the police station", "puede denunciarlo en la comisaría"],
        ],
        [
          ["La dirección", "It's at number fifteen, Calle Mayor", "está en la Calle Mayor, 15"],
          ["La hora", "It's open until ten tonight", "abre hasta las diez de la noche"],
        ],
        [["Pregunta", "What language does she speak?", "¿qué idioma habla ella?"]],
        [["El intérprete", "You can ask for a free interpreter", "puede pedir un intérprete gratuito"]],
        [["El documento", "Please bring a passport or ID card", "traiga pasaporte o documento de identidad"]],
      ],
      stance: [
        ["Tu objetivo", "Que sepan adónde ir hoy y que van a poder entenderse"],
        ["Puedes ofrecer", "Un intérprete gratuito para la madre"],
        ["Evita", "Dar por hecho que la hija hará de intérprete"],
      ],
    },
    imageAlt: "Un agente explica dónde denunciar a una mujer joven que acompaña a su madre en una calle céntrica.",
    imageScene: "Single scene on a bright Spanish city street around midday: a kind Spanish policeman of 40 in a plain dark-blue uniform with no text or badges, pointing gently down the street and holding a small blank card; a Chinese American woman of 30 listens with relief, her arm around her mother of 63, who holds an open handbag",
  },
];
