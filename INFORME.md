# Informe: v24.0, la consola por defecto

Rama `estreno`, dos commits (`3abda9e` y `ca6c6d5`) sobre `main`. Sin fusionar ni publicar.

## Qué cambia
- **Interruptor.** La consola sale siempre. Si falta cualquiera de sus archivos de `nueva/`, o todos, sale la interfaz anterior completa. La anterior se puede abrir a mano, solo esa vez; nada lo recuerda.
- **Sin parpadeo.** El tema guardado y el fondo se ponen antes que los estilos anteriores. En oscuro asomaba un fotograma con el negro de antes: corregido.
- **Iconos.** Los de `nueva/` en la pestaña y en la pantalla de inicio, para las dos interfaces.
- **Color del navegador.** El de la mesa: `#e9e6df` en claro y `#111110` en oscuro. Cambia con el tema.
- **Versión.** v24.0 en todas partes. En la página sale de un solo sitio. En el panel del Lab, la cabecera tapaba media línea de la versión: ahora se lee entera.
- **La hoja en el móvil.** Con dibujos verticales o cuadrados, y con cualquiera en pantallas bajas, salía descentrada y tapada por los botones. Ahora va siempre encima de ellos, entera y centrada.
- **README** al día.

## Comprobado
Chrome de escritorio, con pantalla táctil simulada para el móvil.

| Qué | Resultado |
|---|---|
| Imagen exportada, en Riso, Fotocopia y Stencil | idéntica byte a byte a la publicada |
| Vídeo MP4, GIF y Redes, en las tres técnicas | idéntico, o con la misma variación mínima que la página publicada tiene entre dos aperturas |
| Abrir directo y desde Diorame, en claro y en oscuro | ningún fotograma con otro fondo |
| Desde Diorame, con dibujo y encuadre | mismo dibujo y mismo encuadre que la publicada; al volver, se cierra la pestaña |
| Estilos, tema, idioma y últimos ajustes guardados en v23.52 | se abren igual y se aplican |
| Español e inglés | completos |
| Móvil de 390 px | con toques simulados: abrir, encuadrar, comparar, lupa, estilos, tintas, animar y los seis tipos de exportación; con el ratón, los 59 ajustes |
| La hoja a 390 × 664, 390 × 780 y 412 × 915, y en seis pantallas más, con las ocho formas | entera y sin nada encima; en el móvil en vertical, centrada |

## Diferencias que conviene saber
- La consola no lleva los textos de ayuda que la interfaz anterior enseñaba al pasar por un rótulo o al tocarlo.
- No comprobado en esta ronda: un móvil real y Safari.

## Volver atrás en un paso
Con la versión ya en `main`, deshacer sus dos commits y subirlo:

```
git revert --no-edit 7b28048..ca6c6d5 && git push
```

La página queda como estaba, en v23.52. Los estilos guardados siguen valiendo: el formato no cambia. Vale si `estreno` entra en `main` sin commit de fusión (`git merge --ff-only`); con commit de fusión, se deshace ese con `git revert -m 1`.
