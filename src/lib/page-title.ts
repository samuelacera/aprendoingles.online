/**
 * The root layout adds « | aprendoingles.online» to every title, and most of
 * the ones kept in Sanity already end with it: without this it shows up twice.
 */
export const pageTitle = (title: string) => title.replace(/\s*\|\s*aprendoingles\.online\s*$/i, "");
