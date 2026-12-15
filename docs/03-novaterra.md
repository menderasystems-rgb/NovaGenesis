# NovaTerra

NovaTerra es el apartado de NovaGenesis limitado al **sistema solar**. Mismo principio y funcionamiento, distinta escala: descubrir cómo puede empezar y evolucionar un sistema planetario fértil.

Es el puente entre la física universal y la vida concreta. También es el campo de pruebas más cercano porque tenemos observaciones reales abundantes.

## Alcance

NovaTerra estudia la cadena completa:

**nube inicial → estrella → disco protoplanetario → planetas y lunas → atmósferas y océanos → geología y clima → química prebiótica → vida → ecosistemas → inteligencia.**

No se limita a recrear la Tierra actual. Busca qué condiciones hacen fértil a un sistema solar y qué caminos alternativos podrían producir vida y mentes.

## Dos ramas

### NovaTerra histórico

Reconstruye nuestro sistema solar y contrasta candidatos con observaciones:

- Masa, órbitas y composición de planetas y cuerpos menores.
- Formación de la Luna.
- Bombardeo de impactos.
- Atmósferas primitivas.
- Océanos y ciclo del carbono.
- Campo magnético y tectónica.
- Origen de la química prebiótica.
- Historia climática y biológica de la Tierra.

Su objetivo es descubrir qué condiciones fueron necesarias, cuáles fueron accidente y qué predicciones nuevas pueden comprobarse.

### NovaTerra generativo

Genera sistemas solares alternativos:

- Estrellas de distinto tipo y actividad.
- Discos con otra masa, composición y duración.
- Planetas en otras órbitas y resonancias.
- Lunas grandes, mundos oceánicos y atmósferas exóticas.
- Impactos, migraciones planetarias y catástrofes distintas.
- Químicas basadas en otros disolventes o elementos, si el sustrato lo permite.
- Sistemas solares dentro de universos candidatos de NovaGenesis.

## Genoma de sistema solar

Cada candidato puede representarse con parámetros como:

- Sustrato y leyes heredadas de NovaGenesis o física conocida.
- Masa y composición de la nube inicial.
- Momento angular y turbulencia.
- Tipo de estrella y evolución luminosa.
- Masa y vida del disco protoplanetario.
- Distribución de sólidos, volátiles y elementos pesados.
- Semillas planetarias y migración orbital.
- Impactos y captura de lunas.
- Atmósferas, océanos y ciclos geoquímicos.
- Actividad geológica y magnética.
- Aleatoriedad y antiestancamiento interno.

## Modelos que debe acoplar

NovaTerra no puede usar un único simulador para todo. Debe acoplar modelos por escala:

- Gravedad y dinámica orbital.
- Hidrodinámica y transferencia radiativa.
- Acreción y colisiones.
- Geofísica y tectónica.
- Clima y atmósferas.
- Geoquímica y océanos.
- Química prebiótica.
- Ecología y evolución.
- Agentes y cultura, si emergen.

La dificultad no es solo cada modelo: es el acoplamiento entre escalas sin perder conservación, incertidumbre ni coste computacional.

## Continuidad

Un sistema solar primario de NovaTerra sigue la misma regla que un universo primario:

- Crea su propio tiempo interno.
- No se pausa, rebobina, acelera ni se toca.
- Solo se observa pasivamente.
- Si se interrumpe su continuidad, termina como sistema natural.

Sus derivados pueden enviarse al Laboratorio Somático para cambiar órbitas, atmósferas, ADN, impactos o constantes y observar consecuencias.

## Por qué NovaTerra importa

1. Es comprobable contra datos reales.
2. Permite validar el bucle completo antes de escalar a universos.
3. Conecta cosmología, planetología, química y biología.
4. Puede descubrir condiciones de fertilidad planetaria no evidentes.
5. Ofrece mundos donde la vida interna puede emerger con presiones concretas.

## Salidas de NovaTerra

- Archivo de sistemas solares fértiles.
- Mapa de condiciones para atmósferas, océanos y química compleja.
- Genealogía de sistemas candidatos.
- Predicciones sobre nuestro sistema solar.
- Mundos derivados para el Laboratorio Somático.
- Candidatos a sistema solar primario.
- Registro de caminos estériles y catástrofes evolutivas.


## Integración con simuladores existentes

NovaTerra no debe reinventar desde cero lo que la ciencia ya simula bien. Debe tomar programas existentes de Tierra, planetas y sistema solar, esteroidarlos mediante acoplamiento, búsqueda autónoma y experimentación, y meterlos dentro de NovaGenesis junto al Laboratorio Somático.

La integración será por **adaptadores**, no copiando código a lo bruto dentro del repo. Cada motor externo conservará su licencia, versión, procedencia y límites.

### Candidatos por función

| Función | Candidatos a auditar | Papel en NovaTerra |
|---|---|---|
| Dinámica orbital y colisiones | REBOUND y motores N-body equivalentes | Órbitas, resonancias, impactos, migración y estabilidad |
| Geodinámica y tectónica | ASPECT y equivalentes | Convección, tectónica, evolución interior planetaria |
| Sistema Tierra y clima | CESM/E3SM y modelos equivalentes | Atmósfera, océanos, hielo, carbono y clima |
| Visualización e interacción | Celestia, OpenSpace y equivalentes abiertos | Navegación y representación, no núcleo científico |
| Sandbox comercial | Universe Sandbox como referencia de interacción | Inspiración de interfaz; no se incrusta código propietario |

La lista es de candidatos, no de dependencias aprobadas. Antes de integrar cualquiera hay que auditar licencia, API, rendimiento, reproducibilidad, formato de datos y mantenimiento.

### Aviso de licencias

El repo principal usa MIT, pero algunos motores científicos usan GPL u otras licencias. Por ejemplo, REBOUND se distribuye bajo GPL-3.0 y ASPECT bajo GPL v2 o posterior; CESM combina componentes con términos propios. Universe Sandbox es software comercial propietario.

Consecuencia práctica:

- No copiar código GPL o propietario dentro del núcleo MIT sin revisión legal y técnica.
- Ejecutar motores externos como procesos o servicios separados cuando convenga.
- Guardar adaptadores, configuración y procedencia en NovaGenesis.
- Registrar versión exacta y licencia de cada motor usado en un experimento.
- Sustituir un motor si su licencia impide el uso previsto.

### Bus de adaptadores

Cada simulador externo se conectará mediante un adaptador con contrato común:

- Estado inicial y unidades.
- Tiempo interno y paso de integración.
- Parámetros modificables.
- Variables observables.
- Incertidumbre y límites de validez.
- Semillas y aleatoriedad.
- Coste computacional.
- Formato de salida y genealogía.
- Licencia y versión.

NovaTerra podrá así acoplar órbitas con clima, geología con atmósfera, impactos con evolución y química con ecología sin que cada motor tenga que conocer a los demás.

### Esteroides sobre los simuladores

Lo nuevo no será solo ejecutar programas conocidos. Será:

1. Generar miles de sistemas solares candidatos.
2. Elegir automáticamente qué motor y fidelidad usar en cada escala.
3. Acoplar motores que normalmente viven separados.
4. Buscar anomalías y condiciones fértiles con E66.
5. Enviar derivados al Laboratorio Somático para intervenir y repetir.
6. Comparar rama histórica y generativa sin mezclar métricas.
7. Aprender qué configuraciones merecen cómputo serio.
8. Conectar sistemas solares alternativos con sustratos de NovaGenesis.

### Relación con NovaGenesis y el Laboratorio Somático

```text
NovaGenesis genera sustratos y universos
        ↓
NovaTerra genera y evalúa sistemas solares dentro de esos sustratos
        ↓
Un sistema solar primario evoluciona sin ser tocado
        ↓
Sus derivados pasan al Laboratorio Somático
        ↓
E66 y los LLM investigadores aprenden dónde mirar después
```

NovaTerra es, por tanto, el nivel sistema solar de NovaGenesis y el proveedor de mundos planetarios experimentables para el Laboratorio Somático.
