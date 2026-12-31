---
id: ARQ-005
tipo: nota
estado: vigente
alcance: arquitectura
fase: 0
actualizado: 2026-12-30
---

# Seguridad y privacidad

## Principios

- **Local-first y sin cuentas:** los proyectos viven en el equipo del usuario. La app no requiere iniciar sesión ni conectarse a internet para funcionar.
- **Sin telemetría ni analítica:** no se envían métricas de uso, errores, identificadores ni contenido a ningún servidor.
- **Sin IA dentro del producto:** no hay claves de API, SDK de IA ni envío de datos a modelos.
- **Sin peticiones de red en el MVP:** no se cargan fuentes, imágenes, scripts ni recursos remotos. La interfaz y los recursos se empaquetan con la app.
- **Mínimo privilegio:** las capacidades de Tauri se limitan a las operaciones necesarias sobre el directorio de datos de la aplicación y SQLite.

## Markdown y contenido no confiable

- El Markdown se renderiza sin permitir HTML crudo ni scripts.
- No se incrustan iframes, objetos ni recursos remotos.
- En el MVP no se cargan imágenes externas desde Markdown; se evita una petición de red implícita. Ver [Editor Markdown](../03_Experiencia/Editor_Markdown.md).
- Los enlaces externos, si se abren, se delegan al navegador del sistema; no se abren dentro del WebView.
- Cuando exista importación de proyectos (post-MVP), el manifest y el contenido se validan antes de confiar en ellos.

## Superficie de Tauri

- Solo se habilitan los plugins y permisos que la app usa de verdad.
- Las rutas de archivo se construyen a partir del directorio de datos de la app y de IDs validados; nunca se concatenan rutas arbitrarias del usuario sin sanear.
- La CSP y la lista exacta de capacidades se definen en Fase 2 y se revisan en cada fase que añada acceso a archivos o red.
- No se incluye actualizador automático en el MVP.

## Datos y secretos

- No se guardan tokens, contraseñas ni claves en el repositorio ni en la base de datos.
- `.gitignore` excluye `.env`, bases de datos locales, recursos generados y estado local de Obsidian.
- Los proyectos de prueba no se commitean; las pruebas usan directorios temporales.

## Licencias y cadena de suministro

- El proyecto se publica bajo licencia MIT.
- Las dependencias deben ser open source, compatibles con MIT y sin telemetría por defecto.
- Cada dependencia nueva se justifica; se revisan las que tengan acceso a red, sistema de archivos o ejecución nativa.

## Preguntas abiertas

- CSP exacta y lista de capacidades de Tauri: se fijan en Fase 2.
- Comportamiento de enlaces externos en el editor: propuesta de abrirlos en el navegador del sistema, pendiente de confirmar.
- Política de límites de tamaño al importar recursos o proyectos: se define con la importación post-MVP.

## Relacionados

- [Stack](Stack.md)
- [Persistencia y autosave](Persistencia_y_autosave.md)
- [Contrato para agentes](../08_IA/Contrato_para_agentes.md)
