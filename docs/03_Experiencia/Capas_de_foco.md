---
id: EXP-003
tipo: nota
estado: vigente
alcance: experiencia
fase: 0
actualizado: 2026-12-30
---

# Capas de foco

## Decisión confirmada

Una **capa de foco** es una etiqueta que destaca un conjunto de nodos dentro del mismo tablero. No es un tablero independiente ni una copia de los datos.

El caso de uso que motiva la función: el usuario está en la rama principal del proyecto, abre el menú lateral y cambia a la capa “Diseño” para ver principalmente esa rama, sin perder el resto del mapa.

## Reglas

- Existe **un solo tablero por proyecto**; cambiar de capa no cambia de tablero.
- Un nodo puede pertenecer a **varias capas** (relación N:M).
- Cada capa guarda su propia **cámara** (posición y zoom).
- Al activar una capa, los nodos que no pertenecen a ella se **atenúan** por defecto o se **ocultan** si el usuario elige el modo “solo esta capa”.
- Una conexión se ve completa si ambos extremos están en foco; si uno solo está en la capa, se muestra atenuada (o se oculta en modo “solo esta capa”).
- Existe la opción **“Ver todo”**, que muestra el tablero completo sin filtro de capa.
- Cada proyecto nace con una capa inicial llamada **“General”**. En el MVP todos los nodos nuevos pertenecen a ella, porque la interfaz de capas todavía no existe.
- La “rama principal” no tiene ningún tratamiento estructural especial: puede ser la capa “General” o cualquier otra.
- Las conexiones entre capas son válidas y forman parte del grafo libre.

El modelo de datos está en [Modelo de capas](../04_Dominio/Modelo_de_capas.md).

## Interfaz (post-MVP)

La interfaz de capas se implementa después del MVP:

- Lista de capas en el menú lateral, con opción “Ver todo”.
- Crear, renombrar, colorear y eliminar capas.
- Asignar o quitar nodos de una capa.
- Cambiar entre modo atenuar y modo ocultar.
- Recordar la capa activa y restaurar su cámara al entrar.

En el MVP, el menú lateral puede mostrar la capa “General” como contexto, pero no permite gestionar capas.

## Preguntas abiertas

- Nivel de atenuación de los nodos fuera de foco: se define en Fase 1 con la paleta y los tokens de opacidad.
- ¿Debe poder marcarse una capa como inicial al abrir el proyecto, o basta con recordar la última capa activa? Propuesta: recordar la última.
- ¿Cómo se representa visualmente una conexión entre dos nodos fuera de la capa activa en modo atenuado? Propuesta: muy tenue o no dibujada; se valida con prototipo.
- Si se elimina una capa, ¿los nodos que solo estaban en ella pasan a “General” o quedan sin capa? Propuesta: pasan a “General”; se decide antes de implementar.

## Relacionados

- [Navegación del tablero](Navegacion_del_tablero.md)
- [Modelo de capas](../04_Dominio/Modelo_de_capas.md)
- [ADR-0005](../07_ADRs/ADR-0005-capas-de-foco.md)
- [Post-MVP](../06_Roadmap/Post_MVP.md)
