---
id: ARQ-004
tipo: nota
estado: vigente
alcance: arquitectura
fase: 0
actualizado: 2026-12-30
---

# Renderizado y rendimiento

## Decisión

Motor de viewport propio, sin librerías de grafos de nodos como React Flow. Ver [ADR-0003](../07_ADRs/ADR-0003-motor-de-canvas-propio.md).

- **Nodos:** tarjetas HTML/React montadas solo si están visibles en el viewport, para texto nítido, selección, accesibilidad y edición.
- **Conexiones:** dibujadas en un elemento `<canvas>` 2D debajo de las tarjetas, con culling por viewport. Las etiquetas de conexión se dibujan en el mismo canvas o en una capa DOM ligera; se decide al implementar.
- **Cámara:** el pan y el zoom se aplican como transformación de la capa del mundo. El motor mantiene la cámara y calcula la porción visible.
- **Capas de foco:** el filtro se aplica antes del render; las conexiones se atenúan u ocultan según sus extremos. Ver [Modelo de capas](../04_Dominio/Modelo_de_capas.md).

## Estrategia de rendimiento

1. **Virtualización por viewport:** solo se montan los nodos cuya caja intersecta el viewport (con un margen de pre-carga).
2. **Índice espacial:** consultas rápidas de nodos visibles. La implementación (R-tree de una librería o estructura propia) se decide tras medir.
3. **Actualización de cámara fuera de React:** durante pan y zoom se evita un `setState` por frame; se actualiza la transformación con `requestAnimationFrame` y se sincroniza el estado de React cuando corresponde.
4. **LOD:** al alejar el zoom, los nodos se simplifican (por ejemplo, sin texto detallado) y las conexiones pueden reducir detalle. El nivel exacto se define en Fase 2.
5. **Canvas 2D:** suficiente para miles de conexiones con culling. WebGL solo se evalúa si las mediciones no cumplen el presupuesto; implicaría un ADR nuevo.
6. **Evitar trabajo por frame:** sin sombras costosas, filtros CSS pesados ni cálculos de layout en cada movimiento.

## Orden de dibujo

- Capa de conexiones (`<canvas>`) debajo.
- Capa de nodos HTML encima, ordenada por `zIndex` y luego por `id` para un orden estable.
- Controles de interfaz y paneles fuera del mundo transformado.

## Medios (post-MVP)

- Los videos no se reproducen todos a la vez: póster o miniatura visible y reproducción bajo demanda de uno solo.
- Al salir del viewport, el reproductor se pausa y se libera.
- Las imágenes se cargan de forma diferida cuando entran en el viewport.

## Qué debe medirse

Los objetivos numéricos están en [Presupuestos de rendimiento](../09_Calidad/Presupuestos_de_rendimiento.md). Como mínimo se medirá:

- FPS promedio durante pan y zoom con la escena de referencia.
- Número de nodos montados frente a nodos totales.
- Tiempo de apertura de un proyecto con miles de nodos.
- Tiempo de guardado en acciones discretas.

## Riesgos

- Montar demasiados nodos a zoom muy alejado. Mitigación: LOD y límites de zoom.
- Re-renders de React por frame. Mitigación: cámara fuera del ciclo de React y selectores de estado.
- Dibujar conexiones fuera de pantalla. Mitigación: índice espacial y culling.

## Preguntas abiertas

- ¿Qué estructura de índice espacial se adopta? Se decide en Fase 2 con una justificación en [Stack](Stack.md).
- ¿Cuál es el umbral exacto de zoom para cada nivel de LOD? Se calibra con la identidad visual y las mediciones.
- ¿Las etiquetas de conexión se dibujan en canvas o en DOM? Se decide en Fase 3 según legibilidad y rendimiento.

## Relacionados

- [ADR-0003](../07_ADRs/ADR-0003-motor-de-canvas-propio.md)
- [Navegación del tablero](../03_Experiencia/Navegacion_del_tablero.md)
- [Presupuestos de rendimiento](../09_Calidad/Presupuestos_de_rendimiento.md)
