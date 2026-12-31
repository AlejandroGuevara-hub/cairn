---
id: EXP-002
tipo: nota
estado: vigente
alcance: experiencia
fase: 0
actualizado: 2026-12-30
---

# Nodos y conexiones

## Nodos

Un **nodo** es una tarjeta ubicada en el tablero que contiene información. En el MVP solo existe el tipo **texto**; el modelo contempla imagen, video, audio, enlace, archivo y grupo para después.

- El nodo muestra una **vista renderizada** de su contenido Markdown.
- El contenido completo se edita en el **panel lateral** con editor y vista previa conmutable. Ver [Editor Markdown](Editor_Markdown.md).
- El nodo puede crearse en una posición libre del tablero y moverse arrastrándolo; su posición se guarda.
- En el MVP se trabaja con un solo nodo seleccionado a la vez.
- Al eliminar un nodo se eliminan también sus conexiones y su pertenencia a capas, con confirmación si tiene contenido o conexiones.
- Los nodos no tienen un “nodo raíz” obligatorio ni un orden jerárquico implícito.

Tipos previstos para después del MVP: `text`, `image`, `video`, `audio`, `link`, `file`, `group` (este último solo agrupa visualmente). Detalle en [Medios y recursos](../04_Dominio/Medios_y_recursos.md).

## Conexiones

Una **conexión** vincula dos nodos y tiene tres atributos siempre presentes en el modelo:

| Atributo | Significado | Valor inicial en el MVP |
|---|---|---|
| Tipo | Naturaleza de la relación | `branch` (“Rama”) |
| Etiqueta | Texto libre que describe la relación | Vacía |
| Dirección | Si la conexión es dirigida (`directed`) o no | Dirigida, del origen al destino |

- El grafo es libre: un nodo puede tener varios orígenes, formarse ciclos y existir varias conexiones entre el mismo par. Ver [Reglas del grafo](../04_Dominio/Reglas_del_grafo.md).
- El inspector de conexión del MVP permite editar tipo, etiqueta y si es dirigida.
- “Añadir rama” es una acción sobre un nodo: crea un nodo hijo y una conexión `branch` dirigida desde el nodo original.
- Al eliminar una conexión no se eliminan sus nodos.

## Interacciones del MVP

1. **Crear nodo:** acción visible para crear un nodo de texto; nace en la capa activa (en el MVP, “General”).
2. **Mover nodo:** arrastrar el nodo; la posición se persiste al soltar.
3. **Seleccionar:** clic en el nodo o en la conexión; el panel lateral muestra el inspector correspondiente.
4. **Añadir rama:** arrastrar desde el conector de un nodo y soltar en espacio vacío; se crea un nodo nuevo y la conexión `branch`.
5. **Conectar nodos existentes:** arrastrar desde el conector de un nodo y soltar sobre otro nodo; se crea la conexión origen → destino.
6. **Editar conexión:** seleccionar la conexión y cambiar tipo, etiqueta o dirección en el panel lateral.
7. **Eliminar:** borrar el nodo o la conexión seleccionada. Si se borra un nodo, se eliminan sus conexiones incidentes.

Los gestos propuestos para estas acciones están en [Atajos y accesibilidad](Atajos_y_accesibilidad.md).

## Propuesta pendiente de aprobar

- **Crear nodo:** doble clic en el fondo crea un nodo en ese punto; el botón “Nuevo nodo” lo crea en el centro del viewport.
- **Tipos de conexión iniciales:** `branch` (Rama), `reference` (Referencia), `dependency` (Dependencia), `related` (Relacionada) y `custom` (Otra), además de permitir una etiqueta libre.
- **Eliminar nodo:** pedir confirmación si tiene contenido o conexiones; eliminar una conexión es directo.
- **Redimensionar nodos:** fuera del MVP; el nodo usa un tamaño inicial guardado en su modelo.

## Fuera del MVP

- Selección múltiple y edición en lote.
- Copiar, pegar y duplicar nodos.
- Redimensionar nodos manualmente.
- Estilos visuales personalizados por nodo.
- Relaciones con propiedades adicionales más allá de tipo, etiqueta y dirección.

## Relacionados

- [Editor Markdown](Editor_Markdown.md)
- [Reglas del grafo](../04_Dominio/Reglas_del_grafo.md)
- [Modelo de dominio](../04_Dominio/Modelo_de_dominio.md)
- [Criterios de aceptación del MVP](../06_Roadmap/Criterios_de_aceptacion_MVP.md)
