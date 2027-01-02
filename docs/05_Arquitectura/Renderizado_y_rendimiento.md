---
id: ARQ-004
tipo: nota
estado: vigente
alcance: arquitectura
fase: 2
actualizado: 2027-01-01
---

# Renderizado y rendimiento

## Decisión

Motor de viewport propio, sin librerías de grafos de nodos como React Flow. Ver [ADR-0003](../07_ADRs/ADR-0003-motor-de-canvas-propio.md).

- **Nodos:** tarjetas HTML/React montadas solo si están visibles en el viewport, para texto nítido, selección, accesibilidad y edición.
- **Conexiones:** se dibujarán en un elemento `<canvas>` 2D debajo de las tarjetas, con culling por viewport. En Fase 2 existe la capa `<canvas>` vacía preparada; el dibujo llega en Fase 3.
- **Cámara:** el pan y el zoom se aplican como transformación de la capa del mundo. El motor mantiene la cámara y calcula la porción visible.
- **Capas de foco:** el filtro se aplicará antes del render; las conexiones se atenúan u ocultan según sus extremos. Ver [Modelo de capas](../04_Dominio/Modelo_de_capas.md).

## Implementación de Fase 2

- [`src/domain/board.ts`](../../src/domain/board.ts) contiene la matemática pura de cámara, límites de zoom, LOD y culling.
- [`src/app/components/BoardViewport.tsx`](../../src/app/components/BoardViewport.tsx) aplica la transformación del mundo fuera del ciclo de React con `requestAnimationFrame`; el estado de React solo cambia cuando cambia el conjunto de nodos montados.
- **Pan:** arrastrar el fondo; actualiza la cámara y aplica la transformación en el siguiente fotograma.
- **Zoom:** `Ctrl` + rueda/pinza hacia el punto bajo el puntero y controles visibles; la rueda sola no se captura en Fase 2.
- **Límites de zoom:** `0.2` a `3.0` (`MIN_ZOOM`, `MAX_ZOOM`).
- **LOD:** `full` desde `0.6` (metadatos y kicker visibles), `compact` desde `0.4` (oculta metadatos) y `minimal` por debajo (oculta metadatos y kicker). El papel, el título y el borde se conservan.
- **Culling:** filtro lineal por rectángulo visible con margen de precarga del 12 %; el número de nodos montados se muestra en la insignia de desarrollo cuando se usa la escena sintética.
- **Escena de desarrollo:** [`src/application/devScene.ts`](../../src/application/devScene.ts) genera 2,000 nodos deterministas solo si `VITE_CAIRN_DEV_SCENE=1` (o `?scene` en desarrollo). No se persiste ni se incluye como dato de usuario.

## Estrategia de rendimiento

1. **Virtualización por viewport:** solo se montan los nodos cuya caja intersecta el viewport, con un margen de precarga.
2. **Índice espacial:** se decidió no adoptar una librería todavía; el filtrado lineal con 2,000 nodos cumple el presupuesto inicial. Se reevalúa con conexiones, miles de nodos y escenas de estrés en Fase 3.
3. **Actualización de cámara fuera de React:** durante pan y zoom se evita un `setState` por frame; se actualiza la transformación con `requestAnimationFrame` y se sincroniza el estado de React cuando cambia la lista de nodos visibles.
4. **LOD:** al alejar el zoom, se ocultan primero etiquetas de conexión y metadatos; después el kicker. Los nodos lejanos conservan papel, título y borde.
5. **Canvas 2D:** suficiente para miles de conexiones con culling. WebGL solo se evalúa si las mediciones no cumplen el presupuesto; implicaría un ADR nuevo.
6. **Evitar trabajo por frame:** sin sombras difusas en nodos ni filtros CSS pesados en el mundo; la transformación usa `translate3d` y `scale`.

## Orden de dibujo

- Capa de conexiones (`<canvas>`) debajo.
- Capa de nodos HTML encima, ordenada por `zIndex` y luego por `id` para un orden estable.
- Controles de interfaz y paneles fuera del mundo transformado.

## Medición de Fase 2

Con la escena de desarrollo de 2,000 nodos en el equipo de referencia (Windows 11, Intel Core i5-1235U, 7.7 GB de RAM, Intel UHD Graphics, WebView2 `159.0.4402.78`):

- Pan continuo de 5 s: **60.18 FPS promedio**, 332 fotogramas en 5,516.8 ms.
- Nodos montados a zoom 72 %: 20–29 de 2,000.
- A zoom 25 %: 121 nodos montados, LOD `minimal`.
- Límites y umbrales calibrados y documentados arriba.

La medición completa con la escena típica de 2,000 nodos y 2,500 conexiones queda para Fase 3. El detalle del entorno y de las pruebas está en [Evidencia de Fase 2](../09_Calidad/Evidencia_Fase_2.md).

## Medios (post-MVP)

- Los videos no se reproducen todos a la vez: póster o miniatura visible y reproducción bajo demanda de uno solo.
- Al salir del viewport, el reproductor se pausa y se libera.
- Las imágenes se cargan de forma diferida cuando entran en el viewport.

## Riesgos

- Montar demasiados nodos a zoom muy alejado. Mitigación: LOD y límites de zoom.
- Re-renders de React por frame. Mitigación: cámara fuera del ciclo de React y estado de nodos visibles solo cuando cambia el conjunto.
- Dibujar conexiones fuera de pantalla. Mitigación: índice espacial cuando las mediciones lo exijan.

## Preguntas abiertas

- ¿Qué estructura de índice espacial se adopta si el culling lineal deja de cumplir el presupuesto? Se decide con mediciones de Fase 3.
- ¿Las etiquetas de conexión se dibujan en canvas o en DOM? Se decide en Fase 3 según legibilidad y rendimiento.
- ¿Se mantienen los umbrales de LOD `0.6`/`0.4` con conexiones y contenido Markdown real? Se valida en Fase 3.

## Relacionados

- [ADR-0003](../07_ADRs/ADR-0003-motor-de-canvas-propio.md)
- [Navegación del tablero](../03_Experiencia/Navegacion_del_tablero.md)
- [Presupuestos de rendimiento](../09_Calidad/Presupuestos_de_rendimiento.md)
- [Evidencia de Fase 2](../09_Calidad/Evidencia_Fase_2.md)
