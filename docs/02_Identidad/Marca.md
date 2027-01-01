---
id: IDN-003
tipo: nota
estado: vigente
alcance: identidad
fase: 1
actualizado: 2027-01-01
---

# Marca Cairn

## Concepto

**Cairn** toma su nombre de los *cairns*: montones de piedras que los caminantes dejan para marcar una ruta. La marca traduce esa idea a un producto local-first donde cada nodo es un hito y cada conexión, un camino.

- **Promesa:** convertir proyectos en mapas visuales navegables, claros y duraderos.
- **Personalidad:** clara, espacial, precisa y tranquila. El contenido y las conexiones son los protagonistas; la interfaz se retira.
- **Dirección aprobada:** **Menhir + Grabado + capas de Hito + Nova Round**. Menhir aporta la estructura, Grabado la materia (papel, tinta y óxido), Hito la cápsula flotante de capas y Nova Round la voz principal.

## Símbolo

Tres piedras apiladas: una base ancha, una piedra media y una piedra superior. Forman un hito reconocible a tamaño pequeño, sin degradados, contornos ni elementos añadidos.

- **Color principal:** óxido `#D46743` sobre fondos oscuros.
- **Uso en una tinta:** tinta de papel `#1B1711` sobre fondos claros; también puede heredar el color del contexto mediante `currentColor`.
- **Prohibido:** añadir puntos, cuadritos, sombras, rotaciones o piedras extra; separar las piedras hasta perder la lectura de montón.

## Logo

El logotipo es la palabra **Cairn** dibujada con los trazos de **Nova Round** convertidos a curvas. No se reconstruye con una fuente del sistema ni se escribe como texto vivo dentro de un SVG.

| Versión | Archivo | Cuándo usarla |
|---|---|---|
| Principal vertical | [logo-principal.svg](assets/logo-principal.svg) | Portadas, láminas y fondos oscuros; símbolo arriba y logotipo debajo |
| Horizontal | [logo-horizontal.svg](assets/logo-horizontal.svg) | Barra superior, cabeceras y espacios anchos sobre fondo oscuro |
| Monocromo | [logo-monocromo.svg](assets/logo-monocromo.svg) | Una sola tinta sobre papel, impresión o fondos claros; usa `currentColor` y hereda tinta `#1B1711` por defecto |
| Símbolo | [simbolo.svg](assets/simbolo.svg) | Espacios cuadrados, avatares y usos donde la marca ya está presente |
| Favicon | [favicon.svg](assets/favicon.svg) | Pestaña del navegador y acceso directo; símbolo óxido sobre cuadrado de tinta |

El logo principal y el horizontal están pensados para el tema oscuro: símbolo óxido y logotipo hueso `#EFE6D6`. Sobre papel o fondos claros se usa la versión monocromo en tinta.

### Tamaños mínimos y aire

- **Horizontal y monocromo:** ancho mínimo **128 px**; por debajo se usa el símbolo.
- **Principal vertical:** ancho mínimo **160 px**.
- **Símbolo y favicon:** legibles desde **16 px**.
- **Aire libre:** al menos el alto de la piedra superior del símbolo alrededor del logo; nunca pegarlo a bordes, texto u otros gráficos.

### Usos incorrectos

- No cambiar la tipografía, las proporciones ni el espaciado del logotipo.
- No aplicar degradados, sombras, biseles, contornos ni rotaciones.
- No colocar el logo hueso sobre fondo claro ni el monocromo tinta sobre fondo oscuro sin recolorearlo.
- No encerrar el logo en cápsulas, tarjetas adicionales ni marcos decorativos.
- No sustituir el símbolo por iconos genéricos de montaña, roca o marcador.

## Uso del nombre

- En texto corrido se escribe **Cairn**, con mayúscula inicial y sin comillas ni artículo: «Cairn guarda cada proyecto en una carpeta local».
- En la interfaz y en el logotipo puede mostrarse en mayúsculas mediante la tipografía; en documentación y prosa se mantiene **Cairn**.
- No se traduce, no se abrevia y no se escribe «CAIRN App», «Cairn App» ni «la app Cairn».
- Nombres técnicos: repositorio `cairn`, paquete npm `cairn`, identificador de app `com.cairn.app` si se necesita en Fase 2.

## Piezas relacionadas

- [Style tile](assets/style-tile.svg)
- [Tipografía](Tipografia.md)
- [Tokens](Tokens.md)
- [Estilo del tablero](Estilo_del_tablero.md)
- [Identidad visual](Identidad_visual.md)
- [Dirección aprobada](direccion-elegida/index.html)
