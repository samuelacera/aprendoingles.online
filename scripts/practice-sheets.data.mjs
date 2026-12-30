/**
 * Chuletas de la práctica por voz: lo que el alumno necesita saber para poder
 * decir cada paso, porque no trabaja en esa empresa. Se suben con
 * scripts/practice-sheets.mjs. Cómo se escriben: docs/practica-voz.md.
 *
 *   stance  posición del alumno: [etiqueta, texto] en español, de 2 a 3
 *   notes   una lista por paso (mismo orden que practice.steps) de
 *           [etiqueta ES, qué decir EN, significado ES opcional]
 */
export const sheets = {
  "lesson-consultoria-kickoff-y-scoping": {
    stance: [
      ["Defiendes", "El alcance firmado: compras y almacenes, en 10 semanas"],
      ["Puedes ofrecer", "Una fase 2, un cambio con coste o un avance en la semana 6"],
      ["No aceptes", "Trabajo extra gratis ni adelantar el informe final"],
    ],
    notes: [
      [
        ["Objetivo", "Agree on scope, deliverables and timeline", "acordar alcance, entregables y calendario"],
        ["Agenda", "Scope, timeline, next steps", "alcance, calendario y siguientes pasos"],
      ],
      [
        ["El proyecto", "Cut supply chain costs at Vesta Foods", "reducir los costes de la cadena de suministro"],
        ["Dentro", "Two workstreams: procurement and warehousing", "dos líneas de trabajo: compras y almacenes"],
        ["Entregables", "A diagnostic and the final recommendations", "un diagnóstico y las recomendaciones finales"],
      ],
      [
        ["Duración", "10 weeks in total"],
        ["Semana 3", "First milestone: the diagnostic", "primer hito: el diagnóstico"],
        ["Semana 10", "Final recommendations", "recomendaciones finales"],
      ],
      [
        ["Fuera", "Anything beyond procurement and warehousing", "todo lo que no sea compras y almacenes"],
        ["Por ejemplo", "Transport costs, choosing new software", "costes de transporte, elegir un programa nuevo"],
        ["El motivo", "It's not in the signed contract", "no está en el contrato firmado"],
      ],
      [
        ["Más trabajo", "We could do it in a phase 2", "hacerlo en una segunda fase"],
        ["Si es urgente", "A change request, with extra cost", "un cambio de contrato, con coste extra"],
        ["Si hay prisa", "An interim update in week 6", "un avance en la semana 6, no el informe final"],
      ],
      [
        ["Alcance", "Procurement and warehousing only"],
        ["Fechas", "Diagnostic in week 3, final in week 10"],
        ["Y además", "Whatever you agreed on her extra requests", "lo que hayáis acordado sobre sus peticiones"],
      ],
    ],
  },
  // ── Ciberseguridad ──
  "lesson-ciberseguridad-abrir-un-aviso": {
    stance: [
      ["Tu objetivo", "Abrir el aviso y que Robert sepa cuándo le llamas"],
      ["Evita", "Prometer que lo arreglas ahora: hoy solo abres el aviso"],
    ],
    notes: [
      [
        ["El problema", "You can't open your files", "no puedes abrir tus archivos"],
        ["Compruébalo", "Is that right?", "¿es correcto?"],
      ],
      [["Pregunta", "Is it urgent?", "¿es urgente?"]],
      [
        ["Número", "Your ticket number is four, eight, two", "tu número de aviso es 4-8-2"],
        ["Si no lo oye", "Four... eight... two", "repítelo despacio"],
      ],
      [["Tu llamada", "I will call you before three o'clock", "te llamo antes de las tres"]],
    ],
  },
  "lesson-ciberseguridad-actualizar-el-ordenador": {
    stance: [
      ["Tu objetivo", "Que el portátil quede actualizado hoy"],
      ["Puedes ofrecer", "La hora que mejor le venga, siempre que sea hoy"],
      ["No aceptes", "Dejarlo para otro día"],
    ],
    notes: [
      [
        ["Qué pasa", "You need to update your computer today", "tienes que actualizar el ordenador hoy"],
        ["El motivo", "The last update was weeks ago", "lleva semanas sin actualizar"],
      ],
      [["Cuánto tarda", "It takes ten minutes", "tarda diez minutos"]],
      [["Pregunta", "What time is good for you today?", "¿a qué hora te viene bien hoy?"]],
      [["Antes", "Please save your work first", "guarda antes tu trabajo"]],
    ],
  },
  "lesson-ciberseguridad-brecha-de-datos": {
    stance: [
      ["Defiendes", "Avisar dentro de las 72 horas, aunque falten datos"],
      ["No sabes", "Si alguien descargó el archivo: dilo tal cual"],
      ["Evita", "Quitarle importancia"],
    ],
    notes: [
      [
        ["Expuesto", "Names, email addresses and phone numbers", "nombres, correos y teléfonos"],
        ["No expuesto", "No passwords and no card details", "ni contraseñas ni tarjetas"],
        ["La causa", "A file was online because of a wrong setting", "una mala configuración"],
      ],
      [
        ["Personas", "Around 4,000 customers", "unos 4.000 clientes"],
        ["Cuánto duró", "It was exposed for three days", "estuvo accesible tres días"],
        ["Ahora", "The file is no longer accessible", "ya está cerrado"],
      ],
      [["Os enterasteis", "This morning at nine", "esta mañana a las nueve"]],
      [
        ["No se sabe", "We can't rule out a download", "no podemos descartar una descarga"],
        ["Para saberlo", "We need to check the access logs", "hay que revisar los registros de acceso"],
      ],
      [
        ["El límite", "72 hours from nine this morning", "72 horas desde las nueve de hoy"],
        ["Propuesta", "An initial notification now, more details later", "un primer aviso ya y los detalles después"],
      ],
      [
        ["Tu equipo", "We'll check the access logs today", "revisamos los registros hoy"],
        ["Emily", "Could you prepare the initial notification?", "¿puedes preparar el primer aviso?"],
      ],
    ],
  },
  "lesson-ciberseguridad-cambiar-una-contrasena": {
    stance: [
      ["Tu objetivo", "Que Olivia entre con una contraseña nueva y larga"],
      ["No aceptes", "Que te diga la contraseña: ni tú debes saberla"],
    ],
    notes: [
      [
        ["Pregunta", "What do you see on the screen?", "¿qué ves en la pantalla?"],
        ["El botón", "Click on 'Forgot password'", "haz clic en «He olvidado la contraseña»"],
      ],
      [["Después", "Now type a new password", "ahora escribe una contraseña nueva"]],
      [
        ["Larga", "It must be long", "tiene que ser larga"],
        ["El truco", "Use four words", "usa cuatro palabras"],
      ],
      [
        ["Si la va a decir", "No, please don't tell me your password", "no me digas tu contraseña"],
        ["El motivo", "It's a secret, only for you", "es un secreto, solo para ti"],
      ],
    ],
  },
  "lesson-ciberseguridad-contestar-en-soporte": {
    stance: [
      ["Tu objetivo", "Saber quién llama, de qué departamento y qué le pasa"],
      ["No sabes", "Nada de su problema: pregunta y escucha"],
    ],
    notes: [
      [["Saludo", "IT support, good morning. How can I help you?", "soporte, buenos días, ¿en qué te ayudo?"]],
      [["Pregunta", "What is your name, please?", "¿cómo te llamas?"]],
      [["Pregunta", "What department do you work in?", "¿en qué departamento trabajas?"]],
      [
        ["Pregunta", "What is the problem?", "¿cuál es el problema?"],
        ["Compruébalo", "So, your problem is...", "repite lo que te diga"],
      ],
      [["Tranquilízala", "Yes, I can help you", "sí, puedo ayudarte"]],
    ],
  },
  "lesson-ciberseguridad-defender-el-presupuesto": {
    stance: [
      ["Defiendes", "90.000 € para copias de seguridad y vigilancia nocturna"],
      ["Puedes ofrecer", "Empezar solo por las copias, por 40.000 €, y revisar en junio"],
      ["Evita", "Meter miedo o prometer que nunca pasará nada"],
    ],
    notes: [
      [
        ["Un día parados", "One day offline costs us 120,000 euros"],
        ["Hoy", "We'd need about five days to recover", "tardaríamos unos cinco días"],
        ["En total", "That's around 600,000 euros", "unos 600.000 euros"],
      ],
      [
        ["El proyecto", "90,000 euros: less than one day offline", "menos que un día parados"],
        ["Con él", "We'd recover in one day, not five", "nos recuperamos en un día, no en cinco"],
      ],
      [
        ["Opción A", "The full project: 90,000 euros", "el proyecto completo"],
        ["Opción B", "Backups first: 40,000 euros", "primero las copias"],
        ["Pregunta", "What would be possible for you?", "¿qué sería posible para ti?"],
      ],
      [
        ["«Nunca ha pasado»", "It may not happen, but the impact would be huge", "poco probable, mucho impacto"],
        ["«Hay seguro»", "What exactly does our insurance cover?", "¿qué cubre exactamente el seguro?"],
        ["Y además", "Insurance doesn't bring back lost customers", "el seguro no devuelve clientes"],
      ],
      [
        ["Sin garantía", "I can't promise we'll never be attacked", "no puedo prometer que no pase"],
        ["Lo que sí", "We'd recover much faster", "nos recuperaríamos mucho antes"],
      ],
      [
        ["Propón", "Start with the backups now", "empezar ya por las copias"],
        ["Revisión", "Review the results in June", "revisar los resultados en junio"],
        ["Ciérralo", "Can you approve that today?", "¿puedes aprobarlo hoy?"],
      ],
    ],
  },
  "lesson-ciberseguridad-el-codigo-del-movil": {
    stance: [
      ["Tu objetivo", "Que David entre en su portátil con el código"],
      ["No aceptes", "Que comparta el código, ni siquiera con su jefe"],
    ],
    notes: [
      [
        ["Saludo", "Hi David, nice to meet you", "encantado"],
        ["Bienvenida", "Welcome to the company!", "¡bienvenido a la empresa!"],
      ],
      [["Primero", "Open the app on your phone", "abre la aplicación en el móvil"]],
      [
        ["El código", "You can see six numbers", "ves seis números"],
        ["Después", "Type the six numbers here", "escribe los seis números aquí"],
      ],
      [
        ["La norma", "Never share this code", "no compartas nunca este código"],
        ["Con nadie", "Not with your manager, not with me", "ni con tu jefe ni conmigo"],
      ],
    ],
  },
  "lesson-ciberseguridad-entrevista-de-analista": {
    stance: [
      ["Tu objetivo", "Demostrar que piensas con orden y que eres de fiar"],
      ["Puedes usar", "Tu experiencia real o el ejemplo de cada paso"],
      ["Evita", "Decir que conoces una herramienta si no la conoces"],
    ],
    notes: [
      [
        ["Empieza así", "I worked as... for... years", "trabajé de… durante… años"],
        ["Si no tienes ejemplo", "I worked in IT support for two years", "dos años en soporte"],
        ["Tu tarea", "I was responsible for checking security alerts", "revisaba las alertas de seguridad"],
      ],
      [
        ["Primero", "First, I would check the alert", "primero comprobaría la alerta"],
        ["Después", "Then, I would block the account if necessary", "luego bloquearía la cuenta si hace falta"],
        ["Al final", "Finally, I would write a short report", "por último, un informe breve"],
      ],
      [
        ["¿Es real?", "Is the user travelling or working late?", "¿el usuario viaja o trabaja tarde?"],
        ["Avisa", "I would call the person on duty", "llamaría a la persona de guardia"],
      ],
      [
        ["Sé sincero", "I haven't used that tool", "no he usado esa herramienta"],
        ["Y añade", "But I learn quickly", "pero aprendo rápido"],
      ],
      [
        ["Sobre el día", "What does a normal day look like?", "¿cómo es un día normal?"],
        ["Sobre el equipo", "How many people are in the team?", "¿cuántos sois en el equipo?"],
      ],
    ],
  },
  "lesson-ciberseguridad-escribir-el-informe": {
    stance: [
      ["Tu objetivo", "Que Sarah pueda presentarlo en una hora sin haberlo leído"],
      ["Defiendes", "«No hay pruebas de pérdida de datos», que no es «no se perdió nada»"],
      ["Evita", "Dar el nombre de quien hizo clic"],
    ],
    notes: [
      [
        ["10:15", "An employee clicked on a link", "un empleado hizo clic en un enlace"],
        ["10:30", "The employee reported it", "avisó"],
        ["10:40", "We blocked the account", "bloqueamos la cuenta"],
      ],
      [
        ["Afectadas", "Only one account was affected", "una sola cuenta"],
        ["Tiempo total", "25 minutes from the click to the block", "25 minutos del clic al bloqueo"],
      ],
      [["La causa", "A fake email from a supplier", "un correo falso de un proveedor"]],
      [
        ["Lo que sabéis", "We have found no evidence of data loss", "no hay pruebas de pérdida de datos"],
        ["Lo que no", "But we can't be 100% sure", "no podemos estar seguros al 100 %"],
      ],
      [
        ["Recomiendas", "Short training about fake emails for everyone", "una formación breve para todos"],
        ["El motivo", "The fast report helped us a lot", "avisar rápido ayudó mucho"],
      ],
    ],
  },
  "lesson-ciberseguridad-evaluar-a-un-proveedor": {
    stance: [
      ["Tu objetivo", "Decidir si CloudNest es seguro para los documentos de clientes"],
      ["No aceptes", "Respuestas vagas ni promesas solo de palabra"],
      ["No sabes", "Dónde están los datos, quién entra ni qué cubre el certificado"],
    ],
    notes: [
      [
        ["Abierta", "How do you protect our data?", "¿cómo protegéis nuestros datos?"],
        ["Concreta", "Which country is the data stored in?", "¿en qué país se guardan?"],
      ],
      [
        ["Quién", "Who can access our documents?", "¿quién puede acceder?"],
        ["Cuántos", "How many people, and where are they based?", "¿cuántas personas y dónde están?"],
      ],
      [
        ["Certificado", "What does your certificate actually cover?", "¿qué cubre en realidad?"],
        ["Y qué no", "Is anything not included?", "¿hay algo que quede fuera?"],
      ],
      [
        ["Plazo", "How many hours after an incident would you tell us?", "¿en cuántas horas nos avisaríais?"],
        ["El motivo", "We need a number, because we have legal deadlines", "tenemos plazos legales"],
      ],
      [
        ["Si es vaga", "Could you be more specific?", "¿podrías concretar más?"],
        ["Si se resiste", "I understand, but it's essential for us", "lo entiendo, pero es imprescindible"],
      ],
      [
        ["Pide", "We'd need that in writing before we sign", "por escrito antes de firmar"],
        ["Qué incluir", "Access, certificate and incident reporting time", "accesos, certificado y plazo de aviso"],
        ["Cuándo", "When could you send it?", "¿cuándo podrías enviarlo?"],
      ],
    ],
  },
  "lesson-ciberseguridad-explicar-una-alerta": {
    stance: [
      ["Tu objetivo", "Que Karen lo entienda, esté tranquila y sepa qué hacer"],
      ["Evita", "Palabras técnicas: no sabe de informática"],
      ["No sabes", "Si estaba de viaje: pregúntaselo"],
    ],
    notes: [
      [
        ["Qué ha pasado", "Someone tried to log in to your account", "alguien intentó entrar en tu cuenta"],
        ["Cuándo", "This morning at nine"],
        ["Desde dónde", "From another country", "desde otro país"],
      ],
      [
        ["Pregunta", "Were you travelling this morning?", "¿estabas de viaje?"],
        ["Contraseña", "Do you use your password on other websites?", "¿la usas en otras webs?"],
      ],
      [
        ["Lo que sabes", "There is no sign that they got in", "no hay señales de que entraran"],
        ["Lo que no", "We don't know who it was", "no sabemos quién fue"],
      ],
      [
        ["Ahora", "Please change your password today", "cambia la contraseña hoy"],
        ["Cómo", "Use a new one, only for work", "una nueva, solo para el trabajo"],
      ],
      [
        ["Calma", "You did nothing wrong", "no has hecho nada mal"],
        ["Y además", "We are watching your account", "estamos vigilando tu cuenta"],
      ],
    ],
  },
  "lesson-ciberseguridad-formar-a-los-empleados": {
    stance: [
      ["Tu objetivo", "Que Nancy se lleve dos o tres consejos y los use hoy"],
      ["Defiendes", "Cualquiera puede ser un objetivo, también ella"],
      ["Evita", "Regañarla o discutir"],
    ],
    notes: [
      [
        ["Consejo 1", "Stop and check the address before you click", "mira la dirección antes de hacer clic"],
        ["Consejo 2", "Use a different password for each account", "una contraseña distinta por cuenta"],
        ["Consejo 3", "If something is strange, tell us", "si ves algo raro, avísanos"],
      ],
      [
        ["Ejemplo", "An email says: 'Your parcel is waiting. Click here.'", "«Tu paquete te espera»"],
        ["La pista", "But the address is strange", "pero la dirección es rara"],
      ],
      [
        ["«No soy nadie»", "Attackers send the same email to everyone", "lo envían a todo el mundo"],
        ["Y además", "You can open the door to customer data", "tú tienes acceso a datos de clientes"],
      ],
      [
        ["Qué es", "It's an app that remembers your passwords", "una app que recuerda tus contraseñas"],
        ["Lo bueno", "You only remember one password", "solo recuerdas una"],
      ],
      [
        ["Invítala", "If you are not sure, ask us", "si dudas, pregúntanos"],
        ["Y además", "There are no silly questions", "no hay preguntas tontas"],
      ],
    ],
  },
  "lesson-ciberseguridad-informar-a-direccion": {
    stance: [
      ["Defiendes", "Mantener la web parada y no pagar el rescate"],
      ["Puedes ofrecer", "Un plazo realista de 2 a 3 días y otra estimación a las dos"],
      ["No aceptes", "Prometer que mañana por la mañana todo funciona"],
    ],
    notes: [
      [
        ["Impacto", "We can't take online orders right now", "no podemos recibir pedidos en la web"],
        ["Lo bueno", "The attack is contained", "el ataque está contenido"],
      ],
      [
        ["Sabemos", "The backups are safe", "las copias están bien"],
        ["No sabemos", "Whether any data was stolen", "si han robado datos"],
        ["Dilo así", "We're still investigating that", "lo estamos investigando"],
      ],
      [
        ["Realista", "Recovery will take two to three days", "la recuperación llevará de 2 a 3 días"],
        ["Siguiente dato", "I'll have a better estimate at two", "tendré una estimación mejor a las dos"],
      ],
      [
        ["Consejo", "I'd advise against paying", "aconsejo no pagar"],
        ["Motivo 1", "Paying doesn't guarantee we get everything back", "pagar no garantiza nada"],
        ["Motivo 2", "We can recover from our backups", "podemos recuperarnos con las copias"],
      ],
      [
        ["Pide", "Your approval to keep the website offline", "su visto bueno para mantenerla parada"],
        ["El motivo", "If we rush, the attack could spread again", "con prisas, podría extenderse otra vez"],
      ],
    ],
  },
  "lesson-ciberseguridad-investigar-un-phishing": {
    stance: [
      ["Tu objetivo", "Saber qué pasó exactamente y proteger la cuenta"],
      ["Evita", "Culparle: si se cierra, no te contará nada"],
      ["No sabes", "La hora, qué escribió ni si descargó algo: pregunta"],
    ],
    notes: [
      [
        ["Agradece", "Thank you for telling us so quickly", "gracias por avisar tan rápido"],
        ["Tranquilízalo", "It can happen to anyone", "le puede pasar a cualquiera"],
      ],
      [["Pregunta", "What time did you click on the link?", "¿a qué hora hiciste clic?"]],
      [
        ["Pregunta", "What did you see after the click?", "¿qué viste después?"],
        ["Directa", "Did you enter your password?", "¿escribiste tu contraseña?"],
      ],
      [
        ["Pregunta", "Did you download or open anything?", "¿descargaste o abriste algo?"],
        ["Y los demás", "Did anyone else receive this email?", "¿lo ha recibido alguien más?"],
      ],
      [
        ["Ahora", "Change your password right now", "cambia la contraseña ahora mismo"],
        ["El correo", "Don't delete the email. We need it", "no lo borres, lo necesitamos"],
      ],
    ],
  },
  "lesson-ciberseguridad-lecciones-aprendidas": {
    stance: [
      ["Tu objetivo", "Entender por qué se pasó la alerta y salir con una acción"],
      ["Puedes ofrecer", "Un informe con puestos, sin nombres"],
      ["Evita", "«Deberías haber…» y «¿por qué no la viste?»"],
    ],
    notes: [
      [
        ["Dilo claro", "We're here to learn, not to blame anyone", "a aprender, no a culpar"],
        ["Si duda", "The report will use roles, not names", "el informe dirá puestos, no nombres"],
      ],
      [
        ["Lo que hizo bien", "You contained it in twenty minutes", "lo contuviste en veinte minutos"],
        ["Añade", "That made a real difference", "eso fue decisivo"],
      ],
      [
        ["Alertas", "What was that night like for you?", "¿cómo fue esa noche para ti?"],
        ["Personal", "Who else was on shift?", "¿quién más estaba de turno?"],
        ["Reglas", "What made that alert easy to miss?", "¿por qué era fácil no verla?"],
        ["La clave", "What would have helped you?", "¿qué te habría ayudado?"],
      ],
      [
        ["Escucha", "You're right to be frustrated", "es normal que estés molesto"],
        ["Conviértelo", "Let's turn that into an action today", "hagamos de eso una acción hoy"],
      ],
      [
        ["Qué", "What should we change first?", "¿qué cambiamos primero?"],
        ["Quién y cuándo", "Who will own it, and by when?", "¿quién se encarga y para cuándo?"],
        ["Tu parte", "I'll make sure someone reviews it", "me aseguro de que alguien lo revise"],
      ],
    ],
  },
  "lesson-ciberseguridad-movil-perdido": {
    stance: [
      ["Tu objetivo", "Saber dónde y cuándo lo perdió, y bloquear el móvil"],
      ["Evita", "Pedirle el número del PIN: solo si tiene o no"],
    ],
    notes: [
      [["Tranquilízalo", "Don't worry. I can help you", "no te preocupes, te ayudo"]],
      [["Pregunta", "Where did you lose it?", "¿dónde lo perdiste?"]],
      [["Pregunta", "When did you lose it?", "¿cuándo lo perdiste?"]],
      [
        ["Pregunta", "Does it have a PIN?", "¿tiene PIN?"],
        ["Avísale", "Don't tell me the number", "no me digas el número"],
      ],
      [
        ["Ahora", "I'm going to lock your phone now", "voy a bloquear tu móvil"],
        ["Si se preocupa", "People can't read your emails", "nadie puede leer tus correos"],
      ],
    ],
  },
  "lesson-ciberseguridad-pedir-y-negar-accesos": {
    stance: [
      ["Defiendes", "La norma: acceso mínimo, con fecha de fin y visto bueno"],
      ["Puedes ofrecer", "Acceso de solo lectura, por unos días"],
      ["No aceptes", "Darle permisos de administrador, aunque insista"],
    ],
    notes: [
      [
        ["Pregunta", "What do you need to do exactly?", "¿qué necesitas hacer?"],
        ["Concreta", "Do you need to change anything?", "¿necesitas cambiar algo?"],
      ],
      [
        ["Di que no", "I'm afraid I can't give you admin rights", "no puedo darte permisos de administrador"],
        ["Si insiste", "I understand, but it's the same for everyone", "es igual para todos"],
      ],
      [
        ["Ofrece", "I can give you read-only access", "acceso de solo lectura"],
        ["Qué permite", "You can see the data, but not change it", "ver los datos, no cambiarlos"],
      ],
      [
        ["Pregunta", "How long do you need it for?", "¿para cuánto tiempo?"],
        ["Ciérralo", "So your access will end on...", "tu acceso terminará el…"],
      ],
      [
        ["La norma", "We give the minimum access people need", "damos el acceso mínimo necesario"],
        ["Visto bueno", "I need your manager's approval. Who is it?", "¿quién es tu responsable?"],
      ],
    ],
  },
  "lesson-ciberseguridad-preguntar-por-el-equipo": {
    stance: [
      ["Tu objetivo", "Saber qué ordenador es, qué dice la pantalla y desde cuándo"],
      ["No sabes", "Qué ve Tom: tú no tienes la pantalla delante"],
    ],
    notes: [
      [["Pregunta", "Is it a laptop or a desktop?", "¿es un portátil o un sobremesa?"]],
      [["Pregunta", "What do you see on the screen?", "¿qué ves en la pantalla?"]],
      [
        ["Pregunta", "What does the message say?", "¿qué dice el mensaje?"],
        ["Otra vez", "Can you read it again, slowly?", "¿lo lees otra vez, despacio?"],
        ["Si duda", "Don't close the message, please", "no cierres el mensaje"],
      ],
      [["Pregunta", "When did it start?", "¿cuándo empezó?"]],
    ],
  },
  "lesson-ciberseguridad-presentar-un-pentest": {
    stance: [
      ["Defiendes", "Arreglar los dos fallos urgentes esta semana"],
      ["Puedes ofrecer", "Dejar los otros siete para después y ayudar con el arreglo"],
      ["Evita", "Señalar a su equipo: habla del sistema"],
    ],
    notes: [
      [
        ["Lo bueno", "Your encryption is very strong", "el cifrado está muy bien"],
        ["Y además", "Your backups are excellent too", "las copias también"],
      ],
      [
        ["En total", "Nine findings, and two are urgent", "nueve hallazgos, dos urgentes"],
        ["Urgente 1", "Customers can see other customers' invoices", "un cliente ve facturas de otros"],
        ["Urgente 2", "The admin panel has no second factor", "el panel no pide segundo factor"],
      ],
      [
        ["Facturas", "Private customer data could be exposed", "datos privados al descubierto"],
        ["Panel", "One stolen password could open everything", "una contraseña robada lo abriría todo"],
      ],
      [
        ["Dilo así", "The system allows it. It's not about people", "lo permite el sistema"],
        ["Mejor", "The portal needs one more check", "al portal le falta una comprobación"],
      ],
      [
        ["«Nadie hace eso»", "It only takes one curious person", "basta con una persona curiosa"],
        ["«Hay entrega»", "The other seven can wait until after the release", "los otros siete pueden esperar"],
      ],
      [
        ["Pregunta", "When could someone start on these two?", "¿cuándo podría alguien ponerse?"],
        ["Ayuda", "We could go through the fix together", "podemos ver el arreglo juntos"],
        ["Vuelves a probar", "I'll test it again as soon as it's fixed", "lo pruebo otra vez al acabar"],
      ],
    ],
  },
  "lesson-ciberseguridad-primera-hora-de-un-ransomware": {
    stance: [
      ["Tu objetivo", "Contener el ataque: aislar los equipos sin apagarlos"],
      ["No aceptes", "Apagarlo todo ni decidir ahora si se paga"],
      ["No sabes", "Cuántos equipos hay afectados ni desde cuándo: pregunta"],
    ],
    notes: [
      [
        ["Qué", "Which machines are affected?", "¿qué equipos están afectados?"],
        ["Desde cuándo", "When was it first reported?", "¿cuándo dieron el primer aviso?"],
      ],
      [
        ["La orden", "Disconnect them from the network", "desconéctalos de la red"],
        ["Pero", "Don't turn them off", "no los apagues"],
        ["El motivo", "We'd lose evidence, and disconnecting is enough", "perderíamos pruebas"],
      ],
      [
        ["Desde ahora", "Stop using email and the company chat", "nada de correo ni chat"],
        ["El motivo", "The attackers could be reading them", "los atacantes podrían leerlos"],
        ["En su lugar", "Phone calls only", "solo por teléfono"],
      ],
      [
        ["Encárgale", "Can you take ownership of checking the backups?", "¿te encargas de revisar las copias?"],
        ["Qué mirar", "Are they safe, and are they separate?", "¿están bien y separadas?"],
      ],
      [
        ["«¿Pagamos?»", "That's not a decision for us right now", "no nos toca decidirlo ahora"],
        ["Primero", "Containment comes first", "lo primero es contenerlo"],
        ["La nota", "Nobody should reply to it", "que nadie conteste"],
      ],
      [
        ["Próxima", "Let's speak again in thirty minutes", "hablamos en treinta minutos"],
        ["Con qué", "Bring me an update on the backups", "tráeme novedades de las copias"],
      ],
    ],
  },
  "lesson-ciberseguridad-relevo-de-turno": {
    stance: [
      ["Tu objetivo", "Que Priya sepa qué está cerrado, qué sigue abierto y a quién llamar"],
      ["Atento", "Si entiende algo mal, corrígela antes de irte"],
    ],
    notes: [
      [
        ["La noche", "We had three alerts", "tres alertas"],
        ["En resumen", "Two are closed, and one is still open", "dos cerradas y una abierta"],
      ],
      [
        ["Cerradas", "Two false positives", "dos falsos positivos"],
        ["Abierta", "The mail server stopped at five", "el servidor de correo se paró a las cinco"],
        ["Cuánto", "It was down for ten minutes", "estuvo parado diez minutos"],
      ],
      [
        ["Hecho", "I restarted the server", "he reiniciado el servidor"],
        ["Falta", "I haven't called the client yet", "no he llamado al cliente"],
      ],
      [
        ["Si se equivoca", "Not exactly. It's working now", "no exactamente: ahora funciona"],
        ["Pero", "We need to watch it", "hay que vigilarlo"],
      ],
      [
        ["Vigila", "Please keep an eye on the mail server", "vigila el servidor de correo"],
        ["Si se repite", "If it happens again, call Marta", "llama a Marta"],
      ],
    ],
  },
  "lesson-ciberseguridad-responder-a-una-auditoria": {
    stance: [
      ["Defiendes", "El control funciona: hubo un fallo y ya se está corrigiendo"],
      ["No sabes", "Cuántos exempleados tienen cuenta activa: ofrece comprobarlo"],
      ["Evita", "Inventar cifras, ocultar el fallo o culpar a una persona"],
    ],
    notes: [
      [["Accesos", "We review access rights every quarter", "revisamos los permisos cada trimestre"]],
      [
        ["Pruebas", "I can show you the records", "puedo enseñarte los registros"],
        ["Tienes", "The first, second and fourth quarters", "primer, segundo y cuarto trimestre"],
      ],
      [
        ["Si no lo sabes", "I'd rather check than guess", "prefiero comprobarlo"],
        ["Ofrece", "I'll send you the exact figure today", "hoy te envío la cifra exacta"],
      ],
      [["El fallo", "The third-quarter review wasn't completed", "no se terminó la del tercer trimestre"]],
      [
        ["La causa", "The person responsible moved to another role", "la persona cambió de puesto"],
        ["Dilo así", "The task wasn't reassigned", "la tarea no se reasignó"],
      ],
      [
        ["Ya hecho", "A new owner and an automatic reminder", "nuevo responsable y recordatorio automático"],
        ["Fecha", "The missing review will be finished by 15 January", "acabada el 15 de enero"],
      ],
    ],
  },
  "lesson-ciberseguridad-un-correo-sospechoso": {
    stance: [
      ["Tu objetivo", "Que Helen no haga clic y te reenvíe el correo"],
      ["No aceptes", "Que pruebe el enlace «a ver qué pasa»"],
    ],
    notes: [
      [["Lo primero", "Don't click on the link", "no hagas clic en el enlace"]],
      [
        ["Pregunta", "Who is the email from?", "¿de quién es el correo?"],
        ["Y también", "What is the email address?", "¿cuál es la dirección?"],
      ],
      [["Dile", "I think it's fake. It's not safe", "creo que es falso, no es seguro"]],
      [["Pídele", "Please forward it to me", "reenvíamelo, por favor"]],
      [["Despedida", "Thank you for calling", "gracias por llamar"]],
    ],
  },
  "lesson-ciberseguridad-vulnerabilidades-y-parches": {
    stance: [
      ["Defiendes", "Instalar el parche cuanto antes: ya hay ataques"],
      ["Puedes ofrecer", "Hacerlo de noche, cuando hay menos clientes"],
      ["No aceptes", "Un «ya veremos» sin día ni hora"],
    ],
    notes: [
      [
        ["Qué", "We found a critical vulnerability", "una vulnerabilidad crítica"],
        ["Dónde", "In the web server of the shop", "en el servidor web de la tienda"],
        ["Lo bueno", "The patch is ready", "el parche está disponible"],
      ],
      [
        ["Ahora mismo", "Attackers are already using it in other companies", "ya la usan en otras empresas"],
        ["Podría pasar", "They could stop the shop or steal customer data", "parar la tienda o robar datos"],
      ],
      [
        ["Pregunta", "What worries you about the update?", "¿qué te preocupa?"],
        ["Y también", "How long does the shop need to stop?", "¿cuánto hay que parar la tienda?"],
      ],
      [
        ["Propón", "Could we do it tonight?", "¿podríamos hacerlo esta noche?"],
        ["El motivo", "There are fewer customers at night", "hay menos clientes"],
        ["«El lunes»", "Monday is too late. The risk is now", "el riesgo es ahora"],
      ],
      [
        ["Ciérralo", "So, tonight at what time exactly?", "¿a qué hora exacta?"],
        ["Antes", "Do you need anything before we start?", "¿necesitas algo antes?"],
      ],
    ],
  },
  // ── Consultoría ──
  "lesson-consultoria-manejar-preguntas-dificiles-cliente": {
    stance: [
      ["Defiendes", "Cerrar 12 tiendas y ahorrar 4 millones de libras al año"],
      ["Puedes ofrecer", "Conservar la tienda de Leeds como tienda insignia"],
      ["Evita", "Ponerte a la defensiva o ceder en todo"],
    ],
    notes: [
      [
        ["Antes de nada", "That's a fair point", "es una observación razonable"],
        ["Y después", "Let me show you what's behind that number", "te explico de dónde sale"],
      ],
      [
        ["Despidos", "About £1.5 million, once. It's in the appendix", "un solo pago, está en el anexo"],
        ["Clientes", "The 60% comes from three past closures", "el 60 % sale de tres cierres anteriores"],
      ],
      [
        ["Peor caso", "Even at 40%, you still save £2.8 million", "con un 40 %, aún ahorráis 2,8 millones"],
        ["Despidos", "The savings cover that cost in under a year", "se recupera en menos de un año"],
      ],
      [
        ["Con tacto", "I'd gently push back on that", "ahí no estoy del todo de acuerdo"],
        ["El dato", "The redundancy costs are already included", "los despidos ya están contados"],
      ],
      [
        ["Leeds", "We could keep it as a flagship store", "conservarla como tienda insignia"],
        ["Sin soltar", "The case for the other 11 is still strong", "las otras 11 siguen teniendo sentido"],
      ],
      [
        ["Orden", "The short answer is... The reason is...", "primero la respuesta, luego el porqué"],
        ["Ciérralo", "Are you comfortable taking this to the committee?", "¿lo llevamos al comité?"],
        ["Ofrece", "I'll include the worst case", "incluiré el peor escenario"],
      ],
    ],
  },
  // ── Enfermería ──
  "lesson-enfermeria-explicar-medicacion-teach-back": {
    stance: [
      ["Tu objetivo", "Que Tommy te lo repita bien antes de irse"],
      ["No aceptes", "Un «sí, sí» como prueba de que lo ha entendido"],
      ["Evita", "Palabras médicas: «hypertension», «dose»…"],
    ],
    notes: [
      [
        ["La pastilla", "It's called amlodipine", "se llama amlodipino"],
        ["Para qué", "It brings down your blood pressure", "te baja la tensión"],
      ],
      [
        ["Cuánto", "One tablet, once a day", "una pastilla al día"],
        ["Cuándo", "At the same time every day", "a la misma hora cada día"],
      ],
      [
        ["Si se olvida", "Skip it and take the next one as normal", "sáltatela y sigue con la siguiente"],
        ["Nunca", "Never take two", "nunca tomes dos"],
      ],
      [
        ["Siempre", "Keep taking it even if you feel well", "sigue aunque te encuentres bien"],
        ["El motivo", "You can't feel high blood pressure", "la tensión alta no se nota"],
      ],
      [
        ["Evitar", "No grapefruit and no grapefruit juice", "ni pomelo ni zumo de pomelo"],
        ["Puede pasar", "Your ankles may swell, or you may feel dizzy", "tobillos hinchados o mareo"],
        ["Si le preocupa", "Ask your GP or your pharmacist", "pregunta a tu médico o farmacéutico"],
      ],
      [
        ["Pídeselo", "Can you tell me how you'll take it?", "¿me cuentas cómo la vas a tomar?"],
        ["Si falla", "Nearly! Let's go over that part again", "¡casi! Repasamos esa parte"],
      ],
    ],
  },
  "lesson-enfermeria-ingreso-del-paciente": {
    stance: [
      ["Tu objetivo", "Identidad, alergias, medicación y última comida o bebida"],
      ["No aceptes", "Respuestas vagas: pregunta una vez más"],
      ["Evita", "Prometer que todo irá perfecto"],
    ],
    notes: [
      [
        ["Preséntate", "Hello, I'm... I'm your nurse today", "soy…, hoy soy tu enfermera o enfermero"],
        ["Tranquilízalo", "It's normal to be nervous", "es normal estar nervioso"],
      ],
      [
        ["Pregunta", "Can you tell me your full name?", "¿tu nombre completo?"],
        ["Y también", "And your date of birth, please?", "¿y tu fecha de nacimiento?"],
      ],
      [
        ["Alergias", "Are you allergic to anything?", "¿eres alérgico a algo?"],
        ["La reacción", "What happened when you took it?", "¿qué pasó cuando lo tomaste?"],
      ],
      [
        ["Con receta", "What medicines do you take?", "¿qué medicinas tomas?"],
        ["Sin receta", "Anything from the pharmacy without a prescription?", "¿algo de la farmacia sin receta?"],
        ["Si no sabe", "Do you have the box with you?", "¿tienes aquí la caja?"],
      ],
      [
        ["Comida", "When did you last eat anything?", "¿cuándo comiste por última vez?"],
        ["Bebida", "And to drink? What was it, exactly?", "¿y beber? ¿qué fue exactamente?"],
      ],
      [
        ["Ahora", "I'm going to let the team know", "se lo voy a decir al equipo"],
        ["Sin prometer", "The doctor will decide what happens next", "el médico decidirá"],
      ],
    ],
  },
  "lesson-enfermeria-relevo-isbar3": {
    stance: [
      ["Tu objetivo", "Que Aoife lo sepa todo y lo repita bien"],
      ["Defiendes", "Constantes a las nueve y avisar al médico si empeora"],
      ["Atento", "Si repite algo mal, corrígelo en el momento"],
    ],
    notes: [
      [
        ["Paciente", "Bridget Nolan, 82 years old"],
        ["Cama", "Bed 12"],
      ],
      [
        ["1 y 2", "Identify, then Situation", "quién es y qué pasa ahora"],
        ["3 y 4", "Background, then Assessment", "antecedentes y tu valoración"],
        ["5", "Recommendation", "qué hay que hacer"],
        ["Los tres R", "Recommendation, Read-back, Risk", "recomendar, repetir y riesgos"],
      ],
      [
        ["Respiración", "Resp rate up from 18 to 22 this afternoon", "ha subido esta tarde"],
        ["Oxígeno", "Sats are 94% on 2 litres", "saturación del 94 % con 2 litros"],
      ],
      [
        ["Ingreso", "Admitted yesterday with pneumonia", "ingresó ayer por neumonía"],
        ["Tratamiento", "IV antibiotics, as charted", "antibiótico intravenoso, según su hoja"],
        ["Alergia", "She's allergic to penicillin", "alérgica a la penicilina"],
      ],
      [
        ["Te preocupa", "I'm concerned about her breathing", "me preocupa su respiración"],
        ["Médico", "The doctor is aware", "el médico ya lo sabe"],
        ["A las 21:00", "Repeat her obs at nine", "repetir constantes a las nueve"],
        ["Si empeora", "Contact the doctor if she gets worse", "avisar al médico"],
      ],
      [
        ["Pídeselo", "Can you read that back to me, please?", "¿me lo repites?"],
        ["Si falla", "Sorry, one correction", "perdona, una corrección"],
        ["Riesgos", "She's a falls risk, and remember the allergy", "riesgo de caídas y la alergia"],
      ],
    ],
  },
  "lesson-enfermeria-valorar-dolor-y-sintomas": {
    stance: [
      ["Tu objetivo", "Saber dónde, desde cuándo, cómo y cuánto le duele"],
      ["No aceptes", "«I'm grand»: has visto un gesto de dolor"],
      ["Evita", "Decir qué crees que tiene o que no es nada"],
    ],
    notes: [
      [
        ["Lo que viste", "I saw your face when you moved your leg", "vi tu gesto al mover la pierna"],
        ["Con cariño", "You're not a bother at all", "no molestas nada"],
      ],
      [
        ["Pregunta", "Can you show me where it hurts?", "¿me señalas dónde te duele?"],
        ["Y además", "Is there pain anywhere else?", "¿te duele en algún otro sitio?"],
      ],
      [
        ["Cuándo", "When did it start?", "¿cuándo empezó?"],
        ["Cómo", "What does it feel like?", "¿cómo es el dolor?"],
        ["Peor", "What makes it worse?", "¿qué lo empeora?"],
        ["Se mueve", "Does it go anywhere else?", "¿se extiende a otra zona?"],
      ],
      [
        ["Pregunta", "From zero to ten, how bad is it?", "de cero a diez, ¿cuánto duele?"],
        ["La escala", "Zero is no pain. Ten is the worst pain", "0, nada; 10, el peor dolor"],
      ],
      [
        ["La zona", "Is it swollen or warm?", "¿está hinchado o caliente?"],
        ["Importante", "Any chest pain or trouble breathing?", "¿dolor de pecho o falta de aire?"],
      ],
      [
        ["Ahora", "I'm going to tell the doctor now", "voy a avisar al médico ahora"],
        ["Si se asusta", "I can't say yet, but we'll check it", "aún no lo sé, pero lo miraremos"],
      ],
    ],
  },
  // ── Entrevistas ──
  "lesson-entrevistas-contar-un-logro-metodo-star": {
    stance: [
      ["Tu objetivo", "Una sola historia, corta y en orden"],
      ["Puedes usar", "Una tuya o la del pedido que ves en cada paso"],
      ["Evita", "Hablar siempre de «we»: di qué hiciste tú"],
    ],
    notes: [
      [
        ["Empieza así", "Last year, I was working in...", "el año pasado trabajaba en…"],
        ["Si no tienes ejemplo", "A big order was late", "un pedido grande iba con retraso"],
      ],
      [
        ["Empieza así", "I had to...", "tenía que…"],
        ["Ejemplo", "I had to find a solution in two days", "encontrar una solución en dos días"],
      ],
      [
        ["Primero", "First, I called the customer", "primero llamé al cliente"],
        ["Después", "Then, I found another supplier", "luego encontré otro proveedor"],
        ["Al final", "Finally, I checked the delivery myself", "por último, revisé la entrega"],
      ],
      [
        ["Empieza así", "In the end...", "al final…"],
        ["Ejemplo", "The order arrived on time", "el pedido llegó a tiempo"],
      ],
      [
        ["Aprendiste", "I learned to ask for help early", "a pedir ayuda pronto"],
        ["Cambiarías", "Now I would call the supplier sooner", "llamaría antes al proveedor"],
      ],
    ],
  },
  "lesson-entrevistas-hablame-de-ti": {
    stance: [
      ["Tu objetivo", "Presentarte en un minuto: presente, pasado y futuro"],
      ["Puedes usar", "Tu experiencia real o el ejemplo de cada paso"],
      ["Evita", "Contar toda tu vida o quejarte de tu trabajo"],
    ],
    notes: [
      [
        ["Empieza así", "At the moment, I work as...", "ahora trabajo de…"],
        ["Si no tienes ejemplo", "I work in customer service", "en atención al cliente"],
      ],
      [
        ["Empieza así", "Before that, I worked in...", "antes trabajé en…"],
        ["Ejemplo", "I worked in a shop for two years", "dos años en una tienda"],
      ],
      [
        ["Empieza así", "Now I'm looking for...", "ahora busco…"],
        ["Ejemplo", "A job with more responsibility", "un puesto con más responsabilidad"],
      ],
      [
        ["El orden", "Now, before, next", "ahora, antes y después"],
        ["Para acabar", "That's why I'm interested in this position", "por eso me interesa el puesto"],
      ],
      [
        ["Da un detalle", "For example, every day I...", "por ejemplo, cada día…"],
        ["Tres palabras", "Organised, friendly and patient", "organización, simpatía y paciencia"],
        ["Si necesitas tiempo", "Let me think for a second", "déjame pensar un segundo"],
      ],
    ],
  },
  "lesson-entrevistas-hablar-de-tu-experiencia": {
    stance: [
      ["Tu objetivo", "Explicar dos trabajos, con fechas y tareas"],
      ["Puedes usar", "Tus trabajos, tus estudios o el ejemplo de cada paso"],
      ["Evita", "Decir que conoces un programa que no has usado"],
    ],
    notes: [
      [
        ["Actual", "I've worked at... since...", "trabajo en… desde…"],
        ["Anterior", "Before that, I worked at...", "antes trabajé en…"],
        ["Si no tienes ejemplo", "I worked in a hotel", "trabajé en un hotel"],
      ],
      [
        ["Fechas", "From 2021 to 2023", "de 2021 a 2023"],
        ["Duración", "I was there for two years", "estuve allí dos años"],
      ],
      [
        ["Empieza así", "On a normal day, I...", "en un día normal…"],
        ["Ejemplo", "I was in charge of customer orders", "llevaba los pedidos de clientes"],
      ],
      [
        ["Empieza así", "I learned how to...", "aprendí a…"],
        ["Ejemplo", "I learned how to work under pressure", "a trabajar bajo presión"],
      ],
      [
        ["Sé sincero", "I've never used that program", "nunca he usado ese programa"],
        ["Y añade", "But I learn quickly", "pero aprendo rápido"],
      ],
    ],
  },
  "lesson-entrevistas-hablar-del-salario": {
    stance: [
      ["Defiendes", "Entre 28.000 y 32.000 € brutos al año"],
      ["Tu objetivo", "Algo de teletrabajo y dos días para pensarlo"],
      ["No aceptes", "Decidir hoy: no hace falta"],
    ],
    notes: [
      [["Tu horquilla", "Between 28,000 and 32,000 euros per year", "entre 28.000 y 32.000 € al año"]],
      [["Pregunta", "Is that gross or net?", "¿es bruto o neto?"]],
      [
        ["Con educación", "Thank you. It's a bit lower than I expected", "un poco menos de lo que esperaba"],
        ["Pregunta", "Is there any flexibility?", "¿hay algo de margen?"],
      ],
      [
        ["Teletrabajo", "Can I work from home two days a week?", "¿dos días desde casa?"],
        ["Horario", "What are the working hours?", "¿cuál es el horario?"],
        ["Vacaciones", "How many days of holiday are there?", "¿cuántos días de vacaciones?"],
      ],
      [
        ["Pide tiempo", "Can I have two days to think about it?", "¿me das dos días para pensarlo?"],
        ["Y además", "Could you send me the offer by email?", "¿me envías la oferta por correo?"],
      ],
    ],
  },
  "lesson-entrevistas-por-que-esta-empresa": {
    stance: [
      ["Tu objetivo", "Que se note que conoces Mossbury y que encajas"],
      ["Puedes usar", "Los datos de la empresa y tu experiencia real"],
      ["Evita", "Frases que valen para cualquier empresa"],
    ],
    notes: [
      [
        ["Qué venden", "Ecological cleaning products", "productos de limpieza ecológicos"],
        ["Tamaño", "Sixty employees", "60 empleados"],
        ["Formación", "Two weeks of training for new people", "dos semanas al entrar"],
        ["Novedad", "A new office in Spain", "una oficina nueva en España"],
      ],
      [
        ["Empieza así", "This is important to me because...", "me importa porque…"],
        ["Ejemplo", "I want to work for a greener company", "una empresa más ecológica"],
      ],
      [
        ["Empieza así", "I can help you with...", "puedo ayudaros con…"],
        ["Ejemplo", "I can help you find customers in Spain", "encontrar clientes en España"],
      ],
      [
        ["Empieza así", "In my last job, I...", "en mi último trabajo…"],
        ["Ejemplo", "I worked with new customers every day", "trataba con clientes nuevos cada día"],
      ],
      [
        ["Un motivo", "In a small company, you learn more", "en una pequeña se aprende más"],
        ["Otro", "I can see the result of my work", "veo el resultado de mi trabajo"],
      ],
    ],
  },
  "lesson-entrevistas-preguntas-dificiles": {
    stance: [
      ["Tu objetivo", "Explicar el parón en dos o tres frases y acabar en positivo"],
      ["Puedes usar", "Tu caso o el del ejemplo: cerró la oficina e hiciste un curso"],
      ["Evita", "Detalles personales o hablar mal de nadie"],
    ],
    notes: [
      [
        ["Qué pasó", "My company closed the office", "mi empresa cerró la oficina"],
        ["El parón", "I took a year off for personal reasons", "paré un año por motivos personales"],
      ],
      [
        ["Mientras", "I did an online course", "hice un curso online"],
        ["Y también", "I studied English", "estudié inglés"],
      ],
      [
        ["Por qué te fuiste", "The office closed. It was nobody's fault", "no fue culpa de nadie"],
        ["Lo bueno", "I learned a lot there", "aprendí mucho allí"],
      ],
      [
        ["Pide tiempo", "Good question. Let me think for a second", "déjame pensar un segundo"],
        ["Si no entiendes", "Sorry, can you repeat that?", "¿puedes repetirlo?"],
      ],
      [
        ["Para acabar", "Now I'm ready to start", "ya puedo empezar"],
        ["Y añade", "I really want a new project", "tengo ganas de un proyecto nuevo"],
      ],
    ],
  },
  "lesson-entrevistas-puntos-fuertes-y-debiles": {
    stance: [
      ["Tu objetivo", "Un punto fuerte con ejemplo y uno débil con plan"],
      ["Puedes usar", "Los tuyos o los del ejemplo"],
      ["Evita", "«Soy perfeccionista» o «trabajo demasiado»"],
    ],
    notes: [
      [
        ["Empieza así", "One of my strengths is...", "uno de mis puntos fuertes es…"],
        ["Si no tienes ejemplo", "I'm very organised", "la organización"],
      ],
      [
        ["Empieza así", "For example, in my last job...", "por ejemplo, en mi último trabajo…"],
        ["Ejemplo", "I planned the work for five people", "organizaba el trabajo de cinco personas"],
      ],
      [
        ["Empieza así", "I sometimes find it hard to...", "a veces me cuesta…"],
        ["Ejemplo", "I find it hard to ask for help", "me cuesta pedir ayuda"],
      ],
      [
        ["Empieza así", "I'm working on it", "lo estoy mejorando"],
        ["Ejemplo", "Now I ask for help earlier", "ahora pido ayuda antes"],
      ],
      [["Para acabar", "It's getting better every month", "va mejor cada mes"]],
    ],
  },
  "lesson-entrevistas-tus-preguntas-y-cierre": {
    stance: [
      ["Tu objetivo", "Dejar buena impresión y saber qué viene después"],
      ["Evita", "Decir que no tienes preguntas o hablar solo de dinero"],
    ],
    notes: [
      [
        ["El día a día", "What does a normal day look like?", "¿cómo es un día normal?"],
        ["Al empezar", "What do you expect in the first three months?", "¿qué esperáis los primeros tres meses?"],
        ["El equipo", "What do you like about working here?", "¿qué te gusta de trabajar aquí?"],
      ],
      [
        ["Reacciona", "That sounds great", "suena muy bien"],
        ["Conecta", "I like that, because...", "eso me gusta, porque…"],
      ],
      [
        ["Empieza así", "Because I have experience in...", "porque tengo experiencia en…"],
        ["Si no tienes ejemplo", "I learn quickly and I work well with people", "aprendo rápido y trabajo bien en equipo"],
      ],
      [
        ["Pregunta", "What are the next steps?", "¿cuáles son los siguientes pasos?"],
        ["Y también", "When will I hear from you?", "¿cuándo tendré noticias?"],
      ],
      [
        ["Gracias", "Thank you for your time", "gracias por tu tiempo"],
        ["Interés", "I'm very interested in this job", "me interesa mucho el puesto"],
      ],
    ],
  },
  // ── Ventas ──
  "lesson-estructurar-cold-call": {
    stance: [
      ["Tu objetivo", "15 minutos de reunión, con día y hora"],
      ["Puedes ofrecer", "Un 15 % menos de combustible, de media"],
      ["No aceptes", "«Mándame un correo» como final de la llamada"],
    ],
    notes: [
      [
        ["Preséntate", "Hi Mike, this is... from RouteWise", "soy…, de RouteWise"],
        ["Pregunta", "Did I catch you at a bad time?", "¿te pillo en mal momento?"],
      ],
      [
        ["El motivo", "We help trucking companies spend less on fuel", "menos gasto en combustible"],
        ["El dato", "15% less fuel on average", "un 15 % menos, de media"],
        ["Cómo", "By planning better delivery routes", "planificando mejor las rutas"],
      ],
      [
        ["Sabes de él", "Lakeside runs 120 trucks in Ohio", "120 camiones en Ohio"],
        ["El problema", "Companies like yours often struggle with fuel costs", "suele pesar el combustible"],
        ["Compruébalo", "Does that resonate with you?", "¿te suena?"],
      ],
      [
        ["«Un correo»", "Sure. What should I focus on in it?", "claro, ¿en qué me centro?"],
        ["«Ya tenemos»", "Makes sense. What would you improve about it?", "¿qué mejorarías de él?"],
      ],
      [
        ["Pregunta", "How do you plan your routes today?", "¿cómo planificáis las rutas?"],
        ["Y sigue", "What's the hardest part of that?", "¿qué es lo más difícil?"],
      ],
      [
        ["Propón", "How about 15 minutes on Thursday at two?", "¿15 minutos el jueves a las dos?"],
        ["Confirma", "Great, I'll send you the invite", "te envío la invitación"],
      ],
    ],
  },
  "lesson-objeciones-de-precio": {
    stance: [
      ["Defiendes", "48.000 $ al año por ShieldOps"],
      ["Puedes ofrecer", "Hasta un 10 % menos (43.200 $) si firman 2 años"],
      ["No aceptes", "Bajar de 43.200 $ ni dar un descuento a cambio de nada"],
    ],
    notes: [
      [
        ["Con calma", "I hear you. Price matters", "te entiendo, el precio importa"],
        ["Tu precio", "It's 48,000 dollars a year"],
        ["A favor", "Your technical team chose us after two months", "su equipo técnico os eligió"],
      ],
      [
        ["Pregunta", "Is it the total price or the timing?", "¿es el total o el momento de pago?"],
        ["Presupuesto", "What budget do you have for this?", "¿qué presupuesto tenéis?"],
        ["El rival", "Does their offer include the same things?", "¿incluye lo mismo?"],
      ],
      [
        ["Pregunta", "Have you ever had a security incident?", "¿habéis tenido algún incidente?"],
        ["Y sigue", "What did it cost you?", "¿cuánto os costó?"],
        ["Compara", "One breach costs far more than this", "un incidente cuesta mucho más"],
      ],
      [
        ["El trato", "If you sign for two years, I can move", "si firmáis dos años, puedo bajar"],
        ["También vale", "Payment upfront, or a case study", "pago por adelantado o un caso de éxito"],
      ],
      [
        ["Tu límite", "43,200 dollars a year, for two years", "43.200 al año, dos años"],
        ["Empieza antes", "I could do 5%, so 45,600", "ofrece primero un 5 %"],
        ["Confirma", "So, that's... per year for two years, right?", "repite las condiciones"],
      ],
      [
        ["En equipo", "Let's find something that works for both of us", "algo bueno para los dos"],
        ["Si aprieta", "I want this to work, but I need something back", "necesito algo a cambio"],
      ],
    ],
  },
  "lesson-preguntas-discovery-spin-bant": {
    stance: [
      ["Tu objetivo", "Entender su situación y acordar una demo a su medida"],
      ["No sabes", "Su problema, lo que cuesta, quién decide ni el presupuesto"],
      ["Evita", "Hablar de Onboardly antes de preguntar"],
    ],
    notes: [
      [
        ["Para qué", "I'd like to understand how you work today", "entender cómo trabajáis"],
        ["Y después", "Then we can see if a demo makes sense", "ver si encaja una demo"],
        ["Permiso", "Is it OK if I ask you some questions?", "¿puedo hacerte unas preguntas?"],
      ],
      [
        ["Sabes de él", "You have 240 stores in the US", "240 tiendas en EE. UU."],
        ["Pregunta", "What happens when someone new joins a store?", "¿qué pasa cuando entra alguien?"],
        ["Y sigue", "Who does what in that process?", "¿quién hace cada cosa?"],
      ],
      [
        ["Problema", "What's the most frustrating part?", "¿qué es lo más frustrante?"],
        ["Impacto", "How does that affect new hires?", "¿cómo afecta a los nuevos?"],
        ["Coste", "Do people leave early? What does that cost you?", "¿se van pronto? ¿cuánto cuesta?"],
      ],
      [
        ["Quién decide", "Who else would need to sign off?", "¿quién más tiene que aprobarlo?"],
        ["Presupuesto", "Is there a budget for this?", "¿hay presupuesto?"],
        ["Plazo", "When would you like this in place?", "¿para cuándo lo querríais?"],
      ],
      [
        ["Resume", "So, what I'm hearing is...", "entonces, lo que entiendo es…"],
        ["Compruébalo", "Did I miss anything?", "¿me dejo algo?"],
      ],
      [
        ["Propón", "A demo focused on what you told me", "una demo centrada en lo que contó"],
        ["Con quién", "Could the person who signs off join us?", "¿puede venir quien lo aprueba?"],
        ["Cuándo", "Does next Tuesday at ten work?", "¿el martes a las diez?"],
      ],
    ],
  },
  "lesson-superar-gatekeepers": {
    stance: [
      ["Tu objetivo", "Hablar con Laura o tener una hora concreta para llamarla"],
      ["A tu favor", "Laura te dijo «call me» en SaaStr hace dos semanas"],
      ["Evita", "Venderle Spendly a Emily o fingir que Laura te espera"],
    ],
    notes: [
      [
        ["Saluda", "Good morning, Emily", "buenos días, Emily"],
        ["Pregunta", "Could you put me through to Laura, please?", "¿me pasas con Laura?"],
      ],
      [
        ["El motivo", "Laura and I met at SaaStr two weeks ago", "nos conocimos en SaaStr"],
        ["Y añade", "She asked me to call her", "me pidió que la llamara"],
      ],
      [
        ["Con ella", "I appreciate your help, Emily", "gracias por tu ayuda, Emily"],
        ["Pide consejo", "What's the best way to reach her?", "¿cómo es mejor localizarla?"],
      ],
      [
        ["«¿De qué era?»", "It's about managing company expenses", "sobre el control de gastos"],
        ["«Un correo»", "Happy to, but she asked me to call", "claro, pero me pidió que llamara"],
      ],
      [
        ["Pregunta", "Is there a better time to call her?", "¿hay una hora mejor?"],
        ["Concreta", "What time exactly?", "¿a qué hora exactamente?"],
      ],
      [
        ["Tus datos", "My name is..., from Spendly", "me llamo…, de Spendly"],
        ["Deletrea", "That's spelled...", "se escribe…"],
        ["Confirma", "So I'll call Laura at...", "entonces llamo a Laura a las…"],
      ],
    ],
  },
  // ── SEO ──
  "lesson-seo-presentar-una-auditoria": {
    stance: [
      ["Tu objetivo", "Que Lauren apruebe hoy empezar por lo rápido"],
      ["Defiendes", "Primero, las páginas sin stock y los títulos repetidos"],
      ["No aceptes", "Garantizar que el tráfico volverá"],
    ],
    notes: [
      [
        ["Qué pasó", "Traffic is down 30% since Google's last update", "un 30 % menos de tráfico"],
        ["La causa", "Google now sees too many weak pages", "demasiadas páginas flojas"],
        ["El plan", "Clean those up first", "primero, limpiarlas"],
      ],
      [
        ["Sin stock", "1,200 pages show products people can't buy", "1.200 productos que no se pueden comprar"],
        ["Títulos", "Many category pages have the same title", "categorías con el mismo título"],
        ["Móvil", "The site is slow on phones, so shoppers leave", "lenta en móvil: se van"],
        ["Blog", "No new articles for a year", "un año sin artículos nuevos"],
      ],
      [
        ["Primero", "Remove the out-of-stock pages from Google", "quitar de Google las páginas sin stock"],
        ["Segundo", "Fix the duplicate titles", "arreglar los títulos repetidos"],
        ["El porqué", "High impact, low effort", "mucho impacto, poco esfuerzo"],
        ["Más tarde", "Mobile speed and the blog", "la velocidad en móvil y el blog"],
      ],
      [
        ["Sé sincero", "I can't guarantee the traffic will come back", "no puedo garantizarlo"],
        ["Pero", "These are the most likely causes", "son las causas más probables"],
        ["Google", "Google hasn't confirmed the details", "Google no ha dado detalles"],
      ],
      [
        ["Pregunta", "Who could work on this, and for how long?", "¿quién puede hacerlo y cuánto tiempo?"],
        ["Programación", "A developer for the pages and titles", "para las páginas y los títulos"],
        ["Contenido", "A writer for the blog", "alguien que escriba para el blog"],
      ],
      [
        ["Pide", "Can we start with the quick wins this week?", "¿empezamos esta semana por lo rápido?"],
        ["Después", "I'll send you the plan today", "hoy te envío el plan"],
      ],
    ],
  },
  // ── Hostelería ──
  "lesson-hosteleria-alergias-en-el-restaurante": {
    stance: [
      ["Tu objetivo", "Que Helen tome un postre seguro para ella"],
      ["No sabes", "Qué lleva todo lo demás: si pregunta, consulta en cocina"],
      ["Evita", "«Creo que sí»: con una alergia no se adivina"],
    ],
    notes: [
      [["Pregunta", "Do you have any allergies?", "¿tienes alguna alergia?"]],
      [
        ["La tarta", "Sorry, the chocolate cake has nuts", "la tarta lleva frutos secos"],
        ["Cuál", "It has almonds", "lleva almendra"],
      ],
      [
        ["Ofrece", "Would you like some fresh fruit?", "¿quieres fruta fresca?"],
        ["Es segura", "It has no nuts. We prepare it separately", "sin frutos secos, se prepara aparte"],
      ],
      [["Si no lo sabes", "I'm not sure. I'll ask the kitchen", "no lo sé seguro, pregunto en cocina"]],
    ],
  },
  "lesson-hosteleria-cobrar-la-cuenta": {
    stance: [
      ["Tu objetivo", "Cobrar 46 € y que Linda se vaya contenta"],
      ["Evita", "Que pase vergüenza si falla su tarjeta"],
    ],
    notes: [
      [
        ["La cuenta", "Here is your bill", "aquí tienes la cuenta"],
        ["Total", "It's forty-six euros", "son 46 euros"],
      ],
      [["Pregunta", "How would you like to pay?", "¿cómo quieres pagar?"]],
      [
        ["Si falla", "Sorry, the card doesn't work", "perdona, la tarjeta no funciona"],
        ["Pide otra", "Do you have another card, please?", "¿tienes otra tarjeta?"],
      ],
      [
        ["Gracias", "Thank you very much", "muchas gracias"],
        ["Despedida", "Have a nice evening!", "¡que pases buena noche!"],
      ],
    ],
  },
  "lesson-hosteleria-explicar-un-plato": {
    stance: [
      ["Tu objetivo", "Que Adam pida algo que entienda y pueda comer"],
      ["No sabes", "Qué no come: pregúntale antes de recomendar"],
    ],
    notes: [
      [
        ["Gazpacho", "It's a cold soup with tomatoes", "una sopa fría de tomate"],
        ["Y añade", "It's very popular here", "es muy popular aquí"],
      ],
      [["Pregunta", "Is there anything you don't eat?", "¿hay algo que no comas?"]],
      [
        ["Croquetas", "Croquettes with ham", "croquetas de jamón"],
        ["Pescado", "Grilled fish", "pescado a la plancha"],
        ["Arroz", "Rice with vegetables", "arroz con verduras"],
        ["Recomienda", "I recommend...", "te recomiendo…"],
      ],
      [
        ["Si es el arroz", "It's not spicy", "no pica"],
        ["Qué lleva", "Only rice and vegetables", "solo arroz y verduras"],
      ],
    ],
  },
  "lesson-hosteleria-pedir-las-bebidas": {
    stance: [
      ["Tu objetivo", "Apuntar bien las bebidas y repetir el pedido"],
      ["Puedes ofrecer", "Zumo de manzana: hoy no queda de naranja"],
    ],
    notes: [
      [["Pregunta", "What would you like to drink?", "¿qué queréis beber?"]],
      [["Si piden agua", "Still or sparkling?", "¿sin gas o con gas?"]],
      [
        ["No hay", "Sorry, we don't have orange juice today", "hoy no hay zumo de naranja"],
        ["Ofrece", "Would you like apple juice?", "¿quieres zumo de manzana?"],
      ],
      [
        ["Repite", "So, one..., one... and one...", "entonces, un…, un… y un…"],
        ["Compruébalo", "Is that right?", "¿es correcto?"],
      ],
    ],
  },
  "lesson-hosteleria-recibir-a-los-clientes": {
    stance: [
      ["Tu objetivo", "Sentar a Susan y a su familia"],
      ["Puedes ofrecer", "Una mesa dentro: la terraza está llena"],
    ],
    notes: [
      [["Saludo", "Good evening. Welcome!", "buenas noches, ¡bienvenidos!"]],
      [["Pregunta", "Do you have a booking?", "¿tenéis reserva?"]],
      [["Pregunta", "How many people are you?", "¿cuántos sois?"]],
      [
        ["Terraza", "Sorry, the terrace is full", "la terraza está llena"],
        ["Ofrece", "We have a nice table inside", "tenemos una mesa dentro"],
      ],
      [
        ["Acompáñalos", "This way, please", "por aquí, por favor"],
        ["En la mesa", "Here is your table", "aquí está vuestra mesa"],
      ],
    ],
  },
  "lesson-hosteleria-reserva-por-telefono": {
    stance: [
      ["Tu objetivo", "Apuntar la reserva sin errores"],
      ["Puedes ofrecer", "Las nueve: a las ocho está todo lleno"],
    ],
    notes: [
      [
        ["Personas", "How many people?", "¿cuántas personas?"],
        ["Hora", "What time would you like?", "¿a qué hora?"],
      ],
      [
        ["A las ocho", "Sorry, eight o'clock is full", "a las ocho está lleno"],
        ["Ofrece", "Is nine o'clock OK?", "¿te va bien a las nueve?"],
      ],
      [
        ["Nombre", "What's your name, please?", "¿tu nombre?"],
        ["Letra a letra", "Can you spell it, please?", "¿lo deletreas?"],
      ],
      [
        ["Repite", "So, a table for... at nine", "entonces, mesa para… a las nueve"],
        ["El nombre", "The name is...", "a nombre de…"],
      ],
    ],
  },
  "lesson-hosteleria-resolver-un-problema": {
    stance: [
      ["Tu objetivo", "Que David acabe contento y con la sopa caliente"],
      ["Puedes ofrecer", "Otra sopa en cinco minutos"],
      ["Evita", "Poner excusas"],
    ],
    notes: [
      [["Lo primero", "I'm very sorry about that", "lo siento mucho"]],
      [
        ["Qué harás", "I'll change it right now", "te la cambio ahora mismo"],
        ["Y añade", "I'll bring you a hot soup", "te traigo una caliente"],
      ],
      [["Cuánto tarda", "It takes five minutes", "tarda cinco minutos"]],
      [
        ["Al volver", "Here is your soup", "aquí tienes la sopa"],
        ["Pregunta", "Is everything OK now?", "¿está todo bien ahora?"],
      ],
    ],
  },
  "lesson-hosteleria-tomar-la-comanda": {
    stance: [
      ["Tu objetivo", "Apuntar bien los platos y repetir la comanda"],
      ["Puedes ofrecer", "Pollo: el pescado se ha acabado"],
    ],
    notes: [
      [
        ["Pregunta", "Are you ready to order?", "¿ya sabéis qué queréis?"],
        ["Y después", "And for the main course?", "¿y de segundo?"],
      ],
      [
        ["Si pide filete", "How would you like your steak?", "¿cómo quieres el filete?"],
        ["Opciones", "Rare, medium or well done?", "¿poco hecho, al punto o muy hecho?"],
      ],
      [
        ["No hay", "Sorry, we don't have fish today", "hoy no hay pescado"],
        ["Ofrece", "Would you like chicken?", "¿quieres pollo?"],
      ],
      [
        ["Repite", "So, one..., one... and one...", "entonces, un…, un… y un…"],
        ["Compruébalo", "Is that right?", "¿es correcto?"],
      ],
    ],
  },
  // ── Liderazgo ──
  "lesson-liderazgo-comunicar-un-cambio": {
    stance: [
      ["Tu objetivo", "Que Megan entienda el cambio y te cuente qué le preocupa"],
      ["Puedes ofrecer", "Dos días de formación y tu ayuda"],
      ["No sabes", "El horario de la formación: di que lo averiguas"],
    ],
    notes: [
      [
        ["Qué", "We will use a new system for customer service", "un sistema nuevo para los clientes"],
        ["Adiós a", "No more spreadsheets", "se acaban las hojas de cálculo"],
        ["Cuándo", "Starting in March", "a partir de marzo"],
      ],
      [
        ["El motivo", "Spreadsheets are slow, and we make mistakes", "son lentas y hay errores"],
        ["Lo bueno", "We can help customers faster", "atenderemos más rápido"],
      ],
      [
        ["Tu puesto", "Your role will stay the same", "tu puesto no cambia"],
        ["Y el equipo", "Nobody changes jobs", "nadie cambia de puesto"],
      ],
      [
        ["Pregunta", "What worries you most?", "¿qué es lo que más te preocupa?"],
        ["Entiéndela", "I understand. That's normal", "te entiendo, es normal"],
        ["Ayuda", "There will be two days of training", "habrá dos días de formación"],
      ],
      [
        ["Si no lo sabes", "I don't know yet, but I'll find out", "aún no lo sé, lo averiguo"],
        ["Cuándo", "I'll tell you this week", "te lo digo esta semana"],
      ],
    ],
  },
  "lesson-liderazgo-dar-feedback": {
    stance: [
      ["Tu objetivo", "Que los informes lleguen a tiempo sin que Chris se cierre"],
      ["No sabes", "Por qué llegan tarde: pregúntaselo"],
      ["Evita", "«Siempre», «nunca» y juzgarle como persona"],
    ],
    notes: [
      [
        ["Lo bueno", "Your reports are very good", "tus informes son muy buenos"],
        ["Pide permiso", "Can I give you some feedback?", "¿puedo comentarte algo?"],
      ],
      [
        ["El hecho", "The last three reports arrived one day late", "los tres últimos, un día tarde"],
      ],
      [
        ["El efecto", "The client had to wait", "el cliente tuvo que esperar"],
        ["«Solo un día»", "One day is important for the client", "para el cliente, un día importa"],
      ],
      [
        ["Pregunta", "What happened, from your point of view?", "¿qué pasó, según tú?"],
        ["Y escucha", "Thank you for telling me", "gracias por contármelo"],
      ],
      [
        ["Pregunta", "What can we do differently next time?", "¿qué cambiamos la próxima vez?"],
        ["Ciérralo", "So, from next week, we will...", "desde la semana que viene…"],
      ],
    ],
  },
  "lesson-liderazgo-decir-que-no-y-priorizar": {
    stance: [
      ["Defiendes", "El lanzamiento del viernes"],
      ["Puedes ofrecer", "Un resumen de una página el viernes y el informe después"],
      ["No aceptes", "Las dos cosas completas para el viernes"],
    ],
    notes: [
      [
        ["Reconoce", "I understand this is important", "entiendo que es importante"],
        ["Pregunta", "What do you need it for?", "¿para qué lo necesitas?"],
      ],
      [["Di que no", "Unfortunately, we can't do it by Friday", "no podemos para el viernes"]],
      [
        ["El motivo", "We launch a product on Friday", "el viernes lanzamos un producto"],
        ["Si lo hacéis", "The launch will be late", "el lanzamiento se retrasará"],
      ],
      [
        ["El viernes", "I can send you a one-page summary", "un resumen de una página"],
        ["Después", "The full report next Wednesday", "el informe completo, el miércoles"],
      ],
      [
        ["Confirma", "So, the summary on Friday, right?", "el resumen el viernes, ¿verdad?"],
        ["Y además", "And the full report next week", "y el completo, la semana que viene"],
      ],
    ],
  },
  "lesson-liderazgo-delegar-una-tarea": {
    stance: [
      ["Tu objetivo", "Cinco diapositivas para el jueves a mediodía"],
      ["Puedes ofrecer", "Aplazar otra tarea de Ben para darle tiempo"],
      ["No aceptes", "Un «lo intento» ni que lo entregue el viernes"],
    ],
    notes: [
      [
        ["Qué", "I need five slides", "cinco diapositivas"],
        ["Contenido", "The main results of the year", "los resultados del año"],
      ],
      [
        ["Para quién", "It's for a client", "es para un cliente"],
        ["Por qué", "On Friday, they decide if they stay with us", "el viernes decide si renueva"],
      ],
      [["Fecha", "By Thursday at noon", "para el jueves a mediodía"]],
      [
        ["Pregunta", "What are you working on now?", "¿en qué estás ahora?"],
        ["Y busca", "What can wait until next week?", "¿qué puede esperar?"],
      ],
      [
        ["Pregunta", "Can you tell me your plan?", "¿me cuentas tu plan?"],
        ["Si falla", "Sorry, it's Thursday at noon", "perdona, es el jueves a mediodía"],
      ],
    ],
  },
  "lesson-liderazgo-escucha-activa-y-motivacion": {
    stance: [
      ["Tu objetivo", "Saber qué le pasa a Olivia y acordar un cambio pequeño"],
      ["No sabes", "El motivo: no lo adivines, pregunta"],
      ["Evita", "Dar consejos antes de escuchar"],
    ],
    notes: [
      [
        ["Lo que ves", "I noticed you are quiet in our meetings", "hablas poco en las reuniones"],
        ["Antes", "You always had good ideas", "siempre tenías buenas ideas"],
      ],
      [
        ["Pregunta más", "Can you tell me a bit more?", "¿me cuentas un poco más?"],
        ["Y también", "How do you feel about your work?", "¿cómo te sientes con tu trabajo?"],
      ],
      [
        ["Empatía", "I understand. That's not easy", "te entiendo, no es fácil"],
        ["Y añade", "Thank you for telling me", "gracias por contármelo"],
      ],
      [
        ["Resume", "So, you feel that...", "entonces, sientes que…"],
        ["Compruébalo", "Is that right?", "¿es así?"],
      ],
      [
        ["Pregunta", "What would help you right now?", "¿qué te ayudaría ahora?"],
        ["Ciérralo", "Let's try that for two weeks", "probémoslo dos semanas"],
      ],
    ],
  },
  "lesson-liderazgo-mediar-en-un-conflicto": {
    stance: [
      ["Tu objetivo", "Una reunión de los tres antes de la feria"],
      ["Defiendes", "Escuchar a las dos partes: falta la versión de Tom"],
      ["Evita", "Dar la razón a nadie o decirle que se calme"],
    ],
    notes: [
      [
        ["Escucha", "Of course. Tell me", "claro, cuéntame"],
        ["Empatía", "I can see why you are upset", "entiendo que estés molesta"],
      ],
      [
        ["Los hechos", "What exactly happened?", "¿qué pasó exactamente?"],
        ["Cuándo", "When did it happen?", "¿cuándo pasó?"],
      ],
      [
        ["«¿A que sí?»", "I need to hear Tom's side too", "tengo que oír también a Tom"],
        ["Y añade", "I want to help you both", "quiero ayudaros a los dos"],
      ],
      [["Pregunta", "What do you need to work well with him?", "¿qué necesitas para trabajar bien?"]],
      [
        ["Propón", "Let's meet tomorrow, the three of us", "nos vemos mañana los tres"],
        ["El motivo", "We need a good team for the trade fair", "la feria es la semana que viene"],
      ],
    ],
  },
  "lesson-liderazgo-preguntas-de-coaching": {
    stance: [
      ["Tu objetivo", "Que Daniel elija qué hacer y cuándo empieza"],
      ["No aceptes", "Darle tú la solución, aunque te la pida"],
    ],
    notes: [
      [
        ["Sabes", "Five people of twenty have signed up", "5 apuntados de 20"],
        ["Pregunta", "What do you want to achieve?", "¿qué quieres conseguir?"],
      ],
      [["Pregunta", "What have you tried so far?", "¿qué has probado ya?"]],
      [
        ["Pregunta", "What options do you have?", "¿qué opciones tienes?"],
        ["Otra vez", "What else could you do?", "¿qué más podrías hacer?"],
      ],
      [
        ["«Dímelo tú»", "You know these clients better than me", "los conoces mejor que yo"],
        ["Y vuelve", "What do you think?", "¿tú qué piensas?"],
      ],
      [
        ["Que elija", "Which option do you prefer?", "¿qué opción prefieres?"],
        ["Y empiece", "What will you do first, and when?", "¿qué harás primero y cuándo?"],
      ],
    ],
  },
  "lesson-liderazgo-presentarte-a-tu-equipo": {
    stance: [
      ["Tu objetivo", "Conocer a Emma y saber qué necesita de ti"],
      ["Puedes usar", "Tu experiencia real o el ejemplo"],
      ["Evita", "Hablar solo de ti o prometer grandes cambios"],
    ],
    notes: [
      [
        ["Tu puesto", "I'm the new lead of the design team", "llevo el equipo de diseño"],
        ["Empieza así", "Before this, I worked...", "antes trabajé…"],
        ["Si no tienes ejemplo", "I was a designer for six years", "seis años en diseño"],
      ],
      [
        ["Su trabajo", "What are you working on at the moment?", "¿en qué trabajas ahora?"],
        ["Sus gustos", "What do you like most about your job?", "¿qué te gusta más?"],
        ["Reacciona", "That sounds interesting!", "¡qué interesante!"],
      ],
      [["Pregunta", "What do you need from me?", "¿qué necesitas de mí?"]],
      [
        ["¿Cambios?", "No. First, I want to listen and learn", "primero quiero escuchar"],
        ["Y añade", "If something changes, we'll talk first", "si algo cambia, lo hablamos antes"],
      ],
      [["Propón", "Let's talk again next Tuesday at ten", "hablamos el martes a las diez"]],
    ],
  },
  // ── Reuniones ──
  "lesson-reuniones-abrir-una-reunion": {
    stance: [
      ["Tu objetivo", "Que Alice sepa qué se decide, en qué orden y hasta cuándo"],
      ["Defiendes", "Acabar puntual: tenéis media hora"],
    ],
    notes: [
      [
        ["Saluda", "Hi Alice! No problem", "¡hola! No pasa nada"],
        ["Charla", "How was your weekend?", "¿qué tal el fin de semana?"],
      ],
      [["Para empezar", "Shall we get started?", "¿empezamos?"]],
      [
        ["Decidir", "Choose a supplier for the website", "elegir proveedor para la web"],
        ["Y también", "Set a launch date", "poner fecha de lanzamiento"],
      ],
      [
        ["Punto 1", "First, the supplier", "primero, el proveedor"],
        ["Punto 2", "Then, the launch date", "después, la fecha"],
        ["Tiempo", "We have half an hour", "tenemos media hora"],
        ["Si tiene prisa", "Yes, we will finish on time", "sí, acabaremos puntuales"],
      ],
      [
        ["Pregunta", "Would you like to add anything?", "¿quieres añadir algo?"],
        ["Acéptalo", "Good idea. Let's add that", "buena idea, lo añadimos"],
      ],
    ],
  },
  "lesson-reuniones-cerrar-con-tareas": {
    stance: [
      ["Tu objetivo", "Acabar con dos tareas, cada una con nombre y fecha"],
      ["Puedes ofrecer", "Llamar tú a la imprenta"],
      ["No aceptes", "Un «ya lo vemos» sin responsable"],
    ],
    notes: [
      [["Decidido", "We open on the first of June", "abrimos el uno de junio"]],
      [
        ["Tarea 1", "I can call the print shop", "yo llamo a la imprenta"],
        ["Tarea 2", "Can you send the invitations?", "¿envías tú las invitaciones?"],
      ],
      [
        ["Imprenta", "I'll call them tomorrow", "llamo mañana"],
        ["Invitaciones", "Can you do it by Friday?", "¿puedes antes del viernes?"],
        ["Si no puede", "What day is possible for you?", "¿qué día puedes?"],
      ],
      [
        ["Pregunta", "Is there anything else?", "¿hay algo más?"],
        ["Resuélvelo", "OK, I can do that", "vale, me encargo yo"],
      ],
      [
        ["Gracias", "Thanks for your time", "gracias por tu tiempo"],
        ["Después", "I'll send you a short summary today", "hoy te envío un resumen"],
      ],
    ],
  },
  "lesson-reuniones-contar-como-va-tu-trabajo": {
    stance: [
      ["Tu objetivo", "Que Sarah sepa cómo va la web y te ayude con las fotos"],
      ["Puedes ofrecer", "Una fecha nueva: el miércoles 22"],
      ["Evita", "Echarle la culpa a Mark"],
    ],
    notes: [
      [
        ["Terminado", "The first version of the website", "la primera versión de la web"],
        ["Ahora", "I'm working on the contact page", "hago la página de contacto"],
      ],
      [
        ["Retraso", "We are two days late", "vamos con dos días de retraso"],
        ["La causa", "I'm still waiting for the photos", "aún espero las fotos"],
      ],
      [
        ["El hecho", "The photos come from marketing", "las fotos son de marketing"],
        ["Dilo así", "Mark hasn't sent them yet", "Mark aún no las ha enviado"],
      ],
      [["Pide", "Could you talk to Mark today?", "¿puedes hablar hoy con Mark?"]],
      [
        ["Fecha prevista", "Monday the twentieth", "el lunes 20"],
        ["Fecha nueva", "Wednesday the twenty-second", "el miércoles 22"],
        ["Después", "I'll add the photos and check everything", "pongo las fotos y lo reviso"],
      ],
    ],
  },
  "lesson-reuniones-dar-tu-opinion": {
    stance: [
      ["Defiendes", "Hacer el evento online"],
      ["Puedes ofrecer", "Una mezcla: un acto pequeño en Londres y también online"],
      ["Evita", "Un «no» seco o «te equivocas»"],
    ],
    notes: [
      [["Tu opinión", "In my opinion, an online event is better", "mejor un evento online"]],
      [
        ["Razón 1", "It costs half the price", "cuesta la mitad"],
        ["Razón 2", "Customers from all over Europe can join", "pueden venir de toda Europa"],
      ],
      [
        ["Lo bueno", "A hotel in London sounds beautiful", "un hotel en Londres suena muy bien"],
        ["Y además", "It's nice to meet in person", "está bien verse en persona"],
      ],
      [
        ["Con tacto", "That's a good point, but I see it differently", "yo lo veo de otra forma"],
        ["«No se habla»", "We can make small groups online", "podemos hacer grupos pequeños"],
      ],
      [
        ["Propón", "A small event in London, and online too", "pequeño en Londres y también online"],
        ["Pregunta", "What do you think?", "¿qué te parece?"],
      ],
    ],
  },
  "lesson-reuniones-interrumpir-con-educacion": {
    stance: [
      ["Tu objetivo", "Corregir el presupuesto y saber cuándo empieza la campaña"],
      ["Defiendes", "Son 8.000 €, no 10.000 €, desde el lunes"],
      ["Evita", "Esperar a que acabe: no va a parar solo"],
    ],
    notes: [
      [["Interrumpe", "Sorry to interrupt, but can I say something?", "perdona, ¿puedo decir algo?"]],
      [["Al grano", "It's about the budget", "es sobre el presupuesto"]],
      [
        ["El dato", "It's now eight thousand euros", "ahora son 8.000 euros"],
        ["Desde cuándo", "It changed on Monday", "cambió el lunes"],
        ["Sin culpar", "Maybe you didn't get the message", "quizá no te llegó el aviso"],
      ],
      [["Pregunta", "When does the campaign start?", "¿cuándo empieza la campaña?"]],
      [["Devuélvele el turno", "Thank you. Please go on", "gracias, sigue, por favor"]],
    ],
  },
  "lesson-reuniones-moderar-una-reunion": {
    stance: [
      ["Tu objetivo", "Salir con un curso y una fecha en diez minutos"],
      ["No sabes", "Qué prefiere Nancy: pregúntaselo"],
      ["Evita", "Cortarla de malas maneras"],
    ],
    notes: [
      [
        ["Con tacto", "That's interesting. Can we talk about it later?", "¿lo hablamos luego?"],
        ["Y vuelve", "Let's go back to the training plan", "volvamos al plan de formación"],
      ],
      [["Otra vez", "Good point, but first, the plan", "sí, pero primero el plan"]],
      [["El tiempo", "We only have ten minutes", "solo tenemos diez minutos"]],
      [
        ["El curso", "Excel or first aid? What do you prefer?", "¿Excel o primeros auxilios?"],
        ["La fecha", "The fifth or the twelfth of May?", "¿el 5 o el 12 de mayo?"],
      ],
      [
        ["Ciérralo", "So, we'll do the... course on the...", "haremos el curso de… el día…"],
        ["Compruébalo", "Do we agree?", "¿de acuerdo?"],
      ],
    ],
  },
  "lesson-reuniones-pedir-que-repitan": {
    stance: [
      ["Tu objetivo", "Cifras y fechas exactas para pasárselas hoy a tu equipo"],
      ["No sabes", "Cuántas sillas llegan, qué días ni a qué hora"],
      ["Evita", "Decir que sí sin haberlo entendido"],
    ],
    notes: [
      [
        ["Pide", "Sorry, I didn't catch that", "perdona, no lo he entendido"],
        ["Y añade", "Could you say that again, please?", "¿puedes repetirlo?"],
      ],
      [
        ["Cuántas", "How many chairs come first?", "¿cuántas sillas llegan primero?"],
        ["Qué día", "What date is that, exactly?", "¿qué día exactamente?"],
        ["Las demás", "And the others? How many, and when?", "¿y las otras?"],
      ],
      [["Pregunta", "What do you mean by 'flexible'?", "¿qué quieres decir con «flexible»?"]],
      [
        ["Empieza así", "So, if I understand correctly...", "si lo entiendo bien…"],
        ["Primera", "... chairs arrive on...", "… sillas llegan el…"],
        ["Segunda", "And ... more arrive on...", "y … más llegan el…"],
      ],
      [["Pide", "Could you send me that in an email?", "¿me lo envías por correo?"]],
    ],
  },
  "lesson-reuniones-tomar-una-decision": {
    stance: [
      ["Defiendes", "El parque empresarial: más barato y con aparcamiento"],
      ["Puedes ofrecer", "Teletrabajo algunos días o un autobús de empresa"],
      ["No aceptes", "Acabar sin haber decidido"],
    ],
    notes: [
      [
        ["Centro", "3,000 euros a month", "3.000 euros al mes"],
        ["Dónde", "Five minutes from the metro", "a cinco minutos del metro"],
        ["Parque", "2,000 euros a month, with parking", "2.000 euros, con aparcamiento"],
        ["Dónde", "Forty minutes by bus", "a cuarenta minutos en autobús"],
      ],
      [
        ["A favor", "The business park saves 1,000 euros a month", "ahorra 1.000 euros al mes"],
        ["En contra", "But it's far from the centre", "pero está lejos"],
      ],
      [["Pregunta", "What worries you about the business park?", "¿qué te preocupa del parque?"]],
      [
        ["Idea 1", "People could work from home some days", "teletrabajo algunos días"],
        ["Idea 2", "We could pay for a company bus", "un autobús de empresa"],
      ],
      [
        ["Pregunta", "Are we both happy with that?", "¿estamos los dos de acuerdo?"],
        ["Dilo", "So, we choose...", "entonces, elegimos…"],
      ],
    ],
  },
};
