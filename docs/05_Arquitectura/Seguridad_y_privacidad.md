---
id: ARQ-005
tipo: nota
estado: vigente
alcance: arquitectura
fase: 2
actualizado: 2027-01-01
---

# Seguridad y privacidad

## Principios

- **Local-first y sin cuentas:** los proyectos viven en el equipo del usuario. La app no requiere iniciar sesión ni conectarse a internet para funcionar.
- **Sin telemetría ni analítica:** no se envían métricas de uso, errores, identificadores ni contenido a ningún servidor.
- **Sin IA dentro del producto:** no hay claves de API, SDK de IA ni envío de datos a modelos.
- **Sin peticiones de red en el MVP:** no se cargan fuentes, imágenes, scripts ni recursos remotos. La interfaz y los recursos se empaquetan con la app.
- **Mínimo privilegio:** las capacidades de Tauri se limitan a las operaciones necesarias sobre el directorio de datos de la aplicación.

## Superficie de Tauri en Fase 2

- **Ventana principal:** `src-tauri/capabilities/default.json` concede `core:default`, `fs:default` y `fs:allow-appdata-write-recursive`. El almacén usa `tauri-plugin-fs` con `BaseDirectory.AppData` y rutas relativas a `projects/`.
- **SQLite:** los comandos propios de `src-tauri/src/db.rs` son la única puerta a la base. Validan el ID de proyecto como ULID y construyen siempre la ruta bajo `app_data_dir()/projects/<projectId>/project.sqlite`; no aceptan rutas arbitrarias desde la interfaz. Ver [ADR-0008](../07_ADRs/ADR-0008-puente-sqlite-rust-minimo.md).
- **SQL:** todas las consultas usan parámetros vinculados; los parámetros admitidos son escalares (texto, número o nulo). El esquema y las reglas de dominio permanecen en TypeScript.
- **Rust mínimo:** no hay lógica de producto en Rust; los comandos SQL se limitan a abrir/cerrar, ejecutar/consultar, transaccionar y copiar.
- **CSP de producción:**

  ```text
  default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline';
  img-src 'self' asset: http://asset.localhost data:; font-src 'self';
  connect-src ipc: http://ipc.localhost; object-src 'none'; frame-src 'none'; base-uri 'self'
  ```

  `devCsp` añade `http://localhost:5173` y `ws://localhost:5173` para el HMR de Vite en desarrollo, más `'unsafe-inline'`/`'unsafe-eval'` solo en ese entorno.
- **Recursos locales:** Nova Round y JetBrains Mono se sirven desde `src/assets/fonts/` con sus licencias OFL; no hay Google Fonts ni CDN en la app.
- **Depuración:** la configuración final no habilita puertos de depuración remota del WebView; cualquier verificación que los use se hace con una build temporal y se revierte antes de publicar.

## Markdown y contenido no confiable

- El Markdown se renderizará sin permitir HTML crudo ni scripts (Fase 3).
- No se incrustan iframes, objetos ni recursos remotos.
- En el MVP no se cargan imágenes externas desde Markdown; se evita una petición de red implícita. Ver [Editor Markdown](../03_Experiencia/Editor_Markdown.md).
- Los enlaces externos, si se abren, se delegan al navegador del sistema; no se abren dentro del WebView.
- Cuando exista importación de proyectos (post-MVP), el manifest y el contenido se validan antes de confiar en ellos.

## Datos y secretos

- No se guardan tokens, contraseñas ni claves en el repositorio ni en la base de datos.
- `.gitignore` excluye `.env`, bases de datos locales, recursos generados y estado local de Obsidian.
- Los proyectos de prueba no se commitean; las pruebas usan directorios temporales.
- Los datos de usuario de la app viven fuera del repositorio, en el directorio de datos de la aplicación.

## Licencias y cadena de suministro

- El proyecto se publica bajo licencia MIT.
- Las dependencias son open source y compatibles con MIT; no se añaden SDK de IA, analítica ni actualizadores automáticos.
- Nova Round y JetBrains Mono se distribuyen bajo SIL Open Font License 1.1; las licencias viajan en `src/assets/fonts/OFL-NovaRound.txt` y `OFL-JetBrainsMono.txt`.
- No se incluye `tauri-plugin-sql`; la verificación de la cadena de SQLite se documenta en [ADR-0008](../07_ADRs/ADR-0008-puente-sqlite-rust-minimo.md).

## Preguntas abiertas

- Comportamiento de enlaces externos en el editor: propuesta de abrirlos en el navegador del sistema, pendiente de confirmar en Fase 3.
- Política de límites de tamaño al importar recursos o proyectos: se define con la importación post-MVP.
- Revisión de permisos finos de `tauri-plugin-fs` al añadir exportación y recursos.

## Relacionados

- [Stack](Stack.md)
- [Persistencia y autosave](Persistencia_y_autosave.md)
- [Empaquetado y distribución](Empaquetado_y_distribucion.md)
- [Contrato para agentes](../08_IA/Contrato_para_agentes.md)
- [ADR-0008](../07_ADRs/ADR-0008-puente-sqlite-rust-minimo.md)
