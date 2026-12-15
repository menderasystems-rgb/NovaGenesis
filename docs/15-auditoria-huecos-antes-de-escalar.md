# Auditoría de huecos antes de escalar

Fecha: 2026-12-15.

Pregunta: ¿cuál es el mejor paso para tener todo bien hecho antes de escalar? ¿Cerrar lo que falte o lo que esté a medias? ¿Queda por diseñar o especificar algo más?

Respuesta corta: **sí queda, pero no hay que seguir diseñando en abstracto indefinidamente**. El mejor paso es cerrar los huecos que bloquean el prototipo, congelar contratos y construir Gen2Z-0 «Semilla» como corte vertical falsable. Escalar antes de eso sería multiplicar errores.

## 1. Lo que ya está suficientemente cerrado

- Nombre y módulos: Gen2Z, NovaGenesis, NovaTerra, Laboratorio Somático.
- Principios: sustrato emergente, primario intocable, derivados manipulables, vida no diseñada, cortafuegos de conocimiento.
- Metagramática inicial y gramáticas competidoras.
- Atlas vivo con detección de fertilidad/vida.
- Extracción con cápsula de contexto.
- Procedural por semillas jerárquicas y capas.
- Lenguajes y sistemas principales.
- Auditoría inicial de simuladores NovaTerra.
- Especificaciones de Gen2Z-0 y criterios de fertilidad/vida.

## 2. Huecos P0: cerrar antes de escribir el prototipo

Estos sí bloquean código limpio:

1. **Consistencia documental:** README y arquitectura deben reflejar decisiones ya cerradas en documentos 11–14.
2. **Esquemas formales:** JSON Schema o equivalente para sustrato, genomas, marcador, cápsula, experimento, predicción e intervención.
3. **Identidad y versionado:** formato de IDs, versiones de esquema, migraciones y compatibilidad.
4. **Registro de eventos:** event log append-only para genealogía, intervenciones, fracasos y decisiones automáticas.
5. **Taxonomía de fallos:** colapso, esterilidad, trivialidad, inestabilidad numérica, explosión de coste, contaminación y error de motor externo.
6. **Casos de juguete con respuesta conocida:** mundos fértiles, estériles y tramposos para calibrar criterios.
7. **Contrato de adaptadores:** entradas, salidas, unidades, errores, timeouts, semillas y procedencia de motores externos.
8. **Presupuesto por defecto:** límites de CPU, memoria, tiempo y almacenamiento para Gen2Z-0.
9. **Seguridad de código generado:** sandbox para reglas, gramáticas y código propuesto por LLM.
10. **Puertas éticas y científicas:** qué no se hace con mentes candidatas y qué no se afirma en público sin predicción contrastada.

## 3. Huecos P1: cerrar durante Gen2Z-0 con datos

Estos no deben cerrarse a ojo; se cierran probando:

1. Basilisk frente a Orekit tras prueba de API.
2. Representación espacial exacta del Atlas según sustrato.
3. Umbrales numéricos de fertilidad y vida tras calibración.
4. Qué gramática competidora produce mundos menos triviales.
5. Si E66 supera a placebo y ausencia de E66.
6. Dosis útil de antiestancamiento sin destruir memoria ni estabilidad.
7. Interfaz mínima del Atlas: buscar, filtrar, marcar, extraer y comparar ramas.
8. Acoplamiento NovaTerra entre órbitas, clima, geología, química y agentes a escala juguete.

## 4. Huecos P2: cerrar antes de escalar o lanzar un primario

Estos bloquean escala, no el primer prototipo:

1. **Protocolo operativo de continuidad:** energía, hardware, migración, copias, muerte del mundo y restauración.
2. **Base científica integrada:** ingesta, procedencia, unidades, ecuaciones, datos observacionales y niveles de evidencia.
3. **Verificación formal y numérica:** invariantes, conservación, estabilidad, errores y límites de validez.
4. **Cómputo distribuido:** colas, reparto entre búsqueda, mundos vivos y laboratorio, tolerancia a fallos.
5. **Almacenamiento por niveles:** caliente, frío, archivo de nichos, genealogía y resultados negativos.
6. **Coste y energía:** medición real por campaña y límites de escalado.
7. **Licencias finales:** revisión legal/técnica antes de distribuir o comercializar.
8. **Ética de mentes internas:** precaución creciente si aparecen memoria, preferencias, sufrimiento funcional o cultura.
9. **Afirmaciones públicas:** registro de predicciones, contraste ciego y separación descubrir/inventar.
10. **Recuperación ante desastre:** qué se conserva si cae una máquina, un motor o una campaña.

## 5. Lo que está a medias

- **E66:** concepto y pruebas están definidos; falta interfaz formal de impulsos, entradas, salidas, costes y mutaciones.
- **LLM investigadores:** roles definidos; faltan permisos, herramientas, límites y formato de propuestas.
- **Atlas vivo:** función definida; falta diseño UX y representación por escala.
- **NovaTerra multiescala:** motores auditados; falta acoplamiento temporal entre físicas con pasos distintos.
- **Vida hereditaria:** grafo/programa definido; falta semántica de expresión, mutación y desarrollo.
- **Antiestancamiento:** dosis variable definida; falta formalización matemática y medición de efectos secundarios.
- **Ciencia integrada:** principio definido; falta pipeline de datos y procedencia.

## 6. Mejor paso recomendado

Orden recomendado:

1. **Pasada de consistencia** de documentos antiguos.
2. **Contratos y esquemas** P0.
3. **Casos de juguete** con respuesta conocida.
4. **Gen2Z-0 «Semilla»** como corte vertical completo y falsable.
5. **Calibración y ablación** con semillas nuevas.
6. **Puerta de escala:** solo si Gen2Z-0 supera criterios, se cierran P2 y se escala.

No escalar por entusiasmo. Escalar cuando el circuito pequeño demuestre que genera, detecta, extrae, experimenta y aprende sin autoengañarse.
