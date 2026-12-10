/* Matemática que estaba en la lista "Matemáticas" de Notion (Investigar → Databases) y no tenía materia:
   Álgebra lineal, Matemática para computación y la matemática/física de los videojuegos
   (lista "Programación → C# (Unity)"). */

/* ================================================================ ÁLGEBRA LINEAL */
UTN.addSubject({
  id: 'alglin',
  name: 'Álgebra lineal',
  short: 'Álgebra lineal',
  color: 'mat',
  blurb: 'Vectores, matrices, sistemas, transformaciones y autovalores: la matemática que hay debajo de los gráficos 3D, PCA y las redes neuronales.',
  stages: [
    {
      id: 'alglin-1', title: 'Vectores, combinación lineal y base', level: 1, req: [],
      lesson: `
<p>Un <b>vector</b> es una lista de números: <code>v = (2, −1, 3)</code>. Se suman componente a componente y se multiplican por un número (escalar) multiplicando cada componente.</p>
<ul>
<li><b>Combinación lineal</b> de u y v: a·u + b·v (con a y b números cualesquiera).</li>
<li>Un conjunto es <b>linealmente independiente</b> si ninguno se puede escribir como combinación de los otros. (2, 4) y (1, 2) son <b>dependientes</b>: (2, 4) = 2·(1, 2).</li>
<li>Una <b>base</b> de un espacio es un conjunto independiente que genera todo el espacio. En el plano, (1, 0) y (0, 1) es la base canónica. La cantidad de vectores de una base es la <b>dimensión</b> (ℝ² → 2, ℝ³ → 3).</li>
<li><b>Producto escalar</b>: u·v = u₁v₁ + u₂v₂ + ... Da un número. Si da 0, los vectores son <b>perpendiculares</b>.</li>
<li><b>Norma</b> (largo): |v| = √(v·v).</li>
</ul>
<p>En ℝ², dos vectores son dependientes si uno es múltiplo del otro (están sobre la misma recta).</p>`,
      exercises: [
        { id: 'alglin-1-01', type: 'steps',
          gen: (R) => {
            const u = [R.int(-4, 5), R.int(-4, 5)], v = [R.int(-4, 5), R.int(-4, 5)], a = R.int(2, 3);
            return {
              q: `u = (${u.join(', ')}), v = (${v.join(', ')}).`,
              steps: [
                { q: `Primera componente de ${a}·u + v`, a: a * u[0] + v[0], tol: 0, explain: `${a}·${u[0]} + ${v[0]}.` },
                { q: `Segunda componente de ${a}·u + v`, a: a * u[1] + v[1], tol: 0, explain: `${a}·${u[1]} + ${v[1]}.` },
                { q: 'Producto escalar u·v', a: u[0] * v[0] + u[1] * v[1], tol: 0, explain: `${u[0]}·${v[0]} + ${u[1]}·${v[1]}.` }
              ]
            };
          },
          explain: 'Todo se hace componente a componente; el producto escalar suma los productos.' },
        { id: 'alglin-1-02', type: 'classify', q: '¿Los vectores son linealmente independientes o dependientes?',
          cats: ['Independientes', 'Dependientes'],
          items: [
            { t: '(1, 0) y (0, 1)', c: 0, why: 'La base canónica.' },
            { t: '(2, 4) y (1, 2)', c: 1, why: '(2, 4) = 2·(1, 2).' },
            { t: '(3, −6) y (−1, 2)', c: 1, why: '(3, −6) = −3·(−1, 2).' },
            { t: '(1, 1) y (1, −1)', c: 0, why: 'Ninguno es múltiplo del otro.' },
            { t: '(1, 0), (0, 1) y (2, 3) en ℝ²', c: 1, why: 'En ℝ² no puede haber 3 independientes: (2, 3) = 2·(1, 0) + 3·(0, 1).' }
          ],
          explain: 'En un espacio de dimensión n, como máximo hay n vectores independientes.' },
        { id: 'alglin-1-03', type: 'mc', q: 'u = (3, 4). ¿Cuál es su norma |u|?',
          options: [
            { t: '5', ok: true, why: '√(9 + 16) = √25.' },
            { t: '7', ok: false, why: 'Eso es 3 + 4; la norma es la raíz de la suma de cuadrados.' },
            { t: '25', ok: false, why: 'Te faltó la raíz.' },
            { t: '12', ok: false, why: 'Eso es 3·4.' }
          ],
          explain: 'Es Pitágoras: el vector es la hipotenusa de un triángulo de catetos 3 y 4.' },
        { id: 'alglin-1-04', type: 'tf', q: 'Marcá V o F.',
          statements: [
            { t: 'Si u·v = 0, u y v son perpendiculares.', ok: true, why: 'u·v = |u||v|cos θ y cos 90° = 0.' },
            { t: 'Una base de ℝ³ tiene exactamente 3 vectores.', ok: true, why: 'La dimensión es 3.' },
            { t: 'El producto escalar de dos vectores es otro vector.', ok: false, why: 'Es un número. El que da un vector es el producto vectorial (en ℝ³).' },
            { t: 'Cualquier vector del plano se escribe como combinación de (1, 0) y (0, 1).', ok: true, why: '(a, b) = a·(1, 0) + b·(0, 1).' }
          ],
          explain: 'Producto escalar → número y ángulo; combinación lineal → nuevos vectores.' },
        { id: 'alglin-1-05', type: 'steps', q: 'u = (1, 2, 0) y v = (0, 1, 3) en ℝ³. El <b>producto vectorial</b> u × v = (u₂v₃ − u₃v₂, u₃v₁ − u₁v₃, u₁v₂ − u₂v₁) es perpendicular a ambos.',
          steps: [
            { q: 'Primera componente', a: 6, tol: 0, explain: '2·3 − 0·1 = 6.' },
            { q: 'Segunda componente', a: -3, tol: 0, explain: '0·0 − 1·3 = −3.' },
            { q: 'Tercera componente', a: 1, tol: 0, explain: '1·1 − 2·0 = 1.' },
            { q: '¿Cuánto da (u × v)·u? (si es perpendicular, debe dar 0)', a: 0, tol: 0, explain: '6·1 + (−3)·2 + 1·0 = 0. ✔' }
          ],
          explain: 'En los juegos 3D el producto vectorial da la <b>normal</b> de una cara (hacia dónde mira).' }
      ]
    },
    {
      id: 'alglin-2', title: 'Matrices y sistemas de ecuaciones', level: 2, req: ['alglin-1'],
      lesson: `
<p>Una <b>matriz</b> m×n tiene m filas y n columnas. Se suman elemento a elemento (mismo tamaño).</p>
<p><b>Producto</b> A·B: solo si las columnas de A = filas de B. El elemento (i, j) del resultado es la fila i de A <b>por</b> la columna j de B (producto escalar). Una (2×3)·(3×4) da (2×4).</p>
<ul>
<li>En general <b>A·B ≠ B·A</b> (el orden importa).</li>
<li>La <b>identidad</b> I (unos en la diagonal) cumple A·I = A.</li>
<li>La <b>traspuesta</b> Aᵀ cambia filas por columnas.</li>
</ul>
<p>Un <b>sistema lineal</b> se escribe A·x = b. Se resuelve por <b>eliminación de Gauss</b>: con operaciones de fila (intercambiar, multiplicar por un número ≠ 0, sumar a una fila un múltiplo de otra) se lleva a forma escalonada y se despeja de abajo hacia arriba.</p>
<p>Un sistema puede tener <b>una solución</b>, <b>infinitas</b> (ecuaciones redundantes) o <b>ninguna</b> (ecuaciones contradictorias).</p>`,
      exercises: [
        { id: 'alglin-2-01', type: 'steps',
          gen: (R) => {
            const a = R.int(-3, 4), b = R.int(-3, 4), c = R.int(-3, 4), d = R.int(-3, 4), e = R.int(-3, 4), f = R.int(-3, 4), g = R.int(-3, 4), h = R.int(-3, 4);
            return {
              q: `A = [[${a}, ${b}], [${c}, ${d}]] y B = [[${e}, ${f}], [${g}, ${h}]] (cada corchete interno es una fila). Calculá C = A·B.`,
              steps: [
                { q: 'C₁₁ (fila 1 de A por columna 1 de B)', a: a * e + b * g, tol: 0, explain: `${a}·${e} + ${b}·${g}.` },
                { q: 'C₁₂', a: a * f + b * h, tol: 0, explain: `${a}·${f} + ${b}·${h}.` },
                { q: 'C₂₁', a: c * e + d * g, tol: 0, explain: `${c}·${e} + ${d}·${g}.` },
                { q: 'C₂₂', a: c * f + d * h, tol: 0, explain: `${c}·${f} + ${d}·${h}.` }
              ]
            };
          },
          explain: 'Fila por columna, siempre.' },
        { id: 'alglin-2-02', type: 'mc', q: 'A es 2×3 y B es 3×4. ¿Qué se puede calcular?',
          options: [
            { t: 'A·B, que da una matriz 2×4', ok: true, why: 'Columnas de A (3) = filas de B (3).' },
            { t: 'B·A, que da 3×3', ok: false, why: 'B tiene 4 columnas y A 2 filas: no coinciden.' },
            { t: 'A + B', ok: false, why: 'Para sumar tienen que tener el mismo tamaño.' },
            { t: 'Nada', ok: false, why: 'A·B sí se puede.' }
          ],
          explain: '(m×n)·(n×p) = (m×p): los del medio se tienen que "tocar".' },
        { id: 'alglin-2-03', type: 'steps', q: 'Resolvé por eliminación:<br>x + y = 5<br>2x − y = 1',
          steps: [
            { q: 'Sumando las dos ecuaciones, ¿cuánto vale 3x?', a: 6, tol: 0, explain: '(x + y) + (2x − y) = 5 + 1.' },
            { q: '¿x?', a: 2, tol: 0, explain: '6 / 3.' },
            { q: '¿y?', a: 3, tol: 0, explain: '5 − 2.' }
          ],
          explain: 'Comprobá: 2·2 − 3 = 1 ✔. Gauss hace lo mismo de forma sistemática con la matriz ampliada.' },
        { id: 'alglin-2-04', type: 'classify', q: '¿Cuántas soluciones tiene cada sistema?',
          cats: ['Una', 'Infinitas', 'Ninguna'],
          items: [
            { t: 'x + y = 2 y x − y = 0', c: 0, why: 'x = 1, y = 1.' },
            { t: 'x + y = 2 y 2x + 2y = 4', c: 1, why: 'La segunda es el doble de la primera: es la misma recta.' },
            { t: 'x + y = 2 y x + y = 5', c: 2, why: 'Rectas paralelas: contradicción.' },
            { t: '3x − y = 1 y 6x − 2y = 3', c: 2, why: 'Duplicando la primera: 6x − 2y = 2 ≠ 3.' }
          ],
          explain: 'Geométricamente: dos rectas que se cortan, coinciden o son paralelas.' },
        { id: 'alglin-2-05', type: 'tf', q: 'Marcá V o F.',
          statements: [
            { t: 'Para cualquier par de matrices cuadradas A·B = B·A.', ok: false, why: 'El producto no es conmutativo en general.' },
            { t: 'A·I = A para la identidad del tamaño adecuado.', ok: true, why: 'I es el "1" de las matrices.' },
            { t: 'Si A es 3×2, Aᵀ es 2×3.', ok: true, why: 'Filas y columnas se intercambian.' },
            { t: 'Sumar a una fila un múltiplo de otra no cambia las soluciones del sistema.', ok: true, why: 'Es una operación elemental válida de Gauss.' }
          ],
          explain: 'Las redes neuronales son, en gran parte, muchísimos productos de matrices.' }
      ]
    },
    {
      id: 'alglin-3', title: 'Determinante e inversa', level: 2, req: ['alglin-2'],
      lesson: `
<p>El <b>determinante</b> de una matriz cuadrada es un número que dice cuánto <b>escala el área</b> (o volumen) la transformación y si la invierte (signo negativo).</p>
<p>Para 2×2: <b>det [[a, b], [c, d]] = a·d − b·c</b>.</p>
<ul>
<li>det = 0 → la matriz "aplasta" el plano a una recta: <b>no tiene inversa</b> (singular) y el sistema A·x = b no tiene solución única.</li>
<li>det ≠ 0 → existe la <b>inversa</b> A⁻¹, con A·A⁻¹ = I. Para 2×2: A⁻¹ = (1/det)·[[d, −b], [−c, a]].</li>
<li>Con la inversa, A·x = b se resuelve como x = A⁻¹·b.</li>
<li>det(A·B) = det(A)·det(B).</li>
</ul>`,
      exercises: [
        { id: 'alglin-3-01', type: 'steps',
          gen: (R) => {
            let a, b, c, d;
            do { a = R.int(-4, 6); b = R.int(-4, 6); c = R.int(-4, 6); d = R.int(-4, 6); } while (a * d - b * c === 0);
            const det = a * d - b * c;
            return {
              q: `A = [[${a}, ${b}], [${c}, ${d}]].`,
              steps: [
                { q: '¿Cuánto vale det(A)?', a: det, tol: 0, explain: `${a}·${d} − ${b}·${c} = ${det}.` },
                { q: '¿Tiene inversa?', choices: ['Sí', 'No'], a: 0, explain: 'El determinante no es 0.' },
                { q: 'Elemento (1,1) de A⁻¹ (2 decimales)', a: Math.round((d / det) * 100) / 100, tol: 0.011, explain: `d / det = ${d} / ${det}.` }
              ]
            };
          },
          explain: 'A⁻¹ = (1/det)·[[d, −b], [−c, a]].' },
        { id: 'alglin-3-02', type: 'mc', q: '¿Cuál de estas matrices NO tiene inversa?',
          options: [
            { t: '[[2, 4], [1, 2]]', ok: true, why: 'det = 2·2 − 4·1 = 0: las filas son proporcionales.' },
            { t: '[[1, 0], [0, 1]]', ok: false, why: 'Es la identidad: det = 1.' },
            { t: '[[3, 1], [2, 1]]', ok: false, why: 'det = 3 − 2 = 1.' },
            { t: '[[0, 1], [1, 0]]', ok: false, why: 'det = −1 (es un espejo): sí tiene inversa.' }
          ],
          explain: 'Filas (o columnas) dependientes ⇔ det = 0 ⇔ no hay inversa.' },
        { id: 'alglin-3-03', type: 'steps', q: 'La matriz [[3, 0], [0, 2]] estira el plano 3 veces en x y 2 veces en y.',
          steps: [
            { q: '¿Cuánto vale su determinante?', a: 6, tol: 0, explain: '3·2 − 0·0.' },
            { q: 'Un cuadrado de área 4 transformado por ella, ¿qué área tiene?', a: 24, tol: 0, explain: 'El área se multiplica por |det| = 6.' }
          ],
          explain: 'El determinante es el factor de escala del área.' },
        { id: 'alglin-3-04', type: 'tf', q: 'Marcá V o F.',
          statements: [
            { t: 'Si det(A) = 0, el sistema A·x = b tiene siempre exactamente una solución.', ok: false, why: 'Tiene ninguna o infinitas.' },
            { t: 'Un determinante negativo indica que la transformación invierte la orientación (como un espejo).', ok: true, why: 'El signo dice si se da vuelta.' },
            { t: 'det(A·B) = det(A)·det(B).', ok: true, why: 'Escalar dos veces multiplica los factores.' },
            { t: 'A·A⁻¹ = I.', ok: true, why: 'Definición de inversa.' }
          ],
          explain: 'Det = 0 es la señal de alarma: información perdida.' },
        { id: 'alglin-3-05', type: 'steps', q: 'Resolvé A·x = b con A = [[2, 1], [1, 1]] y b = (5, 3) usando la inversa.',
          steps: [
            { q: 'det(A)', a: 1, tol: 0, explain: '2·1 − 1·1 = 1.' },
            { q: 'A⁻¹ = [[1, −1], [−1, 2]]. ¿Cuánto vale x₁ = 1·5 + (−1)·3?', a: 2, tol: 0, explain: '5 − 3.' },
            { q: '¿x₂ = (−1)·5 + 2·3?', a: 1, tol: 0, explain: '−5 + 6.' }
          ],
          explain: 'Comprobá: 2·2 + 1 = 5 ✔ y 2 + 1 = 3 ✔.' }
      ]
    },
    {
      id: 'alglin-4', title: 'Transformaciones lineales y matrices de transformación', level: 2, req: ['alglin-3'],
      lesson: `
<p>Una <b>transformación lineal</b> T cumple T(u + v) = T(u) + T(v) y T(k·u) = k·T(u). Toda transformación lineal se representa con una matriz: <b>las columnas son a dónde van los vectores de la base</b>.</p>
<table><tr><th>Transformación (2D)</th><th>Matriz</th></tr>
<tr><td>Escala sx, sy</td><td>[[sx, 0], [0, sy]]</td></tr>
<tr><td>Rotación en ángulo θ (antihorario)</td><td>[[cos θ, −sin θ], [sin θ, cos θ]]</td></tr>
<tr><td>Espejo respecto del eje X</td><td>[[1, 0], [0, −1]]</td></tr></table>
<p>La <b>traslación</b> (mover) NO es lineal (mueve el origen). Por eso en gráficos se usan <b>coordenadas homogéneas</b>: el punto (x, y) se escribe (x, y, 1) y la traslación es la matriz 3×3 [[1, 0, tx], [0, 1, ty], [0, 0, 1]].</p>
<p><b>Componer</b> = multiplicar matrices. El orden importa: en <b>M = T·R·S</b> aplicada a un punto p (M·p) se hace primero la escala S, después la rotación R y al final la traslación T (de derecha a izquierda). Así trabajan Unity y Godot con la posición, rotación y escala de cada objeto.</p>`,
      exercises: [
        { id: 'alglin-4-01', type: 'steps', q: 'Rotá el punto (1, 0) 90° en sentido antihorario con [[cos θ, −sin θ], [sin θ, cos θ]].',
          steps: [
            { q: 'cos 90°', a: 0, tol: 0, explain: '' },
            { q: 'sin 90°', a: 1, tol: 0, explain: '' },
            { q: 'Coordenada x del punto rotado', a: 0, tol: 0, explain: '0·1 + (−1)·0 = 0.' },
            { q: 'Coordenada y del punto rotado', a: 1, tol: 0, explain: '1·1 + 0·0 = 1.' }
          ],
          explain: '(1, 0) pasa a (0, 1): la columna 1 de la matriz de rotación es justamente a dónde va (1, 0).' },
        { id: 'alglin-4-02', type: 'match', q: 'Uní cada matriz 2×2 con lo que hace.',
          pairs: [
            { l: '[[2, 0], [0, 2]]', r: 'Agranda al doble' },
            { l: '[[1, 0], [0, −1]]', r: 'Espejo respecto del eje X' },
            { l: '[[0, −1], [1, 0]]', r: 'Rota 90° antihorario' },
            { l: '[[−1, 0], [0, −1]]', r: 'Rota 180°' },
            { l: '[[1, 0], [0, 1]]', r: 'No cambia nada' }
          ],
          explain: 'Mirá a dónde van (1, 0) y (0, 1): son las columnas.' },
        { id: 'alglin-4-03', type: 'mc', q: '¿Por qué los motores gráficos usan matrices 3×3 en 2D (y 4×4 en 3D)?',
          options: [
            { t: 'Para poder escribir la traslación como un producto de matrices (coordenadas homogéneas)', ok: true, why: 'Así mover, rotar y escalar se combinan en una sola matriz.' },
            { t: 'Porque las matrices 2×2 no pueden rotar', ok: false, why: 'Sí pueden; lo que no pueden es trasladar.' },
            { t: 'Para guardar el color del píxel', ok: false, why: 'No tiene que ver con el color.' },
            { t: 'Por costumbre, no cambia nada', ok: false, why: 'Sin la coordenada extra la traslación no es lineal.' }
          ],
          explain: 'Punto (x, y) → (x, y, 1). La última columna lleva el desplazamiento.' },
        { id: 'alglin-4-04', type: 'steps', q: 'Trasladá el punto (2, 3) con tx = 5, ty = −1 usando coordenadas homogéneas [[1, 0, 5], [0, 1, −1], [0, 0, 1]]·(2, 3, 1).',
          steps: [
            { q: 'x nueva', a: 7, tol: 0, explain: '1·2 + 0·3 + 5·1.' },
            { q: 'y nueva', a: 2, tol: 0, explain: '0·2 + 1·3 + (−1)·1.' },
            { q: 'Tercera coordenada', a: 1, tol: 0, explain: 'Sigue siendo 1: es un punto.' }
          ],
          explain: 'Las direcciones se escriben con 0 al final (x, y, 0): así la traslación no las afecta.' },
        { id: 'alglin-4-05', type: 'tf', q: 'Marcá V o F.',
          statements: [
            { t: 'Rotar y después trasladar da lo mismo que trasladar y después rotar.', ok: false, why: 'Si trasladás primero, la rotación hace girar el objeto alrededor del origen, como un planeta.' },
            { t: 'En M = T·R·S aplicada a p, lo primero que se aplica es S.', ok: true, why: 'Se lee de derecha a izquierda: la matriz pegada al punto actúa primero.' },
            { t: 'Toda transformación lineal deja el origen en su lugar.', ok: true, why: 'T(0) = 0. Por eso la traslación no es lineal.' },
            { t: 'Una matriz de rotación tiene determinante 1.', ok: true, why: 'cos²θ + sin²θ = 1: no cambia áreas ni da vuelta.' }
          ],
          explain: 'Escalar → rotar → trasladar es el orden habitual de un objeto en un motor de juegos.' }
      ]
    },
    {
      id: 'alglin-5', title: 'Autovalores, autovectores y SVD', level: 3, req: ['alglin-4'],
      lesson: `
<p>Un <b>autovector</b> de A es un vector v ≠ 0 que la transformación <b>no gira</b>, solo estira o encoge: <b>A·v = λ·v</b>. El número λ es su <b>autovalor</b>.</p>
<p>Se calculan resolviendo <b>det(A − λI) = 0</b> (polinomio característico). Para 2×2: λ² − (a + d)·λ + (ad − bc) = 0, o sea λ² − traza·λ + det = 0.</p>
<ul>
<li>Suma de autovalores = <b>traza</b> (a + d). Producto = <b>determinante</b>.</li>
<li>Una matriz diagonal tiene sus autovalores en la diagonal.</li>
<li><b>PCA</b>: las componentes principales son los autovectores de la matriz de covarianza, y cada autovalor es la varianza que explica.</li>
<li>PageRank de Google y la estabilidad de sistemas también son problemas de autovalores.</li>
</ul>
<p><b>SVD</b> (descomposición en valores singulares): toda matriz, aunque no sea cuadrada, se escribe <b>A = U·Σ·Vᵀ</b> (rotar · estirar · rotar). Los <b>valores singulares</b> de Σ, ordenados de mayor a menor, dicen cuánta información aporta cada dirección: quedarse con los más grandes comprime imágenes, quita ruido y sirve para recomendadores.</p>`,
      exercises: [
        { id: 'alglin-5-01', type: 'steps', q: 'A = [[2, 1], [1, 2]].',
          steps: [
            { q: 'Traza (a + d)', a: 4, tol: 0, explain: '2 + 2.' },
            { q: 'Determinante', a: 3, tol: 0, explain: '4 − 1.' },
            { q: 'λ² − 4λ + 3 = 0. Autovalor mayor', a: 3, tol: 0, explain: '(λ − 3)(λ − 1) = 0.' },
            { q: 'Autovalor menor', a: 1, tol: 0, explain: '' }
          ],
          explain: 'Chequeo: 3 + 1 = traza 4 y 3·1 = det 3. Los autovectores son (1, 1) para λ = 3 y (1, −1) para λ = 1.' },
        { id: 'alglin-5-02', type: 'steps', q: 'Verificá que v = (1, 1) es autovector de A = [[2, 1], [1, 2]].',
          steps: [
            { q: 'Primera componente de A·v', a: 3, tol: 0, explain: '2 + 1.' },
            { q: 'Segunda componente de A·v', a: 3, tol: 0, explain: '1 + 2.' },
            { q: 'A·v = λ·v. ¿λ?', a: 3, tol: 0, explain: '(3, 3) = 3·(1, 1).' }
          ],
          explain: 'La matriz estira la diagonal (1, 1) al triple sin girarla.' },
        { id: 'alglin-5-03', type: 'mc', q: '¿Cuáles son los autovalores de [[5, 0], [0, −2]]?',
          options: [
            { t: '5 y −2', ok: true, why: 'Diagonal: los autovalores están en la diagonal.' },
            { t: '3 y 0', ok: false, why: '3 es la traza (la suma), no los autovalores.' },
            { t: '−10', ok: false, why: 'Ese es el determinante (el producto).' },
            { t: 'No tiene', ok: false, why: 'Toda matriz diagonal real tiene autovalores reales.' }
          ],
          explain: 'Autovectores: (1, 0) se estira ×5 y (0, 1) se da vuelta y estira ×2.' },
        { id: 'alglin-5-04', type: 'tf', q: 'Marcá V o F.',
          statements: [
            { t: 'Un autovector cambia de dirección al aplicarle la matriz.', ok: false, why: 'Justamente mantiene la dirección (o la invierte si λ &lt; 0).' },
            { t: 'En PCA, la primera componente es el autovector de la covarianza con mayor autovalor.', ok: true, why: 'Mayor autovalor = mayor varianza.' },
            { t: 'La SVD solo existe para matrices cuadradas.', ok: false, why: 'Existe para cualquier matriz m×n: esa es su gracia.' },
            { t: 'Quedarse con los valores singulares más grandes es una forma de comprimir una imagen.', ok: true, why: 'Se descarta lo que aporta poco.' },
            { t: 'El producto de los autovalores es el determinante.', ok: true, why: 'Y la suma es la traza.' }
          ],
          explain: 'Autovalores = "direcciones naturales" de una matriz.' },
        { id: 'alglin-5-05', type: 'match', q: 'Uní cada uso con la herramienta.',
          pairs: [
            { l: 'PCA', r: 'Autovectores de la matriz de covarianza' },
            { l: 'Comprimir una foto', r: 'SVD truncada (pocos valores singulares)' },
            { l: 'Saber si A tiene inversa', r: 'Determinante' },
            { l: 'Resolver un sistema 3×3', r: 'Eliminación de Gauss' },
            { l: 'Rotar un sprite', r: 'Matriz de rotación' }
          ],
          explain: 'Todo el álgebra lineal es una caja de herramientas para mover y resumir datos.' }
      ]
    }
  ],
  exam: { title: 'Simulacro de álgebra lineal', minutes: 25, pick: 10, types: ['mc', 'tf', 'steps', 'classify', 'match'], note: 'Cálculo a mano: productos, determinantes, sistemas y autovalores 2×2.' }
});

/* ================================================================ MATEMÁTICA PARA COMPUTACIÓN */
UTN.addSubject({
  id: 'matcomp',
  name: 'Matemática para computación',
  short: 'Mate compu',
  color: 'mat',
  blurb: 'Binario y hexadecimal, aritmética modular y primos (la base de la criptografía), información y entropía, cadenas de Markov y los límites de lo computable.',
  stages: [
    {
      id: 'matcomp-1', title: 'Binario, hexadecimal y complemento a 2', level: 1, req: [],
      lesson: `
<p>Una computadora guarda todo en <b>bits</b> (0 o 1). Cada posición vale una potencia de 2: <code>1011₂ = 8 + 0 + 2 + 1 = 11</code>.</p>
<ul>
<li><b>Decimal → binario</b>: dividir por 2 y leer los restos de abajo hacia arriba. 13 → 1101.</li>
<li><b>Hexadecimal</b> (base 16, dígitos 0–9 y A–F): cada dígito hex son <b>4 bits</b>. <code>0x2F = 0010 1111 = 47</code>. Se usa en colores (<code>#FF8800</code>), direcciones de memoria y MAC.</li>
<li>Con n bits hay <b>2ⁿ</b> combinaciones: 8 bits (1 byte) → 256 valores (0 a 255).</li>
<li><b>Complemento a 2</b> (negativos): se invierten los bits y se suma 1. En 8 bits, −5 = <code>11111011</code>. El rango es −128 a 127. Si te pasás, hay <b>desbordamiento</b> (overflow): 127 + 1 da −128.</li>
</ul>`,
      exercises: [
        { id: 'matcomp-1-01', type: 'steps',
          gen: (R) => {
            const n = R.int(5, 250), bin = n.toString(2), hex = n.toString(16).toUpperCase();
            return {
              q: `Convertí el número decimal <b>${n}</b>.`,
              steps: [
                { q: 'En binario (sin ceros a la izquierda)', text: true, a: [bin], explain: `${n} = ${bin}₂.` },
                { q: 'En hexadecimal (sin 0x)', text: true, a: [hex, hex.toLowerCase()], explain: `Agrupando de a 4 bits: ${hex}.` }
              ]
            };
          },
          explain: 'Truco: primero a binario, después agrupás de a 4 bits desde la derecha.' },
        { id: 'matcomp-1-02', type: 'steps',
          gen: (R) => {
            const n = R.int(16, 255), hex = n.toString(16).toUpperCase().padStart(2, '0');
            return {
              q: `¿Cuánto vale en decimal <b>0x${hex}</b>?`,
              steps: [ { q: 'Valor decimal', a: n, tol: 0, explain: `${parseInt(hex[0], 16)}·16 + ${parseInt(hex[1], 16)} = ${n}.` } ]
            };
          },
          explain: 'A = 10, B = 11, C = 12, D = 13, E = 14, F = 15.' },
        { id: 'matcomp-1-03', type: 'mc', q: '¿Cuántos valores distintos se pueden representar con 10 bits?',
          options: [
            { t: '1024', ok: true, why: '2¹⁰ = 1024.' },
            { t: '1000', ok: false, why: 'Eso sería en base 10 con 3 dígitos.' },
            { t: '20', ok: false, why: 'No se multiplica por 2: se eleva.' },
            { t: '512', ok: false, why: 'Eso es 2⁹.' }
          ],
          explain: 'n bits → 2ⁿ combinaciones. Por eso 1 KiB = 1024 bytes.' },
        { id: 'matcomp-1-04', type: 'steps', q: 'Representá <b>−6</b> en complemento a 2 con 8 bits.',
          steps: [
            { q: '6 en binario de 8 bits', text: true, a: ['00000110'], explain: '4 + 2.' },
            { q: 'Invertí todos los bits', text: true, a: ['11111001'], explain: 'Cada 0 pasa a 1 y viceversa.' },
            { q: 'Sumale 1', text: true, a: ['11111010'], explain: '11111001 + 1.' }
          ],
          explain: 'Chequeo: 11111010 + 00000110 = (1)00000000 → 0 en 8 bits ✔.' },
        { id: 'matcomp-1-05', type: 'tf', q: 'Marcá V o F.',
          statements: [
            { t: 'Un dígito hexadecimal representa exactamente 4 bits.', ok: true, why: '16 = 2⁴.' },
            { t: 'En 8 bits con signo (complemento a 2), 127 + 1 da 128.', ok: false, why: 'Desborda y da −128.' },
            { t: 'El color #FFFFFF es blanco: rojo, verde y azul en 255.', ok: true, why: 'FF = 255 en cada canal.' },
            { t: 'Un número binario que termina en 0 es par.', ok: true, why: 'El último bit vale 1 (2⁰); si es 0, no suma nada impar.' }
          ],
          explain: 'El overflow fue la causa de errores famosos (como el del cohete Ariane 5).' }
      ]
    },
    {
      id: 'matcomp-2', title: 'Aritmética modular, primos y criptografía', level: 2, req: ['matcomp-1'],
      lesson: `
<p><b>a mod n</b> es el resto de dividir a por n: 17 mod 5 = 2. Es la "aritmética del reloj": 10 h + 5 h = 3 h (mod 12).</p>
<ul>
<li>Se puede sumar y multiplicar "reduciendo" en el camino: (a·b) mod n = ((a mod n)·(b mod n)) mod n.</li>
<li>Un <b>primo</b> solo es divisible por 1 y por sí mismo. Para saber si n es primo alcanza con probar divisores hasta √n.</li>
<li><b>MCD</b> por el algoritmo de <b>Euclides</b>: mcd(a, b) = mcd(b, a mod b), hasta que el resto sea 0. mcd(48, 18): 48 mod 18 = 12 → mcd(18, 12) → 18 mod 12 = 6 → mcd(12, 6) → resto 0 → <b>6</b>.</li>
<li>Dos números son <b>coprimos</b> si su mcd es 1.</li>
</ul>
<p><b>RSA</b> (criptografía de clave pública) se basa en que multiplicar dos primos grandes es fácil, pero <b>factorizar</b> el producto es durísimo. Las <b>curvas elípticas</b> (ECC) logran la misma seguridad con claves mucho más cortas usando otra operación "fácil de ida, difícil de vuelta". Los <b>hashes</b> y los <b>checksums</b> también usan mod.</p>`,
      exercises: [
        { id: 'matcomp-2-01', type: 'steps',
          gen: (R) => {
            const a = R.int(20, 200), n = R.int(3, 13), b = R.int(10, 99);
            return {
              q: `Calculá con n = ${n}.`,
              steps: [
                { q: `${a} mod ${n}`, a: a % n, tol: 0, explain: `${a} = ${Math.floor(a / n)}·${n} + ${a % n}.` },
                { q: `(${a} + ${b}) mod ${n}`, a: (a + b) % n, tol: 0, explain: `${a + b} mod ${n}.` },
                { q: `(${a} · ${b}) mod ${n}`, a: (a * b) % n, tol: 0, explain: `(${a % n} · ${b % n}) mod ${n} = ${(a * b) % n}.` }
              ]
            };
          },
          explain: 'Reducir antes de multiplicar da lo mismo y evita números enormes.' },
        { id: 'matcomp-2-02', type: 'steps',
          gen: (R) => {
            const g = R.pick([2, 3, 4, 5, 6, 7, 8, 9, 12]), p = R.pick([[3, 5], [4, 7], [5, 8], [7, 9], [8, 11], [9, 13]]);
            const a = g * p[1], b = g * p[0];
            return {
              q: `Calculá mcd(${a}, ${b}) con el algoritmo de Euclides.`,
              steps: [
                { q: `${a} mod ${b}`, a: a % b, tol: 0, explain: 'Primer resto.' },
                { q: `mcd(${a}, ${b})`, a: g, tol: 0, explain: `Seguís con mcd(${b}, ${a % b}) hasta que el resto sea 0: el último divisor es ${g}.` }
              ]
            };
          },
          explain: 'Euclides es de los algoritmos más viejos que se siguen usando (lo usa RSA para calcular claves).' },
        { id: 'matcomp-2-03', type: 'classify', q: '¿Primo o compuesto?',
          cats: ['Primo', 'Compuesto'],
          items: [
            { t: '97', c: 0, why: 'No lo divide 2, 3, 5 ni 7 (√97 &lt; 10).' },
            { t: '91', c: 1, why: '7 · 13.' },
            { t: '51', c: 1, why: '3 · 17 (sus cifras suman 6).' },
            { t: '89', c: 0, why: 'No lo divide 2, 3, 5 ni 7.' },
            { t: '221', c: 1, why: '13 · 17: hay que probar hasta √221 ≈ 14,9.' },
            { t: '2', c: 0, why: 'El único primo par.' }
          ],
          explain: 'Solo hace falta probar divisores primos hasta √n.' },
        { id: 'matcomp-2-04', type: 'mc', q: '¿En qué se basa la seguridad de RSA?',
          options: [
            { t: 'En que factorizar el producto de dos primos enormes es muy difícil', ok: true, why: 'Multiplicar es fácil; deshacerlo no.' },
            { t: 'En que la clave es secreta para todos', ok: false, why: 'La clave pública se publica a propósito.' },
            { t: 'En que los primos son pocos', ok: false, why: 'Hay infinitos primos.' },
            { t: 'En que el mensaje se comprime', ok: false, why: 'Comprimir no es cifrar.' }
          ],
          explain: 'Una computadora cuántica grande podría factorizar rápido (algoritmo de Shor): por eso existe la criptografía post-cuántica.' },
        { id: 'matcomp-2-05', type: 'tf', q: 'Marcá V o F.',
          statements: [
            { t: 'Si hoy es jueves, dentro de 100 días es sábado (100 mod 7 = 2).', ok: true, why: 'Jueves + 2 = sábado.' },
            { t: 'mcd(14, 15) = 1, entonces son coprimos.', ok: true, why: 'No comparten factores.' },
            { t: 'Para saber si 143 es primo hay que probar todos los divisores hasta 142.', ok: false, why: 'Alcanza hasta √143 ≈ 11,96 (y es 11·13).' },
            { t: 'Las curvas elípticas permiten claves más cortas que RSA con seguridad parecida.', ok: true, why: 'Una clave ECC de 256 bits ≈ RSA de 3072.' }
          ],
          explain: 'La aritmética modular aparece en relojes, calendarios, hashes y criptografía.' }
      ]
    },
    {
      id: 'matcomp-3', title: 'Teoría de la información: bits y entropía', level: 2, req: ['matcomp-1'],
      lesson: `
<p>Claude Shannon (1948) definió cuánta <b>información</b> trae un mensaje: cuanto más <b>sorprendente</b>, más información. Un suceso de probabilidad p aporta <b>−log₂ p</b> bits.</p>
<ul>
<li>Moneda justa: cada resultado aporta −log₂(1/2) = <b>1 bit</b>.</li>
<li><b>Entropía</b> H = −Σ p·log₂ p = la sorpresa <b>promedio</b>. Es máxima cuando todo es igual de probable (n opciones → log₂ n bits) y 0 cuando el resultado es seguro.</li>
<li>La entropía es el <b>mínimo de bits por símbolo</b> con que se puede comprimir sin pérdida. Por eso un texto repetitivo se comprime mucho y un archivo aleatorio no.</li>
<li><b>Entropía cruzada</b>: mide cuánto se equivoca un modelo que predice probabilidades q cuando la verdad es p. Es la pérdida de los clasificadores y de los modelos de lenguaje.</li>
<li><b>Divergencia KL</b>: D(p‖q) = entropía cruzada − entropía. Mide cuán distinta es q de p (vale 0 si son iguales y no es simétrica).</li>
</ul>`,
      exercises: [
        { id: 'matcomp-3-01', type: 'steps', q: 'Un dado justo de 8 caras.',
          steps: [
            { q: '¿Cuántos bits de información trae cada tirada? (log₂ 8)', a: 3, tol: 0, explain: '8 = 2³.' },
            { q: '¿Cuántas preguntas de sí/no necesitás como mínimo para adivinar el resultado?', a: 3, tol: 0, explain: 'Cada pregunta bien hecha parte las opciones a la mitad.' }
          ],
          explain: 'Con n opciones igual de probables, la entropía es log₂ n.' },
        { id: 'matcomp-3-02', type: 'steps', q: 'Una moneda cargada sale cara con p = 0,5 y otra con p = 1 (siempre cara).',
          steps: [
            { q: 'Entropía de la moneda justa (bits)', a: 1, tol: 0.001, explain: '−(0,5·log₂0,5 + 0,5·log₂0,5) = 1.' },
            { q: 'Entropía de la moneda que siempre sale cara', a: 0, tol: 0.001, explain: 'No hay sorpresa: −1·log₂1 = 0.' }
          ],
          explain: 'Entre esos extremos, una moneda 90/10 tiene ≈ 0,47 bits: es más predecible.' },
        { id: 'matcomp-3-03', type: 'mc', q: '¿Qué archivo se comprime menos con ZIP?',
          options: [
            { t: 'Uno lleno de bytes aleatorios', ok: true, why: 'Entropía máxima: no hay patrones que aprovechar.' },
            { t: 'Un texto con la misma frase repetida mil veces', ok: false, why: 'Entropía bajísima: se comprime enormemente.' },
            { t: 'Una planilla con muchas celdas vacías', ok: false, why: 'Mucha repetición.' },
            { t: 'Un código fuente', ok: false, why: 'Tiene palabras y estructuras que se repiten.' }
          ],
          explain: 'Por eso comprimir un archivo ya cifrado o un ZIP no achica casi nada.' },
        { id: 'matcomp-3-04', type: 'tf', q: 'Marcá V o F.',
          statements: [
            { t: 'Un suceso de probabilidad 1/4 aporta 2 bits de información.', ok: true, why: '−log₂(1/4) = 2.' },
            { t: 'La divergencia KL es simétrica: D(p‖q) = D(q‖p).', ok: false, why: 'En general no lo es.' },
            { t: 'La entropía cruzada se usa como función de pérdida para clasificar.', ok: true, why: 'Castiga dar poca probabilidad a la clase correcta.' },
            { t: 'Más sorpresa = menos información.', ok: false, why: 'Al revés: lo improbable informa más.' }
          ],
          explain: 'Información = sorpresa; entropía = sorpresa promedio.' },
        { id: 'matcomp-3-05', type: 'steps', q: 'Un clasificador le da probabilidad <b>0,25</b> a la clase correcta. La pérdida de entropía cruzada para ese ejemplo es −log₂(0,25) (en bits).',
          steps: [
            { q: 'Pérdida', a: 2, tol: 0.001, explain: '−log₂(1/4) = 2.' },
            { q: 'Si le hubiera dado 1 a la clase correcta, ¿cuánto sería?', a: 0, tol: 0.001, explain: '−log₂1 = 0: acierto total.' }
          ],
          explain: 'Las librerías suelen usar logaritmo natural (nats), pero la idea es la misma.' }
      ]
    },
    {
      id: 'matcomp-4', title: 'Cadenas de Markov', level: 2, req: [],
      lesson: `
<p>Una <b>cadena de Markov</b> es un sistema que salta entre <b>estados</b> con probabilidades fijas, y el próximo estado depende <b>solo del actual</b> (no de cómo llegó): <b>propiedad de Markov</b> o "falta de memoria".</p>
<p>Se describe con una <b>matriz de transición</b> P: P[i][j] = probabilidad de pasar de i a j. <b>Cada fila suma 1.</b></p>
<p>Ejemplo del clima: si hoy hay sol, mañana hay sol con 0,8 y lluvia con 0,2; si hoy llueve, mañana sol con 0,4 y lluvia con 0,6.</p>
<ul>
<li>Probabilidad de dos pasos: se suman los caminos. P(sol → ? → lluvia) = 0,8·0,2 + 0,2·0,6 = 0,28.</li>
<li><b>Distribución estacionaria</b> π: la proporción de tiempo a largo plazo en cada estado; cumple π = π·P. En el ejemplo: π(sol) = 2/3, π(lluvia) = 1/3.</li>
<li>Usos: PageRank (navegar al azar por la web), texto predictivo, colas, genética y los <b>procesos de decisión de Markov</b> del aprendizaje por refuerzo.</li>
</ul>`,
      exercises: [
        { id: 'matcomp-4-01', type: 'steps', q: 'Clima: sol→sol 0,8 · sol→lluvia 0,2 · lluvia→sol 0,4 · lluvia→lluvia 0,6. Hoy hay sol.',
          steps: [
            { q: 'Probabilidad de lluvia mañana', a: 0.2, tol: 0.001, explain: 'Directo de la tabla.' },
            { q: 'Probabilidad de sol mañana y sol pasado mañana', a: 0.64, tol: 0.001, explain: '0,8 · 0,8.' },
            { q: 'Probabilidad de lluvia pasado mañana (por cualquier camino)', a: 0.28, tol: 0.001, explain: 'sol→sol→lluvia 0,8·0,2 = 0,16 + sol→lluvia→lluvia 0,2·0,6 = 0,12.' }
          ],
          explain: 'Eso es el elemento (sol, lluvia) de P² = P·P.' },
        { id: 'matcomp-4-02', type: 'steps', q: 'Con la misma cadena, la distribución estacionaria cumple π(sol) = 0,8·π(sol) + 0,4·π(lluvia) y π(sol) + π(lluvia) = 1.',
          steps: [
            { q: 'De la primera: 0,2·π(sol) = 0,4·π(lluvia). ¿Cuántas veces más grande es π(sol) que π(lluvia)?', a: 2, tol: 0.001, explain: '0,4 / 0,2.' },
            { q: 'π(sol) (fracción decimal)', a: 0.6667, tol: 0.002, explain: '2x + x = 1 → x = 1/3 → π(sol) = 2/3.' }
          ],
          explain: 'A largo plazo, 2 de cada 3 días hay sol, sin importar cómo arrancó.' },
        { id: 'matcomp-4-03', type: 'mc', q: '¿Cuál es una matriz de transición válida?',
          options: [
            { t: '[[0,5, 0,5], [0,1, 0,9]]', ok: true, why: 'Cada fila suma 1 y no hay negativos.' },
            { t: '[[0,5, 0,6], [0,3, 0,7]]', ok: false, why: 'La primera fila suma 1,1.' },
            { t: '[[1,2, −0,2], [0, 1]]', ok: false, why: 'No puede haber probabilidades negativas ni mayores a 1.' },
            { t: '[[0,5, 0,5], [0,5, 0,4]]', ok: false, why: 'La segunda fila suma 0,9.' }
          ],
          explain: 'Desde cada estado, el sistema tiene que ir a algún lado: la fila suma 1.' },
        { id: 'matcomp-4-04', type: 'tf', q: 'Marcá V o F.',
          statements: [
            { t: 'En una cadena de Markov, el próximo estado depende de toda la historia.', ok: false, why: 'Solo del estado actual.' },
            { t: 'PageRank modela a alguien que hace clic al azar entre páginas.', ok: true, why: 'El ranking es la distribución estacionaria.' },
            { t: 'La distribución estacionaria es un autovector de la matriz de transición (por la izquierda) con autovalor 1.', ok: true, why: 'π·P = 1·π.' },
            { t: 'El aprendizaje por refuerzo usa procesos de decisión de Markov.', ok: true, why: 'Estados, acciones, probabilidades y recompensas.' }
          ],
          explain: 'Markov une probabilidad y álgebra lineal.' },
        { id: 'matcomp-4-05', type: 'classify', q: '¿Se puede modelar razonablemente como cadena de Markov (el futuro depende solo del estado actual)?',
          cats: ['Sí, razonable', 'No, necesita memoria'],
          items: [
            { t: 'Juego de la oca: la casilla siguiente depende de la casilla actual y del dado', c: 0, why: 'El pasado no importa.' },
            { t: 'Estado de un semáforo que cambia por tiempo', c: 0, why: 'Depende del estado actual.' },
            { t: 'Una partida de truco donde importan las cartas que ya salieron', c: 1, why: 'Lo que salió cambia las probabilidades: el estado "actual" debería incluir toda esa historia.' },
            { t: 'Cliente que pasa entre "activo", "dormido" y "dado de baja" mes a mes', c: 0, why: 'Modelo clásico de churn.' }
          ],
          explain: 'Truco: si metés en el estado todo lo que importa, casi cualquier cosa se vuelve Markov (pero con muchísimos estados).' }
      ]
    },
    {
      id: 'matcomp-5', title: 'Autómatas, máquinas de Turing y P vs NP', level: 3, req: [],
      lesson: `
<p>¿Qué puede calcular una computadora y qué tan rápido?</p>
<ul>
<li><b>Autómata finito</b>: estados + transiciones según el símbolo leído, sin memoria extra. Reconoce los <b>lenguajes regulares</b> (lo mismo que las expresiones regulares). No puede contar paréntesis balanceados sin límite.</li>
<li><b>Autómata de pila</b>: agrega una pila; reconoce lenguajes como los paréntesis balanceados (la sintaxis de los lenguajes de programación).</li>
<li><b>Máquina de Turing</b> (1936): una cinta infinita, un cabezal que lee/escribe y una tabla de reglas. Según la <b>tesis de Church-Turing</b>, puede calcular todo lo calculable: cualquier computadora real es equivalente.</li>
<li><b>Problema de la parada</b>: no existe un programa que decida, para <b>cualquier</b> programa y entrada, si termina o se cuelga. Es <b>indecidible</b>.</li>
</ul>
<p><b>Complejidad</b>:</p>
<ul>
<li><b>P</b>: problemas que se <b>resuelven</b> en tiempo polinomial (ordenar, camino mínimo).</li>
<li><b>NP</b>: problemas cuya solución se <b>verifica</b> en tiempo polinomial (sudoku: chequear un sudoku lleno es fácil).</li>
<li><b>NP-completos</b>: los más difíciles de NP (SAT, viajante en versión de decisión, coloreo de grafos). Si uno se resolviera rápido, todos lo harían.</li>
<li><b>¿P = NP?</b> Nadie lo sabe; es uno de los Problemas del Milenio (premio de un millón de dólares). Casi todos creen que no.</li>
</ul>`,
      exercises: [
        { id: 'matcomp-5-01', type: 'classify', q: '¿Qué modelo alcanza para reconocerlo?',
          cats: ['Autómata finito (regex)', 'Autómata de pila', 'Hace falta algo más potente'],
          items: [
            { t: 'Números binarios que terminan en 0', c: 0, why: 'Un estado que recuerda el último bit.' },
            { t: 'Un mail con formato usuario@dominio', c: 0, why: 'Lo resuelve una expresión regular.' },
            { t: 'Paréntesis bien balanceados, de cualquier profundidad', c: 1, why: 'Hay que contar sin límite: pila.' },
            { t: 'Cadenas aⁿbⁿcⁿ (misma cantidad de a, b y c)', c: 2, why: 'Una pila no alcanza para comparar tres cantidades; sí una máquina de Turing.' }
          ],
          explain: 'Jerarquía: finito ⊂ pila ⊂ Turing.' },
        { id: 'matcomp-5-02', type: 'tf', q: 'Marcá V o F.',
          statements: [
            { t: 'Existe un programa que detecta si cualquier otro programa se va a colgar.', ok: false, why: 'El problema de la parada es indecidible (Turing, 1936).' },
            { t: 'Todo problema de P también está en NP.', ok: true, why: 'Si lo resolvés rápido, también lo verificás rápido.' },
            { t: 'Ya se demostró que P ≠ NP.', ok: false, why: 'Sigue abierto.' },
            { t: 'Verificar un sudoku completo es fácil aunque resolverlo pueda ser difícil.', ok: true, why: 'Es la idea de NP.' },
            { t: 'Una máquina de Turing tiene memoria ilimitada (la cinta).', ok: true, why: 'Por eso es un modelo teórico.' }
          ],
          explain: 'Computabilidad = qué se puede; complejidad = cuánto cuesta.' },
        { id: 'matcomp-5-03', type: 'classify', q: '¿En P (se conoce algoritmo polinomial) o NP-completo?',
          cats: ['P', 'NP-completo'],
          items: [
            { t: 'Ordenar una lista', c: 0, why: 'O(n log n).' },
            { t: 'Camino mínimo en un grafo con pesos positivos', c: 0, why: 'Dijkstra.' },
            { t: 'SAT: ¿hay valores que hagan verdadera esta fórmula lógica?', c: 1, why: 'El primer NP-completo (Cook, 1971).' },
            { t: '¿Se puede colorear este mapa con 3 colores sin vecinos iguales?', c: 1, why: '3-coloreo es NP-completo.' },
            { t: 'Buscar un elemento en una lista ordenada', c: 0, why: 'Búsqueda binaria, O(log n).' }
          ],
          explain: 'Para los NP-completos se usan heurísticas o aproximaciones.' },
        { id: 'matcomp-5-04', type: 'mc', q: '¿Qué afirma la tesis de Church-Turing?',
          options: [
            { t: 'Todo lo que se puede calcular con un procedimiento mecánico lo calcula una máquina de Turing', ok: true, why: 'Por eso los lenguajes "Turing-completos" son equivalentes en poder.' },
            { t: 'Que P = NP', ok: false, why: 'Es otra pregunta, abierta.' },
            { t: 'Que las computadoras cuánticas calculan cosas indecidibles', ok: false, why: 'Pueden ser más rápidas en algunos problemas, pero no resuelven lo indecidible.' },
            { t: 'Que una IA puede pasar por humana', ok: false, why: 'Eso es el test de Turing, otra cosa.' }
          ],
          explain: 'Python, Java, Excel con fórmulas recursivas y hasta Minecraft con redstone son Turing-completos.' },
        { id: 'matcomp-5-05', type: 'order', q: 'Ordená de menor a mayor poder de cómputo.',
          lines: ['Autómata finito', 'Autómata de pila', 'Máquina de Turing'],
          explain: 'Cada uno agrega memoria: nada → pila → cinta infinita.' }
      ]
    }
  ],
  exam: { title: 'Simulacro de matemática para computación', minutes: 20, pick: 10, types: ['mc', 'tf', 'steps', 'classify'], note: 'Bases numéricas, mod, entropía, Markov y complejidad.' }
});

/* ================================================================ VIDEOJUEGOS */
UTN.addSubject({
  id: 'juegos',
  name: 'Matemática y física de videojuegos',
  short: 'Física de juegos',
  color: 'p2',
  blurb: 'Lo que pasa adentro de Unity o Godot: vectores de movimiento, rotaciones 3D con cuaterniones, integración numérica y colisiones.',
  stages: [
    {
      id: 'juegos-1', title: 'Movimiento con vectores y delta time', level: 1, req: [],
      lesson: `
<p>Un juego corre en un <b>bucle</b>: leer entrada → actualizar → dibujar, unas 60 veces por segundo. Cada vuelta dura <b>Δt</b> (delta time): 1/60 ≈ 0,0167 s.</p>
<ul>
<li>Posición, velocidad y aceleración son <b>vectores</b>. En cada cuadro: <code>velocidad += aceleracion * dt</code> y <code>posicion += velocidad * dt</code>.</li>
<li>Multiplicar por <b>dt</b> hace que el juego vaya igual a 30 o a 144 FPS. Si te olvidás, en una PC más rápida todo se mueve más rápido.</li>
<li><b>Normalizar</b> un vector (dividirlo por su largo) da una dirección de largo 1. Si sumás arriba + derecha sin normalizar, en diagonal vas √2 ≈ 1,41 veces más rápido.</li>
<li>Distancia entre dos puntos = largo de la resta. Para comparar distancias conviene usar la distancia <b>al cuadrado</b> (te ahorrás la raíz).</li>
<li>Producto escalar para saber si un enemigo está <b>adelante</b> (positivo) o <b>atrás</b> (negativo) respecto de hacia dónde mirás.</li>
</ul>
<p>En Unity: <code>transform.position += dir.normalized * velocidad * Time.deltaTime;</code></p>`,
      exercises: [
        { id: 'juegos-1-01', type: 'steps',
          gen: (R) => {
            const v = R.pick([3, 4, 5, 6, 8, 10]), fps = R.pick([30, 60, 120]);
            return {
              q: `Un personaje se mueve a <b>${v} unidades/s</b> y el juego corre a <b>${fps} FPS</b>.`,
              steps: [
                { q: '¿Cuánto avanza en un cuadro? (3 decimales)', a: Math.round((v / fps) * 1000) / 1000, tol: 0.0011, explain: `${v} · (1/${fps}).` },
                { q: '¿Cuánto avanza en 2 segundos?', a: 2 * v, tol: 0, explain: `Con delta time no importan los FPS: ${v} · 2.` }
              ]
            };
          },
          explain: 'Más FPS = pasos más chicos pero más pasos: la distancia por segundo es la misma.' },
        { id: 'juegos-1-02', type: 'mc', q: 'Un jugador aprieta W y D a la vez y la dirección queda (1, 1) sin normalizar. ¿Qué pasa?',
          options: [
            { t: 'Va √2 ≈ 1,41 veces más rápido en diagonal', ok: true, why: '|(1, 1)| = √2.' },
            { t: 'Va igual de rápido', ok: false, why: 'Solo si normalizás.' },
            { t: 'Va más lento', ok: false, why: 'El vector es más largo, no más corto.' },
            { t: 'No se mueve', ok: false, why: 'Se mueve en diagonal.' }
          ],
          explain: 'Bug clásico de los juegos viejos; se arregla con <code>dir.normalized</code>.' },
        { id: 'juegos-1-03', type: 'steps', q: 'El jugador mira hacia f = (0, 1). Un enemigo está en la dirección e = (−0,6, −0,8).',
          steps: [
            { q: 'f · e', a: -0.8, tol: 0.001, explain: '0·(−0,6) + 1·(−0,8).' },
            { q: '¿El enemigo está adelante o atrás?', choices: ['Adelante', 'Atrás'], a: 1, explain: 'Producto escalar negativo → más de 90° entre las direcciones.' }
          ],
          explain: 'Así se programan los conos de visión de los enemigos.' },
        { id: 'juegos-1-04', type: 'tf', q: 'Marcá V o F.',
          statements: [
            { t: 'Sin multiplicar por deltaTime, el juego se mueve más rápido en una PC con más FPS.', ok: true, why: 'Suma lo mismo por cuadro, y hay más cuadros por segundo.' },
            { t: 'Para saber qué enemigo está más cerca alcanza con comparar las distancias al cuadrado.', ok: true, why: 'Si a &lt; b (positivos), a² &lt; b². Te ahorrás la raíz.' },
            { t: 'Un vector normalizado tiene largo 0.', ok: false, why: 'Tiene largo 1.' },
            { t: 'La gravedad cambia la velocidad, y la velocidad cambia la posición.', ok: true, why: 'Aceleración → velocidad → posición.' }
          ],
          explain: 'Es la misma cinemática de física, pero de a pasitos.' },
        { id: 'juegos-1-05', type: 'order', lang: 'plain', q: 'Ordená un cuadro del bucle de juego.',
          lines: ['leer la entrada del jugador', 'velocidad += aceleracion * dt', 'posicion += velocidad * dt', 'resolver colisiones', 'dibujar la escena'],
          explain: 'Entrada → física → colisiones → render. En Unity la física va en FixedUpdate con un dt fijo.' }
      ]
    },
    {
      id: 'juegos-2', title: 'Rotaciones 3D: ángulos de Euler y cuaterniones', level: 3, req: ['juegos-1'],
      lesson: `
<p>Una rotación 3D se puede guardar de tres formas:</p>
<ul>
<li><b>Ángulos de Euler</b> (cabeceo, guiñada, alabeo; o x, y, z): intuitivos, pero sufren <b>gimbal lock</b>: en ciertas posiciones dos ejes quedan alineados y perdés un grado de libertad. Además interpolar entre dos rotaciones queda feo.</li>
<li><b>Matriz 3×3</b>: no tiene gimbal lock, pero son 9 números y con errores de redondeo deja de ser una rotación pura.</li>
<li><b>Cuaternión</b> q = (w, x, y, z), con 4 números. Para rotar un ángulo θ alrededor de un eje unitario u: <b>q = (cos(θ/2), sin(θ/2)·u)</b>. Así lo guardan Unity (<code>Quaternion</code>) y Godot.</li>
</ul>
<p>Propiedades de los cuaterniones de rotación:</p>
<ul>
<li>Tienen <b>largo 1</b> (unitarios). La identidad (sin rotar) es (1, 0, 0, 0).</li>
<li><b>Componer</b> rotaciones = multiplicar cuaterniones; el orden importa (no es conmutativo).</li>
<li><b>Slerp</b> interpola suave y a velocidad constante entre dos orientaciones: ideal para cámaras y animaciones.</li>
<li>q y −q representan la <b>misma</b> rotación.</li>
</ul>`,
      exercises: [
        { id: 'juegos-2-01', type: 'steps', q: 'Cuaternión de una rotación de <b>90°</b> alrededor del eje Y, u = (0, 1, 0). Usá q = (cos(θ/2), sin(θ/2)·u). (cos 45° = sin 45° ≈ 0,7071)',
          steps: [
            { q: 'w', a: 0.7071, tol: 0.001, explain: 'cos(45°).' },
            { q: 'x', a: 0, tol: 0.001, explain: 'sin(45°)·0.' },
            { q: 'y', a: 0.7071, tol: 0.001, explain: 'sin(45°)·1.' },
            { q: 'z', a: 0, tol: 0.001, explain: 'sin(45°)·0.' }
          ],
          explain: 'Ojo con el θ/2: el error más común es usar 90° directo.' },
        { id: 'juegos-2-02', type: 'mc', q: '¿Qué es el gimbal lock?',
          options: [
            { t: 'Con ángulos de Euler, dos ejes de giro quedan alineados y se pierde un grado de libertad', ok: true, why: 'Pasa, por ejemplo, con el cabeceo en ±90°.' },
            { t: 'Un error de los cuaterniones cuando no están normalizados', ok: false, why: 'Los cuaterniones justamente lo evitan.' },
            { t: 'Que la cámara atraviese paredes', ok: false, why: 'Eso es un problema de colisiones.' },
            { t: 'Un límite de FPS', ok: false, why: 'No tiene que ver con rendimiento.' }
          ],
          explain: 'Le pasó al Apollo 11: su plataforma inercial tenía que evitar esa orientación.' },
        { id: 'juegos-2-03', type: 'tf', q: 'Marcá V o F.',
          statements: [
            { t: 'Un cuaternión de rotación tiene largo 1.', ok: true, why: 'w² + x² + y² + z² = 1.' },
            { t: 'q₁·q₂ = q₂·q₁ siempre.', ok: false, why: 'Como las rotaciones 3D, no conmutan.' },
            { t: '(1, 0, 0, 0) representa "sin rotación".', ok: true, why: 'cos 0 = 1 y sin 0 = 0.' },
            { t: 'q y −q son rotaciones distintas.', ok: false, why: 'Representan la misma orientación.' },
            { t: 'Slerp sirve para pasar suavemente de una orientación a otra.', ok: true, why: 'Interpolación esférica a velocidad angular constante.' }
          ],
          explain: 'En Unity: <code>Quaternion.Slerp(a, b, t)</code> y <code>Quaternion.Euler(x, y, z)</code> para crear desde ángulos.' },
        { id: 'juegos-2-04', type: 'match', q: 'Uní cada forma de guardar rotaciones con su característica.',
          pairs: [
            { l: 'Ángulos de Euler', r: 'Fáciles de leer para humanos, sufren gimbal lock' },
            { l: 'Matriz de rotación 3×3', r: '9 números; se usa para transformar vértices' },
            { l: 'Cuaternión', r: '4 números; interpola suave y no tiene gimbal lock' }
          ],
          explain: 'Los motores muestran Euler en el inspector pero guardan cuaterniones por dentro.' },
        { id: 'juegos-2-05', type: 'steps', q: 'Rotación de <b>180°</b> alrededor del eje Z, u = (0, 0, 1).',
          steps: [
            { q: 'w = cos(90°)', a: 0, tol: 0.001, explain: '' },
            { q: 'z = sin(90°)·1', a: 1, tol: 0.001, explain: '' }
          ],
          explain: 'q = (0, 0, 0, 1). Largo 1 ✔.' }
      ]
    },
    {
      id: 'juegos-3', title: 'Integración numérica, resortes y colisiones', level: 3, req: ['juegos-1'],
      lesson: `
<p>La física es una <b>ecuación diferencial</b> (la aceleración dice cómo cambia la velocidad, la velocidad cómo cambia la posición). El juego la resuelve <b>de a pasos</b> de tamaño Δt: eso es <b>integración numérica</b>.</p>
<ul>
<li><b>Euler explícito</b>: x += v·dt; v += a·dt (con la velocidad vieja). Simple, pero <b>gana energía</b>: un resorte o una órbita se van "abriendo" hasta explotar.</li>
<li><b>Euler semi-implícito</b> (simpléctico): primero v += a·dt y después x += v·dt con la v <b>nueva</b>. Mismo costo y mucho más estable: lo usan casi todos los motores.</li>
<li><b>Verlet</b>: x_nuevo = 2x − x_anterior + a·dt². No guarda la velocidad; estable y muy usado en sogas, telas y ragdolls.</li>
<li><b>Runge-Kutta 4 (RK4)</b>: evalúa la aceleración 4 veces por paso; mucho más preciso, más caro.</li>
<li>Un Δt <b>fijo</b> (FixedUpdate) hace la simulación estable y repetible.</li>
</ul>
<p><b>Resorte</b> (ley de Hooke): F = −k·(estiramiento) − c·v (k = rigidez, c = amortiguación). <b>Colisiones</b>: primero una prueba barata con cajas o esferas envolventes; dos esferas chocan si la distancia entre centros ≤ suma de radios. Si un objeto va muy rápido puede "atravesar" una pared delgada entre dos cuadros (<b>tunneling</b>); se evita con detección continua (CCD).</p>`,
      exercises: [
        { id: 'juegos-3-01', type: 'steps', q: 'Una pelota en y = 10 m con v = 0 cae con a = −10 m/s². Hacé <b>un paso</b> de dt = 0,1 s con <b>Euler semi-implícito</b> (primero v, después y con la v nueva).',
          steps: [
            { q: 'v nueva', a: -1, tol: 0.001, explain: '0 + (−10)·0,1.' },
            { q: 'y nueva', a: 9.9, tol: 0.001, explain: '10 + (−1)·0,1.' }
          ],
          explain: 'Con Euler explícito (usando la v vieja = 0) la pelota no se habría movido en el primer paso.' },
        { id: 'juegos-3-02', type: 'steps',
          gen: (R) => {
            const r1 = R.int(1, 4), r2 = R.int(1, 4), dx = R.int(-6, 6), dy = R.int(-6, 6);
            const d2 = dx * dx + dy * dy, s = r1 + r2;
            return {
              q: `Esfera A en (0, 0) con radio ${r1}; esfera B en (${dx}, ${dy}) con radio ${r2}.`,
              steps: [
                { q: 'Distancia al cuadrado entre centros', a: d2, tol: 0, explain: `${dx}² + ${dy}².` },
                { q: '(Suma de radios)²', a: s * s, tol: 0, explain: `(${r1} + ${r2})².` },
                { q: '¿Chocan?', choices: ['Sí', 'No'], a: d2 <= s * s ? 0 : 1, explain: d2 <= s * s ? 'La distancia es menor o igual a la suma de radios.' : 'Están más lejos que la suma de radios.' }
              ]
            };
          },
          explain: 'Comparar cuadrados evita la raíz: es el test de colisión más barato.' },
        { id: 'juegos-3-03', type: 'classify', q: '¿Qué integrador describe cada frase?',
          cats: ['Euler explícito', 'Euler semi-implícito', 'Verlet', 'RK4'],
          items: [
            { t: 'Actualiza la posición con la velocidad vieja; los resortes terminan explotando', c: 0, why: 'Gana energía en cada paso.' },
            { t: 'Primero la velocidad y después la posición con la velocidad nueva', c: 1, why: 'Por eso es estable al mismo costo.' },
            { t: 'Usa la posición actual y la anterior, sin guardar velocidad', c: 2, why: 'x_nuevo = 2x − x_ant + a·dt².' },
            { t: 'Cuatro evaluaciones por paso, muy preciso', c: 3, why: 'Runge-Kutta de orden 4.' },
            { t: 'Ideal para sogas y telas hechas de partículas', c: 2, why: 'Verlet + restricciones de distancia.' }
          ],
          explain: 'En juegos se prioriza estabilidad y velocidad; en simulación científica, precisión.' },
        { id: 'juegos-3-04', type: 'steps', q: 'Un resorte de rigidez k = 50 N/m está estirado 0,2 m y su punta se mueve a 1 m/s alejándose. La amortiguación es c = 4 N·s/m. F = −k·x − c·v.',
          steps: [
            { q: 'Fuerza del resorte (−k·x)', a: -10, tol: 0.001, explain: '−50·0,2.' },
            { q: 'Fuerza de amortiguación (−c·v)', a: -4, tol: 0.001, explain: '−4·1.' },
            { q: 'Fuerza total', a: -14, tol: 0.001, explain: 'Ambas tiran de vuelta hacia el reposo.' }
          ],
          explain: 'Sin amortiguación el resorte oscila para siempre; con c > 0 se calma.' },
        { id: 'juegos-3-05', type: 'tf', q: 'Marcá V o F.',
          statements: [
            { t: 'Una bala muy rápida puede atravesar una pared fina sin detectarse entre dos cuadros.', ok: true, why: 'Tunneling: en un cuadro está antes y en el siguiente después.' },
            { t: 'Usar un dt fijo para la física hace la simulación más estable y repetible.', ok: true, why: 'Por eso existe FixedUpdate.' },
            { t: 'Con un dt más grande, Euler explícito se vuelve más preciso.', ok: false, why: 'Al revés: más error por paso.' },
            { t: 'Antes de chequear la malla exacta se hace una prueba barata con cajas o esferas envolventes.', ok: true, why: 'Fase "broad" y fase "narrow".' }
          ],
          explain: 'Muchos bugs de física son en realidad problemas de integración o de dt.' }
      ]
    }
  ]
});
