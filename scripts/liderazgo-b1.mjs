/**
 * «Inglés para liderazgo», nivel B1: 8 lecciones de habilidades para llevar
 * equipos, cada una con su práctica por voz. Fuente única; se sube con
 * scripts/seed-lecciones.mjs. Criterios de nivel: frases clave de 15 palabras
 * como máximo, ejemplos de 16 y un solo contratiempo por conversación.
 */
export const COURSE_REF = "course-ingles-para-liderazgo";
export const ID_PREFIX = "lesson-liderazgo";

const B1 =
  "LANGUAGE LEVEL: the learner has intermediate (B1) English. Use common words and one or two short sentences per turn, 20 words at most. Ask one thing at a time. No idioms. If they don't understand, say it again with simpler words. Be patient with pauses. ";
const FACE_TO_FACE =
  "This is a FACE-TO-FACE conversation in an office, not a phone call: never mention phones, calls or hanging up. ";
const VIDEO_CALL = "This is a one-to-one video call for work. ";
const REAL =
  "You are a real person at work: never mention AI, role-play or characters, and never correct the learner's English. ";

const CONNECT = "Conectar con tu equipo";
const LEAD = "El día a día con tu equipo";
const HARD = "Conversaciones difíciles";

export const lessons = [
  // ───────────────────────── 1 ─────────────────────────
  {
    slug: "presentarte-a-tu-equipo",
    section: CONNECT,
    order: 1,
    free: true,
    duration: "20 min",
    title: "Presentarte a tu equipo en inglés | aprendoingles.online",
    h1: "Presentarte a tu nuevo equipo en inglés",
    metaDescription:
      "Preséntate como responsable de un equipo en inglés: quién eres, cómo trabajas y qué preguntar en la primera conversación. Nivel B1, con práctica por voz.",
    description:
      "Quién eres, cómo te gusta trabajar y qué preguntar en la primera conversación con alguien de tu equipo.",
    intro:
      "La primera conversación con tu equipo no va de tu currículum. Va de que la otra persona salga pensando «con esta persona se puede hablar». Funciona un reparto sencillo: un minuto sobre ti y el resto, preguntas. Cuenta de dónde vienes, di cómo te gusta trabajar y pregunta qué necesita de ti. No hace falta un inglés brillante. Hace falta curiosidad.",
    vocabulary: [
      { term: "Team lead", definition: "Responsable de un equipo. Suena más cercano que «boss».", example: "I'm the new team lead." },
      { term: "Background", definition: "Tu trayectoria: de dónde vienes en lo profesional.", example: "My background is in marketing." },
      { term: "To look forward to + -ing", definition: "Tener ganas de. Ojo: después va el verbo en -ing.", example: "I'm looking forward to working with you." },
      { term: "One-to-one", definition: "Reunión de dos: tú y una persona de tu equipo.", example: "Let's have a one-to-one every two weeks." },
      { term: "To be in charge of", definition: "Encargarse de algo, ser responsable de ello.", example: "Are you in charge of the website?" },
      { term: "To get to know", definition: "Ir conociendo a alguien. «To know» es conocer ya; «to get to know», el proceso.", example: "I want to get to know the team first." },
    ],
    keyPhrases: [
      { phrase: "Hi, I'm Marta. I'm the new team lead.", translation: "Hola, soy Marta. Soy la nueva responsable del equipo.", context: "Nombre y puesto. Con eso basta para empezar." },
      { phrase: "I've worked in sales for six years.", translation: "Llevo seis años trabajando en ventas.", context: "Present perfect con «for», porque sigues en ello. «I work since six years» no existe." },
      { phrase: "What are you working on at the moment?", translation: "¿En qué estás trabajando ahora mismo?", context: "La pregunta más fácil de contestar. Rompe el hielo sola." },
      { phrase: "What do you like most about your job?", translation: "¿Qué es lo que más te gusta de tu trabajo?", context: "Te dice qué motiva a esa persona." },
      { phrase: "What do you need from me?", translation: "¿Qué necesitas de mí?", context: "La pregunta que casi nadie hace en la primera reunión." },
      { phrase: "Let's talk again next week.", translation: "Volvamos a hablar la semana que viene.", context: "Cierra con un siguiente paso concreto." },
    ],
    exercise: {
      instruction: "Elige la mejor opción para tu primera conversación con el equipo.",
      questions: [
        { question: "Llevas seis años en ventas y sigues en ello. ¿Cómo lo dices?", options: ["I work in sales since six years.", "I've worked in sales for six years.", "I'm working in sales six years ago."], correct: 1 },
        { question: "Complete: I'm looking forward to ___ with you.", options: ["work", "worked", "working"], correct: 2 },
        { question: "Emma says: 'I'm in charge of the website.' What does she mean?", options: ["She pays for the website.", "She is responsible for the website.", "She wants to change the website."], correct: 1 },
        { question: "Quieres saber qué espera de ti. ¿Qué preguntas?", options: ["What do you need from me?", "What is your problem?", "Why do you need me?"], correct: 0 },
        { question: "What is a good way to finish the conversation?", options: ["That's all. Bye.", "You can go now.", "Let's talk again next week."], correct: 2 },
      ],
    },
    practice: {
      key: "leadership-first-chat",
      title: "Tu primera conversación con Emma",
      brief:
        "Es tu primer día como responsable de un equipo de diseño repartido entre España y el Reino Unido. Emma Clarke lleva tres años en la empresa. Os conocéis hoy por videollamada y ella no sabe todavía qué esperar de ti.",
      mission: "Preséntate, interésate por su trabajo, pregúntale qué necesita de ti y acordad cuándo volvéis a hablar.",
      mustUse: ["What are you working on at the moment?", "What do you like most about your job?", "What do you need from me?", "Let's talk again next week."],
      characterName: "Emma Clarke",
      characterRole: "Diseñadora de tu equipo, en Mánchester",
      voiceId: "Xb7hH8MSUJpSbSDYk0k2",
      firstMessage: "Hi! Nice to meet you. So, you're our new team lead?",
      persona:
        "Emma Clarke, 31, a designer in Manchester. Friendly and a bit careful: her last manager never asked her anything. She likes people who listen.",
      scenario:
        VIDEO_CALL + REAL +
        "You are meeting your new team lead for the first time. Facts, to be given only when asked: you are working on a new website for a hotel; what you like most is talking to clients; you have been in the company for three years; what you need is clear priorities, because last month everything was urgent.",
      learnerGoal:
        "The learner must introduce themselves (role and background), ask about your work and what you like, ask what you need from them, and agree when to talk again.",
      behaviour:
        B1 +
        "Start friendly but short. If the learner only talks about themselves, answer 'OK, nice.' and wait.\nIf they ask what you need, first say 'Oh, nobody asks me that!' and then explain about clear priorities.\nOne small obstacle: ask once 'Are you going to change everything?'. If the answer is calm and honest, relax and sound warmer.\nGive one fact per answer. Never tell the learner what to ask next.\nWhen they have introduced themselves, asked about your work, asked what you need and suggested a next conversation, say 'Great, see you next week!' and end. If something is missing after four and a half minutes, say you have another meeting and end politely.",
      skillCriteria: [
        "Introduces themselves briefly, with their role and some background.",
        "Asks at least two questions about Emma and her work, and reacts to the answers.",
        "Asks what she needs from them as a team lead.",
        "Answers her worry about changes in a calm and honest way, without big promises.",
        "Finishes with a specific next step.",
      ],
    },
    imageAlt: "La nueva responsable de un equipo sonríe en una videollamada con Emma, diseñadora, que la escucha desde su estudio en Mánchester.",
    imageScene: "Left side: a Spanish woman in her thirties smiling at a laptop in a bright office in Spain, a notebook open. Right side: a friendly British designer of 31 at her desk in Manchester with colour samples, brick buildings through the window",
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    slug: "escucha-activa-y-motivacion",
    section: CONNECT,
    order: 2,
    free: false,
    duration: "20 min",
    title: "Escuchar a tu equipo en inglés | aprendoingles.online",
    h1: "Escuchar a alguien que ha perdido la motivación",
    metaDescription:
      "Frases en inglés para escuchar de verdad en un one-to-one: preguntar sin invadir, resumir lo que has oído y ofrecer ayuda. Nivel B1, con práctica por voz.",
    description:
      "Preguntar sin interrogar, resumir lo que has oído y ofrecer ayuda sin soltar un discurso.",
    intro:
      "Cuando alguien del equipo se apaga, el impulso es animarle: «come on, you can do it!». No suele servir. Lo que ayuda es más aburrido y más difícil: preguntar, callarse y repetir con tus palabras lo que has entendido. En inglés tienes una ventaja: hablar despacio y comprobar si lo has entendido queda natural, y es justo lo que hace quien sabe escuchar.",
    vocabulary: [
      { term: "To notice", definition: "Darse cuenta de algo. Suena a observación, no a acusación.", example: "I noticed you were quiet in the meeting." },
      { term: "To feel stuck", definition: "Sentirse atascado, sin avanzar.", example: "I feel stuck in this project." },
      { term: "Workload", definition: "Carga de trabajo.", example: "Is your workload too high?" },
      { term: "Support", definition: "Apoyo. No confundir con «soportar», que es «to stand».", example: "What kind of support do you need?" },
      { term: "To make sense", definition: "Tener sentido, ser lógico.", example: "That makes sense. Thank you for telling me." },
      { term: "To sound like", definition: "Parecer, por lo que cuentas.", example: "It sounds like you are tired." },
    ],
    keyPhrases: [
      { phrase: "I noticed you were quiet today. How are you?", translation: "He notado que hoy hablabas poco. ¿Cómo estás?", context: "Di lo que has visto, no lo que te imaginas." },
      { phrase: "Can you tell me a bit more?", translation: "¿Me cuentas un poco más?", context: "Vale para casi cualquier respuesta corta." },
      { phrase: "So, you feel that your work is not important. Is that right?", translation: "Entonces, sientes que tu trabajo no es importante. ¿Es así?", context: "Resume y comprueba. De paso confirmas que has entendido el inglés." },
      { phrase: "I understand. That sounds difficult.", translation: "Lo entiendo. Parece difícil.", context: "Empatía sin dar todavía soluciones." },
      { phrase: "What would help you right now?", translation: "¿Qué te ayudaría ahora mismo?", context: "Pregunta antes de proponer." },
      { phrase: "Let's try that for two weeks.", translation: "Probémoslo dos semanas.", context: "Un acuerdo pequeño y con fecha." },
    ],
    exercise: {
      instruction: "Elige la respuesta de alguien que escucha.",
      questions: [
        { question: "Olivia no ha dicho nada en la reunión. ¿Cómo empiezas?", options: ["Why are you angry?", "You never talk in meetings.", "I noticed you were quiet today. How are you?"], correct: 2 },
        { question: "She says: 'I feel stuck.' What does she mean?", options: ["She is not making progress.", "She is very busy.", "She is ill."], correct: 0 },
        { question: "Quieres comprobar que lo has entendido. ¿Qué dices?", options: ["Yes, yes, I know.", "So, you want different work. Is that right?", "That's not true."], correct: 1 },
        { question: "Complete: It ___ like you need a break.", options: ["listens", "sounds", "hears"], correct: 1 },
        { question: "Which question is best before you offer a solution?", options: ["Why don't you work more?", "Do you want to leave?", "What would help you right now?"], correct: 2 },
      ],
    },
    practice: {
      key: "leadership-low-motivation",
      inPerson: true,
      title: "Habla con Olivia, que está apagada",
      brief:
        "Olivia Grant trabaja contigo desde hace dos años y siempre proponía ideas. Desde hace un mes apenas habla en las reuniones. Le has pedido diez minutos y estáis en una sala con un café.",
      mission: "Descubre qué le pasa de verdad, resúmelo con tus palabras y acordad un cambio pequeño.",
      mustUse: ["I noticed you were quiet today. How are you?", "Can you tell me a bit more?", "What would help you right now?", "Let's try that for two weeks."],
      characterName: "Olivia Grant",
      characterRole: "Analista de tu equipo",
      voiceId: "hpp4J3VqNfWAUOO0d1Us",
      firstMessage: "Hey. You wanted to talk to me? Is everything OK?",
      persona:
        "Olivia Grant, 29, an analyst. Good at her job, normally full of ideas. She doesn't like to complain, so she says 'I'm fine' first.",
      scenario:
        FACE_TO_FACE + REAL +
        "You have lost your motivation. The real reason: for two months you have only updated the same report, and nobody uses it. You feel your work is not important. You would like to join the new customer project, one day a week. Give these facts one by one, and only when the learner asks open questions or shows that they are listening.",
      learnerGoal:
        "The learner must say what they noticed, ask open questions, summarise what you said, and agree one small change with you.",
      behaviour:
        B1 +
        "First answer: 'I'm fine. Just a bit tired.' Give the real reason only if the learner asks again kindly or asks for more details.\nIf the learner gives advice too early, or says 'you must be positive', say 'Yeah... maybe.' and close up a little.\nIf the learner summarises your problem correctly, sound relieved: 'Yes, exactly.'\nMention the customer project only if they ask what would help.\nWhen you agree a small change, say 'Thank you. I feel better.' and end. If they never find the real reason, after four and a half minutes say 'OK, I should go back to work' and end.",
      skillCriteria: [
        "Opens with something they noticed, without blaming.",
        "Doesn't accept 'I'm fine' and asks at least one open follow-up question.",
        "Shows empathy before giving solutions.",
        "Summarises the problem in their own words and checks it.",
        "Asks what would help and agrees one small, specific change.",
      ],
    },
    imageAlt: "Un responsable escucha con atención a Olivia, que habla con gesto cansado ante un café en una sala de reuniones.",
    imageScene: "Single scene in a small quiet meeting room: a Spanish man in his forties leaning in and listening carefully; across the table a tired-looking woman of 29 holding a coffee cup, talking softly",
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    slug: "delegar-una-tarea",
    section: LEAD,
    order: 3,
    free: false,
    duration: "20 min",
    title: "Delegar en inglés con claridad | aprendoingles.online",
    h1: "Delegar una tarea para que salga a la primera",
    metaDescription:
      "Cómo delegar en inglés sin malentendidos: qué, para qué, para cuándo y cómo pedirlo con educación. Frases de nivel B1 y práctica por voz.",
    description:
      "Qué, para qué y para cuándo. Pedirlo con educación y comprobar que se ha entendido.",
    intro:
      "«Can you do the report?» parece una petición clara. ¿Qué informe? ¿Para quién? ¿Para hoy? Delegar bien es contestar a eso antes de que te lo pregunten: qué necesitas, para qué sirve y para cuándo. Y luego, el paso que se olvida: pedir a la otra persona que te cuente qué va a hacer. Dos minutos ahora te ahorran rehacerlo el viernes.",
    vocabulary: [
      { term: "Deadline", definition: "Fecha límite.", example: "The deadline is Thursday at noon." },
      { term: "By Thursday", definition: "Para el jueves como muy tarde. «Until Thursday» es «hasta el jueves».", example: "I need it by Thursday." },
      { term: "To take care of", definition: "Encargarse de algo.", example: "Could you take care of the slides?" },
      { term: "Draft", definition: "Borrador.", example: "A first draft is enough for now." },
      { term: "Priority", definition: "Prioridad.", example: "This is the priority this week." },
      { term: "To postpone", definition: "Aplazar.", example: "We can postpone the other task." },
    ],
    keyPhrases: [
      { phrase: "Could you take care of the client presentation?", translation: "¿Podrías encargarte de la presentación para el cliente?", context: "«Could you» es amable y no suena a duda." },
      { phrase: "I need five slides with the main results.", translation: "Necesito cinco diapositivas con los resultados principales.", context: "Concreta el qué: cantidad y contenido." },
      { phrase: "It's important because the client decides on Friday.", translation: "Es importante porque el cliente decide el viernes.", context: "El porqué motiva más que la prisa." },
      { phrase: "I need it by Thursday at noon.", translation: "Lo necesito para el jueves a mediodía.", context: "«By», no «for» ni «until»." },
      { phrase: "What can we postpone to give you time?", translation: "¿Qué podemos aplazar para darte tiempo?", context: "Cuando te dicen que no llegan." },
      { phrase: "Can you tell me your plan, so I know I was clear?", translation: "¿Me cuentas tu plan, para saber si me he explicado?", context: "Compruebas sin examinar: la duda es sobre ti." },
    ],
    exercise: {
      instruction: "Elige la opción más clara para delegar.",
      questions: [
        { question: "Lo quieres el jueves como muy tarde. ¿Cómo lo dices?", options: ["I need it by Thursday.", "I need it until Thursday.", "I need it since Thursday."], correct: 0 },
        { question: "Which request is the clearest?", options: ["Can you do something for the client?", "The slides, please. Quickly.", "Could you prepare five slides with the main results?"], correct: 2 },
        { question: "Ben says: 'I'm very busy this week.' What is a good answer?", options: ["Everybody is busy.", "What can we postpone to give you time?", "It's not my problem."], correct: 1 },
        { question: "Una primera versión, sin pulir, es a first...", options: ["draw", "draft", "drive"], correct: 1 },
        { question: "¿Cómo compruebas que se ha entendido sin que suene a examen?", options: ["Did you understand me or not?", "Repeat what I said.", "Can you tell me your plan, so I know I was clear?"], correct: 2 },
      ],
    },
    practice: {
      key: "leadership-delegate",
      inPerson: true,
      title: "Delega la presentación en Ben",
      brief:
        "El viernes un cliente decide si renueva. Necesitas cinco diapositivas con los resultados del año, para el jueves a mediodía. Se lo pides a Ben Harris, que es bueno con los datos y va cargado de trabajo. Estás en su mesa.",
      mission: "Explica qué necesitas, para qué y para cuándo, resuelve su falta de tiempo y comprueba que lo ha entendido.",
      mustUse: ["Could you take care of the client presentation?", "I need it by Thursday at noon.", "What can we postpone to give you time?", "Can you tell me your plan, so I know I was clear?"],
      characterName: "Ben Harris",
      characterRole: "Analista de datos de tu equipo",
      voiceId: "CwhRBWXzGAHq8TQ4Fs17",
      firstMessage: "Hi there. Do you need something?",
      persona: "Ben Harris, 38, a data analyst. Helpful and practical. He likes clear instructions and gets nervous with vague ones.",
      scenario:
        FACE_TO_FACE + REAL +
        "Your team lead comes to your desk to ask for something. You are busy: you are cleaning the customer database, which is not urgent and could wait until next week. You know the results of the year, but you don't know what this presentation is, who it is for or when it is needed.",
      learnerGoal:
        "The learner must explain what they need (five slides with the main results), why (the client decides on Friday) and the deadline (Thursday at noon), solve your lack of time, and check that you understood.",
      behaviour:
        B1 +
        "If any of these is missing (what exactly, why, by when), ask for it once, one at a time.\nOne obstacle: when you know what they want, say 'I'm really busy this week.' If they ask what can wait, mention the database. If they only insist, say 'OK, but I can't promise Thursday.'\nIf they ask for your plan, repeat it with ONE small mistake: say Friday instead of Thursday. If they correct it, say 'Right, Thursday at noon. Got it.'\nWhen it's all clear, say 'No problem, I'll start today' and end the conversation. If it's still unclear after four and a half minutes, say 'Can you send me an email with the details?' and end.",
      skillCriteria: [
        "Says exactly what is needed (what and how much).",
        "Explains why the task matters.",
        "Gives a clear deadline.",
        "Looks for a solution to his workload instead of just insisting.",
        "Checks understanding politely and corrects the wrong day.",
      ],
    },
    imageAlt: "Una responsable explica una tarea a Ben junto a su mesa, con un calendario y gráficos en la pantalla.",
    imageScene: "Single scene in an open office: a Spanish woman team lead standing beside a desk, showing five fingers and pointing at a wall calendar; a practical-looking man of 38 at his computer with charts on screen, turning to listen",
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    slug: "dar-feedback",
    section: LEAD,
    order: 4,
    free: false,
    duration: "25 min",
    title: "Dar feedback en inglés sin herir | aprendoingles.online",
    h1: "Dar feedback que ayuda (y no hiere)",
    metaDescription:
      "Da feedback en inglés con un método de tres pasos: situación, conducta e impacto. Frases de nivel B1 para reconocer y para pedir un cambio.",
    description:
      "Situación, conducta e impacto: tres frases para reconocer un buen trabajo o pedir un cambio.",
    intro:
      "«You are always late» es una etiqueta, y ante una etiqueta la gente se defiende. El método SBI (situation, behaviour, impact) la cambia por hechos: cuándo pasó, qué pasó y qué efecto tuvo. «The report arrived on Tuesday, not on Monday, so the client waited». Con eso ya se puede hablar. Y sirve igual para lo bueno: «good job» se olvida; un ejemplo concreto, no.",
    vocabulary: [
      { term: "Behaviour", definition: "Conducta: lo que alguien hizo, no cómo es. En EE. UU., «behavior».", example: "Talk about the behaviour, not the person." },
      { term: "Impact", definition: "Efecto o consecuencia.", example: "The impact on the client was big." },
      { term: "On time", definition: "Puntual, en la hora prevista.", example: "The last three reports were not on time." },
      { term: "To improve", definition: "Mejorar.", example: "How can we improve this?" },
      { term: "To appreciate", definition: "Valorar, agradecer.", example: "I really appreciate your work with the client." },
      { term: "From now on", definition: "De ahora en adelante.", example: "From now on, please tell me one day before." },
    ],
    keyPhrases: [
      { phrase: "I really liked how you answered the client yesterday.", translation: "Me gustó mucho cómo contestaste ayer al cliente.", context: "Reconocimiento con un ejemplo concreto." },
      { phrase: "Can I give you some feedback?", translation: "¿Puedo comentarte una cosa?", context: "Pide permiso: la otra persona se prepara." },
      { phrase: "The last three reports arrived one day late.", translation: "Los tres últimos informes llegaron un día tarde.", context: "Situación y conducta: solo hechos." },
      { phrase: "Because of that, the client had to wait.", translation: "Por eso el cliente tuvo que esperar.", context: "Impacto, sin exagerar." },
      { phrase: "What happened, from your point of view?", translation: "¿Qué pasó, desde tu punto de vista?", context: "Puede haber una causa que no conoces." },
      { phrase: "What can we do differently next time?", translation: "¿Qué podemos hacer distinto la próxima vez?", context: "«We», no «you»: el problema es de los dos." },
    ],
    exercise: {
      instruction: "Elige el feedback más útil.",
      questions: [
        { question: "Which sentence describes a behaviour, not a person?", options: ["You are not professional.", "The report arrived one day late.", "You don't care about clients."], correct: 1 },
        { question: "Quieres reconocer un buen trabajo. ¿Qué frase ayuda más?", options: ["Good job.", "You are the best.", "I really liked how you answered the client yesterday."], correct: 2 },
        { question: "Complete: ___ of that, the client had to wait.", options: ["Because", "Although", "Despite"], correct: 0 },
        { question: "Chris says: 'It was only one day.' What is the best answer?", options: ["That's not an excuse.", "I understand. But the client had to wait three times.", "OK, forget it."], correct: 1 },
        { question: "'From now on' significa...", options: ["de vez en cuando", "hasta ahora", "de ahora en adelante"], correct: 2 },
      ],
    },
    practice: {
      key: "leadership-feedback-sbi",
      title: "Habla con Chris sobre los retrasos",
      brief:
        "Chris Miller hace buenos informes, pero los tres últimos han llegado un día tarde y el cliente ha tenido que esperar. Es vuestra videollamada semanal y tienes que hablarlo sin que se cierre.",
      mission: "Reconoce algo bueno, explica el problema con hechos, escucha su versión y acordad qué va a cambiar.",
      mustUse: ["Can I give you some feedback?", "The last three reports arrived one day late.", "What happened, from your point of view?", "What can we do differently next time?"],
      characterName: "Chris Miller",
      characterRole: "Consultor júnior de tu equipo",
      voiceId: "iP95p4xoKVk53GoZ742B",
      firstMessage: "Hi! So, I sent you the report this morning. Did you see it?",
      persona: "Chris Miller, 27, a junior consultant. Hard-working and proud of the quality of his reports. He gets defensive if he feels attacked.",
      scenario:
        VIDEO_CALL + REAL +
        "This is your weekly call with your team lead. Your last three reports arrived one day late. The real reason, to be given only if they ask what happened: the sales team sends you the numbers very late, on Monday morning, and you didn't tell anyone. A good solution for you: sales sends the numbers on Friday, and you tell your lead early if there is a problem.",
      learnerGoal:
        "The learner must say something positive and specific, describe the problem with facts and its impact, ask for your view, and agree a concrete change.",
      behaviour:
        B1 +
        "One obstacle: when they mention the delay, answer 'It was only one day.' If they stay calm and explain the effect on the client, accept it: 'OK, you're right. I didn't think about that.'\nIf they use 'always', 'never' or judge you as a person, sound hurt: 'That's not fair.'\nExplain the real reason only if they ask what happened.\nIf they ask for ideas, suggest one part of the solution and let them complete it.\nWhen there is a clear agreement, say 'OK, that works for me. Thanks for telling me' and end the call. If there isn't one after four and a half minutes, say you have to go and end.",
      skillCriteria: [
        "Says something positive that is specific and honest.",
        "Describes the delay with facts, without labels like 'always' or 'never'.",
        "Explains the impact on the client.",
        "Asks for Chris's view and discovers the real reason.",
        "Agrees a concrete change for next time.",
      ],
    },
    imageAlt: "Una responsable habla con calma en una videollamada con Chris, que muestra un informe y escucha con gesto serio.",
    imageScene: "Left side: a calm Spanish woman in her forties on a video call in an office in Spain, open hand gesture, a calendar behind her. Right side: a young consultant of 27 at a desk in the US holding a printed report, looking serious but attentive",
  },

  // ───────────────────────── 5 ─────────────────────────
  {
    slug: "preguntas-de-coaching",
    section: LEAD,
    order: 5,
    free: false,
    duration: "20 min",
    title: "Preguntas de coaching en inglés | aprendoingles.online",
    h1: "Preguntar en vez de dar la solución",
    metaDescription:
      "Preguntas de coaching en inglés para que tu equipo encuentre su propia solución: objetivo, situación, opciones y siguiente paso. Nivel B1.",
    description:
      "Cuatro preguntas para que tu equipo piense por sí mismo: objetivo, situación, opciones y siguiente paso.",
    intro:
      "Si resuelves cada duda de tu equipo, mañana tendrás una cola delante de tu mesa. El modelo GROW ordena la conversación en cuatro pasos: goal (qué quieres conseguir), reality (qué pasa ahora), options (qué podrías hacer) y will (qué vas a hacer). Lo mejor para quien está en un B1 es que consiste en hacer preguntas cortas y escuchar.",
    vocabulary: [
      { term: "Goal", definition: "Objetivo, meta.", example: "What is your goal for this week?" },
      { term: "Issue", definition: "Problema o asunto. Más suave que «problem».", example: "What is the main issue?" },
      { term: "Option", definition: "Opción, alternativa.", example: "You have two good options." },
      { term: "To figure out", definition: "Averiguar, encontrar la solución pensando.", example: "Let's figure it out together." },
      { term: "Next step", definition: "Siguiente paso.", example: "What is your next step?" },
      { term: "To be up to someone", definition: "Depender de alguien, ser decisión suya.", example: "It's up to you." },
    ],
    keyPhrases: [
      { phrase: "What do you want to achieve?", translation: "¿Qué quieres conseguir?", context: "Goal. Empieza por aquí, no por el problema." },
      { phrase: "What have you tried so far?", translation: "¿Qué has probado hasta ahora?", context: "Reality. Present perfect: hasta hoy." },
      { phrase: "What options do you have?", translation: "¿Qué opciones tienes?", context: "Options. Después, silencio: déjale pensar." },
      { phrase: "What else could you do?", translation: "¿Qué más podrías hacer?", context: "La segunda idea suele ser mejor que la primera." },
      { phrase: "Which option do you prefer, and why?", translation: "¿Qué opción prefieres y por qué?", context: "Le devuelves la decisión." },
      { phrase: "What will you do first, and when?", translation: "¿Qué vas a hacer primero y cuándo?", context: "Will. Sin fecha, es solo una idea." },
    ],
    exercise: {
      instruction: "Elige la pregunta que ayuda a pensar.",
      questions: [
        { question: "Daniel says: 'Just tell me what to do.' What is the best answer?", options: ["OK, call the client.", "I don't have time.", "I can help. First, what options do you have?"], correct: 2 },
        { question: "Complete: What have you tried so ___?", options: ["far", "long", "much"], correct: 0 },
        { question: "¿Qué pregunta corresponde al objetivo (goal)?", options: ["What will you do first?", "What do you want to achieve?", "What else could you do?"], correct: 1 },
        { question: "'It's up to you' significa...", options: ["depende de ti", "es culpa tuya", "te toca pagar"], correct: 0 },
        { question: "Which question helps you finish with a clear plan?", options: ["Is it difficult?", "Do you like it?", "What will you do first, and when?"], correct: 2 },
      ],
    },
    practice: {
      key: "leadership-coaching",
      title: "Ayuda a Daniel sin darle la solución",
      brief:
        "Daniel Reed coordina una formación para clientes y solo se han apuntado cinco personas de veinte. Te llama para que le digas qué hacer. Tú sabes que puede encontrar la solución por su cuenta.",
      mission: "Con preguntas, consigue que Daniel elija una opción y diga qué hará primero y cuándo.",
      mustUse: ["What do you want to achieve?", "What have you tried so far?", "What options do you have?", "What will you do first, and when?"],
      characterName: "Daniel Reed",
      characterRole: "Coordinador de formación de tu equipo",
      voiceId: "CwhRBWXzGAHq8TQ4Fs17",
      firstMessage: "Hi! I have a problem with the training. Can you tell me what to do?",
      persona: "Daniel Reed, 35, a training coordinator. Capable, but he doesn't trust his own ideas and prefers to ask his manager.",
      scenario:
        VIDEO_CALL + REAL +
        "You organise a training session for clients in two weeks. You want twenty people and only five have signed up. So far you have only sent one email. If asked for options, your first idea is to send another email; if asked what else, you think of calling the ten best clients. You prefer the calls because clients know you. You could start tomorrow morning.",
      learnerGoal:
        "The learner must use questions (goal, situation, options, next step) so that YOU find the solution, choose one option and say what you will do first and when.",
      behaviour:
        B1 +
        "One obstacle: after the first or second question, say 'You have more experience. Just tell me what to do.' If they keep asking kindly, continue thinking aloud.\nGive one idea per question. Never say your second idea unless they ask what else you could do.\nIf they give you the solution, say 'OK, if you say so...' without energy.\nWhen you choose an option and say when you will start, sound more confident: 'Actually, I can do this!' Then thank them and end the call. If they never ask you to decide, after four and a half minutes say you'll think about it and end.",
      skillCriteria: [
        "Asks about the goal before talking about solutions.",
        "Asks what he has tried or what the situation is.",
        "Gets more than one option by asking again.",
        "Doesn't give the solution, even when he asks for it.",
        "Finishes with a first action and a time chosen by Daniel.",
      ],
    },
    imageAlt: "Un responsable escucha en una videollamada mientras Daniel piensa en voz alta delante de una pizarra con varias ideas.",
    imageScene: "Left side: a Spanish man in his forties on a video call in a sunny office, chin on hand, listening with a curious smile. Right side: a man of 35 thinking aloud next to a whiteboard with simple arrows and circles, starting to smile",
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    slug: "decir-que-no-y-priorizar",
    section: HARD,
    order: 6,
    free: false,
    duration: "20 min",
    title: "Decir que no en inglés con educación | aprendoingles.online",
    h1: "Decir que no y proteger las prioridades del equipo",
    metaDescription:
      "Cómo decir que no a tu jefe en inglés sin quedar mal: explica el motivo, ofrece una alternativa y acuerda la prioridad. Nivel B1, con práctica por voz.",
    description:
      "Un no claro, con un motivo y una alternativa. También cuando quien pide es tu jefe.",
    intro:
      "Quien lidera un equipo también lo protege. Decir que sí a todo no es ser amable: es repartir el problema entre los demás. En inglés, un «no» seco suena brusco y un «maybe» se entiende como un sí. La salida son tres piezas: reconoce la petición, da el motivo y ofrece una alternativa. «I can't do it by Friday, but I can send you a short version.»",
    vocabulary: [
      { term: "Request", definition: "Petición.", example: "I understand your request." },
      { term: "Instead", definition: "En su lugar.", example: "I can send you a short version instead." },
      { term: "Available", definition: "Disponible.", example: "Nobody in my team is available this week." },
      { term: "To finish on time", definition: "Terminar a tiempo.", example: "We want to finish the launch on time." },
      { term: "To agree on", definition: "Ponerse de acuerdo en algo.", example: "Can we agree on the priorities?" },
      { term: "Unfortunately", definition: "Por desgracia. Suaviza una mala noticia.", example: "Unfortunately, we don't have time this week." },
    ],
    keyPhrases: [
      { phrase: "I understand this is important for you.", translation: "Entiendo que esto es importante para ti.", context: "Reconoce la petición antes del no." },
      { phrase: "Unfortunately, we can't do it by Friday.", translation: "Por desgracia, no podemos hacerlo para el viernes.", context: "Un no claro. Evita «maybe» si es que no." },
      { phrase: "If we do this, the launch will be late.", translation: "Si hacemos esto, el lanzamiento se retrasará.", context: "Primer condicional: «if» con presente, y «will» en la otra parte." },
      { phrase: "I can send you a one-page summary instead.", translation: "En su lugar, puedo enviarte un resumen de una página.", context: "Tu alternativa, concreta." },
      { phrase: "Which one is the priority for you?", translation: "¿Cuál es la prioridad para ti?", context: "Que decida quien pide las dos cosas." },
      { phrase: "So, we agree: summary on Friday, full report next week.", translation: "Entonces, quedamos así: resumen el viernes e informe completo la semana que viene.", context: "Cierra repitiendo el acuerdo." },
    ],
    exercise: {
      instruction: "Elige la forma más profesional de decir que no.",
      questions: [
        { question: "Which answer is clear and polite?", options: ["No.", "Unfortunately, we can't do it by Friday.", "Maybe, I don't know."], correct: 1 },
        { question: "Complete: If we do this, the launch ___ late.", options: ["will be", "was", "would been"], correct: 0 },
        { question: "Quieres ofrecer otra cosa en su lugar. ¿Qué palabra usas al final de la frase?", options: ["however", "although", "instead"], correct: 2 },
        { question: "Your boss wants two things for Friday. What do you ask?", options: ["Which one is the priority for you?", "Are you joking?", "Why always me?"], correct: 0 },
        { question: "Si dices «maybe» cuando es que no, lo más probable es que...", options: ["entiendan que no", "no te oigan", "cuenten con ello"], correct: 2 },
      ],
    },
    practice: {
      key: "leadership-say-no",
      title: "Dile que no a tu director",
      brief:
        "Tu equipo lanza un producto el viernes y va muy justo. Richard Ellis, tu director, te llama porque quiere, también para el viernes, un informe completo de ventas. No llegáis a las dos cosas.",
      mission: "Di que no con claridad, explica el motivo, ofrece una alternativa y cerrad un acuerdo.",
      mustUse: ["Unfortunately, we can't do it by Friday.", "If we do this, the launch will be late.", "I can send you a one-page summary instead.", "Which one is the priority for you?"],
      characterName: "Richard Ellis",
      characterRole: "Tu director, en Londres",
      voiceId: "eco1uQaywu8bl5XXX7Cl",
      firstMessage: "Hello! I need something from your team. A full sales report, by Friday. Is that OK?",
      persona: "Richard Ellis, 55, a director in London. Direct and busy, but fair. He respects people who give clear reasons.",
      scenario:
        VIDEO_CALL + REAL +
        "You want a full sales report by Friday, because you have a meeting with the board on Friday afternoon. You forgot that this team launches a product the same day. In fact, you only need the three main numbers for the meeting; say this only if they ask what you need it for or offer a shorter version.",
      learnerGoal:
        "The learner must say no to the full report by Friday clearly and politely, give the reason (the launch), offer an alternative and confirm an agreement.",
      behaviour:
        B1 +
        "One obstacle: after the first no, push once: 'It's for the board. It's really important.' If they stay polite and give the reason, say 'I see. I forgot about the launch.'\nIf they say yes to everything, answer 'Perfect. So both things by Friday?' and give them one more chance.\nIf they say 'maybe', ask 'Is that a yes or a no?'.\nIf they offer a shorter version or another date, accept it: 'That could work.'\nWhen the agreement is clear, say 'Good. Thank you for being clear' and end the call. If there is no agreement after four and a half minutes, say you have to join another call and end.",
      skillCriteria: [
        "Shows they understand that the request is important.",
        "Says no clearly, without 'maybe' and without being rude.",
        "Gives the reason: the effect on the launch.",
        "Offers a specific alternative.",
        "Confirms the final agreement (what and when).",
      ],
    },
    imageAlt: "Una responsable habla con firmeza y calma en una videollamada con Richard, su director, que la escucha en su despacho de Londres.",
    imageScene: "Left side: a confident Spanish woman in her thirties on a video call, calm open palm gesture, a busy team preparing a launch behind her. Right side: a director of 55 in a London office, city skyline behind him, listening with respect",
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    slug: "mediar-en-un-conflicto",
    section: HARD,
    order: 7,
    free: false,
    duration: "20 min",
    title: "Resolver un conflicto en inglés | aprendoingles.online",
    h1: "Mediar cuando dos personas de tu equipo chocan",
    metaDescription:
      "Frases en inglés para mediar en un conflicto de equipo: escuchar sin tomar partido, separar hechos y opiniones y proponer una reunión. Nivel B1.",
    description:
      "Escuchar sin tomar partido, separar los hechos de las opiniones y acordar cómo seguir.",
    intro:
      "Cuando alguien viene a quejarse de un compañero, espera que le des la razón. Si se la das, has perdido a la otra persona, que ni siquiera está en la sala. Tu trabajo es más parecido al de un árbitro que al de un juez: escucha, pregunta por hechos concretos y lleva la conversación a lo que hace falta para trabajar mañana. «What exactly happened?» es tu mejor amiga.",
    vocabulary: [
      { term: "To blame", definition: "Echar la culpa.", example: "I don't want to blame anyone." },
      { term: "Misunderstanding", definition: "Malentendido.", example: "Maybe it was a misunderstanding." },
      { term: "Both", definition: "Los dos, ambos.", example: "I want to listen to both of you." },
      { term: "Fair", definition: "Justo.", example: "I want to be fair to both of you." },
      { term: "To solve", definition: "Resolver.", example: "How can we solve this?" },
      { term: "To calm down", definition: "Calmarse. No se lo digas a quien está enfadado: enfada más.", example: "I need a minute to calm down." },
    ],
    keyPhrases: [
      { phrase: "Thank you for telling me.", translation: "Gracias por contármelo.", context: "Agradeces, sin dar la razón." },
      { phrase: "What exactly happened?", translation: "¿Qué pasó exactamente?", context: "De «no me respeta» a un hecho concreto." },
      { phrase: "I can see why you are upset.", translation: "Entiendo que estés molesta.", context: "Validas la emoción, no la versión." },
      { phrase: "I need to hear Tom's side too.", translation: "También necesito oír la versión de Tom.", context: "Neutral y honesto desde el principio." },
      { phrase: "What do you need to work well together?", translation: "¿Qué necesitas para que trabajéis bien juntos?", context: "Del pasado al futuro." },
      { phrase: "Let's meet tomorrow, the three of us.", translation: "Reunámonos mañana los tres.", context: "«The three of us»: los tres, contándote a ti." },
    ],
    exercise: {
      instruction: "Elige la respuesta de quien media sin tomar partido.",
      questions: [
        { question: "Laura says: 'Tom doesn't respect me.' What do you ask?", options: ["Is Tom always like that?", "What exactly happened?", "Why don't you talk to him?"], correct: 1 },
        { question: "¿Cómo reconoces su enfado sin darle la razón?", options: ["You are right, Tom is terrible.", "Calm down, please.", "I can see why you are upset."], correct: 2 },
        { question: "A 'misunderstanding' is when...", options: ["two people understand something in a different way", "someone tells a lie", "nobody is listening"], correct: 0 },
        { question: "She asks: 'You agree with me, right?' What is the best answer?", options: ["Of course.", "I need to hear Tom's side too.", "No, I don't."], correct: 1 },
        { question: "Complete: Let's meet tomorrow, the three ___ us.", options: ["from", "with", "of"], correct: 2 },
      ],
    },
    practice: {
      key: "leadership-conflict",
      inPerson: true,
      title: "Escucha a Laura sin tomar partido",
      brief:
        "Laura Hayes entra en tu despacho enfadada con Tom, otro miembro del equipo. Dice que no la respeta. Tom no está. Necesitáis que los dos trabajen juntos en la feria de la semana que viene.",
      mission: "Escúchala, averigua qué pasó, mantente neutral y acordad una reunión de los tres.",
      mustUse: ["What exactly happened?", "I can see why you are upset.", "I need to hear Tom's side too.", "Let's meet tomorrow, the three of us."],
      characterName: "Laura Hayes",
      characterRole: "Responsable de eventos de tu equipo",
      voiceId: "XrExE9yKIg1WjnnlVkGX",
      firstMessage: "Sorry, do you have a minute? I can't work with Tom any more.",
      persona: "Laura Hayes, 42, an events manager. Professional and organised. She is upset today, but she is reasonable when someone listens.",
      scenario:
        FACE_TO_FACE + REAL +
        "You are angry with Tom, a colleague. What happened, to be told only if asked for details: yesterday he changed the plan for the trade fair and told the client before telling you. You found out from the client and felt stupid. You don't know why he did it. What you need: that he tells you first before he changes anything.",
      learnerGoal:
        "The learner must listen, find out the facts, recognise how you feel without taking sides, ask what you need, and agree a meeting with you and Tom.",
      behaviour:
        B1 +
        "Start with opinions: 'He doesn't respect me.' Give the facts only if they ask what happened.\nOne obstacle: ask once 'You agree with me, right?'. If they stay neutral and kind, say 'OK, that's fair.' If they criticise Tom, say 'Good, so you will talk to him?' and stay angry.\nIf they say 'calm down', get a little more upset.\nWhen they ask what you need, answer clearly.\nWhen a meeting is agreed, say 'OK. Thank you for listening' and end the conversation. If there is no plan after four and a half minutes, say 'I have to go back to work' and end.",
      skillCriteria: [
        "Lets her speak and thanks her or shows empathy.",
        "Asks for the facts and separates them from opinions.",
        "Stays neutral: doesn't criticise Tom or say who is right.",
        "Asks what she needs to work well with him.",
        "Agrees a specific next step, such as a meeting of the three.",
      ],
    },
    imageAlt: "Laura, molesta, explica un problema a su responsable, que la escucha sentado y con gesto sereno en un despacho.",
    imageScene: "Single scene in a small office: an upset but professional woman of 42 explaining something with her hands; a calm Spanish man in his forties seated and listening; through the glass wall, an empty desk of a colleague",
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    slug: "comunicar-un-cambio",
    section: HARD,
    order: 8,
    free: false,
    duration: "25 min",
    title: "Comunicar un cambio en inglés | aprendoingles.online",
    h1: "Comunicar un cambio a tu equipo sin perderlo por el camino",
    metaDescription:
      "Explica un cambio a tu equipo en inglés: qué cambia, por qué, qué sigue igual y cómo responder a las dudas. Frases de nivel B1 y práctica por voz.",
    description:
      "Qué cambia, por qué y qué sigue igual. Y qué decir cuando no tienes todas las respuestas.",
    intro:
      "Ante un cambio, tu equipo se hace una sola pregunta: «¿y a mí cómo me afecta?». Si no la contestas, la contestará la máquina de café. Sigue este orden: qué cambia, por qué, qué sigue igual y cuándo empieza. Y si te preguntan algo que no sabes, dilo. «I don't know yet, but I'll find out» genera más confianza que una respuesta inventada.",
    vocabulary: [
      { term: "Starting in March", definition: "A partir de marzo.", example: "Starting in March, we will use a new system." },
      { term: "To stay the same", definition: "Seguir igual.", example: "Your salary will stay the same." },
      { term: "Concern", definition: "Preocupación, inquietud.", example: "I understand your concerns." },
      { term: "Training", definition: "Formación. En inglés es incontable: no se dice «trainings».", example: "Everybody will get training." },
      { term: "To find out", definition: "Averiguar, enterarse.", example: "I'll find out and tell you tomorrow." },
      { term: "Yet", definition: "Todavía, en frases negativas.", example: "I don't know yet." },
    ],
    keyPhrases: [
      { phrase: "I want to tell you about a change in our team.", translation: "Quiero contarte un cambio en nuestro equipo.", context: "Ve al grano: los rodeos asustan." },
      { phrase: "Starting in March, we will use a new system.", translation: "A partir de marzo usaremos un sistema nuevo.", context: "Qué y cuándo, en una frase." },
      { phrase: "We are doing this because we lose too much time now.", translation: "Lo hacemos porque ahora perdemos demasiado tiempo.", context: "El motivo real, sin adornos." },
      { phrase: "Your role will stay the same.", translation: "Tu puesto seguirá igual.", context: "Dilo solo si es verdad." },
      { phrase: "I don't know yet, but I'll find out.", translation: "Todavía no lo sé, pero lo averiguaré.", context: "Honestidad y compromiso en una sola frase." },
      { phrase: "What worries you most?", translation: "¿Qué es lo que más te preocupa?", context: "Saca la duda que no se atreve a decir." },
    ],
    exercise: {
      instruction: "Elige la mejor forma de comunicar el cambio.",
      questions: [
        { question: "Which sentence says what changes and when?", options: ["Things will be different.", "Starting in March, we will use a new system.", "Don't worry about the system."], correct: 1 },
        { question: "Te preguntan algo que no sabes. ¿Qué respondes?", options: ["That's a secret.", "I think so, probably, yes.", "I don't know yet, but I'll find out."], correct: 2 },
        { question: "Complete: Everybody will get ___.", options: ["training", "trainings", "a training"], correct: 0 },
        { question: "Megan is quiet after the news. What do you ask?", options: ["Are you happy?", "What worries you most?", "Can I go now?"], correct: 1 },
        { question: "'Your role will stay the same' quiere decir que...", options: ["te quedas en la misma sala", "vas a cambiar de puesto", "tu puesto no cambia"], correct: 2 },
      ],
    },
    practice: {
      key: "leadership-announce-change",
      title: "Cuéntale el cambio a Megan",
      brief:
        "A partir de marzo, tu equipo dejará las hojas de cálculo y usará un sistema nuevo para atender a los clientes. Habrá dos días de formación y nadie cambia de puesto. Llamas a Megan Price, la más veterana, antes de anunciarlo a todos.",
      mission: "Explica qué cambia, por qué y qué sigue igual, y responde con honestidad a lo que le preocupa.",
      mustUse: ["Starting in March, we will use a new system.", "Your role will stay the same.", "What worries you most?", "I don't know yet, but I'll find out."],
      characterName: "Megan Price",
      characterRole: "Especialista en atención al cliente, la más veterana del equipo",
      voiceId: "cgSgspJ2msm6clMCkdW9",
      firstMessage: "Hi! You said you have some news. Is it good or bad?",
      persona: "Megan Price, 46, a customer service specialist, fifteen years in the company. Loyal and honest. She worries about technology, but she doesn't say it at first.",
      scenario:
        VIDEO_CALL + REAL +
        "Your team lead calls you with news. You don't know anything about it. Your real worry, to be told only if they ask what worries you: you are slow with new programs and you are afraid of making mistakes with clients. You also want to know if the training will be during working hours; the learner has no information about that.",
      learnerGoal:
        "The learner must explain what changes (a new system starting in March), why, and what stays the same, find out what worries you, and answer honestly, including saying when they don't know something.",
      behaviour:
        B1 +
        "If the reason is missing, ask 'Why do we need that?'. If they don't say what happens to your job, ask 'And my job?'.\nAfter the news, say 'Hmm, OK.' without energy. Tell your real worry only if they ask.\nOne obstacle: ask 'Will the training be during working hours?'. If they say they don't know but will find out, say 'Thank you for being honest.' If they invent an answer, ask 'Are you sure?'.\nWhen you know what changes, why, what stays the same, and they have listened to your worry, say 'OK. I feel better about it now' and end the call. If not, after four and a half minutes say you have a client waiting and end.",
      skillCriteria: [
        "Explains clearly what changes and when.",
        "Gives the reason for the change.",
        "Says what stays the same for her.",
        "Asks what worries her and responds with empathy and some help, such as the training.",
        "Is honest about what they don't know and promises to find out.",
      ],
    },
    imageAlt: "Un responsable explica un cambio por videollamada a Megan, que escucha con gesto de duda en su puesto de atención al cliente.",
    imageScene: "Left side: a Spanish man in his thirties on a video call explaining something with a warm, honest expression, a calendar page on the wall. Right side: an experienced customer service woman of 46 with a headset, thoughtful and a little worried, an old spreadsheet on her screen",
  },
];
