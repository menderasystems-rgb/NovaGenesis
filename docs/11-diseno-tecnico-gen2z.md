# Diseño técnico de Gen2Z

Gen2Z es el programa completo. Alberga NovaGenesis, NovaTerra y el Laboratorio Somático, con E66 evolutivo y múltiples LLM investigadores de fondo.

Este documento responde antes de construir ningún prototipo:

- Cómo funcionará el programa.
- En qué lenguajes.
- Con qué sistemas principales.
- Qué patrones se toman de juegos y simuladores existentes.
- Qué decisiones siguen abiertas.

## 1. Respuesta corta

Gen2Z será un sistema políglota y modular:

- **Rust** para el núcleo de simulación, semillas, grafos, planificación y rendimiento.
- **Python** para ciencia, adaptadores, LLM, análisis y experimentación rápida.
- **Julia** como opción para modelos científicos numéricos nuevos cuando aporte ventaja real.
- **C, C++ y Fortran** solo dentro de motores científicos existentes conectados por adaptadores.
- **TypeScript + WebGPU** para el observatorio, el mapa 3D y la interfaz.
- **PostgreSQL + PostGIS** para catálogo, mapa, genealogía y consultas espaciales.
- **Zarr, Parquet y Arrow** para campos, series temporales y datos científicos grandes.
- **Docker** para aislar motores externos y reproducir experimentos.

No será un único ejecutable monolítico. Será un programa central con servicios y motores especializados. Para el usuario debe sentirse como una sola aplicación; por dentro, cada pieza podrá escalar, fallar y sustituirse sin tumbar todo Gen2Z.

## 2. Sistemas principales

### 2.1 Núcleo Gen2Z

Responsable de identidad, tiempo, semillas, genealogía, permisos de intervención y coordinación.

- Registro de universos, sistemas solares, ramas y experimentos.
- Semillas jerárquicas y flujos aleatorios reproducibles.
- Reloj interno, externo y de cálculo.
- Reglas de primario frente a derivado.
- Presupuesto de cómputo, energía y atención.
- Auditoría de intervenciones y contaminación.

### 2.2 Motor de metagramática

Genera y evalúa sustratos candidatos según `docs/10-metagramatica.md`.

- Gramáticas competidoras.
- Genomas de origen mutables.
- Presupuesto de supuestos.
- Ablación, placebo y lesiones aleatorias.
- Archivo de nichos.

### 2.3 NovaGenesis

Crea universos completos y todo lo que conlleva crear un universo: estructuras, galaxias o equivalentes, sistemas planetarios, planetas con o sin vida, química, ecología y posibles mentes.

También detecta fertilidad y vida, y alimenta el mapa vivo.

### 2.4 NovaTerra

Nivel sistema solar de Gen2Z. Integra simuladores existentes de Tierra y sistema solar mediante adaptadores y los acopla entre escalas.

### 2.5 Laboratorio Somático

Experimenta sobre derivados extraídos de NovaGenesis o NovaTerra. Clona ramas, interviene, repite y registra resultados.

### 2.6 E66 evolutivo

Dos poblaciones separadas: investigadora e interna. Regula exploración, memoria, riesgo, aleatoriedad y antiestancamiento variable.

### 2.7 Equipo LLM investigador

Múltiples LLM con roles separados: matemático, físico, químico, biólogo, crítico, archivista, diseñador de experimentos y traductor de fenómenos.

No controlan mundos primarios ni habitantes internos.

### 2.8 Atlas vivo

Mapa enorme, autónomo y creciente de universos y sistemas solares. Es la versión esteroidada de un seed map tipo Chunkbase, pero en 3D, en tiempo real y con parámetros científicos.

### 2.9 Base científica

Todo lo que sabemos hoy de ciencia y cosmología debe estar integrado, pero no como una masa de texto dentro de un LLM. Debe estar estructurado:

- Constantes, unidades y ecuaciones.
- Datos observacionales con procedencia.
- Modelos y simuladores registrados.
- Incertidumbres y rangos de validez.
- Literatura y afirmaciones con nivel de evidencia.
- Verificadores formales y numéricos.
- Registro de predicciones y refutaciones.

La ciencia conocida es el punto de partida y el contraste. No debe convertirse en jaula para NovaGenesis.

## 3. Generación procedural por semillas y capas

Gen2Z usará semillas jerárquicas:

```text
semilla maestra
  → semilla de gramática
    → semilla de universo
      → semilla de estructura
        → semilla de sistema solar
          → semilla de planeta
            → semilla de región/chunk
              → semilla de organismo o suceso
```

Cada capa genera la siguiente con reglas científicas, aleatoriedad registrada y controles de viabilidad:

1. Metagramática.
2. Sustrato y constantes.
3. Topología y campos con signo.
4. Estructuras a gran escala.
5. Sistemas planetarios.
6. Planetas, lunas y atmósferas.
7. Geología, clima y química.
8. Ecología y evolución.
9. Cultura y tecnología, si emergen.

La referencia a Minecraft es el sistema de semilla, chunks, ruido, capas y generación bajo demanda. La diferencia es que aquí cada capa debe aplicar ciencia, poder fallar y complicarse/complejizarse con el tiempo. No todo terreno generado es viable; no todo planeta fértil produce vida; no toda vida produce inteligencia.

En derivados, la misma semilla debe reproducir la misma historia si no cambia nada. En un primario, la semilla forma parte de su identidad y su continuidad no se rebobina.

## 4. Atlas vivo y detección de vida

NovaGenesis no solo crea universos. Debe cartografiarlos mientras evolucionan.

El Atlas crecerá de forma autónoma según se explore, se simule y se detecten fenómenos. Distinguirá:

- Desconocido.
- Inferido.
- Observado.
- Simulado con alta fidelidad.
- Confirmado dentro del mundo.
- Refutado.

### Niveles de fertilidad y vida

Cada planeta o región podrá marcarse con niveles e incertidumbre:

0. Sin datos.
1. Estéril probable.
2. Condiciones fértiles.
3. Química compleja.
4. Prebiótico.
5. Replicadores.
6. Ecosistema.
7. Vida compleja.
8. Agentes o cultura.
9. Mentes candidatas.

La detección usará indicadores físicos, químicos, ecológicos e informativos: gradientes de energía, ciclos, complejidad, replicación, herencia, comunicación y anomalías que no encajen con procesos no vivos conocidos.

Marcar vida posible no es declarar vida. Cada marca llevará evidencia, incertidumbre, método de detección y qué observación la refutaría.

### Representación 3D

El Atlas debe permitir bajar de escala sin perder contexto:

```text
universo → estructura → galaxia o equivalente → sistema solar
→ planeta → región → ecosistema → organismo → estructura hereditaria
```

Con relieve 3D cuando exista superficie, campos volumétricos cuando no, capas temporales, mapas de fertilidad, incertidumbre y genealogía.

## 5. Extracción a NovaTerra y Laboratorio Somático

Cualquier cosa dentro de un universo podrá extraerse como derivado:

- Un planeta.
- Un sistema solar.
- Una región.
- Una especie o ecosistema.
- Una molécula o estructura hereditaria.
- Una máquina, teoría o fenómeno anómalo.

La extracción no copiará solo el objeto. Creará una **cápsula de contexto** con:

- Estado y escala.
- Leyes y sustrato de origen.
- Historia y genealogía.
- Dependencias del entorno.
- Semillas y parámetros.
- Nivel de contaminación.
- Qué se pierde o se aproxima al cambiar de escala.

Si es un sistema planetario, podrá pasar a NovaTerra. Si se quiere experimentar, pasará al Laboratorio Somático como rama manipulable. El primario seguirá intacto.

## 6. Base de la vida y estructura hereditaria

Si se crea vida, no presuponemos que tendrá ADN como el nuestro.

La base hereditaria puede ser:

- Secuencia química tipo ADN/ARN.
- Red de reacciones autocatalíticas.
- Grafo regulador.
- Estructura cristalina o mineral.
- Código distribuido entre organismos.
- Memoria epigenética o cultural.
- Una forma nueva generada por el sustrato.

Gen2Z debe representar esa estructura como programa de desarrollo: qué se hereda, cómo se expresa, cómo muta, cómo se recombina y cómo afecta al organismo.

La arquitectura del proyecto ya parece un grafo dirigido:

```text
A -> B
B -> C
B -> D
C -> E
D -> F
E -> G
F -> G
C -> H
D -> H
H -> I
J -> B
J -> H
K -> G
L -> B
L -> D
L -> H
L -> E
L -> F
```

Esa forma es útil para genealogías, dependencias, redes reguladoras y desarrollo. La diferencia es que en vida real también habrá ciclos, retroalimentación, ruido y contexto. No será solo un árbol; será un grafo dinámico.

## 7. Qué se toma de juegos y simuladores

No se copiará código propietario de Minecraft, Spore, Los Sims, Sandbox o Universe Sandbox. Se tomarán patrones y se reimplementarán, o se usarán motores abiertos con licencia compatible.

| Referencia | Patrón que se toma | Cómo se esteroida en Gen2Z |
|---|---|---|
| Minecraft / Chunkbase | Semillas, chunks, ruido, capas, seed map | Campos científicos, Atlas 3D, fertilidad, incertidumbre y genealogía |
| Spore | Evolución por escalas y cuerpos procedurales | Sin escalera prefijada; genomas de desarrollo y ecología coevolutiva |
| Los Sims | Agentes, necesidades, relaciones y reparto | Necesidades emergentes, instituciones y valores internos evolutivos |
| Sandbox de elementos | Interacción material inmediata | Laboratorio Somático con método científico y ramas derivadas |
| Universe Sandbox | Navegación y manipulación espacial | Referencia de interacción; núcleo científico propio o abierto |
| OpenSpace / Celestia | Visualización astronómica 3D | Atlas vivo conectado a simulación y detección |
| REBOUND / ASPECT / CESM | Motores científicos especializados | Adaptadores, acoplamiento multiescala y búsqueda autónoma |
| Mesa / agentes | Modelado basado en agentes | Autómatas locales con E66 interno y evolución abierta |

## 8. Flujo completo

```text
Gen2Z
 ├─ NovaGenesis genera sustratos y universos
 │   ├─ Atlas detecta planetas fértiles y vida posible
 │   ├─ Universo primario evoluciona sin ser tocado
 │   └─ Derivados se extraen con cápsula de contexto
 ├─ NovaTerra genera y evalúa sistemas solares
 │   ├─ Motores existentes acoplados por adaptadores
 │   ├─ Sistema solar primario continuo
 │   └─ Derivados al Laboratorio Somático
 ├─ Laboratorio Somático experimenta por secciones científicas
 ├─ E66 investigador decide dónde mirar
 ├─ E66 interno evoluciona dentro de los organismos
 └─ LLM investigadores observan, critican y proponen experimentos
```

## 9. Decisiones que faltan antes de prototipar

Aunque la arquitectura ya está clara, todavía no debe construirse un prototipo hasta cerrar:

1. Alcance exacto del primer prototipo falsable.
2. Representación formal de la metagramática.
3. Formato de genoma de origen y de sistema solar.
4. Criterios cuantitativos de fertilidad y detección de vida.
5. Semántica de tiempo interno, externo y de cálculo.
6. Protocolo de continuidad y muerte de un primario.
7. Motores externos aprobados tras auditoría de licencia y API.
8. Presupuesto de cómputo y hardware inicial.
9. Modelo de datos del Atlas y cápsulas de extracción.
10. Pruebas de ablación para E66 y antiestancamiento.

La idea está clara. El programa está diseñado en capas. Lo que falta es convertir estas decisiones en especificaciones ejecutables sin traicionar los principios.
