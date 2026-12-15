# Gen2Z-0 «Semilla»

Fecha: 2026-12-15.

Fase 4 del orden recomendado: primer corte vertical falsable de Gen2Z.

## Qué se ha construido

Paquete Python inicial `gen2z0/` como arnés de prototipo rápido. El núcleo serio podrá migrar a Rust cuando el circuito demuestre valor; los contratos y esquemas ya están separados del lenguaje.

Circuito implementado:

```text
metagramática de juguete
  → sustratos candidatos
  → filtro de colapso/esterilidad/trivialidad
  → frontera de Pareto
  → NovaTerra juguete
  → Atlas con marcadores
  → cápsula de extracción
  → experimento Laboratorio Somático
  → comparación E66 / placebo / sin E66
  → event log con hash encadenado
```

## Cómo ejecutar

```bash
python3 -m gen2z0 run --seed gen2z0-demo --candidates 500 --output gen2z0-report.json
python3 -m unittest discover -s tests -v
python3 tools/validate_schemas.py
```

## Resultado de la primera corrida

Semilla `gen2z0-demo`, 500 candidatos:

- Viables: 369.
- Fallos: 68 estériles, 39 colapsos, 24 triviales.
- Frontera de Pareto: 154.
- Sistemas solares NovaTerra juguete: 12.
- Marcadores Atlas: 54.
- Niveles: 28 nivel 1, 15 nivel 2, 4 nivel 3, 7 nivel 4.
- Extracción y experimento somático completados.
- Event log con hash encadenado generado.

Comparación E66 en esta corrida:

| Modo | Nichos | Complejidad media | Fértiles o mejor |
|---|---:|---:|---:|
| E66 | 10 | 0.662884 | 60/60 |
| Placebo | 12 | 0.544120 | 12/60 |
| Sin E66 | 14 | 0.737485 | 23/60 |

Lectura honesta: en el juguete, E66 selecciona fértiles mucho mejor que placebo y sin E66, pero explora menos nichos que ambos. Eso es una señal útil y también un aviso: puede estar sobreexplotando. La fase 5 debe calibrar exploración frente a explotación con semillas nuevas y ablación.

## Pruebas

- Determinismo de campaña con misma semilla.
- Clasificación correcta de los ocho casos de juguete.
- Cadena de hash del event log.
- Estructura de comparación E66/placebo/sin E66.
- Validación de esquemas y ejemplos.

## Límites

Esto no crea un universo real, no descubre vida y no valida la metagramática final. Demuestra que el circuito completo puede ejecutarse, medirse y falsarse a escala pequeña.

## Siguiente fase

Fase 5: calibración y ablación con semillas nuevas.

- Repetir campañas con semillas no usadas para ajustar.
- Ablación de primitivas y gramáticas.
- E66 lesionado y placebo.
- Antiestancamiento bajo/alto/intermitente/evolutivo.
- Falsos positivos y negativos en casos de juguete.
- Coste por hallazgo.
