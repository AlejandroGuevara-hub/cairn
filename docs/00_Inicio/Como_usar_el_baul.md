---
id: INI-003
tipo: nota
estado: vigente
alcance: inicio
fase: 0
actualizado: 2026-12-30
---

# Cómo usar el baúl

## Abrir el baúl

Abre la carpeta `docs/` de este repositorio como vault en Obsidian. También puedes leerlo directamente en GitHub: los enlaces entre notas son rutas Markdown relativas y funcionan en ambos entornos.

## Estructura de una nota

Toda nota empieza con frontmatter YAML:

```yaml
---
id: DOM-001
tipo: nota
estado: vigente
alcance: dominio
fase: 0
actualizado: 2026-12-30
---
```

### Estados

| Estado | Significado |
|---|---|
| `vigente` | Decisión confirmada o regla normativa. La IA debe cumplirla. |
| `propuesto` | Propuesta inicial pendiente de aprobación o de validar en su fase. No es obligatoria todavía. |
| `pendiente` | Contenido reservado para una fase posterior; no hay decisiones tomadas. |
| `aceptado` | Estado de un ADR aprobado. |
| `rechazado` / `sustituido` | Estado de un ADR descartado o reemplazado. |
| `plantilla` | Archivo de `_plantillas`; no es normativo. |
| `borrador` | Nota o registro en elaboración; no es normativo. |

### Identificadores

Cada nota tiene un `id` estable por ámbito (`PRO-001`, `DOM-002`, `ADR-0004`, `IA-001`…). Cuando una IA justifique un cambio, debe citar el ID de las notas que lo respaldan. Los IDs no se reutilizan ni se renumeran; si una nota se divide, las nuevas notas reciben IDs nuevos y la original queda como redirección.

## Reglas de convivencia

1. **Una regla, un lugar.** La nota canónica define; las demás enlazan con `[título](ruta.md)`.
2. **No duplicar tablas ni valores.** Si un valor aparece en dos notas, una debe ser la fuente y la otra una referencia explícita.
3. **Separar tema de discusión.** Producto, experiencia, dominio y arquitectura no se mezclan en la misma nota.
4. **Marcar lo no decidido.** Usa “Preguntas abiertas” o “Por definir” en lugar de afirmar algo no aprobado.
5. **Actualizar al cambiar.** Un cambio de comportamiento actualiza la nota canónica en el mismo bloque de trabajo; si es una decisión estructural, se crea o modifica un ADR en `07_ADRs`.
6. **Registrar.** Cada fase y cada cambio relevante se anota en [Registro de cambios](../08_IA/Registro_de_cambios.md).
7. **Nombres de archivo.** Sin espacios, sin tildes y en PascalCase o snake_case según el tipo de nota; los enlaces usan rutas relativas.

## Cómo auditar un cambio de la IA

Sigue la [Checklist de auditoría](../08_IA/Checklist_de_auditoria.md). En resumen: identifica la fase y el alcance, lee las notas citadas, revisa los archivos tocados, verifica que no haya dependencias ni funciones fuera de alcance, ejecuta las pruebas indicadas y confirma que el commit está en español, es atómico y está publicado.

## Plantillas

- [Plantilla de nota](../_plantillas/Plantilla_nota.md)
- [Plantilla de ADR](../_plantillas/Plantilla_ADR.md)
- [Plantilla de auditoría](../_plantillas/Plantilla_auditoria.md)
