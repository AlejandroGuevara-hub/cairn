---
id: CAL-003
tipo: nota
estado: vigente
alcance: calidad
fase: 2
actualizado: 2027-01-01
---

# Evidencia de Fase 2

Registro de las comprobaciones y mediciones ejecutadas al cerrar la Fase 2 — Esqueleto navegable. Las pruebas automatizadas se ejecutan con los comandos de [Estrategia de pruebas](Estrategia_de_pruebas.md); esta nota conserva la evidencia manual y las cifras de rendimiento.

## Entorno de prueba

- Windows 11 Home Single Language, versión 10.0.26300.
- CPU: 12th Gen Intel Core i5-1235U, 10 núcleos y 12 hilos lógicos.
- RAM: 7,7 GB.
- GPU: Intel UHD Graphics.
- WebView2: 159.0.4402.78.
- Node `v24.15.0`, npm `11.12.1`.
- Rust `1.101.0`, Cargo `1.101.0`, Visual Studio Build Tools 2022 17.14.47 con `VCTools`.

## Comprobaciones automatizadas

| Comprobación | Resultado |
|---|---|
| `npm run lint` | Sin errores |
| `npm run format:check` | Sin diferencias |
| `npm run typecheck` | Sin errores |
| `npm test` | 27 pruebas en 6 archivos, todas en verde |
| `npm run build` | Build de Vite correcta con fuentes locales |
| `cargo fmt --check` | Sin diferencias |
| `cargo clippy -- -D warnings` | Sin advertencias |
| `cargo check` | Correcto |
| `npm run tauri build` | Binario `src-tauri/target/release/cairn.exe` generado sin instalador |
| Validadores del baúl | Frontmatter, IDs y enlaces relativos sin errores |

Las pruebas cubren ULID, manifiesto y proyecto, cámara y culling, cola de guardado, biblioteca de proyectos y persistencia SQLite real en directorios temporales: creación, migraciones, capa General, ajustes, cámara, cascadas y copia de seguridad.

## Prueba manual de escritorio

Ejecutada con la app Tauri 2 y con el binario release sin instalador:

1. Crear un proyecto desde la biblioteca y comprobar que aparecen `manifest.json`, `project.sqlite` y `assets/` bajo `%APPDATA%\com.cairn.app\projects\<ULID>`.
2. Abrir el proyecto y confirmar que se crea y muestra la capa **General** con cámara inicial `(0, 0, 1)`.
3. Arrastrar el fondo del tablero: el pan se aplica de forma fluida durante la prueba y la cámara se guarda tras el debounce de 500 ms.
4. Usar `Ctrl` + rueda sobre el lienzo: el zoom cambia hacia el puntero; la rueda sola no modifica la vista.
5. Volver a la biblioteca, reabrir el proyecto y comprobar que se restauran la posición y el zoom guardados en `layers`.
6. Comprobar en SQLite `PRAGMA user_version = 1`, las cinco tablas del esquema, `activeLayerId` y `layerDisplayMode`.
7. Colocar un manifest inválido en `projects/<ULID>/manifest.json`: la biblioteca muestra la sección **Proyectos no legibles** sin dejar de listar los proyectos válidos.
8. Abrir el binario release: la interfaz carga con las fuentes Nova Round y JetBrains Mono empaquetadas y la CSP de producción, sin depender del servidor de Vite.

La adaptación de **cámara por capa** se comprobó con la capa General; la interfaz de gestión de capas sigue fuera del MVP. La intercepción del cierre de ventana para vaciar la cola de guardado queda para Fase 3, según [Persistencia y autosave](../05_Arquitectura/Persistencia_y_autosave.md).

## Medición inicial de rendimiento

Escena de desarrollo determinista de **2,000 nodos** (sin conexiones todavía), activada solo en desarrollo con `VITE_CAIRN_DEV_SCENE=1`; los nodos se generan en `src/application/devScene.ts` y no se persisten.

| Medición | Resultado |
|---|---|
| Pan continuo de 5 s con la escena de 2,000 nodos | 332 fotogramas en 5,516.8 ms; **60.18 FPS promedio** |
| Nodos montados durante la prueba (zoom 72 %) | 20–29 de 2,000 |
| Culling a zoom 25 % | 121 nodos montados; LOD `minimal` con metadatos y kicker ocultos |
| Límites de zoom | 20 %–300 %; el LOD `full` se mantiene desde 60 % y `compact` desde 40 % |

El presupuesto de [Presupuestos de rendimiento](Presupuestos_de_rendimiento.md) se cumple para la escena de nodos de Fase 2. La escena típica completa con 2,500 conexiones, capas y Markdown variado se medirá en Fase 3, cuando existan esas funciones.

## Decisiones y pendientes registrados

- **Zoom y LOD:** valores iniciales calibrados y documentados en [Navegación del tablero](../03_Experiencia/Navegacion_del_tablero.md), [Renderizado y rendimiento](../05_Arquitectura/Renderizado_y_rendimiento.md) y [Estilo del tablero](../02_Identidad/Estilo_del_tablero.md).
- **Índice espacial:** no se adopta todavía; el filtrado lineal con margen de precarga cumple el presupuesto en la escena de 2,000 nodos. Se reevaluará al medir conexiones y escenas de estrés en Fase 3.
- **Cierre de ventana:** el volcado forzado al cerrar y la interceptación del cierre se implementan en Fase 3.
- **Identificador:** `com.cairn.app` se mantiene en Windows; Tauri advierte que el sufijo `.app` puede chocar al portar a macOS, así que se revisará antes de esa plataforma.

## Relacionados

- [Estado del proyecto](../00_Inicio/Estado_del_proyecto.md)
- [Roadmap](../06_Roadmap/Roadmap.md)
- [Estrategia de pruebas](Estrategia_de_pruebas.md)
- [Presupuestos de rendimiento](Presupuestos_de_rendimiento.md)
- [Registro de cambios](../08_IA/Registro_de_cambios.md)
