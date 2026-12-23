# santacruzbrewery

## Estilos del primer renderizado

Las siete páginas incluyen el CSS del primer pantallazo y cargan la hoja completa en paralelo.
Los HTML ya están preparados para publicarse como archivos estáticos.

Edita los estilos en `styles.css`. Cada marca `/* critical: ... */` indica qué páginas
incluyen el bloque hasta la siguiente marca. Usa `*` para todas, `-` para ninguna
o los nombres de las páginas sin extensión, separados por espacios.

Después de cambiar los estilos, ejecuta desde la raíz del proyecto
`node scripts/critical-css.mjs` y guarda los HTML actualizados junto con la hoja.
Para comprobar la sincronización sin escribir archivos, usa
`node scripts/critical-css.mjs --check`. El script solo necesita Node.js.
