---
id: IDN-001
tipo: nota
estado: propuesto
alcance: identidad
fase: 1
actualizado: 2027-01-01
---

# Propuestas de identidad visual

Cinco direcciones visuales para Cairn, creadas para que el usuario compare y elija una base antes de fijar tokens, assets o código. **Ninguna es normativa todavía**: hasta que haya una dirección aprobada, [Identidad visual](../Identidad_visual.md) sigue pendiente.

## Dirección en revisión

El usuario eligió **Menhir** como base. La [dirección en revisión](../direccion-elegida/index.html) cruza la estructura y tipografía de Menhir con la paleta y el fondo de Grabado, el selector de capas flotante de Hito y elimina los adornos de puntos y cuadritos. Está pendiente de confirmación visual; las cinco propuestas originales se conservan para comparar.

## Cómo abrirlas

- Galería comparativa: [index.html](index.html) (abrir con el navegador; las miniaturas son las propuestas reales).
- Cada propuesta es HTML, CSS y JavaScript sin build. Se puede abrir directamente o servir la carpeta con cualquier servidor estático.
- Las fuentes se cargan desde Google Fonts solo para esta evaluación. La aplicación final no dependerá de la red.

## Las cinco direcciones

| # | Dirección | Concepto | Tipografía | Acento oscuro | Estructura de tablero |
|---|---|---|---|---|---|
| 01 | [Hito](propuesta-01-hito/index.html) | Editorial cálida: basalto, ámbar de liquen y serif con peso | Fraunces, Instrument Sans, JetBrains Mono | `#E2B15A` | Canvas a sangre, capas flotantes, inspector translúcido |
| 02 | [Topografía](propuesta-02-topografia/index.html) | Cartografía técnica: pizarra, cobre y verde señal | Space Grotesk, IBM Plex Sans, IBM Plex Mono | `#E08A56` | Retícula visible, panel de capas técnico, inspector fijo |
| 03 | [Marea](propuesta-03-marea/index.html) | Océano nocturno: aurora, coral y vidrio | Syne, Manrope, Azeret Mono | `#58D6C2` | Canvas atmosférico, dock inferior, inspector flotante |
| 04 | [Grabado](propuesta-04-grabado/index.html) | Tinta y papel: ficha impresa y página editorial | Newsreader, Karla, Space Mono | `#D46743` | Nodos tipo ficha, pestañas verticales, inspector de papel |
| 05 | [Menhir](propuesta-05-menhir/index.html) | Alto contraste: geometría monolítica y naranja eléctrico | Archivo Black, Inter Tight, JetBrains Mono | `#FF5A1F` | Lámina enmarcada, pestañas superiores, inspector columnar |

Todas usan la misma escena de prueba: 8 nodos y 9 conexiones sobre el proyecto «Identidad», con notas Markdown propias, capas Lógica y Diseño, y variante clara.

## Interacciones comunes

- **Tema:** botón de la topbar para alternar oscuro y claro. También se puede abrir con `?theme=light` o `?theme=dark`.
- **Capas:** filtros Todo, Lógica y Diseño; opciones para atenuar u ocultar el resto.
- **Nodos:** clic o teclado para seleccionar un nodo y abrir su ficha en el inspector.
- **Editor:** pestañas Editar y Vista previa con render Markdown simple y conteo de palabras.
- **Galería:** cada miniatura se escala desde un iframe de 1280 × 800; `?embed=1` oculta la navegación de la propuesta.

## Qué mirar al elegir

1. ¿Qué dirección se siente más Cairn: tranquila, técnica, atmosférica, editorial o rotunda?
2. ¿Qué tipografía funciona mejor para títulos de nodos y textos largos?
3. ¿Qué inspector y qué control de capas resultan más claros?
4. ¿Qué piezas de otras propuestas valdría la pena mezclar?

No hace falta aceptar una propuesta completa: la decisión puede ser una base más piezas concretas de las demás.

## Estructura de la carpeta

- `index.html`, `assets/gallery.css`, `assets/gallery.js`: galería comparativa.
- `assets/proposal-base.css` y `assets/proposal.js`: estilos y comportamiento compartidos.
- `propuesta-01-hito/` … `propuesta-05-menhir/`: una carpeta por dirección con `index.html` y `styles.css`.
- `README.md`: esta nota.

## Relacionados

- [Identidad visual](../Identidad_visual.md)
- [Estado del proyecto](../../00_Inicio/Estado_del_proyecto.md)
- [Roadmap](../../06_Roadmap/Roadmap.md)
- [Registro de cambios](../../08_IA/Registro_de_cambios.md)
