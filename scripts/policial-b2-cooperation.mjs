/**
 * «Police English: International Cooperation» (B2, 8 lecciones), para policías
 * que trabajan con compañeros de otros países. Todo en inglés, también las
 * explicaciones: desde B2 es la regla del área (ingles-policial.md).
 * Criterios de nivel (B2): 7 palabras y 6 frases por lección, frases clave de
 * 20 palabras como máximo, y un personaje que habla con naturalidad y pone dos
 * objeciones.
 *
 * Un solo caso inventado recorre el curso: «Operation Furrow», robos de GPS de
 * tractores en España y Bélgica. Personas, unidades, empresas y cifras son
 * ficticias. El caso no sigue a nadie por su origen: solo se dan cargos y hechos.
 *
 * PENDIENTE: revisión de un agente con experiencia internacional y buen inglés,
 * y de una persona nativa. La lección enseña inglés, no derecho.
 *
 * Fuentes (consultadas el 31-12-2026):
 * - Directiva (UE) 2023/977, intercambio de información. Contenido de la petición
 *   y urgencia (art. 4), plazos de 8 horas, 3 días naturales y 7 días naturales y
 *   excepción por autorización judicial (art. 5), aclaraciones que suspenden el
 *   plazo (art. 6.3), uso como prueba solo con consentimiento (art. 1.4),
 *   información de otro Estado (art. 3.d), SIENA por defecto (art. 13) e inglés
 *   entre los idiomas (art. 11). Irlanda participa (considerando 41).
 *   https://eur-lex.europa.eu/eli/dir/2023/977/oj/eng
 * - Directiva 2014/41/UE, orden europea de investigación. Acuse en una semana
 *   (art. 16.1), 30 días para decidir y 90 para ejecutar, con prórrogas y fechas
 *   concretas (art. 12), medida menos invasiva (art. 10.3), presencia de agentes
 *   sin poderes propios (art. 9.4 y 9.5), comunicación oficial entre autoridades
 *   (art. 7.2). No vincula a Irlanda ni a Dinamarca (considerandos 44 y 45).
 *   https://eur-lex.europa.eu/eli/dir/2014/41/oj/eng
 *   Hay una propuesta de refundición, COM(2026) 313, en negociación: revisar.
 *   https://data.consilium.europa.eu/doc/document/ST-14969-2026-INIT/en/pdf
 * - Nota conjunta de Eurojust y la Red Judicial Europea sobre la OEI (2019),
 *   https://eurojust.europa.eu/sites/default/files/2019-07/2019-06-Joint_Note_EJ-EJN_practical_application_EIO.pdf
 * - Equipos conjuntos de investigación: Decisión Marco 2002/465/JAI (art. 1:
 *   fin concreto, tiempo limitado, dirección y ley del Estado donde se actúa),
 *   https://eur-lex.europa.eu/eli/dec_framw/2002/465/oj/eng
 *   Guía práctica y acuerdo modelo (prueba anterior al equipo, punto 10; medios
 *   de comunicación, punto 15; evaluación, punto 16),
 *   https://www.eurojust.europa.eu/sites/default/files/assets/joint_investigation_teams_practical_guide_2021_en.pdf
 *   Financiación: se solicita, no está garantizada y se paga después,
 *   https://www.eurojust.europa.eu/judicial-cooperation/instruments/joint-investigation-teams/jits-funding/jits-funding-faq
 * - Centros de coordinación en días de acción conjunta: Eurojust,
 *   https://www.eurojust.europa.eu/judicial-cooperation/tasks-and-tools/coordination-centres
 * - Códigos de tratamiento H0 a H3 en SIENA: Consejo de la UE, doc. 6243/1/18
 *   REV 1, p. 7, https://data.consilium.europa.eu/doc/document/ST-6243-2018-REV-1/en/pdf
 *   Es de 2018 y no hemos encontrado una versión pública posterior: confirmar.
 *   Las restricciones de quien aporta la información: Reglamento (UE) 2016/794, art. 19.
 */
export const COURSE_REF = "course-police-english-international-cooperation";
export const ID_PREFIX = "lesson-police-cooperation";
export const SECTION = "Sharing information";
const JOINT_CASE = "Working a joint case";

const B2 =
  "LANGUAGE LEVEL: the learner has upper-intermediate (B2) English. Speak naturally at a normal pace, two or three sentences per turn, 40 words at most. Ask one thing at a time. Common professional expressions are fine; avoid slang and obscure idioms. If they ask, rephrase. ";
const VIDEO_CALL = "This is a secure video call for work, with only the two of you. ";
const PHONE = "This is a phone call for work. ";
const FACE_TO_FACE =
  "This is a FACE-TO-FACE conversation in a meeting room, not a phone call: never mention being on a call or hanging up. ";
const REAL =
  "You are a real person at work: never mention AI, role-play or characters, and never correct the learner's English. The learner is a Spanish police officer. Don't invent laws, time limits or procedures: if something isn't in these notes, say you'd have to check. Never discuss covert methods. ";

export const lessons = [
  // ───────────────────────── 1 ─────────────────────────
  {
    slug: "first-call-liaison-officer",
    order: 1,
    section: SECTION,
    free: true,
    duration: "25 min",
    title: "First call with a liaison officer | aprendoingles.online",
    h1: "First call with a liaison officer",
    metaDescription:
      "Make a clear first call to a foreign liaison officer: who you are, the case in a minute, what you need and by when. B2 English with voice practice.",
    description: "Say who you are, sum up the case in a minute and ask for the right contact.",
    intro:
      "A liaison officer is the person who knows who to call, so everybody calls them. You have about a minute to be useful. Say who you are, give the short version of the case and ask for one thing. Don't start with 'It's very urgent' unless it is: they hear that before breakfast. And remember what this call is for. It opens the door. The formal request still has to go through the proper channel, and saying so at the start makes you sound like someone worth helping.",
    vocabulary: [
      { term: "Liaison officer", definition: "An officer who works abroad, or with foreign partners, and connects the two police forces. Say 'lee-AY-zon'.", example: "The liaison officer knows both systems and both languages." },
      { term: "Counterpart", definition: "The person who does the same job as you in another organisation or country.", example: "I spoke to my counterpart in Lisbon this morning." },
      { term: "To be posted to", definition: "To be sent to work in another place for some time. You're posted to a country and based in a city.", example: "She was posted to Spain two years ago." },
      { term: "Heads-up", definition: "An informal early warning, so that something doesn't come as a surprise.", example: "Thanks for the heads-up. I'll look out for your message." },
      { term: "To look into", definition: "To try to find out the facts about something. Always 'into', and then a noun or an -ing form.", example: "We're looking into a series of thefts from farms." },
      { term: "To put someone in touch with", definition: "To connect two people so that they can talk to each other.", example: "He put me in touch with a colleague at the port." },
      { term: "Ongoing", definition: "Still happening, not finished. Don't use 'actual' for this: 'actual' means 'real'.", example: "I can't say much, because the investigation is ongoing." },
    ],
    keyPhrases: [
      { phrase: "I'm calling from the property crime unit in Badajoz. Is this a good moment?", translation: "I work on theft cases in Badajoz. Do you have time to talk?", context: "Unit, city and a polite question. Skip 'I am agent...', which sounds like a spy film." },
      { phrase: "Let me give you the short version, and you can stop me any time.", translation: "I'll keep the story brief. Interrupt me if you have a question.", context: "It promises a short story. Now you have to keep the promise." },
      { phrase: "The formal request will come through the usual channel. This is just a heads-up.", translation: "You'll get this officially as well. I only want you to know it's on its way.", context: "It shows that you aren't trying to skip the procedure." },
      { phrase: "It isn't urgent, but we'd need an answer by the end of the month.", translation: "There's no emergency. The latest useful date is the last day of the month.", context: "'By' means on that date or before. 'Until' would be wrong here." },
      { phrase: "Could you put me in touch with the right unit in Rotterdam?", translation: "Can you connect me with the team in Rotterdam that handles this?", context: "One small, clear request. It's easy to say yes to." },
      { phrase: "What should we include so that the request doesn't get stuck?", translation: "Which details do you need from us to avoid delays?", context: "Two minutes now can save you two weeks later." },
    ],
    exercise: {
      instruction: "Choose the best option for a first call.",
      questions: [
        { question: "Which opening is the most useful?", options: ["Hello, it's the police. I have a big problem.", "Good morning. I'm calling from the property crime unit in Badajoz. Is this a good moment?", "Good morning. I have a very interesting case, and I'll tell you everything from the beginning."], correct: 1 },
        { question: "Complete: We'd need an answer ___ the end of the month.", options: ["by", "until", "since"], correct: 0 },
        { question: "The liaison officer asks why you didn't use the official channel. What do you say?", options: ["The official channel is too slow, and I haven't got time for all those forms.", "I was told that you'd do it faster.", "The formal request is on its way. This is just a heads-up."], correct: 2 },
        { question: "'The investigation is ongoing' means that it...", options: ["is going well", "hasn't finished", "is about to start"], correct: 1 },
        { question: "Complete: We're looking ___ the thefts to find out who's behind them.", options: ["for", "after", "into"], correct: 2 },
      ],
    },
    practice: {
      key: "police-coop-first-call",
      title: "Make your first call to Marieke",
      brief:
        "On 12 January, a patrol near Badajoz stopped a van with six stolen GPS units from tractors. The driver was questioned and released. Inside the van there was one page of a rental contract for a storage unit near Rotterdam. You don't know which Dutch team deals with this, so you're calling Marieke de Graaf, the Dutch liaison officer in Madrid. You've never spoken to her. Your formal request will go out tomorrow.",
      mission: "Introduce yourself, sum up the case, explain that the formal request is coming, be honest about the deadline and get the right contact.",
      mustUse: ["Let me give you the short version, and you can stop me any time.", "The formal request will come through the usual channel.", "It isn't urgent, but we'd need an answer by the end of the month.", "Could you put me in touch with the right unit in Rotterdam?"],
      characterName: "Marieke de Graaf",
      characterRole: "Dutch liaison officer in Madrid",
      voiceId: "Xb7hH8MSUJpSbSDYk0k2",
      firstMessage: "Marieke de Graaf speaking. I've got a meeting in five minutes, so what can I do for you?",
      persona: "Marieke de Graaf, 46, a Dutch police officer posted to Spain as a liaison officer. Speaks fluent English. Quick, friendly and direct. She helps people who are clear about what they want, and gets impatient with long stories.",
      scenario:
        PHONE + REAL +
        "You've never spoken to the learner before, and you know nothing about the case. Facts, one per good question: the right team is the property crime team for the port area; your contact there is Pieter Smit; a good request needs the address of the storage unit, a summary of the facts and the reason why they think the Dutch police have the information. You can't search any database on the basis of a phone call.",
      learnerGoal:
        "The learner must introduce themselves, sum up the case in a few sentences (a van stopped near Badajoz, six stolen GPS units from tractors, a page of a rental contract for a storage unit near Rotterdam), say that a formal request is coming, give an honest deadline, get the right contact and ask what the request should include.",
      behaviour:
        B2 +
        "If they tell the story in order from the beginning, with every detail, interrupt: 'Sorry, what do you need from me?'\nObjection one, after the summary: 'Shouldn't this go through your single point of contact?' Accept if they say that the formal request is coming and this call is only a heads-up. If they ask you to check a name or an address now, say that you can't do that on the basis of a phone call.\nObjection two: 'Everyone tells me their case is a priority. How urgent is it, really?' Accept an honest answer with a date. If they say it's extremely urgent, ask: 'Is anyone in danger?'\nGive the team and Pieter Smit's name only when they ask who to talk to. Explain what to include only if they ask.\nWhen they have the contact and you know the deadline, say: 'Good. Copy me in, and I'll tell Pieter to expect it.' and end. If something is missing after four and a half minutes, say that your meeting is starting and end.",
      skillCriteria: [
        "Introduces themselves with unit and city, and checks that it's a good moment.",
        "Sums up the case in a few sentences, without unnecessary detail.",
        "Makes it clear that the formal request will go through the official channel.",
        "Is honest about how urgent it is and gives a date.",
        "Asks for the right unit or contact in Rotterdam.",
        "Asks what the request should include.",
      ],
      steps: [
        "Introduce yourself and check it's a good moment",
        "Sum up the case in a few sentences",
        "Explain that a formal request is coming",
        "Say how urgent it really is",
        "Ask for the right contact in Rotterdam",
        "Ask what the request should include",
      ],
      notes: [
        [["You", "Your name, property crime unit in Badajoz"], ["Then ask", "Is this a good moment?"]],
        [["When and where", "We stopped a van near Badajoz on 12 January"], ["Inside", "Six GPS units stolen from tractors"], ["The Dutch link", "A page of a rental contract, near Rotterdam"]],
        [["When", "We're sending the formal request tomorrow"], ["This call", "It's just a heads-up"]],
        [["The truth", "It isn't urgent, and nobody is in danger"], ["Deadline", "By the end of the month"]],
        [["Ask", "Who deals with this kind of case there?"], ["And the name", "Is there someone I can speak to directly?"]],
        [["Ask", "What should we include to avoid delays?"]],
      ],
      stance: [
        ["Your goal", "A name and a team in Rotterdam, not an answer today"],
        ["Avoid", "Asking her to check a name or an address over the phone"],
        ["You don't know", "Which Dutch team deals with it: that's why you're calling"],
      ],
    },
    imageAlt: "A Spanish officer with a notebook makes a first call to a Dutch liaison officer who is about to leave for a meeting.",
    imageScene: "Split scene with a thin golden diagonal divider, linked by a dotted golden sound-wave line. Left side: a Spanish man of 36 in plain clothes at a tidy desk, phone at his ear, a notebook with blank pages and a small tractor GPS unit with a dark screen in front of him. Right side: a friendly, brisk Dutch woman of 46 in a smart jacket standing in a bright office in Madrid, phone at her ear, a folder already under her arm. No uniforms, no badges",
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    slug: "following-up-information-request",
    order: 2,
    section: SECTION,
    free: false,
    duration: "25 min",
    title: "Following up a request for information | aprendoingles.online",
    h1: "Following up a request without sounding like a debt collector",
    metaDescription:
      "Chase a late answer politely, deal with a request for clarification and explain why it's now urgent. B2 police English with voice practice.",
    description: "Chase a late answer, clear up what was missing and explain why it's now urgent.",
    intro:
      "Nobody has answered, and you want to know why. Before you complain, check your own side: the reason is sometimes sitting in your inbox. Under Directive (EU) 2023/977, an ordinary request between national contact points should get an answer within seven calendar days. If it's urgent, that's eight hours when the information is directly accessible and three calendar days when it isn't. It can take longer if a judge has to authorise it. And if they ask you to clarify something, the clock stops until you do.",
    vocabulary: [
      { term: "To follow up on", definition: "To contact someone again about something that was started earlier. As a noun, it's 'a follow-up'.", example: "I'd like to follow up on our conversation last week." },
      { term: "To chase", definition: "To ask again for something that is late. Fine between colleagues, but not in a formal letter.", example: "Could you chase the lab? The results were due on Monday." },
      { term: "Outstanding", definition: "Not done or not answered yet. It can also mean 'excellent', so look at the context.", example: "We have two outstanding requests from last month." },
      { term: "Clarification", definition: "Extra information that makes something clear.", example: "They asked for clarification about the dates." },
      { term: "Time limit", definition: "The maximum time allowed for something.", example: "The time limit for an ordinary request is seven days." },
      { term: "In custody", definition: "Held by the police or in prison before a trial. No article: 'in custody', not 'in the custody'.", example: "He's been in custody since last night." },
      { term: "On hold", definition: "Stopped for the moment, until something happens.", example: "Your request is on hold until we hear from you." },
    ],
    keyPhrases: [
      { phrase: "I'm following up on the request we sent nine days ago.", translation: "I'm calling to ask about something we asked you for last week.", context: "A neutral opening. There's no 'you still haven't answered' in it." },
      { phrase: "I'm afraid your question never reached me. Let me answer it now.", translation: "I didn't see your message, sorry. Here's what you wanted to know.", context: "One short apology and straight to the answer. Don't blame your office." },
      { phrase: "We believe you hold this information because we found a roadside check form.", translation: "We have a paper from one of your patrols, so there should be a record.", context: "A request has to say why you think they have the information." },
      { phrase: "The situation has changed, so we'd like to mark it as urgent.", translation: "Something new has happened, and we now need this quickly.", context: "First the change, then the word 'urgent'. The reason comes next." },
      { phrase: "The judge decides on Friday whether he stays in custody.", translation: "On Friday, the court will either keep him locked up or let him go.", context: "A real reason with a date is better than ten 'as soon as possibles'." },
      { phrase: "What do you need from me so that you can send it today?", translation: "Tell me what's missing, and I'll do my part right now.", context: "It turns a complaint into a shared plan." },
    ],
    exercise: {
      instruction: "Choose the best way to follow up.",
      questions: [
        { question: "Which opening is polite and clear?", options: ["I'm following up on the request we sent nine days ago.", "Why haven't you answered us?", "I send you a request, do you remember?"], correct: 0 },
        { question: "They say: 'Your request is on hold.' What does that mean?", options: ["They've refused it.", "They're working on it.", "It's stopped for the moment."], correct: 2 },
        { question: "Complete: He's been ___ since last night.", options: ["in the custody", "in custody", "on custody"], correct: 1 },
        { question: "Which reason shows that a request is really urgent?", options: ["My boss is very interested in this case and asks me about it every day.", "We've been waiting for nine days.", "The judge decides on Friday whether he stays in custody."], correct: 2 },
        { question: "Your partner asked for clarification, and you missed it. What's the best reply?", options: ["I'm afraid it never reached me. Let me answer it now.", "It isn't my fault. Our system is terrible, and nobody ever tells me anything.", "Your question wasn't necessary."], correct: 0 },
      ],
    },
    practice: {
      key: "police-coop-follow-up",
      title: "Find out from Fergal why you have no answer",
      brief:
        "Nine days ago, your national contact point asked Ireland who was driving a van when it was checked near Cork on 14 November. You've had no answer. Your reason for asking: a form from that check was inside the van. Last night you arrested the man who was driving the same van in Spain in January. He says he had never driven it before that month. It's Wednesday, and on Friday a judge decides whether he stays in custody. You're calling Fergal Nolan at the Irish contact point.",
      mission: "Follow up politely, find out what's blocking the request, give the missing information, explain why it's now urgent and agree when you'll have the answer.",
      mustUse: ["I'm following up on the request we sent nine days ago.", "We believe you hold this information because we found a roadside check form.", "The situation has changed, so we'd like to mark it as urgent.", "What do you need from me so that you can send it today?"],
      characterName: "Fergal Nolan",
      characterRole: "Duty supervisor at the Irish single point of contact",
      voiceId: "kU1Fu9pyfEvPnMpoV67R",
      firstMessage: "Fergal Nolan here, on the international desk. How can I help you?",
      persona: "Fergal Nolan, 57, an Irish police supervisor in Dublin with thirty years of service. Warm, patient and careful with procedure. He won't cut corners, but he moves fast when someone gives him a good reason.",
      scenario:
        PHONE + REAL +
        "The learner's request arrived nine days ago. It asked who was driving a van when it was checked near Cork on 14 November. Two days later, you sent back a question: why do they think Ireland has that information? Nobody replied, so the request is on hold and the time limit has stopped. The answer is in your own database, so it's quick to find, but you haven't looked it up yet. An urgent request for information you can access directly has an eight-hour limit from the moment you receive it.",
      learnerGoal:
        "The learner must follow up politely, find out that the request is on hold because a question wasn't answered, give the missing reason (a roadside check form from Cork was found in the van), explain why it's urgent now (a man in custody and a judge's decision on Friday), and agree what to send and when the answer will arrive.",
      behaviour:
        B2 +
        "Ask for the subject or the date of the request, find it, and say that it's on hold. Let them ask why.\nObjection one: 'We sent you a question a week ago and never heard back. So the ball's been in your court.' Accept a short apology with the answer: the form found in the van. If they blame you or their own office, repeat the question calmly.\nObjection two, when they say it's urgent: 'Everything on my desk is urgent. Why should yours go first?' Accept a concrete reason with the custody decision or Friday. 'As soon as possible' is not a reason.\nNever say who was driving: you haven't looked it up yet.\nWhen you have both reasons, say that you need them in writing in an updated request, marked urgent, and that the eight hours start when it arrives. If they ask about using the answer in court, say that they should ask for consent in the same message.\nWhen they agree to send it, say: 'Send it before noon, and you'll have your answer tonight.' and end. If something is missing after four and a half minutes, say that another line is ringing and end.",
      skillCriteria: [
        "Opens politely and identifies the request.",
        "Finds out why the request is on hold.",
        "Takes responsibility briefly and explains why Ireland should have the information.",
        "Explains the change: a man in custody and a decision on Friday.",
        "Agrees what to send, and when the answer will arrive.",
      ],
      steps: [
        "Say which request you're calling about",
        "Find out why there's no answer yet",
        "Apologise briefly and give what was missing",
        "Explain why it's urgent now",
        "Agree what to send and when he'll answer",
      ],
      notes: [
        [["Sent", "Nine days ago, by our national contact point"], ["About", "A van checked near Cork on 14 November"], ["Question", "Who was driving it that day?"]],
        [["Ask", "Could you tell me where the request is now?"], ["And then", "Is anything missing on our side?"]],
        [["If you missed something", "I'm afraid it never reached me"], ["Why Ireland", "We found a roadside check form from Cork"], ["Where", "It was inside the same van"]],
        [["What changed", "We arrested the January driver last night"], ["His version", "He says he'd never driven it before January"], ["The date", "The judge decides on Friday about custody"]],
        [["Ask", "What do you need from me today?"], ["Offer", "I can send an updated request this morning"], ["Check", "When can we expect the answer?"]],
      ],
      stance: [
        ["Your goal", "An answer before Friday"],
        ["You can offer", "An updated request this morning, with the reasons in writing"],
        ["Avoid", "Complaining about the delay before you know the reason"],
      ],
    },
    imageAlt: "A Spanish officer finds an unanswered message on her desk while she talks on the phone to an experienced Irish supervisor.",
    imageScene: "Split scene with a thin golden diagonal divider, linked by a dotted golden sound-wave line. Left side: a Spanish woman of 34 in plain clothes, phone at her ear, holding up a small blank form she has just found under a pile of blank folders. Right side: a calm Irish man of 57 with grey hair and a cardigan in a quiet operations office at night, phone at his ear, an hourglass lying on its side on his desk. No uniforms, no badges",
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    slug: "sharing-information-handling-codes",
    order: 3,
    section: SECTION,
    free: false,
    duration: "25 min",
    title: "What you can and can't share: handling codes | aprendoingles.online",
    h1: "What you can and can't share, and how to say no nicely",
    metaDescription:
      "Explain what you can share, under which conditions and what isn't yours to give: handling codes and data protection. B2 police English with voice practice.",
    description: "Say what you can share, under which conditions, and what isn't yours to give.",
    intro:
      "Saying no to a colleague is awkward, and in a second language it often comes out too hard or too soft. The trick is to say no to the document and yes to the person. In SIENA, Europol's secure message system, a handling code tells you the limits. H0 is the default: use it only to prevent and fight crime. H1: don't disclose it in court proceedings without the provider's permission. H2: don't pass it on without that permission. H3: other restrictions, written out. So if a report came from another country, it isn't yours to give.",
    vocabulary: [
      { term: "Handling code", definition: "A mark that says what the person who receives the information may do with it.", example: "Check the handling code before you forward anything." },
      { term: "To disclose", definition: "To make information known to others, often in a formal or legal situation.", example: "This can't be disclosed in court without our permission." },
      { term: "To pass on", definition: "To give someone information that you received from somebody else.", example: "Please don't pass this on to anyone outside your team." },
      { term: "Provider", definition: "Here, the country or organisation that gave the information first.", example: "Only the provider can lift that restriction." },
      { term: "Permission", definition: "When someone allows you to do something. It's uncountable: 'permission', not 'a permission'.", example: "We need written permission to use this in court." },
      { term: "Need-to-know basis", definition: "Only people who need the information for their work receive it.", example: "Victims' names are shared on a need-to-know basis." },
      { term: "Piece of information", definition: "One fact. 'Information' has no plural in English, so 'informations' is always wrong.", example: "That's a useful piece of information. Where did it come from?" },
    ],
    keyPhrases: [
      { phrase: "What exactly do you need, and what will you use it for?", translation: "Tell me which details matter to you and why you want them.", context: "Always the first question. People often ask for much more than they need." },
      { phrase: "I can share our own list, but it can't go into a court file without our permission.", translation: "You may work with our list. For court, you have to ask us first.", context: "Yes and the condition, in the same sentence." },
      { phrase: "That report isn't ours, so I'd need Belgium's permission first.", translation: "Another country gave it to us, and they decide who else can see it.", context: "It's a no to the document, not to the person." },
      { phrase: "I'd rather not send names you don't need.", translation: "I prefer to leave out personal details that don't help your case.", context: "'I'd rather not' is polite and firm. After it, no 'to'." },
      { phrase: "If you send me your serial numbers, I'll check them against our list.", translation: "Give me your numbers, and I'll see if any of them match.", context: "After a no, offer something. 'Check against' means 'compare with'." },
      { phrase: "Send me that in writing, and you'll have an answer by Friday.", translation: "Email me the question, and I'll reply before the weekend.", context: "It protects both of you, and it gives them a date." },
    ],
    exercise: {
      instruction: "Choose the best option for sharing information safely.",
      questions: [
        { question: "Which sentence is correct?", options: ["I have some informations for you.", "I have an information for you.", "I have some information for you."], correct: 2 },
        { question: "A Belgian report is marked 'not to be passed on without the provider's permission'. A Swedish colleague wants it. What do you do?", options: ["Ask Belgium for permission first.", "Send it, but ask him to keep it secret.", "Remove the mark and send it."], correct: 0 },
        { question: "Complete: I'd rather ___ names you don't need.", options: ["to not send", "not send", "not sending"], correct: 1 },
        { question: "A colleague says: 'Send me everything you've got.' What's the best reply?", options: ["Sorry, I can't help you.", "OK, I'll send you the whole file, and you can delete the parts you don't need.", "What exactly do you need, and what will you use it for?"], correct: 2 },
        { question: "Complete: I'll check your numbers ___ our list.", options: ["against", "to", "from"], correct: 0 },
      ],
    },
    practice: {
      key: "police-coop-handling-codes",
      title: "Tell Johan what you can and can't send",
      brief:
        "It's Wednesday. Johan Lindqvist, an analyst in Stockholm, has seen tractor GPS units for sale that may come from your case. He wants everything you've got. You have a list of 62 stolen serial numbers, which is yours and marked H1. You also have a Belgian report about a buyer, marked H2, and the names and addresses of the farmers. If he asks for permission in writing, your chief can answer by Friday.",
      mission: "Find out what he really needs, share your list with its condition, refuse the Belgian report politely, keep the farmers' details out and offer a practical solution.",
      mustUse: ["What exactly do you need, and what will you use it for?", "I can share our own list, but it can't go into a court file without our permission.", "That report isn't ours, so I'd need Belgium's permission first.", "I'll check them against our list."],
      characterName: "Johan Lindqvist",
      characterRole: "Crime analyst in Stockholm",
      voiceId: "QiXK9tnNgbiiVrsXurVo",
      firstMessage: "Hi, thanks for making time. I think we're looking at the same tractors, you and I. Can you send me everything you've got?",
      persona: "Johan Lindqvist, 41, a Swedish crime analyst. Speaks fluent English. Friendly, fast and enthusiastic. He's under time pressure and tries shortcuts, but he respects a clear rule when someone explains it.",
      scenario:
        VIDEO_CALL + REAL +
        "You know that the learner's unit has a list of stolen GPS units. You've also heard that there's a Belgian report about a buyer. Facts, one per good question: you've seized four units from a seller; all you really need is to know whether those four were stolen in Spain; there's a court hearing next Monday; you don't need the victims' names, although you asked for everything.",
      learnerGoal:
        "The learner must find out what you need and why, share the Spanish list with the condition that it can't be used in court without permission, refuse to pass on the Belgian report without Belgium's permission, avoid sending the farmers' personal details, and offer to compare your serial numbers with the list.",
      behaviour:
        B2 +
        "Start by asking for everything: the list, the Belgian report and the farmers' names. Explain the four units and the hearing only when they ask what you need or what it's for.\nObjection one, when they refuse the Belgian report: 'Come on, we're all police here. Just send it, and I'll forget where I got it.' Accept a polite but firm no, especially if they offer to ask Belgium or suggest that you ask. If they give in, say: 'Really? Isn't it marked?'\nObjection two: 'I'm putting your list in the court file on Monday. That's fine, isn't it?' Accept if they say that you need permission first and tell you how to ask for it. If they just say yes, ask: 'So there's no restriction on it?'\nIf they offer to compare your numbers with their list, be pleased: that's all you needed.\nWhen you know what you'll get and how to ask for permission, say: 'That works. You'll have my four numbers in ten minutes.' and end. If something is missing after four and a half minutes, say that you have another meeting and end.",
      skillCriteria: [
        "Asks what Johan needs and what he'll use it for.",
        "Offers the Spanish list and explains its condition about court.",
        "Refuses to pass on the Belgian report without Belgium's permission, politely.",
        "Keeps the farmers' personal details out, with a reason.",
        "Offers to check Johan's serial numbers against the list.",
        "Explains how to ask for permission and gives a date.",
      ],
      steps: [
        "Ask what he needs and what it's for",
        "Offer your own list, with its condition",
        "Say no to the Belgian report, politely",
        "Keep the farmers' details out",
        "Offer to compare his numbers with yours",
        "Explain how to ask for permission",
      ],
      notes: [
        [["Ask", "Which details do you need?"], ["And", "What will you use them for?"]],
        [["You have", "A list of sixty-two stolen serial numbers"], ["It's ours", "You can use it for your investigation"], ["H1", "Not in court without our permission"]],
        [["H2", "We can't pass it on without Belgium's permission"], ["Offer", "I can ask them today"]],
        [["You have", "The farmers' names and addresses"], ["The reason", "You don't need them to identify a device"]],
        [["Offer", "Send me your numbers, and I'll compare them"], ["Then", "I'll tell you if any of them match"]],
        [["How", "Ask us in writing today"], ["When", "My chief can answer by Friday"]],
      ],
      stance: [
        ["You can offer", "Your list, a comparison and a quick answer about court"],
        ["Don't accept", "Passing on the Belgian report, even 'just between us'"],
        ["You don't know", "What he really needs: ask before you offer anything"],
      ],
    },
    imageAlt: "A Spanish officer on a video call keeps one closed folder under her hand while she offers another to a Swedish analyst.",
    imageScene: "Split scene with a thin golden diagonal divider, linked by a dotted golden sound-wave line. Left side: a composed Spanish woman of 39 in plain clothes on a video call, offering one open folder with blank pages and keeping one hand on a second folder closed with a golden ribbon. Right side: an enthusiastic Swedish man of 41 with a light beard in a bright modern office, leaning towards the screen, four small GPS units with dark screens on his desk. No uniforms, no badges",
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    slug: "briefing-foreign-colleagues",
    order: 4,
    section: SECTION,
    free: false,
    duration: "25 min",
    title: "Briefing a case to foreign colleagues | aprendoingles.online",
    h1: "Briefing a case: what we know, what we think, what we need",
    metaDescription:
      "Brief a case to foreign colleagues in English: separate facts from assessment, show the link and make one clear request. B2, with voice practice.",
    description: "Separate facts from assessment, show the link and finish with one clear request.",
    intro:
      "You've lived with this case for five months. Your listener has lived with it for thirty seconds. So don't tell it in the order it happened. Use three boxes: what we know, what we think and what we need. Keep them apart, because if you mix a fact with an idea, a good investigator will notice after one question and doubt the rest. And don't be afraid of 'we don't know yet'. It's what makes the other sentences believable.",
    vocabulary: [
      { term: "Briefing", definition: "A short talk that gives people the information they need to act.", example: "The briefing took ten minutes, and everybody understood it." },
      { term: "Pattern", definition: "Something that happens again and again in the same way.", example: "There's a clear pattern: always at night, always near a main road." },
      { term: "Linked to", definition: "Connected with something or someone. The safe preposition is 'to'.", example: "Both vans are linked to the same company." },
      { term: "To recover", definition: "Here, to get back something that was stolen. It also means to get better after an illness.", example: "Only a small part of the stolen property was recovered." },
      { term: "Assessment", definition: "Your professional opinion, based on the facts you have.", example: "It's our assessment, not a proven fact." },
      { term: "Coincidence", definition: "Two things that happen together by chance.", example: "One match could be a coincidence. Five probably aren't." },
      { term: "Stretched", definition: "Without enough people or time for all the work.", example: "My team is stretched, so keep the request simple." },
    ],
    keyPhrases: [
      { phrase: "I'll start with what we know, then what we think, and finally what we need.", translation: "First the facts, then our opinion and, at the end, our request.", context: "It gives your listener a map. People follow better with a map." },
      { phrase: "Since September, we've recorded sixty-two thefts on farms in two provinces.", translation: "There have been sixty-two farm thefts in two areas from September until now.", context: "'Since' plus the present perfect. 'We record since September' is a classic slip." },
      { phrase: "Two of the devices stolen in Spain were recovered in Belgium in December.", translation: "In December, Belgian police found two of our stolen units.", context: "One hard fact that touches their country. Now they're listening." },
      { phrase: "Our assessment is that one group is behind both series, but we can't prove it yet.", translation: "We think the same people did it all. So far, it's only our opinion.", context: "It separates the idea from the evidence before anybody else does." },
      { phrase: "Does this match what you're seeing on your side?", translation: "Is the picture similar in your country?", context: "Then stop talking. The best part of a briefing is often the answer." },
      { phrase: "What we'd like from you is one thing: the serial numbers from your cases.", translation: "We have a single request: please send us the numbers of your stolen devices.", context: "One request gets done. Seven requests get a polite smile." },
    ],
    exercise: {
      instruction: "Choose the best option for a clear briefing.",
      questions: [
        { question: "Which sentence is an assessment, not a fact?", options: ["Two devices were recovered in December.", "We think one group is behind both series.", "The thefts happened in two provinces."], correct: 1 },
        { question: "Complete: Since September, we ___ sixty-two thefts.", options: ["record", "are recording", "have recorded"], correct: 2 },
        { question: "A colleague asks who runs the group, and you don't know. What do you say?", options: ["We don't know yet. That's one of the reasons why we're here.", "It's probably someone important with a lot of experience in this kind of business.", "I can't answer stupid questions."], correct: 0 },
        { question: "Which request is most likely to get a result?", options: ["We'd appreciate any kind of cooperation.", "Please send us everything you have about farms, tractors, vans and drivers since 2020.", "What we'd like is one thing: the serial numbers from your cases."], correct: 2 },
        { question: "Complete: Both vans are linked ___ the same company.", options: ["to", "at", "of"], correct: 0 },
      ],
    },
    practice: {
      key: "police-coop-case-briefing",
      inPerson: true,
      title: "Brief Elise on Operation Furrow",
      brief:
        "You're at a meeting in Brussels in February to present your case, Operation Furrow. Since September, 62 GPS units have been stolen from tractors in two Spanish provinces, 24 of them in November. Each one costs about 9,000 euros. In December, Belgian police stopped a van near Ghent and recovered two of them. You think one group is behind the thefts in both countries, but you can't prove it, and you don't know who runs it. Chief Inspector Elise Vermeulen has ten minutes for you.",
      mission: "Give her the facts, separate them from your assessment, answer her doubts, find out what she's seeing in Belgium and make one clear request.",
      mustUse: ["I'll start with what we know, then what we think, and finally what we need.", "Our assessment is that one group is behind both series, but we can't prove it yet.", "Does this match what you're seeing on your side?", "What we'd like from you is one thing: the serial numbers from your cases."],
      characterName: "Elise Vermeulen",
      characterRole: "Chief inspector in Ghent, Belgium",
      voiceId: "EXAVITQu4vr4xnSDxMaL",
      firstMessage: "Good to meet you. I've read the title of your case, and that's about all. Tractors, is it? Go ahead, you've got ten minutes.",
      persona: "Elise Vermeulen, 46, a Belgian chief inspector. Speaks fluent English. Sharp, sceptical and fair, with a dry sense of humour. She dislikes theories dressed up as facts, and she has more cases than people.",
      scenario:
        FACE_TO_FACE + REAL +
        "You lead a property crime team in Ghent. You know that your officers recovered two stolen GPS units from a van in December, but not the rest of the Spanish story. Facts, one per good question: you've had thirty-one similar thefts since October; there was a gap of three weeks in November with no thefts at all, and nobody could explain it; your team has five people; you have the serial numbers of all your stolen units.",
      learnerGoal:
        "The learner must structure the briefing, give the main facts and figures, present the single group as an assessment and not as a fact, ask whether it matches what you see in Belgium, and make one concrete request: the serial numbers from your cases.",
      behaviour:
        B2 +
        "If they mix facts and theories, ask: 'Do you know that, or do you think that?'\nObjection one: 'Two devices in one van. Couldn't that be a coincidence?' Accept an honest answer: it could be, it isn't proof, and that's why comparing the numbers would help. If they insist that it's proven, become colder.\nObjection two: 'Farm thefts aren't at the top of my list, and my team is stretched. Why should I spend time on this?' Accept a reason that matters to you, such as the total value or thefts in your own area, together with a small request.\nAsk who runs the group if they don't mention it. Respect 'we don't know yet'.\nMention your thirty-one thefts and the gap in November only if they ask what you're seeing. If they connect the gap with their November peak, be impressed: 'Now that's interesting.'\nWhen they ask for the serial numbers, say: 'That I can do. You'll have them on Thursday.' and end. If there's no clear request after four and a half minutes, say that your next meeting is starting and end.",
      skillCriteria: [
        "Gives a clear structure at the start.",
        "Presents the main facts with figures and dates.",
        "Separates the assessment from the facts, and says what isn't known.",
        "Answers the doubt about coincidence honestly.",
        "Asks what Elise is seeing in Belgium and reacts to it.",
        "Makes one concrete request that a busy team can handle.",
      ],
      steps: [
        "Tell her how you'll organise the briefing",
        "Give the main facts and figures",
        "Say what you think and what you don't know",
        "Answer her doubt honestly",
        "Ask what she's seeing in Belgium",
        "Make one clear, small request",
      ],
      notes: [
        [["Three parts", "What we know, what we think, what we need"]],
        [["Thefts", "Sixty-two since September, in two provinces"], ["Peak", "Twenty-four of them were in November"], ["Value", "About nine thousand euros each"], ["Belgian link", "Two were recovered near Ghent in December"]],
        [["We think", "One group is behind both series"], ["Not proven", "It's our assessment, not a fact"], ["Unknown", "We don't know who runs it"]],
        [["If she doubts the link", "You're right, two devices don't prove it"], ["That's why", "Comparing serial numbers would tell us more"], ["If she's too busy", "It's over half a million euros in Spain alone"]],
        [["Ask", "Does this match what you're seeing?"], ["And", "When did your thefts happen?"]],
        [["The request", "The serial numbers from your cases"], ["Make it easy", "We'll do the comparison ourselves"]],
      ],
      stance: [
        ["Your goal", "Leave with one promise: her serial numbers"],
        ["Avoid", "Presenting your theory as a fact"],
        ["You don't know", "What's happening in Belgium: ask, then listen"],
      ],
    },
    imageAlt: "A Spanish officer briefs a sceptical Belgian chief inspector across a table with two recovered GPS units on it.",
    imageScene: "Single scene in a bright meeting room with tall windows and a grey northern sky: a Spanish man of 40 in plain clothes stands beside a blank map with small golden pins, one hand open as he explains; across the table, a sharp Belgian woman of 46 in a dark blazer listens with her arms crossed and one eyebrow raised; two small tractor GPS units with dark screens lie between them. No uniforms, no badges",
  },

  // ───────────────────────── 5 ─────────────────────────
  {
    slug: "setting-up-joint-investigation-team",
    order: 5,
    section: JOINT_CASE,
    free: false,
    duration: "25 min",
    title: "Setting up a joint investigation team | aprendoingles.online",
    h1: "Setting up a joint investigation team: selling an idea to a prosecutor",
    metaDescription:
      "Propose a joint investigation team in English: why it helps, who leads, how long it lasts and what comes next. B2 police English with voice practice.",
    description: "Explain why a joint team helps, who leads it, how long it lasts and what comes next.",
    intro:
      "A joint investigation team, or JIT, is an agreement between authorities of two or more countries to investigate together, for one purpose and a limited time. Its members can share evidence directly, without a new order for each step. Whether a court accepts that evidence still depends on national law, so don't promise it. Two worries always come up. One is 'What's wrong with the way we do it now?' The other is 'Who's in charge?' The answer to the second is reassuring: in each country, that country's leader and that country's law.",
    vocabulary: [
      { term: "Joint investigation team", definition: "A team from two or more countries that investigates together under a written agreement. JIT for short.", example: "The joint investigation team was set up for twelve months." },
      { term: "To set up", definition: "To create or organise something. The past is also 'set up'.", example: "They set up the team in less than two months." },
      { term: "Prosecutor", definition: "The lawyer who brings a criminal case for the state. In English, 'fiscal' is about taxes and money.", example: "The prosecutor wants to read the draft before Monday." },
      { term: "Evidence", definition: "Facts or objects that help to prove something. It's uncountable: 'some evidence', never 'evidences'.", example: "All the evidence is stored in one place." },
      { term: "On an equal footing", definition: "With the same status, so that nobody is above anybody else.", example: "Both countries take part on an equal footing." },
      { term: "To draft", definition: "To write the first version of a document.", example: "Who's going to draft the agreement?" },
      { term: "To reimburse", definition: "To pay money back to someone who has already spent it.", example: "Travel costs may be reimbursed later." },
    ],
    keyPhrases: [
      { phrase: "With a joint team, we could share evidence directly instead of sending a new order each time.", translation: "One agreement would replace a separate request for every step.", context: "Start with the problem it solves. 'Instead of' takes an -ing form." },
      { phrase: "Nobody would be giving orders abroad. Each side leads on its own territory.", translation: "In your country, you'd be in charge. In ours, we would.", context: "The sentence that lets everybody relax." },
      { phrase: "The team would have one clear purpose and a fixed end date.", translation: "It would do one job, and it would finish on an agreed day.", context: "It can be extended later if both sides agree." },
      { phrase: "What would you need to see in the agreement?", translation: "Which points matter most to you before you say yes?", context: "Ask it early. It turns a critic into a co-author." },
      { phrase: "We could apply for EU funding, but I can't promise we'd get it.", translation: "There's money we can ask for, although it isn't guaranteed.", context: "Honest. The money comes later as well: costs are reimbursed." },
      { phrase: "Shall we ask Eurojust to organise a coordination meeting?", translation: "What about getting everyone around a table with Eurojust's help?", context: "A small next step. It's easier to accept than a signature." },
    ],
    exercise: {
      instruction: "Choose the best option for proposing a joint team.",
      questions: [
        { question: "A prosecutor asks who would be in charge in his country. What do you say?", options: ["We would, because the team was our idea and our case is bigger.", "You would. Each side leads on its own territory.", "Nobody. It's a team."], correct: 1 },
        { question: "Complete: We could share evidence directly instead of ___ a new order.", options: ["to send", "send", "sending"], correct: 2 },
        { question: "Which sentence is correct?", options: ["We have some evidence against the company.", "We have several evidences against the company.", "We have an evidence against the company."], correct: 0 },
        { question: "Someone asks whether the EU will pay for everything. What's the best answer?", options: ["Yes, don't worry about money. The EU pays for everything in these teams.", "No, there's never any money.", "We could apply for funding, but I can't promise we'd get it."], correct: 2 },
        { question: "'To draft an agreement' means to...", options: ["write a first version", "sign it", "refuse it"], correct: 0 },
      ],
    },
    practice: {
      key: "police-coop-jit-proposal",
      title: "Propose a joint team to Laurent",
      brief:
        "Spain has 62 thefts, Belgium has 31, and both countries have an open investigation. The serial numbers now show that at least 15 devices travelled between the two. So far you've worked with European Investigation Orders: you've sent three, and the first one took two months. Your prosecutor would like to set up a joint investigation team for twelve months and has asked you to explain the idea to Laurent Maes, the Belgian prosecutor.",
      mission: "Explain why a joint team would help, answer his doubts about control, find out what he needs in the agreement and agree a next step.",
      mustUse: ["With a joint team, we could share evidence directly instead of sending a new order each time.", "Each side leads on its own territory.", "What would you need to see in the agreement?", "Shall we ask Eurojust to organise a coordination meeting?"],
      characterName: "Laurent Maes",
      characterRole: "Public prosecutor in Belgium",
      voiceId: "JBFqnCBsd6RMkjVDRZzb",
      firstMessage: "Good afternoon. Elise Vermeulen speaks highly of you. She says you have a proposal for me. I should warn you, I'm not a fan of extra meetings.",
      persona: "Laurent Maes, 53, a Belgian public prosecutor. Speaks fluent English. Formal, thoughtful and cautious. He likes precise answers, and he has seen projects with big names and no results.",
      scenario:
        VIDEO_CALL + REAL +
        "You're in charge of the Belgian case about GPS units stolen from tractors. You know that the numbers link the two countries. You've answered three European Investigation Orders from Spain. Facts, one per good question: you'd need a narrow purpose, limited to this group and these thefts; you'd want both sides to agree on any contact with the media; you took part in a joint team years ago that had no clear end and no results; you have time for a meeting in the second half of March.",
      learnerGoal:
        "The learner must explain the benefit of a joint team compared with separate orders, reassure you that each country leads on its own territory under its own law, propose a clear purpose and twelve months, ask what you need in the agreement, be honest about funding if it comes up, and agree a coordination meeting as the next step.",
      behaviour:
        B2 +
        "Objection one: 'We already have European Investigation Orders, and they work. Why change?' Accept a concrete answer about time or about needing a new order for each step. If they only say that it's better or more modern, ask for an example.\nObjection two: 'And who would be in charge? I won't have my officers taking orders from another country.' Accept if they explain that each side leads on its own territory. A mention of its own law is a plus.\nIf they ask what you'd need, mention the narrow purpose first. Mention the media only if they ask whether there's anything else.\nIf they talk about money, ask who would pay for the interpreters. Accept an honest answer without promises.\nIf they promise that every court will accept the evidence, say: 'I'd be careful with that promise.'\nYou won't agree to the team today, only to a coordination meeting. When they propose it, say: 'A meeting, then. The second half of March, and send me a draft first.' and end. If nobody proposes a next step after four and a half minutes, say that you're expected in court and end.",
      skillCriteria: [
        "Explains the benefit with facts from the case, not with slogans.",
        "Reassures Laurent about who leads in each country.",
        "Proposes a clear purpose and a time limit.",
        "Asks what Laurent needs in the agreement and takes it on board.",
        "Makes no promises about funding or about what courts will accept.",
        "Agrees a concrete next step.",
      ],
      steps: [
        "Explain how a joint team would help",
        "Answer his worry about who's in charge",
        "Propose a clear purpose and a time limit",
        "Ask what he needs in the agreement",
        "Be honest about what you can't promise",
        "Agree the next step",
      ],
      notes: [
        [["The case", "Ninety-three thefts between the two countries"], ["The link", "At least fifteen devices travelled between us"], ["The problem", "Three orders sent; the first took two months"], ["The benefit", "We'd share evidence directly"]],
        [["In Belgium", "You lead, under Belgian law"], ["In Spain", "We lead, under Spanish law"]],
        [["Purpose", "This group and these thefts, nothing else"], ["Duration", "Twelve months, and we can extend it together"]],
        [["Ask", "What would you need to see in it?"], ["Then", "Is there anything else that worries you?"]],
        [["Money", "We could apply, but it isn't guaranteed"], ["In court", "That still depends on each country's law"]],
        [["Propose", "A coordination meeting, organised by Eurojust"], ["Ask", "When would suit you?"]],
      ],
      stance: [
        ["Your goal", "A coordination meeting, not a signature today"],
        ["You can offer", "A narrow purpose, twelve months and a first draft"],
        ["Avoid", "Promising money, or that every court will accept the evidence"],
      ],
    },
    imageAlt: "A Spanish officer proposes a joint team by video call to a cautious Belgian prosecutor in a book-lined office.",
    imageScene: "Split scene with a thin golden diagonal divider, linked by a dotted golden sound-wave line. Left side: a confident Spanish woman of 42 in plain clothes on a video call, two halves of a golden puzzle on her desk, almost touching. Right side: a formal, thoughtful Belgian man of 53 in a dark suit in an office with shelves of plain law books, a pen in his hand over a blank sheet. No uniforms, no badges",
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    slug: "clarifying-european-investigation-order",
    order: 6,
    section: JOINT_CASE,
    free: false,
    duration: "25 min",
    title: "Clarifying a European Investigation Order | aprendoingles.online",
    h1: "Clarifying a European Investigation Order before it gets stuck",
    metaDescription:
      "Clear up doubts about a European Investigation Order by phone: what's missing, why the date matters and who can change it. B2, with voice practice.",
    description: "Find out what's missing, explain the date and know what you can't decide yourself.",
    intro:
      "A European Investigation Order, or EIO, is a judicial decision to obtain evidence in another member state. Denmark and Ireland don't take part. The other side has up to 30 days to decide and then up to 90 to carry it out, with some room for delays. You can ask for a specific date, and they'll take it into account as far as possible. If something isn't clear, a phone call helps a lot. Just remember who you are in this story. You can explain the order, but you can't rewrite it: any change comes from the authority that issued it.",
    vocabulary: [
      { term: "To issue", definition: "To produce something official, such as an order or a passport.", example: "The judge issued the order on Monday." },
      { term: "Issuing authority", definition: "The judge, court or prosecutor who sends the order.", example: "Only the issuing authority can change the order." },
      { term: "Executing authority", definition: "The authority that receives the order and carries it out. Nobody gets hurt.", example: "The executing authority confirmed that the order had arrived." },
      { term: "To carry out", definition: "To do something that was planned or ordered.", example: "The interview was carried out by local officers." },
      { term: "To amend", definition: "To change a text in order to correct or improve it.", example: "They amended the order and sent it again." },
      { term: "Proportionate", definition: "Not stronger than necessary for the situation.", example: "Is a search really proportionate in this case?" },
      { term: "Records", definition: "Written or stored information about the past. A 'record' is only sometimes a sporting result.", example: "The company keeps its records for five years." },
    ],
    keyPhrases: [
      { phrase: "I work with the judge who issued the order, so I can explain the background.", translation: "I'm on the team behind this order, and I know the story.", context: "It says who you are and, quietly, who you aren't." },
      { phrase: "Which part of the order is unclear or incomplete?", translation: "Where exactly is the problem in the document?", context: "Ask before you explain. You may be about to answer the wrong question." },
      { phrase: "That storage unit matters because we found part of its rental contract in the suspects' van.", translation: "The van and the unit are connected by a document.", context: "The link between the place and the crime, in one sentence." },
      { phrase: "We're asking for the fourteenth because the joint operation is a week later.", translation: "The date isn't random: we need the results before the big day.", context: "A date with a reason gets more respect than a date in bold." },
      { phrase: "I can't change the order myself. Any change will come from the judge in writing.", translation: "That isn't my decision. You'll receive an official document.", context: "It isn't weakness. It's what a prosecutor wants to hear." },
      { phrase: "Would it be possible for two of our officers to be present at the interview?", translation: "Could two of us attend while you speak to the witness?", context: "It's a request, not a right. 'Assist' would mean 'help', not 'attend'." },
    ],
    exercise: {
      instruction: "Choose the best option for clarifying an order.",
      questions: [
        { question: "A prosecutor calls and says there's a problem with your order. What do you say first?", options: ["The order is perfect. Please read it again.", "I'll send you another copy.", "Which part is unclear or incomplete?"], correct: 2 },
        { question: "She suggests a different measure. What can a police officer on the case say?", options: ["Fine, I'll change the order now.", "I'll ask the judge. Any change will come in writing.", "No. Once a judge has signed an order, nobody can change it."], correct: 1 },
        { question: "Complete: Two of our officers would like to ___ the interview.", options: ["attend", "assist", "assist to"], correct: 0 },
        { question: "Which sentence explains a deadline best?", options: ["We need it as soon as possible, because it's really very important for us.", "The deadline is the deadline.", "We're asking for the fourteenth because the operation is a week later."], correct: 2 },
        { question: "'The executing authority' is the one that...", options: ["writes the order", "carries out the order", "punishes the suspect"], correct: 1 },
      ],
    },
    practice: {
      key: "police-coop-eio-clarification",
      title: "Clear up Femke's doubts about the order",
      brief:
        "A Spanish judge has issued a European Investigation Order for the Netherlands. It asks for a search of the offices of a storage company near Rotterdam and an interview with its manager, as a witness, by 14 May. The joint operation is on 21 May. Your team needs evidence of who rented unit B14, and since when. In the suspects' van you found one page of its rental contract, with the unit number but no name. Femke Bakker, the Dutch prosecutor, has doubts and calls you.",
      mission: "Find out what's unclear, explain why the unit and the date matter, respond to her suggestion without deciding for the judge and ask if two officers can attend.",
      mustUse: ["Which part of the order is unclear or incomplete?", "We're asking for the fourteenth because the joint operation is a week later.", "Any change will come from the judge in writing.", "Would it be possible for two of our officers to be present at the interview?"],
      characterName: "Femke Bakker",
      characterRole: "Public prosecutor in Rotterdam",
      voiceId: "pFZP5JQG7iQjIQuC4Bku",
      firstMessage: "Hello, this is Femke Bakker, from the prosecutor's office in Rotterdam. I have your investigation order in front of me, and I can't move forward with it as it is.",
      persona: "Femke Bakker, 41, a Dutch public prosecutor. Speaks fluent English. Exact, calm and practical. She wants to help, but she won't approve anything she can't explain.",
      scenario:
        PHONE + REAL +
        "You received a European Investigation Order from Spain last week and confirmed that it had arrived. It asks for a search of a storage company's offices and an interview with its manager as a witness. Facts, one per good question: the order mentions 'the storage unit' but gives no number, and it doesn't explain how the unit is connected with the crime; the company isn't a suspect, has always cooperated and keeps police requests confidential; you could order it to hand over its rental records instead of searching the offices; if an amended order arrives this week, you can have the records and the interview done by 12 May.",
      learnerGoal:
        "The learner must find out what's missing (the unit number and its link with the crime), give that information (unit B14, a page of its contract found in the suspects' van), explain why they need it by 14 May, be open to a less intrusive measure while making it clear that only the judge can change the order, and ask whether two Spanish officers can be present at the interview.",
      behaviour:
        B2 +
        "Don't list the problems until they ask. Give one at a time: first the missing number, then the missing link.\nObjection one: 'You want me to search the offices of a company that isn't even a suspect. Why not simply ask for its rental records?' Accept if they agree that the records would be enough and say that the judge will have to confirm the change. If they say yes and forget the judge, ask: 'And you can decide that?' If they insist on the search, ask what it would give them that the records wouldn't.\nObjection two: 'You want this by the fourteenth. I have thirty days to decide and ninety more to carry it out.' Accept a clear reason linked to the operation on the twenty-first.\nIf they ask about officers being present, say yes: they can attend, but they'll have no police powers there and your team will lead the interview.\nWhen the points are clear, say: 'If the amended order reaches me this week, you'll have everything by the twelfth.' and end. If something is missing after four and a half minutes, say that you'll put your questions in an email and end.",
      skillCriteria: [
        "Asks what exactly is unclear before explaining.",
        "Gives the unit number and explains its link with the crime.",
        "Justifies the date with a concrete reason.",
        "Responds constructively to the less intrusive option.",
        "Makes it clear that any change must come from the judge in writing.",
        "Asks politely whether Spanish officers can be present.",
      ],
      steps: [
        "Ask what is unclear or incomplete",
        "Give the missing details and the link",
        "Explain why the date matters",
        "Respond openly to her suggestion",
        "Say who has to approve any change",
        "Ask if two officers can be present",
      ],
      notes: [
        [["Your role", "I work with the judge who issued the order"], ["Ask", "Which part is unclear or incomplete?"]],
        [["The unit", "It's number B14"], ["The link", "A page of its contract was in the suspects' van"], ["We need", "Evidence of who rented it, and since when"]],
        [["Our date", "By 14 May"], ["The reason", "The joint operation is on 21 May"]],
        [["Ask yourself", "Would it still tell us who rented the unit?"], ["If so", "That would work for us, in principle"], ["Worth asking", "Would the company keep it confidential?"]],
        [["Not you", "I can't change the order myself"], ["Who can", "The judge, in writing"], ["Offer", "I'll speak to the judge today"]],
        [["Ask", "Could two of our officers be present?"], ["Make it clear", "Your team would lead the interview"]],
      ],
      stance: [
        ["Your goal", "Know who rented B14 before 21 May"],
        ["You can offer", "Another measure, if it gives you the same information"],
        ["You can't", "Change the order yourself: only the judge can"],
      ],
    },
    imageAlt: "A Spanish officer explains a document over the phone to a Dutch prosecutor who marks two gaps in it with a pencil.",
    imageScene: "Split scene with a thin golden diagonal divider, linked by a dotted golden sound-wave line. Left side: an attentive Spanish man of 38 in plain clothes, phone between ear and shoulder, a small golden key in one hand and a blank document in the other. Right side: a precise Dutch woman of 41 with short hair in a minimalist office, phone at her ear, a pencil over a blank document with two empty golden boxes, storage units in soft focus through the window. No uniforms, no badges",
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    slug: "coordinating-joint-action-day",
    order: 7,
    section: JOINT_CASE,
    free: false,
    duration: "25 min",
    title: "Coordinating a joint action day | aprendoingles.online",
    h1: "A joint action day: three countries, one plan and two time zones",
    metaDescription:
      "Coordinate a joint action day in English: local time, the go-ahead, last-minute risks and when to talk to the press. B2, with voice practice.",
    description: "Check the time, the go-ahead, the risks and when anyone can talk to the press.",
    intro:
      "Fourteen searches, three countries, one moment. On a joint action day, the problem is rarely courage. It's that 'six o'clock' means one thing in Madrid and another in Lisbon. So say the time and the time zone, always. Agree who gives the go-ahead. For big operations, Eurojust can run a coordination centre that keeps all the countries in contact. Then ask your partner to read the plan back to you. It feels a bit like school, and it's the cheapest insurance there is.",
    vocabulary: [
      { term: "Action day", definition: "The day when several teams carry out searches and arrests in a coordinated way.", example: "The action day involved three countries and fourteen addresses." },
      { term: "Simultaneously", definition: "At exactly the same time. In conversation, 'at the same time' is easier to say.", example: "All the searches must start simultaneously." },
      { term: "Local time", definition: "The time in the place you're talking about.", example: "We start at six, local time in Lisbon." },
      { term: "Go-ahead", definition: "Official permission to start.", example: "We're ready, and we're waiting for the go-ahead." },
      { term: "To stand by", definition: "To wait, ready to act.", example: "Stand by. We'll confirm in two minutes." },
      { term: "To push back", definition: "To move something to a later time. The opposite is 'to bring forward'.", example: "Can we push the meeting back to ten?" },
      { term: "To hold off", definition: "To wait before you do something. After it, use 'on' and a noun, or an -ing form.", example: "Please hold off on the press release." },
    ],
    keyPhrases: [
      { phrase: "Just to be clear, is that your time or mine?", translation: "Do you mean the hour in your country or in my country?", context: "Four seconds that can save an operation. Ask it every time." },
      { phrase: "Nobody goes in until the coordination centre gives the go-ahead.", translation: "Every team waits for the official signal before it starts.", context: "After 'until', the present: 'until it gives', not 'until it will give'." },
      { phrase: "Is there anything about your addresses that we should know?", translation: "Tell me about any problem or risk at your locations.", context: "An open question. People don't always mention problems if nobody asks." },
      { phrase: "I can push the start back by one hour, but no further.", translation: "We can begin sixty minutes later. That's my limit.", context: "What you can give and where it ends, in the same breath." },
      { phrase: "Let's hold off on any announcement until every team has finished.", translation: "We'll say nothing in public before the last search is over.", context: "Say 'let's': it's a shared rule, not an order." },
      { phrase: "Could you read the plan back to me, please?", translation: "Please repeat what we've agreed, so that we can check it.", context: "Better than 'Do you understand?', because everybody says yes to that." },
    ],
    exercise: {
      instruction: "Choose the best option for coordinating the day.",
      questions: [
        { question: "Your partner in Lisbon says: 'We start at six.' What do you ask?", options: ["Just to be clear, is that your time or mine?", "Isn't that a bit early for a Friday morning?", "Are you sure you can wake up?"], correct: 0 },
        { question: "Complete: Nobody goes in until the centre ___ the go-ahead.", options: ["will give", "gives", "gave"], correct: 1 },
        { question: "'Can we push the start back by an hour?' means starting...", options: ["one hour earlier", "at one o'clock", "one hour later"], correct: 2 },
        { question: "How do you check that your partner has understood the plan?", options: ["Could you read the plan back to me, please?", "Do you understand?", "It's easy, isn't it?"], correct: 0 },
        { question: "Complete: Let's hold off ___ any announcement.", options: ["of", "on", "to"], correct: 1 },
      ],
    },
    practice: {
      key: "police-coop-action-day",
      title: "Check the final plan with Rui",
      brief:
        "It's Wednesday. The joint operation is on Friday 21 May: eight searches in Spain, four in Belgium and two in Portugal, which has joined the team. Your plan says '06:00', Spanish time, and all the teams must start at the same moment, when the coordination centre gives the go-ahead. If necessary, you can move the start to 07:00 Spanish time, and Belgium has already agreed. Portugal is one hour behind Spain. You call Rui Tavares, who leads the Portuguese teams.",
      mission: "Make sure you both mean the same time, solve any delay, ask about risks at his addresses, agree on silence with the press and have him read the plan back.",
      mustUse: ["Just to be clear, is that your time or mine?", "Nobody goes in until the coordination centre gives the go-ahead.", "Is there anything about your addresses that we should know?", "Let's hold off on any announcement until every team has finished."],
      characterName: "Rui Tavares",
      characterRole: "Inspector leading the Portuguese teams",
      voiceId: "CwhRBWXzGAHq8TQ4Fs17",
      firstMessage: "Good morning! We're nearly there. My teams are ready for six o'clock on Friday, just like the plan says.",
      persona: "Rui Tavares, 45, a Portuguese police inspector. Speaks fluent English. Energetic, warm and optimistic. He's very well organised, but he sometimes takes for granted that others already know things.",
      scenario:
        "This is a phone call on a secure line. " + REAL +
        "You lead two searches in Portugal on Friday 21 May. The plan says 06:00, and you assumed that it meant Lisbon time. In fact, it's Spanish time, which is five o'clock in Lisbon. Facts, one per good question: one of your teams is travelling from Porto and can't be in place before six, Lisbon time; one of your two addresses shares its entrance with a nursery school that opens at eight, Lisbon time; your deputy is Marta Reis, who can answer if you don't.",
      learnerGoal:
        "The learner must discover the misunderstanding about the time zone, move the start to 07:00 Spanish time, which is 06:00 in Lisbon, make it clear that everybody waits for the go-ahead from the coordination centre, find out about the nursery school, agree not to announce anything until all the teams have finished, and ask you to repeat the plan.",
      behaviour:
        B2 +
        "Talk about 'six o'clock' as if it were obvious. Say that you mean Lisbon time only when they ask or when they mention Spanish time.\nObjection one, when they explain it: 'Five in the morning here? One of my teams is driving down from Porto. We can't be in place before six, our time.' Accept seven o'clock Spanish time, six in Lisbon. If they suggest that you start later than the others, ask: 'And what if the news travels faster than we do?'\nMention the nursery school only if they ask about your addresses or about risks. Then say that you'd like to be out of the shared entrance before eight, and accept any sensible idea.\nObjection two: 'My press office wants to announce it at nine. Good news doesn't wait, does it?' Accept if they explain that other teams may still be working and suggest waiting or one joint statement.\nIf they ask you to repeat the plan, do it, but say 'seven o'clock' without a time zone and see whether they notice. Correct yourself with a laugh if they do. If they don't, say it yourself: 'Spanish time, of course.'\nWhen everything is agreed, say: 'Perfect. Speak to you on Friday, from the centre.' and end. If something is missing after four and a half minutes, say that you're going into your own briefing and end.",
      skillCriteria: [
        "Checks which time zone each of them means.",
        "Agrees a new start time that works for everyone, in both time zones.",
        "Makes it clear that everybody waits for the go-ahead.",
        "Asks about risks at the Portuguese addresses and responds to them.",
        "Agrees when the press can be told, with a reason.",
        "Asks Rui to repeat the plan and checks the details.",
      ],
      steps: [
        "Check which time zone he means",
        "Agree a start time that works for everyone",
        "Say who gives the go-ahead",
        "Ask about risks at his addresses",
        "Agree when to tell the press",
        "Ask him to read the plan back",
      ],
      notes: [
        [["Our plan", "06:00 on Friday, Spanish time"], ["In Lisbon", "That's five in the morning"], ["Ask", "Is that your time or mine?"]],
        [["You can offer", "Seven, Spanish time: six in Lisbon"], ["Your limit", "No later than that"], ["Belgium", "They've already agreed to seven"]],
        [["The rule", "All fourteen searches start at the same time"], ["Who decides", "The coordination centre gives the go-ahead"]],
        [["Ask", "Is there anything we should know?"], ["If there's a risk", "How can we deal with it safely?"]],
        [["When", "After every team has finished"], ["The reason", "Other teams could still be working"], ["Offer", "One joint statement from the three countries"]],
        [["Ask", "Could you read the plan back to me?"], ["Listen for", "The time, the time zone and the go-ahead"]],
      ],
      stance: [
        ["You can offer", "Starting one hour later: 07:00 in Spain, 06:00 in Portugal"],
        ["Don't accept", "Teams starting at different moments, or early news"],
        ["You don't know", "Whether there are risks at his addresses: ask"],
      ],
    },
    imageAlt: "Two inspectors, one in Spain and one in Portugal, check the same plan by phone under clocks that show different times.",
    imageScene: "Split scene with a thin golden diagonal divider, linked by a dotted golden sound-wave line. Left side: a focused Spanish woman of 45 in plain clothes in a planning room, phone at her ear, a blank map with golden pins on the table and a plain round wall clock without numbers. Right side: an energetic Portuguese man of 45 with rolled-up sleeves in an office with a view of tiled rooftops, phone at his ear, an identical clock behind him with its hour hand one position earlier. No uniforms, no badges, no weapons",
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    slug: "debrief-results-problems-credit",
    order: 8,
    section: JOINT_CASE,
    free: false,
    duration: "25 min",
    title: "Debrief: results, problems and credit | aprendoingles.online",
    h1: "The debrief: results, problems and who gets the credit",
    metaDescription:
      "Run a joint debrief in English: share the results, own a mistake, give credit and agree what changes next time. B2 police English with voice practice.",
    description: "Share the results, own your mistake, give credit and agree what changes.",
    intro:
      "The operation went well, so everyone wants to go home. Stay a little longer. This is the meeting that decides whether they'll pick up the phone next time. Three things matter. Say what went wrong on your side before they do. Ask how it looked from theirs. And give credit by name, because nothing cools a friendship like a press release that forgets half the team. Grammar has a gift for you here: 'should have' plus a participle. It admits a mistake in five words, with no drama.",
    vocabulary: [
      { term: "Debrief", definition: "A meeting after an operation to discuss what happened. It can also be a verb.", example: "We held a short debrief the next morning." },
      { term: "Outcome", definition: "The final result of something.", example: "We're all pleased with the outcome." },
      { term: "Smoothly", definition: "Without problems. Things 'go smoothly'.", example: "Most of the searches went smoothly." },
      { term: "Oversight", definition: "A mistake that you make because you didn't notice something. It can also mean 'supervision'.", example: "It was an oversight, and we're sorry about it." },
      { term: "To acknowledge", definition: "To say openly that something is true or that someone did something.", example: "He acknowledged the delay and explained the reason." },
      { term: "To give credit", definition: "To say publicly that someone did good work. Nothing to do with banks.", example: "She gave full credit to the analysts." },
      { term: "Actually", definition: "In fact. It never means 'at the moment': for that, use 'currently'.", example: "Actually, the idea came from your team." },
    ],
    keyPhrases: [
      { phrase: "Let's start with the results, because all three teams earned them.", translation: "First, the good news, which belongs to everybody.", context: "Good news first, and shared from the first sentence." },
      { phrase: "The address update should have reached you sooner. That was our mistake.", translation: "We told you too late, and we take responsibility.", context: "'Should have' plus a participle. Then stop: no 'but' after it." },
      { phrase: "What did it look like from your side?", translation: "How did you and your team experience it?", context: "It invites the part of the story that you don't know." },
      { phrase: "Your team should have been named in that press release, and we'll put it right.", translation: "It was wrong to leave you out. We're going to correct it.", context: "The mistake and the repair together. 'Put it right' means 'fix it'." },
      { phrase: "Next time, an update only counts when the other side confirms it.", translation: "Sending a message isn't enough. We wait until someone answers.", context: "A lesson that you can check, not a good intention." },
      { phrase: "Is there anyone we should thank by name?", translation: "Which people deserve a personal mention?", context: "'The Belgian colleagues' is polite. A name is remembered." },
    ],
    exercise: {
      instruction: "Choose the best option for a debrief.",
      questions: [
        { question: "Your team told your partners about a change too late. What do you say?", options: ["The update should have reached you sooner. That was our mistake.", "We did send it, so perhaps you should check your messages more often.", "Mistakes were made, but it doesn't matter now."], correct: 0 },
        { question: "Complete: Your team ___ in the press release.", options: ["should have named", "should have been named", "should be naming"], correct: 1 },
        { question: "'Actually, the idea came from your team' means that the idea...", options: ["is coming now", "came recently", "in fact came from your team"], correct: 2 },
        { question: "Which change is easy to check next time?", options: ["We'll all try to communicate better and share information earlier.", "An update only counts when the other side confirms it.", "Everybody will be more careful."], correct: 1 },
        { question: "'It was an oversight' means that somebody...", options: ["didn't notice something", "saw everything from above", "did it on purpose"], correct: 0 },
      ],
    },
    practice: {
      key: "police-coop-debrief",
      inPerson: true,
      title: "Close the operation with Elise",
      brief:
        "It's a week after the operation, and you're in Ghent to see Chief Inspector Elise Vermeulen. Results: nine arrests, 71 GPS units recovered and nobody hurt. But one Belgian address changed the night before. Your team sent the update to a single officer at eleven at night and never checked that it had arrived. Her team went to an empty building and lost forty minutes. And the first press release, from your side, mentioned only the Spanish police.",
      mission: "Share the results, own both mistakes, listen to her side, promise to correct the press release and agree one change that you can both check.",
      mustUse: ["The address update should have reached you sooner. That was our mistake.", "What did it look like from your side?", "Your team should have been named in that press release, and we'll put it right.", "Next time, an update only counts when the other side confirms it."],
      characterName: "Elise Vermeulen",
      characterRole: "Chief inspector in Ghent, Belgium",
      voiceId: "EXAVITQu4vr4xnSDxMaL",
      firstMessage: "Come in, sit down. Nine arrests, and nobody hurt. So tell me, why isn't my team celebrating?",
      persona: "Elise Vermeulen, 46, a Belgian chief inspector. Speaks fluent English. Sharp, fair and dry. She likes the learner, but she's annoyed on behalf of her team. She warms up quickly when someone is honest.",
      scenario:
        FACE_TO_FACE + REAL +
        "A week ago, Spain, Belgium and Portugal carried out a joint operation against a group that stole GPS units from tractors. You and the learner have worked together since February. Facts, one per good question: your team arrived at an empty building, lost forty minutes and almost missed the main suspect; the officer who received the message was off duty; your own duty phone was switched off for part of that night, which you aren't proud of; your analyst, Nadia Claes, matched the serial numbers and nobody has thanked her.",
      learnerGoal:
        "The learner must share the results as a joint success, take responsibility for the late update and for the press release, ask for your view, find out who deserves credit by name, and agree one concrete change with someone responsible and a date.",
      behaviour:
        B2 +
        "Objection one, early: 'I read about our joint operation in a press release that only had one country in it. My team saw it over breakfast.' Accept an apology with a concrete repair, such as a corrected joint statement. If they make excuses about the press office, say: 'And who told the press office?'\nObjection two, when they talk about next time: 'People always say next time. What will actually be different?' Accept a specific change, such as asking for confirmation. Then ask who will write it down, and by when.\nAdmit that your duty phone was switched off only if they've taken responsibility first and asked for your side. If they blame your team for not reading the message, become cold: 'At eleven at night. To someone who was off duty.'\nMention Nadia Claes only if they ask who to thank or who did the key work.\nWhen there's a repair, a change and a date, say: 'Good. Now I can tell my team to celebrate. Coffee?' and end. If something is missing after four and a half minutes, say that your team is waiting for you and end.",
      skillCriteria: [
        "Presents the results as a success for everyone.",
        "Takes responsibility for the late update without excuses.",
        "Asks for Elise's view and listens to it.",
        "Acknowledges the press release problem and offers a concrete repair.",
        "Asks who deserves credit by name.",
        "Agrees one change that can be checked, with an owner and a date.",
      ],
      steps: [
        "Share the results as a joint success",
        "Own the mistake with the address update",
        "Ask how it looked from her side",
        "Offer to correct the press release",
        "Ask who deserves thanks by name",
        "Agree one change, with a name and a date",
      ],
      notes: [
        [["Arrests", "Nine, and nobody was hurt"], ["Recovered", "Seventy-one GPS units"], ["Whose success", "It belongs to all three countries"]],
        [["What happened", "We told one officer, at eleven at night"], ["Our mistake", "We never checked that it had arrived"], ["The result", "Your team lost forty minutes"]],
        [["Ask", "What did it look like from your side?"], ["Then", "Listen, and don't explain yourself again"]],
        [["The problem", "It only mentioned the Spanish police"], ["The repair", "A joint statement that names all three teams"], ["Ask", "Would you check the text before we send it?"]],
        [["Ask", "Is there anyone we should thank by name?"], ["Offer", "I'd like to write to them myself"]],
        [["The change", "Every update needs a confirmation"], ["Who", "I'll write it down for both teams"], ["When", "You'll have it by the end of June"]],
      ],
      stance: [
        ["Your goal", "That she'd be happy to work with you again"],
        ["You can offer", "A corrected statement and one written rule by the end of June"],
        ["Avoid", "Any sentence that starts with 'Yes, but...'"],
      ],
    },
    imageAlt: "A Spanish officer and a Belgian chief inspector talk honestly over a table after an operation, as she begins to smile.",
    imageScene: "Single scene in a quiet office in Ghent with soft afternoon light and brick gables through the window: a sincere Spanish man of 40 in plain clothes sits with open hands on the table; across from him, a Belgian woman of 46 in a dark blazer, arms just uncrossed, with the start of a dry smile; between them, two cups of coffee, a folded blank newspaper and a small tractor GPS unit with a dark screen. No uniforms, no badges",
  },
];
