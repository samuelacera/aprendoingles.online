/**
 * «Inglés para ciberseguridad», bloque A2 (lecciones 1-8): soporte y avisos.
 * El curso tiene tres bloques: ciberseguridad-a2, ciberseguridad-b1 y
 * ciberseguridad-b2. Se suben por separado con scripts/seed-lecciones.mjs.
 * Criterios de nivel (A2): 5 palabras y 3 frases por lección, 10 palabras como
 * máximo en frases y ejemplos, ejemplos siempre traducidos, sin modismos, y un
 * personaje que habla con frases cortas y trae un solo problema sencillo.
 *
 * Pendiente de que lo revise alguien del sector.
 *
 * Fuentes (consultadas el 27-12-2026):
 * - Contraseñas largas, sin cambios periódicos, y cambio si hay sospecha:
 *   NIST SP 800-63B-4, https://pages.nist.gov/800-63-4/sp800-63b.html
 * - Phishing (no abrir, avisar, cambiar la contraseña si la has dado):
 *   INCIBE, https://www.incibe.es/ciudadania/blog/que-es-el-phishing
 */
export const COURSE_REF = "course-ingles-para-ciberseguridad";
export const ID_PREFIX = "lesson-ciberseguridad";
export const SECTION = "Nivel A2 · Soporte y avisos";

const A2 =
  "LANGUAGE LEVEL: the learner has elementary (A2) English. Say ONE short sentence per turn, 10 words at most, with very common words. Ask one thing at a time. Speak slowly and clearly. No idioms. If there is a silence, or the learner says 'sorry?', say the same thing again with simpler words. Be warm and patient: small mistakes in English are never a problem. ";
const PHONE = "This is a phone call to the IT support desk of an international company in Spain. The learner works at the support desk. ";
const FACE_TO_FACE =
  "This is a FACE-TO-FACE conversation in the office of an international company in Spain, not a phone call: never mention being on a call or hanging up. The learner works in IT support. ";
const REAL =
  "You are a real employee: never mention AI, role-play or characters, and never correct the learner's English. ";

export const lessons = [
  // ───────────────────────── 1 ─────────────────────────
  {
    slug: "contestar-en-soporte",
    order: 1,
    free: true,
    duration: "15 min",
    title: "Contestar en soporte informático en inglés | aprendoingles.online",
    h1: "Contestar en soporte y saber quién llama",
    metaDescription:
      "Contesta una llamada de soporte en inglés: saluda, pregunta el nombre, el departamento y el problema. Nivel A2, con frases cortas y práctica por voz.",
    description: "Saludar, preguntar quién es, en qué departamento trabaja y qué le pasa.",
    intro:
      "Casi todas las llamadas a soporte empiezan igual: saludas, preguntas quién es y preguntas qué pasa. Tres frases y ya estás dentro. En seguridad, además, saber quién llama no es cortesía: es parte del trabajo. Pide siempre el nombre y el departamento, apúntalos y sigue. Si hablas despacio, la otra persona también lo hará.",
    vocabulary: [
      { term: "Support", definition: "Soporte, ayuda técnica. Ejemplo: «Soporte informático, buenos días».", example: "IT support, good morning." },
      { term: "Department", definition: "Departamento. Ejemplo: «Trabajo en el departamento de ventas».", example: "I work in the sales department." },
      { term: "Problem", definition: "Problema. Se dice «PRÓ-blem», con la fuerza al principio. Ejemplo: «Tengo un problema con mi ordenador».", example: "I have a problem with my computer." },
      { term: "Screen", definition: "Pantalla. Ejemplo: «La pantalla está negra».", example: "The screen is black." },
      { term: "To help", definition: "Ayudar. Ejemplo: «Puedo ayudarle con eso».", example: "I can help you with that." },
    ],
    keyPhrases: [
      { phrase: "IT support, how can I help you?", translation: "Soporte informático, ¿en qué puedo ayudarle?", context: "IT se dice letra a letra: «ai-ti»." },
      { phrase: "What is your name and department, please?", translation: "¿Su nombre y su departamento, por favor?", context: "Pregúntalo siempre, aunque te suene la voz." },
      { phrase: "What is the problem?", translation: "¿Cuál es el problema?", context: "Corta y clara. Después, escucha sin interrumpir." },
    ],
    exercise: {
      instruction: "Elige lo que dirías al contestar en soporte.",
      questions: [
        { question: "Suena el teléfono. ¿Cómo contestas?", options: ["Tell me.", "IT support, how can I help you?", "Who are you?"], correct: 1 },
        { question: "Completa: What is your name and ___, please?", options: ["department", "apartment", "depart"], correct: 0 },
        { question: "«Screen» es...", options: ["el teclado", "el ratón", "la pantalla"], correct: 2 },
        { question: "¿Cuál está bien escrita?", options: ["What the problem is?", "What is the problem?", "Which problem you have?"], correct: 1 },
        { question: "Quieres decir que puedes ayudar. ¿Qué dices?", options: ["I can help you with that.", "I can to help you.", "I help can you."], correct: 0 },
      ],
    },
    practice: {
      key: "cyber-a2-answer-support",
      title: "Contesta la llamada de Emma",
      brief: "Trabajas en el soporte informático de una empresa internacional. Suena el teléfono: es Emma Wells y su ordenador no va bien.",
      mission: "Saluda, pregunta su nombre y su departamento, y averigua cuál es el problema.",
      mustUse: ["IT support, how can I help you?", "What is your name and department, please?", "What is the problem?"],
      characterName: "Emma Wells",
      characterRole: "Empleada del departamento de ventas",
      voiceId: "pFZP5JQG7iQjIQuC4Bku",
      firstMessage: "Hello? Is this IT support?",
      persona: "Emma Wells, 34, works in the sales department. Friendly, not good with computers, a little worried.",
      scenario:
        PHONE + REAL +
        "Your computer has a problem. Facts, to be given only when asked: your name is Emma Wells; you work in the sales department; your screen is black, but the computer is on.",
      learnerGoal: "The learner must greet you, ask for your name and department, ask what the problem is, and say that they can help.",
      behaviour:
        A2 +
        "Give one fact per answer.\nIf they ask about the problem before your name, answer: 'My screen is black.' Then wait.\nThe only problem: you are worried. Ask once: 'Can you help me?'\nIf they say yes, say: 'Oh, great. Thank you!'\nWhen they know your name, your department and the problem, say: 'Thank you for your help. Bye!' and end the call. After three minutes, thank them and end.",
      skillCriteria: [
        "Answers the call with a polite greeting.",
        "Asks for the caller's name.",
        "Asks for the caller's department.",
        "Asks what the problem is and understands it.",
        "Says that they can help.",
      ],
    },
    imageAlt: "Un técnico de soporte contesta el teléfono con una sonrisa mientras una empleada llama delante de una pantalla en negro.",
    imageScene: "Split scene with a thin golden diagonal divider, linked by a dotted golden sound-wave line. Left side: a friendly young Spanish man with a headset at an IT support desk, taking notes in a notebook with blank pages. Right side: a slightly worried British woman of 34 in a sales office, holding a phone in front of a monitor with a completely black screen",
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    slug: "preguntar-por-el-equipo",
    order: 2,
    free: false,
    duration: "15 min",
    title: "Preguntar por el ordenador en inglés | aprendoingles.online",
    h1: "Preguntar qué equipo usa y qué ve en la pantalla",
    metaDescription:
      "Pregunta en inglés si usa portátil o sobremesa, qué ve en la pantalla y cuándo empezó el fallo. Lección A2 para soporte, con práctica por voz.",
    description: "Portátil o sobremesa, qué pone en la pantalla y cuándo empezó el fallo.",
    intro:
      "Tú no ves su pantalla, así que tus ojos son las preguntas. Pregunta una cosa cada vez y ofrece dos opciones: «laptop or desktop?». Así la respuesta es una palabra y la entiendes seguro. Luego pide que te lea lo que ve. Y no olvides el «when»: saber cuándo empezó resuelve la mitad de los casos.",
    vocabulary: [
      { term: "Laptop", definition: "Ordenador portátil. Ejemplo: «Uso un portátil del trabajo».", example: "I use a work laptop." },
      { term: "Desktop", definition: "Ordenador de sobremesa. Ejemplo: «¿Es un portátil o un sobremesa?».", example: "Is it a laptop or a desktop?" },
      { term: "Message", definition: "Mensaje. Ejemplo: «Hay un mensaje rojo en la pantalla».", example: "There is a red message on the screen." },
      { term: "To see", definition: "Ver. Ejemplo: «¿Qué ve ahora?».", example: "What do you see now?" },
      { term: "To start", definition: "Empezar. En pasado, «started». Ejemplo: «Empezó esta mañana».", example: "It started this morning." },
    ],
    keyPhrases: [
      { phrase: "Is it a laptop or a desktop?", translation: "¿Es un portátil o un sobremesa?", context: "Dos opciones, una respuesta fácil de entender." },
      { phrase: "What do you see on the screen?", translation: "¿Qué ve en la pantalla?", context: "Pide que lo lea tal cual, palabra a palabra." },
      { phrase: "When did it start?", translation: "¿Cuándo empezó?", context: "Con «did», el verbo va sin cambios: «start», no «started»." },
    ],
    exercise: {
      instruction: "Elige la mejor pregunta o respuesta.",
      questions: [
        { question: "Quieres saber qué ordenador tiene. ¿Qué preguntas?", options: ["Is it a laptop or a desktop?", "What computer are you?", "Do you like laptops?"], correct: 0 },
        { question: "Completa: What do you ___ on the screen?", options: ["look", "watch", "see"], correct: 2 },
        { question: "¿Cuál está bien escrita?", options: ["When it started?", "When did it start?", "When did it started?"], correct: 1 },
        { question: "«It started this morning» significa que...", options: ["empezó esta mañana", "empieza mañana", "terminó esta mañana"], correct: 0 },
        { question: "Te lee el mensaje demasiado rápido. ¿Qué dices?", options: ["You are fast.", "Slowly, please.", "No message."], correct: 1 },
      ],
    },
    practice: {
      key: "cyber-a2-device-questions",
      title: "Averigua qué le pasa al ordenador de Tom",
      brief: "Tom Baker, de contabilidad, llama porque su ordenador «hace cosas raras». Tú no ves la pantalla: pregúntale.",
      mission: "Averigua si es portátil o sobremesa, qué pone en la pantalla y cuándo empezó.",
      mustUse: ["Is it a laptop or a desktop?", "What do you see on the screen?", "When did it start?"],
      characterName: "Tom Baker",
      characterRole: "Empleado de contabilidad",
      voiceId: "JBFqnCBsd6RMkjVDRZzb",
      firstMessage: "Hello, this is Tom from accounts. My computer is strange today.",
      persona: "Tom Baker, 51, works in accounts. Calm and polite. He is not good with computers.",
      scenario:
        PHONE + REAL +
        "Your computer is strange. Facts, to be given only when asked: it is a laptop; there is a red message on the screen; the message says 'Your antivirus is off'; it started this morning.",
      learnerGoal: "The learner must find out what computer you have, what you see on the screen (the exact message) and when the problem started.",
      behaviour:
        A2 +
        "Give one fact per answer. When they ask what you see, say first: 'There is a red message.' Read the message only if they ask what it says.\nThe only problem: ask once, 'Do I close the message?' Accept any clear answer.\nIf they ask you to read it again, read it slowly.\nWhen they know the computer, the message and the time, say: 'OK, thank you. I will wait.' and end the call. After three minutes, thank them and end.",
      skillCriteria: [
        "Asks if it is a laptop or a desktop.",
        "Asks what Tom sees on the screen.",
        "Finds out the exact words of the message.",
        "Asks when the problem started.",
      ],
    },
    imageAlt: "Una técnica pregunta por teléfono mientras un empleado mira extrañado un aviso rojo en su portátil.",
    imageScene: "Split scene with a thin golden diagonal divider, linked by a dotted golden sound-wave line. Left side: a Spanish woman of 28 with a headset at a support desk, asking a question with a kind expression. Right side: a puzzled British man of 51 with glasses in an accounts office, looking at a laptop that shows only a plain red rectangle",
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    slug: "cambiar-una-contrasena",
    order: 3,
    free: false,
    duration: "15 min",
    title: "Ayudar a cambiar una contraseña en inglés | aprendoingles.online",
    h1: "Ayudar a cambiar una contraseña, sin pedirla nunca",
    metaDescription:
      "Guía a un compañero para cambiar su contraseña en inglés, sin que te la diga. Lección A2 de soporte y ciberseguridad, con práctica por voz.",
    description: "Guiar paso a paso, pedir una contraseña larga y evitar que te la digan.",
    intro:
      "Alguien ha olvidado su contraseña. Pasa todos los días. Tu trabajo son tres pasos cortos: haz clic aquí, escribe una contraseña nueva, que sea larga. Y una regla de oro: tú no la quieres saber. Si te la empieza a decir, córtalo con una sonrisa: «Please don't tell me your password». Es la frase más importante de la lección.",
    vocabulary: [
      { term: "Password", definition: "Contraseña. Ejemplo: «He olvidado mi contraseña».", example: "I forgot my password." },
      { term: "New", definition: "Nuevo, nueva. Ejemplo: «Escriba una contraseña nueva».", example: "Type a new password." },
      { term: "Long", definition: "Largo, larga. Ejemplo: «Una contraseña larga es más segura».", example: "A long password is safer." },
      { term: "To click", definition: "Hacer clic. Ejemplo: «Haga clic en el botón azul».", example: "Click on the blue button." },
      { term: "To type", definition: "Escribir con el teclado. Ejemplo: «Escríbala otra vez, por favor».", example: "Type it again, please." },
    ],
    keyPhrases: [
      { phrase: "Click on 'Forgot password'.", translation: "Haga clic en «He olvidado mi contraseña».", context: "Para dar un paso, empieza por el verbo: «click», «type»." },
      { phrase: "Please don't tell me your password.", translation: "Por favor, no me diga su contraseña.", context: "Nadie de soporte la necesita. Nunca." },
      { phrase: "Use four words. Long is good.", translation: "Use cuatro palabras. Cuanto más larga, mejor.", context: "Cuatro palabras al azar se recuerdan bien y son difíciles de adivinar." },
    ],
    exercise: {
      instruction: "Elige la mejor opción para ayudar con la contraseña.",
      questions: [
        { question: "Te va a decir su contraseña. ¿Qué dices?", options: ["Yes, tell me.", "Please don't tell me your password.", "Is it difficult?"], correct: 1 },
        { question: "Completa: ___ on 'Forgot password'.", options: ["Clicking", "To click", "Click"], correct: 2 },
        { question: "«Type it again» significa...", options: ["escríbala otra vez", "bórrela", "imprímala"], correct: 0 },
        { question: "¿Qué contraseña es mejor?", options: ["emma1990", "password1", "cuatro palabras al azar"], correct: 2 },
        { question: "«I forgot my password» significa...", options: ["he cambiado mi contraseña", "he olvidado mi contraseña", "no tengo ordenador"], correct: 1 },
      ],
    },
    practice: {
      key: "cyber-a2-password",
      title: "Ayuda a Olivia con su contraseña",
      brief: "Olivia Clark no puede entrar en su cuenta. Está delante del ordenador y no recuerda la contraseña. Guíala paso a paso.",
      mission: "Dile dónde hacer clic, pídele una contraseña nueva y larga, y no dejes que te la diga.",
      mustUse: ["Click on 'Forgot password'.", "Please don't tell me your password.", "Use four words."],
      characterName: "Olivia Clark",
      characterRole: "Empleada de recursos humanos",
      voiceId: "Xb7hH8MSUJpSbSDYk0k2",
      firstMessage: "Hi, it's Olivia from HR. I forgot my password.",
      persona: "Olivia Clark, 42, works in human resources. Cheerful and quick. She trusts everyone.",
      scenario:
        PHONE + REAL +
        "You are at your computer and you forgot your password. You see a 'Forgot password' button, but you don't say it unless they ask what you see. You follow every step they give you.",
      learnerGoal: "The learner must tell you to click on 'Forgot password', tell you to type a new long password, and stop you when you want to say it.",
      behaviour:
        A2 +
        "Do each step and say it: 'OK, I click there.'\nIf they don't give a step, ask: 'What do I do now?'\nThe only problem: when you must choose the new password, ask once: 'Can I tell you my new password?' Never say any real password.\nIf they say no, answer: 'Oh, sorry. OK.'\nIf they say yes, say: 'Hmm, is that safe?' and wait.\nWhen the new password is done, say: 'It works! Thank you.' and end the call. After three minutes, thank them and end.",
      skillCriteria: [
        "Tells Olivia where to click.",
        "Tells her to type a new password.",
        "Says that the password must be long.",
        "Stops her from saying the password.",
      ],
    },
    imageAlt: "Un técnico levanta la mano con amabilidad para que una compañera no le diga su contraseña por teléfono.",
    imageScene: "Split scene with a thin golden diagonal divider, linked by a dotted golden sound-wave line. Left side: a smiling Spanish man with a headset raising one open hand in a gentle stop gesture. Right side: a cheerful British woman of 42 at her desk, phone at her ear, one finger on her lips as if keeping a secret, a small golden padlock ornament next to her keyboard",
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    slug: "el-codigo-del-movil",
    order: 4,
    free: false,
    duration: "15 min",
    title: "Explicar el doble factor en inglés | aprendoingles.online",
    h1: "El código del móvil: explicar la verificación en dos pasos",
    metaDescription:
      "Explica en inglés la verificación en dos pasos: abrir la app, escribir el código y no compartirlo. Lección de nivel A2, con práctica por voz.",
    description: "Abrir la aplicación, escribir el código y no dárselo a nadie.",
    intro:
      "La verificación en dos pasos suena complicada y no lo es: primero la contraseña y después un código en el móvil. Explícalo así, en dos frases. El código cambia cada poco, por eso hay que darse prisa. Y vale lo mismo que con la contraseña: el código no se dice a nadie. Ni a ti.",
    vocabulary: [
      { term: "Code", definition: "Código. Ejemplo: «Hay un código en su móvil».", example: "There is a code on your phone." },
      { term: "App", definition: "Aplicación. Se dice «ap», no letra a letra. Ejemplo: «Abra la aplicación».", example: "Open the app." },
      { term: "Safe", definition: "Seguro, protegido. Ejemplo: «Ahora su cuenta está segura».", example: "Now your account is safe." },
      { term: "Account", definition: "Cuenta de usuario. Ejemplo: «Esta es su cuenta del trabajo».", example: "This is your work account." },
      { term: "To share", definition: "Compartir. Ejemplo: «No comparta el código».", example: "Don't share the code." },
    ],
    keyPhrases: [
      { phrase: "Open the app on your phone.", translation: "Abra la aplicación en su móvil.", context: "Primer paso. Espera a que lo haga antes de seguir." },
      { phrase: "Type the six numbers here.", translation: "Escriba los seis números aquí.", context: "«Numbers» es más fácil de entender que «digits»." },
      { phrase: "Never share this code.", translation: "No comparta nunca este código.", context: "«Never» ya es negativo: no digas «don't never»." },
    ],
    exercise: {
      instruction: "Elige la mejor opción para explicar el código.",
      questions: [
        { question: "¿Cuál es el primer paso?", options: ["Open the app on your phone.", "Give me your phone.", "Close your account."], correct: 0 },
        { question: "Completa: ___ share this code.", options: ["Don't never", "Not", "Never"], correct: 2 },
        { question: "«Your account is safe» significa que su cuenta...", options: ["está guardada", "está protegida", "está cerrada"], correct: 1 },
        { question: "Un desconocido le pide el código por teléfono. ¿Qué debe hacer?", options: ["No darlo.", "Dar solo tres números.", "Darlo si es amable."], correct: 0 },
        { question: "¿Cómo dices «escriba los seis números»?", options: ["Speak the six numbers.", "Type the six numbers.", "Take six numbers."], correct: 1 },
      ],
    },
    practice: {
      key: "cyber-a2-two-step",
      inPerson: true,
      title: "Enseña a David a usar el código",
      brief: "David Hill empieza hoy en la empresa. Está contigo en tu mesa, con el portátil y el móvil. Es la primera vez que usa un código para entrar.",
      mission: "Dile que abra la aplicación, que escriba los seis números y que no comparta nunca el código.",
      mustUse: ["Open the app on your phone.", "Type the six numbers here.", "Never share this code."],
      characterName: "David Hill",
      characterRole: "Empleado nuevo, en su primer día",
      voiceId: "bIHbv24MWmeRgasZH58o",
      firstMessage: "Hi! I'm David. Today is my first day.",
      persona: "David Hill, 26, a new employee from Canada. Friendly and curious.",
      scenario:
        FACE_TO_FACE + REAL +
        "You sit next to the learner with your new laptop and your phone. The password is done. The laptop asks for a code. You don't know where the code is.",
      learnerGoal: "The learner must welcome you, tell you to open the app, tell you to type the six numbers, and tell you never to share the code.",
      behaviour:
        A2 +
        "After the greeting, say: 'The laptop wants a code.' Then wait.\nDo each step and say it: 'OK, the app is open.' or 'I see six numbers.'\nThe only problem: ask once, 'Can I give the code to my manager?'\nIf they say no, answer: 'OK. I understand.'\nWhen the code works and you know not to share it, say: 'Great, I'm in! Thank you.' and end. After three minutes, thank them and end.",
      skillCriteria: [
        "Greets David and welcomes him.",
        "Tells him to open the app on his phone.",
        "Tells him to type the numbers.",
        "Says clearly that he must not share the code with anyone.",
      ],
    },
    imageAlt: "Una técnica enseña a un compañero nuevo a mirar el código en el móvil, los dos sentados ante un portátil.",
    imageScene: "Single scene in a bright modern office: a Spanish woman of 30 sitting next to a friendly young Canadian man of 26 at a desk, pointing kindly at the phone in his hand; an open laptop with a plain blank screen in front of them; a small golden shield shape glowing softly on the phone",
  },

  // ───────────────────────── 5 ─────────────────────────
  {
    slug: "un-correo-sospechoso",
    order: 5,
    free: false,
    duration: "15 min",
    title: "Avisar de un correo sospechoso en inglés | aprendoingles.online",
    h1: "Un correo sospechoso: qué decir antes del clic",
    metaDescription:
      "Di en inglés que no abra un enlace, pregunta quién envía el correo y pide que te lo reenvíe. Lección A2 de ciberseguridad, con práctica por voz.",
    description: "Preguntar quién lo envía, frenar el clic y pedir que te lo reenvíen.",
    intro:
      "Un compañero recibe un correo raro y te llama. Es la mejor noticia del día: ha preguntado antes de hacer clic. Tienes que decir tres cosas y la primera es urgente: «Don't click on the link». Después, quién lo envía. Y al final, qué hacer con el correo. Dale las gracias. Quien se siente bien por avisar vuelve a avisar.",
    vocabulary: [
      { term: "Link", definition: "Enlace. Ejemplo: «Hay un enlace en el correo».", example: "There is a link in the email." },
      { term: "Sender", definition: "Remitente, quien envía el correo. Ejemplo: «No conozco al remitente».", example: "I don't know the sender." },
      { term: "Fake", definition: "Falso. Ejemplo: «Este correo es falso».", example: "This email is fake." },
      { term: "To forward", definition: "Reenviar. Ejemplo: «Reenvíeme el correo, por favor».", example: "Forward the email to me, please." },
      { term: "To delete", definition: "Borrar. Ejemplo: «Ahora puede borrarlo».", example: "You can delete it now." },
    ],
    keyPhrases: [
      { phrase: "Don't click on the link.", translation: "No haga clic en el enlace.", context: "Dilo lo primero, despacio y sin asustar." },
      { phrase: "Who is the email from?", translation: "¿De quién es el correo?", context: "El «from» va al final. Suena raro, pero es así." },
      { phrase: "Please forward it to me.", translation: "Reenvíemelo, por favor.", context: "Cada empresa tiene su forma de avisar. Usa la de la tuya." },
    ],
    exercise: {
      instruction: "Elige la mejor opción ante un correo sospechoso.",
      questions: [
        { question: "Te llama con el ratón encima del enlace. ¿Qué dices primero?", options: ["Good morning, how are you?", "What time is it?", "Don't click on the link."], correct: 2 },
        { question: "Completa: Who is the email ___?", options: ["from", "of", "by"], correct: 0 },
        { question: "«Fake» significa...", options: ["rápido", "falso", "nuevo"], correct: 1 },
        { question: "Quieres que te lo reenvíe. ¿Qué dices?", options: ["Please forward it to me.", "Please go forward.", "Please send a letter."], correct: 0 },
        { question: "¿Cuál es la mejor forma de terminar?", options: ["Be careful next time!", "It's your problem.", "Thank you for calling."], correct: 2 },
      ],
    },
    practice: {
      key: "cyber-a2-suspicious-email",
      title: "Frena el clic de Helen",
      brief: "Helen Price ha recibido un correo «del banco» y no sabe si es de verdad. Todavía no ha hecho clic. Date prisa.",
      mission: "Dile que no haga clic, pregunta de quién es el correo y pídele que te lo reenvíe.",
      mustUse: ["Don't click on the link.", "Who is the email from?", "Please forward it to me."],
      characterName: "Helen Price",
      characterRole: "Empleada de administración",
      voiceId: "EXAVITQu4vr4xnSDxMaL",
      firstMessage: "Hi, it's Helen. I have a strange email from the bank.",
      persona: "Helen Price, 47, works in administration. Careful, but she gets nervous easily.",
      scenario:
        PHONE + REAL +
        "You have a strange email open. You did not click on anything. Facts, to be given only when asked: the sender's name is 'Your Bank', but the address is strange, with many numbers; the email says 'Your card is blocked. Click here'; there is one link.",
      learnerGoal: "The learner must tell you not to click on the link, ask who the email is from, say that it is probably fake, and ask you to forward it.",
      behaviour:
        A2 +
        "Give one fact per answer.\nThe only problem: early in the call, ask once: 'It says click here. Do I click?'\nIf they say no, answer: 'OK, I don't touch it.'\nIf they don't answer clearly, ask again: 'So, yes or no?'\nIf they ask you to forward it, say: 'OK, one moment. Done!'\nWhen you know what to do, say: 'Thank you. Now I am calm.' and end the call. After three minutes, thank them and end.",
      skillCriteria: [
        "Tells Helen not to click on the link.",
        "Asks who the email is from.",
        "Says that the email is fake or not safe.",
        "Asks her to forward the email.",
        "Thanks her for calling.",
      ],
    },
    imageAlt: "Una empleada duda ante un correo extraño con la mano lejos del ratón mientras un técnico la tranquiliza por teléfono.",
    imageScene: "Split scene with a thin golden diagonal divider, linked by a dotted golden sound-wave line. Left side: a calm Spanish man with a headset speaking with a reassuring gesture. Right side: a nervous woman of 47 at an office desk, phone at her ear, holding her hand away from the mouse; on her screen a simple envelope icon with a small fish hook hanging over it",
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    slug: "movil-perdido",
    order: 6,
    free: false,
    duration: "15 min",
    title: "Un móvil de empresa perdido, en inglés | aprendoingles.online",
    h1: "He perdido el móvil: calmar, preguntar y bloquear",
    metaDescription:
      "Atiende en inglés a quien ha perdido el móvil del trabajo: dónde, cuándo y qué vas a hacer. Lección de nivel A2, con práctica por voz.",
    description: "Dónde y cuándo lo perdió, si tenía bloqueo y qué vas a hacer tú ahora.",
    intro:
      "Quien pierde el móvil del trabajo llama tarde y con vergüenza. Tu primera frase es «Don't worry», porque una persona tranquila recuerda mejor. Después, dos preguntas en pasado: «where» y «when». Y termina con lo que haces tú: «I'm going to lock your phone». Esa frase le quita un peso de encima.",
    vocabulary: [
      { term: "Lost", definition: "Perdido. También es el pasado de «lose». Ejemplo: «He perdido el móvil del trabajo».", example: "I lost my work phone." },
      { term: "To lock", definition: "Bloquear, cerrar con llave. Ejemplo: «Puedo bloquear el móvil desde aquí».", example: "I can lock the phone from here." },
      { term: "Yesterday", definition: "Ayer. Ejemplo: «Lo perdí ayer por la tarde».", example: "I lost it yesterday afternoon." },
      { term: "Stolen", definition: "Robado. Ejemplo: «Quizá me lo han robado».", example: "Maybe it is stolen." },
      { term: "To worry", definition: "Preocuparse. Ejemplo: «No se preocupe, puedo ayudarle».", example: "Don't worry, I can help." },
    ],
    keyPhrases: [
      { phrase: "Don't worry. Where did you lose it?", translation: "No se preocupe. ¿Dónde lo perdió?", context: "Primero la calma y después la pregunta." },
      { phrase: "Does it have a PIN?", translation: "¿Tiene PIN?", context: "Pregunta si tiene PIN, nunca cuál es." },
      { phrase: "I'm going to lock your phone now.", translation: "Voy a bloquear su móvil ahora.", context: "«I'm going to» sirve para decir lo que vas a hacer." },
    ],
    exercise: {
      instruction: "Elige la mejor opción para ayudar a quien ha perdido el móvil.",
      questions: [
        { question: "Está muy nervioso. ¿Cómo empiezas?", options: ["That's very bad!", "Don't worry. I can help.", "Again?"], correct: 1 },
        { question: "Completa: Where did you ___ it?", options: ["lose", "lost", "losing"], correct: 0 },
        { question: "«I'm going to lock your phone» significa...", options: ["voy a buscar su móvil", "voy a mirar su móvil", "voy a bloquear su móvil"], correct: 2 },
        { question: "¿Qué pregunta está bien hacer?", options: ["What is your PIN?", "Does it have a PIN?", "Tell me your PIN, please."], correct: 1 },
        { question: "«Yesterday» es...", options: ["ayer", "hoy", "mañana"], correct: 0 },
      ],
    },
    practice: {
      key: "cyber-a2-lost-phone",
      title: "Ayuda a Mark a proteger su móvil",
      brief: "Mark Turner ha perdido el móvil del trabajo. Llama desde el teléfono de un compañero y está nervioso.",
      mission: "Tranquilízalo, pregunta dónde y cuándo lo perdió y si tiene PIN, y dile que vas a bloquearlo.",
      mustUse: ["Don't worry.", "Does it have a PIN?", "I'm going to lock your phone now."],
      characterName: "Mark Turner",
      characterRole: "Comercial de la empresa, de viaje",
      voiceId: "iP95p4xoKVk53GoZ742B",
      firstMessage: "Hello, I have a big problem. I lost my work phone!",
      persona: "Mark Turner, 38, a salesman who travels a lot. Nervous now, but a nice person.",
      scenario:
        PHONE + REAL +
        "You lost your work phone. You are calling from a colleague's phone. Facts, to be given only when asked: you lost it in a taxi; it was yesterday evening; it has a PIN; it has your work email.",
      learnerGoal: "The learner must calm you, ask where and when you lost it, ask if it has a PIN, and say that they are going to lock it.",
      behaviour:
        A2 +
        "Give one fact per answer. Never say the PIN: if they ask what it is, say 'Can I say that on the phone?'\nThe only problem: you are worried. Ask once: 'Can people read my emails?'\nIf they say no, or say that they will lock the phone, say: 'Oh, good.'\nWhen they say they are going to lock it, say: 'Thank you so much. Bye!' and end the call. After three minutes, thank them and end.",
      skillCriteria: [
        "Calms Mark at the start.",
        "Asks where he lost the phone.",
        "Asks when he lost it.",
        "Asks if it has a PIN, without asking for the number.",
        "Says that they are going to lock the phone.",
      ],
    },
    imageAlt: "Un comercial se palpa los bolsillos preocupado junto a un taxi mientras una técnica bloquea su móvil a distancia.",
    imageScene: "Split scene with a thin golden diagonal divider, linked by a dotted golden sound-wave line. Left side: a reassuring Spanish woman with a headset at her desk, a golden padlock icon glowing above a simple phone shape on her blank screen. Right side: a worried man of 38 in a travel jacket with a small suitcase, one hand checking his empty pocket, a taxi driving away in an evening street",
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    slug: "actualizar-el-ordenador",
    order: 7,
    free: false,
    duration: "15 min",
    title: "Pedir que actualicen el ordenador en inglés | aprendoingles.online",
    h1: "Pedir a un compañero que actualice su ordenador",
    metaDescription:
      "Pide en inglés que guarden su trabajo y actualicen el ordenador, y di cuánto tarda. Lección A2 de soporte informático, con práctica por voz.",
    description: "Pedir que guarde su trabajo, decir cuánto tarda y buscar un buen momento.",
    intro:
      "A nadie le apetece actualizar el ordenador. Siempre hay algo más urgente. Pero una actualización arregla fallos que otros ya conocen, así que toca pedirla bien: qué hay que hacer, cuánto tarda y cuándo le viene mejor. Con un tiempo concreto, diez minutos, casi todo el mundo dice que sí.",
    vocabulary: [
      { term: "Update", definition: "Actualización. Ejemplo: «Hay una actualización nueva».", example: "There is a new update." },
      { term: "To save", definition: "Guardar un archivo. Ejemplo: «Guarde su trabajo primero».", example: "Save your work first." },
      { term: "To restart", definition: "Reiniciar. Ejemplo: «Ahora reinicie el ordenador».", example: "Now restart the computer." },
      { term: "Busy", definition: "Ocupado. Se dice «bisi». Ejemplo: «Ahora estoy muy ocupado».", example: "I am very busy now." },
      { term: "Minute", definition: "Minuto. Se dice «mínit». Ejemplo: «Tarda diez minutos».", example: "It takes ten minutes." },
    ],
    keyPhrases: [
      { phrase: "You need to update your computer today.", translation: "Tiene que actualizar su ordenador hoy.", context: "«Need to» pide algo necesario sin sonar a orden." },
      { phrase: "Please save your work first.", translation: "Por favor, guarde su trabajo primero.", context: "Dilo siempre antes de reiniciar. Te lo agradecerán." },
      { phrase: "It takes ten minutes.", translation: "Tarda diez minutos.", context: "Para decir cuánto dura algo: «it takes»." },
    ],
    exercise: {
      instruction: "Elige la mejor opción para pedir la actualización.",
      questions: [
        { question: "¿Qué dices antes de reiniciar?", options: ["Please save your work first.", "Please close the door.", "Turn off the light."], correct: 0 },
        { question: "Completa: It ___ ten minutes.", options: ["is take", "take", "takes"], correct: 2 },
        { question: "Tu compañera dice «I'm busy». ¿Qué respondes?", options: ["No, you aren't.", "OK. Is four o'clock good?", "Goodbye."], correct: 1 },
        { question: "«Restart the computer» significa...", options: ["reiniciar el ordenador", "comprar otro ordenador", "apagar la pantalla"], correct: 0 },
        { question: "¿Cuál está bien escrita?", options: ["You need update your computer.", "You need to update your computer.", "You needs to update your computer."], correct: 1 },
      ],
    },
    practice: {
      key: "cyber-a2-update",
      inPerson: true,
      title: "Convence a Grace para que actualice",
      brief: "El portátil de Grace Evans lleva semanas sin actualizar y hay que hacerlo hoy. Vas a su mesa. Ella tiene mucho trabajo.",
      mission: "Dile que tiene que actualizar hoy, cuánto tarda y que guarde su trabajo. Busca una hora que le venga bien.",
      mustUse: ["You need to update your computer today.", "Please save your work first.", "It takes ten minutes."],
      characterName: "Grace Evans",
      characterRole: "Diseñadora con mucho trabajo",
      voiceId: "cgSgspJ2msm6clMCkdW9",
      firstMessage: "Oh, hello! Are you from IT?",
      persona: "Grace Evans, 31, a designer. Nice and funny, but very busy today.",
      scenario:
        FACE_TO_FACE + REAL +
        "The learner comes to your desk. You don't know why. Facts, to be given only when asked: you have a meeting now; you are free at four o'clock; your work is not saved.",
      learnerGoal: "The learner must tell you to update your computer today, say how long it takes, agree a time with you, and tell you to save your work first.",
      behaviour:
        A2 +
        "Ask what they need: 'What can I do for you?'\nThe only problem: when they ask for the update, say once: 'I'm very busy now. Is it long?'\nIf they say ten minutes, answer: 'Oh, that's OK.'\nIf they ask when is good, say: 'At four o'clock.'\nIf they don't talk about your work, ask: 'And my work?'\nWhen you agree on the time, say: 'Perfect. See you at four!' and end. After three minutes, thank them and end.",
      skillCriteria: [
        "Says that Grace needs to update her computer today.",
        "Says how long it takes.",
        "Finds a time that is good for her.",
        "Tells her to save her work first.",
      ],
    },
    imageAlt: "Un técnico se acerca a la mesa de una diseñadora muy ocupada y señala con una sonrisa su portátil.",
    imageScene: "Single scene in a colourful design studio: a friendly Spanish man of 35 with a lanyard standing by the desk of a busy young woman of 31 surrounded by colour swatches and pencils, he points kindly at her laptop, which shows only a plain golden circular arrow; she smiles with a sigh",
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    slug: "abrir-un-aviso",
    order: 8,
    free: false,
    duration: "15 min",
    title: "Abrir un aviso de soporte en inglés | aprendoingles.online",
    h1: "Abrir un aviso y decir qué pasa después",
    metaDescription:
      "Abre un aviso de soporte en inglés: repite el problema, da el número y di cuándo llamarás. Lección de nivel A2, con práctica por voz.",
    description: "Repetir el problema, dar el número de aviso y decir cuándo tendrá noticias.",
    intro:
      "Una buena llamada de soporte acaba con tres certezas: he entendido tu problema, este es tu número y te llamo a tal hora. Repite el problema con tus palabras, dicta el número cifra a cifra y promete solo lo que puedas cumplir. Quien cuelga sabiendo qué pasa después no vuelve a llamar a los diez minutos.",
    vocabulary: [
      { term: "Ticket", definition: "Aviso o caso de soporte. Ejemplo: «Voy a abrir un aviso».", example: "I'm going to open a ticket." },
      { term: "Number", definition: "Número. Ejemplo: «Su número de aviso es el 482».", example: "Your ticket number is four, eight, two." },
      { term: "Urgent", definition: "Urgente. Se dice «ÉR-yent». Ejemplo: «¿Es urgente?».", example: "Is it urgent?" },
      { term: "To call back", definition: "Volver a llamar. Ejemplo: «Le llamo a las tres».", example: "I will call you back at three." },
      { term: "To write down", definition: "Apuntar. Ejemplo: «Apunte este número, por favor».", example: "Write down this number, please." },
    ],
    keyPhrases: [
      { phrase: "So, you can't open your files.", translation: "Entonces, no puede abrir sus archivos.", context: "Repite el problema con «So» y espera el sí." },
      { phrase: "Your ticket number is four, eight, two.", translation: "Su número de aviso es cuatro, ocho, dos.", context: "Cifra a cifra y despacio. El cero se dice «zero»." },
      { phrase: "I will call you back before three.", translation: "Le llamaré antes de las tres.", context: "Da una hora. «Later» no tranquiliza a nadie." },
    ],
    exercise: {
      instruction: "Elige la mejor opción para cerrar la llamada.",
      questions: [
        { question: "Quieres comprobar que lo has entendido. ¿Qué dices?", options: ["So, you can't open your files.", "Files are difficult.", "Why files?"], correct: 0 },
        { question: "Completa: I will call you ___ before three.", options: ["again back", "back", "behind"], correct: 1 },
        { question: "¿Cómo dictas el número 482?", options: ["Four, eight, two.", "Forty and eighty-two.", "Four, height, two."], correct: 0 },
        { question: "«Write down this number» significa...", options: ["borre este número", "llame a este número", "apunte este número"], correct: 2 },
        { question: "¿Cuál es la mejor forma de terminar?", options: ["Wait, please.", "I will call you back before three.", "Maybe tomorrow."], correct: 1 },
      ],
    },
    practice: {
      key: "cyber-a2-open-ticket",
      title: "Abre un aviso para Robert",
      brief: "Robert Shaw no puede abrir sus archivos. Tú no puedes arreglarlo ahora, pero sí abrir un aviso. El número es el 4-8-2 y puedes llamarle antes de las tres.",
      mission: "Repite el problema, pregunta si es urgente, dale el número de aviso y dile cuándo le llamas.",
      mustUse: ["So, you can't open your files.", "Your ticket number is four, eight, two.", "I will call you back before three."],
      characterName: "Robert Shaw",
      characterRole: "Responsable de almacén",
      voiceId: "pqHfZKP75CvOlQylNhV4",
      firstMessage: "Good morning. I'm Robert, from the warehouse. I can't open my files.",
      persona: "Robert Shaw, 58, works in the warehouse. Serious, polite, and he likes clear information.",
      scenario:
        PHONE + REAL +
        "You can't open your files. Facts, to be given only when asked: it is all your files; it started today; it is urgent, because you need a list at four o'clock.",
      learnerGoal: "The learner must repeat your problem, ask if it is urgent, give you a ticket number (4-8-2) and say when they will call you back (before three).",
      behaviour:
        A2 +
        "Give one fact per answer.\nThe only problem: when they give the number, say once: 'Sorry, can you say the number again?' Then repeat it back slowly.\nIf they don't say when they will call, ask: 'And when do you call me?'\nIf the time is after four, say: 'I need the list at four.'\nWhen you have the number and the time, say: 'Very good. Thank you.' and end the call. After three minutes, thank them and end.",
      skillCriteria: [
        "Repeats Robert's problem to check it.",
        "Asks if it is urgent.",
        "Gives the ticket number clearly, digit by digit.",
        "Says when they will call back.",
      ],
    },
    imageAlt: "Una técnica dicta un número de aviso por teléfono y un responsable de almacén lo apunta en una libreta.",
    imageScene: "Split scene with a thin golden diagonal divider, linked by a dotted golden sound-wave line. Left side: a Spanish woman of 40 with a headset speaking clearly, counting with her fingers. Right side: a serious, polite man of 58 with grey hair in a warehouse office, writing in a small notebook with blank pages, shelves with boxes behind him",
  },
];
