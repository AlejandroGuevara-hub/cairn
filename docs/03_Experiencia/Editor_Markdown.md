---
id: EXP-004
tipo: nota
estado: vigente
alcance: experiencia
fase: 0
actualizado: 2026-12-30
---

# Editor Markdown

## Decisión confirmada

El contenido de los nodos de texto se edita en el **panel lateral** de la aplicación, no dentro de la tarjeta del nodo. El panel ofrece **editor y vista previa conmutables**.

- **Editor:** CodeMirror 6, con resaltado de sintaxis Markdown.
- **Vista previa:** renderiza el Markdown del nodo seleccionado.
- La tarjeta del nodo muestra una vista renderizada de su contenido, para leerlo sin abrir el panel.
- El contenido se guarda como `{ "markdown": "..." }` en el campo `content` del nodo. Ver [Modelo de dominio](../04_Dominio/Modelo_de_dominio.md).

## Comportamiento

- El panel lateral tiene dos modos excluyentes: **Edición** y **Vista previa**. Un control visible alterna entre ambos.
- Al seleccionar un nodo de texto, el panel muestra su contenido; al seleccionar una conexión, muestra el inspector de la conexión.
- Al escribir, los cambios se guardan automáticamente con debounce; al cambiar de nodo o cerrar la aplicación se fuerza el guardado pendiente. Ver [Persistencia y autosave](../05_Arquitectura/Persistencia_y_autosave.md).
- El Markdown no se ejecuta ni se interpreta como HTML: el contenido se renderiza de forma segura. Ver [Seguridad y privacidad](../05_Arquitectura/Seguridad_y_privacidad.md).
- En el MVP no se cargan recursos remotos desde el Markdown: no se incrustan imágenes externas ni iframes.

## Propuesta pendiente de aprobar

- **Markdown base:** encabezados, párrafos, listas, citas, énfasis, código en línea y bloques de código, enlaces y separadores.
- **GFM:** tablas, listas de tareas y tachado se evaluarán antes de Fase 3; si se adopta, se documenta aquí y en [Stack](../05_Arquitectura/Stack.md).
- **HTML crudo:** deshabilitado. Si una nota lo contiene, se muestra como texto o se ignora su renderizado.
- **Enlaces externos:** se abren en el navegador del sistema; la decisión exacta se toma en Fase 3.
- **Estado inicial del panel:** al seleccionar un nodo, se abre en el último modo usado por el usuario durante la sesión.

## Fuera del MVP

- Vista dividida editor + vista previa simultánea.
- Edición directa dentro de la tarjeta del nodo.
- Barras de herramientas de formato, autocompletado o adjuntos Markdown.
- Resaltado de sintaxis dentro de la vista previa más allá de bloques de código.
- Historial de versiones del documento.

## Preguntas abiertas

- ¿Se adopta GFM en el MVP?
- ¿Los enlaces externos se abren con un clic o requieren confirmación? Por seguridad, la propuesta es abrirlos en el navegador del sistema.
- ¿Qué ocurre con una imagen Markdown `![...](...)` en el MVP? Propuesta: no se carga; se muestra como texto alternativo o enlace, coherente con la regla de no hacer peticiones de red.

## Relacionados

- [Nodos y conexiones](Nodos_y_conexiones.md)
- [ADR-0006](../07_ADRs/ADR-0006-editor-markdown-con-vista-previa.md)
- [Persistencia y autosave](../05_Arquitectura/Persistencia_y_autosave.md)
- [Seguridad y privacidad](../05_Arquitectura/Seguridad_y_privacidad.md)
