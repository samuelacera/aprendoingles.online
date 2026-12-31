# Caminos: cómo se ven los cursos y las lecciones

Desde el 30-12-2026 todos los cursos con lecciones son un camino de paradas, y cada lección es otro camino por dentro.

## Piezas
| Archivo | Qué hace |
|---|---|
| `src/components/lms/PathTrack.tsx` | El dibujo: paradas redondas y línea que se vuelve dorada. Lo comparten curso y lección |
| `src/components/lms/CoursePath.tsx` | El curso: ficha (`CoursePath`) y pestaña «El curso entero» de la lección (`CourseStretches`) |
| `src/components/lms/LessonPath.tsx` | La página de una lección |
| `src/components/lms/LessonStopDialog.tsx` | Una parada a pantalla completa: vídeo, palabras, frases, email o ejercicio |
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
- Paradas hechas: en el navegador (`lib/chapterProgress.ts`). `?cap=<clave>` abre una parada y `?practica=1` lleva a la llamada.
- Lección hecha: en la cuenta, al terminar el ejercicio o hablar un minuto en la llamada. La nota son los aciertos a la primera.
