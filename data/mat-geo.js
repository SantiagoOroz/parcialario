/* Geometría y Trigonometría */
UTN.addSubject({
  id: 'mat-geo',
  name: 'Geometría y Trigonometría',
  short: 'Geometría y Trig.',
  color: 'mat',
  blurb: 'Del triángulo rectángulo al círculo unitario y los vectores en 2D y 3D.',
  stages: [
{
    id: 'mat-3', title: 'Trigonometría del triángulo rectángulo', level: 2,
    lesson: `
<p>En un triángulo rectángulo, respecto de uno de sus ángulos agudos α, llamamos <b>cateto opuesto</b> al que queda enfrente de α y <b>cateto adyacente</b> al que forma α junto con la hipotenusa.</p>
<ul>
<li><b>Seno</b>: sen(α) = opuesto / hipotenusa</li>
<li><b>Coseno</b>: cos(α) = adyacente / hipotenusa</li>
<li><b>Tangente</b>: tan(α) = opuesto / adyacente</li>
</ul>
<h3>Grados y radianes</h3>
<p>Un ángulo también se mide en radianes, con la equivalencia <b>180° = π rad</b>. Para pasar de grados a radianes multiplicás por π y dividís por 180: 60° = 60 · π / 180 = π / 3 rad. Las calculadoras y los lenguajes de programación, como <code>Math.sin</code>, trabajan en radianes.</p>
<h3>Valores que conviene memorizar</h3>
<table>
<tr><th>Ángulo</th><th>30°</th><th>45°</th><th>60°</th></tr>
<tr><td>seno</td><td>1/2</td><td>√2 / 2</td><td>√3 / 2</td></tr>
<tr><td>coseno</td><td>√3 / 2</td><td>√2 / 2</td><td>1/2</td></tr>
</table>
<p>Vale siempre la identidad <b>sen²(α) + cos²(α) = 1</b>, útil para verificar resultados. Y en el círculo unitario (radio 1), el coseno es la coordenada x y el seno la coordenada y de cada punto.</p>`,
    exercises: [
      { id: 'mat-3-01', type: 'mc', q: `¿Cuánto vale <b>sen(30°)</b>?`,
        options: [
          { t: '1/2', ok: true, why: 'Es uno de los valores notables: sen(30°) = 0,5.' },
          { t: '√3 / 2', ok: false, why: 'Ese es el seno de 60°, no de 30°.' },
          { t: '1', ok: false, why: 'El seno vale 1 recién a 90°.' },
          { t: '√2 / 2', ok: false, why: 'Ese es el seno de 45°.' }],
        hints: ['Pensá en el triángulo de 30°, 60° y 90°.', 'En el valor notable, el cateto opuesto a 30° es la mitad de la hipotenusa.'],
        explain: `sen(30°) = 1/2. Y sen(60°) = √3/2, cos(30°) = √3/2: los valores se intercambian entre seno y coseno al complementar el ángulo.` },

      { id: 'mat-3-02', type: 'tf', q: `Marcá V o F según corresponda.`,
        statements: [
          { t: 'cos(0°) = 1.', ok: true, why: 'En el círculo unitario, el punto de ángulo 0 es (1, 0).' },
          { t: 'sen(90°) = 0.', ok: false, why: 'sen(90°) = 1: en el círculo unitario ese punto es (0, 1).' },
          { t: 'π/3 radianes equivale a 60°.', ok: true, why: '180° = π rad, así que π/3 = 60°.' },
          { t: 'sen²(α) + cos²(α) = 1 vale para cualquier ángulo α.', ok: true, why: 'Es la identidad fundamental, válida para todo ángulo.' },
          { t: 'En un triángulo rectángulo, tan(α) = cateto adyacente / cateto opuesto.', ok: false, why: 'Es al revés: tan(α) = opuesto / adyacente.' }],
        explain: `Conviene recordar la forma del círculo unitario: el coseno es x, el seno es y, y la tangente es opuesto sobre adyacente.` },

      { id: 'mat-3-03', type: 'steps', q: `<p>Ejercicio con datos nuevos cada vez: resolver un triángulo rectángulo a partir de la hipotenusa y un ángulo.</p>`,
        gen: R => {
          const H = R.pick([10, 12, 15, 20, 24, 30]);
          const al = R.pick([30, 40, 50, 60]);
          const rad = al * Math.PI / 180;
          const op = Math.round(H * Math.sin(rad) * 100) / 100;
          const ad = Math.round(H * Math.cos(rad) * 100) / 100;
          const area = Math.round(H * H * Math.sin(2 * rad) / 4 * 10) / 10;
          return {
            q: `<p>En un triángulo rectángulo, la hipotenusa mide <b>${H} cm</b> y uno de los ángulos agudos mide <b>${al}°</b>.</p>`,
            steps: [
              { q: '¿Cuánto mide el cateto opuesto a ese ángulo? (2 decimales)', a: op, tol: 0.05, unit: 'cm', hint: 'opuesto = hipotenusa · sen(ángulo).', explain: `${H} · sen(${al}°) = ${op} cm.` },
              { q: '¿Cuánto mide el cateto adyacente? (2 decimales)', a: ad, tol: 0.05, unit: 'cm', hint: 'adyacente = hipotenusa · cos(ángulo).', explain: `${H} · cos(${al}°) = ${ad} cm.` },
              { q: '¿Cuál es el área del triángulo? (1 decimal)', a: area, tol: 0.15, unit: 'cm²', hint: 'Área = cateto · cateto / 2.', explain: `Área = ${op} · ${ad} / 2 ≈ ${area} cm². Es la misma área que H² · sen(2α) / 4.` }
            ],
            explain: `Para un ángulo α, opuesto = H · sen(α) y adyacente = H · cos(α). Si volvés a sumar sus cuadrados, da H² (es Pitágoras).`
          };
        },
        hints: ['El seno relaciona opuesto con hipotenusa.', 'El coseno relaciona adyacente con hipotenusa.'],
        explain: `Con seno y coseno se resuelve cualquier triángulo rectángulo si conocés la hipotenusa y un ángulo agudo. Comprobación: opuesto² + adyacente² = hipotenusa².` },

      { id: 'mat-3-04', type: 'fill', lang: 'js', q: `Completá el código que pasa un ángulo de grados a radianes y calcula su seno. <code>Math.sin</code> recibe radianes.`,
        code: `const rad = grados * Math.PI [[0]] 180;\nconst seno = Math.[[1]](rad);`,
        blanks: [
          { a: ['/'], hint: 'Para pasar a radianes se divide por 180.' },
          { a: ['sin'], hint: 'La función trigonométrica del seno.' }],
        hints: ['180° = π rad.', 'El seno en JavaScript es Math.sin.'],
        explain: `rad = grados · π / 180. Por ejemplo, con grados = 30, Math.sin(π/6) da 0,4999... por el redondeo de punto flotante: en la práctica se compara con una tolerancia.` },

      { id: 'mat-3-05', type: 'match', q: `Uní cada razón trigonométrica con su definición en el triángulo rectángulo.`,
        pairs: [
          { l: 'sen(α)', r: 'cateto opuesto / hipotenusa' },
          { l: 'cos(α)', r: 'cateto adyacente / hipotenusa' },
          { l: 'tan(α)', r: 'cateto opuesto / cateto adyacente' },
          { l: '180°', r: 'π radianes' }],
        hints: ['Pensá en qué lado está enfrente del ángulo.', 'La tangente no usa la hipotenusa.'],
        explain: `Las tres razones usan dos lados del triángulo. El seno y el coseno usan la hipotenusa, y la tangente no.` },

      { id: 'mat-3-06', type: 'order', lang: 'plain', q: `Ordená los pasos para hallar el cateto opuesto cuando se conocen la hipotenusa y un ángulo agudo.`,
        lines: [
          'Identificar el ángulo y el lado que se conoce',
          'Elegir la razón: sen = opuesto / hipotenusa',
          'Despejar: opuesto = hipotenusa · sen(α)',
          'Reemplazar los valores y calcular'],
        distractors: ['Despejar: opuesto = hipotenusa / sen(α)'],
        hints: ['Primero tenés que saber qué lados y ángulo tenés.', 'El despeje multiplica, no divide.'],
        explain: `Primero se identifica el dato, después se elige la razón que relaciona lo que conocés con lo que buscás, se despeja y se reemplaza. Dividir por el seno sería un error de despeje.` }
    ]
  },
  {
    id: 'mat-geo-2',
    title: 'Círculo unitario y radianes',
    level: 2,
    lesson: `
<p>El <b>círculo unitario</b> es una circunferencia de radio 1 centrada en el origen (0, 0). Permite extender las razones trigonométricas a cualquier ángulo, positivo o negativo.</p>
<table>
<tr><th>Ángulo (grados)</th><th>Ángulo (radianes)</th><th>cos(θ) = x</th><th>sen(θ) = y</th></tr>
<tr><td>0°</td><td>0</td><td>1</td><td>0</td></tr>
<tr><td>30°</td><td>π/6</td><td>√3 / 2 ≈ 0,866</td><td>1/2 = 0,5</td></tr>
<tr><td>45°</td><td>π/4</td><td>√2 / 2 ≈ 0,707</td><td>√2 / 2 ≈ 0,707</td></tr>
<tr><td>60°</td><td>π/3</td><td>1/2 = 0,5</td><td>√3 / 2 ≈ 0,866</td></tr>
<tr><td>90°</td><td>π/2</td><td>0</td><td>1</td></tr>
<tr><td>180°</td><td>π</td><td>-1</td><td>0</td></tr>
<tr><td>270°</td><td>3π/2</td><td>0</td><td>-1</td></tr>
<tr><td>360°</td><td>2π</td><td>1</td><td>0</td></tr>
</table>
<p><b>Identidad fundamental:</b> Por Pitágoras en el círculo unitario, para todo ángulo θ se cumple: <b>cos<sup>2</sup>(θ) + sen<sup>2</sup>(θ) = 1</b>.</p>`,
    exercises: [
      { id: 'mat-geo-2-01', type: 'mc', q: '¿A cuántos radianes equivalen <b>180°</b>?',
        options: [
          { t: 'π rad', ok: true, why: 'La media vuelta completa en radianes es π.' },
          { t: '2π rad', ok: false, why: '2π equivale a la vuelta completa (360°).' },
          { t: 'π / 2 rad', ok: false, why: 'π/2 equivale a 90°.' },
          { t: '3π / 2 rad', ok: false, why: '3π/2 equivale a 270°.' }
        ],
        hints: ['360° = 2π rad, por lo tanto 180° = ?'],
        explain: '180° = π radianes. Para convertir: rad = grados × π / 180.'
      },
      { id: 'mat-geo-2-02', type: 'tf', q: 'Marcá V o F sobre el círculo trigonométrico.',
        statements: [
          { t: 'En el círculo unitario, la coordenada x del punto representa el coseno del ángulo.', ok: true, why: 'x = cos(θ) e y = sen(θ).' },
          { t: 'sen(90°) vale 0.', ok: false, why: 'sen(90°) = 1, el punto más alto del círculo unitario (0, 1).' },
          { t: 'Para cualquier ángulo θ, sen<sup>2</sup>(θ) + cos<sup>2</sup>(θ) = 1.', ok: true, why: 'Es la identidad pitagórica fundamental.' },
          { t: 'cos(180°) vale -1.', ok: true, why: 'A 180° el punto está en (-1, 0).' }
        ],
        hints: ['Recordá que el radio siempre vale 1.'],
        explain: 'Círculo unitario: x = cos(θ), y = sen(θ). En 90° el punto es (0, 1), por eso sen(90°)=1 y cos(90°)=0.'
      },
      { id: 'mat-geo-2-03', type: 'fill', lang: 'plain', q: 'Si cos(θ) = 0,6 y θ está en el primer cuadrante, ¿cuánto vale sen(θ)?', code: 'sen(θ) = [[0]]',
        blanks: [{ a: ['0,8', '0.8'], hint: '√(1 - 0,6^2) = √(1 - 0,36) = √0,64 = ?' }],
        hints: ['cos^2 + sen^2 = 1 → sen = √(1 - 0,36).'],
        explain: 'sen(θ) = √(1 - 0,36) = √0,64 = 0,8.'
      }
    ]
  },
  {
    id: 'mat-geo-3',
    title: 'Vectores en 2D y 3D',
    level: 2,
    lesson: `
<p>Un <b>vector</b> tiene magnitud (módulo), dirección y sentido. En 2D se escribe <b>v = (x, y)</b> y en 3D <b>v = (x, y, z)</b>.</p>
<table>
<tr><th>Operación</th><th>Fórmula en 2D</th><th>Significado</th></tr>
<tr><td>Módulo ||v||</td><td>√(x<sup>2</sup> + y<sup>2</sup>)</td><td>Longitud del vector (Pitágoras)</td></tr>
<tr><td>Suma u + v</td><td>(u<sub>x</sub> + v<sub>x</sub>, u<sub>y</sub> + v<sub>y</sub>)</td><td>Desplazamiento combinado (regla del paralelogramo)</td></tr>
<tr><td>Producto escalar u · v</td><td>u<sub>x</sub>v<sub>x</sub> + u<sub>y</sub>v<sub>y</sub> = ||u|| ||v|| cos(θ)</td><td>Proyección; da un <b>escalar</b> (número)</td></tr>
</table>
<p><b>Propiedad crucial del producto escalar:</b> si dos vectores no nulos son <b>perpendiculares</b> (ortogonales), su producto escalar es <b>cero</b> (porque cos(90°) = 0).</p>`,
    exercises: [
      { id: 'mat-geo-3-01', type: 'mc', q: '¿Cuál es el módulo del vector <b>v = (3, 4)</b>?',
        options: [
          { t: '5', ok: true, why: '||v|| = √(3^2 + 4^2) = √(9 + 16) = √25 = 5.' },
          { t: '7', ok: false, why: 'No se suman las componentes directamente.' },
          { t: '25', ok: false, why: 'Te faltó sacar la raíz cuadrada.' },
          { t: '12', ok: false, why: '3 × 4 = 12 no es el módulo.' }
        ],
        hints: ['Aplicá el teorema de Pitágoras: √(x^2 + y^2).'],
        explain: '||(3, 4)|| = √(9 + 16) = √25 = 5.'
      },
      { id: 'mat-geo-3-02', type: 'fill', lang: 'plain', q: 'Calculá el producto escalar entre u = (2, 3) y v = (4, -1).', code: 'u · v = [[0]]',
        blanks: [{ a: ['5'], hint: '(2 × 4) + (3 × -1) = 8 - 3 = ?' }],
        hints: ['Multiplicá componente a componente y sumá: 2*4 + 3*(-1).'],
        explain: 'u · v = 2*4 + 3*(-1) = 8 - 3 = 5.'
      },
      { id: 'mat-geo-3-03', type: 'tf', q: 'Marcá V o F sobre vectores.',
        statements: [
          { t: 'Si el producto escalar de dos vectores no nulos es 0, los vectores son perpendiculares.', ok: true, why: 'u · v = ||u|| ||v|| cos(θ) = 0 implica cos(θ) = 0, es decir θ = 90°.' },
          { t: 'El resultado de un producto escalar es otro vector.', ok: false, why: 'El producto escalar devuelve un escalar (un número real).' },
          { t: 'El vector (1, 0) y el vector (0, 1) son perpendiculares.', ok: true, why: '1*0 + 0*1 = 0, son los versores canónicos i y j.' }
        ],
        hints: ['Por eso se llama producto "escalar": su resultado es un escalar.'],
        explain: 'Producto escalar = número. Si da 0 entre vectores no nulos, el ángulo es 90°.'
      }
    ]
  }
  ],
  exam: {
    title: 'Autoevaluación de Geometría y Trigonometría',
    minutes: 30,
    pick: 10,
    types: ['mc', 'tf', 'fill', 'match', 'steps'],
    note: 'Triángulos, razones trigonométricas, círculo unitario y vectores.'
  }
});
UTN.addGuide('mat-geo', [
{
    id: 'mat-g-3',
    title: 'Trigonometría del triángulo rectángulo',
    html: `
<p>Para un ángulo agudo α de un triángulo rectángulo, las razones básicas son:</p>
<table><thead><tr><th>Razón</th><th>Fórmula</th></tr></thead><tbody>
<tr><td>seno</td><td>opuesto / hipotenusa</td></tr>
<tr><td>coseno</td><td>adyacente / hipotenusa</td></tr>
<tr><td>tangente</td><td>opuesto / adyacente</td></tr>
</tbody></table>
<h3>Resolver un triángulo</h3>
<p>Si conocés la hipotenusa H y un ángulo α, despejá con las razones:</p>
<pre class="code plain">opuesto   = H · sen(α)
adyacente = H · cos(α)
Control:  opuesto² + adyacente² = H²   (Pitágoras)</pre>
<h3>Grados y radianes</h3>
<p>180° = π rad. Para pasar de grados a radianes, multiplicá por π y dividí por 180. Los lenguajes de programación usan radianes en sus funciones trigonométricas.</p>
<div class="warn">Si la calculadora está en modo grados y tu fórmula usa radianes (o al revés), el resultado sale mal aunque la fórmula esté bien.</div>`
  }
]);
