# Experiencias (juegos hablados)

Historias que se juegan hablando inglés, fuera de los cursos: `/experiencias`. La primera es «The Last Toast» (B1): un crimen, cuatro sospechosos que se interrogan por voz y una acusación.

> **Este repo es público: aquí nunca se escribe quién es el culpable**, ni en el código, ni en los documentos, ni en los commits. El guion secreto vive en la tabla `experiences` de Supabase y su fuente, en la carpeta privada del área técnica.

## Cómo se juega
1. **El caso**: ilustración con narración, tres datos y la cronología.
2. **Cuatro interrogatorios** de 4 minutos como máximo, en el orden que se quiera y una sola vez cada uno. Con ideas de preguntas en pantalla, si se quieren.
3. **La libreta** se llena sola con lo que sueltan.
4. **La acusación**: quién, por qué y qué le delata. Una por partida. De 0 a 3 estrellas.
5. **El desenlace** narrado, cómo encajaba todo y un informe de inglés.

## Dónde está cada cosa
| Qué | Dónde |
|---|---|
| Lo público de cada juego (textos, sospechosos, cronología, SEO) | `src/lib/experiences/<slug>.ts` |
| Reglas: quién puede jugar, pistas, acusación | `src/lib/experiences/server.ts` |
| Pistas que se oyen, ideas de preguntas e informe (Claude) | `src/lib/experiences/ai.ts` |
| API | `src/app/api/v1/experiences/` |
| Pantallas | `src/components/experiences/` (`GameRoom` es la sala) |
| Páginas | `/experiencias`, `/experiencias/<slug>` (pública) y `/experiencias/<slug>/jugar` (con cuenta, sin indexar) |
| Imágenes y narración inicial | `public/experiencias/<slug>/` |
| Audios del desenlace | bucket privado `experiences` de Supabase: se firman al cerrar el caso |
| Tablas | migración `010_experiencias.sql` |

## Reglas
- **Una partida gratis por cuenta y juego**, con un tope diario para toda la web (`GIFTS_PER_DAY`). Sus llamadas no gastan ni las llamadas de prueba ni los minutos del plan. Repetir gasta minutos del plan.
- El navegador solo recibe una pista cuando ya ha salido en la conversación, y la solución cuando ya se ha acusado.
- Al colgar, la transcripción completa de ElevenLabs es la que decide las pistas. Una conversación cortada muy pronto no cuenta y se puede repetir.
- Cada sospechoso es un agente propio de ElevenLabs, con enlace firmado, 4 minutos como máximo y tope diario.

## Añadir un juego
1. Escribe el guion en la carpeta privada, con sus pistas y su solución, y pruébalo con interrogatorios simulados.
2. Crea los agentes, sube el guion y los audios con el script de esa carpeta.
3. Crea `src/lib/experiences/<slug>.ts` con la parte pública y añádelo a `index.ts`: la sección, su página y el sitemap salen solos.
