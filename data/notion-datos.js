/* Ciencia de datos con Python: sale de los apuntes de la Tecnicatura en Ciencia de Datos e IA guardados en Notion
   (Aprendizaje automático clases 1–6, Minería de datos clase 3, Procesamiento de datos clases 2 y 4).
   Complementa a ia-fund (teoría de modelos) con la parte práctica: pandas, gráficos, EDA, PCA/clustering,
   scikit-learn y cómo se guardan y procesan los datos en una empresa. */
UTN.addSubject({
  id: 'datos',
  name: 'Ciencia de datos con Python',
  short: 'Ciencia de datos',
  color: 'ia',
  blurb: 'El trabajo real de un analista: cargar y limpiar tablas con pandas, graficar, explorar, reducir dimensiones, entrenar modelos con scikit-learn y entender dónde viven los datos.',
  stages: [
    /* ---------------------------------------------------------------- 1 */
    {
      id: 'datos-1', title: 'Pandas: cargar, mirar y limpiar una tabla', level: 1, req: [],
      lesson: `
<p>El flujo de trabajo de datos tiene siempre las mismas etapas: <b>pregunta → adquirir datos → limpiar → explorar → modelar → comunicar</b>. Pandas es la librería de Python para las tres primeras.</p>
<ul>
<li><b>DataFrame</b>: una tabla (filas y columnas con nombre). Cada columna es una <b>Series</b>.</li>
<li><code>pd.read_csv('ventas.csv')</code> carga un CSV. Si el archivo usa punto y coma: <code>pd.read_csv('ventas.csv', sep=';')</code>. De una base: <code>pd.read_sql_query(consulta, conexion)</code>.</li>
<li><b>Mirar</b>: <code>df.head()</code> (primeras 5 filas), <code>df.shape</code> (tupla filas, columnas), <code>df.info()</code> (tipos y no nulos), <code>df.describe()</code> (media, desvío, cuartiles de las columnas numéricas).</li>
<li><b>Elegir</b>: <code>df['edad']</code> (una columna), <code>df[['edad','sueldo']]</code> (varias), <code>df[df['edad'] &gt; 30]</code> (filtrar filas con una condición).</li>
<li><code>df.loc[fila, 'col']</code> elige por <b>etiqueta</b>; <code>df.iloc[0, 2]</code> por <b>posición</b> (empieza en 0).</li>
<li><b>Limpiar</b>: <code>df.isna().sum()</code> cuenta faltantes por columna; <code>dropna()</code> borra filas con faltantes; <code>fillna(valor)</code> los rellena; <code>drop_duplicates()</code> saca filas repetidas.</li>
<li><b>Resumir y unir</b>: <code>df.groupby('zona')['ventas'].sum()</code> agrupa; <code>pd.merge(a, b, on='id')</code> une dos tablas como un JOIN.</li>
</ul>
<pre class="code python">import pandas as pd
df = pd.read_csv('clientes.csv', sep=';')
df = df.drop_duplicates()
df['edad'] = df['edad'].fillna(df['edad'].median())
print(df.groupby('ciudad')['compras'].mean())</pre>
<p>Ojo: casi todos los métodos <b>devuelven una tabla nueva</b>; si no la guardás (<code>df = ...</code>) el cambio se pierde.</p>`,
      exercises: [
        { id: 'datos-1-01', type: 'mc', q: '¿Qué devuelve <code>df.shape</code> en una tabla de 120 clientes con 7 columnas?',
          options: [
            { t: '<code>(120, 7)</code>', ok: true, why: 'shape es una tupla (filas, columnas).' },
            { t: '<code>(7, 120)</code>', ok: false, why: 'El orden es filas primero, columnas después.' },
            { t: '<code>840</code>', ok: false, why: 'Eso sería <code>df.size</code> (cantidad total de celdas).' },
            { t: 'Las primeras 5 filas', ok: false, why: 'Eso hace <code>df.head()</code>.' }
          ],
          explain: '<code>df.shape</code> → (filas, columnas). Sirve para chequear rápido cuánto quedó después de filtrar o limpiar.' },
        { id: 'datos-1-02', type: 'fill', lang: 'python', q: 'Completá: cargar un CSV separado con punto y coma, sacar filas repetidas y quedarte con los clientes mayores de 30.',
          code: `import pandas as pd\ndf = pd.read_csv('clientes.csv', [[0]]=';')\ndf = df.[[1]]()\nmayores = df[[[2]]['edad'] > 30]`,
          blanks: [ { a: ['sep'], hint: 'el parámetro del separador' }, { a: ['drop_duplicates'], hint: 'saca filas duplicadas' }, { a: ['df'], hint: 'la condición se arma con la misma tabla' } ],
          explain: '<code>sep=\';\'</code> arregla los CSV "en una sola columna". <code>df[df[\'edad\'] &gt; 30]</code>: la condición genera True/False por fila y se quedan las True.' },
        { id: 'datos-1-03', type: 'match', q: 'Uní cada método con lo que hace.',
          pairs: [
            { l: 'df.head()', r: 'Muestra las primeras filas' },
            { l: 'df.describe()', r: 'Media, desvío y cuartiles de cada columna numérica' },
            { l: 'df.info()', r: 'Tipos de dato y cantidad de no nulos' },
            { l: 'df.isna().sum()', r: 'Cuántos faltantes hay por columna' },
            { l: 'df.groupby(\'zona\')[\'v\'].sum()', r: 'Total de v por cada zona' },
            { l: 'pd.merge(a, b, on=\'id\')', r: 'Une dos tablas por una columna en común' }
          ],
          explain: 'Los tres primeros son para <b>mirar</b>; <code>isna</code> para <b>limpiar</b>; <code>groupby</code> y <code>merge</code> para <b>transformar</b>.' },
        { id: 'datos-1-04', type: 'tf', q: 'Marcá V o F.',
          statements: [
            { t: '<code>df.loc[3, \'edad\']</code> busca por etiqueta y <code>df.iloc[3, 1]</code> por posición.', ok: true, why: 'loc = label (etiqueta), iloc = integer location (posición).' },
            { t: 'Escribir <code>df.dropna()</code> solo, sin asignar, ya borra los faltantes de df.', ok: false, why: 'Devuelve una tabla nueva. Hay que hacer <code>df = df.dropna()</code> (o usar inplace=True).' },
            { t: '<code>df[[\'a\', \'b\']]</code> devuelve un DataFrame con dos columnas.', ok: true, why: 'Doble corchete = lista de columnas → DataFrame.' },
            { t: 'Rellenar faltantes con la mediana es más robusto que con la media si hay valores extremos.', ok: true, why: 'La mediana no se deja arrastrar por los outliers.' },
            { t: '<code>pd.read_sql_query</code> sirve para traer el resultado de una consulta SQL a un DataFrame.', ok: true, why: 'Así se conecta pandas con SQLite, PostgreSQL, etc.' }
          ],
          explain: 'La trampa más común en pandas: olvidarse de guardar el resultado.' },
        { id: 'datos-1-05', type: 'steps', q: 'Tabla <code>notas</code>:<br><table><tr><th>alumno</th><th>curso</th><th>nota</th></tr><tr><td>Ana</td><td>A</td><td>8</td></tr><tr><td>Beto</td><td>A</td><td>5</td></tr><tr><td>Caro</td><td>B</td><td>9</td></tr><tr><td>Dani</td><td>B</td><td>6</td></tr><tr><td>Eli</td><td>B</td><td>3</td></tr></table>',
          steps: [
            { q: '¿Cuántas filas tiene <code>notas[notas[\'nota\'] &gt;= 6]</code>?', a: 3, tol: 0, explain: 'Ana (8), Caro (9) y Dani (6).' },
            { q: '¿Cuánto da <code>notas.groupby(\'curso\')[\'nota\'].mean()</code> para el curso B?', a: 6, tol: 0.01, explain: '(9 + 6 + 3) / 3 = 6.' },
            { q: '¿Y para el curso A?', a: 6.5, tol: 0.01, explain: '(8 + 5) / 2 = 6,5.' }
          ],
          explain: 'Filtrar = quedarte con filas. Agrupar = una fila por grupo con un resumen (mean, sum, count...).' },
        { id: 'datos-1-06', type: 'order', lang: 'python', q: 'Ordená un script de limpieza típico.',
          lines: ['import pandas as pd', 'df = pd.read_csv(\'ventas.csv\')', 'print(df.isna().sum())', 'df = df.drop_duplicates()', 'df[\'monto\'] = df[\'monto\'].fillna(0)', 'print(df.groupby(\'mes\')[\'monto\'].sum())'],
          distractors: ['df.drop_duplicates', 'print(df.groupby(\'mes\'))'],
          explain: 'Importar → cargar → mirar qué falta → limpiar → resumir. <code>drop_duplicates</code> sin paréntesis no se ejecuta, y un groupby sin agregación no muestra totales.' },
        { id: 'datos-1-07', type: 'classify', q: 'Clasificá cada paso según la etapa del trabajo con datos.',
          cats: ['Mirar', 'Limpiar', 'Transformar / resumir'],
          items: [
            { t: 'df.head()', c: 0, why: 'Solo muestra.' },
            { t: 'df.describe()', c: 0, why: 'Resumen para entender la tabla.' },
            { t: 'df.fillna(0)', c: 1, why: 'Arregla faltantes.' },
            { t: 'df.drop_duplicates()', c: 1, why: 'Saca filas repetidas.' },
            { t: 'df.groupby(\'zona\').sum()', c: 2, why: 'Cambia la forma de la tabla: una fila por zona.' },
            { t: 'pd.merge(ventas, clientes, on=\'id\')', c: 2, why: 'Une dos tablas.' }
          ],
          explain: 'Primero mirás, después limpiás, recién ahí transformás y modelás.' }
      ]
    },
    /* ---------------------------------------------------------------- 2 */
    {
      id: 'datos-2', title: 'Visualización con Matplotlib', level: 1, req: ['datos-1'],
      lesson: `
<p>Graficar no es decoración: sirve para <b>entender</b> los datos, <b>detectar errores y outliers</b>, elegir variables, evaluar modelos y <b>comunicar</b>.</p>
<table><tr><th>Quiero ver...</th><th>Gráfico</th><th>Función</th></tr>
<tr><td>Una evolución en el tiempo</td><td>Línea</td><td><code>plt.plot(x, y)</code></td></tr>
<tr><td>Relación entre dos variables numéricas</td><td>Dispersión</td><td><code>plt.scatter(x, y)</code></td></tr>
<tr><td>La distribución de una variable</td><td>Histograma</td><td><code>plt.hist(datos, bins=12)</code></td></tr>
<tr><td>Mediana, cuartiles y outliers</td><td>Caja</td><td><code>plt.boxplot(datos)</code></td></tr>
<tr><td>Comparar categorías</td><td>Barras</td><td><code>plt.bar(nombres, valores)</code></td></tr></table>
<ul>
<li>Formato corto: <code>'r--'</code> = rojo (r) con línea discontinua (--). Estilos: <code>'-'</code> sólida, <code>'--'</code> discontinua, <code>'-.'</code> raya-punto, <code>':'</code> punteada.</li>
<li><code>label='Ventas'</code> + <code>plt.legend()</code> (sin legend la etiqueta no aparece). <code>plt.xlabel</code>, <code>plt.ylabel</code>, <code>plt.title</code>, <code>plt.xlim(min, max)</code>, <code>plt.grid()</code>.</li>
<li>Si le pasás un solo arreglo a <code>plot</code>, lo toma como Y y usa X = 0, 1, 2...</li>
<li>Términos: <b>figure</b> = todo el lienzo; <b>axes</b> = cada gráfico dentro; <b>axis</b> = cada eje (X, Y).</li>
<li><code>np.random.seed(42)</code> hace que los "aleatorios" salgan iguales cada vez (reproducibilidad).</li>
<li><code>np.polyfit(x, y, 1)</code> ajusta una recta por mínimos cuadrados y devuelve <b>[pendiente, ordenada]</b> (el coeficiente de mayor grado primero); <code>np.poly1d(coef)</code> la convierte en función para graficarla.</li>
</ul>
<p><b>Mapas de colores</b>: el ojo nota más los cambios de <b>luminosidad</b> que de tono. <b>Secuencial</b> (ej. viridis) para magnitudes ordenadas; <b>divergente</b> cuando hay un centro importante (ej. 0); <b>cualitativo</b> (ej. tab10) para categorías sin orden.</p>`,
      exercises: [
        { id: 'datos-2-01', type: 'classify', q: '¿Qué gráfico conviene para cada pregunta?',
          cats: ['Línea', 'Dispersión', 'Histograma', 'Caja', 'Barras'],
          items: [
            { t: 'Temperatura de cada mes del año', c: 0, why: 'Evolución en el tiempo.' },
            { t: '¿El peso del auto se relaciona con el consumo?', c: 1, why: 'Dos variables numéricas.' },
            { t: '¿Cómo se reparten las edades de los clientes?', c: 2, why: 'Distribución de una variable.' },
            { t: 'Comparar sueldos de tres áreas y ver valores atípicos', c: 3, why: 'La caja muestra mediana, cuartiles y outliers.' },
            { t: 'Ventas totales por sucursal', c: 4, why: 'Comparar categorías.' }
          ],
          explain: 'Elegir el gráfico es elegir la pregunta que querés contestar.' },
        { id: 'datos-2-02', type: 'fill', lang: 'python', q: 'Completá para que la curva salga roja discontinua, con su etiqueta visible y el eje X nombrado.',
          code: `plt.plot(x, y, [[0]], label='Seno')\nplt.[[1]]()\nplt.[[2]]('tiempo (s)')\nplt.show()`,
          blanks: [ { a: ["'r--'", '"r--"'], hint: 'color + estilo, entre comillas' }, { a: ['legend'], hint: 'muestra las etiquetas' }, { a: ['xlabel'], hint: 'nombre del eje X' } ],
          explain: 'Sin <code>plt.legend()</code> el <code>label</code> no se ve.' },
        { id: 'datos-2-03', type: 'match', q: 'Uní cada estilo de línea con su nombre.',
          pairs: [ { l: "'-'", r: 'Sólida' }, { l: "'--'", r: 'Discontinua' }, { l: "'-.'", r: 'Raya y punto' }, { l: "':'", r: 'Punteada' } ],
          explain: 'Se combinan con el color: <code>\'g:\'</code> = verde punteada.' },
        { id: 'datos-2-04', type: 'classify', q: '¿Qué tipo de mapa de colores usarías?',
          cats: ['Secuencial', 'Divergente', 'Cualitativo'],
          items: [
            { t: 'Densidad de población por provincia', c: 0, why: 'Magnitud de menos a más.' },
            { t: 'Anomalía de temperatura respecto del promedio (puede ser + o −)', c: 1, why: 'El 0 es un centro con sentido.' },
            { t: 'Color de cada cluster de clientes', c: 2, why: 'Categorías sin orden.' },
            { t: 'Altura del terreno sobre y bajo el nivel del mar', c: 1, why: 'El nivel del mar es el valor crítico del medio.' },
            { t: 'Tipo de producto (lácteos, bebidas, limpieza)', c: 2, why: 'Sin orden numérico.' }
          ],
          explain: 'Secuencial = ordenado; divergente = dos extremos y un centro; cualitativo = etiquetas.' },
        { id: 'datos-2-05', type: 'tf', q: 'Marcá V o F.',
          statements: [
            { t: 'En Matplotlib, <i>axes</i> es cada gráfico y <i>axis</i> es cada eje.', ok: true, why: 'figure ⊃ axes ⊃ axis.' },
            { t: '<code>plt.plot([3, 5, 4])</code> da error porque falta X.', ok: false, why: 'Usa X = 0, 1, 2 automáticamente.' },
            { t: 'Con la misma semilla <code>np.random.seed(7)</code> se obtienen los mismos números cada vez.', ok: true, why: 'Por eso se usa para que otro pueda reproducir tu análisis.' },
            { t: 'Un mapa arcoíris (todos los tonos) es la mejor opción para datos ordenados.', ok: false, why: 'Cambia de tono sin cambiar parejo la luminosidad: engaña al ojo. Mejor uno secuencial.' }
          ],
          explain: 'Un buen gráfico es reproducible y no engaña.' },
        { id: 'datos-2-06', type: 'mc', q: 'Hacés <code>coef = np.polyfit(x, y, 1)</code> y obtenés <code>[2.0, 5.0]</code>. ¿Qué recta ajustó?',
          options: [
            { t: 'y = 2x + 5', ok: true, why: 'Primero el coeficiente de mayor grado (pendiente), después la ordenada.' },
            { t: 'y = 5x + 2', ok: false, why: 'Está al revés: polyfit devuelve de mayor a menor grado.' },
            { t: 'y = 2x² + 5', ok: false, why: 'Grado 1 = recta, no parábola.' },
            { t: 'No ajusta nada, solo grafica', ok: false, why: 'polyfit calcula coeficientes por mínimos cuadrados; poly1d los vuelve función.' }
          ],
          explain: 'Con <code>f = np.poly1d(coef)</code> podés hacer <code>plt.plot(x, f(x))</code> para dibujar la tendencia.' }
      ]
    },
    /* ---------------------------------------------------------------- 3 */
    {
      id: 'datos-3', title: 'Análisis exploratorio (EDA)', level: 2, req: ['datos-2'],
      lesson: `
<p>El <b>EDA</b> es el mapa antes de entrar al bosque: antes de cualquier modelo, mirás los datos para <b>detectar problemas</b> (faltantes, errores, outliers), <b>entender relaciones</b> y decidir cómo limpiar.</p>
<p><b>Univariado</b> (una variable): histograma (¿forma de campana o sesgada?) y boxplot.</p>
<ul>
<li>Sesgo a la derecha (cola larga hacia valores altos, como los sueldos): la <b>media queda por encima de la mediana</b>.</li>
<li>Regla de la caja: con <b>RIC = Q3 − Q1</b>, es outlier lo que está por debajo de <b>Q1 − 1,5·RIC</b> o por encima de <b>Q3 + 1,5·RIC</b>.</li>
<li>Un outlier puede ser un <b>error de carga</b> (un cliente de 150 años) o un dato real raro. Primero investigás, después decidís.</li>
</ul>
<p><b>Multivariado</b> (relaciones): gráfico de dispersión y <b>correlación de Pearson r</b>, entre −1 y 1.</p>
<ul>
<li>r cerca de 1: suben juntas. Cerca de −1: una sube y la otra baja. Cerca de 0: <b>no hay relación lineal</b> (puede haber una curva).</li>
<li>Pearson es sensible a outliers y <b>correlación no es causalidad</b>.</li>
<li>En pandas: <code>df.corr()</code>; en seaborn: <code>sns.histplot</code>, <code>sns.boxplot</code>, <code>sns.scatterplot</code>, <code>sns.heatmap(df.corr())</code>.</li>
</ul>`,
      exercises: [
        { id: 'datos-3-01', type: 'steps',
          gen: (R) => {
            const q1 = R.int(20, 40), ric = R.pick([8, 10, 12, 16, 20]), q3 = q1 + ric;
            const sup = q3 + 1.5 * ric, inf = q1 - 1.5 * ric;
            const x = R.pick([Math.round(sup + R.int(2, 15)), Math.round(sup - R.int(2, 6))]);
            const es = x > sup ? 0 : 1;
            return {
              q: `En un boxplot de edades: <b>Q1 = ${q1}</b> y <b>Q3 = ${q3}</b>. Aparece un valor de <b>${x}</b>.`,
              steps: [
                { q: '¿Cuánto vale el RIC (Q3 − Q1)?', a: ric, tol: 0, explain: `${q3} − ${q1} = ${ric}.` },
                { q: '¿Cuál es el límite superior Q3 + 1,5·RIC?', a: sup, tol: 0.01, explain: `${q3} + 1,5·${ric} = ${String(sup).replace('.', ',')}.` },
                { q: '¿Cuál es el límite inferior Q1 − 1,5·RIC?', a: inf, tol: 0.01, explain: `${q1} − 1,5·${ric} = ${String(inf).replace('.', ',')}.` },
                { q: `¿${x} es outlier?`, choices: ['Sí', 'No'], a: es, explain: x > sup ? `${x} supera ${String(sup).replace('.', ',')}.` : `${x} está dentro de los límites.` }
              ]
            };
          },
          explain: 'La regla del 1,5·RIC es la que usa el boxplot para dibujar los puntos sueltos.' },
        { id: 'datos-3-02', type: 'classify', q: 'Clasificá cada correlación de Pearson.',
          cats: ['Fuerte positiva', 'Fuerte negativa', 'Débil o nula'],
          items: [
            { t: 'r = 0,91 entre experiencia y sueldo', c: 0, why: 'Cerca de 1.' },
            { t: 'r = −0,85 entre velocidad y tiempo de viaje', c: 1, why: 'Cerca de −1: una sube, la otra baja.' },
            { t: 'r = 0,04 entre número de documento y nota', c: 2, why: 'Prácticamente 0.' },
            { t: 'r = −0,12 entre altura y gasto en el súper', c: 2, why: 'Muy chica en valor absoluto.' },
            { t: 'r = 0,78 entre horas de estudio y nota', c: 0, why: 'Alta y positiva.' }
          ],
          explain: 'El signo dice la dirección; el valor absoluto, la fuerza de la relación <b>lineal</b>.' },
        { id: 'datos-3-03', type: 'mc', q: 'En un dataset de empleados junior aparece un sueldo de $1.000.000.000. ¿Qué hacés primero?',
          options: [
            { t: 'Investigar si es un error de carga (ceros de más, otra moneda) antes de decidir', ok: true, why: 'El EDA es para eso: un outlier se entiende antes de tocarlo.' },
            { t: 'Borrarlo sin mirar', ok: false, why: 'Podés perder un dato real o no entender un problema sistemático de carga.' },
            { t: 'Dejarlo: el modelo se las arregla', ok: false, why: 'Un valor así distorsiona la media, la correlación y muchos modelos.' },
            { t: 'Reemplazar toda la columna por la media', ok: false, why: 'La media está contaminada justamente por ese valor.' }
          ],
          explain: 'Detectar → investigar → decidir (corregir, excluir o mantener) y dejarlo anotado.' },
        { id: 'datos-3-04', type: 'tf', q: 'Marcá V o F.',
          statements: [
            { t: 'r = 0 significa que las variables no tienen ninguna relación.', ok: false, why: 'Solo que no hay relación <b>lineal</b>. Una parábola perfecta puede dar r ≈ 0.' },
            { t: 'Un solo outlier puede cambiar mucho el valor de r.', ok: true, why: 'Pearson usa medias y desvíos, que se dejan arrastrar.' },
            { t: 'En una distribución sesgada a la derecha la media es mayor que la mediana.', ok: true, why: 'La cola de valores altos tira la media hacia arriba.' },
            { t: 'Si dos variables tienen r = 0,9, una causa la otra.', ok: false, why: 'Puede haber una tercera variable o ser casualidad. Correlación ≠ causalidad.' },
            { t: 'El EDA se hace antes de elegir el modelo.', ok: true, why: 'Te dice qué limpiar y qué variables sirven.' }
          ],
          explain: 'Siempre mirá el gráfico de dispersión además del número r.' },
        { id: 'datos-3-05', type: 'classify', q: '¿Es una técnica univariada o multivariada?',
          cats: ['Univariada', 'Multivariada'],
          items: [
            { t: 'Histograma de edades', c: 0, why: 'Una variable.' },
            { t: 'Boxplot de sueldos', c: 0, why: 'Una variable.' },
            { t: 'Gráfico de dispersión edad vs sueldo', c: 1, why: 'Relación entre dos.' },
            { t: 'Matriz de correlación con heatmap', c: 1, why: 'Todas contra todas.' },
            { t: 'Contar faltantes de la columna "ciudad"', c: 0, why: 'Una columna.' }
          ],
          explain: 'Univariado = cómo es cada variable. Multivariado = cómo se relacionan.' },
        { id: 'datos-3-06', type: 'mc', q: 'Querés ver de un vistazo qué pares de 10 variables numéricas están más relacionados. ¿Qué usás?',
          options: [
            { t: '<code>sns.heatmap(df.corr())</code>', ok: true, why: 'Matriz de correlaciones pintada: los colores fuertes saltan a la vista.' },
            { t: '10 histogramas', ok: false, why: 'Muestran cada variable sola, no las relaciones.' },
            { t: '<code>df.head()</code>', ok: false, why: 'Solo ves 5 filas.' },
            { t: 'Un gráfico de barras de la media de cada columna', ok: false, why: 'No dice nada de cómo se mueven juntas.' }
          ],
          explain: 'Para el heatmap de correlaciones conviene un mapa <b>divergente</b> (−1 y 1 en los extremos, 0 en el centro).' }
      ]
    },
    /* ---------------------------------------------------------------- 4 */
    {
      id: 'datos-4', title: 'PCA y clustering (K-Means y DBSCAN)', level: 2, req: ['datos-3'],
      lesson: `
<p><b>Escalar primero</b>: si una columna es el sueldo (en millones) y otra la edad (decenas), la grande domina cualquier distancia. <code>StandardScaler</code> lleva cada columna a media 0 y desvío 1: <b>z = (x − media) / desvío</b>.</p>
<p><b>PCA</b> (análisis de componentes principales) resume muchas variables en pocas <b>componentes</b> nuevas:</p>
<ul>
<li>PC1 es la dirección donde los datos <b>más varían</b>; PC2 la siguiente, perpendicular a PC1, y así.</li>
<li>Cada componente explica un porcentaje de la varianza (<code>pca.explained_variance_ratio_</code>). Se suelen tomar las que acumulan 80–95 %.</li>
<li>No usa etiquetas (es no supervisado) y sirve para visualizar en 2D o 3D, quitar ruido y acelerar modelos.</li>
</ul>
<pre class="code python">X = StandardScaler().fit_transform(df)
pca = PCA(n_components=2)
X2 = pca.fit_transform(X)</pre>
<p><b>Clustering</b>: agrupar sin etiquetas (segmentar clientes, por ejemplo).</p>
<ul>
<li><b>K-Means</b>: elegís k; pone k centroides, asigna cada punto al más cercano, mueve cada centroide al promedio de su grupo y repite hasta que no cambie. Bueno para grupos redondeados de tamaño parecido. Para elegir k: <b>método del codo</b> (graficar la inercia contra k y buscar donde deja de bajar mucho).</li>
<li><b>DBSCAN</b>: agrupa por <b>densidad</b> con <code>eps</code> (radio) y <code>min_samples</code>. No le decís cuántos grupos; encuentra formas irregulares y marca los puntos aislados como <b>ruido</b> (etiqueta −1).</li>
</ul>`,
      exercises: [
        { id: 'datos-4-01', type: 'steps',
          gen: (R) => {
            const media = R.int(30, 60), desv = R.pick([4, 5, 8, 10]), k = R.pick([-2, -1.5, -1, 0.5, 1, 1.5, 2, 2.5]);
            const x = media + k * desv;
            return {
              q: `Una columna tiene media <b>${media}</b> y desvío <b>${desv}</b>. Un valor es <b>${String(x).replace('.', ',')}</b>.`,
              steps: [
                { q: '¿Cuánto vale x − media?', a: x - media, tol: 0.01, explain: `${String(x).replace('.', ',')} − ${media}.` },
                { q: '¿Cuál es su valor escalado z?', a: k, tol: 0.01, explain: `(${String(x - media).replace('.', ',')}) / ${desv} = ${String(k).replace('.', ',')}.` }
              ]
            };
          },
          explain: 'z dice a cuántos desvíos del promedio está el dato, sin importar la unidad original.' },
        { id: 'datos-4-02', type: 'mc', q: '¿Por qué se escalan las variables antes de PCA o K-Means?',
          options: [
            { t: 'Porque ambos usan distancias o varianzas, y la variable con números más grandes dominaría', ok: true, why: 'Sin escalar, el sueldo en pesos aplasta a la edad.' },
            { t: 'Porque pandas no acepta números grandes', ok: false, why: 'Pandas acepta cualquier número; el problema es matemático.' },
            { t: 'Para que el modelo tenga etiquetas', ok: false, why: 'Escalar no crea etiquetas; ambos son no supervisados.' },
            { t: 'Para borrar los outliers', ok: false, why: 'El z-score no borra nada; los outliers quedan con z grande.' }
          ],
          explain: 'Regla: si el algoritmo mide distancias o varianzas, escalá.' },
        { id: 'datos-4-03', type: 'steps', q: 'Un PCA sobre 4 variables da estas proporciones de varianza explicada: <b>0,62 · 0,23 · 0,09 · 0,06</b>.',
          steps: [
            { q: '¿Qué proporción explican juntas PC1 y PC2?', a: 0.85, tol: 0.001, explain: '0,62 + 0,23 = 0,85 (85 %).' },
            { q: '¿Cuántas componentes necesitás como mínimo para llegar al 90 %?', a: 3, tol: 0, explain: '0,85 no alcanza; 0,85 + 0,09 = 0,94.' },
            { q: '¿Cuánto suman las cuatro?', a: 1, tol: 0.001, explain: 'Todas juntas explican el 100 % de la varianza.' }
          ],
          explain: 'Con 2 componentes ya podés graficar el 85 % de la información en un plano.' },
        { id: 'datos-4-04', type: 'classify', q: '¿K-Means o DBSCAN?',
          cats: ['K-Means', 'DBSCAN'],
          items: [
            { t: 'Hay que decirle cuántos grupos querés', c: 0, why: 'El parámetro k.' },
            { t: 'Marca puntos aislados como ruido (−1)', c: 1, why: 'Lo que no está en una zona densa queda afuera.' },
            { t: 'Encuentra grupos con forma de media luna o alargados', c: 1, why: 'Se basa en densidad, no en distancia a un centro.' },
            { t: 'Usa centroides que se recalculan como promedio', c: 0, why: 'Es su algoritmo.' },
            { t: 'Sus parámetros son eps y min_samples', c: 1, why: 'Radio de vecindad y mínimo de vecinos.' },
            { t: 'Se elige el parámetro con el método del codo', c: 0, why: 'Inercia contra k.' }
          ],
          explain: 'K-Means: rápido, grupos redondos, k fijo. DBSCAN: formas libres y ruido, pero sensible a eps.' },
        { id: 'datos-4-05', type: 'order', q: 'Ordená los pasos del algoritmo K-Means.',
          lines: ['Elegir k', 'Ubicar k centroides iniciales', 'Asignar cada punto al centroide más cercano', 'Mover cada centroide al promedio de sus puntos', 'Repetir asignar y mover hasta que nada cambie'],
          distractors: ['Etiquetar a mano cada cliente'],
          explain: 'Es no supervisado: nadie etiqueta. Puede terminar en un mínimo local; por eso se corre varias veces con inicios distintos.' },
        { id: 'datos-4-06', type: 'tf', q: 'Marcá V o F sobre PCA.',
          statements: [
            { t: 'PC1 es la dirección de máxima varianza.', ok: true, why: 'Por definición.' },
            { t: 'Las componentes principales son perpendiculares (no correlacionadas) entre sí.', ok: true, why: 'Cada una capta variación que las anteriores no captaron.' },
            { t: 'PCA necesita la variable objetivo (etiquetas) para funcionar.', ok: false, why: 'Es no supervisado.' },
            { t: 'Cada componente es una combinación de las variables originales.', ok: true, why: 'Por eso cuesta interpretarlas.' },
            { t: 'Si aplicás K-Means después de PCA los clusters pueden verse mejor separados.', ok: true, why: 'PCA quita ruido y dimensiones que confunden las distancias.' }
          ],
          explain: 'En el fondo PCA usa autovectores de la matriz de covarianza (lo ves en Álgebra lineal).' }
      ]
    },
    /* ---------------------------------------------------------------- 5 */
    {
      id: 'datos-5', title: 'Modelos supervisados con scikit-learn', level: 2, req: ['datos-1'],
      lesson: `
<p>Supervisado = aprender de ejemplos con respuesta. <b>Regresión</b> predice un número (precio de una casa); <b>clasificación</b> predice una categoría (spam / no spam).</p>
<p>En scikit-learn todos los modelos se usan igual:</p>
<pre class="code python">from sklearn.model_selection import train_test_split
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=0)
modelo = LinearRegression()
modelo.fit(X_train, y_train)        # entrenar
pred = modelo.predict(X_test)       # predecir datos que nunca vio</pre>
<table><tr><th>Modelo</th><th>Idea</th><th>Perilla clave</th></tr>
<tr><td>Regresión lineal</td><td>La recta y = αx + β que minimiza el error cuadrático</td><td>—</td></tr>
<tr><td>Ridge</td><td>Regresión lineal que penaliza coeficientes grandes (menos sobreajuste)</td><td>alpha</td></tr>
<tr><td>Regresión logística</td><td><b>Clasifica</b>: pasa la salida por la sigmoide σ(z) = 1/(1+e<sup>−z</sup>) → probabilidad 0–1</td><td>C</td></tr>
<tr><td>KNN</td><td>Vota entre los k vecinos más cercanos</td><td>k (chico = sensible al ruido; grande = suaviza de más)</td></tr>
<tr><td>Árbol de decisión</td><td>Preguntas sí/no en cadena; interpretable, sobreajusta</td><td>max_depth (poda); Random Forest = muchos árboles</td></tr>
<tr><td>SVM</td><td>El hiperplano con <b>mayor margen</b>; el <i>truco del kernel</i> (RBF, polinómico) separa lo no lineal</td><td>C alto = margen chico y pocos errores en entrenamiento</td></tr>
<tr><td>SGD</td><td>Descenso de gradiente con mini-lotes aleatorios: barato con millones de filas</td><td>learning_rate (alto oscila, bajo tarda)</td></tr></table>
<p><b>Métricas de regresión</b>: <b>MAE</b> = promedio de |error|; <b>MSE</b> = promedio de error² (castiga más los errores grandes); <b>R²</b> = qué parte de la variación explica el modelo (1 = perfecto, 0 = igual que predecir siempre la media).</p>`,
      exercises: [
        { id: 'datos-5-01', type: 'steps',
          gen: (R) => {
            const e = R.sample(4, () => R.pick([-4, -3, -2, -1, 1, 2, 3, 4]));
            const mae = e.reduce((s, v) => s + Math.abs(v), 0) / 4, mse = e.reduce((s, v) => s + v * v, 0) / 4;
            return {
              q: `Un modelo se equivocó así en 4 casas (real − predicho, en miles de dólares): <b>${e.join(' · ')}</b>.`,
              steps: [
                { q: '¿Cuánto da el MAE?', a: mae, tol: 0.01, explain: `Promedio de los valores absolutos: ${e.map(Math.abs).join(' + ')} = ${e.reduce((s, v) => s + Math.abs(v), 0)}; / 4 = ${String(mae).replace('.', ',')}.` },
                { q: '¿Cuánto da el MSE?', a: mse, tol: 0.01, explain: `Promedio de los cuadrados: ${e.map((v) => v * v).join(' + ')} = ${e.reduce((s, v) => s + v * v, 0)}; / 4 = ${String(mse).replace('.', ',')}.` }
              ]
            };
          },
          explain: 'El MSE crece mucho más con un error grande: por eso se usa cuando equivocarse por mucho es grave.' },
        { id: 'datos-5-02', type: 'classify', q: '¿Regresión o clasificación?',
          cats: ['Regresión', 'Clasificación'],
          items: [
            { t: 'Predecir el precio de un departamento', c: 0, why: 'Número continuo.' },
            { t: 'Decidir si un mail es spam', c: 1, why: 'Dos categorías.' },
            { t: 'Reconocer qué dígito (0–9) está escrito a mano', c: 1, why: '10 categorías.' },
            { t: 'Estimar la demanda eléctrica de mañana en MW', c: 0, why: 'Número.' },
            { t: 'Usar regresión logística para saber si un cliente compra', c: 1, why: 'A pesar del nombre, la logística clasifica.' }
          ],
          explain: 'Mirá qué tipo de respuesta querés: número → regresión; etiqueta → clasificación.' },
        { id: 'datos-5-03', type: 'fill', lang: 'python', q: 'Completá el flujo de scikit-learn reservando el 20 % para prueba.',
          code: `X_train, X_test, y_train, y_test = train_test_split(X, y, [[0]]=0.2)\nmodelo = KNeighborsClassifier(n_neighbors=5)\nmodelo.[[1]](X_train, y_train)\npred = modelo.[[2]](X_test)`,
          blanks: [ { a: ['test_size'], hint: 'proporción para prueba' }, { a: ['fit'], hint: 'entrenar' }, { a: ['predict'], hint: 'predecir' } ],
          explain: 'Se evalúa con <code>X_test</code> porque mide cómo le va con datos que nunca vio (si no, no detectás el sobreajuste).' },
        { id: 'datos-5-04', type: 'tf', q: 'Marcá V o F.',
          statements: [
            { t: 'Ridge penaliza coeficientes grandes para que el modelo sobreajuste menos.', ok: true, why: 'Suma alpha·(suma de coeficientes²) al error.' },
            { t: 'En una SVM, un C muy alto prioriza no equivocarse en entrenamiento aunque el margen quede chico.', ok: true, why: 'C es cuánto castiga los errores; alto = margen estrecho, riesgo de sobreajuste.' },
            { t: 'El kernel RBF sirve cuando las clases se separan con una recta.', ok: false, why: 'Para eso alcanza el kernel lineal; RBF es para fronteras curvas.' },
            { t: 'Un R² de 1 significa predicción perfecta en esos datos.', ok: true, why: 'Explica toda la variación.' },
            { t: 'Random Forest combina muchos árboles para generalizar mejor que uno solo.', ok: true, why: 'Cada árbol ve datos y variables distintas; se promedia/vota.' }
          ],
          explain: 'Casi todas las perillas regulan lo mismo: ajustarse a los datos vs. generalizar.' },
        { id: 'datos-5-05', type: 'mc', q: 'Entrenás con SGD y la pérdida salta de arriba a abajo sin bajar. ¿Qué es lo más probable?',
          options: [
            { t: 'La tasa de aprendizaje es demasiado alta', ok: true, why: 'Pasos muy grandes saltan por encima del mínimo y oscilan.' },
            { t: 'La tasa de aprendizaje es demasiado baja', ok: false, why: 'Con una tasa baja baja lento pero parejo, no oscila.' },
            { t: 'Faltan columnas', ok: false, why: 'Eso no explica oscilaciones.' },
            { t: 'El test_size es 0,2', ok: false, why: 'La división no hace oscilar el entrenamiento.' }
          ],
          explain: 'Probá bajar el learning_rate o usar uno adaptativo.' },
        { id: 'datos-5-06', type: 'steps', q: 'Una regresión logística calcula z = 2·x − 4 para la probabilidad de que un cliente compre. Usá σ(z) = 1/(1+e<sup>−z</sup>).',
          steps: [
            { q: 'Si x = 2, ¿cuánto vale z?', a: 0, tol: 0, explain: '2·2 − 4 = 0.' },
            { q: '¿Cuánto vale σ(0)?', a: 0.5, tol: 0.001, explain: '1/(1+1) = 0,5: justo en la frontera.' },
            { q: 'Si x = 4 (z = 4), ¿la probabilidad es mayor o menor a 0,5?', choices: ['Mayor', 'Menor'], a: 0, explain: 'z positivo → σ > 0,5 (≈ 0,98).' }
          ],
          explain: 'Con umbral 0,5, la frontera de decisión es donde z = 0.' },
        { id: 'datos-5-07', type: 'mc', q: 'En KNN, ¿qué pasa si usás k = 1?',
          options: [
            { t: 'Copia al vecino más cercano: muy sensible al ruido (sobreajusta)', ok: true, why: 'Un solo punto raro decide.' },
            { t: 'Siempre predice la clase mayoritaria', ok: false, why: 'Eso pasa con k enorme (igual a todos los datos).' },
            { t: 'No puede predecir', ok: false, why: 'Funciona; solo que es inestable.' },
            { t: 'Se vuelve una regresión lineal', ok: false, why: 'No tiene relación.' }
          ],
          explain: 'Se elige k probando varios valores y midiendo en validación. KNN también necesita escalar las variables.' }
      ]
    },
    /* ---------------------------------------------------------------- 6 */
    {
      id: 'datos-6', title: 'Dónde viven los datos: SQL, NoSQL, data warehouse y procesamiento', level: 2, req: [],
      lesson: `
<table><tr><th></th><th>SQL (relacional)</th><th>NoSQL</th></tr>
<tr><td>Modelo</td><td>Tablas con esquema fijo</td><td>Documentos, clave-valor, grafos, columnas</td></tr>
<tr><td>Escala</td><td>Vertical (servidor más potente)</td><td>Horizontal (más servidores)</td></tr>
<tr><td>Fuerte en</td><td>Transacciones <b>ACID</b>, integridad</td><td>Flexibilidad, volumen, velocidad</td></tr>
<tr><td>Ejemplos</td><td>PostgreSQL, MySQL, Oracle</td><td>MongoDB (documentos), Redis (clave-valor), Neo4j (grafos), Cassandra (columnas)</td></tr></table>
<p><b>Teorema CAP</b>: un sistema distribuido, ante un corte de red (Partición), tiene que elegir entre <b>Consistencia</b> (todos ven el mismo dato) y <b>Disponibilidad</b> (siempre responde).</p>
<p><b>OLTP</b> = bases del día a día (muchas operaciones chicas: vender, cobrar). <b>OLAP</b> = análisis (consultas grandes sobre historia).</p>
<p>Un <b>Data Warehouse</b> junta datos históricos de muchas fuentes, limpios e integrados, separado de los sistemas operativos. Niveles: <b>obtención</b> (extraer de fuentes internas y externas con triggers, logs o monitoreo), <b>conservación</b> (el almacén, con esquemas <b>estrella</b> o <b>copo de nieve</b> y <b>data marts</b> por área) y <b>entrega</b> (reportes, OLAP, minería de datos, tableros). Los carga un proceso <b>ETL</b>: Extraer → Transformar → Cargar.</p>
<p>Esquema <b>estrella</b>: una <b>tabla de hechos</b> en el centro (ventas: cantidad, importe, con claves) rodeada de <b>dimensiones</b> (fecha, producto, sucursal, cliente).</p>
<p><b>Tipos de procesamiento</b>: <b>batch</b> (bloques, con demora aceptable: resumen mensual), <b>tiempo real / streaming</b> (latencia mínima: fraude con tarjeta; Kafka transporta los eventos, Spark/Storm los procesan) e <b>interactivo</b> (el usuario consulta y filtra: un tablero web).</p>`,
      exercises: [
        { id: 'datos-6-01', type: 'classify', q: '¿Qué tipo de base usarías?',
          cats: ['Relacional', 'Documentos', 'Clave-valor', 'Grafos'],
          items: [
            { t: 'Cuentas bancarias con transferencias que no pueden quedar a medias', c: 0, why: 'Necesitás ACID.' },
            { t: 'Perfiles de una red social con campos distintos para cada usuario', c: 1, why: 'Esquema flexible tipo JSON (MongoDB).' },
            { t: 'Sesiones de usuarios web: id de sesión → estado', c: 2, why: 'Acceso ultrarrápido por clave (Redis).' },
            { t: '"Amigos de mis amigos que trabajan en X"', c: 3, why: 'Recorrer relaciones es lo que mejor hace un grafo (Neo4j).' },
            { t: 'Empleados con legajo, nombre y departamento', c: 0, why: 'Datos tabulares con estructura fija.' }
          ],
          explain: 'NoSQL no es "mejor": es otra herramienta para otros problemas.' },
        { id: 'datos-6-02', type: 'classify', q: '¿Batch, tiempo real o interactivo?',
          cats: ['Batch', 'Tiempo real', 'Interactivo'],
          items: [
            { t: 'Detectar una compra fraudulenta antes de aprobarla', c: 1, why: 'Hay que decidir en milisegundos.' },
            { t: 'Informe de ventas de fin de mes', c: 0, why: 'Se puede procesar de noche, todo junto.' },
            { t: 'Tablero donde el gerente filtra por provincia', c: 2, why: 'El usuario consulta y explora.' },
            { t: 'Alertas meteorológicas a partir de sensores', c: 1, why: 'Los datos llegan continuamente y la alerta es urgente.' },
            { t: 'Recalcular recomendaciones una vez por día', c: 0, why: 'Proceso por lotes programado.' }
          ],
          explain: 'Netflix y Amazon combinan los tres según la tarea.' },
        { id: 'datos-6-03', type: 'order', q: 'Ordená el camino de los datos hasta un reporte.',
          lines: ['Identificar las fuentes (ventas, CRM, web)', 'Extraer los datos', 'Transformar: limpiar, unificar formatos y claves', 'Cargar en el data warehouse', 'Armar un data mart para el área comercial', 'Reportes y análisis OLAP'],
          explain: 'ETL = Extract, Transform, Load. El data mart es un subconjunto del almacén enfocado en un área.' },
        { id: 'datos-6-04', type: 'tf', q: 'Marcá V o F.',
          statements: [
            { t: 'Un data warehouse reemplaza a la base de datos del sistema de ventas.', ok: false, why: 'Está separado: el sistema de ventas sigue operando (OLTP) y el almacén se alimenta de él.' },
            { t: 'En un esquema estrella, las medidas numéricas (importe, cantidad) van en la tabla de hechos.', ok: true, why: 'Las dimensiones describen el contexto (cuándo, qué, dónde).' },
            { t: 'Las bases NoSQL suelen escalar agregando más servidores.', ok: true, why: 'Escalado horizontal.' },
            { t: 'Según CAP, ante una partición de red se puede tener a la vez consistencia y disponibilidad perfectas.', ok: false, why: 'Justamente hay que resignar una de las dos.' },
            { t: 'Las tareas de preparación de datos se hacen una sola vez en todo el proyecto.', ok: false, why: 'Se repiten: los datos cambian, llegan nuevos y aparecen inconsistencias.' }
          ],
          explain: 'OLTP para operar, OLAP/data warehouse para analizar.' },
        { id: 'datos-6-05', type: 'match', q: 'Uní cada tecnología con su papel.',
          pairs: [
            { l: 'Apache Kafka', r: 'Transportar flujos de eventos en tiempo real' },
            { l: 'Apache Spark', r: 'Procesar grandes volúmenes en un clúster' },
            { l: 'Redis', r: 'Base clave-valor en memoria' },
            { l: 'Amazon Redshift / Snowflake', r: 'Data warehouse en la nube' },
            { l: 'Pentaho / Talend', r: 'Herramientas ETL de código abierto' },
            { l: 'MongoDB', r: 'Base de documentos' }
          ],
          explain: 'Uber y empresas de logística usan Kafka para millones de eventos por día.' },
        { id: 'datos-6-06', type: 'mc', q: '¿Qué consulta es típica de OLAP y no de OLTP?',
          options: [
            { t: 'Ventas totales por provincia y por mes de los últimos 5 años', ok: true, why: 'Resume mucha historia en varias dimensiones.' },
            { t: 'Registrar la venta del ticket 10234', ok: false, why: 'Operación chica del día a día (OLTP).' },
            { t: 'Actualizar el domicilio de un cliente', ok: false, why: 'Transacción operativa.' },
            { t: 'Descontar stock al vender', ok: false, why: 'Transacción operativa.' }
          ],
          explain: 'OLAP = muchas filas leídas, pocas escritas; OLTP = muchas operaciones cortas.' }
      ]
    }
  ],
  exam: { title: 'Simulacro de ciencia de datos', minutes: 25, pick: 12, types: ['mc', 'tf', 'classify', 'match', 'steps', 'fill'], note: 'Mezcla pandas, gráficos, EDA, modelos y almacenamiento.' }
});
