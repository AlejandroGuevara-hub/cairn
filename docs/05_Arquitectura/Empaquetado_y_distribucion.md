---
id: ARQ-006
tipo: nota
estado: vigente
alcance: arquitectura
fase: 0
actualizado: 2026-12-30
---

# Empaquetado y distribución

## MVP (Fase 2 y Fase 3)

- **Objetivo único:** Windows 10/11 con WebView2. El entorno de desarrollo ya tiene Windows 11 y WebView2.
- **Sin instalador:** el MVP se ejecuta con `npm run tauri dev` o, si la build sin bundle es viable, con un binario portable. No se genera MSI ni NSIS en el MVP.
- **Prerrequisitos de compilación:** cadena de Rust y Visual Studio Build Tools con C++. Se instalan al iniciar Fase 2 con aprobación del usuario.
- **Repositorio:** público, licencia MIT, rama `main`. Cada fase se cierra con commits publicados y un tag anotado (`fase-0-baul`, `fase-1-identidad`, `fase-2-esqueleto`, `fase-3-mvp`).
- **Sin releases de GitHub en el MVP:** los tags de fase son hitos de desarrollo, no versiones descargables.

## Después del MVP

- **Instalador:** MSI o NSIS generado con Tauri CLI y publicado en GitHub Releases cuando exista una versión decente y útil.
- **Versionado:** etiquetas semánticas (`v0.x.y`) para versiones distribuidas, además de los tags de fase.
- **CI:** GitHub Actions para lint, typecheck, pruebas y build cuando el flujo local esté estable; no es requisito del MVP.
- **Notas de versión:** cada release indica cambios, migraciones de esquema y requisitos.
- **Firma de código:** se evaluará más adelante; no bloquea las primeras releases open source.

## Otras plataformas

- **Linux y macOS:** se abordan después de Windows. Tauri 2 los soporta, pero hay que validar WebKitGTK, códecs de video y empaquetado propios.
- **Android:** solo visor de consulta y comentarios de algunos nodos, en una fase posterior. No se asume que la UI de escritorio se reutilice tal cual; se evaluará la mejor vía cuando llegue el momento.
- No se promete paridad funcional entre plataformas.

## Criterios para la primera release pública descargable

1. MVP completo y estable en Windows.
2. Instalador probado en una instalación limpia de Windows.
3. Migraciones de esquema verificadas.
4. Documentación de usuario mínima y README actualizado.
5. Licencia MIT y avisos de terceros revisados.
6. Tag de versión y notas de release.

## Relacionados

- [Stack](Stack.md)
- [Roadmap](../06_Roadmap/Roadmap.md)
- [Convenciones de Git y commits](../08_IA/Convenciones_de_git_y_commits.md)
- [Estado del proyecto](../00_Inicio/Estado_del_proyecto.md)
