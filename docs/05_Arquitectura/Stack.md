---
id: ARQ-002
tipo: nota
estado: vigente
alcance: arquitectura
fase: 0
actualizado: 2026-12-30
---

# Stack tecnológico

## Decisiones aprobadas

| Área | Tecnología | Motivo | Referencia |
|---|---|---|---|
| Shell de escritorio | Tauri 2 | Ligero, bajo consumo, WebView2 en Windows, UI reutilizable a futuro | [ADR-0001](../07_ADRs/ADR-0001-shell-tauri-2.md) |
| Interfaz | React + TypeScript en modo estricto + Vite | Ecosistema amplio, fácil de auditar y probar | [ADR-0001](../07_ADRs/ADR-0001-shell-tauri-2.md) |
| Backend nativo | Rust mínimo: arranque, plugins y configuración | Evita duplicar lógica y reduce la carga de aprendizaje | [ADR-0001](../07_ADRs/ADR-0001-shell-tauri-2.md) |
| Persistencia | SQLite por proyecto mediante `tauri-plugin-sql` | Transacciones, WAL, migraciones y miles de filas | [ADR-0002](../07_ADRs/ADR-0002-almacenamiento-sqlite-por-proyecto.md) |
| Identidad del proyecto | `manifest.json` | Listar y renombrar proyectos sin abrir la base | [ADR-0002](../07_ADRs/ADR-0002-almacenamiento-sqlite-por-proyecto.md) |
| Editor Markdown | CodeMirror 6 | Editor maduro, extensible y auditable | [ADR-0006](../07_ADRs/ADR-0006-editor-markdown-con-vista-previa.md) |
| Motor de tablero | Viewport propio; nodos en DOM y conexiones en Canvas 2D | Control total del espacio, capas y rendimiento | [ADR-0003](../07_ADRs/ADR-0003-motor-de-canvas-propio.md) |
| Gestor de paquetes | npm | Ya instalado en el entorno; suficiente para el MVP | — |
| Lint y formato | ESLint + Prettier | Consistencia y revisión sencilla | — |
| Pruebas | Vitest + Testing Library + Playwright | Unitarias, componentes y flujos | [Estrategia de pruebas](../09_Calidad/Estrategia_de_pruebas.md) |
| Empaquetado | Tauri CLI; sin instalador en el MVP | El objetivo del MVP es una app ejecutable local | [Empaquetado y distribución](Empaquetado_y_distribucion.md) |

## Entorno comprobado

- Windows 11, Node `v24.15.0`, npm `11.12.1`, Git, GitHub CLI autenticado, VS Code, `winget` y WebView2.
- Faltan Rust y Visual Studio Build Tools con C++; se instalarán al iniciar Fase 2 con aprobación.

## Rust mínimo

Los archivos Rust de `src-tauri/` existen para arrancar Tauri, declarar plugins oficiales y definir capacidades. No se escribe lógica de dominio en Rust en el MVP. Si una necesidad futura exige un comando propio, se documenta su motivo y su superficie antes de añadirlo.

## Dependencias candidatas, aún no aprobadas

Estas librerías se evalúan antes de instalarlas en Fase 2 o Fase 3. Si se adoptan, se anotan aquí con versión, motivo y alternativa descartada; si son estructurales, se crea un ADR.

| Necesidad | Candidata | Estado |
|---|---|---|
| Estado de UI | Zustand | Por evaluar |
| Render de Markdown | `react-markdown` con `remark-gfm` | Por evaluar; GFM pendiente de aprobar |
| Saneamiento de Markdown | `rehype-sanitize` o render seguro sin HTML crudo | Por evaluar |
| Índice espacial | `rbush` u otra estructura R-tree | Por evaluar; puede implementarse propio si el rendimiento lo permite |
| ULID | `ulid` o `ulidx` | Por evaluar |

## Políticas

- Toda dependencia nueva debe ser de código abierto, compatible con MIT, sin telemetría ni red por defecto, y estar justificada.
- No se instalan SDK de IA, analítica, cuentas ni servicios remotos.
- Las versiones exactas se fijan en `package.json` y `Cargo.lock` al crear el proyecto en Fase 2.
- Los nombres de código, tablas y tipos van en inglés; la interfaz y la documentación, en español.

## Alternativas descartadas

| Alternativa | Por qué no se eligió |
|---|---|
| Electron | Mayor consumo de RAM y tamaño; el peso no encaja con un producto local-first ligero |
| Flutter | Ecosistema más débil para editor Markdown, texto enriquecido y escritorio; Android será solo visor |
| Aplicación web pura | Acceso limitado al sistema de archivos y menor integración de escritorio |

Los detalles de la decisión de shell están en [ADR-0001](../07_ADRs/ADR-0001-shell-tauri-2.md).

## Preguntas abiertas

- Librería de estado, renderizador Markdown e índice espacial: se decide en Fase 2/3 con una nota de justificación.
- ¿Se adopta GFM en el MVP? Ver [Editor Markdown](../03_Experiencia/Editor_Markdown.md).
- ¿Se necesita `tauri-plugin-fs` además del plugin SQL para el manifest y los assets? Se define en Fase 2.
