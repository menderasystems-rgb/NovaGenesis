# Programa visual completo Gen2Z

Fecha: 2026-12-15.

Orden de Sr. Mendrek: construir el programa completo visual y científico, con todos sus apartados, Laboratorio Somático completo, NovaGenesis y NovaTerra en seedmap semi-3D con relieve, Laboratorio Somático con apariencia tipo WorldBox, cerrar lo que quede a medias, programar en los lenguajes especificados, aprobar y esteroidar el plan Gen2Z-1 en orden.

## Qué se construye ahora

App visual en `app/`:

- **NovaGenesis:** seedmap semi-3D con relieve, campos, candidatos, fertilidad y marcadores.
- **NovaTerra:** sistema solar procedural con estrella, órbitas, planetas, mini-relieves planetarios y estadísticas.
- **Laboratorio Somático:** sandbox científico estilo WorldBox con pinceles de vida, agua, energía, roca, fuego, hielo y borrado; simulación por ticks e intervenciones registradas en pantalla.
- **Atlas vivo:** marcadores nivel 0–9 con evidencia, incertidumbre y refutación.
- **E66 y ciencia:** comparación E66 crudo, placebo, sin E66 y lesionado; base científica, coste y puerta vigente.

Controles globales: semilla, candidatos, antiestancamiento, generar universo y extraer mejor planeta al Laboratorio Somático.

## Lenguajes y piezas

- **TypeScript/JavaScript + Canvas/WebGPU futuro:** app visual actual en JavaScript sin dependencias para que funcione ya; migración a TypeScript/WebGPU cuando el Atlas crezca.
- **Python:** núcleo Gen2Z-0, calibración, adaptadores, ciencia y LLM.
- **Rust:** `rust/gen2z-core` con interfaz inicial de semillas y puntuación; núcleo de rendimiento futuro.
- **Julia:** `julia/Gen2ZModels.jl` para modelos numéricos opcionales.
- **C/C++/Fortran:** solo dentro de motores científicos externos por adaptadores.
- **Adaptadores:** `adapters/rebound/` fija REBOUND externo aislado por GPL-3.0 y contrato común.

## Plan Gen2Z-1 aprobado y esteroidado

Orden de ejecución:

1. Medición endurecida: 100 semillas de prueba, casos tramposos, métricas fijadas antes de correr.
2. Primer adaptador real NovaTerra: REBOUND externo; Basilisk/Orekit como sustitutos por contrato.
3. Atlas mínimo navegable conectado a la app visual.
4. E66 formal con impulsos medibles contra placebo/lesionado/sin E66.
5. Base científica estructurada con procedencia y predicciones.
6. Coste y energía por campaña con parada dura.

Esteroides añadidos por la orden visual:

- Seedmap semi-3D con relieve para NovaGenesis y NovaTerra.
- Sandbox WorldBox para Laboratorio Somático.
- Extracción visual del mejor planeta a rama derivada.
- Marcadores Atlas con evidencia e incertidumbre visibles.
- Comparación E66 visual en la misma app.
- Puerta NO-GO visible en la interfaz para no vender humo.

## Cómo abrir

```bash
python3 -m http.server 8765 --directory app
```

Luego abrir `http://localhost:8765`.

## Límites honestos

La app visual es funcional como prototipo científico de juguete. Todavía no integra REBOUND real, no lanza primario continuo, no demuestra vida emergente seria y no afirma descubrimientos. Es la base visual completa para pulir por pasos hasta que Gen2Z funcione medianamente bien y luego mejor.
