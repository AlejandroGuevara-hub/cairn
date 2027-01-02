# Cairn

**Cairn** es una aplicación de escritorio local-first para convertir proyectos en mapas visuales navegables. Cada proyecto es un tablero infinito de nodos y conexiones donde conviven notas Markdown, documentación, decisiones y, más adelante, imágenes, videos y otros recursos.

El nombre viene de los _cairns_: montones de piedras que los caminantes dejan para marcar una ruta. Cada nodo es un hito; las conexiones, el camino.

## Estado

**Fase 2 completada:** esqueleto navegable en Tauri 2 con biblioteca de proyectos, almacenamiento portable, SQLite con migraciones, capa General, viewport infinito con pan, zoom, culling y cámara persistida por capa. La identidad visual aprobada (**Menhir + Grabado + capas de Hito + Nova Round**) ya se aplica en la app con fuentes empaquetadas localmente. La siguiente fase es el MVP funcional en Windows.

- [Estado del proyecto](docs/00_Inicio/Estado_del_proyecto.md)
- [Evidencia de Fase 2](docs/09_Calidad/Evidencia_Fase_2.md)
- [Hoja de ruta](docs/06_Roadmap/Roadmap.md)
- [Identidad visual aprobada](docs/02_Identidad/Identidad_visual.md)
- [Prototipo de la identidad](docs/02_Identidad/direccion-elegida/index.html)
- [Style tile](docs/02_Identidad/assets/style-tile.svg)
- [Propuestas originales (archivo)](docs/02_Identidad/propuestas/index.html)

## Cómo ejecutar

Requisitos en Windows: Node 24, npm 11, Rust estable con toolchain MSVC y Visual Studio Build Tools con la carga de trabajo C++.

```powershell
npm install
npm run tauri dev     # app de escritorio en desarrollo
npm run tauri build   # binario release sin instalador (bundle.active: false)
```

Pruebas y calidad:

```powershell
npm run lint
npm run format:check
npm run typecheck
npm test
npm run build
cargo fmt --check --manifest-path src-tauri/Cargo.toml
cargo clippy --manifest-path src-tauri/Cargo.toml -- -D warnings
```

La escena de desarrollo de 2,000 nodos se activa con `VITE_CAIRN_DEV_SCENE=1` antes de `npm run tauri dev`; no se persiste ni se incluye como dato de usuario.

## Estructura

- `src/app`: componentes React, shell, biblioteca y tablero.
- `src/application`: casos de uso, puertos, cola de guardado y escena de desarrollo.
- `src/domain`: proyecto, ULID, cámara, culling y LOD.
- `src/infrastructure`: almacén de archivos de Tauri y repositorio SQLite.
- `src-tauri`: shell de Tauri, configuración, capacidades y puente SQLite mínimo en Rust.
- `docs`: baúl de Obsidian con la documentación normativa.
- `tests`: integración con SQLite real en Node y soportes de prueba.

## Documentación

Toda la documentación normativa vive en [`docs/`](docs/), un baúl de Obsidian que también se puede leer desde GitHub. Punto de entrada: [`docs/00_Inicio/Inicio.md`](docs/00_Inicio/Inicio.md).

Si una IA va a programar o auditar el proyecto, debe empezar por el [contrato para agentes](docs/08_IA/Contrato_para_agentes.md) y su [orden de lectura](docs/08_IA/Orden_de_lectura.md).

## Stack

Tauri 2.13.1, React 19.3.1, TypeScript 5.9.3 estricto, Vite 8.4.6, SQLite por proyecto con `rusqlite` y un puente Rust mínimo documentado en [ADR-0008](docs/07_ADRs/ADR-0008-puente-sqlite-rust-minimo.md). Windows es el único objetivo del MVP. La decisión completa y las versiones fijadas están en [`docs/05_Arquitectura/Stack.md`](docs/05_Arquitectura/Stack.md).

## Licencia

MIT. Consulta [`LICENSE`](LICENSE). Las fuentes Nova Round y JetBrains Mono se distribuyen bajo SIL Open Font License 1.1 en `src/assets/fonts/`.
