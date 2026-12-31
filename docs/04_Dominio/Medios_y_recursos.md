---
id: DOM-005
tipo: nota
estado: propuesto
alcance: dominio
fase: 0
actualizado: 2026-12-30
---

# Medios y recursos

> **Estado: propuesto, post-MVP.** Describe el modelo previsto para imágenes, videos, audio, enlaces, archivos y grupos. Nada de esto se implementa en el MVP; los nombres y formas pueden ajustarse antes de su fase.

## Tipos de nodo previstos

| Tipo | Contenido (`content`) | Recurso en `assets/` | Notas |
|---|---|---|---|
| `text` | `{ "markdown": "..." }` | No | Único tipo del MVP |
| `image` | `{ "assetId", "alt", "caption"? }` | Sí | Miniatura y original |
| `video` | `{ "assetId", "posterAssetId"?, "caption"? }` | Sí | Reproducción local bajo demanda |
| `audio` | `{ "assetId", "caption"? }` | Sí | Reproductor simple |
| `link` | `{ "url", "title"?, "description"? }` | No | Enlace externo; sin vista previa de red obligatoria |
| `file` | `{ "assetId", "displayName", "mime"? }` | Sí | Por ejemplo, PDF |
| `group` | `{ "label"? }` | No | Agrupación visual; no contiene otros nodos como hijos estructurales |

## Reglas propuestas

- Los archivos se copian a `assets/` y se referencian por `assetId`; nunca se incrustan como base64 en SQLite.
- Cada recurso tendrá metadatos: `id`, nombre original, MIME, tamaño, hash de contenido, ruta relativa, miniatura si aplica y fechas.
- Un mismo recurso podría ser referenciado por varios nodos; la eliminación física solo ocurre cuando ninguna referencia lo usa.
- Los videos son locales y de tamaño moderado. No se busca un pipeline profesional de transcodificación.
- Para cuidar rendimiento, no se reproducen varios videos simultáneamente: se muestra póster o miniatura y se reproduce uno bajo demanda. Ver [Renderizado y rendimiento](../05_Arquitectura/Renderizado_y_rendimiento.md).
- Los tipos `link` y las imágenes Markdown externas no deben provocar peticiones de red automáticas en el MVP ni por defecto en el futuro; se necesita una decisión explícita para vistas previas remotas.
- Los nodos `group` son solo visuales: no crean jerarquía ni pertenencia en el dominio.

## Preguntas abiertas antes de implementar

- ¿Qué tipos entran primero? Propuesta: imagen y enlace antes que video y audio.
- ¿Qué códecs y contenedores de video se admiten en Windows? Se valida con WebView2.
- ¿Los PDFs se incrustan o se abren con la app del sistema?
- ¿Cómo se gestionan los recursos huérfanos? Propuesta: limpieza al eliminar el nodo con confirmación o tarea manual.
- ¿Se permite pegar imágenes desde el portapapeles? Fuera del alcance inicial.

## Relacionados

- [Modelo de dominio](Modelo_de_dominio.md)
- [Proyecto y portabilidad](Proyecto_y_portabilidad.md)
- [Renderizado y rendimiento](../05_Arquitectura/Renderizado_y_rendimiento.md)
- [Post-MVP](../06_Roadmap/Post_MVP.md)
