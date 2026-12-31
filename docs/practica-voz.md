# Práctica por voz (roleplay de 5 minutos)

Cada lección puede llevar una llamada de 5 minutos como máximo con un personaje. El alumno practica en inglés lo que acaba de aprender (una venta, una negociación, un pitch…) y al colgar recibe una nota doble: de **inglés** y de **la habilidad**.

## Cómo funciona
```
Lección (Sanity: lesson.practice)
  └─ última parada del camino, en tres pasos: misión, frases y hablar (components/lms/VoicePractice.tsx)
       1. POST /api/v1/practice/sessions        plan con minutos o llamada de prueba + 10 llamadas/24 h → enlace firmado + variables
       2. SDK @elevenlabs/react (1.18.0) → agente «aprendoingles · Roleplay de lección»
       3. POST /api/v1/practice/sessions/:id/complete   (sondeo cada 3 s)
            ElevenLabs cierra la transcripción → Claude (claude-opus-5-5) corrige
            → practice_sessions (Supabase) + activity_log 'practice_call' (Fundae)
```
- **Un solo agente** para todas las lecciones: `agent_0901m6hbtmtaf24ata7h2g23jmh9`. La web le pasa el personaje con variables dinámicas (`persona`, `scenario`, `learner_goal`, `behaviour`, `learner_name`, `english_level`, `session_id`) y le cambia la voz y el saludo (overrides). LLM: `gemini-3.5-flash` (con `claude-haiku-5-5` fallaba cada turno y saltaba al de reserva). 5 min como máximo, enlace firmado obligatorio, 100 llamadas al día y 5 a la vez.
- **El escenario lo lee el servidor desde Sanity**, nunca el cliente. La corrección solo acepta una conversación de nuestro agente que lleve el `session_id` de la sesión.
- **Coste**: 0,111 € por minuto de voz y 0,08 € por corrección (medido). Una llamada de 5 minutos sale por unos 0,64 €. Detalle en `modelo-negocio.md`.
- **Empresas**: cada sesión copia la `organization_id` del alumno (`organization_members`). El panel de empresa leerá `practice_sessions` filtrando por organización (índice `practice_sessions_org_idx`).

## Modo guiado y audio de las expresiones (05-11-2026)
- **Modo guiado**: antes de llamar se elige «Guiada» o «Libre» (la primera llamada viene en guiada). En guiada, cada vez que habla el personaje la web pide `POST /api/v1/practice/sessions/:id/hint` y enseña 3 ideas de qué decir (inglés + pista en español) y las expresiones que aún no se han usado. Las genera `claude-haiku-5-5` (`lib/practice-hints.ts`), en unos 2,5 s, mientras el personaje aún habla. Tope: 40 rondas por llamada.
- La sesión guarda `guided` y `hints_used` (migración `005_practice_guided.sql`; el código funciona también antes de ejecutarla). La nota guarda `feedback.guided` y Claude lo tiene en cuenta al corregir. El historial marca las llamadas guiadas.
- **Escuchar**: botón ▶ (y 🐢, al 70 %) en el vocabulario, los ejemplos, las frases clave y las expresiones de la misión (`components/lms/SpeakButton.tsx`). `GET /api/v1/audio/:curso/:lección/:hash` genera el audio con ElevenLabs (voz «Eryn», `eleven_v4_turbo`) solo si el texto está en esa lección, y lo cachea un año en la CDN: cada frase se paga una vez.
- Al alumno no se le enseña ningún coste en euros, solo minutos (30-12-2026).

## Cómo se crea un escenario nuevo
1. Añade un objeto a `scripts/practice-scenarios.mjs` (`lessonId` de Sanity y `practice`) y súbelo con `node --env-file=.env.local scripts/seed-practice.mjs <clave>`. Con `--check` solo se valida. También se puede editar a mano en `/studio` → lección → pestaña «Práctica por voz», pero entonces el archivo deja de ser la fuente: mejor el archivo.
2. Campos que **ve el alumno** (en español; en los cursos en inglés, en inglés: `cursos-en-ingles.md`): título, situación, misión, expresiones a usar (en inglés, sacadas de las frases clave de la lección), nombre y cargo del personaje.
3. Campos **para el agente** (en inglés): personaje, situación, objetivo del alumno y cómo reacciona. En «cómo reacciona» van siempre:
   - dos objeciones fijas, en orden;
   - qué le hace abrirse (y que se abra poco a poco, un dato por buena pregunta);
   - las condiciones exactas para decir que sí;
   - cuándo cuelga.
4. **Criterios de la habilidad** (en inglés, de 4 a 6): el método de la lección convertido en comprobaciones. Son los que usa el corrector.
5. **Imagen de la escena**: ilustración 16:9 sin texto, mismo estilo que las demás (prompt base: «Wide 16:9 editorial illustration, warm semi-realistic painterly style with soft grain and golden-hour lighting, no text… Split scene with a thin golden diagonal divider, linked by a dotted golden sound-wave line… Left side: the learner in a bright co-working space in Spain… Right side: the character in their office… Palette: deep navy, warm amber and gold accents, off-white»). Se genera con ElevenLabs (gpt-image-2.5, unos 3 céntimos), se guarda como `scripts/practice-images/<clave>.jpg` y su texto alternativo va en `imageAlts` de `practice-scenarios.mjs`. El script de subida la sube sola.
6. La voz: un `voice_id` que ya esté en la cuenta de ElevenLabs (prediseñadas o añadidas) y que encaje con el personaje (acento y edad).
7. `key` estable (p. ej. `cold-call-logistics`): agrupa el histórico de notas. No se cambia nunca.
8. Pruébalo con una simulación de ElevenLabs (un alumno bueno y otro flojo: ver «Pruebas») y, después, de viva voz.

## Escenarios (03-11-2026)
| Clave | Curso · lección | Personaje | Habilidad |
|---|---|---|---|
| `cold-call-logistics` | Ventas · Cómo estructurar un cold call | Mike Carter, VP Operations (EE. UU.) | Llamada en frío hasta cerrar reunión |
| `gatekeeper-saas-cfo` | Ventas · Superar gatekeepers | Emily Ross, asistente de la CFO (EE. UU.) | Pasar el filtro |
| `discovery-hr-platform` | Ventas · Preguntas de discovery (SPIN y BANT) | Dan Reyes, HR Director (EE. UU.) | Discovery y cualificación |
| `price-objection-procurement` | Ventas · Objeciones de precio | Rachel Brooks, Procurement (EE. UU.) | Negociar sin regalar descuentos |
| `consulting-cfo-challenge` | Consultoría · Manejar el challenge del cliente | Graham Whitfield, CFO (Reino Unido) | Defender una recomendación |
| `consulting-kickoff-scope-creep` | Consultoría · Kickoff y scoping | Sophie Bennett, COO (Reino Unido) | Poner límites al alcance |
| `seo-audit-cmo` | SEO · Presentar una auditoría | Lauren Mitchell, CMO (EE. UU.) | Explicar sin jerga y priorizar |

Ideas para los siguientes: elevator pitch a un inversor (cuando haya lecciones en «Inglés para emprendedores»), entrevista de trabajo, queja de un cliente, small talk en un evento, presentar resultados al jefe y daily con un equipo de fuera.

## Escenas cara a cara y piloto de enfermería (25-12-2026)
- `practice.inPerson: true` marca una escena que no es por teléfono: la web, las ideas del modo guiado y el corrector dicen «conversación» en vez de «llamada». El agente de ElevenLabs es el mismo; que no es una llamada se le dice en `scenario`.
- Piloto «Inglés para enfermería · Irlanda»: 4 lecciones con su práctica (`nursing-ie-admission`, `nursing-ie-pain`, `nursing-ie-discharge-meds`, `nursing-ie-handover`). Lección y escenario van juntos en `scripts/enfermeria-irlanda.mjs`, con sus fuentes, y se suben con `scripts/seed-lecciones.mjs enfermeria-irlanda` (`--check` valida; sin opciones sube sin publicar; `--publicar` los hace visibles).
- Falta que lo revise una enfermera o un enfermero.
- **«Inglés para liderazgo» (B1, 26-12-2026)**: 8 lecciones con su práctica (`leadership-*`) en `scripts/liderazgo-b1.mjs`; se suben con `scripts/seed-lecciones.mjs liderazgo-b1`. Los personajes hablan en B1: frases de 20 palabras como máximo y un solo contratiempo.
- **Hostelería (A2), reuniones (B1) y entrevistas de trabajo (B1), 26-12-2026**: 8 lecciones por curso, cada una con su práctica (`hospitality-*`, `meetings-*`, `interview-*`), en `scripts/hosteleria-a2.mjs`, `scripts/reuniones-b1.mjs` y `scripts/entrevistas-b1.mjs`. En A2 el personaje dice una frase de 10 palabras como máximo por turno, trae un solo problema sencillo y se despide a los tres minutos; la traducción de cada ejemplo va al final de la definición.
- **Ciberseguridad (A2, B1 y B2, 27-12-2026)**: tres cursos de 8 lecciones, uno por nivel desde el 31-12-2026 (`cyber-a2-*`, `cyber-b1-*`, `cyber-b2-*`), en `scripts/ciberseguridad-{a2,b1,b2}.mjs`. La primera lección de cada curso es gratuita. En B2 el personaje pone dos objeciones y sus turnos llegan a 40 palabras.
- Las páginas de curso son estáticas: después de subir lecciones hay que volver a desplegar.

## Escenarios de cursos privados
Los escenarios de un curso privado no van en `scripts/practice-scenarios.mjs` (este repo es público): viven con el contenido del curso, fuera del repo. Ver `docs/cursos-privados.md`.

## Pruebas
Simulaciones en ElevenLabs (pestaña Tests del agente): un alumno simulado por Claude habla con el personaje y otro modelo comprueba las condiciones (no sale del personaje, no corrige, objeciones, no regala la misión…). Hay tres: `aprendoingles · cold call · alumno bueno`, `· alumno flojo` y `· precio · descuento regalado`. Para un escenario nuevo, copia una y cambia las variables.

## Resultado por pasos (25-12-2026)

Una alumna contó que una conversación que había ido más o menos bien terminaba con una nota baja y desmoralizaba. En las prácticas guardadas nadie pasaba de 62/100, ni con la misión conseguida. Desde entonces:

- La pantalla enseña los pasos del método (`feedback.steps`: `done`, `almost`, `pending`), uno por criterio, con lo que faltó y una frase para la próxima. La nota 0-100 se sigue calculando y guardando igual en `overall_score`, pero no se muestra; los apartados sobre 10 van en un desplegable.
- `feedback.level_note` mide el inglés contra el nivel del alumno, no contra un nativo. `feedback.must_fix` señala lo que sería peligroso en el trabajo real: no se suaviza.
- `CLOSING_NUDGE` (en `sessions/route.ts`) hace que el personaje dé una oportunidad de seguir antes de despedirse si falta algo, sin decir qué.
- Las sesiones anteriores no tienen `steps`: la pantalla funciona sin ellos.

## Chuleta de cada paso y posición (29-12-2026)
El alumno no trabaja en la empresa del escenario: si un paso dice «repasa el alcance», tiene que ver el alcance. Antes esos datos solo los tenía el personaje (`scenario`).

- `practice.notes`: una ficha por paso, en el mismo orden que `steps`, con datos (`label` en español, `en` lo que hay que decir, `es` el significado). El paso activo se abre solo; los demás, al tocarlos. Se ve también en modo libre y antes de llamar.
- `practice.stance`: la posición del alumno (qué defiende, qué puede ofrecer, qué no acepta), de 2 a 3.
- Los usan las ideas del modo guiado y el corrector (`learnerSheet` en `lib/practice.ts`). Al personaje no se le pasan.
- Pantalla de la llamada: `CallScreen.tsx` (dos columnas en ordenador, sin el índice del curso), `CallSteps.tsx` y `CallStance.tsx`. Si una práctica no tiene chuleta, enseña la situación (`brief`) encima de los pasos.

**Cómo se escribe**: en `scripts/practice-sheets.data.mjs`, y se sube con `node --env-file=.env.local scripts/practice-sheets.mjs [lessonId] [--publicar]`. Reglas:
1. Todo dato tiene que casar con `scenario` y `brief`: no se inventan cifras que el personaje pueda contradecir.
2. **Nunca se destripa lo que hay que averiguar hablando** (hasta cuánto sube la oferta, qué le duele al cliente): en esos pasos, la ficha dice qué preguntar.
3. Máximo 4 datos por paso y 12 palabras por dato, al nivel del curso.
4. Si se vuelve a sembrar un curso o un escenario, se sobrescribe `practice`: ejecutar después `practice-steps.mjs` y `practice-sheets.mjs`.
5. En las entrevistas el alumno habla de su experiencia: la ficha da el arranque de la frase y un ejemplo rotulado («Si no tienes ejemplo»).

Las 67 prácticas tienen chuleta desde el 30-12-2026. Una práctica nueva necesita la suya.

## Resumen en su propia página (29-12-2026)
- Al colgar, `VoicePractice` lleva a `/practica/<id de la sesión>`: primero espera la corrección (`PracticeGrading.tsx`, sondea `complete`) y después enseña el resumen (`PracticeReport.tsx`), que incluye la conversación entera.
- Solo la abre su dueño (`lib/practice-session.ts`); sin sesión pide entrar. No se indexa.
- **Orden del resumen (31-12-2026)**: de lo visual a lo descriptivo, como «Tu inglés». Medalla con un trozo por paso y tres datos, los pasos como camino (`PracticeSteps.tsx`), la próxima meta, la escalera de niveles con las seis notas y, al final, correcciones en bocadillos, aciertos y expresiones. Las citas «…» salen marcadas. Hay un solo botón principal: seguir si la misión está conseguida y la lección, hecha; si no, repetir.
- El histórico de la lección enlaza a cada resumen. «Repetir» vuelve a la lección con `?practica=1`, que abre la llamada.

## «Tu inglés»: cómo habla el alumno en todas sus prácticas (30-12-2026)
`/mi-cuenta/ingles` (tarjeta en Mi cuenta y enlace en cada resumen). Aparece con 3 prácticas de 40 palabras o más.

- **Orden de la página**: de lo visual a lo descriptivo. Primero la escalera de niveles (`LevelSteps`), las cuatro notas con su gráfico y las cifras; después el titular, las ideas y el texto. Dibujos: `SketchIcon` y `SectorSketch`.
- **Los números** (nivel, evolución) se calculan en cada visita desde `practice_sessions` (`lib/speaking-report.ts`). Nivel: media de las 6 últimas; las guiadas cuentan la mitad.
- **Las palabras** (retrato, errores que se repiten, ideas) las escribe Claude leyendo las 12 últimas (`lib/speaking-analysis.ts`) y se guardan en `speaking_profiles` (migración 008). Se renuevan cada 3 prácticas o si cambia el nivel, al visitar la página: `POST /api/v1/practice/profile`, unos 45 s, unos 21.000 tokens de entrada y 4.600 de salida.
- Toda cita se comprueba contra la transcripción: la que no es literal no se enseña. Un error solo cuenta como repetido si aparece en dos prácticas distintas.
- Las prácticas recomendadas salen de las que el alumno puede abrir y no superan su nivel (`course-levels.ts`).
- No se habla de pronunciación: solo se lee el texto.

## Juegos por voz
Las partidas de `/experiencias` usan las mismas piezas (enlace firmado, `practice_sessions`, minutos), con sus propias reglas: ver `experiencias.md`.
