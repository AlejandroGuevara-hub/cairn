---
id: ADR-0003
tipo: adr
estado: aceptado
fecha: 2026-12-30
fase: 0
---

# ADR-0003: Motor de canvas propio con nodos DOM y conexiones en Canvas 2D

## Contexto

El requisito central es un tablero infinito libre, con miles de nodos, navegación tipo Canva/Figma, capas de foco y, más adelante, medios como imágenes y videos. Los nodos de texto deben ser nítidos, editables y accesibles. Las librerías de grafos orientadas a diagramas suelen imponer modelos de nodos, layouts o limitaciones de escala que no encajan con un espacio de conocimiento libre.

## Decisión

Construir un **motor de viewport propio**:

- Los nodos son tarjetas HTML/React montadas solo si están visibles (virtualización por viewport).
- Las conexiones se dibujan en un `<canvas>` 2D debajo de los nodos, con culling.
- La cámara se aplica como transformación de la capa del mundo y se actualiza fuera del ciclo de React durante pan y zoom.
- Se usa índice espacial y niveles de detalle (LOD) para escalar a miles de nodos.
- WebGL solo se evalúa si Canvas 2D no cumple el presupuesto de rendimiento; requeriría un ADR nuevo.
- Los medios futuros se cargan de forma diferida y los videos se reproducen de uno en uno.

## Alternativas consideradas

| Alternativa | Motivo de descarte |
|---|---|
| **React Flow** | Excelente para diagramas de nodos conectados, pero orientado a un modelo de nodos y aristas con layout propio; no es un lienzo espacial libre con capas y medios a gran escala |
| **SDK de pizarra comercial** | Coste, licencia y dependencia de una caja negra; el usuario quiere auditar y controlar el comportamiento |
| **Solo SVG** | Sencillo al inicio, pero degrada con miles de conexiones y texto |
| **WebGL desde el inicio** | Complejidad prematura para el MVP; Canvas 2D con culling debe bastar para la escala objetivo |

## Consecuencias

**Positivas**

- Control total sobre navegación, capas, LOD y experiencia visual.
- Texto nítido, seleccionable y accesible; mejor integración con React y el editor.
- Sin dependencia estructural de un producto de terceros.

**Negativas y riesgos**

- Más código propio que mantener y probar: coordenadas, culling, selección, arrastre, conexiones.
- Hay que medir rendimiento desde Fase 2, no dejarlo para el final.
- La accesibilidad de las conexiones dibujadas en canvas requiere alternativas de teclado y descripción.

## Relacionados

- [Renderizado y rendimiento](../05_Arquitectura/Renderizado_y_rendimiento.md)
- [Navegación del tablero](../03_Experiencia/Navegacion_del_tablero.md)
- [Presupuestos de rendimiento](../09_Calidad/Presupuestos_de_rendimiento.md)
