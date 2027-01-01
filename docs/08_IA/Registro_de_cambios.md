---
id: IA-005
tipo: nota
estado: vigente
alcance: agentes
fase: 0
actualizado: 2027-01-01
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
| 2027-01-01 | 1 | Base interactiva compartida de propuestas y selector de tema inicial | Commits `f1d38cc`, `f59c20e`; `docs/02_Identidad/propuestas/assets/` |
| 2027-01-01 | 1 | Cinco direcciones visuales: Hito, Topografía, Marea, Grabado y Menhir | Commits `3dfbb0b`, `9136d84`, `13056a8`, `4ce0763`, `2db2442` |
| 2027-01-01 | 1 | Galería comparativa y nota de entrega de propuestas | `docs/02_Identidad/propuestas/index.html`, `README.md`, `assets/gallery.css`, `assets/gallery.js` |
| 2027-01-01 | 1 | Identidad, estado, roadmap y portada actualizados; propuestas abiertas a elección del usuario | `docs/02_Identidad/Identidad_visual.md`, `docs/00_Inicio/Estado_del_proyecto.md`, `docs/06_Roadmap/Roadmap.md`, `README.md` |
| 2027-01-01 | 1 | El usuario elige Menhir como base; dirección en revisión con paleta y fondo de Grabado, capas flotantes de Hito y sin adornos de puntos o cuadritos | `docs/02_Identidad/direccion-elegida/`, `docs/02_Identidad/propuestas/index.html` |
| 2027-01-01 | 1 | Identidad aprobada: Menhir + Grabado + capas de Hito + Nova Round; contraste, foco y énfasis sin negrita sintética en el prototipo | `docs/02_Identidad/direccion-elegida/index.html`, `styles.css`, `README.md` |
| 2027-01-01 | 1 | Assets de marca: logo principal, horizontal, monocromo, símbolo, favicon y style tile SVG | `docs/02_Identidad/assets/` |
| 2027-01-01 | 1 | Notas normativas de identidad: Marca, Tipografía, Tokens y Estilo del tablero; `tokens.css` con tema oscuro y claro | `IDN-003`, `IDN-004`, `IDN-005`, `IDN-006`; `docs/02_Identidad/assets/tokens.css` |
| 2027-01-01 | 1 | Cierre de Fase 1: identidad, estado, roadmap, portada, orden de lectura, capas, navegación y galería actualizados; validadores OK | Tag `fase-1-identidad` |

## Próximas entradas

- **Fase 2:** instalación de Rust y Build Tools, esqueleto Tauri, tema y fuentes locales, biblioteca de proyectos y viewport.
- **Fase 3:** MVP funcional y criterios de aceptación.
- **Post-MVP:** una entrada por bloque implementado.

## Relacionados

- [Estado del proyecto](../00_Inicio/Estado_del_proyecto.md)
- [Roadmap](../06_Roadmap/Roadmap.md)
- [Definición de terminado](Definicion_de_terminado.md)
