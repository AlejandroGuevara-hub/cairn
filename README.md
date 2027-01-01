# Cairn

**Cairn** es una aplicación de escritorio local-first para convertir proyectos en mapas visuales navegables. Cada proyecto es un tablero infinito de nodos y conexiones donde conviven notas Markdown, documentación, decisiones y, más adelante, imágenes, videos y otros recursos.

El nombre viene de los *cairns*: montones de piedras que los caminantes dejan para marcar una ruta. Cada nodo es un hito; las conexiones, el camino.

## Estado

**Fase 1 completada:** identidad visual aprobada (**Menhir + Grabado + capas de Hito + Nova Round**). El prototipo interactivo, los logos, el style tile y los tokens están listos. Todavía no hay código de la aplicación; la siguiente fase es el esqueleto navegable en Tauri 2.

- [Identidad visual aprobada](docs/02_Identidad/Identidad_visual.md)
- [Prototipo de la identidad](docs/02_Identidad/direccion-elegida/index.html)
- [Style tile](docs/02_Identidad/assets/style-tile.svg)
- [Propuestas originales (archivo)](docs/02_Identidad/propuestas/index.html)
- [Estado del proyecto](docs/00_Inicio/Estado_del_proyecto.md)
- [Hoja de ruta](docs/06_Roadmap/Roadmap.md)

## Documentación

Toda la documentación normativa vive en [`docs/`](docs/), un baúl de Obsidian que también se puede leer desde GitHub. Punto de entrada: [`docs/00_Inicio/Inicio.md`](docs/00_Inicio/Inicio.md).

Si una IA va a programar o auditar el proyecto, debe empezar por el [contrato para agentes](docs/08_IA/Contrato_para_agentes.md) y su [orden de lectura](docs/08_IA/Orden_de_lectura.md).

## Stack previsto

Tauri 2, React, TypeScript y SQLite, con Rust reducido al mínimo. Windows es el único objetivo del MVP. La decisión completa y sus alternativas están en [`docs/05_Arquitectura/Stack.md`](docs/05_Arquitectura/Stack.md).

## Licencia

MIT. Consulta [`LICENSE`](LICENSE).
