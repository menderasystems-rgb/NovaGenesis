# Auditoría completa de Gen2Z

Fecha: 2026-12-15. Revisión pedida por Sr. Mendrek tras probar la app visual.

## Veredicto corto

Gen2Z tiene una base conceptual fuerte y un circuito de juguete medible, pero el programa visual todavía es un prototipo pegado por capas. No está listo para llamarlo herramienta científica ni juego completo. Lo que funciona: semilla, candidatos, clasificación de fertilidad, Atlas básico, E66 contra controles en juguete, mapa con cámara/zoom/clic, LOD por escala, NovaTerra tipo Solar Smash inicial, Somático con pinceles y tabla periódica. Lo que no funciona todavía como sistema serio: física real, química real, vida emergente, adaptadores científicos, continuidad de primario, base científica con procedencia y rendimiento/arquitectura de app.

## Pruebas ejecutadas en la auditoría

- `node --check app/app.js`: OK.
- `python3 tools/validate_schemas.py`: 9 ejemplos validados.
- `python3 -m unittest discover -s tests -v`: 5 tests OK.
- `python3 -m gen2z0 run --seed audit --candidates 500`: 365 viables, 66 estériles, 40 colapsos, 29 triviales, 125 en frontera de Pareto, 12 sistemas solares, 61 marcadores.

## Fallos y deudas encontrados

1. **app.js está construido por parches.** Hay tres versiones de `drawGenesis` y tres de `drawTerra`; las primeras quedan muertas por hoisting y las últimas mandan. Funciona, pero es frágil y difícil de mantener. Siguiente paso técnico: reescribir app.js en módulos limpios: estado, cámara, LOD, NovaGenesis, NovaTerra, Somático, Atlas, E66.
2. **Texturas IA no están en GitHub.** El código referencia `app/textures/*.webp`, pero los binarios no entraron por el conector GitHub. El HTML suelto y el zip sí las llevan; un clon del repo no. Hay que subirlas por web de GitHub, Git LFS o servirlas desde almacenamiento propio.
3. **Textura NovaGenesis/Somático se dibuja encima.** En la versión auditada se aplicaba como overlay después de objetos/etiquetas; puede lavar clicables y texto. Corrección aplicada: bajar alpha y mantenerla como capa visual, pendiente de moverla debajo de objetos en la reescritura modular.
4. **Render global excesivo.** `renderAll()` redibuja NovaGenesis, NovaTerra, Somático, Atlas y E66 aunque solo se vea una pestaña; además hay intervalo de 900 ms. En candidatos altos y zoom bajo puede gastar CPU sin necesidad.
5. **Candidatos 20.000 no equivalen a universo grande.** La campaña genera candidatos, pero NovaTerra solo usa 10 sistemas y Atlas solo marca cuerpos de esos sistemas. El mapa infinito por chunks es visual/procedural, no está conectado todavía con la campaña científica.
6. **LOD visual sí, LOD científico no.** Lejos se ven cúmulos/galaxias y cerca planetas, pero esos objetos de chunk no tienen todavía masa, órbita, composición, incertidumbre ni evidencia Atlas real; son marcadores procedurales clicables.
7. **NovaTerra Solar Smash es inicial.** Planeta con textura, salud, cráteres y armas; falta física de impacto, atmósfera, gravedad, rotación, lunas, anillos, clima y destrucción por capas. Doble clic para impacto puede chocar con selección/drag.
8. **Laboratorio Somático no es WorldBox todavía.** Hay rejilla, pinceles, tabla periódica completa como botones y reglas simples fuego/agua/vida/hielo. Los elementos no tienen propiedades químicas reales; ADN/ARN no se mezclan; no hay agentes, especies, biomas vivos ni desastres cargando planeta/galaxia.
9. **Atlas y E66 siguen pareciendo paneles.** Atlas es lista de tarjetas; E66 es gráfico de barras. Deben integrarse en el mapa: filtros, capas, búsqueda, marcadores, comparación por semilla y coste.
10. **Rust/Julia/adaptadores son esqueletos.** Rust y Julia no están compilados ni probados en CI; REBOUND es solo README de adaptador. No hay motor científico real integrado.
11. **Documentación desactualizada en estado.** README y docs 22/23 no reflejan del todo LOD infinito, texturas IA, tabla periódica completa ni esta auditoría.
12. **Privado = fricción de arranque.** El repo privado impide clon HTTPS sin autenticación; por eso el usuario recibió 404/repository not found. La entrega útil hoy es HTML suelto o zip, no clon.

## Qué está bien y no hay que tirar

- Separación NovaGenesis global / NovaTerra detalle / Somático derivado.
- Atlas y E66 como bases comunes.
- Primario intocable frente a derivados manipulables.
- E66 medido contra placebo, sin E66 y lesionado.
- Casos de juguete y esquemas validados.
- Semillas jerárquicas y extracción con cápsula como diseño.
- Dirección visual: seedmap/World Explorer + No Man's Sky + Solar Smash + WorldBox + Spore/Sims/Minecraft como patrones, no copias.

## Orden de arreglo recomendado

1. Reescribir app visual en módulos limpios y render solo de pestaña activa.
2. Subir texturas a GitHub/LFS o empaquetar release HTML/zip como entrega oficial.
3. Conectar chunks LOD con objetos científicos reales: id, tipo, escala, masa/energía, composición, incertidumbre, evidencia y extracción.
4. NovaTerra: planeta por capas, impacto físico simple, atmósfera/océano/clima y sistema orbital realista inicial.
5. Somático: propiedades por elemento, reacciones, agentes, biomas, ADN/ARN como grafos heredables y desastres sobre objetos cargados.
6. Atlas/E66 dentro del mapa, no como paneles sueltos.
7. Adaptador REBOUND real y medición Gen2Z-1 con 100 semillas.
8. Solo después: primario continuo, motores pesados y afirmaciones públicas.
