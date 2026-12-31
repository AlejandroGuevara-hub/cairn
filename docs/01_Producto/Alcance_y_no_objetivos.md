---
id: PRO-002
tipo: nota
estado: vigente
alcance: producto
fase: 0
actualizado: 2026-12-30
---

# Alcance y no objetivos

## Decisión de producto

Cairn se construye **primero para Windows**, para un usuario que trabaja en local, con una primera versión mínima y honesta. La colaboración y Android son capacidades posteriores y opcionales; no condicionan el MVP.

## Dentro del MVP

El alcance funcional exacto y sus criterios verificables están en [Criterios de aceptación del MVP](../06_Roadmap/Criterios_de_aceptacion_MVP.md). En resumen:

- Crear, listar, abrir, renombrar y eliminar proyectos.
- Un tablero infinito con pan y zoom.
- Nodos de texto con contenido Markdown editable en un panel lateral con vista previa conmutable.
- Conexiones libres con tipo, etiqueta y dirección; creación de ramas y de conexiones entre nodos existentes.
- Guardado automático y recuperación del estado al reabrir.
- Ejecución en Windows sin instalador.

## Después del MVP

Orden preliminar en [Post-MVP](../06_Roadmap/Post_MVP.md):

- Interfaz de capas de foco.
- Deshacer y rehacer.
- Imágenes, videos, audio, PDFs, enlaces, archivos y grupos.
- Búsqueda local y paleta de comandos.
- Exportación e importación portable.
- Tema claro e instalador.
- Android como visor de consulta con comentarios.
- Colaboración opcional.

## Modelo contemplado desde el inicio

Algunas capacidades no se implementan en el MVP, pero el modelo de datos y la arquitectura no deben impedirlas:

- **Capas de foco:** existen en el modelo desde el inicio; su interfaz llega después. Ver [Capas de foco](../04_Dominio/Modelo_de_capas.md).
- **Colaboración futura:** IDs estables y comandos serializables, sin CRDT ni servidor ahora. Ver [ADR-0007](../07_ADRs/ADR-0007-colaboracion-futura-sin-crdt.md).
- **Proyectos portables:** el formato de carpeta permite exportar más adelante. Ver [Proyecto y portabilidad](../04_Dominio/Proyecto_y_portabilidad.md).

## No objetivos del producto

- No incluir inteligencia artificial dentro de la app.
- No requerir cuenta, servidor ni conexión a internet para trabajar.
- No ser un gestor de tareas, un editor multimedia profesional ni una red social.
- No imponer una jerarquía de árbol ni un nodo raíz obligatorio.
- No usar el baúl de Obsidian como almacenamiento de los proyectos de la app; el baúl es solo documentación de desarrollo.

## Preguntas abiertas

- ¿Se admitirán en el futuro carpetas de proyecto visibles fuera del directorio de datos de la app? El formato ya es portable; la ubicación configurable se evaluará con la exportación.
- ¿La colaboración futura será sincronización de archivos, servidor propio o servicio gestionado? Se decidirá cuando se aborde; no afecta al MVP.
