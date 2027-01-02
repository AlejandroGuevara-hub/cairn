---
id: ARQ-002
tipo: nota
estado: vigente
alcance: arquitectura
fase: 2
actualizado: 2027-01-01
---

# Stack tecnológico

## Decisiones implementadas en Fase 2

| Área | Tecnología | Motivo | Referencia |
|---|---|---|---|
| Shell de escritorio | Tauri 2.13.1 | Ligero, bajo consumo, WebView2 en Windows, UI reutilizable a futuro | [ADR-0001](../07_ADRs/ADR-0001-shell-tauri-2.md) |
| Interfaz | React 19.3.1 + TypeScript 5.9.3 estricto + Vite 8.4.6 | Ecosistema amplio, fácil de auditar y probar | [ADR-0001](../07_ADRs/ADR-0001-shell-tauri-2.md) |
| Backend nativo | Rust 1.101.0 con Rust mínimo: arranque, `tauri-plugin-fs` y puente SQLite acotado | Evita duplicar lógica y reduce la superficie nativa | [ADR-0001](../07_ADRs/ADR-0001-shell-tauri-2.md), [ADR-0008](../07_ADRs/ADR-0008-puente-sqlite-rust-minimo.md) |
| Persistencia | SQLite por proyecto con `rusqlite` 0.44.0 (`bundled`) y migraciones en TypeScript | Transacciones atómicas, WAL, copias y rutas confinadas | [ADR-0002](../07_ADRs/ADR-0002-almacenamiento-sqlite-por-proyecto.md), [ADR-0008](../07_ADRs/ADR-0008-puente-sqlite-rust-minimo.md) |
| Archivos de proyecto | `tauri-plugin-fs` 2.8.0 con scope de `$APPDATA` | Leer y escribir manifiestos y carpetas sin comandos adicionales | [ADR-0002](../07_ADRs/ADR-0002-almacenamiento-sqlite-por-proyecto.md) |
| Identidad del proyecto | `manifest.json` escrito de forma atómica | Listar y renombrar proyectos sin abrir la base | [ADR-0002](../07_ADRs/ADR-0002-almacenamiento-sqlite-por-proyecto.md) |
| Editor Markdown | CodeMirror 6 | Editor maduro, extensible y auditable; se integra en Fase 3 | [ADR-0006](../07_ADRs/ADR-0006-editor-markdown-con-vista-previa.md) |
| Motor de tablero | Viewport propio; nodos en DOM y conexiones en Canvas 2D | Control total del espacio, capas y rendimiento | [ADR-0003](../07_ADRs/ADR-0003-motor-de-canvas-propio.md) |
| Gestor de paquetes | npm 11.12.1 | Ya instalado en el entorno; suficiente para el MVP | — |
| Lint y formato | ESLint 10.17.0 + `typescript-eslint` 8.79.0 + Prettier 3.10.3 | Consistencia y revisión sencilla | — |
| Pruebas | Vitest 5.1.2 + Testing Library 16.3.3 + `jest-dom` 8.0.0 + `user-event` 14.6.15 | Dominio, componentes y persistencia; Playwright se integra en Fase 3 | [Estrategia de pruebas](../09_Calidad/Estrategia_de_pruebas.md) |
| Empaquetado | Tauri CLI; `bundle.active: false`, sin instalador | El MVP se ejecuta con `npm run tauri dev` o binario portable | [Empaquetado y distribución](Empaquetado_y_distribucion.md) |

## Entorno comprobado

Comprobado en Windows 11 durante la Fase 2 (2027-01-01):

- Windows 11 Home Single Language, versión 10.0.26300.
- Node `v24.15.0`, npm `11.12.1`, Git, GitHub CLI autenticado, VS Code, `winget` y WebView2 `159.0.4402.78`.
- Rust `1.101.0` y Cargo `1.101.0` con toolchain `stable-x86_64-pc-windows-msvc`, `clippy` y `rustfmt`.
- Visual Studio Build Tools 2022 17.14.47 con la carga de trabajo `VCTools` y SDK de Windows.
- `pnpm` no está instalado; se usa npm.

## Versiones fijadas

Las versiones exactas de npm viven en `package.json` y `package-lock.json`; las de Rust en `src-tauri/Cargo.toml` y `src-tauri/Cargo.lock`. El `.npmrc` fija `save-exact=true`.

- **Dependencias de aplicación:** `react` 19.3.1, `react-dom` 19.3.1, `@tauri-apps/api` 2.13.0, `@tauri-apps/plugin-fs` 2.8.0.
- **Desarrollo:** `@tauri-apps/cli` 2.13.1, `vite` 8.4.6, `@vitejs/plugin-react` 6.4.0, `typescript` 5.9.3, `vitest` 5.1.2, `jsdom` 31.3.0, `@testing-library/react` 16.3.3, `@testing-library/jest-dom` 8.0.0, `@testing-library/user-event` 14.6.15, `eslint` 10.17.0, `@eslint/js` 10.0.1, `typescript-eslint` 8.79.0, `eslint-plugin-react-hooks` 7.1.1, `eslint-plugin-react-refresh` 0.5.8, `prettier` 3.10.3, `globals` 17.15.1 y tipos de Node/React.
- **Rust:** `tauri` 2.13.1, `tauri-build` 2.8.1, `tauri-plugin-fs` 2.8.0, `rusqlite` 0.44.0 con `bundled`, `serde` 1.0.230 con `derive` y `serde_json` 1.0.158.

TypeScript 7 está disponible en el registro, pero `typescript-eslint` 8.79.0 declara compatibilidad con versiones anteriores a 6.1; se fija TypeScript 5.9.3 hasta que la cadena de lint lo admita.

## Dependencias evaluadas y descartadas por ahora

| Necesidad | Candidata | Decisión en Fase 2 |
|---|---|---|
| Estado de UI | Zustand | No se instala; el estado de sesión y los paneles usan React local y refs imperativas. Se reevalúa en Fase 3 si la complejidad lo exige. |
| Router | React Router u otro | No se instala; solo hay dos vistas internas (biblioteca y tablero). |
| ULID | `ulid` o `ulidx` | No se instala; `src/domain/ulid.ts` implementa ULID con criptografía del WebView y pruebas propias. |
| Render de Markdown | `react-markdown` con `remark-gfm` | Se decide en Fase 3 junto con GFM y el saneamiento. |
| Saneamiento de Markdown | `rehype-sanitize` o render seguro | Se decide en Fase 3. |
| Índice espacial | `rbush` u otro R-tree | No se instala; el culling lineal con margen de precarga cumple el presupuesto inicial. Se reevalúa al medir conexiones y escenas de estrés. |
| SQLite en la app | `tauri-plugin-sql` | Se retira en Fase 2; ver [ADR-0008](../07_ADRs/ADR-0008-puente-sqlite-rust-minimo.md). |

`node:sqlite` se usa únicamente como adaptador SQLite de las pruebas de integración en Node 24; no se empaqueta en la aplicación.

## Scripts de desarrollo

```powershell
npm run dev          # Vite con HMR para desarrollo web
npm run build        # tsc --noEmit + build de Vite
npm run tauri        # CLI de Tauri
npm run lint         # ESLint
npm run format       # Prettier --write
npm run format:check # Prettier --check
npm run typecheck    # tsc --noEmit
npm test             # Vitest run
npm run test:watch   # Vitest en modo observación
npm run tauri dev    # App de escritorio en desarrollo
npm run tauri build  # Binario release sin instalador
```

## Rust mínimo

Los archivos Rust de `src-tauri/` existen para arrancar Tauri, declarar plugins oficiales, definir capacidades y exponer el puente SQLite mínimo documentado en [ADR-0008](../07_ADRs/ADR-0008-puente-sqlite-rust-minimo.md). No se escribe lógica de dominio en Rust. El puente valida IDs ULID, confina rutas al directorio de datos y ofrece operaciones SQL genéricas y transaccionales; las reglas de negocio, el esquema y las migraciones viven en TypeScript.

## Políticas

- Toda dependencia nueva debe ser de código abierto, compatible con MIT, sin telemetría ni red por defecto, y estar justificada.
- No se instalan SDK de IA, analítica, cuentas ni servicios remotos.
- Los nombres de código, tablas y tipos van en inglés; la interfaz y la documentación, en español.
- Las fuentes Nova Round y JetBrains Mono se empaquetan localmente en `src/assets/fonts/` con sus licencias OFL; la app no carga recursos remotos.

## Alternativas descartadas

| Alternativa | Por qué no se eligió |
|---|---|
| Electron | Mayor consumo de RAM y tamaño; el peso no encaja con un producto local-first ligero |
| Flutter | Ecosistema más débil para editor Markdown, texto enriquecido y escritorio; Android será solo visor |
| Aplicación web pura | Acceso limitado al sistema de archivos y menor integración de escritorio |

Los detalles de la decisión de shell están en [ADR-0001](../07_ADRs/ADR-0001-shell-tauri-2.md); la de SQLite, en [ADR-0002](../07_ADRs/ADR-0002-almacenamiento-sqlite-por-proyecto.md) y [ADR-0008](../07_ADRs/ADR-0008-puente-sqlite-rust-minimo.md).

## Preguntas abiertas

- ¿Se adopta GFM en el MVP? Ver [Editor Markdown](../03_Experiencia/Editor_Markdown.md). Se decide en Fase 3.
- ¿Qué librería de render y saneamiento de Markdown se usa? Se decide en Fase 3.
- ¿Cuándo hace falta un índice espacial? Se reevalúa con las mediciones de Fase 3; por ahora el culling lineal es suficiente.
- El identificador `com.cairn.app` termina en `.app`; Tauri advierte que puede chocar con el formato de bundle de macOS. Se revisará antes de portar a macOS, conservando la ruta de datos de Windows mientras tanto.
- ¿Se necesita `tauri-plugin-fs` con permisos más finos que `$APPDATA` en una fase posterior? Se revisa al añadir recursos y exportación.
