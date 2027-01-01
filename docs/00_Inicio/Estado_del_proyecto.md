---
id: INI-002
tipo: nota
estado: vigente
alcance: inicio
fase: 2
actualizado: 2027-01-01
---

# Estado del proyecto

## Fase actual

**Fase 2 — Esqueleto navegable en Tauri 2: pendiente de iniciar.**

La Fase 1 se cerró el 2027-01-01 con la identidad visual aprobada y el tag `fase-1-identidad`. Antes de empezar la Fase 2 hay que instalar Rust y Visual Studio Build Tools con la carga de trabajo de C++.

## Fase 1 — Identidad visual (completada el 2027-01-01)

- El usuario eligió **Menhir** como base y la identidad se aprobó como **Menhir + Grabado + capas de Hito + Nova Round**.
- [Prototipo interactivo aprobado](../02_Identidad/direccion-elegida/index.html): tema oscuro y claro, capas flotantes, nodos de papel, inspector columnar, edición Markdown y vista previa; sin puntos ni cuadritos decorativos.
- [Style tile](../02_Identidad/assets/style-tile.svg) y assets de marca: [logo principal](../02_Identidad/assets/logo-principal.svg), [horizontal](../02_Identidad/assets/logo-horizontal.svg), [monocromo](../02_Identidad/assets/logo-monocromo.svg), [símbolo](../02_Identidad/assets/simbolo.svg) y [favicon](../02_Identidad/assets/favicon.svg).
- Notas normativas: [Identidad visual](../02_Identidad/Identidad_visual.md), [Marca](../02_Identidad/Marca.md), [Tipografía](../02_Identidad/Tipografia.md), [Tokens](../02_Identidad/Tokens.md) y [Estilo del tablero](../02_Identidad/Estilo_del_tablero.md); valores en [tokens.css](../02_Identidad/assets/tokens.css).
- Contrastes de texto revisados para AA y foco visible; Nova Round 400 sin negrita sintética; JetBrains Mono para lo técnico.
- Las cinco propuestas originales y la [galería](../02_Identidad/propuestas/index.html) quedan como archivo comparativo no normativo.
- Validación del baúl: frontmatter, IDs y enlaces relativos sin errores; tag de cierre `fase-1-identidad`.

## Fase 0 — Baúl de Obsidian (completada el 2026-12-30)

- Repositorio público [`AlejandroGuevara-hub/cairn`](https://github.com/AlejandroGuevara-hub/cairn) con licencia MIT y rama `main`.
- Baúl en `docs/`, abrible directamente con Obsidian.
- Producto, experiencia, dominio, arquitectura, roadmap, ADRs, contrato para agentes, calidad, referencias y plantillas.
- Tag de cierre: `fase-0-baul`.

## Siguiente fase: Fase 2 — Esqueleto navegable

- Instalar Rust (`rustup`, `rustc`, `cargo`) y Visual Studio Build Tools con C++ (con aprobación).
- Montar Tauri 2 + React + TypeScript + Vite con lint, formato y pruebas base; aplicar el tema oscuro desde [tokens.css](../02_Identidad/assets/tokens.css) y empaquetar Nova Round y JetBrains Mono localmente.
- Biblioteca de proyectos, shell de la app, panel lateral, SQLite con migraciones, viewport infinito con pan, zoom, culling básico y escena de prueba.
- Punto de partida: [Roadmap](../06_Roadmap/Roadmap.md), [Identidad visual](../02_Identidad/Identidad_visual.md), [Tokens](../02_Identidad/Tokens.md) y [Referencias visuales](../10_Referencias/Referencias_visuales.md).

## Pendientes técnicos para Fase 2

Comprobado en el entorno de desarrollo (2026-12-30):

- Disponible: Windows 11, Node `v24.15.0`, npm `11.12.1`, Git, GitHub CLI autenticado, VS Code, `winget` y WebView2.
- **Falta instalar:** cadena de Rust (`rustup`, `rustc`, `cargo`) y Visual Studio Build Tools con la carga de trabajo de C++. Son necesarios para compilar Tauri en Fase 2. Se instalarán con aprobación al iniciar esa fase.
- `pnpm` no está instalado; se usa npm.

## Decisiones abiertas relevantes

Las preguntas concretas viven en la sección “Preguntas abiertas” de cada nota. Resumen de las que afectan a las próximas fases:

- **Identidad:** cerrada. Queda empaquetar las fuentes con sus licencias OFL y calibrar el LOD y los límites de zoom en Fase 2/3.
- **Experiencia:** atajos de teclado y detalles de interacción; propuesta en [Atajos y accesibilidad](../03_Experiencia/Atajos_y_accesibilidad.md) (Fase 2/3).
- **MVP:** valores iniciales de tipos de conexión y si se admite GFM en Markdown (Fase 3).
- **Arquitectura:** librería de estado, renderizador Markdown e índice espacial; cualquier adopción se justifica en [Stack](../05_Arquitectura/Stack.md) antes de instalar (Fase 2/3).
- **Orca:** precisar qué elementos concretos de la referencia se retomarán en fases posteriores.

## Riesgos vigilados

- **Rust:** se mitiga manteniendo Rust en el mínimo y concentrando la lógica en TypeScript.
- **Rendimiento con miles de nodos:** se valida con el presupuesto de [Presupuestos de rendimiento](../09_Calidad/Presupuestos_de_rendimiento.md).
- **Alcance:** toda función nueva debe estar en el [Roadmap](../06_Roadmap/Roadmap.md) o en [Post-MVP](../06_Roadmap/Post_MVP.md) antes de implementarse.
- **Deriva documental:** cada cambio de código actualiza su nota canónica y el [Registro de cambios](../08_IA/Registro_de_cambios.md).
