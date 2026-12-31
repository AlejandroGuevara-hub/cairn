---
id: IA-001
tipo: nota
estado: vigente
alcance: agentes
fase: 0
actualizado: 2026-12-30
---

# Contrato para agentes

> Este documento obliga a cualquier agente de IA que escriba, revise o audite Cairn. El usuario es la autoridad final. Ante una contradicción entre una instrucción explícita del usuario y el baúl, se detiene el trabajo, se propone la actualización documental correspondiente y se espera confirmación.

## Jerarquía de autoridad

1. Instrucción explícita y actual del usuario para la tarea.
2. Notas con estado `vigente` del ámbito correspondiente.
3. ADRs con estado `aceptado`.
4. Este contrato y las convenciones de trabajo.
5. Notas con estado `propuesto`: son contexto y propuestas, **no** reglas obligatorias.
6. Notas con estado `pendiente`: no contienen decisiones; no deben rellenarse sin aprobación.

Si dos notas vigentes se contradicen, se reporta la contradicción y se corrige la nota canónica antes de seguir.

## Antes de trabajar

1. Leer en el orden de [Orden de lectura](Orden_de_lectura.md).
2. Identificar la fase activa en [Roadmap](../06_Roadmap/Roadmap.md) y el alcance exacto de la tarea.
3. Revisar las “Preguntas abiertas” de las notas implicadas.
4. Si la tarea es ambigua, afecta al alcance, a la identidad visual o requiere una dependencia nueva, **preguntar antes de ejecutar**.
5. Declarar brevemente qué se va a cambiar y qué notas lo respaldan (citar IDs).

## Reglas de trabajo

- **Una sola fuente de verdad:** no copiar reglas entre notas; enlazar la nota canónica.
- **Sincronía documental:** todo cambio de comportamiento actualiza su nota canónica y, si corresponde, un ADR en el mismo bloque de trabajo.
- **Sin alcance oculto:** no añadir funciones, pantallas, campos, dependencias ni archivos que no estén en la fase o en la tarea aprobada.
- **Dependencias:** toda dependencia nueva se justifica en [Stack](../05_Arquitectura/Stack.md) o en un ADR antes de instalarse. Debe ser open source, compatible con MIT y sin telemetría ni red por defecto.
- **Sin red, IA ni telemetría:** prohibido añadir peticiones de red, analítica, cuentas, servicios externos, SDK de IA o actualizadores automáticos en el MVP.
- **Seguridad:** nada de secretos, claves ni datos locales en el repositorio; Markdown sin HTML crudo; permisos de Tauri mínimos.
- **Identidad:** no se cambia el nombre, la paleta, la tipografía ni los tokens sin aprobación explícita del usuario.
- **Código:** TypeScript estricto; dominio puro sin React ni Tauri; la UI no escribe SQL; Rust solo lo mínimo; nombres de código en inglés, interfaz y documentación en español.
- **Pruebas:** ningún cambio de código se commitea con pruebas, tipos o lint fallando.
- **Git:** commits atómicos en español con Conventional Commits, publicados en `origin/main`; no force push ni reescritura de historia pública. Ver [Convenciones de Git y commits](Convenciones_de_git_y_commits.md).
- **Estados:** no convertir una nota `propuesto` en `vigente` ni una decisión abierta en regla sin aprobación del usuario.
- **Transparencia:** si algo no se pudo verificar, se dice; si un requisito no se cumplió, no se marca como terminado.
- **Registro:** todo cambio relevante se anota en [Registro de cambios](Registro_de_cambios.md); el estado de la fase se actualiza en [Estado del proyecto](../00_Inicio/Estado_del_proyecto.md).

## Prohibiciones explícitas

- No inventar reglas de producto, identidad o dominio para “rellenar” huecos.
- No implementar funciones del backlog post-MVP durante el MVP sin aprobación.
- No cambiar el stack, el motor de canvas, el almacenamiento ni el modelo de capas sin ADR.
- No eliminar decisiones, ADRs ni notas históricas; se marcan como sustituidos o rechazados.
- No commitear `node_modules/`, `target/`, bases SQLite locales, binarios, `.env` ni estado local de Obsidian.
- No usar `--no-verify`, saltarse hooks ni forzar push.
- No declarar terminado algo sin haber ejecutado las comprobaciones de [Definición de terminado](Definicion_de_terminado.md).

## Al terminar

1. Ejecutar pruebas, tipos y lint cuando haya código.
2. Actualizar notas, ADRs, [Registro de cambios](Registro_de_cambios.md) y, si cambia el hito, [Estado del proyecto](../00_Inicio/Estado_del_proyecto.md).
3. Commitear en español, de forma atómica, y pushear.
4. Informar al usuario: qué cambió, archivos tocados, IDs de notas respaldatorias, pruebas ejecutadas, riesgos o preguntas abiertas.
5. Al cerrar una fase, crear el tag anotado correspondiente cuando se cumpla la definición de terminado.

## Relacionados

- [Orden de lectura](Orden_de_lectura.md)
- [Definición de terminado](Definicion_de_terminado.md)
- [Checklist de auditoría](Checklist_de_auditoria.md)
- [Convenciones de Git y commits](Convenciones_de_git_y_commits.md)
