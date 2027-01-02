---
id: ROAD-001
tipo: nota
estado: vigente
alcance: roadmap
fase: 0
actualizado: 2027-01-01
---

# Roadmap

## Regla de avance

Cada fase se ejecuta en orden, con varios commits atómicos en español y push al repositorio público. Al cerrar una fase se publica un tag anotado. Los detalles de commits están en [Convenciones de Git y commits](../08_IA/Convenciones_de_git_y_commits.md) y la definición de terminado en [Definición de terminado](../08_IA/Definicion_de_terminado.md).

| Fase | Objetivo | Estado | Tag |
|---|---|---|---|
| 0 | Baúl de Obsidian con la documentación normativa | Completada (2026-12-30) | `fase-0-baul` |
| 1 | Identidad visual de Cairn | Completada (2027-01-01) | `fase-1-identidad` |
| 2 | Esqueleto navegable en Tauri 2 | Completada (2027-01-01) | `fase-2-esqueleto` |
| 3 | MVP funcional en Windows | Pendiente (siguiente) | `fase-3-mvp` |
| Post-MVP | Capas, medios, búsqueda, exportación, Android, colaboración | Documentado, sin fechas | — |

## Fase 0 — Baúl de Obsidian (completada)

**Entregables:** estructura del baúl, notas de producto, identidad pendiente, experiencia, dominio, arquitectura, roadmap, ADRs, contrato para agentes, calidad, referencias y plantillas.

**Cierre:** enlaces internos válidos, frontmatter completo, documentación consistente, commits publicados y tag `fase-0-baul`.

## Fase 1 — Identidad visual (completada)

**Objetivo:** definir la marca Cairn y el lenguaje visual del tablero antes de escribir la aplicación.

**Estado (2027-01-01):** completada. El usuario eligió **Menhir** como base y aprobó la dirección **Menhir + Grabado + capas de Hito + Nova Round**. Las cinco propuestas originales (Hito, Topografía, Marea, Grabado y Menhir) quedan como archivo en la [galería comparativa](../02_Identidad/propuestas/index.html).

- [Identidad visual](../02_Identidad/Identidad_visual.md), [Marca](../02_Identidad/Marca.md), [Tipografía](../02_Identidad/Tipografia.md), [Tokens](../02_Identidad/Tokens.md) y [Estilo del tablero](../02_Identidad/Estilo_del_tablero.md).
- [Prototipo interactivo aprobado](../02_Identidad/direccion-elegida/index.html) con tema oscuro y claro, capas, inspector, edición Markdown y vista previa; sin puntos ni cuadritos decorativos.
- Logos SVG: [principal](../02_Identidad/assets/logo-principal.svg), [horizontal](../02_Identidad/assets/logo-horizontal.svg), [monocromo](../02_Identidad/assets/logo-monocromo.svg), [símbolo](../02_Identidad/assets/simbolo.svg) y [favicon](../02_Identidad/assets/favicon.svg).
- [Style tile](../02_Identidad/assets/style-tile.svg) y tokens listos para consumo en [tokens.css](../02_Identidad/assets/tokens.css).
- Paleta oscura principal y variante clara preparada; contrastes AA documentados; Nova Round 400 sin negrita sintética; JetBrains Mono para lo técnico.

**Cierre:** aprobación explícita del usuario, validadores del baúl sin errores, assets y notas normativas publicados. Tag `fase-1-identidad`.

## Fase 2 — Esqueleto navegable (completada)

**Estado (2027-01-01):** completada. Rust `1.101.0`, Cargo `1.101.0` y Visual Studio Build Tools 2022 con `VCTools` quedaron instalados y verificados.

- Proyecto Tauri 2.13.1 + React 19.3.1 + TypeScript 5.9.3 estricto + Vite 8.4.6 con ESLint, Prettier, Vitest y Testing Library; Rust con `cargo fmt`, `clippy` y `check`.
- Tema oscuro aplicado desde [tokens.css](../02_Identidad/assets/tokens.css); Nova Round y JetBrains Mono empaquetadas en `src/assets/fonts/` con licencias OFL, sin red ni Google Fonts.
- Shell de la app con barra superior, barra de estado y panel lateral de inspector en estado vacío; biblioteca de proyectos con listar, crear y abrir, estados vacíos y manifiestos no legibles reportados.
- Carpetas portables en `%APPDATA%\com.cairn.app\projects\<ULID>` con `manifest.json` atómico, `project.sqlite`, `assets/` y `backups/`; esquema v1 completo, migraciones transaccionales, capa **General** por defecto, ajustes y cámara.
- Puente SQLite mínimo en Rust con `rusqlite` (`src-tauri/src/db.rs`), documentado en [ADR-0008](../07_ADRs/ADR-0008-puente-sqlite-rust-minimo.md), tras verificar que `tauri-plugin-sql` no garantizaba transacciones por conexión ni migraciones para rutas dinámicas.
- Viewport infinito con pan, zoom hacia el puntero, límites `0.2`–`3.0`, culling con margen de precarga del 12 %, LOD `0.6`/`0.4`, escena de desarrollo de 2,000 nodos y cámara persistida por capa con debounce de 500 ms.
- Pruebas: 27 pruebas en 6 archivos; validadores del baúl sin errores. Medición inicial: 60.18 FPS promedio con 2,000 nodos y 20–29 nodos montados; ver [Evidencia de Fase 2](../09_Calidad/Evidencia_Fase_2.md).
- Binario release sin instalador generado con `npm run tauri build` (`bundle.active: false`).

**Cierre:** la app arranca en Windows, lista y crea proyectos, abre un tablero vacío con fluidez y conserva la cámara al reabrir, sin instalador ni peticiones de red. Tag `fase-2-esqueleto`.

## Fase 3 — MVP funcional

**Objetivo:** cumplir todos los [Criterios de aceptación del MVP](Criterios_de_aceptacion_MVP.md).

**Prerrequisito:** Fase 2 completada; Rust, Build Tools y el esqueleto Tauri ya están instalados y verificados.

- CRUD de proyectos.
- Nodos de texto con editor Markdown en panel lateral y vista previa conmutable.
- Conexiones con tipo, etiqueta y dirección; inspector básico.
- Creación de ramas y de conexiones entre nodos existentes.
- Autosave, cierre seguro y recuperación al reabrir.
- Pruebas de dominio, persistencia e interfaz; validación manual de escritorio.
- Binario portable sin instalador, si la build sin bundle es viable.

**Cierre:** criterios verificados, documentación actualizada, commits publicados y tag `fase-3-mvp`.

## Después del MVP

Las capacidades posteriores están ordenadas en [Post-MVP](Post_MVP.md). No tienen fechas y cada una requiere su propia especificación antes de implementarse.

## Relacionados

- [Criterios de aceptación del MVP](Criterios_de_aceptacion_MVP.md)
- [Post-MVP](Post_MVP.md)
- [Estado del proyecto](../00_Inicio/Estado_del_proyecto.md)
- [Definición de terminado](../08_IA/Definicion_de_terminado.md)
