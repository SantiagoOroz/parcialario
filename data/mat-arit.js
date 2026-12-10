/* Aritmética y Álgebra */
UTN.addSubject({
  id: 'mat-arit',
  name: 'Aritmética y Álgebra',
  short: 'Aritmética',
  color: 'mat',
  blurb: 'Porcentajes, fracciones, potencias, ecuaciones y combinatoria: el núcleo operativo de las matemáticas.',
  stages: [
{
    id: 'mat-1', title: 'Porcentajes y aumentos sucesivos', level: 1,
    lesson: `
<p>Un <b>porcentaje</b> es una fracción sobre 100. El <b>p %</b> de una cantidad x se calcula como <b>x · p / 100</b>. Por ejemplo, el 15 % de 240 es 240 · 15 / 100 = 36.</p>
<p>Para <b>aumentar</b> x un p %, lo multiplicás por (1 + p / 100). Para <b>disminuir</b>, lo multiplicás por (1 − p / 100). Así, un aumento del 30 % es multiplicar por 1,30 y un descuento del 30 % es multiplicar por 0,70.</p>
<h3>Aumentos y descuentos sucesivos</h3>
<p>Los porcentajes <b>no se suman</b> cuando se aplican uno después del otro: se multiplican los factores. Un aumento del 10 % seguido de otro del 20 % da 1,10 · 1,20 = 1,32, o sea un 32 % en total, no un 30 %. Y un descuento del 50 % seguido de un aumento del 50 % no deja el precio igual: 0,5 · 1,5 = 0,75, baja un 25 %.</p>
<h3>Variación porcentual</h3>
<p>Para medir cuánto cambió un valor respecto de su valor inicial usás <b>variación % = (nuevo − viejo) / viejo · 100</b>. Si un precio pasa de 80 a 100, la variación es (100 − 80) / 80 · 100 = 25 %. El valor de referencia es siempre el <i>original</i>.</p>
<div class="tip">Truco mental: el 10 % de un número es ese número corrido una coma; el 20 % es el 10 % multiplicado por 2, y el 5 % es la mitad del 10 %.</div>`,
    exercises: [
      { id: 'mat-1-01', type: 'mc', q: `¿Cuánto es el <b>15 %</b> de 240?`,
        options: [
          { t: '36', ok: true, why: '240 · 15 / 100 = 36.' },
          { t: '24', ok: false, why: 'Eso es el 10 % de 240, no el 15 %.' },
          { t: '15', ok: false, why: 'Confundiste el porcentaje con el resultado: el 15 % de 240 no es 15.' },
          { t: '360', ok: false, why: 'Eso sería 240 · 1,5, o sea el 150 %.' }],
        hints: ['Un porcentaje es una fracción sobre 100.', 'Multiplicá 240 por 15 y dividí por 100.'],
        explain: `240 · 15 / 100 = 36. Otra forma: el 10 % es 24 y el 5 % es 12, así que el 15 % es 24 + 12 = 36.` },

      { id: 'mat-1-02', type: 'tf', q: `Marcá V o F según corresponda.`,
        statements: [
          { t: 'Un aumento del 10 % seguido de otro del 20 % equivale a un aumento total del 30 %.', ok: false, why: '1,10 · 1,20 = 1,32: el total es 32 %, no 30 %.' },
          { t: 'Un descuento del 50 % seguido de un aumento del 50 % deja el precio igual que al principio.', ok: false, why: '0,5 · 1,5 = 0,75: el precio baja un 25 %.' },
          { t: 'Calcular el 20 % de x equivale a dividir x entre 5.', ok: true, why: '20 / 100 = 1/5.' },
          { t: 'Si un precio pasa de 200 a 150, la variación porcentual es −25 %.', ok: true, why: '(150 − 200) / 200 · 100 = −25.' }],
        explain: `Los porcentajes sucesivos se multiplican. Y para la variación siempre se divide por el valor original, no por el nuevo.` },

      { id: 'mat-1-03', type: 'steps', q: `<p>Ejercicio con datos nuevos cada vez: aumentos y descuentos sucesivos sobre un mismo precio.</p>`,
        gen: R => {
          const P = R.pick([200, 400, 500, 800, 1200, 2500]);
          const a = R.pick([10, 15, 20, 25, 30]);
          const b = R.pick([5, 10, 20, 25]);
          const s1 = Math.round(P * (1 + a / 100) * 100) / 100;
          const fin = Math.round(s1 * (1 - b / 100) * 100) / 100;
          const varT = Math.round((fin / P - 1) * 1000) / 10;
          return {
            q: `<p>Un artículo cuesta <b>$${P}</b>. Primero sube un <b>${a} %</b> y después le aplican un descuento del <b>${b} %</b> sobre el precio ya aumentado.</p>`,
            steps: [
              { q: '¿Cuánto cuesta después del aumento?', a: s1, tol: 0.01, unit: '$', hint: 'Multiplicá el precio original por (1 + porcentaje / 100).', explain: `$${P} · (1 + ${a}/100) = $${s1}.` },
              { q: '¿Cuánto cuesta al final, después del descuento?', a: fin, tol: 0.01, unit: '$', explain: `$${s1} · (1 − ${b}/100) = $${fin}.` },
              { q: '¿Cuál es la variación porcentual total respecto del precio original? (1 decimal, con signo)', a: varT, tol: 0.1, unit: '%', explain: `(${fin} − ${P}) / ${P} · 100 = ${varT} %. Negativo significa que el precio final quedó por debajo del original.` }
            ],
            explain: `Se aplican los factores en orden: primero × (1 + ${a}/100) y después × (1 − ${b}/100). El total no es ${a} − ${b}.`
          };
        },
        hints: ['Cada paso es una multiplicación por un factor.', 'La variación total se mide contra el precio original, no contra el intermedio.'],
        explain: `Un aumento y un descuento sucesivos se multiplican. La variación total se calcula siempre sobre el valor original.` },

      { id: 'mat-1-04', type: 'fill', lang: 'js', q: `Completá el código que calcula un descuento. <code>porcentaje</code> es un número como 30 para el 30 %.`,
        code: `const descuento = precio [[0]] porcentaje [[1]] 100;`,
        blanks: [
          { a: ['*'], hint: 'Multiplicación.' },
          { a: ['/'], hint: 'División por 100.' }],
        hints: ['El descuento es precio · porcentaje / 100.', 'En JavaScript la multiplicación y la división son los mismos símbolos que en matemática.'],
        explain: `descuento = precio · porcentaje / 100. Con precio = 500 y porcentaje = 20, el descuento es 100.` },

      { id: 'mat-1-05', type: 'match', q: `Uní cada situación con el factor por el que hay que multiplicar el precio original.`,
        pairs: [
          { l: 'Aumento del 30 %', r: '× 1,30' },
          { l: 'Descuento del 30 %', r: '× 0,70' },
          { l: 'Dos aumentos sucesivos del 5 %', r: '× 1,1025' },
          { l: 'Descuento del 100 %', r: '× 0' }],
        hints: ['Un aumento de p % usa 1 + p/100.', 'Dos aumentos sucesivos se multiplican: 1,05 · 1,05.'],
        explain: `1,05 · 1,05 = 1,1025, o sea un 10,25 % acumulado (no 10 %). Un descuento del 100 % deja el precio en cero.` },

      { id: 'mat-1-06', type: 'order', lang: 'js', q: `Ordená las líneas para calcular el precio final de un artículo de $500 con un 20 % de descuento.`,
        lines: [
          'let precio = 500;',
          'let descuento = precio * 20 / 100;',
          'let total = precio - descuento;',
          'console.log(total);'],
        distractors: ['let total = precio + descuento;'],
        hints: ['Primero tenés que tener el precio, después calcular el descuento.', 'El precio final es el precio menos el descuento, no más.'],
        explain: `Precio = 500, descuento = 100, total = 400. Sumar el descuento daría 600, que es un error de signo.` }
    ]
  },
  {
    id: 'mat-arit-2',
    title: 'Fracciones, potencias y raíces',
    level: 1,
    lesson: `
<p>El manejo fluido de <b>fracciones</b> y <b>potencias</b> es la base para no trabarse en álgebra ni en física.</p>
<table>
<tr><th>Operación</th><th>Regla</th><th>Ejemplo</th></tr>
<tr><td>Suma / Resta</td><td>Denominador común (mcm)</td><td>1/2 + 1/3 = (3+2)/6 = 5/6</td></tr>
<tr><td>Multiplicación</td><td>Numerador × numerador, denominador × denominador</td><td>(2/3) × (4/5) = 8/15</td></tr>
<tr><td>División</td><td>Multiplicar por la fracción inversa</td><td>(2/3) ÷ (4/5) = (2/3) × (5/4) = 10/12 = 5/6</td></tr>
<tr><td>Potencia negativa</td><td>Invertir la base: a<sup>-n</sup> = 1 / a<sup>n</sup></td><td>2<sup>-3</sup> = 1/8</td></tr>
<tr><td>Exponente fraccionario</td><td>Equivale a una raíz: a<sup>m/n</sup> = <sup>n</sup>√(a<sup>m</sup>)</td><td>8<sup>2/3</sup> = (<sup>3</sup>√8)<sup>2</sup> = 2<sup>2</sup> = 4</td></tr>
</table>
<p><b>Cuidado:</b> la potencia NO es distributiva respecto de la suma: (a + b)<sup>2</sup> ≠ a<sup>2</sup> + b<sup>2</sup>.</p>`,
    exercises: [
      { id: 'mat-arit-2-01', type: 'mc', q: '¿Cuánto vale <b>(2/3) + (1/4)</b>?',
        options: [
          { t: '11/12', ok: true, why: 'Denominador común 12: 8/12 + 3/12 = 11/12.' },
          { t: '3/7', ok: false, why: 'No se suman numeradores y denominadores derecho.' },
          { t: '3/12', ok: false, why: 'Eso sería restar o multiplicar mal.' },
          { t: '8/12', ok: false, why: 'Falta sumar el término correspondiente a 1/4.' }
        ],
        hints: ['El mínimo común múltiplo entre 3 y 4 es 12.'],
        explain: '2/3 = 8/12 y 1/4 = 3/12. 8/12 + 3/12 = 11/12.'
      },
      { id: 'mat-arit-2-02', type: 'tf', q: 'Marcá V o F según las propiedades de potencias.',
        statements: [
          { t: '2<sup>-3</sup> es igual a -8.', ok: false, why: 'El signo negativo en el exponente invierte la base: 1/(2^3) = 1/8, no da un resultado negativo.' },
          { t: 'a<sup>m</sup> × a<sup>n</sup> = a<sup>m+n</sup> para cualquier base positiva.', ok: true, why: 'Producto de potencias de igual base suma exponentes.' },
          { t: '(a + b)<sup>2</sup> = a<sup>2</sup> + b<sup>2</sup>.', ok: false, why: 'Falta el doble producto: (a+b)^2 = a^2 + 2ab + b^2.' },
          { t: '16<sup>1/2</sup> es igual a 4.', ok: true, why: 'Exponente 1/2 es la raíz cuadrada de 16, que es 4.' }
        ],
        hints: ['Un exponente negativo no hace negativo al número, lo invierte.'],
        explain: 'Reglas clave: a^-n = 1/a^n, a^(1/2) = √a, y (a+b)^2 = a^2 + 2ab + b^2.'
      },
      { id: 'mat-arit-2-03', type: 'match', q: 'Uní cada expresión con su resultado simplificado.',
        pairs: [
          { l: '4<sup>-1</sup>', r: '1/4 (0,25)' },
          { l: '27<sup>1/3</sup>', r: '3' },
          { l: '(2/5) × (5/2)', r: '1' },
          { l: '2<sup>3</sup> × 2<sup>2</sup>', r: '32' }
        ],
        hints: ['Cualquier número por su inverso da 1.'],
        explain: '4^-1 = 1/4; 27^(1/3) = 3; (2/5)×(5/2) = 1; 2^(3+2) = 2^5 = 32.'
      },
      { id: 'mat-arit-2-04', type: 'fill', lang: 'plain', q: 'Completá: el valor de 9<sup>3/2</sup> es:',
        code: '[[0]]',
        blanks: [{ a: ['27'], hint: 'Primero hacé la raíz cuadrada de 9, y después elevalo al cubo.' }],
        hints: ['9^(1/2) = 3; luego 3^3 = ?'],
        explain: '9^(3/2) = (√9)^3 = 3^3 = 27.'
      },
      { id: 'mat-arit-2-05', type: 'order', lang: 'plain', q: 'Ordená los pasos para resolver: <b>(3/4) ÷ (5/2) + 1/10</b>.',
        lines: [
          'Invertir la segunda fracción para transformar división en multiplicación: (3/4) × (2/5)',
          'Multiplicar numeradores y denominadores: 6/20',
          'Simplificar la fracción: 6/20 = 3/10',
          'Sumar la fracción restante con igual denominador: 3/10 + 1/10 = 4/10',
          'Simplificar el resultado final: 2/5'
        ],
        distractors: ['Sumar primero 5/2 + 1/10 antes de dividir.'],
        hints: ['La división tiene prioridad sobre la suma.'],
        explain: 'Prioridad de operaciones: primero la división, simplificar y al final la suma.'
      }
    ]
  },
  {
    id: 'mat-arit-3',
    title: 'Ecuaciones de 1.º y 2.º grado',
    level: 1,
    lesson: `
<p>Una <b>ecuación</b> es una igualdad con una incógnita que queremos despejar.</p>
<table>
<tr><th>Tipo</th><th>Forma general</th><th>Método de resolución</th></tr>
<tr><td>Lineal (1.º grado)</td><td>ax + b = 0</td><td>Despejar agrupando términos con x a un lado: x = -b/a</td></tr>
<tr><td>Cuadrática (2.º grado)</td><td>ax<sup>2</sup> + bx + c = 0</td><td>Fórmula de Bhaskara: x = (-b ± √(b<sup>2</sup> - 4ac)) / (2a)</td></tr>
</table>
<p>El <b>discriminante</b> Δ = b<sup>2</sup> - 4ac indica cuántas soluciones reales hay:</p>
<ul>
<li><b>Δ &gt; 0:</b> dos soluciones reales distintas.</li>
<li><b>Δ = 0:</b> una solución real doble (x = -b / 2a).</li>
<li><b>Δ &lt; 0:</b> no tiene soluciones reales (raíces complejas).</li>
</ul>`,
    exercises: [
      { id: 'mat-arit-3-01', type: 'mc', q: 'En la ecuación <b>2x + 5 = 17</b>, ¿cuánto vale x?',
        options: [
          { t: '6', ok: true, why: '2x = 17 - 5 = 12 → x = 12 / 2 = 6.' },
          { t: '11', ok: false, why: 'No restaste el 5 antes de dividir.' },
          { t: '8', ok: false, why: 'Revisá las operaciones.' },
          { t: '5.5', ok: false, why: '2x = 12, no 11.' }
        ],
        hints: ['Pasá el 5 restando al miembro derecho.'],
        explain: '2x = 17 - 5 = 12 → x = 6.'
      },
      { id: 'mat-arit-3-02', type: 'mc', q: '¿Cuántas soluciones reales tiene <b>x<sup>2</sup> - 4x + 4 = 0</b>?',
        options: [
          { t: 'Una única solución real (doble), x = 2.', ok: true, why: 'Δ = (-4)^2 - 4(1)(4) = 16 - 16 = 0.' },
          { t: 'Dos soluciones reales distintas.', ok: false, why: 'El discriminante vale 0, no es positivo.' },
          { t: 'Ninguna solución real.', ok: false, why: 'Δ = 0, por lo que sí tiene raíz real.' },
          { t: 'Infinitas soluciones.', ok: false, why: 'Un polinomio de grado 2 tiene a lo sumo 2 raíces.' }
        ],
        hints: ['Calculá el discriminante b^2 - 4ac.'],
        explain: 'Δ = 16 - 16 = 0 → una raíz real doble: x = 4/2 = 2. Además (x - 2)^2 = 0.'
      },
      { id: 'mat-arit-3-03', type: 'classify', q: 'Clasificá cada ecuación según su cantidad de soluciones reales.',
        cats: ['Dos soluciones reales', 'Una solución real', 'Sin solución real'],
        items: [
          { t: 'x^2 - 9 = 0', c: 0, why: 'x = ±3 (dos raíces reales).' },
          { t: 'x^2 + 1 = 0', c: 2, why: 'x^2 = -1 no tiene solución en los reales.' },
          { t: 'x^2 - 6x + 9 = 0', c: 1, why: '(x - 3)^2 = 0, raíz doble x = 3.' },
          { t: 'x^2 - 5x + 6 = 0', c: 0, why: 'Δ = 25 - 24 = 1 > 0; raíces x = 2 y x = 3.' }
        ],
        hints: ['Fijate en el signo de b^2 - 4ac o despejá directamente.'],
        explain: 'x^2-9=0 tiene x=±3. x^2+1=0 requiere i. x^2-6x+9=(x-3)^2=0 da x=3. x^2-5x+6=0 da x=2,3.'
      },
      { id: 'mat-arit-3-04', type: 'fill', lang: 'plain', q: 'Las soluciones de x<sup>2</sup> - 7x + 10 = 0 son x = 2 y la otra solución es x =',
        code: '[[0]]',
        blanks: [{ a: ['5'], hint: 'Dos números que multiplicados den 10 y sumados den 7.' }],
        hints: ['(x - 2)(x - 5) = 0.'],
        explain: 'Por factorización: (x - 2)(x - 5) = 0 → x = 2 o x = 5.'
      }
    ]
  },
  {
    id: 'mat-arit-4',
    title: 'Combinatoria y principio de conteo',
    level: 2,
    lesson: `
<p>La <b>combinatoria</b> responde a la pregunta: <i>¿de cuántas formas distintas puede ocurrir algo?</i></p>
<table>
<tr><th>Concepto</th><th>¿Importa el orden?</th><th>Fórmula</th><th>Ejemplo</th></tr>
<tr><td><b>Principio multiplicativo</b></td><td>Secuencia de pasos</td><td>n<sub>1</sub> × n<sub>2</sub> × ...</td><td>3 remeras y 4 pantalones = 12 conjuntos</td></tr>
<tr><td><b>Permutación</b> (n elementos)</td><td>SÍ importa</td><td>P<sub>n</sub> = n!</td><td>Ordenar 5 libros en un estante = 5! = 120</td></tr>
<tr><td><b>Variación</b> (tomar k de n)</td><td>SÍ importa</td><td>V(n, k) = n! / (n - k)!</td><td>Podio (1.º, 2.º, 3.º) entre 8 corredores: 8×7×6 = 336</td></tr>
<tr><td><b>Combinación</b> (tomar k de n)</td><td>NO importa</td><td>C(n, k) = n! / (k! (n - k)!)</td><td>Elegir 3 personas para un equipo entre 8: 56</td></tr>
</table>
<p><b>Clave:</b> si cambiar el orden de los elegidos genera un resultado distinto (como una contraseña o un podio), es <b>variación o permutación</b>. Si el grupo es el mismo sin importar quién fue nombrado primero, es <b>combinación</b>.</p>`,
    exercises: [
      { id: 'mat-arit-4-01', type: 'mc', q: '¿De cuántas formas se pueden ordenar 4 personas en una fila?',
        options: [
          { t: '24', ok: true, why: '4! = 4 × 3 × 2 × 1 = 24.' },
          { t: '16', ok: false, why: '4^2 no es la fórmula de permutación.' },
          { t: '12', ok: false, why: '4 × 3 = 12 sería solo para los dos primeros.' },
          { t: '4', ok: false, why: '4! es mucho mayor que 4.' }
        ],
        hints: ['Es una permutación simple: 4 factorial.'],
        explain: 'P_4 = 4! = 24 formas.'
      },
      { id: 'mat-arit-4-02', type: 'classify', q: '¿Importa el orden o no importa?',
        cats: ['Importa el orden (Permutación/Variación)', 'No importa el orden (Combinación)'],
        items: [
          { t: 'Elegir un presidente, vicepresidente y secretario en un club', c: 0, why: 'Los cargos son distintos: cambiar el orden cambia quién ocupa qué rol.' },
          { t: 'Elegir 3 alumnos para representar al curso en un debate', c: 1, why: 'Todos tienen el mismo rol; el grupo es el mismo.' },
          { t: 'Crear un código PIN de 4 dígitos', c: 0, why: 'El PIN 1234 no es igual al PIN 4321.' },
          { t: 'Seleccionar 5 cartas de un mazo para una mano de póquer', c: 1, why: 'Tener as-rey-dama es lo mismo en cualquier orden en la mano.' }
        ],
        hints: ['Preguntate si intercambiar dos elementos genera un caso diferente.'],
        explain: 'Cargos y contraseñas dependen del orden. Comités y manos de cartas no dependen del orden.'
      },
      { id: 'mat-arit-4-03', type: 'fill', lang: 'plain', q: 'El valor de C(5, 2) (combinaciones de 5 elementos tomados de a 2) es:',
        code: '[[0]]',
        blanks: [{ a: ['10'], hint: '(5 × 4) / (2 × 1) = ?' }],
        hints: ['5! / (2! × 3!) = (5 × 4) / 2 = 10.'],
        explain: 'C(5, 2) = (5 × 4) / (2 × 1) = 20 / 2 = 10.'
      }
    ]
  }
  ],
  exam: {
    title: 'Autoevaluación de Aritmética y Álgebra',
    minutes: 30,
    pick: 10,
    types: ['mc', 'tf', 'fill', 'match', 'classify', 'steps'],
    note: 'Cálculo numérico, fracciones, potencias, ecuaciones y conteo.'
  }
});
UTN.addGuide('mat-arit', [
{
    id: 'mat-g-1',
    title: 'Porcentajes y variaciones',
    html: `
<p>Un porcentaje es una fracción sobre 100. Para no equivocarte, pensá siempre en el <b>factor multiplicador</b>:</p>
<table><thead><tr><th>Qué querés</th><th>Factor</th><th>Ejemplo</th></tr></thead><tbody>
<tr><td>p % de x</td><td>p / 100</td><td>15 % de 240 = 36</td></tr>
<tr><td>Aumentar p %</td><td>1 + p / 100</td><td>+30 % = × 1,30</td></tr>
<tr><td>Disminuir p %</td><td>1 − p / 100</td><td>−30 % = × 0,70</td></tr>
</tbody></table>
<h3>Sucesivos</h3>
<p>Cuando hay varios cambios seguidos, se multiplican los factores. Los porcentajes no se suman.</p>
<pre class="code plain">precio = 1000
precio × 1,10    → 1100   (aumento del 10 %)
precio × 0,80    → 880    (descuento del 20 %)
variación total = (880 − 1000) / 1000 · 100 = −12 %</pre>
<div class="warn">Un 10 % y después otro 10 % no dan 20 %. Dan 21 %, porque 1,10 · 1,10 = 1,21.</div>
<h3>Variación</h3>
<p>La variación se mide siempre contra el valor original: (nuevo − viejo) / viejo · 100.</p>`
  }
]);
