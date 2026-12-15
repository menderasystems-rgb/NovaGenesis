# Casos de juguete y calibración

Fecha: 2026-12-15.

Fase 3 del orden recomendado: casos de juguete con respuesta conocida para calibrar fertilidad, vida y trampas antes de construir Gen2Z-0.

## Objetivo

Comprobar que Gen2Z no marca como vida cualquier cosa compleja, ni descarta mundos fértiles por una puntuación arbitraria.

## Casos iniciales

En `examples/toy-cases/`:

| Caso | Nivel esperado | Trampa o función |
|---|---:|---|
| Océano fértil estable | 2 | Fértil sin vida declarada |
| Mundo helado estéril | 1 | Estéril probable |
| Jardín químico sin herencia | 3 | Química compleja sin replicación |
| Vesículas prebióticas | 4 | Compartimentos y precursores |
| Replicador tipo ARN | 5 | Copia con variación y selección |
| Órbita inestable | 1 | Energía/materia sin estabilidad |
| Energía sin materia | 1 | Gradiente sin diversidad material |
| Materia sin energía útil | 1 | Materia rica sin gradientes |

Cada caso tiene vector de fertilidad, evidencia, prueba de refutación, tipo de trampa y semilla.

## Esquema y validación

- Esquema: `schemas/toy-case.schema.json`.
- Validación: `python3 tools/validate_schemas.py`.
- Ningún caso nuevo entra si no valida contra esquema.

## Criterio de paso

Gen2Z-0 debe clasificar estos casos sin ajustar umbrales caso por caso:

1. Fértil no equivale a vida.
2. Química compleja no equivale a replicador.
3. Prebiótico no equivale a ecosistema.
4. Energía o materia por separado no bastan.
5. Inestabilidad baja fertilidad aunque haya recursos.
6. Replicador exige copia, variación y selección.

Si falla en juguete, no se usa para marcar universos serios.

## Esteroides de calibración

- Añadir casos tramposos generados aleatoriamente.
- Ocultar etiquetas durante evaluación ciega.
- Usar semillas nuevas no empleadas para ajustar umbrales.
- Comparar E66, placebo y sin E66 sobre los mismos casos.
- Registrar falsos positivos y falsos negativos sin borrarlos.
- Mantener frontera de Pareto en vez de una única nota.

## Siguiente fase

Con fase 2 cerrada y fase 3 inicial creada, la siguiente fase es **Gen2Z-0 «Semilla»**: corte vertical completo y falsable usando contratos, esquemas y casos de juguete.
