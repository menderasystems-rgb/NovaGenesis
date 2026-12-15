# Auditoría de simuladores para NovaTerra

Fecha de auditoría inicial: 2026-12-15.

NovaTerra no debe reinventar simuladores de Tierra y sistema solar que ya funcionan. Debe integrarlos mediante adaptadores, acoplarlos entre escalas y esteroidarlos con búsqueda autónoma, E66, Atlas vivo y Laboratorio Somático.

Esta auditoría es inicial. Antes de convertir cualquier candidato en dependencia hay que verificar versión, licencia exacta, API, rendimiento, reproducibilidad y mantenimiento.

## Criterios de auditoría

- Función científica real, no solo visualización.
- Licencia compatible con el uso previsto.
- API o modo de ejecución automatizable.
- Entradas y salidas documentadas.
- Reproducibilidad y semillas.
- Rendimiento y escalabilidad.
- Mantenimiento y comunidad.
- Facilidad de aislarlo en un proceso o contenedor.
- Límites de validez científica.

## Tabla inicial

| Motor | Función en NovaTerra | Lenguaje/base | Licencia detectada | Integración propuesta | Veredicto inicial |
|---|---|---|---|---|---|
| REBOUND | Dinámica orbital, colisiones, resonancias, estabilidad | C/Python | GPL-3.0 | Proceso/adaptador separado | Muy útil; no copiar dentro del núcleo MIT |
| Orekit | Dinámica espacial, órbitas, marcos, propagación | Java, wrapper Python | Apache-2.0 | Adaptador o servicio | Buen candidato permisivo |
| Basilisk | Astrodinámica modular y Monte Carlo | C/C++/Python/Rust | ISC | Adaptador Python/proceso | Buen candidato permisivo |
| ASPECT | Geodinámica, convección, tectónica planetaria | C++ | GPL v2 o posterior | Proceso separado pesado | Potente, pero caro y GPL |
| CESM/E3SM | Sistema Tierra, clima, océanos, hielo, carbono | Fortran y componentes | Mixta por componentes | Servicio externo pesado | Referencia seria; no para primer prototipo ligero |
| climlab | Clima por procesos, modelos educativos e intermedios | Python | MIT | Biblioteca/adaptador Python | Bueno para prototipos y enseñanza del sistema |
| OpenSpace | Visualización astronómica 3D | C++ | MIT según proyecto | Visualizador externo o inspiración | Muy útil para Atlas; verificar licencia y datos |
| Celestia | Visualización espacial 3D | C++ | GPL-2.0 | Referencia o proceso separado | Útil como referencia; cuidado GPL |
| Mesa | Modelado basado en agentes | Python | Apache-2.0 | Biblioteca/adaptador Python | Bueno para agentes y ecología inicial |
| Universe Sandbox | Sandbox espacial comercial | Propietario | Comercial/propietaria | Solo referencia de interacción | No incrustar ni copiar código |

## Notas por motor

### REBOUND

Encaja para órbitas, colisiones y estabilidad de sistemas planetarios. Su licencia GPL-3.0 obliga a tratarlo como motor externo separado si Gen2Z mantiene núcleo MIT y se distribuye.

Fuente: https://github.com/hannorein/rebound

### Orekit

Biblioteca de dinámica espacial en Java bajo Apache-2.0. Encaja para propagación, marcos de referencia, tiempos y objetos orbitales con licencia permisiva.

Fuente: https://test.orekit.org/

### Basilisk

Framework modular de astrodinámica con interfaz Python y módulos compilados. Licencia ISC permisiva. Encaja para Monte Carlo, dinámica y escenarios automatizables.

Fuente: https://avslab.github.io/basilisk/_sources/index.rst.txt

### ASPECT

Simula convección y tectónica en Tierra y otros cuerpos planetarios. Es potente y pesado, con licencia GPL v2 o posterior. Debe ir como servicio externo y solo cuando NovaTerra necesite geodinámica seria.

Fuente: https://github.com/geodynamics/aspect

### CESM/E3SM

Modelos completos del sistema Tierra. Son referencia científica para clima, océanos, hielo y carbono, pero su tamaño, dependencias y licencias por componentes los hacen inadecuados para el primer prototipo ligero.

Fuente: https://github.com/escomp/cesm

### climlab

Paquete Python de modelado climático por procesos, licencia MIT. Útil para prototipos, modelos intermedios y acoplamiento rápido con E66 y agentes.

Fuente: https://pypi.org/project/climlab/0.6.2/

### OpenSpace

Visualización interactiva del universo conocido. El proyecto declara licencia MIT. Puede inspirar o alimentar el Atlas vivo, pero hay que verificar datos, dependencias y requisitos gráficos.

Fuente: https://github.com/OpenSpace/OpenSpace

### Celestia

Visualización espacial 3D en tiempo real, licencia GPL-2.0. Útil como referencia y posible proceso separado, no como código copiado dentro del núcleo MIT.

Fuente: https://github.com/CelestiaProject/Celestia

### Mesa

Framework Python de modelado basado en agentes, licencia Apache-2.0. Útil para ecología, sociedades y agentes iniciales antes de construir el motor propio de autómatas.

Fuente: https://mesa.readthedocs.io/v3.5.1/index.html

### Universe Sandbox

Referencia de interacción y sandbox espacial, pero software comercial propietario. No se incrusta, no se copia código y no se depende de él para el núcleo científico.

Fuente: https://universesandbox.com/faq/default.html

## Arquitectura de integración

Cada motor externo tendrá un adaptador con contrato común:

```text
AdaptadorNovaTerra
  - nombre, versión y licencia
  - estado inicial y unidades
  - parámetros modificables
  - tiempo interno y paso de integración
  - observables y telemetría
  - incertidumbre y límites de validez
  - semillas y aleatoriedad
  - coste computacional
  - formato de salida
  - genealogía y procedencia
```

Los motores GPL o pesados se ejecutarán como procesos o contenedores separados. Los permisivos podrán integrarse como bibliotecas si la auditoría final lo permite.

## Recomendación inicial

Para una primera versión seria pero manejable de NovaTerra:

1. **REBOUND** como motor orbital externo.
2. **Orekit o Basilisk** para dinámica espacial permisiva y automatización.
3. **climlab** para clima por procesos en prototipos.
4. **Mesa** para agentes y ecología inicial.
5. **OpenSpace** como referencia o visualizador del Atlas.
6. **ASPECT y CESM/E3SM** como motores pesados posteriores, no como base del primer prototipo.

Lo esteroidado no será el motor suelto. Será el sistema que lo rodea: generación procedural por semillas y capas, búsqueda autónoma, acoplamiento multiescala, detección de fertilidad/vida, Atlas vivo, extracción de derivados y experimentación en el Laboratorio Somático.
