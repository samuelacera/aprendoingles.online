# Cursos íntegramente en inglés

Hasta B1 los cursos mezclan español e inglés. Un curso de B2 o más puede ir entero en inglés: interfaz, ideas del modo guiado y corrección de la llamada.

## Declararlo
En `src/lib/course-levels.ts`, `lang: "en"` en la entrada del curso:

```ts
"police-english-international-cooperation": { from: "B2", to: "B2", lang: "en" },
```

Sin `lang`, el curso va en español. No hay que tocar nada más en el código. Los B2 que ya existían siguen como estaban.

## Qué cambia
| Pieza | Dónde |
|---|---|
| Textos de curso, lección, paradas, práctica, resumen, muro de pago y avisos | `src/lib/course-copy.ts` (`courseCopy(slug)`) |
| Ideas y pistas del modo guiado | `src/lib/practice-hints.ts` |
| Corrección de la llamada | `src/lib/practice-eval.ts` |

- **Un texto nuevo va siempre al diccionario**, en `es` y en `en`: si falta uno, no compila.
- Los nombres de los campos guardados no cambian. En estos cursos, `es` (pistas y chuleta), `definition` y `translation` llevan inglés sencillo.
- Siguen en español la cabecera, el pie, la cuenta, los precios y «Tu inglés», que son de toda la web. También el formulario de curso a medida, que solo sale en un curso sin lecciones, y los errores que saltan antes de saber de qué curso se trata.
- El nombre de la categoría se traduce en `categories`, dentro del diccionario. Hoy solo está `administracion`.

## Subir los de inglés policial
Desde la raíz del proyecto, y en este orden:

```bash
# 1. Validar, sin escribir nada
node scripts/policial-cursos.mjs --check
node scripts/check-policial.mjs
node scripts/seed-lecciones.mjs policial-b2-cooperation --check

# 2. Las fichas de los cursos (los nuevos, sin publicar)
node --env-file=.env.local scripts/policial-cursos.mjs

# 3. Las lecciones: policial-a2, policial-b1, policial-b2-cooperation, policial-b2-cyber, policial-b2-borders
node --env-file=.env.local scripts/seed-lecciones.mjs policial-b2-cooperation

# 4. Publicar: los mismos comandos del 2 y del 3 con --publicar, primero las lecciones
```

- «Inglés para fuerzas y cuerpos de seguridad» ya está publicado: sus lecciones se ven en cuanto se suben con `--publicar`.
- Repetir el paso 3 sin `--publicar` sobre lecciones ya publicadas las oculta: a partir de ahí, siempre con `--publicar`.
- Las páginas de curso son estáticas: después de publicar hay que volver a desplegar.
- Los pasos y la chuleta van en el mismo archivo de la lección (`practice.steps`, `notes` y `stance`). No hace falta pasar `practice-steps.mjs` ni `practice-sheets.mjs`.
- Falta la imagen de cada práctica (`scripts/practice-images/<key>.jpg`): sin ella se sube igual, sin imagen.
- Nada de prometer certificados, homologación ni avales de instituciones.
