---
id: DOM-001
tipo: nota
estado: vigente
alcance: dominio
fase: 0
actualizado: 2026-12-30
---

# Modelo de dominio

## Principios

- **IDs:** ULID como clave primaria estable, generado en la aplicación. Nunca se usa un autoincremental como identidad.
- **Fechas:** ISO 8601 en UTC (`createdAt`, `updatedAt`).
- **Validación:** las reglas viven en el dominio en TypeScript; la base de datos refuerza integridad con claves foráneas y restricciones básicas.
- **Persistencia:** una base SQLite por proyecto. El manifest del proyecto guarda la identidad; ver [Proyecto y portabilidad](Proyecto_y_portabilidad.md).
- **Compatibilidad futura:** las mutaciones se modelan como comandos serializables; no hay CRDT ni servidor en el MVP. Ver [ADR-0007](../07_ADRs/ADR-0007-colaboracion-futura-sin-crdt.md).
- **Idioma:** los identificadores de código y esquema van en inglés; la documentación y la interfaz, en español.

## Entidades

### Proyecto (manifest)

| Campo | Tipo | Descripción |
|---|---|---|
| `id` | ULID | Identidad del proyecto; coincide con el nombre de su carpeta |
| `name` | texto | Nombre visible; editable |
| `schemaVersion` | entero | Versión del formato para migraciones |
| `createdAt` | fecha ISO | Creación |
| `updatedAt` | fecha ISO | Última modificación del proyecto |

### Nodo (`nodes`)

| Campo | Tipo | Descripción |
|---|---|---|
| `id` | ULID | Clave primaria |
| `type` | texto | Tipo de nodo; en el MVP solo `text` |
| `x`, `y` | real | Posición en coordenadas de mundo; cualquier valor finito |
| `width`, `height` | real > 0 | Tamaño de la tarjeta en unidades de mundo |
| `content` | JSON en texto | Contenido según el tipo; para `text`: `{ "markdown": "..." }` |
| `style` | JSON en texto, opcional | Reservado para estilo por nodo; nulo en el MVP |
| `zIndex` | entero | Orden de apilamiento; por defecto `0` |
| `createdAt`, `updatedAt` | fecha ISO | Auditoría básica |

El contenido por tipo se valida en el dominio. Los tipos futuros y sus formas están en [Medios y recursos](Medios_y_recursos.md).

### Conexión (`edges`)

| Campo | Tipo | Descripción |
|---|---|---|
| `id` | ULID | Clave primaria |
| `sourceId` | ULID | Nodo origen; FK a `nodes(id)` |
| `targetId` | ULID | Nodo destino; FK a `nodes(id)` |
| `type` | texto | Tipo de relación; por defecto `branch` |
| `label` | texto | Etiqueta libre; por defecto vacía |
| `directed` | booleano | Si es dirigida de `sourceId` a `targetId` |
| `style` | JSON en texto, opcional | Reservado para estilo por conexión |
| `createdAt`, `updatedAt` | fecha ISO | Auditoría básica |

Las dos claves foráneas usan `ON DELETE CASCADE`: al eliminar un nodo se eliminan sus conexiones incidentes. No hay tabla `branches`; ver [Reglas del grafo](Reglas_del_grafo.md).

### Capa (`layers`)

| Campo | Tipo | Descripción |
|---|---|---|
| `id` | ULID | Clave primaria |
| `name` | texto | Nombre visible; no vacío |
| `color` | texto, opcional | Identificador de color de la capa |
| `cameraX`, `cameraY` | real | Centro de la cámara en el mundo |
| `cameraZoom` | real > 0 | Zoom guardado de la capa |
| `createdAt`, `updatedAt` | fecha ISO | Auditoría básica |

### Pertenencia a capa (`layer_nodes`)

| Campo | Tipo | Descripción |
|---|---|---|
| `layerId` | ULID | FK a `layers(id)` con `ON DELETE CASCADE` |
| `nodeId` | ULID | FK a `nodes(id)` con `ON DELETE CASCADE` |
| `createdAt` | fecha ISO | Alta de la pertenencia |

Clave primaria compuesta `(layerId, nodeId)`. Un nodo puede pertenecer a varias capas. Ver [Modelo de capas](Modelo_de_capas.md).

### Ajustes del proyecto (`settings`)

Tabla clave-valor (`key` texto PK, `value` JSON en texto, `updatedAt`). Claves definidas:

- `activeLayerId`: ULID de la capa activa, o `null` para “Ver todo”.
- `layerDisplayMode`: `"dim"` o `"hide"`.

## Relaciones

- Proyecto 1 — N nodos.
- Proyecto 1 — N conexiones.
- Proyecto 1 — N capas.
- Conexión N — 1 nodo origen y N — 1 nodo destino.
- Capa N — M nodos mediante `layer_nodes`.
- Proyecto 1 — N ajustes.

## Comandos de aplicación

Las mutaciones pasan por comandos validados en el dominio y persistidos en una transacción:

- Proyecto: `createProject`, `renameProject`, `deleteProject`.
- Nodos: `createNode`, `moveNode`, `updateNodeContent`, `deleteNode`.
- Conexiones: `createEdge`, `updateEdge`, `deleteEdge`, `createBranch`.
- Capas: `createLayer`, `renameLayer`, `deleteLayer`, `addNodeToLayer`, `removeNodeFromLayer`, `setActiveLayer`, `setLayerDisplayMode`.
- Cámara: `updateLayerCamera`.

`createBranch` crea en una sola transacción un nodo de texto y una conexión `branch` dirigida. Los comandos devuelven el estado resultante o un error de dominio; la interfaz no escribe SQL directamente.

## Invariantes

- Los extremos de una conexión existen siempre.
- `width`, `height` y `cameraZoom` son mayores que cero.
- Todo nodo pertenece al menos a una capa.
- Al eliminar un nodo se eliminan sus conexiones y pertenencias.
- El nombre del proyecto y el nombre de una capa no están vacíos.

## Preguntas abiertas

- ¿Se necesita `updatedAt` por capa o basta con el del proyecto? Se mantiene por ahora para ordenar y auditar.
- ¿Qué tipo de conexión personalizada se ofrece en el inspector del MVP? Ver [Nodos y conexiones](../03_Experiencia/Nodos_y_conexiones.md).
- El esquema físico y las migraciones exactas se fijan en Fase 2; este documento es la fuente de dominio.

## Relacionados

- [Reglas del grafo](Reglas_del_grafo.md)
- [Modelo de capas](Modelo_de_capas.md)
- [Proyecto y portabilidad](Proyecto_y_portabilidad.md)
- [Persistencia y autosave](../05_Arquitectura/Persistencia_y_autosave.md)
- [ADR-0002](../07_ADRs/ADR-0002-almacenamiento-sqlite-por-proyecto.md)
- [ADR-0004](../07_ADRs/ADR-0004-grafo-libre-y-conexiones-tipadas.md)
