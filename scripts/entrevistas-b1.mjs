/**
 * «Inglés para entrevistas de trabajo», nivel B1: 8 lecciones, de presentarse
 * a cerrar la entrevista, cada una con su práctica por voz. Fuente única; se
 * sube con scripts/seed-lecciones.mjs. Criterios de nivel: frases clave de 15
 * palabras como máximo, ejemplos de 16 y un solo contratiempo por conversación.
 * El alumno practica con su propia experiencia: el personaje no da por hecho
 * ningún puesto ni sector.
 */
export const COURSE_REF = "course-ingles-para-entrevistas-de-trabajo";
export const ID_PREFIX = "lesson-entrevistas";

const B1 =
  "LANGUAGE LEVEL: the learner has intermediate (B1) English. Use common words and one or two short sentences per turn, 20 words at most. Ask one thing at a time. No idioms. If they don't understand, say it again with simpler words. Be patient with pauses. ";
const FACE_TO_FACE =
  "This is a FACE-TO-FACE job interview in an office, not a phone call: never mention phones, calls or hanging up. ";
const VIDEO_CALL = "This is a job interview by video call. ";
const PHONE = "This is a short phone call about a job. ";
const REAL =
  "You are a real interviewer: never mention AI, role-play or characters, and never correct the learner's English. The learner is the candidate and talks about their own experience: accept any job or sector, and never ask about age, family, health, religion or nationality. ";

const START = "Presentarte";
const PROVE = "Demostrar lo que vales";
const CLOSE = "Lo delicado y el cierre";

export const lessons = [
  // ───────────────────────── 1 ─────────────────────────
  {
    slug: "hablame-de-ti",
    section: START,
    order: 1,
    free: true,
    duration: "20 min",
    title: "«Tell me about yourself»: cómo responder | aprendoingles.online",
    h1: "«Tell me about yourself»: tu presentación en un minuto",
    metaDescription:
      "Responde a «Tell me about yourself» en inglés con tres pasos: presente, pasado y futuro. Frases de nivel B1 y práctica por voz con una entrevistadora.",
    description: "Tu presentación en tres pasos: qué haces ahora, qué has hecho antes y qué buscas.",
    intro:
      "«Tell me about yourself» no es una invitación a contar tu vida. Es la única pregunta que sabes seguro que va a caer, así que se lleva preparada. Tres pasos y un minuto: presente (qué haces ahora), pasado (qué has hecho que venga a cuento) y futuro (por qué estás aquí). No la memorices palabra por palabra, porque se nota. Memoriza el orden, y las palabras vienen detrás.",
    vocabulary: [
      { term: "Currently", definition: "Actualmente. Ojo: «actually» significa «en realidad».", example: "I'm currently working in a small company." },
      { term: "To be looking for", definition: "Estar buscando.", example: "I'm looking for a new challenge." },
      { term: "Degree", definition: "Título universitario, carrera. «Career» es la trayectoria profesional.", example: "I have a degree in Economics." },
      { term: "Skill", definition: "Habilidad, algo que sabes hacer.", example: "My main skill is organising people." },
      { term: "To enjoy + -ing", definition: "Disfrutar haciendo algo. Después, siempre -ing.", example: "I enjoy working with customers." },
      { term: "Field", definition: "Sector, campo profesional.", example: "I have five years of experience in this field." },
    ],
    keyPhrases: [
      { phrase: "I'm currently working as a project assistant.", translation: "Actualmente trabajo como asistente de proyectos.", context: "Presente. Con las profesiones hace falta «a» o «an»." },
      { phrase: "Before that, I worked in a hotel for three years.", translation: "Antes trabajé tres años en un hotel.", context: "Pasado simple: es una etapa terminada." },
      { phrase: "I'm good at solving problems with customers.", translation: "Se me da bien resolver problemas con clientes.", context: "«Good at», nunca «good in». Y el verbo, en -ing." },
      { phrase: "I'm looking for a job with more responsibility.", translation: "Busco un trabajo con más responsabilidad.", context: "Futuro: qué quieres. En positivo, sin quejas." },
      { phrase: "That's why I'm interested in this position.", translation: "Por eso me interesa este puesto.", context: "El broche. Une tu historia con la suya." },
      { phrase: "Would you like to know more about anything?", translation: "¿Quiere que le cuente más de algo?", context: "Cierra tu minuto y devuelve la palabra." },
    ],
    exercise: {
      instruction: "Elige la mejor opción para presentarte.",
      questions: [
        { question: "¿Cuál es correcta?", options: ["I work as project assistant.", "I'm project assistant.", "I work as a project assistant."], correct: 2 },
        { question: "«Actualmente trabajo en una empresa pequeña» es...", options: ["I'm currently working in a small company.", "I'm actually working in a small company.", "I'm presently work in a small company."], correct: 0 },
        { question: "Complete: I'm good ___ solving problems.", options: ["in", "at", "on"], correct: 1 },
        { question: "The interviewer says: 'Tell me about yourself.' What is the best first sentence?", options: ["I was born in Toledo in 1990.", "I don't know what to say.", "I'm currently working as a sales assistant."], correct: 2 },
        { question: "What is a good way to finish your introduction?", options: ["That's why I'm interested in this position.", "And that's my life.", "I need the money."], correct: 0 },
      ],
    },
    practice: {
      key: "interview-about-you",
      title: "Preséntate a Emma en la primera entrevista",
      brief:
        "Emma Lawson, de selección, te hace una primera entrevista por videollamada para un puesto que te interesa. Va a empezar por la pregunta de siempre. Habla de tu experiencia real o invéntate una sencilla.",
      mission: "Preséntate en un minuto con presente, pasado y futuro, y responde a una o dos preguntas sobre lo que has contado.",
      mustUse: ["I'm looking for a job with more responsibility.", "That's why I'm interested in this position.", "Would you like to know more about anything?"],
      characterName: "Emma Lawson",
      characterRole: "Responsable de selección",
      voiceId: "Xb7hH8MSUJpSbSDYk0k2",
      firstMessage: "Hello, nice to meet you! So, tell me about yourself.",
      persona: "Emma Lawson, 36, a British recruiter. Friendly and curious. She has many interviews today and likes short, clear answers.",
      scenario:
        VIDEO_CALL + REAL +
        "This is the first interview for a job. You know the candidate's name but you have not read the CV carefully. You want to know what they do now, what they did before and why they want to change.",
      learnerGoal:
        "The learner must introduce themselves in about one minute: what they do now, relevant past experience, and what they are looking for, and then answer your follow-up questions.",
      behaviour:
        B1 +
        "Listen without interrupting and leave silences.\nAfter the introduction, react to one real detail they said, and ask about it.\nIf the present, the past or what they are looking for is missing, ask about it: 'And what are you doing now?', 'And why do you want a change?'\nOne obstacle: ask once 'Can you describe yourself in three words?' Give them time to think and accept simple answers.\nWhen you know the three things and they have answered your questions, say 'Thank you, that was very clear. We'll talk again soon' and end the call. If not, after four and a half minutes say your next interview is starting and end kindly.",
      skillCriteria: [
        "Says what they do now or what their situation is.",
        "Gives relevant past experience, not their whole life.",
        "Says what they are looking for, in a positive way.",
        "Keeps the introduction short and in a clear order.",
        "Answers the follow-up questions with specific details.",
      ],
    },
    imageAlt: "Una candidata se presenta con seguridad en una videollamada con Emma, la entrevistadora, que la escucha con una sonrisa.",
    imageScene: "Split scene with a thin golden diagonal divider, linked by a dotted golden sound-wave line. Left side: a Spanish woman of 28 in a neat blazer introducing herself on a video call from a tidy room at home, confident smile. Right side: a friendly British woman recruiter of 36 in an office, listening with a plain blank sheet in her hand",
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    slug: "hablar-de-tu-experiencia",
    section: START,
    order: 2,
    free: false,
    duration: "20 min",
    title: "Hablar de tu experiencia en inglés | aprendoingles.online",
    h1: "Hablar de tu experiencia sin liarte con los tiempos verbales",
    metaDescription:
      "Cuenta tu experiencia laboral en inglés: cuándo usar «I worked» y cuándo «I've worked», con fechas y tareas. Nivel B1 y práctica por voz.",
    description: "Cuándo decir «I worked» y cuándo «I've worked», y cómo contar tus tareas.",
    intro:
      "Hay un detalle pequeño que en una entrevista cambia el mensaje. «I worked there for two years»: ya no estás. «I've worked there for two years»: sigues. Mismo verbo, situación distinta. La regla para no liarse es fácil: si la etapa está cerrada o dices cuándo fue, pasado simple; si llega hasta hoy, present perfect. Lo demás es poner verbos concretos: organicé, vendí, atendí.",
    vocabulary: [
      { term: "To be in charge of", definition: "Encargarse de. Es responsabilidad, no jerarquía.", example: "I was in charge of the online shop." },
      { term: "To manage", definition: "Gestionar, dirigir.", example: "I managed a team of four people." },
      { term: "Duties", definition: "Tareas y funciones de un puesto.", example: "My duties included orders and invoices." },
      { term: "Since", definition: "Desde: un punto en el tiempo. «For» es para la duración.", example: "I've worked here since 2022." },
      { term: "Full-time", definition: "A jornada completa. Media jornada: «part-time».", example: "It was a full-time job." },
      { term: "Internship", definition: "Prácticas en una empresa.", example: "I did an internship in a bank." },
    ],
    keyPhrases: [
      { phrase: "I've worked in this company since 2022.", translation: "Trabajo en esta empresa desde 2022.", context: "Sigues ahí: present perfect y «since» con el año." },
      { phrase: "I worked there from 2018 to 2021.", translation: "Trabajé allí de 2018 a 2021.", context: "Etapa cerrada: pasado simple." },
      { phrase: "I was in charge of customer orders.", translation: "Me encargaba de los pedidos de los clientes.", context: "Di de qué te ocupabas, no solo el cargo." },
      { phrase: "On a normal day, I answered emails and prepared invoices.", translation: "En un día normal contestaba correos y preparaba facturas.", context: "Dos tareas concretas dicen más que un cargo largo." },
      { phrase: "I learned how to work under pressure.", translation: "Aprendí a trabajar bajo presión.", context: "«Learn how to»: lo que te llevaste de allí." },
      { phrase: "I've never used that program, but I learn quickly.", translation: "Nunca he usado ese programa, pero aprendo rápido.", context: "Honesto y en positivo cuando te falta algo." },
    ],
    exercise: {
      instruction: "Elige la opción correcta para hablar de tu experiencia.",
      questions: [
        { question: "Sigues en la empresa, donde entraste en 2022. ¿Cómo lo dices?", options: ["I work here since 2022.", "I've worked here since 2022.", "I worked here since 2022."], correct: 1 },
        { question: "Complete: I ___ there from 2018 to 2021.", options: ["worked", "have worked", "work"], correct: 0 },
        { question: "'I was in charge of the online shop' means...", options: ["I bought things in the shop.", "I paid for the shop.", "I was responsible for the shop."], correct: 2 },
        { question: "They ask about a program you don't know. What is the best answer?", options: ["No.", "I've never used it, but I learn quickly.", "Yes, I'm an expert."], correct: 1 },
        { question: "Complete: I've worked in sales ___ five years.", options: ["since", "from", "for"], correct: 2 },
      ],
    },
    practice: {
      key: "interview-experience",
      inPerson: true,
      title: "Repasa tu experiencia con William",
      brief:
        "William Grant, el responsable del departamento, tiene tu currículum delante y quiere entenderlo bien. Estáis en su despacho. Habla de tus trabajos reales (o de estudios y prácticas) y ten a mano los años.",
      mission: "Explica tu trabajo actual y uno anterior, con fechas y tareas, y responde con honestidad a algo que no has hecho nunca.",
      mustUse: ["I was in charge of customer orders.", "I learned how to work under pressure.", "I've never used that program, but I learn quickly."],
      characterName: "William Grant",
      characterRole: "Responsable del departamento",
      voiceId: "JBFqnCBsd6RMkjVDRZzb",
      firstMessage: "Good morning, please sit down. Can you tell me about your current job?",
      persona: "William Grant, 54, a British department manager. Polite and precise. He likes dates, facts and honest answers.",
      scenario:
        FACE_TO_FACE + REAL +
        "You are interviewing the candidate and want to understand their work history. You ask about the current or most recent job, one earlier job, the dates and the daily tasks. If they have little experience, ask about studies or internships instead. Your team uses a planning program called Plannery, which almost nobody knows.",
      learnerGoal:
        "The learner must explain their current or latest job and an earlier one, with dates and specific tasks, and answer honestly about a program they have never used.",
      behaviour:
        B1 +
        "Ask one question at a time: first the current job, then dates, then daily tasks, then an earlier job.\nIf an answer is vague, ask: 'What did you do on a normal day?'\nIf you are not sure whether they still work there, ask: 'Are you still there now?'\nOne obstacle: ask 'Have you ever used Plannery?' If they say no but show they want to learn, say 'That's fine. We can teach you.' If they say yes, ask 'What did you use it for?'\nWhen you have dates, tasks and two experiences, say 'Thank you, now I have a clear picture' and end the conversation. If not, after four and a half minutes thank them and end.",
      skillCriteria: [
        "Uses the past simple for finished jobs and the present perfect for the current one, well enough to be understood.",
        "Gives dates or length of time.",
        "Describes specific tasks, not only job titles.",
        "Mentions something they learned or achieved.",
        "Answers honestly about the program and shows willingness to learn.",
      ],
    },
    imageAlt: "Un candidato explica su experiencia en un despacho mientras William escucha con el currículum en la mano.",
    imageScene: "Single scene in a classic bright office: a Spanish man of 35 explaining his work experience, relaxed hands; across the desk a polite British manager of 54 with glasses, holding a sheet of paper with only blurred lines, listening with interest",
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    slug: "por-que-esta-empresa",
    section: START,
    order: 3,
    free: false,
    duration: "20 min",
    title: "«Why do you want to work here?»: cómo responder | aprendoingles.online",
    h1: "¿Por qué quieres trabajar aquí?",
    metaDescription:
      "Responde a «Why do you want to work here?» en inglés: algo real de la empresa, algo tuyo y cómo encajan. Nivel B1, con práctica por voz.",
    description: "Algo concreto de la empresa, algo tuyo y cómo encajan las dos cosas.",
    intro:
      "«Because it's a great company» sirve para cualquier empresa. Por eso no sirve para ninguna. La respuesta que funciona une dos piezas: algo concreto de ellos, que has leído de verdad, y algo tuyo que encaja. Diez minutos en su web te dan la primera; la segunda ya la tienes. Y un detalle de tono: habla de lo que puedes aportar, no solo de lo que te vas a llevar.",
    vocabulary: [
      { term: "To apply for", definition: "Solicitar, presentarse a un puesto. Siempre con «for».", example: "I applied for this job last week." },
      { term: "Values", definition: "Valores.", example: "Your values are important to me." },
      { term: "To grow", definition: "Crecer, también en lo profesional.", example: "I want to grow in this field." },
      { term: "To contribute", definition: "Aportar, contribuir.", example: "I can contribute my language skills." },
      { term: "Challenge", definition: "Reto.", example: "This job is a good challenge for me." },
      { term: "To be a good fit", definition: "Encajar bien en un puesto o equipo.", example: "I think I'm a good fit for the team." },
    ],
    keyPhrases: [
      { phrase: "I read about your training programme on your website.", translation: "Leí en su web sobre su programa de formación.", context: "Un dato concreto demuestra que te has informado." },
      { phrase: "I like the way you work with small companies.", translation: "Me gusta cómo trabajan con empresas pequeñas.", context: "«The way you...»: cómo hacen las cosas." },
      { phrase: "I think I can help you with new customers.", translation: "Creo que puedo ayudarles con los clientes nuevos.", context: "Pasa de lo que quieres a lo que aportas." },
      { phrase: "My experience in shops is useful for this job.", translation: "Mi experiencia en tiendas es útil para este trabajo.", context: "Une tu pasado con su puesto." },
      { phrase: "I'd like to grow in a company like yours.", translation: "Me gustaría crecer en una empresa como la suya.", context: "Dice que piensas quedarte, sin prometer diez años." },
      { phrase: "What I like most is that you work in teams.", translation: "Lo que más me gusta es que trabajan en equipo.", context: "«What I like most is...»: énfasis fácil y natural." },
    ],
    exercise: {
      instruction: "Elige la respuesta que mejor convence.",
      questions: [
        { question: "Why do you want to work here? Which answer is the most convincing?", options: ["Because it's a great company.", "Because it's near my house.", "I read about your training programme, and I'd like to grow here."], correct: 2 },
        { question: "Complete: I applied ___ this job last week.", options: ["for", "to", "at"], correct: 0 },
        { question: "«I'm a good fit for the team» quiere decir que...", options: ["estoy en buena forma", "encajo bien en el equipo", "voy bien vestido"], correct: 1 },
        { question: "¿Qué conviene hacer antes de la entrevista?", options: ["Leer la web de la empresa y apuntar un dato.", "Aprenderse la respuesta de memoria.", "Preparar una lista de quejas."], correct: 0 },
        { question: "Which sentence talks about what you can give?", options: ["I want a better salary.", "I need a change.", "I think I can help you with new customers."], correct: 2 },
      ],
    },
    practice: {
      key: "interview-why-us",
      title: "Convence a Rachel de que quieres ese puesto",
      brief:
        "Rachel Kim, de Mossbury, te entrevista por videollamada. Mossbury vende productos de limpieza ecológicos, tiene 60 empleados, forma a su gente dos semanas al entrar y acaba de abrir oficina en España. Buscas un puesto allí en lo tuyo.",
      mission: "Explica por qué Mossbury, con al menos un dato concreto, qué puedes aportar tú y por qué encajáis.",
      mustUse: ["I read about your training programme on your website.", "I think I can help you with new customers.", "I'd like to grow in a company like yours."],
      characterName: "Rachel Kim",
      characterRole: "Responsable de personas en Mossbury",
      voiceId: "hpp4J3VqNfWAUOO0d1Us",
      firstMessage: "Hi! Thanks for your time today. So, why do you want to work at Mossbury?",
      persona: "Rachel Kim, 40, an American people manager. Warm and proud of her company. She has heard 'it's a great company' a hundred times.",
      scenario:
        VIDEO_CALL + REAL +
        "Your company is Mossbury. It sells ecological cleaning products, has sixty employees, gives new people two weeks of training and has just opened an office in Spain. The candidate can apply for any role. You want to know if they are really interested or if they send the same CV to everybody.",
      learnerGoal:
        "The learner must explain why they want to work at Mossbury with at least one specific fact, say what they can contribute, and connect their experience with the company.",
      behaviour:
        B1 +
        "If the answer is general, say: 'Many people say that. What do you like about us exactly?'\nIf they mention a real fact about Mossbury, sound pleased and add one small detail.\nIf they only talk about what they want, ask: 'And what can you do for us?'\nOne obstacle: ask once 'We are a small company. Why not a big one?' Accept any honest reason.\nIf they invent a false fact, correct it kindly: 'Actually, we have sixty people.'\nWhen you know why, what they can contribute and how they fit, say 'I like that. Thank you!' and end the call. If not, after four and a half minutes say you have another interview and end.",
      skillCriteria: [
        "Mentions at least one specific and true fact about the company.",
        "Explains why that fact matters to them.",
        "Says what they can contribute.",
        "Connects their experience with the job.",
        "Answers why a small company with an honest, positive reason.",
      ],
    },
    imageAlt: "Un candidato habla con entusiasmo por videollamada con Rachel, sentada en una oficina con plantas y botellas sin etiqueta.",
    imageScene: "Split scene with a thin golden diagonal divider, linked by a dotted golden sound-wave line. Left side: a Spanish man of 30 in a light shirt speaking with enthusiasm on a video call, a notebook with blank pages next to him. Right side: a warm Korean-American woman of 40 in a green, plant-filled office with unlabelled refillable bottles on a shelf",
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    slug: "puntos-fuertes-y-debiles",
    section: PROVE,
    order: 4,
    free: false,
    duration: "20 min",
    title: "Puntos fuertes y débiles en inglés | aprendoingles.online",
    h1: "Tus puntos fuertes y ese punto débil",
    metaDescription:
      "Habla de tus puntos fuertes con un ejemplo y de un punto débil sin hundirte, en inglés. Frases de nivel B1 y práctica por voz.",
    description: "Un punto fuerte con prueba y un punto débil con plan. Sin decir «soy perfeccionista».",
    intro:
      "«My weakness is that I'm a perfectionist». Quien entrevista lo ha oído tantas veces que podría terminarte la frase. Mejor un punto débil de verdad, pequeño y con plan: qué te cuesta y qué estás haciendo para mejorarlo. Con los fuertes pasa lo contrario: nos da apuro decirlos. Ponles un ejemplo delante y ya no suena a presumir. Suena a dato.",
    vocabulary: [
      { term: "Strength", definition: "Punto fuerte. Viene de «strong».", example: "My main strength is communication." },
      { term: "Weakness", definition: "Punto débil.", example: "My weakness is speaking in public." },
      { term: "Reliable", definition: "De fiar, que cumple.", example: "My colleagues say I'm reliable." },
      { term: "Patient", definition: "Paciente. Se pronuncia «péishent».", example: "I'm patient with difficult customers." },
      { term: "To improve", definition: "Mejorar.", example: "I'm trying to improve my English." },
      { term: "To find it hard to", definition: "Costarle a uno hacer algo.", example: "I find it hard to say no." },
    ],
    keyPhrases: [
      { phrase: "One of my strengths is that I'm very organised.", translation: "Uno de mis puntos fuertes es que soy muy organizado.", context: "«One of my strengths»: el nombre va en plural." },
      { phrase: "For example, I planned an event for two hundred people.", translation: "Por ejemplo, organicé un evento para doscientas personas.", context: "El ejemplo es lo que se recuerda." },
      { phrase: "My colleagues say I'm calm under pressure.", translation: "Mis compañeros dicen que mantengo la calma bajo presión.", context: "Lo dicen otros: más fácil para ti y más creíble." },
      { phrase: "I sometimes find it hard to ask for help.", translation: "A veces me cuesta pedir ayuda.", context: "Real, pequeño y con «sometimes»." },
      { phrase: "I'm working on it: now I ask earlier.", translation: "Estoy en ello: ahora pregunto antes.", context: "Sin esta frase, la anterior se queda coja." },
      { phrase: "It has improved a lot this year.", translation: "Ha mejorado mucho este año.", context: "Cierra el punto débil en positivo." },
    ],
    exercise: {
      instruction: "Elige la respuesta más creíble.",
      questions: [
        { question: "¿Cuál es correcta?", options: ["One of my strengths is that I'm organised.", "One of my strength is that I'm organised.", "One of my strong is that I'm organised."], correct: 0 },
        { question: "What is the best answer to 'What is your weakness?'", options: ["I don't have any.", "I sometimes find it hard to ask for help, but now I ask earlier.", "I'm always late."], correct: 1 },
        { question: "Complete: I find it ___ to say no.", options: ["hardly", "hard", "harder than"], correct: 1 },
        { question: "A 'reliable' person is someone who...", options: ["talks a lot", "is always relaxed", "does what they promise"], correct: 2 },
        { question: "Has dicho que eres organizada. ¿Qué añades?", options: ["Un ejemplo concreto.", "Otros cinco adjetivos.", "Nada, ya está claro."], correct: 0 },
      ],
    },
    practice: {
      key: "interview-strengths",
      inPerson: true,
      title: "Háblale a Thomas de lo que haces bien (y lo que no)",
      brief:
        "Segunda entrevista, en la oficina. Thomas Reed ya conoce tu currículum; ahora quiere saber cómo trabajas. Prepara un punto fuerte con un ejemplo real y un punto débil pequeño.",
      mission: "Cuenta un punto fuerte con un ejemplo concreto y un punto débil con lo que haces para mejorarlo.",
      mustUse: ["One of my strengths is that I'm very organised.", "I sometimes find it hard to ask for help.", "I'm working on it: now I ask earlier."],
      characterName: "Thomas Reed",
      characterRole: "Responsable del equipo al que entrarías",
      voiceId: "CwhRBWXzGAHq8TQ4Fs17",
      firstMessage: "Good to see you again. Today I'd like to know how you work.",
      persona: "Thomas Reed, 45, an American team manager. Relaxed, with a sense of humour. He doesn't believe perfect answers.",
      scenario:
        FACE_TO_FACE + REAL +
        "You are the candidate's possible future manager. You want to know one real strength, with an example, and one real weakness. You are not looking for a perfect person. You want someone honest who learns.",
      learnerGoal:
        "The learner must describe a strength with a specific example, and a real but small weakness with what they are doing to improve it.",
      behaviour:
        B1 +
        "First ask: 'What are you really good at?' If they give no example, ask: 'Can you give me an example?'\nThen ask: 'And what do you find difficult?'\nOne obstacle: if they say they are a perfectionist, work too much or have no weaknesses, smile and say 'Everybody says that. Tell me a real one.'\nIf they give a real weakness, ask: 'And what are you doing about it?'\nIf they are too negative about themselves, say kindly: 'That's normal. We all have something.'\nWhen you have a strength with an example and a weakness with a plan, say 'Thanks for being honest. I like that' and end the conversation. If not, after four and a half minutes thank them and end.",
      skillCriteria: [
        "Names a clear strength that is useful at work.",
        "Supports it with a specific example.",
        "Names a real weakness, not a hidden compliment.",
        "Explains what they are doing to improve it.",
        "Sounds honest and positive, without being too hard on themselves.",
      ],
    },
    imageAlt: "Una candidata sonríe mientras responde a Thomas en una sala luminosa, los dos relajados y con un vaso de agua en la mesa.",
    imageScene: "Single scene in a relaxed bright meeting room: a Spanish woman of 32 answering with an honest smile, one hand on her chest; a relaxed American man of 45 in a casual blazer smiling back; two glasses of water on the table",
  },

  // ───────────────────────── 5 ─────────────────────────
  {
    slug: "contar-un-logro-metodo-star",
    section: PROVE,
    order: 5,
    free: false,
    duration: "25 min",
    title: "El método STAR en inglés, paso a paso | aprendoingles.online",
    h1: "Contar un logro con el método STAR",
    metaDescription:
      "Responde a «Tell me about a time when...» en inglés con el método STAR: situación, tarea, acción y resultado. Nivel B1 y práctica por voz.",
    description: "Situación, tarea, acción y resultado: una historia corta que demuestra lo que dices.",
    intro:
      "Cuando una pregunta empieza por «Tell me about a time when...», te están pidiendo una historia, no una opinión. STAR te la ordena: situación (dónde y cuándo), tarea (qué había que hacer), acción (qué hiciste tú) y resultado (cómo acabó). El fallo típico es quedarse a vivir en la situación. Dos frases para el contexto, y lo gordo, en la acción. En primera persona: «I», no «we».",
    vocabulary: [
      { term: "Achievement", definition: "Logro.", example: "This was my biggest achievement last year." },
      { term: "To deal with", definition: "Ocuparse de algo difícil, tratar con alguien.", example: "I had to deal with an angry customer." },
      { term: "To realise", definition: "Darse cuenta. No es «realizar». En EE. UU., «realize».", example: "I realised that the date was wrong." },
      { term: "In the end", definition: "Al final, después de todo. «At the end» es al final de algo.", example: "In the end, everything went well." },
      { term: "Result", definition: "Resultado.", example: "The result was very positive." },
      { term: "To be proud of", definition: "Estar orgulloso de. Siempre con «of».", example: "I'm proud of that project." },
    ],
    keyPhrases: [
      { phrase: "Last year, we had a problem with a big order.", translation: "El año pasado tuvimos un problema con un pedido grande.", context: "Situación. Cuándo y qué, en una frase." },
      { phrase: "I had to find a solution in two days.", translation: "Tenía que encontrar una solución en dos días.", context: "Tarea. «Had to»: lo que te tocaba a ti." },
      { phrase: "First, I called the customer and explained the situation.", translation: "Primero llamé al cliente y le expliqué la situación.", context: "Acción. Ordena con «first», «then» y «after that»." },
      { phrase: "Then I found another supplier.", translation: "Después encontré otro proveedor.", context: "Más acción, y en primera persona." },
      { phrase: "In the end, the order arrived on time.", translation: "Al final, el pedido llegó a tiempo.", context: "Resultado. Si tienes una cifra, dila aquí." },
      { phrase: "I learned that it's better to ask for help early.", translation: "Aprendí que es mejor pedir ayuda pronto.", context: "El remate: lo que te llevaste." },
    ],
    exercise: {
      instruction: "Ordena la historia y elige la mejor opción.",
      questions: [
        { question: "En STAR, «I called the customer and explained the situation» es...", options: ["la situación", "la acción", "el resultado"], correct: 1 },
        { question: "Complete: I ___ to find a solution in two days.", options: ["had", "must", "did"], correct: 0 },
        { question: "Which sentence is a result?", options: ["We had a big order.", "Then I found another supplier.", "In the end, the order arrived on time."], correct: 2 },
        { question: "«I realised that the date was wrong» significa...", options: ["realicé la fecha equivocada", "me di cuenta de que la fecha estaba mal", "cambié la fecha"], correct: 1 },
        { question: "The interviewer wants to know what YOU did. Which sentence is best?", options: ["We solved it together.", "It was solved.", "First, I called the customer."], correct: 2 },
      ],
    },
    practice: {
      key: "interview-star",
      title: "Cuéntale a Olivia un problema que resolviste",
      brief:
        "Olivia Price te entrevista por videollamada y va a pedirte un ejemplo real: una vez que resolviste un problema. Puede ser del trabajo, de los estudios o de un voluntariado. Piensa la historia antes de empezar.",
      mission: "Cuenta la historia en orden: situación, tarea, qué hiciste tú y cómo acabó. Termina con lo que aprendiste.",
      mustUse: ["I had to find a solution in two days.", "First, I called the customer and explained the situation.", "In the end, the order arrived on time.", "I learned that it's better to ask for help early."],
      characterName: "Olivia Price",
      characterRole: "Responsable de operaciones",
      voiceId: "pFZP5JQG7iQjIQuC4Bku",
      firstMessage: "Hello! Tell me about a time when you solved a problem.",
      persona: "Olivia Price, 43, a British operations manager. Attentive and kind. She wants real stories, with details, not theory.",
      scenario:
        VIDEO_CALL + REAL +
        "You are interviewing the candidate with example questions. You want one real story about a problem they solved: what happened, what they had to do, what they did and how it ended. The story can come from work, studies or volunteering.",
      learnerGoal:
        "The learner must tell one short, ordered story about a problem they solved: situation, task, their own actions, result, and what they learned.",
      behaviour:
        B1 +
        "Listen and leave silences: thinking takes time.\nIf they talk in general, say: 'Can you think of one specific day?'\nIf they always say 'we', ask: 'And what did you do yourself?'\nIf the result is missing, ask: 'And how did it end?'\nOne obstacle: at the end, ask 'What would you change now?' Accept simple answers. If they don't understand, say 'What did you learn?'\nWhen you have the situation, their actions, the result and one lesson, say 'That's a very good example, thank you' and end the call. If not, after four and a half minutes thank them and end.",
      skillCriteria: [
        "Sets the situation in one or two sentences.",
        "Explains what they had to do.",
        "Describes their own actions, in order and in the first person.",
        "Gives a clear result.",
        "Says what they learned or would change.",
      ],
    },
    imageAlt: "Un candidato cuenta una historia por videollamada con gestos ordenados mientras Olivia toma notas con interés.",
    imageScene: "Split scene with a thin golden diagonal divider, linked by a dotted golden sound-wave line. Left side: a Spanish man of 40 telling a story on a video call, counting a step on his fingers, engaged expression. Right side: an attentive British woman of 43 taking notes in an office next to a warehouse window with parcels",
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    slug: "preguntas-dificiles",
    section: CLOSE,
    order: 6,
    free: false,
    duration: "20 min",
    title: "Preguntas difíciles en una entrevista en inglés | aprendoingles.online",
    h1: "Preguntas difíciles: el hueco en el currículum y por qué te fuiste",
    metaDescription:
      "Responde en inglés a las preguntas incómodas: por qué dejaste un trabajo o qué hiciste durante un parón. Nivel B1 y práctica por voz.",
    description: "Explicar un parón o un cambio con calma, en dos frases y sin hablar mal de nadie.",
    intro:
      "Un hueco en el currículum no es un delito, pero mucha gente lo explica como si lo fuera. La respuesta que funciona es corta: qué pasó, qué hiciste mientras y por qué ahora sí. Sin detalles íntimos (no los debes) y sin hablar mal de nadie, aunque se lo haya ganado. Y si la pregunta te pilla en blanco, compra tiempo: «That's a good question. Let me think for a second». Pensar también queda bien.",
    vocabulary: [
      { term: "Gap", definition: "Hueco, periodo sin trabajar.", example: "There is a gap in my CV." },
      { term: "To take a break", definition: "Hacer un parón.", example: "I took a break for family reasons." },
      { term: "To leave a job", definition: "Dejar un trabajo. El pasado es «left».", example: "I left my job in June." },
      { term: "To be made redundant", definition: "Que te despidan porque el puesto desaparece. En EE. UU., «to be laid off».", example: "I was made redundant when the office closed." },
      { term: "In the meantime", definition: "Mientras tanto.", example: "In the meantime, I did an online course." },
      { term: "Ready", definition: "Preparado, listo.", example: "Now I'm ready to start again." },
    ],
    keyPhrases: [
      { phrase: "That's a good question. Let me think for a second.", translation: "Buena pregunta. Déjeme pensar un segundo.", context: "Te da cinco segundos y suena seguro." },
      { phrase: "I took a year off for personal reasons.", translation: "Paré un año por motivos personales.", context: "No tienes que dar más detalles." },
      { phrase: "During that time, I studied English and did a course.", translation: "Durante ese tiempo estudié inglés e hice un curso.", context: "Di algo que hiciste, por pequeño que sea." },
      { phrase: "The company closed its office, so I lost my job.", translation: "La empresa cerró la oficina y perdí el trabajo.", context: "Un hecho, sin drama ni culpables." },
      { phrase: "I learned a lot there, but I needed a change.", translation: "Aprendí mucho allí, pero necesitaba un cambio.", context: "Para una salida voluntaria. Primero, lo bueno." },
      { phrase: "Now I'm ready for a new project.", translation: "Ahora estoy listo para un proyecto nuevo.", context: "Cierra mirando hacia delante." },
    ],
    exercise: {
      instruction: "Elige la respuesta más profesional.",
      questions: [
        { question: "Why did you leave your last job? What is the best answer?", options: ["My boss was terrible.", "I learned a lot there, but I needed a change.", "I don't want to talk about it."], correct: 1 },
        { question: "Necesitas unos segundos para pensar. ¿Qué dices?", options: ["That's a good question. Let me think for a second.", "I don't know.", "Next question, please."], correct: 0 },
        { question: "Complete: I ___ my job in June.", options: ["leaved", "live", "left"], correct: 2 },
        { question: "'I was made redundant' means that...", options: ["my position disappeared", "I made a mistake", "I got a better job"], correct: 0 },
        { question: "Paraste un año por un asunto familiar. ¿Cuánto tienes que contar?", options: ["Todos los detalles.", "Nada: mejor ocultarlo.", "Que fue por motivos personales y qué hiciste mientras."], correct: 2 },
      ],
    },
    practice: {
      key: "interview-hard-questions",
      inPerson: true,
      title: "Explícale el parón a Patricia",
      brief:
        "En tu currículum hay un año sin trabajar y Patricia Hall lo ha visto. Puedes usar tu caso o este: tu empresa cerró la oficina, paraste un año por motivos personales e hiciste un curso online. Estáis en su despacho.",
      mission: "Explica el parón en dos o tres frases, di qué hiciste mientras, no hables mal de nadie y termina en positivo.",
      mustUse: ["That's a good question. Let me think for a second.", "I took a year off for personal reasons.", "During that time, I studied English and did a course.", "Now I'm ready for a new project."],
      characterName: "Patricia Hall",
      characterRole: "Directora de recursos humanos",
      voiceId: "XrExE9yKIg1WjnnlVkGX",
      firstMessage: "Thank you for coming. I have a question about your CV.",
      persona: "Patricia Hall, 51, an American human resources director. Serious at first, but fair. She respects people who explain things simply.",
      scenario:
        FACE_TO_FACE + REAL +
        "You have seen that the candidate didn't work for about a year. You are not against it; you want to understand it and to know that they are ready to work now. Personal details are not your business, and you never ask for them.",
      learnerGoal:
        "The learner must explain the gap briefly and calmly, say what they did during that time, avoid criticising anyone, and finish with a positive message about the future.",
      behaviour:
        B1 +
        "Ask first: 'I see a year without work here. What happened?'\nIf they give a short, calm answer, say 'I understand.' and ask: 'What did you do during that time?'\nIf they give too many personal details, say kindly: 'That's fine, you don't need to tell me more.'\nOne obstacle: ask 'And why did you leave your last job?' If they criticise their old company, stay silent for a moment and then ask 'And what did you learn there?'\nIf they ask for time to think, say 'Of course, take your time.'\nWhen the gap is clear and they say they are ready, say 'Thank you. That's all clear now' and end the conversation. If not, after four and a half minutes thank them and end.",
      skillCriteria: [
        "Explains the gap briefly, without too many personal details.",
        "Says what they did or learned during that time.",
        "Doesn't criticise a former boss or company.",
        "Stays calm, asking for time to think if necessary.",
        "Finishes with a positive message: ready to start.",
      ],
    },
    imageAlt: "Una candidata responde con calma a Patricia, que señala un currículum sobre la mesa de su despacho.",
    imageScene: "Single scene in an elegant office: a Spanish woman of 38 answering calmly, sitting upright; across the desk a serious but fair American woman of 51 pointing gently at a sheet with only blurred lines; soft evening light, a plant and a lamp",
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    slug: "hablar-del-salario",
    section: CLOSE,
    order: 7,
    free: false,
    duration: "20 min",
    title: "Hablar del salario en una entrevista en inglés | aprendoingles.online",
    h1: "Hablar de dinero sin ponerte rojo",
    metaDescription:
      "Habla del salario en inglés: da una horquilla, pregunta por las condiciones y pide tiempo para pensarlo. Nivel B1 y práctica por voz.",
    description: "Dar una horquilla, preguntar por las condiciones y pedir tiempo para decidir.",
    intro:
      "Hablar de dinero en tu idioma ya cuesta; en otro, más. La ventaja es que el guion es corto. Llega con una horquilla pensada, dila sin pedir perdón y pregunta por el resto: horario, teletrabajo, vacaciones. En muchos países se habla en bruto y por año, así que comprueba siempre de qué estáis hablando. Y si te hacen una oferta, no tienes que contestar en ese segundo.",
    vocabulary: [
      { term: "Salary range", definition: "Horquilla salarial: entre un mínimo y un máximo.", example: "What is the salary range for this job?" },
      { term: "Gross", definition: "Bruto, antes de impuestos. Neto es «net».", example: "Is that gross or net?" },
      { term: "Per year", definition: "Al año. Lo habitual al hablar de salarios en inglés.", example: "The salary is thirty thousand euros per year." },
      { term: "Benefits", definition: "Ventajas además del sueldo: seguro, comidas, formación...", example: "The benefits include private health insurance." },
      { term: "Remote work", definition: "Teletrabajo.", example: "Is remote work possible?" },
      { term: "Offer", definition: "Oferta. También es verbo: «to offer».", example: "Thank you for the offer." },
    ],
    keyPhrases: [
      { phrase: "I'm looking for between 28,000 and 32,000 euros per year.", translation: "Busco entre 28.000 y 32.000 euros al año.", context: "Una horquilla. Cambia las cifras por las tuyas y di «gross» si es bruto." },
      { phrase: "Is that gross or net?", translation: "¿Eso es bruto o neto?", context: "Pregúntalo siempre. La diferencia es grande." },
      { phrase: "Could you tell me about the working hours?", translation: "¿Podría hablarme del horario?", context: "El dinero no es la única condición." },
      { phrase: "Is it possible to work from home some days?", translation: "¿Es posible trabajar desde casa algunos días?", context: "Pregunta abierta y educada, sin exigir." },
      { phrase: "It's a little lower than I expected.", translation: "Es un poco menos de lo que esperaba.", context: "Dilo con calma y espera. El silencio trabaja por ti." },
      { phrase: "Can I have two days to think about it?", translation: "¿Puedo tener dos días para pensarlo?", context: "Normal y profesional. Pon tú el plazo." },
    ],
    exercise: {
      instruction: "Elige la mejor opción para hablar de condiciones.",
      questions: [
        { question: "«Bruto» en un salario es...", options: ["brute", "gross", "net"], correct: 1 },
        { question: "They ask: 'What salary are you looking for?' What is the best answer?", options: ["I'm looking for between 28,000 and 32,000 euros per year.", "What you want.", "A lot of money."], correct: 0 },
        { question: "Complete: It's a little lower ___ I expected.", options: ["that", "as", "than"], correct: 2 },
        { question: "Te hacen una oferta y quieres pensarla. ¿Qué dices?", options: ["Maybe yes, maybe no.", "Can I have two days to think about it?", "I'll never accept that."], correct: 1 },
        { question: "Which of these is a benefit?", options: ["Private health insurance", "The interview", "Your CV"], correct: 0 },
      ],
    },
    practice: {
      key: "interview-salary",
      title: "Habla de condiciones con Michael",
      brief:
        "Has gustado y Michael Stone te llama por teléfono para hablar de condiciones. Tu objetivo: entre 28.000 y 32.000 euros brutos al año y un par de días de teletrabajo. No tienes que decidir hoy.",
      mission: "Di tu horquilla, aclara si la oferta es en bruto, pregunta por el horario o el teletrabajo y pide dos días para pensarlo.",
      mustUse: ["I'm looking for between 28,000 and 32,000 euros per year.", "Is that gross or net?", "Is it possible to work from home some days?", "Can I have two days to think about it?"],
      characterName: "Michael Stone",
      characterRole: "Responsable de contratación",
      voiceId: "iP95p4xoKVk53GoZ742B",
      firstMessage: "Hi, I have good news! We liked you. Can we talk about the conditions?",
      persona: "Michael Stone, 42, an American hiring manager. Friendly and direct. He wants to hire this person and speaks openly about money.",
      scenario:
        PHONE + REAL +
        "You want to hire the learner. Facts, given only when asked or when it is time: your first offer is twenty-seven thousand euros per year, gross; you can go up to twenty-nine thousand if they say it is lower than they expected or give a reason; the working hours are nine to five thirty; two days a week from home are possible; there are twenty-five days of holiday; you need an answer by Friday.",
      learnerGoal:
        "The learner must say their salary range (28,000 to 32,000 euros per year), check if the offer is gross or net, ask about at least one other condition, react politely to a low offer, and ask for time to think.",
      behaviour:
        B1 +
        "First ask: 'What salary are you looking for?' Then say: 'We can offer twenty-seven thousand euros.' Don't say gross or net unless they ask.\nOne obstacle: the offer is lower than their range. If they say so politely, answer 'I understand. We can go up to twenty-nine thousand.' If they say nothing, don't raise it.\nIf they ask for more than twenty-nine thousand, say 'I'm sorry, that's our maximum this year.'\nAnswer questions about hours, home days and holidays with one fact each.\nIf they accept at once, say 'Great! Do you have any questions about the job?'\nIf they ask for time, say 'Of course. Can you tell me by Friday?' and end the call warmly. If nothing is decided after four and a half minutes, say you will send the offer by email and end.",
      skillCriteria: [
        "Gives a clear salary range without apologising.",
        "Checks if the amount is gross or net.",
        "Reacts politely to an offer below their range.",
        "Asks about at least one other condition: hours, home days or holidays.",
        "Asks for time to think, or closes with a clear next step.",
      ],
    },
    imageAlt: "Una mujer habla por teléfono con unas notas delante mientras Michael le explica las condiciones desde su oficina.",
    imageScene: "Split scene with a thin golden diagonal divider, linked by a dotted golden sound-wave line. Left side: a Spanish woman of 30 on the phone at her kitchen table, calm and focused, a notebook with blank pages and a coffee. Right side: a friendly American man of 42 on the phone in a modern office, smiling, a plain folder open on his desk",
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    slug: "tus-preguntas-y-cierre",
    section: CLOSE,
    order: 8,
    free: false,
    duration: "20 min",
    title: "Qué preguntar al final de la entrevista en inglés | aprendoingles.online",
    h1: "«Do you have any questions for us?»: tus preguntas y el cierre",
    metaDescription:
      "Qué preguntar al final de una entrevista en inglés, cómo saber los siguientes pasos y cómo despedirte. Nivel B1, con práctica por voz.",
    description: "Dos buenas preguntas, los siguientes pasos y una despedida que se recuerde.",
    intro:
      "«Do you have any questions for us?» también es una pregunta de examen, y la peor respuesta es «no». Lleva tres preparadas, porque alguna te la responderán antes. Las que mejor funcionan tratan del trabajo de verdad: un día normal, el equipo, qué esperan de ti los primeros meses. Después pregunta por los siguientes pasos, da las gracias y repite en una frase que te interesa. Eso último casi nadie lo hace.",
    vocabulary: [
      { term: "Next step", definition: "Siguiente paso.", example: "What is the next step?" },
      { term: "To expect", definition: "Esperar que algo ocurra. «Esperar a alguien» es «to wait».", example: "What do you expect from a new person?" },
      { term: "To hear from", definition: "Tener noticias de alguien.", example: "I hope to hear from you soon." },
      { term: "Daily", definition: "Diario, de cada día.", example: "What are the daily tasks?" },
      { term: "To hire", definition: "Contratar.", example: "When do you want to hire someone?" },
      { term: "To get in touch", definition: "Ponerse en contacto.", example: "We'll get in touch next week." },
    ],
    keyPhrases: [
      { phrase: "Yes, I have a couple of questions.", translation: "Sí, tengo un par de preguntas.", context: "Siempre sí. Y mirar tus notas está permitido." },
      { phrase: "What does a normal day look like in this job?", translation: "¿Cómo es un día normal en este puesto?", context: "«What does it look like?»: cómo es. No lleva «how»." },
      { phrase: "What do you expect from me in the first three months?", translation: "¿Qué esperan de mí en los tres primeros meses?", context: "La más potente: ya te imaginan dentro." },
      { phrase: "What do you like about working here?", translation: "¿Qué le gusta de trabajar aquí?", context: "Invita a una respuesta personal. Escucha bien." },
      { phrase: "What are the next steps?", translation: "¿Cuáles son los siguientes pasos?", context: "Para no irte a casa a mirar el teléfono sin saber." },
      { phrase: "Thank you for your time. I'm very interested in this job.", translation: "Gracias por su tiempo. Me interesa mucho este trabajo.", context: "Agradecimiento e interés. Es lo último que oyen." },
    ],
    exercise: {
      instruction: "Elige la mejor forma de terminar la entrevista.",
      questions: [
        { question: "They ask: 'Do you have any questions for us?' What is the best answer?", options: ["No, everything is clear.", "Yes, I have a couple of questions.", "Only one: the holidays."], correct: 1 },
        { question: "¿Cuál es correcta?", options: ["How does a normal day look like?", "What a normal day looks like?", "What does a normal day look like?"], correct: 2 },
        { question: "Quieres saber qué pasa después de la entrevista. ¿Qué preguntas?", options: ["What are the next steps?", "And now what?", "Did I win?"], correct: 0 },
        { question: "'We'll get in touch next week' means...", options: ["we will meet in the office", "we will contact you next week", "we will touch your CV"], correct: 1 },
        { question: "Complete: What do you ___ from me in the first three months?", options: ["wait", "hope", "expect"], correct: 2 },
      ],
    },
    practice: {
      key: "interview-closing",
      inPerson: true,
      title: "Cierra la entrevista con Daniel",
      brief:
        "La entrevista con Daniel Wright va llegando al final. Te ha gustado el puesto y quieres dejar buena impresión. Estáis en la oficina. Prepara dos o tres preguntas antes de empezar.",
      mission: "Haz al menos dos buenas preguntas, reacciona a lo que te cuente, pregunta por los siguientes pasos y despídete mostrando interés.",
      mustUse: ["What does a normal day look like in this job?", "What do you expect from me in the first three months?", "What are the next steps?", "Thank you for your time. I'm very interested in this job."],
      characterName: "Daniel Wright",
      characterRole: "Director de la oficina",
      voiceId: "onwK4e9ZLuTAKqWW03F9",
      firstMessage: "Well, that's all from me. Do you have any questions for us?",
      persona: "Daniel Wright, 49, a British office director. Pleasant and a little tired after a day of interviews. A good question wakes him up.",
      scenario:
        FACE_TO_FACE + REAL +
        "The interview is almost over. Facts, given only when asked, one per answer: a normal day starts with a short team meeting at nine, and then everybody works on their own projects; in the first three months, a new person must learn how the team works and finish one small project; what you like about working here is that people help each other; the next step is a short meeting with the team, and you will write next Wednesday.",
      learnerGoal:
        "The learner must ask at least two good questions about the job, react to your answers, ask about the next steps, and say goodbye with thanks and interest.",
      behaviour:
        B1 +
        "Answer each question with one fact and wait.\nIf they say they have no questions, say: 'Nothing at all? You can ask me anything.'\nIf they only ask about money or holidays, answer: 'We can talk about that in the next meeting. Anything about the job?'\nOne obstacle: after their second question, ask one back: 'And why should we choose you?' Accept a short, clear answer.\nIf they react to something you said, sound more interested.\nWhen they have asked about the next steps and said thank you, say 'It was a pleasure. Goodbye!' and end the conversation. If not, after four and a half minutes say the next candidate is waiting and end politely.",
      skillCriteria: [
        "Says yes and asks at least two questions about the job or the team.",
        "Reacts to the answers instead of reading a list.",
        "Answers 'why should we choose you?' briefly and clearly.",
        "Asks about the next steps.",
        "Says thank you and shows interest before leaving.",
      ],
    },
    imageAlt: "Un candidato se despide de Daniel con un apretón de manos en la puerta de un despacho, los dos sonrientes.",
    imageScene: "Single scene at the end of a job interview: a Spanish man of 29 in a neat jacket shaking hands with a pleasant British man of 49 at the door of a bright office, both smiling; two chairs and a small notebook on the table behind them",
  },
];
