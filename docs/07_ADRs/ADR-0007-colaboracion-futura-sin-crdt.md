---
id: ADR-0007
tipo: adr
estado: aceptado
fecha: 2026-12-30
fase: 0
---

# ADR-0007: Preparación mínima para colaboración futura sin CRDT en el MVP

## Contexto

Cairn será local-first y de un solo usuario en el MVP. El usuario prevé colaboración opcional más adelante, sin fecha ni modelo decidido. Construir sincronización, cuentas o CRDT ahora añadiría complejidad que no se necesita y que el usuario tendría que auditar. Ignorar por completo el futuro podría obligar a rehacer identificadores y modelo de datos.

## Decisión

Preparar solo lo mínimo:

- IDs **ULID** generados por el cliente, nunca autoincrementales como identidad.
- Mutaciones modeladas como **comandos serializables** y validadas en el dominio.
- Esquema versionado con migraciones.
- Fechas `createdAt` y `updatedAt` en entidades principales.
- No hay CRDT, servidor, cuentas, permisos, sincronización ni red en el MVP.
- Cuando la colaboración se aborde, se evaluarán las alternativas (registro de operaciones, CRDT, sincronización de archivos) y se creará un ADR nuevo.

## Alternativas consideradas

| Alternativa | Motivo de descarte |
|---|---|
| **CRDT y backend desde el inicio** | Complejidad, dependencias y superficie de ataque innecesarias para un MVP local-first de un usuario |
| **No preparar nada** | Mayor riesgo de rehacer identidad y comandos si la colaboración se vuelve prioritaria |
| **Sincronización por archivos propietaria** | Insuficiente frente a ediciones concurrentes; se evaluará más adelante |

## Consecuencias

**Positivas**

- El MVP se mantiene simple, sin red ni servicios.
- El modelo no arrastra identidades autoincrementales ni reglas atadas a un solo proceso.
- Si la colaboración se pospone o se descarta, el costo fue bajo.

**Negativas y riesgos**

- Cuando llegue la colaboración hará falta diseño adicional (resolución de conflictos, identidad de autor, sincronización incremental).
- Los comandos deben mantenerse disciplinados y documentados; no toda la lógica puede quedar enterrada en componentes de UI.
- Sin historial de operaciones persistido en el MVP, no hay fusión automática de cambios.

## Relacionados

- [Modelo de dominio](../04_Dominio/Modelo_de_dominio.md)
- [Proyecto y portabilidad](../04_Dominio/Proyecto_y_portabilidad.md)
- [Post-MVP](../06_Roadmap/Post_MVP.md)
- [Persistencia y autosave](../05_Arquitectura/Persistencia_y_autosave.md)
