---
id: IA-003
tipo: nota
estado: vigente
alcance: agentes
fase: 0
actualizado: 2026-12-30
---

# Definición de terminado

Una tarea está terminada solo cuando se cumplen los criterios de su tipo y existe evidencia verificable. “Funciona en mi máquina” sin prueba o comprobación documentada no cuenta como terminado.

## Para una nota o cambio de documentación

- [ ] La nota tiene frontmatter completo: `id`, `tipo`, `estado`, `alcance`, `fase`, `actualizado`.
- [ ] El estado refleja la realidad: `vigente`, `propuesto` o `pendiente`.
- [ ] El tema vive en una sola nota canónica; las demás enlazan sin duplicar reglas.
- [ ] Los enlaces relativos apuntan a archivos existentes.
- [ ] Las decisiones no confirmadas están en “Preguntas abiertas” o marcadas como propuesta.
- [ ] Si cambia el alcance, la arquitectura o el estado de una fase, se actualizan [Estado del proyecto](../00_Inicio/Estado_del_proyecto.md) y [Registro de cambios](Registro_de_cambios.md).
- [ ] Si es una decisión estructural, existe o se actualiza su ADR.
- [ ] El cambio está commiteado en español y publicado.

## Para un cambio de código

- [ ] Está dentro de la fase activa y de una nota o criterio de aceptación vigente.
- [ ] No añade funciones, campos ni dependencias fuera de alcance.
- [ ] El dominio permanece puro y probado; la UI no escribe SQL.
- [ ] TypeScript compila en modo estricto; ESLint y Prettier no reportan errores.
- [ ] Pasan las pruebas unitarias, de integración y de interfaz aplicables.
- [ ] Las pruebas nuevas cubren el comportamiento agregado o corregido.
- [ ] Se cumplen los presupuestos de rendimiento afectados o se documenta la medición.
- [ ] No hay peticiones de red, telemetría, secretos ni HTML crudo ejecutado.
- [ ] La UI respeta la identidad visual y los tokens aprobados.
- [ ] Se actualizaron las notas canónicas y, si aplica, los ADRs.
- [ ] Se agregó la entrada en [Registro de cambios](Registro_de_cambios.md).
- [ ] El commit está en español, es atómico y está publicado.

## Para cerrar una fase

- [ ] Se cumplieron todos los entregables y criterios de la fase en [Roadmap](../06_Roadmap/Roadmap.md).
- [ ] Cuando la fase tiene puerta de aprobación del usuario (identidad y MVP), existe aprobación explícita.
- [ ] Las pruebas y comprobaciones manuales están registradas.
- [ ] La documentación, el [Registro de cambios](Registro_de_cambios.md) y el [Estado del proyecto](../00_Inicio/Estado_del_proyecto.md) están actualizados.
- [ ] El árbol de trabajo está limpio y todos los commits están en `origin/main`.
- [ ] Se creó el tag anotado de la fase (`fase-0-baul`, `fase-1-identidad`, `fase-2-esqueleto`, `fase-3-mvp`).
- [ ] El informe de cierre indica qué se entregó, qué se probó y qué quedó abierto.

## Para un commit

- [ ] Es un cambio lógico coherente y no mezcla áreas no relacionadas.
- [ ] El mensaje sigue [Convenciones de Git y commits](Convenciones_de_git_y_commits.md): Conventional Commits, en español, en imperativo.
- [ ] El cuerpo explica el qué y el porqué, y cita IDs cuando aporta trazabilidad.
- [ ] No incluye archivos ignorados, secretos, bases locales ni binarios.
- [ ] Fue pusheado a `origin/main`.

## Qué no cuenta como terminado

- Un TODO sin nota, criterio o pregunta abierta que lo respalde.
- Una funcionalidad sin prueba ni comprobación manual documentada.
- Un cambio de comportamiento con documentación desactualizada.
- Una dependencia instalada sin justificación.
- Un commit que no está publicado.
- Una fase sin tag cuando corresponde cerrarla.
