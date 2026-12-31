---
id: ADR-0006
tipo: adr
estado: aceptado
fecha: 2026-12-30
fase: 0
---

# ADR-0006: Editor Markdown en panel lateral con vista previa conmutable

## Contexto

Los nodos de texto del MVP guardan Markdown. El usuario confirmó que la edición debe hacerse en un panel lateral y que quiere editor y vista previa. La tarjeta del nodo debe seguir mostrando contenido legible sin abrir el panel. La solución debe ser auditable, segura frente a HTML y adecuada para textos técnicos con bloques de código.

## Decisión

- El contenido se edita en el **panel lateral**, no dentro de la tarjeta.
- El panel tiene dos modos excluyentes: **Edición** y **Vista previa**, con un control visible para alternar.
- El editor es **CodeMirror 6** con resaltado de sintaxis Markdown.
- La tarjeta del nodo renderiza una vista previa del Markdown.
- El contenido se guarda como `{ "markdown": "..." }`.
- El render no ejecuta HTML crudo ni carga recursos remotos.
- La librería de render Markdown se elige en Fase 2/3 y se registra en [Stack](../05_Arquitectura/Stack.md).

## Alternativas consideradas

| Alternativa | Motivo de descarte |
|---|---|
| **Editor WYSIWYG (como TipTap o ProseMirror)** | Más complejo de implementar y auditar; el usuario prefiere Markdown con vista previa |
| **Edición directa en la tarjeta del nodo** | Mezcla lectura y edición dentro del canvas, complica la selección y el rendimiento con miles de nodos |
| **`textarea` simple** | Insuficiente para resaltado, atajos y edición cómoda de Markdown técnico |
| **Vista dividida simultánea** | Más superficie de UI y sincronización; se pospone fuera del MVP |

## Consecuencias

**Positivas**

- El Markdown fuente es explícito y fácil de auditar.
- CodeMirror 6 es maduro y extensible.
- La tarjeta y la vista previa comparten el mismo render, con una sola representación que mantener.

**Negativas y riesgos**

- La alternancia exige un clic para ver el resultado; no hay WYSIWYG en el MVP.
- Hay que desinfectar el render y deshabilitar HTML crudo.
- GFM (tablas, tareas, tachado) queda pendiente de aprobación.

## Relacionados

- [Editor Markdown](../03_Experiencia/Editor_Markdown.md)
- [Stack](../05_Arquitectura/Stack.md)
- [Seguridad y privacidad](../05_Arquitectura/Seguridad_y_privacidad.md)
