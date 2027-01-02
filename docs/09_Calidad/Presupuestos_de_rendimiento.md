---
id: CAL-002
tipo: nota
estado: propuesto
alcance: calidad
fase: 2
actualizado: 2027-01-01
---

# Presupuestos de rendimiento

> **Estado: propuesto.** Son objetivos iniciales para medir en Fase 2 y Fase 3. Se confirman o ajustan con datos reales; si no se cumplen, se documenta la causa y la mitigación antes de cerrar la fase.

## Escena de referencia

- **Escena típica:** 2,000 nodos de texto y 2,500 conexiones, con capas de foco y contenido Markdown variado.
- **Escena de estrés:** 5,000 nodos y 6,000 conexiones.
- **Equipo de referencia:** el equipo Windows 11 de desarrollo del usuario; se registran CPU, RAM, GPU y versión de WebView2 al medir.

Los datos de la escena se generan de forma sintética y reproducible; no se commitean.

## Objetivos iniciales

| Área | Objetivo | Cómo se mide |
|---|---|---|
| Pan y zoom (escena típica) | ≥ 55 FPS promedio y sin pausas perceptibles (> 100 ms) | Perfil de rendimiento durante 10 s de recorrido continuo |
| Pan y zoom (estrés) | ≥ 30 FPS promedio con LOD activo | Igual, con la escena de estrés |
| Virtualización | Solo se montan nodos visibles más un margen de pre-carga; 0 nodos fuera del viewport montados | Inspección del DOM y contador del motor |
| Apertura de proyecto típico | ≤ 2 s hasta tablero interactivo | Medición de tiempo desde clic hasta primer frame estable |
| Guardado de acción discreta | ≤ 100 ms en condiciones normales, sin bloquear la interacción | Registro de tiempos del `SaveCoordinator` |
| Escritura Markdown | Sin retraso perceptible al teclear en notas de hasta 10,000 caracteres | Prueba manual y perfil de eventos |
| Memoria | Se registra línea base; el techo se fija tras las primeras mediciones | Administrador de tareas y herramientas de desarrollo |

## Reglas de medición

- Medir sobre una build de producción o lo más cercana posible; no usar `npm run tauri dev` como única referencia.
- Repetir cada medición al menos tres veces y anotar el resultado medio y el peor caso.
- Anotar entorno, fecha, escena y build usados.
- Los resultados se registran en el informe de cierre de la fase o en una nota enlazada desde [Estado del proyecto](../00_Inicio/Estado_del_proyecto.md).
- Si un objetivo no se cumple, se propone una mitigación (más LOD, ajuste de render, índice espacial, etc.) y, si cambia la arquitectura, un ADR.

## Límites conocidos

- Canvas 2D con culling debe bastar para la escena de referencia; WebGL solo se evalúa si falla.
- Los videos post-MVP se reproducen de uno en uno y se liberan al salir del viewport.
- El debounce de autosave puede perder los últimos cambios no confirmados ante un cierre forzado; no es un problema de rendimiento sino la contrapartida aceptada de no bloquear la escritura.

## Primera medición (Fase 2)

En la escena de desarrollo de 2,000 nodos, sin conexiones todavía, se midió un pan continuo de 5 s con **60.18 FPS promedio** y 20–29 nodos montados de 2,000 a zoom 72 %. El culling dejó 121 nodos montados a zoom 25 % con LOD `minimal`. El entorno completo y el método están en [Evidencia de Fase 2](Evidencia_Fase_2.md).

Esta medición valida la base del motor y el presupuesto de pan/zoom para nodos; la escena típica completa con 2,500 conexiones, capas y Markdown variado, y la escena de estrés de 5,000 nodos y 6,000 conexiones, se miden en Fase 3. La herramienta de perfilado de referencia será DevTools de WebView2 y el contador de nodos montados de la escena de desarrollo.

## Preguntas abiertas

- ¿Los objetivos de FPS y apertura se confirman tal cual antes de Fase 3? La medición de nodos de Fase 2 es favorable; falta la escena completa.
- ¿Cuál es el techo de memoria aceptable en reposo y con la escena típica? Se fija tras medir en Fase 3.
- ¿Qué estructura de índice espacial se adopta si el culling lineal deja de cumplir el presupuesto? Se decide con mediciones de Fase 3.

## Relacionados

- [Renderizado y rendimiento](../05_Arquitectura/Renderizado_y_rendimiento.md)
- [Estrategia de pruebas](Estrategia_de_pruebas.md)
- [ADR-0003](../07_ADRs/ADR-0003-motor-de-canvas-propio.md)
