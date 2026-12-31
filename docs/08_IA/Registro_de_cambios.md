---
id: IA-005
tipo: nota
estado: vigente
alcance: agentes
fase: 0
actualizado: 2026-12-30
---

# Registro de cambios

Bitácora cronológica de los cambios relevantes del proyecto. No sustituye al historial de Git: sirve para que una persona o una IA entiendan qué se hizo en cada fase, qué documentos se tocaron y con qué evidencia.

## Reglas

- Cada fase agrega filas; las anteriores no se borran.
- Si un cambio se revierte, se añade una fila nueva que lo indique.
- La evidencia puede ser un tag, un rango de commits o una lista de archivos; el detalle exacto está en `git log`.
- Los cambios de código de fases posteriores se registran por bloque funcional, no por cada línea.

## Registro

| Fecha | Fase | Cambio | Evidencia |
|---|---|---|---|
| 2026-12-30 | 0 | Repositorio público creado con README, licencia MIT y `.gitignore` | Commit `714550c` en `main` |
| 2026-12-30 | 0 | Estructura del baúl, mapa de contenido, estado, reglas de uso y glosario | `docs/00_Inicio/` |
| 2026-12-30 | 0 | Producto: visión, alcance, no objetivos, usuarios y casos de uso | `docs/01_Producto/` |
| 2026-12-30 | 0 | Identidad visual abierta como pendiente para Fase 1 | `docs/02_Identidad/` |
| 2026-12-30 | 0 | Experiencia: navegación, nodos y conexiones, capas, editor y atajos propuestos | `docs/03_Experiencia/` |
| 2026-12-30 | 0 | Dominio: modelo, reglas del grafo, capas, portabilidad y medios propuestos | `docs/04_Dominio/` |
| 2026-12-30 | 0 | Arquitectura: capas, stack, persistencia, renderizado, seguridad y empaquetado | `docs/05_Arquitectura/` |
| 2026-12-30 | 0 | Roadmap, criterios de aceptación del MVP y agenda post-MVP | `docs/06_Roadmap/` |
| 2026-12-30 | 0 | ADRs 0001 a 0007 aceptados | `docs/07_ADRs/` |
| 2026-12-30 | 0 | Contrato para agentes, orden de lectura, definición de terminado, auditoría y convenciones de Git | `docs/08_IA/` |
| 2026-12-30 | 0 | Calidad: estrategia de pruebas y presupuestos de rendimiento | `docs/09_Calidad/` |
| 2026-12-30 | 0 | Referencias visuales y plantillas del baúl | `docs/10_Referencias/`, `docs/_plantillas/` |
| 2026-12-30 | 0 | Validación de enlaces, frontmatter y consistencia; cierre de Fase 0 | Tag `fase-0-baul` |

## Próximas entradas

- **Fase 1:** identidad visual. Se registrarán concepto de marca, assets, tokens, style tile y aprobación del usuario.
- **Fase 2:** instalación de Rust y Build Tools, esqueleto Tauri, tema, biblioteca de proyectos y viewport.
- **Fase 3:** MVP funcional y criterios de aceptación.
- **Post-MVP:** una entrada por bloque implementado.

## Relacionados

- [Estado del proyecto](../00_Inicio/Estado_del_proyecto.md)
- [Roadmap](../06_Roadmap/Roadmap.md)
- [Definición de terminado](Definicion_de_terminado.md)
