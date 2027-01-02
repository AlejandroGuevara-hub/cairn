---
id: ADR-0001
tipo: adr
estado: aceptado
fecha: 2026-12-30
fase: 0
---

# ADR-0001: Shell de escritorio con Tauri 2, React y TypeScript

> **Actualización de Fase 2 (2027-01-01):** el shell, React, Vite y Rust mínimo siguen vigentes. El acceso a SQLite se implementa con el puente Rust mínimo de [ADR-0008](ADR-0008-puente-sqlite-rust-minimo.md), que sustituye a `tauri-plugin-sql`; los archivos usan `tauri-plugin-fs`.

## Contexto

Cairn nace como aplicación de escritorio para Windows, local-first, con un tablero de miles de nodos que debe verse y sentirse ágil. El usuario dependerá en gran medida de IA para programar y quiere poder auditar la lógica sin dominar Rust. A futuro se consideran Linux, macOS y un visor Android; la colaboración será opcional y posterior.

## Decisión

- Usar **Tauri 2** como shell de escritorio.
- Construir la interfaz con **React + TypeScript estricto + Vite**.
- Usar **npm** como gestor de paquetes.
- Mantener **Rust al mínimo**: arranque de Tauri, configuración, plugins oficiales y capabilities. La lógica de dominio, aplicación y persistencia vive en TypeScript.
- Acceder a SQLite con `tauri-plugin-sql` y a archivos con los plugins oficiales que hagan falta, siempre con permisos acotados.

## Alternativas consideradas

| Alternativa | Motivo de descarte |
|---|---|
| **Electron** | Un solo lenguaje y Chromium uniforme, pero mayor consumo de RAM y tamaño; menos alineado con un producto ligero |
| **Flutter** | Buen rendimiento gráfico y paridad con Android, pero el ecosistema de edición de texto enriquecido, Markdown y escritorio es menos maduro; Android será solo visor |
| **Aplicación web instalable (PWA)** | Acceso limitado al sistema de archivos y menor integración de escritorio |
| **Nativo con WinUI o WPF** | Ataría el MVP a Windows y dificultaría la portabilidad futura |

## Consecuencias

**Positivas**

- Instalador y consumo de recursos ligeros; WebView2 ya está presente en Windows 11.
- La UI web es reutilizable para futuras plataformas de escritorio.
- La mayor parte del código auditable es TypeScript.

**Negativas y riesgos**

- Requiere instalar Rust y Visual Studio Build Tools para compilar; se hace al iniciar Fase 2.
- Diferencias de WebView entre Windows, Linux y macOS; se validarán al portar.
- La compatibilidad de Tauri con Android se evaluará cuando llegue el visor; no se asume paridad.
- Si una necesidad exige código Rust propio, deberá justificarse y mantenerse pequeño.

## Relacionados

- [Stack](../05_Arquitectura/Stack.md)
- [Visión general de la arquitectura](../05_Arquitectura/Vision_general.md)
- [Empaquetado y distribución](../05_Arquitectura/Empaquetado_y_distribucion.md)
