import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { proOpen } from "@/lib/billing";
import { COMPANY } from "@/lib/legal";
import { PURCHASE_TERMS } from "@/lib/plans";

export const metadata: Metadata = {
  title: "Términos de uso",
  description: "Condiciones para usar aprendoingles.online, sus cursos y sus prácticas por voz.",
  alternates: { canonical: "/terminos" },
};

export default function Page() {
  return (
    <LegalPage
      title="Términos de uso"
      summary="usa la web para aprender, cuida tu cuenta y recuerda que aquí enseñamos inglés: no damos consejo médico, legal ni financiero."
    >
      <h2>Qué es esto</h2>
      <p>
        aprendoingles.online es un servicio de {COMPANY.name} para aprender inglés profesional con lecciones, ejercicios y
        prácticas por voz con inteligencia artificial. Al crear una cuenta o usar el servicio aceptas estas condiciones.
      </p>

      <h2>Tu cuenta</h2>
      <ul>
        <li>Tienes que ser mayor de 18 años y usar un email que sea tuyo.</li>
        <li>La cuenta es personal: no la compartas y guarda bien tu contraseña.</li>
        <li>Puedes dejar de usarla cuando quieras y pedir que la borremos en <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>.</li>
      </ul>

      <h2>Prácticas por voz</h2>
      <ul>
        <li>Hablas con un personaje de inteligencia artificial. La conversación se procesa, se transcribe y se conserva para corregirte, como explica la <Link href="/privacidad">política de privacidad</Link>.</li>
        <li>La IA puede equivocarse, también al corregirte. Las notas y el nivel son orientativos: no son un título ni una acreditación oficial.</li>
        <li>Hay límites de uso, que pueden cambiar, para que el servicio funcione para todos.</li>
        <li>No des datos reales de clientes, pacientes o compañeros.</li>
      </ul>

      <h2>Enseñamos inglés, no tu profesión</h2>
      <p>
        Los cursos de salud, derecho, finanzas, seguridad u otros sectores enseñan el idioma. No sustituyen la formación
        de tu profesión, los protocolos de tu centro de trabajo ni el consejo de un profesional.
      </p>

      <h2>Precios y solicitudes</h2>
      <p>
        {proOpen() ? (
          <>
            Puedes crear la cuenta y usar lo que está marcado como gratis sin pagar. El plan Pro, las recargas y los
            packs tienen sus propias <Link href={PURCHASE_TERMS}>condiciones de compra</Link>.
          </>
        ) : (
          "Hoy puedes crear la cuenta y usar los cursos marcados como gratis sin pagar."
        )}{" "}
        Pedir un curso que aún no existe es
        una solicitud: no te compromete a comprarlo ni a nosotros a crearlo hasta que lo confirmemos contigo por escrito.
        Antes de cualquier pago verás el precio final con impuestos, las condiciones de compra y tu derecho de
        desistimiento.
      </p>

      <h2>Lo que no puedes hacer</h2>
      <ul>
        <li>Copiar, revender o publicar los contenidos sin permiso.</li>
        <li>Extraer datos de forma masiva, saltarte los límites o atacar el servicio.</li>
        <li>Usar las prácticas para insultar, acosar o hacer algo ilegal.</li>
      </ul>
      <p>Si ocurre, podemos suspender la cuenta. Salvo en casos graves, te avisaremos antes.</p>

      <h2>Responsabilidad</h2>
      <p>
        Trabajamos para que todo funcione, pero puede haber cortes, errores o cambios. No garantizamos un resultado
        concreto, como aprobar un examen o conseguir un empleo. Nada de esto limita los derechos que la ley te reconoce
        como consumidor.
      </p>

      <h2>Cambios y ley aplicable</h2>
      <p>
        Si cambiamos algo importante, te avisaremos con antelación. Se aplica la ley española y, si eres consumidor, puedes
        acudir a los juzgados de tu domicilio.
      </p>
    </LegalPage>
  );
}
