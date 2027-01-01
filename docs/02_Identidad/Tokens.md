---
id: IDN-005
tipo: nota
estado: vigente
alcance: identidad
fase: 1
actualizado: 2027-01-01
---

# Tokens de diseño

Los valores normativos viven en [tokens.css](assets/tokens.css). Esta nota explica su significado, sus contrastes verificados y las reglas de uso. El tema oscuro es el principal del MVP; el tema claro queda preparado y aprobado.

## Superficies y texto

| Token CSS | Oscuro | Claro | Uso |
|---|---|---|---|
| `--color-page` | `#0C0B09` | `#DCD3C1` | Fondo de página y láminas |
| `--color-app` | `#14120E` | `#EFE7D6` | Fondo de la ventana de la app |
| `--color-chrome` | `#191712` | `#E9DFCC` | Barra superior y barra de estado |
| `--color-canvas` | `#17140F` | `#EDE4D2` | Lienzo del tablero |
| `--color-surface` | `#211D17` | `#F7F0E2` | Controles y estados elevados |
| `--color-surface-2` | `#2A251E` | `#E6DBC8` | Estado activo de capas y controles |
| `--color-panel` | `#15120E` | `#E3D8C4` | Paneles oscuros auxiliares |
| `--color-border` | `rgba(237, 227, 208, 0.14)` | `rgba(27, 23, 17, 0.2)` | Separadores y bordes estructurales |
| `--color-text` | `#EFE6D6` | `#1B1711` | Texto principal sobre superficies de la app |
| `--color-text-muted` | `#A99E8B` | `#625747` | Texto secundario |
| `--color-text-faint` | `#918671` | `#665A48` | Etiquetas terciarias; no usar en párrafos |

## Acento, capas y conexiones

| Token CSS | Oscuro | Claro | Uso |
|---|---|---|---|
| `--color-accent` | `#D46743` | `#94351B` | Relleno de acento, pestaña activa y énfasis sobre fondos oscuros/claros |
| `--color-accent-strong` | `#A54321` | `#94351B` | Texto y trazos finos de acento sobre papel o fondos claros |
| `--color-accent-boundary` | `#C7512F` | `#94351B` | Selección, hover, foco y bordes que necesitan 3:1 sobre lienzo y papel |
| `--color-accent-contrast` | `#140D08` | `#FFF7EA` | Texto e iconos sobre relleno de acento |
| `--color-accent-soft` | `rgba(212, 103, 67, 0.16)` | `rgba(148, 53, 27, 0.16)` | Tintes suaves y fondos de énfasis |
| `--color-layer-logic` | `#4F8F85` | `#2F6A61` | Capa Lógica |
| `--color-layer-design` | `#C7512F` | `#94351B` | Capa Diseño |
| `--color-edge` | `#776B58` | `#8B7D68` | Conexiones en reposo |
| `--color-edge-label` | `#A1937C` | `#6A5F4D` | Etiqueta de conexión |
| `--color-edge-lit` | `#D9A04C` | `#94351B` | Conexión o etiqueta resaltada |

Los colores de capa identifican categorías, pero **el color nunca es el único indicador**: el nombre de la capa y el estado del control siempre están presentes. En modo atenuado, los nodos fuera de foco usan `--dim-opacity: 0.15` y las conexiones `--edge-dim-opacity: 0.1`; en modo ocultar no se dibujan.

## Nodos e inspector

| Token CSS | Oscuro | Claro | Uso |
|---|---|---|---|
| `--color-node-bg` | `#EFE5D3` | `#FFFBF2` | Fondo de nodo de papel |
| `--color-node-text` | `#1B1711` | `#1B1711` | Tinta del nodo |
| `--color-node-muted` | `#5E5445` | `#5E5445` | Metadatos del nodo |
| `--color-node-kicker` | `#7D4A35` | `#7D4A35` | Kicker del nodo |
| `--color-node-border` | `rgba(27, 23, 17, 0.22)` | `rgba(27, 23, 17, 0.24)` | Borde del nodo |
| `--color-node-hover-border` | `var(--color-accent-boundary)` | `var(--color-accent-boundary)` | Hover de nodo |
| `--color-node-selected-bg` | `#FBF3E3` | `#FFFDF6` | Fondo de nodo seleccionado |
| `--color-inspector-bg` | `#F1E8D7` | `#F8F1E2` | Fondo del inspector de papel |
| `--color-inspector-text` | `#1B1711` | `#1B1711` | Tinta del inspector |
| `--color-inspector-muted` | `#625747` | `#625747` | Texto secundario del inspector |
| `--color-inspector-border` | `rgba(27, 23, 17, 0.25)` | `rgba(27, 23, 17, 0.25)` | Bordes del inspector |
| `--color-inspector-field` | `rgba(27, 23, 17, 0.055)` | `rgba(27, 23, 17, 0.05)` | Campos, hover de pestañas y citas |

Los colores semánticos de la identidad son estos tokens de rol (texto, texto apagado, acento, acentos de frontera, capas, conexiones, nodo e inspector). No hay tokens de éxito, aviso o error en la interfaz del MVP; si se añaden, deben partir de esta paleta y documentarse aquí con su contraste.

## Contrastes verificados

Ratios orientativos de WCAG 2.x; el mínimo es **4.5:1** para texto normal y **3:1** para texto grande, bordes de control y gráficos necesarios.

| Combinación | Oscuro | Claro |
|---|---|---|
| Texto principal sobre lienzo | 14.83 | 14.13 |
| Texto principal sobre página | 15.89 | 12.00 |
| Texto apagado sobre lienzo | 6.95 | 5.59 |
| Texto terciario sobre página | 5.48 | 4.53 |
| Texto terciario sobre lienzo | 5.12 | 5.33 |
| Acento sobre lienzo | 5.09 | 5.97 |
| Acento sobre página | 5.45 | 5.08 |
| Acento fuerte sobre inspector | 5.04 | 6.71 |
| Contraste de acento sobre relleno de acento | 5.34 | 7.09 |
| Tinta sobre papel de nodo | 14.29 | 17.27 |
| Texto apagado del nodo sobre papel | 5.94 | 7.18 |
| Kicker del nodo sobre papel | 5.79 | 7.00 |
| Texto apagado del inspector sobre papel | 5.81 | 6.28 |
| Lógica sobre lienzo | 4.90 | 4.96 |
| Diseño sobre lienzo | 4.06 | 5.97 |
| Conexión sobre lienzo | 3.52 | 3.18 |
| Etiqueta de conexión sobre lienzo | 6.10 | 4.95 |
| Frontera de selección sobre papel de nodo | 3.62 | 7.30 |
| Frontera de selección sobre inspector | 3.72 | 6.71 |

Notas de contraste:

- En oscuro, `--color-accent` (`#D46743`) sobre papel solo alcanza 2.97: **no usar como texto pequeño ni como trazo fino sobre papel**; para eso existe `--color-accent-strong`. Los rellenos de acento con `--color-accent-contrast` sí cumplen.
- En oscuro, `--color-accent-strong` (`#A54321`) solo alcanza 3.21 sobre página y 3.0 sobre lienzo: se reserva para papel y superficies claras, no para texto pequeño sobre fondo oscuro.
- `--color-text-faint` y las etiquetas terciarias no se usan en párrafos; las conexiones y sus etiquetas mantienen al menos 3:1 sobre el lienzo.
- El contenido atenuado por capas es un estado de foco elegido por el usuario, no texto de lectura; la selección y las capas activas siguen siendo identificables sin depender solo del color.

## Espaciado, radios y sombras

- **Espaciado:** base de 4 px; escala `4, 8, 12, 16, 20, 24, 32, 40, 48, 64` (`--space-1` a `--space-16`).
- **Radios:** `0` en nodos, lienzo, inspector, tags y botones; `2px` en chips de zoom; `5px` en el marco de la ventana; `999px` solo en la cápsula de capas y su conmutador. No se usan radios grandes de tarjeta.
- **Sombra de nodo:** `4px 4px 0` dura, sin desenfoque, en tinta o negro.
- **Sombra de selección:** anillo de `2px` con `--color-accent-boundary` y desplazamiento duro de `6px 6px 0` en óxido translúcido.
- **Sombra de ventana:** `0 36px 84px`; **sombra de capas:** `0 12px 28px`. Son las únicas sombras difusas.

## Dimensiones y movimiento

| Token | Valor | Uso |
|---|---|---|
| `--topbar-height` | `56px` | Barra superior de la app |
| `--inspector-width` | `356px` | Inspector columnar (286 px en ventanas estrechas) |
| `--layers-pill-height` | `42px` | Cápsula flotante de capas |
| `--canvas-frame-width` | `2px` | Marco de la lámina del tablero |
| `--duration-fast` | `120ms` | Hover y cambios de borde |
| `--duration-base` | `180ms` | Atenuar u ocultar contenido |
| `--duration-theme` | `350ms` | Cambio de tema |
| `--duration-camera` | `280ms` | Transición de zoom de cámara |
| `--ease-out` | `cubic-bezier(0.2, 0.7, 0.2, 1)` | Movimiento de cámara y entrada |
| `--ease-standard` | `cubic-bezier(0.4, 0, 0.2, 1)` | Cambios de estado |

El foco visible aparece de inmediato, sin animación. Con `prefers-reduced-motion: reduce`, las duraciones pasan a `0ms`: las capas y los temas cambian sin transición y la cámara no anima. No hay rebotes, elásticos, inercia ni animaciones de carga.

## Accesibilidad

- Texto normal ≥ 4.5:1 y controles/gráficos esenciales ≥ 3:1 en ambos temas.
- Foco visible de 2 px con `outline-offset: 2px`; en nodos, `3px`. Nunca se elimina el foco del teclado.
- El estado seleccionado combina anillo, fondo y texto; no depende solo del color.
- Las animaciones respetan `prefers-reduced-motion`.
- La interfaz debe seguir siendo usable con zoom de navegador al 200 %.

## Reglas de implementación

- Los componentes consumen tokens semánticos; no se escriben colores hexadecimales sueltos en CSS de producto.
- Los assets SVG y el style tile pueden contener valores literales porque son piezas cerradas de marca.
- Cualquier token nuevo se añade a [tokens.css](assets/tokens.css) y se documenta aquí con su uso y contraste.
- Los prototipos usan Google Fonts; la app empaquetará las fuentes localmente (ver [Tipografía](Tipografia.md)).

## Relacionados

- [Marca](Marca.md)
- [Tipografía](Tipografia.md)
- [Estilo del tablero](Estilo_del_tablero.md)
- [Identidad visual](Identidad_visual.md)
- [Atajos y accesibilidad](../03_Experiencia/Atajos_y_accesibilidad.md)
- [Style tile](assets/style-tile.svg)
