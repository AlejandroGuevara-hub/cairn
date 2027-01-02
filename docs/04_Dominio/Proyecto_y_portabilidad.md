---
id: DOM-004
tipo: nota
estado: vigente
alcance: dominio
fase: 2
actualizado: 2027-01-01
---

# Proyecto y portabilidad

## Decisión

Cada proyecto es una **carpeta portable** dentro del directorio de datos de la aplicación. El baúl de Obsidian no forma parte del almacenamiento de la app; el proyecto debe poder exportarse sin depender de Obsidian.

## Estructura de carpeta

```text
%APPDATA%\com.cairn.app\          # directorio de datos de la app en Windows
  projects/
    <projectId>/
      manifest.json
      project.sqlite
      assets/          # recursos locales; se usa a partir de post-MVP
      backups/         # copias previas a migraciones; se crea al migrar
        pre-v1.sqlite
```

- `<projectId>` es un ULID y coincide con `manifest.id`.
- `manifest.json` es la identidad legible del proyecto; permite listar proyectos sin abrir SQLite.
- `project.sqlite` contiene nodos, conexiones, capas, pertenencias y ajustes según [Modelo de dominio](Modelo_de_dominio.md).
- `assets/` se crea vacía al crear el proyecto y guardará imágenes, videos, audio y archivos en post-MVP; ver [Medios y recursos](Medios_y_recursos.md).
- `backups/` se crea cuando una migración necesita copia local; el nombre incluye la versión de origen (`pre-v<versión>.sqlite`).
- En Fase 2 la ruta se resolvió con el directorio de datos de Tauri y el identificador `com.cairn.app`; los archivos se manipulan con `tauri-plugin-fs` sobre `BaseDirectory.AppData` y SQLite se abre en Rust bajo esa misma ruta validada por ULID.

## Manifest

```json
{
  "id": "01J...",
  "name": "Nombre del proyecto",
  "schemaVersion": 1,
  "createdAt": "2026-12-30T00:00:00.000Z",
  "updatedAt": "2026-12-30T00:00:00.000Z"
}
```

- `name` es el único campo que cambia al renombrar; no se renombra la carpeta.
- `manifest.json` se escribe de forma atómica (archivo temporal y reemplazo). El listado y la validación se implementaron en `TauriProjectStore`; un manifest inválido se reporta como no legible.
- La lista de proyectos se obtiene leyendo los manifest de las carpetas válidas; una carpeta sin manifest válido se ignora y se reporta como no legible.

## Ciclo de vida en el MVP

| Operación | Efecto |
|---|---|
| Crear proyecto | Crea carpeta, manifest, base SQLite con esquema y capa “General” |
| Renombrar proyecto | Actualiza `name` y `updatedAt` en el manifest |
| Abrir proyecto | Valida manifest y versión; abre SQLite y aplica migraciones si corresponde |
| Eliminar proyecto | Pide confirmación explícita y elimina la carpeta completa; en el MVP no hay papelera ni deshacer |

## Exportación e importación (post-MVP)

- **Exportar:** empaquetar la carpeta del proyecto en un `.zip` que incluye manifest, base de datos y assets. El formato es el mismo que usa la app en local.
- **Importar:** descomprimir en una carpeta nueva, validar manifest y `schemaVersion`, migrar si es necesario y añadir el proyecto a la biblioteca.
- **Obsidian:** no es requisito. Una exportación legible en JSON o JSON Canvas podría añadirse como formato secundario, pero no forma parte del MVP ni condiciona el formato nativo.
- La exportación debe funcionar con la app cerrada o mediante una copia consistente de SQLite; el mecanismo exacto se define en Fase 3.

## Portabilidad y respaldo

- Copiar la carpeta del proyecto con la app cerrada es un respaldo válido.
- Con la app abierta, SQLite en modo WAL puede tener archivos `-wal` y `-shm`; la exportación debe usar el mecanismo seguro que se defina en [Persistencia y autosave](../05_Arquitectura/Persistencia_y_autosave.md).
- Los proyectos no se guardan en el repositorio Git ni en el baúl.

## Colaboración futura

El formato no se diseña como CRDT en el MVP. Para no cerrar la puerta:

- IDs ULID generados por el cliente.
- Comandos serializables.
- Esquema versionado y migrable.
- Sin identidades autoincrementales.

Ver [ADR-0007](../07_ADRs/ADR-0007-colaboracion-futura-sin-crdt.md).

## Preguntas abiertas

- ¿Se ofrecerá una ubicación de proyectos visible en Documentos o una carpeta configurable? Por ahora viven en `%APPDATA%\com.cairn.app\projects`; la exportación futura cubre el traslado.
- ¿La eliminación definitiva en el MVP debe mover la carpeta a una papelera local en lugar de borrarla? Propuesta a evaluar en Fase 3 por seguridad; no es requisito. En Fase 2 solo existe un borrado interno para revertir una creación fallida.
- ¿Se añadirá historial de versiones o copias automáticas? Fuera del MVP. En Fase 2 solo se crea una copia local antes de migrar.
- El identificador `com.cairn.app` se mantiene en Windows; se revisará antes de portar a macOS por la advertencia de Tauri sobre el sufijo `.app`.

## Relacionados

- [Modelo de dominio](Modelo_de_dominio.md)
- [Persistencia y autosave](../05_Arquitectura/Persistencia_y_autosave.md)
- [Medios y recursos](Medios_y_recursos.md)
- [ADR-0002](../07_ADRs/ADR-0002-almacenamiento-sqlite-por-proyecto.md)
