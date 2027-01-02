---
id: IDN-004
tipo: nota
estado: vigente
alcance: identidad
fase: 2
actualizado: 2027-01-01
---

# Tipografía

## Familias

### Nova Round — voz principal

- **Origen:** Google Fonts, licencia SIL Open Font License 1.1.
- **Peso disponible:** solo **400**. No tiene negrita real.
- **Usos:** logotipo, titulares, títulos de nodos, cabeceras del inspector, controles, capas, botones, texto de interfaz y vista previa de notas.
- **Fallback:** `"Segoe UI", system-ui, sans-serif`.
- **Regla de énfasis:** no usar `font-weight` mayor que 400 ni negrita sintética. En Markdown, `**texto**` se representa con tinta completa y subrayado óxido, no con una negrita falsa.

### JetBrains Mono — voz técnica

- **Origen:** JetBrains, licencia SIL Open Font License 1.1.
- **Pesos cargados en el prototipo:** 400, 500 y 700; la interfaz usa 400 y 500.
- **Usos:** editor Markdown, código, etiquetas y metadatos, migas de pan, tags, contadores, pies técnicos y números de versión.
- **Fallback:** `"Cascadia Mono", ui-monospace, monospace`.
- **No usar** para titulares, nombres de nodos ni logotipo.

Los tokens están en [tokens.css](assets/tokens.css); los valores de color y espaciado en [Tokens](Tokens.md).

## Escala

| Token | Tamaño | Interlínea | Tracking | Uso |
|---|---|---|---|---|
| `--font-size-display` | `clamp(3.2rem, 8.4vw, 7.4rem)` | `0.88` | `-0.035em` | Portada y láminas de identidad |
| `--font-size-xl` | `2rem` | `1.1` | `-0.02em` | Títulos de sección |
| `--font-size-lg` | `1.42rem` | `1.1` | `-0.02em` | Título del inspector |
| `--font-size-md` | `1rem` | `1.5` | `0` | Cuerpo e interfaz general |
| `--font-size-sm` | `0.875rem` | `1.5` | `0` | Texto de apoyo |
| `--font-size-xs` | `0.72rem` | `1.3` | `0` | Controles de capas y botones |
| `--font-size-2xs` | `0.6rem` | `1.4` | `0.08em` a `0.14em` | Etiquetas mono en mayúsculas |
| `--font-size-preview` | `0.83rem` | `1.65` | `0` | Vista previa de notas |
| `--font-size-editor` | `0.73rem` | `1.72` | `0` | Editor Markdown |

### Títulos de nodo

Los títulos escalan con el ancho del lienzo para no perder legibilidad al hacer zoom:

- Nodo estándar: `clamp(10px, 1.32cqw, 16px)`.
- Nodo hub: `clamp(11px, 1.42cqw, 18px)`.
- Peso 400, interlínea `1.1`, tracking `-0.015em`.
- Kicker, metadatos y etiquetas de conexión usan JetBrains Mono en mayúsculas.

## Reglas de composición

- **Jerarquía:** se construye con tamaño, color, mayúsculas y espacio, no con pesos extra.
- **Mayúsculas:** solo en marca, etiquetas, tags, botones técnicos y microtítulos; títulos y cuerpo van en caja de oración.
- **Interlínea:** `1.1` en titulares, `1.5` en interfaz, `1.65` en vista previa y `1.72` en editor.
- **Trackings:** no bajar de `-0.035em`; no superar `0.14em` en etiquetas.
- **Longitud de línea:** entre 60 y 70 caracteres en textos de lectura; no justificar.
- **Tamaño mínimo de texto de lectura:** 13 px en interfaz de escritorio.
- **Mayúsculas con Nova Round:** reservadas a marca y etiquetas; evitan párrafos completos en mayúsculas.

## Carga y empaquetado

- Los prototipos de Fase 1 cargan **Nova Round** y **JetBrains Mono** desde Google Fonts con `display=swap`; es solo una dependencia de evaluación.
- La aplicación **no depende de red**: en Fase 2 se empaquetaron `src/assets/fonts/nova-round-latin.woff2` (Nova Round 400) y `src/assets/fonts/jetbrains-mono-latin.woff2` (JetBrains Mono variable 400–800), declarados con `@font-face` en `src/styles/fonts.css`.
- Las licencias viajan con la app en `src/assets/fonts/OFL-NovaRound.txt` y `src/assets/fonts/OFL-JetBrainsMono.txt`. La build de Vite incluye las fuentes como recursos locales y la CSP solo permite `font-src 'self'`.
- Los fallbacks del sistema siguen definidos para casos de error de carga, pero no representan la identidad aprobada.
- La legibilidad de Nova Round en textos largos y con zoom al 200 % se valida en Fase 3, cuando existan notas editables y contenido Markdown real.

## Relacionados

- [Marca](Marca.md)
- [Tokens](Tokens.md)
- [Estilo del tablero](Estilo_del_tablero.md)
- [Identidad visual](Identidad_visual.md)
- [Atajos y accesibilidad](../03_Experiencia/Atajos_y_accesibilidad.md)
