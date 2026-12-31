---
id: ROAD-002
tipo: nota
estado: vigente
alcance: roadmap
fase: 0
actualizado: 2026-12-30
---

# Criterios de aceptación del MVP

El MVP está terminado cuando todos los criterios obligatorios se cumplen en Windows y el usuario lo valida. Cada criterio debe poder demostrarse con una prueba automatizada o con una comprobación manual documentada.

## Funcionales

| ID | Criterio | Cómo se verifica |
|---|---|---|
| AC-01 | Se puede crear un proyecto desde la biblioteca | Aparece en la lista, se crea su carpeta con manifest, SQLite y capa “General” |
| AC-02 | Se puede abrir un proyecto existente | Carga su tablero y su estado de vista |
| AC-03 | Se puede renombrar un proyecto | El nuevo nombre aparece en la lista y persiste al reabrir |
| AC-04 | Se puede eliminar un proyecto con confirmación | Desaparece de la lista y su carpeta se elimina solo tras confirmar |
| AC-05 | Se puede crear un nodo de texto y ubicarlo en el tablero | El nodo aparece en la posición elegida y se abre para edición |
| AC-06 | Se puede mover un nodo arrastrándolo | La nueva posición persiste al reabrir |
| AC-07 | Se puede editar Markdown en el panel lateral y alternar con la vista previa | La tarjeta refleja el contenido, el HTML crudo no se ejecuta y el texto persiste |
| AC-08 | Se puede conectar un nodo con otro existente | La conexión persiste; el inspector permite editar tipo, etiqueta y si es dirigida |
| AC-09 | Se puede añadir una rama soltando en espacio vacío | Se crea un nodo nuevo y una conexión `branch` dirigida desde el origen; ambos persisten |
| AC-10 | Se puede navegar con pan y zoom | El fondo se arrastra, el zoom funciona hacia el puntero y la cámara se restaura al reabrir |
| AC-11 | El guardado es automático y recuperable | Tras cerrar normalmente y reabrir, proyectos, nodos, conexiones, contenidos, posiciones y cámara están intactos |
| AC-12 | Se pueden eliminar nodos y conexiones | Eliminar una conexión no borra nodos; eliminar un nodo elimina sus conexiones incidentes tras confirmación |

## Calidad y seguridad

| ID | Criterio | Cómo se verifica |
|---|---|---|
| AC-13 | Sin red, cuentas, telemetría ni IA | Revisión de dependencias y de tráfico; la app funciona con la red desconectada |
| AC-14 | Ejecutable en Windows sin instalador | `npm run tauri dev` funciona y, si es viable, existe binario portable sin MSI/NSIS |
| AC-15 | Pruebas, tipos y lint en verde | Vitest, Playwright, `tsc --noEmit` y ESLint sin errores; limpieza de Rust si aplica |
| AC-16 | Documentación sincronizada | Notas canónicas, ADRs y [Registro de cambios](../08_IA/Registro_de_cambios.md) actualizados; commits en español publicados |

## Casos de prueba manuales mínimos

1. Crear dos proyectos, renombrar uno y eliminar el otro con confirmación.
2. Crear tres nodos, escribir Markdown con títulos, listas, código y un enlace, y comprobar la vista previa.
3. Conectar A → B y A → C; añadir una rama desde B soltando en vacío; crear una conexión C → B para comprobar que se permiten múltiples orígenes y ciclos.
4. Editar tipo, etiqueta y dirección de una conexión y reabrir para verificarlo.
5. Mover nodos, desplazar el tablero, hacer zoom y cerrar la app; al reabrir, comprobar posiciones y cámara.
6. Escribir en un nodo y cerrar la ventana inmediatamente; comprobar que no se perdió el texto ya confirmado en pantalla.
7. Intentar introducir HTML crudo en Markdown y verificar que no se ejecuta.
8. Desconectar la red y repetir los pasos principales.

## Fuera del MVP

No forma parte de la aceptación inicial:

- Interfaz de capas (solo existe la capa “General” y su modelo).
- Imágenes, videos, audio, PDFs, enlaces, archivos o grupos como nodos.
- Búsqueda, paleta de comandos, minimapa y zoom de ajuste.
- Undo/redo, selección múltiple, copiar/pegar y redimensionar nodos.
- Exportación e importación ZIP.
- Tema claro, instalador, releases descargables y CI.
- Android, comentarios y colaboración.

## Regla de alcance

Cualquier función que no esté en las tablas anteriores no se implementa en el MVP. Si aparece una necesidad nueva, se propone, se discute y se añade aquí antes de programarla.
