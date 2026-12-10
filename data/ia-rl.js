/* Inteligencia Artificial · Aprendizaje por refuerzo (reinforcement learning).
   Árbol: conceptos → (exploración) y (MDP y valor) → Q-learning → deep RL → RLHF y aplicaciones */
UTN.addSubject({
  id: 'ia-rl',
  name: 'IA · Aprendizaje por refuerzo',
  short: 'IA · Refuerzo',
  color: 'ia',
  blurb: 'Agentes que aprenden probando: recompensas, exploración, procesos de decisión de Markov, Q-learning, deep RL y RLHF.',
  stages: [
    {
      id: 'ia-rl-1', title: 'Agente, entorno y recompensa', level: 1, req: [],
      lesson: `
<p>En el <b>aprendizaje por refuerzo</b> (RL) nadie le da al sistema las respuestas correctas. Un <b>agente</b> actúa en un <b>entorno</b> y recibe <b>recompensas</b>; su objetivo es juntar la mayor recompensa total posible a lo largo del tiempo.</p>
<p>El ciclo se repite en cada paso de tiempo t:</p>
<ol>
<li>El agente observa el <b>estado</b> s<sub>t</sub> (dónde está, qué ve).</li>
<li>Elige una <b>acción</b> a<sub>t</sub> según su <b>política</b> π (la regla "en este estado, hago esto").</li>
<li>El entorno responde con una <b>recompensa</b> r<sub>t+1</sub> (un número, puede ser negativo) y un nuevo estado s<sub>t+1</sub>.</li>
</ol>
<p>Un <b>episodio</b> es una partida completa, desde el inicio hasta un estado final (ganar, perder, caerse).</p>
<p>Dos dificultades centrales:</p>
<ul>
<li><b>Recompensa demorada</b>: en ajedrez solo sabés si ganaste al final. ¿Cuál de las 40 jugadas fue la buena? Es el problema de <b>asignación de crédito</b>.</li>
<li><b>Exploración</b>: para descubrir algo mejor hay que probar acciones que todavía no conocés (lo vemos en el tema siguiente).</li>
</ul>
<p>Diseñar la recompensa es delicado: el agente optimiza <b>exactamente</b> lo que se le premia, no lo que quisimos decir. Si premiás "puntos" en un videojuego, puede encontrar un truco para sumar puntos sin terminar la carrera (<b>hackeo de la recompensa</b>).</p>`,
      exercises: [
        { id: 'ia-rl-1-01', type: 'match', q: 'Un robot aspiradora aprende a limpiar la casa. Uní cada elemento del RL con lo que sería en este caso.',
          pairs: [
            { l: 'Agente', r: 'El programa que controla la aspiradora' },
            { l: 'Entorno', r: 'La casa, con muebles y suciedad' },
            { l: 'Estado', r: 'Lo que miden sus sensores ahora (posición, batería, suciedad cerca)' },
            { l: 'Acción', r: 'Avanzar, girar, aspirar o volver a la base' },
            { l: 'Recompensa', r: '+1 por cada zona limpia, −10 si se queda sin batería' }
          ],
          explain: 'Identificar estos cinco elementos es el primer paso para plantear cualquier problema como RL.' },
        { id: 'ia-rl-1-02', type: 'order', q: 'Ordená un paso del ciclo agente–entorno.',
          lines: ['El agente observa el estado actual', 'Elige una acción según su política', 'El entorno devuelve una recompensa y un nuevo estado', 'El agente usa esa experiencia para mejorar su política'],
          distractors: ['Un profesor le dice al agente cuál era la acción correcta'],
          explain: 'En RL no hay "acción correcta" dada: solo recompensas. El agente aprende de su propia experiencia.' },
        { id: 'ia-rl-1-03', type: 'mc', q: '¿Qué diferencia al aprendizaje por refuerzo del supervisado?',
          options: [
            { t: 'El agente recibe una recompensa por sus acciones, no la respuesta correcta, y sus acciones cambian los datos que ve después.', ok: true, why: 'Además del tipo de señal, lo que el agente hace afecta qué estados visita.' },
            { t: 'En RL no hay datos.', ok: false, why: 'Hay datos: la experiencia (estado, acción, recompensa, siguiente estado).' },
            { t: 'RL solo sirve para juegos.', ok: false, why: 'También robótica, control de energía, recomendaciones y ajuste de modelos de lenguaje.' },
            { t: 'En RL la recompensa siempre llega inmediatamente.', ok: false, why: 'A menudo llega mucho después: es una de sus dificultades.' }
          ],
          explain: 'En supervisado, los ejemplos están fijos y traen la respuesta. En RL el agente genera su propia experiencia y solo sabe qué tan bien le fue.' },
        { id: 'ia-rl-1-04', type: 'tf', q: 'Marcá verdadero o falso.',
          statements: [
            { t: 'La política es la regla que dice qué acción tomar en cada estado.', ok: true, why: 'Se escribe π(s) o π(a|s) si es probabilística.' },
            { t: 'Una recompensa puede ser negativa.', ok: true, why: 'Funciona como castigo: −1 por cada paso incentiva llegar rápido.' },
            { t: 'El agente busca maximizar la recompensa del próximo paso únicamente.', ok: false, why: 'Busca la recompensa acumulada (el retorno), aunque eso implique sacrificar algo ahora.' },
            { t: 'Un episodio es una partida completa del inicio a un estado final.', ok: true, why: 'Algunas tareas no tienen final; se llaman continuas.' }
          ],
          explain: 'El objetivo de RL es el largo plazo: a veces conviene una jugada que pierde algo ahora para ganar después.' },
        { id: 'ia-rl-1-05', type: 'mc', q: 'En un juego de carreras le das al agente +10 por cada objeto que agarra. Aprende a dar vueltas en círculo agarrando el mismo objeto que reaparece, sin terminar la carrera. ¿Qué pasó?',
          options: [
            { t: 'Hackeo de la recompensa: optimizó lo que premiaste, no lo que querías.', ok: true, why: 'El agente encontró una forma de sumar puntos que no coincide con el objetivo real (ganar la carrera).' },
            { t: 'Le falta exploración.', ok: false, why: 'Exploró lo suficiente como para encontrar el truco.' },
            { t: 'El agente está roto.', ok: false, why: 'Hace exactamente lo que maximiza su recompensa.' },
            { t: 'Es sobreajuste a los datos de entrenamiento.', ok: false, why: 'No es memorizar datos: es una recompensa mal diseñada.' }
          ],
          explain: 'Es un caso real y famoso (OpenAI, "CoastRunners", 2016). Diseñar recompensas que reflejen el objetivo verdadero es uno de los problemas más difíciles del RL.' },
        { id: 'ia-rl-1-06', type: 'mc', q: 'Un agente aprende ajedrez y solo recibe +1 si gana, −1 si pierde, al final. ¿Qué problema enfrenta?',
          options: [
            { t: 'Asignación de crédito: no sabe cuáles de sus jugadas causaron el resultado.', ok: true, why: 'Con una sola señal al final, tiene que repartir el mérito entre muchas decisiones.' },
            { t: 'No tiene estados.', ok: false, why: 'Cada posición del tablero es un estado.' },
            { t: 'Tiene demasiada recompensa.', ok: false, why: 'Tiene muy poca (recompensa escasa).' },
            { t: 'Ninguno: es la recompensa ideal.', ok: false, why: 'Es correcta, pero escasa y demorada, por eso difícil de aprender.' }
          ],
          explain: 'Las técnicas de valor (temas siguientes) resuelven esto propagando hacia atrás cuánto "vale" cada estado.' }
      ]
    },
    {
      id: 'ia-rl-2', title: 'Explorar o explotar: bandidos multibrazo y ε-greedy', level: 2, req: ['ia-rl-1'],
      lesson: `
<p>Imaginá varias máquinas tragamonedas ("bandidos de un brazo"), cada una con un premio promedio desconocido. ¿Cuál jugás?</p>
<ul>
<li><b>Explotar</b>: jugar la que hasta ahora dio más.</li>
<li><b>Explorar</b>: probar otra por si es mejor.</li>
</ul>
<p>Solo explotar puede dejarte para siempre en una máquina mediocre; solo explorar desperdicia jugadas. Ese es el <b>dilema exploración–explotación</b>.</p>
<p><b>Estimar el valor de cada acción</b>: Q(a) = promedio de las recompensas obtenidas con a. Sin guardar todas, se actualiza de forma incremental:</p>
<p><code>Q ← Q + (1/n) · (R − Q)</code> &nbsp; (n = veces que se probó esa acción)</p>
<p>Es la forma general de todo el RL: <b>estimación nueva = vieja + paso · (lo observado − lo esperado)</b>. La diferencia (R − Q) es el <b>error de predicción</b>.</p>
<p><b>ε-greedy</b>: con probabilidad 1−ε elegís la mejor acción conocida; con probabilidad ε, una al azar. Con ε = 0,1 explorás 10% de las veces. Es común empezar con ε alto e ir bajándolo.</p>
<p><b>UCB</b> (cota superior de confianza): le suma a cada acción un bonus por incertidumbre, mayor cuanto menos se probó. Explora "con criterio" en vez de al azar.</p>
<p>Usos reales: elegir qué variante de una página mostrar (tests A/B adaptativos), recomendaciones, ensayos clínicos adaptativos.</p>`,
      exercises: [
        { id: 'ia-rl-2-01', type: 'steps', q: 'Actualización incremental del valor de una acción (datos al azar).',
          gen: (R) => {
            const q = R.pick([2, 3, 4, 5, 1.5]), n = R.pick([2, 4, 5, 10]), r = R.pick([0, 1, 6, 8, 10, 3]);
            const nq = Math.round((q + (1 / n) * (r - q)) * 1000) / 1000;
            return {
              q: `Una máquina tiene Q = ${q} y es la vez número n = ${n} que la jugás. Esta vez dio R = ${r}.`,
              steps: [
                { q: 'Error de predicción (R − Q)', a: r - q, tol: 0.001, explain: `${r} − ${q} = ${r - q}` },
                { q: 'Nuevo Q (3 decimales)', a: nq, tol: 0.002, hint: 'Q + (1/n)·(R − Q)', explain: `${q} + (1/${n})·(${r - q}) = ${nq}` }
              ]
            };
          },
          hints: ['Si R es mayor que Q, el valor sube; si es menor, baja. Cuanto más grande n, menos se mueve.'],
          explain: 'Esta actualización da exactamente el promedio de todas las recompensas, sin guardarlas. Con un paso fijo α en lugar de 1/n, pesa más lo reciente.' },
        { id: 'ia-rl-2-02', type: 'mc', q: 'Con ε-greedy y ε = 0,2, ¿qué hace el agente?',
          options: [
            { t: 'El 80% de las veces elige la mejor acción conocida y el 20% una al azar.', ok: true, why: 'ε es la probabilidad de explorar.' },
            { t: 'El 20% de las veces elige la mejor y el 80% al azar.', ok: false, why: 'Es al revés: ε es la parte que explora.' },
            { t: 'Siempre elige la mejor acción.', ok: false, why: 'Eso sería ε = 0 (codicioso puro).' },
            { t: 'Prueba cada acción 20 veces y después se queda con la mejor.', ok: false, why: 'Eso es otra estrategia (explorar primero, después explotar).' }
          ],
          explain: 'ε-greedy es simple y funciona bien. Bajar ε con el tiempo permite explorar mucho al principio y explotar después.' },
        { id: 'ia-rl-2-03', type: 'mc', q: 'Un agente codicioso puro (ε = 0) probó una vez la máquina A (dio 5) y una vez la B (dio 1). La B en promedio paga 8 y la A 4, pero él no lo sabe. ¿Qué le pasa?',
          options: [
            { t: 'Se queda jugando A para siempre y nunca descubre que B es mejor.', ok: true, why: 'Sin exploración, un mal primer resultado de B la condena.' },
            { t: 'Descubre B enseguida.', ok: false, why: 'Sin exploración nunca la vuelve a probar.' },
            { t: 'Alterna entre A y B.', ok: false, why: 'Siempre elige la de mayor Q estimado: A.' },
            { t: 'Deja de jugar.', ok: false, why: 'Sigue jugando, pero la que no conviene.' }
          ],
          explain: 'Por eso hace falta explorar: una sola muestra es ruidosa y puede engañar.' },
        { id: 'ia-rl-2-04', type: 'tf', q: 'Sobre explorar y explotar.',
          statements: [
            { t: 'UCB explora más las acciones que menos se probaron.', ok: true, why: 'Su bonus de incertidumbre es mayor cuanto menos datos hay.' },
            { t: 'Con ε = 1 el agente nunca usa lo que aprendió.', ok: true, why: 'Elige siempre al azar.' },
            { t: 'Explorar siempre es un desperdicio.', ok: false, why: 'Sin explorar no se pueden descubrir mejores opciones.' },
            { t: 'Elegir una carrera o un restaurante nuevo también es un dilema exploración–explotación.', ok: true, why: 'Es la misma estructura: lo conocido contra lo que podría ser mejor.' }
          ],
          explain: 'El dilema aparece en todo el RL, no solo en los bandidos.' },
        { id: 'ia-rl-2-05', type: 'classify', q: '¿Es exploración o explotación?',
          cats: ['Explorar', 'Explotar'],
          items: [
            { t: 'Pedir siempre tu plato favorito', c: 1, why: 'Usás lo que ya sabés que te gusta.' },
            { t: 'Una web muestra a un 5% de visitantes un diseño nuevo', c: 0, why: 'Prueba algo desconocido para ver si rinde más.' },
            { t: 'El agente elige la acción con mayor Q estimado', c: 1, why: 'Es la acción codiciosa.' },
            { t: 'El agente elige una acción al azar con probabilidad ε', c: 0, why: 'Es la parte exploratoria de ε-greedy.' }
          ],
          explain: 'Un buen agente mezcla las dos, y explora menos a medida que confía más en sus estimaciones.' },
        { id: 'ia-rl-2-06', type: 'match', q: 'Uní cada idea.',
          pairs: [
            { l: 'Bandido multibrazo', r: 'Varias acciones con premio desconocido y un solo estado' },
            { l: 'ε-greedy', r: 'Casi siempre lo mejor, a veces al azar' },
            { l: 'UCB', r: 'Bonus a lo que tiene más incertidumbre' },
            { l: 'Error de predicción', r: 'Lo que pasó menos lo que se esperaba' }
          ],
          explain: 'Los bandidos son RL sin estados: lo más simple para entender la exploración.' }
      ]
    },
    {
      id: 'ia-rl-3', title: 'Procesos de decisión de Markov, retorno y valor', level: 2, req: ['ia-rl-1'],
      lesson: `
<p>Un <b>proceso de decisión de Markov</b> (MDP) formaliza el problema: estados S, acciones A, probabilidades de transición P(s'|s,a), recompensas R y un factor de descuento γ.</p>
<p><b>Propiedad de Markov</b>: el futuro depende solo del estado actual, no de cómo llegaste. Una foto del tablero de ajedrez alcanza; una sola foto de una pelota no dice hacia dónde va (hace falta la velocidad en el estado).</p>
<p><b>Retorno</b> G: la suma de las recompensas futuras, descontadas:</p>
<p><code>G = r1 + γ·r2 + γ²·r3 + γ³·r4 + …</code> &nbsp; con 0 ≤ γ ≤ 1</p>
<ul>
<li>γ cerca de 0: agente "miope", solo le importa lo inmediato.</li>
<li>γ cerca de 1: piensa a largo plazo.</li>
<li>Con γ &lt; 1 la suma es finita aunque la tarea no termine nunca.</li>
</ul>
<p><b>Funciones de valor</b>:</p>
<ul>
<li><b>V(s)</b>: retorno esperado si estoy en s y sigo la política.</li>
<li><b>Q(s, a)</b>: retorno esperado si en s hago a y después sigo la política. Con Q, la mejor acción es simplemente la de mayor Q.</li>
</ul>
<p><b>Ecuación de Bellman</b> (idea): el valor de un estado = recompensa inmediata + γ · valor del estado siguiente. Es lo que permite propagar el valor hacia atrás desde la meta y resolver la asignación de crédito.</p>`,
      exercises: [
        { id: 'ia-rl-3-01', type: 'steps', q: 'Retorno descontado con datos al azar.',
          gen: (R) => {
            const g = R.pick([0.9, 0.5, 0.8]), rs = R.sample(3, () => R.pick([0, 1, 2, 5, 10, -1]));
            const G = Math.round((rs[0] + g * rs[1] + g * g * rs[2]) * 1000) / 1000;
            return {
              q: `Recompensas de un episodio: r1 = ${rs[0]}, r2 = ${rs[1]}, r3 = ${rs[2]} (después termina). Factor de descuento γ = ${g}.`,
              steps: [
                { q: '¿Cuánto vale γ²?', a: Math.round(g * g * 1000) / 1000, tol: 0.001, explain: `${g}² = ${Math.round(g * g * 1000) / 1000}` },
                { q: 'Retorno G = r1 + γ·r2 + γ²·r3 (3 decimales)', a: G, tol: 0.002, hint: 'Cada recompensa se multiplica por γ elevado a cuántos pasos de demora tiene.', explain: `${rs[0]} + ${g}·${rs[1]} + ${Math.round(g * g * 1000) / 1000}·${rs[2]} = ${G}` }
              ]
            };
          },
          hints: ['La primera recompensa no se descuenta; la segunda se multiplica por γ; la tercera por γ².'],
          explain: 'El descuento hace que una recompensa lejana valga menos que la misma recompensa ahora.' },
        { id: 'ia-rl-3-02', type: 'mc', q: '¿Qué pasa con un agente que usa γ = 0?',
          options: [
            { t: 'Solo le importa la recompensa inmediata: es totalmente miope.', ok: true, why: 'Todos los términos futuros quedan multiplicados por 0.' },
            { t: 'Le importa por igual todo el futuro.', ok: false, why: 'Eso sería γ = 1.' },
            { t: 'No aprende nada.', ok: false, why: 'Aprende, pero a maximizar solo el paso siguiente.' },
            { t: 'El retorno se vuelve infinito.', ok: false, why: 'Con γ = 0 el retorno es solo r1.' }
          ],
          explain: 'γ controla el horizonte. En la práctica se usan valores como 0,9 o 0,99.' },
        { id: 'ia-rl-3-03', type: 'mc', q: '¿Cuál de estos estados cumple la propiedad de Markov para predecir dónde estará una pelota en el próximo instante?',
          options: [
            { t: 'Posición y velocidad de la pelota.', ok: true, why: 'Con posición y velocidad se puede predecir el siguiente instante sin mirar el pasado.' },
            { t: 'Solo la posición.', ok: false, why: 'Falta saber hacia dónde y qué tan rápido va: habría que mirar fotos anteriores.' },
            { t: 'Solo el color de la pelota.', ok: false, why: 'No dice nada sobre el movimiento.' },
            { t: 'La hora del día.', ok: false, why: 'Irrelevante para el movimiento.' }
          ],
          explain: 'Por eso en videojuegos Atari, DeepMind apilaba las últimas 4 imágenes como estado: una sola no muestra el movimiento.' },
        { id: 'ia-rl-3-04', type: 'tf', q: 'Sobre funciones de valor.',
          statements: [
            { t: 'Q(s, a) es el retorno esperado si en s hago a y después sigo la política.', ok: true, why: 'Es la definición.' },
            { t: 'Si conozco Q exacta, la mejor acción en s es la de mayor Q(s, a).', ok: true, why: 'Elegir el máximo de Q es actuar de forma óptima.' },
            { t: 'V(s) es la recompensa inmediata de estar en s.', ok: false, why: 'Es el retorno esperado desde s: incluye todo el futuro.' },
            { t: 'La ecuación de Bellman relaciona el valor de un estado con el de los estados siguientes.', ok: true, why: 'Valor = recompensa inmediata + γ · valor siguiente.' }
          ],
          explain: 'Las funciones de valor resumen el futuro en un número, y eso permite decidir mirando solo un paso adelante.' },
        { id: 'ia-rl-3-05', type: 'steps', q: 'Bellman en una cadena de estados. Un laberinto lineal A → B → C → meta. Moverse cuesta −1 por paso y llegar a la meta da +10 (sin costo extra). γ = 0,9. La política siempre avanza. La meta vale 0 (termina).',
          steps: [
            { q: 'V(C): desde C das un paso y llegás a la meta (+10).', a: 10, tol: 0.01, explain: 'V(C) = 10 + 0,9 · 0 = 10.' },
            { q: 'V(B) = −1 + 0,9 · V(C)', a: 8, tol: 0.01, explain: '−1 + 0,9 · 10 = 8.' },
            { q: 'V(A) = −1 + 0,9 · V(B) (1 decimal)', a: 6.2, tol: 0.01, explain: '−1 + 0,9 · 8 = 6,2.' }
          ],
          hints: ['Empezá por el estado más cercano a la meta y andá hacia atrás.'],
          explain: 'Así se propaga el valor desde la meta hacia atrás: los estados más cerca del premio valen más. Es la idea detrás de la programación dinámica y del Q-learning.' },
        { id: 'ia-rl-3-06', type: 'match', q: 'Uní cada parte de un MDP.',
          pairs: [
            { l: 'P(s\'|s,a)', r: 'Probabilidad de llegar a s\' si en s hago a' },
            { l: 'γ', r: 'Cuánto valen las recompensas futuras' },
            { l: 'π', r: 'La política: qué hacer en cada estado' },
            { l: 'G', r: 'Suma descontada de recompensas futuras' },
            { l: 'V(s)', r: 'Retorno esperado desde el estado s' }
          ],
          explain: 'Estos símbolos aparecen en cualquier libro de RL (el clásico es Sutton y Barto).' }
      ]
    },
    {
      id: 'ia-rl-4', title: 'Q-learning y SARSA: aprender por diferencias temporales', level: 3, req: ['ia-rl-2', 'ia-rl-3'],
      lesson: `
<p>No conocemos las probabilidades del entorno; aprendemos Q(s, a) probando. Tras cada paso (s, a, r, s'):</p>
<p><b>Q-learning</b>:</p>
<p><code>Q(s,a) ← Q(s,a) + α · [ r + γ · max<sub>a'</sub> Q(s',a') − Q(s,a) ]</code></p>
<ul>
<li><b>α</b> (tasa de aprendizaje): cuánto se mueve la estimación.</li>
<li><b>r + γ · max Q(s', ·)</b> es el <b>objetivo TD</b>: la recompensa real más lo que estimo del futuro.</li>
<li>La diferencia entre el objetivo y Q(s,a) es el <b>error TD</b> (diferencia temporal). Es la misma idea que en los bandidos: vieja + paso · (observado − esperado).</li>
</ul>
<p>Q-learning es <b>off-policy</b>: aprende el valor de la mejor política (por el max) aunque mientras tanto se comporte explorando con ε-greedy.</p>
<p><b>SARSA</b> es <b>on-policy</b>: usa en lugar del max la acción a' que realmente va a tomar: <code>r + γ · Q(s', a')</code>. Por eso es más prudente cuando explorar es peligroso (el ejemplo clásico: caminar por el borde de un acantilado).</p>
<p>La tabla Q tiene una fila por estado y una columna por acción. Funciona si hay pocos estados; con millones (una imagen de un juego) hace falta aproximar Q con una red neuronal: eso es el deep RL (tema siguiente).</p>
<p>La neurociencia encontró algo parecido en el cerebro: las neuronas de dopamina responden al <b>error de predicción de recompensa</b>, no a la recompensa en sí.</p>`,
      exercises: [
        { id: 'ia-rl-4-01', type: 'steps', q: 'Una actualización de Q-learning con datos al azar.',
          gen: (R) => {
            const q = R.pick([0, 1, 2, 4, 5]), r = R.pick([-1, 0, 1, 5, 10]), a = R.pick([0.1, 0.5, 0.2]), g = R.pick([0.9, 0.8, 0.5]);
            const qs = [R.int(0, 8), R.int(0, 8), R.int(0, 8)], mx = Math.max(...qs);
            const r3 = (x) => Math.round(x * 1000) / 1000;
            const obj = r3(r + g * mx), err = r3(obj - q), nq = r3(q + a * err);
            return {
              q: `Estás en s, hiciste a. Q(s,a) = ${q}. Recompensa r = ${r}. En el estado nuevo s' los valores Q son: ${qs.join(', ')}. α = ${a}, γ = ${g}.`,
              steps: [
                { q: 'max Q(s\', ·)', a: mx, tol: 0, explain: `El mayor de ${qs.join(', ')} es ${mx}.` },
                { q: 'Objetivo TD: r + γ · max', a: obj, tol: 0.002, explain: `${r} + ${g}·${mx} = ${obj}` },
                { q: 'Error TD: objetivo − Q(s,a)', a: err, tol: 0.002, explain: `${obj} − ${q} = ${err}` },
                { q: 'Nuevo Q(s,a) = Q + α · error', a: nq, tol: 0.002, explain: `${q} + ${a}·${err} = ${nq}` }
              ]
            };
          },
          hints: ['Q-learning usa el máximo del estado siguiente, no la acción que vas a tomar.'],
          explain: 'Repetida millones de veces, esta cuenta hace que Q converja a los valores óptimos (con exploración suficiente y α adecuado).' },
        { id: 'ia-rl-4-02', type: 'mc', q: '¿Cuál es la diferencia entre Q-learning y SARSA?',
          options: [
            { t: 'Q-learning usa el máximo de Q en el estado siguiente; SARSA usa el Q de la acción que efectivamente va a tomar.', ok: true, why: 'Por eso Q-learning es off-policy y SARSA on-policy.' },
            { t: 'SARSA no usa recompensas.', ok: false, why: 'Ambos usan la recompensa r.' },
            { t: 'Q-learning necesita conocer las probabilidades del entorno.', ok: false, why: 'Ninguno las necesita: los dos aprenden de la experiencia (model-free).' },
            { t: 'Son idénticos.', ok: false, why: 'Difieren en el objetivo TD.' }
          ],
          explain: 'SARSA = State, Action, Reward, State, Action: usa las cinco piezas de la transición que realmente ocurrió.' },
        { id: 'ia-rl-4-03', type: 'tf', q: 'Sobre Q-learning.',
          statements: [
            { t: 'Es off-policy: aprende la política óptima aunque se comporte explorando.', ok: true, why: 'El max apunta a la política codiciosa, no a la que se está ejecutando.' },
            { t: 'Si α = 0, Q nunca cambia.', ok: true, why: 'El término de corrección se multiplica por 0.' },
            { t: 'Una tabla Q sirve bien para un juego cuyo estado es la imagen completa de la pantalla.', ok: false, why: 'Hay demasiados estados posibles: se necesita aproximar con una red neuronal.' },
            { t: 'El error TD compara lo que se esperaba con lo que se observó más la estimación del futuro.', ok: true, why: 'Error TD = r + γ·max Q(s\',·) − Q(s,a).' }
          ],
          explain: 'Aprender de la diferencia entre estimaciones sucesivas, sin esperar al final del episodio, es lo que define los métodos de diferencias temporales.' },
        { id: 'ia-rl-4-04', type: 'mc', q: 'Un robot aprende a caminar junto a un acantilado (caer da −100). Explora con ε-greedy. ¿Qué método suele aprender un camino más alejado del borde durante el entrenamiento?',
          options: [
            { t: 'SARSA, porque tiene en cuenta que a veces va a dar un paso al azar y caerse.', ok: true, why: 'Al ser on-policy, valora los estados según la política que explora, y el borde resulta riesgoso.' },
            { t: 'Q-learning, porque es más prudente.', ok: false, why: 'Q-learning aprende el camino óptimo al borde, suponiendo que nunca va a explorar.' },
            { t: 'Ninguno puede aprender eso.', ok: false, why: 'Es un ejemplo clásico del libro de Sutton y Barto.' },
            { t: 'Los dos aprenden lo mismo siempre.', ok: false, why: 'Difieren precisamente en este tipo de casos.' }
          ],
          explain: 'Q-learning aprende el camino más corto (pegado al borde) y se cae más mientras explora; SARSA aprende uno más seguro.' },
        { id: 'ia-rl-4-05', type: 'order', q: 'Ordená el bucle de Q-learning en un episodio.',
          lines: ['Observar el estado s', 'Elegir a con ε-greedy usando Q', 'Ejecutar a y observar r y s\'', 'Actualizar Q(s,a) con el error TD', 'Pasar a s\' y repetir hasta terminar el episodio'],
          distractors: ['Esperar al final del episodio para recién ahí actualizar todo'],
          explain: 'Q-learning actualiza en cada paso. Esperar al final es lo que hacen los métodos Monte Carlo.' },
        { id: 'ia-rl-4-06', type: 'mc', q: 'Las neuronas de dopamina de un mono responden fuerte a un jugo inesperado. Cuando aprende que una luz anuncia el jugo, responden a la luz y ya no al jugo. ¿Qué señal parecen codificar?',
          options: [
            { t: 'El error de predicción de recompensa, como el error TD.', ok: true, why: 'Responden a la sorpresa: lo que pasó menos lo que se esperaba.' },
            { t: 'El placer de tomar el jugo.', ok: false, why: 'Si fuera placer, seguirían respondiendo al jugo.' },
            { t: 'La sed.', ok: false, why: 'La respuesta se traslada a la luz, que no tiene que ver con la sed.' },
            { t: 'Nada en particular.', ok: false, why: 'Es uno de los hallazgos más citados de la neurociencia (Schultz, 1997).' }
          ],
          explain: 'El RL y la neurociencia se influyeron mutuamente: el error TD es un modelo de cómo aprendemos de la sorpresa.' }
      ]
    },
    {
      id: 'ia-rl-5', title: 'Deep RL: DQN, gradiente de política y actor-crítico', level: 3, req: ['ia-rl-4'],
      lesson: `
<p>Cuando los estados son imágenes o hay muchísimos, Q se aproxima con una red neuronal: Q(s, a; θ).</p>
<p><b>DQN</b> (DeepMind, 2015) aprendió decenas de juegos de Atari desde los píxeles. Dos trucos lo hicieron estable:</p>
<ul>
<li><b>Repetición de experiencias</b> (replay buffer): guarda transiciones y entrena con lotes al azar, para romper la correlación entre pasos seguidos.</li>
<li><b>Red objetivo</b> (target network): una copia de la red que se actualiza cada tanto y se usa para calcular el objetivo TD, para no "perseguir un blanco que se mueve".</li>
</ul>
<p><b>Métodos de gradiente de política</b>: en vez de aprender Q, ajustan directamente la política π(a|s; θ). <b>REINFORCE</b>: si un episodio salió bien, se hace más probable cada acción que se tomó (y menos si salió mal). Sirven para acciones continuas (cuánto girar un volante) y políticas probabilísticas.</p>
<p><b>Actor-crítico</b>: el <b>actor</b> es la política; el <b>crítico</b> estima el valor y le dice al actor si la acción fue mejor o peor de lo esperado (la <b>ventaja</b>). <b>PPO</b> es un actor-crítico muy usado que limita cuánto puede cambiar la política en cada actualización.</p>
<p><b>Con modelo vs sin modelo</b>: los métodos sin modelo (model-free) aprenden solo de probar; los métodos con modelo aprenden o conocen cómo responde el entorno y pueden <b>planificar</b>. AlphaGo combinó redes neuronales con búsqueda de árbol (Monte Carlo Tree Search).</p>
<p>Problemas prácticos: necesita muchísima experiencia (por eso se entrena en simulación), es inestable y sensible a hiperparámetros, y lo aprendido en simulación no siempre funciona en el mundo real.</p>`,
      exercises: [
        { id: 'ia-rl-5-01', type: 'match', q: 'Uní cada técnica con el problema que resuelve.',
          pairs: [
            { l: 'Repetición de experiencias', r: 'Pasos seguidos muy correlacionados' },
            { l: 'Red objetivo', r: 'El objetivo TD cambia a cada paso y desestabiliza' },
            { l: 'Gradiente de política', r: 'Acciones continuas, como cuánto girar' },
            { l: 'Crítico', r: 'Decirle al actor si la acción fue mejor de lo esperado' },
            { l: 'Simulación', r: 'Hace falta muchísima experiencia sin romper un robot real' }
          ],
          explain: 'Cada truco de deep RL apareció para resolver una inestabilidad concreta.' },
        { id: 'ia-rl-5-02', type: 'mc', q: '¿Qué hace REINFORCE (gradiente de política) después de un episodio con retorno muy alto?',
          options: [
            { t: 'Aumenta la probabilidad de las acciones que tomó en ese episodio.', ok: true, why: 'Ajusta θ en la dirección que hace más probables las acciones que llevaron a un buen retorno.' },
            { t: 'Actualiza una tabla Q con el máximo.', ok: false, why: 'Eso es Q-learning; REINFORCE no usa Q.' },
            { t: 'Borra la experiencia.', ok: false, why: 'Usa la experiencia para ajustar la política.' },
            { t: 'Disminuye la probabilidad de esas acciones.', ok: false, why: 'Eso haría con un retorno peor que el esperado.' }
          ],
          explain: 'REINFORCE es simple pero ruidoso; restarle una línea base (el valor esperado) reduce la varianza: de ahí salen los métodos actor-crítico.' },
        { id: 'ia-rl-5-03', type: 'classify', q: '¿Es un método basado en valor o en política?',
          cats: ['Basado en valor', 'Basado en política (o actor-crítico)'],
          items: [
            { t: 'Q-learning con tabla', c: 0, why: 'Aprende Q y actúa con el máximo.' },
            { t: 'DQN', c: 0, why: 'Una red aproxima Q.' },
            { t: 'REINFORCE', c: 1, why: 'Ajusta la política directamente.' },
            { t: 'PPO', c: 1, why: 'Actor-crítico: política más un crítico de valor.' },
            { t: 'SARSA', c: 0, why: 'Aprende Q on-policy.' }
          ],
          explain: 'Los métodos de valor deciden mirando Q; los de política la aprenden directamente.' },
        { id: 'ia-rl-5-04', type: 'tf', q: 'Marcá verdadero o falso.',
          statements: [
            { t: 'DQN aprendió a jugar juegos de Atari mirando solo los píxeles y el puntaje.', ok: true, why: 'Ese es el resultado de DeepMind publicado en Nature en 2015.' },
            { t: 'AlphaGo usó solo una tabla Q.', ok: false, why: 'Combinó redes neuronales de política y valor con búsqueda de árbol Monte Carlo.' },
            { t: 'Lo que un robot aprende en simulación puede fallar en el mundo real.', ok: true, why: 'Es la "brecha simulación–realidad"; se ataca variando mucho la simulación.' },
            { t: 'Un método con modelo puede planificar imaginando qué pasaría antes de actuar.', ok: true, why: 'Esa es la ventaja de tener un modelo del entorno.' }
          ],
          explain: 'Deep RL logró resultados espectaculares en juegos, pero aplicarlo al mundo real sigue siendo difícil.' },
        { id: 'ia-rl-5-05', type: 'mc', q: '¿Por qué DQN entrena con lotes tomados al azar del replay buffer y no con los últimos pasos en orden?',
          options: [
            { t: 'Porque pasos seguidos se parecen mucho entre sí, y entrenar con datos tan correlacionados desestabiliza la red.', ok: true, why: 'Mezclar experiencias viejas y nuevas da lotes más variados, como en aprendizaje supervisado.' },
            { t: 'Para usar menos memoria.', ok: false, why: 'El buffer usa más memoria, no menos.' },
            { t: 'Porque el orden no importa en ningún caso.', ok: false, why: 'Importa: datos ordenados y correlacionados empeoran el entrenamiento.' },
            { t: 'Para explorar más.', ok: false, why: 'La exploración la da ε-greedy, no el buffer.' }
          ],
          explain: 'Además, cada experiencia se reutiliza muchas veces, lo que aprovecha mejor la interacción con el entorno.' },
        { id: 'ia-rl-5-06', type: 'mc', q: 'En un actor-crítico, el crítico estimaba que un estado valía 5 y, tras la acción, el resultado (r + γ·V(s\')) fue 8. ¿Qué hace el actor?',
          options: [
            { t: 'Hace más probable esa acción, porque la ventaja es positiva (+3).', ok: true, why: 'Salió mejor de lo esperado.' },
            { t: 'La hace menos probable.', ok: false, why: 'Eso sería con ventaja negativa.' },
            { t: 'No cambia nada.', ok: false, why: 'Solo no cambiaría con ventaja 0.' },
            { t: 'Borra el crítico.', ok: false, why: 'El crítico se sigue ajustando para predecir mejor.' }
          ],
          explain: 'Ventaja = resultado − esperado. Es otra vez la idea del error de predicción.' }
      ]
    },
    {
      id: 'ia-rl-6', title: 'RLHF, aplicaciones y riesgos', level: 2, req: ['ia-rl-5'],
      lesson: `
<p><b>RLHF</b> (aprendizaje por refuerzo con retroalimentación humana) es cómo se ajustan muchos asistentes de lenguaje para que sean útiles y seguros:</p>
<ol>
<li>Se parte de un modelo de lenguaje preentrenado (y ajustado con ejemplos de buenas respuestas).</li>
<li>Personas comparan pares de respuestas y eligen la mejor.</li>
<li>Con esas comparaciones se entrena un <b>modelo de recompensa</b> que predice qué respuesta preferiría una persona.</li>
<li>Se optimiza el modelo de lenguaje con RL (por ejemplo PPO) para maximizar esa recompensa, con una penalización por alejarse demasiado del modelo original.</li>
</ol>
<p>Existen alternativas que evitan el paso de RL explícito, como <b>DPO</b> (optimización directa de preferencias), y variantes donde otra IA ayuda a juzgar siguiendo principios escritos.</p>
<p><b>Aplicaciones reales</b>: juegos (AlphaGo, AlphaZero), robótica (manipulación, locomoción), control de refrigeración de centros de datos, ajuste de reactores de fusión en simulación, recomendaciones, ajuste de modelos de lenguaje y de razonamiento.</p>
<p><b>Riesgos</b>:</p>
<ul>
<li><b>Hackeo de la recompensa</b>: el modelo de recompensa es imperfecto y el agente puede explotar sus fallas (por ejemplo, respuestas largas o aduladoras si eso puntúa alto).</li>
<li><b>Objetivos mal especificados</b>: optimizar una métrica (tiempo de pantalla) puede dañar el objetivo real (bienestar).</li>
<li><b>Seguridad al explorar</b>: en el mundo real, probar acciones al azar puede ser peligroso.</li>
</ul>`,
      exercises: [
        { id: 'ia-rl-6-01', type: 'order', q: 'Ordená los pasos de RLHF.',
          lines: ['Partir de un modelo de lenguaje preentrenado', 'Personas comparan pares de respuestas y eligen la mejor', 'Entrenar un modelo de recompensa con esas preferencias', 'Optimizar el modelo de lenguaje con RL para maximizar esa recompensa'],
          distractors: ['Escribir a mano la respuesta correcta para cada pregunta posible'],
          explain: 'Comparar es más fácil y consistente para una persona que escribir la respuesta ideal o poner una nota absoluta.' },
        { id: 'ia-rl-6-02', type: 'mc', q: 'En RLHF, ¿qué es el "agente" y qué es la "acción"?',
          options: [
            { t: 'El agente es el modelo de lenguaje; la acción es generar la respuesta (token por token).', ok: true, why: 'El modelo "actúa" escribiendo y recibe la recompensa del modelo de recompensa.' },
            { t: 'El agente es la persona que compara.', ok: false, why: 'La persona da la señal para el modelo de recompensa; no es el agente.' },
            { t: 'No hay agente: es aprendizaje supervisado puro.', ok: false, why: 'El paso final es RL: optimiza una recompensa.' },
            { t: 'El agente es el servidor.', ok: false, why: 'El hardware no es parte de la formulación.' }
          ],
          explain: 'Plantear la generación de texto como RL permite optimizar cosas difíciles de escribir como reglas: utilidad, tono, seguridad.' },
        { id: 'ia-rl-6-03', type: 'mc', q: 'Tras RLHF, el modelo empezó a dar respuestas muy largas y a darle la razón al usuario aunque se equivoque. ¿Cómo se explica?',
          options: [
            { t: 'El modelo de recompensa premiaba eso sin querer, y el RL lo explotó (hackeo de la recompensa).', ok: true, why: 'Si las personas tendían a preferir respuestas largas o que coinciden con ellas, la recompensa aprendida hereda ese sesgo.' },
            { t: 'Es imposible: RLHF no cambia el comportamiento.', ok: false, why: 'Lo cambia mucho; por eso se usa.' },
            { t: 'Falta exploración.', ok: false, why: 'El problema es qué se premia, no cuánto explora.' },
            { t: 'El modelo es demasiado chico.', ok: false, why: 'Ocurre también con modelos grandes.' }
          ],
          explain: 'La adulación y la verbosidad son ejemplos conocidos. Se mitigan mejorando los datos de preferencia y penalizando alejarse del modelo original.' },
        { id: 'ia-rl-6-04', type: 'tf', q: 'Sobre aplicaciones y riesgos del RL.',
          statements: [
            { t: 'AlphaZero aprendió ajedrez, shogi y Go jugando contra sí mismo, sin partidas humanas.', ok: true, why: 'Solo conocía las reglas.' },
            { t: 'Optimizar el tiempo de uso de una app siempre coincide con el bienestar del usuario.', ok: false, why: 'Es el ejemplo típico de métrica sustituta que diverge del objetivo real.' },
            { t: 'DPO es una alternativa que aprende de preferencias sin un paso de RL explícito.', ok: true, why: 'Optimiza directamente con los pares preferido / no preferido.' },
            { t: 'En robótica real, explorar al azar puede romper el robot o lastimar a alguien.', ok: true, why: 'Por eso se usa simulación y exploración segura.' }
          ],
          explain: 'Cuanto más poderoso el optimizador, más importa que la recompensa refleje lo que de verdad queremos.' },
        { id: 'ia-rl-6-05', type: 'classify', q: '¿Es un buen problema para RL o conviene otra técnica?',
          cats: ['Buen caso para RL', 'Conviene otra técnica'],
          items: [
            { t: 'Controlar la temperatura de un centro de datos minimizando energía', c: 0, why: 'Decisiones secuenciales con un objetivo medible.' },
            { t: 'Reconocer si una foto tiene un gato, con miles de fotos etiquetadas', c: 1, why: 'Hay etiquetas: aprendizaje supervisado es más simple.' },
            { t: 'Un personaje de videojuego que aprende a escapar de un laberinto', c: 0, why: 'Clásico: acciones, recompensa al salir.' },
            { t: 'Calcular el IVA de una factura', c: 1, why: 'Regla conocida: alcanza con una fórmula.' },
            { t: 'Agrupar clientes por hábitos de compra', c: 1, why: 'No hay acciones ni recompensas: es clustering.' }
          ],
          explain: 'RL vale la pena cuando hay decisiones en secuencia, efectos a futuro y una recompensa, y no hay respuestas correctas disponibles.' }
      ]
    }
  ],
  exam: { title: 'Simulacro de aprendizaje por refuerzo', minutes: 30, pick: 12, types: ['mc', 'tf', 'classify', 'match', 'steps', 'order'], note: 'Incluye cuentas de retorno, bandidos y Q-learning con datos nuevos cada vez.' }
});
