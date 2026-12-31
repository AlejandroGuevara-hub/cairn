---
id: CAL-001
tipo: nota
estado: vigente
alcance: calidad
fase: 0
actualizado: 2026-12-30
---

# Estrategia de pruebas

> Esta nota define la estrategia. Todavía no hay código ni pruebas implementadas; las herramientas se configuran en Fase 2 y las pruebas del MVP en Fase 3.

## Objetivo

Detectar errores de dominio, persistencia y experiencia antes de cerrar cada fase, con pruebas rápidas y repetibles que el usuario pueda ejecutar y entender. La cobertura se mide por comportamientos críticos cubiertos, no por un porcentaje decorativo.

## Niveles

| Nivel | Qué prueba | Herramienta | Cuándo |
|---|---|---|---|
| Dominio | Comandos, validaciones, reglas del grafo y capas, sin React ni SQLite | Vitest | Fase 2 en adelante |
| Persistencia | Repositorios contra SQLite real en directorios temporales: transacciones, cascadas, migraciones, reapertura | Vitest con adaptador SQLite de pruebas o integración equivalente | Fase 2 en adelante |
| Componentes | Editor, inspector, biblioteca y estados de UI | Testing Library + Vitest | Fase 3 |
| Flujos de interfaz | Crear proyecto, editar nodo, conectar, rama, zoom y persistencia simulada | Playwright | Fase 3 |
| Escritorio | Integración real con Tauri: ventana, SQLite, archivos, cierre y reapertura | Prueba manual guiada; WebDriver de Tauri si es viable | Fase 2/3 |
| Rust | Compilación y lint del Rust mínimo | `cargo check`, `cargo clippy`, `cargo fmt --check` | Fase 2 en adelante |

La frontera con Tauri se sustituye por dobles de prueba en los niveles de dominio, componentes y Playwright, para que las pruebas sean rápidas y deterministas. La integración real se valida en la app de escritorio.

## Qué debe cubrir el dominio

- Crear, mover, actualizar y eliminar nodos; eliminar en cascada sus conexiones.
- Crear conexiones y ramas; rechazar extremos inexistentes y auto-conexiones.
- Permitir múltiples orígenes, ciclos y conexiones paralelas.
- Validar contenido de texto y tamaños positivos.
- Crear la capa “General” y asociar nodos nuevos a la capa activa.
- Reasignación de nodos al eliminar una capa (cuando se implemente la interfaz de capas).
- Migraciones de esquema y reapertura sin pérdida.

## Qué debe cubrir la persistencia

- Guardar y leer cada entidad con sus campos y fechas.
- Transacciones atómicas en `createBranch` y en operaciones compuestas.
- Cola de guardado: orden, reemplazo por clave, debounce, volcado forzado y error de escritura.
- Recuperación tras cerrar y reabrir; caso de cierre forzado con WAL.
- Aislamiento entre proyectos: operar en uno no afecta a otro.

## Qué debe cubrir la interfaz

- Crear, renombrar y eliminar proyectos con confirmación.
- Crear un nodo, editar Markdown, alternar edición/vista previa y ver el render en la tarjeta.
- Arrastrar desde el conector a otro nodo y a espacio vacío.
- Editar tipo, etiqueta y dirección de una conexión.
- Pan, zoom, selección y eliminación.
- Estados de error visibles: guardado fallido, manifest inválido, proyecto no legible.

## Datos de prueba

- Directorios temporales por prueba; nunca se usan proyectos reales del usuario.
- Escenas sintéticas reproducibles: por ejemplo, 2,000 nodos y 2,500 conexiones para rendimiento.
- Los datos de prueba no se commitean.

## Comandos previstos

Se definirán en `package.json` durante Fase 2; nombres previstos: `npm run lint`, `npm run typecheck`, `npm test`, `npm run test:e2e`. Cualquier cambio de nombres se anota en [Stack](../05_Arquitectura/Stack.md).

## Pruebas manuales

Los casos mínimos están en [Criterios de aceptación del MVP](../06_Roadmap/Criterios_de_aceptacion_MVP.md). Cada cierre de fase registra qué se probó manualmente y en qué entorno.

## Relacionados

- [Criterios de aceptación del MVP](../06_Roadmap/Criterios_de_aceptacion_MVP.md)
- [Presupuestos de rendimiento](Presupuestos_de_rendimiento.md)
- [Persistencia y autosave](../05_Arquitectura/Persistencia_y_autosave.md)
- [Definición de terminado](../08_IA/Definicion_de_terminado.md)
