---
id: DOM-003
tipo: nota
estado: vigente
alcance: dominio
fase: 2
actualizado: 2027-01-01
---

# Modelo de capas

## Decisión

Las capas de foco viven dentro del mismo tablero y del mismo proyecto. Su comportamiento de experiencia está en [Capas de foco](../03_Experiencia/Capas_de_foco.md); esta nota define cómo se representan.

## Reglas de dominio

- **C-01:** Cada proyecto tiene un conjunto de capas; cada capa tiene `id` ULID, nombre, color opcional y cámara propia (`cameraX`, `cameraY`, `cameraZoom`).
- **C-02:** La relación entre nodos y capas es N:M mediante `layer_nodes`.
- **C-03:** Todo nodo pertenece al menos a una capa.
- **C-04:** Al crear un proyecto se crea una capa llamada **“General”**.
- **C-05:** En el MVP, la capa activa es siempre “General”: todos los nodos nuevos se asocian a ella.
- **C-06:** Un nodo nuevo, incluido el creado por “Añadir rama”, se asocia a la capa activa.
- **C-07:** Las conexiones no tienen capa propia. Su visibilidad se deriva de los extremos: ambos en foco, completa; uno fuera, atenuada u oculta; ambos fuera, atenuada u oculta.
- **C-08:** El estado de vista se guarda en `settings`: `activeLayerId` (ULID o `null` para “Ver todo”) y `layerDisplayMode` (`"dim"` o `"hide"`, por defecto `"dim"`).
- **C-09:** La cámara se guarda por capa, no por nodo ni por conexión. En Fase 2 solo existe la capa “General” y su cámara es la que se persiste; el comportamiento de “Ver todo” se define con la interfaz de capas en post-MVP.
- **C-10:** La “rama principal” no tiene marca ni campo especial. Puede corresponder a “General” o a cualquier otra capa.

## Por qué no capas disjuntas

La alternativa era que cada capa fuera un tablero independiente con sus propios nodos. Se descartó porque duplicaría el grafo, rompería las conexiones entre áreas y obligaría a copiar nodos para verlos en dos contextos. Con pertenencia N:M, un mismo nodo puede aparecer en “General” y en “Diseño” sin duplicarse. Ver [ADR-0005](../07_ADRs/ADR-0005-capas-de-foco.md).

## Operaciones previstas

- `createLayer`: crea una capa vacía con cámara inicial en el origen.
- `renameLayer`, `updateLayerColor`, `updateLayerCamera`.
- `addNodeToLayer`, `removeNodeFromLayer`: la segunda solo es válida si al nodo le queda otra capa.
- `deleteLayer`: elimina la capa y sus pertenencias; antes reasigna los nodos que quedarían sin capa.
- `setActiveLayer`, `setLayerDisplayMode`.

En el MVP solo se ejecutan internamente las operaciones necesarias para crear “General” y asociar nodos; la interfaz de gestión llega después.

## Propuesta pendiente de aprobar

- Al eliminar una capa, los nodos que quedarían sin ninguna capa se asignan a “General”.
- “General” no se puede eliminar mientras sea la única capa del proyecto.
- El nombre de una capa no puede estar vacío; la interfaz impedirá nombres duplicados, aunque el dominio no lo exige como restricción dura.
- En modo “Ver todo” se conserva la última cámara de la última capa activa.

Estas propuestas se confirman antes de implementar la interfaz de capas en post-MVP.

## Relacionados

- [Capas de foco (experiencia)](../03_Experiencia/Capas_de_foco.md)
- [Modelo de dominio](Modelo_de_dominio.md)
- [ADR-0005](../07_ADRs/ADR-0005-capas-de-foco.md)
