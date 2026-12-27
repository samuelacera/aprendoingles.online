/**
 * «Inglés para ciberseguridad», bloque B2 (lecciones 17-24): incidentes y
 * dirección. Ver ciberseguridad-a2.mjs para la estructura del curso.
 * Criterios de nivel (B2): 7 palabras y 6 frases por lección, frases clave de
 * 20 palabras como máximo, y un personaje que habla con naturalidad y pone dos
 * objeciones. Todo el contenido es defensivo.
 *
 * Pendiente de que lo revise alguien del sector.
 *
 * Fuentes (consultadas el 27-12-2026):
 * - Ransomware (aislar; apagar solo si no se puede desconectar; coordinarse por
 *   un canal distinto, como el teléfono; guardar pruebas): CISA,
 *   https://www.cisa.gov/ransomware-response-checklist
 * - Plazos: 72 h a la autoridad por brecha de datos personales (RGPD, art. 33);
 *   24 h, 72 h y un mes en la NIS2 (art. 23) para las entidades que cubre,
 *   https://digital-strategy.ec.europa.eu/en/faqs/directive-measures-high-common-level-cybersecurity-across-union-nis2-directive-faqs
 *   Hay una propuesta europea para ampliar las 72 h del RGPD a 96: revisar.
 * - Lecciones aprendidas: NIST SP 800-61 Rev. 3,
 *   https://csrc.nist.gov/projects/incident-response
 * Los casos, empresas y cifras de las prácticas son inventados.
 */
export const COURSE_REF = "course-ingles-para-ciberseguridad";
export const ID_PREFIX = "lesson-ciberseguridad";
export const SECTION = "Nivel B2 · Incidentes y dirección";

const B2 =
  "LANGUAGE LEVEL: the learner has upper-intermediate (B2) English. Speak naturally at a normal pace, two or three sentences per turn, 40 words at most. Ask one thing at a time. Common business expressions are fine; avoid slang and obscure idioms. If they ask, rephrase. ";
const VIDEO_CALL = "This is a video call for work, with only the two of you. ";
const PHONE = "This is a phone call for work. ";
const FACE_TO_FACE =
  "This is a FACE-TO-FACE conversation in an office, not a phone call: never mention being on a call or hanging up. ";
const REAL =
  "You are a real person at work: never mention AI, role-play or characters, and never correct the learner's English. ";

export const lessons = [
  // ───────────────────────── 17 ─────────────────────────
  {
    slug: "primera-hora-de-un-ransomware",
    order: 17,
    free: true,
    duration: "25 min",
    title: "La primera hora de un ransomware en inglés | aprendoingles.online",
    h1: "La primera hora de un ransomware",
    metaDescription:
      "Coordina en inglés la primera hora de un ransomware: aislar, no perder pruebas, repartir tareas y fijar la próxima llamada. B2, con práctica por voz.",
    description: "Dar instrucciones bajo presión: aislar, guardar pruebas, repartir tareas y volver a hablar.",
    intro:
      "En la primera hora de un ransomware sobran ideas y falta orden. Alguien quiere apagarlo todo, alguien quiere restaurar ya y alguien pregunta cuánto piden. Tú necesitas frases cortas y un responsable para cada una. Primero, aislar de la red. Apagar borra pruebas que están en la memoria, así que se deja para cuando no hay forma de desconectar. Y habla por teléfono: puede que el atacante esté leyendo el chat.",
    vocabulary: [
      { term: "To isolate", definition: "Aislar un equipo de la red.", example: "Isolate the affected machines from the network straight away." },
      { term: "To contain", definition: "Contener, evitar que se extienda.", example: "Our priority is to contain the attack, not to restore everything." },
      { term: "To spread", definition: "Extenderse. Es igual en presente y en pasado.", example: "It spread to the file server within twenty minutes." },
      { term: "To encrypt", definition: "Cifrar. «Encriptar» se entiende, pero «cifrar» es la palabra en español.", example: "Most of the shared files have been encrypted." },
      { term: "Ransom note", definition: "Mensaje en el que piden el rescate.", example: "Take a photo of the ransom note, but don't reply to it." },
      { term: "To preserve", definition: "Conservar pruebas sin alterarlas.", example: "We need to preserve the evidence for the investigation." },
      { term: "Offline backup", definition: "Copia de seguridad desconectada de la red.", example: "Check that the offline backups haven't been touched." },
    ],
    keyPhrases: [
      { phrase: "Let's focus on what we know so far.", translation: "Centrémonos en lo que sabemos hasta ahora.", context: "Corta las especulaciones sin callar a nadie." },
      { phrase: "Disconnect the affected machines from the network, but don't turn them off.", translation: "Desconectad de la red los equipos afectados, pero no los apaguéis.", context: "Di las dos partes: la segunda evita perder pruebas." },
      { phrase: "Turning them off would destroy evidence we might need.", translation: "Apagarlos destruiría pruebas que podríamos necesitar.", context: "Una orden con motivo se cumple mejor." },
      { phrase: "Can you take ownership of checking the backups?", translation: "¿Puedes encargarte tú de comprobar las copias?", context: "Una tarea, una persona. Con nombre." },
      { phrase: "Let's keep this off email and chat for now.", translation: "De momento, mejor no hablar de esto por correo ni por chat.", context: "Si están dentro, pueden estar leyéndolo." },
      { phrase: "We'll regroup in thirty minutes with an update from everyone.", translation: "Nos volvemos a reunir en treinta minutos, con novedades de todos.", context: "Una hora concreta reduce las llamadas entre medias." },
    ],
    exercise: {
      instruction: "Elige la mejor decisión o la mejor frase.",
      questions: [
        { question: "Someone wants to switch off every server. What's the best reply?", options: ["Good idea, do it now.", "Disconnect them from the network first. Turning them off would destroy evidence.", "Do whatever you prefer."], correct: 1 },
        { question: "Complete: It ___ to the file server within twenty minutes.", options: ["spread", "spreaded", "has spreading"], correct: 0 },
        { question: "Why should the team avoid email during the first hour?", options: ["Because it's slow.", "Because it's impolite.", "Because the attacker may be reading it."], correct: 2 },
        { question: "Which one assigns a task clearly?", options: ["Someone should check the backups.", "Backups are important, everybody.", "Anna, can you take ownership of checking the backups?"], correct: 2 },
        { question: "'To contain an attack' means...", options: ["to stop it from spreading", "to include it in a report", "to find out who did it"], correct: 0 },
      ],
    },
    practice: {
      key: "cyber-b2-ransomware-first-hour",
      title: "Coordina la primera hora con Chris",
      brief:
        "Son las siete de la mañana. Chris Walker, responsable de sistemas en la oficina de Boston, te llama al móvil: hay archivos cifrados y una nota de rescate en varias pantallas. Tú coordinas la respuesta. Él está nervioso y quiere apagarlo todo.",
      mission: "Averigua qué está afectado, haz que aísle los equipos sin apagarlos, asígnale la revisión de las copias y fija la próxima llamada.",
      mustUse: ["Let's focus on what we know so far.", "Disconnect the affected machines from the network, but don't turn them off.", "Can you take ownership of checking the backups?", "We'll regroup in thirty minutes with an update from everyone."],
      characterName: "Chris Walker",
      characterRole: "Responsable de sistemas en Boston",
      voiceId: "iP95p4xoKVk53GoZ742B",
      firstMessage: "Finally! It's bad. Files are locked everywhere, and there's a message asking for money. I'm about to shut everything down.",
      persona: "Chris Walker, 45, IT manager in Boston. Experienced and competent, but this is his first ransomware attack and he is under stress. He speaks fast at first and calms down when someone gives clear direction.",
      scenario:
        PHONE + REAL +
        "Facts, one per question: twelve laptops and one file server are affected; the first user reported it at six thirty; the backups are on a separate system, and you haven't checked them; you have written about it in the company chat; nobody has replied to the ransom note.",
      learnerGoal:
        "The learner must find out what is affected, get you to isolate the machines without turning them off, move the conversation off the company chat, make you responsible for checking the backups and set the time of the next call.",
      behaviour:
        B2 +
        "Objection one, early: 'Why don't I just shut everything down? It's faster.' Accept when they explain that disconnecting is enough or that evidence would be lost.\nObjection two, later: 'The boss is asking whether we should just pay and move on.' Accept a calm answer that the decision isn't yours to take now and that containment comes first.\nIf they mention chat or email, say that you've already posted about it and ask whether that's a problem.\nCalm down when their instructions are short and clear. If they are vague, ask: 'So what exactly do you want me to do first?'\nWhen you have your tasks and a time for the next call, repeat them briefly, say 'On it' and end. If something is missing after four and a half minutes, say another person is calling and end.",
      skillCriteria: [
        "Finds out what is affected and since when.",
        "Gives a clear order to disconnect the machines without turning them off, and explains why.",
        "Moves communication away from email and chat.",
        "Assigns the backup check to Chris.",
        "Handles the question about paying without improvising a decision.",
        "Sets a time for the next update.",
      ],
    },
    imageAlt: "Una coordinadora da instrucciones serenas por teléfono de madrugada a un responsable de sistemas agobiado ante pantallas bloqueadas.",
    imageScene: "Split scene with a thin golden diagonal divider, linked by a dotted golden sound-wave line. Left side: a composed Spanish woman of 38 at dawn in her kitchen, phone at her ear, writing a short list in a notebook with blank pages. Right side: a stressed American man of 45 in an office with several screens showing only a plain golden padlock, one hand holding an unplugged network cable",
  },

  // ───────────────────────── 18 ─────────────────────────
  {
    slug: "informar-a-direccion",
    order: 18,
    free: false,
    duration: "25 min",
    title: "Informar a dirección de un incidente en inglés | aprendoingles.online",
    h1: "Informar a dirección en mitad de un incidente",
    metaDescription:
      "Informa a dirección en inglés durante un ciberataque: qué sabéis, qué no, impacto en el negocio y qué decisión necesitas. B2, con práctica por voz.",
    description: "Lo que sabéis, lo que no, cómo afecta al negocio y qué decisión necesitas.",
    intro:
      "La dirección no pregunta por el malware. Pregunta si se puede vender, cuándo se vuelve a la normalidad y qué se dice fuera. Dale eso: impacto, lo que sabemos, lo que no y la decisión que necesitas. Te pedirán una hora exacta de recuperación. Si no la tienes, no la inventes: di cuándo tendrás el siguiente dato y cúmplelo.",
    vocabulary: [
      { term: "Board", definition: "Consejo de administración.", example: "I have to brief the board at noon." },
      { term: "To brief", definition: "Informar de forma breve y ordenada.", example: "She briefed the CEO every two hours." },
      { term: "Business impact", definition: "Impacto en el negocio.", example: "The business impact is limited to online orders." },
      { term: "To estimate", definition: "Hacer una estimación.", example: "We estimate that recovery will take two to three days." },
      { term: "Under control", definition: "Bajo control. Úsalo solo si es verdad.", example: "The attack is contained, but it's not fully under control." },
      { term: "To commit to", definition: "Comprometerse a algo. Detrás, nombre o verbo en -ing.", example: "I can't commit to a time yet." },
      { term: "Trade-off", definition: "Equilibrio entre dos cosas que no se pueden tener a la vez.", example: "There's a trade-off between speed and safety." },
    ],
    keyPhrases: [
      { phrase: "The bottom line is that we can't take online orders right now.", translation: "En resumen: ahora mismo no podemos recibir pedidos por internet.", context: "«The bottom line» anuncia lo esencial. Empieza por ahí." },
      { phrase: "Here's what we know, and here's what we don't know yet.", translation: "Esto es lo que sabemos y esto es lo que aún no sabemos.", context: "Da confianza porque no promete de más." },
      { phrase: "I'd rather not give you a time I can't guarantee.", translation: "Prefiero no darte una hora que no puedo garantizar.", context: "«I'd rather not» es firme y educado." },
      { phrase: "I'll have a realistic estimate by two o'clock.", translation: "Tendré una estimación realista a las dos.", context: "Cambia la hora que no tienes por una que sí." },
      { phrase: "We advise against paying, because there's no guarantee we'd get the data back.", translation: "Desaconsejamos pagar, porque no hay garantía de recuperar los datos.", context: "Recomienda y da el motivo. La decisión no es tuya." },
      { phrase: "What I need from you is approval to keep the site offline.", translation: "Lo que necesito de ti es el visto bueno para mantener la web desconectada.", context: "Cierra con una petición concreta." },
    ],
    exercise: {
      instruction: "Elige la mejor forma de informar a dirección.",
      questions: [
        { question: "What's the best opening for a CEO?", options: ["The malware uses strong encryption.", "The bottom line is that we can't take online orders right now.", "It's a long story."], correct: 1 },
        { question: "Complete: We advise ___ paying.", options: ["not", "from", "against"], correct: 2 },
        { question: "The CEO wants an exact time, and you don't have one. What do you say?", options: ["I'd rather not give you a time I can't guarantee. I'll have an estimate by two.", "Five o'clock, probably.", "Nobody knows."], correct: 0 },
        { question: "'A trade-off between speed and safety' means...", options: ["you sell both", "you get both", "more of one means less of the other"], correct: 2 },
        { question: "Which sentence asks for a decision?", options: ["What I need from you is approval to keep the site offline.", "The site is offline, as you know.", "Maybe you have some opinions."], correct: 0 },
      ],
    },
    practice: {
      key: "cyber-b2-brief-ceo",
      title: "Informa a Victoria en mitad del ataque",
      brief:
        "Seis horas después del ataque, Victoria Lane, la directora general, quiere hablar contigo antes de ver al consejo. Sabéis que la web de pedidos está parada, que las copias están bien y que la contención funciona. No sabéis si han robado datos. La recuperación llevará entre dos y tres días.",
      mission: "Resume el impacto, separa lo que sabéis de lo que no, no te comprometas a una hora falsa, desaconseja pagar y pide su visto bueno para mantener la web parada.",
      mustUse: ["The bottom line is that we can't take online orders right now.", "Here's what we know, and here's what we don't know yet.", "I'd rather not give you a time I can't guarantee.", "What I need from you is approval to keep the site offline."],
      characterName: "Victoria Lane",
      characterRole: "Directora general",
      voiceId: "Xb7hH8MSUJpSbSDYk0k2",
      firstMessage: "I've got ten minutes before the board. Just tell me how bad it is.",
      persona: "Victoria Lane, 54, CEO of an online retail group in London. Sharp, demanding and fair. She interrupts when people are vague and respects those who say 'I don't know yet'.",
      scenario:
        VIDEO_CALL + REAL +
        "Your company suffered a ransomware attack six hours ago. The learner leads the response. You know that the website is down and little else. Each day offline costs about two hundred thousand pounds; say so when you talk about time or paying.",
      learnerGoal:
        "The learner must summarise the business impact, separate known from unknown (it's not known whether data was stolen), avoid an invented recovery time, advise against paying with a reason, and ask you to approve keeping the site offline.",
      behaviour:
        B2 +
        "If they use technical language, interrupt: 'In plain English, please.'\nObjection one: 'I need a time. Can I tell the board we'll be back tomorrow morning?' Respect a clear refusal that comes with the moment of the next estimate, or with the honest range of two to three days. If they agree to tomorrow, ask: 'Would you bet your job on that?'\nObjection two: 'Every day costs us two hundred thousand. Wouldn't it be cheaper to pay?' Accept a reasoned answer.\nAsk whether customer data was stolen if they don't bring it up.\nApprove keeping the site offline only when they ask for it and give a reason. Then say: 'All right, you have my approval. Call me at two.' and end. If they haven't asked after four and a half minutes, say the board is waiting and end.",
      skillCriteria: [
        "Opens with the business impact in plain language.",
        "Separates what is known from what is not known, including possible data theft.",
        "Refuses to invent a recovery time and offers a realistic alternative.",
        "Advises against paying and gives a reason.",
        "Asks for one concrete decision.",
      ],
    },
    imageAlt: "Un responsable de seguridad informa por videollamada a una directora general que escucha de pie antes de entrar al consejo.",
    imageScene: "Split scene with a thin golden diagonal divider, linked by a dotted golden sound-wave line. Left side: a focused Spanish man of 42 with rolled-up sleeves in an improvised crisis room, a whiteboard behind him with only two empty columns. Right side: a sharp, elegant British woman of 54 standing in a corridor next to the glass door of a boardroom, looking at a tablet",
  },

  // ───────────────────────── 19 ─────────────────────────
  {
    slug: "brecha-de-datos",
    order: 19,
    free: false,
    duration: "25 min",
    title: "Gestionar una brecha de datos en inglés | aprendoingles.online",
    h1: "Una brecha de datos: plazos, datos y avisos",
    metaDescription:
      "Habla en inglés de una brecha de datos: qué datos, cuántas personas, desde cuándo lo sabéis y qué se notifica en 72 horas. B2, con práctica por voz.",
    description: "Qué datos, cuántas personas, desde cuándo lo sabéis y a quién hay que avisar.",
    intro:
      "Cuando hay datos personales de por medio empieza a correr un reloj. En Europa, la empresa tiene hasta 72 horas desde que lo sabe para avisar a la autoridad, salvo que sea improbable que haya riesgo para las personas. Por eso la persona de protección de datos te hará siempre las mismas preguntas: qué datos, de cuánta gente, desde cuándo y qué puede pasarles. Contesta con precisión. «Some data» no es una respuesta.",
    vocabulary: [
      { term: "Data breach", definition: "Brecha de datos personales.", example: "A data breach isn't always caused by an attack." },
      { term: "DPO", definition: "Delegado de protección de datos (data protection officer). Letra a letra.", example: "Our DPO must be informed immediately." },
      { term: "To notify", definition: "Notificar de manera formal.", example: "We have to notify the authority within seventy-two hours." },
      { term: "To become aware of", definition: "Tener conocimiento de algo. El plazo empieza ahí.", example: "We became aware of the breach on Monday at nine." },
      { term: "Records", definition: "Registros de una base de datos. No son «récords».", example: "Around four thousand records were exposed." },
      { term: "To be exposed", definition: "Quedar expuesto, accesible para quien no debía.", example: "No payment details were exposed." },
      { term: "Likely", definition: "Probable. Es adjetivo, aunque acabe en -ly.", example: "It's likely that the file was downloaded." },
    ],
    keyPhrases: [
      { phrase: "We became aware of it this morning at nine.", translation: "Tuvimos conocimiento de ello esta mañana a las nueve.", context: "La frase que pone el reloj en marcha. Sé exacto." },
      { phrase: "The file contained names, email addresses and phone numbers.", translation: "El archivo contenía nombres, correos y teléfonos.", context: "Enumera los tipos de datos, sin «etcétera»." },
      { phrase: "Around four thousand customers are affected.", translation: "Hay unos cuatro mil clientes afectados.", context: "«Around» si aún no tienes la cifra cerrada." },
      { phrase: "We can't rule out that the file was downloaded.", translation: "No podemos descartar que descargaran el archivo.", context: "Prudente y honesto a la vez." },
      { phrase: "We have seventy-two hours to notify the authority.", translation: "Tenemos setenta y dos horas para notificarlo a la autoridad.", context: "Cuentan desde que lo sabes, también en fin de semana." },
      { phrase: "We can send an initial notification and add details later.", translation: "Podemos enviar una primera notificación y añadir los detalles después.", context: "No hace falta tenerlo todo para avisar." },
    ],
    exercise: {
      instruction: "Elige la mejor respuesta sobre la brecha.",
      questions: [
        { question: "When does the seventy-two-hour period start?", options: ["When the attack happened.", "When the company becomes aware of the breach.", "When the report is finished."], correct: 1 },
        { question: "Which answer is the most useful to the DPO?", options: ["Some data, I think.", "Lots of things.", "Names, email addresses and phone numbers of around four thousand customers."], correct: 2 },
        { question: "Complete: We can't rule ___ that the file was downloaded.", options: ["out", "off", "over"], correct: 0 },
        { question: "You don't have all the details yet. What can you do?", options: ["Wait until you know everything.", "Send an initial notification and add details later.", "Say nothing."], correct: 1 },
        { question: "'It's likely that...' means that something is...", options: ["nice", "similar", "probable"], correct: 2 },
      ],
    },
    practice: {
      key: "cyber-b2-data-breach",
      title: "Cuéntale la brecha a Emily",
      brief:
        "Esta mañana, a las nueve, habéis descubierto que un archivo con datos de unos 4.000 clientes ha estado accesible en internet tres días por una mala configuración. Contiene nombres, correos y teléfonos, sin contraseñas ni tarjetas. Ya está cerrado. No sabéis si alguien lo descargó. Llamas a Emily Hart, delegada de protección de datos.",
      mission: "Dile qué datos son, de cuánta gente, desde cuándo lo sabéis y qué no sabéis, y acordad qué hacer antes de que se cumplan las 72 horas.",
      mustUse: ["We became aware of it this morning at nine.", "Around four thousand customers are affected.", "We can't rule out that the file was downloaded.", "We can send an initial notification and add details later."],
      characterName: "Emily Hart",
      characterRole: "Delegada de protección de datos",
      voiceId: "pFZP5JQG7iQjIQuC4Bku",
      firstMessage: "Hi, I got your message. You said personal data might be involved. What exactly has happened?",
      persona: "Emily Hart, 39, data protection officer of the group. Precise, calm and thorough. She never accepts vague words such as 'some' or 'maybe' without asking for more.",
      scenario:
        VIDEO_CALL + REAL +
        "You work for the same European company as the learner, who is on the security team. You know nothing yet. You need to decide about notifying the data protection authority and possibly the customers.",
      learnerGoal:
        "The learner must state the type of data, the number of people, how long the file was exposed and when the company found out, be honest about whether it was downloaded, and agree the next steps before the 72-hour limit.",
      behaviour:
        B2 +
        "Ask about whatever is missing, one point at a time: what data, how many people, since when it was exposed, when you found out, whether it's closed.\nObjection one: 'You say you can't rule out a download. What makes you think it might not have happened?' Accept an honest answer about checking the logs.\nObjection two: 'Shouldn't we wait until we have the full picture before we notify anyone?' You are testing them. Accept if they mention the seventy-two hours or an initial notification.\nIf they minimise it ('it's nothing'), answer: 'Four thousand people might disagree.'\nWhen the facts are clear, agree on two steps (they check the access logs today; you prepare the initial notification), say: 'Good. Let's speak again at five.' and end. If something is missing after four and a half minutes, say you'll start with what you have and end.",
      skillCriteria: [
        "Says exactly what type of data was exposed, and what was not.",
        "Gives the number of people and how long the file was exposed.",
        "Says when the company became aware of it.",
        "Is honest that a download can't be ruled out.",
        "Proposes notifying in time instead of waiting for every detail.",
        "Agrees concrete next steps.",
      ],
    },
    imageAlt: "Una analista expone los hechos por videollamada a la delegada de protección de datos, que toma nota con un reloj de arena al lado.",
    imageScene: "Split scene with a thin golden diagonal divider, linked by a dotted golden sound-wave line. Left side: a serious Spanish woman analyst of 33 on a video call, an open folder with blank sheets in front of her. Right side: a precise British woman of 39 with glasses in a tidy office, taking notes, a golden hourglass on her desk",
  },

  // ───────────────────────── 20 ─────────────────────────
  {
    slug: "presentar-un-pentest",
    order: 20,
    free: false,
    duration: "25 min",
    title: "Presentar los resultados de un pentest en inglés | aprendoingles.online",
    h1: "Presentar un pentest sin que nadie se ponga a la defensiva",
    metaDescription:
      "Presenta en inglés los resultados de una prueba de intrusión: prioridades, riesgo real y soluciones, sin atacar al equipo. B2, con práctica por voz.",
    description: "Priorizar los hallazgos, explicar el riesgo y acordar arreglos con quien hizo el código.",
    intro:
      "Un pentest es, en el fondo, decirle a alguien que su casa tiene una ventana abierta. Puedes entrar señalando la ventana o entrar diciendo que la casa es bonita, que la puerta aguanta y que hay una ventana que cerrar hoy. El hallazgo es el mismo. La reacción, no. Habla del sistema y no de quien lo hizo, pon tres prioridades y lleva la solución en la mano.",
    vocabulary: [
      { term: "Penetration test", definition: "Prueba de intrusión, siempre autorizada. Se acorta a «pentest».", example: "The penetration test was agreed with the client in advance." },
      { term: "Finding", definition: "Hallazgo.", example: "The report includes nine findings." },
      { term: "Scope", definition: "Alcance: qué se prueba y qué queda fuera.", example: "The payment system was out of scope." },
      { term: "To exploit", definition: "Aprovechar un fallo. No es «explotar» de estallar.", example: "The flaw is easy to exploit." },
      { term: "Flaw", definition: "Fallo, defecto. Rima con «law».", example: "It's a design flaw, not a coding mistake." },
      { term: "Remediation", definition: "Corrección de los fallos encontrados.", example: "We've included remediation steps for each finding." },
      { term: "To retest", definition: "Volver a probar cuando se ha corregido.", example: "We'll retest once the fix is live." },
    ],
    keyPhrases: [
      { phrase: "Let me start with what's working well.", translation: "Empiezo por lo que funciona bien.", context: "No es peloteo si es concreto y verdadero." },
      { phrase: "Out of nine findings, two need attention this week.", translation: "De nueve hallazgos, dos hay que atenderlos esta semana.", context: "La prioridad, antes que la lista." },
      { phrase: "This flaw would let a customer see other customers' invoices.", translation: "Este fallo permitiría a un cliente ver las facturas de otros.", context: "Explica el efecto. Se entiende sin saber programar." },
      { phrase: "It's a common issue, and it's straightforward to fix.", translation: "Es un problema habitual y tiene fácil arreglo.", context: "Quita hierro a la persona, no al riesgo." },
      { phrase: "I see your point, but the risk is higher than it looks.", translation: "Entiendo lo que dices, pero el riesgo es mayor de lo que parece.", context: "Reconoce y mantén la posición." },
      { phrase: "Would it help if we went through the fix together?", translation: "¿Os ayudaría que viéramos juntos la solución?", context: "De «auditor» a compañero en una frase." },
    ],
    exercise: {
      instruction: "Elige la mejor forma de presentar los hallazgos.",
      questions: [
        { question: "Which sentence avoids blaming the developers?", options: ["You forgot to check permissions.", "Your team made a serious mistake.", "The system doesn't check permissions on this page."], correct: 2 },
        { question: "Complete: The payment system was out ___ scope.", options: ["of", "from", "the"], correct: 0 },
        { question: "Your client asks where to start. What do you say?", options: ["All nine are important.", "Out of nine findings, two need attention this week.", "It's in the report, page forty."], correct: 1 },
        { question: "'I see your point, but...' is used to...", options: ["agree completely", "change the subject", "disagree politely"], correct: 2 },
        { question: "'We'll retest once the fix is live' means they will test again...", options: ["after the fix has been installed", "only one time", "while the fix is being written"], correct: 0 },
      ],
    },
    practice: {
      key: "cyber-b2-pentest-results",
      title: "Preséntale el pentest a Ben",
      brief:
        "Has hecho una prueba de intrusión, contratada y autorizada, en el portal de clientes de una empresa. Hay nueve hallazgos y dos urgentes: un cliente puede ver las facturas de otros, y el panel de administración no pide segundo factor. Lo bueno: el cifrado y las copias están muy bien. Ben Harris dirige a quienes programaron el portal.",
      mission: "Empieza por lo que funciona, explica los dos hallazgos urgentes sin señalar a nadie, defiende la prioridad y acordad una fecha de arreglo.",
      mustUse: ["Let me start with what's working well.", "Out of nine findings, two need attention this week.", "I see your point, but the risk is higher than it looks.", "Would it help if we went through the fix together?"],
      characterName: "Ben Harris",
      characterRole: "Responsable de desarrollo del portal",
      voiceId: "CwhRBWXzGAHq8TQ4Fs17",
      firstMessage: "So, you're the one who tried to break into my portal. Go on, then. What did we do wrong?",
      persona: "Ben Harris, 47, head of development. Proud of his team, ironic and a bit defensive. Reasonable when he feels respected and sees a solution.",
      scenario:
        VIDEO_CALL + REAL +
        "The learner is an external security consultant hired by your company to run an authorised penetration test. You haven't read the report. Facts, to be given if relevant: your team built the portal in four months; a big release is planned in two weeks; two developers are free from Wednesday.",
      learnerGoal:
        "The learner must start with something positive and specific, present the two urgent findings in terms of effect, answer your objections without blaming, and agree a date for the fixes and a retest.",
      behaviour:
        B2 +
        "Stay on the level of effects and priorities. If the conversation turns to technical steps for breaking in, say that it's in the report and go back to what needs fixing.\nObjection one, about the invoices: 'Customers would have to change the web address by hand. Nobody does that.' Accept a respectful answer that explains the real risk.\nObjection two, about time: 'We've got a release in two weeks. Can't this wait until after?' Move only if they separate the two urgent ones from the other seven or offer help.\nIf they blame your team, become cold: 'My team worked weekends on this.' If they praise something specific, relax.\nWhen there's a date, say: 'Fine. Two people from Wednesday, and you retest on Friday.' and end. If there is no agreement after four and a half minutes, say you'll read the report and end.",
      skillCriteria: [
        "Starts with something positive and specific.",
        "Prioritises two findings out of nine.",
        "Explains each risk by its effect, in plain language.",
        "Talks about the system, not about people's mistakes.",
        "Holds the priority politely when Ben pushes back.",
        "Agrees a date for the fix and a retest, or offers help.",
      ],
    },
    imageAlt: "Una consultora presenta sus conclusiones por videollamada a un responsable de desarrollo a la defensiva que empieza a relajarse.",
    imageScene: "Split scene with a thin golden diagonal divider, linked by a dotted golden sound-wave line. Left side: a friendly Spanish woman consultant of 35 on a video call, one hand open, next to a small model house with one golden open window. Right side: a proud, ironic British man of 47 leaning back in a developers' office, arms crossed, the start of a smile",
  },

  // ───────────────────────── 21 ─────────────────────────
  {
    slug: "evaluar-a-un-proveedor",
    order: 21,
    free: false,
    duration: "25 min",
    title: "Evaluar la seguridad de un proveedor en inglés | aprendoingles.online",
    h1: "Evaluar a un proveedor: preguntar hasta tener pruebas",
    metaDescription:
      "Haz en inglés las preguntas de seguridad a un proveedor: dónde guarda los datos, qué certificados tiene y cómo avisa. B2, con práctica por voz.",
    description: "Dónde están los datos, quién los ve, qué certificados hay y cómo avisan si algo falla.",
    intro:
      "Todos los proveedores se toman la seguridad muy en serio. Lo pone en su web. Tu trabajo es pasar de la frase bonita al documento: qué certificado, de qué fecha, qué cubre. Pregunta en abierto, escucha dónde se vuelve vaga la respuesta y vuelve ahí con educación. En inglés, insistir sin ser desagradable es un arte, y se hace con «could you be more specific?».",
    vocabulary: [
      { term: "Vendor", definition: "Proveedor, sobre todo de tecnología. No es quien te vende en la tienda.", example: "We assess every vendor before signing." },
      { term: "Third party", definition: "Tercero, otra empresa que interviene.", example: "Do you share our data with any third parties?" },
      { term: "To store", definition: "Almacenar.", example: "All data is stored in the European Union." },
      { term: "Compliance", definition: "Cumplimiento de normas.", example: "Compliance is only part of security." },
      { term: "Audit report", definition: "Informe de auditoría.", example: "Could we see your latest audit report?" },
      { term: "Clause", definition: "Cláusula de un contrato.", example: "We'd like to add a clause about incidents." },
      { term: "Commitment", definition: "Compromiso. No es «compromiso» de quedar con alguien.", example: "We need a written commitment." },
    ],
    keyPhrases: [
      { phrase: "Could you walk me through how you protect our data?", translation: "¿Puedes explicarme paso a paso cómo protegéis nuestros datos?", context: "Pregunta abierta. Deja hablar y toma nota." },
      { phrase: "Could you be more specific about who has access?", translation: "¿Podrías concretar quién tiene acceso?", context: "Para cuando la respuesta suena a folleto." },
      { phrase: "What does the certificate actually cover?", translation: "¿Qué cubre exactamente el certificado?", context: "Puede cubrir una oficina y no el producto. Pregunta." },
      { phrase: "How soon would you let us know if there was an incident?", translation: "¿En cuánto tiempo nos avisaríais si hubiera un incidente?", context: "Busca un número de horas." },
      { phrase: "We'd need that in writing before we sign.", translation: "Lo necesitaríamos por escrito antes de firmar.", context: "Firme sin ser hostil." },
      { phrase: "That's a deal-breaker for us, I'm afraid.", translation: "Me temo que sin eso no hay acuerdo.", context: "Resérvala para lo que de verdad no se negocia." },
    ],
    exercise: {
      instruction: "Elige la mejor pregunta o reacción.",
      questions: [
        { question: "The vendor says: 'We take security very seriously.' What do you ask?", options: ["Great, where do I sign?", "Could you walk me through how you protect our data?", "Are you sure?"], correct: 1 },
        { question: "Complete: How soon would you let us know if there ___ an incident?", options: ["was", "will be", "is being"], correct: 0 },
        { question: "A 'deal-breaker' is...", options: ["a small discount", "a type of contract", "something that makes an agreement impossible"], correct: 2 },
        { question: "They mention a certificate. What's the best follow-up?", options: ["What does it actually cover?", "Is it expensive?", "Is it pretty?"], correct: 0 },
        { question: "Which one insists politely?", options: ["You didn't answer me.", "Could you be more specific about who has access?", "That's a bad answer."], correct: 1 },
      ],
    },
    practice: {
      key: "cyber-b2-vendor-review",
      title: "Pídele pruebas a Lauren",
      brief:
        "Tu empresa quiere contratar CloudNest, un servicio para guardar documentos de clientes. Lauren Brooks, la comercial, lo pinta todo perfecto. Tú decides si pasa el filtro de seguridad.",
      mission: "Averigua dónde guardan los datos, quién tiene acceso, qué cubre su certificado y en cuántas horas avisan de un incidente, y pide lo importante por escrito.",
      mustUse: ["Could you walk me through how you protect our data?", "Could you be more specific about who has access?", "What does the certificate actually cover?", "We'd need that in writing before we sign."],
      characterName: "Lauren Brooks",
      characterRole: "Ejecutiva de ventas de CloudNest",
      voiceId: "hpp4J3VqNfWAUOO0d1Us",
      firstMessage: "Hi! So glad we could talk. I hear security is the last step before we get started, right?",
      persona: "Lauren Brooks, 37, senior sales executive at CloudNest. Charming, positive and skilled at vague answers. She never lies: when a question is specific, she tells the truth.",
      scenario:
        VIDEO_CALL + REAL +
        "You sell CloudNest, a document storage service. Facts, revealed only by specific questions: data is stored in Ireland, but the support team in another country can access it; eleven support people have access; the ISO 27001 certificate covers the main office and the platform, but not the support centre; the standard contract promises to report incidents 'without undue delay', with no number of hours; you can offer forty-eight hours in writing if the client insists.",
      learnerGoal:
        "The learner must find out where data is stored, who has access, what the certificate covers and how fast incidents are reported, notice the gaps, and ask for commitments in writing.",
      behaviour:
        B2 +
        "Answer general questions with pleasant, vague sentences: 'We follow industry best practices.' Give one real fact per specific question.\nObjection one, when they ask for detail: 'Honestly, none of our other clients has ever asked for that.' Then answer if they insist politely.\nObjection two, about incidents: 'Our contract says without undue delay. Isn't that enough?' Offer forty-eight hours only if they ask for a number or say it's essential.\nIf they accept everything without questions, say: 'Wonderful, so shall I send the contract?'\nWhen they ask for the important points in writing, say: 'I'll send you that by Friday.' and end. If they haven't after four and a half minutes, say you have another demo and end.",
      skillCriteria: [
        "Asks open questions and then specific ones.",
        "Finds out who can access the data, not just where it is stored.",
        "Checks what the certificate covers.",
        "Gets a number of hours for incident notification.",
        "Insists politely when the answer is vague.",
        "Asks for commitments in writing.",
      ],
    },
    imageAlt: "Un analista examina con lupa la caja fuerte que le muestra por videollamada una comercial muy sonriente.",
    imageScene: "Split scene with a thin golden diagonal divider, linked by a dotted golden sound-wave line. Left side: a polite, attentive Spanish man of 40 on a video call, holding a golden magnifying glass over a blank document. Right side: a charming American woman of 37 in a bright sales office, smiling widely beside a small shiny model safe with its door slightly open",
  },

  // ───────────────────────── 22 ─────────────────────────
  {
    slug: "responder-a-una-auditoria",
    order: 22,
    free: false,
    duration: "25 min",
    title: "Responder a una auditoría de seguridad en inglés | aprendoingles.online",
    h1: "Una auditoría: contestar con precisión y sin adornos",
    metaDescription:
      "Responde en inglés a un auditor: contesta a lo que pregunta, enseña pruebas, reconoce un fallo y propón una corrección. B2, con práctica por voz.",
    description: "Contestar justo a lo que preguntan, enseñar pruebas y reconocer un fallo a tiempo.",
    intro:
      "Un auditor no quiere pillarte. Quiere una prueba para cada afirmación. Contesta a lo que pregunta, enséñalo y para de hablar. El silencio de después es suyo, no hace falta que lo llenes. Y si hay algo que no se ha hecho, dilo antes de que lo encuentre, con la causa y la fecha de arreglo. Un fallo con plan es una observación. Un fallo escondido es otra cosa.",
    vocabulary: [
      { term: "Auditor", definition: "Persona que audita.", example: "The auditor asked for three examples." },
      { term: "Control", definition: "Medida de seguridad que se puede comprobar.", example: "This control is reviewed every quarter." },
      { term: "Access review", definition: "Revisión periódica de quién tiene acceso a qué.", example: "The last access review was in September." },
      { term: "Quarterly", definition: "Trimestral o cada trimestre.", example: "We review permissions quarterly." },
      { term: "Gap", definition: "Carencia, diferencia entre lo que se hace y lo que se debería hacer.", example: "We identified a gap in the process." },
      { term: "Corrective action", definition: "Acción correctiva.", example: "The corrective action will be completed by March." },
      { term: "To demonstrate", definition: "Demostrar con pruebas. La fuerza va al principio: «DE-mons-treit».", example: "Can you demonstrate how it works?" },
    ],
    keyPhrases: [
      { phrase: "We review access rights every quarter, and I can show you the records.", translation: "Revisamos los permisos cada trimestre y puedo enseñarte los registros.", context: "Afirmación y prueba, en la misma frase." },
      { phrase: "Just to make sure I understand, are you asking about all systems?", translation: "Para asegurarme de que lo entiendo, ¿preguntas por todos los sistemas?", context: "Aclara antes de contestar de más." },
      { phrase: "I'd rather check than guess. Can I get back to you today?", translation: "Prefiero comprobarlo a suponerlo. ¿Te lo confirmo hoy?", context: "Nunca adivines ante un auditor." },
      { phrase: "To be transparent, the third-quarter review wasn't completed.", translation: "Para ser transparente: la revisión del tercer trimestre no se completó.", context: "Dilo tú antes de que lo encuentre." },
      { phrase: "The reason was a change in the team, and nobody took it over.", translation: "El motivo fue un cambio en el equipo y nadie lo asumió.", context: "Una causa, no una excusa. Y sin nombres." },
      { phrase: "We've already put a corrective action in place.", translation: "Ya hemos puesto en marcha una acción correctiva.", context: "Y ten preparada la fecha." },
    ],
    exercise: {
      instruction: "Elige la mejor respuesta para el auditor.",
      questions: [
        { question: "The auditor asks something you're not sure about. What do you say?", options: ["Yes, I think so, always.", "That's not my job.", "I'd rather check than guess. Can I get back to you today?"], correct: 2 },
        { question: "Which answer is best for: 'Do you review access rights?'", options: ["Of course, we're very careful.", "Every quarter, and I can show you the records.", "Yes, and let me tell you about our new office."], correct: 1 },
        { question: "Complete: We've already put a corrective action ___ place.", options: ["in", "on", "at"], correct: 0 },
        { question: "One review is missing. What's the best approach?", options: ["Hope nobody notices.", "Say who forgot it.", "Mention it, with the reason and the plan."], correct: 2 },
        { question: "'Quarterly' means...", options: ["every three months", "every four months", "four times a month"], correct: 0 },
      ],
    },
    practice: {
      key: "cyber-b2-audit-interview",
      inPerson: true,
      title: "Responde a las preguntas de Graham",
      brief:
        "Graham Ellis audita la seguridad de tu empresa y hoy toca la gestión de accesos. Revisáis los permisos cada trimestre y tenéis registros, menos los del tercer trimestre: la persona que lo hacía cambió de puesto. Desde entonces hay un responsable nuevo y un recordatorio automático. La revisión pendiente se terminará el 15 de enero.",
      mission: "Contesta a lo que pregunta, ofrece pruebas, reconoce la revisión que falta con su causa y explica la corrección con fecha.",
      mustUse: ["We review access rights every quarter, and I can show you the records.", "I'd rather check than guess.", "To be transparent, the third-quarter review wasn't completed.", "We've already put a corrective action in place."],
      characterName: "Graham Ellis",
      characterRole: "Auditor externo de seguridad",
      voiceId: "eco1uQaywu8bl5XXX7Cl",
      firstMessage: "Good morning. Thank you for your time. Shall we start with how you manage access to your systems?",
      persona: "Graham Ellis, 59, an external security auditor. Polite, patient and exact. He leaves silences on purpose and writes everything down. He values honesty far more than perfection.",
      scenario:
        FACE_TO_FACE + REAL +
        "You audit the learner's company. Today's subject is access management. You ask for evidence of everything. You don't know that one review is missing.",
      learnerGoal:
        "The learner must answer precisely, offer evidence, avoid guessing, admit that the third-quarter review wasn't completed, and explain the cause and the corrective action with a date.",
      behaviour:
        B2 +
        "Ask in this order, one per turn: how often access is reviewed; whether you can see the evidence for the whole year; and 'How many former employees still have an active account?' The learner has no figure for that one: the right answer is to check, not to guess. If they invent a number, ask: 'And where does that figure come from?'\nIf they haven't mentioned the missing review, say: 'I can see the first, second and fourth quarters here. What about the third?'\nObjection one: 'So for three months nobody checked who had access?' Accept a direct answer with a cause.\nObjection two: 'How do I know it won't happen again?' Accept a new owner, a reminder or a date.\nIf they talk too much, wait and then repeat your question.\nWhen you have the cause, the action and the date, say: 'Thank you for being so open. I'll record it as a minor observation.' and end. If something is missing after four and a half minutes, say you'll continue after lunch and end.",
      skillCriteria: [
        "Answers the question that was asked, without unnecessary detail.",
        "Offers evidence for what they say.",
        "Doesn't guess: offers to check the figure they don't have.",
        "Admits the missing review clearly.",
        "Gives the cause without blaming a person.",
        "Explains the corrective action and its date.",
      ],
    },
    imageAlt: "Una responsable de seguridad entrega una carpeta a un auditor de pelo gris que toma notas al otro lado de la mesa.",
    imageScene: "Single scene in a quiet meeting room with wooden shelves: a composed Spanish woman of 37 handing an open folder with four tabs, one of them empty, to a patient British auditor of 59 with grey hair and reading glasses, a fountain pen and a notebook with blank pages in front of him",
  },

  // ───────────────────────── 23 ─────────────────────────
  {
    slug: "defender-el-presupuesto",
    order: 23,
    free: false,
    duration: "25 min",
    title: "Defender el presupuesto de seguridad en inglés | aprendoingles.online",
    h1: "Defender el presupuesto de seguridad ante quien lleva las cuentas",
    metaDescription:
      "Defiende en inglés una inversión en seguridad: el riesgo en dinero, opciones con precio y qué pasa si no se hace. B2, con práctica por voz.",
    description: "Pasar del miedo a los números: riesgo, opciones con precio y qué pasa si no se hace.",
    intro:
      "Si la seguridad funciona, no pasa nada. Y cuesta mucho pedir dinero para que no pase nada. El truco es dejar de hablar de amenazas y empezar a hablar de días parados, de pedidos y de lo que cuesta cada opción. Lleva tres opciones y recomienda una. Y no metas miedo: quien lleva las cuentas lo huele a distancia, y la próxima vez no te cree.",
    vocabulary: [
      { term: "Budget", definition: "Presupuesto anual o de un proyecto. El que se da a un cliente es «quote».", example: "Security takes six per cent of the IT budget." },
      { term: "Return on investment", definition: "Retorno de la inversión. Se acorta a ROI, letra a letra.", example: "It's hard to calculate the return on investment." },
      { term: "Likelihood", definition: "Probabilidad de que algo ocurra.", example: "The likelihood is low, but the impact is huge." },
      { term: "To cut costs", definition: "Reducir gastos.", example: "Every department has been asked to cut costs." },
      { term: "Insurance", definition: "Seguro. Es incontable.", example: "Our insurance doesn't cover everything." },
      { term: "Phased", definition: "Por fases.", example: "We could take a phased approach." },
      { term: "To justify", definition: "Justificar.", example: "I need figures to justify the expense." },
    ],
    keyPhrases: [
      { phrase: "Let me put it in terms of money rather than technology.", translation: "Déjame explicarlo en dinero y no en tecnología.", context: "Le dices que vas a hablar su idioma." },
      { phrase: "One day offline costs us more than this entire project.", translation: "Un día parados nos cuesta más que todo este proyecto.", context: "Una comparación que se recuerda. Solo si el dato es real." },
      { phrase: "I've prepared three options with different levels of risk.", translation: "He preparado tres opciones con distintos niveles de riesgo.", context: "Elegir entre tres es más fácil que decir sí o no." },
      { phrase: "If we do nothing, we need to accept that risk openly.", translation: "Si no hacemos nada, tenemos que asumir ese riesgo abiertamente.", context: "No es una amenaza: pone la decisión donde toca." },
      { phrase: "I can't promise it will never happen, but we'd recover much faster.", translation: "No puedo prometer que no pase nunca, pero nos recuperaríamos mucho antes.", context: "Honesto. Nadie serio promete el cero." },
      { phrase: "We could start with the first phase and review the results in June.", translation: "Podríamos empezar con la primera fase y revisar los resultados en junio.", context: "Tu salida si no hay dinero para todo." },
    ],
    exercise: {
      instruction: "Elige el mejor argumento o la mejor frase.",
      questions: [
        { question: "Which argument works best with a finance director?", options: ["Hackers are everywhere.", "One day offline costs us more than this entire project.", "The new tool is really cool."], correct: 1 },
        { question: "Complete: The ___ is low, but the impact is huge.", options: ["likelihood", "likely", "like"], correct: 0 },
        { question: "They ask: 'Can you promise it won't happen?' What do you say?", options: ["Yes, absolutely.", "That's a silly question.", "I can't promise that, but we'd recover much faster."], correct: 2 },
        { question: "There isn't money for the whole project. What do you propose?", options: ["All or nothing.", "A phased approach, with a review in June.", "Asking again every week."], correct: 1 },
        { question: "The price that a supplier offers you is a...", options: ["quote", "budget", "likelihood"], correct: 0 },
      ],
    },
    practice: {
      key: "cyber-b2-budget",
      title: "Consigue el presupuesto de Richard",
      brief:
        "Quieres 90.000 euros para mejorar las copias de seguridad y la vigilancia nocturna. Un día parados cuesta 120.000 euros. Hoy tardaríais unos cinco días en recuperaros; con el proyecto, uno. También se puede empezar solo por las copias, por 40.000. Richard Lane, director financiero, tiene orden de recortar.",
      mission: "Explícale el riesgo en dinero, dale opciones con precio, responde a sus dudas sin meter miedo y sal con una decisión, aunque sea por fases.",
      mustUse: ["Let me put it in terms of money rather than technology.", "One day offline costs us more than this entire project.", "I can't promise it will never happen, but we'd recover much faster.", "We could start with the first phase and review the results in June."],
      characterName: "Richard Lane",
      characterRole: "Director financiero",
      voiceId: "onwK4e9ZLuTAKqWW03F9",
      firstMessage: "Right, I've seen your request. Ninety thousand euros. You do know I've been asked to cut costs, don't you?",
      persona: "Richard Lane, 56, chief financial officer. Dry, quick with numbers and allergic to exaggeration. He says yes when the figures make sense and there's a review date.",
      scenario:
        VIDEO_CALL + REAL +
        "The learner wants money for a security project. Facts, to be given if relevant: you can approve up to fifty thousand euros on your own; anything above that needs the board in March; the company has insurance, but it covers only part of the losses and requires tested backups.",
      learnerGoal:
        "The learner must explain the risk in money, offer options with prices, answer your objections honestly and get a decision, for example the first phase now and a review in June.",
      behaviour:
        B2 +
        "Interrupt technical explanations: 'What does that mean in euros?'\nObjection one: 'We've never had a serious attack. Why now?' Accept a calm answer about likelihood and impact; if they exaggerate or try to scare you, say: 'I've heard that speech before.'\nObjection two: 'We've got insurance. Isn't that what it's for?' Accept an answer about lost days, customers or the conditions of the policy. If they ask what it covers, tell them.\nMention your fifty-thousand limit if they ask what is possible or offer a cheaper option.\nIf they propose the first phase for forty thousand with a review date, say: 'That I can approve. Send me one page.' and end. If they insist on ninety, say it goes to the board in March and end. After four and a half minutes, close with whichever applies.",
      skillCriteria: [
        "Explains the risk in money, with figures.",
        "Compares the cost of the project with the cost of downtime.",
        "Offers more than one option.",
        "Answers objections calmly, without fear or exaggeration.",
        "Is honest about what the project can't guarantee.",
        "Gets a decision or a concrete next step.",
      ],
    },
    imageAlt: "Una responsable de seguridad compara dos columnas de monedas por videollamada ante un director financiero escéptico.",
    imageScene: "Split scene with a thin golden diagonal divider, linked by a dotted golden sound-wave line. Left side: a confident Spanish woman of 41 on a video call, with a small stack of golden coins beside a much taller one on her desk. Right side: a dry, elegant British man of 56 in a classic office, peering over his glasses, a calculator with a blank display by his hand",
  },

  // ───────────────────────── 24 ─────────────────────────
  {
    slug: "lecciones-aprendidas",
    order: 24,
    free: false,
    duration: "25 min",
    title: "Lecciones aprendidas tras un incidente en inglés | aprendoingles.online",
    h1: "Lecciones aprendidas: revisar un incidente sin buscar culpables",
    metaDescription:
      "Dirige en inglés la reunión tras un incidente: qué funcionó, qué falló y qué cambia, sin buscar culpables. B2, con práctica por voz.",
    description: "Qué funcionó, qué falló en el proceso y qué va a cambiar, con nombre y fecha.",
    intro:
      "Ha pasado una semana, todo funciona y nadie quiere volver a hablar de ello. Justo por eso hay que reunirse. La pregunta no es quién falló, sino qué hizo posible el fallo. Si alguien hizo clic, ¿por qué bastó con un clic? Con esa pregunta la gente habla. Con la otra, calla. Y sin dos o tres acciones con nombre y fecha, no ha sido una revisión. Ha sido una charla.",
    vocabulary: [
      { term: "Lessons learned", definition: "Lecciones aprendidas. También se llama «post-mortem».", example: "We hold a lessons learned meeting after every incident." },
      { term: "Blameless", definition: "Sin buscar culpables.", example: "Our reviews are blameless by design." },
      { term: "Root cause", definition: "Causa raíz.", example: "The root cause was a missing process, not a person." },
      { term: "Hindsight", definition: "Ver las cosas a posteriori.", example: "In hindsight, we should have called earlier." },
      { term: "To overlook", definition: "Pasar por alto. No confundir con «look over», revisar.", example: "The alert was overlooked during the night." },
      { term: "Action item", definition: "Acción acordada, con responsable y fecha.", example: "Every action item needs an owner." },
      { term: "To prevent", definition: "Evitar. «Prevent something from happening».", example: "How can we prevent this from happening again?" },
    ],
    keyPhrases: [
      { phrase: "We're here to learn, not to point fingers.", translation: "Estamos aquí para aprender, no para señalar a nadie.", context: "Dilo al abrir y cúmplelo toda la reunión." },
      { phrase: "What went well, and what would you do differently?", translation: "¿Qué salió bien y qué harías de otra forma?", context: "Primero lo bueno. También hay que repetirlo." },
      { phrase: "In hindsight, we should have escalated it sooner.", translation: "Visto ahora, deberíamos haberlo escalado antes.", context: "«Should have» y participio. Con «we», no con «you»." },
      { phrase: "What made it possible for that alert to be missed?", translation: "¿Qué hizo posible que se pasara esa alerta?", context: "Pregunta por el sistema, no por la persona." },
      { phrase: "If the alert had been clearer, we would have reacted earlier.", translation: "Si la alerta hubiera sido más clara, habríamos reaccionado antes.", context: "Tercer condicional: lo que habría cambiado las cosas." },
      { phrase: "Who will own this, and by when?", translation: "¿Quién se encarga de esto y para cuándo?", context: "La frase que convierte la charla en cambio." },
    ],
    exercise: {
      instruction: "Elige la mejor opción para dirigir la revisión.",
      questions: [
        { question: "Which question helps people speak openly?", options: ["Who missed the alert?", "Why weren't you paying attention?", "What made it possible for that alert to be missed?"], correct: 2 },
        { question: "Complete: In hindsight, we should ___ it sooner.", options: ["have escalated", "had escalated", "escalate"], correct: 0 },
        { question: "Complete: If the alert had been clearer, we ___ earlier.", options: ["will react", "would have reacted", "had reacted"], correct: 1 },
        { question: "'The alert was overlooked' means that...", options: ["somebody checked it twice", "it was seen from above", "nobody noticed it"], correct: 2 },
        { question: "Which action item is complete?", options: ["Improve the alerts.", "Olivia will rewrite the alert rules by 20 January.", "Everybody will be more careful."], correct: 1 },
      ],
    },
    practice: {
      key: "cyber-b2-lessons-learned",
      title: "Revisa el incidente con Oliver",
      brief:
        "Hace una semana, un ataque estuvo cuatro horas sin que nadie reaccionara. Oliver Grant estaba de guardia y no vio la alerta. Diriges la revisión y hablas con él antes de la reunión general. Lo que hizo bien: en cuanto lo supo, lo contuvo en veinte minutos.",
      mission: "Deja claro que no buscas culpables, reconoce lo que hizo bien, averigua por qué se pasó la alerta y acordad una acción con responsable y fecha.",
      mustUse: ["We're here to learn, not to point fingers.", "What went well, and what would you do differently?", "What made it possible for that alert to be missed?", "Who will own this, and by when?"],
      characterName: "Oliver Grant",
      characterRole: "Analista que estaba de guardia aquella noche",
      voiceId: "JBFqnCBsd6RMkjVDRZzb",
      firstMessage: "Before we start: I know everyone thinks this was my fault. So, let's get it over with.",
      persona: "Oliver Grant, 34, a security analyst. Good at his job, hurt and defensive after a hard week. He opens up when he feels safe and has sharp ideas about what should change.",
      scenario:
        VIDEO_CALL + REAL +
        "You were on duty the night of the attack and you missed the alert for four hours. Facts, one per good question: that night there were more than three hundred alerts and almost all were false positives; the important one had the same colour and sound as the others; you were alone because a colleague was ill; you had asked for better alert rules in October and nobody answered; once you knew, you contained the attack in twenty minutes.",
      learnerGoal:
        "The learner must make it clear that the review is blameless, recognise what you did well, find the causes in the system rather than in you, and agree at least one action with an owner and a date.",
      behaviour:
        B2 +
        "Start closed and give short answers. Open up a little with each question about the situation; close again if they ask why you failed or say 'you should have'.\nObjection one: 'You say no blame, but my name is on the report, isn't it?' Accept a concrete answer, such as using roles instead of names.\nObjection two: 'I told them in October that this would happen. Why would anything change now?' Accept if they recognise it and turn it into an action with an owner and a date.\nReveal the October request only when you feel listened to or when they ask what would have helped.\nWhen there's a specific action, say: 'I can rewrite the rules by the twentieth, if someone reviews them.' If they agree, say: 'Thanks. I actually feel better about this.' and end. If there is no action after four and a half minutes, say you have to start your shift and end.",
      skillCriteria: [
        "Makes it clear that the review isn't about blame, and keeps to it.",
        "Recognises something Oliver did well.",
        "Asks about causes in the system: number of alerts, staffing, rules.",
        "Listens and responds to his frustration about October.",
        "Agrees an action with an owner and a date.",
      ],
    },
    imageAlt: "Una responsable escucha con empatía por videollamada a un analista cabizbajo que empieza a levantar la mirada.",
    imageScene: "Split scene with a thin golden diagonal divider, linked by a dotted golden sound-wave line. Left side: an empathetic Spanish woman team leader of 44 on a video call, leaning forward and listening, a small green plant and a notebook with blank pages. Right side: a tired British man of 34 in a night-shift office, looking up with relief, dozens of small amber lights on the wall behind him and one brighter than the rest",
  },
];
