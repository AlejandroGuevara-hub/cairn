---
id: ARQ-006
tipo: nota
estado: vigente
alcance: arquitectura
fase: 2
actualizado: 2027-01-01
---

# Empaquetado y distribución

## MVP (Fase 2 y Fase 3)

- **Objetivo único:** Windows 10/11 con WebView2. El entorno de desarrollo tiene Windows 11 y WebView2 `159.0.4402.78`.
- **Sin instalador:** `src-tauri/tauri.conf.json` fija `bundle.active: false`; `npm run tauri build` genera el binario release sin MSI ni NSIS. En Fase 2 se verificó `src-tauri/target/release/cairn.exe`.
- **Desarrollo:** `npm run tauri dev` inicia Vite y la app de escritorio.
- **Prerrequisitos de compilación:** cadena de Rust y Visual Studio Build Tools con C++. Quedaron instaladas en Fase 2: Rust `1.101.0`, Cargo `1.101.0` y Visual Studio Build Tools 2022 17.14.47 con `VCTools`.
- **Repositorio:** público, licencia MIT, rama `main`. Cada fase se cierra con commits publicados y un tag anotado (`fase-0-baul`, `fase-1-identidad`, `fase-2-esqueleto`, `fase-3-mvp`).
- **Sin releases de GitHub en el MVP:** los tags de fase son hitos de desarrollo, no versiones descargables.
- **Identificador:** `com.cairn.app`; los datos de usuario quedan en `%APPDATA%\com.cairn.app`. Tauri advierte que un identificador terminado en `.app` puede chocar con el formato de bundle de macOS; se revisará antes de portar a macOS.
- **Fuentes:** Nova Round y JetBrains Mono se incluyen en el bundle de Vite desde `src/assets/fonts/`; no hay recursos remotos.

## Después del MVP

- **Instalador:** MSI o NSIS generado con Tauri CLI y publicado en GitHub Releases cuando exista una versión decente y útil.
- **Versionado:** etiquetas semánticas (`v0.x.y`) para versiones distribuidas, además de los tags de fase.
- **CI:** GitHub Actions para lint, typecheck, pruebas y build cuando el flujo local esté estable; no es requisito del MVP.
- **Notas de versión:** cada release indica cambios, migraciones de esquema y requisitos.
- **Firma de código:** se evaluará más adelante; no bloquea las primeras releases open source.

## Otras plataformas

- **Linux y macOS:** se abordan después de Windows. Tauri 2 los soporta, pero hay que validar WebKitGTK, códecs de video, empaquetado y el identificador de aplicación.
- **Android:** solo visor de consulta y comentarios de algunos nodos, en una fase posterior. No se asume que la UI de escritorio se reutilice tal cual; se evaluará la mejor vía cuando llegue el momento.
- No se promete paridad funcional entre plataformas.

## Criterios para la primera release pública descargable

1. MVP completo y estable en Windows.
2. Instalador probado en una instalación limpia de Windows.
3. Migraciones de esquema verificadas.
4. Documentación de usuario mínima y README actualizado.
5. Licencia MIT y avisos de terceros revisados, incluidas las licencias OFL de las fuentes.
6. Tag de versión y notas de release.

## Relacionados

- [Stack](Stack.md)
- [Roadmap](../06_Roadmap/Roadmap.md)
- [Convenciones de Git y commits](../08_IA/Convenciones_de_git_y_commits.md)
- [Estado del proyecto](../00_Inicio/Estado_del_proyecto.md)
- [Evidencia de Fase 2](../09_Calidad/Evidencia_Fase_2.md)
