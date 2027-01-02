---
id: INI-002
tipo: nota
estado: vigente
alcance: inicio
fase: 3
actualizado: 2027-01-01
---

# Estado del proyecto

## Fase actual

**Fase 3 — MVP funcional en Windows: pendiente de iniciar.**

La Fase 2 se cerró el 2027-01-01 con el esqueleto navegable en Tauri 2 y el tag `fase-2-esqueleto`. Rust y Visual Studio Build Tools ya están instalados; el siguiente trabajo es implementar el CRUD completo de proyectos, los nodos y conexiones, el editor Markdown y el autosave del MVP.

## Fase 2 — Esqueleto navegable (completada el 2027-01-01)

- **Cadena de compilación:** Rust `1.101.0` (`stable-x86_64-pc-windows-msvc`, `clippy`, `rustfmt`), Cargo `1.101.0` y Visual Studio Build Tools 2022 17.14.47 con `VCTools`.
- **Base de la app:** Tauri 2.13.1 + React 19.3.1 + TypeScript 5.9.3 estricto + Vite 8.4.6; ESLint 10.17.0, Prettier 3.10.3, Vitest 5.1.2 y Testing Library 16.3.3.
- **Identidad en la app:** tema oscuro desde [tokens.css](../02_Identidad/assets/tokens.css), fuentes Nova Round y JetBrains Mono empaquetadas en `src/assets/fonts/` con licencias OFL, sin Google Fonts ni red.
- **Shell:** barra superior, barra de estado, panel lateral de inspector en estado vacío y biblioteca de proyectos con listar, crear, abrir, estados vacíos y manifiestos no legibles reportados.
- **Persistencia:** carpetas portables en `%APPDATA%\com.cairn.app\projects\<ULID>` con `manifest.json` atómico, `project.sqlite`, `assets/` y `backups/`; esquema v1, migraciones transaccionales, copia previa a migrar, capa **General** y ajustes.
- **SQLite:** puente Rust mínimo con `rusqlite` en `src-tauri/src/db.rs`; [ADR-0008](../07_ADRs/ADR-0008-puente-sqlite-rust-minimo.md) sustituye a `tauri-plugin-sql` para garantizar transacciones y rutas por proyecto.
- **Tablero:** viewport infinito propio con pan, zoom hacia el puntero, límites `0.2`–`3.0`, culling con margen del 12 %, LOD `0.6`/`0.4`, escena de desarrollo de 2,000 nodos y cámara persistida por capa con debounce de 500 ms.
- **Calidad:** 27 pruebas en 6 archivos, `npm run lint`, `format:check`, `typecheck`, `test`, `build`, `cargo fmt --check`, `clippy -- -D warnings`, `check` y validadores del baúl en verde. Evidencia y medición de 60.18 FPS en [Evidencia de Fase 2](../09_Calidad/Evidencia_Fase_2.md).
- **Empaquetado:** `npm run tauri build` genera `src-tauri/target/release/cairn.exe` sin instalador (`bundle.active: false`); el binario release se probó con la CSP de producción.
- **Pendientes trasladados a Fase 3:** intercepción del cierre de ventana para vaciar la cola de guardado, CRUD completo de proyectos, nodos/conexiones reales, editor Markdown, Playwright, medición de la escena típica completa con conexiones y escena de estrés.
- Tag de cierre: `fase-2-esqueleto`.

## Fase 1 — Identidad visual (completada el 2027-01-01)

- El usuario eligió **Menhir** como base y la identidad se aprobó como **Menhir + Grabado + capas de Hito + Nova Round**.
- [Prototipo interactivo aprobado](../02_Identidad/direccion-elegida/index.html), [style tile](../02_Identidad/assets/style-tile.svg), assets de marca y tokens en [tokens.css](../02_Identidad/assets/tokens.css).
- Notas normativas: [Identidad visual](../02_Identidad/Identidad_visual.md), [Marca](../02_Identidad/Marca.md), [Tipografía](../02_Identidad/Tipografia.md), [Tokens](../02_Identidad/Tokens.md) y [Estilo del tablero](../02_Identidad/Estilo_del_tablero.md).
- Las cinco propuestas originales y la [galería](../02_Identidad/propuestas/index.html) quedan como archivo comparativo no normativo.
- Tag de cierre: `fase-1-identidad`.

## Fase 0 — Baúl de Obsidian (completada el 2026-12-30)

- Repositorio público [`AlejandroGuevara-hub/cairn`](https://github.com/AlejandroGuevara-hub/cairn) con licencia MIT y rama `main`.
- Baúl en `docs/`, abrible directamente con Obsidian.
- Producto, experiencia, dominio, arquitectura, roadmap, ADRs, contrato para agentes, calidad, referencias y plantillas.
- Tag de cierre: `fase-0-baul`.

## Siguiente fase: Fase 3 — MVP funcional

- CRUD de proyectos (crear ya existe; faltan renombrar y eliminar con confirmación).
- Nodos de texto y conexiones tipadas con inspector; editor Markdown CodeMirror 6 en panel lateral con vista previa conmutable y render seguro.
- Creación de ramas, conexiones entre nodos, arrastre de nodos, selección y eliminación.
- Autosave de todas las operaciones, cierre seguro con volcado de cola y recuperación al reabrir.
- Pruebas de dominio, persistencia, componentes y flujos con Playwright; validación manual de escritorio.
- Escena típica completa (2,000 nodos y 2,500 conexiones) y escena de estrés para cerrar los presupuestos de rendimiento.
- Punto de partida: [Roadmap](../06_Roadmap/Roadmap.md), [Criterios de aceptación del MVP](../06_Roadmap/Criterios_de_aceptacion_MVP.md), [Evidencia de Fase 2](../09_Calidad/Evidencia_Fase_2.md) y [Stack](../05_Arquitectura/Stack.md).

## Entorno comprobado

- Windows 11 Home Single Language, versión 10.0.26300; CPU Intel Core i5-1235U; 7.7 GB de RAM; GPU Intel UHD Graphics; WebView2 `159.0.4402.78`.
- Node `v24.15.0`, npm `11.12.1`, Git, GitHub CLI autenticado, VS Code, `winget`.
- Rust `1.101.0`, Cargo `1.101.0` y Visual Studio Build Tools 2022 17.14.47 con `VCTools`.
- `pnpm` no está instalado; se usa npm.

## Decisiones abiertas relevantes

Las preguntas concretas viven en la sección “Preguntas abiertas” de cada nota. Resumen de las que afectan a Fase 3:

- **Experiencia:** aprobar la tabla completa de atajos de [Atajos y accesibilidad](../03_Experiencia/Atajos_y_accesibilidad.md); la rueda sola y los atajos siguen como propuesta. Calibrar zoom y LOD con contenido real.
- **MVP:** definir si se admite GFM y el render/saneamiento de Markdown; valores iniciales de tipos de conexión.
- **Arquitectura:** decidir render Markdown y saneamiento; reevaluar el índice espacial con conexiones y escenas de estrés; implementar la intercepción del cierre de ventana.
- **Empaquetado:** revisar el identificador `com.cairn.app` antes de portar a macOS; Tauri advierte del sufijo `.app`.
- **Orca:** precisar qué elementos concretos de la referencia se retomarán en fases posteriores.

## Riesgos vigilados

- **Rendimiento con miles de nodos y conexiones:** se valida con el presupuesto de [Presupuestos de rendimiento](../09_Calidad/Presupuestos_de_rendimiento.md); la base de nodos ya midió 60.18 FPS.
- **Alcance:** toda función nueva debe estar en el [Roadmap](../06_Roadmap/Roadmap.md) o en [Post-MVP](../06_Roadmap/Post_MVP.md) antes de implementarse.
- **Deriva documental:** cada cambio de código actualiza su nota canónica y el [Registro de cambios](../08_IA/Registro_de_cambios.md).
- **Puente SQLite propio:** las migraciones y pruebas deben mantener paridad entre `migrations.ts` y el puente Rust de [ADR-0008](../07_ADRs/ADR-0008-puente-sqlite-rust-minimo.md).
