---
id: ARQ-003
tipo: nota
estado: vigente
alcance: arquitectura
fase: 0
actualizado: 2026-12-30
---

# Persistencia y autosave

## Almacenamiento

- **Manifest:** `manifest.json` por proyecto, escrito de forma atómica (temporal + reemplazo).
- **Base:** `project.sqlite` por proyecto con SQLite en modo WAL, `PRAGMA foreign_keys = ON` y `busy_timeout` razonable.
- **Esquema:** definido en [Modelo de dominio](../04_Dominio/Modelo_de_dominio.md). Las migraciones se ejecutan en una transacción y actualizan `schemaVersion` en el manifest y `PRAGMA user_version` en la base.
- **Proyectos:** cada uno es una carpeta bajo el directorio de datos de la aplicación. Ver [Proyecto y portabilidad](../04_Dominio/Proyecto_y_portabilidad.md).
- **Recursos:** carpeta `assets/` a partir de post-MVP; nunca se guardan binarios en SQLite.

## Estrategia de autosave

| Tipo de cambio | Estrategia |
|---|---|
| Acciones discretas (crear o eliminar nodo, crear o editar conexión, renombrar) | Se persisten al completarse la acción, en una transacción |
| Arrastrar un nodo | Se actualiza el estado visual durante el arrastre; se persiste al soltar |
| Escribir Markdown | Se agrupa con debounce; valor inicial propuesto: 400 ms |
| Mover la cámara o hacer zoom | Se agrupa con debounce; valor inicial propuesto: 500 ms |
| Cambiar de nodo o de proyecto | Fuerza el volcado de lo pendiente |
| Cerrar la ventana | Se intercepta el cierre, se vacía la cola de guardado y luego se permite cerrar |

El debounce exacto se ajusta en Fase 2/3. La regla es que ninguna escritura bloquee la interacción y que un cierre normal nunca pierda cambios ya confirmados en pantalla.

## Cola de guardado

- Un `SaveCoordinator` en la capa de aplicación serializa las escrituras por proyecto: nunca hay dos transacciones simultáneas sobre la misma base.
- Cada operación pendiente tiene una clave lógica (por ejemplo, `node-position:<id>` o `node-content:<id>`); una operación nueva sobre la misma clave reemplaza a la anterior pendiente.
- Si una escritura falla, se notifica al usuario de forma visible y se reintenta en el siguiente volcado; no se marca como guardado.
- Las lecturas se hacen al abrir el proyecto; después, la UI trabaja con el estado en memoria y las escrituras incrementales.

## Recuperación

- SQLite en modo WAL conserva las transacciones confirmadas aunque la app se cierre inesperadamente.
- Los cambios que estén solo en el debounce (como máximo unas décimas de segundo) pueden perderse en un cierre forzado; es una consecuencia aceptada del rendimiento.
- Al abrir un proyecto se validan manifest y esquema, se aplican migraciones pendientes y se cargan los datos.
- Antes de una migración se hará una copia de seguridad local del archivo SQLite; el detalle se implementa en Fase 2.

## Respaldo y exportación futura

- Con la app cerrada, copiar la carpeta del proyecto es un respaldo válido.
- Para exportar con la app abierta se usará una copia consistente (por ejemplo, la API de respaldo de SQLite o `VACUUM INTO`) y luego se empaquetará el ZIP. No se copiarán archivos WAL a mano.
- La exportación y la importación son post-MVP.

## Fuera del MVP

- Historial de versiones, papelera y deshacer persistente.
- Sincronización, CRDT y resolución de conflictos.
- Copias automáticas programadas.
- Bloqueo entre varias instancias de la app abriendo el mismo proyecto.

## Pruebas requeridas

- Repositorio SQLite contra directorios temporales: crear, actualizar, eliminar con cascada y reabrir.
- Cola de guardado: orden, reemplazo por clave, volcado forzado y error de escritura.
- Migraciones: desde la versión anterior a la actual.
- Prueba manual de escritorio: escribir, cerrar la ventana y reabrir sin pérdida de cambios confirmados.

## Relacionados

- [Modelo de dominio](../04_Dominio/Modelo_de_dominio.md)
- [Proyecto y portabilidad](../04_Dominio/Proyecto_y_portabilidad.md)
- [ADR-0002](../07_ADRs/ADR-0002-almacenamiento-sqlite-por-proyecto.md)
- [Estrategia de pruebas](../09_Calidad/Estrategia_de_pruebas.md)
