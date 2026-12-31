/**
 * «Police English: Cybercrime, Online Fraud and Crypto» (B2, 8 lecciones).
 * Plan del área y reglas: aprendoingles/ingles-policial.md (fuera de este repo).
 * Desde B2 todo lo que ve el alumno va en inglés: `translation` no traduce,
 * dice lo mismo con otras palabras. Validar: node scripts/check-policial.mjs policial-b2-cyber
 *
 * Hilo común: la falsa plataforma Brightvale Capital aparece en las lecciones
 * 1, 5, 6, 7 y 8. Cada lección se entiende por separado.
 *
 * Pendiente de que lo revisen un agente con experiencia en fraude y una persona
 * nativa. La lección enseña inglés, no derecho.
 *
 * Fuentes (consultadas el 31-12-2026):
 * - Fraude de inversión, víctimas a las que vuelven a engañar, víctimas usadas
 *   como mulas sin saberlo y audio deepfake en el fraude del CEO: Europol,
 *   «Online fraud schemes: a web of deceit» (Spotlight),
 *   https://www.europol.europa.eu/cms/sites/default/files/documents/Spotlight-Report_Online-fraud-schemes.pdf
 *   y la infografía sobre estafas con criptomonedas,
 *   https://www.europol.europa.eu/sites/default/files/documents/EP_Scenario%20Crypto%20Scams%20infographic_EN.pdf
 * - Mulas y ciberdelincuencia: Europol, «Money Muling»,
 *   https://www.europol.europa.eu/operations-services-and-innovation/public-awareness-and-prevention-guides/money-muling
 * - Rastreo de criptoactivos y sus límites: Europol, IOCTA 2026,
 *   https://www.europol.europa.eu/cms/sites/default/files/documents/IOCTA-2026.pdf
 * - Trato a la víctima, copia de la denuncia e interpretación: Directiva
 *   2012/29/UE, arts. 3, 5 y 7.
 * - Derechos de la persona sospechosa: información (Directiva 2012/13/UE, art. 3),
 *   abogado antes del interrogatorio y durante (Directiva 2013/48/UE, arts. 2 y 3)
 *   y silencio que no se usa en contra (Directiva (UE) 2016/343, art. 7.5).
 * - Prueba electrónica: Reglamento (UE) 2023/1543. YA SE APLICA, desde el
 *   18-08-2026 (art. 34). La orden de conservación la emite o la valida una
 *   autoridad judicial o fiscal (art. 4.3); 60 días, más 30 si hace falta
 *   (art. 11.1); si está incompleta, se aclara (art. 11.5); confidencialidad
 *   (art. 13.4). Irlanda participa y Dinamarca no (considerandos finales). El
 *   uso obligatorio del sistema informático descentralizado llega más tarde
 *   (art. 34.2). Excluye servicios financieros (art. 3.3): por eso la lección 6
 *   no dice por qué vía legal se pide la información al exchange.
 * - Conservación rápida fuera de ese reglamento: Convenio de Budapest, arts. 16,
 *   29 y 35, https://www.boe.es/buscar/act.php?id=BOE-A-2010-14221
 * - Datos de identidad en las transferencias de criptoactivos: Reglamento (UE)
 *   2023/1113, art. 14, aplicable desde el 30-12-2024 (art. 40).
 * - IA: Reglamento (UE) 2024/1689, anexo III, punto 6 c) (herramientas policiales
 *   para evaluar la fiabilidad de las pruebas) y art. 14 (supervisión humana). El
 *   Reglamento (UE) 2026/1744 aplazó las obligaciones de alto riesgo del anexo III
 *   al 2-12-2027.
 * Los reglamentos y directivas se han leído en su texto oficial (Oficina de
 * Publicaciones de la UE, http://publications.europa.eu/resource/celex/<CELEX>).
 *
 * Personas, empresas, bancos, plataformas, casos y cifras son inventados. Los
 * plazos y normas internas del banco y del exchange también: no son ley.
 */
export const COURSE_REF = "course-police-english-cybercrime-fraud-crypto";
export const ID_PREFIX = "lesson-police-cyber";
export const SECTION = "Victims, banks and companies";
const EVIDENCE = "Evidence and money trail";

const B2 =
  "LANGUAGE LEVEL: the learner has upper-intermediate (B2) English. Speak naturally at a normal pace, two or three sentences per turn, 40 words at most. Ask one thing at a time. Common work expressions are fine; avoid slang and obscure idioms. If they ask, rephrase. ";
const VIDEO_CALL = "This is a video call for work, with only the two of you. ";
const PHONE = "This is a phone call for work. ";
const FACE_TO_FACE =
  "This is a FACE-TO-FACE conversation, not a phone call: never mention being on a call or hanging up. ";
const REAL =
  "You are a real person in a real situation: never mention AI chatbots, role-play or characters, and never correct the learner's English. The learner is a Spanish police officer. Never explain how to commit fraud, move or hide money, or avoid being traced; if asked, go back to the case. ";

export const lessons = [
  // ───────────────────────── 1 ─────────────────────────
  {
    slug: "interviewing-an-investment-fraud-victim",
    section: SECTION,
    order: 1,
    free: true,
    duration: "25 min",
    title: "Interviewing an Investment Fraud Victim | aprendoingles.online",
    h1: "Interviewing an investment fraud victim",
    metaDescription:
      "Interview an investment fraud victim in English: no blame, open questions, evidence kept safe and honest answers about the money. B2, with voice practice.",
    description: "Take the blame away, ask open questions, protect the evidence and be honest about the money.",
    intro:
      "Someone who has lost their savings has usually spent several nights calling themselves worse things than you ever could. So take the blame off the table first. People who feel judged leave things out, and what they leave out is often what you need. Then ask open questions and let them talk. At some point they will ask whether they'll see the money again. 'I can't promise that' is hard to say. It's still kinder than a comforting guess.",
    vocabulary: [
      { term: "To come across", definition: "To find something or someone by chance, without looking for them.", example: "How did you come across the website?" },
      { term: "Returns", definition: "The profit you make on an investment. In this meaning, it's usually plural.", example: "They promised high returns with no risk." },
      { term: "To withdraw", definition: "To take money out of an account. Careful: 'to retire' means to stop working for good.", example: "He tried to withdraw his money, and they asked for a fee." },
      { term: "Savings", definition: "The money you have put aside over time. Always plural in this meaning.", example: "She put most of her savings into the fake platform." },
      { term: "To be taken in", definition: "To be deceived. It's gentler than 'to be fooled', because it puts the weight on the liar.", example: "Many careful people have been taken in by these websites." },
      { term: "To report", definition: "To tell the police officially about a crime. You report a crime; 'denounce' means to criticise in public.", example: "You did the right thing by reporting it." },
      { term: "Recovery scam", definition: "A second fraud: someone offers to get the lost money back, for a fee.", example: "Recovery scams target people who have already lost money." },
    ],
    keyPhrases: [
      { phrase: "You're not to blame. The people who did this are professionals.", translation: "This isn't your fault. They deceive people for a living.", context: "Say it early and mean it. Then don't spoil it with 'but why did you...?'" },
      { phrase: "Take me back to the beginning. How did you first come across them?", translation: "Start from the first contact and tell me how you found them.", context: "An open question. Let them talk before you ask for dates." },
      { phrase: "Please don't delete anything, even if it's hard to look at.", translation: "Keep every message and email, including the painful ones.", context: "Victims often want to erase it all. Ask before they do." },
      { phrase: "Has anyone contacted you since, offering to get your money back?", translation: "Have you heard from someone who says they can recover it?", context: "Always ask. The second fraud often follows the first." },
      { phrase: "I can't promise you'll get the money back, and I won't pretend otherwise.", translation: "I don't know if it can be recovered, and I'd rather be honest about that.", context: "Honest and human. Say it calmly and then stop talking for a second." },
      { phrase: "What I can tell you is what happens next.", translation: "I can explain the next steps, because those I do know.", context: "Moves from what you can't offer to what you can." },
    ],
    exercise: {
      instruction: "Choose the best option for a victim-centred interview.",
      questions: [
        { question: "Which question invites the victim to talk freely?", options: ["Didn't you check the website before you sent them all that money?", "How did you first come across them?", "Was it an advert, yes or no?"], correct: 1 },
        { question: "The victim asks: 'Will I get my money back?' What do you say?", options: ["I can't promise that, but I can tell you what happens next.", "Of course. In cases like this one, we nearly always find it.", "You should have thought about that earlier."], correct: 0 },
        { question: "Complete: He tried to ___ his money, but the website asked him for a fee.", options: ["retire", "remove out", "withdraw"], correct: 2 },
        { question: "A firm rings the victim and offers to recover the money for a small payment. What is this likely to be?", options: ["A free service from the bank.", "A recovery scam.", "The next step in the police investigation, for a small fee."], correct: 1 },
        { question: "Which sentence keeps the blame away from the victim?", options: ["You were a bit naive, but it could happen to anyone.", "Next time, please be more careful with your savings.", "The people who did this are professionals."], correct: 2 },
      ],
    },
    practice: {
      key: "police-cyber-fraud-victim",
      inPerson: true,
      title: "Interview Stephen without blame",
      brief:
        "Stephen Doyle, an Irish engineer who lives near Alicante, has come to the police station. All you know is that he lost money on an investment website called Brightvale Capital. Today you take his first account. He'll get a written copy of his report before he leaves, and you'll ring him on Friday with an update. He has said he's happy to speak English, and an interpreter is available if he prefers.",
      mission: "Put him at ease, find out how it began, what he paid and what he has kept, warn him about a second fraud and be honest about the money.",
      mustUse: ["You're not to blame.", "How did you first come across them?", "Please don't delete anything, even if it's hard to look at.", "I can't promise you'll get the money back"],
      steps: [
        "Put Stephen at ease and take the blame away",
        "Ask how it all started, with open questions",
        "Find out what he paid, when and how",
        "Ask what he has kept and protect it",
        "Check for new contact and warn him",
        "Be honest about the money and explain what's next",
      ],
      notes: [
        [
          ["First words", "Thank you for coming in. Take your time."],
          ["No blame", "The people who did this are professionals"],
          ["Language", "You can have an interpreter if you prefer"],
        ],
        [
          ["Open question", "How did you first come across them?"],
          ["Keep him talking", "What happened after that?"],
        ],
        [
          ["Ask", "How much did you send, and when?"],
          ["Then", "How did you pay: by bank transfer, or another way?"],
          ["Also", "Did you ever try to withdraw any money?"],
        ],
        [
          ["Ask", "What have you still got: messages, emails, receipts?"],
          ["Protect it", "Please keep it all exactly as it is"],
        ],
        [
          ["Ask", "Has anyone offered to get your money back?"],
          ["If so", "Please don't pay them. It may be another scam."],
        ],
        [
          ["The money", "I can't promise you'll get it back"],
          ["Today", "You'll get a written copy of your report"],
          ["Friday", "I'll ring you with an update"],
          ["Support", "There's a victim support office, if you'd like that"],
        ],
      ],
      stance: [
        ["Your goal", "A clear first account, from someone who feels respected"],
        ["You can offer", "A copy of the report, a call on Friday, victim support"],
        ["Avoid", "'Why did you...?', and any promise about the money"],
      ],
      characterName: "Stephen Doyle",
      characterRole: "Engineer, victim of an investment fraud",
      voiceId: "kU1Fu9pyfEvPnMpoV67R",
      firstMessage: "Thanks for seeing me. To be honest, I nearly turned round at the door. I feel a bit ridiculous sitting here.",
      persona: "Stephen Doyle, 52, a civil engineer from Cork who has lived near Alicante for six years. Intelligent, organised and deeply embarrassed. He hides it behind dry remarks. He gets clearer and warmer as he feels respected.",
      scenario:
        FACE_TO_FACE + REAL +
        "You are in a quiet interview room at a police station in Alicante, reporting a crime. Facts, one per good question: in August you saw an advert on social media for Brightvale Capital; the next day an 'adviser' called Daniel rang you, and after that he wrote or rang almost every day; you began with 250 euros; by November you had sent 62,000 euros in total, by four bank transfers and one last payment of 18,000 euros in crypto on 14 November; the website showed a profit of 140,000; when you tried to withdraw it, they asked for 9,000 euros in 'tax', and you stopped; you told your bank on Monday; you still have the messages and two recorded calls, but you were going to delete everything tonight; yesterday a 'recovery company' rang and offered to get the money back for 900 euros. You haven't paid them.",
      learnerGoal:
        "The learner must put you at ease without blaming you, get your story with open questions, establish what you paid and how, make sure you keep the evidence, warn you about the recovery company, and be honest that you may not get the money back while explaining what happens next.",
      behaviour:
        B2 +
        "Start ashamed and brief. Give one or two facts per question, and more when the question is open and kind.\nObjection one, early: 'You must think I'm an idiot. I'm an engineer, for heaven's sake.' Relax if they take the blame away. If they ask why you didn't check or say you should have known, go quiet: 'Yes. Well. I've asked myself that.'\nIf they ask what you have kept, say that you're planning to delete it all tonight. Agree to keep it if they ask you to.\nMention the recovery company only if they ask about new contact. If nobody asks, say near the end: 'At least there's a firm that says they can get it back.' Accept their warning.\nObjection two, near the end: 'Be straight with me. Will I get my money back?' Respect an honest answer. If they promise you'll get it back, ask: 'Can you really promise that?'\nWhen they have explained what happens next, say: 'Thank you. That's the first straight answer I've had in months.' and end. If something is missing after four and a half minutes, say you need some air and end.",
      skillCriteria: [
        "Puts Stephen at ease and makes it clear he isn't to blame.",
        "Uses open questions to find out how the fraud began.",
        "Establishes how much he paid, when and by what means.",
        "Finds out what evidence he has and asks him to keep it.",
        "Checks for new contact and warns him about the recovery offer.",
        "Is honest that the money may not come back and explains the next steps.",
      ],
    },
    imageAlt: "A police officer listens calmly to an embarrassed man in his fifties, with a glass of water and a phone on the table between them.",
    imageScene: "Single scene in a quiet, softly lit interview room: an attentive Spanish woman police officer of 36 in plain clothes leaning slightly forward with open hands, a notebook with blank pages beside her, and an Irish man of 52 in a neat jacket looking down at a phone with a blank screen, a glass of water in front of him, warm light coming through the blinds",
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    slug: "urgent-call-to-a-foreign-bank",
    section: SECTION,
    order: 2,
    free: false,
    duration: "25 min",
    title: "An Urgent Call to a Foreign Bank | aprendoingles.online",
    h1: "An urgent call to a foreign bank",
    metaDescription:
      "Call a foreign bank's fraud desk in English: prove who you are, give the key details, ask what they can do now and what they need. B2, with voice practice.",
    description: "Prove who you are, give the details in order and find out what the bank can do right now.",
    intro:
      "The money left this morning, and it isn't going to sit there admiring the view. You ring the bank that received it. The person who answers has two sensible problems: they can't see your badge, and they can't discuss their customer. Neither is rudeness. Solve the first by letting them call you back through an official number. Solve the second by asking for action, not information. And have the amount, the time and the account number in front of you, because 'about fifty thousand' won't find a payment.",
    vocabulary: [
      { term: "Fraud desk", definition: "The team in a bank that deals with suspected fraud.", example: "Could you put me through to the fraud desk?" },
      { term: "Switchboard", definition: "The main phone number of an organisation, where someone connects your call.", example: "Ring the switchboard and ask for our unit." },
      { term: "Account holder", definition: "The person or company whose name is on the account.", example: "The bank won't discuss the account holder over the phone." },
      { term: "Funds", definition: "Money, in formal or banking English. Plural.", example: "The funds arrived at ten o'clock this morning." },
      { term: "To recall a payment", definition: "To ask the receiving bank to send a payment back. It's a request, not a guarantee.", example: "The victim's bank has already tried to recall the payment." },
      { term: "To freeze an account", definition: "To stop money from leaving an account, usually by official order.", example: "We may need a court order to freeze the account." },
      { term: "As a matter of urgency", definition: "Very soon, before other things. Formal, and stronger than 'soon'.", example: "Please review this payment as a matter of urgency." },
    ],
    keyPhrases: [
      { phrase: "I'm calling about a fraudulent transfer that reached your bank this morning.", translation: "Stolen money was sent to an account with you a few hours ago.", context: "One sentence, and they know why you're ringing and why it's urgent." },
      { phrase: "Don't take my word for it: call me back through our official switchboard.", translation: "Check who I am by ringing the public number of the police.", context: "They should find the number themselves. Offer it before they ask." },
      { phrase: "I'm not asking for customer details at this stage.", translation: "For now, I don't need you to tell me who the account belongs to.", context: "Removes the main objection. The formal request comes later." },
      { phrase: "Is there anything you can do right now under your own rules?", translation: "What does your bank allow you to do today, before you get an order?", context: "You're not giving orders. You're opening a door." },
      { phrase: "What exactly do you need from us in writing, and by when?", translation: "Tell me which document you want and the deadline.", context: "Two answers you must not hang up without." },
      { phrase: "Could I have a reference number and a direct contact?", translation: "Please give me a case number and someone I can ring.", context: "Otherwise tomorrow you'll explain it all again from zero." },
    ],
    exercise: {
      instruction: "Choose the best option for a call to a bank.",
      questions: [
        { question: "The bank employee doubts that you're a police officer. What do you say?", options: ["You have to believe me, because this is extremely urgent.", "I'll send you a photo of my badge.", "Call me back through our official switchboard."], correct: 2 },
        { question: "Complete: Please review the payment as a ___ of urgency.", options: ["case", "matter", "question"], correct: 1 },
        { question: "Which description helps the bank find the payment?", options: ["48,300 euros, sent at 9:40 this morning, to the account ending in 7714.", "A very big transfer that a Spanish company sent to your bank some time today.", "Quite a lot of money from a Spanish company."], correct: 0 },
        { question: "The bank can't discuss its customer. What's the best answer?", options: ["Then you're protecting a criminal, and I'll have to mention that in my report.", "Just tell me the name, nobody will know.", "I understand. I'm asking you to review the payment, not to tell me about the customer."], correct: 2 },
        { question: "'To recall a payment' means...", options: ["to ask for it to be sent back", "to remember when it was made", "to ring someone about it again"], correct: 0 },
      ],
    },
    practice: {
      key: "police-cyber-bank-call",
      title: "Get Erik to act today",
      brief:
        "It's 12:30. This morning at 9:40, a company in Murcia paid a fake invoice: 48,300 euros went to an account at Nordhall Bank, in Stockholm. The account number ends in 7714 and the payment reference is 'Invoice 2291'. The company's own bank asked for the payment back at 11:15. You work in the Economic Crime Unit in Murcia, and you ring Nordhall's fraud desk.",
      mission: "Let him check who you are, give the details, get the bank to review the payment now, and find out what it needs from you and by when.",
      mustUse: ["I'm calling about a fraudulent transfer that reached your bank this morning.", "I'm not asking for customer details at this stage.", "Is there anything you can do right now under your own rules?", "What exactly do you need from us in writing, and by when?"],
      steps: [
        "Say who you are and why you're calling",
        "Let the bank check your identity",
        "Give the payment details in order",
        "Ask for action now, not for customer information",
        "Find out what they need in writing, and when",
        "Get a reference number and a direct contact",
      ],
      notes: [
        [
          ["You", "I'm from the Economic Crime Unit in Murcia, Spain"],
          ["The reason", "A fraudulent transfer that reached your bank this morning"],
        ],
        [
          ["Offer", "Call me back through our official switchboard"],
          ["Better still", "Please find the number yourselves on the official website"],
        ],
        [
          ["Amount", "48,300 euros, sent at 9:40 this morning"],
          ["Account", "The account number ends in 7714"],
          ["Reference", "Invoice 2291"],
          ["Already done", "Their bank asked for the payment back at 11:15"],
        ],
        [
          ["Make it clear", "I'm not asking for customer details at this stage"],
          ["Ask", "What can you do now under your own rules?"],
        ],
        [
          ["Ask", "What do you need from us in writing?"],
          ["Don't forget", "By when, and where should we send it?"],
        ],
        [
          ["Ask", "Could I have a reference number?"],
          ["And", "Who can I ring directly this afternoon?"],
        ],
      ],
      stance: [
        ["Your goal", "The payment reviewed today, before the money moves"],
        ["You can offer", "A formal request in writing this afternoon"],
        ["Don't", "Demand the customer's name or give the bank orders"],
      ],
      characterName: "Erik Sandberg",
      characterRole: "Fraud desk, Nordhall Bank, Stockholm",
      voiceId: "QiXK9tnNgbiiVrsXurVo",
      firstMessage: "Nordhall Bank, fraud desk, Erik speaking. How can I help you?",
      persona: "Erik Sandberg, 41, a senior analyst on the fraud desk of a bank in Stockholm. Calm, careful and helpful within his rules. He has been tricked by a false police officer on the phone before, and he hasn't forgotten it.",
      scenario:
        PHONE + REAL +
        "You know nothing about this payment until they give you the details. When you have the amount and the account number, you find it on your screen. Facts, only if asked: under the bank's own rules you can start an urgent review now, and the payment can't move while the review is open, until six this evening; to go further, the bank needs a formal written request from the competent authority by four o'clock today, sent to the fraud desk's secure address, which you'll pass on through their switchboard once your colleague has finished the identity check; your reference is F-D-5-0-8-3; you're on the direct line until six, and after that it's the night desk.",
      learnerGoal:
        "The learner must explain why they're calling, offer a safe way to check their identity, give precise payment details, ask you to act now without asking for customer information, and leave with the document, deadline, reference and contact.",
      behaviour:
        B2 +
        "Objection one, after their first explanation: 'I'm sorry, but anyone can say they're the police. How do I know it's really you?' Accept an offer to call back through an official number, and say: 'Good. A colleague is checking that number now, so carry on.' If they get annoyed or offer only a badge number, say that isn't enough.\nAsk for whatever is missing: exact amount, time, last digits of the account.\nObjection two, once you've found it: 'I can see the payment, but I can't tell you anything about our customer, or what's in the account.' Accept if they say they aren't asking for that. If they insist on a name, repeat politely that you can't.\nExplain what the bank can do now only if they ask what is possible. If they order you to freeze the account, answer: 'I can't take that as an instruction over the phone.'\nGive the document, the deadline, the reference and the contact only when they ask, one or two at a time.\nWhen they have the deadline and a reference, say: 'I'm starting the review now. I'll wait for your request.' and end. If something is missing after four and a half minutes, say you must start on it with what you have and end.",
      skillCriteria: [
        "Says who they are and why the call is urgent in one or two sentences.",
        "Offers a safe way to check their identity, without getting annoyed.",
        "Gives the amount, time, account and reference clearly.",
        "Asks for action under the bank's rules, not for customer information.",
        "Finds out what is needed in writing and the deadline.",
        "Gets a reference number and a direct contact.",
      ],
    },
    imageAlt: "A police officer on the phone checks payment details while a bank analyst in another country looks closely at his screen.",
    imageScene: "Split scene with a thin golden diagonal divider, linked by a dotted golden sound-wave line. Left side: a focused Spanish man of 34, a plain-clothes police officer, on a desk phone in a busy office, one finger on a printed sheet with blank lines. Right side: a calm man of 41 with glasses and a headset in a modern bank office, tall windows with northern light, looking closely at a screen that shows only plain golden shapes",
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    slug: "deepfake-ceo-scam-talking-to-the-company",
    section: SECTION,
    order: 3,
    free: false,
    duration: "25 min",
    title: "A Deepfake CEO Scam: Talking to the Company | aprendoingles.online",
    h1: "A deepfake CEO scam: talking to the company",
    metaDescription:
      "Speak to a company after a deepfake CEO scam: the bank first, then the timeline, the evidence and the employee who paid. B2, with voice practice.",
    description: "Get the bank told, build the timeline, save the evidence and look after the employee who paid.",
    intro:
      "The boss appeared on a video call, asked for an urgent payment and swore everyone to secrecy. The boss was on a plane at the time. When you arrive, the company will want three things: to keep it quiet, to clean the computers and to find someone to be angry with. You need the opposite of all three. Get the bank told first. Then ask for the story in order, keep the machines as they are, and speak to the person who paid as a source of information, not as the office villain.",
    vocabulary: [
      { term: "Deepfake", definition: "Video, audio or an image made or changed with AI so that it looks or sounds real.", example: "The face on the call was a deepfake." },
      { term: "To impersonate", definition: "To pretend to be another person in order to deceive.", example: "Someone impersonated the chief executive on a video call." },
      { term: "To fall for", definition: "To believe a trick. Don't say it to the victim's face.", example: "Anyone could fall for a call like that." },
      { term: "Evidence", definition: "Anything that helps to show what happened. Uncountable: 'some evidence', 'a piece of evidence', never 'evidences'.", example: "The messages are an important piece of evidence." },
      { term: "To wipe", definition: "To delete everything on a computer or phone.", example: "Please don't let anyone wipe the laptop." },
      { term: "Account", definition: "A person's version of what happened. Yes, also the thing you have at a bank.", example: "Her account of the call was very clear." },
      { term: "Red flag", definition: "A warning sign.", example: "Being told to keep it secret was a red flag." },
    ],
    keyPhrases: [
      { phrase: "First things first: has your bank been told?", translation: "Before anything else, does the bank know about this?", context: "If the answer is no, the rest of your questions can wait five minutes." },
      { phrase: "Walk me through the call, step by step.", translation: "Tell me what happened on the call, in order.", context: "Better than ten small questions. Take notes and don't interrupt." },
      { phrase: "Please leave her laptop exactly as it is. It may hold evidence.", translation: "Nobody should clean, reset or use that computer.", context: "An instruction plus a reason. IT teams love a clean machine." },
      { phrase: "I understand you'd like to keep this quiet, but time matters more right now.", translation: "I see why you're worried about people finding out, but we have to be quick.", context: "Recognise the worry first. Then give your priority." },
      { phrase: "Do you still have the invitation, the messages or a recording?", translation: "Which parts of the contact have you kept?", context: "Give examples. People forget the invitation." },
      { phrase: "I'd like to hear her account while it's still fresh.", translation: "I want to talk to her soon, before the details fade.", context: "It asks for a conversation. It doesn't sound like an accusation." },
    ],
    exercise: {
      instruction: "Choose the best option for your visit to the company.",
      questions: [
        { question: "The payment was made yesterday. What do you ask first?", options: ["Has your bank been told?", "Who chose this video call system for the company?", "Could you explain how deepfake technology works?"], correct: 0 },
        { question: "Which sentence is correct?", options: ["We found several evidences.", "We found an evidence.", "We found several pieces of evidence."], correct: 2 },
        { question: "The IT team wants to reset the laptop. What do you say?", options: ["Good idea, it's safer to start again with a clean machine.", "Please leave it exactly as it is. It may hold evidence.", "Do it, but take a photo first."], correct: 1 },
        { question: "'I'd like to hear her account' means that you want...", options: ["to know what happened from her point of view", "to check her bank details and her latest payments", "to listen to her voicemail"], correct: 0 },
        { question: "The manager says: 'How could she be so stupid?' What's the best reply?", options: ["I was wondering the same thing, to be honest with you.", "These calls can be very convincing. Her account will help us.", "You should dismiss her."], correct: 1 },
      ],
    },
    practice: {
      key: "police-cyber-deepfake-ceo",
      inPerson: true,
      title: "Talk Claire through the first hour",
      brief:
        "You're at the Valencia office of Aldersea Foods. Claire Ashworth, the finance director, rang the police at nine this morning. Yesterday afternoon, Nuria, who works in accounts, joined a video call with someone who looked and sounded like the chief executive, and then paid 214,000 euros to an account she didn't know. The real chief executive was on a flight. That's all you've been told.",
      mission: "Make sure the bank is told now, get the timeline, stop the laptop from being wiped, find out what evidence there is and arrange to speak to Nuria.",
      mustUse: ["First things first: has your bank been told?", "Walk me through the call, step by step.", "Please leave her laptop exactly as it is.", "I'd like to hear her account while it's still fresh."],
      steps: [
        "Check whether the bank knows, and get it told",
        "Get the timeline of the call and the payment",
        "Find out what messages or recordings they have",
        "Protect the laptop and explain why",
        "Answer the worry about keeping it quiet",
        "Arrange to speak to Nuria, without blaming her",
      ],
      notes: [
        [
          ["Ask", "Has your bank been told?"],
          ["If not", "Please ring them now, before we go on"],
          ["The amount", "214,000 euros, paid yesterday afternoon"],
        ],
        [
          ["Ask", "Walk me through the call, step by step"],
          ["Then", "What time was the call, and when was the payment?"],
          ["Listen for", "Was there anything strange about it?"],
        ],
        [
          ["Ask about", "The invitation, the messages, a recording"],
          ["Then", "Please keep everything and send us copies"],
        ],
        [
          ["Ask", "Where's her laptop now?"],
          ["The reason", "It may hold evidence"],
        ],
        [
          ["Recognise it", "I understand you'd like to keep this quiet"],
          ["Be honest", "We're discreet, but I can't promise total secrecy"],
          ["Your priority", "Time matters more right now"],
        ],
        [
          ["Ask", "Could I speak to Nuria this morning?"],
          ["No blame", "These calls can be very convincing"],
        ],
      ],
      stance: [
        ["Your goal", "The bank told, the evidence safe and Nuria heard"],
        ["You can offer", "A discreet visit and a short, calm talk with Nuria"],
        ["Avoid", "Promising total secrecy or judging the employee"],
      ],
      characterName: "Claire Ashworth",
      characterRole: "Finance director, Aldersea Foods",
      voiceId: "pFZP5JQG7iQjIQuC4Bku",
      firstMessage: "Thank you for coming so quickly. Do sit down. I still can't quite believe it. It looked exactly like Paul, apparently.",
      persona: "Claire Ashworth, 49, finance director of the Spanish branch of a British food company. Efficient, controlled and frightened of what head office will say. She calms down when someone gives her a clear order of priorities.",
      scenario:
        FACE_TO_FACE + REAL +
        "You're in your office in Valencia. It's ten in the morning. You found out at half past eight, when Paul, the real chief executive, landed and knew nothing about any call. Facts, one or two per question: you haven't told the bank yet, because you rang the police first; Nuria got an email invitation yesterday at four, from an address with one letter changed; the call started at ten past four and lasted twelve minutes; 'Paul' said it was a secret company purchase and that she mustn't tell you; the picture froze twice and he didn't answer when she asked about his trip; she made the payment at twenty-five to five; the account details came by chat after the call; there's no recording, but you have the invitation and the chat; Nuria is upstairs, very upset.",
      learnerGoal:
        "The learner must make sure the bank is told at once, get a clear timeline, find out what evidence exists, stop the laptop from being reset, answer your wish for secrecy honestly, and arrange to speak to Nuria without blaming her.",
      behaviour:
        B2 +
        "If they ask about the bank, admit you haven't told them and agree at once: 'I'll message my deputy to ring them this second.' If they haven't asked after two minutes, mention it yourself: 'Should I have told the bank, by the way?'\nAnswer questions about the call in order, but only what they ask.\nObjection one: 'Our IT team wants to reset her laptop at eleven, so she can work again. That's safer, surely?' Agree to stop it if they ask you to leave it and give a reason.\nObjection two: 'Can we keep this off the record? If our clients hear about it, we're finished.' Accept an honest answer that shows understanding. If they promise that nobody will ever know, look doubtful: 'Can you guarantee that?'\nIf they ask for Nuria, say: 'She's in tears. Frankly, I don't know how she believed it.' Soften if they defend her or explain why they need her.\nWhen the bank, the laptop and the talk with Nuria are settled, say: 'Right. I'll take you up to see her.' and end. If something is missing after four and a half minutes, say head office is ringing and end.",
      skillCriteria: [
        "Makes the bank the first priority.",
        "Gets a clear timeline of the call and the payment.",
        "Finds out which messages, invitations or recordings exist.",
        "Stops the laptop from being reset and gives the reason.",
        "Answers the wish for secrecy with understanding and without false promises.",
        "Arranges to speak to the employee without blaming her.",
      ],
    },
    imageAlt: "A police officer raises a calm hand to stop a laptop from being taken away while a worried finance director picks up the phone.",
    imageScene: "Single scene in a bright modern office in Valencia: a calm Spanish man of 40, a plain-clothes police officer, one hand gently raised over a closed laptop on the desk, and an elegant British woman of 49 standing opposite him, worried, picking up a desk phone; on the wall screen behind them, a faint golden human silhouette that breaks into small squares",
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    slug: "speaking-to-a-suspected-money-mule",
    section: SECTION,
    order: 4,
    free: false,
    duration: "25 min",
    title: "Speaking to a Suspected Money Mule | aprendoingles.online",
    h1: "Speaking to a suspected money mule",
    metaDescription:
      "Interview a suspected money mule in English: explain rights in plain words, ask open questions and avoid judging or promising. B2, with voice practice.",
    description: "Explain rights in plain words, ask open questions and don't promise how it will end.",
    intro:
      "A money mule moves stolen money through their own account. Some know exactly what they're doing. Others think they've found a very easy job. You don't know which one is sitting in front of you, and that's the whole point of the conversation. So there are no tricks here. Say why they're there, make sure they understand their rights and ask questions that don't contain the answer. 'You knew it was stolen, didn't you?' tells you what you think. 'What did you think the money was for?' tells you what they thought.",
    vocabulary: [
      { term: "Money mule", definition: "A person who receives stolen money and passes it on, knowingly or not.", example: "Criminals often recruit money mules on social media." },
      { term: "Suspect", definition: "Someone the police think may have committed a crime. Noun: SUS-pect. Verb: sus-PECT.", example: "A suspect has the right to a lawyer." },
      { term: "To remain silent", definition: "To choose not to speak or answer. Formal; in plain words, 'you don't have to answer'.", example: "You have the right to remain silent." },
      { term: "Statement", definition: "What a person tells the police officially. In this context, not a 'declaration'.", example: "Would you like to read your statement before you sign it?" },
      { term: "Unwittingly", definition: "Without knowing or realising it.", example: "Some people move stolen money unwittingly." },
      { term: "Cut", definition: "The share of the money that someone keeps. Informal.", example: "He was told he could keep a small cut." },
      { term: "To be charged with", definition: "To be formally accused of a crime. The preposition is 'with', not 'of'.", example: "She hasn't been charged with anything." },
    ],
    keyPhrases: [
      { phrase: "You're not under arrest, and you can stop answering at any time.", translation: "You haven't been detained, and you decide when to stop talking.", context: "Only if it's true, of course. Say it before the first question." },
      { phrase: "You don't have to answer, and your silence can't be used against you.", translation: "Saying nothing is your right, and it doesn't count as a sign of guilt.", context: "The plain version of 'the right to remain silent'. Use both." },
      { phrase: "In your own words, how did this job come about?", translation: "Tell me your way: how did you get this job?", context: "Open and neutral. It doesn't call the job fake." },
      { phrase: "What did you think the money was for?", translation: "At the time, what reason did you have in mind?", context: "Asks what they believed, without suggesting an answer." },
      { phrase: "Let me check that I've understood you correctly.", translation: "I'll repeat it, and you tell me if it's right.", context: "Then use their words, not your conclusions." },
      { phrase: "That's not for me to decide, but I do want to hear your side.", translation: "Somebody else will judge that. My job is to listen to your version.", context: "For 'Am I in trouble?'. No promise and no threat." },
    ],
    exercise: {
      instruction: "Choose the fairest and clearest option.",
      questions: [
        { question: "Which question is neutral?", options: ["You knew it was stolen, didn't you?", "What did you think the money was for?", "Why did you help criminals?"], correct: 1 },
        { question: "Complete: She hasn't been charged ___ anything.", options: ["of", "for", "with"], correct: 2 },
        { question: "The suspect asks: 'If I don't answer, will I look guilty?' What do you say?", options: ["You don't have to answer, and your silence can't be used against you.", "Well, innocent people usually prefer to talk and explain everything to us.", "It depends on how long you stay silent."], correct: 0 },
        { question: "'He did it unwittingly' means that he...", options: ["did it because someone forced him to", "did it in a clever way", "didn't realise what he was doing"], correct: 2 },
        { question: "He asks: 'I'm going to be fine, right?' What's the best answer?", options: ["Yes, you'll be fine, as long as you tell me absolutely everything.", "That's not for me to decide, but I do want to hear your side.", "No, you're in serious trouble."], correct: 1 },
      ],
    },
    practice: {
      key: "police-cyber-money-mule",
      inPerson: true,
      title: "Hear Ryan's side of the story",
      brief:
        "Ryan Cooper, a 22-year-old exchange student in Zaragoza, has come to the station because you asked him to. In October, three transfers from fraud victims reached his bank account: 7,400 euros in total. Most of it was sent on, and his bank has blocked the account. He's a suspect, but he isn't under arrest. He has his rights in writing and has already spoken in private with his lawyer, Marta Gil. She's sitting next to him, and an interpreter is in the room.",
      mission: "Explain why he's here and what his rights are, find out how the job came about and what he believed, and don't judge him or promise him anything.",
      mustUse: ["You don't have to answer, and your silence can't be used against you.", "In your own words, how did this job come about?", "What did you think the money was for?", "That's not for me to decide, but I do want to hear your side."],
      steps: [
        "Explain why he's here and his situation",
        "Go over his rights in plain words",
        "Ask how the job came about",
        "Ask what he did and what he believed",
        "Check your understanding in his own words",
        "Close without judging or promising anything",
      ],
      notes: [
        [
          ["The reason", "Three transfers reached your account in October"],
          ["The problem", "The money came from victims of fraud"],
          ["His situation", "You're a suspect, but you're not under arrest"],
        ],
        [
          ["Silence", "You don't have to answer my questions"],
          ["Lawyer", "You can speak to your lawyer whenever you like"],
          ["Language", "The interpreter is here if you need her"],
          ["Check", "Is that clear, or shall I explain it again?"],
        ],
        [
          ["Open question", "In your own words, how did this job come about?"],
          ["Follow up", "Who were you in contact with, and how?"],
        ],
        [
          ["The transfers", "What did you do when the money arrived?"],
          ["What he believed", "What did you think the money was for?"],
          ["Messages", "Have you still got the messages?"],
        ],
        [
          ["Start with", "Let me check that I've understood you correctly"],
          ["Then", "Repeat his words, not your conclusions"],
        ],
        [
          ["If he asks", "That's not for me to decide"],
          ["Statement", "You can read it with your lawyer before signing"],
        ],
      ],
      stance: [
        ["Your goal", "Understand what happened and what he knew"],
        ["You can offer", "Breaks, time with his lawyer and clear explanations"],
        ["Never", "Trick him, press him or promise him a result"],
      ],
      characterName: "Ryan Cooper",
      characterRole: "Exchange student, suspected money mule",
      voiceId: "bIHbv24MWmeRgasZH58o",
      firstMessage: "Hi. So, my lawyer says I should listen first. Can you just tell me what this is about?",
      persona: "Ryan Cooper, 22, a business student from the United States on an exchange year in Zaragoza. Polite, nervous and talkative when he relaxes. He needed money for rent and is slowly realising what he took part in.",
      scenario:
        FACE_TO_FACE + REAL +
        "You're in an interview room at a police station. Your lawyer, Marta Gil, is next to you and says nothing unless you ask for her; an interpreter is also there. Speak only as Ryan. Facts, one or two per question: in September you got a message on social media offering a part-time job as a 'payments assistant'; your contact called himself Kevin, and you never met him or spoke to him; there was no contract; three payments came into your account, you sent most of the money on to accounts he gave you and you kept 370 euros in total; you thought it was for a company that sold furniture online; you had a doubt when he asked you not to tell the bank, and you still did the last one; you stopped when the bank blocked your account; you still have all the messages.",
      learnerGoal:
        "The learner must explain why you're here and your rights in plain language, get your account with open and neutral questions, check they've understood, and avoid both judging you and promising a result.",
      behaviour:
        B2 +
        "Listen first. Before you answer anything about the money, you want to know why you're there and what your rights are; if they skip the rights, ask: 'Do I have to answer that?'\nObjection one, early: 'If I don't answer something, does that make me look guilty?' Relax if they say clearly that it doesn't. If they push you, say: 'I think I'd like a minute with my lawyer.' and go on only if they agree at once.\nTell the story bit by bit when questions are open. Mention your doubt about the bank only if they ask what you thought or whether anything worried you.\nIf a question accuses you, close up: 'That's not what I said.'\nObjection two, later: 'But I didn't know! I just did what the job said. So I'm going to be OK, right?' Respect an honest answer with no promise. If they promise you'll be fine, look at your lawyer and say: 'Can you put that in writing?'\nIf they get a detail wrong when they sum up, correct it.\nWhen they've checked your story and told you what happens now, say: 'OK. I've still got the messages. I'll talk to my lawyer about giving you those.' and end. If something is missing after four and a half minutes, say you'd like a break and end.",
      skillCriteria: [
        "Explains why Ryan is there and that he's a suspect but not under arrest.",
        "Explains his rights in plain words and checks that he understands.",
        "Asks open, neutral questions about how the job came about.",
        "Finds out what he did and what he believed, without accusing him.",
        "Checks understanding by repeating his account.",
        "Neither judges him nor promises how the case will end.",
      ],
    },
    imageAlt: "A police officer explains a sheet of paper to a nervous student, who sits beside his lawyer while an interpreter takes notes.",
    imageScene: "Single scene in a plain, well-lit interview room: a fair, calm Spanish woman police officer of 45 in plain clothes showing a blank sheet of paper to a nervous young man of 22 in a hooded sweatshirt; next to him, a composed woman lawyer of 50 with an open folder, and at the end of the table a woman interpreter of 35 with a notebook with blank pages",
  },

  // ───────────────────────── 5 ─────────────────────────
  {
    slug: "asking-a-provider-to-preserve-electronic-evidence",
    section: EVIDENCE,
    order: 5,
    free: false,
    duration: "25 min",
    title: "Asking a Provider to Preserve Electronic Evidence | aprendoingles.online",
    h1: "Asking a provider to preserve electronic evidence",
    metaDescription:
      "Talk to an online provider about a preservation order: which data, which dates, what's missing and what comes next. B2, with voice practice.",
    description: "Explain what must be kept, for which dates, and fix what's missing in the paperwork.",
    intro:
      "Electronic evidence has a short life. It doesn't have to be destroyed by a genius: an automatic clean-up on a Sunday night will do. That's why 'keep it' comes before 'give it to me'. In the EU, a European Preservation Order asks a provider to keep the data for sixty days, and that can be extended by thirty. A police officer can't simply sign one: except in certain emergencies, a judge or prosecutor has to issue it or approve it first. What you can do is ring the provider, make sure it has arrived and answer questions before a missing date becomes a missing month.",
    vocabulary: [
      { term: "To preserve", definition: "To keep data safe and unchanged. It doesn't mean handing it over.", example: "Please preserve the messages until the next order arrives." },
      { term: "To produce", definition: "In legal English, to hand over documents or data when you are ordered to.", example: "The provider must produce the data within ten days." },
      { term: "To issue", definition: "To make an official document and send it out.", example: "The order was issued by a prosecutor in Alicante." },
      { term: "Subscriber data", definition: "Who the customer is: name, address, email, phone or payment details.", example: "Subscriber data may tell us who opened the account." },
      { term: "Traffic data", definition: "Information around a message, such as the time, the sender or the device's location. Not what it says.", example: "Traffic data shows when the message was sent." },
      { term: "Content data", definition: "What is inside: text, voice, images or video.", example: "Content data includes the emails themselves." },
      { term: "Time range", definition: "The period between two dates or times. Say which time zone.", example: "The time range is the first to the thirtieth of November." },
    ],
    keyPhrases: [
      { phrase: "I'm following up on a preservation order that reached you this morning.", translation: "I'm ringing about the order to keep data that you received today.", context: "You 'follow up on' something you've already sent." },
      { phrase: "At this stage, we need you to preserve the data, not to produce it.", translation: "For now, just keep it. You don't have to send us anything.", context: "Clears up the most common misunderstanding in one go." },
      { phrase: "The order covers subscriber, traffic and content data for two accounts.", translation: "It includes who the user is, when they connected and what they wrote.", context: "Name the categories. 'Everything' isn't a category." },
      { phrase: "You're right, that's missing. I'll have it corrected in writing today.", translation: "Good point. You'll get an official correction before the day ends.", context: "Don't fix an official order by word of mouth." },
      { phrase: "In the meantime, could you preserve what you can already identify?", translation: "Until the correction arrives, please keep the data you can find.", context: "Buys time. It's a request, so make it sound like one." },
      { phrase: "A separate request to produce the data will follow.", translation: "Later, you'll get another document asking you to hand it over.", context: "Tells them this isn't the end of the story." },
    ],
    exercise: {
      instruction: "Choose the best option for a call to a provider.",
      questions: [
        { question: "What does a preservation order ask the provider to do?", options: ["To delete the account.", "To send all the data to the police at once, without a further order.", "To keep the data so that it isn't lost."], correct: 2 },
        { question: "Which one is traffic data?", options: ["The time a message was sent.", "The text of an email.", "The customer's date of birth."], correct: 0 },
        { question: "Complete: I'm following up ___ an order that reached you this morning.", options: ["to", "on", "for"], correct: 1 },
        { question: "The provider says a date is missing from the order. What's the best reply?", options: ["Just write in the dates you prefer, and we'll say that they were there.", "You're right. I'll have it corrected in writing today.", "It's only a detail, never mind."], correct: 1 },
        { question: "'To produce data' in a legal document means...", options: ["to hand it over", "to create it", "to print it on paper"], correct: 0 },
      ],
    },
    practice: {
      key: "police-cyber-preserve-evidence",
      title: "Make sure Niamh keeps the data",
      brief:
        "Two email accounts were used to deceive the victims of Brightvale Capital, a fake investment website: 'brightvale.support' and 'brightvale.payments'. The provider is Postwren, whose legal representative is in Dublin. This morning the prosecutor's office sent Postwren a European Preservation Order for subscriber, traffic and content data from 1 to 30 November, UTC time. It lasts sixty days, and the prosecutor can extend it by thirty. You ring to check that everything is clear.",
      mission: "Confirm that the order has arrived, explain what must be kept, solve the problem Niamh finds and tell her what will happen next.",
      mustUse: ["I'm following up on a preservation order that reached you this morning.", "At this stage, we need you to preserve the data, not to produce it.", "I'll have it corrected in writing today.", "A separate request to produce the data will follow."],
      steps: [
        "Say why you're calling and check it has arrived",
        "Explain that they should keep the data, not send it",
        "Go over the accounts, the data and the dates",
        "Listen to the problem and offer a written correction",
        "Ask them to preserve what they can meanwhile",
        "Explain the sixty days and what comes next",
      ],
      notes: [
        [
          ["Open with", "I'm following up on a preservation order"],
          ["Ask", "Can you confirm that it has arrived?"],
        ],
        [
          ["Keep", "Please preserve the data"],
          ["Not yet", "You don't need to send us anything now"],
        ],
        [
          ["Accounts", "brightvale.support and brightvale.payments"],
          ["Data", "Subscriber, traffic and content data"],
          ["Dates", "1 to 30 November, UTC time, for both accounts"],
        ],
        [
          ["Ask", "What exactly is missing?"],
          ["Who corrects it", "The prosecutor's office will send it in writing"],
          ["When", "Today"],
        ],
        [
          ["Ask politely", "Could you preserve what you can already identify?"],
          ["The reason", "We're worried that data may be deleted"],
        ],
        [
          ["How long", "Sixty days, and the prosecutor can add thirty"],
          ["Next", "A separate request to produce the data"],
          ["Case details", "I'm afraid I can't discuss the case itself"],
        ],
      ],
      stance: [
        ["Your goal", "Nothing gets deleted while the paperwork is corrected"],
        ["You can offer", "A written correction today, from the prosecutor's office"],
        ["Don't", "Change the order by phone or discuss the case"],
      ],
      characterName: "Niamh Corrigan",
      characterRole: "Legal requests team, Postwren, Dublin",
      voiceId: "63T2Z5X6a8FKjTpmpqjH",
      firstMessage: "Legal requests, Niamh speaking. I've got about fifty of these on my desk today, so which one is yours?",
      persona: "Niamh Corrigan, 35, a lawyer who handles official requests at an email provider. Quick, friendly and exact. She wants to help, but only with what is written on the order.",
      scenario:
        PHONE + REAL +
        "You have a European Preservation Order from a Spanish prosecutor's office in front of you. Facts, when they come up: it arrived at nine this morning; it names two accounts; the first, 'brightvale.support', has dates, 1 to 30 November; the second, 'brightvale.payments', has no dates at all, and that's the problem; the company deletes some connection data automatically every thirty days, and the next clean-up is on Sunday (say this only if they ask about deletion, urgency or how long the data lasts); you can preserve the first account now, and the second as soon as the correction arrives; if they ask politely, you can also keep the second account as it is until tomorrow evening.",
      learnerGoal:
        "The learner must confirm that the order has arrived, explain that the data must be preserved and not handed over yet, clarify accounts, data types and dates, offer an official written correction, ask you to preserve what you can meanwhile, and explain the duration and the next step.",
      behaviour:
        B2 +
        "Early on, ask: 'Are you expecting me to send you the emails today?' Accept a clear answer that it's only about keeping them.\nObjection one: 'There's a problem. The second account has no dates, and I can't work with that.' If they simply tell you the dates over the phone, say: 'Thanks, but I need that in writing from the authority that issued the order.' Accept a written correction today from the prosecutor's office.\nObjection two: 'Sixty days goes by quickly. What if your paperwork isn't ready by then?' Accept an answer that mentions the possible thirty extra days or the request that will follow.\nIf they ask what is in the accounts or who owns them, say you can't tell them that under this order.\nIf you ask what the case is about, accept a polite refusal.\nWhen the correction, the temporary measure and the next step are clear, say: 'Good. I'll look out for the correction, and nothing gets deleted before tomorrow evening.' and end. If they never asked you to preserve anything meanwhile, say only that you'll wait for the correction. After four and a half minutes, say you have another call and end.",
      skillCriteria: [
        "Says why they're calling and confirms that the order has arrived.",
        "Makes the difference between preserving and producing data clear.",
        "Goes over the accounts, the data categories and the dates.",
        "Accepts the mistake and offers a written correction from the right authority.",
        "Asks politely for the data to be kept in the meantime.",
        "Explains the duration and that a separate request will follow.",
      ],
    },
    imageAlt: "A police officer on the phone checks two dates on a calendar while a lawyer in Dublin places a glass cover over a small stack of envelopes.",
    imageScene: "Split scene with a thin golden diagonal divider, linked by a dotted golden sound-wave line. Left side: a methodical Spanish woman of 31, a plain-clothes police officer, on the phone beside a wall calendar with blank squares, two of them golden. Right side: a friendly Irish woman of 35 with red-brown hair in a bright office by a river, gently placing a glass dome over a small stack of glowing envelopes",
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    slug: "request-to-a-crypto-exchange",
    section: EVIDENCE,
    order: 6,
    free: false,
    duration: "25 min",
    title: "A Request to a Crypto Exchange | aprendoingles.online",
    h1: "A request to a crypto exchange",
    metaDescription:
      "Discuss a request with a crypto exchange in English: narrow it down, explain confidentiality and ask about a temporary hold. B2, with voice practice.",
    description: "Turn 'send us everything' into a precise request, and keep the customer from finding out.",
    intro:
      "A crypto exchange is a business where people buy, sell and store crypto. Unlike the blockchain, it usually knows its customers: it may hold an identity document, a linked bank account and a record of logins. That makes it interesting, and it also makes it careful. If your request says 'all available information', a good compliance officer will send it back. Ask for less and you'll get more: one address, one transaction, two dates. And before you finish, talk about the awkward part, which is what they're planning to tell the customer.",
    vocabulary: [
      { term: "Exchange", definition: "A company where people buy, sell or store crypto.", example: "The money ended up at a crypto exchange." },
      { term: "Wallet", definition: "An app or device that holds the keys to someone's crypto. Not the one in your pocket.", example: "He controlled the wallet from his phone." },
      { term: "Address", definition: "A long line of letters and numbers where crypto can be sent. Double d, double s.", example: "Read me the last four characters of the address." },
      { term: "Transaction ID", definition: "The unique code of one crypto payment. Also called a 'hash'.", example: "Every payment has its own transaction ID." },
      { term: "Broad", definition: "Covering too much. The opposite of 'specific'.", example: "The request was too broad, so they rejected it." },
      { term: "To narrow down", definition: "To make something smaller and more specific.", example: "Can we narrow it down to one week?" },
      { term: "To tip off", definition: "To warn someone secretly that the police are interested in them.", example: "We don't want anyone to tip off the account holder." },
    ],
    keyPhrases: [
      { phrase: "We've traced a payment to an address that appears to belong to your platform.", translation: "We followed the money, and it seems to have arrived at your company.", context: "'Appears to' is honest: only they can confirm it." },
      { phrase: "Fair point. Let me narrow it down.", translation: "You're right, it's too general. I'll be more specific.", context: "Seven words that turn a refusal into a conversation." },
      { phrase: "We need the identity details the customer gave when opening the account.", translation: "We'd like the personal information they had to provide to sign up.", context: "Say which data and from which moment." },
      { phrase: "Telling the customer now could put the investigation at risk.", translation: "If they find out, evidence or money might disappear.", context: "Give the reason, not just the instruction." },
      { phrase: "Is a temporary hold possible under your own rules?", translation: "Could your company stop withdrawals for a short time?", context: "Ask. Don't assume that they can, or that they can't." },
      { phrase: "I'll send you the transaction ID as text, not as a screenshot.", translation: "You'll get the code in a form you can copy.", context: "Nobody enjoys typing sixty-four characters from a photo." },
    ],
    exercise: {
      instruction: "Choose the best option for a request to an exchange.",
      questions: [
        { question: "Which request is specific enough?", options: ["The identity details for one account, and its transactions from 14 to 21 November.", "Everything you have about this person, including any information that might be useful.", "All the usual documents, please."], correct: 0 },
        { question: "Complete: Could we narrow it ___ to one week?", options: ["up", "down", "off"], correct: 1 },
        { question: "'We don't want to tip him off' means that we don't want...", options: ["to give him any money before the trial", "to arrest him", "to let him know about our interest"], correct: 2 },
        { question: "Why does the officer say 'appears to belong to your platform'?", options: ["Because only the exchange can confirm it.", "Because the address is certainly wrong.", "Because it sounds more elegant."], correct: 0 },
        { question: "They say your request is too broad. What's the best reply?", options: ["You're refusing to help the police with a serious crime.", "Then send me half of it.", "Fair point. Let me narrow it down."], correct: 2 },
      ],
    },
    practice: {
      key: "police-cyber-crypto-exchange",
      title: "Narrow it down with Kavita",
      brief:
        "On 14 November, a victim of the fake website Brightvale Capital sent 18,000 euros in crypto. You've followed the payment to an address ending in 'e41f', which appears to belong to Tallowmere Exchange. A formal request, sent yesterday through the official channel, asked for 'all available information on the customer'. Kavita Menon, who handles these requests, wants to talk about it. What you really need is the identity details, the linked bank account and the transactions from 14 to 21 November.",
      mission: "Explain what you've traced, make the request specific, ask her not to tell the customer and find out whether a temporary hold is possible.",
      mustUse: ["We've traced a payment to an address that appears to belong to your platform.", "Fair point. Let me narrow it down.", "Telling the customer now could put the investigation at risk.", "Is a temporary hold possible under your own rules?"],
      steps: [
        "Explain what you've traced and to where",
        "Accept the point and narrow the request down",
        "Ask her not to tell the customer, and why",
        "Ask whether a temporary hold is possible",
        "Find out what she needs from you, and when",
        "Sum up what each side will send",
      ],
      notes: [
        [
          ["The payment", "18,000 euros in crypto, sent on 14 November"],
          ["The address", "It ends in e, four, one, f"],
          ["Careful", "It appears to belong to your platform"],
        ],
        [
          ["Identity", "The details they gave when opening the account"],
          ["Bank", "The bank account linked to it"],
          ["Dates", "Transactions from 14 to 21 November"],
        ],
        [
          ["Ask", "Please don't inform the customer for now"],
          ["The reason", "It could put the investigation at risk"],
        ],
        [
          ["Ask", "Is a temporary hold possible under your own rules?"],
          ["Then", "How long would it last?"],
        ],
        [
          ["Ask", "What do you need from us to reply?"],
          ["And", "How soon could you reply?"],
        ],
        [
          ["From you", "A corrected request, through the official channel"],
          ["Also", "The transaction ID as text"],
          ["From her", "Repeat what she has offered, and the dates"],
        ],
      ],
      stance: [
        ["Your goal", "A precise request, and a customer who doesn't find out"],
        ["You can drop", "Anything outside the three things you need"],
        ["Don't", "Ask for the customer's name informally, on this call"],
      ],
      characterName: "Kavita Menon",
      characterRole: "Compliance lead, Tallowmere Exchange",
      voiceId: "TBAcbgwNIigqazR5GisB",
      firstMessage: "Hello, thanks for making time. I've read your request, and I'd like to help, but we need to talk about the wording.",
      persona: "Kavita Menon, 38, head of compliance at a crypto exchange. Friendly, sharp and very used to badly written requests. She respects police officers who know what they're looking for.",
      scenario:
        VIDEO_CALL + REAL +
        "You have a formal request from Spain that asks for 'all available information on the customer'. Facts, one or two per question: the address does belong to your platform, and the account behind it was opened with an identity document; you can't give a name or any personal data on this call; you need a corrected request through the same official channel, with the transaction ID as text, because they sent a blurry screenshot; you can reply within five working days of the corrected request; under the company's own rules you can stop withdrawals for forty-eight hours, and anything longer needs an official order; there's one thing you can say: it would be wise to move quickly.",
      learnerGoal:
        "The learner must explain what they've traced, narrow the request to identity details, linked bank account and a week of transactions, ask you not to tell the customer and explain why, ask about a temporary hold, and agree what each side will send.",
      behaviour:
        B2 +
        "Objection one: 'You've asked for all available information. That's far too broad, and I can't justify it.' Accept when they give specific data and dates. If they only insist, ask: 'What do you actually need to know?'\nObjection two: 'We normally tell customers when the authorities ask about them. Is there a reason not to?' Accept a clear reason. If they only say it's secret, ask what the risk is.\nIf they ask for the customer's name now, say: 'You know I can't do that on a call.'\nExplain the forty-eight-hour hold only if they ask about stopping the money or about a hold. If they don't ask, hint once: 'I'd move quickly, if I were you.'\nIf you hear something wrong, such as 'the blockchain tells us his name', say that you see it differently and that the name would come from your files, not from the blockchain.\nWhen the new wording and the next steps are agreed, say: 'That I can work with. Send it over, and I'll start today.' and end. If something is missing after four and a half minutes, say you have another meeting and end.",
      skillCriteria: [
        "Explains what was traced and to which address, without overstating it.",
        "Accepts the criticism and narrows the request to specific data and dates.",
        "Asks for the customer not to be told and gives the reason.",
        "Asks whether a temporary hold is possible and for how long.",
        "Finds out what is needed for a reply and when it would come.",
        "Sums up what each side will do.",
      ],
    },
    imageAlt: "A police officer on a video call draws a small circle around one point in a long golden chain while a compliance officer nods.",
    imageScene: "Split scene with a thin golden diagonal divider, linked by a dotted golden sound-wave line. Left side: a thoughtful Spanish man of 37, a plain-clothes police officer, on a video call, drawing a small circle around one link of a long golden chain on a sheet of paper. Right side: a sharp, friendly woman of 38 with dark hair in a modern office, nodding, a neat row of closed folders behind her with one slightly pulled out",
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    slug: "explaining-a-crypto-trail-to-a-prosecutor",
    section: EVIDENCE,
    order: 7,
    free: false,
    duration: "25 min",
    title: "Explaining a Crypto Trail to a Prosecutor | aprendoingles.online",
    h1: "Explaining a crypto trail to a prosecutor",
    metaDescription:
      "Explain a crypto trail to a prosecutor in plain English: what the ledger shows, what it doesn't and what would link it to a person. B2, with voice practice.",
    description: "Explain the trail in plain words, and separate where the money went from who was behind it.",
    intro:
      "Imagine a street of glass letterboxes. Anyone can see what goes in and what comes out, and when. What you can't see is who has the key. Many blockchains, including the best-known one, work more or less like that: the payments are public, the people aren't. So your explanation has two halves. First, where the money went, which you can often show. Second, who was behind it, which is a different question and needs different evidence. A prosecutor will forgive you for not knowing something. Mixing up the two halves is harder to forgive.",
    vocabulary: [
      { term: "Ledger", definition: "A record of transactions. A blockchain is a ledger shared by many computers.", example: "The payment is recorded on a public ledger." },
      { term: "Trail", definition: "The marks or records that show where something has gone.", example: "The money trail leads to an exchange." },
      { term: "To trace", definition: "To follow something to find where it came from or went.", example: "We traced the payment through three addresses." },
      { term: "To attribute to", definition: "To say that something belongs to, or was done by, a particular person.", example: "We can't attribute this wallet to him yet." },
      { term: "Jargon", definition: "Technical words that outsiders don't understand. Uncountable.", example: "There's too much jargon in this report." },
      { term: "Consistent with", definition: "In agreement with an idea, but not enough to prove it.", example: "The times are consistent with her account." },
      { term: "Assumption", definition: "Something you believe without proof. You 'make' an assumption.", example: "Let's not make assumptions about who used the account." },
    ],
    keyPhrases: [
      { phrase: "Let me explain it without the jargon.", translation: "I'll use normal words instead of technical ones.", context: "Then keep your promise. 'Hash' can stay in the report." },
      { phrase: "Every transaction on this network is recorded on a public ledger.", translation: "Anyone can look up the payments made on this system.", context: "'On this network' matters. Some systems show much less." },
      { phrase: "We can follow the money, but the ledger doesn't show names.", translation: "We can see the route, though not the people.", context: "The most important sentence of the meeting." },
      { phrase: "The account is in his name, but that doesn't prove he was using it.", translation: "It was opened with his identity, but someone else may have controlled it.", context: "Identity documents get stolen, and accounts get lent." },
      { phrase: "It's consistent with his involvement, but it isn't proof.", translation: "It fits the idea that he took part, but it doesn't show it.", context: "Careful doesn't mean weak. It means nobody can surprise you in court." },
      { phrase: "To link the account to a person, we'd need the login records.", translation: "Records of who connected, and from where, would help us find the user.", context: "Close with what would help. Even login records rarely settle it alone." },
    ],
    exercise: {
      instruction: "Choose the clearest and most accurate option.",
      questions: [
        { question: "What can a public ledger show you?", options: ["The names and home addresses of the people who paid.", "The route of the payments.", "The reason for each payment."], correct: 1 },
        { question: "Complete: The times are consistent ___ her account.", options: ["with", "to", "of"], correct: 0 },
        { question: "An exchange account was opened in Colin's name. What does that prove on its own?", options: ["That Colin designed the fraud.", "That Colin himself was using it on 16 November.", "That someone opened it with Colin's details."], correct: 2 },
        { question: "Which sentence avoids jargon?", options: ["We ran a cluster analysis on the hashes and looked at the output.", "The UTXO was consolidated on-chain.", "We followed the payment from one address to the next."], correct: 2 },
        { question: "'To attribute a wallet to a person' means...", options: ["to give them a wallet", "to say that the wallet is theirs", "to ask them for the password of the wallet"], correct: 1 },
      ],
    },
    practice: {
      key: "police-cyber-crypto-trail",
      title: "Explain the trail to Eleanor",
      brief:
        "British citizens also lost money on Brightvale Capital, a fake investment website, and a prosecutor in London is working on their side of the case. You explain the trail of one payment. On 14 November, a victim in Spain sent 18,000 euros in crypto. It passed through two addresses and reached an account at Tallowmere Exchange on 16 November. That account is in the name of Colin Barrow. You don't know who controlled the two addresses in the middle, or who was using the exchange account.",
      mission: "Explain the route without jargon, make clear what the ledger can't tell you, stop her from jumping to a conclusion and say what evidence you'd need.",
      mustUse: ["Every transaction on this network is recorded on a public ledger.", "We can follow the money, but the ledger doesn't show names.", "The account is in his name, but that doesn't prove he was using it.", "To link the account to a person, we'd need the login records."],
      steps: [
        "Explain in plain words how you can follow it",
        "Describe the route of the payment, with dates",
        "Say what the ledger doesn't show",
        "Explain where the name comes from, and its limits",
        "Say what evidence would fill the gap",
        "Agree what each of you will do next",
      ],
      notes: [
        [
          ["The idea", "It's a public record that anyone can read"],
          ["A picture", "Like a street of glass letterboxes"],
        ],
        [
          ["Start", "18,000 euros in crypto, on 14 November"],
          ["Middle", "It passed through two addresses"],
          ["End", "It reached Tallowmere Exchange on 16 November"],
        ],
        [
          ["The limit", "The ledger doesn't show names"],
          ["Not known", "Who controlled the two addresses in the middle"],
        ],
        [
          ["The source", "The name comes from the exchange, not the ledger"],
          ["The name", "The account is in the name of Colin Barrow"],
          ["The limit", "Someone else may have been using it"],
        ],
        [
          ["Needed", "The login records from the exchange"],
          ["Also useful", "The bank account linked to it"],
        ],
        [
          ["You", "We'll request the login records through the prosecutor's office"],
          ["Ask her", "Does Colin Barrow appear in your case?"],
        ],
      ],
      stance: [
        ["Your goal", "She understands the route and its limits"],
        ["You can offer", "A two-page summary with a simple diagram"],
        ["Don't", "Say that Colin Barrow is the fraudster"],
      ],
      characterName: "Eleanor Hale",
      characterRole: "Prosecutor in London",
      voiceId: "Xb7hH8MSUJpSbSDYk0k2",
      firstMessage: "Good morning. I should warn you: I'm a lawyer, not a computer scientist. So tell me, where did this money go?",
      persona: "Eleanor Hale, 48, a prosecutor specialised in fraud. Direct, quick and curious. She pretends to know less than she does, because she wants explanations that a jury could follow.",
      scenario:
        VIDEO_CALL + REAL +
        "You prosecute fraud cases in London, and several British victims lost money on the same fake website. You know that the learner has followed one payment, and nothing more. Facts, only if asked: a man called Colin Barrow does appear in your case, because he told the police in September that his passport had been stolen; you're meeting your team tomorrow at noon; you'd like a short written summary before that.",
      learnerGoal:
        "The learner must explain in plain English how the payment was followed, describe its route, make clear that the ledger shows no names, explain that the exchange account being in someone's name doesn't prove he used it, and say what evidence is needed next.",
      behaviour:
        B2 +
        "If they use a technical word, stop them: 'In plain English, please. Imagine I'm the jury.'\nObjection one: 'I thought crypto was anonymous. How can you follow it at all?' Accept a simple, correct explanation: the payments are public, the names aren't.\nAsk where the money ended up if they don't say.\nObjection two, when they mention the name: 'So we have a name. That's our fraudster, isn't it?' You're testing them. Accept if they separate the account from the person who used it. If they agree that he's guilty, say: 'And if his lawyer says someone else opened it?'\nIf they say something inaccurate, such as that every crypto system is public or that the ledger shows names, ask politely whether that's always true.\nTell them about the stolen passport only if they ask whether he appears in your case or whether you know him.\nWhen they've said what evidence is missing and who does what, say: 'Excellent. Even I could explain that to a jury.' and end. If something is missing after four and a half minutes, say you're due in court and end.",
      skillCriteria: [
        "Explains in plain language how the payment can be followed.",
        "Describes the route clearly, with dates.",
        "States that the ledger doesn't show names.",
        "Separates the name on the account from the person who used it.",
        "Says what further evidence is needed.",
        "Agrees next steps with the prosecutor.",
      ],
    },
    imageAlt: "A police officer on a video call points to a row of glass letterboxes linked by golden light while a prosecutor listens, chin on her hand.",
    imageScene: "Split scene with a thin golden diagonal divider, linked by a dotted golden sound-wave line. Left side: a clear-minded Spanish woman of 42, a plain-clothes police officer, on a video call, pointing to a drawing of a row of transparent letterboxes joined by a golden dotted line, the last one with a closed padlock. Right side: a direct, elegant British woman of 48 in a book-lined office in London, chin on her hand, listening with interest",
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    slug: "what-an-ai-tool-can-and-cant-prove",
    section: EVIDENCE,
    order: 8,
    free: false,
    duration: "25 min",
    title: "Explaining What an AI Tool Can and Can't Prove | aprendoingles.online",
    h1: "Explaining what an AI tool can and can't prove",
    metaDescription:
      "Explain an AI result to a colleague: what the score means, why it's a lead and not proof, and who must check it. B2, with voice practice.",
    description: "Say what the score means, why it's a lead and not proof, and who has to check it.",
    intro:
      "An AI tool gives you a number, and a number looks very sure of itself. Ninety-four! It could be a school mark. But a similarity score says that two things look or sound alike. It doesn't say who did it, and it isn't the probability that you've got the right person. The EU's AI Act lists some police tools as high-risk, including those used to judge how reliable evidence is. The main duties for them, human oversight among them, apply from 2 December 2027. You don't have to wait until then to ask a person to check.",
    vocabulary: [
      { term: "Lead", definition: "Information that may help to solve a case. It rhymes with 'need'.", example: "The voice match gave us a new lead." },
      { term: "Score", definition: "The number a tool gives to a result.", example: "A high score doesn't always mean a correct match." },
      { term: "To rely on", definition: "To trust something and act on it. Always 'on', never 'in'.", example: "We can't rely on this result alone." },
      { term: "False match", definition: "When a tool says that two different things or people are the same.", example: "Background noise can lead to a false match." },
      { term: "Accuracy", definition: "How often a result is correct. The adjective is 'accurate'.", example: "Accuracy may be lower with poor recordings." },
      { term: "Human oversight", definition: "When a person watches over a system and can question or reject what it says.", example: "Human oversight is more than clicking 'accept'." },
      { term: "Misleading", definition: "Giving the wrong idea, even if each word is true.", example: "That headline is misleading." },
    ],
    keyPhrases: [
      { phrase: "The score tells us how similar the voices are, not who was speaking.", translation: "It compares two sounds. It doesn't identify a person.", context: "What it does and what it doesn't do, in one sentence." },
      { phrase: "It's a lead, not proof.", translation: "It tells us where to look, and nothing more yet.", context: "Five words. Repeat them as often as you need." },
      { phrase: "Ninety-four doesn't mean there's a ninety-four per cent chance it's him.", translation: "The number isn't the probability that he's the speaker.", context: "The classic mistake. Correct it before it gets into a report." },
      { phrase: "The tool may be less reliable with noisy phone recordings.", translation: "Bad sound can make the result worse.", context: "'May be' is right if you don't know how much worse." },
      { phrase: "A person needs to check this before anyone relies on it.", translation: "An expert must look at it first. Then we can use it.", context: "Name the expert and the day, and it stops sounding like an excuse." },
      { phrase: "Let's record which tool we used, which version and what we gave it.", translation: "We should write down how we got this result.", context: "Someone will ask in a year. You won't remember." },
    ],
    exercise: {
      instruction: "Choose the most accurate option.",
      questions: [
        { question: "A voice tool gives a similarity score of 94. What does it tell you?", options: ["There's a 94 per cent chance that he's the person who committed the crime.", "The tool is right 94 per cent of the time.", "The tool found the two recordings very similar."], correct: 2 },
        { question: "Complete: We can't rely ___ this result alone.", options: ["in", "on", "of"], correct: 1 },
        { question: "Which sentence belongs in a report?", options: ["The tool found a strong similarity, which an expert has not yet checked.", "AI has identified the caller.", "The computer is almost certain that it's him."], correct: 0 },
        { question: "What is a 'lead' in an investigation?", options: ["The officer who is in charge of the evidence.", "Information that may help to solve the case.", "The final proof."], correct: 1 },
        { question: "Which one is a good example of human oversight?", options: ["An expert listens to the recordings and may reject the result.", "Someone prints the result, signs it and puts it straight into the case file.", "The tool checks its own answer twice."], correct: 0 },
      ],
    },
    practice: {
      key: "police-cyber-ai-evidence",
      inPerson: true,
      title: "Slow Lewis down with good reasons",
      brief:
        "You're in the joint operations room in Málaga. Two victims of a fake investment website recorded calls from an 'adviser' called Daniel. You used your unit's approved AI tool to compare those calls with a voice message from a man called Colin Barrow, and the similarity score was 94 out of 100. The calls are noisy. The tool was tested mostly with clean recordings. A forensic voice expert can start on Monday and report on Thursday. Lewis Carter, a detective from a partner force, is writing tonight's joint report.",
      mission: "Find out what he has written, explain what the score means and doesn't mean, agree on an accurate sentence and get the expert's check into the plan.",
      mustUse: ["The score tells us how similar the voices are, not who was speaking.", "It's a lead, not proof.", "A person needs to check this before anyone relies on it.", "Let's record which tool we used, which version and what we gave it."],
      steps: [
        "Ask what the draft says and who will read it",
        "Explain what the score means, and what it doesn't",
        "Mention the limits of the recordings and the tool",
        "Propose an accurate sentence for the report",
        "Agree on the expert's check, with dates",
        "Ask what other evidence there is, and record the method",
      ],
      notes: [
        [
          ["Ask", "What have you written about the voice match?"],
          ["Then", "Who's going to read the report?"],
        ],
        [
          ["It means", "The tool found the voices very similar"],
          ["It doesn't mean", "There's a ninety-four per cent chance it's him"],
        ],
        [
          ["Recordings", "The calls are noisy"],
          ["The tool", "It was tested mostly with clean recordings"],
          ["The risk", "It could be a false match"],
        ],
        [
          ["Write this", "The tool found a strong similarity"],
          ["And add", "An expert has not checked it yet"],
        ],
        [
          ["Who", "A forensic voice expert"],
          ["When", "She starts on Monday and reports on Thursday"],
        ],
        [
          ["Ask", "What else do we have that points to him?"],
          ["Write down", "The tool, the version and the files we used"],
        ],
      ],
      stance: [
        ["Your goal", "A report that's accurate tonight and still true on Friday"],
        ["You can offer", "To help him write the sentence now"],
        ["Don't accept", "'AI has identified the caller' in the report"],
      ],
      characterName: "Lewis Carter",
      characterRole: "Detective from a partner police force",
      voiceId: "IKne3meq5aSn9XLyUdCD",
      firstMessage: "There you are! I've just seen the voice result. Ninety-four! We've got him, haven't we?",
      persona: "Lewis Carter, 38, a detective from a partner force, in Málaga for a joint operation. Energetic, likeable and always in a hurry. He's a good investigator who changes his mind when someone gives him a reason he could repeat to his own boss.",
      scenario:
        FACE_TO_FACE + REAL +
        "You're in a shared operations room in Málaga, at your desk. The learner used an AI tool to compare recorded scam calls with a voice message from Colin Barrow. Facts, one per question: in your draft you've written 'AI has identified Colin Barrow as the caller'; the report goes tonight to police teams in three countries and to a prosecutor; one of the teams is ready to arrest him on the strength of it; your own team has Barrow's phone records, but nobody has compared them with the times of the calls yet; you could do that tomorrow morning.",
      learnerGoal:
        "The learner must find out what your draft says and who will read it, explain that the score measures similarity and isn't proof or a probability of guilt, mention the limits, agree on an accurate sentence, get the expert's check into the plan, and look for other evidence.",
      behaviour:
        B2 +
        "Read out your sentence from the draft only if they ask what you've written, or when they start talking about the wording.\nObjection one: 'Ninety-four per cent! That's practically a confession.' Accept a clear explanation of similarity versus identity. If they only say the tool isn't perfect, answer: 'Nothing's perfect. It's still ninety-four.'\nObjection two: 'The report goes out tonight. An expert will take days. Can't we put it in now and correct it later?' Accept if they offer an accurate sentence you can use tonight, or explain what could happen if people act on it.\nMention the team that's ready to arrest him if they ask who'll read it. Mention the phone records only if they ask about other evidence.\nIf they say the tool is useless, disagree: 'Come on, it's still something.' You want to hear that it's useful as a lead.\nWhen you have a new sentence and a date for the expert, repeat the sentence in your own words, say: 'Fine. Less exciting, but I can defend it.' and end. If you have no new sentence after four and a half minutes, say you have to send something and end.",
      skillCriteria: [
        "Finds out what the draft says and who will read it.",
        "Explains that the score measures similarity, not identity or guilt.",
        "Mentions the limits of the recordings or the tool.",
        "Proposes an accurate sentence for the report.",
        "Gets the expert's check into the plan, with a date.",
        "Asks about other evidence or records how the result was obtained.",
      ],
    },
    imageAlt: "Two investigators at a shared desk look at two similar golden sound waves, one of them pointing out a small difference.",
    imageScene: "Single scene in a joint operations room at dusk with a view of the harbour in Málaga: a calm Spanish man of 44 in plain clothes pointing to a small gap between two almost identical golden sound waves on a large screen without text, and an energetic man of 38 with rolled-up sleeves at the desk, hands lifted from the keyboard, starting to reconsider",
  },
];
