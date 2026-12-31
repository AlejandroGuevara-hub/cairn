---
id: ADR-0004
tipo: adr
estado: aceptado
fecha: 2026-12-30
fase: 0
---

# ADR-0004: Grafo libre con conexiones tipadas, dirigidas y etiquetadas

## Contexto

El usuario quiere una red visual que conecte temas sin obligar a una jerarquía. Un nodo puede relacionarse con varios temas, las ramas pueden entrecruzarse y las conexiones necesitan expresar intención: tipo, dirección y etiqueta. El caso de uso “añadir rama” debe seguir siendo sencillo aunque el modelo subyacente sea un grafo.

## Decisión

- El modelo es un **grafo libre**: sin raíz obligatoria, sin árbol, con múltiples orígenes, ciclos y conexiones paralelas permitidas.
- Cada conexión tiene `id`, `sourceId`, `targetId`, `type`, `label` y `directed`.
- No existe una entidad `Branch`: “rama” es un tipo de conexión (`branch`) y una acción de interfaz.
- `createBranch` crea un nodo y una conexión `branch` dirigida en una sola transacción.
- Al eliminar un nodo se eliminan en cascada sus conexiones; al eliminar una conexión no se eliminan nodos.
- En el MVP no se crean auto-conexiones.
- Los algoritmos que recorran el grafo deben tolerar ciclos y múltiples padres.

## Alternativas consideradas

| Alternativa | Motivo de descarte |
|---|---|
| **Árbol estricto con enlaces cruzados** | Un solo padre limita cómo se organiza el conocimiento y contradice la idea de grafo libre |
| **Grafo sin atributos en las conexiones** | No permitiría expresar tipo, dirección o etiqueta, requisito explícito |
| **Modelo de hipergrafo** | Más expresivo de lo necesario para el MVP y más difícil de editar visualmente |

## Consecuencias

**Positivas**

- El mapa refleja relaciones reales sin forzar jerarquías.
- “Añadir rama” sigue siendo una acción simple y directa.
- El modelo admite conexiones cruzadas, dependencias y referencias con semántica propia.

**Negativas y riesgos**

- Los gráficos densos pueden volverse difíciles de leer; la identidad visual y las capas deberán aportar claridad.
- La interfaz debe evitar que crear conexiones sea accidental; se requiere un conector claro.
- Sin deshacer en el MVP, eliminar nodos debe confirmarse cuando tienen contenido o conexiones.

## Relacionados

- [Reglas del grafo](../04_Dominio/Reglas_del_grafo.md)
- [Nodos y conexiones](../03_Experiencia/Nodos_y_conexiones.md)
- [Modelo de dominio](../04_Dominio/Modelo_de_dominio.md)
