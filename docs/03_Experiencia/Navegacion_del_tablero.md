---
id: EXP-001
tipo: nota
estado: vigente
alcance: experiencia
fase: 2
actualizado: 2027-01-01
---

# Navegación del tablero

## Decisiones confirmadas

- Cada proyecto tiene **un solo tablero infinito**. No hay tableros separados por rama.
- El menú lateral permite cambiar de **capa de foco** para ver un subconjunto del mismo tablero; no cambia de tablero. Ver [Capas de foco](Capas_de_foco.md).
- La navegación debe sentirse como en Canva, Figma o Miro: se recorre el espacio arrastrando el fondo, con zoom suave y sin saltos.
- El usuario debe poder **desplazarse y hacer zoom** en el MVP.
- La posición de la cámara y el zoom se guardan por capa, de modo que al volver a un proyecto o a una capa se recupera la vista donde estaba.
- El tablero debe soportar miles de nodos con la estrategia de [Renderizado y rendimiento](../05_Arquitectura/Renderizado_y_rendimiento.md).

## Comportamiento del viewport

El tablero usa coordenadas de mundo (`x`, `y`); la cámara define qué porción se ve mediante su posición y su zoom. Los nodos viven en el mundo, no en coordenadas de pantalla.

- **Pan:** arrastrar el fondo del tablero con el botón principal.
- **Zoom:** `Ctrl` + rueda o pinza en trackpad y controles visibles; el zoom se hace hacia el punto bajo el puntero, no hacia el centro fijo.
- **Límites:** el tablero es infinito en ambas direcciones; el zoom se limita a `0.2`–`3.0` en Fase 2.
- **Renderizado:** solo se montan y dibujan los nodos y conexiones visibles en el viewport, con un margen de precarga del 12 %.
- **LOD:** `full` desde zoom `0.6`, `compact` desde `0.4` ocultando metadatos y `minimal` por debajo ocultando también el kicker; papel, título y borde permanecen.
- **Implementación:** [`src/domain/board.ts`](../../src/domain/board.ts) y [`src/app/components/BoardViewport.tsx`](../../src/app/components/BoardViewport.tsx). Medición inicial en [Evidencia de Fase 2](../09_Calidad/Evidencia_Fase_2.md).

En Fase 2 se implementaron solo los gestos confirmados aquí. La rueda sola para desplazar y los atajos de [Atajos y accesibilidad](Atajos_y_accesibilidad.md) siguen como propuesta pendiente de aprobación antes de Fase 3.

## Estado persistido y estado transitorio

| Estado | ¿Se guarda? | Dónde |
|---|---|---|
| Cámara de cada capa (`x`, `y`, zoom) | Sí | Tabla `layers` de SQLite; guardado con debounce de 500 ms y volcado al salir del tablero |
| Capa activa y modo de visualización | Sí | Tabla `settings` de SQLite; la capa activa inicial es “General” |
| Nodo seleccionado | No | Estado en memoria de la interfaz |

## Fuera del MVP

- Minimapa.
- Zoom de ajuste automático a todos los nodos o a la selección.
- Inercia o animaciones físicas del pan.
- Vista de pájaro o múltiples tableros por proyecto.

## Preguntas abiertas

- La rueda sola para desplazar y la tabla de atajos de [Atajos y accesibilidad](Atajos_y_accesibilidad.md) siguen como propuesta; se aprueban antes de implementarse en Fase 3.
- ¿Se ajustan los límites de zoom `0.2`–`3.0` o los umbrales LOD `0.6`/`0.4` al añadir conexiones y contenido Markdown real? Se valida en Fase 3.
- ¿La transición de cámara de 280 ms con `--ease-out` resulta cómoda en todos los tamaños de tablero? Se aplica en los botones de zoom y se valida en Fase 3.
- El cierre de ventana no vacía todavía la cola de cámara; la intercepción se implementa en Fase 3.

## Relacionados

- [Capas de foco](Capas_de_foco.md)
- [Nodos y conexiones](Nodos_y_conexiones.md)
- [Estilo del tablero](../02_Identidad/Estilo_del_tablero.md)
- [Tokens](../02_Identidad/Tokens.md)
- [Renderizado y rendimiento](../05_Arquitectura/Renderizado_y_rendimiento.md)
