---
id: ADR-0005
tipo: adr
estado: aceptado
fecha: 2026-12-30
fase: 0
---

# ADR-0005: Capas de foco dentro del mismo tablero

## Contexto

El usuario quiere recorrer el proyecto por áreas: por ejemplo, dejar de mirar la rama principal y pasar a un apartado “Diseño” para ver esa rama principalmente. La primera idea hablaba de “cambiar de capa” en un menú lateral. Se necesita que el grafo siga siendo uno solo y que las conexiones entre áreas no se rompan.

## Decisión

- Existe **un solo tablero por proyecto**.
- Una **capa de foco** es una etiqueta que destaca un subconjunto de nodos; no es un tablero ni una copia.
- La relación nodo-capa es **N:M**: un nodo puede pertenecer a varias capas.
- Cada capa guarda su propia **cámara** (posición y zoom).
- Al activar una capa, el resto de nodos se atenúa por defecto o se oculta en modo “solo esta capa”. “Ver todo” muestra el tablero completo.
- Las conexiones no tienen capa: su visibilidad se deriva de sus extremos.
- Cada proyecto nace con una capa “General”. En el MVP la capa activa es “General” y no hay interfaz de gestión; la interfaz de capas es post-MVP.

## Alternativas consideradas

| Alternativa | Motivo de descarte |
|---|---|
| **Capas como tableros independientes** | Duplicaría datos y nodos, rompería las conexiones entre áreas y obligaría a copiar contenido para verlo en dos contextos |
| **Filtros por etiqueta de nodo** | Menos visual y más técnico; las capas necesitan cámara propia y control de atenuación |
| **Submapas jerárquicos** | Reintroduce una jerarquía que el usuario no quiere como estructura principal |

## Consecuencias

**Positivas**

- Un nodo puede mostrarse en “General” y en “Diseño” sin duplicarse.
- Las conexiones entre capas siguen existiendo en el grafo.
- La cámara por capa permite saltar entre contextos sin perder la ubicación.

**Negativas y riesgos**

- La interfaz de capas añade complejidad de gestión (crear, asignar, eliminar, reasignar).
- Hay que definir visualmente la atenuación de nodos y conexiones fuera de foco.
- El modelo y las migraciones deben incluir capas desde el inicio aunque la UI llegue después.

## Relacionados

- [Capas de foco (experiencia)](../03_Experiencia/Capas_de_foco.md)
- [Modelo de capas](../04_Dominio/Modelo_de_capas.md)
- [Post-MVP](../06_Roadmap/Post_MVP.md)
