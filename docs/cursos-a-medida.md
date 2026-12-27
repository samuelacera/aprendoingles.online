# Cursos a medida y niveles

**Estado (25-12-2026): apagado y sin publicar.** Cualquier curso sin lecciones se puede pedir por 49 €; ninguno se anuncia como «Próximamente». La tarjeta se retiene al pedirlo y se cobra al entregarlo, en 48 horas que no cuentan sábados ni domingos (los festivos no se descuentan). Stripe mantiene la retención 7 días.

## Solicitud sin pago (27-12-2026)
Mientras los pagos no sean reales, el formulario no cobra ni pide cuenta: la solicitud llega por email al equipo (Resend) y se responde directamente al alumno. No se guarda en la base de datos; el email es la única copia, y si no sale, el alumno ve un error.
- Se enciende con `RESEND_API_KEY` y `COURSE_REQUESTS_EMAIL` en Vercel, y un despliegue nuevo (las fichas son estáticas). Sin ellas, el formulario no aparece.
- El remitente de prueba de Resend solo escribe al dueño de la cuenta: la cuenta tiene que ser la del email de destino. Para otro remitente, verificar el dominio y poner `RESEND_FROM`.
- Código en `src/lib/course-leads.ts`. Con Stripe en modo real y `COURSE_REQUESTS_OPEN=1` pasa solo al pedido con tarjeta; con claves de prueba, el público sigue viendo la solicitud por email.

## Piezas
- `src/lib/course-requests.ts`: precio, cupo (3 a la vez), nivel sugerido, Stripe y aviso al equipo.
- `POST /api/v1/course-requests` guarda el pedido y abre Stripe Checkout; `POST /api/v1/webhooks/stripe` lo confirma.
- `supabase/migrations/006_course_requests.sql`: tabla `course_requests`.
- `scripts/pedidos.mjs`: listar, empezar, entregar (cobra y da acceso) y cancelar.
- `src/lib/course-levels.ts`: nivel de cada curso publicado. Al publicar un curso, añadir su línea.

- `src/components/CoursesByLevel.tsx`: en cada categoría, selector de nivel (A2 a C1). Separa los cursos listos, los que se pueden pedir a ese nivel y los que quedan por encima o por debajo. Recuerda el resultado del test de nivel y pasa el nivel elegido al formulario (`?nivel=a2`).

## Ojo al entregar
Salud, derecho, aviación y seguridad laboral necesitan que un profesional revise el contenido antes de entregarlo. Si no llega a las 48 h, se cancela el pedido y no se cobra.

## Para encenderlo
1. ~~Ejecutar la migración 006 en Supabase~~ (hecho el 26-12-2026).
2. En Stripe, webhook a `/api/v1/webhooks/stripe` con `checkout.session.completed`, `checkout.session.expired` y `payment_intent.canceled`.
3. Variables: `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `COURSE_REQUESTS_DISCORD_WEBHOOK` (opcional) y, la última, `COURSE_REQUESTS_OPEN=1`.
4. Antes: páginas legales (condiciones, desistimiento, privacidad) y una compra de prueba con Stripe en modo test. Hasta ahora solo se ha probado con Stripe y la tabla simulados.

El email de «tu curso está listo» se manda a mano: no hay servicio de correo conectado.
