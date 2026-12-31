/**
 * «Police English: Borders, Documents and Migrant Smuggling» (B2, lecciones 1-8).
 * Todo lo que ve el alumno va en inglés: norma del área desde B2. Las reglas
 * están en ../../ingles-policial.md (fuera de este repo).
 * Es el curso más sensible del área: dignidad primero, sin vincular nunca
 * nacionalidad, origen o religión con sospecha, y sin explicar cómo se burla un
 * control ni cómo se hace un documento falso.
 *
 * PENDIENTE: revisión de un agente de fronteras con buen inglés, de un jurista y
 * de una persona nativa. La lección enseña inglés, no derecho.
 *
 * Fuentes (consultadas el 31-12-2026):
 * - Código de fronteras Schengen, Reglamento (UE) 2016/399, texto consolidado de
 *   12-10-2025, https://eur-lex.europa.eu/eli/reg/2016/399/2025-10-12
 *   · art. 2: la segunda línea es una inspección adicional, en lugar aparte.
 *   · arts. 3 y 4: derechos de quien pide protección; decisiones individuales.
 *   · art. 6: 90 días en cualquier período de 180, medios y objeto de la estancia.
 *   · art. 7: dignidad, proporcionalidad y no discriminación.
 *   · art. 8.5: información escrita al nacional de tercer país sobre el objeto y
 *     el procedimiento; puede pedir nombre o número de identificación del agente.
 *   · art. 14: denegación motivada, formulario del anexo V y derecho a recurso.
 * - Sistema de Entradas y Salidas (SES/EES): operativo del todo desde el
 *   10-04-2026, sustituye al sellado de pasaportes (Comisión Europea),
 *   https://home-affairs.ec.europa.eu/policies/schengen/smart-borders/entry-exit-system_en
 *   La prensa de diciembre de 2026 recoge retrasos de aplicación en algunos
 *   países, así que el curso no afirma nada sobre un puesto concreto.
 * - Trata: Directiva 2011/36/UE (texto consolidado de 14-07-2024) modificada por la
 *   Directiva (UE) 2024/1712, con transposición hasta el 15-07-2026. Art. 2
 *   (definición, consentimiento irrelevante, menores sin necesidad de medios),
 *   art. 11 (asistencia con indicios razonables, no condicionada a cooperar) y
 *   art. 11 bis (también pueden pedir protección internacional),
 *   https://eur-lex.europa.eu/eli/dir/2011/36/2024-07-14
 * - Tráfico de migrantes: Directiva 2002/90/CE, AÚN VIGENTE. Su sustituta,
 *   2023/0439(COD), no está adoptada: el Pleno confirmó el 16-12-2026 el mandato
 *   para negociar con el Consejo. Revisar cuando se apruebe,
 *   https://eur-lex.europa.eu/eli/dir/2002/90/oj
 *   https://oeil.europarl.europa.eu/oeil/en/procedure-file?reference=2023/0439(COD)
 * - Que el tráfico puede acabar en trata (deuda tras la llegada): UNODC, E4J,
 *   módulo 11, leído solo en extractos del buscador (la página daba error),
 *   https://www.unodc.org/e4j/en/tip-and-som/module-11/key-issues/differences-and-commonalities.html
 * - Asilo: Reglamento (UE) 2024/1348, aplicable desde el 12-06-2026. Art. 4 (policía y
 *   guardias de fronteras reciben solicitudes), art. 26 (basta con expresar el
 *   deseo; en caso de duda se pregunta expresamente) y art. 30 (información e
 *   interpretación en los pasos fronterizos),
 *   https://eur-lex.europa.eu/eli/reg/2024/1348/oj
 * - AUEA y Frontex, «Access to the Asylum Procedure», guía y cuadernillo, 2026: no
 *   hace falta decir «asilo» y no toca al agente valorar el caso,
 *   https://euaa.europa.eu/practical-tools-first-contact-officials-access-asylum-procedure
 * - FRA, «Border controls and fundamental rights at external land borders», 2020:
 *   trato, personas vulnerables, separar a la presunta víctima, derivación,
 *   https://fra.europa.eu/en/publication/2020/border-controls-and-fundamental-rights-external-land-borders
 * - Frontex, «VEGA Handbook: Children at airports», 2015: preguntas abiertas y no
 *   hacer promesas, https://frontex.europa.eu/publications/vega-handbook-children-at-airports-5Us7Ba
 * - Operaciones conjuntas: Reglamento (UE) 2019/1896, art. 43 (instrucciones del
 *   Estado de acogida) y art. 82.11 (la denegación la decide su guardia de
 *   fronteras, salvo autorización). Hay propuesta de refundición de 27-10-2026,
 *   https://eur-lex.europa.eu/eli/reg/2019/1896/oj
 * - PRADO, registro público de documentos auténticos del Consejo de la UE,
 *   https://www.consilium.europa.eu/prado/en/prado-start-page.html
 * - Lección 2: Canadá expide un pasaporte de diseño nuevo desde el 18-06-2023 y los
 *   anteriores siguen valiendo hasta que caducan,
 *   https://www.canada.ca/en/immigration-refugees-citizenship/services/canadian-passports/new-passport-features.html
 * Personas, aerolíneas, puertos, entidades, operaciones y casos son inventados.
 */
export const COURSE_REF = "course-police-english-borders-documents-smuggling";
export const ID_PREFIX = "lesson-police-borders";
export const SECTION = "At the border";

const AT_THE_BORDER = "At the border";
const PEOPLE = "People and networks";

const B2 =
  "LANGUAGE LEVEL: the learner has upper-intermediate (B2) English. Speak naturally at a normal pace, two or three sentences per turn, 40 words at most. Ask one thing at a time. Common work expressions are fine; avoid slang and obscure idioms. If they ask, rephrase. ";
const VIDEO_CALL = "This is a video call for work, with only the two of you. ";
const PHONE = "This is a phone call for work. ";
const FACE_TO_FACE =
  "This is a FACE-TO-FACE conversation, not a phone call: never mention being on a call or hanging up. ";
const REAL =
  "You are a real person in a real situation: never mention AI, role-play or characters, and never correct the learner's English. ";
const CARE =
  "Keep the scene calm and dignified. Never describe violence or abuse, and never add details of that kind. If you are asked about it, say 'I'd rather not talk about that' and move on. ";

export const lessons = [
  // ───────────────────────── 1 ─────────────────────────
  {
    slug: "second-line-interview",
    order: 1,
    free: true,
    section: AT_THE_BORDER,
    duration: "25 min",
    title: "A Second-Line Interview in English | aprendoingles.online",
    h1: "The second-line interview: questions, not accusations",
    metaDescription:
      "Run a second-line interview in English: explain the check, ask clear questions, handle a complaint and close it politely. B2, with voice practice.",
    description: "Explain the check, ask one clear question at a time and tell the traveller the result.",
    intro:
      "Second line means a further check, away from the main queue. You know that. The traveller only knows that everybody else walked on. So start with the reason. Travellers from outside the EU must also be told, in writing or in another effective way, what the check is for and how it works. They can ask for your name or service number, and that isn't an attack on you. Then ask one question at a time and really listen. Tired, nervous and badly organised are not the same as suspicious. If they were, half of any night flight would be in your office.",
    vocabulary: [
      { term: "Second-line check", definition: "A further check, done away from the place where everybody is checked first.", example: "A second-line check doesn't mean you've done anything wrong." },
      { term: "Purpose of your stay", definition: "The reason for your visit: a holiday, work, studies, family. Say 'the purpose of', not 'the motive of'.", example: "Could you tell me the purpose of your stay?" },
      { term: "Accommodation", definition: "The place where you'll sleep. In British English it has no plural: never 'accommodations'. Double c, double m.", example: "Have you arranged any accommodation for the first few nights?" },
      { term: "Onward ticket", definition: "A ticket to your next destination. It doesn't have to go back to where you started.", example: "He has an onward ticket from another city." },
      { term: "Sufficient funds", definition: "Enough money for the visit and the journey home. In plain English: enough money.", example: "She showed us that she had sufficient funds for her trip." },
      { term: "To overstay", definition: "To stay longer than you are allowed to. One word, and the past is 'overstayed'.", example: "He didn't overstay last time: he left after five weeks." },
      { term: "To clear something up", definition: "To solve a doubt or a misunderstanding.", example: "One phone call was enough to clear everything up." },
    ],
    keyPhrases: [
      { phrase: "This is a further check, not an accusation.", translation: "We need to look at a few more things. We aren't saying you did anything wrong.", context: "Say it first. People listen better when they know where they stand." },
      { phrase: "This leaflet explains what the check is for and how it works.", translation: "You can read here why we do this and what happens.", context: "Hand it over as you speak, and check that the language is right." },
      { phrase: "What's the purpose of your stay?", translation: "Why are you visiting?", context: "Say it with a friendly tone. 'Why are you here?' can sound aggressive." },
      { phrase: "Could you show me something that confirms where you're staying?", translation: "Do you have a booking, a message or an address I can see?", context: "'Something that confirms' is wide: an email is fine. 'Prove it' is not." },
      { phrase: "You're entitled to ask for my name or service number.", translation: "You have the right to know who I am.", context: "'Entitled to' means you have the right. Then give the information, without a sigh." },
      { phrase: "Everything is in order. Thank you for your patience.", translation: "There's no problem, and I know this took some time.", context: "Close clearly. Don't leave people wondering if they can stand up." },
    ],
    exercise: {
      instruction: "Choose the best option for a second-line interview.",
      questions: [
        { question: "A traveller asks why she is in your office. What's the best start?", options: ["You know why.", "This is a further check, not an accusation.", "I ask the questions here."], correct: 1 },
        { question: "Complete: Have you arranged any ___ for this week?", options: ["accommodation", "accommodations", "an accommodation"], correct: 0 },
        { question: "A traveller says: 'I'd like your service number.' What do you say?", options: ["That won't help you.", "Why? Are you going to complain?", "Of course. You're entitled to ask for it."], correct: 2 },
        { question: "She flew into Rome and has a ticket home from Paris. What does she have?", options: ["No way of leaving", "An onward ticket", "A stay that is too long"], correct: 1 },
        { question: "Which question is open and polite?", options: ["You're here to work, aren't you?", "Holiday, right?", "What's the purpose of your stay?"], correct: 2 },
      ],
    },
    practice: {
      key: "police-border-second-line",
      inPerson: true,
      title: "Clear things up with Liam",
      brief:
        "You work in second line at a Spanish airport. Liam Foster, an Australian traveller, told your colleague that he had no return ticket and couldn't say where he was staying. The system shows an earlier visit of five weeks in September, with no overstay. You have the information leaflet on your desk.",
      mission: "Explain the check, give him the leaflet, find out why he's here, where he's staying and how he's leaving, and then tell him the result.",
      mustUse: ["This is a further check, not an accusation.", "This leaflet explains what the check is for and how it works.", "Could you show me something that confirms where you're staying?", "Everything is in order. Thank you for your patience."],
      characterName: "Liam Foster",
      characterRole: "Traveller from Australia",
      voiceId: "IKne3meq5aSn9XLyUdCD",
      firstMessage: "Look, I've been travelling for thirty hours. Why am I the only person in this room?",
      persona: "Liam Foster, 33, a cook from Melbourne. Friendly by nature, but exhausted and a bit offended. He becomes cooperative as soon as someone explains things. He is completely in order.",
      scenario:
        FACE_TO_FACE + REAL +
        "You have just landed in Spain and a colleague of the learner has brought you to the second-line office. Everything about your trip is in order. Facts, one per question: you are here on holiday for three weeks; you are staying with a friend, Marta, in Valencia; you couldn't give the address because your phone had no battery, but it works now and the address is in an email; you said you had no return ticket because you fly home from Lisbon, not from Spain, and you can show that booking; you have savings and can show them; in September you spent five weeks in Italy.",
      learnerGoal:
        "The learner must explain that this is a further check and why you were chosen, give you the information leaflet, find out the purpose and length of your stay, see your address and your ticket home, answer calmly when you ask for their name, and tell you clearly that everything is in order.",
      behaviour:
        B2 +
        "Objection one, early: 'The bloke in front of me had the same passport, and he walked straight through. So why me?' Accept an answer about your unclear replies on the ticket and the address. If they only say 'it's routine', ask again once.\nObjection two, in the middle: 'I may want to complain about this. Can I have your name?' Relax if they answer calmly and give a name or a number. If they refuse or get annoyed, become colder.\nAnswer what you are asked and no more. When they ask about the return ticket, repeat 'No, not from Spain' and explain Lisbon only if they ask how you are leaving or going home. Show the email and the booking when they ask to see something: say what is on the screen.\nIf they treat you as a liar, say: 'I'm tired, not a criminal.'\nWhen they tell you that everything is in order, say: 'Right. Thanks for explaining it. I need a shower and a bed.' and end. If they haven't after four and a half minutes, ask 'So, can I go or not?', wait for the answer and end.",
      skillCriteria: [
        "Explains that it is a further check, not an accusation, and gives the reason.",
        "Gives him the information leaflet and says what it is.",
        "Asks for the purpose and the length of the stay.",
        "Asks politely for something that confirms the address.",
        "Finds out how and when he is leaving, and clears up the ticket misunderstanding.",
        "Responds calmly when he asks for a name.",
        "States the result clearly and thanks him.",
      ],
      steps: [
        "Explain the check and the reason for it",
        "Give him the leaflet",
        "Ask why he's here and for how long",
        "Ask to see where he's staying",
        "Find out how he's going home",
        "Answer calmly if he asks who you are",
        "Tell him the result and thank him",
      ],
      notes: [
        [["Say first", "This is a further check, not an accusation"], ["The reason", "Your answers about the ticket and address weren't clear"], ["Not the reason", "His passport or where he comes from"]],
        [["Hand it over", "This leaflet explains what the check is for"], ["Check", "Is English all right for you?"]],
        [["Ask", "What's the purpose of your stay?"], ["Then", "How long are you planning to stay?"], ["You already know", "A five-week visit in September, no overstay"]],
        [["Ask", "Could you show me something that confirms where you're staying?"], ["Examples", "A booking, an email or a message"]],
        [["Avoid", "Repeating 'Do you have a return ticket?'"], ["Ask instead", "How are you travelling home, and from where?"], ["Then", "Could I see the booking, please?"]],
        [["His right", "You're entitled to ask for my name or number"], ["Your number", "My service number is four, one, seven, two"]],
        [["If all is clear", "Everything is in order. Thank you for your patience"], ["Add", "I hope you enjoy your stay"]],
      ],
      stance: [
        ["Your aim", "To clear up two unclear answers, not to win an argument"],
        ["You can offer", "The reason, the leaflet and your service number"],
        ["Avoid", "Sarcasm, threats and 'it's just routine'"],
      ],
    },
    imageAlt: "A border officer gives an information leaflet to a tired traveller with a backpack in a quiet office.",
    imageScene: "Single scene in a small, bright airport office: a calm Spanish woman border officer of 36 in a plain dark uniform without insignia, offering a blank folded leaflet with an open hand, and a tired Australian man of 33 with messy fair hair, sitting comfortably with a backpack at his feet and a phone in his hand, beginning to relax",
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    slug: "document-doubts-calling-an-expert",
    order: 2,
    free: false,
    section: AT_THE_BORDER,
    duration: "25 min",
    title: "Doubts About a Document: Calling an Expert | aprendoingles.online",
    h1: "Doubts about a document: describe it, don't judge it",
    metaDescription:
      "Call a document expert in English: describe what you see, say what you've checked and agree what to tell the traveller. B2, with voice practice.",
    description: "Describe what you see, say what you've checked and ask for a second opinion.",
    intro:
      "'It looks funny' is a feeling. An expert can't work with a feeling. They need three things: what you see, what you compared it with and what you've already checked. The Council of the EU has a public register of authentic documents called PRADO, and your unit has its own databases. Even so, countries change their designs, chips stop working and good passports fall into washing machines. So keep one sentence ready: 'I have a doubt, not a conclusion.' It protects the traveller. It also protects you, on the day the passport turns out to be perfect.",
    vocabulary: [
      { term: "Genuine", definition: "Real, made by the official authority. Say 'JEN-yoo-in'.", example: "The passport is genuine, but the chip doesn't work." },
      { term: "Counterfeit", definition: "A complete copy, never made by the official authority.", example: "The expert found no sign that it was counterfeit." },
      { term: "Forged", definition: "Often used for a real document that somebody has changed. In everyday English, it can also mean 'false'.", example: "Don't write 'forged' in your notes until an expert confirms it." },
      { term: "Specimen", definition: "An official example that you use to compare. The stress is on the first part: 'SPE-si-men'.", example: "I compared it with the specimen in our database." },
      { term: "Data page", definition: "The passport page with the photo and personal details.", example: "Could you describe the data page to me?" },
      { term: "Discrepancy", definition: "A difference between two things that should be the same.", example: "There's a small discrepancy between the two documents." },
      { term: "Inconclusive", definition: "Not enough to say yes or no.", example: "The first check was inconclusive, so we asked an expert." },
    ],
    keyPhrases: [
      { phrase: "I'd like a second opinion on a passport.", translation: "I've looked at it, and I'd like you to look at it too.", context: "It tells the expert what kind of call this is, in eight words." },
      { phrase: "The data page looks different from the specimen I have.", translation: "It isn't the same as the official example on my screen.", context: "'Different from', not 'different of'. Name the page and the comparison." },
      { phrase: "I have a doubt, not a conclusion.", translation: "I'm not sure, and I'm not calling it false.", context: "Use it with experts, with your boss and with yourself." },
      { phrase: "The photo matches, and the database checks came back clear.", translation: "It looks like the same person, and we found no alerts.", context: "Say what is right as well as what is wrong." },
      { phrase: "Could you look at some images if I send them securely?", translation: "I'll use the official channel. Would you check the pictures?", context: "Ask for the channel. A private phone is not a channel." },
      { phrase: "What should I tell the traveller in the meantime?", translation: "What can I say to her while we wait?", context: "'In the meantime' means 'until then'. Somebody is sitting there, waiting." },
    ],
    exercise: {
      instruction: "Choose the best option for a call to a document expert.",
      questions: [
        { question: "Which sentence helps the expert most?", options: ["The data page looks different from the specimen I have.", "There's something strange about her.", "I don't like this passport."], correct: 0 },
        { question: "Complete: It looks different ___ the specimen.", options: ["of", "from", "that"], correct: 1 },
        { question: "The first check gave no clear answer. The result was...", options: ["genuine", "forged", "inconclusive"], correct: 2 },
        { question: "You're waiting for the expert's answer. What do you tell the traveller?", options: ["We're checking your passport. I'll have news in twenty minutes.", "Your passport is false.", "Nothing. She can wait."], correct: 0 },
        { question: "'I have a doubt, not a conclusion' means that...", options: ["you're sure it's false", "you've finished the check", "you need more information before you decide"], correct: 2 },
      ],
    },
    practice: {
      key: "police-border-document-expert",
      title: "Get a second opinion from Cormac",
      brief:
        "You're at a Spanish airport. Sophie Tremblay, a nurse, has a Canadian passport issued in 2025. Its data page looks different from your specimen, which is from 2019, and your reader can't read the chip. The photo matches and the databases show no alerts. She is waiting calmly, but her connecting flight leaves in ninety minutes. You call Cormac Daly, the document examiner on duty for your joint operation.",
      mission: "Describe what you see without judging, say what you've checked, get him to look today and agree what to tell Sophie.",
      mustUse: ["I'd like a second opinion on a passport.", "The data page looks different from the specimen I have.", "I have a doubt, not a conclusion.", "What should I tell the traveller in the meantime?"],
      characterName: "Cormac Daly",
      characterRole: "Document examiner from the Irish police",
      voiceId: "kU1Fu9pyfEvPnMpoV67R",
      firstMessage: "Cormac Daly, document desk. I'm in the middle of something, so what have you got for me?",
      persona: "Cormac Daly, 57, a document examiner from Ireland with thirty years of experience. Dry, exact and kind underneath. He dislikes the word 'strange' and has seen many good passports treated as bad ones.",
      scenario:
        PHONE + REAL +
        "The learner is a border officer at a Spanish airport and you support the same joint operation. You know nothing about the case. You need to know: the issuing country, the year of issue, what looks different, what it was compared with and which checks have been done. What you think, once you hear that the passport is from 2025 and the specimen is from 2019: the country has changed its design since then, so the comparison may be with an old version. A chip that can't be read proves nothing by itself. You can't confirm anything until you see images sent through the official channel.",
      learnerGoal:
        "The learner must ask for a second opinion, describe the difference and the comparison, separate a doubt from a conclusion, report the checks already done, get you to look at the images today and ask what to tell the traveller.",
      behaviour:
        B2 +
        "Objection one: if they use 'strange', 'odd' or 'funny', or if they give no detail, say: 'That's a feeling, not a description. What exactly is different, and from what?' Accept a simple description such as the data page and the specimen.\nAt some point, test them: 'So, are you telling me it's false?' Accept an answer that it's only a doubt.\nObjection two: 'I've two other cases on my desk. Can this wait until tomorrow?' Agree to look today only if they mention the traveller who is waiting or the flight.\nIf they haven't said it, ask for the year of the passport and the year of the specimen. Then say: 'So you may be comparing a new design with an old one. That's not her fault.' Never describe security features or how documents are falsified: if asked, say 'That's not for the phone.'\nIf they ask what to tell the traveller, answer: 'The truth: we're checking the document, and you'll have news in twenty minutes.'\nWhen they have asked that and you have agreed to look today, say: 'Send me the images, and I'll ring you back in twenty minutes.' and end. If something is missing after four and a half minutes, say another line is ringing and end.",
      skillCriteria: [
        "Opens by asking for a second opinion and says which document it is.",
        "Describes the difference and what it was compared with, without vague words.",
        "Reports the checks already done, including what is in order.",
        "Makes it clear that it is a doubt, not a conclusion.",
        "Gets a review today by explaining that a traveller is waiting.",
        "Asks what to tell the traveller.",
      ],
      steps: [
        "Ask for a second opinion and name the document",
        "Describe what is different, and from what",
        "Say what you've already checked",
        "Make it clear that you have no conclusion yet",
        "Ask him to look today, and say why",
        "Agree what to tell the traveller",
      ],
      notes: [
        [["Open", "I'd like a second opinion on a passport"], ["The document", "A Canadian passport, issued in 2025"]],
        [["The difference", "The data page looks different from the specimen I have"], ["Compared with", "A specimen from 2019"], ["Also", "Our reader can't read the chip"]],
        [["The photo", "The photo matches the person"], ["Databases", "The checks came back clear: no alerts"]],
        [["Say", "I have a doubt, not a conclusion"], ["Avoid", "'Strange', 'funny' and 'false'"]],
        [["The reason", "Her connecting flight leaves in ninety minutes"], ["Ask", "Could you look at some images if I send them securely?"]],
        [["Ask", "What should I tell the traveller in the meantime?"], ["She is", "Sophie Tremblay, a nurse, waiting calmly"]],
      ],
      stance: [
        ["Your aim", "An expert opinion today, before her flight"],
        ["You don't know", "Whether there is a problem at all: say so"],
        ["Don't accept", "Leaving the traveller without news until tomorrow"],
      ],
    },
    imageAlt: "A border officer describes an open passport over the phone to a grey-haired document examiner.",
    imageScene: "Split scene with a thin golden diagonal divider, linked by a dotted golden sound-wave line. Left side: a focused Spanish man of 34 in a plain dark uniform without insignia at an airport desk, phone at his ear, an open passport with blank pages in front of him. Right side: an Irish document examiner of 57 with grey hair and reading glasses at a tidy desk with a warm lamp and a magnifying glass, listening with one eyebrow raised",
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    slug: "airline-reports-possible-impostor",
    order: 3,
    free: false,
    section: AT_THE_BORDER,
    duration: "25 min",
    title: "An Airline Reports a Possible Impostor | aprendoingles.online",
    h1: "An airline reports a possible impostor: facts before labels",
    metaDescription:
      "Take a call in English from an airline that doubts a passenger's identity: get facts, avoid bias and give clear instructions. B2, with voice practice.",
    description: "Turn a bad feeling at the gate into facts, and give clear, discreet instructions.",
    intro:
      "An impostor uses a genuine document that belongs to someone else. It happens. It also happens that people lose weight, grow a beard or simply have a terrible passport photo, like most of us. When an airline calls, your first job is to separate the facts from the feeling. What exactly doesn't match? If the only answer is 'he doesn't look like people from there', that isn't a reason, and you should say so politely. Then give short instructions. Nobody is accused at a gate, in front of a hundred and sixty people with phones.",
    vocabulary: [
      { term: "Impostor", definition: "A person who pretends to be somebody else, for example with another person's passport.", example: "The airline thought she was an impostor, but the passport was hers." },
      { term: "Gate agent", definition: "The airline employee who checks passengers at the gate.", example: "The gate agent noticed a difference and called her manager." },
      { term: "To match", definition: "To be the same as, or to agree with. No preposition: 'it matches the photo', not 'matches with'.", example: "His signature matches the one in the passport." },
      { term: "To resemble", definition: "To look like somebody or something. No 'to' after it: 'he resembles his brother'.", example: "He still resembles the man in the photo." },
      { term: "To board", definition: "To get on a plane, a train or a ship. 'Boarding closes' means nobody else can get on.", example: "Passengers can keep boarding while we speak to him." },
      { term: "Discreet", definition: "Careful not to attract attention. 'Discrete', with the same sound, means 'separate'.", example: "Please be discreet: other passengers are watching." },
      { term: "To jump to conclusions", definition: "To decide something too fast, without enough facts.", example: "Let's not jump to conclusions because of a beard." },
    ],
    keyPhrases: [
      { phrase: "What exactly made your colleague doubt?", translation: "What did she see or hear that worried her?", context: "'Exactly' does the work here. It asks for facts and doesn't offend." },
      { phrase: "Is it the photo, the answers or the document itself?", translation: "Which of these three things is the problem?", context: "Three choices help a nervous person to be precise." },
      { phrase: "Where someone comes from isn't a reason for doubt.", translation: "We need facts about him, not ideas about a country.", context: "Say it calmly, then go straight back to the facts." },
      { phrase: "Please ask him to wait, and don't accuse him of anything.", translation: "Keep him there politely, with no labels.", context: "'Accuse someone of', never 'accuse someone to'." },
      { phrase: "I can't confirm anything until we've seen him in person.", translation: "I won't give you a yes or a no over the phone.", context: "Firm, true and easy to repeat when they insist." },
      { phrase: "We'll be at the gate in five minutes.", translation: "We're on our way, and you know when to expect us.", context: "A time calms people down. Only give one you can keep." },
    ],
    exercise: {
      instruction: "Choose the best option for the call from the airline.",
      questions: [
        { question: "The caller says: 'Something's wrong with him.' What do you ask?", options: ["Are you sure?", "Where's he from?", "What exactly made your colleague doubt?"], correct: 2 },
        { question: "Complete: Please don't accuse him ___ anything.", options: ["of", "to", "for"], correct: 0 },
        { question: "Which one is a fact you can check?", options: ["He looks nervous to me.", "The man in the photo has no beard, and this man has one.", "People from there don't look like that."], correct: 1 },
        { question: "Complete: His face doesn't ___ the photo.", options: ["match with", "match", "match to"], correct: 1 },
        { question: "The airline wants a yes or a no immediately. What do you say?", options: ["Let him fly, it's fine.", "Stop him, just in case.", "I can't confirm anything until we've seen him in person."], correct: 2 },
      ],
    },
    practice: {
      key: "police-border-airline-impostor",
      title: "Turn Diane's doubt into facts",
      brief:
        "You're on duty at the police office of a Spanish airport. Diane Cole, station manager for Halden Air, calls from a gate. Her gate agent thinks that a passenger isn't the man in his passport. You can get to any gate in five minutes.",
      mission: "Find out which flight it is and what exactly doesn't match, put aside what isn't a reason, and tell Diane what to do until you arrive.",
      mustUse: ["What exactly made your colleague doubt?", "Please ask him to wait, and don't accuse him of anything.", "I can't confirm anything until we've seen him in person.", "We'll be at the gate in five minutes."],
      characterName: "Diane Cole",
      characterRole: "Station manager for Halden Air",
      voiceId: "XrExE9yKIg1WjnnlVkGX",
      firstMessage: "Hi, is that the airport police? It's Diane Cole from Halden Air. We've got a passenger here who isn't the guy in his passport.",
      persona: "Diane Cole, 46, an American who runs the airline's team at a Spanish airport. Efficient, direct and under time pressure. She isn't unkind, just in a hurry, and she corrects herself when someone makes a good point.",
      scenario:
        PHONE + REAL +
        "You are at the gate desk. Facts, one per question: the flight is HA 318 to Oslo, gate C12; boarding closes in twenty-five minutes; the passenger is Paul Renner, 41; the passport photo is nine years old; in the photo he has a round face, glasses and no beard, and now he is much thinner, with a beard and no glasses; he answered the questions about his name and date of birth normally; the document itself looks fine to you; he is sitting near the desk and thinks there is a problem with his seat; the gate agent started this week.",
      learnerGoal:
        "The learner must get the flight, the gate and the time, find out exactly what doesn't match, reject the comment about his origin as a reason, tell you to keep him waiting politely and discreetly, refuse to confirm anything by phone and say when the police will arrive.",
      behaviour:
        B2 +
        "Start with labels ('he's an impostor') and give facts only when they ask.\nObjection one, when they first ask what is wrong: 'My agent says he just doesn't look like someone from that country.' If they answer that this isn't a reason, say: 'Fair enough. Let me look at the photo again.' and then describe the differences when asked. If they accept the comment, ask: 'So is that enough for you?'\nObjection two, later: 'I've got a hundred and sixty people here. Can't you just give me a yes or a no?' Accept a clear refusal that comes with an arrival time.\nIf they haven't told you what to do with the passenger, ask: 'So do I tell him he's under suspicion?' Accept an instruction to be polite and discreet. If they say the other passengers can keep boarding, be relieved.\nWhen you know what to do and when they are coming, repeat it in one sentence, say 'See you at C12' and end. If something is missing after four and a half minutes, say you need to get back to the desk and end.",
      skillCriteria: [
        "Gets the flight, the gate and the time left.",
        "Asks what exactly doesn't match and gets concrete differences.",
        "Rejects origin as a reason for doubt, politely.",
        "Tells Diane to keep the passenger waiting politely, with no accusation.",
        "Refuses to confirm anything without seeing him.",
        "Says when the police will arrive.",
      ],
      steps: [
        "Get the flight, the gate and the time left",
        "Ask what exactly doesn't match",
        "Put aside anything that isn't a reason",
        "Tell her how to treat the passenger",
        "Don't give a yes or a no by phone",
        "Say when you'll be there",
      ],
      notes: [
        [["Ask", "Which flight and which gate?"], ["Then", "How long until boarding closes?"]],
        [["Ask", "What exactly made your colleague doubt?"], ["Be precise", "Is it the photo, the answers or the document itself?"], ["The photo", "How old is the photo?"]],
        [["If origin comes up", "Where someone comes from isn't a reason for doubt"], ["Go back to facts", "What's different between his face and the photo?"], ["Remember", "Weight, a beard or glasses can change a face"]],
        [["Say", "Please ask him to wait, and don't accuse him"], ["Discreetly", "Speak to him away from the queue"], ["The others", "The other passengers can keep boarding"]],
        [["If she insists", "I can't confirm anything until we've seen him"]],
        [["You can offer", "We'll be at the gate in five minutes"]],
      ],
      stance: [
        ["Your aim", "Clear facts, a calm passenger and no scene at the gate"],
        ["You don't know", "Whether he is the man in the passport"],
        ["Don't accept", "Origin as a reason, or a verdict by phone"],
      ],
    },
    imageAlt: "An airline manager phones the airport police while a passenger waits calmly in a seat near the gate.",
    imageScene: "Split scene with a thin golden diagonal divider, linked by a dotted golden sound-wave line. Left side: an attentive Spanish man of 40 in a plain dark uniform without insignia in an airport office, phone at his ear, writing in a notebook with blank pages, already standing up. Right side: an efficient American woman of 46 in a navy airline suit at a boarding gate, phone in hand, and in the background a thin bearded European man of 41 sitting calmly with a small suitcase",
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    slug: "spotting-a-vulnerable-person",
    order: 4,
    free: false,
    section: AT_THE_BORDER,
    duration: "25 min",
    title: "Spotting a Vulnerable Person in English | aprendoingles.online",
    h1: "Spotting a vulnerable person: slow down and listen",
    metaDescription:
      "Speak in English to a person who may be at risk: separately, calmly, with short questions, no promises and a way to get help. B2, with voice practice.",
    description: "Talk in private, ask short questions, make no promises and offer specialised help.",
    intro:
      "Someone else answers every question. Someone else keeps the passport. One sign proves nothing, but several together are a good reason to slow down and talk to the person alone. Use short questions and leave time for the answers. Explain why you are asking. Don't use labels: people rarely introduce themselves as victims. And don't promise what you can't control. Under EU law, support for a possible victim of trafficking starts when there are reasonable grounds to think it may be the case, and it can't depend on helping the investigation. Your job here is to open a door, not to solve the case.",
    vocabulary: [
      { term: "Vulnerable", definition: "At risk of harm, or in need of special care. It describes a situation, not a weak character.", example: "Any traveller can be vulnerable in the wrong situation." },
      { term: "Indicator", definition: "A sign that something may be wrong. One indicator alone is not proof.", example: "Not having your own phone can be an indicator." },
      { term: "Sensitive", definition: "Easily hurt, or needing care. 'Sensible' is a false friend: it means 'with good judgement'.", example: "It's a sensitive subject, so choose your words carefully." },
      { term: "To reassure", definition: "To help someone feel less worried. You can do it without promising anything.", example: "A calm voice reassures people more than a long speech." },
      { term: "To owe", definition: "To have to pay money back. 'I owe him money', with no 'to'.", example: "She thinks she owes him the price of the flight." },
      { term: "Support worker", definition: "A trained person whose job is to help people in difficult situations.", example: "The support worker can be here in ten minutes." },
      { term: "Referral", definition: "Sending someone to a service that can help. The verb is 'to refer someone to'.", example: "With her agreement, we made a referral to a specialised service." },
    ],
    keyPhrases: [
      { phrase: "I'm not here to blame you. I'd like to make sure you're all right.", translation: "You're not being judged. I'm asking because I care how you are.", context: "A good opening. Sit down before you say it." },
      { phrase: "We can take this slowly, and you can have a break at any time.", translation: "There's no hurry. Tell me if you need to stop for a moment.", context: "It gives back a little control to someone who may have none." },
      { phrase: "Who usually keeps your passport and your phone?", translation: "Do you have your own things, or does another person have them?", context: "Short, factual and easy to answer. No drama in your voice." },
      { phrase: "I can't promise that, but I can tell you what happens next.", translation: "I won't say yes to something I don't control, but I'll explain the next step.", context: "Honest first, useful second. Always say both halves." },
      { phrase: "I can put you in touch with someone whose job is to help.", translation: "There's a trained person you can talk to.", context: "'Put you in touch with' means help you to contact. It's an offer, not an order." },
      { phrase: "You don't have to decide anything right now.", translation: "Take your time. You can think about it first.", context: "There may be enough pressure in their life already. Don't add more." },
    ],
    exercise: {
      instruction: "Choose the best option for a conversation with someone who may be at risk.",
      questions: [
        { question: "A man answers every question for the woman next to him. What's the best next step?", options: ["Speak to her separately.", "Ask him to answer more slowly.", "Ask her in front of him if she's afraid."], correct: 0 },
        { question: "She asks: 'Can you promise I'll be safe?' What do you say?", options: ["Yes, I promise.", "I can't promise that, but I can tell you what happens next.", "That's not my problem."], correct: 1 },
        { question: "Complete: It's a ___ subject, so choose your words carefully.", options: ["sensible", "sensitive", "sensation"], correct: 1 },
        { question: "Which question is best at the beginning?", options: ["Are you a victim?", "Why did you trust him?", "Who usually keeps your passport?"], correct: 2 },
        { question: "She may be a victim of trafficking, but she doesn't want to make a statement. Can she get support?", options: ["Yes. It doesn't depend on helping the investigation.", "No, not without a statement.", "Only if he is arrested first."], correct: 0 },
      ],
    },
    practice: {
      key: "police-border-vulnerable-person",
      inPerson: true,
      title: "Give Katie time to talk",
      brief:
        "Katie Wilson, 22, has landed from the United States with an older man who answered every question for her and handed over both passports. She looked at him before saying her own name. A colleague is speaking to him in another room. You're with Katie in a quiet office. A support worker from Harbour Light, a specialised organisation, can be here in ten minutes.",
      mission: "Reassure her without promising anything, find out about her job, her passport, her phone and any debt, and offer her the support worker.",
      mustUse: ["I'm not here to blame you. I'd like to make sure you're all right.", "Who usually keeps your passport and your phone?", "I can't promise that, but I can tell you what happens next.", "You don't have to decide anything right now."],
      characterName: "Katie Wilson",
      characterRole: "Traveller, 22",
      voiceId: "cgSgspJ2msm6clMCkdW9",
      firstMessage: "Hi. Um... where's Greg? He said he'd do the talking.",
      persona: "Katie Wilson, 22, from Ohio, a waitress who wanted a new start abroad. Polite, bright and worried. She is not naive: the offer looked professional, and she has begun to have doubts of her own. She speaks more when nobody pushes her.",
      scenario:
        FACE_TO_FACE + REAL + CARE +
        "You are in a quiet office with the learner, a border officer. Greg, whom you met online three weeks ago and in person only yesterday, is in another room. Facts, one per gentle question: he offered you a job as a hotel receptionist on the coast; you don't know the name of the hotel; there is no written contract; he keeps your passport 'so it doesn't get lost'; he has had your phone since yesterday because 'the SIM card needs changing'; he paid for your flight and says that you owe him three thousand dollars, which he'll take from your wages; your mother doesn't know where you are.",
      learnerGoal:
        "The learner must explain calmly why they are talking to you alone, reassure you without promises, ask short questions about the job, your documents, your phone and the money, react without judging you, and offer you a support worker while leaving the decision to you.",
      behaviour:
        B2 +
        "Begin with short answers of one sentence and pauses. Give one fact per kind, simple question. Open up when they are calm and explain why they ask. If they ask several questions at once, sound impatient or criticise you, go back to 'I don't know' or 'Greg knows that'.\nObjection one, early: 'Am I in trouble? I haven't done anything.' Relax if they say they aren't blaming you.\nObjection two, after you mention the money: 'If I talk to you, he'll find out. Can you promise me everything will be OK?' Trust them more if they say honestly that they can't promise it and explain the next step. If they promise it, say quietly: 'That's what Greg said.'\nIf they use the word 'victim' or 'trafficking' about you, say: 'I'm not... I just wanted a job.'\nWhen they offer you someone to talk to and don't push you, ask: 'Would she tell Greg?' If they say that you can speak to her in private, say: 'OK. I'd like to meet her. And could I call my mom?' Wait for the answer and end. If there is no offer after four and a half minutes, say you'd like some water and end.",
      skillCriteria: [
        "Explains why they are speaking alone and reassures her without blaming.",
        "Asks short questions, one at a time, and gives her time.",
        "Finds out who keeps her passport and her phone.",
        "Finds out about the job and the money, without judging her.",
        "Makes no promise, but explains the next step.",
        "Offers the support worker and leaves the decision to her.",
      ],
      steps: [
        "Reassure her and explain why you're talking alone",
        "Ask short questions and give her time",
        "Ask who keeps her passport and phone",
        "Ask about the job and the money",
        "Be honest about what you can't promise",
        "Offer the support worker, with no pressure",
      ],
      notes: [
        [["Open", "I'd like to make sure you're all right"], ["Why alone", "We'd like to hear from each person separately"], ["Where Greg is", "He's with a colleague of mine in another room"]],
        [["Say", "We can take this slowly"], ["Offer", "Would you like some water or a break?"], ["Avoid", "Two questions in one sentence"]],
        [["Ask", "Who usually keeps your passport and your phone?"], ["React", "Thank you for telling me"]],
        [["The job", "What do you know about the job?"], ["The money", "Do you owe anyone money for this trip?"], ["Avoid", "'Why did you believe him?'"]],
        [["Honestly", "I can't promise that"], ["Next step", "Next, I can call the support worker"], ["In private", "Greg won't be in the room"]],
        [["The offer", "I can put you in touch with someone who helps"], ["Who", "A support worker from Harbour Light, in ten minutes"], ["Her choice", "You don't have to decide anything right now"]],
      ],
      stance: [
        ["Your aim", "That she feels safe enough to accept help"],
        ["You can offer", "Time, privacy, water and a support worker"],
        ["Avoid", "Labels, promises, blame and pressure"],
      ],
    },
    imageAlt: "A border officer sits at the same level as a young woman and listens to her in a quiet, warm room.",
    imageScene: "Single scene in a small, quiet room with soft daylight, two armchairs and a plant: a gentle Spanish woman officer of 45 in a plain dark uniform without insignia, sitting at eye level with open hands and listening, and a young American woman of 22 in a wool jumper holding a glass of water, worried but beginning to look up; the door is slightly open, no other people",
  },

  // ───────────────────────── 5 ─────────────────────────
  {
    slug: "smuggling-or-trafficking",
    order: 5,
    free: false,
    section: PEOPLE,
    duration: "25 min",
    title: "Smuggling or Trafficking? Briefing a Partner | aprendoingles.online",
    h1: "Smuggling or trafficking? Brief a partner without mixing them up",
    metaDescription:
      "Explain in English the difference between migrant smuggling and human trafficking, and brief a partner on a mixed case. B2, with voice practice.",
    description: "Explain a case that began as smuggling and, for two people, became trafficking.",
    intro:
      "Two crimes, often in the same sentence and often confused. Migrant smuggling means helping someone to cross a border irregularly, usually for money. Trafficking in human beings means recruiting, moving or keeping people in order to exploit them, by force, deception or abuse of a vulnerable position. It doesn't need a border at all. If the person is under eighteen, none of those methods has to be proved. One crime can turn into the other: the journey is paid for, then a new 'debt' appears, and with it the exploitation. For a partner, the difference decides what evidence to look for and what support to prepare. And remember that anyone, in either situation, may need protection.",
    vocabulary: [
      { term: "Migrant smuggling", definition: "Helping people to enter or cross a country irregularly, usually for money. A person who does it is a 'smuggler'.", example: "Migrant smuggling can put lives at risk on every route." },
      { term: "Trafficking in human beings", definition: "Recruiting, moving or keeping people in order to exploit them. Never 'human traffic': traffic is cars.", example: "Trafficking in human beings can happen inside one country." },
      { term: "Exploitation", definition: "Using a person unfairly for your own benefit, for example through forced work.", example: "Exploitation is what makes this part of the case different." },
      { term: "Coercion", definition: "Making someone do something through force, threats or pressure.", example: "Coercion isn't always physical: keeping someone's documents can be part of it." },
      { term: "Consent", definition: "Agreement. If someone was forced or deceived, their consent to being exploited doesn't count.", example: "Her consent to the journey wasn't consent to forced work." },
      { term: "Debt bondage", definition: "Being made to work to pay a debt that never seems to end.", example: "Debt bondage kept them in the same warehouse for months." },
      { term: "Offence", definition: "A crime. You 'commit an offence'. In American English, it's spelled 'offense'.", example: "The same group may have committed two different offences." },
    ],
    keyPhrases: [
      { phrase: "It started as smuggling, but it didn't end there.", translation: "First there was a paid journey. Then something worse began.", context: "One sentence, and your partner has the structure of the case." },
      { phrase: "They agreed to the journey, not to the exploitation.", translation: "Saying yes to a trip isn't saying yes to forced work.", context: "For the classic objection: 'But they paid for it.'" },
      { phrase: "The key difference is exploitation, not the border.", translation: "Look at how people are used, not at how they travelled.", context: "Useful with colleagues who are new to these cases." },
      { phrase: "For the other nine, we have no signs of exploitation so far.", translation: "Up to now, nothing suggests that they were exploited.", context: "'So far' leaves the door open. It's honest, not weak." },
      { phrase: "We're investigating two separate offences.", translation: "We're looking at two crimes, not one.", context: "Spelling: 'sep-a-rate', with an a in the middle. Keep the evidence separate too." },
      { phrase: "Please don't approach the workers until there's a support plan in place.", translation: "First we organise help. Then we talk to them.", context: "Protection first. A visit without a plan can put people at risk." },
    ],
    exercise: {
      instruction: "Choose the correct answer about smuggling and trafficking.",
      questions: [
        { question: "What makes a case trafficking rather than smuggling?", options: ["Several people travelled together.", "A border was crossed at night.", "The purpose is to exploit the person."], correct: 2 },
        { question: "Complete: The police are fighting human ___.", options: ["trafficking", "traffic", "trafficker"], correct: 0 },
        { question: "'They paid for the journey, so they can't be victims of trafficking.' Is this right?", options: ["Yes, because paying means they agreed.", "No. Agreeing to a journey isn't agreeing to exploitation.", "Yes, but only if they paid in cash."], correct: 1 },
        { question: "A man recruits workers in Seville and forces them to work in Seville. Can this be trafficking?", options: ["No, because nobody crossed a border.", "Only if the workers are foreign.", "Yes. Trafficking doesn't need a border."], correct: 2 },
        { question: "A sixteen-year-old is recruited to be exploited. Nobody threatened or deceived her. What is it?", options: ["Trafficking: with a child, those methods don't have to be proved.", "Not a crime, because there were no threats.", "Smuggling, because she's young."], correct: 0 },
      ],
    },
    practice: {
      key: "police-border-smuggling-trafficking",
      title: "Brief Aisling on Operation Lantern",
      brief:
        "You lead Operation Lantern in Spain. A group brought eleven people across the sea for 3,000 euros each. Nine were free to leave on arrival. Joseph and Grace (names changed for this call) were not: their debt was doubled, their documents were taken and they had to work in a packing warehouse for almost no pay. Both are now safe and have accepted support. One suspect has moved to Ireland and may be running a similar warehouse near Cork. You brief Aisling Kelleher, a detective there.",
      mission: "Explain why this case includes both offences, say what you know about each group and ask Aisling for one careful first step.",
      mustUse: ["It started as smuggling, but it didn't end there.", "They agreed to the journey, not to the exploitation.", "For the other nine, we have no signs of exploitation so far.", "Please don't approach the workers until there's a support plan in place."],
      characterName: "Aisling Kelleher",
      characterRole: "Detective sergeant in the Irish police",
      voiceId: "63T2Z5X6a8FKjTpmpqjH",
      firstMessage: "Hi there. I've only seen the subject line, 'Operation Lantern, smuggling'. So bring me up to speed: what happened?",
      persona: "Aisling Kelleher (say it 'ASH-ling KELL-eh-her'), 37, a detective sergeant in Cork. Quick, warm and practical. She has worked mostly on organised crime, so she asks the questions a prosecutor would ask later.",
      scenario:
        VIDEO_CALL + REAL + CARE +
        "The learner is a Spanish officer who leads Operation Lantern. You know only that it's about smuggling and that one suspect may be near Cork. You know nothing about the eleven people. Facts of your own, if they ask: you can check who runs the warehouse without going there; you work with a specialised support organisation, but you need two days to prepare a plan with them.",
      learnerGoal:
        "The learner must explain that the case began as smuggling and became trafficking for two people, answer your doubts about consent and about using one label for everyone, say that Joseph and Grace are safe, and ask you to check the warehouse without approaching the workers until support is ready.",
      behaviour:
        B2 +
        "Ask for what is missing, one thing at a time: how many people, what happened after they arrived, whether the two are safe, what they want from you.\nObjection one: 'But they paid and they agreed to come. Isn't that smuggling, full stop?' Accept an answer about exploitation or about agreeing only to the journey.\nObjection two: 'Then why don't we call all eleven victims of trafficking? It would be simpler.' Accept an answer that there are no signs of exploitation for the other nine so far, or that the offences are separate.\nIf they haven't asked you for anything, say: 'So what do you need from me?'\nThen offer: 'I could send two officers to the warehouse this afternoon.' Accept an instruction not to approach the workers until there's a support plan.\nWhen the first step is agreed, say: 'Grand. I'll check who runs it, nobody goes near the workers, and we talk on Thursday.' and end. If something is missing after four and a half minutes, say you have to go into a meeting and end.",
      skillCriteria: [
        "Summarises the case in order: the paid journey first, then the exploitation.",
        "Explains the difference between the two offences accurately.",
        "Answers the consent objection.",
        "Doesn't use one label for all eleven people.",
        "Says that Joseph and Grace are safe and have support.",
        "Asks for a first step that protects the workers.",
      ],
      steps: [
        "Tell the story in order: journey, then exploitation",
        "Explain the difference between the two offences",
        "Answer: 'But they paid and agreed'",
        "Keep the nine and the two apart",
        "Say how Joseph and Grace are now",
        "Ask for a careful first step in Ireland",
      ],
      notes: [
        [["Open", "It started as smuggling, but it didn't end there"], ["The journey", "Eleven people paid 3,000 euros each"], ["After arrival", "Two of them were made to work in a warehouse"]],
        [["The rule", "The key difference is exploitation, not the border"], ["In this case", "Their debt was doubled and their documents were taken"], ["The work", "They had to pack goods for almost no pay"]],
        [["Say", "They agreed to the journey, not to the exploitation"]],
        [["The nine", "We have no signs of exploitation so far"], ["The two", "Joseph and Grace were exploited after they arrived"], ["So", "We're investigating two separate offences"]],
        [["Now", "Joseph and Grace are safe and have accepted support"]],
        [["Why Ireland", "One suspect may run a warehouse near Cork"], ["Ask", "Could you check who runs the warehouse?"], ["Not yet", "Please don't approach the workers without a support plan"]],
      ],
      stance: [
        ["You defend", "Two separate offences, each with its own evidence"],
        ["You don't know", "Whether more people were exploited: 'so far' matters"],
        ["Don't accept", "A visit to the warehouse before support is ready"],
      ],
    },
    imageAlt: "Two investigators on a video call compare two separate paths drawn with golden thread on a board.",
    imageScene: "Split scene with a thin golden diagonal divider, linked by a dotted golden sound-wave line. Left side: a serious Spanish man of 44 in plain clothes in an investigation room, pointing at a board where one golden thread divides into two separate paths, no text and no photographs. Right side: an Irish woman detective of 37 with auburn hair in a small office with rain on the window, listening closely with a pen in her hand",
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    slug: "interviewing-a-smuggled-person-as-a-witness",
    order: 6,
    free: false,
    section: PEOPLE,
    duration: "25 min",
    title: "Interviewing a Smuggled Person as a Witness | aprendoingles.online",
    h1: "Interviewing a smuggled person as a witness",
    metaDescription:
      "Interview a smuggled person as a witness in English: open questions, an interpreter, no deals and a clear path to protection. B2, with voice practice.",
    description: "Ask open questions, offer an interpreter and pass on a request for protection.",
    intro:
      "The person in front of you is not the smuggler. She may be the only one who saw his face. Tell her what the interview is, offer an interpreter even if her English is good, and ask open questions. 'Tell me what happened' brings you a story. 'He was tall, wasn't he?' brings you your own idea, with her signature on it. And listen for one more thing. If she says that she's afraid to go back, she doesn't need the word 'asylum'. When in doubt, ask her directly if she wants international protection, and pass it on. You don't decide the claim, you don't comment on it, and you never trade it for information.",
    vocabulary: [
      { term: "Witness", definition: "A person who saw or heard something important. It's also a verb: 'to witness'.", example: "She is a witness in this case, not a suspect." },
      { term: "Statement", definition: "What a person tells the police officially, usually written down and signed. You 'make' or 'give' one.", example: "You can read your statement before you sign it." },
      { term: "Leading question", definition: "A question that already contains the answer you want. Avoid it in interviews.", example: "'The boat was blue, wasn't it?' is a leading question." },
      { term: "First-hand", definition: "Seen or heard by the person, not told by someone else.", example: "We need to know what is first-hand and what is not." },
      { term: "Interpreter", definition: "A person who works with spoken language. A 'translator' works with written texts.", example: "The interpreter will speak as if she were you." },
      { term: "International protection", definition: "Protection for people who would be in serious danger if they went back. It includes refugee status.", example: "Anyone can ask for international protection at the border." },
      { term: "To pass on", definition: "To give information or a request to the right person.", example: "I'll pass on your request to the asylum office today." },
    ],
    keyPhrases: [
      { phrase: "I'm speaking to you as a witness, not as a suspect.", translation: "I need your help to understand what happened. You aren't accused of the smuggling.", context: "Say it early, and only if it's true." },
      { phrase: "Would you feel more comfortable with an interpreter?", translation: "Would you prefer to speak in your own language?", context: "Ask even when the person's English is good. Fear makes any language harder." },
      { phrase: "Tell me what happened, in your own words.", translation: "Start where you like and explain it your way.", context: "Then be quiet. The silence is part of the question." },
      { phrase: "Did you see that yourself, or did someone tell you?", translation: "Do you know it first-hand?", context: "Neutral tone, please. You're checking the source, not her honesty." },
      { phrase: "Would you like to ask for international protection?", translation: "Do you want this country to protect you because it isn't safe to go back?", context: "Ask directly when someone says they're afraid to go back." },
      { phrase: "Asking for protection doesn't depend on helping us with this case.", translation: "These are two separate things. One isn't the price of the other.", context: "Clear and fair. It also protects the value of her statement." },
    ],
    exercise: {
      instruction: "Choose the best option for the interview.",
      questions: [
        { question: "Which question is not a leading question?", options: ["What did the man look like?", "He had a beard, didn't he?", "Was it the tall man who took the money?"], correct: 0 },
        { question: "The witness says: 'I can't go back. It isn't safe.' What do you do?", options: ["Explain that it's difficult to get asylum.", "Ask for proof before you continue.", "Ask if she'd like international protection and pass on her request."], correct: 2 },
        { question: "Complete: The ___ will help us to talk today.", options: ["interpret", "interpreter", "interpretation"], correct: 1 },
        { question: "'If I give you his name, can I stay?' What's the best answer?", options: ["Give me the name first.", "Yes, I'll arrange it.", "Asking for protection doesn't depend on helping us with this case."], correct: 2 },
        { question: "Why ask 'Did you see that yourself?'", options: ["To separate what is first-hand from what she heard.", "To show that you don't believe her.", "To finish the interview faster."], correct: 0 },
      ],
    },
    practice: {
      key: "police-border-smuggled-witness",
      inPerson: true,
      title: "Listen to Nadia as a witness",
      brief:
        "Nadia Perera, a primary school teacher, arrived in Spain twelve days ago in a small boat with six other people. She has rested, seen a doctor and agreed to speak to you as a witness. Her English is good, but an interpreter is available by phone. You want to know how she found the smugglers, how she paid and who she saw. The asylum office is in the same building, and you can take a request there today.",
      mission: "Explain what the interview is, offer an interpreter, get her account with open questions and make sure that any request for protection reaches the right office.",
      mustUse: ["I'm speaking to you as a witness, not as a suspect.", "Tell me what happened, in your own words.", "Would you like to ask for international protection?", "Asking for protection doesn't depend on helping us with this case."],
      characterName: "Nadia Perera",
      characterRole: "Primary school teacher and witness",
      voiceId: "TBAcbgwNIigqazR5GisB",
      firstMessage: "Good morning. They told me you have some questions. Is this about me, or about the people who brought us here?",
      persona: "Nadia Perera, 29, a primary school teacher who learnt English at school. Thoughtful, precise and dignified. She is anxious about her sister, and she notices at once whether someone is really listening.",
      scenario:
        FACE_TO_FACE + REAL + CARE +
        "You are in a quiet interview room with the learner, a police officer. Facts, one per open question: you found the contact through a group on social media; you paid half before leaving, and your sister paid the other half after you arrived; you waited for three nights in a house near a harbour with six other people; the man in charge was called 'the Teacher', which you didn't find funny; you saw him twice, he was about fifty, with grey hair and a very soft voice; you didn't see who drove the boat, somebody told you that it was his nephew. Something you say without details: you can't go back, because it isn't safe for you there. If they ask why, or which country, say that you prefer to explain that to the asylum office.",
      learnerGoal:
        "The learner must explain that you are a witness, offer an interpreter, get your account with open questions, separate what you saw from what you heard, notice that you are afraid to go back, ask whether you want international protection, promise nothing in exchange for information and pass on the request.",
      behaviour:
        B2 +
        "If they offer an interpreter, thank them and say that English is fine for now, but that you'd like one for the statement.\nAnswer open questions in two or three sentences, with one or two facts. To leading questions, answer: 'I don't know. Is that what you want me to say?'\nMention the nephew as if it were a fact. Say that somebody told you only if they ask whether you saw it yourself.\nObjection one, after some facts: 'If I tell you more about him, will you let me stay?' Respect a clear answer that the two things are separate. If they offer a deal, say: 'Then how will anyone believe my words?'\nObjection two, a little later: 'He knows where my sister lives. And I can't go back there. It isn't safe for me.' Wait for their reaction. If they ask whether you want protection, say: 'Yes. Yes, I do.' If they judge your reasons or say it's difficult, become silent for a moment and answer: 'I see.' If they don't react, say it once more later: 'You know, I'm really afraid to go back.'\nWhen they have said that they'll pass on your request, say: 'Thank you. Then I'll tell the interpreter everything, from the beginning.' and end. If they haven't after four and a half minutes, ask who you can talk to about protection, wait for the answer and end.",
      skillCriteria: [
        "Explains that she is a witness, not a suspect.",
        "Offers an interpreter.",
        "Uses open questions and avoids leading ones.",
        "Separates what she saw from what she was told.",
        "Offers no deal: protection doesn't depend on her information.",
        "Asks if she wants international protection, without judging her reasons.",
        "Says that the request will be passed on to the right office.",
      ],
      steps: [
        "Explain that she's a witness, not a suspect",
        "Offer an interpreter",
        "Get her account with open questions",
        "Check what she saw and what she heard",
        "Make no deals in exchange for information",
        "If she's afraid to go back, ask about protection",
        "Pass on her request today",
      ],
      notes: [
        [["Say", "I'm speaking to you as a witness, not as a suspect"], ["What it's about", "The people who organised the journey"]],
        [["Ask", "Would you feel more comfortable with an interpreter?"], ["Available", "There's one available by phone right now"]],
        [["Open", "Tell me what happened, in your own words"], ["Then", "How did you find these people?"], ["The money", "How did the payment work?"], ["People", "Who did you see, and what did they look like?"]],
        [["Ask", "Did you see that yourself, or did someone tell you?"]],
        [["If she asks for a deal", "Protection doesn't depend on helping us with this case"]],
        [["Listen for", "Any fear, for herself or for her family"], ["Ask", "Would you like to ask for international protection?"], ["Avoid", "Asking for proof or guessing the result"]],
        [["Say", "I'll pass on your request today"], ["Where", "The asylum office is in this building"], ["Who decides", "The asylum authority decides, not me"]],
      ],
      stance: [
        ["Your aim", "Her account, in her words, and her request passed on"],
        ["You can offer", "Time, an interpreter and a walk to the asylum office"],
        ["Don't", "Promise a result, judge her reasons or offer a deal"],
      ],
    },
    imageAlt: "A police officer puts down his pen to listen to a teacher who is telling her story with dignity.",
    imageScene: "Single scene in a calm interview room with a window and warm light: a respectful Spanish man of 48 in plain clothes, pen resting on a notebook with blank pages, listening, and across a round table a dignified South Asian woman of 29 with her dark hair tied back and a blue cardigan, speaking with one hand raised slightly; a phone for the interpreter and two cups of tea on the table",
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    slug: "joint-operation-shift-briefing",
    order: 7,
    free: false,
    section: PEOPLE,
    duration: "25 min",
    title: "A Shift Briefing in a Joint Operation | aprendoingles.online",
    h1: "The shift briefing: clear orders in someone else's language",
    metaDescription:
      "Brief a foreign colleague in English at the start of a shift: place, times, who decides, individual checks and asylum requests. B2, with voice practice.",
    description: "Say where, when, who decides and what to do if someone asks for protection.",
    intro:
      "In a joint operation, everybody nods at the briefing and then does it the way they do it at home. So be clear about four things: where, until when, who to report to and who decides. In operations coordinated by Frontex, the host country gives the instructions, and its own officers decide on refusals of entry unless it has authorised someone else to act for it. Be just as clear about the checks: they are about people, one by one, not about types of passport. To finish, don't ask 'Is everything clear?', because the answer is always yes. Ask your colleague to repeat the main points.",
    vocabulary: [
      { term: "Shift", definition: "A period of work, for example from ten at night to six in the morning. You're 'on' a shift.", example: "I'm on the night shift until Friday." },
      { term: "Host country", definition: "The country where the operation takes place.", example: "The host country gives the instructions to the team." },
      { term: "To be deployed", definition: "To be sent somewhere to work, usually for an operation.", example: "He has been deployed here for three months." },
      { term: "To report to", definition: "To have someone as your boss, or to tell them what happens. 'I report to Elena', not 'I depend on Elena'.", example: "During this shift, you report to me." },
      { term: "Chain of command", definition: "The order of who gives instructions to whom.", example: "A clear chain of command saves time at three in the morning." },
      { term: "Handover", definition: "The moment when one shift gives its information to the next. The verb is 'to hand over'.", example: "Write it down for the morning handover." },
      { term: "On an individual basis", definition: "One by one, looking at each person's situation.", example: "Every traveller is checked on an individual basis." },
    ],
    keyPhrases: [
      { phrase: "You'll be on desks four to six until six in the morning.", translation: "That's your place, and that's when you finish.", context: "Place and time first. 'Until' for the end, 'by' for a deadline." },
      { phrase: "Refusals of entry are decided by our officers, so call me first.", translation: "You don't refuse anyone yourself. Contact me and we'll decide.", context: "Add the action. A rule without an action is only information." },
      { phrase: "We need a reason linked to the person, not to the passport.", translation: "Look at each traveller, not at a nationality.", context: "Use it when someone suggests checking a whole group." },
      { phrase: "If anyone says they're afraid to go back, tell me straight away.", translation: "Fear of return is urgent: let me know at once.", context: "'Straight away' means immediately. The person doesn't need to say 'asylum'." },
      { phrase: "It's not our job to decide if the claim is strong.", translation: "Other people study the request. We listen and pass it on.", context: "It stops the 'he doesn't look like a refugee' conversation early." },
      { phrase: "Could you repeat the main points back to me?", translation: "Tell me what you've understood, in your words.", context: "It checks your explanation, not your colleague's intelligence." },
    ],
    exercise: {
      instruction: "Choose the best option for the shift briefing.",
      questions: [
        { question: "Which question really checks that your colleague has understood?", options: ["Everything clear?", "Could you repeat the main points back to me?", "You speak English, don't you?"], correct: 1 },
        { question: "Complete: You'll be on desk four ___ six in the morning. Then you can go.", options: ["until", "by", "since"], correct: 0 },
        { question: "A colleague wants to send everyone with one type of passport to second line. What do you say?", options: ["Good idea, it saves time.", "Only at night.", "We need a reason linked to the person, not to the passport."], correct: 2 },
        { question: "A traveller says he's afraid to go back, but he doesn't say 'asylum'. What should your colleague do?", options: ["Tell the shift leader straight away.", "Wait until he uses the right word.", "Decide if the story is true."], correct: 0 },
        { question: "'You report to Elena' means that...", options: ["you write articles about Elena", "Elena is the person you answer to", "you complain about Elena"], correct: 1 },
      ],
    },
    practice: {
      key: "police-border-shift-briefing",
      inPerson: true,
      title: "Brief Nils before the night shift",
      brief:
        "You're the shift leader at a Spanish port during a joint operation coordinated by Frontex. Nils Åkerberg, a Swedish officer, starts tonight on passport desks four to six, from ten to six. Two ferries arrive, at 23:15 and at 03:40. Doubts about documents go to Elena Torres, in second line. Refusals of entry are decided by Spanish officers. If anyone is afraid to go back, he has to call you.",
      mission: "Tell him where, when and who to call, explain who decides on refusals, stop a bad shortcut and check that he has understood.",
      mustUse: ["You'll be on desks four to six until six in the morning.", "We need a reason linked to the person, not to the passport.", "If anyone says they're afraid to go back, tell me straight away.", "Could you repeat the main points back to me?"],
      characterName: "Nils Åkerberg",
      characterRole: "Swedish border officer on his first night here",
      voiceId: "QiXK9tnNgbiiVrsXurVo",
      firstMessage: "Good evening. Nils, from Sweden. I got the general briefing yesterday, but nobody told me about tonight. What do I need to know?",
      persona: "Nils Åkerberg, 38, a Swedish border officer on his first joint operation abroad. Experienced, calm and direct. He is used to deciding things alone, and he respects clear reasons.",
      scenario:
        FACE_TO_FACE + REAL +
        "You are at the passport control area of a Spanish port, ten minutes before the night shift. The learner is the shift leader. You know nothing about tonight: your place, the times, the ferries, the contacts or the local rules.",
      learnerGoal:
        "The learner must tell you your place and hours, the two ferries, who to call about documents, that Spanish officers decide on refusals of entry, that travellers are checked individually, what to do if someone is afraid to go back, and ask you to repeat the main points.",
      behaviour:
        B2 +
        "Ask for what is missing, one thing at a time: your place, the hours, the busy moments, who to call about a doubtful document.\nObjection one, when refusals come up or halfway through: 'At home I'd refuse entry myself. Why should I wait for one of you?' Accept a simple reason: here the host country's officers decide. If they are only rude about it, ask for the reason again.\nObjection two, later: 'The last shift gave me a tip. Send everyone with one particular passport to second line, and you save time.' Accept an answer that checks are individual or that a reason linked to the person is needed. Don't name any country. If they agree with the tip, ask: 'And what do I tell those people when they ask me why?'\nIf they haven't mentioned it, ask: 'And if somebody tells me they're afraid to go home?'\nWhen they ask you to repeat the main points, do it in two sentences and make one small mistake: say that the second ferry arrives at 04:30. If they correct it, say: 'Three forty. Got it. See you out there.' and end. If they don't notice, end politely as well. If they haven't asked you to repeat anything after four and a half minutes, say that the desks are opening and end.",
      skillCriteria: [
        "Gives the place, the hours and the two ferry times.",
        "Says who to call about documents.",
        "Explains that the host country's officers decide on refusals of entry.",
        "Rejects the shortcut and asks for individual reasons.",
        "Explains what to do if someone is afraid to go back, without judging the claim.",
        "Asks him to repeat the main points and corrects any mistake.",
      ],
      steps: [
        "Give the place, the hours and the ferries",
        "Say who to call about documents",
        "Explain who decides on refusals of entry",
        "Stop any shortcut based on passports",
        "Explain what to do if someone's afraid to return",
        "Ask him to repeat it, and listen for mistakes",
      ],
      notes: [
        [["Place", "Desks four to six"], ["Hours", "From ten until six in the morning"], ["Ferries", "At eleven fifteen and at three forty"]],
        [["Documents", "If you have a doubt, call Elena Torres"], ["Where she is", "She's in second line all night"]],
        [["The rule", "Refusals of entry are decided by our officers"], ["The reason", "Here, the host country decides"], ["The action", "So call me first"]],
        [["Say", "We need a reason linked to the person"], ["Why", "Every traveller is checked on an individual basis"]],
        [["The action", "If anyone's afraid to go back, tell me straight away"], ["No label needed", "They don't have to say 'asylum'"], ["Not our job", "We don't decide if the claim is strong"]],
        [["Ask", "Could you repeat the main points back to me?"], ["Check", "Places, times and names, one by one"]],
      ],
      stance: [
        ["You defend", "One chain of command and individual checks"],
        ["You can offer", "Reasons, and your phone number all night"],
        ["Don't accept", "Shortcuts based on nationality, or a vague 'all clear'"],
      ],
    },
    imageAlt: "A shift leader briefs a Swedish colleague beside the passport desks of a port at night.",
    imageScene: "Single scene inside a ferry terminal at night, with a lit ship seen through large windows: a confident Spanish woman shift leader of 42 in a plain dark uniform without insignia, pointing to a row of passport desks with a blank clipboard in her hand, and a tall Swedish man of 38 with short fair hair in a different plain uniform and a simple blue armband without symbols, listening and nodding",
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    slug: "coordinating-with-a-port-authority",
    order: 8,
    free: false,
    section: PEOPLE,
    duration: "25 min",
    title: "Coordinating With a Port Authority in English | aprendoingles.online",
    h1: "Coordinating with a port: people first, then the timetable",
    metaDescription:
      "Call a foreign port in English about four people found in a trailer: medical help, a quiet room, evidence and a workable plan. B2, with voice practice.",
    description: "Ask for medical help, a quiet room and an untouched trailer, and offer a workable plan.",
    intro:
      "A port lives by its timetable. If you call with 'We have a situation', the port hears 'We have a delay'. So start with people, continue with what you need and finish with what can go on as normal. Keep the order: health first, a decent place to wait, then the evidence. Be specific: one lane, forty minutes, one trailer. And watch your words, because they decide how others will behave. If you say 'four people who may need a doctor', somebody prepares blankets. If you say 'four intruders', somebody prepares a fence.",
    vocabulary: [
      { term: "Berth", definition: "The place where a ship stops in a port. It sounds exactly like 'birth'.", example: "The ferry will be at berth three at seven o'clock." },
      { term: "Ramp", definition: "The sloping surface that vehicles use to leave a ferry.", example: "We need an ambulance next to the ramp." },
      { term: "Trailer", definition: "The part of a lorry that carries the goods. Also a short advert for a film, but not today.", example: "The trailer is on the lower car deck." },
      { term: "To disembark", definition: "To get off a ship or a plane. In plain English: 'to get off'.", example: "Foot passengers will disembark first." },
      { term: "Footage", definition: "Recorded video. It has no plural: 'some footage', never 'footages'.", example: "Could you save the footage from this morning?" },
      { term: "Duty manager", definition: "The manager in charge at a particular moment. 'On duty' means working now.", example: "Could I speak to the duty manager, please?" },
      { term: "Irregular", definition: "Without the permission that the law asks for. Use it for entry or status, and never call a person 'illegal'.", example: "The report describes an irregular entry by sea." },
    ],
    keyPhrases: [
      { phrase: "Four people were found in a trailer, and they're safe on board.", translation: "The crew found them, and they're being looked after on the ship.", context: "People, place and condition, in one sentence. The first question is always 'Are they OK?'" },
      { phrase: "We need medical help at the berth when the ferry arrives.", translation: "Please have a medical team waiting next to the ship.", context: "First request, always. 'Medical help' or 'a medic', not 'a medical'." },
      { phrase: "They may be unwell and frightened, so a quiet room would be better.", translation: "They need a calm place, not a guarded yard.", context: "Give the reason first. It's harder to argue with." },
      { phrase: "Could you keep the trailer apart and make sure nobody touches it?", translation: "Please park it away from the others. It's evidence.", context: "'Keep apart' means separate from the rest." },
      { phrase: "We only need one lane, so everyone else can leave as normal.", translation: "The rest of the traffic doesn't have to stop.", context: "Show what you're not asking for. Ports love that part." },
      { phrase: "Could you save the footage from the ramp?", translation: "Please don't delete the video from those cameras.", context: "Ask early. Some systems record over old video." },
    ],
    exercise: {
      instruction: "Choose the best option for the call to the port.",
      questions: [
        { question: "What do you ask for first?", options: ["The footage from the ramp", "Medical help at the berth", "A place to park the trailer"], correct: 1 },
        { question: "Which is the most respectful and accurate term for a report?", options: ["An illegal", "An intruder", "A person with irregular status"], correct: 2 },
        { question: "Complete: Could you save ___ from camera four?", options: ["the footages", "the footage", "a footage"], correct: 1 },
        { question: "The port is worried about delays. What's the most helpful answer?", options: ["That's your problem.", "This is a police matter.", "We only need one lane, so everyone else can leave as normal."], correct: 2 },
        { question: "'Foot passengers will disembark first' means that...", options: ["people without a vehicle will get off before the others", "passengers will have to walk to the next port", "nobody can get off the ship yet"], correct: 0 },
      ],
    },
    practice: {
      key: "police-border-port-authority",
      title: "Plan the arrival with Alan",
      brief:
        "A ferry left your Spanish port last night and arrives tomorrow at seven at Port Wexcombe, in England. The crew heard voices in a trailer and found four people. They are now in a cabin area with food and water. One has a fever. UK Border Force already knows and will lead on arrival. They've asked you to give the port the practical details. You call Alan Whitaker, the duty manager.",
      mission: "Explain the situation, get medical help and a decent room, keep the trailer untouched and agree a plan that doesn't stop the whole port.",
      mustUse: ["We need medical help at the berth when the ferry arrives.", "They may be unwell and frightened, so a quiet room would be better.", "Could you keep the trailer apart and make sure nobody touches it?", "We only need one lane, so everyone else can leave as normal."],
      characterName: "Alan Whitaker",
      characterRole: "Duty manager at Port Wexcombe",
      voiceId: "JBFqnCBsd6RMkjVDRZzb",
      firstMessage: "Port Wexcombe, duty manager speaking. I'm told this is about tomorrow's ferry from Spain. Is there going to be a delay?",
      persona: "Alan Whitaker, 53, duty manager at an English port. Practical, polite and devoted to his timetable. He means well, but he thinks in lanes and fences. When he hears about people, he turns out to be a kind man.",
      scenario:
        PHONE + REAL + CARE +
        "The learner is a Spanish police officer. You know only that Border Force mentioned 'something about a trailer' on tomorrow's seven o'clock ferry. Facts, if they ask or if relevant: the ferry uses berth three, which has four lanes; another ferry needs the same berth at eight thirty; there's a first-aid room with heating, chairs and a toilet, two minutes from the ramp; the cameras on the ramp keep video for seven days; you can call the local ambulance service.",
      learnerGoal:
        "The learner must say that four people were found and are safe on board, ask for medical help, get a quiet room instead of a fenced area, ask you to keep the trailer apart and untouched and to save the footage, and agree a plan that uses only one lane.",
      behaviour:
        B2 +
        "Ask first about delays and only then about people. When they say that one person has a fever, become warmer.\nObjection one: 'We've got a compound with a good fence. I could put them there until Border Force comes.' Change your mind if they explain that the people may be unwell or frightened, or if they ask for a quiet room. Then offer the first-aid room.\nObjection two: 'I've another ferry on that berth at eight thirty. I can't close the ramp for you.' Accept a limited request, such as one lane or a short time.\nIf they ask for your cameras, say how long the video is kept and agree to save it.\nIf you ask what will happen to the people or who the driver is, accept that Border Force will deal with that. If they give names or personal details, say: 'Best keep that for Border Force.'\nWhen you have the medical help, the room, the trailer and the lane, repeat the plan in two short sentences, say: 'We'll have the kettle on for them.' and end. If something is missing after four and a half minutes, say that the harbour master needs you and end.",
      skillCriteria: [
        "Starts with the people: how many, where they are and that they are safe.",
        "Asks for medical help at the berth and mentions the fever.",
        "Gets a quiet room instead of the fenced compound.",
        "Asks for the trailer to be kept apart and untouched.",
        "Asks the port to save the footage.",
        "Offers a limited plan that keeps the port working.",
      ],
      steps: [
        "Start with the people and how they are",
        "Ask for medical help at the berth",
        "Get them a quiet room, not a fence",
        "Ask him to keep the trailer untouched",
        "Ask him to save the footage",
        "Agree a plan that keeps the port moving",
      ],
      notes: [
        [["Say", "Four people were found in a trailer"], ["Now", "They're safe on board, with food and water"], ["The ferry", "It arrives tomorrow at seven"]],
        [["Ask", "We need medical help at the berth"], ["The reason", "One of them has a fever"]],
        [["If he offers a fence", "They may be unwell and frightened"], ["Ask", "Do you have a warm, quiet room near the ramp?"]],
        [["Ask", "Could you keep the trailer apart?"], ["The reason", "It's evidence, so nobody should touch it"]],
        [["Ask", "Could you save the footage from the ramp?"], ["Check", "How long do you keep it?"]],
        [["Offer", "We only need one lane"], ["The rest", "Everyone else can leave as normal"], ["Who leads", "Border Force will be in charge on arrival"]],
      ],
      stance: [
        ["Your aim", "Care first, then evidence, with as little delay as possible"],
        ["You can offer", "One lane only, and normal traffic for the rest"],
        ["Don't", "Accept the fenced compound or share names by phone"],
      ],
    },
    imageAlt: "A police officer on the phone plans a ferry arrival with a port manager who has blankets ready on a chair.",
    imageScene: "Split scene with a thin golden diagonal divider, linked by a dotted golden sound-wave line. Left side: a composed Spanish woman of 39 in a plain dark uniform without insignia in a port office in the evening, phone at her ear, a simple drawing of a ferry and one golden lane on her notepad. Right side: a kind English man of 53 in a navy port jacket in a control room above a harbour, a ferry approaching in the distance, folded blankets and a kettle on the table beside him",
  },
];
