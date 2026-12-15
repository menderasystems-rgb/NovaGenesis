# Prototipo funcional Gen2Z-1

Fecha: 2026-12-15.

Salto de juguete visual a prototipo funcional inicial:

- `gen2z1/core.py`: órbitas gravitatorias RK4 con cuerpos, masa, posición y velocidad.
- Reacciones químicas con producto y entalpía para H+O, Na+H2O, C+O y Na+Cl.
- Agentes con genoma, fitness, selección, herencia y mutación acotada.
- Tests nuevos en `tests/test_gen2z1.py`: órbita, reacciones y evolución.
- App visual: panel funcional con integrar órbita 30 días, reacción H+O, evolucionar agentes y exportar experimento JSON.

Sigue sin ser el sistema final: faltan REBOUND real, química completa, vida emergente seria, render WKD/Solar Smash/WorldBox y base científica con procedencia. Pero ya hay núcleo funcional medible, no solo visual sobre juguete.

## REBOUND real, química completa y vida emergente

- REBOUND instalado en venv local y verificado: Sol+Tierra, 1 año, IAS15, Tierra `a=1.0000000000000004`, `e=0.01670000000000053`.
- Adaptador externo `adapters/rebound/run_rebound.py`: JSON stdin/stdout, proceso aislado por GPL-3.0.
- `gen2z1/chemistry.py`: 118 elementos con nombre, Z, grupo, periodo, masa, electronegatividad y radiactividad; reacciones conocidas y predicción por electronegatividad/grupo.
- `gen2z1/life.py`: protocélulas con membrana, catálisis, replicación, reparación, curiosidad, metabolismo, división, herencia, mutación, muerte y selección por entorno.
- Tests totales tras esta tanda: 12 OK.
