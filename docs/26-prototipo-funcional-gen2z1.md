# Prototipo funcional Gen2Z-1

Fecha: 2026-12-15.

Salto de juguete visual a prototipo funcional inicial:

- `gen2z1/core.py`: órbitas gravitatorias RK4 con cuerpos, masa, posición y velocidad.
- Reacciones químicas con producto y entalpía para H+O, Na+H2O, C+O y Na+Cl.
- Agentes con genoma, fitness, selección, herencia y mutación acotada.
- Tests nuevos en `tests/test_gen2z1.py`: órbita, reacciones y evolución.
- App visual: panel funcional con integrar órbita 30 días, reacción H+O, evolucionar agentes y exportar experimento JSON.

Sigue sin ser el sistema final: faltan REBOUND real, química completa, vida emergente seria, render WKD/Solar Smash/WorldBox y base científica con procedencia. Pero ya hay núcleo funcional medible, no solo visual sobre juguete.
