---
id: ROAD-001
tipo: nota
estado: vigente
alcance: roadmap
fase: 0
actualizado: 2027-01-01
---

# Roadmap

## Regla de avance

Cada fase se ejecuta en orden, con varios commits atómicos en español y push al repositorio público. Al cerrar una fase se publica un tag anotado. Los detalles de commits están en [Convenciones de Git y commits](../08_IA/Convenciones_de_git_y_commits.md) y la definición de terminado en [Definición de terminado](../08_IA/Definicion_de_terminado.md).

| Fase | Objetivo | Estado | Tag |
|---|---|---|---|
| 0 | Baúl de Obsidian con la documentación normativa | Completada (2026-12-30) | `fase-0-baul` |
| 1 | Identidad visual de Cairn | Completada (2027-01-01) | `fase-1-identidad` |
| 2 | Esqueleto navegable en Tauri 2 | Pendiente (siguiente) | `fase-2-esqueleto` |
| 3 | MVP funcional en Windows | Pendiente | `fase-3-mvp` |
| Post-MVP | Capas, medios, búsqueda, exportación, Android, colaboración | Documentado, sin fechas | — |

## Fase 0 — Baúl de Obsidian (completada)

**Entregables:** estructura del baúl, notas de producto, identidad pendiente, experiencia, dominio, arquitectura, roadmap, ADRs, contrato para agentes, calidad, referencias y plantillas.

**Cierre:** enlaces internos válidos, frontmatter completo, documentación consistente, commits publicados y tag `fase-0-baul`.

## Fase 1 — Identidad visual (completada)

**Objetivo:** definir la marca Cairn y el lenguaje visual del tablero antes de escribir la aplicación.

**Estado (2027-01-01):** completada. El usuario eligió **Menhir** como base y aprobó la dirección **Menhir + Grabado + capas de Hito + Nova Round**. Las cinco propuestas originales (Hito, Topografía, Marea, Grabado y Menhir) quedan como archivo en la [galería comparativa](../02_Identidad/propuestas/index.html).

- [Identidad visual](../02_Identidad/Identidad_visual.md), [Marca](../02_Identidad/Marca.md), [Tipografía](../02_Identidad/Tipografia.md), [Tokens](../02_Identidad/Tokens.md) y [Estilo del tablero](../02_Identidad/Estilo_del_tablero.md).
- [Prototipo interactivo aprobado](../02_Identidad/direccion-elegida/index.html) con tema oscuro y claro, capas, inspector, edición Markdown y vista previa; sin puntos ni cuadritos decorativos.
- Logos SVG: [principal](../02_Identidad/assets/logo-principal.svg), [horizontal](../02_Identidad/assets/logo-horizontal.svg), [monocromo](../02_Identidad/assets/logo-monocromo.svg), [símbolo](../02_Identidad/assets/simbolo.svg) y [favicon](../02_Identidad/assets/favicon.svg).
- [Style tile](../02_Identidad/assets/style-tile.svg) y tokens listos para consumo en [tokens.css](../02_Identidad/assets/tokens.css).
- Paleta oscura principal y variante clara preparada; contrastes AA documentados; Nova Round 400 sin negrita sintética; JetBrains Mono para lo técnico.

**Cierre:** aprobación explícita del usuario, validadores del baúl sin errores, assets y notas normativas publicados. Tag `fase-1-identidad`.

## Fase 2 — Esqueleto navegable (siguiente)

**Prerrequisito:** instalar Rust y Visual Studio Build Tools con C++ (con aprobación), y verificar `npm run tauri dev`.

- Proyecto Tauri 2 + React + TypeScript + Vite con lint, formato y pruebas base.
- Tema oscuro aplicado desde los tokens y fuentes Nova Round y JetBrains Mono empaquetadas localmente.
- Biblioteca de proyectos, shell de la app y panel lateral.
- Carpetas de proyecto con manifest, SQLite, migraciones y repositorio de persistencia.
- Viewport infinito con pan, zoom, culling básico y escena de prueba solo para desarrollo.
- Cámara persistida por capa; capa “General” creada por defecto.

**Cierre:** la app arranca en Windows, permite listar proyectos y navegar un tablero vacío con fluidez, sin instalador. Tag `fase-2-esqueleto`.

## Fase 3 — MVP funcional

**Objetivo:** cumplir todos los [Criterios de aceptación del MVP](Criterios_de_aceptacion_MVP.md).

- CRUD de proyectos.
- Nodos de texto con editor Markdown en panel lateral y vista previa conmutable.
- Conexiones con tipo, etiqueta y dirección; inspector básico.
- Creación de ramas y de conexiones entre nodos existentes.
- Autosave, cierre seguro y recuperación al reabrir.
- Pruebas de dominio, persistencia e interfaz; validación manual de escritorio.
- Binario portable sin instalador, si la build sin bundle es viable.

**Cierre:** criterios verificados, documentación actualizada, commits publicados y tag `fase-3-mvp`.

## Después del MVP

Las capacidades posteriores están ordenadas en [Post-MVP](Post_MVP.md). No tienen fechas y cada una requiere su propia especificación antes de implementarse.

## Relacionados

- [Criterios de aceptación del MVP](Criterios_de_aceptacion_MVP.md)
- [Post-MVP](Post_MVP.md)
- [Estado del proyecto](../00_Inicio/Estado_del_proyecto.md)
- [Definición de terminado](../08_IA/Definicion_de_terminado.md)
