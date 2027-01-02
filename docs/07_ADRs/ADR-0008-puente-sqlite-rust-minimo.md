---
id: ADR-0008
tipo: adr
estado: aceptado
fecha: 2027-01-01
fase: 2
---

# ADR-0008: Puente SQLite mínimo en Rust en lugar de tauri-plugin-sql

## Contexto

[ADR-0002](ADR-0002-almacenamiento-sqlite-por-proyecto.md) previó usar `tauri-plugin-sql` para acceder a una base SQLite por proyecto y ya anticipó que, si el plugin no permitía manejar la ruta de cada proyecto, se añadiría un comando Rust mínimo y documentado.

Al verificar `tauri-plugin-sql` 2.7.0 al iniciar la Fase 2 se encontró que:

- `load`, `execute` y `select` delegan en un pool de `sqlx`; cada llamada a `execute` o `select` toma una conexión del pool y no existe una API de transacción que garantice que `BEGIN`, las sentencias y `COMMIT` usen la misma conexión.
- Las migraciones se registran en Rust asociadas a una cadena de conexión fija; cargar una base por proyecto con una ruta dinámica no recibe las migraciones registradas para otra ruta.
- El plan de Fase 2 exige transacciones atómicas para migraciones y operaciones compuestas, y una base por proyecto en el directorio de datos de la aplicación.

## Decisión

Se mantiene SQLite por proyecto y el esquema versionado en TypeScript, pero el acceso nativo se resuelve con un **puente Rust mínimo** en `src-tauri/src/db.rs` usando `rusqlite` 0.44 con la feature `bundled`:

- Comandos expuestos: `db_open_project`, `db_close_project`, `db_execute`, `db_select`, `db_transaction` y `db_backup_project`.
- El ID de proyecto se valida como ULID y la ruta se construye siempre bajo `app_data_dir()/projects/<projectId>/project.sqlite`; no se aceptan rutas arbitrarias desde la interfaz.
- Al abrir una base se aplican `PRAGMA foreign_keys = ON`, `PRAGMA journal_mode = WAL` y `busy_timeout = 5000`.
- Las transacciones usan una única conexión abierta y `rusqlite::Transaction`; las migraciones y la sincronía con `schemaVersion` del manifest viven en TypeScript (`src/infrastructure/sqlite/migrations.ts` y `src/application/ProjectService.ts`).
- La copia previa a una migración hace `PRAGMA wal_checkpoint(TRUNCATE)` y copia el archivo a `backups/<label>.sqlite`.
- Rust no contiene reglas de dominio, ni esquema, ni decisiones de producto.
- `tauri-plugin-sql` se retira de las dependencias de npm y de Cargo.

## Alternativas consideradas

| Alternativa | Motivo de descarte |
|---|---|
| **Solo `tauri-plugin-sql`** | No garantiza transacciones por conexión ni migraciones para rutas dinámicas por proyecto; debilitaría las invariantes de [DOM-001](../04_Dominio/Modelo_de_dominio.md) y [ARQ-003](../05_Arquitectura/Persistencia_y_autosave.md) |
| **Repositorio SQLite completo en Rust** | Duplicaría la lógica de dominio y persistencia fuera de TypeScript, contra el principio de Rust mínimo de [ADR-0001](ADR-0001-shell-tauri-2.md) |
| **SQLite en un sidecar de Node o `better-sqlite3`** | Añade un proceso y una superficie de empaquetado extra; el objetivo es una app Tauri ligera |

## Consecuencias

**Positivas**

- Una conexión controlada por proyecto, con transacciones atómicas y migraciones dentro de una transacción.
- Rutas de base confinadas al directorio de datos de la aplicación y IDs validados.
- Copias locales de seguridad antes de migrar.
- SQLite se compila con la app (`bundled`), sin depender de una instalación del sistema.

**Negativas y riesgos**

- Existe un módulo Rust propio que mantener y probar; las pruebas de integración en Node usan `node:sqlite` como adaptador equivalente, no idéntico, y la integración real se valida en la app de escritorio.
- Cada migración futura debe mantenerse en paridad entre `migrations.ts`, el manifest y este puente.
- `tauri-plugin-sql` deja de ser la vía de persistencia; cualquier retorno exigiría revisar este ADR.

## Relacionados

- [ADR-0002](ADR-0002-almacenamiento-sqlite-por-proyecto.md)
- [Persistencia y autosave](../05_Arquitectura/Persistencia_y_autosave.md)
- [Modelo de dominio](../04_Dominio/Modelo_de_dominio.md)
- [Stack](../05_Arquitectura/Stack.md)
- [Visión general de la arquitectura](../05_Arquitectura/Vision_general.md)
