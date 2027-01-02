# Super Riso Lab

Riso, fotocopia y stencil para cualquier ilustración. Una sola página, sin servidor: todo se procesa en tu navegador (WebGL2).

- Abre una imagen o un proyecto `.dior` de Diorame (el dibujo se redibuja en vectorial a cualquier tamaño; encuadre con zoom y paneo: mientras te mueves ves la última impresión reencuadrada, y al parar se recalcula a la resolución de tu pantalla) y elige técnica y estilo.
- Las imágenes se encuadran igual (zoom, paneo y proporciones); con un bitmap se indican los ppp efectivos del recorte sobre la hoja elegida. Los SVG se redibujan nítidos.
- La forma manda: la exportación es siempre la forma elegida arriba, junto a «Abrir». Arranca en «A ↕» o «A ↔», la que mejor va con el dibujo, con el dibujo entero dentro (desde Diorame, en la vista que tenías en DRAW); también hay Libre (la del dibujo o la imagen), 1:1, 4:5, 5:4, 9:16 y 16:9. Lo que queda dentro de la forma y fuera del dibujo (al alejar) es papel; «Ver todo» lo vuelve a encajar entero.
- Todos los ajustes están a la vista en una consola: a la derecha de la hoja o, en vertical y en el móvil, debajo. Cada grupo se pliega y se devuelve al estilo con ↺. Los estilos se ven con tu imagen ya impresa, y puedes guardar los tuyos.
- La salida va al pie: Imagen (Hoja, Redes, 4 tiradas o Planchas) o Animación (Vídeo, GIF o Redes), el formato, la hoja de A6 a A2, donde la pieza ocupa lo máximo sin salirse, o una medida con el lado largo en mm, la resolución y el píxel nítido lo-fi. 4:5 en A4 a 300 ppp = 2480×3100. Con poco sitio sale resumida: se toca para cambiarla.
- «Animar», bajo la hoja, reimprime en bucle ocho tiradas a la velocidad que elijas; lo que se ve es lo que se exporta.
- Fotocopia en tres modos: «Línea» (negro puro), «Trama» (antes «Foto»: trama de líneas; tamaño de 5 a 80 lpi, deslizador logarítmico, y ángulo de 0°, 15°, 45°, 75°, 90° o 135° a la vista) y «Grano» (los grises salen de la densidad del grano de tóner, como una foto fotocopiada; el tamaño de trama baja hasta una mota suelta). Estilo «Foto fotocopiada» y deslizador «Escaneado» para empastar la copia.
- «Original» (antes «Sin efecto») exporta el dibujo original en alta, sin tratamiento (solo `.dior` y SVG).
- Textura y color de papel, con el sistema de diseño de Diorame.
- Desde Diorame, «Exportar › Super Riso ↗» abre el Lab con tu dibujo y el encuadre que estabas viendo; la flecha ‹ de arriba cierra la pestaña del Lab y vuelve a la de Diorame (si el navegador no la deja cerrar, o abriste el Lab directamente, va a Diorame en la misma pestaña; avisa antes si hay cambios sin exportar).
- Exporta PNG/JPG/WebP a cualquier tamaño de hoja y resolución, tiradas en .zip, planchas riso y vídeo de reimpresión. Mientras exporta, los mandos quedan en espera (no se puede cambiar nada a medias) y la lupa enseña exactamente lo que saldrá.
- «Redes» saca la pieza lista para Instagram con el mismo encuadre, sin recortar: JPG de 1440 px de ancho y menos de 8 MB, o la reimpresión en MP4 a 24 fps y menos de 25 Mbit/s (se ve al ritmo elegido). Si la forma no encaja en Instagram, lo avisa.
- En español e inglés, y con papel claro u oscuro: se cambia al tocar «Super Riso Lab», arriba (también `?lang=es|en`; si no, el idioma del navegador).
- La consola está en `nueva/`. Si alguno de sus archivos no llega, la página se abre con la interfaz anterior, completa.

Requisitos: un navegador con WebGL2 (Chrome, Edge, Firefox, Safari 15+).

Créditos: motor propio (Dumaker). Papeles Reciclado, Kraft y Verjurado de [ambientCG](https://ambientcg.com) (CC0); Natural, Prensa, Acuarela y Washi generados por código (CC0). Lista de tintas riso: [riso-colors](https://github.com/mattdesl/riso-colors) (MIT, Matt DesLauriers).

Web: https://super-riso.dumaker.com/ · v24.0

Problema conocido: almenas del Rotulador (mitigado en v23.9, aparcado): [docs/known-issues/marker-edges.md](https://github.com/DrKlanes/super-riso/blob/main/docs/known-issues/marker-edges.md).
