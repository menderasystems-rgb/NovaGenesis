# Criterios de fertilidad, vida y pruebas

Este documento fija cómo Gen2Z marcará planetas fértiles, vida posible y vida real sin convertir una puntuación arbitraria en una declaración científica.

Los umbrales iniciales son configurables y deben calibrarse con casos de juguete, datos reales cuando apliquen y semillas nuevas.

## 1. Principio

Ningún marcador será una sola nota opaca.

Cada marcador tendrá:

- Nivel.
- Evidencia.
- Incertidumbre.
- Método de detección.
- Datos usados.
- Qué observación lo refutaría.
- Versión del criterio.

## 2. Niveles del Atlas

| Nivel | Nombre | Significado |
|---:|---|---|
| 0 | Sin datos | No hay evidencia suficiente |
| 1 | Estéril probable | Condiciones incompatibles o muy pobres |
| 2 | Fértil | Energía, materia y estabilidad suficientes |
| 3 | Química compleja | Redes químicas ricas o ciclos persistentes |
| 4 | Prebiótico | Compartimentos, catálisis o precursores de herencia |
| 5 | Replicadores | Copia con variación y selección |
| 6 | Ecosistema | Interacciones ecológicas persistentes |
| 7 | Vida compleja | Organismos diferenciados o equivalentes |
| 8 | Agentes/cultura | Conducta flexible, comunicación o transmisión cultural |
| 9 | Mentes candidatas | Memoria, modelos internos y preferencias estables |

Subir de nivel exige evidencia nueva, no solo más cómputo.

## 3. Indicadores de fertilidad planetaria

Indicadores iniciales, siempre con incertidumbre:

- Flujo de energía útil y gradientes persistentes.
- Disponibilidad de materia y diversidad química.
- Estabilidad orbital y climática.
- Presencia de medio líquido o equivalente funcional.
- Ciclos geoquímicos o equivalentes.
- Protección frente a destrucción frecuente.
- Tiempo disponible para evolución.
- Complejidad química alcanzable.
- Compartimentación posible.
- Capacidad de almacenar información.

En sustratos no terrestres, estos indicadores se traducirán a equivalentes funcionales. No se exigirá agua, carbono ni ADN como requisito universal.

## 4. Indicadores de vida

Señales candidatas:

- Replicación con herencia y variación.
- Metabolismo o mantenimiento activo frente a entropía.
- Frontera sistema/entorno regulada.
- Respuesta adaptativa a perturbaciones.
- Redes de interacción persistentes.
- Información hereditaria que afecta al desarrollo.
- Comunicación o coordinación no trivial.
- Anomalías químicas o informativas difíciles de explicar sin vida.

Una sola señal no basta para declarar vida. El marcador subirá por convergencia de evidencias independientes.

## 5. Puntuación y frontera de Pareto

Gen2Z no usará una única puntuación de fertilidad como verdad.

Usará vectores:

```yaml
fertility_vector:
  energy: 0.0
  matter: 0.0
  stability: 0.0
  chemistry: 0.0
  information: 0.0
  time: 0.0
  uncertainty: 0.0
```

La selección conservará fronteras de Pareto: candidatos buenos en dimensiones distintas, aunque no sean el máximo en una sola nota.

## 6. Calibración

Los criterios se calibrarán con:

- Casos de juguete con respuesta conocida.
- Planetas y lunas reales cuando la rama sea histórica.
- Mundos estériles generados a propósito.
- Mundos fértiles generados a propósito.
- Semillas nuevas no usadas para ajustar umbrales.
- Revisión adversaria por LLM o humanos con criterios distintos.

Si el criterio no separa fértil de estéril en juguete, no se usa para marcar universos serios.

## 7. Pruebas de E66 y antiestancamiento

Comparaciones obligatorias:

- E66 completo.
- E66 placebo.
- Sin E66.
- E66 lesionado aleatoriamente.
- Antiestancamiento apagado.
- Antiestancamiento bajo, alto, intermitente y evolutivo.

Métricas:

- Diversidad de nichos descubiertos.
- Tiempo hasta primer candidato fértil.
- Calidad de candidatos en frontera de Pareto.
- Repetición y estancamiento.
- Coste computacional por hallazgo.
- Robustez entre semillas.

E66 solo se conserva si mejora exploración o descubrimiento frente a placebo en condiciones repetibles.

## 8. Registro de predicciones

Toda afirmación importante entrará en registro:

```yaml
prediction:
  id: pred_...
  claim: "..."
  evidence: []
  uncertainty: {}
  created_at: "..."
  test: "..."
  status: open|supported|refuted|inconclusive
```

Esto separa descubrir de inventar: una idea generada no es descubrimiento hasta que predice algo comprobable y sobrevive al contraste.
