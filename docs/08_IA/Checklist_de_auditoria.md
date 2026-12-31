---
id: IA-004
tipo: nota
estado: vigente
alcance: agentes
fase: 0
actualizado: 2026-12-30
---

# Checklist de auditoría

Úsala para revisar el trabajo de una IA, o como autocomprobación antes de cerrar una tarea. Cada casilla debe poder responderse con evidencia: archivo, línea, prueba, comando o commit.

## 1. Alcance y fase

- [ ] La tarea corresponde a la fase activa del [Roadmap](../06_Roadmap/Roadmap.md).
- [ ] Los archivos tocados son los necesarios; no hay cambios colaterales ni funciones no pedidas.
- [ ] Las decisiones nuevas están respaldadas por una nota vigente o una instrucción explícita del usuario.
- [ ] Las preguntas abiertas se resolvieron o se dejaron documentadas, no rellenadas por suposición.

## 2. Documentación

- [ ] La nota canónica del tema fue actualizada.
- [ ] No se duplicaron reglas ni valores entre notas.
- [ ] El frontmatter y el estado (`vigente`, `propuesto`, `pendiente`) son correctos.
- [ ] Los enlaces relativos funcionan.
- [ ] Si cambió una decisión estructural, hay ADR nuevo o actualizado.
- [ ] [Registro de cambios](Registro_de_cambios.md) y, si aplica, [Estado del proyecto](../00_Inicio/Estado_del_proyecto.md) están al día.

## 3. Código y dominio (cuando aplica)

- [ ] TypeScript estricto sin errores; ESLint y Prettier limpios.
- [ ] El dominio no importa React, Tauri ni SQLite.
- [ ] La UI no contiene SQL ni reglas de negocio.
- [ ] Los comandos validan y persisten en transacción.
- [ ] No hay `any` injustificado, código muerto ni `console.log` olvidados.
- [ ] Rust sigue siendo mínimo y justificado.

## 4. Datos y persistencia (cuando aplica)

- [ ] Los cambios de esquema tienen migración y prueba.
- [ ] El autosave no pierde cambios confirmados al cerrar normalmente.
- [ ] Las claves foráneas y eliminaciones en cascada se respetan.
- [ ] No se guardan binarios ni secretos en SQLite ni en el repositorio.
- [ ] Los IDs nuevos son ULID y las fechas son ISO 8601 UTC.

## 5. Experiencia e identidad (cuando aplica)

- [ ] Se respetan tokens, tipografía, paleta y lenguaje visual aprobados.
- [ ] Los estados de selección, foco, atenuación y error son claros.
- [ ] Los atajos y la accesibilidad corresponden a lo aprobado; lo `propuesto` no se presenta como definitivo.
- [ ] La interfaz está en español y los identificadores de código en inglés.

## 6. Seguridad y privacidad

- [ ] No hay peticiones de red, telemetría, cuentas, SDK de IA ni actualizadores.
- [ ] No hay secretos ni datos locales versionados.
- [ ] Markdown no ejecuta HTML crudo ni carga recursos remotos.
- [ ] Las capacidades de Tauri y la CSP no se ampliaron sin justificación.

## 7. Pruebas y rendimiento

- [ ] Se ejecutaron las pruebas indicadas por [Estrategia de pruebas](../09_Calidad/Estrategia_de_pruebas.md) y pasan.
- [ ] Hay pruebas nuevas para el comportamiento nuevo o corregido.
- [ ] Se midió o comprobó el rendimiento afectado según [Presupuestos de rendimiento](../09_Calidad/Presupuestos_de_rendimiento.md).
- [ ] Se hizo la comprobación manual de escritorio cuando el cambio lo requiere.

## 8. Git y cierre

- [ ] Los commits están en español, usan Conventional Commits y son atómicos.
- [ ] El cuerpo del commit explica el porqué y cita IDs cuando aplica.
- [ ] No se commiteó `node_modules/`, `target/`, bases locales, binarios ni secretos.
- [ ] Todos los commits están publicados en `origin/main`.
- [ ] No se reescribió historia pública ni se hizo force push.
- [ ] Al cerrar fase: tag anotado creado y [Definición de terminado](Definicion_de_terminado.md) cumplida.

## 9. Veredicto

- [ ] **Aprobado:** cumple todo lo obligatorio.
- [ ] **Aprobado con observaciones:** cumple, con mejoras menores registradas.
- [ ] **Rechazado:** falta un requisito, hay alcance oculto, pruebas fallidas o documentación contradictoria.

Registra el resultado con la [Plantilla de auditoría](../_plantillas/Plantilla_auditoria.md).
