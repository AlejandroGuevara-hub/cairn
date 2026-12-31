---
id: ROAD-003
tipo: nota
estado: propuesto
alcance: roadmap
fase: 0
actualizado: 2026-12-30
---

# Post-MVP

> **Estado: propuesto.** Es una agenda ordenada, no un compromiso cerrado. El orden puede cambiar según el uso real del MVP. Cada bloque necesita su propia especificación y, si cambia la arquitectura, un ADR antes de implementarse.

## 1. Estabilización del MVP

- Corregir errores detectados en uso real.
- Ajustar rendimiento con las mediciones de [Presupuestos de rendimiento](../09_Calidad/Presupuestos_de_rendimiento.md).
- Pulir accesibilidad y atajos aprobados.

## 2. Capas en la interfaz

- Crear, renombrar, colorear y eliminar capas.
- Asignar y quitar nodos de capas.
- Cambiar entre “Ver todo”, modo atenuar y modo ocultar.
- Restaurar la cámara de cada capa.

Especificación de dominio: [Modelo de capas](../04_Dominio/Modelo_de_capas.md). Experiencia: [Capas de foco](../03_Experiencia/Capas_de_foco.md).

## 3. Edición más cómoda

- Deshacer y rehacer.
- Selección múltiple, copiar, pegar y duplicar nodos.
- Redimensionar nodos.
- Zoom de ajuste, minimapa y navegación rápida entre nodos.

## 4. Medios y recursos

- Imágenes, enlaces y archivos/PDF primero; audio y video después.
- Nodos de grupo visuales.
- Miniaturas, pósters y carga diferida.
- Reglas de recursos en [Medios y recursos](../04_Dominio/Medios_y_recursos.md).

## 5. Exportación e importación

- Exportar el proyecto como ZIP portable.
- Importar validando manifest, versión y rutas.
- Opcional: exportación legible en JSON o JSON Canvas, sin que sea el formato nativo.

## 6. Búsqueda

- Búsqueda full-text local con SQLite FTS5 sobre contenido de nodos.
- Paleta de comandos para abrir proyectos, volar a nodos y ejecutar acciones.

## 7. Tema claro y accesibilidad

- Tema claro completo a partir de los tokens.
- Revisión de contraste, foco, teclado y lectores de pantalla.

## 8. Distribución

- Instalador MSI/NSIS de Windows.
- Primer GitHub Release descargable y notas de versión.
- CI con lint, tipos, pruebas y build.
- Evaluación de firma de código.

## 9. Android

- Visor de consulta de proyectos.
- Comentarios en nodos seleccionados.
- Sincronización o transferencia de proyectos por definir.
- No se promete edición completa ni paridad con escritorio.

## 10. Colaboración opcional

- Evaluar sincronización, espacios compartidos y permisos.
- Decidir entre registro de operaciones, CRDT u otro modelo.
- Cualquier backend, cuenta o petición de red requiere especificación, ADR y aprobación explícita; hoy no existe.
- El trabajo local debe seguir funcionando sin conexión.

## Relacionados

- [Roadmap](Roadmap.md)
- [Alcance y no objetivos](../01_Producto/Alcance_y_no_objetivos.md)
- [ADR-0007](../07_ADRs/ADR-0007-colaboracion-futura-sin-crdt.md)
