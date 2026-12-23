# santacruzbrewery

## Estilos del primer renderizado

Las siete páginas incluyen el CSS del primer pantallazo y cargan la hoja completa en paralelo.
Los HTML ya están preparados para publicarse como archivos estáticos.

Edita los estilos en `styles.css`. Cada marca `/* critical: ... */` indica qué páginas
incluyen el bloque hasta la siguiente marca. Usa `*` para todas, `-` para ninguna
o los nombres de las páginas sin extensión, separados por espacios.

El generador incluye en cada HTML las letras del menú (`assets/fonts/poppins/menu.woff2`)
y en las páginas interiores las de los títulos (`assets/fonts/vhiena-regular/letras.woff2`).
Así los enlaces mantienen su posición mientras se cargan las fuentes completas.
Si cambias los textos del menú, comprueba que la versión reducida de Poppins Medium
incluya los caracteres nuevos.

Después de cambiar los estilos, ejecuta desde la raíz del proyecto
`node scripts/critical-css.mjs` y guarda los HTML actualizados junto con la hoja.
Para comprobar la sincronización sin escribir archivos, usa
`node scripts/critical-css.mjs --check`. El script solo necesita Node.js.
