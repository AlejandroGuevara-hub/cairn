---
id: IDN-002
tipo: nota
estado: vigente
alcance: identidad
fase: 1
actualizado: 2027-01-01
---

# Dirección aprobada: Menhir + Grabado + Nova Round

Prototipo interactivo de la identidad visual aprobada de Cairn. El usuario eligió **Menhir** como base y pidió combinar la paleta y el fondo de Grabado, la cápsula de capas de Hito y **Nova Round** como fuente principal. Esta carpeta conserva la referencia viva de esa dirección.

- [Abrir la identidad aprobada](index.html)
- [Volver a la galería de propuestas](../propuestas/index.html)
- [Ver el style tile](../assets/style-tile.svg)
- [Leer la identidad normativa](../Identidad_visual.md)

## Qué toma de cada propuesta

- **Menhir:** estructura de lámina enmarcada, inspector columnar, jerarquía en mayúsculas, geometría recta y detalles duros.
- **Grabado:** paleta cálida de tinta, papel, óxido y verdigrís; nodos de papel con tinta oscura; inspector de papel; fondo del tablero con retícula tenue, brillo cálido y variante clara de papel.
- **Hito:** selector de capas flotante en cápsula, arriba a la izquierda del tablero, con Todo, Lógica, Diseño y el conmutador Atenuar/Ocultar.
- **Nova Round:** voz principal en logotipo, titulares, controles, nodos e inspector; JetBrains Mono para editor, metadatos, etiquetas y código.

## Qué se elimina

Se retiran los adornos de puntos y cuadritos que no resultaban cómodos:

- `inspector-state` en la cabecera del inspector.
- `node-dots` en los nodos.
- `layer-dot` en los botones de capa.
- `save-dot` y `status-dot` en el pie del inspector y la barra de estado.
- El cuadrito previo al eyebrow y la barra lateral del nodo seleccionado.

Se conservan solo los elementos funcionales: logo, swatches de paleta, etiquetas, controles de tema, zoom, capas e inspector. La retícula del fondo pertenece a la textura del lienzo de Grabado.

## Ajustes de accesibilidad del prototipo

- Se añadieron tokens de frontera para que selección, hover y foco mantengan al menos 3:1 sobre lienzo y papel.
- El texto de acento sobre papel usa la variante fuerte; el acento de relleno se reserva para botones y pestañas activas.
- Nova Round no tiene negrita: la vista previa enfatiza con tinta completa y subrayado óxido, sin negrita sintética.
- El foco de teclado es visible y no se anima.

Los valores definitivos están en [tokens.css](../assets/tokens.css) y [Tokens](../Tokens.md).

## Cómo revisarla

- Abrir [index.html](index.html) directamente o desde la galería.
- Alternar **Oscuro** y **Claro** en la barra superior; también funciona `?theme=light`.
- Probar **Todo / Lógica / Diseño** y **Atenuar / Ocultar** en la cápsula flotante.
- Seleccionar nodos, editar Markdown y abrir **Vista previa**.

**Estado:** identidad aprobada el 2027-01-01. Las reglas normativas están en [Identidad visual](../Identidad_visual.md), [Marca](../Marca.md), [Tipografía](../Tipografia.md), [Tokens](../Tokens.md) y [Estilo del tablero](../Estilo_del_tablero.md).

## Relacionados

- [Propuestas originales](../propuestas/README.md)
- [Identidad visual](../Identidad_visual.md)
- [Style tile](../assets/style-tile.svg)
- [Estado del proyecto](../../00_Inicio/Estado_del_proyecto.md)
- [Registro de cambios](../../08_IA/Registro_de_cambios.md)
