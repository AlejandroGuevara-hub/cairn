---
id: INI-001
tipo: moc
estado: vigente
alcance: inicio
fase: 3
actualizado: 2027-01-01
---

# Cairn — Inicio

**Cairn** es una aplicación de escritorio local-first para convertir proyectos en mapas visuales navegables. Cada proyecto es un tablero infinito de nodos y conexiones; el usuario decide dónde ubicarlos, cómo relacionarlos y qué contenido guardar en ellos. El nombre viene de los *cairns*, montones de piedras que marcan una ruta en el terreno.

Este baúl es la **documentación normativa** de Cairn. La Fase 0 creó el baúl, la Fase 1 cerró la identidad visual y la Fase 2 entregó el esqueleto navegable en Tauri 2 con código en `src/` y `src-tauri/`.

## Estado rápido

- **Fase actual:** Fase 2 completada (esqueleto navegable en Tauri 2); Fase 3 pendiente de iniciar.
- **Siguiente fase:** Fase 3 — MVP funcional en Windows: proyectos CRUD, nodos y conexiones, editor Markdown y autosave.
- **Repositorio:** público, licencia MIT, rama `main`; Rust y Build Tools ya instalados.
- Detalle, evidencia y pendientes en [Estado del proyecto](Estado_del_proyecto.md) y [Evidencia de Fase 2](../09_Calidad/Evidencia_Fase_2.md).

## Mapa del baúl

| Carpeta | Qué contiene | Punto de entrada |
|---|---|---|
| `00_Inicio` | Mapa, estado, reglas del baúl y glosario | Este archivo |
| `01_Producto` | Visión, alcance, no-objetivos, usuarios y casos de uso | [Visión](../01_Producto/Vision.md) |
| `02_Identidad` | Marca, logo, paleta, tipografía, tokens y lenguaje del tablero (Fase 1, aprobada) | [Identidad visual](../02_Identidad/Identidad_visual.md) |
| `03_Experiencia` | Navegación, nodos, conexiones, capas, editor y accesibilidad | [Navegación del tablero](../03_Experiencia/Navegacion_del_tablero.md) |
| `04_Dominio` | Entidades, reglas del grafo, capas y portabilidad | [Modelo de dominio](../04_Dominio/Modelo_de_dominio.md) |
| `05_Arquitectura` | Stack, persistencia, renderizado, seguridad y empaquetado | [Visión general](../05_Arquitectura/Vision_general.md) |
| `06_Roadmap` | Fases, criterios de aceptación del MVP y post-MVP | [Roadmap](../06_Roadmap/Roadmap.md) |
| `07_ADRs` | Decisiones de arquitectura con contexto y consecuencias | [ADR-0001](../07_ADRs/ADR-0001-shell-tauri-2.md) |
| `08_IA` | Contrato para agentes, orden de lectura, auditoría y registro | [Contrato para agentes](../08_IA/Contrato_para_agentes.md) |
| `09_Calidad` | Pruebas y presupuestos de rendimiento | [Estrategia de pruebas](../09_Calidad/Estrategia_de_pruebas.md) |
| `10_Referencias` | Apps de inspiración y qué tomar de cada una | [Referencias visuales](../10_Referencias/Referencias_visuales.md) |
| `_plantillas` | Plantillas de nota, ADR y auditoría | [Plantilla de nota](../_plantillas/Plantilla_nota.md) |

## Por dónde empezar

- **Si vas a auditar o programar:** [Contrato para agentes](../08_IA/Contrato_para_agentes.md) → [Orden de lectura](../08_IA/Orden_de_lectura.md).
- **Si vas a diseñar o aplicar la identidad:** [Visión](../01_Producto/Vision.md) → [Referencias visuales](../10_Referencias/Referencias_visuales.md) → [Identidad visual](../02_Identidad/Identidad_visual.md) → [Marca](../02_Identidad/Marca.md) → [Tipografía](../02_Identidad/Tipografia.md) → [Tokens](../02_Identidad/Tokens.md) → [Estilo del tablero](../02_Identidad/Estilo_del_tablero.md).
- **Si vas a tocar datos o persistencia:** [Modelo de dominio](../04_Dominio/Modelo_de_dominio.md) → [Reglas del grafo](../04_Dominio/Reglas_del_grafo.md) → [Persistencia y autosave](../05_Arquitectura/Persistencia_y_autosave.md).
- **Si vas a tocar el tablero:** [Navegación del tablero](../03_Experiencia/Navegacion_del_tablero.md) → [Renderizado y rendimiento](../05_Arquitectura/Renderizado_y_rendimiento.md) → [Presupuestos de rendimiento](../09_Calidad/Presupuestos_de_rendimiento.md).

## Reglas del baúl

1. Cada tema vive en una sola nota canónica; las demás notas enlazan, no copian reglas.
2. Toda nota declara su estado en el frontmatter: `vigente`, `propuesto` o `pendiente`.
3. Un cambio de comportamiento o de decisión actualiza su nota y, si aplica, un ADR.
4. Si algo no está definido, se deja como pregunta abierta; no se inventa una regla.
5. Las notas se escriben en español. Los nombres de archivo no llevan tildes ni espacios.

Detalles en [Cómo usar el baúl](Como_usar_el_baul.md).
