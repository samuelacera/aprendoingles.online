/**
 * «Inglés para fuerzas y cuerpos de seguridad», bloque B1 (lecciones 9-16):
 * patrulla y comisaría. El plan del área está en aprendoingles/ingles-policial.md
 * y el bloque A2, en policial-a2.mjs. Se valida con scripts/check-policial.mjs.
 * Criterios de nivel (B1): 6 palabras y 5 frases por lección, frases clave de 15
 * palabras como máximo, ejemplos de 16 y un solo imprevisto por práctica.
 *
 * Pendiente de que lo revise un agente con experiencia y buen inglés; la
 * lección 15, además, un jurista. Se enseña inglés, no derecho: ante la duda,
 * manda el procedimiento de cada unidad.
 *
 * Fuentes (consultadas el 31-12-2026):
 * - L9, documentos que lleva quien conduce (permiso de conducir, permiso de
 *   circulación y tarjeta de inspección técnica): art. 59 del RDL 6/2015,
 *   https://www.boe.es/buscar/act.php?id=BOE-A-2015-11722 y art. 26 del
 *   Reglamento General de Vehículos, https://www.boe.es/buscar/act.php?id=BOE-A-1999-1826
 * - L10, denuncia: arts. 267 y 268 de la LECrim (acta, firma y resguardo),
 *   https://www.boe.es/buscar/act.php?id=BOE-A-1882-6036 y art. 6 de la Ley
 *   4/2015 (copia, asistencia lingüística gratuita y traducción de la copia),
 *   https://www.boe.es/buscar/act.php?id=BOE-A-2015-4606
 * - L13, accidentes: arts. 129 y 130 del Reglamento General de Circulación
 *   (auxilio, luz de emergencia y no rellenar el parte en la plataforma de
 *   circulación), https://www.boe.es/buscar/act.php?id=BOE-A-2003-23514
 *   Firma de ambos conductores: impreso de la declaración amistosa (Generali),
 *   https://www.generali.es/content/dam/generali-seguros/web/servicios/coche-y-moto/Declaracion_amistosa_de_accidente_(editable).pdf
 *   La web de la DGT estaba en mantenimiento: contrastar cuando vuelva.
 * - L14, víctimas: arts. 3, 4, 5, 6, 9 y 10 de la Ley 4/2015 (trato respetuoso,
 *   persona acompañante, información, intérprete y oficinas de asistencia).
 * - L15, persona detenida: art. 520 de la LECrim, y las directivas 2010/64/UE
 *   (arts. 2 y 3), 2012/13/UE (arts. 3 y 4) y 2013/48/UE (arts. 3, 5, 6 y 7),
 *   https://eur-lex.europa.eu/eli/dir/2010/64/oj
 *   https://eur-lex.europa.eu/eli/dir/2012/13/oj
 *   https://eur-lex.europa.eu/eli/dir/2013/48/oj
 * - L16, patrullas conjuntas: arts. 17 y 19 de la Decisión 2008/615/JAI,
 *   https://eur-lex.europa.eu/eli/dec/2008/615/oj
 *   (el Reglamento (UE) 2024/982, Prüm II, no sustituye esos dos artículos).
 * Las personas, los lugares y los casos de las prácticas son inventados.
 */
export const COURSE_REF = "course-ingles-para-fuerzas-seguridad";
export const ID_PREFIX = "lesson-policial";
export const SECTION = "Nivel B1 · Patrulla y comisaría";

const B1 =
  "LANGUAGE LEVEL: the learner has intermediate (B1) English. Use common words and one or two short sentences per turn, 20 words at most. Ask one thing at a time. No idioms. If they don't understand, say it again with simpler words. Be patient with pauses. ";
const FACE_TO_FACE =
  "This is a FACE-TO-FACE conversation, not a phone call: never mention being on a call or hanging up. ";
const REAL =
  "You are a real person in a real situation: never mention AI, role-play or characters, and never correct the learner's English. Never explain the law or police procedure to the learner. ";

export const lessons = [
  // ───────────────────────── 9 ─────────────────────────
  {
    slug: "control-de-trafico",
    order: 9,
    free: true,
    duration: "20 min",
    title: "Un control de tráfico en inglés | aprendoingles.online",
    h1: "Un control de tráfico: claro, breve y con educación",
    metaDescription:
      "Haz un control de tráfico en inglés: saluda, pide la documentación, da instrucciones seguras y despídete. Nivel B1, con práctica por voz.",
    description: "Saludar, pedir la documentación, dar instrucciones seguras y cerrar el control.",
    intro:
      "Quien ve una luz azul en el retrovisor repasa su vida entera en tres segundos. Si además no entiende el idioma, improvisa: se baja del coche, busca en la guantera, sonríe demasiado. Tú marcas el ritmo. Di qué es esto, qué quieres que haga y en qué orden, una instrucción cada vez. Las órdenes, en imperativo y con «please»: es firme y es educado.",
    vocabulary: [
      { term: "Routine check", definition: "Control rutinario. «Check», no «control»: en inglés, «control» es dominar o manejar algo.", example: "Don't worry, this is only a routine check." },
      { term: "Driving licence", definition: "Permiso de conducir en inglés británico. En Estados Unidos dicen «driver's license».", example: "Is this your driving licence?" },
      { term: "Registration document", definition: "Permiso de circulación. La tarjeta de la ITV puedes explicarla como «the technical inspection card».", example: "The registration document is usually in the glove compartment." },
      { term: "Hire car", definition: "Coche de alquiler en inglés británico. En Estados Unidos, «rental car».", example: "Is this your own car or a hire car?" },
      { term: "Boot", definition: "Maletero en inglés británico, y también «bota». En Estados Unidos, «trunk».", example: "What do you have in the boot?" },
      { term: "To pull over", definition: "Parar el coche a un lado de la vía. Es lo que pides con la mano o con las luces.", example: "Please pull over behind the police car." },
    ],
    keyPhrases: [
      { phrase: "Good afternoon. This is a routine check.", translation: "Buenas tardes. Esto es un control rutinario.", context: "Lo primero, el motivo. Baja la tensión y ahorra preguntas." },
      { phrase: "Please turn off the engine and stay in the car.", translation: "Apague el motor y quédese en el coche, por favor.", context: "Dos instrucciones cortas, en el orden en que se hacen." },
      { phrase: "Could I see your driving licence and the car documents, please?", translation: "¿Me enseña el permiso de conducir y la documentación del coche, por favor?", context: "«The car documents» lo entiende todo el mundo. Después concretas." },
      { phrase: "That's fine. Please get out slowly and open the boot.", translation: "De acuerdo. Salga despacio y abra el maletero, por favor.", context: "Cuando lo que buscas no está a mano. «Slowly» es la palabra importante." },
      { phrase: "Everything is in order. You can go now.", translation: "Está todo en orden. Ya puede marcharse.", context: "Cierra tú el control. Si no lo dices, no saben si pueden irse." },
    ],
    exercise: {
      instruction: "Elige la mejor opción para el control.",
      questions: [
        { question: "¿Cuál es la mejor forma de empezar?", options: ["Good afternoon. This is a routine check.", "What have you done?", "Good afternoon. This is a routine control."], correct: 0 },
        { question: "Complete: Please turn ___ the engine.", options: ["out", "down", "off"], correct: 2 },
        { question: "A British driver says: 'My jacket is in the boot.' Where is it?", options: ["Under the seat", "In the back of the car, with the luggage", "Inside a shoe"], correct: 1 },
        { question: "The driver suddenly starts to open the door. What do you say?", options: ["Go, go, go!", "Where are you from?", "Please wait. Stay in the car for a moment."], correct: 2 },
        { question: "¿Cómo dejas claro que el control ha terminado?", options: ["Everything is in order. You can go now.", "The check is order. You go.", "I have no more desire."], correct: 0 },
      ],
    },
    practice: {
      key: "police-b1-traffic-check",
      inPerson: true,
      title: "Haz un control rutinario a Martin",
      brief:
        "Son las cuatro de la tarde y estás en un control rutinario a la salida de la ciudad. Paras un coche de alquiler. Conduce Martin Shaw, un turista británico que viaja con su mujer. Estás de pie junto a su ventanilla.",
      mission: "Dile qué es el control, pídele que apague el motor, revisa su documentación, resuelve lo que surja con instrucciones claras y despídete.",
      mustUse: ["This is a routine check.", "Please turn off the engine and stay in the car.", "Could I see your driving licence and the car documents, please?", "Please get out slowly and open the boot."],
      characterName: "Martin Shaw",
      characterRole: "Turista británico en un coche de alquiler",
      voiceId: "JBFqnCBsd6RMkjVDRZzb",
      firstMessage: "Good afternoon, officer. Is everything all right? Was I driving too fast?",
      persona: "Martin Shaw, 52, a British maths teacher on holiday with his wife, Helen. Polite, honest and a bit nervous with police officers.",
      scenario:
        FACE_TO_FACE + REAL +
        "You are sitting in a hire car at the side of a road in Spain. The learner is a police officer standing at your window. The engine is on. Facts, one per question: you are driving to Granada for the weekend; it is a hire car; the car documents are in the glove compartment and you can give them now; your driving licence is in your jacket, and your jacket is in the boot. You were not driving too fast.",
      learnerGoal:
        "The learner must say it is a routine check, ask you to turn off the engine and stay in the car, ask for your licence and the car documents, tell you how to get the licence safely, and tell you that you can go.",
      behaviour:
        B1 +
        "Do what they tell you and say it aloud, because it helps: 'OK, the engine is off.' or 'Here are the car documents.'\nOne obstacle: when they ask for your licence, say: 'Oh. It's in my jacket, in the boot. I'll get it now!' and start to open the door. Wait for their instructions. If they say nothing, ask: 'Can I get out?'\nWhen they tell you how to do it, say: 'Here is my licence.'\nIf they don't say that the check is finished, ask: 'Is that all? Can I go?'\nWhen they say you can go, say: 'Thank you, officer. Have a good day.' and end. If something is missing after four and a half minutes, say your wife is too hot in the car, ask if you can go, and end politely.",
      skillCriteria: [
        "Greets Martin and explains that this is a routine check.",
        "Asks him to turn off the engine and stay in the car.",
        "Asks for the driving licence and the car documents.",
        "Gives clear, calm instructions so that he can get the licence safely from the boot.",
        "Says that the check is finished and that he can go.",
      ],
      steps: [
        "Saluda y di que es un control rutinario",
        "Pide que apague el motor y siga dentro",
        "Pide el permiso y la documentación del coche",
        "Da instrucciones claras si algo no está a mano",
        "Di que está todo en orden y despídete",
      ],
      notes: [
        [
          ["El motivo", "This is a routine check", "es un control rutinario"],
          ["Si se preocupa", "Don't worry, we are checking many cars today", "hoy paramos muchos coches"],
        ],
        [
          ["Motor", "Please turn off the engine", "apague el motor"],
          ["Después", "And stay in the car, please", "y quédese en el coche"],
        ],
        [
          ["De la persona", "Your driving licence", "el permiso de conducir"],
          ["Del coche", "The registration document and the technical inspection card", "permiso de circulación y tarjeta de la ITV"],
          ["Pregunta", "Is this a hire car?", "¿es un coche de alquiler?"],
        ],
        [
          ["Si va con prisa", "Please wait a moment", "espere un momento"],
          ["Pregunta", "Where is it exactly?", "¿dónde está exactamente?"],
          ["Una cada vez", "First..., then...", "primero..., después..."],
        ],
        [
          ["Todo bien", "Everything is in order", "está todo en orden"],
          ["Cierre", "You can go now. Have a safe trip", "ya puede irse, buen viaje"],
        ],
      ],
      stance: [
        ["Tu objetivo", "Un control seguro, corto y que se entienda a la primera"],
        ["Mantén", "Una instrucción cada vez, y que espere a oírla"],
        ["Evita", "Que salga del coche sin que tú se lo digas"],
      ],
    },
    imageAlt: "Una agente habla con calma junto a la ventanilla de un coche de alquiler con un turista algo nervioso al volante.",
    imageScene: "Single scene at the side of a sunny Spanish road: a calm Spanish woman police officer of 35 in a plain dark navy uniform without badges or text, standing next to the window of a small hire car, open hand gesture asking to wait; inside, a polite British man of 52 with both hands on the wheel and a slightly worried smile, his wife next to him with a sun hat; olive trees behind",
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    slug: "recoger-una-denuncia-por-robo",
    order: 10,
    free: false,
    duration: "20 min",
    title: "Recoger una denuncia por robo en inglés | aprendoingles.online",
    h1: "Recoger una denuncia: qué falta, desde cuándo y cómo era",
    metaDescription:
      "Recoge en inglés los datos de una denuncia por robo: qué falta, cuándo y dónde, y repásalo antes de firmar. Nivel B1, con práctica por voz.",
    description: "Preguntar qué falta, dónde y cuándo, leerlo en voz alta y corregirlo antes de firmar.",
    intro:
      "Quien denuncia cuenta la historia por el final: «me lo han quitado todo». Tú la necesitas por el principio. Ordénala con preguntas cortas en pasado, una cada vez, y no des nada por oído hasta que lo hayas repetido. Leer los datos en voz alta parece lento, pero más lento es corregir una hora equivocada cuando ya está firmada. Y ofrece intérprete aunque os vayáis entendiendo: la ley prevé asistencia lingüística gratuita para la víctima que denuncia y no habla la lengua oficial.",
    vocabulary: [
      { term: "Police report", definition: "Denuncia, en este contexto. No digas «denounce»: es condenar algo en público.", example: "You need a police report for your insurance company." },
      { term: "Theft", definition: "Robo o hurto sin violencia contra nadie. Se usa también si se llevan algo de un coche: «theft from a car».", example: "I'd like to report a theft from my car." },
      { term: "Robbery", definition: "Robo con violencia o amenazas. Si nadie vio al ladrón, casi seguro que no es «robbery».", example: "It was a robbery: he pushed her and took the phone." },
      { term: "Burglary", definition: "Robo en una casa o en un local, entrando sin permiso. La calificación legal la pone el atestado, no el diccionario.", example: "There was a burglary in the flat next door." },
      { term: "Statement", definition: "Declaración. «To make a statement» es declarar; «to sign a statement», firmarla.", example: "Please read your statement before you sign it." },
      { term: "Serial number", definition: "Número de serie de un aparato. Ayuda a reconocerlo si aparece.", example: "The serial number is on the box of the camera." },
    ],
    keyPhrases: [
      { phrase: "I'm going to ask you some questions and write everything down.", translation: "Le voy a hacer unas preguntas y lo voy a apuntar todo.", context: "Explica el plan. Así entiende los silencios mientras escribes." },
      { phrase: "Can you describe what was stolen?", translation: "¿Puede describir lo que le han robado?", context: "«Stolen» viene de «steal»: se roba una cosa. A una persona, «rob»." },
      { phrase: "When did you last see it?", translation: "¿Cuándo lo vio por última vez?", context: "Con «did», el verbo va en su forma base: «see», no «saw»." },
      { phrase: "I'll read it back to you. Tell me if anything is wrong.", translation: "Se lo voy a leer. Dígame si hay algo mal.", context: "«Read back» es leer en voz alta lo que te han dicho, para comprobarlo." },
      { phrase: "Please sign here. This copy is for you.", translation: "Firme aquí, por favor. Esta copia es para usted.", context: "Al final, cuando está todo comprobado." },
    ],
    exercise: {
      instruction: "Elige la mejor opción para recoger la denuncia.",
      questions: [
        { question: "Someone broke a car window and took a bag. Nobody was in the car. What do you call it in English?", options: ["A robbery with violence", "A theft from a car", "A denounce"], correct: 1 },
        { question: "Complete: When did you last ___ the bag?", options: ["saw", "seen", "see"], correct: 2 },
        { question: "¿Cuál es correcta?", options: ["My camera was stolen.", "My camera was robbed.", "They robbed my camera."], correct: 0 },
        { question: "The person says: 'No, that time is wrong.' What do you do?", options: ["Say: 'It's OK, it's not important.'", "Say: 'Thank you. What time was it?' and correct it.", "Ask her to sign first."], correct: 1 },
        { question: "'I'll read it back to you' means...", options: ["I'll give it back to you.", "I'll read it later, alone.", "I'll read it aloud so you can check it."], correct: 2 },
      ],
    },
    practice: {
      key: "police-b1-theft-report",
      inPerson: true,
      title: "Recoge la denuncia de Joanna",
      brief:
        "Estás en la oficina de denuncias. Joanna Foster, una turista estadounidense, viene porque le han robado una bolsa del coche de alquiler. Entiende tu inglés, pero el documento se redacta en español. Tú recoges los datos y los repasas con ella.",
      mission: "Explica qué vas a hacer y ofrece un intérprete, averigua qué falta, dónde y cuándo ha sido, léele los datos y corrige lo que haga falta.",
      mustUse: ["I'm going to ask you some questions", "Can you describe what was stolen?", "When did you last see it?", "Tell me if anything is wrong."],
      characterName: "Joanna Foster",
      characterRole: "Turista estadounidense que viene a denunciar",
      voiceId: "XrExE9yKIg1WjnnlVkGX",
      firstMessage: "Hello. Someone broke into my rental car and took my bag. I need to report it.",
      persona: "Joanna Foster, 46, an American photographer on holiday in Spain. Organised, but tired and annoyed today. She answers clearly when the question is clear.",
      scenario:
        FACE_TO_FACE + REAL +
        "You are sitting in a police station in Spain, in front of the learner, who is taking your report. Facts, one per question: the bag was a small black backpack; inside there was a grey camera and your passport; you don't have the serial number here, but it is on the box at home; the car was in the car park next to the castle; you left the car at eleven, with the backpack inside; a back window was broken; you didn't see anybody. You think you came back at half past one.",
      learnerGoal:
        "The learner must explain what they will do and offer an interpreter, find out what was stolen, where and when, read the information back to you, correct a mistake, and finish by explaining the signature or your copy.",
      behaviour:
        B1 +
        "Give one fact per question. If they ask 'What happened?', tell only the beginning: you visited the castle, came back and the window was broken.\nIf they offer an interpreter, say: 'Yes, please, for the final document.'\nOne obstacle: the time. First say you came back at half past one. When the learner reads the information back, or repeats the time, say: 'Sorry, that's wrong. I checked my ticket. It was half past two.' Wait for them to correct it.\nIf they never read it back, ask: 'Can you check that with me, please? I'm not sure about the time.'\nWhen the time is correct and they mention the signature or your copy, say: 'Perfect. Thank you for your patience.' and end. If something is missing after four and a half minutes, say you have to call your insurance company and end.",
      skillCriteria: [
        "Explains what is going to happen and offers an interpreter.",
        "Finds out what was stolen, with a useful description.",
        "Finds out where and between what times it happened.",
        "Reads the information back and corrects the time.",
        "Closes the report: signature and copy for Joanna.",
      ],
      steps: [
        "Explica qué vas a hacer y ofrece intérprete",
        "Averigua qué le han robado y cómo era",
        "Averigua dónde y entre qué horas ha sido",
        "Lee los datos en voz alta y corrige",
        "Cierra con la firma y su copia",
      ],
      notes: [
        [
          ["El plan", "I'll ask questions and write everything down", "pregunto y lo apunto todo"],
          ["Intérprete", "Would you like an interpreter? It's free", "¿quiere intérprete? Es gratis"],
          ["El motivo", "The document is in Spanish", "el documento está en español"],
        ],
        [
          ["El objeto", "What colour is it? How big is it?", "¿de qué color y tamaño es?"],
          ["Dentro", "What was inside?", "¿qué había dentro?"],
          ["Si hay aparatos", "Do you know the serial number?", "¿sabe el número de serie?"],
        ],
        [
          ["Lugar", "Where was the car?", "¿dónde estaba el coche?"],
          ["Primera hora", "What time did you leave the car?", "¿a qué hora dejó el coche?"],
          ["Segunda hora", "What time did you come back?", "¿a qué hora volvió?"],
          ["Testigos", "Did you see anybody?", "¿vio a alguien?"],
        ],
        [
          ["Empieza", "So, you left the car at...", "entonces, dejó el coche a las..."],
          ["Si algo falla", "Thank you. I'll correct it", "gracias, lo corrijo"],
          ["Vuelve a mirar", "Is that right now?", "¿ahora está bien?"],
        ],
        [
          ["Firma", "Read it with the interpreter, and then sign here", "léalo con el intérprete y firme aquí"],
          ["Copia", "This copy is for you", "esta copia es para usted"],
          ["Traducción", "You can ask for a translation of your copy", "puede pedir la traducción de su copia"],
        ],
      ],
      stance: [
        ["Tu objetivo", "Unos datos exactos, comprobados por ella antes de firmar"],
        ["Puedes ofrecer", "Intérprete, una copia y su traducción"],
        ["No prometas", "Que la bolsa vaya a aparecer"],
      ],
    },
    imageAlt: "Un agente repasa los datos de una denuncia con una turista que señala una línea del papel en una oficina tranquila.",
    imageScene: "Single scene in a bright, simple police station office: an attentive Spanish man police officer of 40 in a plain dark navy uniform without badges or text, reading a blank sheet aloud with a pen in his hand; opposite him, a tired but organised American woman of 46 with a camera strap but no camera, pointing at one line of the sheet; a small plant and a round clock without numbers behind them",
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    slug: "descripcion-de-un-testigo",
    order: 11,
    free: false,
    duration: "20 min",
    title: "Preguntar a un testigo en inglés | aprendoingles.online",
    h1: "Preguntar a un testigo sin poner palabras en su boca",
    metaDescription:
      "Pide en inglés la descripción de una persona y un vehículo con preguntas abiertas, y separa lo visto de lo supuesto. B1, con práctica por voz.",
    description: "Pedir la descripción de una persona y un vehículo, y separar lo visto de lo supuesto.",
    intro:
      "La memoria es servicial: si preguntas «¿era blanca la furgoneta?», se vuelve blanca. Por eso se pregunta «what colour was the van?» y se espera. Pide lo que se ve, de lo general a lo concreto: altura, complexión, ropa, algo que llame la atención. Y distingue «I saw» de «I think». Las dos cosas se apuntan, pero no en la misma línea. «I'm not sure» también es un dato.",
    vocabulary: [
      { term: "Witness", definition: "Testigo. También es verbo: «to witness an accident».", example: "Two witnesses saw the van." },
      { term: "Build", definition: "Complexión física: «slim», delgada; «medium», media; «heavy», corpulenta.", example: "He was tall, with a slim build." },
      { term: "To wear", definition: "Llevar puesto. En pasado, «wore». Lo que se lleva en la mano va con «carry».", example: "She was wearing a red jacket and carrying a bag." },
      { term: "Number plate", definition: "Matrícula en inglés británico. En Estados Unidos y Canadá, «license plate».", example: "I only remember part of the number plate." },
      { term: "Dent", definition: "Abolladura. Un arañazo es «a scratch».", example: "The car had a big dent in the front door." },
      { term: "To notice", definition: "Darse cuenta, fijarse. No tiene que ver con dar una noticia.", example: "Did you notice anything unusual?" },
    ],
    keyPhrases: [
      { phrase: "Can you describe the person you saw?", translation: "¿Puede describir a la persona que vio?", context: "«The person», no «the thief»: todavía no sabes quién es ni qué hizo." },
      { phrase: "What was the person wearing?", translation: "¿Qué ropa llevaba?", context: "La ropa es lo que más ayuda en los primeros minutos." },
      { phrase: "Did you notice the number plate, or part of it?", translation: "¿Se fijó en la matrícula, o en una parte?", context: "Ofrece la salida de «una parte»: si no, te dirán que no." },
      { phrase: "Which way did it go?", translation: "¿Hacia dónde se fue?", context: "«It» es el vehículo. Para la persona, «he», «she» o «they»." },
      { phrase: "Did you see that, or do you think so?", translation: "¿Lo vio o lo cree?", context: "Dicho con calma. No es un reproche, es una comprobación." },
    ],
    exercise: {
      instruction: "Elige la mejor opción para hablar con un testigo.",
      questions: [
        { question: "Which question does NOT suggest an answer?", options: ["The van was white, wasn't it?", "Was it a white van?", "What colour was the van?"], correct: 2 },
        { question: "Complete: What was the person ___?", options: ["wearing", "wear", "wore"], correct: 0 },
        { question: "The witness says: 'He looked like a criminal.' What do you ask?", options: ["Yes, I understand.", "What did you see exactly?", "Where was he from?"], correct: 1 },
        { question: "«Did you notice the dent?» pregunta si...", options: ["dio usted la noticia", "se fijó en la abolladura", "vio al dentista"], correct: 1 },
        { question: "The witness isn't sure about the colour. What do you say?", options: ["That's OK. I'll write that you are not sure.", "Please choose one colour.", "Then it's not useful."], correct: 0 },
      ],
    },
    practice: {
      key: "police-b1-witness-description",
      inPerson: true,
      title: "Averigua qué vio Walter desde su balcón",
      brief:
        "Esta mañana, muy temprano, alguien ha roto el escaparate de una tienda de móviles y se ha ido en un vehículo. Walter Hughes, un turista canadiense, lo vio desde el balcón de su apartamento. Hablas con él en la calle, delante de la tienda.",
      mission: "Averigua qué vio y a qué hora, cómo era la persona, cómo era el vehículo y hacia dónde fue. Separa lo que vio de lo que supone.",
      mustUse: ["Can you describe the person you saw?", "What was the person wearing?", "Did you notice the number plate, or part of it?", "Did you see that, or do you think so?"],
      characterName: "Walter Hughes",
      characterRole: "Turista canadiense, testigo",
      voiceId: "pqHfZKP75CvOlQylNhV4",
      firstMessage: "Good morning, officer. I saw it all from my balcony, up there.",
      persona: "Walter Hughes, 68, a retired Canadian postman on holiday. Friendly, a good observer and happy to help. He likes to guess the end of every story.",
      scenario:
        FACE_TO_FACE + REAL +
        "You are standing in the street with the learner, who is a police officer. Facts, one or two per question: it was about ten to seven; you heard glass break and looked down; one person ran out of the shop; he was about six feet tall and slim; he was wearing a green jacket and a grey cap; he was carrying a black sports bag; you didn't see his face; he got into a white van; the van had a dent in the back door; the number plate started with four, seven, and you don't remember the rest; it went towards the harbour.",
      learnerGoal:
        "The learner must find out what you saw and when, get a description of the person and of the vehicle, ask which way it went, and separate what you saw from what you only think.",
      behaviour:
        B1 +
        "Give one or two facts per question, not the full story. If they ask a general question, ask: 'Where should I start?'\nIf they suggest a wrong detail, say: 'No, I don't think so.'\nOne obstacle: after you describe the person, say with confidence: 'He works in that shop, you know.' If they ask how you know or whether you saw it, admit: 'Well... I don't know that. I just think so.' If they don't ask, say it once more.\nTell them about the dent and the number plate only if they ask about the van.\nWhen they have the person, the van and the direction, say: 'I hope that helps. I'm here until Sunday.' and end. If something is missing after four and a half minutes, say your wife is waiting for breakfast and end.",
      skillCriteria: [
        "Finds out what Walter saw and at what time.",
        "Gets a description of the person: height, build and clothes.",
        "Gets a description of the vehicle, including part of the number plate.",
        "Finds out which way the vehicle went.",
        "Separates what he saw from what he only thinks, without being rude.",
      ],
      steps: [
        "Pregunta qué vio y a qué hora",
        "Pide la descripción de la persona",
        "Pide la descripción del vehículo y la matrícula",
        "Pregunta hacia dónde se fue",
        "Separa lo que vio de lo que supone",
      ],
      notes: [
        [
          ["Empieza", "What did you see first?", "¿qué vio primero?"],
          ["Hora", "What time was it, more or less?", "¿qué hora era, más o menos?"],
        ],
        [
          ["Físico", "How tall? What build?", "altura y complexión"],
          ["Ropa", "What was the person wearing?", "¿qué ropa llevaba?"],
          ["En la mano", "Was the person carrying anything?", "¿llevaba algo en la mano?"],
          ["Si habla en pies", "One foot is about thirty centimetres", "un pie son unos 30 cm"],
        ],
        [
          ["Vehículo", "What kind of vehicle? What colour?", "¿qué tipo y qué color?"],
          ["Detalles", "Was there anything special about it?", "¿tenía algo especial?"],
          ["Matrícula", "Do you remember any numbers or letters?", "¿recuerda algún número o letra?"],
        ],
        [
          ["Pregunta", "Which way did it go?", "¿hacia dónde se fue?"],
          ["Que señale", "Can you show me, please?", "¿me lo indica?"],
        ],
        [
          ["Comprueba", "How do you know that?", "¿cómo lo sabe?"],
          ["Si es una idea", "Thank you. I'll write that you think so", "apunto que lo cree"],
        ],
      ],
      stance: [
        ["Tu objetivo", "Hechos que otra patrulla pueda usar ahora mismo"],
        ["Evita", "Preguntas que ya llevan la respuesta dentro"],
        ["Recuerda", "Una suposición también se apunta, pero como suposición"],
      ],
    },
    imageAlt: "Un turista mayor señala calle abajo desde la acera mientras una agente toma notas delante de un escaparate roto.",
    imageScene: "Single scene in a quiet Spanish street in early morning golden light: a friendly retired Canadian man of 68 in a light jacket pointing down the street; next to him, a focused Spanish woman police officer of 30 in a plain dark navy uniform without badges or text, writing in a small notebook with blank pages; behind them, a small shop with a broken window and a balcony with flowers above",
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    slug: "calmar-una-discusion",
    order: 12,
    free: false,
    duration: "20 min",
    title: "Calmar una discusión en inglés | aprendoingles.online",
    h1: "Calmar una discusión sin darle la razón a nadie",
    metaDescription:
      "Calma en inglés a una persona enfadada: apártala, escúchala, pon límites, resume y propón una salida. Nivel B1, con práctica por voz.",
    description: "Apartar, escuchar, poner un límite, resumir lo que has oído y proponer una salida.",
    intro:
      "En la historia de la humanidad, nadie se ha calmado porque le griten «calm down». Funciona mejor lo contrario: bajar tú la voz, mover a la persona dos metros y dejar que cuente su versión. Reconocer un enfado no es dar la razón: «I understand you're upset» habla de cómo está, no de quién ha ganado. Después resumes, y cuando alguien se oye bien resumido suele quedarse sin nada que gritar.",
    vocabulary: [
      { term: "Argument", definition: "Discusión. Es un falso amigo: «discussion» es una conversación tranquila.", example: "There was an argument about the bill." },
      { term: "Upset", definition: "Disgustado, alterado. Menos acusador que «angry».", example: "He is upset because he lost his money." },
      { term: "To calm down", definition: "Calmarse. Para contarlo, perfecto. Como orden a gritos, suele empeorar las cosas.", example: "She calmed down when we listened to her." },
      { term: "To lower your voice", definition: "Bajar la voz.", example: "Could you lower your voice a little, please?" },
      { term: "Fair", definition: "Justo. «That's not fair» lo vas a oír mucho.", example: "I want to be fair to both of you." },
      { term: "To sort out", definition: "Resolver, arreglar un problema. Uno de los verbos compuestos que más compensan.", example: "Let's sort this out quietly." },
    ],
    keyPhrases: [
      { phrase: "Let's step over here, please.", translation: "Vamos a ponernos aquí, por favor.", context: "Separa sin tocar ni mandar callar. «Let's» te incluye a ti." },
      { phrase: "I understand you're upset, but please lower your voice.", translation: "Entiendo que esté disgustado, pero baje la voz, por favor.", context: "Primero reconoces, luego pones el límite." },
      { phrase: "I'm not on anyone's side. I want to hear you both.", translation: "No estoy de parte de nadie. Quiero escucharles a los dos.", context: "Para cuando te acusen de defender al otro." },
      { phrase: "So, if I understand correctly, you say it was already damaged.", translation: "Entonces, si lo entiendo bien, usted dice que ya estaba dañada.", context: "«You say» resume su versión sin hacerla tuya." },
      { phrase: "Can we go back in and talk about it calmly?", translation: "¿Podemos volver a entrar y hablarlo con calma?", context: "Una propuesta en forma de pregunta: al aceptarla, también es suya." },
    ],
    exercise: {
      instruction: "Elige la mejor opción para calmar la situación.",
      questions: [
        { question: "What does 'argument' mean here: 'They had an argument in the shop'?", options: ["Un argumento", "Una discusión", "Un acuerdo"], correct: 1 },
        { question: "¿Cómo le pides a alguien enfadado que baje la voz?", options: ["Shut up, please.", "Calm down now!", "I understand you're upset, but please lower your voice."], correct: 2 },
        { question: "He says: 'You are on his side!' What do you answer?", options: ["I'm not on anyone's side. I want to hear you both.", "Of course. He lives here.", "No, I'm on your side."], correct: 0 },
        { question: "Which sentence sums up his version without agreeing with it?", options: ["You are right, it was damaged.", "So, you say it was already damaged.", "It wasn't damaged before."], correct: 1 },
        { question: "Complete: Let's ___ this out quietly.", options: ["sort", "short", "sorting"], correct: 0 },
      ],
    },
    practice: {
      key: "police-b1-calm-argument",
      inPerson: true,
      title: "Calma a Josh en la puerta de la tienda",
      brief:
        "Una tienda de alquiler de bicicletas ha llamado: un cliente está gritando. El dueño le quiere cobrar 150 euros porque la bicicleta tiene un golpe. Tu compañero habla dentro con el dueño. Tú estás en la puerta con el cliente, Josh Palmer, un turista australiano.",
      mission: "Apártalo, deja que lo cuente, pídele que baje la voz, resume su versión sin darle la razón y propón volver a hablarlo con calma.",
      mustUse: ["Let's step over here, please.", "I understand you're upset, but please lower your voice.", "I'm not on anyone's side.", "Can we go back in and talk about it calmly?"],
      characterName: "Josh Palmer",
      characterRole: "Cliente australiano, muy enfadado",
      voiceId: "IKne3meq5aSn9XLyUdCD",
      firstMessage: "This is crazy! He wants a hundred and fifty euros for nothing!",
      persona: "Josh Palmer, 33, an Australian electrician on a cycling holiday. Normally easy-going, but furious today because he feels cheated. He is loud, never violent and never insulting.",
      scenario:
        FACE_TO_FACE + REAL +
        "You are outside a bike shop in Spain. The learner is a police officer. Another officer is inside with the owner. Facts, one per question: you hired the bike at ten this morning; the owner says there is a new dent and wants 150 euros; you say the dent was already there; you didn't tell him about it this morning; you took a photo of the bike before you left, and you can see the dent in it.",
      learnerGoal:
        "The learner must move you aside, let you explain, ask you to lower your voice, sum up your version without agreeing with it, and propose going back in to talk calmly.",
      behaviour:
        B1 +
        "Start loud and fast, but always in short sentences. Get a little calmer each time they listen, use a calm phrase or sum up what you said. If they only say 'calm down', answer: 'I AM calm!'\nOne obstacle: after your first explanation, say: 'You're on his side because he's from here!' Calm down if they say that they are neutral or want to hear both people.\nMention the photo only if they ask what happened this morning or if you can show anything.\nIf they say that you are right, ask: 'So I don't have to pay?' and wait.\nWhen they have summed up your version and proposed to go back in, say: 'All right. Let's go in and talk.' and end. If something is missing after four and a half minutes, say you need some water and end.",
      skillCriteria: [
        "Moves Josh aside politely.",
        "Lets him explain and asks at least one question about what happened.",
        "Recognises that he is upset and asks him to lower his voice.",
        "Stays neutral and sums up his version without agreeing with it.",
        "Proposes a calm next step with the owner.",
      ],
      steps: [
        "Apártalo de la puerta con educación",
        "Deja que lo cuente y pregunta detalles",
        "Reconoce el enfado y pide que baje la voz",
        "Resume su versión sin tomar partido",
        "Propón volver a hablarlo con calma",
      ],
      notes: [
        [
          ["Preséntate", "Hello, I'm Officer...", "hola, soy el agente o la agente..."],
          ["Muévelo", "Let's step over here, please", "vamos a ponernos aquí"],
        ],
        [
          ["Abre", "Tell me what happened", "cuénteme qué ha pasado"],
          ["Esta mañana", "How was the bike when you took it?", "¿cómo estaba la bicicleta al recogerla?"],
          ["Pruebas", "Can you show me anything?", "¿puede enseñarme algo?"],
        ],
        [
          ["Reconoce", "I understand you're upset", "entiendo que esté disgustado"],
          ["El límite", "Please lower your voice", "baje la voz, por favor"],
        ],
        [
          ["Neutral", "I want to hear you both", "quiero escuchar a los dos"],
          ["Resume", "So, you say that...", "entonces, usted dice que..."],
          ["Comprueba", "Is that right?", "¿es así?"],
        ],
        [
          ["Propón", "Can we go back in and talk calmly?", "¿entramos y lo hablamos con calma?"],
          ["La norma", "One person at a time, please", "de uno en uno, por favor"],
        ],
      ],
      stance: [
        ["Tu objetivo", "Que vuelva a entrar tranquilo y hablen por turnos"],
        ["Evita", "Decidir quién tiene razón o quién paga"],
        ["No aceptes", "Que siga gritando: reconoce el enfado y pon el límite"],
      ],
    },
    imageAlt: "Una agente escucha con gesto sereno a un cliente enfadado a unos pasos de la puerta de una tienda de bicicletas.",
    imageScene: "Single scene outside a small bike rental shop in a sunny Spanish old town: a calm Spanish woman police officer of 38 in a plain dark navy uniform without badges or text, open low hands, listening; in front of her, an upset Australian man of 33 in cycling clothes, one arm raised towards the shop; through the shop window, another officer talks to the owner next to a bicycle",
  },

  // ───────────────────────── 13 ─────────────────────────
  {
    slug: "accidente-de-trafico-leve",
    order: 13,
    free: false,
    duration: "20 min",
    title: "Un accidente de tráfico leve en inglés | aprendoingles.online",
    h1: "Un golpe de chapa: primero las personas, luego los papeles",
    metaDescription:
      "Atiende en inglés un accidente leve: comprueba si hay heridos, busca un sitio seguro, pregunta qué pasó y explica el parte. B1, con práctica.",
    description: "Comprobar si hay heridos, buscar un sitio seguro, preguntar qué pasó y explicar el parte.",
    intro:
      "Tras un golpe leve, todo el mundo dice «I'm fine». Lo dice la adrenalina, que no tiene estudios de medicina. Pregunta al llegar y vuelve a preguntar al rato. El orden no cambia: personas, lugar seguro, hechos y, al final, papeles. El parte tampoco se rellena en la calzada: el Reglamento General de Circulación manda hacerlo en un lugar seguro fuera de la vía. Y la culpa, mejor para otro momento.",
    vocabulary: [
      { term: "Damage", definition: "Daños en las cosas. Es incontable: nunca «damages» para un golpe. Las personas tienen «injuries».", example: "There is some damage to the back of the car." },
      { term: "To crash into", definition: "Chocar contra algo. Si el golpe es pequeño, basta con «to hit».", example: "The van crashed into a tree." },
      { term: "Hazard lights", definition: "Luces de emergencia, los cuatro intermitentes. La baliza V-16 puedes explicarla como «the emergency beacon».", example: "Please turn on your hazard lights." },
      { term: "Pavement", definition: "Acera en inglés británico. Cuidado: en Estados Unidos es el asfalto, y la acera es «sidewalk».", example: "Please wait on the pavement." },
      { term: "Accident form", definition: "Parte de accidente. El nombre formal del parte europeo es «European Accident Statement».", example: "Both drivers sign the accident form." },
      { term: "Insurance company", definition: "Compañía de seguros. «Insurance» se dice «in-SHU-rans».", example: "Send your copy to your insurance company." },
    ],
    keyPhrases: [
      { phrase: "Is anyone hurt?", translation: "¿Hay alguien herido?", context: "La primera frase, antes que el saludo." },
      { phrase: "Please move to the pavement. It's not safe here.", translation: "Pase a la acera, por favor. Aquí no es seguro.", context: "Una orden con su motivo se obedece antes." },
      { phrase: "What were you doing when the other car hit you?", translation: "¿Qué estaba haciendo cuando le golpeó el otro coche?", context: "Pasado continuo para lo que estaba pasando; simple para el golpe." },
      { phrase: "Do you have any pain? I can call an ambulance.", translation: "¿Le duele algo? Puedo llamar a una ambulancia.", context: "Repítela al rato. A veces la respuesta cambia." },
      { phrase: "Fill in the accident form in a safe place, off the road.", translation: "Rellene el parte en un lugar seguro, fuera de la vía.", context: "«Fill in» es rellenar un formulario." },
    ],
    exercise: {
      instruction: "Elige la mejor opción para atender el accidente.",
      questions: [
        { question: "You arrive at a small accident. What do you say first?", options: ["Is anyone hurt?", "Whose fault was it?", "Where are your documents?"], correct: 0 },
        { question: "Complete: What were you doing when the other car ___ you?", options: ["was hit", "hitting", "hit"], correct: 2 },
        { question: "¿Cuál es correcta?", options: ["There are many damages in the car.", "There is some damage to the car.", "The car has an injury."], correct: 1 },
        { question: "The drivers want to fill in the form next to the cars, on the road. What do you say?", options: ["Good idea. Do it quickly.", "You don't need a form.", "Please do it in a safe place, off the road."], correct: 2 },
        { question: "A British driver is waiting 'on the pavement'. Where is she?", options: ["En la calzada", "En la acera", "En el aparcamiento"], correct: 1 },
      ],
    },
    practice: {
      key: "police-b1-minor-accident",
      inPerson: true,
      title: "Atiende a Rebecca tras un golpe por detrás",
      brief:
        "Patrullas por el centro y ves un golpe entre dos coches en un semáforo. Tu compañera habla con el otro conductor. Tú te acercas a Rebecca Osborne, una británica que vive en la ciudad. Está de pie en la calzada, haciendo fotos.",
      mission: "Pregunta si hay heridos, llévala a un sitio seguro, averigua qué ha pasado, vuelve a comprobar cómo está y explícale el parte.",
      mustUse: ["Is anyone hurt?", "Please move to the pavement.", "What were you doing when the other car hit you?", "Do you have any pain?"],
      characterName: "Rebecca Osborne",
      characterRole: "Conductora británica, vecina de la ciudad",
      voiceId: "Xb7hH8MSUJpSbSDYk0k2",
      firstMessage: "Oh, hello! I'm just taking some photos. Look at my poor car!",
      persona: "Rebecca Osborne, 42, a British translator who lives in Spain. Practical and talkative. She is more worried about the car than about herself.",
      scenario:
        FACE_TO_FACE + REAL +
        "You are standing on the road next to your car after a small crash. The learner is a police officer. Speak English: you are nervous and it is easier for you today. Facts, one per question: you were alone in the car; you were waiting at a red light; a grey car hit you from behind; it wasn't going fast; the back of your car is damaged; the car still works; your hazard lights are off; you have an accident form in the car, but you have never used one. The other driver told you he is fine.",
      learnerGoal:
        "The learner must ask if anyone is hurt, move you to a safe place, find out what happened, check again how you feel and offer medical help, and explain where and how to fill in the accident form.",
      behaviour:
        B1 +
        "At first, say that you are fine. If they ask you to move, do it and say: 'OK, I'm on the pavement now.' If they don't, ask: 'Can I take one more photo here?'\nOne obstacle: after you explain what happened, touch your neck and say: 'Actually, my neck feels a bit strange now.' Accept an ambulance or medical help if they offer it: 'Yes, maybe that's a good idea.' If they ignore it, say it again once.\nAsk about the form only at the end: 'And what do I do with this form?'\nIf they say who is to blame, ask: 'Are you sure? Did you see it?'\nWhen you have help for your neck and you understand the form, say: 'Thank you. You've been very kind.' and end. If something is missing after four and a half minutes, say your husband is calling you and end.",
      skillCriteria: [
        "Asks if anyone is hurt before anything else.",
        "Moves Rebecca to a safe place and says why.",
        "Finds out what happened, without deciding who is to blame.",
        "Checks again how she feels and offers medical help.",
        "Explains the accident form: a safe place, off the road, and a copy for the insurance company.",
      ],
      steps: [
        "Pregunta si hay alguien herido",
        "Llévala a un sitio seguro y di por qué",
        "Averigua qué ha pasado, sin buscar culpables",
        "Vuelve a preguntar cómo está y ofrece ayuda",
        "Explica dónde y cómo se rellena el parte",
      ],
      notes: [
        [
          ["Lo primero", "Is anyone hurt?", "¿hay alguien herido?"],
          ["Pasajeros", "Was anyone with you in the car?", "¿iba alguien con usted?"],
        ],
        [
          ["Muévela", "Please move to the pavement", "pase a la acera"],
          ["El motivo", "It's not safe here", "aquí no es seguro"],
          ["El coche", "Are your hazard lights on?", "¿ha puesto las luces de emergencia?"],
        ],
        [
          ["Antes", "What were you doing?", "¿qué estaba haciendo?"],
          ["El golpe", "And then, what happened?", "y entonces, ¿qué pasó?"],
          ["Daños", "Is there any damage? Does the car work?", "¿hay daños?, ¿funciona?"],
        ],
        [
          ["Otra vez", "How do you feel now?", "¿cómo se encuentra ahora?"],
          ["Ofrece", "I can call an ambulance", "puedo llamar a una ambulancia"],
        ],
        [
          ["Dónde", "In a safe place, off the road", "en un lugar seguro, fuera de la vía"],
          ["Quién", "Both drivers fill it in and sign it", "lo rellenan y firman los dos"],
          ["Después", "Send your copy to your insurance company", "envíe su copia al seguro"],
          ["Antes de firmar", "Check that everything is correct", "compruebe que está todo bien"],
        ],
      ],
      stance: [
        ["Tu objetivo", "Que esté a salvo y atendida antes de hablar de papeles"],
        ["Evita", "Decir quién ha tenido la culpa"],
        ["Recuerda", "Un «I'm fine» recién dado el golpe no vale para siempre"],
      ],
    },
    imageAlt: "Un agente acompaña a una conductora desde la calzada hasta la acera después de un golpe leve en un semáforo.",
    imageScene: "Single scene at a traffic light in a Spanish city, soft afternoon light: a calm Spanish man police officer of 34 in a plain dark navy uniform and a reflective vest without badges or text, guiding a British woman of 42 with a phone in her hand towards the pavement with an open arm; behind them, two stopped cars with a small dent in the back of the first one, and a woman officer talking to the other driver",
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    slug: "primer-contacto-con-una-victima",
    order: 14,
    free: false,
    duration: "20 min",
    title: "El primer contacto con una víctima en inglés | aprendoingles.online",
    h1: "El primer contacto con una víctima",
    metaDescription:
      "Atiende en inglés a una víctima: seguridad, ayuda médica, intérprete, compañía y pasos claros, sin culpar ni prometer. B1, con práctica por voz.",
    description: "Comprobar que está a salvo, ofrecer apoyo e intérprete y explicar qué viene después.",
    intro:
      "Hay una persona delante de ti que ha tardado horas en decidirse a entrar. Hoy no necesitas la historia completa: necesitas que esté a salvo, que sepa qué puede pedir y que no se arrepienta de haber venido. Sin «why»: un «why were you there?» suena a reproche aunque no lo sea. Y sin promesas: decir «I can't promise that» con respeto también es cuidar. La ley le reconoce un trato respetuoso desde este primer contacto, información, intérprete y compañía.",
    vocabulary: [
      { term: "Safe", definition: "A salvo, fuera de peligro. No es lo mismo que «sure», que es estar seguro de algo.", example: "You are safe here." },
      { term: "Hurt", definition: "Herido, dolorido. También es verbo: «my arm hurts», me duele el brazo.", example: "Tell me if you are hurt, please." },
      { term: "Support", definition: "Apoyo, ayuda. No es «soportar», que se dice «to stand».", example: "We can help you find support today." },
      { term: "Victim support office", definition: "Forma de explicar qué es una Oficina de Asistencia a las Víctimas. La atención es gratuita y confidencial.", example: "The victim support office is free and confidential." },
      { term: "To take your time", definition: "Tomarse el tiempo que haga falta. Dicho a alguien, «sin prisa».", example: "Take your time. We are not in a hurry." },
      { term: "Next steps", definition: "Lo que viene después. Decirlo en orden da tranquilidad.", example: "I'll explain the next steps slowly." },
    ],
    keyPhrases: [
      { phrase: "I'm sorry this happened to you.", translation: "Siento lo que le ha pasado.", context: "Corta y sincera. Después, un silencio." },
      { phrase: "Are you hurt? Would you like to see a doctor?", translation: "¿Está herida? ¿Quiere que la vea un médico?", context: "La salud va antes que cualquier dato." },
      { phrase: "You don't have to tell me everything now.", translation: "No tiene que contármelo todo ahora.", context: "Le devuelve el control de lo que cuenta." },
      { phrase: "You can have an interpreter, and someone you trust with you.", translation: "Puede tener intérprete y a alguien de confianza a su lado.", context: "Dos cosas que quizá no sabe que puede pedir. El intérprete es gratuito." },
      { phrase: "I can't promise that, but I can explain the next steps.", translation: "Eso no se lo puedo prometer, pero sí explicarle los siguientes pasos.", context: "Para cuando te pidan una garantía que nadie tiene." },
    ],
    exercise: {
      instruction: "Elige la respuesta más respetuosa y útil.",
      questions: [
        { question: "What do you say first?", options: ["Why didn't you come yesterday?", "I'm sorry this happened to you.", "Are you sure about this?"], correct: 1 },
        { question: "Which question can sound like blame?", options: ["Do you feel safe now?", "Would you like some water?", "Why were you alone?"], correct: 2 },
        { question: "Complete: You ___ tell me everything now. We can wait.", options: ["don't have to", "must", "mustn't to"], correct: 0 },
        { question: "She asks: 'Will you find him?' What do you answer?", options: ["Yes, of course. Tomorrow.", "Probably not.", "I can't promise that, but I can explain the next steps."], correct: 2 },
        { question: "«Do you feel safe?» pregunta si...", options: ["se siente a salvo", "está segura de lo que dice", "ha guardado sus cosas"], correct: 0 },
      ],
    },
    practice: {
      key: "police-b1-victim-first-contact",
      inPerson: true,
      title: "Recibe a Anjali en comisaría",
      brief:
        "Anjali Menon, una ingeniera india que está en la ciudad por un congreso, llega sola a comisaría. Anoche la atacaron en la calle, cerca de su hotel. Estáis en una sala tranquila. Tú haces solo el primer contacto: la declaración la recogerá después un equipo especializado.",
      mission: "Acógela con respeto, comprueba si está a salvo y si necesita un médico, ofrécele intérprete y compañía, y explícale los siguientes pasos sin prometer nada.",
      mustUse: ["I'm sorry this happened to you.", "Would you like to see a doctor?", "You don't have to tell me everything now.", "I can't promise that, but I can explain the next steps."],
      characterName: "Anjali Menon",
      characterRole: "Ingeniera de viaje de trabajo, víctima de una agresión",
      voiceId: "TBAcbgwNIigqazR5GisB",
      firstMessage: "Hello. Something happened to me last night. I don't know if I should be here.",
      persona: "Anjali Menon, 31, a software engineer from Kochi, India, in Spain for a conference. Intelligent and reserved. She is tired and shaken, speaks quietly, and wants to be treated with respect.",
      scenario:
        FACE_TO_FACE + REAL +
        "You are in a quiet room in a police station with the learner, a police officer. Last night a man you don't know attacked you in the street near your hotel. Facts, one per question: your wrist hurts and you haven't seen a doctor; you are safe now, but you don't want to go back to the hotel alone; you came alone, and your colleague Ruth is at the hotel and could come; your first language is Malayalam, and you would like an interpreter for the statement. NEVER describe the attack in detail and never invent violent or sexual details. If they ask for details, say: 'I'd prefer to say that only once, in the statement.'",
      learnerGoal:
        "The learner must receive you with respect, check that you are safe and whether you need a doctor, offer an interpreter and someone to be with you, and explain the next steps honestly, without promises and without questions that blame you.",
      behaviour:
        B1 +
        "Start with very short answers. Speak a little more each time they are kind, give you time or offer you a choice. If they ask a question that sounds like blame, go quiet and say: 'I knew I shouldn't come.' Continue if they apologise or change the question.\nOne obstacle: when you feel a little better, ask: 'If I report it, will you catch him?' Accept an honest answer. If they promise it, ask quietly: 'Can you really promise that?'\nMention Ruth only if they ask if someone can be with you, or offer it.\nIf they don't explain what happens next, ask: 'What happens now?'\nNever cry loudly or shout. When you know the next steps and have been offered help, say: 'Thank you. I'm glad I came.' and end. If something is missing after four and a half minutes, say you need a short break and end calmly.",
      skillCriteria: [
        "Receives Anjali with respect, gives her time and never blames her.",
        "Checks that she is safe and whether she needs a doctor.",
        "Offers an interpreter.",
        "Offers to call someone who can be with her.",
        "Explains the next steps honestly, without promising a result.",
      ],
      steps: [
        "Acógela con respeto y dale tiempo",
        "Comprueba si está a salvo y si necesita médico",
        "Ofrece un intérprete",
        "Ofrece que alguien la acompañe",
        "Explica los siguientes pasos, sin prometer resultados",
      ],
      notes: [
        [
          ["Acoge", "Thank you for coming. Please sit down", "gracias por venir, siéntese"],
          ["Tiempo", "Take your time", "sin prisa"],
          ["Sin presión", "You don't have to tell me everything now", "no tiene que contarlo todo ahora"],
        ],
        [
          ["Seguridad", "Do you feel safe now?", "¿se siente a salvo ahora?"],
          ["Salud", "Are you hurt?", "¿está herida?"],
          ["Ofrece", "We can call a doctor for you", "podemos llamar a un médico"],
        ],
        [
          ["Pregunta", "What language is best for you?", "¿en qué idioma prefiere hablar?"],
          ["Es gratis", "You don't have to pay for the interpreter", "el intérprete es gratuito"],
        ],
        [
          ["Pregunta", "Is there someone we can call for you?", "¿podemos llamar a alguien?"],
          ["Su derecho", "Someone you trust can be with you", "puede acompañarla alguien de confianza"],
        ],
        [
          ["Primero", "First, a doctor, if you want", "primero, un médico, si quiere"],
          ["Después", "Then a specialist team takes your statement", "luego, un equipo especializado recoge la declaración"],
          ["También", "The victim support office is free and confidential", "la oficina de víctimas es gratuita y confidencial"],
          ["Con honestidad", "I can't promise that", "eso no lo puedo prometer"],
        ],
      ],
      stance: [
        ["Tu objetivo", "Que esté a salvo, sepa qué puede pedir y decida con calma"],
        ["Evita", "Las preguntas con «why» y los detalles de la agresión"],
        ["No prometas", "Una detención, un plazo ni un resultado"],
      ],
    },
    imageAlt: "Una agente escucha sentada, a la misma altura, a una mujer que sostiene un vaso de agua en una sala tranquila.",
    imageScene: "Single scene in a quiet, warm interview room with two simple armchairs, a plant and soft window light: a kind Spanish woman police officer of 41 in a plain dark navy uniform without badges or text, sitting at the same height, hands relaxed, listening; opposite her, a composed Indian woman of 31 in a blazer holding a glass of water, serious but at ease; respectful distance between them, no injuries visible",
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    slug: "derechos-de-una-persona-detenida",
    order: 15,
    free: false,
    duration: "25 min",
    title: "Explicar sus derechos a un detenido en inglés | aprendoingles.online",
    h1: "Explicar sus derechos a una persona detenida",
    metaDescription:
      "Explica en inglés sencillo el motivo de la detención, el silencio, el abogado y el intérprete, con el documento escrito delante. B1, con práctica.",
    description: "El motivo, el silencio, el abogado, el intérprete y el documento escrito, en inglés sencillo.",
    intro:
      "Olvida las películas: «anything you say can be used against you» no está en la lista del artículo 520 de la Ley de Enjuiciamiento Criminal. Lo que sí está es informar de inmediato, por escrito, con palabras sencillas y en una lengua que la persona comprenda, del motivo y de sus derechos. Aquí practicas solo una parte, para hacerte entender mientras llega la intérprete: faltan, entre otros, el reconocimiento médico, la llamada y el plazo máximo de detención. Esta lección no sustituye a la información oficial, que se da por escrito y con intérprete.",
    vocabulary: [
      { term: "Under arrest", definition: "Detenido. «To arrest» es detener. «Prisoner» es otra cosa: es quien está en prisión.", example: "You are under arrest, and you have rights." },
      { term: "To remain silent", definition: "Guardar silencio. «Remain» es una forma formal de decir «stay».", example: "You can remain silent if you want." },
      { term: "Duty lawyer", definition: "Abogado de oficio. En el Reino Unido, «duty solicitor». La persona también puede designar a quien quiera.", example: "If you don't choose a lawyer, we'll ask for a duty lawyer." },
      { term: "Legal aid", definition: "Asistencia jurídica gratuita. Hay derecho a solicitarla y tiene condiciones: no digas «the lawyer is free» sin más.", example: "You can apply for legal aid." },
      { term: "Interpreter", definition: "Intérprete: trabaja de viva voz. «Translator» es quien traduce textos escritos.", example: "The interpreter will be here in twenty minutes." },
      { term: "Consulate", definition: "Consulado. Se dice «CON-siu-lat».", example: "Your consulate can visit you or write to you." },
    ],
    keyPhrases: [
      { phrase: "You have been arrested on suspicion of burglary.", translation: "Ha sido detenido como sospechoso de un robo.", context: "«On suspicion of» deja claro que es una sospecha, no una condena." },
      { phrase: "You don't have to answer any questions.", translation: "No tiene que responder a ninguna pregunta.", context: "Más claro para quien no es nativo que «the right to remain silent»." },
      { phrase: "You can speak to a lawyer in private before any questions.", translation: "Puede hablar con un abogado en privado antes de cualquier pregunta.", context: "Tú informas del derecho, pero no recomiendas a ningún abogado." },
      { phrase: "The interpreter is on the way. You don't have to pay.", translation: "La intérprete está en camino. No tiene que pagar nada.", context: "Mejor que «the interpreter is free», que también significa que está disponible." },
      { phrase: "Please read this document. It explains your rights, and you can keep it.", translation: "Lea este documento. Explica sus derechos y puede quedárselo.", context: "Puede conservarlo mientras dure la detención." },
    ],
    exercise: {
      instruction: "Elige la mejor opción para explicar los derechos.",
      questions: [
        { question: "Which sentence is clearest for a person who isn't a native speaker?", options: ["You don't have to answer any questions.", "You may wish to decline to make representations.", "Anything you say, you know..."], correct: 0 },
        { question: "«Ha sido detenido como sospechoso de...»", options: ["You are a prisoner for...", "You have been arrested on suspicion of...", "You are guilty of..."], correct: 1 },
        { question: "He asks: 'Which lawyer is the best?' What do you answer?", options: ["Mr García is very good.", "You don't need a lawyer.", "I can't recommend a lawyer. You can choose one or have a duty lawyer."], correct: 2 },
        { question: "¿Cómo compruebas que lo ha entendido?", options: ["Can you tell me in your own words what you understand?", "It's easy, no?", "Sign and don't worry."], correct: 0 },
        { question: "He speaks some English, but his first language is Swedish. What is correct?", options: ["His English is enough. No interpreter.", "He can use his phone to translate.", "He gets the document in a language he understands, and an interpreter."], correct: 2 },
      ],
    },
    practice: {
      key: "police-b1-rights-custody",
      inPerson: true,
      title: "Explícale a Erik lo básico mientras llega la intérprete",
      brief:
        "Erik Lindqvist, ciudadano sueco, acaba de llegar detenido como sospechoso de un robo en un hotel. Tienes la declaración de derechos en sueco y la intérprete llega en veinte minutos. Habla algo de inglés y está nervioso. La información oficial es la del documento y la intérprete: tú le ayudas a entender lo básico y no le preguntas por los hechos.",
      mission: "Dile por qué está detenido, que no tiene que responder, que puede hablar con un abogado, que viene una intérprete y a quién se puede avisar. Dale el documento y comprueba que te entiende.",
      mustUse: ["You have been arrested on suspicion of burglary.", "You don't have to answer any questions.", "You can speak to a lawyer in private", "The interpreter is on the way."],
      characterName: "Erik Lindqvist",
      characterRole: "Persona detenida, de nacionalidad sueca",
      voiceId: "QiXK9tnNgbiiVrsXurVo",
      firstMessage: "Excuse me. My English is not perfect. Why am I here? What is happening?",
      persona: "Erik Lindqvist, 41, a Swedish cook on holiday in Spain. Polite and nervous. He has never been arrested before and doesn't understand the system.",
      scenario:
        FACE_TO_FACE + REAL +
        "You are in a police station in Spain. You have just been arrested and you are talking to the learner, a police officer. You speak some English; your first language is Swedish. Facts, one per question: you don't know any lawyer in Spain; you would like your sister Karin to know that you are here; you can read the document in Swedish. NEVER confess, never explain what happened at the hotel and never give details about it. If the learner asks about the facts, say: 'Should I answer that without a lawyer?'",
      learnerGoal:
        "The learner must tell you simply why you were arrested, that you don't have to answer questions, that you can speak to a lawyer, that a free interpreter is coming and who can be informed, give you the written document, and check that you understand.",
      behaviour:
        B1 +
        "Listen and react briefly: 'OK.', 'I understand.' If a word is difficult, ask: 'Sorry, what does that mean?'\nOne obstacle: after they tell you the reason, say: 'It's a mistake. I can explain everything now, and then I go home, yes?' Calm down if they say that you don't have to answer, or that you can wait for the lawyer and the interpreter. If they ask you to explain or promise that you can go home, ask: 'Really? Without a lawyer?'\nIf they talk about a lawyer, say: 'I don't know any lawyers here.'\nMention Karin only if they ask who they can inform or talk about your family.\nIf they ask you to say it in your own words, repeat two things you understood.\nWhen you have the document and know that the interpreter is coming, say: 'OK. I'll read it and wait for the interpreter.' and end. If something is missing after four and a half minutes, say you prefer to wait for the interpreter and end.",
      skillCriteria: [
        "Says why Erik was arrested, in simple words and as a suspicion, not a fact.",
        "Explains that he doesn't have to answer questions, and doesn't ask him about the facts.",
        "Explains that he can speak to a lawyer, without recommending one or promising that he can go home.",
        "Says that a free interpreter is coming and that his family and consulate can be informed.",
        "Gives him the written document and checks that he understands.",
      ],
      steps: [
        "Dile el motivo de la detención, como sospecha",
        "Explica que no tiene que responder preguntas",
        "Explica que puede hablar con un abogado",
        "Dile que viene la intérprete y a quién avisar",
        "Dale el documento y comprueba que te entiende",
      ],
      notes: [
        [
          ["El motivo", "Arrested on suspicion of burglary at a hotel", "sospecha de robo en un hotel"],
          ["Si no lo entiende", "The police think you were involved", "la policía cree que participó"],
        ],
        [
          ["Silencio", "You don't have to answer any questions", "no tiene que responder"],
          ["Si se explica", "You can wait for your lawyer", "puede esperar a su abogado"],
          ["Sin prometer", "I can't tell you when you will leave", "no puedo decirle cuándo saldrá"],
        ],
        [
          ["Elegir", "You can choose a lawyer", "puede elegir abogado"],
          ["Si no conoce", "We'll ask for a duty lawyer", "pediremos uno de oficio"],
          ["En privado", "You can speak in private", "pueden hablar en privado"],
          ["El coste", "You can apply for legal aid", "puede solicitar asistencia jurídica gratuita"],
        ],
        [
          ["Intérprete", "She'll be here in twenty minutes", "llega en veinte minutos"],
          ["Familia", "Who would you like us to inform?", "¿a quién quiere que avisemos?"],
          ["Consulado", "We can inform your consulate too", "también podemos avisar a su consulado"],
        ],
        [
          ["Documento", "This is in Swedish. You can keep it", "está en sueco y puede quedárselo"],
          ["Tiene más", "It explains all your rights", "explica todos sus derechos"],
          ["Comprueba", "Tell me in your own words, please", "dígamelo con sus palabras"],
        ],
      ],
      stance: [
        ["Tu objetivo", "Que entienda lo básico y espere tranquilo a la intérprete"],
        ["Evita", "Preguntar por los hechos o recomendar un abogado"],
        ["Recuerda", "Lo oficial es el documento escrito, no tu explicación"],
      ],
    },
    imageAlt: "Un agente entrega un documento a una persona detenida, sentada y sin esposas, y se lo explica con calma en una sala sencilla.",
    imageScene: "Single scene in a plain, well-lit room in a police station: a calm Spanish man police officer of 45 in a plain dark navy uniform without badges or text, handing a sheet with blank lines across a table and explaining with an open hand; opposite him, a nervous Swedish man of 41 in a simple grey sweater, sitting, without handcuffs, reaching for the sheet; an empty third chair at the table, waiting for the interpreter",
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    slug: "patrulla-conjunta",
    order: 16,
    free: false,
    duration: "20 min",
    title: "Patrulla conjunta con policía extranjera en inglés | aprendoingles.online",
    h1: "Patrulla conjunta: tu compañera viene de otro país",
    metaDescription:
      "Prepara en inglés una patrulla conjunta: recorrido, horario, qué puede hacer cada cual y qué hacer si pasa algo. B1, con práctica por voz.",
    description: "Dar la bienvenida, explicar el recorrido y dejar claro quién hace qué si pasa algo.",
    intro:
      "Tu compañera de hoy lleva otro uniforme, tiene años de calle y no sabe dónde está el paseo marítimo. Cinco minutos de plan ahorran una tarde de malentendidos: adónde vais, hasta qué hora y qué hacéis si pasa algo. En una operación conjunta dentro de la UE, quien viene de fuera sigue las instrucciones del país anfitrión y, si tiene atribuidas facultades ejecutivas, las ejerce bajo su dirección y, por norma, con sus agentes delante. Dicho en la acera: juntos. Y dicho bien, no suena a jefe, suena a equipo.",
    vocabulary: [
      { term: "Partner", definition: "Compañero de patrulla. También es pareja sentimental: el contexto manda.", example: "My partner today is from Ireland." },
      { term: "To patrol", definition: "Patrullar. Va directo, sin «for»: «patrol the beach».", example: "We patrol the old town on foot." },
      { term: "Joint", definition: "Conjunto, compartido entre dos o más. Es formal: «a joint patrol».", example: "This is our first joint patrol this summer." },
      { term: "Backup", definition: "Refuerzos. En informática, copia de seguridad. Mejor no confundirlas por radio.", example: "If we need backup, I'll call on the radio." },
      { term: "To split up", definition: "Separarse, ir cada cual por su lado.", example: "It's better not to split up." },
      { term: "Host country", definition: "País anfitrión, el que recibe a los agentes de fuera.", example: "Follow the rules of the host country." },
    ],
    keyPhrases: [
      { phrase: "Welcome! I'm your partner today.", translation: "¡Te doy la bienvenida! Hoy patrullo contigo.", context: "Entre compañeros, el tono se relaja desde el saludo." },
      { phrase: "First, we're going to patrol the old town.", translation: "Primero vamos a patrullar el casco antiguo.", context: "«Going to» para un plan ya decidido. Sigue con «then»." },
      { phrase: "If something happens, stay with me and follow my instructions.", translation: "Si pasa algo, quédate conmigo y sigue mis instrucciones.", context: "Condición en presente y orden clara. Dilo antes de salir." },
      { phrase: "I'd prefer to stay together. Those are the rules here.", translation: "Prefiero que sigamos juntos. Aquí las normas son esas.", context: "Un «no» amable: preferencia primero, motivo después." },
      { phrase: "How do you do this in your country?", translation: "¿Cómo lo hacéis en tu país?", context: "La pregunta que convierte unas instrucciones en una conversación." },
    ],
    exercise: {
      instruction: "Elige la mejor opción para preparar la patrulla.",
      questions: [
        { question: "Complete: First, we're ___ to patrol the old town.", options: ["go", "going", "will"], correct: 1 },
        { question: "Your partner says: 'Let's split up.' What does she want?", options: ["To work separately", "To have a break", "To run"], correct: 0 },
        { question: "Which instruction is clearest?", options: ["Be careful with things.", "If something happens, we'll see.", "If something happens, stay with me."], correct: 2 },
        { question: "¿Cómo dices que no con amabilidad?", options: ["No. I'm the boss.", "I'd prefer to stay together. Those are the rules here.", "Do what you want."], correct: 1 },
        { question: "On the radio, 'we need backup' means...", options: ["we need more officers", "we need a copy of the files", "we are going back"], correct: 0 },
      ],
    },
    practice: {
      key: "police-b1-joint-patrol",
      inPerson: true,
      title: "Prepara la primera patrulla con Orla",
      brief:
        "Es verano y tu ciudad tiene patrullas conjuntas. Orla Keane, policía irlandesa, empieza hoy contigo. El plan, a pie: casco antiguo de diez a doce y paseo marítimo de doce a dos. Vais siempre juntos: si alguien quiere denunciar algo, ella ayuda con el inglés y tú llevas la intervención. Los refuerzos los pides tú por radio.",
      mission: "Dale la bienvenida, explica el recorrido y las horas, di qué hará cada cual y qué hacer si pasa algo, e interésate por su experiencia.",
      mustUse: ["I'm your partner today.", "First, we're going to patrol the old town.", "If something happens, stay with me and follow my instructions.", "How do you do this in your country?"],
      characterName: "Orla Keane",
      characterRole: "Policía irlandesa, tu compañera de hoy",
      voiceId: "63T2Z5X6a8FKjTpmpqjH",
      firstMessage: "Good morning! I'm Orla. It's my first day here. So, what's the plan?",
      persona: "Orla Keane, 34, a police officer from a small town on the Irish coast. Friendly, experienced and full of energy. She likes to be useful and respects clear rules.",
      scenario:
        FACE_TO_FACE + REAL +
        "You are at the door of a police station in a Spanish seaside city, in your Irish uniform. The learner is a Spanish police officer and your partner today. You don't know the city or the plan. Facts, one per question: you have been a police officer for ten years; at home you patrol on foot in a small seaside town; in summer you help many lost tourists; you speak only a little Spanish. Don't talk about weapons or real cases.",
      learnerGoal:
        "The learner must welcome you, explain the route and the times, say who does what, say what to do if something happens, keep the patrol together, and ask about your experience.",
      behaviour:
        B1 +
        "Be positive and ask about anything that is missing, one thing at a time: 'Where do we start?', 'Until what time?', 'What do I do if a tourist wants to report something?'\nOne obstacle: when you know the route, suggest: 'We could split up. I take the beach and you take the old town. It's faster!' Accept a friendly 'no' with a reason. If they accept your idea, ask: 'Are you sure? Is that allowed here?'\nTell them about your work at home only if they ask.\nWhen you know the route, the times and what to do if something happens, say: 'Great, that's clear. Let's go, partner!' and end. If something is missing after four and a half minutes, say that it's ten o'clock and that you should start, and end.",
      skillCriteria: [
        "Welcomes Orla and introduces themselves.",
        "Explains the route in order, with times.",
        "Says who does what when someone needs help.",
        "Says what to do if something happens, and politely keeps the patrol together.",
        "Asks about her experience or how things work in her country.",
      ],
      steps: [
        "Dale la bienvenida y preséntate",
        "Explica el recorrido y las horas",
        "Di qué hace cada cual",
        "Di qué hacer si pasa algo, siempre juntos",
        "Pregúntale cómo trabajan en su país",
      ],
      notes: [
        [
          ["Saludo", "Welcome! I'm your partner today", "hoy patrullo contigo"],
          ["Tu nombre", "I'm..., nice to meet you", "soy..., encantado o encantada"],
        ],
        [
          ["10:00-12:00", "First, the old town, from ten to twelve", "primero, el casco antiguo"],
          ["12:00-14:00", "Then the seafront, from twelve to two", "después, el paseo marítimo"],
          ["Cómo", "We're going on foot", "vamos a pie"],
        ],
        [
          ["Ella", "You help me with the English", "tú me ayudas con el inglés"],
          ["Tú", "I deal with the report", "yo me ocupo de la denuncia"],
        ],
        [
          ["Si pasa algo", "Stay with me and follow my instructions", "quédate conmigo y sigue mis instrucciones"],
          ["Refuerzos", "I call for backup on the radio", "los refuerzos los pido yo"],
          ["Siempre", "We stay together", "vamos siempre juntos"],
        ],
        [
          ["Pregunta", "How do you do this in your country?", "¿cómo lo hacéis en tu país?"],
          ["O también", "How long have you been a police officer?", "¿cuánto llevas en la policía?"],
        ],
      ],
      stance: [
        ["Tu objetivo", "Salir a la calle con el mismo plan en la cabeza"],
        ["Mantén", "La patrulla junta: las instrucciones las da el país anfitrión"],
        ["Evita", "Sonar a jefe: tiene tanta calle como tú"],
      ],
    },
    imageAlt: "Dos agentes con uniformes distintos miran un plano y sonríen antes de salir a patrullar por una ciudad costera.",
    imageScene: "Single scene at the door of a police station in a sunny Spanish seaside city, morning light: a friendly Spanish man police officer of 37 in a plain dark navy uniform without badges or text, showing a simple map without words; next to him, an energetic Irish woman police officer of 34 in a different plain dark blue uniform with a light blue shirt, without badges or text, looking at the map and smiling; palm trees and the sea in the background",
  },
];
