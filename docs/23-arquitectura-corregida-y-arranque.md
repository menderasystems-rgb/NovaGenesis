# Arquitectura corregida y arranque sin 404

Fecha: 2026-12-15.

## Corrección de Sr. Mendrek

- El sistema procedural y seedmap es para **NovaGenesis y NovaTerra**.
- NovaGenesis y NovaTerra son lo mismo en base, distinta escala:
  - **NovaGenesis:** universo albergando agujeros negros, galaxias, antimateria, cúmulos de galaxias y estructuras globales.
  - **NovaTerra:** mirada en detalle, no tan global: sistemas solares, planetas, estrellas, agujeros negros, agujeros blancos y objetos locales.
- **Atlas vivo** es base también de NovaGenesis y NovaTerra.
- **Laboratorio Somático** es WorldBox esteroidado para ciencia general: tabla periódica completa, simulaciones de desastres si se carga un sistema, planeta, galaxia o agujero negro, mezcla de ARN/ADN, mezcla de elementos, búsqueda, descubrimiento, experimentación y matemáticas.
- **E66** es otra base para las dos Novas, para sí mismo y para Somático.

## Por qué salió 404 en Windows

La captura muestra el servidor lanzado desde `C:\Users\kaspe` con `--directory app`, pero ahí no existe la carpeta `app` del repo. Python sirve una carpeta vacía/inexistente y devuelve 404.

Arranque correcto en Windows:

```bat
cd %USERPROFILE%
git clone https://github.com/menderasystems-rgb/NovaGenesis.git
cd NovaGenesis
python -m http.server 8765 --directory app
```

Luego abrir:

```text
http://localhost:8765
```

Si el repo ya existe:

```bat
cd %USERPROFILE%\NovaGenesis
git pull
python -m http.server 8765 --directory app
```

Comprobar si el puerto está pillado en Windows:

```bat
netstat -ano | findstr :8765
```

Si está ocupado, usar otro puerto:

```bat
python -m http.server 8766 --directory app
```

Y abrir `http://localhost:8766`.

En la VM de Nora, el puerto 8765 estaba libre al comprobarlo el 2026-12-15. En el PC de Sr. Mendrek el problema de la captura no era puerto pillado: era carpeta equivocada.

## Cambios aplicados a la app

- NovaGenesis rotulado como universo con galaxias, cúmulos, agujeros negros y antimateria.
- NovaTerra rotulado como detalle con estrella, planetas y agujeros negros/blancos.
- Laboratorio Somático con pinceles extra: H, He, C, N, O, Fe, Au, ADN, ARN, antimateria, agujero negro y desastre.
- Atlas vivo descrito como base común de NovaGenesis y NovaTerra.
- E66 descrito como base de las dos Novas, de sí mismo y de Somático.

## ¿Existe ya algo así?

No consta un programa público que junte todo esto en un solo sistema: metagramática de sustratos, universo procedural con seedmap, NovaTerra detalle, Atlas de fertilidad/vida, Laboratorio Somático tipo WorldBox científico, E66 evolutivo, LLM investigadores, primario intocable, derivados con cápsula y puerta de evidencia.

Existen piezas separadas: Universe Sandbox, SpaceEngine/Celestia/OpenSpace para espacio visual; WorldBox para sandbox de vida; REBOUND/Orekit/Basilisk para dinámica; CESM/climlab para clima; Mesa/Avida/ALife para agentes y evolución digital.

Si existe algo equivalente en laboratorios o grandes empresas, no es público verificable. Gen2Z no debe afirmar que es único en el mundo; debe construirlo, medirlo y demostrar qué aporta frente a las piezas existentes.
