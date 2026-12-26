/**
 * «Inglés para reuniones», nivel B1: 8 lecciones, de abrir la reunión a
 * cerrarla con tareas, cada una con su práctica por voz. Fuente única; se sube
 * con scripts/seed-lecciones.mjs. Criterios de nivel: frases clave de 15
 * palabras como máximo, ejemplos de 16 y un solo contratiempo por conversación.
 * En la práctica solo habla un personaje: son reuniones de dos.
 */
export const COURSE_REF = "course-ingles-para-reuniones";
export const ID_PREFIX = "lesson-reuniones";

const B1 =
  "LANGUAGE LEVEL: the learner has intermediate (B1) English. Use common words and one or two short sentences per turn, 20 words at most. Ask one thing at a time. No idioms. If they don't understand, say it again with simpler words. Be patient with pauses. ";
const FACE_TO_FACE =
  "This is a FACE-TO-FACE meeting in an office, not a phone call: never mention phones, calls or hanging up. ";
const VIDEO_CALL = "This is a video meeting for work, with only the two of you. ";
const REAL =
  "You are a real person at work: never mention AI, role-play or characters, and never correct the learner's English. ";

const START = "Empezar con buen pie";
const TAKE_PART = "Participar";
const LEAD = "Dirigir y cerrar";

export const lessons = [
  // ───────────────────────── 1 ─────────────────────────
  {
    slug: "abrir-una-reunion",
    section: START,
    order: 1,
    free: true,
    duration: "20 min",
    title: "Abrir una reunión en inglés | aprendoingles.online",
    h1: "Abrir una reunión: del saludo al orden del día",
    metaDescription:
      "Abre una reunión en inglés sin silencios incómodos: saludo, objetivo, orden del día y tiempo. Frases de nivel B1 y práctica por voz.",
    description: "Romper el hielo, decir para qué es la reunión, qué temas hay y cuánto va a durar.",
    intro:
      "Los dos primeros minutos de una reunión online tienen su propio género: gente que saluda, alguien en silencio y un «can you hear me?». Quien abre pone orden, y se hace con cuatro piezas: un saludo corto, para qué estáis ahí, los temas y la hora de acabar. Si te las aprendes, empiezas la reunión en terreno conocido. Y cuando empiezas bien, lo demás cuesta menos.",
    vocabulary: [
      { term: "Agenda", definition: "Orden del día. La agenda donde apuntas citas es «diary» o «calendar».", example: "There are three points on the agenda." },
      { term: "Goal", definition: "Objetivo, lo que quieres conseguir.", example: "The goal is to choose a date." },
      { term: "To join", definition: "Unirse a la reunión, conectarse.", example: "Thanks for joining the meeting." },
      { term: "To get started", definition: "Empezar, ponerse en marcha.", example: "Shall we get started?" },
      { term: "Item", definition: "Punto del orden del día.", example: "The first item is the budget." },
      { term: "To be on mute", definition: "Tener el micrófono apagado.", example: "Sorry, I think you're on mute." },
    ],
    keyPhrases: [
      { phrase: "Thanks for joining. How was your weekend?", translation: "Gracias por conectarte. ¿Qué tal el fin de semana?", context: "Una pregunta amable y corta. Con una basta." },
      { phrase: "Shall we get started?", translation: "¿Empezamos?", context: "Corta la charla sin ser brusco. «Shall we» es una propuesta." },
      { phrase: "The goal of today's meeting is to choose a supplier.", translation: "El objetivo de la reunión de hoy es elegir un proveedor.", context: "«The goal is to» y un verbo de acción: elegir, revisar, decidir." },
      { phrase: "We have two points on the agenda.", translation: "Tenemos dos puntos en el orden del día.", context: "Di cuántos son: ayuda a seguir el hilo." },
      { phrase: "We should finish by half past ten.", translation: "Deberíamos terminar a las diez y media.", context: "Decir la hora de fin tranquiliza a todo el mundo." },
      { phrase: "Would you like to add anything?", translation: "¿Quieres añadir algo?", context: "Antes de empezar con el primer punto." },
    ],
    exercise: {
      instruction: "Elige la mejor forma de abrir la reunión.",
      questions: [
        { question: "Quieres pasar de la charla al trabajo. ¿Qué dices?", options: ["Stop talking, please.", "Shall we get started?", "Now I start."], correct: 1 },
        { question: "In a meeting, the 'agenda' is...", options: ["the list of points to discuss", "your personal diary", "the people in the meeting"], correct: 0 },
        { question: "Complete: The goal of today's meeting is ___ a supplier.", options: ["choose", "for choose", "to choose"], correct: 2 },
        { question: "Your colleague is speaking, but you can't hear anything. What do you say?", options: ["You are silent today.", "Sorry, I think you're on mute.", "Speak louder!"], correct: 1 },
        { question: "La reunión acaba como tarde a las diez y media. ¿Cómo lo dices?", options: ["We should finish until half past ten.", "We should finish at the half ten.", "We should finish by half past ten."], correct: 2 },
      ],
    },
    practice: {
      key: "meetings-open",
      title: "Abre la reunión con Alice",
      brief:
        "Has convocado una videollamada con Alice Morgan, de la oficina de Londres. Hay que elegir proveedor para la web y poner fecha de lanzamiento. Tenéis media hora. Alice acaba de conectarse.",
      mission: "Saluda y charla un momento, explica el objetivo y los dos puntos, di a qué hora acabáis y pregunta si quiere añadir algo.",
      mustUse: ["Shall we get started?", "We have two points on the agenda.", "Would you like to add anything?"],
      characterName: "Alice Morgan",
      characterRole: "Responsable de proyectos en la oficina de Londres",
      voiceId: "Xb7hH8MSUJpSbSDYk0k2",
      firstMessage: "Hello! Can you hear me? Sorry, I'm one minute late.",
      persona: "Alice Morgan, 39, a project manager in London. Warm and well organised. She likes meetings that start and finish on time.",
      scenario:
        VIDEO_CALL + REAL +
        "The learner called this meeting and must open it. You know it is about the new website, but you don't know the exact goal, the points or how long it will take. At the weekend you went to the beach with your children and it rained. You want to add one point: who will answer customer questions after the launch.",
      learnerGoal:
        "The learner must greet you and make a little small talk, start the meeting, explain the goal (choose a supplier and set a launch date), say the points and the finishing time, and ask if you want to add anything.",
      behaviour:
        B1 +
        "Chat for a moment if they ask about your weekend, and then wait for them to start the meeting.\nIf they start without a goal, ask: 'Sorry, what do we need to decide today?'\nOne obstacle: say once 'I have another meeting at half past ten. Is that OK?' If they confirm that you will finish on time, say 'Great, thank you.'\nIf they ask whether you want to add anything, mention customer questions.\nWhen you know the goal, the points and the time, say 'Perfect, let's begin with the supplier' and end the conversation. If something is missing after four and a half minutes, say you need two minutes to find a document and end politely.",
      skillCriteria: [
        "Greets Alice and makes brief small talk.",
        "Moves politely from small talk to the meeting.",
        "Says the goal of the meeting clearly.",
        "Presents the points on the agenda and the finishing time.",
        "Asks if she wants to add anything and accepts her point.",
      ],
    },
    imageAlt: "Una mujer saluda con la mano al abrir una videollamada con Alice, que escucha desde Londres con una taza de té.",
    imageScene: "Split scene with a thin golden diagonal divider, linked by a dotted golden sound-wave line. Left side: a Spanish woman in her thirties opening a video meeting at her laptop, smiling, a small notebook with blank pages. Right side: a well-organised British woman of 39 sitting down at her desk in London with a cup of tea, brick buildings through the window",
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    slug: "pedir-que-repitan",
    section: START,
    order: 2,
    free: false,
    duration: "20 min",
    title: "Pedir que repitan en una reunión en inglés | aprendoingles.online",
    h1: "No lo he entendido: pedir que repitan sin pasar apuro",
    metaDescription:
      "Qué decir en inglés cuando no entiendes algo en una reunión: pedir que repitan, comprobar un dato y confirmar. Nivel B1, con práctica por voz.",
    description: "Pedir que repitan, comprobar una cifra y confirmar lo que has entendido.",
    intro:
      "Asentir sin haber entendido sale caro: el jueves descubres que habías aceptado algo. Preguntar no te deja mal; lo hacen también los nativos, a todas horas. El truco es ser concreto. «Can you repeat?» obliga a repetirlo todo. «Sorry, how many units?» consigue justo lo que te falta. Y luego confirma con tus palabras. Eso no suena a principiante. Suena a profesional.",
    vocabulary: [
      { term: "To catch", definition: "Pillar, llegar a oír algo.", example: "Sorry, I didn't catch the last number." },
      { term: "To mean", definition: "Querer decir. En pregunta: «What do you mean?», no «What means?».", example: "What do you mean by 'soon'?" },
      { term: "To slow down", definition: "Ir más despacio.", example: "Could you slow down a little, please?" },
      { term: "Delivery", definition: "Entrega de un pedido.", example: "The delivery is on the fifteenth." },
      { term: "To confirm", definition: "Confirmar.", example: "Can I confirm the dates with you?" },
      { term: "Instead of", definition: "En lugar de. Detrás, un nombre o un verbo en -ing.", example: "We need fifty boxes instead of fifteen." },
    ],
    keyPhrases: [
      { phrase: "Sorry, I didn't catch that.", translation: "Perdona, no lo he pillado.", context: "Natural y educada. Mucho mejor que «What?»." },
      { phrase: "Could you say the date again, please?", translation: "¿Puedes repetir la fecha, por favor?", context: "Pide solo la parte que te falta." },
      { phrase: "Did you say fifteen or fifty?", translation: "¿Has dicho quince o cincuenta?", context: "Fifteen y fifty suenan casi igual. Pregunta siempre." },
      { phrase: "What do you mean by 'flexible'?", translation: "¿Qué quieres decir con «flexible»?", context: "Para palabras que cada uno entiende a su manera." },
      { phrase: "So, if I understand correctly, the delivery is in two parts.", translation: "Entonces, si lo he entendido bien, la entrega es en dos partes.", context: "Repítelo con tus palabras y espera el sí." },
      { phrase: "Could you send me that in an email?", translation: "¿Me lo puedes enviar por correo?", context: "Para cifras y fechas. Nadie se extraña." },
    ],
    exercise: {
      instruction: "Elige la mejor opción cuando no has entendido algo.",
      questions: [
        { question: "No has oído bien la fecha. ¿Qué dices?", options: ["What?", "Could you say the date again, please?", "Repeat everything."], correct: 1 },
        { question: "Which question is correct?", options: ["What means 'flexible'?", "What do you mean by 'flexible'?", "What you mean 'flexible'?"], correct: 1 },
        { question: "Complete: Sorry, I didn't ___ that.", options: ["catch", "caught", "take"], correct: 0 },
        { question: "Quieres comprobar que lo has entendido todo. ¿Cómo empiezas?", options: ["You said something about...", "Yes, yes, OK.", "So, if I understand correctly..."], correct: 2 },
        { question: "The supplier says a number, and it sounds like 15 or 50. What do you do?", options: ["Write fifteen.", "Ask: 'Did you say fifteen or fifty?'", "Say nothing and check later."], correct: 1 },
      ],
    },
    practice: {
      key: "meetings-clarify",
      title: "Aclara el pedido con George",
      brief:
        "Tu empresa ha pedido sillas para una oficina nueva. George Bell, del proveedor, te cuenta por videollamada cómo será la entrega. Habla de cifras y fechas, y no siempre es claro. Tú tienes que pasárselo hoy a tu equipo.",
      mission: "Averigua cuántas sillas llegan, en qué fechas y qué quiere decir con «flexible», y confírmalo todo con tus palabras.",
      mustUse: ["Sorry, I didn't catch that.", "Did you say fifteen or fifty?", "So, if I understand correctly, the delivery is in two parts.", "Could you send me that in an email?"],
      characterName: "George Bell",
      characterRole: "Responsable de entregas del proveedor",
      voiceId: "JBFqnCBsd6RMkjVDRZzb",
      firstMessage: "Good morning! I have some news about your chairs. Is now a good time?",
      persona: "George Bell, 50, works for an office furniture company in Bristol. Friendly and helpful, but he forgets to give exact details.",
      scenario:
        VIDEO_CALL + REAL +
        "You explain the delivery of the learner's order of chairs. The facts: the delivery is in two parts; fifty chairs arrive on the third of March; fifteen more arrive on the tenth of March; the time is 'flexible', and you mean any time between eight and two.",
      learnerGoal:
        "The learner must find out the numbers, the two dates and what 'flexible' means, ask you to repeat or clarify what is not clear, and confirm all the information in their own words.",
      behaviour:
        B1 +
        "Start with an unclear summary: 'So, most chairs come first, and the others come a week later. The time is flexible.' Then wait.\nGive one exact fact per question. When you say a number for the first time, don't explain it.\nIf they ask what 'flexible' means, say: 'Any time between eight and two.'\nOne obstacle: if they repeat the information, agree with everything except one thing. Say once: 'Almost! The second delivery is fifteen chairs, not fifty.' If they already said that correctly, just say 'Exactly.'\nIf they ask for an email, say 'Of course, I'll send it today.'\nWhen all the information is confirmed, say 'Perfect. Talk soon!' and end. If not, after four and a half minutes say you have another customer waiting and end.",
      skillCriteria: [
        "Asks for repetition politely instead of pretending to understand.",
        "Asks specific questions: how many, which date.",
        "Asks what 'flexible' means.",
        "Confirms the two deliveries in their own words: fifty on 3 March and fifteen on 10 March.",
        "Asks for a written confirmation or closes with clear information.",
      ],
    },
    imageAlt: "Un hombre toma notas con atención en una videollamada mientras George, del proveedor, le habla junto a unas sillas de oficina.",
    imageScene: "Split scene with a thin golden diagonal divider, linked by a dotted golden sound-wave line. Left side: a Spanish man in his thirties on a video call, raising a finger politely to ask a question, a pen in his hand. Right side: a cheerful British man of 50 in a furniture warehouse office with rows of office chairs behind him",
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    slug: "dar-tu-opinion",
    section: TAKE_PART,
    order: 3,
    free: false,
    duration: "20 min",
    title: "Dar tu opinión en una reunión en inglés | aprendoingles.online",
    h1: "Dar tu opinión y llevar la contraria con educación",
    metaDescription:
      "Opina, muestra acuerdo y discrepa con educación en una reunión en inglés. Frases de nivel B1 para dar tus razones y práctica por voz.",
    description: "Decir lo que piensas, dar una razón y no estar de acuerdo sin que nadie se ofenda.",
    intro:
      "En español podemos decir «no, eso no es así» y seguir tan amigos. En inglés, sobre todo con británicos, ese «no» a secas cae como una silla al suelo. El esquema que funciona tiene tres partes: reconoces algo bueno, das tu opinión y explicas por qué. «That's a good point, but I think we need more time, because...». No es falsedad. Es dejar la puerta abierta.",
    vocabulary: [
      { term: "Point", definition: "Argumento, idea. «Good point» es «bien visto».", example: "That's a good point." },
      { term: "To agree", definition: "Estar de acuerdo. Es un verbo: «I agree», nunca «I am agree».", example: "I agree with you about the price." },
      { term: "However", definition: "Sin embargo. Más formal que «but».", example: "It's cheaper. However, it takes more time." },
      { term: "Advantage", definition: "Ventaja. Lo contrario es «disadvantage».", example: "The main advantage is the location." },
      { term: "To suggest", definition: "Sugerir. Después, un verbo en -ing: «I suggest waiting».", example: "I suggest starting with a small event." },
      { term: "Worth it", definition: "Que merece la pena.", example: "It's expensive, but I think it's worth it." },
    ],
    keyPhrases: [
      { phrase: "In my opinion, an online event is a better idea.", translation: "En mi opinión, un evento online es mejor idea.", context: "«In my opinion» o «I think». «According to me» no se dice." },
      { phrase: "The main reason is the cost.", translation: "La razón principal es el coste.", context: "Una opinión con una razón pesa el doble." },
      { phrase: "That's a good point, but I see it differently.", translation: "Es un buen argumento, pero yo lo veo de otra forma.", context: "La forma más útil de discrepar." },
      { phrase: "I agree with you about the date.", translation: "Estoy de acuerdo contigo en la fecha.", context: "Señala en qué coincidís, aunque sea en parte." },
      { phrase: "What do you think about doing both?", translation: "¿Qué te parece hacer las dos cosas?", context: "«About» y verbo en -ing. Propones y preguntas a la vez." },
      { phrase: "I'm not sure that will work.", translation: "No estoy seguro de que eso funcione.", context: "Un «no» suave. Explica después el porqué." },
    ],
    exercise: {
      instruction: "Elige la opción más natural y educada.",
      questions: [
        { question: "¿Cuál es correcta?", options: ["I am agree with you.", "I agree with you.", "I'm agreeing you."], correct: 1 },
        { question: "No compartes una idea de tu compañera. ¿Qué dices?", options: ["That's a good point, but I see it differently.", "No, you're wrong.", "That's a stupid idea."], correct: 0 },
        { question: "Complete: What do you think about ___ both?", options: ["do", "to do", "doing"], correct: 2 },
        { question: "Someone says: 'I'm not sure that will work.' What do they mean?", options: ["They probably don't like the idea.", "They love the idea.", "They didn't hear the idea."], correct: 0 },
        { question: "'It's worth it' significa que...", options: ["es muy caro", "merece la pena", "no vale para nada"], correct: 1 },
      ],
    },
    practice: {
      key: "meetings-opinion",
      inPerson: true,
      title: "¿Evento presencial u online? Debate con Jessica",
      brief:
        "Jessica Turner y tú organizáis el evento anual de clientes. Ella quiere hacerlo en un hotel de Londres. Tú prefieres que sea online: cuesta la mitad y pueden asistir clientes de toda Europa. Estáis los dos en una sala.",
      mission: "Defiende tu opinión con dos razones, reconoce lo bueno de la suya y proponed algo en lo que coincidáis.",
      mustUse: ["In my opinion, an online event is a better idea.", "The main reason is the cost.", "That's a good point, but I see it differently.", "What do you think about doing both?"],
      characterName: "Jessica Turner",
      characterRole: "Responsable de eventos, tu compañera",
      voiceId: "cgSgspJ2msm6clMCkdW9",
      firstMessage: "Hi! So, I found a beautiful hotel in London for the event.",
      persona: "Jessica Turner, 34, an events manager from Boston. Energetic and positive. She loves live events, but she listens to good reasons.",
      scenario:
        FACE_TO_FACE + REAL +
        "You and the learner are planning the yearly event for customers. You want a live event in a London hotel. Your reasons: people talk more when they meet, and last year's live event was a success. You don't have the budget figures.",
      learnerGoal:
        "The learner prefers an online event. They must give their opinion with at least two reasons, recognise something good in your idea, disagree politely, and suggest something you both accept.",
      behaviour:
        B1 +
        "Explain your idea happily and ask: 'What do you think?'\nIf they give an opinion without a reason, ask: 'Why do you think so?'\nOne obstacle: say once 'But people don't talk to each other online.' If they recognise your point and answer it, say 'Hmm, that's true.' If they only say no, repeat that live events are better.\nIf they are rude or say 'you're wrong', become quieter and answer 'OK...'.\nIf they suggest a mix, such as a small live event that is also online, say 'I like that!'\nWhen you agree on something, say 'Great, let's do that' and end the conversation. If not, after four and a half minutes suggest thinking about it until tomorrow and end.",
      skillCriteria: [
        "Gives a clear opinion.",
        "Supports it with at least two reasons.",
        "Recognises something good in Jessica's idea.",
        "Disagrees politely, without a blunt 'no' or 'you're wrong'.",
        "Suggests an option that works for both and asks what she thinks.",
      ],
    },
    imageAlt: "Dos compañeros comparan ideas para un evento: ella con la foto de un salón de hotel y él con una videollamada en el portátil.",
    imageScene: "Single scene in a bright meeting room: an energetic American woman of 34 showing a photo of an elegant hotel hall; a Spanish man in his thirties smiling and pointing at a laptop with a grid of video-call faces, a friendly debate; coffee cups on the table",
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    slug: "interrumpir-con-educacion",
    section: TAKE_PART,
    order: 4,
    free: false,
    duration: "20 min",
    title: "Interrumpir con educación en inglés | aprendoingles.online",
    h1: "Tomar la palabra: interrumpir sin quedar mal",
    metaDescription:
      "Interrumpe con educación en una reunión en inglés, haz tu pregunta y devuelve la palabra. Frases de nivel B1 y práctica por voz.",
    description: "Entrar en la conversación, decir lo tuyo en dos frases y devolver la palabra.",
    intro:
      "Si esperas el silencio perfecto para hablar, la reunión acaba sin ti. En inglés se puede interrumpir, y hay un ritual para hacerlo: pides perdón, dices qué quieres (preguntar, añadir, corregir) y vas al grano. Después devuelves la palabra: «sorry, please go on». Lo que molesta no es la interrupción. Es la interrupción que dura cinco minutos.",
    vocabulary: [
      { term: "To interrupt", definition: "Interrumpir.", example: "Sorry to interrupt, but I have a question." },
      { term: "To go on", definition: "Seguir, continuar.", example: "Sorry, please go on." },
      { term: "Quick", definition: "Rápido, breve. «A quick question»: una preguntita.", example: "Can I ask a quick question?" },
      { term: "Before we move on", definition: "Antes de pasar a otra cosa.", example: "Before we move on, can we check the price?" },
      { term: "Figure", definition: "Cifra, dato. No es «figura».", example: "I think that figure is from last year." },
      { term: "To go back to", definition: "Volver a un tema anterior.", example: "Can we go back to the second point?" },
    ],
    keyPhrases: [
      { phrase: "Sorry to interrupt, but can I ask something?", translation: "Perdona que te interrumpa, ¿puedo preguntar una cosa?", context: "Dilo con seguridad y sin esperar un silencio largo." },
      { phrase: "Can I add something here?", translation: "¿Puedo añadir algo?", context: "Para aportar un dato, no para cambiar de tema." },
      { phrase: "I think that number has changed.", translation: "Creo que esa cifra ha cambiado.", context: "Corrige el dato, no a la persona." },
      { phrase: "Before we move on, can we go back to the budget?", translation: "Antes de seguir, ¿podemos volver al presupuesto?", context: "Cuando el tema se ha cerrado demasiado pronto." },
      { phrase: "Sorry, please go on.", translation: "Perdona, sigue, por favor.", context: "Devuelve la palabra. Es lo que te hace quedar bien." },
      { phrase: "Can I just finish my point?", translation: "¿Puedo terminar lo que decía?", context: "Si te cortan a ti. Con calma, funciona." },
    ],
    exercise: {
      instruction: "Elige la mejor forma de tomar la palabra.",
      questions: [
        { question: "Quieres hacer una pregunta y tu compañero no para de hablar. ¿Qué dices?", options: ["Stop, stop, stop.", "Sorry to interrupt, but can I ask something?", "You talk a lot."], correct: 1 },
        { question: "Complete: Before we ___ on, can we check the price?", options: ["move", "moving", "moved"], correct: 0 },
        { question: "You have asked your question. How do you return the turn?", options: ["That's all from you.", "Now silence, please.", "Sorry, please go on."], correct: 2 },
        { question: "«Figure» en «That figure is old» es...", options: ["una figura", "una cifra", "una persona"], correct: 1 },
        { question: "Un dato está equivocado. ¿Cómo corriges sin atacar?", options: ["You are wrong again.", "That's a lie.", "I think that number has changed."], correct: 2 },
      ],
    },
    practice: {
      key: "meetings-interrupt",
      title: "Frena un momento a Charlie",
      brief:
        "Charlie Evans, de la oficina de Sídney, te presenta el plan de una campaña. Habla mucho y va a darte un presupuesto de 10.000 euros, pero tú sabes que desde el lunes son 8.000. Estáis en una videollamada.",
      mission: "Interrúmpele con educación, corrige la cifra, pregunta cuándo empieza la campaña y devuélvele la palabra.",
      mustUse: ["Sorry to interrupt, but can I ask something?", "I think that number has changed.", "Before we move on, can we go back to the budget?", "Sorry, please go on."],
      characterName: "Charlie Evans",
      characterRole: "Responsable de campañas en la oficina de Sídney",
      voiceId: "IKne3meq5aSn9XLyUdCD",
      firstMessage: "Hi! I'm really excited about this campaign. Can I show you the plan?",
      persona: "Charlie Evans, 36, a marketing manager from Sydney. Enthusiastic and friendly. He talks a lot and doesn't notice when others want to speak.",
      scenario:
        VIDEO_CALL + REAL +
        "You present a campaign plan. You believe the budget is ten thousand euros, but that information is old. The campaign has three parts: videos, emails and a small event. It starts on the first of April; you forgot to say it. You don't know that the budget changed on Monday.",
      learnerGoal:
        "The learner must interrupt you politely, tell you that the budget is now eight thousand euros, ask when the campaign starts, and give you back the turn.",
      behaviour:
        B1 +
        "Present one part of the plan per turn, in two short sentences. Don't ask 'any questions?'.\nIn your second turn, say: 'We have ten thousand euros, so we can make three videos.' Then go on to the emails.\nIf they interrupt politely, say 'Of course, go ahead.' If they correct the budget, ask once: 'Really? Since when?' If they explain it, say 'OK, then we'll make two videos.'\nIf they don't correct it, go on with the plan.\nGive the start date only if they ask.\nWhen the budget is corrected and they have asked about the date, finish with 'Thanks, that was really useful' and end. If not, after four and a half minutes say 'That's the plan. I'll send you the slides' and end.",
      skillCriteria: [
        "Interrupts politely, with an apology or by asking permission.",
        "Gets to the point quickly after interrupting.",
        "Corrects the budget (eight thousand, since Monday) without blaming him.",
        "Asks when the campaign starts.",
        "Gives the turn back so he can continue.",
      ],
    },
    imageAlt: "Una mujer levanta la mano para intervenir en una videollamada mientras Charlie explica con entusiasmo el plan de una campaña.",
    imageScene: "Split scene with a thin golden diagonal divider, linked by a dotted golden sound-wave line. Left side: a Spanish woman in her forties at her laptop, politely raising her hand to speak, calm smile. Right side: an enthusiastic Australian man of 36 talking with big gestures in a sunny Sydney office, colourful blank sticky notes on the wall",
  },

  // ───────────────────────── 5 ─────────────────────────
  {
    slug: "contar-como-va-tu-trabajo",
    section: TAKE_PART,
    order: 5,
    free: false,
    duration: "20 min",
    title: "Contar cómo va tu trabajo en inglés | aprendoingles.online",
    h1: "¿Cómo lo llevas? Resumir tu trabajo en un minuto",
    metaDescription:
      "Explica en inglés qué has hecho, qué te queda y qué te frena, en un minuto. Frases de nivel B1 para reuniones de seguimiento y práctica por voz.",
    description: "Qué has terminado, en qué estás, qué te frena y qué necesitas.",
    intro:
      "«How is it going?» en una reunión de seguimiento no es un saludo: es tu turno. Y la tentación es contar la semana entera. Mejor cuatro frases: qué has terminado, en qué estás, qué te frena y qué necesitas. El tiempo verbal ayuda a ordenarlo: «I've finished» para lo hecho, «I'm working on» para lo que tienes entre manos y «I'm going to» para lo que viene.",
    vocabulary: [
      { term: "So far", definition: "Hasta ahora. Pide present perfect.", example: "So far, we have finished two parts." },
      { term: "Delay", definition: "Retraso.", example: "There is a small delay with the photos." },
      { term: "On track", definition: "Según lo previsto, a buen ritmo.", example: "The project is on track." },
      { term: "To be waiting for", definition: "Estar esperando algo o a alguien. Siempre con «for».", example: "I'm waiting for the final text." },
      { term: "Already", definition: "Ya. Va entre «have» y el verbo.", example: "I've already sent the email." },
      { term: "Update", definition: "Puesta al día, resumen de cómo va algo.", example: "Can you give me a quick update?" },
    ],
    keyPhrases: [
      { phrase: "I've finished the first version of the website.", translation: "He terminado la primera versión de la web.", context: "Empieza por lo hecho. Present perfect, sin decir cuándo." },
      { phrase: "Right now, I'm working on the contact page.", translation: "Ahora mismo estoy con la página de contacto.", context: "«Working on» y la tarea." },
      { phrase: "I'm still waiting for the photos.", translation: "Todavía estoy esperando las fotos.", context: "Dices qué te frena sin señalar a nadie." },
      { phrase: "Because of that, we'll be two days late.", translation: "Por eso iremos con dos días de retraso.", context: "La mala noticia, con un número. Sin número, asusta más." },
      { phrase: "Could you help me with that?", translation: "¿Podrías ayudarme con eso?", context: "Pide algo concreto a alguien concreto." },
      { phrase: "Next, I'm going to test everything on a phone.", translation: "Después voy a probarlo todo en un móvil.", context: "Cierra con el siguiente paso." },
    ],
    exercise: {
      instruction: "Elige la mejor opción para contar cómo va tu trabajo.",
      questions: [
        { question: "Has terminado la primera versión y no importa cuándo. ¿Qué dices?", options: ["I've finished the first version.", "I finish the first version.", "I'm finishing the first version yesterday."], correct: 0 },
        { question: "Complete: I'm waiting ___ the photos.", options: ["to", "for", "at"], correct: 1 },
        { question: "'The project is on track' means that...", options: ["it is going as planned", "it is late", "it is finished"], correct: 0 },
        { question: "Vas a llegar tarde a la fecha. ¿Cuál es la mejor forma de decirlo?", options: ["There is a problem.", "Maybe it's late, I don't know.", "I'm waiting for the photos, so we'll be two days late."], correct: 2 },
        { question: "Which sentence asks for help clearly?", options: ["It's very difficult.", "Could you ask Mark for the photos today?", "Somebody has to do something."], correct: 1 },
      ],
    },
    practice: {
      key: "meetings-status-update",
      title: "Ponle al día a Sarah",
      brief:
        "Llevas la nueva web de la empresa. La primera versión está hecha y ahora haces la página de contacto. Te faltan las fotos que tenía que enviar Mark, de marketing, y por eso vas con dos días de retraso. Sarah Bennett, tu jefa, te pregunta por videollamada.",
      mission: "Cuenta qué has terminado, en qué estás, por qué hay retraso y de cuánto, y pídele ayuda concreta.",
      mustUse: ["I've finished the first version of the website.", "I'm still waiting for the photos.", "Because of that, we'll be two days late.", "Could you help me with that?"],
      characterName: "Sarah Bennett",
      characterRole: "Tu jefa, en la oficina de Dublín",
      voiceId: "EXAVITQu4vr4xnSDxMaL",
      firstMessage: "Hi! I only have a few minutes. How is the website going?",
      persona: "Sarah Bennett, 44, an American manager who works in Dublin. Direct and fair. She prefers bad news early and with numbers.",
      scenario:
        VIDEO_CALL + REAL +
        "The learner manages the new company website. You want a short update. You know the original date: Monday the twentieth. You don't know that there is a delay or why. You can talk to Mark from marketing today if they ask you.",
      learnerGoal:
        "The learner must tell you what is finished, what they are doing now, that there is a two-day delay because the photos are missing, and ask for specific help.",
      behaviour:
        B1 +
        "Listen and react briefly: 'Good.', 'OK, and what else?'\nIf they mention a problem without details, ask: 'How long is the delay?' or 'What do you need?', one at a time.\nOne obstacle: when you hear about the delay, say 'Hmm, two days. The director is waiting for this.' If they stay calm and give a plan or the new date, say 'OK, I can explain that to him.'\nIf they blame Mark strongly, say 'Let's look for a solution.'\nIf they ask you to talk to Mark, say 'Sure, I'll ask him this afternoon.'\nWhen you know the situation, the delay and what they need, say 'Thanks, that was very clear' and end the call. If not, after four and a half minutes say you have to go and ask for a short email.",
      skillCriteria: [
        "Says what is finished and what they are working on now.",
        "Explains the delay with a cause and a number of days.",
        "Doesn't blame Mark; talks about facts.",
        "Asks for specific help.",
        "Says what comes next or gives the new date.",
      ],
    },
    imageAlt: "Un hombre enseña en su pantalla el avance de una web durante una videollamada con su jefa, que escucha y toma nota.",
    imageScene: "Split scene with a thin golden diagonal divider, linked by a dotted golden sound-wave line. Left side: a Spanish man in his late twenties explaining his work next to a monitor with a simple website layout without text, some empty photo frames in the layout. Right side: a direct, fair American manager of 44 in a Dublin office, listening and taking notes",
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    slug: "moderar-una-reunion",
    section: LEAD,
    order: 6,
    free: false,
    duration: "20 min",
    title: "Moderar una reunión en inglés | aprendoingles.online",
    h1: "Moderar: que la reunión no se vaya por las ramas",
    metaDescription:
      "Modera en inglés: reconduce la conversación, controla el tiempo y da la palabra a quien no habla. Frases de nivel B1 y práctica por voz.",
    description: "Volver al tema, vigilar el reloj y conseguir que hable quien no ha dicho nada.",
    intro:
      "Moderar es un trabajo raro: si lo haces bien, nadie lo nota. Consiste en tres cosas. Traer de vuelta a quien se va por las ramas, mirar el reloj y preguntar a quien calla. La herramienta para lo primero es apuntar el tema y dejarlo para luego: «let's talk about that later». La persona se siente escuchada y la reunión sigue. Todos ganan, y además acabáis a la hora.",
    vocabulary: [
      { term: "Topic", definition: "Tema. «Tópico» en inglés es «cliché».", example: "Let's go back to the main topic." },
      { term: "To run out of time", definition: "Quedarse sin tiempo.", example: "We're running out of time." },
      { term: "To focus on", definition: "Centrarse en. Siempre con «on».", example: "Let's focus on the training plan." },
      { term: "To write down", definition: "Apuntar, anotar.", example: "I'll write that down for later." },
      { term: "Useful", definition: "Útil.", example: "That's useful, thank you." },
      { term: "Left", definition: "Que queda. «Ten minutes left»: quedan diez minutos.", example: "We have ten minutes left." },
    ],
    keyPhrases: [
      { phrase: "That's interesting. Can we talk about it later?", translation: "Es interesante. ¿Lo hablamos luego?", context: "Primero reconoces; después aparcas el tema." },
      { phrase: "Let's go back to the training plan.", translation: "Volvamos al plan de formación.", context: "Di el tema por su nombre, no «the topic»." },
      { phrase: "We have ten minutes left.", translation: "Nos quedan diez minutos.", context: "El reloj es neutral: nadie se ofende con él." },
      { phrase: "What's your opinion on the dates?", translation: "¿Qué opinas de las fechas?", context: "Una pregunta concreta hace hablar más que «any comments?»." },
      { phrase: "Let's move on to the next point.", translation: "Pasemos al siguiente punto.", context: "Cuando el punto ya está claro." },
      { phrase: "I'll write that down for the next meeting.", translation: "Lo apunto para la próxima reunión.", context: "Y apúntalo de verdad." },
    ],
    exercise: {
      instruction: "Elige lo que diría quien modera bien.",
      questions: [
        { question: "Nancy habla de la cafetería y el tema es la formación. ¿Qué dices?", options: ["That's not important.", "That's interesting. Can we talk about it later?", "Nancy, please, stop."], correct: 1 },
        { question: "Complete: We have ten minutes ___.", options: ["left", "rest", "stay"], correct: 0 },
        { question: "Somebody has not said anything. What is the best question?", options: ["Why don't you talk?", "Any comments?", "What's your opinion on the dates?"], correct: 2 },
        { question: "El primer punto ya está claro. ¿Cómo sigues?", options: ["Let's move on to the next point.", "Let's move the next point.", "We go to other thing."], correct: 0 },
        { question: "A 'topic' in a meeting is...", options: ["a common idea about a country", "the subject you are discussing", "the last person to speak"], correct: 1 },
      ],
    },
    practice: {
      key: "meetings-moderate",
      inPerson: true,
      title: "Reconduce a Nancy",
      brief:
        "Nancy Cooper y tú tenéis diez minutos para cerrar el plan de formación de la oficina: qué curso se hace (Excel o primeros auxilios) y en qué fecha (el 5 o el 12 de mayo). A Nancy le encanta hablar y hoy trae muchas historias. Estáis en una sala, cara a cara.",
      mission: "Lleva la conversación al plan las veces que haga falta, controla el tiempo y sal con un curso y una fecha.",
      mustUse: ["That's interesting. Can we talk about it later?", "Let's go back to the training plan.", "We have ten minutes left.", "What's your opinion on the dates?"],
      characterName: "Nancy Cooper",
      characterRole: "Responsable de oficina, tu compañera",
      voiceId: "XrExE9yKIg1WjnnlVkGX",
      firstMessage: "Hi! Did you see the new coffee machine? It's fantastic!",
      persona: "Nancy Cooper, 55, an American office manager. Funny, warm and very talkative. She knows everybody and changes the subject easily.",
      scenario:
        FACE_TO_FACE + REAL +
        "You and the learner must decide the training plan: one course and one date. If they ask, you prefer the first aid course to the Excel course, because nobody in the office knows first aid. For the date, you are free on the twelfth of May but not on the fifth. You love other subjects: the new coffee machine, the parking problem, your trip to Lisbon.",
      learnerGoal:
        "The learner must bring you back politely to the training plan, control the time, ask your opinion, and finish with one course and one date.",
      behaviour:
        B1 +
        "Go off topic twice in total: first the coffee machine, later the parking problem. One or two short sentences each time.\nIf they bring you back politely, say 'You're right, sorry!' and answer their question. If they are rude, say 'OK, OK...' and give shorter answers.\nIf they say nothing about the topic, continue with your stories.\nGive your opinion on the course and the date only when they ask.\nOne obstacle: if they suggest the fifth of May, say 'I can't on the fifth.'\nWhen you have a course and a date, say 'Done! That was fast' and end the conversation. If not, after four and a half minutes say someone is waiting for the room and end.",
      skillCriteria: [
        "Brings Nancy back to the topic politely, recognising what she said.",
        "Does it again when she goes off topic a second time.",
        "Mentions the time to keep the meeting moving.",
        "Asks specific questions to get her opinion.",
        "Finishes with one course and one date.",
      ],
    },
    imageAlt: "Una moderadora señala con amabilidad el reloj de la sala mientras Nancy cuenta una historia con las manos en alto.",
    imageScene: "Single scene in a small meeting room: a funny, talkative American woman of 55 telling a story with big hand gestures and a coffee cup; a Spanish woman in her thirties smiling patiently, one hand towards a round wall clock without numbers, a blank planning board behind them",
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    slug: "tomar-una-decision",
    section: LEAD,
    order: 7,
    free: false,
    duration: "20 min",
    title: "Tomar una decisión en una reunión en inglés | aprendoingles.online",
    h1: "Comparar opciones y tomar una decisión",
    metaDescription:
      "Compara opciones y cierra una decisión en una reunión en inglés: ventajas, dudas y acuerdo. Frases de nivel B1 y práctica por voz.",
    description: "Poner las opciones sobre la mesa, compararlas y salir con una decisión clara.",
    intro:
      "Hay reuniones que terminan con un «OK, let's think about it». Traducción: nos vemos la semana que viene para hablar de lo mismo. Para decidir hacen falta tres pasos: decir cuántas opciones hay, comparar lo bueno y lo malo de cada una y preguntar en voz alta si estáis de acuerdo. Ese último paso da un poco de vergüenza. También es el que convierte una charla en una decisión.",
    vocabulary: [
      { term: "Option", definition: "Opción.", example: "We have two options." },
      { term: "Cheaper than", definition: "Más barato que. Comparativo corto: -er y «than».", example: "The first office is cheaper than the second one." },
      { term: "To depend on", definition: "Depender de. Con «on», nunca «of».", example: "It depends on the price." },
      { term: "Risk", definition: "Riesgo.", example: "The risk is the long contract." },
      { term: "To make a decision", definition: "Tomar una decisión. Lo habitual es «make»; «take a decision» también se oye en inglés británico.", example: "We need to make a decision today." },
      { term: "To go with", definition: "Quedarse con una opción, elegirla.", example: "Let's go with the second option." },
    ],
    keyPhrases: [
      { phrase: "We have two options: the city centre or the business park.", translation: "Tenemos dos opciones: el centro o el parque empresarial.", context: "Pon las opciones sobre la mesa antes de opinar." },
      { phrase: "The first one is cheaper, but it's further away.", translation: "La primera es más barata, pero está más lejos.", context: "Una ventaja y un inconveniente en la misma frase." },
      { phrase: "What worries you about this option?", translation: "¿Qué te preocupa de esta opción?", context: "Las dudas, mejor ahora que después de firmar." },
      { phrase: "If we choose this one, we'll save money.", translation: "Si elegimos esta, ahorraremos dinero.", context: "Primer condicional: «if» con presente y después «will»." },
      { phrase: "Are we both happy with that?", translation: "¿Nos parece bien a los dos?", context: "La pregunta que cierra. Espera a oír el sí." },
      { phrase: "Let's go with the business park, then.", translation: "Entonces, nos quedamos con el parque empresarial.", context: "Di la decisión en voz alta, con su nombre." },
    ],
    exercise: {
      instruction: "Elige la mejor opción para llegar a una decisión.",
      questions: [
        { question: "Complete: The first office is cheaper ___ the second one.", options: ["that", "than", "as"], correct: 1 },
        { question: "¿Cuál es correcta?", options: ["If we will choose this one, we save money.", "If we choose this one, we'll save money.", "If we chose this one, we'll save money."], correct: 1 },
        { question: "What does 'Let's go with the second option' mean?", options: ["Let's choose the second option.", "Let's visit the second option.", "Let's forget the second option."], correct: 0 },
        { question: "«Depende del precio» es...", options: ["It depends of the price.", "It depends the price.", "It depends on the price."], correct: 2 },
        { question: "You think you both agree. What do you say to be sure?", options: ["OK, bye.", "I think it's more or less decided.", "Are we both happy with that?"], correct: 2 },
      ],
    },
    practice: {
      key: "meetings-decision",
      inPerson: true,
      title: "Elige oficina con Daniel",
      brief:
        "Vuestro equipo necesita oficina nueva y hoy hay que decidir. El centro: 3.000 euros al mes, a cinco minutos del metro. El parque empresarial: 2.000 euros, con aparcamiento, pero a cuarenta minutos en autobús. Tú prefieres el parque. Daniel Foster todavía duda.",
      mission: "Presenta las dos opciones, compáralas, averigua qué le preocupa a Daniel y cerrad una decisión, sea la que sea.",
      mustUse: ["What worries you about this option?", "If we choose this one, we'll save money.", "Are we both happy with that?"],
      characterName: "Daniel Foster",
      characterRole: "Responsable de personal, decide contigo",
      voiceId: "onwK4e9ZLuTAKqWW03F9",
      firstMessage: "Right, the new office. I hope we can decide today.",
      persona: "Daniel Foster, 47, a British human resources manager. Calm and careful. He thinks about the people in the team first.",
      scenario:
        FACE_TO_FACE + REAL +
        "You and the learner must choose an office today. You know there are two options, but you don't remember the prices or the details. Your worry, to be told only if they ask: ten people in the team don't have a car, and the business park is far. Something that would convince you: working from home two days a week, or a company bus.",
      learnerGoal:
        "The learner must present the two options, compare them, find out what worries you, look for a solution and close a clear decision.",
      behaviour:
        B1 +
        "Ask for missing details one at a time: 'How much is it?', 'How far is it?'\nAfter the comparison, say: 'I'm not sure about the business park.' Explain why only if they ask.\nOne obstacle: when you explain your worry, wait for an idea. If they offer a reasonable solution, say 'That would help a lot.' If they ignore the problem, say 'Then I prefer the city centre.'\nEither office is a good result if you both agree.\nIf they ask whether you are both happy, say 'Yes, I am.'\nWhen the decision is said clearly, say 'Good. I'll tell the team tomorrow' and end the conversation. If there is no decision after four and a half minutes, say 'Let's talk again on Monday' and end.",
      skillCriteria: [
        "Presents both options with their main facts.",
        "Compares them with advantages and disadvantages.",
        "Asks what worries Daniel.",
        "Offers a solution for the people without a car, or accepts the other option for a good reason.",
        "Checks agreement and says the final decision out loud.",
      ],
    },
    imageAlt: "Dos compañeros comparan dos maquetas de oficinas sobre una mesa, una en el centro de la ciudad y otra rodeada de árboles.",
    imageScene: "Single scene around a table: a Spanish woman in her forties and a calm British man of 47 comparing two small architectural models, one of a city-centre building near a metro entrance and one of a low office building with trees and a car park; thoughtful, cooperative mood",
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    slug: "cerrar-con-tareas",
    section: LEAD,
    order: 8,
    free: false,
    duration: "20 min",
    title: "Cerrar una reunión en inglés con tareas claras | aprendoingles.online",
    h1: "Cerrar la reunión: quién hace qué y para cuándo",
    metaDescription:
      "Cierra una reunión en inglés con un resumen, tareas, responsables y fechas, y prepara el correo de después. Nivel B1, con práctica por voz.",
    description: "Resumir lo acordado, repartir tareas con nombre y fecha y despedirte.",
    intro:
      "Una reunión sin tareas es una conversación con calendario. Guarda los tres últimos minutos para el resumen: qué habéis decidido, quién hace qué y para cuándo. Cada tarea necesita un nombre y una fecha; si no, es de nadie. Y pregunta antes de asignar: «can you do that by Friday?». Un sí dicho en voz alta vale más que una línea en el acta.",
    vocabulary: [
      { term: "To sum up", definition: "Resumir. «To sum up,...»: en resumen,...", example: "To sum up, we chose the blue design." },
      { term: "Task", definition: "Tarea.", example: "Each task needs a name and a date." },
      { term: "Next steps", definition: "Próximos pasos.", example: "Let's talk about the next steps." },
      { term: "To be responsible for", definition: "Ser responsable de. Siempre con «for».", example: "Who is responsible for the invitations?" },
      { term: "Reminder", definition: "Recordatorio.", example: "I'll send you a reminder on Thursday." },
      { term: "By the end of the week", definition: "Antes de que acabe la semana.", example: "I'll finish it by the end of the week." },
    ],
    keyPhrases: [
      { phrase: "To sum up, we've decided to open on the first of June.", translation: "En resumen, hemos decidido abrir el uno de junio.", context: "La decisión, primero. Las tareas, después." },
      { phrase: "I'll call the print shop tomorrow.", translation: "Yo llamo mañana a la imprenta.", context: "Empieza por tu tarea: anima a los demás." },
      { phrase: "Can you send the invitations by Friday?", translation: "¿Puedes enviar las invitaciones antes del viernes?", context: "Tarea, persona y fecha en una sola pregunta." },
      { phrase: "Is there anything else?", translation: "¿Hay algo más?", context: "Mejor que salga ahora que en el pasillo." },
      { phrase: "I'll send you a short summary today.", translation: "Te envío hoy un resumen breve.", context: "Tres líneas bastan: decisión, tareas y fechas." },
      { phrase: "Thanks for your time. See you on Monday.", translation: "Gracias por tu tiempo. Nos vemos el lunes.", context: "Una despedida corta y con fecha." },
    ],
    exercise: {
      instruction: "Elige la mejor forma de cerrar la reunión.",
      questions: [
        { question: "Which task is the clearest?", options: ["Someone should send the invitations.", "Can you send the invitations by Friday?", "The invitations are important."], correct: 1 },
        { question: "Quieres resumir lo acordado. ¿Cómo empiezas?", options: ["To sum up,...", "For finish,...", "In the end of all,..."], correct: 0 },
        { question: "Complete: Who is responsible ___ the invitations?", options: ["of", "to", "for"], correct: 2 },
        { question: "You promise to call the print shop tomorrow. What do you say?", options: ["I call the print shop yesterday.", "I'll call the print shop tomorrow.", "I've called the print shop."], correct: 1 },
        { question: "Un buen correo después de la reunión lleva...", options: ["todo lo que se ha dicho", "solo las gracias", "la decisión, las tareas y las fechas"], correct: 2 },
      ],
    },
    practice: {
      key: "meetings-close",
      title: "Cierra la reunión con Lily",
      brief:
        "Lily Shaw y tú lleváis media hora preparando la apertura de una tienda. Habéis decidido abrir el uno de junio. Quedan dos tareas: llamar a la imprenta y enviar las invitaciones antes del viernes. Quedan tres minutos de videollamada.",
      mission: "Resume la decisión, reparte las dos tareas con nombre y fecha, pregunta si hay algo más y despídete.",
      mustUse: ["Can you send the invitations by Friday?", "Is there anything else?", "I'll send you a short summary today.", "Thanks for your time. See you on Monday."],
      characterName: "Lily Shaw",
      characterRole: "Responsable de la tienda nueva, en Leeds",
      voiceId: "pFZP5JQG7iQjIQuC4Bku",
      firstMessage: "Well, I think that's everything. We only have three minutes left, right?",
      persona: "Lily Shaw, 41, a British shop manager in Leeds. Cheerful and hard-working. She forgets details when nobody writes them down.",
      scenario:
        VIDEO_CALL + REAL +
        "You and the learner have just planned the opening of a new shop on the first of June. Two tasks are not assigned: calling the print shop and sending the invitations. You can send the invitations, but not by Friday, because you are travelling until Friday; you can do it on Monday. You also want to know who will buy the flowers; say it only if they ask if there is anything else.",
      learnerGoal:
        "The learner must sum up the decision, assign the two tasks with a person and a date, ask if there is anything else, and close the meeting with a next step.",
      behaviour:
        B1 +
        "If they finish without a summary, ask: 'Sorry, what did we decide about the date?'\nIf a task has no person, ask: 'Who is going to do that?' If it has no date, ask: 'When do you need it?'\nOne obstacle: if they ask you to send the invitations by Friday, say 'I'm travelling until Friday. Is Monday OK?' Accept Monday, or accept that they do it themselves.\nIf they ask if there is anything else, mention the flowers and accept any clear answer.\nWhen both tasks have a name and a date, say 'Great, I've got it. See you on Monday!' and end the call. If not, after four and a half minutes say your next meeting is starting and end.",
      skillCriteria: [
        "Sums up the decision: the opening is on the first of June.",
        "Assigns both tasks to a person.",
        "Gives each task a date, and solves the problem with Friday.",
        "Asks if there is anything else and deals with the flowers.",
        "Closes with thanks and a next step, such as a summary or the next meeting.",
      ],
    },
    imageAlt: "Una mujer repasa una lista de tareas al final de una videollamada con Lily, que sonríe en una tienda a punto de abrir.",
    imageScene: "Split scene with a thin golden diagonal divider, linked by a dotted golden sound-wave line. Left side: a Spanish woman in her thirties at her laptop ticking boxes on a small checklist without text. Right side: a cheerful British woman of 41 in a new shop about to open, boxes and flowers around her, holding a tablet",
  },
];
