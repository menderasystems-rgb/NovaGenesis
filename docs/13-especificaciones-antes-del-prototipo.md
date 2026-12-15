# Especificaciones cerradas antes del prototipo

Fecha de cierre inicial: 2026-12-15.

Este documento cierra las decisiones mínimas para construir el primer prototipo de Gen2Z sin improvisar la arquitectura sobre la marcha.

No cierra la ciencia. Cierra el contrato de ingeniería.

## 1. Primer prototipo: Gen2Z-0 «Semilla»

El primer prototipo no intentará crear un universo completo ni vida inteligente. Debe demostrar el circuito entero a escala de juguete:

```text
metagramática
  → sustratos candidatos
  → embudo de fertilidad
  → sistema solar de juguete en NovaTerra
  → Atlas vivo con marcadores
  → cápsula de extracción
  → experimento derivado en Laboratorio Somático
  → comparación E66 real / placebo / sin E66
```

### Alcance incluido

- Generar sustratos de juguete desde varias gramáticas competidoras.
- Filtrar colapso, esterilidad y trivialidad.
- Generar sistemas solares simplificados por semillas y capas.
- Calcular indicadores de fertilidad planetaria con incertidumbre.
- Marcar resultados en un Atlas mínimo.
- Extraer un planeta o sistema como derivado con cápsula de contexto.
- Ejecutar un experimento derivado repetible.
- Comparar E66, E66 placebo y ausencia de E66.
- Registrar genealogía, semillas, parámetros, costes y fracasos.

### Alcance excluido

- Universo primario continuo real.
- Vida compleja o mentes internas.
- Motores pesados tipo CESM o ASPECT en el circuito inicial.
- Interfaz 3D completa.
- Afirmaciones científicas sobre nuestro universo.
- Integración de código propietario de juegos.

### Criterio de éxito

Gen2Z-0 tendrá éxito si, con semillas nuevas no usadas para ajustar el sistema:

1. Genera sustratos distinguibles y no triviales.
2. Descarta la mayoría de candidatos estériles sin descartar todos los fértiles de juguete.
3. Produce sistemas solares con planetas marcados por fertilidad e incertidumbre.
4. Extrae un derivado y repite el experimento con la misma semilla obteniendo el mismo resultado determinista.
5. Demuestra si E66 mejora exploración frente a placebo y ausencia de E66, o demuestra que no mejora.
6. Deja trazabilidad completa de cada decisión automática.

### Criterio de fracaso útil

Fracasará de forma útil si solo reproduce autómatas conocidos, si la fertilidad es una puntuación arbitraria sin poder predictivo en el juguete, o si E66 no supera al placebo. En ese caso se cambia la metagramática o E66 antes de escalar.

## 2. Representación formal de la metagramática

Un sustrato candidato será un **programa-grafo tipado**.

```yaml
substrate:
  id: sub_...
  grammar_id: gram_...
  seed: "..."
  primitives: []
  state_schema: {}
  relations: []
  transformations: []
  constraints: []
  variation: {}
  scales: []
  boundaries: []
  observables: []
  costs: {}
  assumptions: []
  description_length: 0
  genealogy: []
```

### Tipos básicos

- `State`: configuración persistente.
- `Relation`: conexión o influencia entre estados.
- `Transform`: regla de cambio componible.
- `Constraint`: prohibición, conservación o simetría.
- `Variation`: ruido, mutación o elección entre futuros.
- `Scale`: agrupación que se comporta como unidad.
- `Boundary`: separación sistema/entorno o rama/rama.
- `Observable`: proyección medible sin confundirla con la realidad interna.
- `Cost`: consumo de energía, información, memoria o cómputo.

### Operadores cerrados para Gen2Z-0

- `compose`: componer transformaciones.
- `couple`: acoplar sistemas.
- `split`: dividir entidades.
- `merge`: fusionar entidades.
- `duplicate_vary`: duplicar módulo con variación.
- `threshold`: activar por umbral.
- `delay`: retardar efectos.
- `feedback`: retroalimentación positiva o negativa.
- `propagate`: propagar por relaciones.
- `aggregate`: subir de escala.
- `symmetry_break`: romper simetría.
- `replace_family`: sustituir regla por familia de reglas.

Cada operador tendrá coste de descripción, entradas, salidas, invariantes y pruebas.

## 3. Formato de genomas

### Genoma de origen

Codifica el sustrato candidato:

```yaml
origin_genome:
  grammar: {}
  primitives: []
  parameters: {}
  operators: []
  priors: {}
  mutation_rates: {}
  assumption_budget: {}
  seed_stream: "..."
```

Debe admitir mutación pequeña, cruce, duplicación, poda y genealogía.

### Genoma de sistema solar

Codifica NovaTerra:

```yaml
solar_genome:
  substrate_ref: sub_...
  star: {}
  disk: {}
  bodies: []
  orbits: []
  atmospheres: []
  geology: []
  climate: []
  chemistry: []
  ecology: []
  seed_stream: "..."
```

### Genoma hereditario

Si aparece vida, la herencia se representará como grafo/programa de desarrollo:

```yaml
hereditary_structure:
  substrate_type: unknown
  nodes: []
  edges: []
  expression_rules: []
  mutation_operators: []
  recombination: {}
  repair: {}
  context_dependencies: []
```

ADN solo será un tipo posible, no el formato obligatorio.

## 4. Semillas y aleatoriedad

- Algoritmo de derivación: HMAC/BLAKE3 con contexto por capa.
- Cada capa tendrá flujo aleatorio independiente.
- Toda decisión aleatoria importante registrará semilla, flujo, contador y distribución.
- En derivados, misma semilla y misma versión deben reproducir el mismo resultado.
- En primarios, la semilla forma parte de la identidad y no se usa para rebobinar.

Jerarquía cerrada:

```text
master → grammar → substrate → universe → structure → solar_system
→ body → region → organism/event
```

## 5. Tiempo e intervención

Gen2Z distinguirá cuatro tiempos:

- **Tiempo interno:** el que vive el mundo.
- **Tiempo propio local:** si el sustrato produce diferencias locales.
- **Tiempo externo:** reloj de nuestro laboratorio.
- **Tiempo de cálculo:** coste computacional para avanzar.

Operadores de intervención en derivados:

- `pause`
- `resume`
- `accelerate`
- `rewind_branch`
- `observe`
- `inject`
- `extract`

Cada operador registrará información inyectada, coste, entropía añadida y contaminación. En un primario, estos operadores están prohibidos salvo observación pasiva definida antes del lanzamiento.

## 6. Continuidad y muerte de un primario

Antes de lanzar un primario debe existir protocolo escrito de:

- Energía y respaldo.
- Hardware y migración.
- Telemetría y latidos de continuidad.
- Observadores sombra.
- Fallos ensayados en derivados.
- Qué hueco temporal rompe la identidad.
- Si restaurar copia crea derivado o continúa primario.
- Cuándo se declara muerte del mundo.
- Qué se conserva tras la muerte: parámetros, genealogía, telemetría y predicciones.

Regla cerrada: **ningún primario se lanza sin protocolo de continuidad aprobado antes**.

## 7. Motores externos aprobados para empezar

Aprobados como adaptadores iniciales, no como núcleo:

1. REBOUND: órbitas y colisiones, proceso externo por GPL-3.0.
2. Basilisk u Orekit: dinámica espacial permisiva; se elegirá uno tras prueba de API.
3. climlab: clima por procesos en prototipos.
4. Mesa: agentes y ecología inicial.
5. OpenSpace: referencia o visualizador externo del Atlas.

Diferidos:

- ASPECT: geodinámica pesada posterior.
- CESM/E3SM: sistema Tierra pesado posterior.
- Celestia: referencia o proceso separado por GPL.
- Universe Sandbox: solo referencia de interacción.

Ningún motor externo se convierte en dependencia sin fijar versión, licencia, API, formato de datos y prueba de reproducibilidad.

## 8. Hardware y presupuesto inicial

Gen2Z-0 debe funcionar en hardware modesto y escalar después.

Niveles cerrados:

- **Nivel 0:** una máquina de desarrollo, CPU, sin GPU obligatoria.
- **Nivel 1:** servidor doméstico o Nora-Serv, trabajos en segundo plano y almacenamiento persistente.
- **Nivel 2:** GPU local o nube para búsqueda masiva y visualización.
- **Nivel 3:** clúster o HPC para campañas serias.

Cada experimento registrará CPU, memoria, tiempo, energía estimada y coste. Escalar sin medir coste queda prohibido.

## 9. Modelo de datos del Atlas y extracción

Entidades mínimas:

- `Grammar`
- `Substrate`
- `Universe`
- `Structure`
- `SolarSystem`
- `Body`
- `Region`
- `Organism`
- `HereditaryStructure`
- `Marker`
- `Experiment`
- `ExtractionCapsule`
- `Prediction`
- `Intervention`

Cada entidad tendrá:

```yaml
id: "..."
type: "..."
parent_id: "..."
seed_stream: "..."
state_ref: "..."
genealogy: []
uncertainty: {}
evidence_level: unknown|inferred|observed|simulated|confirmed|refuted
created_by: {}
version: "..."
```

El Atlas guardará geometría o topología, escala, capas, marcadores, incertidumbre y enlaces de extracción. La cápsula de contexto guardará estado, leyes, historia, dependencias, semillas, escala, pérdidas por traducción y contaminación.

## 10. Pruebas obligatorias

Antes de escalar Gen2Z-0:

- Ablación de primitivas.
- Placebo de E66.
- Lesiones aleatorias.
- Réplica con semillas nuevas.
- Comparación entre gramáticas competidoras.
- Prueba de determinismo en derivados.
- Prueba de extracción y reimportación.
- Prueba de marcador de fertilidad contra casos de juguete conocidos.
- Auditoría de licencias de motores usados.
- Registro de fracasos sin borrarlos.

## 11. Decisiones cerradas y abiertas

### Cerradas

- Programa completo: Gen2Z.
- Módulos: NovaGenesis, NovaTerra, Laboratorio Somático.
- E66 se mantiene por ahora.
- Atlas vivo con detección de fertilidad/vida.
- Extracción con cápsula de contexto.
- Procedural por semillas jerárquicas y capas.
- Lenguajes principales: Rust, Python, TypeScript/WebGPU; Julia opcional; motores externos por adaptadores.
- No copiar código propietario de juegos.
- No prototipo grande antes de Gen2Z-0 falsable.

### Abiertas, pero acotadas

- Basilisk frente a Orekit tras prueba de API.
- Representación espacial exacta del Atlas según sustrato.
- Umbrales numéricos finales de fertilidad y vida tras calibración.
- Hardware concreto de primera campaña.
- Qué gramática competidora gana en Gen2Z-0.

Estas abiertas no bloquean el prototipo porque tienen prueba asignada para cerrarse con datos.
