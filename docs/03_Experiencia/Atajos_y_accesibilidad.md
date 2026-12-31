---
id: EXP-005
tipo: nota
estado: propuesto
alcance: experiencia
fase: 0
actualizado: 2026-12-30
---

# Atajos y accesibilidad

> **Estado: propuesto.** Nada de esta nota es normativo hasta que el usuario lo apruebe antes de implementarlo en Fase 2 o Fase 3. Los gestos confirmados de navegación están en [Navegación del tablero](Navegacion_del_tablero.md).

## Atajos propuestos para el MVP

| Acción | Propuesta |
|---|---|
| Desplazar el tablero (pan) | Arrastrar el fondo con el botón principal; también `Espacio` + arrastrar o botón central del ratón |
| Zoom | `Ctrl` + rueda o pinza en trackpad; hacer zoom hacia el puntero |
| Crear nodo de texto | Doble clic en el fondo (nace en ese punto) o botón “Nuevo nodo” (nace en el centro del viewport) |
| Mover nodo | Arrastrar el nodo |
| Seleccionar | Clic en nodo o conexión |
| Abrir editor del nodo seleccionado | `Enter` con el foco en el tablero |
| Añadir rama | Arrastrar desde el conector del nodo y soltar en espacio vacío |
| Conectar con nodo existente | Arrastrar desde el conector y soltar sobre otro nodo |
| Deseleccionar o cancelar | `Escape` |
| Eliminar selección | `Supr` o `Retroceso` |
| Forzar guardado | `Ctrl` + `S` (habitualmente innecesario por el autosave) |

La propuesta de gestos del ratón sigue el modelo de Figma y Canva: la rueda sola desplaza; `Ctrl` + rueda hace zoom.

## Accesibilidad propuesta

- **Contraste:** texto y controles cumplen como mínimo WCAG AA (4,5:1 en texto normal) en el tema oscuro.
- **Foco visible:** todo control interactivo tiene un estado de foco claro y navegable con teclado.
- **Teclado:** los paneles, formularios y menús se pueden usar sin ratón; el tablero ofrece una alternativa para crear y seleccionar nodos.
- **Nodos en HTML:** las tarjetas son elementos reales con texto seleccionable y accesible, no dibujos opacos.
- **Movimiento:** las animaciones de cámara y transiciones respetan `prefers-reduced-motion`.
- **Etiquetas:** iconos y conectores tienen nombre accesible; el color nunca es el único indicador de estado.
- **Idioma:** la interfaz del MVP está en español; los textos se estructuran para facilitar una futura internacionalización.

## Preguntas abiertas

- ¿Se aprueba la tabla de atajos tal como está?
- ¿Se admiten atajos alternativos para usuarios de trackpad?
- ¿Qué nivel de accesibilidad se convierte en criterio obligatorio del MVP y qué queda como objetivo de calidad?

## Relacionados

- [Navegación del tablero](Navegacion_del_tablero.md)
- [Nodos y conexiones](Nodos_y_conexiones.md)
- [Identidad visual](../02_Identidad/Identidad_visual.md)
- [Criterios de aceptación del MVP](../06_Roadmap/Criterios_de_aceptacion_MVP.md)
