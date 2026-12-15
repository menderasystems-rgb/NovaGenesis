# Contratos y esquemas P0 de Gen2Z

Fecha: 2026-12-15.

Fase 2 del orden recomendado: cerrar contratos y esquemas antes de construir Gen2Z-0.

Este documento es el borrador ejecutable para que Sr. Mendrek detalle especificaciones, conceptos o funciones por fase hasta cerrar los seis puntos.

## Orden de fases

1. Consistencia documental.
2. Contratos y esquemas P0.
3. Casos de juguete con respuesta conocida.
4. Gen2Z-0 «Semilla» como corte vertical falsable.
5. Calibración y ablación con semillas nuevas.
6. Puerta de escala.

## Fase 1: consistencia documental

Estado: iniciada y aplicada en README, arquitectura y auditoría de huecos.

Regla: ningún documento antiguo puede contradecir decisiones cerradas en documentos 10–15 sin marcar la corrección con fecha.

## Fase 2: contratos y esquemas P0

### Esquemas creados

En `schemas/`:

- `substrate.schema.json`
- `origin-genome.schema.json`
- `solar-genome.schema.json`
- `marker.schema.json`
- `extraction-capsule.schema.json`
- `experiment.schema.json`
- `prediction.schema.json`
- `intervention.schema.json`
- `event.schema.json`
- `adapter-contract.schema.json`

Ejemplo inicial en `examples/marker.example.json`.

### Identidad y versionado

- IDs con prefijo de tipo: `sub_`, `body_`, `marker_`, `capsule_`, `exp_`, `pred_`, `event_`.
- `schema_version` semántico por documento.
- Cambios incompatibles suben versión mayor.
- Migraciones deben conservar genealogía y no reescribir historia.

### Registro de eventos

Event log append-only:

- Cada decisión automática genera evento.
- Cada intervención genera evento.
- Cada fracaso genera evento.
- Cada evento enlaza con hash del anterior.
- Nada se borra; se corrige con evento nuevo.

### Taxonomía de fallos

Fallos mínimos:

- `collapse`: el mundo colapsa o pierde estructura.
- `sterile`: no hay fertilidad suficiente.
- `trivial`: estructura demasiado simple o conocida.
- `numeric_instability`: error numérico o divergencia.
- `cost_explosion`: coste fuera de presupuesto.
- `contamination`: intervención o conocimiento externo no declarado.
- `engine_error`: fallo de motor externo.
- `schema_error`: datos inválidos contra contrato.
- `ethics_gate`: parada por precaución ética.
- `science_gate`: afirmación sin evidencia suficiente.

### Contrato de adaptadores

Todo motor externo debe declarar:

- Nombre, versión y licencia.
- Entradas, salidas y unidades.
- Modelo temporal y paso de integración.
- Soporte de semillas.
- Timeout y modelo de errores.
- Procedencia y límites de validez.

Sin contrato completo, el motor no entra en Gen2Z.

### Presupuesto por defecto Gen2Z-0

Valores iniciales a detallar:

- CPU: una máquina modesta.
- Memoria: límite por experimento registrado.
- Tiempo: timeout por candidato y por campaña.
- Almacenamiento: genealogía y fracasos siempre; estados grandes solo si aportan evidencia.
- Energía: estimación registrada aunque sea aproximada.

### Sandbox y puertas

- Código o reglas generadas por LLM se ejecutan en sandbox sin red ni acceso a primarios.
- Mentes candidatas activan precaución ética creciente.
- Afirmaciones públicas exigen predicción registrada y contraste.
- Ningún resultado se presenta como descubrimiento solo por ser generado.

## Detalle pendiente de Sr. Mendrek en esta fase

Para cerrar la fase 2, Sr. Mendrek puede detallar:

- Formato exacto de IDs.
- Qué campos son obligatorios u opcionales.
- Nivel de strictness de esquemas.
- Dónde vive el event log.
- Timeouts y presupuestos iniciales.
- Qué fallos deben parar campaña y cuáles solo se registran.
- Qué adaptadores entran primero.
- Qué puertas éticas/científicas son duras y cuáles avisan.

Hasta que eso se detalle, estos contratos son borrador ejecutable, no dogma.


## Cierre recomendado y esteroidado de la fase 2

Sr. Mendrek delega el detalle: se aplica lo más recomendable y esteroidado posible.

Decisiones cerradas por defecto:

- **IDs:** prefijo de tipo + identificador estable legible; nunca reutilizar IDs.
- **Esquemas:** estrictos, `additionalProperties: false`, versión semántica y validación automática.
- **Event log:** JSONL append-only en Gen2Z-0; PostgreSQL cuando escale. Hash encadenado obligatorio.
- **Presupuesto inicial:** timeout por candidato, timeout por campaña, límite de memoria por experimento y registro de coste siempre.
- **Fallos que paran campaña:** contaminación no declarada, error de esquema masivo, explosión de coste, puerta ética y puerta científica.
- **Fallos que se registran y continúan:** colapso, esterilidad, trivialidad, inestabilidad numérica aislada y error de motor externo recuperable.
- **Adaptadores primeros:** REBOUND externo, Basilisk/Orekit tras API, climlab, Mesa y OpenSpace como referencia/visualizador.
- **Puertas duras:** no tocar primario, no copiar código propietario, no afirmar descubrimiento sin predicción contrastada, no ejecutar código generado fuera de sandbox.
- **Validación:** `tools/validate_schemas.py` debe pasar antes de aceptar ejemplos o fixtures nuevos.

Con esto la fase 2 queda cerrada para Gen2Z-0. Cambios futuros entran por versión nueva de esquema, no reescribiendo historia.
