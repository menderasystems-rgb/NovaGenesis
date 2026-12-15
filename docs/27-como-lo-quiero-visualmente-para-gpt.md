# Gen2Z — cómo lo quiero visualmente e interactivamente

Documento para ChatGPT/Codex. Fecha: 2026-12-15.

Este documento no es una sugerencia estética. Es la vara visual e interactiva de Gen2Z. Si una pantalla parece una foto, un panel, una maqueta o un juguete de colores, no cumple. Tiene que sentirse como un videojuego científico vivo: se puede mover, acercar, alejar, rotar, tocar, romper, experimentar y entender qué está pasando.

## Idea general

Gen2Z alberga tres grandes apartados:

1. **NovaGenesis**: universo global.
2. **NovaTerra**: detalle de sistema solar / planeta.
3. **Laboratorio Somático**: sandbox científico general.

NovaGenesis y NovaTerra comparten base procedural por semillas, Atlas vivo y E66. Laboratorio Somático usa esa misma base, pero como laboratorio manipulable sobre ramas derivadas.

Referencias principales:

- WKD World Explorer: https://wkd.gg/minecraft/world-explorer/?s=1.2gQyNi40vYjI0civ17hkAIAEv60B_tYIgPCF2iwAAQ4BAgQGBxMUFRcZICEiIwEA0bEE&latest=release
- Chunkbase Seed Map: https://www.chunkbase.com/apps/seed-map
- Solar Smash: https://play.google.com/store/apps/details?id=com.paradyme.solarsmash
- WorldBox: https://www.superworldbox.com/
- No Man's Sky: https://www.nomanssky.com/
- Spore: https://www.ea.com/games/spore
- Los Sims: https://www.ea.com/games/the-sims
- Minecraft: https://www.minecraft.net/
- Universe Sandbox: https://universesandbox.com/
- SpaceEngine: https://spaceengine.org/
- OpenSpace: https://www.openspaceproject.com/
- Celestia: https://celestiaproject.space/
- The Powder Toy: https://powdertoy.co.uk/

## Reglas visuales comunes

- Nada de imagen suelta con botones encima.
- Nada de triángulos de colores haciendo de mapa.
- Nada de puntos iguales para galaxia, cúmulo, planeta y agujero negro.
- Zoom real: al alejar se ve más territorio con menos detalle; al acercar aparece detalle pequeño.
- Movimiento real: arrastrar el mapa/planeta/mundo con sensación de cámara de juego.
- Rotación donde aplique: planeta 3D rotable, mapa con orientación clara.
- Objetos clicables con información científica: tipo, masa, composición, incertidumbre, evidencia, nivel Atlas y acción posible.
- Texturas con continuidad, HD, sin costuras visibles.
- Capas activables: fertilidad/vida, antimateria, agujeros negros, galaxias, química, clima, desastres, E66.
- Leyendas claras en pantalla, sin obligar a adivinar qué significa cada color.
- Contraste legible en claro y oscuro; nada de texto lavado por textura.
- Rendimiento: solo renderizar lo visible; LOD por escala; chunks; no redibujar todo si no hace falta.

## NovaGenesis — cómo debe verse

NovaGenesis es el universo global: cúmulos de galaxias, galaxias, agujeros negros, antimateria, materia, vacíos, campos fértiles, sistemas solares y planetas marcados por Atlas.

Referencia visual principal: **WKD World Explorer / Chunkbase Seed Map**, pero en versión cósmica y científica. Debe sentirse como Google Maps del universo mezclado con seedmap 3D.

Enlace de referencia dado por Sr. Mendrek:

https://wkd.gg/minecraft/world-explorer/?s=1.2gQyNi40vYjI0civ17hkAIAEv60B_tYIgPCF2iwAAQ4BAgQGBxMUFRcZICEiIwEA0bEE&latest=release

Cómo tiene que funcionar visualmente:

- Mapa infinito por chunks procedurales, generado por semilla.
- Relieve 3D o semi-3D continuo, no celdas triangulares pobres.
- Biomas/regiones cósmicas densas: campo fértil, vacío, antimateria, química dorada, materia azul, filamentos, cúmulos, nebulosas, regiones estériles.
- LOD por escala:
  - Muy lejos: solo cúmulos, galaxias grandes, agujeros negros supermasivos y grandes vacíos.
  - Medio: galaxias, antimateria, sistemas solares, agujeros negros.
  - Cerca: planetas fértiles, químicos, prebióticos, replicadores, ecosistemas y marcadores Atlas.
- Una galaxia no puede medir como un planeta. Un cúmulo no puede ser un punto igual que un sistema solar.
- Cada objeto generado debe tener representación visual propia: sprite/textura de galaxia, planeta, agujero negro con disco, antimateria con brillo distinto, cúmulo como agrupación.
- Etiquetas de región y objeto cuando el zoom lo permita, sin saturar.
- Clic en objeto: panel con datos y acciones: centrar, extraer a NovaTerra, extraer a Laboratorio Somático, ver evidencia Atlas.
- Botones de búsqueda: planeta fértil, agujero negro, vida posible, química compleja, antimateria.
- Capas científicas visibles sobre el mapa, no paneles separados sin relación.

Lo que no vale:

- Fondo bonito con puntos encima.
- Textura IA tapando objetos y texto.
- Objetos sin datos científicos.
- Mapa finito disfrazado de infinito.

## NovaTerra — cómo debe verse

NovaTerra es el detalle: sistema solar, estrella, planetas, lunas, agujeros negros/blancos y, sobre todo, planeta en detalle.

Referencia visual e interactiva principal: **Solar Smash**. No solo parecido visual: también interacción tipo juego.

Referencia:

https://play.google.com/store/apps/details?id=com.paradyme.solarsmash

Cómo tiene que funcionar:

- Vista detalle de planeta: planeta grande, 3D real, totalmente rotable arrastrando sobre él.
- Zoom con rueda y botones; acercar sin perder calidad ni deformar textura.
- Textura planetaria HD con continuidad, océanos, continentes, hielo, desiertos, nubes/atmósfera y luz lateral con terminador.
- Rotación correcta: latitud/longitud coherentes, sin franjas deformadas ni planeta plano disfrazado.
- No mezclar planetas orbitando alrededor del planeta principal en la vista detalle. Si hay vista de sistema solar, que sea otra vista/modo claro.
- Armas e impactos tipo Solar Smash: asteroide, láser, agujero negro, antimateria, reparar, tormenta, volcanes.
- Doble clic o toque para impacto donde se apunta.
- Daño persistente: cráteres, grietas, pérdida de atmósfera/océano, salud del planeta, partículas, fuego, escombros.
- Destrucción por capas al dañar mucho: superficie, océano, atmósfera, manto, núcleo.
- Controles de atmósfera, océano, clima, rotación, inclinación y tiempo.
- Información del planeta: masa, radio, gravedad, composición, temperatura, agua, atmósfera, fertilidad, nivel Atlas.
- Si se carga un planeta desde NovaGenesis, debe conservar identidad, semilla, datos y cápsula de contexto.

Lo que no vale:

- Círculo con textura y sombra pintada.
- Planeta que rota mal.
- Objetos orbitando mezclados sin sentido en vista detalle.
- Impactos que solo pintan un círculo sin daño ni partículas.

## Laboratorio Somático — cómo debe verse

Laboratorio Somático es ciencia general manipulable: química, biología, física, geología, clima, desastres, ADN/ARN, elementos, matemáticas y experimentos sobre ramas derivadas.

Referencia visual principal: **WorldBox**, pero esteroidado para ciencia.

Referencia:

https://www.superworldbox.com/

Cómo tiene que funcionar:

- Mundo vivo tipo WorldBox: terreno pixel/semi-pixel con biomas, agua, bosque, pradera, montaña, desierto, nieve, lava, ceniza.
- Cámara navegable: mover mapa, zoom in/out, centrar; pintar sin que la cámara robe el clic y mover sin pintar.
- Agentes visibles: herbívoros, depredadores, especies, plantas; nacen, mueren, se reproducen, huyen del fuego, buscan comida/agua.
- El fuego no quema el mapa entero por defecto: se propaga con límites, se apaga con agua, se consume y deja ceniza/roca.
- Tabla periódica completa de 118 elementos como pinceles/herramientas, con propiedades reales: símbolo, nombre, Z, grupo, periodo, masa, electronegatividad, radiactividad.
- Mezclar elementos con reacciones: H+O→agua, Na+agua→energía, C+O→CO2, Na+Cl→sal, etc.
- ADN/ARN mezclables como herramientas de vida/herencia, no botones decorativos.
- Desastres: meteorito, inundación, radiación, volcán, terremoto, tormenta, agujero negro, antimateria.
- Cargar objetos desde NovaGenesis/NovaTerra: planeta, sistema, galaxia, agujero negro, especie, molécula; experimentar sobre derivado sin tocar el primario.
- Registro de experimento: qué se hizo, contaminación, resultado, repetición y exportación JSON.

Lo que no vale:

- Rejilla de cuadrados de colores.
- Cuatro elementos y conceptos sueltos.
- Agentes que ni mueren ni nacen.
- Mapa fijo sin poder desplazarse ni hacer zoom.

## Atlas vivo y E66 visualmente

Atlas no debe ser una lista suelta. Debe vivir dentro de NovaGenesis y NovaTerra como capas, marcadores, filtros, búsqueda y evidencia.

Niveles Atlas:

0. Sin datos.
1. Estéril probable.
2. Fértil.
3. Química compleja.
4. Prebiótico.
5. Replicadores.
6. Ecosistema.
7. Vida compleja.
8. Agentes/cultura.
9. Mentes candidatas.

E66 tampoco debe ser solo barras. Debe verse como impulsos/pesos que afectan exploración, curiosidad, memoria, antiestancamiento y selección, comparado contra placebo, lesionado y sin E66.

## Criterios de aceptación visual

Una versión cumple visualmente si:

- NovaGenesis se siente como WKD/seedmap cósmico: mapa continuo, LOD, relieve, objetos por escala y datos al clic.
- NovaTerra se siente como Solar Smash: planeta 3D rotable, zoom, impactos, daño por capas y controles claros.
- Laboratorio Somático se siente como WorldBox científico: mundo vivo, cámara, agentes, biomas, elementos, reacciones y desastres.
- Todo se puede mover, acercar, alejar y tocar sin parecer foto.
- Las texturas tienen continuidad y no tapan la información.
- Lo generado tiene representación visual y datos, no solo puntos.
- Se distingue motor real externo de demostración en navegador, sin vender juguete como ciencia final.

## Entrega esperada de GPT/Codex

- Código completo listo para abrir.
- Lista exacta de archivos tocados, no tocados y borrados.
- Qué sigue siendo juguete, sin maquillaje.
- Cambios acotados y comparables archivo por archivo.
- Si mejora visual, que sea render/interacción real, no solo CSS bonito sobre lo mismo.
