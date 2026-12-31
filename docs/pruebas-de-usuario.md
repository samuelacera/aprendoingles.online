# Pruebas de usuario

Cuestionario en `/tu-opinion`: se pasa por enlace, no sale en el menú ni en Google y no pide cuenta.

- Preguntas: `src/lib/user-test.ts`. Se cambian solo ahí; formulario, API y correo las leen de esa lista.
- Cada respuesta se guarda en `user_feedback` (migración 009) y llega por correo a `COURSE_REQUESTS_EMAIL`. Solo da error si fallan las dos vías.
- Leerlas: `node --env-file=.env.local scripts/opiniones.mjs` (`--preguntas` las agrupa por pregunta).
- La política de privacidad promete borrarlas al año.
