# Changelog

Todos los cambios importantes de diseño y código se registrarán aquí.

## [1.4.0] - 2026-12-15

### Mejorado

- Rehecho el render de NovaGenesis: se sustituyó el mosaico de rombos por cielo profundo, campos nebulosos y filamentos deterministas por semilla.
- Galaxias espirales, cúmulos, agujeros negros, sistemas solares y planetas ahora tienen siluetas distintas y escalas visuales diferenciadas.
- Añadidos HUD de región/semilla y barra de escala; se conserva el mapa procedural con zoom, arrastre, filtros y selección.
- Quitada la superposición circular de texturas que borraba la forma específica de cada objeto.

## [1.3.0] - 2026-12-15

### Mejorado

- Renovada la interfaz de la app visual con jerarquía tipográfica, navegación sticky, tarjetas, estados, controles consistentes y adaptación a móvil.
- Añadida leyenda visible para leer los colores del mapa NovaGenesis.
- Diferenciados los motores externos comprobados de los modelos demostrativos que corren en el navegador.
- Corregido el valor inicial mostrado para el control de candidatos.

## [1.2.0] - 2026-12-15

### Corregido

- Arquitectura aclarada: NovaGenesis universo global y NovaTerra detalle comparten base procedural/seedmap, Atlas vivo y E66; Laboratorio Somático es WorldBox esteroidado para ciencia general con tabla periódica, ADN/ARN, elementos, desastres y objetos cargados.
- Arranque sin 404 documentado para Windows y comprobación de puerto.

## [1.1.0] - 2026-12-15

### Añadido

- Plan Gen2Z-1 aprobado y subido a Git.
- Programa visual completo Gen2Z en `app/`: NovaGenesis seedmap semi-3D con relieve, NovaTerra procedural, Laboratorio Somático estilo WorldBox, Atlas vivo y E66/ciencia.
- Piezas por lenguaje: Python núcleo, JavaScript visual, Rust `gen2z-core`, Julia `Gen2ZModels` y adaptador REBOUND externo documentado.

## [1.0.0] - 2026-12-15

### Añadido

- Fase 6 puerta de escala: corrección de información en clasificador, E66 crudo sin atajo de nivel, nueva calibración y decisión GO condicionado a Gen2Z-1 / NO-GO a primario, motores pesados y afirmaciones públicas.
- Cierre documentado de las seis fases iniciales.

## [0.9.0] - 2026-12-15

### Añadido

- Fase 5 de calibración y ablación: comando `calibrate`, comparación E66/placebo/sin E66/lesionado, antiestancamiento por dosis, ablación de gramáticas y primitivas, coste por fértil y documento de resultados.

## [0.8.0] - 2026-12-15

### Añadido

- Gen2Z-0 «Semilla»: paquete Python inicial con circuito completo de juguete, CLI, event log con hash encadenado, Atlas mínimo, extracción, experimento somático y comparación E66/placebo/sin E66.
- Pruebas unitarias de determinismo, casos de juguete, cadena de eventos y comparación E66.
- Documento de resultados y límites de la primera corrida.

## [0.7.0] - 2026-12-15

### Añadido

- Cierre recomendado y esteroidado de la fase 2: IDs, esquemas estrictos, event log, presupuestos, fallos que paran campaña, adaptadores primeros, puertas duras y validación automática.
- Fase 3 inicial: ocho casos de juguete de calibración, esquema `toy-case`, validador `tools/validate_schemas.py` y criterios de paso.

## [0.6.0] - 2026-12-15

### Añadido

- Inicio del orden recomendado por fases: consistencia documental y contratos/esquemas P0.
- Esquemas JSON iniciales para sustrato, genomas, marcador, cápsula de extracción, experimento, predicción, intervención, evento y contrato de adaptador.
- Ejemplo validado de marcador del Atlas.

## [0.5.0] - 2026-12-15

### Añadido

- Auditoría de huecos antes de escalar con prioridades P0/P1/P2, piezas a medias y orden recomendado: consistencia, contratos, casos de juguete, Gen2Z-0, calibración/ablación y puerta de escala.
- Actualización de README y arquitectura para reflejar decisiones ya cerradas.

## [0.4.0] - 2026-12-15

### Añadido

- Especificaciones cerradas antes del prototipo: Gen2Z-0 «Semilla», metagramática formal, genomas, semillas, tiempo, continuidad, motores iniciales, hardware, modelo de datos y pruebas obligatorias.
- Criterios de fertilidad, vida y pruebas con niveles del Atlas, vectores de fertilidad, frontera de Pareto, calibración y comparación E66/placebo.

## [0.3.0] - 2026-12-15

### Añadido

- Nombre del programa completo: **Gen2Z**, que alberga NovaGenesis, NovaTerra y Laboratorio Somático.
- Diseño técnico previo a prototipo: lenguajes, sistemas principales, datos, Atlas vivo, semillas jerárquicas, capas procedurales y extracción de derivados.
- Detección y marcado de planetas fértiles, vida posible y vida real dentro de universos creados.
- Auditoría inicial de simuladores para NovaTerra con licencias e integración por adaptadores.
- Base hereditaria no presupuesta: ADN solo si emerge; en general, estructura hereditaria como grafo/programa de desarrollo.

## [0.2.0] - 2026-12-15

### Añadido

- Diseño inicial de la metagramática: primitivas mínimas, operadores, presupuesto de supuestos, ablación, placebo y gramáticas competidoras.
- Refuerzo aleatorizado y esteroidado de los ocho puntos críticos.
- Integración de NovaTerra con simuladores existentes de Tierra y sistema solar mediante adaptadores, con aviso de licencias.
- Relación explícita NovaGenesis → NovaTerra → Laboratorio Somático.

## [0.1.0] - 2026-12-15

### Añadido

- Visión inicial de NovaGenesis como laboratorio de orígenes fértiles.
- NovaTerra como apartado limitado al sistema solar.
- Laboratorio Somático para experimentar sobre ramas derivadas.
- E66 evolutivo como sistema de pesos, impulsos y aleatoriedad controlada.
- Distinción entre universo primario continuo y universos derivados manipulables.
- Cortafuegos de conocimiento entre LLM investigadores y mentes internas.
- Motor antiestancamiento interno, variable y evolutivo.
- Revisión crítica inicial de incoherencias, incertidumbres y riesgos.
- Hoja de ruta hacia un primer prototipo falsable.
