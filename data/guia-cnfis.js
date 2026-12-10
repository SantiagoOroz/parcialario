/* Guía de lectura completa: Física (cinemática, Newton, trabajo y energía) */
UTN.addGuide('cn-fis', [
  {
    id: 'g-cnfis-1',
    title: 'Magnitudes, unidades SI y conversiones',
    html: `
<p>La física mide cosas, y un número sin unidad no dice nada: "20" puede ser 20 metros, 20 segundos o 20 kilos. Por eso cada resultado tiene que venir con su unidad, y las unidades son parte del examen.</p>
<table><thead><tr><th>Magnitud</th><th>Símbolo</th><th>Unidad SI</th></tr></thead><tbody>
<tr><td>Posición y distancia</td><td>x, d</td><td>metro (m)</td></tr>
<tr><td>Tiempo</td><td>t</td><td>segundo (s)</td></tr>
<tr><td>Masa</td><td>m</td><td>kilogramo (kg)</td></tr>
<tr><td>Velocidad</td><td>v</td><td>metro por segundo (m/s)</td></tr>
<tr><td>Aceleración</td><td>a</td><td>metro por segundo al cuadrado (m/s<sup>2</sup>)</td></tr>
<tr><td>Fuerza y peso</td><td>F, P</td><td>newton (N), donde 1 N = 1 kg · m/s<sup>2</sup></td></tr>
<tr><td>Energía y trabajo</td><td>E, W</td><td>joule (J), donde 1 J = 1 N · m</td></tr>
</tbody></table>
<h3>Conversiones que siempre aparecen</h3>
<ul>
<li><b>km/h a m/s: dividir por 3,6.</b> Ejemplo: 90 km/h / 3,6 = 25 m/s.</li>
<li><b>m/s a km/h: multiplicar por 3,6.</b> Ejemplo: 20 m/s × 3,6 = 72 km/h.</li>
<li><b>minutos a segundos: multiplicar por 60.</b> 15 min = 900 s.</li>
<li><b>horas a segundos: multiplicar por 3600.</b> 0,25 h = 900 s.</li>
<li><b>km a m: multiplicar por 1000.</b> 18 km = 18000 m.</li>
</ul>
<div class="tip">Regla de oro: antes de reemplazar en una fórmula, pasá todos los datos al SI (m, s, kg, N). Casi todos los errores de parcial son de unidades, no de física.</div>
<h3>Masa no es peso</h3>
<p>La <b>masa</b> (kg) es la cantidad de materia y no cambia si cambiás de lugar. El <b>peso</b> (N) es la fuerza gravitatoria con la que un planeta atrae a esa masa: <b>P = m × g</b>, con g ≈ 9,8 m/s<sup>2</sup> en la Tierra. Un astronauta tiene la misma masa en la Luna, pero pesa menos, porque la gravedad lunar es más chica.</p>
<div class="warn">Error típico: escribir "el peso es 70" en vez de "70 kg" o "700 N". Si la respuesta habla de cuánta materia hay, va en kg; si habla de una fuerza, va en newton.</div>
<p>Cuando el enunciado usa g = 10 m/s<sup>2</sup> para simplificar, usalo tal cual. Si pide precisión, usá 9,8 m/s<sup>2</sup>. Leé qué valor pide antes de reemplazar.</p>
`
  },
  {
    id: 'g-cnfis-2',
    title: 'Cinemática I: movimiento rectilíneo uniforme (MRU)',
    html: `
<p>La <b>cinemática</b> describe cómo se mueve un cuerpo (dónde está, qué tan rápido va, cuánto tarda) sin preguntarse qué fuerzas lo causan. El caso más simple es el <b>MRU</b>: el cuerpo se mueve en línea recta y a <b>velocidad constante</b>. Eso significa que la aceleración es cero.</p>
<h3>Velocidad media</h3>
<p>La velocidad media es el cociente entre lo que se desplazó y el tiempo que tardó: <b>v = d / t</b>, con v en m/s, d en m y t en s. Si el cuerpo va siempre en el mismo sentido, d es la distancia recorrida.</p>
<pre class="code plain">v = d / t        →  d = v × t        →  t = d / v</pre>
<h3>Ecuación horaria del MRU</h3>
<p>Para saber <b>dónde está</b> en cada instante usamos la posición: <b>x = x<sub>0</sub> + v × t</b>. Acá x<sub>0</sub> es la posición de partida (muchas veces 0), y v tiene signo: positivo si va en el sentido elegido como positivo, negativo si va en sentido contrario.</p>
<table><thead><tr><th>Gráfico</th><th>Cómo se ve en el MRU</th></tr></thead><tbody>
<tr><td>Posición contra tiempo (x-t)</td><td>Una <b>recta</b>. Su pendiente es la velocidad.</td></tr>
<tr><td>Velocidad contra tiempo (v-t)</td><td>Una <b>línea horizontal</b>, porque la velocidad no cambia.</td></tr>
</tbody></table>
<h3>Ejemplo resuelto paso a paso</h3>
<p>Un auto viaja por una ruta recta a <b>72 km/h</b> constantes durante <b>15 minutos</b>. ¿Qué distancia recorre?</p>
<ol>
<li>Pasar la velocidad a m/s: 72 / 3,6 = <b>20 m/s</b>.</li>
<li>Pasar el tiempo a segundos: 15 × 60 = <b>900 s</b>.</li>
<li>Aplicar d = v × t: 20 × 900 = <b>18 000 m</b>.</li>
<li>Expresarlo en km: 18 000 / 1000 = <b>18 km</b>.</li>
</ol>
<p>Chequeo rápido: 72 km/h × 0,25 h = 18 km. Si te da lo mismo, está bien.</p>
<div class="tip">Si el tiempo viene en minutos o la velocidad en km/h, convertí primero. Si ponés 72 × 900 te da un número sin sentido.</div>
<div class="warn">Trampa: el signo de la velocidad indica el <b>sentido</b> del movimiento, no si el cuerpo está quieto. Una velocidad negativa es un movimiento en sentido contrario. Estar quieto es v = 0.</div>
`
  },
  {
    id: 'g-cnfis-3',
    title: 'Cinemática II: movimiento rectilíneo uniformemente variado (MRUV)',
    html: `
<p>En el <b>MRUV</b> la trayectoria es recta y la <b>aceleración es constante</b>. La velocidad cambia la misma cantidad en cada segundo. La aceleración se mide en m/s<sup>2</sup>: una aceleración de 2,5 m/s<sup>2</sup> significa que la velocidad sube 2,5 m/s cada segundo.</p>
<h3>Las ecuaciones</h3>
<table><thead><tr><th>Ecuación</th><th>Qué calcula</th></tr></thead><tbody>
<tr><td><b>v = v<sub>0</sub> + a × t</b></td><td>Velocidad final después de un tiempo t</td></tr>
<tr><td><b>x = x<sub>0</sub> + v<sub>0</sub> × t + 1/2 × a × t<sup>2</sup></b></td><td>Posición en el instante t</td></tr>
<tr><td><b>v<sup>2</sup> = v<sub>0</sub><sup>2</sup> + 2 × a × (x - x<sub>0</sub>)</b></td><td>Velocidad final sin conocer el tiempo</td></tr>
</tbody></table>
<p>Si el cuerpo <b>parte del reposo</b>, v<sub>0</sub> = 0 y x<sub>0</sub> = 0, y las fórmulas se simplifican a v = a × t y x = 1/2 × a × t<sup>2</sup>.</p>
<h3>Ejemplo A: arranque desde el reposo</h3>
<p>Un ciclista parte del reposo y acelera a <b>2,5 m/s<sup>2</sup></b> durante <b>8 s</b>.</p>
<ul>
<li>Velocidad a los 8 s: v = 0 + 2,5 × 8 = <b>20 m/s</b>.</li>
<li>Distancia en esos 8 s: x = 1/2 × 2,5 × 8<sup>2</sup> = 0,5 × 2,5 × 64 = <b>80 m</b>.</li>
<li>Tiempo para recorrer 50 m: 50 = 1/2 × 2,5 × t<sup>2</sup>, entonces t<sup>2</sup> = 40 y <b>t ≈ 6,32 s</b>.</li>
</ul>
<h3>Ejemplo B: frenado hasta detenerse</h3>
<p>Un auto va a <b>20 m/s</b> y frena con a = <b>-4 m/s<sup>2</sup></b> (el signo negativo indica que la velocidad disminuye).</p>
<ul>
<li>Tiempo hasta detenerse: 0 = 20 + (-4) × t, entonces t = -20 / -4 = <b>5 s</b>.</li>
<li>Distancia de frenado: x = 20 × 5 + 1/2 × (-4) × 25 = 100 - 50 = <b>50 m</b>.</li>
<li>Chequeo con la tercera ecuación: 0<sup>2</sup> = 20<sup>2</sup> + 2 × (-4) × x, entonces x = 400 / 8 = 50 m.</li>
</ul>
<p>Si la velocidad inicial fuera el <b>doble</b> (40 m/s) con la misma frenada, la distancia sería 40<sup>2</sup> / 8 = <b>200 m</b>. Cuatro veces más: la distancia de frenado crece con el cuadrado de la velocidad.</p>
<div class="warn">Trampas típicas: confundir x con v (la posición no es la velocidad), olvidar el 1/2 en la fórmula de posición, y olvidar que cuando el cuerpo se detiene la velocidad final es 0.</div>
<div class="exam">"En un MRUV la velocidad permanece constante" es <b>falso</b>: lo que permanece constante es la aceleración. La velocidad cambia.</div>
`
  },
  {
    id: 'g-cnfis-4',
    title: 'Caída libre y el papel de g',
    html: `
<p>La <b>caída libre</b> es un caso particular de MRUV: un cuerpo cae sin rozamiento (en el vacío o despreciando el aire) y su aceleración es la gravedad, <b>a = g</b>, dirigida hacia abajo. Cerca de la superficie terrestre, g ≈ 9,8 m/s<sup>2</sup> o, para simplificar, g = 10 m/s<sup>2</sup>.</p>
<p>Las ecuaciones son las del MRUV con a = g y, si la altura es h, reemplazando x por h:</p>
<pre class="code plain">v = g × t
h = 1/2 × g × t<sup>2</sup>
v<sup>2</sup> = 2 × g × h        (sin tiempo)</pre>
<h3>Lo que más sorprende en los parciales</h3>
<p>La velocidad con la que un cuerpo llega al piso <b>no depende de su masa</b>. Una piedra de 0,5 kg y una pelota de 2 kg que caen desde la misma altura llegan con la misma velocidad. Es la idea de que todo cae igual (sin aire). Si el enunciado dice "sin rozamiento", la masa no entra en el cálculo de la velocidad final.</p>
<h3>Ejemplo: piedra que cae desde 10 m</h3>
<p>Una piedra se suelta desde un edificio de 10 m (g = 10 m/s<sup>2</sup>):</p>
<ul>
<li>Velocidad al llegar: v<sup>2</sup> = 2 × 10 × 10 = 200, entonces <b>v ≈ 14,14 m/s</b>.</li>
<li>Tiempo de caída: 10 = 1/2 × 10 × t<sup>2</sup>, entonces t<sup>2</sup> = 2 y <b>t ≈ 1,41 s</b>.</li>
</ul>
<p>Si usás g = 9,8 m/s<sup>2</sup>, la velocidad sale v = √(2 × 9,8 × 10) = √196 = <b>14 m/s</b>: el resultado cambia un poco por el valor de g, no por la masa.</p>
<div class="tip">Caída libre hacia arriba (tiro vertical): la gravedad frena al cuerpo. La aceleración sigue siendo g, pero con signo contrario a la velocidad inicial. Es la misma situación que el frenado del MRUV, con a negativa.</div>
<div class="warn">Error típico: usar la masa para calcular la velocidad de caída, o poner a = 0 en la caída porque "ya no hay fuerza". Sin rozamiento, un cuerpo en caída libre tiene aceleración g de forma constante.</div>
`
  },
  {
    id: 'g-cnfis-5',
    title: 'Leyes de Newton: inercia, F = m × a y acción-reacción',
    html: `
<p>Las <b>leyes de Newton</b> relacionan las fuerzas con el movimiento. Son tres y las tenés que saber de memoria con sus fórmulas.</p>
<table><thead><tr><th>Ley</th><th>Enunciado</th><th>Fórmula o idea clave</th></tr></thead><tbody>
<tr><td><b>1.ª (Inercia)</b></td><td>Un cuerpo persevera en reposo o en movimiento rectilíneo uniforme, salvo que una fuerza neta lo cambie.</td><td>Si F<sub>neta</sub> = 0, entonces a = 0 (la velocidad no cambia).</td></tr>
<tr><td><b>2.ª (Fuerza y masa)</b></td><td>La aceleración es directamente proporcional a la fuerza neta e inversamente proporcional a la masa.</td><td><b>F = m × a</b>, con F en N, m en kg y a en m/s<sup>2</sup>.</td></tr>
<tr><td><b>3.ª (Acción y reacción)</b></td><td>Si A ejerce una fuerza sobre B, B ejerce sobre A otra de igual módulo, misma dirección y sentido opuesto.</td><td>F<sub>A→B</sub> = -F<sub>B→A</sub></td></tr>
</tbody></table>
<h3>Segunda ley con números</h3>
<p>Sobre un bloque de <b>4 kg</b> se aplica una fuerza neta de <b>20 N</b>. Despejando a de F = m × a: a = F / m = 20 N / 4 kg = <b>5 m/s<sup>2</sup></b>.</p>
<ul>
<li>Si la fuerza neta se duplica, la aceleración se duplica (proporcionalidad directa).</li>
<li>Si la masa se duplica con la misma fuerza, la aceleración se reduce a la mitad (proporcionalidad inversa).</li>
<li>Si la fuerza neta es cero, la aceleración es cero: el cuerpo sigue como estaba.</li>
</ul>
<div class="warn">Error típico: multiplicar en vez de dividir (20 × 4 = 80 no es la aceleración) o restar las masas y las fuerzas en lugar de usar la fórmula.</div>
<h3>Masa y peso en la segunda ley</h3>
<p>El peso es una fuerza, así que se escribe P = m × g. Un bloque de 4 kg en la Tierra pesa 4 × 9,8 = 39,2 N, y en la Luna pesa mucho menos, aunque su masa sigue siendo 4 kg.</p>
<div class="exam">Para una pregunta de tipo "¿qué pasa con la masa en la Luna?", la respuesta es que la masa no cambia. Lo que cambia es el peso.</div>
<p>Los contenidos de tipo "Verdadero o falso" sobre Newton suelen mezclar estas ideas: fuerza neta cero, masa constante, peso variable.</p>
`
  },
  {
    id: 'g-cnfis-6',
    title: 'Fuerza neta y acción-reacción: la trampa de "se anulan"',
    html: `
<p>Para aplicar la 2.ª ley hay que usar la <b>fuerza neta</b>, es decir, la suma de todas las fuerzas que actúan sobre <b>un mismo cuerpo</b>. Si varias fuerzas tienen el mismo sentido, se suman; si tienen sentidos opuestos, se restan.</p>
<pre class="code plain">Ejemplo: 30 N hacia la derecha y 12 N hacia la izquierda, sobre el mismo bloque
F_neta = 30 - 12 = 18 N hacia la derecha
a = F_neta / m</pre>
<h3>El par de acción y reacción</h3>
<p>La 3.ª ley dice que las dos fuerzas tienen <b>igual módulo y sentido opuesto</b>, pero actúan sobre <b>cuerpos distintos</b>. Por eso <b>nunca se anulan entre sí</b>: cada una actúa sobre un cuerpo diferente y no se suman para calcular la fuerza neta de ninguno.</p>
<table><thead><tr><th>Situación</th><th>Fuerza 1</th><th>Fuerza 2 (reacción)</th></tr></thead><tbody>
<tr><td>Una persona empuja una pared</td><td>La persona empuja la pared</td><td>La pared empuja a la persona</td></tr>
<tr><td>Un cohete expulsa gases</td><td>El cohete empuja los gases hacia atrás</td><td>Los gases empujan al cohete hacia adelante</td></tr>
<tr><td>Una cuerda tira de un bloque</td><td>La cuerda tira del bloque</td><td>El bloque tira de la cuerda</td></tr>
</tbody></table>
<div class="warn">Trampa de parcial: "las fuerzas de acción y reacción se anulan, por eso el cuerpo no se mueve". Falso. Se anulan solo si actúan sobre el mismo cuerpo. Como actúan sobre cuerpos distintos, cada uno se acelera según su propia fuerza neta.</div>
<h3>Qué hacer en un problema</h3>
<ol>
<li>Elegí <b>un cuerpo</b> y dibujá solo las fuerzas que actúan sobre él.</li>
<li>Sumá esas fuerzas (con signo según el sentido) para obtener la fuerza neta.</li>
<li>Aplicá F = m × a sobre ese cuerpo.</li>
<li>Si te preguntan por el otro cuerpo, repetí el procedimiento con sus fuerzas, no con la reacción que ya usaste.</li>
</ol>
<div class="tip">La fuerza de reacción existe aunque el cuerpo no se mueva. Un libro sobre una mesa empuja a la mesa con su peso y la mesa le responde con una fuerza igual hacia arriba. Esas dos fuerzas no hacen que el libro se acelere, porque actúan en cuerpos distintos y el libro está en equilibrio.</div>
`
  },
  {
    id: 'g-cnfis-7',
    title: 'Trabajo y energía cinética',
    html: `
<p>La <b>energía</b> es la capacidad de realizar trabajo. El <b>trabajo</b> (W) es la transferencia de energía que produce una fuerza al desplazar un cuerpo. Se mide en joules (J), donde 1 J = 1 N · m = 1 kg · m<sup>2</sup>/s<sup>2</sup>.</p>
<h3>Energía cinética</h3>
<p>La energía que tiene un cuerpo por estar en movimiento es <b>E<sub>c</sub> = 1/2 × m × v<sup>2</sup></b>. Depende de la masa (en kg) y del <b>cuadrado</b> de la velocidad (en m/s).</p>
<ul>
<li>Si se duplica la masa y la velocidad no cambia, la energía cinética se duplica.</li>
<li>Si se duplica la <b>velocidad</b>, la energía cinética se multiplica por 4 (porque v<sup>2</sup> se multiplica por 4).</li>
</ul>
<h3>Ejemplo: pelota de 2 kg a 3 m/s</h3>
<p>E<sub>c</sub> = 1/2 × 2 × 3<sup>2</sup> = 1 × 9 = <b>9 J</b>. Si te olvidás el 1/2 te da 18 J; si no elevás la velocidad al cuadrado te da 6 J. Son los dos errores más comunes.</p>
<h3>Teorema del trabajo y la energía</h3>
<p>El trabajo de la fuerza <b>neta</b> sobre un cuerpo es igual a la variación de su energía cinética: <b>W<sub>neto</sub> = E<sub>c final</sub> - E<sub>c inicial</sub></b>. Si el cuerpo frena, la energía cinética baja y el trabajo neto es negativo.</p>
<h3>Ejemplo: ciclista que frena</h3>
<p>Un ciclista con su bici tiene una masa total de <b>80 kg</b> y va a <b>36 km/h</b> (= 10 m/s). Frena hasta quedar a <b>5 m/s</b>.</p>
<ul>
<li>E<sub>c</sub> inicial = 1/2 × 80 × 10<sup>2</sup> = <b>4000 J</b>.</li>
<li>E<sub>c</sub> a 5 m/s = 1/2 × 80 × 5<sup>2</sup> = <b>1000 J</b>.</li>
<li>La energía que se perdió es 4000 - 1000 = <b>3000 J</b>. Al bajar la velocidad a la mitad, la energía cinética baja a la cuarta parte.</li>
</ul>
<div class="warn">Signo: el trabajo de los frenos sobre la bici es <b>-3000 J</b> (negativo, porque les quita energía). "3000 J" es el módulo, la energía disipada como calor en los frenos. Si el parcial pide el trabajo, poné el signo.</div>
`
  },
  {
    id: 'g-cnfis-8',
    title: 'Energía potencial y conservación de la energía mecánica',
    html: `
<p>La <b>energía potencial gravitatoria</b> es la energía que tiene un cuerpo por estar a cierta altura: <b>E<sub>p</sub> = m × g × h</b>, con m en kg, g en m/s<sup>2</sup> y h en metros. Se mide en joules y depende de la altura elegida como referencia (el nivel cero, muchas veces el piso).</p>
<p>La <b>energía mecánica</b> es la suma de las dos: <b>E<sub>m</sub> = E<sub>c</sub> + E<sub>p</sub></b>.</p>
<table><thead><tr><th>Situación</th><th>Lo que pasa con la energía</th></tr></thead><tbody>
<tr><td>Un cuerpo que cae sin rozamiento</td><td>La E<sub>p</sub> baja y la E<sub>c</sub> sube en la misma cantidad. E<sub>m</sub> se mantiene.</td></tr>
<tr><td>Un cuerpo que sube</td><td>La E<sub>c</sub> baja y la E<sub>p</sub> sube.</td></tr>
<tr><td>Un cuerpo que cae con rozamiento</td><td>E<sub>m</sub> final es menor que la inicial: parte se transforma en calor.</td></tr>
</tbody></table>
<h3>Principio de conservación</h3>
<p>Sin rozamiento, E<sub>m</sub> inicial = E<sub>m</sub> final. Con rozamiento, la energía mecánica disminuye, pero la <b>energía total se conserva</b>: solo cambia de forma. Es un error muy común decir que "la energía total se pierde".</p>
<h3>Ejemplo: piedra de 0,5 kg desde 10 m</h3>
<p>Sin rozamiento, con g = 10 m/s<sup>2</sup>:</p>
<ul>
<li>Arriba: E<sub>p</sub> = 0,5 × 10 × 10 = <b>50 J</b>, y E<sub>c</sub> = 0 porque está quieta.</li>
<li>Justo antes de tocar el piso: toda la E<sub>p</sub> pasó a E<sub>c</sub>, entonces E<sub>c</sub> = <b>50 J</b>.</li>
<li>Velocidad final: 1/2 × 0,5 × v<sup>2</sup> = 50, entonces v<sup>2</sup> = 200 y <b>v ≈ 14,14 m/s</b>.</li>
</ul>
<p>Notá que la velocidad final no depende de la masa: v = √(2 × g × h).</p>
<div class="tip">Método para problemas de conservación: (1) escribí E<sub>m</sub> del estado inicial; (2) escribí E<sub>m</sub> del estado final; (3) igualalas si no hay rozamiento; (4) despejá la incógnita.</div>
<div class="exam">"Una piedra que cae desde una altura h llega al piso con una velocidad que depende de la masa": <b>falso</b>. Sin rozamiento, la velocidad depende solo de g y de h.</div>
`
  },
  {
    id: 'g-cnfis-9',
    title: 'Método para resolver problemas, paso a paso',
    html: `
<p>Los problemas de física se resuelven casi siempre con el mismo esquema. Si lo seguís en orden, evitás la mayoría de los errores. Lo que más pesa en la nota no es memorizar fórmulas, sino saber cuál usar y por qué.</p>
<h3>Los seis pasos</h3>
<ol>
<li><b>Elegí el marco de referencia</b>: definí el nivel cero (h = 0) y cuál es el sentido positivo.</li>
<li><b>Pasá todos los datos al SI</b>: m, s, kg, m/s, N.</li>
<li><b>Identificá el tipo de movimiento o de energía</b>: MRU, MRUV, caída libre, conservación de la energía, trabajo.</li>
<li><b>Escribí la ecuación del estado inicial</b> (o las ecuaciones del movimiento).</li>
<li><b>Igualá con el estado final</b> si hay conservación, o despejá directamente.</li>
<li><b>Despejá la incógnita, calculá y verificá las unidades</b>. Si el resultado está en kg cuando debía ser m/s, algo falló.</li>
</ol>
<h3>Qué NO entra en el cálculo</h3>
<p>Algunos datos son distractores. En energía de caída libre, la masa no entra en la velocidad final; en MRU, la aceleración es cero; y la gravedad no es "100" (el valor es 9,8 o 10 m/s<sup>2</sup>). Para reconocerlos, preguntate si el dato cambia la respuesta según la fórmula que vas a usar.</p>
<h3>Ejemplo de verificación de unidades</h3>
<p>Calculás una energía y te da 12 kg · m<sup>2</sup>/s<sup>2</sup>. Eso es joules, está bien. Si calculás una velocidad y te da 4 kg, algo está mal: la masa no es una velocidad. Revisá la fórmula antes de seguir.</p>
<div class="tip">Antes de entregar, pensá si el resultado tiene sentido: una pelota de 2 kg que va a 3 m/s no puede tener 10 000 J de energía cinética. Un orden de magnitud correcto ya te protege de muchos errores.</div>
<div class="warn">Error de método frecuente: sumar magnitudes que no se pueden sumar (masa más velocidad) o usar g = 100 porque "es más fácil". Usá el valor que dice el enunciado o 9,8 / 10 m/s<sup>2</sup>.</div>
`
  },
  {
    id: 'g-cnfis-10',
    title: 'Errores típicos y trampas de parcial',
    html: `
<p>Estas son las trampas que más se repiten en los ejercicios de la materia. Revisalas antes de cada simulacro: son las que más puntos hacen perder, aunque el resto del problema esté bien.</p>
<table><thead><tr><th>Trampa</th><th>Lo que pasa</th><th>Cómo evitarla</th></tr></thead><tbody>
<tr><td>Confundir km/h con m/s</td><td>Velocidades diez veces o más grandes de lo real</td><td>Dividir por 3,6 para pasar de km/h a m/s</td></tr>
<tr><td>Usar la velocidad sin cuadrado en la energía</td><td>Se subestima la E<sub>c</sub></td><td>E<sub>c</sub> = 1/2 × m × v<sup>2</sup>, siempre al cuadrado</td></tr>
<tr><td>Olvidar el 1/2</td><td>Doble de energía cinética o de posición</td><td>Escribir la fórmula completa antes de reemplazar</td></tr>
<tr><td>Decir que la masa cambia en la Luna</td><td>La masa es la misma; lo que cambia es el peso</td><td>Masa en kg, peso en N</td></tr>
<tr><td>Decir que acción y reacción se anulan</td><td>Actúan sobre cuerpos distintos</td><td>Calcular la fuerza neta sobre un solo cuerpo</td></tr>
<tr><td>Decir que la energía total se pierde</td><td>Con rozamiento baja la mecánica, no la total</td><td>Hablar de transformación de energía</td></tr>
<tr><td>Creer que la velocidad de caída depende de la masa</td><td>Resultado incorrecto en caída libre</td><td>v = √(2 × g × h), sin m</td></tr>
<tr><td>Mezclar posición con velocidad</td><td>Se usa x donde va v, o al revés</td><td>x = dónde está; v = qué tan rápido y hacia dónde</td></tr>
</tbody></table>
<div class="warn">Trampa del signo: en un frenado, la aceleración es negativa y el trabajo de la fuerza que frena es negativo. Si te piden "cuánto trabajo hacen los frenos", el signo importa.</div>
<h3>Trampas de los ejercicios de verdadero o falso</h3>
<ul>
<li>"Si no actúa fuerza neta, el cuerpo se frena solo": <b>falso</b>. Sin fuerza neta, la velocidad no cambia.</li>
<li>"Un cuerpo en movimiento tiene energía cinética aunque sea lento": <b>verdadero</b>, pero la energía es muy chica si la velocidad es baja.</li>
<li>"La energía se mide en newton": <b>falso</b>, se mide en joules.</li>
</ul>
<div class="tip">Para las preguntas de clasificación (qué predomina, cinética o potencial): si el cuerpo está alto y quieto, predomina la potencial; si está bajo y rápido, predomina la cinética.</div>
`
  },
  {
    id: 'g-cnfis-11',
    title: 'Cómo estudiarla y repaso final',
    html: `
<h3>Cómo organizar el estudio</h3>
<ol>
<li><b>Primero las unidades y las conversiones.</b> Si las dominás, la mitad de los errores desaparecen.</li>
<li><b>Después la cinemática.</b> MRU y MRUV son la base de todo lo demás. Hacé los dos ejemplos con frenado y con arranque desde el reposo hasta que te salgan sin mirar.</li>
<li><b>Luego Newton.</b> Practicá elegir un cuerpo y calcular su fuerza neta antes de aplicar F = m × a.</li>
<li><b>Por último energía.</b> Trabajo, energía cinética, potencial y conservación van juntos: resolvé cada problema con la misma plantilla de seis pasos.</li>
<li><b>Hacé simulacros cronometrados.</b> La app tiene un simulacro de Física de 30 minutos con 8 ejercicios de opción múltiple, verdadero o falso y completar.</li>
</ol>
<h3>Repaso final</h3>
<table><thead><tr><th>Tema</th><th>Fórmula clave</th><th>Unidad</th><th>Recordá</th></tr></thead><tbody>
<tr><td>Velocidad media</td><td>v = d / t</td><td>m/s</td><td>Pasá km/h dividiendo por 3,6</td></tr>
<tr><td>MRU</td><td>x = x<sub>0</sub> + v × t</td><td>m</td><td>Aceleración cero; gráfico x-t es una recta</td></tr>
<tr><td>MRUV</td><td>v = v<sub>0</sub> + a × t; x = x<sub>0</sub> + v<sub>0</sub> × t + 1/2 × a × t<sup>2</sup></td><td>m/s y m</td><td>a es constante, la velocidad cambia</td></tr>
<tr><td>2.ª ley de Newton</td><td>F = m × a</td><td>N</td><td>Usar la fuerza neta sobre un cuerpo</td></tr>
<tr><td>Peso</td><td>P = m × g</td><td>N</td><td>La masa no cambia; el peso sí</td></tr>
<tr><td>Energía cinética</td><td>E<sub>c</sub> = 1/2 × m × v<sup>2</sup></td><td>J</td><td>La velocidad va al cuadrado</td></tr>
<tr><td>Energía potencial</td><td>E<sub>p</sub> = m × g × h</td><td>J</td><td>Depende de la altura de referencia</td></tr>
<tr><td>Conservación</td><td>E<sub>m</sub> inicial = E<sub>m</sub> final</td><td>J</td><td>Vale sin rozamiento</td></tr>
<tr><td>Teorema del trabajo</td><td>W<sub>neto</sub> = ΔE<sub>c</sub></td><td>J</td><td>El signo del trabajo indica si gana o pierde energía</td></tr>
</tbody></table>
<div class="exam">Antes de cerrar un problema, revisá cuatro cosas: unidades en SI, fórmula correcta, signo coherente con el sentido elegido y un orden de magnitud razonable.</div>
`
  }
]);
