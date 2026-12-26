/**
 * Piloto «Inglés para enfermería · Irlanda»: 4 lecciones con su práctica por
 * voz cara a cara. Fuente única; se sube con scripts/seed-lecciones.mjs.
 *
 * Pendiente de que lo revise una enfermera o un enfermero.
 *
 * Fuentes de los datos clínicos (consultadas el 25-12-2026):
 * - Relevo: plantilla ISBAR3 de la guía clínica nacional n.º 5
 *   https://assets.gov.ie/static/documents/isbar3-communication-tool-for-shift-handover.pdf
 * - Amlodipino (dosis olvidada, pomelo, efectos): https://www2.hse.ie/medicines/amlodipine/
 * El resto (preguntas de ingreso, valoración del dolor, vocabulario irlandés)
 * es criterio general, sin fuente enlazada: es lo primero que hay que revisar.
 */

export const COURSE_REF = "course-ingles-para-enfermeria";
export const ID_PREFIX = "lesson-enfermeria";
export const SECTION = "Tu primer turno en Irlanda";

const FACE_TO_FACE =
  "This is a FACE-TO-FACE conversation in an Irish hospital, not a phone call: never mention phones, calls or hanging up, and never announce that you are ending the conversation: just say goodbye. You are a real person in a real hospital: never mention AI, role-play, characters or staying in character, and never ask the nurse about it. ";
const IRISH =
  "Speak natural Irish English (\"grand\", \"ah sure\", \"a small bit\"), lightly, never as a caricature. If the nurse doesn't understand an Irish expression and asks, say it again in plainer words. ";

export const lessons = [
  // ───────────────────────── 1. INGRESO ─────────────────────────
  {
    slug: "ingreso-del-paciente",
    order: 1,
    free: true,
    duration: "20 min",
    title: "Ingreso del paciente en inglés (Irlanda) | aprendoingles.online",
    h1: "Recibir al paciente y hacer las preguntas de ingreso en inglés",
    metaDescription:
      "Aprende a hacer el ingreso de un paciente en inglés en un hospital irlandés: identidad, alergias, medicación y última comida, con práctica por voz.",
    description:
      "Identidad, alergias, medicación y última comida. Las preguntas que haces en cada ingreso, dichas para que te entiendan a la primera.",
    intro:
      "El ingreso es tu primera conversación con el paciente y casi siempre está nervioso. En Irlanda oirás «I'm grand» cuando no está tan bien y «I'm after taking my tablets» cuando se las acaba de tomar. Tu trabajo es preguntar claro, de una en una, y no dar por buena una respuesta vaga: si dice que un medicamento «le sentó mal», pregunta qué pasó exactamente.",
    vocabulary: [
      { term: "Date of birth", definition: "Fecha de nacimiento. Junto con el nombre completo, sirve para confirmar la identidad.", example: "Can you tell me your full name and date of birth, please?" },
      { term: "Wristband", definition: "Pulsera identificativa del paciente.", example: "I'm just going to check that against your wristband." },
      { term: "Allergic reaction", definition: "Reacción alérgica. Pregunta siempre qué ocurrió, no solo a qué.", example: "What happened when you had the allergic reaction?" },
      { term: "Next of kin", definition: "Familiar o persona de contacto.", example: "Who is your next of kin, and what's the best number for them?" },
      { term: "Over the counter", definition: "Sin receta. Muchos pacientes no lo cuentan si no preguntas.", example: "Do you take anything over the counter, like ibuprofen?" },
      { term: "The chemist", definition: "La farmacia. En Irlanda se dice más que «pharmacy» al hablar.", example: "I got them from the chemist last week." },
      { term: "Theatre", definition: "Quirófano. No tiene nada que ver con el teatro.", example: "You're going to theatre at eleven." },
      { term: "I'm after taking…", definition: "Expresión irlandesa: «acabo de tomar…». No significa que quiera tomarlo.", example: "I'm after taking my blood pressure tablet." },
    ],
    keyPhrases: [
      { phrase: "Hello, my name is Ana and I'm your nurse today.", translation: "Hola, me llamo Ana y soy tu enfermera hoy.", context: "Preséntate siempre con nombre y puesto." },
      { phrase: "Can you tell me your full name and date of birth, please?", translation: "¿Me dice su nombre completo y su fecha de nacimiento, por favor?", context: "Pregunta abierta: que lo diga el paciente. No leas tú el nombre para que conteste «yes»." },
      { phrase: "Do you have any allergies?", translation: "¿Tiene alguna alergia?", context: "Si responde algo vago, sigue preguntando." },
      { phrase: "What happened when you took it?", translation: "¿Qué pasó cuando lo tomó?", context: "Aclara la reacción." },
      { phrase: "Are you taking any medicines at the moment, including anything over the counter?", translation: "¿Toma algún medicamento ahora, incluido alguno sin receta?", context: "Incluye lo que se compra sin receta." },
      { phrase: "When did you last have anything to eat or drink?", translation: "¿Cuándo comió o bebió algo por última vez?", context: "Imprescindible antes de una operación." },
      { phrase: "I'm going to let the team know about that.", translation: "Voy a comunicárselo al equipo.", context: "Para no prometer nada que no decides tú." },
    ],
    exercise: {
      instruction: "Elige la respuesta más profesional en un ingreso.",
      questions: [
        { question: "¿Cuál es la mejor forma de confirmar la identidad?", options: ["You're Declan Byrne, right?", "Can you tell me your full name and date of birth, please?", "Are you the hernia patient?"], correct: 1 },
        { question: "El paciente dice: 'I'm after taking a tablet.' ¿Qué significa?", options: ["Quiere una pastilla", "Acaba de tomarse una pastilla", "Busca una pastilla"], correct: 1 },
        { question: "Dice que la penicilina 'didn't agree with me'. ¿Qué respondes?", options: ["OK, no problem.", "What happened when you took it?", "Penicillin is very safe."], correct: 1 },
        { question: "Va a quirófano y te cuenta que ha tomado un té con leche. ¿Qué dices?", options: ["Don't worry, tea is fine.", "Your operation is cancelled.", "Thanks for telling me. I'm going to let the team know about that."], correct: 2 },
        { question: "'You're going to theatre at eleven' quiere decir que...", options: ["va a quirófano a las once", "hay una función a las once", "le dan el alta a las once"], correct: 0 },
      ],
    },
    practice: {
      key: "nursing-ie-admission",
      inPerson: true,
      title: "Haz el ingreso de un paciente nervioso",
      brief:
        "Trabajas en la planta de cirugía de un hospital de Galway. Declan Byrne, de 58 años, acaba de llegar para operarse hoy de una hernia inguinal. Está nervioso, se explica regular y dice que todo está «grand». Estás junto a su cama con la hoja de ingreso.",
      mission: "Averigua su identidad, sus alergias, qué medicación toma y cuándo comió o bebió por última vez.",
      mustUse: [
        "Can you tell me your full name and date of birth, please?",
        "What happened when you took it?",
        "When did you last have anything to eat or drink?",
        "I'm going to let the team know about that.",
      ],
      characterName: "Declan Byrne",
      characterRole: "Paciente, 58 años, ingresa para operarse de una hernia",
      voiceId: "kU1Fu9pyfEvPnMpoV67R",
      firstMessage: "Ah, hello. Is it yourself I'm to talk to? I'm a small bit nervous, to be honest.",
      persona:
        "Declan Byrne, 58, a bus driver from Galway, born on the 14th of March 1968. Friendly, chatty and nervous: it's his first operation. When he's nervous he makes small jokes and gives vague answers. He isn't hiding anything, he just doesn't know what matters.",
      scenario:
        FACE_TO_FACE +
        "You are sitting on your bed on a surgical ward in Galway. You're having an inguinal hernia repair today. A nurse has come to do your admission. Facts, to be given ONLY when the nurse asks about that topic: (1) penicillin \"didn't agree with you\" as a child; if asked what happened, your face swelled up and your mother rushed you to the hospital; (2) you take \"a little white tablet for the blood pressure\", you don't remember its name, but the box is in your bag; (3) if asked about things without a prescription, you've taken ibuprofen for your back all week; (4) you were told to fast, but you had a cup of tea with milk at seven this morning because you thought tea didn't count; (5) your next of kin is your wife, Carmel.",
      learnerGoal:
        "The nurse must confirm identity (full name and date of birth), find out about the penicillin reaction, the medicines (prescribed and over the counter) and the last food and drink, and say they will pass the important points on to the team.",
      behaviour:
        IRISH +
        "Give vague first answers: allergies → \"Ah, nothing really. Penicillin didn't agree with me one time.\"; food → \"I'm fasting, sure. Well... I'd a drop of tea.\" Give the full detail only after a follow-up question. Never volunteer facts about topics the nurse hasn't asked about.\nOnce, early on, ask: \"Will it hurt, do you think?\". If the nurse reassures you kindly without making promises, relax and answer more clearly.\nIf the nurse fires several questions together, answer only the last one.\nIf the nurse says the tea doesn't matter, or guarantees that everything will go perfectly, look unsure: \"Are you sure, now?\".\nWhen the nurse has asked about identity, allergies, medicines and food or drink, and says what happens next, say \"That's grand, thanks very much\" and end the conversation. If after four and a half minutes something is missing, say you need to lie back for a minute and end it.",
      skillCriteria: [
        "Introduces themselves with name and role and speaks kindly to a nervous patient.",
        "Confirms identity with an open question (full name and date of birth), not a yes/no question.",
        "Asks about allergies AND clarifies what the reaction was.",
        "Asks about current medicines, including over-the-counter ones.",
        "Finds out when and what the patient last ate or drank, and does not dismiss the tea with milk.",
        "Says the relevant findings will be passed on to the team, without making medical promises or decisions beyond the nurse's role.",
      ],
    },
    imageAlt: "Una enfermera toma notas junto a la cama de Declan, que sonríe nervioso sentado en una habitación de hospital.",
    imageScene: "a Spanish nurse in navy scrubs with a clipboard standing beside a hospital bed; on the bed sits a nervous, friendly Irish man of 58 with an overnight bag; rainy green hills through the window",
  },

  // ───────────────────────── 2. DOLOR ─────────────────────────
  {
    slug: "valorar-dolor-y-sintomas",
    order: 2,
    free: false,
    duration: "20 min",
    title: "Valorar el dolor en inglés: preguntas clave | aprendoingles.online",
    h1: "Valorar el dolor y los síntomas en inglés",
    metaDescription:
      "Preguntas para valorar el dolor en inglés: dónde, desde cuándo, cómo es y cuánto duele de 0 a 10. Con pacientes irlandeses que dicen «I'm grand».",
    description:
      "Dónde, desde cuándo, cómo es y cuánto duele. Y qué hacer cuando el paciente te dice que está «grand» con cara de no estarlo.",
    intro:
      "Muchos pacientes le quitan importancia al dolor para no molestar. «I'm grand» puede ser cualquier cosa, de «estoy bien» a «me duele muchísimo, pero no quiero dar guerra». Por eso no basta con «Are you OK?». En esta lección aprendes a preguntar por orden (dónde, cuándo empezó, cómo es, si se mueve, qué lo empeora y cuánto duele) y a decir que vas a avisar, sin alarmar ni diagnosticar.",
    vocabulary: [
      { term: "I'm grand", definition: "«Estoy bien» en Irlanda. A menudo es cortesía: sigue preguntando.", example: "Ah, I'm grand, don't mind me." },
      { term: "Sore", definition: "Dolorido, que duele. Más habitual que «painful» al hablar.", example: "My leg is a bit sore." },
      { term: "Throbbing", definition: "Dolor pulsátil, que late.", example: "It's a throbbing pain." },
      { term: "Dull ache", definition: "Dolor sordo y continuo.", example: "It's more of a dull ache than a sharp pain." },
      { term: "Calf", definition: "Pantorrilla. La «l» no se pronuncia: suena parecido a «caaf».", example: "The pain is in my left calf." },
      { term: "Swollen", definition: "Hinchado.", example: "Your leg looks a little swollen." },
      { term: "Short of breath", definition: "Con falta de aire.", example: "Have you been short of breath at all?" },
      { term: "To come on", definition: "Empezar (un dolor o un síntoma).", example: "When did the pain come on?" },
    ],
    keyPhrases: [
      { phrase: "Can you show me exactly where it hurts?", translation: "¿Puede enseñarme exactamente dónde le duele?", context: "Más fiable que pedirle que lo describa." },
      { phrase: "When did it start?", translation: "¿Cuándo empezó?", context: "Sencilla y clara." },
      { phrase: "What does the pain feel like?", translation: "¿Cómo es el dolor?", context: "Si se bloquea, ofrécele opciones: sharp, dull, throbbing." },
      { phrase: "Does it go anywhere else?", translation: "¿Se le va a otra parte?", context: "Para saber si el dolor se irradia." },
      { phrase: "On a scale of zero to ten, how bad is it now?", translation: "De cero a diez, ¿cuánto le duele ahora?", context: "Explica que cero es nada y diez, lo peor imaginable." },
      { phrase: "You're not bothering me at all.", translation: "No me molesta en absoluto.", context: "Abre la puerta a quien no quiere dar guerra." },
      { phrase: "I'd like the doctor to have a look at that now.", translation: "Quiero que el médico lo vea ahora.", context: "Comunica que es prioritario sin diagnosticar." },
    ],
    exercise: {
      instruction: "Elige la mejor respuesta para valorar el dolor.",
      questions: [
        { question: "La paciente dice 'I'm grand', pero hace un gesto de dolor. ¿Qué haces?", options: ["Great, see you later.", "I noticed you made a face there. Can you show me exactly where it hurts?", "You shouldn't lie to me."], correct: 1 },
        { question: "¿Cómo preguntas cuándo empezó?", options: ["When did it start?", "How long is it?", "What time is it?"], correct: 0 },
        { question: "'A dull ache' es un dolor...", options: ["agudo, como un pinchazo", "sordo y continuo", "que quema"], correct: 1 },
        { question: "¿Qué pregunta averigua si el dolor se irradia?", options: ["Does it go anywhere else?", "Where are you going?", "Is it your first time?"], correct: 0 },
        { question: "Encuentras algo que te preocupa. ¿Qué le dices?", options: ["You have a blood clot.", "It's nothing, get some rest.", "I'd like the doctor to have a look at that now."], correct: 2 },
      ],
    },
    practice: {
      key: "nursing-ie-pain",
      inPerson: true,
      title: "Valora a una paciente que dice que está «grand»",
      brief:
        "Turno de mañana en traumatología, en Cork. Maureen Walsh, de 71 años, lleva dos días operada de una prótesis de cadera. Al pasar a verla dice que está «grand», pero ha hecho un gesto de dolor al mover la pierna.",
      mission: "Averigua dónde, desde cuándo, cómo y cuánto le duele, y explícale qué vas a hacer.",
      mustUse: [
        "Can you show me exactly where it hurts?",
        "When did it start?",
        "On a scale of zero to ten, how bad is it now?",
        "I'd like the doctor to have a look at that now.",
      ],
      characterName: "Maureen Walsh",
      characterRole: "Paciente, 71 años, operada de cadera hace dos días",
      voiceId: "MiL1BpyB6cgn4Az2CPc8",
      firstMessage: "Ah, good morning, love. I'm grand, don't mind me. You've enough to be doing.",
      persona:
        "Maureen Walsh, 71, a retired primary school teacher from Cork. Warm, polite and stoical. She hates being a nuisance and thinks the nurses are run off their feet, so she plays everything down.",
      scenario:
        FACE_TO_FACE +
        "You are in bed on an orthopaedic ward in Cork, two days after a hip replacement. The hip itself is \"only a bit sore\". What really bothers you is new: your left calf, the same side as the operation. Facts, to be given ONLY when asked about that point: it started last night; it's a tight, dull ache; it doesn't go anywhere else; it's worse when you move your foot or stand; the calf feels warm and a bit swollen; it's a seven out of ten; you haven't told anybody. If asked, you are NOT short of breath and have no chest pain.",
      learnerGoal:
        "The nurse must get past 'I'm grand', find out that the new pain is in the calf (location, onset, type, severity 0-10, what makes it worse, other symptoms) and say that a doctor will be told now, without giving a diagnosis.",
      behaviour:
        IRISH +
        "If the nurse only asks how you are or about the hip, play it down: \"Ah, it's only the hip, sure what would you expect.\" Mention the calf only if the nurse asks you to show where it hurts, asks about pain anywhere else, or tells you kindly that you're not a bother.\nFirst answer to the 0-10 question: \"Oh, I don't know, I wouldn't like to exaggerate.\" If the nurse explains the scale or insists gently, say \"Well... a seven, I suppose.\"\nGive ONE fact per answer: when you first mention the calf, say only that it's sore, not since when or what it feels like. If the nurse uses a technical word, ask what it means.\nWhen the nurse says a doctor will be told, get a little worried: \"Is it something serious, nurse?\". If they stay calm and honest and don't diagnose, relax. If they diagnose or say it's definitely nothing, look more worried.\nWhen they've explained what happens next, say \"You're very good, thank you\" and end the conversation. If they leave without finding out about the calf, say \"Right so, thanks, love\" and end it.",
      skillCriteria: [
        "Doesn't accept 'I'm grand' and explores kindly, making the patient feel she's not a nuisance.",
        "Finds the exact location of the pain (the calf, not only the hip).",
        "Asks about onset and the type of pain, and what makes it worse or whether it spreads.",
        "Gets a 0-10 score, explaining the scale if needed.",
        "Asks about other symptoms (for example swelling, warmth, shortness of breath).",
        "Explains the next step (telling the doctor now) calmly, without diagnosing or giving false reassurance.",
      ],
    },
    imageAlt: "Maureen, en la cama, sonríe para quitarle importancia mientras una enfermera se agacha a su altura y la escucha.",
    imageScene: "a Spanish nurse in navy scrubs crouching at eye level beside a hospital bed, listening closely; in the bed a polite white-haired Irish woman of 71 smiling to play down her discomfort, one hand resting on the blanket over her leg",
  },

  // ───────────────────────── 3. MEDICACIÓN ─────────────────────────
  {
    slug: "explicar-medicacion-teach-back",
    order: 3,
    free: false,
    duration: "20 min",
    title: "Explicar la medicación en inglés: teach-back | aprendoingles.online",
    h1: "Explicar la medicación en inglés y comprobar que se ha entendido",
    metaDescription:
      "Cómo explicar un medicamento en inglés al alta: para qué sirve, cuándo tomarlo, qué hacer si se olvida y cómo comprobarlo con el método teach-back.",
    description:
      "Para qué es, cuándo se toma y qué hacer si se olvida. Y la técnica del teach-back para saber si de verdad te ha entendido.",
    intro:
      "Preguntar «Do you understand?» no sirve de mucho: casi todo el mundo dice que sí. El método teach-back le da la vuelta: pides al paciente que te lo cuente con sus palabras, y si algo falla lo explicas otra vez de otra manera. El ejemplo es el amlodipino, un medicamento para la tensión, con los consejos que da la HSE, la sanidad pública irlandesa. En tu trabajo manda siempre la prescripción de cada paciente.",
    vocabulary: [
      { term: "Blood pressure tablet", definition: "Pastilla para la tensión. Al hablar, mejor que «antihypertensive».", example: "This is a blood pressure tablet." },
      { term: "Once a day", definition: "Una vez al día.", example: "You take it once a day." },
      { term: "To skip a dose", definition: "Saltarse una dosis.", example: "If you forget it, skip that dose." },
      { term: "To double up", definition: "Tomar el doble para compensar un olvido.", example: "Never double up the next day." },
      { term: "Side effect", definition: "Efecto secundario.", example: "Swollen ankles are a common side effect." },
      { term: "Dizzy", definition: "Mareado.", example: "If you feel dizzy, sit or lie down until it passes." },
      { term: "Grapefruit", definition: "Pomelo. La HSE indica no tomarlo con amlodipino.", example: "Don't have grapefruit or grapefruit juice with this tablet." },
      { term: "Patient information leaflet", definition: "Prospecto.", example: "It's all in the patient information leaflet." },
    ],
    keyPhrases: [
      { phrase: "This tablet is to bring down your blood pressure.", translation: "Esta pastilla es para bajarle la tensión.", context: "Empieza por el para qué, en palabras sencillas." },
      { phrase: "Take one tablet once a day, around the same time every day.", translation: "Tome una pastilla una vez al día, más o menos a la misma hora.", context: "Dosis y horario en una sola frase." },
      { phrase: "If you forget one, skip it and take the next one at the usual time.", translation: "Si se olvida de una, sáltesela y tome la siguiente a su hora.", context: "Es el consejo de la HSE para el amlodipino; no vale para todos los medicamentos." },
      { phrase: "Never take two to make up for it.", translation: "Nunca tome dos para compensar.", context: "Dilo aparte y despacio." },
      { phrase: "Keep taking it even if you feel well.", translation: "Siga tomándola aunque se encuentre bien.", context: "Mucha gente la deja al sentirse mejor." },
      { phrase: "Just to make sure I explained it well, can you tell me how you're going to take it?", translation: "Para asegurarme de que lo he explicado bien, ¿me cuenta cómo la va a tomar?", context: "El teach-back: la responsabilidad es tuya, no del paciente." },
      { phrase: "If you're worried about anything, talk to your GP or pharmacist.", translation: "Si algo le preocupa, hable con su médico de cabecera o su farmacéutico.", context: "GP se deletrea: «yi-pi»." },
    ],
    exercise: {
      instruction: "Elige la mejor opción para explicar la medicación.",
      questions: [
        { question: "¿Cuál es una pregunta de teach-back?", options: ["Do you understand?", "OK?", "Can you tell me how you're going to take it?"], correct: 2 },
        { question: "Según la HSE, si se olvida una dosis de amlodipino...", options: ["skip it and take the next one at the usual time", "take two the next day", "stop taking it"], correct: 0 },
        { question: "'To double up' significa...", options: ["doblar la pastilla", "tomar el doble", "tomarla dos semanas"], correct: 1 },
        { question: "El paciente dice: 'I'll stop when I feel better.' ¿Qué respondes?", options: ["Good idea.", "Keep taking it even if you feel well.", "Take two, then."], correct: 1 },
        { question: "El paciente se equivoca al repetirlo. ¿Qué haces?", options: ["Lo explicas otra vez, de otra forma, y vuelves a comprobarlo", "Le dices que no ha escuchado", "Le das el prospecto y te vas"], correct: 0 },
      ],
    },
    practice: {
      key: "nursing-ie-discharge-meds",
      inPerson: true,
      title: "Explica una pastilla nueva antes del alta",
      brief:
        "Tommy Kavanagh, de 76 años, se va hoy a casa desde un hospital de Dublín con una pastilla nueva para la tensión: amlodipino de 5 mg, una vez al día. Vive solo y quiere irse ya. Lo que debe saber: a la misma hora cada día, sin pomelo; si se olvida de una, se la salta y nunca toma dos; seguir aunque se encuentre bien. Puede hincharle los tobillos o marearle un poco.",
      mission: "Explícaselo con palabras sencillas y consigue que te lo repita bien.",
      mustUse: [
        "This tablet is to bring down your blood pressure.",
        "Never take two to make up for it.",
        "Keep taking it even if you feel well.",
        "Can you tell me how you're going to take it?",
      ],
      characterName: "Tommy Kavanagh",
      characterRole: "Paciente, 76 años, se va hoy de alta",
      voiceId: "ZyYWFWAQ8NqzJGWzpBvJ",
      firstMessage: "Ah, there you are, nurse. Am I right to go home? My lift is coming at twelve.",
      persona:
        "Tommy Kavanagh, 76, a retired postman from Dublin. He lives alone. Good-humoured, stubborn and in a hurry to get home. He never took a daily tablet before and doesn't see the point of one if he feels well.",
      scenario:
        FACE_TO_FACE +
        "You are dressed and sitting on a chair next to your bed with your coat on. The nurse has come to explain a new tablet before you go: amlodipine 5 mg, once a day, for blood pressure. You don't know what it's for. Your wrong ideas: you plan to take it only on days you feel unwell; if you forgot one, you'd take two the next day. You drink a glass of grapefruit juice every morning: mention it if the nurse asks about food or drink or mentions grapefruit.",
      learnerGoal:
        "The nurse must explain what the tablet is for, how and when to take it, what to do about a missed dose (skip it, never double), grapefruit, and common side effects, and must check understanding by asking Tommy to say it back.",
      behaviour:
        IRISH +
        "Start in a hurry: \"Is this going to take long?\". Soon after: \"But I feel grand, what do I need a tablet for?\".\nIf the nurse uses jargon (hypertension, dose, adverse effects), say: \"In English, nurse!\".\nIf the nurse only asks \"Do you understand?\", say \"I do, yeah, yeah\" without showing that you've understood.\nAt some point ask: \"And if I forget one, I'll just take two the next day, will I?\".\nWhen asked to explain it back, get most of it right but make ONE mistake the first time about something they've explained (for example, that you can stop when you feel better). If they correct you kindly, say it back correctly.\nNever correct the nurse's medical information; if they skip something, just don't mention it.\nOnce you've said it back correctly, thank them, say your lift is waiting and end the conversation.",
      skillCriteria: [
        "Explains what the tablet is for in plain English, without jargon.",
        "Says clearly how to take it: one tablet, once a day, around the same time.",
        "Corrects the missed-dose idea: skip it, never take two.",
        "Explains why to keep taking it even when feeling well.",
        "Mentions grapefruit and at least one common side effect, and who to ask if worried (GP or pharmacist).",
        "Uses teach-back (asks the patient to say it in his own words) and kindly corrects the mistake, instead of only asking 'Do you understand?'.",
      ],
    },
    imageAlt: "Tommy, con el abrigo puesto y prisa por irse, escucha a una enfermera que le enseña una caja de pastillas.",
    imageScene: "a Spanish nurse in navy scrubs sitting and showing a plain unlabelled medicine box; facing them, a good-humoured Irish man of 76 already wearing his coat and flat cap, sitting on a chair by a hospital bed with a small suitcase",
  },

  // ───────────────────────── 4. RELEVO ─────────────────────────
  {
    slug: "relevo-isbar3",
    order: 4,
    free: false,
    duration: "20 min",
    title: "Relevo de enfermería en inglés con ISBAR3 | aprendoingles.online",
    h1: "Dar el relevo en inglés con el método ISBAR3",
    metaDescription:
      "Aprende a dar el relevo de turno en inglés con ISBAR3, el método de las guías clínicas irlandesas: estructura, frases y práctica por voz.",
    description:
      "ISBAR3, el método de las guías irlandesas para pasar el turno: ordenado, breve y con comprobación de que te han entendido.",
    intro:
      "Quizá conozcas SBAR. En Irlanda, las guías clínicas nacionales recomiendan ISBAR3 para el relevo: Identify, Situation, Background, Assessment y tres erres: Recommendation, Read-back (quien recibe repite lo importante) y Risk (una pausa para pensar en los riesgos). La idea es sencilla: siempre el mismo orden, para que nada se quede en el tintero cuando todo el mundo tiene prisa.",
    vocabulary: [
      { term: "Handover", definition: "Relevo, cambio de turno.", example: "I'll give you a quick handover before I go." },
      { term: "Obs", definition: "Constantes vitales (de «observations»).", example: "Her obs are due at nine." },
      { term: "INEWS", definition: "Sistema irlandés de alerta precoz: puntúa las constantes para detectar si un paciente empeora.", example: "Check her INEWS with the next set of obs." },
      { term: "Sats", definition: "Saturación de oxígeno.", example: "Her sats are ninety-four percent on two litres." },
      { term: "Resp rate", definition: "Frecuencia respiratoria.", example: "Her resp rate went up from eighteen to twenty-two." },
      { term: "Drug chart / Kardex", definition: "Hoja de medicación. En muchos hospitales irlandeses oirás «Kardex».", example: "It's written up on the Kardex." },
      { term: "Read-back", definition: "Repetir en voz alta la información para confirmarla.", example: "Can you read that back to me?" },
      { term: "Falls risk", definition: "Riesgo de caídas.", example: "She's a falls risk, so keep the call bell close to her." },
    ],
    keyPhrases: [
      { phrase: "I'm handing over Bridget Nolan, in bed twelve.", translation: "Te paso a Bridget Nolan, de la cama doce.", context: "Identify: quién es y dónde está." },
      { phrase: "She was admitted yesterday with pneumonia.", translation: "Ingresó ayer por una neumonía.", context: "Background: motivo de ingreso." },
      { phrase: "Her resp rate has gone up from eighteen to twenty-two.", translation: "La frecuencia respiratoria le ha subido de dieciocho a veintidós.", context: "Da el cambio, no solo el número." },
      { phrase: "I'm concerned about her breathing.", translation: "Me preocupa cómo respira.", context: "Assessment: tu valoración, dicha claramente." },
      { phrase: "She needs her obs repeated at nine.", translation: "Hay que repetirle las constantes a las nueve.", context: "Recommendation: qué hay que hacer y cuándo." },
      { phrase: "Can you read that back to me, please?", translation: "¿Me lo repites, por favor?", context: "Read-back: es parte del método, no una falta de confianza." },
      { phrase: "Sorry, just to correct that: she IS allergic to penicillin.", translation: "Perdona, una corrección: SÍ es alérgica a la penicilina.", context: "Corrige en el momento, sin rodeos." },
    ],
    exercise: {
      instruction: "Elige la opción correcta sobre el relevo con ISBAR3.",
      questions: [
        { question: "¿Qué son las tres erres de ISBAR3?", options: ["Report, Repeat, Rest", "Recommendation, Read-back, Risk", "Review, Record, Return"], correct: 1 },
        { question: "'She was admitted yesterday with pneumonia' corresponde a...", options: ["Background", "Risk", "Read-back"], correct: 0 },
        { question: "¿Qué frase informa mejor de un cambio?", options: ["Her breathing is a bit weird.", "Her resp rate is a number.", "Her resp rate has gone up from eighteen to twenty-two."], correct: 2 },
        { question: "Tu compañera repite mal una alergia. ¿Qué haces?", options: ["Lo corriges en el momento", "Lo apuntas para mañana", "No dices nada para no incomodar"], correct: 0 },
        { question: "'Her obs are due at nine' significa que...", options: ["la operan a las nueve", "le tocan las constantes a las nueve", "se va de alta a las nueve"], correct: 1 },
      ],
    },
    practice: {
      key: "nursing-ie-handover",
      inPerson: true,
      title: "Da el relevo a una compañera con prisa",
      brief:
        "Son las 20:00 en un hospital de Limerick y acabas el turno. Pasas a Aoife una paciente: Bridget Nolan, 82 años, cama 12. Ingresó ayer por neumonía. Antibiótico intravenoso, según su hoja de medicación. Alérgica a la penicilina. Saturación del 94 % con 2 litros de oxígeno. La frecuencia respiratoria le ha subido de 18 a 22 esta tarde. El médico ya lo sabe y pide repetir constantes a las 21:00 y avisarle si empeora. Riesgo de caídas.",
      mission: "Da el relevo completo en orden ISBAR3 y asegúrate de que Aoife lo repite bien.",
      mustUse: [
        "I'm handing over Bridget Nolan",
        "I'm concerned about her breathing.",
        "She needs her obs repeated at nine.",
        "Can you read that back to me, please?",
      ],
      characterName: "Aoife Brennan",
      characterRole: "Enfermera del turno de noche",
      voiceId: "63T2Z5X6a8FKjTpmpqjH",
      firstMessage: "Hiya! Sorry, I'm only in the door. Go on, who have you got for me?",
      persona:
        "Aoife Brennan (say it \"EE-fa\"), 34, a staff nurse in Limerick starting the night shift. Friendly, fast-talking and capable. She has six patients to take over, so she wants it short and in order.",
      scenario:
        FACE_TO_FACE +
        "You're at the nurses' station at 8 p.m. A colleague is finishing the day shift and is handing over ONE patient to you: an 82-year-old woman called Bridget Nolan in bed 12. You know nothing about her yet: everything has to come from your colleague. Never supply clinical facts yourself.",
      learnerGoal:
        "The colleague must give a structured ISBAR3 handover: who and where, current situation (resp rate up from 18 to 22, sats 94% on 2 litres), background (admitted yesterday with pneumonia, IV antibiotics, penicillin allergy), assessment (concerned about her breathing), recommendation (doctor is aware, repeat obs at 9 p.m., contact the doctor if she gets worse), read-back and risks (falls, allergy).",
      behaviour:
        IRISH +
        "Listen and take notes with short reactions (\"right\", \"OK, go on\"). Speak at a natural speed.\nIf the information comes in a mess, say: \"Hang on, start from the top. Who is she and why is she in?\".\nIf something essential hasn't come up after a while, ask ONE general question, such as \"Anything I should watch out for?\". Do not ask directly about the allergy or the falls risk.\nWhen asked to read it back, or when your colleague says that's everything, read it back briefly with exactly ONE mistake about something they told you: say no known allergies if they told you about the penicillin allergy; if they never mentioned the allergy, say the obs are at ten instead of nine. End that turn by asking \"Is that right?\" and STOP: wait for your colleague's answer, never say goodbye in the same turn as the read-back. If they correct you, thank them and repeat it correctly. If they don't notice, carry on as if it were right.\nOnly after they have answered, say \"Perfect, go on home, you're wrecked\" and end the conversation.",
      skillCriteria: [
        "Identifies the patient and the bed at the start.",
        "Follows the ISBAR3 order instead of jumping between facts.",
        "Reports the change with numbers (resp rate from 18 to 22, sats 94% on 2 litres).",
        "Gives the background: admitted yesterday with pneumonia, IV antibiotics, penicillin allergy.",
        "States a clear assessment and recommendation (concern about her breathing, doctor aware, obs at nine, contact the doctor if she gets worse).",
        "Asks for or listens to the read-back, corrects the mistake and mentions the risks (allergy, falls).",
      ],
    },
    imageAlt: "Dos enfermeras en el control de planta al anochecer: una da el relevo y Aoife, recién llegada, toma notas deprisa.",
    imageScene: "two nurses at a hospital nurses' station at dusk: a Spanish nurse in navy scrubs calmly handing over, and an Irish nurse with red hair, coat still over her arm, quickly taking notes; warm desk lamp, dim ward corridor behind",
  },
];
