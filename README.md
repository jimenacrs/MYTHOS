# MYTHOS

Proyecto de Lengua Latina y su literatura: moda y mitología griega.
Trabajo realizado por María Candela Gargallo Torres, Miriam Méndez Pérez y Jimena Saro Correa.

Web estática (HTML, CSS y JavaScript sin dependencias) preparada para GitHub Pages.

## Archivos

| Archivo | Contenido |
| --- | --- |
| `index.html` | Estructura de la página |
| `styles.css` | Estilos (modo claro y oscuro) |
| `script.js` | Funcionamiento: catálogo, carrusel de fotos, fichas, favoritos, buscador, bibliografía |
| `productos.js` | Las 10 piezas de la colección y sus textos |
| `fuentes.js` | Bibliografía (fuentes primarias y secundarias) |
| `assets/` | Imágenes de las piezas |

## Cómo añadir las imágenes

Cada pieza tiene dos fotos:

1. **look**: la foto principal, el maniquí con la pieza puesta. Es la que se ve primero.
2. **pieza**: la prenda sola o el objeto solo. Aparece al deslizar la foto (o al pasar el ratón por encima en ordenador).

Pasos:

1. Copia las imágenes en `assets/` con nombres sencillos, sin espacios ni tildes:
   `zeus-look.webp`, `zeus-pieza.webp`, `hera-look.webp`, `hera-pieza.webp`…
2. En `productos.js`, rellena las rutas de cada pieza:
   ```js
   imagenes: { look: "assets/zeus-look.webp", pieza: "assets/zeus-pieza.webp" },
   ```

Mientras una ruta esté vacía, la web muestra un hueco con el texto «Imagen pendiente».

**Visor ampliado:** al pulsar la foto en la ficha se abre a pantalla completa con zoom. Si existe una versión grande con el mismo nombre en `assets/zoom/` (2400 × 3600 px), el visor usa esa; si no, usa la normal.

Recomendaciones para las imágenes:

- Formato vertical **2:3** (por ejemplo, 1200 × 1800 px). Las tarjetas y la ficha usan esa proporción.
- Formato `.webp` o `.jpg`, menos de 400 KB cada una.
- Fondo neutro y la pieza centrada, con algo de margen alrededor.

Identificadores de las piezas: `zeus`, `hera`, `poseidon`, `atenea`, `apolo`, `artemisa`, `ares`, `afrodita`, `demeter`, `hermes`.

## Cómo añadir o editar una pieza

Copia un bloque de `productos.js`, cambia su `id` y sus textos, y enlaza sus fuentes con los identificadores de `fuentes.js` (`p1`…`p16` para las primarias, `s1`…`s17` para las secundarias). En los párrafos, `*texto*` se muestra en cursiva y `[1]` o `[S8]` crean una llamada a la fuente correspondiente.
