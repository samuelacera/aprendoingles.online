/**
 * «Inglés para ciberseguridad», bloque B1 (lecciones 9-16): el día a día del
 * analista. Ver ciberseguridad-a2.mjs para la estructura del curso.
 * Criterios de nivel (B1): 6 palabras y 6 frases por lección, frases clave de
 * 15 palabras como máximo, ejemplos de 16 y un solo contratiempo por práctica.
 * Todo el contenido es defensivo.
 *
 * Pendiente de que lo revise alguien del sector.
 *
 * Fuentes (consultadas el 27-12-2026):
 * - Tras dar la contraseña en un phishing: cambiarla, activar el segundo factor
 *   y revisar el equipo. INCIBE,
 *   https://www.incibe.es/ciudadania/avisos/recomendaciones-de-ciberseguridad-ante-ciberincidentes
 * - Gestión de incidentes: NIST SP 800-61 Rev. 3,
 *   https://csrc.nist.gov/projects/incident-response
 * Los casos, empresas y cifras de las prácticas son inventados.
 */
export const COURSE_REF = "course-ingles-para-ciberseguridad";
export const ID_PREFIX = "lesson-ciberseguridad";
export const SECTION = "Nivel B1 · El día a día del analista";

const B1 =
  "LANGUAGE LEVEL: the learner has intermediate (B1) English. Use common words and one or two short sentences per turn, 20 words at most. Ask one thing at a time. No idioms. If they don't understand, say it again with simpler words. Be patient with pauses. ";
const FACE_TO_FACE =
  "This is a FACE-TO-FACE conversation in an office, not a phone call: never mention being on a call or hanging up. ";
const VIDEO_CALL = "This is a video call for work, with only the two of you. ";
const PHONE = "This is a phone call for work. ";
const REAL =
  "You are a real person at work: never mention AI, role-play or characters, and never correct the learner's English. ";

export const lessons = [
  // ───────────────────────── 9 ─────────────────────────
  {
    slug: "explicar-una-alerta",
    order: 9,
    free: true,
    duration: "20 min",
    title: "Explicar una alerta de seguridad en inglés | aprendoingles.online",
    h1: "Explicar una alerta a quien no es técnico",
    metaDescription:
      "Explica en inglés qué ha saltado, qué has comprobado y qué toca hacer, sin jerga. Nivel B1 para analistas de seguridad, con práctica por voz.",
    description: "Qué ha saltado, qué has comprobado, si es grave y qué hay que hacer.",
    intro:
      "Una alerta no es un incendio: es un detector de humo. A veces hay fuego y a veces alguien ha quemado una tostada. Quien te escucha quiere saber cuál de las dos es. Cuéntalo en orden: qué ha pasado, qué has comprobado, si hay peligro y qué hacemos. Y si todavía no lo sabes, dilo. «We don't know yet» es una respuesta profesional.",
    vocabulary: [
      { term: "Alert", definition: "Alerta que genera una herramienta. No confundir con un incidente confirmado.", example: "We received an alert at nine this morning." },
      { term: "False positive", definition: "Falso positivo: la alerta salta, pero no hay peligro.", example: "I checked it, and it was a false positive." },
      { term: "Login attempt", definition: "Intento de inicio de sesión.", example: "There were forty login attempts in five minutes." },
      { term: "Unusual", definition: "Poco habitual. Más prudente que decir «peligroso».", example: "This is unusual for her account." },
      { term: "To block", definition: "Bloquear una cuenta, una dirección o un correo.", example: "We blocked the account for safety." },
      { term: "To look into", definition: "Investigar, mirar algo a fondo.", example: "We are looking into it now." },
    ],
    keyPhrases: [
      { phrase: "We received an alert about your account.", translation: "Hemos recibido una alerta sobre tu cuenta.", context: "Empieza por el hecho, sin dramatizar." },
      { phrase: "Someone tried to log in from another country.", translation: "Alguien ha intentado entrar desde otro país.", context: "«Tried to» deja claro que no lo consiguió." },
      { phrase: "There is no sign that they got in.", translation: "No hay señales de que hayan entrado.", context: "Más honesto que «they didn't get in» si aún estás mirando." },
      { phrase: "It could be a false positive, but we need to check.", translation: "Podría ser un falso positivo, pero tenemos que comprobarlo.", context: "«Could» marca la duda." },
      { phrase: "Were you travelling yesterday?", translation: "¿Estuviste de viaje ayer?", context: "Una pregunta sencilla que aclara muchas alertas." },
      { phrase: "The next step is to change your password.", translation: "El siguiente paso es cambiar tu contraseña.", context: "Termina siempre con algo que hacer." },
    ],
    exercise: {
      instruction: "Elige la mejor forma de explicar la alerta.",
      questions: [
        { question: "¿Cuál explica mejor lo ocurrido a alguien que no es técnico?", options: ["The SIEM triggered a geo-velocity rule.", "Someone tried to log in from another country.", "Your account is destroyed."], correct: 1 },
        { question: "Complete: Someone tried ___ in from another country.", options: ["to log", "logging to", "log"], correct: 0 },
        { question: "A 'false positive' is...", options: ["a very dangerous attack", "a positive result for the company", "an alert with no real danger"], correct: 2 },
        { question: "Your manager asks if they got in, and you are still checking. What do you say?", options: ["Yes, probably.", "There is no sign of that, but we are still checking.", "I can't tell you anything."], correct: 1 },
        { question: "¿Cómo dices que lo estáis investigando?", options: ["We are looking into it.", "We are looking for it.", "We are looking after it."], correct: 0 },
      ],
    },
    practice: {
      key: "cyber-b1-explain-alert",
      title: "Explícale la alerta a Karen",
      brief:
        "Eres analista de seguridad. Esta mañana, a las nueve, alguien intentó entrar en la cuenta de Karen Mitchell desde otro país. No hay señales de que lo consiguiera. Llámala: es directora de marketing y no sabe de informática.",
      mission: "Explícale qué ha pasado sin jerga, pregúntale si estaba de viaje, dile si hay peligro y qué tiene que hacer.",
      mustUse: ["We received an alert about your account.", "Someone tried to log in from another country.", "Were you travelling yesterday?", "The next step is to change your password."],
      characterName: "Karen Mitchell",
      characterRole: "Directora de marketing",
      voiceId: "XrExE9yKIg1WjnnlVkGX",
      firstMessage: "Hello, Karen speaking. Is something wrong with my computer?",
      persona: "Karen Mitchell, 44, marketing director. Smart and direct. She doesn't know technical words and she doesn't like them.",
      scenario:
        PHONE + REAL +
        "The learner is a security analyst in your company. You don't know why they are calling. Facts, to be given only when asked: you were at home yesterday and this morning, not travelling; you use the same password for your work email and a shopping website.",
      learnerGoal: "The learner must explain the alert in simple words, ask if you were travelling, say whether there is danger, and tell you the next step.",
      behaviour:
        B1 +
        "If they use a technical word, ask: 'Sorry, what does that mean?'\nOne obstacle: when you understand, ask once, worried: 'So did they read my emails?' Accept an honest answer such as 'there is no sign of that'.\nMention the shopping website only if they ask about your password or tell you to change it.\nWhen you know what happened and what to do, say: 'Clear. I'll do it now. Thank you.' and end the call. If something is missing after four and a half minutes, say you have a meeting and end politely.",
      skillCriteria: [
        "Explains what happened in simple words, without jargon.",
        "Asks a useful question to check the alert, such as whether she was travelling.",
        "Is honest about what is known and not known.",
        "Gives a clear next step.",
        "Keeps Karen calm.",
      ],
    },
    imageAlt: "Un analista explica una alerta por teléfono con gesto tranquilo a una directora de marketing que escucha atenta.",
    imageScene: "Split scene with a thin golden diagonal divider, linked by a dotted golden sound-wave line. Left side: a calm Spanish analyst of 32 with a headset in front of two monitors with simple abstract golden charts. Right side: a smart woman of 44 in a bright marketing office, phone at her ear, listening with a raised eyebrow",
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    slug: "investigar-un-phishing",
    order: 10,
    free: false,
    duration: "20 min",
    title: "Investigar un phishing en inglés | aprendoingles.online",
    h1: "Investigar un phishing sin hacer sentir culpable a nadie",
    metaDescription:
      "Pregunta en inglés qué pasó tras un clic: a qué hora, qué datos escribió y qué hizo después. Nivel B1 de ciberseguridad, con práctica por voz.",
    description: "Reconstruir lo que pasó tras el clic, con preguntas en pasado y sin reproches.",
    intro:
      "Alguien ha hecho clic y lo sabe. Si preguntas «why did you click?», se cierra. Si preguntas «what happened after you clicked?», te lo cuenta. Lo que necesitas son datos: a qué hora, qué escribió, qué descargó y a quién más le llegó. El tono no es un detalle amable, es parte de la investigación.",
    vocabulary: [
      { term: "To click on", definition: "Hacer clic en algo. Lleva «on».", example: "What happened after you clicked on the link?" },
      { term: "To enter", definition: "Introducir datos en una página. Sin «in».", example: "Did you enter your password on that page?" },
      { term: "Attachment", definition: "Archivo adjunto.", example: "I didn't open the attachment." },
      { term: "To report", definition: "Avisar, notificar.", example: "Thank you for reporting it so quickly." },
      { term: "To pretend", definition: "Fingir, hacerse pasar por. No significa «pretender».", example: "The sender pretended to be our supplier." },
      { term: "Malware", definition: "Programa malicioso. Es incontable: «a piece of malware».", example: "We are checking your laptop for malware." },
    ],
    keyPhrases: [
      { phrase: "Thank you for telling us. You did the right thing.", translation: "Gracias por avisarnos. Has hecho lo correcto.", context: "Lo primero, siempre. Hace que cuente el resto." },
      { phrase: "Can you tell me what happened, step by step?", translation: "¿Puedes contarme qué pasó, paso a paso?", context: "Pregunta abierta para empezar." },
      { phrase: "What time did you click on the link?", translation: "¿A qué hora hiciste clic en el enlace?", context: "La hora te sirve para buscar en los registros." },
      { phrase: "Did you enter your password or any other information?", translation: "¿Introdujiste tu contraseña o algún otro dato?", context: "La pregunta clave. Hazla sin tono de reproche." },
      { phrase: "Did you download or open anything?", translation: "¿Descargaste o abriste algo?", context: "Para saber si hay que revisar el equipo." },
      { phrase: "Please change your password now, and don't delete the email.", translation: "Cambia la contraseña ahora, por favor, y no borres el correo.", context: "El correo es una prueba. Hace falta." },
    ],
    exercise: {
      instruction: "Elige la mejor pregunta o respuesta para la investigación.",
      questions: [
        { question: "¿Cómo empiezas con alguien que está avergonzado?", options: ["Why did you click?", "This is very serious.", "Thank you for telling us. You did the right thing."], correct: 2 },
        { question: "Complete: What time did you ___ on the link?", options: ["click", "clicked", "clicking"], correct: 0 },
        { question: "'The sender pretended to be a supplier' means the sender...", options: ["wanted to become a supplier", "said they were a supplier, but it was false", "looked for a supplier"], correct: 1 },
        { question: "The employee wants to delete the email. What do you say?", options: ["Yes, delete it now.", "Print it, please.", "Please don't delete it. We need it."], correct: 2 },
        { question: "¿Cuál es correcta?", options: ["Did you enter in your password?", "Did you enter your password?", "Did you entered your password?"], correct: 1 },
      ],
    },
    practice: {
      key: "cyber-b1-phishing-interview",
      title: "Reconstruye el clic de Daniel",
      brief:
        "Daniel Brooks, de compras, ha avisado de que esta mañana hizo clic en un correo que parecía de un proveedor. Está avergonzado. Necesitas saber qué pasó exactamente.",
      mission: "Agradécele el aviso, averigua a qué hora fue, si escribió la contraseña y si descargó algo, y dile qué hacer ahora.",
      mustUse: ["Thank you for telling us.", "What time did you click on the link?", "Did you enter your password or any other information?", "Did you download or open anything?"],
      characterName: "Daniel Brooks",
      characterRole: "Empleado del departamento de compras",
      voiceId: "onwK4e9ZLuTAKqWW03F9",
      firstMessage: "Hi. Look, I'm really sorry. I think I did something stupid.",
      persona: "Daniel Brooks, 36, works in purchasing. Responsible and honest, but embarrassed today.",
      scenario:
        VIDEO_CALL + REAL +
        "This morning you clicked on a link in an email that looked like a message from a supplier. Facts, one per question: you clicked at about ten fifteen; a page opened and it looked like your normal login page; you entered your email and password; then the page showed an error; you didn't download anything; you still have the email; a colleague, Laura, received the same email.",
      learnerGoal:
        "The learner must make you feel comfortable, find out the time, what you entered and whether you downloaded anything, and tell you to change your password and keep the email.",
      behaviour:
        B1 +
        "If they thank you or are kind, relax and give clear answers. If they blame you, give shorter answers.\nOne obstacle: don't say that you entered your password until they ask about it directly. Then say: 'Yes... I did. Is that very bad?'\nMention Laura only if they ask if other people received the email.\nIf they don't tell you what to do, ask: 'What should I do now?'\nWhen you know what to do, say: 'OK, I'll do that right now. Thanks for being nice about it.' and end. If something is missing after four and a half minutes, say you must go back to work and end.",
      skillCriteria: [
        "Thanks Daniel and doesn't blame him.",
        "Finds out when he clicked.",
        "Finds out that he entered his password.",
        "Asks if he downloaded or opened anything.",
        "Tells him to change the password and keep the email.",
      ],
    },
    imageAlt: "Una analista escucha con amabilidad en una videollamada a un compañero avergonzado que se tapa la frente.",
    imageScene: "Split scene with a thin golden diagonal divider, linked by a dotted golden sound-wave line. Left side: a kind Spanish woman analyst of 34 on a video call, taking notes, open and reassuring expression. Right side: an embarrassed British man of 36 at his desk, one hand on his forehead; on his screen a plain envelope with a small fish hook",
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    slug: "relevo-de-turno",
    order: 11,
    free: false,
    duration: "20 min",
    title: "El relevo de turno en un SOC en inglés | aprendoingles.online",
    h1: "El relevo de turno: que no se pierda nada",
    metaDescription:
      "Haz el relevo de turno de un SOC en inglés: qué está cerrado, qué sigue abierto y qué hay que vigilar. Nivel B1, con práctica por voz.",
    description: "Qué está cerrado, qué sigue abierto, qué hay que vigilar y a quién llamar.",
    intro:
      "A las ocho de la mañana, tú te vas a dormir y otra persona hereda tu noche. Lo que no digas en cinco minutos no existe. Ordénalo así: lo cerrado, rápido; lo abierto, con detalle; y lo que hay que vigilar, con una hora y un nombre. Después, pide que te lo repitan. No es desconfianza: los pilotos también lo hacen.",
    vocabulary: [
      { term: "Shift", definition: "Turno de trabajo.", example: "My shift ends at eight." },
      { term: "Handover", definition: "Relevo, traspaso de información.", example: "The handover takes about ten minutes." },
      { term: "SOC", definition: "Centro de operaciones de seguridad. Se dice «sok».", example: "I work nights at the SOC." },
      { term: "Pending", definition: "Pendiente.", example: "There are two tickets still pending." },
      { term: "To escalate", definition: "Escalar un caso a otro nivel o a un responsable.", example: "If it happens again, escalate it to Marta." },
      { term: "To keep an eye on", definition: "Vigilar, estar pendiente. Uno de los pocos modismos que necesitas.", example: "Please keep an eye on this server." },
    ],
    keyPhrases: [
      { phrase: "It was a quiet night. We had three alerts.", translation: "Ha sido una noche tranquila. Tuvimos tres alertas.", context: "Un resumen de una línea antes de los detalles." },
      { phrase: "Two are closed, and one is still open.", translation: "Dos están cerradas y una sigue abierta.", context: "«Still» indica que continúa." },
      { phrase: "I have already blocked the address.", translation: "Ya he bloqueado la dirección.", context: "Present perfect con «already» para lo que está hecho." },
      { phrase: "I haven't called the client yet.", translation: "Todavía no he llamado al cliente.", context: "«Yet» para lo que falta por hacer." },
      { phrase: "Please keep an eye on the mail server.", translation: "Vigila el servidor de correo, por favor.", context: "Di qué hay que mirar, no solo «ten cuidado»." },
      { phrase: "If it happens again, call Marta.", translation: "Si vuelve a pasar, llama a Marta.", context: "Condición en presente y una orden clara." },
    ],
    exercise: {
      instruction: "Elige la mejor opción para el relevo.",
      questions: [
        { question: "Complete: I haven't called the client ___.", options: ["already", "yet", "still"], correct: 1 },
        { question: "Which one gives the clearest instruction?", options: ["Be careful with the server.", "The server is a bit strange.", "If the server stops again, call Marta."], correct: 2 },
        { question: "«Dos están cerradas y una sigue abierta».", options: ["Two are closed, and one is still open.", "Two closed, and one open yet.", "Two are closing, and one opens."], correct: 0 },
        { question: "'To escalate a ticket' means...", options: ["to delete it", "to send it to a higher level", "to repeat it"], correct: 1 },
        { question: "¿Cómo compruebas que tu compañera lo ha entendido?", options: ["Can you repeat the open points for me?", "You understand, no?", "Is it easy for you?"], correct: 0 },
      ],
    },
    practice: {
      key: "cyber-b1-shift-handover",
      title: "Pásale el turno a Priya",
      brief:
        "Son las ocho de la mañana y termina tu noche en el SOC. Tuviste tres alertas: dos cerradas, que eran falsos positivos, y una abierta: el servidor de correo se paró diez minutos a las cinco. Ya lo has reiniciado, pero no has llamado al cliente. Si vuelve a pasar, hay que llamar a Marta.",
      mission: "Resume la noche, di qué está cerrado y qué sigue abierto, qué has hecho, qué falta y a quién llamar.",
      mustUse: ["Two are closed, and one is still open.", "I haven't called the client yet.", "Please keep an eye on the mail server.", "If it happens again, call Marta."],
      characterName: "Priya Sharma",
      characterRole: "Analista del turno de mañana",
      voiceId: "TBAcbgwNIigqazR5GisB",
      firstMessage: "Morning! I'm ready. How was the night?",
      persona: "Priya Sharma, 30, a security analyst from Bangalore who works the morning shift. Organised, friendly and precise.",
      scenario:
        VIDEO_CALL + REAL +
        "You start your shift now and the learner finishes the night shift. You know nothing about the night. You are writing notes.",
      learnerGoal:
        "The learner must summarise the night (three alerts, two closed, one open), explain the problem with the mail server, say what is done and what is not done, and say who to call if it happens again.",
      behaviour:
        B1 +
        "Listen and react briefly: 'OK, got it.' Ask about anything that is missing: 'What time was that?', 'Did you call the client?', 'Who do I call?'\nOne obstacle: repeat the information once with a mistake: 'So the mail server is still down, right?' Wait for the learner to correct you: it works now, but you must watch it.\nWhen everything is clear, say: 'Perfect, I have everything. Go and sleep!' and end. If something is missing after four and a half minutes, say you have a new alert and end.",
      skillCriteria: [
        "Gives a short summary of the night.",
        "Says clearly which alerts are closed and which one is open.",
        "Explains what is already done and what is not done yet.",
        "Corrects Priya's mistake about the server.",
        "Says what to watch and who to call.",
      ],
    },
    imageAlt: "Un analista cansado termina el turno de noche y pasa la información por videollamada a una compañera que empieza el día.",
    imageScene: "Split scene with a thin golden diagonal divider, linked by a dotted golden sound-wave line. Left side: a tired but smiling Spanish man of 29 in a dark operations room at dawn, an empty coffee cup, soft golden light from monitors with abstract charts. Right side: a fresh, organised Indian woman of 30 with a notebook with blank pages in a sunny office",
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    slug: "vulnerabilidades-y-parches",
    order: 12,
    free: false,
    duration: "20 min",
    title: "Vulnerabilidades y parches en inglés | aprendoingles.online",
    h1: "Pedir un parche: explicar el riesgo y acordar una fecha",
    metaDescription:
      "Explica una vulnerabilidad en inglés, di por qué es urgente y acuerda cuándo se instala el parche. Nivel B1, con práctica por voz.",
    description: "Qué fallo hay, a qué afecta, por qué corre prisa y cuándo se arregla.",
    intro:
      "Tú ves una vulnerabilidad crítica. Quien lleva el servidor ve una noche sin dormir. Los dos tenéis razón. Para que diga que sí, explica qué puede pasar y no solo la puntuación, pregunta qué le preocupa y sal con una fecha. Si no puede ser hoy, pide una medida temporal. Un «lo miraré» no es una fecha.",
    vocabulary: [
      { term: "Vulnerability", definition: "Vulnerabilidad, fallo de seguridad. La fuerza va en «bi»: «vul-ne-ra-BI-li-ti».", example: "We found a critical vulnerability in the web server." },
      { term: "Patch", definition: "Parche, corrección. También es verbo: «to patch a server».", example: "The patch is already available." },
      { term: "Severity", definition: "Gravedad. No es «severidad».", example: "The severity is high." },
      { term: "Downtime", definition: "Tiempo en que un servicio no funciona.", example: "We expect fifteen minutes of downtime." },
      { term: "Workaround", definition: "Solución temporal mientras llega la definitiva.", example: "Is there a workaround until Friday?" },
      { term: "Backup", definition: "Copia de seguridad.", example: "We need a backup before the update." },
    ],
    keyPhrases: [
      { phrase: "We found a critical vulnerability in the web server.", translation: "Hemos encontrado una vulnerabilidad crítica en el servidor web.", context: "Qué y dónde, en una frase." },
      { phrase: "If we don't fix it, someone could read customer data.", translation: "Si no lo arreglamos, alguien podría leer datos de clientes.", context: "Una consecuencia concreta convence más que una cifra." },
      { phrase: "Attackers are already using it.", translation: "Los atacantes ya la están usando.", context: "Solo si lo has comprobado. Es lo que más prisa mete." },
      { phrase: "When can you install the patch?", translation: "¿Cuándo puedes instalar el parche?", context: "Pregunta «when», no «if»." },
      { phrase: "What worries you about doing it today?", translation: "¿Qué te preocupa de hacerlo hoy?", context: "Escucha antes de insistir." },
      { phrase: "Could we do it tonight, when there are fewer users?", translation: "¿Podríamos hacerlo esta noche, cuando hay menos usuarios?", context: "Propón una salida que le sirva." },
    ],
    exercise: {
      instruction: "Elige la mejor opción para pedir el parche.",
      questions: [
        { question: "Which sentence explains the risk best?", options: ["The score is 9.8.", "It's bad, believe me.", "If we don't fix it, someone could read customer data."], correct: 2 },
        { question: "Complete: If we ___ fix it, someone could read the data.", options: ["don't", "won't", "didn't to"], correct: 0 },
        { question: "A 'workaround' is...", options: ["the final solution", "a temporary solution", "a type of attack"], correct: 1 },
        { question: "The admin says: 'I can't stop the server now.' What do you answer?", options: ["You must do it now.", "OK, forget it.", "Could we do it tonight, when there are fewer users?"], correct: 2 },
        { question: "«Severity» significa...", options: ["gravedad", "servidor", "seriedad de una persona"], correct: 0 },
      ],
    },
    practice: {
      key: "cyber-b1-patch-request",
      title: "Acuerda con Lars cuándo se instala el parche",
      brief:
        "Habéis encontrado una vulnerabilidad crítica en el servidor web de la tienda. Los atacantes ya la están usando en otras empresas y el parche está disponible. Lars Nilsson lleva los servidores y no quiere parar la tienda en plena campaña.",
      mission: "Explícale el fallo y el riesgo, pregúntale qué le preocupa y sal con un día y una hora para instalar el parche.",
      mustUse: ["We found a critical vulnerability in the web server.", "Attackers are already using it.", "When can you install the patch?", "Could we do it tonight, when there are fewer users?"],
      characterName: "Lars Nilsson",
      characterRole: "Administrador de sistemas en la oficina de Estocolmo",
      voiceId: "QiXK9tnNgbiiVrsXurVo",
      firstMessage: "Hi. I saw your message. You said it was urgent?",
      persona: "Lars Nilsson, 41, a systems administrator in Stockholm. Calm, practical and a little tired. He takes care of his servers and dislikes surprises.",
      scenario:
        VIDEO_CALL + REAL +
        "You run the servers of an online shop. The learner is a security analyst. Facts, one per question: this week is the biggest sales week; the update needs fifteen minutes of downtime; there are few customers after midnight; you need a backup before the update, and it takes one hour.",
      learnerGoal:
        "The learner must explain the vulnerability and the risk, listen to your worries, and agree a day and time for the patch.",
      behaviour:
        B1 +
        "If they only give a score or say 'it's critical', ask: 'What can really happen?'\nOne obstacle: say once: 'I can't stop the shop this week. Can we wait until Monday?'\nAccept tonight after midnight if they explained a real risk and either proposed a quiet time or asked what worries you. If they didn't, repeat that Monday is better.\nMention the backup only when you agree on a time.\nWhen you agree, say: 'OK. Tonight at half past twelve, after the backup.' and end. If there is no agreement after four and a half minutes, say you will think about it and end.",
      skillCriteria: [
        "Says what the vulnerability is and where.",
        "Explains the risk with a concrete consequence.",
        "Asks about or listens to Lars's worries.",
        "Proposes a time that reduces the impact.",
        "Leaves with an exact day and time.",
      ],
    },
    imageAlt: "Una analista propone una hora por videollamada a un administrador de sistemas que escucha de brazos cruzados junto a sus servidores.",
    imageScene: "Split scene with a thin golden diagonal divider, linked by a dotted golden sound-wave line. Left side: a Spanish woman analyst of 31 on a video call, open hands, proposing a solution, a small moon ornament on her desk. Right side: a calm Swedish man of 41 with a short beard, arms crossed, in front of server racks with small amber lights",
  },

  // ───────────────────────── 13 ─────────────────────────
  {
    slug: "pedir-y-negar-accesos",
    order: 13,
    free: false,
    duration: "20 min",
    title: "Gestionar permisos de acceso en inglés | aprendoingles.online",
    h1: "Decir que no a un acceso y ofrecer otra salida",
    metaDescription:
      "Pregunta en inglés para qué necesita el acceso, di que no con educación y ofrece uno limitado y temporal. Nivel B1, con práctica por voz.",
    description: "Preguntar para qué lo necesita, dar el acceso justo y ponerle fecha de fin.",
    intro:
      "«Dame permisos de administrador y acabamos antes». Seguro que acaban antes, y puede que también con la base de datos. Tu trabajo no es decir que no: es averiguar qué necesita hacer esa persona y dar lo justo, durante el tiempo justo. En inglés, un «no» solo suena seco. Un «no, but» suena a equipo.",
    vocabulary: [
      { term: "Access", definition: "Acceso. Con «to»: «access to the database».", example: "She needs access to the shared folder." },
      { term: "Admin rights", definition: "Permisos de administrador.", example: "Only two people have admin rights." },
      { term: "Permission", definition: "Permiso.", example: "I need permission from your manager." },
      { term: "Read-only", definition: "Solo de lectura: se puede ver, pero no cambiar.", example: "I can give you read-only access." },
      { term: "To expire", definition: "Caducar.", example: "The access expires on Friday." },
      { term: "Policy", definition: "Norma interna de la empresa. No es «policía» ni «política» de partidos.", example: "It's part of our security policy." },
    ],
    keyPhrases: [
      { phrase: "What do you need to do exactly?", translation: "¿Qué necesitas hacer exactamente?", context: "La respuesta te dice qué acceso basta." },
      { phrase: "I'm afraid I can't give you admin rights.", translation: "Me temo que no puedo darte permisos de administrador.", context: "«I'm afraid» suaviza una mala noticia." },
      { phrase: "But I can give you read-only access.", translation: "Pero puedo darte acceso de solo lectura.", context: "Después del «no», una alternativa." },
      { phrase: "How long do you need it for?", translation: "¿Durante cuánto tiempo lo necesitas?", context: "El «for» va al final." },
      { phrase: "The access will expire on Friday.", translation: "El acceso caducará el viernes.", context: "Avísalo desde el principio." },
      { phrase: "Your manager has to approve it first.", translation: "Tu responsable tiene que aprobarlo antes.", context: "«Has to» para una norma que no depende de ti." },
    ],
    exercise: {
      instruction: "Elige la mejor forma de responder a la petición.",
      questions: [
        { question: "Which answer is polite and clear?", options: ["No.", "I'm afraid I can't, but I can give you read-only access.", "Maybe, I don't know."], correct: 1 },
        { question: "Complete: How long do you need it ___?", options: ["for", "since", "during"], correct: 0 },
        { question: "With 'read-only' access, you can...", options: ["change the files", "delete the files", "see the files"], correct: 2 },
        { question: "«El acceso caduca el viernes».", options: ["The access expires on Friday.", "The access finishes the Friday.", "The access is dead on Friday."], correct: 0 },
        { question: "They say: 'I need admin rights.' What do you ask first?", options: ["Are you crazy?", "Who are you?", "What do you need to do exactly?"], correct: 2 },
      ],
    },
    practice: {
      key: "cyber-b1-access-request",
      inPerson: true,
      title: "Dale a Jack solo el acceso que necesita",
      brief:
        "Jack Turner, de ventas, se acerca a tu mesa con prisa y pide permisos de administrador en la base de datos de clientes. La norma es dar el acceso mínimo, con fecha de fin y con el visto bueno del responsable.",
      mission: "Averigua qué necesita hacer, dile que no a los permisos de administrador y ofrécele un acceso limitado con fecha de fin.",
      mustUse: ["What do you need to do exactly?", "I'm afraid I can't give you admin rights.", "But I can give you read-only access.", "How long do you need it for?"],
      characterName: "Jack Turner",
      characterRole: "Comercial con mucha prisa",
      voiceId: "IKne3meq5aSn9XLyUdCD",
      firstMessage: "Hey! Quick thing: I need admin rights on the customer database. Today, please.",
      persona: "Jack Turner, 33, an Australian salesman. Energetic, friendly and always in a hurry.",
      scenario:
        FACE_TO_FACE + REAL +
        "You want admin rights on the customer database. Facts, one per question: you only need to see a list of customers in Madrid; you don't need to change anything; it is for a presentation on Thursday; your manager is Sofia and she knows about it.",
      learnerGoal:
        "The learner must ask what you need to do, refuse admin rights politely, offer read-only access, set an end date and mention your manager's approval.",
      behaviour:
        B1 +
        "One obstacle: when they refuse, push once: 'Come on, it's faster if I'm an admin. Everybody does it.' If they stay firm and polite, accept.\nIf they say yes to admin rights, look surprised: 'Really? That easy?' and give them a chance to change their mind.\nIf they only say no, ask: 'So how do I get my list?'\nWhen you have a solution with an end date, say: 'Fair enough. Thanks!' and end. If something is missing after four and a half minutes, say you have a client waiting and end.",
      skillCriteria: [
        "Asks what Jack needs to do.",
        "Refuses admin rights politely and stays firm.",
        "Offers limited access that solves the problem.",
        "Sets an end date.",
        "Explains the rule or asks for his manager's approval.",
      ],
    },
    imageAlt: "Una analista ofrece una sola llave pequeña a un comercial con prisa que señala un gran manojo de llaves.",
    imageScene: "Single scene in an open office: a friendly but firm Spanish woman analyst of 36 sitting at her desk, offering one small golden key; a big ring of many keys rests out of reach behind her; an energetic man of 33 in a shirt, jacket over his shoulder, points at the big ring with a hopeful smile",
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    slug: "formar-a-los-empleados",
    order: 14,
    free: false,
    duration: "20 min",
    title: "Formar a empleados en ciberseguridad en inglés | aprendoingles.online",
    h1: "Una charla de seguridad que la gente recuerde",
    metaDescription:
      "Da una charla corta de ciberseguridad en inglés: tres consejos, un ejemplo y respuestas claras a las dudas. Nivel B1, con práctica por voz.",
    description: "Tres consejos, un ejemplo de verdad y respuestas sencillas a las dudas.",
    intro:
      "La charla de seguridad compite con el correo, el café y las ganas de irse. No hace falta contarlo todo: tres ideas, un ejemplo de cada una y para qué le sirve a quien escucha. Habla de «you» y no de «the users». Y cuando alguien diga «eso a mí no me va a pasar», no discutas. Ponle un ejemplo.",
    vocabulary: [
      { term: "Awareness", definition: "Concienciación. «Security awareness» es el nombre habitual de estas charlas.", example: "We have a security awareness session every spring." },
      { term: "Threat", definition: "Amenaza. Se dice «zret».", example: "Email is still a common threat." },
      { term: "To avoid", definition: "Evitar. Detrás, verbo en -ing.", example: "Avoid using the same password twice." },
      { term: "Password manager", definition: "Gestor de contraseñas.", example: "A password manager remembers everything for you." },
      { term: "In a hurry", definition: "Con prisa.", example: "We make mistakes when we are in a hurry." },
      { term: "Tip", definition: "Consejo breve. En un bar, la propina.", example: "Today I have three tips for you." },
    ],
    keyPhrases: [
      { phrase: "Today I'm going to give you three simple tips.", translation: "Hoy os voy a dar tres consejos sencillos.", context: "Di cuántos son. La gente cuenta y atiende." },
      { phrase: "Let me give you an example.", translation: "Dejad que os ponga un ejemplo.", context: "Una historia corta se recuerda más que una norma." },
      { phrase: "Before you click, stop and check the address.", translation: "Antes de hacer clic, para y mira la dirección.", context: "Un consejo que se puede hacer hoy mismo." },
      { phrase: "You should use a password manager.", translation: "Deberías usar un gestor de contraseñas.", context: "«Should» para aconsejar." },
      { phrase: "That's a good question.", translation: "Buena pregunta.", context: "Te da dos segundos para pensar." },
      { phrase: "If you are not sure, ask us. It's never a problem.", translation: "Si no estás seguro, pregúntanos. Nunca es un problema.", context: "La mejor frase para cerrar." },
    ],
    exercise: {
      instruction: "Elige la mejor opción para tu charla.",
      questions: [
        { question: "How do you start a short talk?", options: ["Today I'm going to give you three simple tips.", "Security is very complicated.", "I have ninety slides."], correct: 0 },
        { question: "Complete: Avoid ___ the same password twice.", options: ["to use", "using", "use"], correct: 1 },
        { question: "«Threat» significa...", options: ["hilo", "trato", "amenaza"], correct: 2 },
        { question: "Someone says: 'Nobody wants to attack me.' What do you say?", options: ["You are wrong.", "Let me give you an example.", "Next question."], correct: 1 },
        { question: "¿Cuál es un consejo que se puede aplicar hoy?", options: ["Think about security.", "Threats are evolving.", "Before you click, stop and check the address."], correct: 2 },
      ],
    },
    practice: {
      key: "cyber-b1-awareness-talk",
      inPerson: true,
      title: "Convence a Nancy con tres consejos",
      brief:
        "Acabas de dar una charla de seguridad en la oficina. Nancy Reed llegó tarde y se acerca con un café: quiere la versión corta, aunque no cree que nadie la vaya a atacar a ella.",
      mission: "Dale tus consejos en frases sencillas, pon un ejemplo, responde a sus dudas y anímala a preguntar.",
      mustUse: ["Let me give you an example.", "Before you click, stop and check the address.", "You should use a password manager.", "If you are not sure, ask us."],
      characterName: "Nancy Reed",
      characterRole: "Responsable de atención al cliente",
      voiceId: "hpp4J3VqNfWAUOO0d1Us",
      firstMessage: "Hi! Sorry, I missed your talk. Can you give me the short version?",
      persona: "Nancy Reed, 48, a customer service manager. Funny and sceptical, but open to good arguments.",
      scenario:
        FACE_TO_FACE + REAL +
        "You missed the security talk. Facts, to be given if the subject comes up: you use the same password for everything because you can't remember many; you write it on a yellow note; you don't know what a password manager is.",
      learnerGoal:
        "The learner must give you two or three simple tips, use an example, answer your doubts in simple words, and invite you to ask for help.",
      behaviour:
        B1 +
        "React with humour and ask about each tip: 'And how do I do that?'\nOne obstacle: say once: 'But who wants to attack me? I'm not important.' Accept a good example or a clear reason.\nIf they mention passwords, tell them about your yellow note. If they mention a password manager, ask: 'What is that?'\nWhen you have at least two clear tips and one example, say: 'OK, you convinced me. I'll start today.' and end. If something is missing after four and a half minutes, say your coffee is cold and end.",
      skillCriteria: [
        "Gives two or three simple tips.",
        "Uses a clear example.",
        "Answers Nancy's doubt without arguing.",
        "Explains a password manager in simple words or gives a practical action.",
        "Invites her to ask for help.",
      ],
    },
    imageAlt: "Un analista da consejos con una sonrisa a una compañera escéptica que sujeta un café junto a una pizarra.",
    imageScene: "Single scene in an office kitchen area next to a meeting room: a cheerful Spanish man of 33 counting three on his fingers while he explains something; a sceptical, amused woman of 48 holding a coffee cup, a small blank yellow sticky note in her other hand; a whiteboard behind them with only a simple drawn padlock",
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    slug: "escribir-el-informe",
    order: 15,
    free: false,
    duration: "20 min",
    title: "Escribir un informe de incidente en inglés | aprendoingles.online",
    h1: "El informe del incidente: hechos, horas y acciones",
    metaDescription:
      "Escribe un informe de incidente en inglés claro: resumen, cronología, impacto y acciones, sin opiniones. Nivel B1, con práctica por voz.",
    description: "Resumen, cronología, impacto y acciones, con hechos y sin opiniones.",
    intro:
      "Un buen informe lo entiende alguien que no estuvo allí, dentro de seis meses y con prisa. Empieza por el resumen, porque muchos no pasarán de ahí. Luego, la cronología con horas, a qué afectó y qué habéis hecho. Separa lo que sabes de lo que crees. Y no pongas nombres de culpables: «an employee» basta.",
    vocabulary: [
      { term: "Report", definition: "Informe. No es «reportaje».", example: "I'll send you the report this afternoon." },
      { term: "Summary", definition: "Resumen.", example: "Write the summary in three lines." },
      { term: "Timeline", definition: "Cronología.", example: "The timeline starts at 10:15." },
      { term: "Impact", definition: "Impacto, a qué y a quién afectó.", example: "The impact was low: only one account." },
      { term: "Evidence", definition: "Pruebas. Es incontable: nunca «evidences».", example: "We have no evidence of data loss." },
      { term: "To affect", definition: "Afectar. «Effect» es el nombre: el efecto.", example: "The incident affected twelve users." },
    ],
    keyPhrases: [
      { phrase: "At 10:15, an employee clicked on a link in a fake email.", translation: "A las 10:15, un empleado hizo clic en un enlace de un correo falso.", context: "Hora, quién y qué. Pasado simple." },
      { phrase: "The account was blocked at 10:40.", translation: "La cuenta se bloqueó a las 10:40.", context: "La pasiva sirve cuando importa la acción y no quién la hizo." },
      { phrase: "Only one account was affected.", translation: "Solo se vio afectada una cuenta.", context: "El impacto, con un número." },
      { phrase: "We have found no evidence of data loss.", translation: "No hemos encontrado pruebas de pérdida de datos.", context: "Di lo que has encontrado, no lo que supones." },
      { phrase: "The cause was a fake email from a supplier.", translation: "La causa fue un correo falso de un proveedor.", context: "Una causa, en una frase." },
      { phrase: "We recommend turning on two-step verification for everyone.", translation: "Recomendamos activar la verificación en dos pasos para todos.", context: "«Recommend» va con -ing." },
    ],
    exercise: {
      instruction: "Elige la mejor frase para el informe.",
      questions: [
        { question: "Which sentence belongs in a report?", options: ["Daniel was very silly.", "I think it was maybe ten.", "At 10:15, an employee clicked on a link."], correct: 2 },
        { question: "Complete: The account ___ at 10:40.", options: ["was blocked", "is block", "blocked was"], correct: 0 },
        { question: "¿Cuál es correcta?", options: ["We have no evidences.", "We have no evidence.", "We haven't evidences."], correct: 1 },
        { question: "¿Qué parte va primero?", options: ["The summary", "The recommendations", "The technical details"], correct: 0 },
        { question: "Complete: We recommend ___ on two-step verification.", options: ["turn", "to turning", "turning"], correct: 2 },
      ],
    },
    practice: {
      key: "cyber-b1-incident-report",
      title: "Repasa el informe con Sarah",
      brief:
        "Has escrito el informe de un phishing. Tu jefa, Sarah Coleman, lo tiene que presentar en una hora y no lo ha leído. Datos: clic a las 10:15, aviso a las 10:30, cuenta bloqueada a las 10:40. Una sola cuenta afectada y ninguna prueba de pérdida de datos.",
      mission: "Resúmeselo con las horas, el impacto, la causa y una recomendación, separando lo que sabéis de lo que no.",
      mustUse: ["Only one account was affected.", "The account was blocked at 10:40.", "We have found no evidence of data loss.", "The cause was a fake email from a supplier."],
      characterName: "Sarah Coleman",
      characterRole: "Responsable del equipo de seguridad",
      voiceId: "EXAVITQu4vr4xnSDxMaL",
      firstMessage: "Hi! I present your report in an hour, and I haven't read it. What happened?",
      persona: "Sarah Coleman, 43, the head of the security team. Fast, clear and fair. She wants facts, not opinions.",
      scenario:
        VIDEO_CALL + REAL +
        "You must present the learner's incident report to the directors in one hour. You know only that there was a fake email. You are writing notes.",
      learnerGoal:
        "The learner must summarise the incident with times, say the impact, the cause and what is not known, and give one recommendation.",
      behaviour:
        B1 +
        "Ask for what is missing, one thing at a time: 'What time was that?', 'How many accounts?', 'What was the cause?', 'What do you recommend?'\nOne obstacle: ask once: 'So can I tell the directors that no data was lost?' The right answer is careful: there is no evidence of data loss, which is not the same as being sure. If they simply say yes, ask: 'Are you one hundred per cent sure?'\nIf they blame a person by name, say: 'No names, please.'\nWhen you have the times, the impact, the cause and a recommendation, say: 'Excellent, that's all I need.' and end. If something is missing after four and a half minutes, say the directors are waiting and end.",
      skillCriteria: [
        "Tells the story in order, with times.",
        "Gives the impact with a number.",
        "Says what the cause was.",
        "Is careful: no evidence of data loss, not 'no data was lost'.",
        "Gives one clear recommendation.",
      ],
    },
    imageAlt: "Un analista repasa los hechos por videollamada con su responsable, que toma notas con prisa antes de una reunión.",
    imageScene: "Split scene with a thin golden diagonal divider, linked by a dotted golden sound-wave line. Left side: a focused Spanish man of 30 on a video call, with a few printed blank pages and a simple golden timeline with dots on his screen. Right side: a brisk woman of 43 in a blazer, writing quick notes, a wall clock without numbers behind her",
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    slug: "entrevista-de-analista",
    order: 16,
    free: false,
    duration: "20 min",
    title: "Entrevista de analista de ciberseguridad en inglés | aprendoingles.online",
    h1: "La entrevista para analista de ciberseguridad",
    metaDescription:
      "Prepara en inglés la entrevista de analista de ciberseguridad: tu experiencia, un caso real y qué harías ante una alerta. B1, con práctica por voz.",
    description: "Contar tu experiencia, explicar un caso y decir qué harías ante una alerta.",
    intro:
      "En una entrevista de seguridad te pondrán un caso: «salta una alerta a las tres de la mañana, ¿qué haces?». No buscan la respuesta perfecta. Buscan orden: primero miro, luego compruebo, después aviso. Cuenta algo que hayas hecho de verdad, aunque sea en un curso. Y si no sabes algo, di cómo lo averiguarías. En este oficio, eso es medio trabajo.",
    vocabulary: [
      { term: "Experience", definition: "Experiencia. Con «in» o «with»: «experience with Linux».", example: "I have two years of experience in support." },
      { term: "Skill", definition: "Habilidad, competencia.", example: "My best skill is staying calm." },
      { term: "Logs", definition: "Registros de actividad de un sistema.", example: "First, I would check the logs." },
      { term: "To be responsible for", definition: "Encargarse de. Detrás, nombre o verbo en -ing.", example: "I was responsible for checking alerts." },
      { term: "To solve", definition: "Resolver.", example: "We solved the problem in one hour." },
      { term: "Certification", definition: "Certificación profesional.", example: "I'm studying for a security certification." },
    ],
    keyPhrases: [
      { phrase: "I have worked in IT support for two years.", translation: "Llevo dos años trabajando en soporte informático.", context: "Present perfect con «for»: sigues ahí." },
      { phrase: "I was responsible for checking security alerts.", translation: "Me encargaba de revisar las alertas de seguridad.", context: "«For» y verbo en -ing." },
      { phrase: "First, I would check if the alert is real.", translation: "Primero comprobaría si la alerta es real.", context: "«I would» para decir qué harías. Apréndetela como fórmula." },
      { phrase: "Then I would tell my manager and write everything down.", translation: "Después avisaría a mi responsable y lo apuntaría todo.", context: "«First», «then», «finally»: enseñas que piensas en orden." },
      { phrase: "I haven't used that tool, but I learn quickly.", translation: "No he usado esa herramienta, pero aprendo rápido.", context: "Honesto y en positivo. Añade un ejemplo." },
      { phrase: "What does a normal day look like in your team?", translation: "¿Cómo es un día normal en vuestro equipo?", context: "Lleva siempre una pregunta preparada." },
    ],
    exercise: {
      instruction: "Elige la mejor respuesta para la entrevista.",
      questions: [
        { question: "Complete: I have worked in support ___ two years.", options: ["since", "for", "from"], correct: 1 },
        { question: "What would you do first with an alert at 3 a.m.?", options: ["Turn off all the servers.", "Go back to sleep.", "First, I would check if the alert is real."], correct: 2 },
        { question: "They ask about a tool you don't know. What do you say?", options: ["I haven't used that tool, but I learn quickly.", "Yes, I'm an expert.", "That tool is bad."], correct: 0 },
        { question: "Complete: I was responsible for ___ alerts.", options: ["check", "checking", "to check"], correct: 1 },
        { question: "«Do you have any questions for us?»", options: ["No.", "How many holidays do I have?", "What does a normal day look like in your team?"], correct: 2 },
      ],
    },
    practice: {
      key: "cyber-b1-analyst-interview",
      title: "Haz la entrevista con Rachel",
      brief:
        "Te has presentado a un puesto de analista de seguridad en una empresa internacional. Rachel Kim, que dirige el equipo, te entrevista por videollamada. Puedes usar tu experiencia real o inventarla.",
      mission: "Cuenta tu experiencia, explica qué harías ante una alerta, responde con honestidad a lo que no sabes y haz una pregunta.",
      mustUse: ["I was responsible for checking security alerts.", "First, I would check if the alert is real.", "I haven't used that tool, but I learn quickly.", "What does a normal day look like in your team?"],
      characterName: "Rachel Kim",
      characterRole: "Responsable del equipo de seguridad",
      voiceId: "cgSgspJ2msm6clMCkdW9",
      firstMessage: "Hi, nice to meet you! I'm Rachel. Can you tell me about your experience?",
      persona: "Rachel Kim, 40, leads a security team in an international company. Warm and professional. She prefers honest people to perfect answers.",
      scenario:
        VIDEO_CALL + REAL +
        "You interview the learner for a junior security analyst job. Your team has six people and works in three shifts. A normal day: a short meeting in the morning, checking alerts, and helping other teams.",
      learnerGoal:
        "The learner must describe their experience, explain in order what they would do with an alert at night, answer honestly about a tool they don't know, and ask you a question.",
      behaviour:
        B1 +
        "Ask these questions in order, one per turn: their experience; 'It's three in the morning and you see a strange login. What do you do?'; and the tool question.\nOne obstacle, the tool question: 'We use a tool called LogHarbor. Do you know it?' It is an internal tool, so nobody outside knows it. If they say they know it well, ask: 'Really? Where did you use it?'\nIf an answer is very short, ask for an example once.\nThen ask: 'Do you have any questions for me?' Answer briefly. Finish with: 'Thank you. It was great to meet you.' and end. If the interview is not finished after four and a half minutes, go directly to the last question.",
      skillCriteria: [
        "Describes their experience clearly.",
        "Explains in order what they would do with the alert.",
        "Checks if the alert is real before acting, and tells someone.",
        "Is honest about the tool they don't know.",
        "Asks a good question about the job.",
      ],
    },
    imageAlt: "Una candidata responde con seguridad en una entrevista por videollamada con la responsable del equipo de seguridad.",
    imageScene: "Split scene with a thin golden diagonal divider, linked by a dotted golden sound-wave line. Left side: a confident young Spanish woman of 27 in a neat shirt on a video call at home, counting steps on her fingers. Right side: a warm Korean-American woman of 40 in a modern security office, smiling and listening, colleagues and monitors with abstract charts softly blurred behind her",
  },
];
