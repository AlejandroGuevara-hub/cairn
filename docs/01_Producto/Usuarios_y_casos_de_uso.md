---
id: PRO-003
tipo: nota
estado: vigente
alcance: producto
fase: 0
actualizado: 2026-12-30
---

# Usuarios y casos de uso

## Usuarios

| Perfil | Necesidad | Etapa |
|---|---|---|
| Autor del proyecto (Diego) | Entender y documentar sus propios proyectos como mapas visuales, con control total sobre el código y la documentación | MVP |
| Usuario individual del público | Crear mapas de conocimiento locales sin cuenta ni conexión, con proyectos portables | MVP |
| Equipo o colaborador | Consultar y enriquecer un mapa compartido | Futuro opcional |
| Lector en Android | Consultar un proyecto y comentar algunos nodos | Futuro, fuera del MVP |

## Dominios iniciales

Los primeros proyectos que se quieren mapear son de **software** e **investigación**. Por ejemplo:

- **Software:** una conexión de tipo rama desde el nodo central hacia “Arquitectura”, otra hacia “Documentación”, otra hacia “Decisiones”; conexiones cruzadas entre una decisión y el módulo que afecta.
- **Investigación:** una rama por pregunta, fuente o hipótesis, con conexiones libres entre evidencia y conclusiones.

La app no está limitada a esos dominios: arte, documentación de proyectos creativos u otros temas pueden usar el mismo grafo. Los ejemplos no añaden funciones al MVP.

## Casos de uso del MVP

| ID | Caso de uso | Criterios relacionados |
|---|---|---|
| CU-01 | Crear un proyecto nuevo y verlo en la biblioteca | AC-01, AC-02 |
| CU-02 | Renombrar un proyecto o eliminarlo con confirmación | AC-03, AC-04 |
| CU-03 | Crear nodos de texto, ubicarlos en el tablero y escribir Markdown en el panel lateral | AC-05, AC-06, AC-07 |
| CU-04 | Conectar dos nodos o añadir una rama que cree un nodo nuevo | AC-08, AC-09 |
| CU-05 | Recorrer el tablero con pan y zoom, cerrar la app y recuperar el proyecto tal como estaba | AC-10, AC-11 |

Los criterios completos viven en [Criterios de aceptación del MVP](../06_Roadmap/Criterios_de_aceptacion_MVP.md).

## Casos de uso posteriores

- Cambiar a la capa “Diseño” para ver principalmente esa rama sin perder el tablero completo.
- Insertar una imagen o un video como nodo y reproducirlo bajo demanda.
- Buscar una nota por su texto y volar hasta ella.
- Exportar el proyecto como carpeta o ZIP y abrirlo en otro equipo.
- Compartir un mapa para consulta o colaboración.
- Consultar un proyecto desde Android y comentar nodos concretos.

## Relacionados

- [Visión](Vision.md)
- [Alcance y no objetivos](Alcance_y_no_objetivos.md)
- [Roadmap](../06_Roadmap/Roadmap.md)
