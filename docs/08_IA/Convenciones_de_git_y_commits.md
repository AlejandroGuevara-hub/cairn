---
id: IA-006
tipo: nota
estado: vigente
alcance: agentes
fase: 0
actualizado: 2026-12-30
---

# Convenciones de Git y commits

## Repositorio

- **Remoto:** `https://github.com/AlejandroGuevara-hub/cairn`
- **Visibilidad:** pública.
- **Licencia:** MIT.
- **Rama principal:** `main`.
- **Flujo actual:** commits directos a `main`; cada cambio lógico se publica con `git push`.
- Cuando existan colaboradores externos se evaluará trabajar con ramas y pull requests; no es obligatorio en la etapa actual.

## Formato de commits

Se sigue **Conventional Commits 1.0** con la descripción en español:

```text
<tipo>(<ámbito>): <descripción>

<cuerpo opcional: qué cambia y por qué>

<footer opcional: BREAKING CHANGE, referencias>
```

- **Tipo:** obligatorio; ver tabla.
- **Ámbito:** opcional, entre paréntesis, en minúsculas.
- **Descripción:** en español, imperativa, en minúsculas, sin punto final; el encabezado completo debería caber en 72 caracteres.
- **Cuerpo:** separado por una línea en blanco; explica el qué y el porqué, no repite el diff. Puede citar IDs de notas (`DOM-002`, `ARQ-003`).
- **Breaking change:** se marca con `!` antes de los dos puntos o con el footer `BREAKING CHANGE: descripción`.
- Los mensajes se escriben en UTF-8 y en español; los identificadores de código pueden ir en inglés.

### Tipos permitidos

| Tipo | Uso |
|---|---|
| `feat` | Nueva funcionalidad visible o de dominio |
| `fix` | Corrección de un error |
| `docs` | Solo documentación o baúl |
| `style` | Formato, sin cambio de comportamiento |
| `refactor` | Reestructuración sin cambio de comportamiento |
| `perf` | Mejora de rendimiento |
| `test` | Pruebas |
| `build` | Sistema de build o dependencias |
| `ci` | Integración continua |
| `chore` | Tareas de mantenimiento, configuración o repositorio |
| `revert` | Reversión de un commit anterior |

### Ámbitos habituales

`baul`, `producto`, `identidad`, `experiencia`, `dominio`, `arquitectura`, `roadmap`, `adr`, `ia`, `calidad`, `canvas`, `proyectos`, `editor`, `autosave`, `theme`, `repo`.

### Ejemplos

```text
docs(dominio): define el modelo de capas
feat(canvas): agrega selección de nodos
fix(autosave): evita perder el último cambio al cerrar
test(dominio): cubre ciclos y múltiples padres en el grafo
refactor(proyectos): separa el repositorio de la interfaz
```

## Atomicidad y orden

- Un commit = un cambio lógico coherente. No mezclar documentación de un tema con código de otro, ni varias funciones sin relación.
- Un cambio de comportamiento incluye en el mismo bloque su prueba y su actualización documental; pueden ser commits separados si cada uno es autocontenido, pero deben publicarse juntos antes de cerrar la tarea.
- Los commits de configuración del repositorio van separados de las notas o del código.
- Si un commit rompe pruebas o tipos, no se publica.

## Publicación e historia

- Se hace `git push` a `origin/main` después de cada commit o bloque lógico verificado, para que el repositorio refleje el avance real.
- **No** se usa `git push --force` ni se reescribe historia ya publicada; un error se corrige con un commit nuevo.
- No se usa `--no-verify` ni se saltan hooks.
- No se commitean `node_modules/`, `target/`, bases de datos locales, binarios, `.env`, secretos ni estado local de Obsidian; `.gitignore` lo cubre.

## Tags de fase

Al cerrar cada fase se crea un tag anotado en el último commit publicado de la fase:

| Fase | Tag |
|---|---|
| 0 — Baúl | `fase-0-baul` |
| 1 — Identidad visual | `fase-1-identidad` |
| 2 — Esqueleto navegable | `fase-2-esqueleto` |
| 3 — MVP funcional | `fase-3-mvp` |

Ejemplo de creación (el mensaje se pasa desde un archivo UTF-8 para conservar las tildes):

```powershell
git tag -a fase-0-baul -F mensaje-tag.txt
git push origin fase-0-baul
```

Los tags de fase son hitos de desarrollo. Las versiones descargables futuras usarán versionado semántico (`v0.x.y`) y GitHub Releases.

## Estándar de GitHub

- `main` es la rama por defecto y debe permanecer estable.
- El repositorio mantiene README, LICENSE (MIT), descripción y temas.
- Los cambios se documentan con commits claros; el historial es la fuente de verdad de qué se hizo y cuándo.
- Las releases descargables, pull requests y protecciones de rama se incorporan cuando el proyecto lo necesite, no antes.

## Relacionados

- [Contrato para agentes](Contrato_para_agentes.md)
- [Definición de terminado](Definicion_de_terminado.md)
- [Roadmap](../06_Roadmap/Roadmap.md)
- [Empaquetado y distribución](../05_Arquitectura/Empaquetado_y_distribucion.md)
