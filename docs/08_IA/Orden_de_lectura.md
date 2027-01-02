---
id: IA-002
tipo: nota
estado: vigente
alcance: agentes
fase: 0
actualizado: 2027-01-01
---

# Orden de lectura

Lee primero esta secuencia base y después las notas del ámbito de tu tarea. No hace falta leer todas las notas para cada cambio, pero tampoco se deben saltar las que gobiernan el área tocada.

## Base obligatoria

1. [Inicio](../00_Inicio/Inicio.md) (INI-001)
2. [Estado del proyecto](../00_Inicio/Estado_del_proyecto.md) (INI-002)
3. [Contrato para agentes](Contrato_para_agentes.md) (IA-001)
4. [Visión](../01_Producto/Vision.md) (PRO-001)
5. [Alcance y no objetivos](../01_Producto/Alcance_y_no_objetivos.md) (PRO-002)
6. [Roadmap](../06_Roadmap/Roadmap.md) (ROAD-001)

## Según la tarea

### Producto y alcance

- [Usuarios y casos de uso](../01_Producto/Usuarios_y_casos_de_uso.md) (PRO-003)
- [Criterios de aceptación del MVP](../06_Roadmap/Criterios_de_aceptacion_MVP.md) (ROAD-002)
- [Post-MVP](../06_Roadmap/Post_MVP.md) (ROAD-003)

### Identidad y experiencia visual

- [Identidad visual](../02_Identidad/Identidad_visual.md) (IDN-000), [Marca](../02_Identidad/Marca.md) (IDN-003), [Tipografía](../02_Identidad/Tipografia.md) (IDN-004), [Tokens](../02_Identidad/Tokens.md) (IDN-005) y [Estilo del tablero](../02_Identidad/Estilo_del_tablero.md) (IDN-006)
- [Dirección aprobada](../02_Identidad/direccion-elegida/README.md) (IDN-002) y [propuestas originales](../02_Identidad/propuestas/README.md) (IDN-001), como archivo comparativo
- [Referencias visuales](../10_Referencias/Referencias_visuales.md) (REF-001)
- [Navegación del tablero](../03_Experiencia/Navegacion_del_tablero.md) (EXP-001)
- [Nodos y conexiones](../03_Experiencia/Nodos_y_conexiones.md) (EXP-002)
- [Capas de foco](../03_Experiencia/Capas_de_foco.md) (EXP-003)
- [Editor Markdown](../03_Experiencia/Editor_Markdown.md) (EXP-004)
- [Atajos y accesibilidad](../03_Experiencia/Atajos_y_accesibilidad.md) (EXP-005), solo como propuesta

### Tablero, canvas y rendimiento

- [Navegación del tablero](../03_Experiencia/Navegacion_del_tablero.md) (EXP-001)
- [Nodos y conexiones](../03_Experiencia/Nodos_y_conexiones.md) (EXP-002)
- [Capas de foco](../03_Experiencia/Capas_de_foco.md) (EXP-003)
- [Renderizado y rendimiento](../05_Arquitectura/Renderizado_y_rendimiento.md) (ARQ-004)
- [Presupuestos de rendimiento](../09_Calidad/Presupuestos_de_rendimiento.md) (CAL-002)
- [ADR-0003](../07_ADRs/ADR-0003-motor-de-canvas-propio.md) y [ADR-0005](../07_ADRs/ADR-0005-capas-de-foco.md)

### Dominio, datos y persistencia

- [Modelo de dominio](../04_Dominio/Modelo_de_dominio.md) (DOM-001)
- [Reglas del grafo](../04_Dominio/Reglas_del_grafo.md) (DOM-002)
- [Modelo de capas](../04_Dominio/Modelo_de_capas.md) (DOM-003)
- [Proyecto y portabilidad](../04_Dominio/Proyecto_y_portabilidad.md) (DOM-004)
- [Persistencia y autosave](../05_Arquitectura/Persistencia_y_autosave.md) (ARQ-003)
- [ADR-0002](../07_ADRs/ADR-0002-almacenamiento-sqlite-por-proyecto.md), [ADR-0004](../07_ADRs/ADR-0004-grafo-libre-y-conexiones-tipadas.md), [ADR-0007](../07_ADRs/ADR-0007-colaboracion-futura-sin-crdt.md), [ADR-0008](../07_ADRs/ADR-0008-puente-sqlite-rust-minimo.md)

### Markdown y seguridad

- [Editor Markdown](../03_Experiencia/Editor_Markdown.md) (EXP-004)
- [Seguridad y privacidad](../05_Arquitectura/Seguridad_y_privacidad.md) (ARQ-005)
- [ADR-0006](../07_ADRs/ADR-0006-editor-markdown-con-vista-previa.md)

### Stack, arquitectura y empaquetado

- [Visión general de la arquitectura](../05_Arquitectura/Vision_general.md) (ARQ-001)
- [Stack](../05_Arquitectura/Stack.md) (ARQ-002)
- [Empaquetado y distribución](../05_Arquitectura/Empaquetado_y_distribucion.md) (ARQ-006)
- [ADR-0001](../07_ADRs/ADR-0001-shell-tauri-2.md)
- [ADR-0008](../07_ADRs/ADR-0008-puente-sqlite-rust-minimo.md)

### Pruebas y cierre de fase

- [Estrategia de pruebas](../09_Calidad/Estrategia_de_pruebas.md) (CAL-001)
- [Presupuestos de rendimiento](../09_Calidad/Presupuestos_de_rendimiento.md) (CAL-002)
- [Evidencia de Fase 2](../09_Calidad/Evidencia_Fase_2.md) (CAL-003)
- [Definición de terminado](Definicion_de_terminado.md) (IA-003)
- [Checklist de auditoría](Checklist_de_auditoria.md) (IA-004)
- [Convenciones de Git y commits](Convenciones_de_git_y_commits.md) (IA-006)

### Auditoría de un cambio

- [Checklist de auditoría](Checklist_de_auditoria.md) (IA-004)
- [Registro de cambios](Registro_de_cambios.md) (IA-005)
- `git log` y `git show` del o los commits a revisar

## Regla de citación

En el cuerpo del commit o en el informe final se citan los IDs de las notas que respaldan el cambio (por ejemplo, `DOM-002`, `ARQ-003`, `ADR-0004`). Si un cambio no puede respaldarse con ninguna nota, es señal de que falta documentación o aprobación.
