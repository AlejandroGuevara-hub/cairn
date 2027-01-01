---
id: INI-002
tipo: nota
estado: vigente
alcance: inicio
fase: 1
actualizado: 2027-01-01
---

# Estado del proyecto

## Fase actual

**Fase 1 — Identidad visual: en curso.**

Entregado para revisión el 2027-01-01:

- Cinco direcciones visuales interactivas: Hito, Topografía, Marea, Grabado y Menhir, con tema oscuro y claro.
- Mock común del tablero: 8 nodos, 9 conexiones, capas, inspector, edición Markdown y vista previa.
- [Galería comparativa](../02_Identidad/propuestas/index.html) y [nota de entrega](../02_Identidad/propuestas/README.md).
- El usuario eligió **Menhir** como base. La [dirección en revisión](../02_Identidad/direccion-elegida/index.html) aplica paleta y fondo de Grabado, selector de capas flotante de Hito y retira adornos de puntos y cuadritos.
- Las propuestas no son normativas. Falta la confirmación visual de la dirección en revisión para fijar el logo definitivo, los tokens y el style tile.

## Fase 0 — Baúl de Obsidian (completada el 2026-12-30)

- Repositorio público [`AlejandroGuevara-hub/cairn`](https://github.com/AlejandroGuevara-hub/cairn) con licencia MIT y rama `main`.
- Baúl en `docs/`, abrible directamente con Obsidian.
- Producto, experiencia, dominio, arquitectura, roadmap, ADRs, contrato para agentes, calidad, referencias y plantillas.
- Tag de cierre: `fase-0-baul`.

## Siguiente fase

**Fase 2 — Esqueleto navegable en Tauri 2**, una vez cerrada la identidad visual.

- Requiere aprobar la dirección de identidad y cerrar la Fase 1 con el tag `fase-1-identidad`.
- Después: instalar Rust y Visual Studio Build Tools, montar Tauri + React + TypeScript y el viewport navegable.
- Punto de partida: [Roadmap](../06_Roadmap/Roadmap.md), [Identidad visual](../02_Identidad/Identidad_visual.md) y [Referencias visuales](../10_Referencias/Referencias_visuales.md).

## Pendientes técnicos para Fase 2

Comprobado en el entorno de desarrollo (2026-12-30):

- Disponible: Windows 11, Node `v24.15.0`, npm `11.12.1`, Git, GitHub CLI autenticado, VS Code, `winget` y WebView2.
- **Falta instalar:** cadena de Rust (`rustup`, `rustc`, `cargo`) y Visual Studio Build Tools con la carga de trabajo de C++. Son necesarios para compilar Tauri en Fase 2. Se instalarán con aprobación al iniciar esa fase.
- `pnpm` no está instalado; se usa npm.

## Decisiones abiertas relevantes

Las preguntas concretas viven en la sección “Preguntas abiertas” de cada nota. Resumen de las que afectan a las próximas fases:

- **Identidad:** confirmar la dirección en revisión (Menhir + Grabado + capas de Hito) y cerrar fuentes, paleta y piezas definitivas (Fase 1).
- **Experiencia:** atajos de teclado y detalles de interacción; propuesta en [Atajos y accesibilidad](../03_Experiencia/Atajos_y_accesibilidad.md) (Fase 2/3).
- **MVP:** valores iniciales de tipos de conexión y si se admite GFM en Markdown (Fase 3).
- **Arquitectura:** librería de estado, renderizador Markdown e índice espacial; cualquier adopción se justifica en [Stack](../05_Arquitectura/Stack.md) antes de instalar (Fase 2/3).

## Riesgos vigilados

- **Rust:** se mitiga manteniendo Rust en el mínimo y concentrando la lógica en TypeScript.
- **Rendimiento con miles de nodos:** se valida con el presupuesto de [Presupuestos de rendimiento](../09_Calidad/Presupuestos_de_rendimiento.md).
- **Alcance:** toda función nueva debe estar en el [Roadmap](../06_Roadmap/Roadmap.md) o en [Post-MVP](../06_Roadmap/Post_MVP.md) antes de implementarse.
- **Deriva documental:** cada cambio de código actualiza su nota canónica y el [Registro de cambios](../08_IA/Registro_de_cambios.md).
