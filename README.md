# Super Riso Lab

Riso, fotocopia y stencil para cualquier ilustración. Una sola página, sin servidor: todo se procesa en tu navegador (WebGL2).

- Abre una imagen o un proyecto `.dior` de Diorame (el dibujo se redibuja en vectorial a cualquier tamaño; encuadre con zoom y paneo: mientras te mueves ves la última impresión reencuadrada, y al parar se recalcula a la resolución de tu pantalla) y elige técnica y estilo.
- Las imágenes se encuadran igual (zoom, paneo y proporciones); con un bitmap se indican los ppp efectivos del recorte sobre la hoja elegida. Los SVG se redibujan nítidos.
- Fotocopia en modo Foto: tamaño de la trama (5–80 lpi, deslizador logarítmico) y ángulo de las líneas (0°, 15°, 45°, 75°, 90° y 135°) a la vista.
- «Sin efecto» exporta el dibujo original en alta, sin tratamiento (solo `.dior` y SVG).
- Textura y color de papel, con el sistema de diseño de Diorame.
- Desde Diorame, «Exportar › Super Riso ↗» abre el Lab con tu dibujo y el encuadre que estabas viendo; «‹ Diorame» cierra la pestaña del Lab y vuelve a la de Diorame (si el navegador no la deja cerrar, o abriste el Lab directamente, va a Diorame en la misma pestaña; avisa antes si hay cambios sin exportar).
- Exporta PNG/JPG/WebP a cualquier tamaño de hoja y resolución, tiradas en .zip, planchas riso y vídeo de reimpresión.

Requisitos: un navegador con WebGL2 (Chrome, Edge, Firefox, Safari 15+).

Créditos: motor propio (Dumaker). Papeles Reciclado, Kraft y Verjurado de [ambientCG](https://ambientcg.com) (CC0); Natural, Prensa, Acuarela y Washi generados por código (CC0). Lista de tintas riso: [riso-colors](https://github.com/mattdesl/riso-colors) (MIT, Matt DesLauriers).

Web: https://super-riso.dumaker.com/ · v23.24

Problema conocido: almenas del Rotulador (mitigado en v23.9, aparcado): [docs/known-issues/marker-edges.md](docs/known-issues/marker-edges.md).
