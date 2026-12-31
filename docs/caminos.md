# Caminos: cómo se ven los cursos y las lecciones

Desde el 30-12-2026 todos los cursos con lecciones son un camino de paradas, y cada lección es otro camino por dentro.

## Un curso, un nivel (31-12-2026)
- Un curso tiene **un solo nivel** y su propio camino. Nunca se mezclan niveles por bloques.
- El nivel más bajo se queda con la URL corta; los demás llevan el nivel al final: `ingles-para-ciberseguridad`, `…-b1`, `…-b2`. El H1 y el título acaban en «, nivel B1».
- Los niveles de una misma materia se declaran en `FAMILIES` (`src/lib/course-levels.ts`). De ahí salen el selector «Elige tu nivel» de la ficha, el salto al nivel siguiente al terminar y el curso que da el test de nivel (`levelFor`).
- Las lecciones que cambiaron de curso redirigen desde `next.config.ts`. La separación se hizo con `scripts/separar-niveles.mjs`, y el progreso guardado se mueve con `supabase/migrations/009_un_curso_un_nivel.sql`.

## La pantalla de una lección
- A la izquierda, el camino; a la derecha, **solo la parada actual**, con su botón siempre abajo. En ordenador cabe sin hacer scroll. En móvil el camino se abre con «Tu camino».
- Un único hilo: ficha → «Empezar» → situación → paradas → llamada → fin → lección siguiente. Al volver se entra en la primera parada pendiente.
- La llamada va en tres pasos: misión, frases y hablar. Mientras se habla, el camino desaparece.

## Piezas
| Archivo | Qué hace |
|---|---|
| `src/components/lms/PathTrack.tsx` | El dibujo: paradas redondas y línea que se vuelve dorada. Lo comparten curso y lección |
| `src/components/lms/CoursePath.tsx` | El curso: la ficha y el final del curso. `CourseStart.tsx` es la entrada (nivel y «Empezar») y `BottomBar.tsx`, la barra de móvil |
| `src/components/lms/LessonPath.tsx` | La pantalla de una lección: camino, parada actual, inicio y fin |
| `src/components/lms/LessonStop.tsx` | Una parada: vídeo, palabras, frases, email o ejercicio |
| `src/components/lms/StopLayout.tsx` | El hueco común de cada parada: título, contenido y botón de abajo |
| `src/components/lms/LessonSheet.tsx` | La chuleta: todo el vocabulario y las frases, siempre en el HTML (SEO) |
| `src/lib/lesson-path.ts` | Saca las paradas de la lección de Sanity |
| `src/lib/lesson-scripts.ts` | Lo propio de una lección: caras de los vídeos, prácticas de su historia, final |
| `src/lib/course-path.ts` | Nombre corto e icono de cada lección, y dibujo y frase de cada tramo |

## Una lección nueva
No hay que hacer nada: las paradas salen de sus vídeos, vocabulario (dos grupos si pasa de 5), frases, ejercicio y llamada, alternando ver y practicar.
Conviene añadir su nombre corto (30 caracteres como mucho) y su icono en `course-path.ts`. Sin ellos sale el título completo y un libro.

## Un curso nuevo
Una entrada en `PATHS` (`course-path.ts`): `stops` por slug y `sections` en el mismo orden que los tramos de Sanity, con un dibujo de `ART`. Los iconos están en `SketchIcon.tsx`.
Los nombres y las frases van en el idioma del curso: `cursos-en-ingles.md`.
**Un curso privado no se añade nunca aquí**: el repo es público. Funciona igual, sin dibujos.

## Qué se guarda
- Paradas hechas: en el navegador (`lib/chapterProgress.ts`). `?cap=<clave>` abre una parada (`inicio`, `chuleta` y `fin` también valen) y `?practica=1` lleva a la llamada.
- Lección hecha: en la cuenta, al terminar el ejercicio o hablar un minuto en la llamada. La nota son los aciertos a la primera.
