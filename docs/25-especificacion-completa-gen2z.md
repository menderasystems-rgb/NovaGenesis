# Gen2Z — Especificación completa del proyecto

Fecha: 2026-12-15  
Autor de la idea: Sr. Mendrek / Kasper Nicolas Gierazinski Mendrek  
Documento de trabajo para construir Gen2Z sin perder la idea original ni bajar la vara visual.

## 0. Frase que resume todo

Gen2Z es un programa científico vivo que busca, genera, observa y experimenta con universos fértiles desde una fase previa al origen, usando NovaGenesis para el universo global, NovaTerra para el detalle de sistemas solares/planetas, Atlas vivo como mapa/base común, E66 evolutivo como sistema de impulsos/pesos/aleatoriedad y Laboratorio Somático como sandbox científico estilo WorldBox esteroidado.

No es una foto. No es un panel bonito. No es un chatbot con gráficos. Debe sentirse como una herramienta/juego científico vivo: mapa enorme, zoom real, detalle por escala, objetos clicables, simulación en marcha, experimentos, descubrimiento y evidencia.

## 1. Qué debe ser y qué no debe ser

### Debe ser

- Un laboratorio computacional autónomo en gran medida.
- Un buscador de orígenes fértiles, no solo un simulador visual.
- Un universo vivo que evoluciona solo cuando se dan las condiciones.
- Una mezcla de patrones de Minecraft/Chunkbase/WKD World Explorer, Spore, Los Sims, No Man's Sky, Solar Smash, WorldBox, Universe Sandbox/SpaceEngine y simuladores científicos reales.
- Un sistema con semillas, chunks, capas, LOD, relieve 3D, objetos por escala y extracción a derivados.
- Un sistema que distingue descubrir de inventar: predicciones, evidencia, incertidumbre y refutación.
- Un sistema donde la vida interna no se diseña a mano: emerge por evolución, autómatas locales, herencia, selección y E66.

### No debe ser

- Una imagen suelta con botones.
- Un mapa hipergrande que no se puede mover ni acercar.
- Puntos iguales para galaxia, cúmulo y planeta.
- Colores sin leyenda ni significado.
- Un laboratorio con cuatro pinceles conceptuales y una rejilla de colores.
- Una tabla periódica decorativa sin propiedades ni reacciones.
- Un prototipo vendido como herramienta terminada.
- Código copiado de juegos propietarios. Se toman patrones y se reimplementan; motores abiertos solo con licencia compatible y adaptadores.

## 2. Módulos principales

Gen2Z contiene cinco piezas que comparten base:

1. **NovaGenesis**: universo global.
2. **NovaTerra**: detalle local, sistemas solares y planetas.
3. **Atlas vivo**: mapa, catálogo, marcadores, evidencia y base común de NovaGenesis/NovaTerra.
4. **E66 evolutivo**: base de impulsos, pesos, aleatoriedad y aprendizaje para NovaGenesis, NovaTerra, Laboratorio Somático y para sí mismo.
5. **Laboratorio Somático**: sandbox científico estilo WorldBox esteroidado para experimentar sobre derivados.

La arquitectura visual y funcional debe dejar claro que NovaGenesis y NovaTerra son lo mismo en base, distinta escala. Atlas y E66 no son pestañas decorativas: son capas que atraviesan todo.

## 3. NovaGenesis — universo global

### 3.1 Qué contiene

NovaGenesis alberga el universo completo:

- Cúmulos de galaxias.
- Galaxias.
- Agujeros negros supermasivos y estelares.
- Antimateria y regiones de vacío.
- Nebulosas, filamentos, materia oscura inferida, energía/campos.
- Sistemas solares cuando el zoom lo permite.
- Planetas fértiles, químicos, prebióticos, replicadores, ecosistemas y mentes candidatas cuando el detalle lo permite.
- Sustratos alternativos con leyes/constantes distintas si salen de la metagramática.

### 3.2 Cómo debe verse

Referencia principal: WKD World Explorer / seedmap 3D de Minecraft.

Enlace dado por Sr. Mendrek:

- https://wkd.gg/minecraft/world-explorer/?s=1.2gQyNi40vYjI0civ17hkAIAEv60B_tYIgPCF2iwAAQ4BAgQGBxMUFRcZICEiIwEA0bEE&latest=release

Otras referencias:

- Chunkbase Seed Map: https://www.chunkbase.com/apps/seed-map
- No Man's Sky: https://www.nomanssky.com/
- SpaceEngine: https://spaceengine.org/
- Universe Sandbox: https://universesandbox.com/
- OpenSpace: https://www.openspaceproject.com/
- Celestia: https://celestiaproject.space/

La sensación buscada: al alejar, ves estructura cósmica enorme con poco detalle; al acercar, el mundo gana relieve, objetos pequeños, etiquetas, biomas/campos y detalle local. Igual que en las capturas de WKD: lejos, mosaico de biomas y estructuras grandes; medio, regiones con nombres; cerca, terreno 3D con árboles, cuevas, costa y relieve bloque a bloque.

### 3.3 LOD obligatorio por zoom

El LOD no es opcional. Es la regla visual central.

- **Zoom muy lejos**: solo cúmulos de galaxias, galaxias grandes, agujeros negros supermasivos, filamentos y regiones de antimateria/vacío. Nada de planetas.
- **Zoom lejos**: galaxias, agujeros negros, nebulosas, antimateria, sistemas solares destacados.
- **Zoom medio**: sistemas solares, estrellas, planetas grandes/especiales, marcadores Atlas nivel 2+.
- **Zoom cerca**: planetas fértiles/químicos/prebióticos, lunas, cinturones, objetos menores, relieve local.
- **Zoom muy cerca**: detalle planetario o de región: costa, relieve, clima, química, vida posible, estructuras, agentes si existen.

Una galaxia no puede medir igual que un planeta. Un cúmulo no puede ser un punto igual que un sistema solar. Cada tipo tiene tamaño de mundo, tamaño mínimo en pantalla, icono/sprite, etiqueta y umbral de aparición.

### 3.4 Mapa infinito por chunks

El mapa no termina en una foto de 2600×1700. Debe generarse por chunks procedurales deterministas desde semilla:

- Chunk cósmico: región de universo con campos, objetos y marcadores.
- Cada chunk se genera al entrar en cámara y se cachea.
- La misma semilla + mismas coordenadas = mismo chunk.
- Cambiar semilla cambia universo.
- Generar universo debe hacer algo visible aunque la semilla escrita sea la misma: nueva generación o nueva semilla derivada registrada.
- Candidatos de campaña no limitan el mapa visual; 2.000 candidatos era poco y se subió a 20.000, pero el mapa debe ser procedural por chunks, no depender de una lista corta.

### 3.5 Relieve y colores con significado

El relieve semi-3D debe representar campos, no decoración:

- Verde: campo fértil / condiciones favorables.
- Lila: vacío, antimateria o región hostil/extraña.
- Azul: materia/energía ordinaria.
- Dorado: química compleja o concentración útil.
- Rosa: prebiótico/vida posible.
- Negro con anillo: agujero negro.
- Blanco/cian: agujero blanco teórico o salida de energía, marcado como hipótesis.

La leyenda debe estar visible o accesible sin salir del mapa. Nada de “partes verdes y lilas” sin explicación.

### 3.6 Interacción

- Rueda: zoom suave hacia el cursor, no salto brusco.
- Arrastrar: mover cámara.
- Botones + / − / centrar.
- Clic: seleccionar objeto y mostrar información.
- Doble clic: entrar en detalle o extraer a NovaTerra/Somático según tipo.
- Hover: tooltip con tipo, nivel Atlas, incertidumbre.
- Buscador: por id, tipo, nivel, semilla, coordenadas.
- Capas: fertilidad, antimateria, agujeros negros, vida, incertidumbre, E66, campos.
- Escala visible: barra de escala y coordenadas.
- Minimapa opcional cuando el zoom sea alto.

### 3.7 Información al clicar

Cada objeto clicable debe mostrar:

- Tipo e id.
- Escala y coordenadas/chunk.
- Nivel Atlas 0–9.
- Evidencia.
- Incertidumbre.
- Qué lo refutaría.
- Sustrato/gramática de origen.
- Si se puede extraer a NovaTerra o Laboratorio Somático.
- Coste estimado de simularlo en detalle.

## 4. NovaTerra — detalle local y planeta Solar Smash

### 4.1 Qué contiene

NovaTerra es la mirada en detalle, no tan global como NovaGenesis:

- Sistemas solares.
- Estrellas.
- Planetas y lunas.
- Agujeros negros y agujeros blancos locales.
- Cinturones, cometas, asteroides.
- Atmósferas, océanos, geología, clima, química prebiótica.
- Vida, ecosistemas e inteligencia si emergen.

Cadena completa: nube inicial → estrella → disco protoplanetario → planetas/lunas → atmósferas/océanos → geología/clima → química prebiótica → vida → ecosistemas → inteligencia.

Dos ramas:

- **Histórica**: reconstruir nuestro sistema solar y contrastar con observaciones.
- **Generativa**: sistemas alternativos con nuestra física o sustratos de NovaGenesis.

### 4.2 Cómo debe verse

Referencias:

- Solar Smash: https://play.google.com/store/apps/details?id=com.paradyme.solarsmash
- Universe Sandbox: https://universesandbox.com/
- No Man's Sky: https://www.nomanssky.com/
- Spore: https://www.ea.com/games/spore
- WKD World Explorer para relieve/LOD: https://wkd.gg/minecraft/world-explorer/

NovaTerra debe tener dos vistas conectadas:

1. **Vista sistema**: estrella, órbitas, planetas, agujeros negros/blancos, objetos clicables, zoom y arrastre.
2. **Vista planeta detalle tipo Solar Smash**: planeta grande, esfera con textura HD, terminador día/noche, atmósfera, nubes, océanos, continentes, relieve, cráteres, destrucción por capas y armas/herramientas científicas.

No vale un círculo con textura y sombra. Debe sentirse planeta: rotación, luz, atmósfera, superficie, impacto, partículas, daño persistente y salud por capas.

### 4.3 Herramientas NovaTerra

- Asteroide/cometa.
- Láser/energía.
- Agujero negro.
- Antimateria.
- Reparar/restaurar derivado.
- Cambiar atmósfera, océano, temperatura, radiación.
- Cargar sistema/planeta/galaxia/agujero negro desde Atlas.
- Extraer planeta/región/especie/molécula al Laboratorio Somático.

Cada intervención en derivado se registra como intervención física con coste, contaminación y efecto. En primario no se toca nada.

### 4.4 Ciencia NovaTerra

Motores/adaptadores candidatos, siempre por contrato y licencia:

- REBOUND, dinámica orbital/colisiones, GPL-3.0, proceso externo aislado: https://github.com/hannorein/rebound
- Orekit, dinámica espacial, Apache-2.0: https://www.orekit.org/
- Basilisk, astrodinámica modular, ISC: https://avslab.github.io/basilisk/
- climlab, clima por procesos, MIT: https://climlab.readthedocs.io/
- Mesa, agentes/ecología, Apache-2.0: https://mesa.readthedocs.io/
- ASPECT, geodinámica, GPL: https://aspect.geodynamics.org/
- CESM/E3SM, sistema Tierra, licencias mixtas: https://www.cesm.ucar.edu/

Regla: no copiar código GPL/propietario dentro del núcleo MIT sin revisión. Adaptadores, procesos separados y contratos con unidades, semilla, versión, incertidumbre y hash.

## 5. Laboratorio Somático — WorldBox esteroidado para ciencia

### 5.1 Qué debe ser

Laboratorio Somático es WorldBox llevado a ciencia general. No una rejilla de colores con cuatro ajustes.

Referencias:

- WorldBox: https://www.superworldbox.com/
- The Powder Toy: https://powdertoy.co.uk/
- Algodoo: http://www.algodoo.com/
- Spore: https://www.ea.com/games/spore
- Los Sims: https://www.ea.com/games/the-sims

Debe permitir cargar un sistema, planeta, galaxia, agujero negro, región, especie, molécula o fenómeno extraído de NovaGenesis/NovaTerra y experimentar sobre una rama derivada.

### 5.2 Apartados científicos

Secciones conectadas, sin paredes entre disciplinas:

- Tabla periódica completa con propiedades.
- Química y mezcla de elementos.
- ADN/ARN y herencia como grafo/programa de desarrollo.
- Bioquímica, biología, ecología, evolución.
- Biomecánica y cuerpos procedurales.
- Física, termodinámica, cuántica, relatividad, cosmología.
- Matemáticas, algoritmos, autómatas, redes.
- Geología, clima, océanos, atmósfera.
- Desastres: impacto, erupción, inundación, radiación, antimateria, agujero negro, colapso.
- Búsqueda, descubrimiento, hipótesis, experimento, controles, repeticiones e incertidumbre.

### 5.3 Tabla periódica real

Los 118 elementos no son botones de colores. Cada elemento debe tener:

- Símbolo, número atómico, masa, grupo, periodo, bloque.
- Estado, densidad, punto de fusión/ebullición cuando aplique.
- Electronegatividad, valencias, reactividad.
- Isótopos relevantes y radiactividad si aplica.
- Reacciones conocidas o reglas de reacción.
- Color/material visual coherente.

Mezclar H + O no debe pintar dos colores: debe poder formar agua bajo condiciones. Na + agua debe reaccionar. U/Pu deben tener riesgo/radiación. Antimateria debe aniquilarse con materia y liberar energía.

### 5.4 Mundo vivo tipo WorldBox

Debe verse y funcionar como mundo:

- Terreno con altura, costa, ríos, lagos, montañas, nieve, desierto, bosque.
- Árboles, plantas, animales/agentes, especies, depredadores/presas.
- Necesidades tipo Sims cuando haya agentes: energía, agua, refugio, reproducción, peligro, curiosidad.
- Evolución tipo Spore sin escalera prefijada: cuerpos y conductas cambian por selección.
- Fuego que se propaga, agua que fluye, hielo que se derrite, lava que enfría, enfermedad/radiación si se introduce.
- Pinceles con tamaño, fuerza, forma y coste.
- Pausa, velocidad, paso a paso, reinicio de derivado, guardar/cargar experimento.

### 5.5 ADN/ARN y vida interna

La vida interna no se diseña. Se diseñan condiciones, presiones y espacio evolutivo.

- La herencia puede no ser ADN humano; si emerge otra estructura, se representa como grafo/programa de desarrollo.
- ADN/ARN en Somático sirve para mezclar, mutar, expresar y observar, no para guionizar especies.
- Organismos como autómatas locales con sensores, memoria, metabolismo, replicación, variación y selección.
- Neuroevolución sin circuito cerrado ni única puntuación: como coches que aprenden, pero en mundo abierto con presiones múltiples.
- Cortafuegos de conocimiento: mentes internas solo saben lo que perciben, heredan, recuerdan o descubren; LLM investigadores externos no les meten ciencia humana.

## 6. Atlas vivo

Atlas es la base cartográfica y científica de NovaGenesis y NovaTerra.

Debe ser mapa enorme, autónomo y creciente, tipo Chunkbase/WKD pero científico:

- No omnisciente: desconocido, inferido, observado, simulado, confirmado dentro del mundo y refutado.
- Capas por escala, fertilidad, vida, incertidumbre, campos, E66 y coste.
- Marcadores clicables con evidencia y refutación.
- Genealogía: de qué sustrato, chunk, sistema y extracción viene cada objeto.
- Búsqueda y filtros.
- Extracción con cápsula de contexto.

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

Marcar vida posible no es declarar vida. Cada marca lleva evidencia, incertidumbre, método y refutación.

## 7. E66 evolutivo

E66 nació como lenguaje para sentimientos de una IA y se reutiliza para aleatoriedad, pesos e impulsos. Debe ser base de NovaGenesis, NovaTerra, Laboratorio Somático y de sí mismo.

No será una lista enorme de parámetros escritos a mano. Tendrá genoma de desarrollo capaz de hacer crecer redes internas.

Familias:

- Impulsos: curiosidad, hambre de energía, evitación, exploración, reproducción, reparación.
- Cognición: atención, memoria, predicción, error, novedad.
- Tiempo: ritmo, urgencia, paciencia, ciclos.
- Aleatoriedad: semillas, distribuciones, ruido controlado y registrado.
- Relaciones: atracción, repulsión, cooperación, competencia.
- Aprendizaje: refuerzo, hebbiano, olvido, consolidación.
- Presión del mundo: coste, escasez, peligro, oportunidad.

Reglas:

- Dos poblaciones separadas: E66 investigador y E66 interno heredado.
- Premios y castigos bidireccionales: no solo impuestos por nosotros; el sistema diseña los suyos.
- Antiestancamiento interno, aleatorio, variable en intensidad y modificable por vida inteligente.
- E66 se mide contra placebo, sin E66 y E66 lesionado. Si no supera controles en semillas nuevas, se rediseña.
- Nada de metáfora vacía: cada impulso debe tener efecto medible.

## 8. Fase 0, metagramática y sustrato

Antes del universo vivo debe existir Fase 0: cientos de miles o millones de simulaciones para encontrar de qué materia, reglas y condiciones puede empezar todo.

El sustrato debe salir de NovaGenesis. Si lo diseñamos nosotros a mano, “para eso me meto mods en Minecraft y me pongo a jugar”.

Metagramática: la menor gramática capaz de producir mundos fértiles realmente distintos, con supuestos declarados y medibles.

Primitivas mínimas:

- Distinción.
- Estado.
- Relación.
- Transformación.
- Restricción.
- Variación.
- Escala.
- Frontera.
- Observable.
- Coste.

No presupone espacio euclídeo, tres dimensiones, tiempo lineal, partículas, átomos, ADN, bloques, fuerzas conocidas, vida de carbono, cerebros ni objetivos humanos.

Gramáticas competidoras:

- Grafos que se reescriben.
- Campos/ecuaciones.
- Autómatas/redes.
- Partículas/interacciones.
- Híbridas mutadas.

Controles: presupuesto de supuestos, ablación, placebo, lesiones aleatorias, penalización por complejidad de descripción y genealogía.

## 9. Primario intocable y derivados

Un universo natural/primario:

- Crea su propio tiempo y espacio.
- No se puede parar.
- No se puede rebobinar.
- No se puede acelerar.
- No se puede tocar.
- Si se cierra el programa o se interrumpe su continuidad, ya no evoluciona de forma natural; quedan parámetros y registros.
- Relanzarlo sería otro universo, no continuar el mismo.

Los universos fértiles pueden enviarse al Laboratorio Somático como derivados manipulables. En derivados, pausar, acelerar, retroceder o hacer clic son intervenciones físicas que alteran la línea espacio-temporal, no controles de vídeo.

Niveles de contaminación:

- Emergencia pura.
- Ayuda inicial.
- Experimento controlado.
- Diseño directo.

## 10. Procedural, semillas y capas

Generación procedural por semillas y capas tipo Minecraft, esteroidada y aleatorizada, aplicando ciencia en cada capa, viable o fallable, complicándose más y más. Igual en NovaTerra.

Semillas jerárquicas:

maestra → gramática → sustrato → universo → estructura → sistema solar → cuerpo → región → organismo/suceso.

Derivación por capas con HMAC/BLAKE3 o equivalente, flujos independientes y reproducibilidad en derivados.

Capas ejemplo:

- Gramática y constantes.
- Campos y fuerzas.
- Estructura cósmica.
- Galaxias y cúmulos.
- Sistemas solares.
- Planetas y geología.
- Clima y océanos.
- Química y prebiótica.
- Vida y ecosistemas.
- Agentes, cultura y mentes.

Cada capa puede fallar: colapso, esterilidad, trivialidad, inestabilidad, química muerta, órbita inestable, energía sin gradiente útil, materia sin energía, información sin memoria física.

## 11. Texturas e imagen IA

Usar generación de imágenes IA para texturas HD con continuidad:

- NovaGenesis: relieve cósmico seamless, campos fértiles, vacío lila, materia azul, química dorada.
- NovaTerra: superficie planetaria seamless, océanos, continentes, desiertos, hielo, nubes.
- Somático: terreno WorldBox pixel-art suave, hierba, arena, agua, roca, bosque, nieve.
- Sprites: galaxia, cúmulo, agujero negro, agujero blanco, nebulosa, planeta fértil/químico/prebiótico.

La continuidad debe garantizarse por tile espejo o edición seamless real. Una textura bonita con cortes visibles no vale como mapa.

Las texturas deben estar en el repo/release. Si el código referencia `app/textures/*.webp`, esos archivos deben existir al clonar o el HTML suelto debe llevarlas embebidas.

## 12. Arquitectura técnica

Para el usuario, una sola aplicación. Por dentro, servicios y motores especializados.

- **Rust**: núcleo de simulación, semillas, grafos, planificación y rendimiento.
- **Python**: ciencia, adaptadores, LLM, análisis y experimentación rápida.
- **Julia**: modelos numéricos si aporta ventaja real.
- **C/C++/Fortran**: solo dentro de motores científicos existentes.
- **TypeScript + WebGPU/Canvas**: observatorio, Atlas 3D e interfaz.
- **PostgreSQL + PostGIS**: catálogo, mapa, genealogía y consultas espaciales.
- **Zarr/Parquet/Arrow**: campos y datos científicos grandes.
- **Docker**: aislar motores externos y reproducir experimentos.

No monolito pegado por parches. La app visual debe tener módulos limpios: estado, cámara, LOD, NovaGenesis, NovaTerra, Somático, Atlas, E66, texturas, controles y render solo de pestaña activa.

## 13. Ciencia integrada

Todo lo que sabemos hoy sobre ciencia y cosmología debe estar integrado, pero estructurado:

- Constantes y unidades.
- Ecuaciones.
- Datos observacionales.
- Modelos con dominio de validez.
- Incertidumbre.
- Literatura con evidencia y procedencia.
- Verificadores.
- Registro de predicciones.

No como texto suelto dentro de un LLM. Los LLM investigadores proponen, critican y conectan; las herramientas formales y simuladores comprueban.

Objetivo: descubrir, no inventar. Si aparece una partícula elemental teórica nueva, debe producir predicciones comprobables. Si aparece vida, debe superar criterios y refutaciones.

## 14. Criterios de aceptación visual

Gen2Z no se acepta como “bien” hasta que:

- NovaGenesis se parezca en sensación a WKD/Chunkbase 3D: mapa continuo, LOD, relieve, etiquetas, estructuras y detalle al acercar.
- NovaTerra planeta se parezca en sensación a Solar Smash: esfera, luz, atmósfera, impacto, daño y destrucción creíble.
- Somático se parezca en sensación a WorldBox: mundo pixel vivo, agentes, biomas, herramientas y desastres.
- Atlas esté dentro del mapa, no como lista suelta.
- E66 se vea como capa viva de impulsos/pesos, no solo barras.
- Todo objeto importante sea clicable con información.
- Zoom lejos/cerca cambie detalle y tipos visibles.
- Generar universo cambie el mundo de forma visible.
- No haya colores sin leyenda.
- No haya botones que no hagan nada.
- No haya paneles que parezcan imágenes sueltas.

## 15. Estado real a 2026-12-15

Lo construido hasta ahora:

- Repo privado GitHub: https://github.com/menderasystems-rgb/NovaGenesis
- Documentos 00–24 con visión, arquitectura, metagramática, especificaciones, auditorías y plan.
- Esquemas JSON y casos de juguete validados.
- Gen2Z-0 en Python: candidatos, fertilidad, Pareto, NovaTerra juguete, Atlas, extracción, Somático simple y E66 contra controles.
- Calibración/ablación y puerta GO condicionado a Gen2Z-1, NO-GO a primario/motores pesados/afirmaciones públicas.
- App visual HTML con NovaGenesis, NovaTerra, Somático, Atlas y E66.
- Texturas IA HD generadas e integradas en HTML suelto/zip.
- Auditoría completa en `docs/24-auditoria-completa-gen2z.md`.

Lo que todavía no cumple la vara:

- NovaGenesis no alcanza WKD/seedmap 3D.
- NovaTerra no alcanza Solar Smash.
- Somático no alcanza WorldBox.
- Texturas binarias no están en GitHub por límite del conector; sí en HTML/zip.
- Objetos LOD aún no tienen datos científicos completos.
- Elementos aún no tienen química real.
- REBOUND y motores científicos aún no están integrados.
- Vida emergente seria aún no está demostrada.

## 16. Orden de construcción recomendado

1. Reescribir app visual en módulos limpios, sin funciones duplicadas ni parches.
2. NovaGenesis LOD serio tipo WKD: chunks, relieve, biomas/campos, etiquetas, capas, búsqueda y objetos científicos.
3. NovaTerra planeta Solar Smash serio: esfera, rotación, atmósfera, impacto, partículas, daño por capas.
4. Somático WorldBox serio: terreno, agentes, biomas, elementos con propiedades, reacciones, ADN/ARN y desastres.
5. Atlas/E66 dentro del mapa.
6. Texturas en release oficial y repo.
7. Medición Gen2Z-1: 100 semillas nuevas, casos tramposos y puerta E66.
8. Adaptador REBOUND real.
9. Base científica con procedencia.
10. Solo después: primario continuo, motores pesados y afirmaciones públicas.

## 17. Referencias visuales y técnicas

- WKD World Explorer: https://wkd.gg/minecraft/world-explorer/?s=1.2gQyNi40vYjI0civ17hkAIAEv60B_tYIgPCF2iwAAQ4BAgQGBxMUFRcZICEiIwEA0bEE&latest=release
- Chunkbase Seed Map: https://www.chunkbase.com/apps/seed-map
- WorldBox: https://www.superworldbox.com/
- Solar Smash: https://play.google.com/store/apps/details?id=com.paradyme.solarsmash
- No Man's Sky: https://www.nomanssky.com/
- Spore: https://www.ea.com/games/spore
- Los Sims: https://www.ea.com/games/the-sims
- Minecraft: https://www.minecraft.net/
- Universe Sandbox: https://universesandbox.com/
- SpaceEngine: https://spaceengine.org/
- OpenSpace: https://www.openspaceproject.com/
- Celestia: https://celestiaproject.space/
- The Powder Toy: https://powdertoy.co.uk/
- REBOUND: https://github.com/hannorein/rebound
- Orekit: https://www.orekit.org/
- Basilisk: https://avslab.github.io/basilisk/
- climlab: https://climlab.readthedocs.io/
- Mesa: https://mesa.readthedocs.io/
- ASPECT: https://aspect.geodynamics.org/
- CESM: https://www.cesm.ucar.edu/

## 18. Regla final

Si una parte parece foto, panel o juguete de colores, no está terminada. Se rehace hasta que se sienta herramienta/juego científico vivo y hasta que Sr. Mendrek pueda mover, acercar, clicar, experimentar y entender qué está viendo sin que nadie se lo tenga que pintar mejor de lo que es.
