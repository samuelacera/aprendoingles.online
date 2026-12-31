import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { COMPANY } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description: "Qué datos usa aprendoingles.online, para qué, con quién los comparte y cómo borrarlos.",
  alternates: { canonical: "/privacidad" },
};

export default function Page() {
  return (
    <LegalPage
      title="Política de privacidad"
      summary="usamos tus datos para darte clase y corregirte. Las prácticas por voz las procesan proveedores de inteligencia artificial. No vendemos tus datos y puedes pedir que los borremos."
    >
      <h2>Quién responde de tus datos</h2>
      <p>
        {COMPANY.name} (CIF {COMPANY.taxId}), con domicilio en {COMPANY.address}. Para cualquier asunto sobre tus datos,
        escribe a <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>.
      </p>

      <h2>Qué datos usamos y para qué</h2>
      <ul>
        <li><strong>Cuenta:</strong> tu email y tu contraseña, que se guarda cifrada. Sirven para que entres y para enviarte los avisos de tu cuenta. Si entras con Google, en vez de contraseña recibimos de Google tu nombre, tu email y tu foto de perfil.</li>
        <li><strong>Perfil y test de nivel:</strong> sector, objetivo, nivel, respuestas y cómo nos conociste. Sirven para recomendarte cursos y adaptar las prácticas.</li>
        <li><strong>Progreso:</strong> cursos, lecciones y ejercicios que haces.</li>
        <li><strong>Prácticas por voz:</strong> tu voz y lo que dices en la conversación, su transcripción, la duración, la nota y las correcciones. Sirven para mantener la conversación, corregirte y enseñarte tu evolución.</li>
        <li><strong>Solicitudes de cursos:</strong> tu email, tu profesión, tu nivel y lo que nos cuentas. Sirven para responderte.</li>
        <li><strong>Opiniones sobre la web:</strong> lo que respondes en el cuestionario y, si nos los dejas, tu nombre y tu contacto. Sirven para mejorar la web y para llamarte si nos lo has pedido.</li>
        <li><strong>Datos técnicos:</strong> dirección IP y registros del servidor, para la seguridad y para evitar abusos.</li>
      </ul>
      <p>
        No uses datos reales de clientes, pacientes o compañeros en las prácticas ni en los formularios: invéntatelos.
      </p>

      <h2>Por qué podemos usarlos</h2>
      <ul>
        <li><strong>Para prestarte el servicio</strong> que pides al crear la cuenta, practicar o solicitar un curso.</li>
        <li><strong>Con tu consentimiento,</strong> cuando respondes al cuestionario de opinión. Puedes retirarlo cuando quieras.</li>
        <li><strong>Por interés legítimo,</strong> para proteger la web y evitar abusos.</li>
        <li><strong>Por obligación legal,</strong> cuando la ley nos exige conservar o entregar algo.</li>
      </ul>
      <p>La práctica por voz es opcional: puedes hacer el resto de la lección sin ella.</p>

      <h2>Inteligencia artificial</h2>
      <p>
        En las prácticas hablas con un personaje de inteligencia artificial, no con una persona. Las notas, el nivel
        estimado y las correcciones también las genera una IA: orientan tu aprendizaje, pueden equivocarse y no tienen
        efectos legales ni son un título oficial. No usamos tu voz para identificarte.
      </p>

      <h2>Quién más los trata</h2>
      <p>Trabajamos con proveedores que tratan los datos para prestarnos su servicio:</p>
      <ul>
        <li><strong>Supabase:</strong> cuentas y base de datos.</li>
        <li><strong>Vercel:</strong> alojamiento de la web.</li>
        <li><strong>ElevenLabs:</strong> voz de las prácticas. Genera al personaje, procesa, transcribe y conserva la conversación, con ayuda de un modelo de Google.</li>
        <li><strong>Anthropic:</strong> corrección de las prácticas y sugerencias a partir de la transcripción.</li>
        <li><strong>Resend:</strong> envío por email de las solicitudes de cursos y de las opiniones sobre la web.</li>
      </ul>
      <p>
        Varios son empresas de Estados Unidos, así que tus datos pueden tratarse fuera del Espacio Económico Europeo. En
        ese caso se aplican las garantías que prevé el RGPD, como las cláusulas contractuales tipo o el Marco de Privacidad
        de Datos UE-EE. UU. Escríbenos si quieres más detalle. Si entras con una cuenta de tu empresa, sus responsables
        pueden ver tus prácticas y tu progreso.
      </p>

      <h2>Cuánto tiempo los guardamos</h2>
      <ul>
        <li><strong>Cuenta, progreso y prácticas por voz:</strong> mientras tengas la cuenta.</li>
        <li><strong>Solicitudes de cursos:</strong> hasta un año después de la última conversación.</li>
        <li><strong>Opiniones sobre la web:</strong> hasta un año.</li>
      </ul>
      <p>Si pides que borremos tu cuenta, eliminamos todo salvo lo que la ley nos obligue a conservar.</p>

      <h2>Tus derechos</h2>
      <p>
        Puedes pedir acceso a tus datos, corregirlos, borrarlos, llevártelos, limitar su uso u oponerte. Escribe a{" "}
        <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a> desde el email de tu cuenta y te responderemos en un mes
        como máximo. Si no quedas conforme, puedes reclamar ante la{" "}
        <a href="https://www.aepd.es" rel="noopener">Agencia Española de Protección de Datos</a>.
      </p>

      <h2>Edad</h2>
      <p>El servicio está pensado para profesionales mayores de 18 años.</p>

      <h2>Cambios</h2>
      <p>
        Si cambiamos algo importante, te avisaremos por email o en la web. Lo que se guarda en tu navegador está en la{" "}
        <Link href="/cookies">política de cookies</Link>.
      </p>
    </LegalPage>
  );
}
