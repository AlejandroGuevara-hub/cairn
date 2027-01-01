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
| 1 | Identidad visual de Cairn | En curso: base Menhir elegida, dirección en revisión (2027-01-01) | `fase-1-identidad` |
| 2 | Esqueleto navegable en Tauri 2 | Pendiente | `fase-2-esqueleto` |
| 3 | MVP funcional en Windows | Pendiente | `fase-3-mvp` |
| Post-MVP | Capas, medios, búsqueda, exportación, Android, colaboración | Documentado, sin fechas | — |

## Fase 0 — Baúl de Obsidian (completada)

**Entregables:** estructura del baúl, notas de producto, identidad pendiente, experiencia, dominio, arquitectura, roadmap, ADRs, contrato para agentes, calidad, referencias y plantillas.

**Cierre:** enlaces internos válidos, frontmatter completo, documentación consistente, commits publicados y tag `fase-0-baul`.

## Fase 1 — Identidad visual

**Objetivo:** definir la marca Cairn y el lenguaje visual del tablero antes de escribir la aplicación.

**Estado (2027-01-01):** entregadas cinco propuestas visuales interactivas (Hito, Topografía, Marea, Grabado y Menhir) en la [galería comparativa](../02_Identidad/propuestas/index.html), con [nota de entrega](../02_Identidad/propuestas/README.md). El usuario eligió **Menhir** como base; la [dirección en revisión](../02_Identidad/direccion-elegida/index.html) aplica paleta y fondo de Grabado, capas flotantes de Hito y retira adornos de puntos y cuadritos. Son propuestas no normativas; falta la confirmación visual.

- Concepto de marca y cinco direcciones visuales; el usuario elige una base y posibles mezclas.
- Logo y símbolo SVG, versiones y favicon.
- Tema oscuro: paleta, tipografía open source, escala, espaciado, radios, sombras y movimiento.
- Lenguaje visual de fondo, nodos, conexiones, etiquetas, selección, capas atenuadas y LOD.
- Style tile en SVG y tokens de diseño documentados.

**Puerta de salida:** aprobación explícita del usuario sobre la dirección y los assets. Después se crea el tag `fase-1-identidad`.

Punto de partida: [Identidad visual](../02_Identidad/Identidad_visual.md).

## Fase 2 — Esqueleto navegable

**Prerrequisito:** instalar Rust y Visual Studio Build Tools con C++ (con aprobación), y verificar `npm run tauri dev`.

- Proyecto Tauri 2 + React + TypeScript + Vite con lint, formato y pruebas base.
- Tema oscuro aplicado desde los tokens.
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
