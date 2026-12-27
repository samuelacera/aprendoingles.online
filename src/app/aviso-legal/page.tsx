import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { COMPANY } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Aviso legal",
  description: "Quién está detrás de aprendoingles.online y cómo contactar.",
  alternates: { canonical: "/aviso-legal" },
};

export default function Page() {
  return (
    <LegalPage title="Aviso legal" summary="quiénes somos, cómo escribirnos y qué puedes hacer con lo que encuentras aquí.">
      <h2>Quién es el titular</h2>
      <ul>
        <li><strong>Empresa:</strong> {COMPANY.name}</li>
        <li><strong>CIF:</strong> {COMPANY.taxId}</li>
        <li><strong>Domicilio:</strong> {COMPANY.address}</li>
        <li><strong>Email:</strong> <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></li>
        <li><strong>Web:</strong> aprendoingles.online</li>
      </ul>
      <h2>Contenidos</h2>
      <p>
        Los textos, imágenes, audios, ejercicios y el diseño de esta web son de {COMPANY.name} o se usan con permiso.
        Puedes usarlos para aprender. Para copiarlos, publicarlos o venderlos necesitas nuestra autorización por escrito.
      </p>
      <h2>Enlaces a otras webs</h2>
      <p>Si enlazamos a otras páginas, no controlamos su contenido ni respondemos de él.</p>
      <h2>Más información</h2>
      <p>
        El uso del servicio se rige por los <Link href="/terminos">términos de uso</Link>. Lo que hacemos con tus datos
        está en la <Link href="/privacidad">política de privacidad</Link> y en la <Link href="/cookies">política de cookies</Link>.
      </p>
    </LegalPage>
  );
}
