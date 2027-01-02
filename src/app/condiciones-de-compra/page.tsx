import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import LegalPage from "@/components/LegalPage";
import { proOpen } from "@/lib/billing";
import { COMPANY } from "@/lib/legal";
import { CALL_MINUTES, FREE_CALLS, INTERVIEW_PACK, PRICES, PRO_MINUTES, TOPUP_MINUTES, price } from "@/lib/plans";

export const metadata: Metadata = {
  title: "Condiciones de compra",
  description: "Precios, pago, renovación, cancelación y reembolsos de aprendoinglés Pro, las recargas y los packs.",
  alternates: { canonical: "/condiciones-de-compra" },
};

export default function Page() {
  if (!proOpen()) notFound();
  const email = <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>;
  return (
    <LegalPage
      title="Condiciones de compra"
      summary="el precio que ves lleva el IVA incluido, cancelas cuando quieras desde «Mi cuenta» y, como el acceso es inmediato, no hay reembolsos."
    >
      <h2>Quién te vende</h2>
      <p>
        {COMPANY.name}, con NIF {COMPANY.taxId} y domicilio en {COMPANY.address}. Para cualquier duda o reclamación
        sobre una compra, escríbenos a {email}. Estas condiciones completan los{" "}
        <Link href="/terminos">términos de uso</Link>.
      </p>

      <h2>Qué puedes comprar</h2>
      <ul>
        <li>
          <strong>Pro mensual, {price(PRICES.monthly.eur)} al mes, o Pro anual, {price(PRICES.annual.eur)} al año.</strong>{" "}
          Todos los cursos y {PRO_MINUTES} minutos de llamadas al mes, contados desde el día del alta. Los minutos que no
          uses no pasan al mes siguiente.
        </li>
        <li>
          <strong>Recarga, {price(PRICES.topup.eur)}.</strong> {TOPUP_MINUTES} minutos más de llamadas. No caducan, y se
          usan con Pro activo cuando se acaban los del mes.
        </li>
        <li>
          <strong>Pack «{INTERVIEW_PACK.name}», {price(PRICES.interview.eur)}, un solo pago.</strong> El curso de inglés
          para entrevistas y {INTERVIEW_PACK.minutes} minutos de llamadas, sin caducidad y sin suscripción.
        </li>
      </ul>
      <p>
        Cada llamada dura como máximo {CALL_MINUTES} minutos y hay un límite de llamadas al día, para que el servicio
        funcione para todos. Necesitas un navegador actualizado, conexión a internet y un micrófono.
      </p>

      <h2>Precio y pago</h2>
      <p>
        Los precios están en euros e incluyen el IVA que corresponda. Pagas con tarjeta a través de Stripe: nosotros no
        vemos ni guardamos el número. Antes de pagar verás el total. El acceso se activa al confirmarse el pago,
        normalmente en unos segundos, y recibirás la confirmación por email.
      </p>

      <h2>Renovación y cancelación</h2>
      <ul>
        <li>Pro se renueva solo cada mes o cada año, por el mismo periodo y con cargo a la misma tarjeta, hasta que lo canceles.</li>
        <li>Lo cancelas cuando quieras desde <Link href="/mi-cuenta">«Mi cuenta»</Link>, sin dar explicaciones ni pagar nada. Mantienes Pro hasta el final de lo que ya has pagado.</li>
        <li>En el plan anual te avisamos por email al menos 15 días antes de la renovación.</li>
        <li>Si un cobro falla, lo volvemos a intentar y te avisamos. Si no se resuelve, Pro se desactiva.</li>
        <li>Si cambia el precio, te avisamos con al menos 30 días. El nuevo solo se aplica a partir de la siguiente renovación, y puedes cancelar antes.</li>
      </ul>

      <h2>No hay reembolsos</h2>
      <p>
        Lo que compras es contenido y servicio digital que se activa al momento. Por eso, antes de pagar te pedimos que
        solicites el acceso inmediato y que aceptes que, al empezar, pierdes el derecho de desistimiento de 14 días. A
        partir de ahí no devolvemos el importe, aunque no uses todos los minutos o canceles antes de que acabe el periodo.
      </p>
      <p>
        Si tienes dudas, prueba antes: la primera lección de cada curso y {FREE_CALLS} llamadas son gratis. Esto no afecta
        a los derechos que la ley te reconoce como consumidor y a los que no se puede renunciar.
      </p>

      <h2>Si algo no funciona</h2>
      <p>
        Tienes la garantía legal de los servicios y contenidos digitales: si lo que has comprado no funciona como te hemos
        dicho, lo arreglamos sin coste y, si no podemos, te rebajamos el precio o te devolvemos el dinero. Si una llamada
        se corta por un fallo nuestro, escríbenos y te devolvemos los minutos.
      </p>

      <h2>Reclamaciones y ley aplicable</h2>
      <p>
        Escríbenos primero a {email} y buscaremos una solución. También puedes acudir a la oficina de consumo de tu
        localidad. Se aplica la ley española y, si eres consumidor, puedes ir a los juzgados de tu domicilio y conservas
        los derechos que te da la ley del país donde vives.
      </p>
    </LegalPage>
  );
}
