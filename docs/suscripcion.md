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
Con una clave de Stripe que no sea real (`sk_live_` o `rk_live_`), en producción solo pueden comprar los correos de `STRIPE_TESTERS` (separados por comas). Sin ese freno, la tarjeta de prueba de Stripe daría Pro y minutos de voz a cualquiera. El resto ve los precios con un aviso.

## IVA y condiciones de compra (02-01-2027)
- El pago lleva `automatic_tax`: el precio no cambia y Stripe separa el IVA según la dirección de quien compra. Sin un registro de IVA en la cuenta de Stripe (Tax → Ubicaciones), calcula 0. En pruebas está el de España como vendedor pequeño: 21 % en la península y la UE; 0 % en Canarias y fuera de la UE.
- `/condiciones-de-compra` da 404 hasta que se abra Pro, como `/precios`. El pago obliga a aceptarlas y a pedir el inicio inmediato (sin reembolsos: quien compra pide el acceso inmediato y renuncia al desistimiento; decisión de Samuel, 02-01-2027). Stripe exige tener la URL de condiciones en Configuración → Datos públicos.
- Las condiciones prometen avisar 15 días antes de renovar el plan anual: hay que activar ese email en Stripe.
- Los cursos a medida (49 €, cerrados) todavía no llevan IVA ni condiciones en el pago.

## Para abrirlo
1. ~~Migraciones 006 y 007 en Supabase~~ (26-12-2026).
2. ~~Stripe real: productos, webhook `web-aprendoingles` y las dos claves en Vercel~~ (02-01-2027).
3. En Stripe real: registro de IVA y dirección fiscal, portal del cliente, URL de condiciones y de privacidad, nombre público y aviso de renovación.
4. Visto bueno de la asesoría a las condiciones, el IVA y las facturas. Después, poner al día `LEGAL_UPDATED`.
5. Vercel en plan Pro (el gratuito no permite uso comercial).
6. `PRO_OPEN=1` en Vercel, volver a desplegar (las páginas de curso son estáticas) y una compra real de prueba, con su devolución.
