/**
 * Un curso, un nivel (31-12-2026). Los dos cursos que mezclaban niveles por bloques
 * (ciberseguridad y fuerzas de seguridad) pasan a ser uno por nivel. El A2 se queda con la URL
 * de siempre; las redirecciones de las demás lecciones están en next.config.ts.
 *
 *   node --env-file=.env.local scripts/separar-niveles.mjs             # enseña qué cambiaría
 *   node --env-file=.env.local scripts/separar-niveles.mjs --publicar  # lo aplica, todo o nada
 *
 * Repetirlo no hace daño. De las lecciones solo se tocan curso, orden y sección.
 */
const FAMILIES = [
  {
    from: "ingles-para-ciberseguridad",
    prefix: "lesson-ciberseguridad",
    copy: { author: "author-jackson-stritch", category: "category-tecnologia", tags: ["CISOs", "Security analysts", "Pentesters"] },
    levels: [
      {
        slug: "ingles-para-ciberseguridad",
        section: "Soporte y avisos",
        title: "Curso de inglés para ciberseguridad, nivel A2 | aprendoingles.online",
        h1: "Curso de inglés para profesionales de ciberseguridad, nivel A2",
        metaDescription: "Curso de inglés para ciberseguridad de nivel A2: atender en soporte, cambiar contraseñas, correos sospechosos y avisos. Con práctica por voz.",
        description: "Atiende en soporte con frases cortas: quién llama, qué equipo usa, qué ve en pantalla y cómo abrir un aviso.",
        lessons: ["contestar-en-soporte", "preguntar-por-el-equipo", "cambiar-una-contrasena", "el-codigo-del-movil", "un-correo-sospechoso", "movil-perdido", "actualizar-el-ordenador", "abrir-un-aviso"],
      },
      {
        slug: "ingles-para-ciberseguridad-b1",
        section: "El día a día del analista",
        title: "Curso de inglés para ciberseguridad, nivel B1 | aprendoingles.online",
        h1: "Curso de inglés para profesionales de ciberseguridad, nivel B1",
        metaDescription: "Curso de inglés para ciberseguridad de nivel B1: alertas, phishing, relevos, parches, accesos e informes de incidentes. Con práctica por voz.",
        description: "El día a día del analista: explica una alerta, investiga un phishing, pide un parche y deja el incidente por escrito.",
        lessons: ["explicar-una-alerta", "investigar-un-phishing", "relevo-de-turno", "vulnerabilidades-y-parches", "pedir-y-negar-accesos", "formar-a-los-empleados", "escribir-el-informe", "entrevista-de-analista"],
      },
      {
        slug: "ingles-para-ciberseguridad-b2",
        section: "Incidentes y dirección",
        title: "Curso de inglés para ciberseguridad, nivel B2 | aprendoingles.online",
        h1: "Curso de inglés para profesionales de ciberseguridad, nivel B2",
        metaDescription: "Curso de inglés para ciberseguridad de nivel B2: ransomware, brechas de datos, pentests, auditorías y presupuesto. Con práctica por voz.",
        description: "Decide y convence cuando hay presión: la primera hora de un ransomware, dirección, proveedores, auditorías y presupuesto.",
        lessons: ["primera-hora-de-un-ransomware", "informar-a-direccion", "brecha-de-datos", "presentar-un-pentest", "evaluar-a-un-proveedor", "responder-a-una-auditoria", "defender-el-presupuesto", "lecciones-aprendidas"],
      },
    ],
  },
  {
    from: "ingles-para-fuerzas-seguridad",
    prefix: "lesson-policial",
    copy: { author: "author-jackson-stritch", category: "category-administracion", tags: ["Policía Nacional", "Guardia Civil", "Policía Local"] },
    levels: [
      {
        slug: "ingles-para-fuerzas-seguridad",
        section: "Atención al ciudadano",
        title: "Curso de inglés para fuerzas de seguridad, nivel A2 | aprendoingles.online",
        h1: "Curso de inglés para fuerzas y cuerpos de seguridad, nivel A2",
        metaDescription: "Curso de inglés para policías y guardias civiles, nivel A2: ayudar a un turista, dar indicaciones, pedir documentación. Con práctica por voz.",
        description: "Atiende en la calle con frases cortas: saludar, dar indicaciones, pedir la documentación y tomar los primeros datos.",
        lessons: ["saludar-y-ofrecer-ayuda", "dar-indicaciones-a-pie", "pedir-la-documentacion", "un-objeto-perdido", "una-calle-cortada", "pedir-que-bajen-la-musica", "primeros-datos-de-un-robo", "donde-denunciar-y-pedir-interprete"],
      },
      {
        slug: "ingles-para-fuerzas-seguridad-b1",
        section: "Patrulla y comisaría",
        title: "Curso de inglés para fuerzas de seguridad, nivel B1 | aprendoingles.online",
        h1: "Curso de inglés para fuerzas y cuerpos de seguridad, nivel B1",
        metaDescription: "Curso de inglés para policías y guardias civiles, nivel B1: controles, denuncias, testigos y patrulla conjunta. Con práctica por voz.",
        description: "Pregunta bien y explica con calma: controles, denuncias, testigos, víctimas y patrulla conjunta.",
        lessons: ["control-de-trafico", "recoger-una-denuncia-por-robo", "descripcion-de-un-testigo", "calmar-una-discusion", "accidente-de-trafico-leve", "primer-contacto-con-una-victima", "derechos-de-una-persona-detenida", "patrulla-conjunta"],
      },
    ],
  },
];

const { NEXT_PUBLIC_SANITY_PROJECT_ID: projectId, NEXT_PUBLIC_SANITY_DATASET: dataset, SANITY_TOKEN: token } = process.env;
if (!projectId || !dataset || !token) {
  console.error("❌ Faltan las variables de Sanity en .env.local");
  process.exit(1);
}
const api = `https://${projectId}.api.sanity.io/v2024-01-01/data`;
const headers = { Authorization: `Bearer ${token}`, "Content-Type": "application/json" };
const ref = (_ref) => ({ _type: "reference", _ref });

const mutations = [];
const ids = [];
for (const { from, prefix, copy, levels } of FAMILIES) {
  for (const { slug, section, lessons, ...texts } of levels) {
    if (texts.metaDescription.length > 160) throw new Error(`${slug}: metaDescription de ${texts.metaDescription.length}`);
    if (slug !== from) {
      mutations.push({
        createIfNotExists: {
          _id: `course-${slug}`, _type: "course", slug: { _type: "slug", current: slug }, published: true,
          author: ref(copy.author), category: ref(copy.category), tags: copy.tags, ...texts,
        },
      });
    }
    mutations.push({ patch: { id: `course-${slug}`, set: texts } });
    lessons.forEach((l, i) => {
      ids.push(`${prefix}-${l}`);
      mutations.push({ patch: { id: `${prefix}-${l}`, set: { course: ref(`course-${slug}`), order: i + 1, section } } });
      console.log(`${slug} · ${i + 1}. ${l}`);
    });
  }
}

const q = await fetch(`${api}/query/${dataset}?query=${encodeURIComponent(`count(*[_id in ${JSON.stringify(ids)}])`)}`, { headers });
const found = (await q.json()).result;
console.log(`${found} de ${ids.length} lecciones encontradas, ${mutations.length} cambios`);
if (found !== ids.length) process.exit(1);
if (!process.argv.includes("--publicar")) process.exit(0);

const r = await fetch(`${api}/mutate/${dataset}`, { method: "POST", headers, body: JSON.stringify({ mutations }) });
if (!r.ok) {
  console.error("❌", r.status, await r.text());
  process.exit(1);
}
console.log("✓ Cursos separados por nivel");
