---
id: CAL-001
tipo: nota
estado: vigente
alcance: calidad
fase: 2
actualizado: 2027-01-01
---

# Estrategia de pruebas

> La base de pruebas quedó configurada en Fase 2. Las pruebas de dominio, persistencia y componentes base ya se ejecutan; las de flujos de interfaz y escritorio completas se amplían en Fase 3. La evidencia de Fase 2 está en [Evidencia de Fase 2](Evidencia_Fase_2.md).

## Objetivo

Detectar errores de dominio, persistencia y experiencia antes de cerrar cada fase, con pruebas rápidas y repetibles que el usuario pueda ejecutar y entender. La cobertura se mide por comportamientos críticos cubiertos, no por un porcentaje decorativo.

## Niveles

| Nivel | Qué prueba | Herramienta | Estado |
|---|---|---|---|
| Dominio | ULID, manifiesto, proyecto, capa General, cámara, culling y LOD, sin React ni SQLite | Vitest | Implementado en Fase 2 |
| Persistencia | Repositorios contra SQLite real en directorios temporales: transacciones, cascadas, migraciones, reapertura, copia de seguridad | Vitest + `node:sqlite` como adaptador de pruebas | Implementado en Fase 2 |
| Componentes | Biblioteca de proyectos, estados de UI y creación | Testing Library + Vitest + jsdom | Base implementada en Fase 2; editor e inspector en Fase 3 |
| Flujos de interfaz | Crear proyecto, editar nodo, conectar, rama, zoom y persistencia simulada | Playwright | Fase 3 |
| Escritorio | Integración real con Tauri: ventana, SQLite, archivos, cierre y reapertura | Prueba manual guiada; WebDriver de Tauri si es viable | Parcial en Fase 2; completa en Fase 3 |
| Rust | Compilación y lint del Rust mínimo | `cargo check`, `cargo clippy`, `cargo fmt --check` | Implementado en Fase 2 |

La frontera con Tauri se sustituye por dobles de prueba en los niveles de dominio, componentes y Playwright, para que las pruebas sean rápidas y deterministas. La integración real se valida en la app de escritorio.

## Qué debe cubrir el dominio

En Fase 2 ya están cubiertos:

- ULID, validación de nombre, creación de manifest/capa General y rechazo de versiones futuras.
- Cámara, pan, zoom hacia el puntero, límites, rectángulo visible, culling y niveles LOD.
- Cola de guardado: debounce, reemplazo por clave, orden, volcado forzado, error y reintento.

En Fase 3 se añadirán:

- Crear, mover, actualizar y eliminar nodos; eliminar en cascada sus conexiones.
- Crear conexiones y ramas; rechazar extremos inexistentes y auto-conexiones.
- Permitir múltiples orígenes, ciclos y conexiones paralelas.
- Validar contenido de texto y tamaños positivos.
- Asociar nodos nuevos a la capa activa y reasignación al eliminar una capa cuando exista interfaz de capas.
- Migraciones futuras y reapertura sin pérdida.

## Qué debe cubrir la persistencia

En Fase 2 ya están cubiertos: crear, listar, abrir y cerrar proyectos en SQLite real temporal; manifest, capa General, ajustes, cámara persistida, cascada de conexiones, migración transaccional y copia de seguridad. La cola de guardado está cubierta con pruebas unitarias.

En Fase 3 se añadirán: guardar y leer nodos y conexiones con sus campos y fechas, transacciones atómicas de `createBranch`, cierre forzado con WAL, intercepción del cierre de ventana y aislamiento entre proyectos al operar simultáneamente. La integración real con Tauri se valida de forma manual guiada, como se registró en [Evidencia de Fase 2](Evidencia_Fase_2.md).

## Qué debe cubrir la interfaz

- Fase 2: biblioteca con listado, creación, apertura, estados vacíos y error de manifest no legible; vista de tablero con pan, zoom, culling, cámara persistida y estados de error de guardado.
- Fase 3: renombrar y eliminar proyectos con confirmación; crear nodos, editar Markdown, alternar edición/vista previa y render en tarjeta; arrastrar conectores; editar conexiones; selección y eliminación; estados de error de autosave y recuperación al reabrir.

## Datos de prueba

- Directorios temporales por prueba; nunca se usan proyectos reales del usuario.
- Escenas sintéticas reproducibles: por ejemplo, 2,000 nodos y 2,500 conexiones para rendimiento.
- Los datos de prueba no se commitean.

## Comandos actuales

```powershell
npm run lint          # ESLint
npm run format:check  # Prettier
npm run typecheck     # tsc --noEmit
npm test              # Vitest run
npm run build         # tsc --noEmit + Vite build
npm run tauri dev     # app de escritorio en desarrollo
npm run tauri build   # binario release sin instalador
```

Rust:

```powershell
cargo fmt --check
cargo clippy -- -D warnings
cargo check
```

`npm run test:e2e` se añadirá en Fase 3 junto con Playwright. Cualquier cambio de nombres se anota en [Stack](../05_Arquitectura/Stack.md).

## Pruebas manuales

Los casos mínimos están en [Criterios de aceptación del MVP](../06_Roadmap/Criterios_de_aceptacion_MVP.md). Cada cierre de fase registra qué se probó manualmente y en qué entorno.

## Relacionados

- [Criterios de aceptación del MVP](../06_Roadmap/Criterios_de_aceptacion_MVP.md)
- [Presupuestos de rendimiento](Presupuestos_de_rendimiento.md)
- [Persistencia y autosave](../05_Arquitectura/Persistencia_y_autosave.md)
- [Definición de terminado](../08_IA/Definicion_de_terminado.md)
