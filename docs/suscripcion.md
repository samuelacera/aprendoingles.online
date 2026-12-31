# aprendoinglés Pro

Suscripción con minutos de llamadas. Cerrada mientras no estén `PRO_OPEN=1`, `STRIPE_SECRET_KEY` y `STRIPE_WEBHOOK_SECRET`: sin ellas no se vende nada y los cursos gratuitos siguen abiertos. **Las llamadas, no: sin plan solo hay 3 de prueba por cuenta, esté Pro abierto o cerrado** (31-12-2026).

## Reglas
- **Gratis**: la primera lección de cada curso. **3 llamadas de prueba por cuenta, una sola vez** (decisión de Samuel, 31-12-2026; `FREE_CALLS` en `plans.ts`), en cualquier lección. Una de menos de 30 s no gasta, hasta 2 veces. Si la web llega a 50 llamadas en 24 h, las de prueba se paran hasta el día siguiente (el agente admite 100: el resto es para quien paga). Gastadas las 3, la lección se completa sin la llamada: esa parada no cuenta.
- **Pro** (14,99 €/mes o 119 €/año): todos los cursos y 40 min al mes, contados desde el día del alta. No se acumulan. Con 1 minuto o más se puede llamar, y la llamada se deja terminar.
- **Recarga** (9,99 €): 30 min que no caducan. Solo se gastan cuando se acaban los del mes, y solo con Pro activo.
- **Pack «Entrevista en 7 días»** (19 €, pago único, sin Pro): el curso de inglés para entrevistas y 45 min de llamadas, sin caducidad. Los minutos se guardan con `source = course`, que funcionan sin plan; las recargas (`topup`) siguen necesitando Pro. Con un plan activo no se vende.
- **Lo que se enseña**: precios y minutos, nunca un «coste de IA» en euros.
- **Equipo** (`entitlement = team`): sin tope mensual. Los cursos privados tampoco gastan minutos.
- **Curso a medida**: al entregarlo, `scripts/pedidos.mjs` da un mes de Pro (o 40 min extra a quien ya lo tiene).
- El límite de 10 llamadas al día sigue para todos.
- Quien ya estaba inscrito gratis conserva el curso, con las mismas 3 llamadas de prueba.
- El candado está en el servidor (`POST /api/v1/practice/sessions` → `getPracticeUsage`). La pantalla lee `canPractice` de `/api/v1/access/:curso`.

## Piezas
| Archivo | Qué hace |
|---|---|
| `src/lib/plans.ts` | Precios y minutos que se muestran. El importe cobrado es el de Stripe (`pro_mensual`, `pro_anual`, `recarga_30`, `pack_entrevista`) |
| `src/lib/billing.ts` | Compra, portal y copia de la suscripción a nuestra tabla |
| `src/lib/practice-usage.ts` | Minutos que quedan. Cierra las llamadas abandonadas con la duración real de ElevenLabs |
| `src/app/api/v1/webhooks/stripe` | Avisos de Stripe |
| `supabase/migrations/007_pro_minutes.sql` | Recargas y segundos pagados con ellas |

## Pagos de prueba en la web pública
Con una clave de Stripe que no sea `sk_live_`, en producción solo pueden comprar los correos de `STRIPE_TESTERS` (separados por comas). Sin ese freno, la tarjeta de prueba de Stripe daría Pro y minutos de voz a cualquiera. El resto ve los precios con un aviso.

## Para abrirlo
1. ~~Ejecutar las migraciones 006 y 007 en Supabase~~ (hecho el 26-12-2026).
2. En Stripe real: productos con las mismas claves, portal, nombre público y webhook a `https://aprendoingles.online/api/v1/webhooks/stripe` con `customer.subscription.created`, `customer.subscription.updated`, `customer.subscription.deleted`, `checkout.session.completed`, `checkout.session.expired` y `payment_intent.canceled`.
3. En Vercel: las tres variables, y volver a desplegar (las páginas de curso son estáticas).
4. Antes: condiciones, desistimiento, privacidad y cookies publicadas, e IVA revisado con la asesoría.
