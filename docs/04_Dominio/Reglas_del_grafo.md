---
id: DOM-002
tipo: nota
estado: vigente
alcance: dominio
fase: 0
actualizado: 2026-12-30
---

# Reglas del grafo

## Decisión

Cairn usa un **grafo libre**. No existe una jerarquía de árbol obligatoria ni un nodo raíz estructural. “Rama” es el nombre de un tipo de conexión y de una acción de la interfaz que crea un nodo conectado; no es una entidad separada. Ver [ADR-0004](../07_ADRs/ADR-0004-grafo-libre-y-conexiones-tipadas.md).

## Reglas normativas

| ID | Regla |
|---|---|
| G-01 | Cualquier nodo puede conectarse con cualquier otro; no hay un nodo raíz obligatorio ni un nodo “principal” con privilegios. |
| G-02 | Un nodo puede tener varios orígenes y varios destinos (múltiples padres). |
| G-03 | Se permiten ciclos. Cualquier recorrido debe usar un conjunto de visitados y no asumir un grafo acíclico. |
| G-04 | Pueden existir varias conexiones entre el mismo par de nodos, con distinto `id`, tipo o etiqueta. |
| G-05 | Toda conexión tiene `sourceId`, `targetId`, `type`, `label` y `directed`. El tipo por defecto es `branch`; la etiqueta por defecto es vacía; por defecto es dirigida. |
| G-06 | No existe una tabla ni una entidad `Branch`. Los tipos de conexión son valores del campo `type`. |
| G-07 | Los extremos de una conexión deben existir. Al eliminar un nodo se eliminan en cascada sus conexiones y sus pertenencias a capas. |
| G-08 | Eliminar una conexión no elimina nodos. |
| G-09 | Un nodo puede existir sin ninguna conexión. |
| G-10 | En el MVP no se crean auto-conexiones (`sourceId = targetId`); el comando `createEdge` las rechaza. Que se permitan en el futuro sería una decisión explícita. |
| G-11 | La acción “Añadir rama” (`createBranch`) crea en una transacción un nodo de texto y una conexión `branch` dirigida desde el nodo origen hacia el nodo nuevo. |
| G-12 | Los nodos nuevos, incluidos los creados por `createBranch`, se asocian a la capa activa. En el MVP la capa activa es “General”. |

## Crear una rama

Entrada del comando `createBranch`:

- `sourceId`: nodo de origen existente.
- `position`: coordenadas de mundo donde nace el nodo nuevo.
- `content`: `{ "markdown": "" }` inicialmente.

Resultado en una transacción:

1. Se crea un nodo `text` con ULID nuevo.
2. Se crea una conexión con `type: "branch"`, `label: ""`, `directed: true`, `sourceId` = nodo origen, `targetId` = nodo nuevo.
3. El nodo nuevo se asocia a la capa activa.
4. Si algo falla, no se crea ninguna de las dos cosas.

## Conectar nodos existentes

El comando `createEdge` recibe `sourceId`, `targetId`, `type`, `label`, `directed` y valida que ambos nodos existan y sean distintos. El sentido es siempre `sourceId` → `targetId`; la interfaz decide qué nodo es el origen según desde dónde se arrastra el conector.

## Tipos de conexión

El campo `type` es texto. El tipo `branch` es obligatorio como valor inicial. Los valores iniciales propuestos para el inspector del MVP son:

| Valor | Etiqueta en interfaz |
|---|---|
| `branch` | Rama |
| `reference` | Referencia |
| `dependency` | Dependencia |
| `related` | Relacionada |
| `custom` | Otra |

La propuesta no es normativa hasta que se apruebe antes de Fase 3; el modelo no impide tipos libres.

## Relacionados

- [Modelo de dominio](Modelo_de_dominio.md)
- [Nodos y conexiones](../03_Experiencia/Nodos_y_conexiones.md)
- [ADR-0004](../07_ADRs/ADR-0004-grafo-libre-y-conexiones-tipadas.md)
