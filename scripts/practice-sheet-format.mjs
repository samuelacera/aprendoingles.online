/**
 * La chuleta de una práctica (notes y stance): comprobarla y pasarla al
 * formato de Sanity. La usan practice-sheets.mjs y seed-lecciones.mjs.
 *
 *   notes:  una ficha por paso, con datos [etiqueta, qué decir en inglés, significado?]
 *   stance: de 2 a 3 [etiqueta, texto]
 */
export function sheetErrors({ notes, stance }, steps) {
  const errors = [];
  if (notes.length !== steps) errors.push(`${notes.length} fichas para ${steps} pasos`);
  if (stance.length < 2 || stance.length > 3) errors.push("stance debe tener 2 o 3");
  if (stance.some(([l, t]) => !l || !t)) errors.push("stance incompleta");
  notes.forEach((facts, i) => {
    if (facts.length > 4) errors.push(`paso ${i + 1}: más de 4 datos no se leen hablando`);
    for (const [label, en] of facts) {
      if (!label || !en) errors.push(`paso ${i + 1}: dato incompleto`);
      else if (en.split(/\s+/).length > 12) errors.push(`paso ${i + 1}: «${en}» pasa de 12 palabras`);
    }
  });
  return errors;
}

export const toStance = (stance) => stance.map(([label, text], i) => ({ _key: `s${i}`, _type: "stanceItem", label, text }));

export const toNotes = (notes) =>
  notes.map((facts, i) => ({
    _key: `n${i}`,
    _type: "stepNote",
    facts: facts.map(([label, en, es], j) => ({ _key: `f${j}`, _type: "fact", label, en, ...(es && { es }) })),
  }));
