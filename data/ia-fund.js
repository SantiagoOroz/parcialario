/* Inteligencia Artificial · Fundamentos de machine learning.
   El árbol de temas va en el campo `req` de cada tema (ver data/FORMATO.md). */
UTN.addSubject({
  id: 'ia-fund',
  name: 'IA · Fundamentos de machine learning',
  short: 'IA · Fundamentos',
  color: 'ia',
  blurb: 'Qué es la IA, cómo aprende una máquina a partir de datos, cómo se evalúa un modelo, redes neuronales y uso responsable.',
  stages: [
    {
      id: 'ia-fund-1', title: 'Qué es la IA y los tres tipos de aprendizaje', level: 1, req: [],
      lesson: `
<p><b>Inteligencia artificial</b> es el campo que construye sistemas que hacen tareas que asociamos a la inteligencia: reconocer, predecir, decidir, conversar. Hay dos grandes enfoques:</p>
<ul>
<li><b>Simbólico (reglas)</b>: una persona escribe las reglas ("si la temperatura &gt; 38 entonces fiebre"). Es explicable pero no escala a problemas difusos como reconocer una cara.</li>
<li><b>Aprendizaje automático (machine learning, ML)</b>: el sistema <b>aprende las reglas a partir de ejemplos</b>. El <b>aprendizaje profundo</b> (deep learning) es ML con redes neuronales de muchas capas.</li>
</ul>
<p>IA ⊃ ML ⊃ deep learning. Hay tres formas de aprender:</p>
<table>
<tr><th>Tipo</th><th>Qué recibe</th><th>Ejemplos</th></tr>
<tr><td><b>Supervisado</b></td><td>Ejemplos con la respuesta correcta (<i>etiqueta</i>)</td><td>Clasificación (¿spam o no?) y regresión (precio de una casa)</td></tr>
<tr><td><b>No supervisado</b></td><td>Datos sin etiqueta: busca estructura</td><td>Agrupar clientes parecidos (clustering), comprimir datos</td></tr>
<tr><td><b>Por refuerzo</b></td><td>Una <b>recompensa</b> después de actuar en un entorno</td><td>Aprender a jugar, controlar un robot</td></tr>
</table>
<p>Vocabulario: cada ejemplo tiene <b>características</b> (features, las entradas) y, si es supervisado, una <b>etiqueta</b> (la salida esperada). <b>Entrenar</b> es ajustar los parámetros del modelo para que se equivoque lo menos posible. <b>Inferir</b> es usar el modelo ya entrenado con datos nuevos.</p>`,
      exercises: [
        { id: 'ia-fund-1-01', type: 'classify', q: 'Clasificá cada problema según el tipo de aprendizaje que mejor le corresponde.',
          cats: ['Supervisado', 'No supervisado', 'Por refuerzo'],
          items: [
            { t: 'Predecir si un mail es spam a partir de mails ya marcados', c: 0, why: 'Hay ejemplos con la respuesta (spam / no spam): es clasificación supervisada.' },
            { t: 'Agrupar canciones parecidas sin tener géneros cargados', c: 1, why: 'No hay etiquetas: el modelo busca grupos solo (clustering).' },
            { t: 'Un robot que aprende a caminar probando y recibiendo puntos por avanzar', c: 2, why: 'Actúa, recibe una recompensa y mejora: es refuerzo.' },
            { t: 'Estimar el precio de un departamento con datos de ventas pasadas', c: 0, why: 'Hay precios reales (etiqueta numérica): es regresión supervisada.' },
            { t: 'Un programa que aprende a jugar al ajedrez jugando contra sí mismo', c: 2, why: 'Gana o pierde (recompensa) según sus jugadas: refuerzo.' },
            { t: 'Detectar transacciones raras sin saber de antemano cuáles son fraude', c: 1, why: 'Detección de anomalías sin etiquetas: no supervisado.' }
          ],
          explain: 'La pregunta clave es qué información recibe el sistema: la respuesta correcta (supervisado), nada más que los datos (no supervisado) o una recompensa por sus acciones (refuerzo).' },
        { id: 'ia-fund-1-02', type: 'mc', q: '¿Cuál es la relación correcta entre IA, machine learning y deep learning?',
          options: [
            { t: 'Deep learning está dentro de ML, y ML está dentro de IA.', ok: true, why: 'Deep learning es una forma de ML (con redes de muchas capas) y ML es una forma de hacer IA.' },
            { t: 'Son tres nombres para lo mismo.', ok: false, why: 'Hay IA sin aprendizaje (sistemas de reglas) y ML sin redes profundas (árboles de decisión).' },
            { t: 'ML está dentro de deep learning.', ok: false, why: 'Es al revés: deep learning es un caso particular de ML.' },
            { t: 'La IA es una parte del deep learning.', ok: false, why: 'La IA es el campo más amplio de los tres.' }
          ],
          explain: 'IA es el campo general; ML es aprender a partir de datos; deep learning es ML con redes neuronales profundas.' },
        { id: 'ia-fund-1-03', type: 'tf', q: 'Marcá verdadero o falso.',
          statements: [
            { t: 'En aprendizaje supervisado cada ejemplo de entrenamiento trae la respuesta esperada.', ok: true, why: 'Esa respuesta es la etiqueta, y es lo que lo hace "supervisado".' },
            { t: 'Un sistema de reglas escritas a mano no es inteligencia artificial.', ok: false, why: 'Los sistemas expertos de reglas son IA simbólica: fueron la IA dominante en los 80.' },
            { t: 'Inferir es usar el modelo ya entrenado con datos nuevos.', ok: true, why: 'Entrenar ajusta el modelo; inferir lo usa.' },
            { t: 'En aprendizaje por refuerzo alguien le dice al agente cuál era la acción correcta en cada paso.', ok: false, why: 'Solo recibe una recompensa (a veces mucho después); tiene que descubrir qué acción la causó.' },
            { t: 'Regresión significa predecir un número; clasificación, predecir una categoría.', ok: true, why: 'Precio o temperatura = regresión; spam/no spam o perro/gato = clasificación.' }
          ],
          explain: 'Supervisado = con respuestas; refuerzo = con recompensas; regresión = número; clasificación = categoría.' },
        { id: 'ia-fund-1-04', type: 'match', q: 'Uní cada término con su significado.',
          pairs: [
            { l: 'Característica (feature)', r: 'Un dato de entrada del ejemplo, como los m² de una casa' },
            { l: 'Etiqueta', r: 'La respuesta que el modelo debe aprender a dar' },
            { l: 'Entrenar', r: 'Ajustar los parámetros para equivocarse lo menos posible' },
            { l: 'Inferencia', r: 'Usar el modelo entrenado con datos nuevos' },
            { l: 'Clustering', r: 'Agrupar ejemplos parecidos sin etiquetas' }
          ],
          explain: 'Este vocabulario se repite en todas las materias de IA: features → modelo → predicción, comparada con la etiqueta.' },
        { id: 'ia-fund-1-05', type: 'mc', q: 'Querés que un programa reconozca gatos en fotos. ¿Por qué hoy se usa ML y no reglas escritas a mano?',
          options: [
            { t: 'Porque es casi imposible escribir reglas que cubran todas las poses, luces y razas; con muchos ejemplos el modelo aprende los patrones solo.', ok: true, why: 'Es el caso típico donde ML gana: el patrón existe pero no sabemos describirlo con reglas.' },
            { t: 'Porque ML no necesita datos.', ok: false, why: 'Al contrario: ML necesita muchos datos de ejemplo.' },
            { t: 'Porque las reglas a mano siempre son más lentas de ejecutar.', ok: false, why: 'Las reglas suelen ser rapidísimas; el problema es escribirlas.' },
            { t: 'Porque ML nunca se equivoca.', ok: false, why: 'Todo modelo de ML se equivoca a veces; por eso se mide su error.' }
          ],
          explain: 'ML conviene cuando hay muchos ejemplos y la regla es difícil de expresar. Si la regla es simple y conocida (calcular el IVA), no hace falta ML.' },
        { id: 'ia-fund-1-06', type: 'classify', q: '¿Es clasificación o regresión?',
          cats: ['Clasificación', 'Regresión'],
          items: [
            { t: 'La temperatura de mañana en grados', c: 1, why: 'Es un número continuo.' },
            { t: 'Si un tumor es benigno o maligno', c: 0, why: 'Dos categorías.' },
            { t: 'Qué dígito (0 a 9) hay escrito en una imagen', c: 0, why: 'Diez categorías: aunque sean números, no se promedian ni se ordenan.' },
            { t: 'Cuántos minutos tardará un pedido en llegar', c: 1, why: 'Cantidad numérica.' },
            { t: 'El idioma de un texto', c: 0, why: 'Categoría entre varias.' }
          ],
          explain: 'Si tiene sentido decir "le erré por 3 unidades", es regresión. Si la respuesta es una clase, es clasificación (aunque la clase se escriba con un número).' }
      ]
    },
    {
      id: 'ia-fund-2', title: 'Datos, sobreajuste y métricas', level: 2, req: ['ia-fund-1'],
      lesson: `
<p>Un modelo se evalúa con datos <b>que no vio al entrenar</b>. Por eso se separan:</p>
<ul>
<li><b>Entrenamiento</b> (train, ~70%): para ajustar el modelo.</li>
<li><b>Validación</b> (~15%): para elegir hiperparámetros y comparar modelos.</li>
<li><b>Prueba</b> (test, ~15%): se usa <b>una sola vez</b> al final para estimar cómo le irá en el mundo real.</li>
</ul>
<p><b>Sobreajuste (overfitting)</b>: el modelo memoriza el entrenamiento, incluido el ruido. Señal: error bajo en train y alto en validación. <b>Subajuste (underfitting)</b>: el modelo es demasiado simple y le va mal en los dos. Contra el sobreajuste: más datos, un modelo más simple, regularización, parar antes (early stopping), aumentar datos.</p>
<p><b>Fuga de datos (data leakage)</b>: información del test se cuela en el entrenamiento (por ejemplo, la misma persona en train y en test, o una columna que "delata" la respuesta). Da resultados excelentes que después no se repiten.</p>
<p><b>Métricas de clasificación</b> a partir de la matriz de confusión (VP verdaderos positivos, FP falsos positivos, FN falsos negativos, VN verdaderos negativos):</p>
<ul>
<li><b>Exactitud (accuracy)</b> = (VP+VN) / total. Engaña con clases desbalanceadas: si el 99% no es fraude, decir siempre "no fraude" da 99%.</li>
<li><b>Precisión</b> = VP / (VP+FP): de lo que marqué como positivo, cuánto lo era.</li>
<li><b>Exhaustividad (recall)</b> = VP / (VP+FN): de los positivos reales, cuántos encontré.</li>
<li><b>F1</b> = 2·P·R / (P+R): equilibrio entre las dos.</li>
</ul>`,
      exercises: [
        { id: 'ia-fund-2-01', type: 'mc', q: 'Un modelo tiene 99% de exactitud en entrenamiento y 62% en validación. ¿Qué pasa?',
          options: [
            { t: 'Sobreajuste: memorizó el entrenamiento y no generaliza.', ok: true, why: 'La gran diferencia entre train y validación es la señal típica.' },
            { t: 'Subajuste: el modelo es demasiado simple.', ok: false, why: 'Con subajuste le iría mal también en entrenamiento.' },
            { t: 'Está perfecto: lo que importa es el 99%.', ok: false, why: 'Lo que importa es cómo le va con datos nuevos, y ahí rinde 62%.' },
            { t: 'Hay que evaluar sobre el test muchas veces hasta que dé bien.', ok: false, why: 'Eso es ajustar al test: se convierte en otro conjunto de entrenamiento y deja de medir.' }
          ],
          explain: 'Sobreajuste = brecha grande entre entrenamiento y validación. Se combate con más datos, modelos más simples o regularización.' },
        { id: 'ia-fund-2-02', type: 'steps', q: 'Métricas a partir de una matriz de confusión con datos al azar.',
          gen: (R) => {
            const vp = R.int(20, 80), fp = R.int(5, 40), fn = R.int(5, 40), vn = R.int(100, 400);
            const r2 = (x) => Math.round(x * 1000) / 1000;
            const tot = vp + fp + fn + vn, acc = r2((vp + vn) / tot), p = r2(vp / (vp + fp)), rc = r2(vp / (vp + fn));
            const f1 = r2((2 * (vp / (vp + fp)) * (vp / (vp + fn))) / (vp / (vp + fp) + vp / (vp + fn)));
            return {
              q: `Un detector de fraude dio: VP = ${vp}, FP = ${fp}, FN = ${fn}, VN = ${vn}. Respondé con 3 decimales (proporción entre 0 y 1).`,
              steps: [
                { q: 'Exactitud (accuracy)', a: acc, tol: 0.002, hint: '(VP+VN) / total', explain: `(${vp}+${vn}) / ${tot} = ${acc}` },
                { q: 'Precisión', a: p, tol: 0.002, hint: 'VP / (VP+FP)', explain: `${vp} / ${vp + fp} = ${p}` },
                { q: 'Exhaustividad (recall)', a: rc, tol: 0.002, hint: 'VP / (VP+FN)', explain: `${vp} / ${vp + fn} = ${rc}` },
                { q: 'F1', a: f1, tol: 0.003, hint: '2·P·R / (P+R)', explain: `2·${p}·${rc} / (${p}+${rc}) ≈ ${f1}` }
              ]
            };
          },
          hints: ['Precisión mira la columna de lo que el modelo predijo positivo; recall, la fila de lo que era positivo de verdad.'],
          explain: 'Fijate que la exactitud suele salir alta por los muchos VN: por eso en problemas desbalanceados se miran precisión y recall.' },
        { id: 'ia-fund-2-03', type: 'mc', q: 'Un test médico para una enfermedad grave y tratable. ¿Qué métrica conviene priorizar?',
          options: [
            { t: 'Recall: que se escapen la menor cantidad de enfermos posible.', ok: true, why: 'Un falso negativo (enfermo que no se detecta) es lo más caro acá; un falso positivo se descarta con otro estudio.' },
            { t: 'Precisión, aunque se escapen enfermos.', ok: false, why: 'Priorizar precisión reduce falsas alarmas a costa de perder casos reales.' },
            { t: 'Exactitud, porque es la más completa.', ok: false, why: 'Con pocas personas enfermas, la exactitud puede ser altísima detectando a nadie.' },
            { t: 'Ninguna: los modelos médicos no se miden.', ok: false, why: 'Se miden y se regulan, justamente por el riesgo.' }
          ],
          explain: 'La métrica depende del costo de cada error. Filtro de spam: conviene precisión (no tirar mails buenos). Detección de una enfermedad: recall.' },
        { id: 'ia-fund-2-04', type: 'tf', q: 'Sobre cómo dividir los datos.',
          statements: [
            { t: 'El conjunto de test se usa una sola vez, al final.', ok: true, why: 'Si se usa para tomar decisiones, deja de ser una estimación honesta.' },
            { t: 'Si hay fotos de la misma persona en train y en test, el resultado puede salir inflado.', ok: true, why: 'Es fuga de datos: el modelo reconoce a la persona, no aprende la tarea.' },
            { t: 'Para elegir hiperparámetros se usa el conjunto de validación.', ok: true, why: 'Para eso existe la validación, separada del test.' },
            { t: 'Más datos de entrenamiento siempre empeoran el sobreajuste.', ok: false, why: 'En general es al revés: más datos (y variados) ayudan a generalizar.' }
          ],
          explain: 'Entrenamiento ajusta, validación elige, test mide una vez. Cualquier contacto del test con el entrenamiento arruina la medición.' },
        { id: 'ia-fund-2-05', type: 'classify', q: '¿Ayuda a reducir el sobreajuste o no?',
          cats: ['Ayuda', 'No ayuda (o empeora)'],
          items: [
            { t: 'Conseguir más ejemplos variados', c: 0, why: 'Es lo más efectivo: cuesta más memorizar.' },
            { t: 'Usar un modelo con muchísimos más parámetros sin más datos', c: 1, why: 'Más capacidad de memorizar: suele empeorar el sobreajuste.' },
            { t: 'Regularización (penalizar pesos grandes)', c: 0, why: 'Obliga al modelo a ser más simple.' },
            { t: 'Parar el entrenamiento cuando el error de validación empieza a subir', c: 0, why: 'Es early stopping.' },
            { t: 'Entrenar muchas más épocas cuando la validación ya empeora', c: 1, why: 'Justamente ahí empieza a memorizar.' },
            { t: 'Aumentar datos (rotar, recortar o cambiar el brillo de las fotos)', c: 0, why: 'Data augmentation: más variedad sin juntar datos nuevos.' }
          ],
          explain: 'Todo lo que limite la capacidad de memorizar o agregue variedad ayuda contra el sobreajuste.' },
        { id: 'ia-fund-2-06', type: 'mc', q: 'En un banco, el 0,5% de las transacciones son fraude. Un modelo que dice "no es fraude" siempre, ¿qué exactitud tiene?',
          options: [
            { t: '99,5%, y aun así no sirve para nada.', ok: true, why: 'Acierta todas las legítimas y no detecta ningún fraude: recall = 0.' },
            { t: '0,5%', ok: false, why: 'Eso sería si acertara solo los fraudes.' },
            { t: '50%', ok: false, why: 'No adivina al azar: dice siempre lo mismo.' },
            { t: 'No se puede calcular.', ok: false, why: 'Se calcula: acierta el 99,5% de los casos.' }
          ],
          explain: 'Con clases desbalanceadas la exactitud engaña. Por eso se miran precisión, recall y F1 de la clase minoritaria.' }
      ]
    },
    {
      id: 'ia-fund-3', title: 'Modelos clásicos: regresión, árboles, vecinos y k-means', level: 2, req: ['ia-fund-2'],
      lesson: `
<ul>
<li><b>Regresión lineal</b>: predice un número como <code>y = w·x + b</code>. Se entrena minimizando el <b>error cuadrático medio</b> (MSE): el promedio de (predicción − real)².</li>
<li><b>Regresión logística</b>: a pesar del nombre, <b>clasifica</b>. Pasa <code>w·x + b</code> por la función sigmoide, que da un valor entre 0 y 1 interpretado como probabilidad.</li>
<li><b>Árbol de decisión</b>: una serie de preguntas sí/no sobre las características ("¿ingreso &gt; X?"). Muy explicable; un árbol muy profundo sobreajusta. Un <b>bosque aleatorio</b> (random forest) promedia muchos árboles y generaliza mejor.</li>
<li><b>k vecinos más cercanos (k-NN)</b>: para clasificar un punto nuevo, mira los k ejemplos más parecidos y vota. No "entrena" nada, pero es lento al predecir y sensible a la escala de las variables.</li>
<li><b>k-means</b> (no supervisado): elige k centros, asigna cada punto al centro más cercano, mueve cada centro al promedio de sus puntos y repite hasta que no cambie.</li>
</ul>
<p>Antes de usar distancias (k-NN, k-means) conviene <b>normalizar</b>: si una variable va de 0 a 1.000.000 y otra de 0 a 1, la primera domina la distancia.</p>`,
      exercises: [
        { id: 'ia-fund-3-01', type: 'steps', q: 'Error cuadrático medio con datos al azar.',
          gen: (R) => {
            const real = R.sample(3, () => R.int(2, 12)), pred = real.map((v) => v + R.pick([-2, -1, 1, 2, 3]));
            const err = real.map((v, i) => pred[i] - v), mse = Math.round((err.reduce((t, e) => t + e * e, 0) / 3) * 100) / 100;
            return {
              q: `Valores reales: ${real.join(', ')}. Predicciones del modelo: ${pred.join(', ')}.`,
              steps: [
                { q: 'Suma de los errores al cuadrado', a: err.reduce((t, e) => t + e * e, 0), tol: 0, hint: 'Para cada par: (pred − real)².', explain: err.map((e) => `(${e})² = ${e * e}`).join(' · ') },
                { q: 'MSE (con 2 decimales)', a: mse, tol: 0.01, hint: 'Dividí por la cantidad de datos (3).', explain: `MSE = suma / 3 = ${mse}` }
              ]
            };
          },
          hints: ['Se eleva al cuadrado para que los errores negativos no cancelen a los positivos y para castigar más los errores grandes.'],
          explain: 'El MSE castiga más los errores grandes: un error de 3 pesa 9, uno de 1 pesa 1.' },
        { id: 'ia-fund-3-02', type: 'mc', q: 'La regresión logística sirve para…',
          options: [
            { t: 'Clasificar: da una probabilidad entre 0 y 1 de pertenecer a una clase.', ok: true, why: 'La sigmoide convierte el puntaje lineal en una probabilidad.' },
            { t: 'Predecir números como precios.', ok: false, why: 'Eso es la regresión lineal; el nombre confunde.' },
            { t: 'Agrupar datos sin etiquetas.', ok: false, why: 'Eso es clustering (por ejemplo, k-means).' },
            { t: 'Comprimir imágenes.', ok: false, why: 'No tiene que ver.' }
          ],
          explain: 'Logística = clasificación binaria con probabilidad. Si la probabilidad supera un umbral (por ejemplo 0,5), se predice la clase positiva.' },
        { id: 'ia-fund-3-03', type: 'order', q: 'Ordená los pasos del algoritmo k-means.',
          lines: ['Elegir k centros iniciales (por ejemplo, k puntos al azar)', 'Asignar cada punto al centro más cercano', 'Mover cada centro al promedio de los puntos que le tocaron', 'Repetir asignar y mover hasta que los centros no cambien'],
          distractors: ['Pedir la etiqueta correcta de cada punto'],
          explain: 'k-means alterna asignar y recalcular. No usa etiquetas: es no supervisado.' },
        { id: 'ia-fund-3-04', type: 'mc', q: 'Usás k-NN con dos variables: ingreso anual (en pesos, millones) y cantidad de hijos (0 a 5). ¿Qué problema hay si no normalizás?',
          options: [
            { t: 'La distancia queda dominada casi solo por el ingreso, y los hijos casi no cuentan.', ok: true, why: 'Una diferencia de 1 hijo es nada al lado de una diferencia de miles de pesos.' },
            { t: 'Ninguno: k-NN no usa distancias.', ok: false, why: 'k-NN se basa justamente en distancias.' },
            { t: 'El modelo no puede entrenar.', ok: false, why: 'k-NN no tiene paso de entrenamiento; el problema está en las distancias.' },
            { t: 'Los hijos pasan a dominar la distancia.', ok: false, why: 'Es al revés: domina la variable con números más grandes.' }
          ],
          explain: 'Normalizar (por ejemplo, llevar cada variable a 0..1 o a media 0 y desvío 1) hace que todas pesen parecido en la distancia.' },
        { id: 'ia-fund-3-05', type: 'match', q: 'Uní cada modelo con su idea.',
          pairs: [
            { l: 'Regresión lineal', r: 'Una recta que minimiza el error cuadrático' },
            { l: 'Árbol de decisión', r: 'Preguntas sí/no encadenadas' },
            { l: 'Bosque aleatorio', r: 'Muchos árboles que votan' },
            { l: 'k-NN', r: 'Votan los ejemplos más parecidos' },
            { l: 'k-means', r: 'Grupos alrededor de centros, sin etiquetas' }
          ],
          explain: 'Son los modelos que conviene conocer antes de las redes neuronales: muchas veces alcanzan y se explican mejor.' },
        { id: 'ia-fund-3-06', type: 'tf', q: 'Sobre árboles de decisión.',
          statements: [
            { t: 'Se pueden leer como reglas y explicar cada predicción.', ok: true, why: 'Es su gran ventaja frente a una red neuronal.' },
            { t: 'Un árbol sin límite de profundidad tiende a sobreajustar.', ok: true, why: 'Puede crear una hoja por ejemplo y memorizar todo.' },
            { t: 'Un bosque aleatorio suele generalizar mejor que un único árbol profundo.', ok: true, why: 'Promediar árboles distintos reduce la varianza.' },
            { t: 'Solo sirven para regresión.', ok: false, why: 'Sirven para clasificación y para regresión.' }
          ],
          explain: 'Los árboles son explicables y rápidos; el bosque aleatorio sacrifica algo de explicabilidad para generalizar mejor.' }
      ]
    },
    {
      id: 'ia-fund-4', title: 'Redes neuronales y descenso por gradiente', level: 3, req: ['ia-fund-2'],
      lesson: `
<p>Una <b>neurona artificial</b> hace una suma ponderada de sus entradas, le suma un sesgo y aplica una <b>función de activación</b>: <code>salida = f(w1·x1 + w2·x2 + … + b)</code>.</p>
<ul>
<li><b>ReLU</b>: f(z) = max(0, z). La más usada en capas ocultas.</li>
<li><b>Sigmoide</b>: aplasta cualquier número entre 0 y 1 (útil para una probabilidad).</li>
<li><b>Softmax</b>: convierte un vector de puntajes en probabilidades que suman 1 (para elegir entre varias clases).</li>
</ul>
<p>Sin activaciones no lineales, apilar capas no sirve: muchas capas lineales equivalen a una sola.</p>
<p><b>Entrenamiento</b>:</p>
<ol>
<li><b>Propagación hacia adelante</b>: la entrada pasa por las capas y sale una predicción.</li>
<li><b>Pérdida</b> (loss): un número que mide cuánto se equivocó (MSE, entropía cruzada).</li>
<li><b>Retropropagación</b> (backpropagation): calcula, con la regla de la cadena, cuánto contribuyó cada peso al error (el <b>gradiente</b>).</li>
<li><b>Descenso por gradiente</b>: cada peso se mueve un poco en contra del gradiente: <code>w ← w − η · ∂pérdida/∂w</code>. η es la <b>tasa de aprendizaje</b>.</li>
</ol>
<p>Una <b>época</b> es pasar una vez por todos los datos; se procesan en <b>lotes</b> (batches). Tasa de aprendizaje muy alta: la pérdida salta o diverge. Muy baja: aprende lentísimo.</p>`,
      exercises: [
        { id: 'ia-fund-4-01', type: 'steps', q: 'Salida de una neurona con datos al azar.',
          gen: (R) => {
            const x1 = R.int(-3, 4), x2 = R.int(-3, 4), w1 = R.pick([0.5, 1, -1, 2, -0.5, 1.5]), w2 = R.pick([0.5, 1, -1, 2, -2, 1.5]), b = R.pick([-2, -1, 0, 1, 2]);
            const z = Math.round((w1 * x1 + w2 * x2 + b) * 100) / 100;
            return {
              q: `Entradas x1 = ${x1}, x2 = ${x2}. Pesos w1 = ${w1}, w2 = ${w2}. Sesgo b = ${b}. Activación ReLU.`,
              steps: [
                { q: 'z = w1·x1 + w2·x2 + b', a: z, tol: 0.01, hint: 'Multiplicá cada entrada por su peso, sumá y agregá el sesgo.', explain: `${w1}·${x1} + ${w2}·${x2} + ${b} = ${z}` },
                { q: 'Salida = ReLU(z)', a: Math.max(0, z), tol: 0.01, hint: 'ReLU deja pasar los positivos y convierte los negativos en 0.', explain: `max(0, ${z}) = ${Math.max(0, z)}` }
              ]
            };
          },
          hints: ['Una neurona es una suma ponderada más una activación.'],
          explain: 'Toda red neuronal, por grande que sea, repite esta cuenta millones de veces.' },
        { id: 'ia-fund-4-02', type: 'order', q: 'Ordená un paso de entrenamiento de una red.',
          lines: ['Pasar un lote de ejemplos hacia adelante y obtener predicciones', 'Calcular la pérdida comparando con las etiquetas', 'Retropropagar para obtener el gradiente de cada peso', 'Actualizar cada peso un poco en contra de su gradiente'],
          distractors: ['Mover cada peso a favor del gradiente para aumentar la pérdida'],
          explain: 'Adelante → pérdida → atrás → actualizar. Se repite por lotes y épocas hasta que la validación deja de mejorar.' },
        { id: 'ia-fund-4-03', type: 'mc', q: 'Al entrenar, la pérdida sube y baja de forma loca y termina en valores enormes. ¿Qué es lo más probable?',
          options: [
            { t: 'La tasa de aprendizaje es demasiado alta.', ok: true, why: 'Los pasos son tan grandes que "saltan" por encima del mínimo y divergen.' },
            { t: 'La tasa de aprendizaje es demasiado baja.', ok: false, why: 'Con tasa baja la pérdida baja muy lento, pero no explota.' },
            { t: 'Hay demasiados datos.', ok: false, why: 'Más datos no hacen que la pérdida explote.' },
            { t: 'La red está sobreajustando.', ok: false, why: 'El sobreajuste se ve en la validación; acá ni siquiera baja en entrenamiento.' }
          ],
          explain: 'La tasa de aprendizaje es el hiperparámetro más importante: se prueba en escala logarítmica (0,1 · 0,01 · 0,001…).' },
        { id: 'ia-fund-4-04', type: 'tf', q: 'Sobre funciones de activación.',
          statements: [
            { t: 'Sin activaciones no lineales, una red de 10 capas equivale a una sola capa lineal.', ok: true, why: 'La composición de funciones lineales es lineal.' },
            { t: 'Softmax devuelve probabilidades que suman 1.', ok: true, why: 'Por eso se usa en la salida para elegir entre varias clases.' },
            { t: 'ReLU de −3 es −3.', ok: false, why: 'ReLU(−3) = max(0, −3) = 0.' },
            { t: 'La sigmoide da valores entre 0 y 1.', ok: true, why: 'Por eso se interpreta como probabilidad en clasificación binaria.' }
          ],
          explain: 'La no linealidad es lo que permite que una red aprenda fronteras curvas y patrones complejos.' },
        { id: 'ia-fund-4-05', type: 'steps', q: 'Un paso de descenso por gradiente con datos al azar.',
          gen: (R) => {
            const w = R.pick([0.8, 1.2, -0.5, 2, 0.3]), g = R.pick([0.4, -0.6, 1.5, -2, 0.25]), eta = R.pick([0.1, 0.01, 0.5]);
            const nw = Math.round((w - eta * g) * 10000) / 10000;
            return {
              q: `Un peso vale w = ${w}. El gradiente de la pérdida respecto de ese peso es ${g}. La tasa de aprendizaje es η = ${eta}.`,
              steps: [
                { q: '¿Cuánto vale η · gradiente?', a: Math.round(eta * g * 10000) / 10000, tol: 0.0001, explain: `${eta} · ${g} = ${Math.round(eta * g * 10000) / 10000}` },
                { q: 'Nuevo valor del peso (w − η · gradiente)', a: nw, tol: 0.0001, hint: 'Se resta: el peso va en contra del gradiente.', explain: `${w} − (${Math.round(eta * g * 10000) / 10000}) = ${nw}` }
              ]
            };
          },
          hints: ['Si el gradiente es positivo, aumentar el peso aumenta la pérdida: por eso se lo baja.'],
          explain: 'El gradiente indica hacia dónde sube la pérdida; restar va hacia donde baja.' },
        { id: 'ia-fund-4-06', type: 'match', q: 'Uní cada término.',
          pairs: [
            { l: 'Época', r: 'Una pasada completa por todos los datos' },
            { l: 'Lote (batch)', r: 'Grupo de ejemplos que se procesa junto' },
            { l: 'Retropropagación', r: 'Calcular el gradiente con la regla de la cadena' },
            { l: 'Pérdida', r: 'Número que mide cuánto se equivoca el modelo' },
            { l: 'Tasa de aprendizaje', r: 'Tamaño del paso al actualizar los pesos' }
          ],
          explain: 'Estos términos aparecen en cualquier código de entrenamiento (PyTorch, TensorFlow).' }
      ]
    },
    {
      id: 'ia-fund-5', title: 'IA responsable: sesgo, privacidad y explicabilidad', level: 1, req: ['ia-fund-1'],
      lesson: `
<p>Un modelo aprende de los datos <b>tal como son</b>, con sus defectos:</p>
<ul>
<li><b>Sesgo</b>: si los datos de contratación pasados favorecían a un grupo, el modelo aprende a favorecerlo. Hay que medir el rendimiento <b>por grupo</b>, no solo el promedio.</li>
<li><b>Privacidad</b>: los modelos pueden memorizar datos personales. Conviene minimizar datos, anonimizar y pedir consentimiento. En Argentina rige la Ley 25.326 de Protección de Datos Personales.</li>
<li><b>Explicabilidad</b>: en decisiones que afectan a personas (un crédito, un diagnóstico) hay que poder explicar por qué. Modelos simples o técnicas de explicación (qué variables pesaron más).</li>
<li><b>Deepfakes y desinformación</b>: audio, imagen y video falsos realistas. Verificar la fuente antes de compartir.</li>
<li><b>Humano en el circuito</b>: en decisiones graves, la IA recomienda y una persona decide y se hace responsable.</li>
</ul>
<p>Correlación no es causalidad: que el modelo use una variable no significa que esa variable cause el resultado.</p>`,
      exercises: [
        { id: 'ia-fund-5-01', type: 'mc', q: 'Un modelo de reconocimiento facial tiene 97% de exactitud promedio, pero 99% en hombres de piel clara y 80% en mujeres de piel oscura. ¿Qué indica?',
          options: [
            { t: 'Un sesgo: los datos de entrenamiento probablemente tenían pocos ejemplos de ese grupo.', ok: true, why: 'El promedio esconde que el modelo falla mucho más con un grupo.' },
            { t: 'Que el modelo está bien porque el promedio es alto.', ok: false, why: 'El promedio esconde la desigualdad.' },
            { t: 'Que esas personas son más difíciles de reconocer por naturaleza.', ok: false, why: 'Las diferencias suelen venir de datos desbalanceados, no de las personas.' },
            { t: 'Que hay que usar menos datos.', ok: false, why: 'Lo que suele ayudar son datos más representativos.' }
          ],
          explain: 'Siempre conviene medir por subgrupo. Un buen promedio puede esconder un rendimiento malo para una minoría.' },
        { id: 'ia-fund-5-02', type: 'tf', q: 'Marcá verdadero o falso.',
          statements: [
            { t: 'Si una variable es útil para el modelo, entonces causa el resultado.', ok: false, why: 'Puede ser solo una correlación o un "atajo" de los datos.' },
            { t: 'Un modelo puede aprender a discriminar aunque no le pases la variable sensible (por ejemplo, el barrio puede funcionar como sustituto).', ok: true, why: 'Otras variables correlacionadas filtran la misma información.' },
            { t: 'En decisiones graves conviene que una persona revise y decida.', ok: true, why: 'Humano en el circuito: alguien responde por la decisión.' },
            { t: 'Un video que parece real es prueba suficiente de que pasó.', ok: false, why: 'Hoy se generan videos y audios falsos muy realistas.' }
          ],
          explain: 'Usar IA de forma responsable es medir por grupo, cuidar los datos, explicar decisiones y desconfiar de lo que "parece real".' },
        { id: 'ia-fund-5-03', type: 'classify', q: '¿Qué riesgo principal muestra cada caso?',
          cats: ['Sesgo', 'Privacidad', 'Desinformación'],
          items: [
            { t: 'Un chatbot repite el número de teléfono de una persona que estaba en sus datos de entrenamiento', c: 1, why: 'Filtró un dato personal memorizado.' },
            { t: 'Un audio falso de un político diciendo algo que nunca dijo', c: 2, why: 'Deepfake de audio.' },
            { t: 'Un sistema de créditos rechaza más a un barrio entero', c: 0, why: 'Trato desigual a un grupo.' },
            { t: 'Una app de fotos sube las caras de los usuarios para entrenar sin avisar', c: 1, why: 'Uso de datos sin consentimiento.' },
            { t: 'Un traductor siempre traduce "doctor" en masculino y "enfermera" en femenino', c: 0, why: 'Reproduce estereotipos de los datos.' }
          ],
          explain: 'Estos riesgos aparecen en todas las áreas: visión, audio, habla y lenguaje.' },
        { id: 'ia-fund-5-04', type: 'mc', q: '¿Por qué en un sistema que decide créditos importa la explicabilidad?',
          options: [
            { t: 'Porque la persona afectada tiene derecho a saber por qué la rechazaron y a reclamar si hay un error.', ok: true, why: 'Sin explicación no se pueden detectar errores ni discriminación.' },
            { t: 'Porque los modelos explicables siempre son más exactos.', ok: false, why: 'A veces se pierde algo de exactitud a cambio de explicar.' },
            { t: 'No importa si el modelo es exacto.', ok: false, why: 'Un modelo exacto en promedio puede ser injusto en casos concretos.' },
            { t: 'Para que el modelo entrene más rápido.', ok: false, why: 'No tiene relación con la velocidad.' }
          ],
          explain: 'Cuanto más grave la decisión, más importa poder explicarla, auditarla y corregirla.' },
        { id: 'ia-fund-5-05', type: 'match', q: 'Uní cada práctica con el problema que ataca.',
          pairs: [
            { l: 'Medir el error por subgrupo', r: 'Sesgo escondido en el promedio' },
            { l: 'Pedir consentimiento y minimizar datos', r: 'Privacidad' },
            { l: 'Verificar la fuente original', r: 'Deepfakes y desinformación' },
            { l: 'Que una persona revise la decisión', r: 'Errores graves sin responsable' }
          ],
          explain: 'Ninguna técnica sola alcanza: se combinan.' }
      ]
    }
  ],
  exam: { title: 'Simulacro de fundamentos de IA', minutes: 25, pick: 12, types: ['mc', 'tf', 'classify', 'match', 'steps', 'order'], note: 'Mezcla de tipos de aprendizaje, métricas, modelos y redes.' }
});
