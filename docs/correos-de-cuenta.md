# Correos de cuenta

Los envía Supabase, no la web. El diseño y el texto están en `supabase/emails/` y se pegan a mano en Supabase → Authentication → Emails: si se cambia aquí, hay que volver a pegarlo.

| Archivo | Plantilla de Supabase | Asunto |
|---|---|---|
| `confirmar-cuenta.html` | Confirm sign up | Confirma tu cuenta de aprendoinglés |
| `nueva-contrasena.html` | Reset password | Cambia tu contraseña de aprendoinglés |

- Supabase no deja editar las plantillas sin un SMTP propio, y su servicio de correo solo envía 2 correos por hora en todo el proyecto.
- El enlace lleva `token_hash` a `/auth/callback`, que lo comprueba con `verifyOtp`. Así se puede abrir en otro dispositivo; con el enlace de serie (`code`) la cuenta se confirmaba, pero la web daba error.
- Publicar la ruta antes de pegar las plantillas.
- «El enlace dura una hora» sale de Email OTP expiration (3600 s). Si se cambia ahí, cambiar el texto.
- Sin nombre de la persona a propósito: lo escribe quien se registra, y serviría para mandar mensajes ajenos con nuestra marca.
