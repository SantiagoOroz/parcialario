/* Guía de lectura completa: Probabilidad y Estadística (prof. Guillermo Quiroga) */
(function () {
  const G = (k, s) => (window.UTN && UTN.viz && UTN.viz[k] ? UTN.viz[k](s) : '');

  UTN.addGuide('pye', [
    {
      id: 'g-pye-1',
      title: 'Conceptos básicos: población, muestra y variables',
      html: `
<p>La <b>estadística</b> es la disciplina que recolecta, organiza, resume, presenta y analiza datos para sacar conclusiones y <b>tomar decisiones</b>. Se divide en dos grandes ramas:</p>
<ul>
  <li><b>Estadística descriptiva:</b> describe lo que pasa en los datos que tenemos (tablas, gráficos, promedios, dispersión). Es todo lo de la Unidad 1.</li>
  <li><b>Estadística inferencial:</b> a partir de una <i>muestra</i> saca conclusiones sobre toda la <i>población</i>, con un margen de error medido con probabilidad (estimación, intervalos de confianza).</li>
</ul>
<h3>Vocabulario que tenés que manejar</h3>
<table>
<tr><th>Concepto</th><th>Definición</th><th>Ejemplo (encuesta en la entrada del cine, Act. 1)</th></tr>
<tr><td><b>Población</b></td><td>Conjunto total de elementos que tienen la característica que se estudia.</td><td>Todas las personas que van a ese cine.</td></tr>
<tr><td><b>Muestra</b></td><td>Subconjunto de la población que efectivamente se observa. Debe ser <i>representativa</i>.</td><td>Las 32 personas encuestadas esa noche.</td></tr>
<tr><td><b>Individuo / unidad</b></td><td>Cada elemento sobre el que se toma el dato.</td><td>Martín, Sergio, Ana…</td></tr>
<tr><td><b>Variable</b></td><td>Característica que se observa y que puede tomar distintos valores.</td><td>Edad, peso, altura, marca de auto.</td></tr>
<tr><td><b>Dato</b></td><td>Valor concreto de la variable en un individuo.</td><td>Edad de Sergio = 34.</td></tr>
<tr><td><b>Parámetro</b></td><td>Medida que describe a la <b>población</b> (se suele desconocer). Letras griegas: μ, σ, p.</td><td>Edad media de todos los espectadores.</td></tr>
<tr><td><b>Estadístico</b></td><td>Medida calculada en la <b>muestra</b>. Letras latinas: x̄, s, p̂.</td><td>Edad media de los 32 encuestados.</td></tr>
</table>
<div class="tip"><p>Pensalo así: el <b>parámetro</b> es lo que querés saber; el <b>estadístico</b> es lo que podés calcular. La inferencia usa el segundo para estimar el primero.</p></div>
<h3>¿Censo o muestra?</h3>
<p>Un <b>censo</b> observa a toda la población (ej.: censo nacional). Se usa una <b>muestra</b> cuando la población es muy grande, el estudio es caro o lento, o la observación destruye el elemento (probar la vida útil de válvulas: si las probás todas, no te queda ninguna para vender).</p>
<div class="warn"><p>Confundir “muestra” con “cualquier grupo”. Si encuestás solo a tus amigos sobre su deporte favorito, la muestra está <b>sesgada</b>: no representa a la población.</p></div>
<div class="exam"><p><b>Consigna típica:</b> “Identificá población, muestra, unidad y variable: se pidió a 32 estudiantes de la Universidad, seleccionados al azar, que dijeran cuántas horas durmieron la noche anterior.”</p>
<p><b>Respuesta:</b> Población: todos los estudiantes de la Universidad. Muestra: los 32 elegidos al azar. Unidad: cada estudiante. Variable: horas dormidas la noche anterior (cuantitativa discreta si se registran horas enteras; continua en sentido estricto).</p></div>`
    },
    {
      id: 'g-pye-2',
      title: 'Tipos de variables y qué gráfico usar',
      html: `
<p>Antes de hacer cualquier tabla o cuenta, <b>clasificá la variable</b>: de eso depende qué tabla, qué gráfico y qué medidas tienen sentido.</p>
<pre class="code plain">Variable
├── Cualitativa (atributo, se expresa con palabras)
│   ├── Nominal: sin orden        → color de ojos, marca de auto, comida favorita
│   └── Ordinal: con orden        → nivel (bajo/medio/alto), tamaño (chico/mediano/grande)
└── Cuantitativa (se expresa con números que se pueden operar)
    ├── Discreta: valores aislados (se cuentan)  → goles, hijos, alumnos, acciones vendidas
    └── Continua: cualquier valor en un intervalo (se miden) → peso, altura, temperatura, tiempo</pre>
<h3>Clasificación de las variables de las actividades</h3>
<table>
<tr><th>Variable</th><th>Tipo</th><th>Por qué</th></tr>
<tr><td>Comida favorita, profesión, color de ojos</td><td>Cualitativa nominal</td><td>Son categorías sin orden.</td></tr>
<tr><td>Goles de tu equipo, alumnos del instituto, hijos de 50 familias, acciones vendidas por día</td><td>Cuantitativa discreta</td><td>Se cuentan: no existe 2,5 goles.</td></tr>
<tr><td>Temperatura cada hora, diámetro de ruedas, peso y cilindrada de un auto, duración de un auto</td><td>Cuantitativa continua</td><td>Se miden con un instrumento; entre dos valores siempre hay otro.</td></tr>
<tr><td>Coeficiente intelectual</td><td>Cuantitativa (se trata como continua)</td><td>Es un puntaje numérico en una escala.</td></tr>
<tr><td>Marca y color de un auto</td><td>Cualitativa nominal</td><td>Categorías.</td></tr>
</table>
<div class="warn"><p>Que algo se escriba con números <b>no lo hace cuantitativo</b>: el DNI, el código postal o el número de camiseta son cualitativos (no tiene sentido promediarlos).</p></div>
<h3>Qué gráfico corresponde</h3>
<table>
<tr><th>Tipo de variable</th><th>Gráficos adecuados</th><th>Medidas que tienen sentido</th></tr>
<tr><td>Cualitativa nominal</td><td>Barras separadas, sectores (torta)</td><td>Moda, frecuencias y porcentajes</td></tr>
<tr><td>Cualitativa ordinal</td><td>Barras (respetando el orden)</td><td>Moda, mediana</td></tr>
<tr><td>Cuantitativa discreta</td><td>Bastones / barras finas, polígono de frecuencias, escalonado para F<sub>i</sub></td><td>Todas: media, mediana, moda, cuartiles, dispersión</td></tr>
<tr><td>Cuantitativa continua (agrupada)</td><td>Histograma (barras pegadas), polígono, ojiva, diagrama de caja</td><td>Todas, con fórmulas para datos agrupados</td></tr>
</table>
${G('bar', { labels: ['FOCUS', 'STRADA', 'VENTO', 'TUCSON', 'KA', 'GOL', 'CORSA', 'COROLLA', 'CIVIC', 'VERSA'], f: [45, 33, 29, 40, 54, 58, 47, 61, 37, 43], caption: 'Ventas por modelo (Act. 1a): variable cualitativa → barras separadas.' })}
<div class="tip"><p>Las barras del <b>histograma van pegadas</b> porque los intervalos son contiguos (la variable es continua). En un gráfico de barras para cualitativas van <b>separadas</b> porque las categorías no se tocan.</p></div>`
    },
    {
      id: 'g-pye-3',
      title: 'Tablas de frecuencia (datos sin agrupar)',
      html: `
<p>Cuando la variable toma pocos valores distintos (discreta), se arma una tabla con cada valor x<sub>i</sub> y sus frecuencias.</p>
<table>
<tr><th>Columna</th><th>Nombre</th><th>Cómo se calcula</th></tr>
<tr><td>f<sub>i</sub></td><td>Frecuencia absoluta</td><td>Cuántas veces aparece x<sub>i</sub>. Σf<sub>i</sub> = n</td></tr>
<tr><td>F<sub>i</sub></td><td>Frecuencia absoluta acumulada</td><td>F<sub>i</sub> = F<sub>i−1</sub> + f<sub>i</sub>. La última = n</td></tr>
<tr><td>h<sub>i</sub></td><td>Frecuencia relativa</td><td>h<sub>i</sub> = f<sub>i</sub> / n. Σh<sub>i</sub> = 1</td></tr>
<tr><td>H<sub>i</sub></td><td>Relativa acumulada</td><td>H<sub>i</sub> = F<sub>i</sub> / n. La última = 1</td></tr>
<tr><td>%</td><td>Porcentaje</td><td>h<sub>i</sub> · 100</td></tr>
</table>
<div class="exam"><p><b>Act. 2, ej. 1:</b> 32 estudiantes dijeron cuántas horas durmieron: 5;6;6;8;7;7;9;5;4;8;11;6;7;8;7;8;8;7;8;10;8;9;7;9;10;8;9;9;10;6;5;6. Armar la tabla de frecuencias.</p>
<p><b>Paso 1 — Ordenar:</b> 4 · 5 5 5 · 6 6 6 6 6 · 7 7 7 7 7 7 · 8 8 8 8 8 8 8 8 · 9 9 9 9 9 · 10 10 10 · 11</p>
<p><b>Paso 2 — Contar y completar:</b></p>
<table class="ftab">
<tr><th>x<sub>i</sub></th><th>f<sub>i</sub></th><th>F<sub>i</sub></th><th>h<sub>i</sub></th><th>H<sub>i</sub></th><th>%</th></tr>
<tr><td>4</td><td>1</td><td>1</td><td>0,031</td><td>0,031</td><td>3,1</td></tr>
<tr><td>5</td><td>3</td><td>4</td><td>0,094</td><td>0,125</td><td>9,4</td></tr>
<tr><td>6</td><td>5</td><td>9</td><td>0,156</td><td>0,281</td><td>15,6</td></tr>
<tr><td>7</td><td>6</td><td>15</td><td>0,188</td><td>0,469</td><td>18,8</td></tr>
<tr><td>8</td><td>8</td><td>23</td><td>0,250</td><td>0,719</td><td>25,0</td></tr>
<tr><td>9</td><td>5</td><td>28</td><td>0,156</td><td>0,875</td><td>15,6</td></tr>
<tr><td>10</td><td>3</td><td>31</td><td>0,094</td><td>0,969</td><td>9,4</td></tr>
<tr><td>11</td><td>1</td><td>32</td><td>0,031</td><td>1</td><td>3,1</td></tr>
<tr><td><b>Total</b></td><td><b>32</b></td><td></td><td><b>1</b></td><td></td><td><b>100</b></td></tr>
</table>
<p><b>Interpretación:</b> el valor más frecuente es 8 horas (25 % de los estudiantes). H = 0,469 en x = 7 significa que el 46,9 % durmió 7 horas o menos.</p></div>
${G('bar', { labels: ['4', '5', '6', '7', '8', '9', '10', '11'], f: [1, 3, 5, 6, 8, 5, 3, 1], caption: 'Horas de sueño: variable discreta → bastones/barras finas.' })}
<div class="tip"><p>Controles para no equivocarte: la columna f<sub>i</sub> suma n; la última F<sub>i</sub> es n; la última H<sub>i</sub> es 1 (o 100 %). Si no te da, contaste mal un valor.</p></div>
<div class="warn"><p>Redondear h<sub>i</sub> y después sumar puede dar 0,999 o 1,001. Es normal: anotá el total como 1. Para H<sub>i</sub> conviene hacer F<sub>i</sub>/n en lugar de sumar h redondeadas.</p></div>
<h3>Cómo leer una tabla al revés</h3>
<p>Si te dan un gráfico (Act. 1a ej. 3, Act. 4 ej. 1) hacés el camino inverso: leés cada f<sub>i</sub> de la altura de la barra, sumás para obtener n y completás el resto. Y además se pide “redactar el enunciado”: describí población, variable y qué se midió.</p>`
    },
    {
      id: 'g-pye-4',
      title: 'Datos agrupados en intervalos de clase',
      html: `
<p>Cuando la variable es continua o hay muchos valores distintos (vida útil de 90 válvulas, sueldos), se agrupan los datos en <b>intervalos de clase</b>.</p>
<h3>Receta paso a paso</h3>
<ol>
<li><b>Rango:</b> R = x<sub>máx</sub> − x<sub>mín</sub>.</li>
<li><b>Número de clases (Sturges):</b> k = 1 + 3,322 · log<sub>10</sub>(n). Se redondea (generalmente hacia arriba); suelen usarse entre 5 y 15 clases.</li>
<li><b>Amplitud:</b> A = R / k, redondeada <b>hacia arriba</b> a un valor cómodo, para que las clases cubran todos los datos (k · A ≥ R).</li>
<li><b>Límites:</b> la primera clase empieza en x<sub>mín</sub> (o un valor redondo un poco menor): [L<sub>i</sub> ; L<sub>s</sub>). Cada límite superior es el inferior de la siguiente.</li>
<li><b>Marca de clase:</b> x<sub>i</sub> = (L<sub>i</sub> + L<sub>s</sub>) / 2. Representa a todos los datos de esa clase en los cálculos.</li>
<li><b>Contar</b> cuántos datos caen en cada intervalo (f<sub>i</sub>) y completar F<sub>i</sub>, h<sub>i</sub>, H<sub>i</sub>.</li>
</ol>
<div class="exam"><p><b>Act. 1, ej. 4 (válvulas, n = 90):</b> mínimo 405 h, máximo 779 h.</p>
<p>R = 779 − 405 = 374 h.<br>k = 1 + 3,322 · log(90) = 1 + 3,322 · 1,954 = 7,49 → <b>8 clases</b>.<br>A = 374 / 8 = 46,75 → <b>47 h</b> (8 · 47 = 376 ≥ 374 ✓).</p>
<p>Clases: [405;452) [452;499) [499;546) [546;593) [593;640) [640;687) [687;734) [734;781). Marcas: 428,5 · 475,5 · 522,5 · …</p>
<p>Después contás los 90 datos en cada clase (conviene ordenar primero o ir tachando) y hacés el histograma.</p></div>
<div class="warn"><p>Errores típicos: amplitud redondeada hacia abajo (el máximo queda afuera); clases solapadas como 405–452 y 452–499 sin aclarar dónde va el 452 (convención: <b>cerrado a la izquierda, abierto a la derecha</b>, [ ; )); olvidar que la última clase debe incluir el máximo.</p></div>
<h3>Ejemplo con tabla ya agrupada (Act. 2, altura de 500 empleados)</h3>
<table class="ftab">
<tr><th>Altura (cm)</th><th>x<sub>i</sub></th><th>f<sub>i</sub></th><th>F<sub>i</sub></th><th>h<sub>i</sub></th><th>H<sub>i</sub></th></tr>
<tr><td>[150;160)</td><td>155</td><td>78</td><td>78</td><td>0,156</td><td>0,156</td></tr>
<tr><td>[160;170)</td><td>165</td><td>145</td><td>223</td><td>0,290</td><td>0,446</td></tr>
<tr><td>[170;180)</td><td>175</td><td>229</td><td>452</td><td>0,458</td><td>0,904</td></tr>
<tr><td>[180;190)</td><td>185</td><td>40</td><td>492</td><td>0,080</td><td>0,984</td></tr>
<tr><td>[190;200)</td><td>195</td><td>8</td><td>500</td><td>0,016</td><td>1</td></tr>
</table>
${G('hist', { classes: [[150, 160], [160, 170], [170, 180], [180, 190], [190, 200]], f: [78, 145, 229, 40, 8], poly: true, xlabel: 'Altura (cm)', caption: 'Histograma con polígono de frecuencias (une las marcas de clase).' })}
<h3>Otros gráficos para datos agrupados</h3>
<ul>
<li><b>Polígono de frecuencias:</b> une los puntos (marca de clase, f<sub>i</sub>).</li>
<li><b>Ojiva:</b> une (límite superior, F<sub>i</sub>); siempre creciente, sirve para leer mediana y cuartiles gráficamente.</li>
</ul>`
    },
    {
      id: 'g-pye-5',
      title: 'Medidas de tendencia central: media, mediana y moda',
      html: `
<p>Resumen el conjunto de datos en un único valor “típico”.</p>
<table>
<tr><th></th><th>Datos sueltos</th><th>Tabla con frecuencias</th><th>Datos agrupados</th></tr>
<tr><td><b>Media x̄</b></td><td>Σx / n</td><td>Σx<sub>i</sub>·f<sub>i</sub> / n</td><td>Σ(marca·f<sub>i</sub>) / n</td></tr>
<tr><td><b>Mediana Me</b></td><td>Valor central de los datos ordenados. n impar: posición (n+1)/2. n par: promedio de las posiciones n/2 y n/2+1.</td><td>Primer x<sub>i</sub> con F<sub>i</sub> ≥ n/2 (si F<sub>i</sub> = n/2 justo, promediar con el siguiente)</td><td>Me = L<sub>i</sub> + (n/2 − F<sub>i−1</sub>) / f<sub>i</sub> · A</td></tr>
<tr><td><b>Moda Mo</b></td><td>El que más se repite</td><td>x<sub>i</sub> de mayor f<sub>i</sub></td><td>Mo = L<sub>i</sub> + d<sub>1</sub>/(d<sub>1</sub>+d<sub>2</sub>) · A (Czuber)</td></tr>
</table>
<p>En las fórmulas agrupadas: L<sub>i</sub> = límite inferior de la clase mediana/modal, F<sub>i−1</sub> = acumulada de la clase anterior, f<sub>i</sub> = frecuencia de la clase, A = amplitud, d<sub>1</sub> = f<sub>modal</sub> − f<sub>anterior</sub>, d<sub>2</sub> = f<sub>modal</sub> − f<sub>siguiente</sub>.</p>
<div class="exam"><p><b>Horas de sueño (tabla de la sección 3):</b> Σx·f = 4·1 + 5·3 + 6·5 + 7·6 + 8·8 + 9·5 + 10·3 + 11·1 = 241 → x̄ = 241/32 = <b>7,53 h</b>. n/2 = 16: F llega a 15 en x=7 y a 23 en x=8, así que los datos 16.º y 17.º valen 8 → <b>Me = 8</b>. Mayor f = 8 en x=8 → <b>Mo = 8</b>.</p>
<p>Interpretación: en promedio durmieron 7,5 h; la mitad durmió 8 h o menos; lo más común fue dormir 8 h.</p></div>
<div class="exam"><p><b>Colesterol (Act. 3, n = 200):</b></p>
<table class="ftab">
<tr><th>Clase</th><th>x<sub>i</sub></th><th>f<sub>i</sub></th><th>F<sub>i</sub></th><th>x<sub>i</sub>·f<sub>i</sub></th></tr>
<tr><td>[150;170)</td><td>160</td><td>10</td><td>10</td><td>1600</td></tr>
<tr><td>[170;190)</td><td>180</td><td>55</td><td>65</td><td>9900</td></tr>
<tr><td>[190;210)</td><td>200</td><td>70</td><td>135</td><td>14000</td></tr>
<tr><td>[210;230)</td><td>220</td><td>45</td><td>180</td><td>9900</td></tr>
<tr><td>[230;250)</td><td>240</td><td>20</td><td>200</td><td>4800</td></tr>
<tr><td>Total</td><td></td><td>200</td><td></td><td>40200</td></tr>
</table>
<p>x̄ = 40200/200 = <b>201 mg</b>.<br>
Mediana: n/2 = 100 → primera F ≥ 100 es 135 → clase [190;210). Me = 190 + (100 − 65)/70 · 20 = 190 + 10 = <b>200 mg</b>.<br>
Moda: clase modal [190;210) (f = 70). d<sub>1</sub> = 70 − 55 = 15, d<sub>2</sub> = 70 − 45 = 25. Mo = 190 + 15/40 · 20 = <b>197,5 mg</b>.</p></div>
<h3>¿Cuál conviene usar?</h3>
<ul>
<li>La <b>media</b> usa todos los datos, pero la arrastran los valores extremos (un sueldo de $615.879 sube mucho el promedio).</li>
<li>La <b>mediana</b> es <i>robusta</i>: no le importan los extremos. Usala con datos asimétricos (sueldos, ventas).</li>
<li>La <b>moda</b> es la única que sirve para cualitativas nominales; puede haber más de una (bimodal) o ninguna.</li>
<li>Distribución simétrica: x̄ ≈ Me ≈ Mo. Cola a la derecha (asimetría positiva): Mo &lt; Me &lt; x̄.</li>
</ul>
<div class="warn"><p>Calcular la mediana sin ordenar los datos. Y en datos agrupados, usar la marca de clase como mediana en vez de la fórmula.</p></div>
<div class="exam"><p><b>Act. 2 ej. 2d:</b> “Si el promedio de los pesos fuera el ideal, ¿qué porcentaje de empleados está sobre el peso ideal?” → calculás x̄ con la tabla de pesos, ubicás en qué clase cae, y sumás las frecuencias de las clases por encima (y la parte proporcional de la clase donde cae x̄: (L<sub>s</sub> − x̄)/A · f<sub>i</sub>). Dividís por n y multiplicás por 100.</p></div>`
    },
    {
      id: 'g-pye-6',
      title: 'Cuartiles, percentiles y diagrama de caja',
      html: `
<p>Los <b>cuartiles</b> dividen los datos ordenados en 4 partes con 25 % cada una: Q<sub>1</sub> (25 %), Q<sub>2</sub> = Me (50 %), Q<sub>3</sub> (75 %). Los <b>percentiles</b> P<sub>k</sub> dividen en 100 partes (Q<sub>1</sub> = P<sub>25</sub>).</p>
<h3>Datos sin agrupar: dos métodos válidos</h3>
<ul>
<li><b>Por posición:</b> Q<sub>k</sub> está en la posición k·(n+1)/4 de los datos ordenados. Si da decimal, se interpola entre los dos datos vecinos.</li>
<li><b>Método de Tukey (mitades):</b> Q<sub>1</sub> = mediana de la mitad inferior; Q<sub>3</sub> = mediana de la mitad superior (si n es impar, no se incluye la mediana).</li>
</ul>
<p>Pueden dar valores un poco distintos; los dos son correctos. Decí cuál usaste.</p>
<h3>Datos agrupados</h3>
<p>Q<sub>k</sub> = L<sub>i</sub> + (k·n/4 − F<sub>i−1</sub>) / f<sub>i</sub> · A (igual que la mediana, cambiando n/2 por k·n/4).</p>
<h3>Diagrama de caja (box plot)</h3>
<ol>
<li>Calculá los <b>cinco números</b>: mínimo, Q<sub>1</sub>, Me, Q<sub>3</sub>, máximo.</li>
<li><b>RIC</b> = Q<sub>3</sub> − Q<sub>1</sub> (rango intercuartílico: dónde está el 50 % central).</li>
<li><b>Vallas:</b> Q<sub>1</sub> − 1,5·RIC y Q<sub>3</sub> + 1,5·RIC. Lo que quede afuera es un <b>valor atípico</b> y se marca con un punto.</li>
<li>Caja de Q<sub>1</sub> a Q<sub>3</sub>, raya en la mediana, bigotes hasta el último dato que no es atípico.</li>
</ol>
<div class="exam"><p><b>Ejemplo resuelto:</b> ventas diarias (miles) de 11 locales: 2, 4, 4, 5, 6, 7, 8, 9, 10, 12, 25.</p>
<p>n = 11. Me = 6.º dato = <b>7</b>. Q<sub>1</sub>: posición 12/4 = 3 → <b>4</b>. Q<sub>3</sub>: posición 36/4 = 9 → <b>10</b> (Tukey da lo mismo: mediana de 2,4,4,5,6 = 4 y de 8,9,10,12,25 = 10).</p>
<p>RIC = 6. Vallas: 4 − 9 = −5 y 10 + 9 = 19 → el <b>25 es atípico</b>. El bigote derecho llega hasta 12.</p></div>
${G('box', { series: [{ name: 'Ventas', five: [2, 4, 7, 10, 12], out: [25] }], caption: 'Caja con un valor atípico (25).' })}
<h3>Cómo se interpreta y para qué sirve (Act. 3)</h3>
<ul>
<li>Caja <b>angosta</b> = datos concentrados → la media es representativa. Caja ancha = mucha dispersión.</li>
<li>Mediana corrida a la izquierda dentro de la caja = asimetría a la derecha (cola de valores altos).</li>
<li>Para <b>comparar grupos</b> (Cursos A, B y C; TV vs radio) dibujá las cajas <b>en la misma escala</b>.</li>
</ul>
${G('box', { series: [{ name: 'Curso A', five: [1, 5, 6, 8, 10] }, { name: 'Curso B', five: [1, 4, 6, 9, 10] }, { name: 'Curso C', five: [1, 6, 6, 7, 10] }], caption: 'Notas de las tres comisiones (Act. 3): misma mediana, distinta dispersión.' })}
<p>Los tres cursos tienen media, mediana y moda iguales a 6, pero el C tiene la caja más angosta: en el C la media es la más representativa.</p>
<div class="warn"><p>Errores típicos: hacer los bigotes hasta un valor atípico, dibujar cajas de distintos grupos con escalas diferentes, olvidar ordenar los datos.</p></div>`
    },
    {
      id: 'g-pye-7',
      title: 'Medidas de dispersión',
      html: `
<p>Dos grupos pueden tener el mismo promedio y ser muy distintos: las medidas de dispersión dicen <b>cuánto se alejan los datos del centro</b>.</p>
<table>
<tr><th>Medida</th><th>Fórmula</th><th>Qué dice</th></tr>
<tr><td>Rango</td><td>R = máx − mín</td><td>Amplitud total; depende solo de dos datos.</td></tr>
<tr><td>Varianza poblacional</td><td>σ² = Σ(x − x̄)²·f / n</td><td>Promedio de los desvíos al cuadrado. Unidades al cuadrado.</td></tr>
<tr><td>Varianza muestral</td><td>s² = Σ(x − x̄)²·f / (n − 1)</td><td>Igual, dividiendo por n−1 (corrige el sesgo al estimar con una muestra).</td></tr>
<tr><td>Desvío estándar</td><td>σ = √σ² &nbsp;/&nbsp; s = √s²</td><td>En las mismas unidades que los datos.</td></tr>
<tr><td>Coeficiente de variación</td><td>CV = σ / x̄ · 100 %</td><td>Dispersión relativa: permite comparar grupos con medias o unidades distintas.</td></tr>
</table>
<p>Fórmula práctica (menos cuentas): σ² = Σx²·f / n − x̄².</p>
<div class="exam"><p><b>Cursos A, B y C (Act. 3):</b> los tres tienen x̄ = 6.</p>
<p>Curso A: Σx²·f = 1046 → σ² = 1046/25 − 36 = 5,84 → σ = <b>2,42</b>.<br>
Curso B: Σx²·f = 1138 → σ² = 45,52 − 36 = 9,52 → σ = <b>3,09</b>.<br>
Curso C: Σx²·f = 1004 → σ² = 40,16 − 36 = 4,16 → σ = <b>2,04</b>.</p>
<p><b>Conclusión:</b> el Curso C es el más homogéneo (menor desvío), así que ahí la media 6 representa mejor a los alumnos. El B es el más disperso: tiene muchos 1 y muchos 10.</p></div>
<div class="exam"><p><b>Colesterol agrupado:</b> Σf·(x − 201)² = 10·1681 + 55·441 + 70·1 + 45·361 + 20·1521 = 87800.<br>
σ² = 87800/200 = 439 → σ = <b>20,95</b>. Muestral: s² = 87800/199 = 441,21 → s = 21,00.<br>CV = 20,95/201 = <b>10,4 %</b>.</p></div>
<div class="exam"><p><b>Act. 4, ej. 6:</b> Empresa 1: x̄ = $90.000, σ = $10.000. Empresa 2: x̄ = $98.000, σ = $15.000. ¿Dónde hay más variación?</p>
<p>CV<sub>1</sub> = 10.000/90.000 = <b>11,1 %</b>. CV<sub>2</sub> = 15.000/98.000 = <b>15,3 %</b>. Hay más variación en la <b>empresa 2</b>. Se compara con el CV porque las medias son distintas.</p></div>
<div class="tip"><p>¿n o n−1? Si los datos son <b>toda</b> la población (todos los empleados de la empresa), dividís por n. Si son una <b>muestra</b> para estimar la población, por n−1. En el juego se aceptan ambos y se te avisa cuál usaste.</p></div>
<div class="warn"><p>Olvidar multiplicar por f<sub>i</sub> en la varianza con tabla, o sacar la raíz antes de dividir. Y el CV no tiene unidades: se da en %.</p></div>`
    },
    {
      id: 'g-pye-8',
      title: 'Muestreo',
      html: `
<p>Una muestra sirve si es <b>representativa</b> (refleja la población) y de <b>tamaño suficiente</b>.</p>
<h3>Tipos de muestreo</h3>
<table>
<tr><th>Tipo</th><th>Cómo se hace</th><th>Ejemplo</th></tr>
<tr><td><b>Aleatorio simple</b></td><td>Todos tienen la misma probabilidad de ser elegidos (sorteo, números aleatorios).</td><td>Sortear 100 legajos de 1250.</td></tr>
<tr><td><b>Sistemático</b></td><td>Se elige uno al azar y después cada k = N/n.</td><td>N = 1250, n = 100 → k = 12,5 ≈ 12: uno de cada 12 de la lista.</td></tr>
<tr><td><b>Estratificado</b></td><td>Se divide la población en grupos homogéneos (estratos) y se toma de cada uno una parte <b>proporcional</b> a su tamaño.</td><td>Varones y mujeres, turnos, barrios.</td></tr>
<tr><td><b>Por conglomerados</b></td><td>Se sortean grupos enteros (cursos, manzanas) y se estudia a todos los de esos grupos.</td><td>Sortear 4 cursos y encuestar a todos.</td></tr>
<tr><td>No probabilístico (intencional, por conveniencia)</td><td>Se elige a quien es fácil de encuestar.</td><td>Encuestar en la puerta del cine. Riesgo de sesgo.</td></tr>
</table>
<h3>Estratificado proporcional</h3>
<p>n<sub>estrato</sub> = n · (N<sub>estrato</sub> / N)</p>
<div class="exam"><p><b>Act. 4, ej. 2:</b> 5.000.000 de votantes, 2.900.000 mujeres; muestra de 3000.</p>
<p>Proporción de mujeres = 2.900.000/5.000.000 = 0,58.<br>Mujeres: 3000 · 0,58 = <b>1740</b>. Hombres: 3000 − 1740 = <b>1260</b>.</p></div>
<div class="exam"><p><b>Act. 4, ej. 3:</b> colegio de 1250 alumnos, 610 varones; muestra de 100.</p>
<p>a) Para que sea representativa: <b>muestreo estratificado por sexo</b> y, dentro de cada estrato, elección al azar.<br>
b) Varones: 100 · 610/1250 = 48,8 ≈ <b>49</b>. Mujeres: 100 · 640/1250 = 51,2 ≈ <b>51</b>. (Controlá que sumen 100.)</p></div>
<div class="warn"><p>Redondear cada estrato por su lado y que la suma no dé n. Ajustá el que tenga la parte decimal más grande.</p></div>`
    },
    {
      id: 'g-pye-9',
      title: 'Análisis combinatorio',
      html: `
<p>Sirve para <b>contar casos</b> sin listarlos, algo clave para calcular probabilidades.</p>
<h3>Principio multiplicativo</h3>
<p>Si una tarea tiene k etapas con n<sub>1</sub>, n<sub>2</sub>, …, n<sub>k</sub> opciones, el total es n<sub>1</sub>·n<sub>2</sub>·…·n<sub>k</sub>. Ej.: 3 remeras y 4 pantalones → 12 combinaciones de ropa.</p>
<h3>Las preguntas que deciden la fórmula</h3>
<ol><li>¿Uso <b>todos</b> los elementos o solo algunos?</li><li>¿Importa el <b>orden</b>?</li><li>¿Se pueden <b>repetir</b>?</li></ol>
<table>
<tr><th>Caso</th><th>Orden</th><th>Fórmula</th><th>Ejemplo</th></tr>
<tr><td>Permutación (todos)</td><td>Sí</td><td>P<sub>n</sub> = n!</td><td>Ordenar 5 libros: 5! = 120</td></tr>
<tr><td>Variación sin repetición</td><td>Sí</td><td>V<sub>n,k</sub> = n! / (n−k)!</td><td>Podio de 10 corredores: 10·9·8 = 720</td></tr>
<tr><td>Variación con repetición</td><td>Sí</td><td>n<sup>k</sup></td><td>PIN de 3 dígitos: 10³ = 1000</td></tr>
<tr><td>Combinación</td><td>No</td><td>C<sub>n,k</sub> = n! / (k!·(n−k)!)</td><td>Comisión de 3 de 10: 120</td></tr>
<tr><td>Permutación con repetición</td><td>Sí</td><td>n! / (a!·b!·…)</td><td>Anagramas de ANANA: 5!/(3!·2!) = 10</td></tr>
</table>
<div class="tip"><p>Truco del orden: si cambiar el orden da “otra cosa” (presidente-secretario ≠ secretario-presidente), es variación. Si da “lo mismo” (un grupo de 3 amigos), es combinación. Siempre se cumple V = C · k!.</p></div>
<div class="exam"><p>¿De cuántas formas se elige un delegado y un subdelegado entre 25 alumnos? Importa el orden y no se repite → V<sub>25,2</sub> = 25·24 = <b>600</b>. ¿Y un grupo de 2 para un TP? → C<sub>25,2</sub> = 600/2 = <b>300</b>.</p></div>`
    },
    {
      id: 'g-pye-10',
      title: 'Probabilidad',
      html: `
<p><b>Experimento aleatorio:</b> no se puede predecir el resultado (tirar un dado). <b>Espacio muestral S:</b> conjunto de resultados posibles. <b>Suceso:</b> subconjunto de S.</p>
<h3>Regla de Laplace</h3>
<p>Si todos los resultados son igualmente probables: P(A) = casos favorables / casos posibles. Siempre 0 ≤ P(A) ≤ 1.</p>
<h3>Reglas</h3>
<table>
<tr><th>Regla</th><th>Fórmula</th></tr>
<tr><td>Complemento</td><td>P(A') = 1 − P(A)</td></tr>
<tr><td>Suma (unión)</td><td>P(A ∪ B) = P(A) + P(B) − P(A ∩ B). Si son excluyentes, P(A ∩ B) = 0.</td></tr>
<tr><td>Condicional</td><td>P(A | B) = P(A ∩ B) / P(B)</td></tr>
<tr><td>Producto</td><td>P(A ∩ B) = P(B) · P(A | B)</td></tr>
<tr><td>Independencia</td><td>A y B son independientes si P(A ∩ B) = P(A)·P(B), o sea P(A | B) = P(A).</td></tr>
<tr><td>Probabilidad total</td><td>P(D) = Σ P(A<sub>i</sub>)·P(D | A<sub>i</sub>)</td></tr>
<tr><td>Bayes</td><td>P(A<sub>i</sub> | D) = P(A<sub>i</sub>)·P(D | A<sub>i</sub>) / P(D)</td></tr>
</table>
<div class="warn"><p><b>Excluyentes ≠ independientes.</b> Excluyentes: no pueden pasar juntos (sacar 2 y 5 en un mismo tiro). Independientes: uno no cambia la probabilidad del otro (dos tiros distintos).</p></div>
<div class="exam"><p><b>Tabla de contingencia:</b> de 200 alumnos, 120 trabajan; de los que trabajan, 45 aprobaron; de los que no trabajan, 50 aprobaron.</p>
<p>P(aprobó) = 95/200 = 0,475. P(aprobó | trabaja) = 45/120 = 0,375. P(aprobó | no trabaja) = 50/80 = 0,625. Como P(aprobó | trabaja) ≠ P(aprobó), trabajar y aprobar <b>no son independientes</b>.</p></div>
<div class="exam"><p><b>Árbol y Bayes:</b> la máquina A hace el 60 % de las piezas, con 2 % defectuosas; la B hace el 40 %, con 5 % defectuosas.</p>
<pre class="code plain">        0,60 ── A ── 0,02 → D   (0,60·0,02 = 0,012)
       /           └ 0,98 → D'
inicio
       \\
        0,40 ── B ── 0,05 → D   (0,40·0,05 = 0,020)
                   └ 0,95 → D'</pre>
<p>P(D) = 0,012 + 0,020 = <b>0,032</b> (3,2 % de las piezas son defectuosas).<br>
Si una pieza salió defectuosa, ¿de qué máquina viene? P(A | D) = 0,012/0,032 = <b>0,375</b>; P(B | D) = 0,625. Es más probable que venga de B, aunque B produce menos.</p></div>`
    },
    {
      id: 'g-pye-11',
      title: 'Variables aleatorias, esperanza y distribución binomial',
      html: `
<p>Una <b>variable aleatoria</b> X asigna un número a cada resultado de un experimento (cantidad de caras, piezas defectuosas…). Es <b>discreta</b> si toma valores contables y <b>continua</b> si toma cualquier valor de un intervalo.</p>
<h3>Distribución de probabilidad (discreta)</h3>
<p>Tabla de valores x con su P(X = x). Cumple que cada P ≥ 0 y Σ P = 1.</p>
<ul>
<li><b>Esperanza:</b> E(X) = μ = Σ x · P(x) — el promedio a largo plazo.</li>
<li><b>Varianza:</b> V(X) = Σ x²·P(x) − μ².</li>
</ul>
<div class="exam"><p>Un juego paga $100 con probabilidad 0,1, $20 con 0,3 y $0 con 0,6. Entrar cuesta $20. E(premio) = 100·0,1 + 20·0,3 + 0 = $16. Ganancia esperada = 16 − 20 = <b>−$4</b> por jugada: a la larga se pierde.</p></div>
<h3>Distribución binomial</h3>
<p>Se usa cuando: hay <b>n ensayos independientes</b>, cada uno con dos resultados (éxito/fracaso) y la probabilidad de éxito <b>p es constante</b>. X = cantidad de éxitos.</p>
<p>P(X = k) = C<sub>n,k</sub> · p<sup>k</sup> · (1 − p)<sup>n−k</sup> &nbsp;&nbsp; μ = n·p &nbsp;&nbsp; σ² = n·p·(1 − p)</p>
<div class="exam"><p>El 30 % de los alumnos usa Linux. Se eligen 10 al azar. X ~ Bin(10; 0,3).</p>
<p>P(X = 2) = C<sub>10,2</sub> · 0,3² · 0,7⁸ = 45 · 0,09 · 0,05765 = <b>0,2335</b>.<br>
P(X ≤ 1) = 0,7¹⁰ + 10·0,3·0,7⁹ = 0,0282 + 0,1211 = <b>0,1493</b>.<br>
P(X ≥ 2) = 1 − 0,1493 = <b>0,8507</b>.<br>μ = 10·0,3 = 3 alumnos; σ = √(10·0,3·0,7) = 1,45.</p></div>
<div class="tip"><p>“Al menos uno” se calcula casi siempre con el complemento: P(X ≥ 1) = 1 − P(X = 0).</p></div>`
    },
    {
      id: 'g-pye-12',
      title: 'Distribución normal',
      html: `
<p>Es la distribución continua más importante: tiene forma de <b>campana</b>, es simétrica alrededor de μ, y media, mediana y moda coinciden. La describen dos parámetros, μ y σ: X ~ N(μ; σ).</p>
${G('normal', { mu: 0, sigma: 1, from: -1, to: 1, caption: 'Entre μ − σ y μ + σ hay aproximadamente el 68 % del área.' })}
<h3>Regla empírica</h3>
<ul><li>μ ± 1σ → ≈ 68,3 %</li><li>μ ± 2σ → ≈ 95,4 %</li><li>μ ± 3σ → ≈ 99,7 %</li></ul>
<h3>Estandarizar</h3>
<p>z = (x − μ) / σ. Convierte cualquier normal en la <b>normal estándar</b> N(0;1), que es la que está en la tabla. La tabla da Φ(z) = P(Z ≤ z), el área a la izquierda.</p>
<table>
<tr><th>Querés</th><th>Hacés</th></tr>
<tr><td>P(X ≤ a)</td><td>Φ(z<sub>a</sub>)</td></tr>
<tr><td>P(X ≥ a)</td><td>1 − Φ(z<sub>a</sub>)</td></tr>
<tr><td>P(a ≤ X ≤ b)</td><td>Φ(z<sub>b</sub>) − Φ(z<sub>a</sub>)</td></tr>
<tr><td>z negativo</td><td>Φ(−z) = 1 − Φ(z)</td></tr>
</table>
<div class="exam"><p>El peso de los empleados es N(70 kg; 10 kg).</p>
<p>P(X &lt; 85): z = (85 − 70)/10 = 1,5 → Φ(1,5) = <b>0,9332</b>.<br>
P(60 &lt; X &lt; 80): z = −1 y z = 1 → 0,8413 − 0,1587 = <b>0,6826</b>.<br>
P(X &gt; 90): z = 2 → 1 − 0,9772 = <b>0,0228</b> (2,3 % pesa más de 90 kg).</p></div>
${G('normal', { mu: 70, sigma: 10, to: 85, caption: 'P(X < 85) para N(70; 10): área sombreada ≈ 0,9332.' })}
<div class="warn"><p>Olvidar restar de 1 cuando piden “mayor que”, o buscar en la tabla el valor de x en lugar de z.</p></div>`
    },
    {
      id: 'g-pye-13',
      title: 'Estimación e intervalos de confianza',
      html: `
<p>La <b>inferencia</b> usa la muestra para decir algo sobre la población.</p>
<ul>
<li><b>Estimación puntual:</b> un solo número. x̄ estima μ, s estima σ, p̂ estima p.</li>
<li><b>Estimación por intervalo:</b> un rango que contiene al parámetro con cierta <b>confianza</b> (90 %, 95 %, 99 %).</li>
</ul>
<h3>Intervalo para la media (n grande)</h3>
<p>x̄ ± z · s / √n &nbsp;&nbsp; con z = 1,645 (90 %), <b>1,96 (95 %)</b>, 2,576 (99 %). El término z·s/√n es el <b>error máximo</b> o margen de error.</p>
<div class="exam"><p>Colesterol: n = 200, x̄ = 201, s = 21. IC 95 %:</p>
<p>Error = 1,96 · 21/√200 = 1,96 · 1,485 = 2,91. Intervalo: (198,09 ; 203,91) mg.</p>
<p><b>Interpretación:</b> con un 95 % de confianza, el colesterol medio de todas las personas mayores de 40 años está entre 198,1 y 203,9 mg/100 ml.</p></div>
<h3>Intervalo para una proporción</h3>
<p>p̂ ± z · √(p̂·(1 − p̂)/n). Ej.: 1740 de 3000 votan a A → p̂ = 0,58; error 95 % = 1,96·√(0,58·0,42/3000) = 0,0177 → (56,2 % ; 59,8 %).</p>
<div class="tip"><p>Más confianza = intervalo más ancho. Más muestra = intervalo más angosto (el error baja con √n: para reducirlo a la mitad necesitás 4 veces más datos).</p></div>`
    },
    {
      id: 'g-pye-14',
      title: 'Cómo encarar un ejercicio de la práctica',
      html: `
<ol>
<li><b>Leé y clasificá:</b> ¿cuál es la población, la muestra y la variable? ¿Es cualitativa, discreta o continua?</li>
<li><b>Ordená</b> los datos (o verificá que la tabla esté ordenada).</li>
<li><b>Elegí la tabla:</b> sin agrupar si hay pocos valores distintos; con intervalos (Sturges) si es continua o hay muchos.</li>
<li><b>Completá</b> f, F, h, H, % y controlá los totales.</li>
<li><b>Graficá</b> lo que corresponde al tipo de variable, con título, ejes y unidades.</li>
<li><b>Calculá</b> centralización y dispersión con la fórmula que corresponda (suelta, con frecuencias o agrupada).</li>
<li><b>Interpretá en palabras:</b> cada número tiene que terminar en una frase (“el 50 % de los empleados mide menos de 172 cm”).</li>
</ol>
<div class="exam"><p><b>Act. 2 ej. 3:</b> “Si la máxima permitida es 40 km/h, ¿qué porcentaje de vehículos debería ser infraccionado?” → buscás en la tabla la H<sub>i</sub> acumulada hasta 40 km/h; el porcentaje pedido es (1 − H) · 100. Si 40 cae dentro de una clase, sumás la parte proporcional.</p></div>
<div class="tip"><p>En el examen escribí siempre la fórmula antes del reemplazo numérico: si te equivocás en una cuenta, el procedimiento igual suma puntos.</p></div>`
    }
  ]);
})();
