/**
 * Chuletas de la práctica por voz: lo que el alumno necesita saber para poder
 * decir cada paso, porque no trabaja en esa empresa. Se suben con
 * scripts/practice-sheets.mjs. Cómo se escriben: docs/practica-voz.md.
 *
 *   stance  posición del alumno: [etiqueta, texto] en español, de 2 a 3
 *   notes   una lista por paso (mismo orden que practice.steps) de
 *           [etiqueta ES, qué decir EN, significado ES opcional]
 */
export const sheets = {
  "lesson-consultoria-kickoff-y-scoping": {
    stance: [
      ["Defiendes", "El alcance firmado: compras y almacenes, en 10 semanas"],
      ["Puedes ofrecer", "Una fase 2, un cambio con coste o un avance en la semana 6"],
      ["No aceptes", "Trabajo extra gratis ni adelantar el informe final"],
    ],
    notes: [
      [
        ["Objetivo", "Agree on scope, deliverables and timeline", "acordar alcance, entregables y calendario"],
        ["Agenda", "Scope, timeline, next steps", "alcance, calendario y siguientes pasos"],
      ],
      [
        ["El proyecto", "Cut supply chain costs at Vesta Foods", "reducir los costes de la cadena de suministro"],
        ["Dentro", "Two workstreams: procurement and warehousing", "dos líneas de trabajo: compras y almacenes"],
        ["Entregables", "A diagnostic and the final recommendations", "un diagnóstico y las recomendaciones finales"],
      ],
      [
        ["Duración", "10 weeks in total"],
        ["Semana 3", "First milestone: the diagnostic", "primer hito: el diagnóstico"],
        ["Semana 10", "Final recommendations", "recomendaciones finales"],
      ],
      [
        ["Fuera", "Anything beyond procurement and warehousing", "todo lo que no sea compras y almacenes"],
        ["Por ejemplo", "Transport costs, choosing new software", "costes de transporte, elegir un programa nuevo"],
        ["El motivo", "It's not in the signed contract", "no está en el contrato firmado"],
      ],
      [
        ["Más trabajo", "We could do it in a phase 2", "hacerlo en una segunda fase"],
        ["Si es urgente", "A change request, with extra cost", "un cambio de contrato, con coste extra"],
        ["Si hay prisa", "An interim update in week 6", "un avance en la semana 6, no el informe final"],
      ],
      [
        ["Alcance", "Procurement and warehousing only"],
        ["Fechas", "Diagnostic in week 3, final in week 10"],
        ["Y además", "Whatever you agreed on her extra requests", "lo que hayáis acordado sobre sus peticiones"],
      ],
    ],
  },
};
