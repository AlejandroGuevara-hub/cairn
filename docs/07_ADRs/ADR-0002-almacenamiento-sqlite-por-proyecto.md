---
id: ADR-0002
tipo: adr
estado: aceptado
fecha: 2026-12-30
fase: 0
---

# ADR-0002: Almacenamiento con SQLite por proyecto y manifest JSON

> **Actualización de Fase 2 (2027-01-01):** el formato de carpeta, el manifest y el esquema siguen vigentes. La implementación concreta del acceso a SQLite se rige por [ADR-0008](ADR-0008-puente-sqlite-rust-minimo.md), que sustituye a `tauri-plugin-sql` por un puente Rust mínimo con `rusqlite` para garantizar transacciones y rutas por proyecto.

## Contexto

Cairn debe guardar proyectos con hasta miles de nodos y conexiones, autoguardar cambios con frecuencia, resistir cierres inesperados y mantener cada proyecto exportable. El usuario prefiere un proyecto portable que no dependa de Obsidian. Más adelante podría añadirse colaboración, pero no en el MVP.

## Decisión

Cada proyecto es una carpeta portable dentro del directorio de datos de la aplicación:

```text
<app-data>/projects/<ULID>/
  manifest.json
  project.sqlite
  assets/
```

- `manifest.json` guarda `id`, `name`, `schemaVersion`, `createdAt` y `updatedAt`; se escribe de forma atómica.
- `project.sqlite` guarda nodos, conexiones, capas, pertenencias y ajustes. Usa WAL, claves foráneas activas y migraciones versionadas.
- Los IDs son ULID generados por la aplicación, no autoincrementales.
- Los binarios futuros irán en `assets/`, nunca como base64 dentro de la base.
- La exportación post-MVP será un ZIP de la carpeta, usando una copia consistente de SQLite.

## Alternativas consideradas

| Alternativa | Motivo de descarte |
|---|---|
| **Un único SQLite global** | Exportar o copiar un proyecto exige filtrar tablas y recursos; una base corrupta afecta a todos los proyectos |
| **Solo archivos JSON** | Autosave de miles de nodos implicaría reescribir archivos grandes; sin transacciones ni consultas eficientes; búsqueda y migraciones más frágiles |
| **Archivos Markdown como almacén** | Mezcla documentación con datos de la app y complica conexiones, capas y metadatos; el baúl de Obsidian es solo para desarrollo |

## Consecuencias

**Positivas**

- Transacciones, recuperación WAL y buen rendimiento para miles de registros.
- Un proyecto se respalda o mueve copiando una carpeta.
- El manifest permite listar y renombrar sin abrir la base.
- Preparado para búsqueda FTS5 y migraciones futuras.

**Negativas y riesgos**

- SQLite no es legible ni diffeable como texto; se documenta el esquema y se ofrecerá exportación legible opcional.
- Hay que mantener migraciones y probar la recuperación.
- Verificar en Fase 2 que `tauri-plugin-sql` permite manejar una base por proyecto en la ruta de datos; si no, se añadirá un comando Rust mínimo y documentado. **Verificado en Fase 2:** no garantizaba transacciones ni migraciones por ruta dinámica; se adoptó el puente Rust de [ADR-0008](ADR-0008-puente-sqlite-rust-minimo.md).
- La copia en caliente debe hacerse con la API de respaldo de SQLite o `VACUUM INTO`, no copiando archivos WAL.

## Relacionados

- [Modelo de dominio](../04_Dominio/Modelo_de_dominio.md)
- [Proyecto y portabilidad](../04_Dominio/Proyecto_y_portabilidad.md)
- [Persistencia y autosave](../05_Arquitectura/Persistencia_y_autosave.md)
- [ADR-0008](ADR-0008-puente-sqlite-rust-minimo.md)
