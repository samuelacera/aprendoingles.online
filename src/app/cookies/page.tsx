import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Política de cookies",
  description: "Qué cookies usa aprendoingles.online: solo las necesarias para que funcione.",
  alternates: { canonical: "/cookies" },
};

export default function Page() {
  return (
    <LegalPage title="Política de cookies" summary="solo usamos lo necesario para que la web funcione. Ni publicidad ni seguimiento, y por eso no ves un aviso de cookies.">
      <h2>Qué guardamos en tu navegador</h2>
      <ul>
        <li><strong>Sesión</strong> (cookies que empiezan por «sb-»): te mantienen dentro de tu cuenta. Se borran al cerrar sesión o al caducar.</li>
        <li><strong>Tema</strong>: recuerda si prefieres el modo claro u oscuro.</li>
        <li><strong>Test de nivel</strong>: guarda tu resultado para que no lo pierdas si recargas la página.</li>
        <li><strong>Progreso de los vídeos</strong>: recuerda por dónde ibas en una lección.</li>
        <li><strong>Solicitud de un curso</strong>: conserva lo que has escrito hasta que la envías o cierras la pestaña.</li>
        <li><strong>Cuestionario de opinión</strong>: conserva lo que has respondido hasta que lo envías.</li>
      </ul>
      <p>Salvo la sesión, todo eso se queda en tu dispositivo, en el almacenamiento del navegador. El resultado del test también pasa a tu cuenta si te registras.</p>
      <h2>Cómo borrarlo</h2>
      <p>Desde los ajustes de tu navegador, borrando los datos de este sitio. Si bloqueas la cookie de sesión, no podrás entrar en tu cuenta.</p>
      <h2>Si esto cambia</h2>
      <p>
        Si algún día añadimos cookies que no sean necesarias, te pediremos permiso antes. Lo demás que hacemos con tus
        datos está en la <Link href="/privacidad">política de privacidad</Link>.
      </p>
    </LegalPage>
  );
}
