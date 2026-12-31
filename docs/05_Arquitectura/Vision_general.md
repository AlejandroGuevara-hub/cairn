---
id: ARQ-001
tipo: nota
estado: vigente
alcance: arquitectura
fase: 0
actualizado: 2026-12-30
---

# Visión general de la arquitectura

## Estilo

Aplicación de escritorio **local-first** con una UI web dentro de Tauri 2 y un núcleo de dominio en TypeScript. Rust queda reducido al arranque, la configuración y los plugins oficiales de Tauri. La lógica de producto, dominio y persistencia se escribe en TypeScript para que el usuario pueda auditarla sin aprender Rust.

## Capas

| Capa | Responsabilidad | Depende de |
|---|---|---|
| Presentación | React: tablero, paneles, biblioteca de proyectos, temas | Aplicación |
| Aplicación | Casos de uso, comandos, estado de sesión, coordinación de autosave | Dominio |
| Dominio | Entidades, invariantes, validaciones y reglas del grafo y capas | Nada de UI ni de infraestructura |
| Infraestructura | SQLite, archivos, manifest, plugins de Tauri, exportación futura | Contratos definidos por dominio/aplicación |

Reglas de dependencia:

- La UI **no ejecuta SQL ni conoce el esquema físico**; usa comandos y consultas de aplicación.
- El dominio es TypeScript puro, sin React, sin Tauri y sin acceso a disco; se prueba con pruebas unitarias.
- La infraestructura implementa interfaces de repositorio; se puede sustituir por dobles de prueba.
- Los componentes de presentación no contienen reglas de negocio.

## Estructura prevista del repositorio

```text
docs/                      baúl de Obsidian y documentación normativa
src/                       interfaz React + TypeScript
  app/                     composición, rutas, layouts
  application/             comandos, consultas, coordinación de guardado
  domain/                  entidades, reglas, validaciones
  infrastructure/          SQLite, archivos, plugins de Tauri
  styles/                  tokens y estilos
src-tauri/                 shell de Tauri, configuración y Rust mínimo
```

La estructura exacta se crea en Fase 2. Cualquier carpeta nueva debe respetar estas dependencias.

## Flujo de un cambio

1. Un evento de la UI invoca un comando de aplicación.
2. El comando valida la entrada y aplica reglas de dominio.
3. La infraestructura persiste el cambio en SQLite dentro de una transacción.
4. El estado en memoria se actualiza y la UI se vuelve a renderizar.
5. El coordinador de autosave decide si el cambio se confirma de inmediato o se agrupa con debounce.

Para cambios continuos (arrastrar un nodo, escribir Markdown, mover la cámara), la UI mantiene el estado visual fluido y el guardado se agenda sin bloquear la interacción. Ver [Persistencia y autosave](Persistencia_y_autosave.md).

## Frontera con Tauri

- Tauri aporta la ventana, el WebView2 de Windows, el sistema de archivos y el acceso a SQLite mediante plugins oficiales.
- Rust no contiene reglas de negocio. Si en el futuro hace falta un comando propio, se justifica y se documenta.
- Las capacidades de Tauri se limitan a lo necesario; ver [Seguridad y privacidad](Seguridad_y_privacidad.md).
- La aplicación no realiza peticiones de red, no tiene cuentas ni telemetría en el MVP.

## Calidad

- Dominio y comandos: pruebas unitarias con Vitest.
- Persistencia: pruebas de integración contra SQLite en directorios temporales.
- UI: pruebas de componentes y flujos con Playwright.
- Presupuestos de rendimiento medibles en [Presupuestos de rendimiento](../09_Calidad/Presupuestos_de_rendimiento.md).

Detalle de herramientas en [Stack](Stack.md) y [Estrategia de pruebas](../09_Calidad/Estrategia_de_pruebas.md).
