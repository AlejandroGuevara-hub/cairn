---
id: IDN-006
tipo: nota
estado: vigente
alcance: identidad
fase: 2
actualizado: 2027-01-01
---

# Estilo del tablero

Lenguaje visual del tablero y de sus estados de interacción. Las reglas de comportamiento viven en [Navegación del tablero](../03_Experiencia/Navegacion_del_tablero.md), [Nodos y conexiones](../03_Experiencia/Nodos_y_conexiones.md) y [Capas de foco](../03_Experiencia/Capas_de_foco.md). Esta nota es normativa solo para la **apariencia** definida en Fase 1.

## Principio

**Estructura de Menhir, materia de Grabado, capas de Hito y voz de Nova Round.** El tablero es una lámina enmarcada donde los nodos son fichas de papel y el inspector es una columna de papel. El óxido solo señala lo importante; lo demás se retira.

- Sin puntos, cuadritos ni adornos decorativos: ni `inspector-state`, ni `node-dots`, ni `layer-dot`, ni `save-dot`, ni barras laterales de selección, ni cuadritos junto a etiquetas.
- La retícula de puntos del fondo es una textura de lienzo de baja opacidad, no un adorno de estado; no debe leerse como nodos, controles ni indicadores.
- Todo elemento visible cumple una función: marca, navegación, estado, contenido o control.

## Lienzo y marco

- La ventana de la app usa fondo `--color-app`, marco de `5px` de radio y sombra de ventana.
- El tablero vive dentro de un lienzo enmarcado con borde de `2px` en `--color-text` y radio `0`. En el prototipo deja márgenes de `18px` arriba/abajo, `18px` a la izquierda y `16px` a la derecha.
- Fondo del lienzo: `--color-canvas`, patrón `--canvas-pattern` (brillo cálido de óxido y retícula de puntos de `6px` a baja opacidad) y viñeta `--color-canvas-vignette`.
- El inspector ocupa una columna fija a la derecha de `356px` (`286px` en ventanas estrechas); el lienzo se adapta al espacio restante.
- La cápsula de capas flota arriba a la izquierda (`top: 32px`, `left: 34px` en el prototipo) y el chip de zoom arriba a la derecha (`top: 32px`, `right: 32px`); ambos van sobre el lienzo, no dentro del flujo.

## Nodos

Los nodos son fichas de papel:

- Fondo `--color-node-bg`, texto `--color-node-text`, borde de `1px` `--color-node-border`, radio `0`.
- Sombra dura `--shadow-node` (`4px 4px 0`), sin desenfoque.
- Kicker en JetBrains Mono, mayúsculas, `--color-node-kicker`, tracking `0.12em`.
- Título en Nova Round 400; tamaño fluido según `--node-title-size` (hub con `--node-title-size-hub`), interlínea `1.1`, tracking `-0.015em`.
- Metadatos en `--color-node-muted`.
- Sin radios suaves, sin sombras difusas, sin iconos o puntos ornamentales dentro de la ficha.

### Estados de nodo

| Estado | Tratamiento visual |
|---|---|
| Reposo | Papel, borde fino y sombra dura |
| Hover | Borde `--color-node-hover-border` |
| Foco de teclado | Contorno de `2px` `--color-focus`, offset `3px` |
| Seleccionado | Fondo `--color-node-selected-bg`, borde y anillo de `2px` `--color-accent-boundary`, sombra dura de selección en óxido |
| Atenuado | Opacidad `--dim-opacity` (`0.15`); no se convierte en texto de lectura |
| Oculto | No se monta ni se dibuja |

La selección no usa barra lateral, ni punto, ni insignia adicional. En modo atenuado, el nodo seleccionado conserva su tratamiento completo para que la selección siga siendo visible.

## Conexiones y etiquetas

- Trazo de `1.5px` en `--color-edge`, curvas suaves; radio del trazo redondeado solo si mejora la lectura.
- Etiquetas en JetBrains Mono, mayúsculas, `8.5px` de referencia, tracking `0.08em`, color `--color-edge-label`, situadas junto al punto medio de la curva sin tapar nodos.
- Conexión o etiqueta resaltada: `--color-edge-lit`.
- Fuera de foco: opacidad `--edge-dim-opacity` (`0.1`) si el modo es atenuar; no se dibuja si el modo es ocultar.
- No hay puntas de flecha ornamentales; si en Fase 2/3 la dirección necesita un marcador funcional, se diseña con el mismo lenguaje duro y se documenta aquí.

## Cápsula de capas

Hereda de Hito la cápsula flotante, pero con la materia de Grabado y sin adornos:

- Cápsula horizontal de `42px` de alto, radio `999px`, fondo `--color-layers-bg` con desenfoque de `16px`, borde `1px` `--color-border` y sombra de capas.
- En el prototipo de identidad contiene **Todo**, **Lógica**, **Diseño** y el conmutador **Atenuar / Ocultar** como muestra visual. En el MVP solo existe la capa **General** y no hay gestión de capas: la cápsula de la app muestra la etiqueta **Capa** y la capa activa **General** sin controles de gestión, sin puntos ni contadores.
- Cuando exista interfaz de capas (post-MVP), los botones de capa usarán Nova Round `0.72rem`, padding compacto, radio `999px`; inactivo en `--color-text-muted`; hover con `--color-surface` y `--color-text`; activo con `--color-surface-2`, borde `--color-border` y `--color-text`.
- El conmutador de atenuación, cuando exista, será una pastilla interior de bajo contraste con botones de `0.64rem`; el estado activo se distingue por pastilla y texto, no por un punto.
- Foco de teclado visible con `--color-focus`; área interactiva mínima de 32 px de alto; nombres accesibles en cada botón.

## Inspector de papel

- Columna de fondo `--color-inspector-bg`, texto `--color-inspector-text`, borde izquierdo `--color-inspector-border`; radio `0`.
- Cabecera con etiqueta «Nodo seleccionado» en JetBrains Mono 500 y título en Nova Round 400, `1.42rem`, tracking `-0.02em`.
- Tags en mayúsculas, sin relleno, con borde fino `--color-inspector-border`.
- Pestañas **Editar** y **Vista previa** en una cuadrícula de dos columnas, JetBrains Mono `0.61rem`, mayúsculas, tracking `0.08em`; inactivas en `--color-inspector-muted`; activa con fondo `--color-accent` y texto `--color-accent-contrast`.
- Editor: JetBrains Mono `0.73rem`, interlínea `1.72`.
- Vista previa: Nova Round `0.83rem`, interlínea `1.65`; enlaces en `--color-accent-strong`; citas con borde izquierdo de `3px` en `--color-accent-boundary`; énfasis sin negrita sintética, con tinta completa y subrayado óxido.
- Pie del inspector en JetBrains Mono con mayúsculas y tracking `0.04em`, texto plano; nunca un punto parpadeante ni un indicador decorativo de guardado.

## Barra superior y barra de estado

- Barra superior de `56px`, fondo `--color-chrome`: símbolo óxido, nombre **Cairn** en Nova Round 400 mayúsculas, migas en JetBrains Mono mayúsculas y acciones técnicas en mono.
- El chip «Local» va sin relleno y con texto de acento; el avatar es un cuadrado sin radio con la inicial en Nova Round.
- La barra de estado es plana, con texto pequeño en mayúsculas; comunica «Guardado local», capas/nodos y versión. Sin puntos, sin cuadritos y sin iconos decorativos.

## Movimiento

- Hover y cambios de borde: `--duration-fast` (`120ms`).
- Atenuar u ocultar capas: `--duration-base` (`180ms`), solo opacidad.
- Cambio de tema: `--duration-theme` (`350ms`) en colores de fondo y texto.
- Zoom de cámara: `--duration-camera` (`280ms`) con `--ease-out`.
- El foco visible no se anima y aparece de inmediato.
- Sin rebotes, sin elásticos, sin inercia y sin animaciones de entrada.
- Con `prefers-reduced-motion: reduce`, todas las duraciones son `0ms` y la cámara cambia sin animación.

## Niveles de detalle y zoom

Los umbrales se calibraron en Fase 2 con [Renderizado y rendimiento](../05_Arquitectura/Renderizado_y_rendimiento.md) y la [Evidencia de Fase 2](../09_Calidad/Evidencia_Fase_2.md). Reglas visuales:

1. Al alejar, se ocultan primero etiquetas de conexión y metadatos; después el kicker. En Fase 2: LOD `full` desde zoom `0.6`, `compact` desde `0.4` (sin metadatos) y `minimal` por debajo (sin metadatos ni kicker).
2. Los nodos lejanos conservan papel, título y borde; no se sustituyen por puntos, cuadrados ni cajas vacías.
3. Nunca se desenfoca el texto para simular lejanía.
4. La selección, la cápsula de capas y el inspector mantienen su legibilidad en todos los niveles.
5. Los límites de zoom se fijaron en Fase 2: mínimo `0.2` (20 %) y máximo `3.0` (300 %).

## Lista rápida de verificación

- ¿Hay algún punto, cuadrito o línea que no comunique estado, contenido o control? Elimínalo.
- ¿El nodo parece papel y el inspector una columna editorial, no una tarjeta flotante?
- ¿El óxido aparece solo en acciones, selección, foco o énfasis?
- ¿El texto cumple AA y el foco de teclado es visible?
- ¿La interfaz se entiende sin depender del color?
- ¿Todo movimiento tiene propósito y se anula con `prefers-reduced-motion`?

## Relacionados

- [Identidad visual](Identidad_visual.md)
- [Tokens](Tokens.md)
- [Tipografía](Tipografia.md)
- [Marca](Marca.md)
- [Dirección aprobada](direccion-elegida/index.html)
- [Navegación del tablero](../03_Experiencia/Navegacion_del_tablero.md)
- [Nodos y conexiones](../03_Experiencia/Nodos_y_conexiones.md)
- [Capas de foco](../03_Experiencia/Capas_de_foco.md)
- [Atajos y accesibilidad](../03_Experiencia/Atajos_y_accesibilidad.md)
