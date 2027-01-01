---
id: IDN-000
tipo: nota
estado: vigente
alcance: identidad
fase: 1
actualizado: 2027-01-01
---

# Identidad visual

Punto de entrada de la identidad de marca y de interfaz de Cairn. **Aprobada y cerrada el 2027-01-01**; sustituye la etapa de propuestas abiertas.

## Dirección aprobada

**Menhir + Grabado + capas de Hito + Nova Round.**

- **Menhir:** lámina enmarcada, inspector columnar, jerarquía en mayúsculas, radios duros y detalles sin concesiones.
- **Grabado:** paleta cálida de tinta, papel, óxido y verdigrís; nodos y inspector de papel; fondo con grano, retícula tenue y degradado cálido; variante clara de papel.
- **Hito:** selector de capas flotante en cápsula arriba a la izquierda, con Todo, Lógica, Diseño y el conmutador Atenuar/Ocultar.
- **Nova Round:** voz principal en logotipo, titulares, interfaz y nodos; **JetBrains Mono** para editor, metadatos y código.
- **Sin adornos:** se retiran puntos y cuadritos decorativos (`inspector-state`, `node-dots`, `layer-dot`, `save-dot`, `status-dot`, cuadrito del eyebrow y barra lateral de selección).

## Entregables de Fase 1

| Entregable | Dónde vive | Estado |
|---|---|---|
| Concepto de marca y usos del nombre | [Marca](Marca.md) | Aprobado |
| Direcciones visuales iniciales | [Propuestas y archivo](propuestas/index.html); [dirección aprobada](direccion-elegida/index.html) | Cinco propuestas entregadas; Menhir elegida como base |
| Logo y símbolo SVG | [logo principal](assets/logo-principal.svg), [horizontal](assets/logo-horizontal.svg), [monocromo](assets/logo-monocromo.svg), [símbolo](assets/simbolo.svg) y [favicon](assets/favicon.svg) | Aprobados |
| Tema oscuro y claro: paleta, superficies, tinta, acento, capas y contrastes | [Tokens](Tokens.md) y [tokens.css](assets/tokens.css) | Aprobado; tema oscuro principal, claro preparado |
| Tipografía, escala, espaciado, radios, sombras y movimiento | [Tipografía](Tipografia.md) y [Tokens](Tokens.md) | Aprobado |
| Lenguaje visual del tablero y estados | [Estilo del tablero](Estilo_del_tablero.md) | Aprobado |
| Style tile SVG | [style-tile.svg](assets/style-tile.svg) | Entregado |
| Notas de identidad separadas | Esta nota, [Marca](Marca.md), [Tipografía](Tipografia.md), [Tokens](Tokens.md) y [Estilo del tablero](Estilo_del_tablero.md) | Vigentes |

## Decisiones cerradas

- Nombre **Cairn**, símbolo de tres piedras y logotipo en Nova Round convertido a curvas.
- Tema oscuro principal con tema claro equivalente; los contrastes de texto cumplen AA en las combinaciones documentadas.
- Nodos e inspector de papel, geometría recta, sombras duras y acento óxido.
- Capas en cápsula flotante de Hito; el resto se atenúa al 15 % o se oculta.
- Sin puntos, cuadritos ni ornamentos sin función.
- Nova Round 400 sin negrita sintética; JetBrains Mono para lo técnico.
- Fuentes open source; la app final las empaquetará localmente y no dependerá de red.

## Cómo verla

- [Prototipo interactivo aprobado](direccion-elegida/index.html): tema oscuro/claro, capas, nodos, inspector y vista previa.
- [Style tile](assets/style-tile.svg): resumen visual de marca, paleta, tipografía, tablero y reglas.
- [Galería de propuestas originales](propuestas/index.html): archivo comparativo, no normativo.
- [tokens.css](assets/tokens.css): valores listos para consumo en Fase 2.

## Preguntas abiertas

La identidad visual está cerrada. Quedan pendientes de implementación, no de diseño:

- **Packaging de fuentes:** empaquetar Nova Round y JetBrains Mono con sus licencias OFL en Fase 2.
- **Legibilidad en producción:** validar Nova Round en notas largas, zoom al 200 % y tamaños reales de ventana en Fase 2/3.
- **LOD del tablero:** calibrar los umbrales de zoom que ocultan etiquetas y metadatos en Fase 2/3, respetando [Estilo del tablero](Estilo_del_tablero.md).
- **Orca:** precisar qué elementos concretos de la referencia se retomarán en fases posteriores; no bloquea la identidad.

## Relacionados

- [Marca](Marca.md)
- [Tipografía](Tipografia.md)
- [Tokens](Tokens.md)
- [Estilo del tablero](Estilo_del_tablero.md)
- [Propuestas originales](propuestas/README.md)
- [Visión](../01_Producto/Vision.md)
- [Atajos y accesibilidad](../03_Experiencia/Atajos_y_accesibilidad.md)
- [Referencias visuales](../10_Referencias/Referencias_visuales.md)
- [Roadmap](../06_Roadmap/Roadmap.md)
