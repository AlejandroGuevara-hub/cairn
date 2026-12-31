---
id: INI-004
tipo: nota
estado: vigente
alcance: inicio
fase: 0
actualizado: 2026-12-30
---

# Glosario

Términos usados en todo el baúl. Si un término cambia de significado, se actualiza aquí y se revisan las notas que lo usan.

| Término | Definición |
|---|---|
| **ADR** | *Architecture Decision Record*. Nota que registra una decisión estructural con su contexto, alternativas y consecuencias. Viven en `07_ADRs`. |
| **Arista / conexión** | Vínculo entre dos nodos. Tiene `id`, origen, destino, tipo, etiqueta, dirección y estilo. En el código se usa `edge`; en la interfaz, “conexión”. |
| **Autosave** | Guardado automático de los cambios sin acción manual del usuario, con estrategia de debounce y volcado al cerrar. Ver [Persistencia y autosave](../05_Arquitectura/Persistencia_y_autosave.md). |
| **Baúl** | Este conjunto de notas Markdown en `docs/`. Documentación de desarrollo; no es el almacenamiento de los proyectos de la app. |
| **Cairn** | Nombre del proyecto y de la app. Montón de piedras que marca una ruta; metáfora de nodos como hitos y conexiones como caminos. |
| **Capa de foco** | Conjunto de nodos destacados dentro del mismo tablero. Un nodo puede pertenecer a varias capas; cada capa guarda su cámara. Ver [Capas de foco](../03_Experiencia/Capas_de_foco.md). |
| **Culling** | Técnica de renderizado que evita dibujar o montar lo que queda fuera del viewport. |
| **Debounce** | Retrasar el guardado hasta que el usuario deja de escribir o mover durante un intervalo corto. |
| **Inspector / panel lateral** | Panel derecho donde se edita el contenido del nodo seleccionado (Markdown) o las propiedades de una conexión. |
| **LOD** | *Level of Detail*. Simplificación visual de nodos y conexiones según el nivel de zoom. |
| **Manifest** | Archivo `manifest.json` de cada proyecto con su identidad y metadatos básicos: `id`, `name`, `schemaVersion`, fechas. |
| **MOC** | *Map of Content*. Nota que sirve de índice y enlaza otras notas, como [Inicio](Inicio.md). |
| **MVP** | Primera versión útil y acotada descrita en [Criterios de aceptación del MVP](../06_Roadmap/Criterios_de_aceptacion_MVP.md). |
| **Nodo** | Unidad de contenido y tarjeta visual dentro del tablero. En el MVP solo existe el tipo texto; el modelo contempla más tipos a futuro. |
| **Proyecto** | Unidad de trabajo del usuario. Se guarda como carpeta portable con manifest, base SQLite y, más adelante, recursos. |
| **Rama** | En la interfaz, una conexión de tipo `branch` que suele crear un nodo nuevo. No es una entidad ni una jerarquía obligatoria. Ver [Reglas del grafo](../04_Dominio/Reglas_del_grafo.md). |
| **Tablero** | Lienzo 2D infinito del proyecto donde se ubican los nodos y conexiones. Es único por proyecto; las capas cambian el foco, no el tablero. |
| **ULID** | Identificador único ordenable por tiempo que se usa como clave primaria estable. |
| **Viewport / cámara** | Porción visible del tablero, definida por posición (`x`, `y`) y zoom. |
