---
id: ARQ-001
tipo: nota
estado: vigente
alcance: arquitectura
fase: 2
actualizado: 2027-01-01
---

# Visión general de la arquitectura

## Estilo

Aplicación de escritorio **local-first** con una UI web dentro de Tauri 2 y un núcleo de dominio en TypeScript. Rust queda reducido al arranque, la configuración, los plugins oficiales de Tauri y el puente SQLite mínimo documentado en [ADR-0008](../07_ADRs/ADR-0008-puente-sqlite-rust-minimo.md). La lógica de producto, dominio y persistencia se escribe en TypeScript para que el usuario pueda auditarla sin aprender Rust.

## Capas

| Capa | Responsabilidad | Depende de |
|---|---|---|
| Presentación | React: biblioteca de proyectos, shell, tablero, paneles, temas | Aplicación |
| Aplicación | Casos de uso, comandos, estado de sesión, coordinación de guardado | Dominio |
| Dominio | Entidades, invariantes, validaciones, cámara y reglas del grafo y capas | Nada de UI ni de infraestructura |
| Infraestructura | SQLite, archivos, manifest, plugins de Tauri, exportación futura | Contratos definidos por dominio/aplicación |

Reglas de dependencia:

- La UI **no ejecuta SQL ni conoce el esquema físico**; usa comandos y consultas de aplicación.
- El dominio es TypeScript puro, sin React, sin Tauri y sin acceso a disco; se prueba con pruebas unitarias.
- La infraestructura implementa interfaces de repositorio; se puede sustituir por dobles de prueba.
- Los componentes de presentación no contienen reglas de negocio.

## Estructura actual del repositorio

```text
docs/                      baúl de Obsidian y documentación normativa
src/
  app/                     componentes React, pantallas y composición
    components/            TopBar, StatusBar, BoardViewport
    screens/               LibraryScreen, BoardScreen
  application/             ProjectService, SaveCoordinator, ports y escena de desarrollo
  domain/                  proyecto, manifiesto, ULID, cámara, culling y LOD
  infrastructure/
    sqlite/                migraciones y repositorio SQLite
    tauri/                 almacén de archivos y cliente SQL de Tauri
  assets/fonts/            Nova Round y JetBrains Mono locales con licencias OFL
  styles/                  fuentes y estilos de la app
  test/                    configuración de Vitest y Testing Library
tests/                     integración con SQLite real en Node y soportes de prueba
src-tauri/                 shell de Tauri, configuración, capacidades y Rust mínimo
  src/db.rs                puente SQLite con comandos acotados
  src/lib.rs               arranque, plugin fs y registro de comandos
```

Cualquier carpeta nueva debe respetar estas dependencias.

## Flujo de un cambio

1. Un evento de la UI invoca un comando de aplicación.
2. El comando valida la entrada y aplica reglas de dominio.
3. La infraestructura persiste el cambio en SQLite dentro de una transacción.
4. El estado en memoria se actualiza y la UI se vuelve a renderizar.
5. El coordinador de autosave decide si el cambio se confirma de inmediato o se agrupa con debounce.

En Fase 2 los cambios continuos implementados son la cámara del tablero: el motor actualiza la transformación fuera de React y [SaveCoordinator](../../src/application/SaveCoordinator.ts) agrupa el guardado con debounce de 500 ms. Los cambios de nodos y Markdown se incorporan en Fase 3. Ver [Persistencia y autosave](Persistencia_y_autosave.md).

## Frontera con Tauri

- Tauri aporta la ventana, el WebView2 de Windows, el sistema de archivos mediante `tauri-plugin-fs` y la capa de comandos que conecta con SQLite.
- Rust no contiene reglas de negocio. El puente SQLite de `src-tauri/src/db.rs` solo abre una conexión por proyecto, valida el ULID, aplica PRAGMAs, ejecuta SQL con parámetros, ofrece transacciones y copia la base antes de migrar; ver [ADR-0008](../07_ADRs/ADR-0008-puente-sqlite-rust-minimo.md).
- Las capacidades de Tauri se limitan a lo necesario; ver [Seguridad y privacidad](Seguridad_y_privacidad.md).
- La aplicación no realiza peticiones de red, no tiene cuentas ni telemetría en el MVP.

## Calidad

- Dominio y comandos: pruebas unitarias con Vitest.
- Persistencia: pruebas de integración contra SQLite real en directorios temporales con `node:sqlite` como adaptador de pruebas.
- Componentes: pruebas base con Testing Library; Playwright se integra en Fase 3.
- Presupuestos de rendimiento medibles en [Presupuestos de rendimiento](../09_Calidad/Presupuestos_de_rendimiento.md); primera medición en [Evidencia de Fase 2](../09_Calidad/Evidencia_Fase_2.md).

Detalle de herramientas en [Stack](Stack.md) y [Estrategia de pruebas](../09_Calidad/Estrategia_de_pruebas.md).
