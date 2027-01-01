---
id: EXP-001
tipo: nota
estado: vigente
alcance: experiencia
fase: 0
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
- **Zoom:** rueda con modificador, gesto de pinza en trackpad o controles visibles; debe hacer zoom hacia el punto bajo el puntero, no hacia el centro fijo.
- **Límites:** el tablero es infinito en ambas direcciones; el zoom tiene límites mínimos y máximos para evitar escalas inutilizables.
- **Renderizado:** solo se montan y dibujan los nodos y conexiones visibles en el viewport.

La asignación exacta de gestos y atajos se propone en [Atajos y accesibilidad](Atajos_y_accesibilidad.md) y se aprueba antes de implementarla en Fase 2.

## Estado persistido y estado transitorio

| Estado | ¿Se guarda? | Dónde |
|---|---|---|
| Cámara de cada capa (`x`, `y`, zoom) | Sí | Tabla `layers` de SQLite |
| Capa activa y modo de visualización | Sí | Tabla `settings` de SQLite |
| Nodo seleccionado | No | Estado en memoria de la interfaz |

## Fuera del MVP

- Minimapa.
- Zoom de ajuste automático a todos los nodos o a la selección.
- Inercia o animaciones físicas del pan.
- Vista de pájaro o múltiples tableros por proyecto.

## Preguntas abiertas

- Límites concretos de zoom mínimo y máximo: se calibran en Fase 2.
- ¿La rueda sola desplaza el tablero (propuesta) o hace zoom? Se decide junto con [Atajos y accesibilidad](Atajos_y_accesibilidad.md).
- ¿La transición de cámara de 280 ms con `--ease-out` resulta cómoda en todos los tamaños de tablero? La identidad ya fijó el movimiento en [Tokens](../02_Identidad/Tokens.md); se valida en Fase 2/3.

## Relacionados

- [Capas de foco](Capas_de_foco.md)
- [Nodos y conexiones](Nodos_y_conexiones.md)
- [Estilo del tablero](../02_Identidad/Estilo_del_tablero.md)
- [Tokens](../02_Identidad/Tokens.md)
- [Renderizado y rendimiento](../05_Arquitectura/Renderizado_y_rendimiento.md)
