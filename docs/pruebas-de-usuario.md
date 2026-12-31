# Pruebas de usuario

Cuestionario en `/tu-opinion`: se pasa por enlace, no sale en el menú ni en Google y no pide cuenta.

- Preguntas: `src/lib/user-test.ts`. Se cambian solo ahí; formulario, API y correo las leen de esa lista.
- Cada respuesta llega por correo a `COURSE_REQUESTS_EMAIL` y no se guarda en ningún otro sitio. Si el correo falla, el formulario avisa y conserva lo escrito.
- La política de privacidad promete borrarlas al año: hay que borrar esos correos.
