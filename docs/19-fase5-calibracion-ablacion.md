# Fase 5: calibración y ablación

Fecha: 2026-12-15.

## Qué se implementó

Comando nuevo:

```bash
python3 -m gen2z0 calibrate --seed-prefix calibration --seeds 20 --candidates 300 --output gen2z0-calibration.json
```

La calibración compara:

- E66, placebo, sin E66 y E66 lesionado.
- Antiestancamiento apagado, bajo, alto, intermitente y evolutivo.
- Ablación de gramáticas competidoras.
- Ablación de primitivas del vector de fertilidad.
- Nichos, complejidad media, fértiles seleccionados y coste por fértil.

## Resultado principal

20 semillas nuevas, 300 candidatos por semilla:

- Viables medios: 223.85.
- Fértiles o mejor medios: 50.75.

| Modo | Nichos | Complejidad | Fértiles seleccionados | Coste/fértil |
|---|---:|---:|---:|---:|
| E66 | 13.30 | 0.630808 | 50.75 | 1.19898 |
| Placebo | 12.60 | 0.550570 | 14.35 | 4.29306 |
| Sin E66 | 13.50 | 0.700327 | 20.45 | 2.97871 |
| E66 lesionado | 13.65 | 0.617767 | 50.60 | 1.20158 |
| Anti apagado | 13.50 | 0.631214 | 50.75 | 1.19898 |
| Anti bajo | 13.70 | 0.631108 | 50.75 | 1.19898 |
| Anti alto | 13.85 | 0.630564 | 50.75 | 1.19898 |
| Anti intermitente | 13.65 | 0.631195 | 50.75 | 1.19898 |
| Anti evolutivo | 13.85 | 0.630609 | 50.75 | 1.19898 |

## Lectura honesta

E66 captura prácticamente todos los fértiles medios y supera claramente a placebo y sin E66 en selección fértil. Pero E66 lesionado casi iguala a E66: la señal de nivel domina demasiado en el juguete. Todavía no está probado que E66 aporte algo más allá de usar el clasificador de fertilidad.

El antiestancamiento alto/evolutivo aumenta nichos de 13.50 a 13.85 sin perder fértiles en esta escala. Es una mejora pequeña, no una victoria definitiva.

## Ablación de gramáticas

Quitar cada gramática reduce fértiles medios desde 50.75 hasta:

- Sin graph_rewrite: 42.15.
- Sin field_equation: 39.50.
- Sin automaton_network: 43.80.
- Sin particle_interaction: 37.25.
- Sin hybrid_mutated: 40.30.

En el juguete, particle_interaction aporta más fértiles; field_equation aporta más viables. Ninguna gramática sobra todavía.

## Ablación de primitivas

Poner a cero cada dimensión:

- Energía, materia y química: se pierden los 50.75 fértiles medios.
- Estabilidad y tiempo: se pierden 31.25.
- Información: impacto 0 en el clasificador actual.

Aviso importante: información no está afectando al nivel en Gen2Z-0. Antes de escalar hay que conectar información con replicación, herencia, memoria y detección de vida, o admitir que en esta capa no decide.

## Puerta hacia fase 6

No escalar todavía a primario ni motores pesados. La fase 6 debe decidir con estos datos:

1. Corregir el peso de información.
2. Hacer E66 menos dependiente del nivel ya clasificado.
3. Mantener antiestancamiento evolutivo/alto como candidato.
4. Conservar gramáticas competidoras.
5. Repetir con más semillas y casos tramposos antes de cualquier escala seria.
