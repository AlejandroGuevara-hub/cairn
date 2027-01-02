---
id: ARQ-003
tipo: nota
estado: vigente
alcance: arquitectura
fase: 2
actualizado: 2027-01-01
---

# Persistencia y autosave

## Almacenamiento implementado en Fase 2

- **Ruta:** `%APPDATA%\com.cairn.app\projects\<ULID>\` en Windows, resuelta con el directorio de datos de la app de Tauri.
- **Manifest:** `manifest.json` por proyecto, escrito de forma atómica (archivo `.tmp` y renombrado). Ver [Proyecto y portabilidad](../04_Dominio/Proyecto_y_portabilidad.md).
- **Base:** `project.sqlite` por proyecto con SQLite en modo WAL, `PRAGMA foreign_keys = ON` y `busy_timeout = 5000`.
- **Esquema:** definido en [Modelo de dominio](../04_Dominio/Modelo_de_dominio.md) e implementado en [`src/infrastructure/sqlite/migrations.ts`](../../src/infrastructure/sqlite/migrations.ts). Las migraciones se ejecutan dentro de una transacción y actualizan `schemaVersion` en el manifest y `PRAGMA user_version` en la base.
- **Copias:** antes de migrar una base existente se hace copia local con `PRAGMA wal_checkpoint(TRUNCATE)` y copia a `backups/<label>.sqlite`; en Fase 2 la etiqueta es `pre-v<versión>`.
- **Acceso nativo:** el puente Rust mínimo de [ADR-0008](../07_ADRs/ADR-0008-puente-sqlite-rust-minimo.md) abre una conexión por proyecto, ejecuta SQL con parámetros, ofrece transacciones y realiza copias; la lógica de repositorio, esquema y migraciones vive en TypeScript.
- **Recursos:** la carpeta `assets/` se crea vacía al crear el proyecto; los binarios se incorporarán en post-MVP, nunca en SQLite.

## Estrategia de autosave

| Tipo de cambio | Estrategia | Estado Fase 2 |
|---|---|---|
| Acciones discretas (crear o eliminar nodo, crear o editar conexión, renombrar) | Se persisten al completarse la acción, en una transacción | Fase 3 |
| Arrastrar un nodo | Se actualiza el estado visual durante el arrastre; se persiste al soltar | Fase 3 |
| Escribir Markdown | Se agrupa con debounce; valor inicial propuesto: 400 ms | Fase 3 |
| Mover la cámara o hacer zoom | Se agrupa con debounce de 500 ms y se vuelca al salir del tablero | Implementado |
| Cambiar de nodo o de proyecto | Fuerza el volcado de lo pendiente | Fase 3; al volver a la biblioteca se fuerza el volcado |
| Cerrar la ventana | Se intercepta el cierre, se vacía la cola de guardado y luego se permite cerrar | Fase 3 |

La regla es que ninguna escritura bloquee la interacción y que un cierre normal no pierda cambios ya confirmados en pantalla.

## Cola de guardado

[`SaveCoordinator`](../../src/application/SaveCoordinator.ts) implementa la cola en la capa de aplicación:

- Serializa las escrituras y nunca ejecuta dos volcados a la vez.
- Cada operación pendiente tiene una clave lógica; una operación nueva sobre la misma clave reemplaza a la anterior (en Fase 2: `layer-camera:<layerId>`).
- Agrupa con debounce de 500 ms; `flush()` cancela el temporizador y ejecuta lo pendiente en orden.
- Si una escritura falla, notifica al usuario mediante el estado visible de la app, conserva la tarea para el siguiente volcado y no la marca como guardada.
- Al salir del tablero se llama a `flush()`; si queda algo pendiente por error, no se abandona la pantalla.

En Fase 2 la única escritura conectada a la cola es la cámara por capa. La intercepción del cierre de ventana y el resto de operaciones llegan en Fase 3.

## Recuperación

- SQLite en modo WAL conserva las transacciones confirmadas aunque la app se cierre inesperadamente.
- Al abrir un proyecto se valida el manifest y el esquema, se aplican migraciones pendientes y se cargan capas, ajustes y cámara; si la versión de la base es más reciente que la app, se rechaza con un mensaje visible.
- Un manifest inválido se reporta en la biblioteca como **Proyecto no legible** sin impedir el listado de los demás.
- Los cambios que estén solo en el debounce de cámara pueden perderse en un cierre forzado; el cierre normal se atenderá en Fase 3.

## Respaldo y exportación futura

- Con la app cerrada, copiar la carpeta del proyecto es un respaldo válido.
- Para exportar con la app abierta se usará una copia consistente (por ejemplo, la API de respaldo de SQLite o `VACUUM INTO`) y luego se empaquetará el ZIP. No se copiarán archivos WAL a mano.
- La exportación y la importación son post-MVP.

## Fuera del MVP

- Historial de versiones, papelera y deshacer persistente.
- Sincronización, CRDT y resolución de conflictos.
- Copias automáticas programadas.
- Bloqueo entre varias instancias de la app abriendo el mismo proyecto.

## Pruebas implementadas

- Dominio y manifiesto: ULID, validación de nombre, creación de manifest/capa General, versiones futuras.
- Persistencia: crear, abrir, cerrar y reabrir con SQLite real en directorios temporales; capa General y ajustes; cámara persistida; cascada de conexiones; migración transaccional; copia de seguridad.
- Cola de guardado: debounce, reemplazo por clave, orden, volcado forzado, error y reintento.
- Biblioteca: listado, creación, error de creación y apertura.
- Prueba manual de escritorio registrada en [Evidencia de Fase 2](../09_Calidad/Evidencia_Fase_2.md).

## Relacionados

- [Modelo de dominio](../04_Dominio/Modelo_de_dominio.md)
- [Proyecto y portabilidad](../04_Dominio/Proyecto_y_portabilidad.md)
- [ADR-0002](../07_ADRs/ADR-0002-almacenamiento-sqlite-por-proyecto.md)
- [ADR-0008](../07_ADRs/ADR-0008-puente-sqlite-rust-minimo.md)
- [Estrategia de pruebas](../09_Calidad/Estrategia_de_pruebas.md)
