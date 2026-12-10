/* Cálculo y Funciones */
UTN.addSubject({
  id: 'mat-calc',
  name: 'Cálculo y Funciones',
  short: 'Cálculo',
  color: 'mat',
  blurb: 'Funciones, límites, derivadas, optimización e integrales: el estudio formal del cambio y la acumulación.',
  stages: [
{
    id: 'mat-2', title: 'Funciones lineales y cuadráticas', level: 1,
    lesson: `
<p>Una <b>función lineal</b> tiene la forma <b>f(x) = m · x + b</b>. Su gráfico es una recta. La <b>pendiente</b> m indica cuánto sube (si es positiva) o baja (si es negativa) y por cada unidad que avanza x. La <b>ordenada al origen</b> b es el valor de f en x = 0, el punto donde la recta corta el eje y.</p>
<p>Una <b>función cuadrática</b> tiene la forma <b>f(x) = a · x² + b · x + c</b>, con a distinto de 0. Su gráfico es una <b>parábola</b>: si a &gt; 0 abre hacia arriba y tiene un mínimo; si a &lt; 0 abre hacia abajo y tiene un máximo.</p>
<h3>Raíces y discriminante</h3>
<p>Las <b>raíces</b> son los valores de x donde f(x) = 0. Se calculan con x = (−b ± √(b² − 4ac)) / (2a). El número <b>D = b² − 4ac</b> es el discriminante: si D &gt; 0 hay dos raíces reales; si D = 0 hay una sola; si D &lt; 0 no hay raíces reales, porque la parábola no toca el eje x.</p>
<h3>Vértice</h3>
<p>El vértice está en x<sub>v</sub> = −b / (2a) e y<sub>v</sub> = f(x<sub>v</sub>). Por ejemplo, para f(x) = x² − 6x + 5, x<sub>v</sub> = 6 / 2 = 3 e y<sub>v</sub> = 9 − 18 + 5 = −4. Como a = 1 &gt; 0, ese vértice es un mínimo.</p>`,
    exercises: [
      { id: 'mat-2-01', type: 'mc', q: `¿Cuál es el <b>vértice</b> de f(x) = x² − 6x + 5?`,
        options: [
          { t: '(3, −4)', ok: true, why: 'x = −(−6)/2 = 3 y f(3) = 9 − 18 + 5 = −4.' },
          { t: '(−3, 4)', ok: false, why: 'Cambiaste el signo de la coordenada x. Con −b/(2a) el signo de b ya se invierte.' },
          { t: '(6, 5)', ok: false, why: 'Tomaste b y c como coordenadas. El vértice no sale directo de los coeficientes.' },
          { t: '(3, 4)', ok: false, why: 'La x es correcta, pero f(3) es −4, no 4.' }],
        hints: ['La coordenada x del vértice es −b / (2a).', 'Después reemplazá ese x en f para obtener la y.'],
        explain: `x<sub>v</sub> = −(−6) / (2 · 1) = 3 e y<sub>v</sub> = f(3) = 9 − 18 + 5 = −4.` },

      { id: 'mat-2-02', type: 'tf', q: `Marcá V o F según corresponda.`,
        statements: [
          { t: 'f(x) = 2x + 3 tiene pendiente 2 y ordenada al origen 3.', ok: true, why: 'Con la forma m·x + b, m = 2 y b = 3.' },
          { t: 'f(x) = x² + 4 tiene raíces reales.', ok: false, why: 'D = 0² − 4 · 1 · 4 = −16 &lt; 0: no tiene raíces reales.' },
          { t: 'En f(x) = ax² + bx + c con a &lt; 0, la parábola abre hacia abajo y tiene un máximo.', ok: true, why: 'Si a es negativo, el vértice es el punto más alto.' },
          { t: 'La ordenada al origen de f(x) = x² − x − 6 es −6.', ok: true, why: 'f(0) = −6.' },
          { t: 'f(x) = 3x − 1 es decreciente.', ok: false, why: 'La pendiente 3 es positiva: la función crece.' }],
        explain: `La pendiente indica si la recta sube o baja. El discriminante indica cuántas raíces reales hay. La ordenada al origen es f(0).` },

      { id: 'mat-2-03', type: 'steps', q: `<p>Ejercicio con datos nuevos cada vez: una parábola con dos raíces enteras.</p>`,
        gen: R => {
          const vals = [-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6];
          let r1, r2;
          do {
            r1 = R.pick(vals);
            r2 = R.pick(vals);
          } while (r1 === r2 || r1 + r2 === 0);
          const b = -(r1 + r2);
          const c = r1 * r2;
          const sg = v => (v < 0 ? ` − ${-v}` : ` + ${v}`);
          const D = b * b - 4 * c;
          const xv = (r1 + r2) / 2;
          return {
            q: `<p>Sea la función <b>f(x) = x²${sg(b)}x${sg(c)}</b>.</p>`,
            steps: [
              { q: '¿Cuánto vale el discriminante, D = b² − 4ac?', a: D, tol: 0, explain: `D = (${b})² − 4 · 1 · (${c}) = ${D}. Siempre es positivo cuando las raíces son distintas.` },
              { q: '¿Cuál es la raíz mayor de f?', a: Math.max(r1, r2), tol: 0, hint: 'Las raíces son los x que hacen f(x) = 0. Probá con factores de c que sumen −b.', explain: `Las raíces son ${r1} y ${r2}. La mayor es ${Math.max(r1, r2)}.` },
              { q: '¿Cuál es la coordenada x del vértice?', a: xv, tol: 0.01, explain: `x_v = −b / (2a) = ${-b} / 2 = ${xv}.` }
            ],
            explain: `Las raíces son ${r1} y ${r2}, porque su suma es ${r1 + r2} (que es −b) y su producto es ${r1 * r2} (que es c). El vértice queda justo en el punto medio entre las raíces.`
          };
        },
        hints: ['Buscá dos números que sumen −b y multipliquen c.', 'El vértice de una parábola está exactamente en el medio de sus raíces.'],
        explain: `Para una cuadrática con a = 1, las raíces r1 y r2 cumplen r1 + r2 = −b y r1 · r2 = c. Con eso se verifican el discriminante y el vértice.` },

      { id: 'mat-2-04', type: 'fill', lang: 'js', q: `Completá el código que calcula el vértice y el discriminante de ax² + bx + c. <code>Math.pow(x, n)</code> eleva x a la n.`,
        code: `const xv = [[0]]b / (2 * a);\nconst disc = Math.[[1]](b, 2) - 4 * a * c;`,
        blanks: [
          { a: ['-'], hint: 'El vértice usa −b.' },
          { a: ['pow'], hint: 'La función que eleva a una potencia.' }],
        hints: ['La fórmula del vértice es x = −b / (2a).', 'b² se escribe con Math.pow(b, 2) en JavaScript.'],
        explain: `x<sub>v</sub> = −b / (2a) y D = b² − 4ac. Por eso el primer hueco es el signo menos y el segundo es Math.pow.` },

      { id: 'mat-2-05', type: 'match', q: `Uní cada concepto con su significado.`,
        pairs: [
          { l: 'Discriminante negativo', r: 'La parábola no corta el eje x' },
          { l: 'a &gt; 0 en ax² + bx + c', r: 'Abre hacia arriba y tiene un mínimo' },
          { l: 'Pendiente m', r: 'Cuánto cambia y por cada unidad de x' },
          { l: 'Ordenada al origen b', r: 'Valor de f cuando x = 0' }],
        hints: ['Pensá en la gráfica de la recta o de la parábola.', 'El discriminante decide si hay raíces reales.'],
        explain: `La pendiente es la variación de y por cada unidad de x. La ordenada al origen es f(0). Un discriminante negativo significa que la parábola queda entera por encima o por debajo del eje x.` },

      { id: 'mat-2-06', type: 'steps', q: `<p>Un objeto lanzado hacia arriba tiene altura <b>h(t) = −5t² + 20t</b>, con h en metros y t en segundos.</p>`,
        steps: [
          { q: '¿Qué altura tiene a los 2 segundos?', a: 20, tol: 0, unit: 'm', explain: 'h(2) = −5 · 4 + 20 · 2 = −20 + 40 = 20 m.' },
          { q: '¿En qué instante alcanza la altura máxima? (vértice)', a: 2, tol: 0, unit: 's', hint: 'Usá t = −b / (2a).', explain: 't<sub>v</sub> = −20 / (2 · (−5)) = 2 s.' },
          { q: '¿En qué instante, por primera vez, está a 15 m del suelo?', a: 1, tol: 0, unit: 's', hint: 'Resolvé −5t² + 20t = 15 pasándolo todo a un lado.', explain: '−5t² + 20t = 15 → t² − 4t + 3 = 0 → (t − 1)(t − 3) = 0. La primera vez es t = 1 s.' },
          { q: '¿En qué instante vuelve al suelo? (t mayor que 0)', a: 4, tol: 0, unit: 's', explain: 'h(t) = t(−5t + 20) = 0 cuando t = 4 s.' }
        ],
        hints: ['El vértice da el instante del máximo.', 'Las raíces de h dan los instantes en que la altura es cero.'],
        explain: `Es un problema de parábola típico: el vértice da el máximo y las raíces dan cuándo toca el suelo. Como la parábola es simétrica, la altura de 15 m se alcanza dos veces, una al subir y otra al bajar.` }
    ]
  },
{
    id: 'mat-4', title: 'Derivadas y optimización', level: 2,
    lesson: `
<p>La <b>derivada</b> f′(x) mide la <i>tasa de cambio</i> de f: cuánto varía f cuando x cambia un poquito. Si f′(x) &gt; 0 la función crece; si f′(x) &lt; 0, decrece.</p>
<h3>Reglas básicas</h3>
<ul>
<li><b>Constante</b>: (k)′ = 0.</li>
<li><b>Potencia</b>: (xⁿ)′ = n · xⁿ⁻¹. Por ejemplo, (x³)′ = 3x².</li>
<li><b>Múltiplo y suma</b>: (k · f)′ = k · f′ y (f + g)′ = f′ + g′.</li>
<li><b>Producto</b>: (u · v)′ = u′ · v + u · v′.</li>
<li><b>Cadena</b>: (f(g(x)))′ = f′(g(x)) · g′(x). Se deriva lo de afuera, se deja lo de adentro, y se multiplica por la derivada de lo de adentro.</li>
</ul>
<h3>Máximos y mínimos</h3>
<p>Los candidatos a máximo o mínimo son los x donde f′(x) = 0. Para decidir cuál es, usás la segunda derivada: si f″(c) &lt; 0 hay un <b>máximo local</b> en c; si f″(c) &gt; 0 hay un <b>mínimo local</b>.</p>
<p>Ejemplo: f(x) = x³ − 3x tiene f′(x) = 3x² − 3, que se anula en x = ±1. Como f″(x) = 6x vale 6 en x = 1, ese punto es un mínimo local.</p>
<div class="warn">f′(c) = 0 no garantiza un extremo: también puede haber un punto de inflexión. Por eso siempre conviene mirar la segunda derivada.</div>`,
    exercises: [
      { id: 'mat-4-01', type: 'mc', q: `¿Cuál es la derivada de <b>f(x) = 3x⁴ − 2x² + 5x − 7</b>?`,
        options: [
          { t: '12x³ − 4x + 5', ok: true, why: 'Potencia por bloque: 3·4x³ = 12x³; −2·2x = −4x; 5; la constante se anula.' },
          { t: '12x³ − 4x² + 5', ok: false, why: 'La derivada de −2x² es −4x, no −4x²: bajás el exponente y lo restás de 1.' },
          { t: '3x³ − 2x + 5', ok: false, why: 'Te faltó multiplicar por el exponente original.' },
          { t: '12x⁴ − 4x + 5', ok: false, why: 'La derivada de x⁴ baja el exponente a 3; no se mantiene en 4.' }],
        hints: ['Derivá término por término.', 'Regla de la potencia: (xⁿ)′ = n · xⁿ⁻¹.'],
        explain: `Derivada de 3x⁴ = 12x³; de −2x² = −4x; de 5x = 5; de la constante −7 = 0. Resultado: 12x³ − 4x + 5.` },

      { id: 'mat-4-02', type: 'tf', q: `Marcá V o F según corresponda.`,
        statements: [
          { t: 'La derivada de sen(x) es cos(x).', ok: true, why: 'Es una de las derivadas básicas de la trigonometría.' },
          { t: 'La derivada de (x² + 1)³ es 3(x² + 1)².', ok: false, why: 'Falta el factor de la cadena: la derivada de x² + 1 es 2x. Resultado: 6x(x² + 1)².' },
          { t: 'Si f′(c) = 0, entonces c siempre es un máximo de f.', ok: false, why: 'Puede ser máximo, mínimo o un punto de inflexión. Hace falta mirar f″.' },
          { t: 'La derivada de una constante es 0.', ok: true, why: 'Una constante no cambia, así que su tasa de cambio es nula.' },
          { t: 'La derivada de 5x² es 10x.', ok: true, why: '5 · 2x = 10x.' }],
        explain: `Para derivar una compuesta hay que multiplicar por la derivada de lo de adentro. Y un punto crítico no siempre es un extremo.` },

      { id: 'mat-4-03', type: 'steps', q: `<p>Ejercicio con datos nuevos cada vez: optimizar una función de ganancia.</p>`,
        gen: R => {
          const k = R.pick([4, 6, 8, 10, 12]);
          const xs = k / 2;
          const maxv = k * k / 4;
          const d1 = k - 2;
          return {
            q: `<p>Un negocio tiene una ganancia <b>G(x) = −x² + ${k}x</b> (en miles de pesos), donde x es la cantidad de unidades vendidas.</p>`,
            steps: [
              { q: '¿Cuánto vale G′(1)? (la derivada es G′(x) = −2x + ' + k + ')', a: d1, tol: 0, hint: 'Reemplazá x = 1 en la derivada.', explain: `G′(1) = −2 · 1 + ${k} = ${d1}.` },
              { q: '¿Para qué cantidad de unidades x se anula G′?', a: xs, tol: 0.01, hint: 'Igualá G′(x) a cero y despejá x.', explain: `−2x + ${k} = 0 → x = ${xs}.` },
              { q: '¿Cuál es la ganancia máxima, G(' + xs + ')? (miles de pesos)', a: maxv, tol: 0.01, explain: `G(${xs}) = −${xs}² + ${k} · ${xs} = ${maxv}.` }
            ],
            explain: `G″(x) = −2 &lt; 0, así que el punto crítico x = ${xs} es un máximo. Por eso la ganancia máxima se obtiene vendiendo ${xs} unidades.`
          };
        },
        hints: ['La derivada indica dónde la ganancia deja de crecer.', 'Un máximo se busca donde la derivada es cero.'],
        explain: `Como la segunda derivada es negativa, el punto crítico es un máximo. Como k es par, el máximo cae en un valor entero de x, justo en la mitad de k.` },

      { id: 'mat-4-04', type: 'fill', lang: 'js', q: `Completá el código que calcula la derivada de x³, que es 3x², y la evalúa en x = 2.`,
        code: `function derivada(x) {\n    return 3 * x [[0]] 2;\n}\nconst d = derivada(2); // resultado: [[1]]`,
        blanks: [
          { a: ['**'], hint: 'Potencia en JavaScript.' },
          { a: ['12'], hint: 'Tenés que reemplazar x = 2 en 3x².' }],
        hints: ['La derivada de x³ es 3x².', 'En JavaScript, x ** 2 es x al cuadrado.'],
        explain: `La derivada de x³ es 3x². En x = 2 vale 3 · 4 = 12.` },

      { id: 'mat-4-05', type: 'match', q: `Uní cada idea del cálculo con su enunciado.`,
        pairs: [
          { l: 'Regla de la potencia', r: '(xⁿ)′ = n · xⁿ⁻¹' },
          { l: 'Regla de la cadena', r: 'Derivar lo de afuera y multiplicar por la derivada de lo de adentro' },
          { l: 'Punto crítico', r: 'Donde f′(x) = 0' },
          { l: 'f″(c) &gt; 0', r: 'Mínimo local en c' }],
        hints: ['Pensá qué significa la primera derivada en un punto.', 'La segunda derivada dice si la curva es cóncava hacia arriba o hacia abajo.'],
        explain: `Los puntos críticos son candidatos. La segunda derivada decide si el candidato es un máximo, un mínimo, o no es extremo.` },

      { id: 'mat-4-06', type: 'order', lang: 'plain', q: `Ordená los pasos para derivar f(x) = x² · (x + 1) con la regla del producto.`,
        lines: [
          'u = x^2 y v = x + 1',
          'u′ = 2x y v′ = 1',
          'f′ = u′ · v + u · v′',
          'f′ = 2x · (x + 1) + x^2 · 1',
          'f′ = 2x² + 2x + x² = 3x² + 2x'],
        distractors: ['f′ = u′ · v − u · v′'],
        hints: ['Primero identificá u y v, y después sus derivadas.', 'La regla del producto suma, no resta.'],
        explain: `Con u = x² y v = x + 1: u′ = 2x y v′ = 1. Entonces f′ = 2x(x + 1) + x² = 3x² + 2x. Restar daría otro resultado, que es el error del distractor.` }
    ]
  },
  {
    id: 'mat-calc-3',
    title: 'Límites y continuidad',
    level: 2,
    lesson: `
<p>El <b>límite</b> describe el valor al que se acerca una función f(x) cuando x se aproxima a un punto c, sin importar lo que ocurra exactamente en c.</p>
<table>
<tr><th>Concepto</th><th>Notación</th><th>Significado</th></tr>
<tr><td>Límite finito</td><td>lim<sub>x→c</sub> f(x) = L</td><td>Cuando x está arbitrariamente cerca de c, f(x) se acerca a L.</td></tr>
<tr><td>Límites laterales</td><td>lim<sub>x→c<sup>-</sup></sub> y lim<sub>x→c<sup>+</sup></sub></td><td>Aproximación por izquierda y por derecha. El límite existe si y solo si ambos coinciden.</td></tr>
<tr><td>Continuidad en c</td><td>lim<sub>x→c</sub> f(x) = f(c)</td><td>El límite existe, la función está definida en c y ambos valores son iguales (sin saltos ni agujeros).</td></tr>
</table>
<p><b>Indeterminaciones típicas:</b> 0/0 e ∞/∞. Se resuelven factorizando, simplificando o aplicando la regla de L'Hôpital.</p>`,
    exercises: [
      { id: 'mat-calc-3-01', type: 'mc', q: '¿Cuánto vale <b>lim<sub>x→2</sub> (x<sup>2</sup> - 4) / (x - 2)</b>?',
        options: [
          { t: '4', ok: true, why: '(x^2 - 4) = (x-2)(x+2). Al simplificar queda lim (x + 2) = 2 + 2 = 4.' },
          { t: '0', ok: false, why: 'Da 0/0 que es indeterminado, hay que simplificar.' },
          { t: 'No existe', ok: false, why: 'El límite existe y es finito.' },
          { t: '2', ok: false, why: '2 + 2 = 4.' }
        ],
        hints: ['Factorizá el numerador como diferencia de cuadrados.'],
        explain: '(x - 2)(x + 2) / (x - 2) = x + 2 para x ≠ 2. Evaluando en 2: 2 + 2 = 4.'
      },
      { id: 'mat-calc-3-02', type: 'tf', q: 'Marcá V o F sobre límites y continuidad.',
        statements: [
          { t: 'Para que una función sea continua en c, f(c) debe estar definida y coincidir con el límite.', ok: true, why: 'Es la definición formal de continuidad.' },
          { t: 'Si al evaluar un límite obtenemos 0/0, el límite no existe.', ok: false, why: '0/0 es una indeterminación: el límite puede existir y ser cualquier número.' },
          { t: 'Si los límites laterales por izquierda y derecha son distintos, el límite en ese punto no existe.', ok: true, why: 'La existencia del límite bilateral exige igualdad de límites laterales.' }
        ],
        hints: ['Una indeterminación significa que hay que operar para averiguar el valor.'],
        explain: 'Continuidad: límite = valor de función. 0/0 es indeterminación, no inexistencia.'
      }
    ]
  },
  {
    id: 'mat-calc-4',
    title: 'Integrales y área bajo la curva',
    level: 3,
    lesson: `
<p>La <b>integración</b> es la operación inversa a la derivación. Permite calcular acumulaciones totales y áreas de figuras irregulares.</p>
<table>
<tr><th>Concepto</th><th>Símbolo</th><th>Ejemplo</th></tr>
<tr><td>Integral indefinida (primitiva)</td><td>∫ f(x) dx = F(x) + C</td><td>∫ x<sup>2</sup> dx = x<sup>3</sup>/3 + C</td></tr>
<tr><td>Integral definida</td><td>∫<sub>a</sub><sup>b</sup> f(x) dx</td><td>Área neta bajo f(x) entre x = a y x = b</td></tr>
</table>
<p><b>Teorema Fundamental del Cálculo (Regla de Barrow):</b> Si F'(x) = f(x), entonces:</p>
<pre class="code plain">∫[a a b] f(x) dx = F(b) - F(a)</pre>`,
    exercises: [
      { id: 'mat-calc-4-01', type: 'mc', q: '¿Cuál es la integral indefinida de <b>f(x) = 3x<sup>2</sup></b>?',
        options: [
          { t: 'x<sup>3</sup> + C', ok: true, why: 'La derivada de x^3 es 3x^2.' },
          { t: '6x + C', ok: false, why: '6x es la derivada de 3x^2, no la integral.' },
          { t: '3x<sup>3</sup> + C', ok: false, why: 'Falta dividir por el nuevo exponente 3.' },
          { t: 'x<sup>2</sup> + C', ok: false, why: 'La derivada de x^2 es 2x.' }
        ],
        hints: ['Pensá qué función al derivarla da 3x^2.'],
        explain: '∫ 3x^2 dx = 3 * (x^3 / 3) + C = x^3 + C.'
      },
      { id: 'mat-calc-4-02', type: 'fill', lang: 'plain', q: 'Por la regla de Barrow, ∫<sub>0</sub><sup>2</sup> (2x) dx = F(2) - F(0). Como la primitiva de 2x es x<sup>2</sup>, el valor de la integral es:',
        code: '[[0]]',
        blanks: [{ a: ['4'], hint: '2^2 - 0^2 = ?' }],
        hints: ['F(2) = 2^2 = 4, F(0) = 0.'],
        explain: 'F(2) - F(0) = 2^2 - 0 = 4.'
      }
    ]
  }
  ],
  exam: {
    title: 'Autoevaluación de Cálculo',
    minutes: 40,
    pick: 12,
    types: ['mc', 'tf', 'fill', 'steps', 'order'],
    note: 'Funciones, derivadas, límites e integrales.'
  }
});
UTN.addGuide('mat-calc', [
{
    id: 'mat-g-2',
    title: 'Funciones lineales y cuadráticas',
    html: `
<p>Una función lineal f(x) = m · x + b es una recta. <b>m</b> es la pendiente (cuánto sube o baja por cada unidad de x) y <b>b</b> es la ordenada al origen (donde la recta corta el eje y).</p>
<h3>Parábolas</h3>
<p>Para f(x) = ax² + bx + c, la <b>concavidad</b> depende del signo de a: si a &gt; 0 tiene un mínimo; si a &lt; 0 tiene un máximo.</p>
<table><thead><tr><th>Discriminante D = b² − 4ac</th><th>Raíces reales</th></tr></thead><tbody>
<tr><td>D &gt; 0</td><td>Dos</td></tr>
<tr><td>D = 0</td><td>Una (la parábola toca el eje x en el vértice)</td></tr>
<tr><td>D &lt; 0</td><td>Ninguna</td></tr>
</tbody></table>
<pre class="code plain">Vértice:     x_v = −b / (2a)     y_v = f(x_v)
Raíces:      x = (−b ± √D) / (2a)</pre>
<div class="tip">Si te piden el máximo o el mínimo de una cuadrática, buscá el vértice. Y si las raíces son enteras, buscá dos números que sumen −b y multipliquen c.</div>`
  },
{
    id: 'mat-g-4',
    title: 'Derivadas y optimización',
    html: `
<p>La derivada f′(x) es la tasa de cambio de f. Si f′(x) &gt; 0 la función crece; si f′(x) &lt; 0, decrece.</p>
<h3>Reglas que más se usan</h3>
<pre class="code plain">(xⁿ)′          = n · xⁿ⁻¹
(u · v)′        = u′ · v + u · v′          regla del producto
(f(g(x)))′      = f′(g(x)) · g′(x)         regla de la cadena</pre>
<h3>Optimización en tres pasos</h3>
<ol>
<li>Escribí la función a optimizar, por ejemplo una ganancia G(x).</li>
<li>Resolvé G′(x) = 0 para encontrar los puntos críticos.</li>
<li>Usá la segunda derivada en cada punto: G″ &lt; 0 es máximo y G″ &gt; 0 es mínimo.</li>
</ol>
<p>Ejemplo: G(x) = −x² + 6x tiene G′(x) = −2x + 6, que se anula en x = 3. Como G″ = −2 &lt; 0, el máximo está en x = 3 y vale G(3) = 9.</p>
<div class="warn">f′(c) = 0 no alcanza para decir que hay un extremo: también puede haber un punto de inflexión.</div>`
  }
]);
