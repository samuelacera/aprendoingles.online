import type { NextConfig } from "next";

/**
 * A course has a single level (31-12-2026): lessons that lived inside a
 * course with several moved to the course of their level.
 */
const MOVED: Record<string, [from: string, lessons: string[]]> = {
  "ingles-para-ciberseguridad-b1": [
    "ingles-para-ciberseguridad",
    ["explicar-una-alerta", "investigar-un-phishing", "relevo-de-turno", "vulnerabilidades-y-parches", "pedir-y-negar-accesos", "formar-a-los-empleados", "escribir-el-informe", "entrevista-de-analista"],
  ],
  "ingles-para-ciberseguridad-b2": [
    "ingles-para-ciberseguridad",
    ["primera-hora-de-un-ransomware", "informar-a-direccion", "brecha-de-datos", "presentar-un-pentest", "evaluar-a-un-proveedor", "responder-a-una-auditoria", "defender-el-presupuesto", "lecciones-aprendidas"],
  ],
  "ingles-para-fuerzas-seguridad-b1": [
    "ingles-para-fuerzas-seguridad",
    ["control-de-trafico", "recoger-una-denuncia-por-robo", "descripcion-de-un-testigo", "calmar-una-discusion", "accidente-de-trafico-leve", "primer-contacto-con-una-victima", "derechos-de-una-persona-detenida", "patrulla-conjunta"],
  ],
};

const nextConfig: NextConfig = {
  async redirects() {
    return Object.entries(MOVED).flatMap(([to, [from, lessons]]) =>
      lessons.map((l) => ({ source: `/cursos/${from}/${l}`, destination: `/cursos/${to}/${l}`, permanent: true })),
    );
  },
};

export default nextConfig;
