# Arquitectura

## Vista general

```mermaid
flowchart TD
    M[Metagramática mínima] --> NG[NovaGenesis]
    NG --> NT[NovaTerra]
    NG --> AU[Archivo de universos]
    NT --> AS[Archivo de sistemas solares]
    AU --> UP[Universo primario]
    AS --> SP[Sistema solar primario]
    UP --> V[Vida y mentes emergentes]
    SP --> V
    AU --> LS[Laboratorio Somático]
    AS --> LS
    LS --> D[Ramas derivadas]
    EI[E66 investigador] --> NG
    EI --> NT
    EI --> LS
    EK[E66 interno] --> V
    LLM[Equipo de LLM investigadores] --> NG
    LLM --> NT
    LLM --> LS
    LLM -. telemetría pasiva .-> UP
    LLM -. telemetría pasiva .-> SP
```

## Capas

### Capa 0: metagramática mínima

Define cómo representar candidatos sin imponer todavía una física concreta:

- Estado.
- Cambio.
- Interacción.
- Conservación o transformación.
- Aleatoriedad.
- Escala.
- Observables.
- Coste computacional.

Es la capa más peligrosa para el autoengaño: una gramática demasiado rica puede esconder nuestras respuestas dentro de las preguntas.

### Capa 1: NovaGenesis

Genera y evalúa sustratos y universos candidatos. Mantiene genealogía, archivo de nichos y registro de predicciones.

### Capa 2: NovaTerra

Genera y evalúa sistemas solares. Puede trabajar con nuestra física, con física candidata de NovaGenesis o con ambas para comparar.

### Capa 3: mundos primarios

Universos o sistemas solares lanzados como continuos e intocables. Solo emiten telemetría pasiva y representaciones.

### Capa 4: vida interna

Autómatas locales, herencia, variación, ecología, cultura y posibles mentes. No reciben conocimiento externo.

### Capa 5: Laboratorio Somático

Clona ramas derivadas y experimenta por secciones científicas. Toda intervención queda registrada.

### Capa 6: E66

Dos poblaciones separadas:

- Investigadora: atención, curiosidad, riesgo, memoria y exploración.
- Interna: regulación heredada de organismos.

### Capa 7: LLM investigadores

Equipo externo de análisis, crítica, verificación, archivo y diseño experimental. No controla habitantes ni universos primarios.

### Capa 8: observatorio

Interfaz para navegar representaciones, genealogías, ramas, experimentos y hallazgos. Observar un primario no debe equivaler a tocarlo; interactuar con un derivado sí es una intervención.

## Flujo de trabajo autónomo

1. E66 investigador propone regiones del espacio de búsqueda.
2. NovaGenesis o NovaTerra genera candidatos.
3. Filtros baratos eliminan colapsos y esterilidad evidente.
4. Simulaciones de mayor fidelidad evalúan supervivientes.
5. El archivo conserva nichos diversos, no solo ganadores.
6. Los LLM critican, buscan analogías y formulan predicciones.
7. El Laboratorio Somático experimenta sobre derivados.
8. Los resultados actualizan E66, los modelos sustitutos y la siguiente campaña.
9. Un candidato excepcional puede lanzarse como primario continuo.

## Datos que deben guardarse siempre

- Genoma de origen y supuestos.
- Semillas y fuentes de aleatoriedad.
- Genealogía de universos, ramas y organismos.
- Parámetros e intensidad del antiestancamiento.
- Intervenciones y nivel de contaminación.
- Resultados negativos.
- Predicciones y su estado: pendiente, apoyada, refutada o no comprobable.
- Coste computacional y energético.
- Nivel de evidencia de cada hallazgo.

## Decisiones abiertas

- Representación formal de sustratos.
- Lenguaje de reglas y verificación matemática.
- Criterios cuantitativos de fertilidad.
- Semántica exacta de tiempo interno y externo.
- Persistencia y tolerancia a fallos de un primario.
- Reparto de cómputo entre búsqueda, mundos vivos y laboratorio.
- Interfaz de observación sin contaminación.
