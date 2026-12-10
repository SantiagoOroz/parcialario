/* Lógica y Matemática Discreta: etapa extra (combinatoria) */
UTN.addStages('mat-disc', 999, [
  {
    id: 'mat-disc-x1',
    title: 'Combinatoria: multiplicar, permutar y combinar',
    level: 2,
    lesson: `
<p>La <b>combinatoria</b> cuenta de cuántas maneras se puede hacer algo sin enumerar todas. Tres herramientas alcanzan para la mayoría de los problemas.</p>
<table>
<tr><th>Herramienta</th><th>Fórmula</th><th>Cuándo</th></tr>
<tr><td><b>Principio multiplicativo</b></td><td>n<sub>1</sub> × n<sub>2</sub> × ... × n<sub>k</sub></td><td>Una tarea en varios pasos independientes.</td></tr>
<tr><td><b>Permutaciones</b> (n elementos)</td><td>n! = n × (n-1) × ... × 1</td><td>Ordenar todos los elementos; importa el orden.</td></tr>
<tr><td><b>Variaciones</b> (k de n)</td><td>n! / (n-k)!</td><td>Elegir k de n y el orden importa.</td></tr>
<tr><td><b>Combinaciones</b> (k de n)</td><td>C(n,k) = n! / (k! × (n-k)!)</td><td>Elegir k de n y el orden NO importa.</td></tr>
</table>
<ul>
<li>0! = 1 y 1! = 1. Ejemplos: 4! = 24, 5! = 120, 6! = 720.</li>
<li>Pregunta clave: <b>¿el orden importa?</b> Un podio (1.º, 2.º, 3.º) sí; un comité de tres personas, no.</li>
<li>C(n,k) = C(n, n-k) y C(n,0) = C(n,n) = 1.</li>
<li>Relación útil: C(n,k) = P(n,k) / k!, donde P(n,k) = n! / (n-k)!.</li>
</ul>
<div class="tip">Si con las mismas k personas el resultado cambia al reordenarlas, es variación; si es el mismo grupo, es combinación.</div>`,
    exercises: [
      { id: 'mat-disc-x1-01', type: 'mc', q: '¿Cuántas formas hay de ordenar 4 libros distintos en un estante?',
        options: [
          { t: '24', ok: true, why: '4! = 4 × 3 × 2 × 1 = 24.' },
          { t: '16', ok: false, why: '4 × 4 permitiría repetir libros, lo cual no se puede.' },
          { t: '12', ok: false, why: 'Es 4 × 3, faltan dos factores.' },
          { t: '4', ok: false, why: 'Es la cantidad de libros, no de ordenamientos.' }
        ],
        hints: ['Ordenar todos: permutación.'],
        explain: 'Para el primer lugar hay 4 opciones, para el segundo 3, 2 y 1: 4! = 24.' },

      { id: 'mat-disc-x1-02', type: 'steps',
        q: 'Principio multiplicativo con datos al azar.',
        gen: (R) => {
          const a = R.int(2, 6);
          const b = R.int(2, 5);
          const c = R.int(2, 4);
          return {
            q: `Un local ofrece <b>${a}</b> modelos de remera, <b>${b}</b> pantalones y <b>${c}</b> pares de zapatillas. Un conjunto lleva una prenda de cada tipo.`,
            steps: [
              { q: '¿Cuántas combinaciones de remera y pantalón hay?', a: a * b, tol: 0, unit: '', hint: 'Multiplicá las opciones de cada una.', explain: `${a} × ${b} = ${a * b}.` },
              { q: '¿Cuántos conjuntos completos distintos se pueden armar?', a: a * b * c, tol: 0, unit: '', hint: 'Multiplicá también por las zapatillas.', explain: `${a} × ${b} × ${c} = ${a * b * c}.` }
            ]
          };
        },
        hints: ['Cada elección es independiente: se multiplica.'],
        explain: 'Principio multiplicativo: el total es el producto de las opciones de cada paso.' },

      { id: 'mat-disc-x1-03', type: 'steps',
        q: 'Permutaciones con datos al azar.',
        gen: (R) => {
          const n = R.int(3, 7);
          const fact = (x) => (x <= 1 ? 1 : x * fact(x - 1));
          return {
            q: `Hay <b>${n}</b> personas distintas que se sientan en una fila de <b>${n}</b> sillas.`,
            steps: [
              { q: '¿De cuántas formas distintas pueden ubicarse?', a: fact(n), tol: 0, unit: '', hint: 'Es n!.', explain: `${n}! = ${fact(n)}.` },
              { q: 'Si una de ellas siempre debe sentarse en la primera silla, ¿de cuántas formas se ubican las demás?', a: fact(n - 1), tol: 0, unit: '', hint: 'Quedan n-1 personas para n-1 sillas.', explain: `(${n}-1)! = ${n - 1}! = ${fact(n - 1)}.` }
            ]
          };
        },
        hints: ['Ordenar todos los elementos es una permutación.'],
        explain: 'Fijar a una persona reduce el problema a ordenar a las demás.' },

      { id: 'mat-disc-x1-04', type: 'steps',
        q: 'Combinaciones con datos al azar.',
        gen: (R) => {
          const n = R.int(5, 10);
          const k = R.int(2, 4);
          const fact = (x) => (x <= 1 ? 1 : x * fact(x - 1));
          const P = fact(n) / fact(n - k);
          const C = P / fact(k);
          return {
            q: `De un grupo de <b>${n}</b> estudiantes hay que elegir <b>${k}</b> para formar una comisión.`,
            steps: [
              { q: `¿Cuántas formas hay si el orden importara (variaciones de ${k} entre ${n})?`, a: P, tol: 0, unit: '', hint: 'n! / (n-k)!.', explain: `${n}! / ${n - k}! = ${P}.` },
              { q: `¿Cuántas formas hay de ordenar los ${k} elegidos entre sí (${k}!)?`, a: fact(k), tol: 0, unit: '', hint: 'Permutaciones de k.', explain: `${k}! = ${fact(k)}.` },
              { q: 'Como en una comisión el orden NO importa, ¿cuántas comisiones distintas hay?', a: C, tol: 0, unit: '', hint: 'Dividí las variaciones por k!.', explain: `${P} / ${fact(k)} = ${C}. Es C(${n},${k}).` }
            ]
          };
        },
        hints: ['En una comisión no importa el orden: es combinación.'],
        explain: 'C(n,k) = variaciones / k!, porque cada grupo se cuenta k! veces.' },

      { id: 'mat-disc-x1-05', type: 'classify', q: 'Clasificá cada situación según si el orden importa o no.', cats: ['El orden importa', 'El orden no importa'],
        items: [
          { t: 'Elegir presidente, secretario y tesorero entre 10 personas', c: 0, why: 'Cada cargo es distinto.' },
          { t: 'Elegir un comité de 3 personas entre 10', c: 1, why: 'El grupo es el mismo sin importar el orden.' },
          { t: 'Armar una clave de 4 dígitos distintos', c: 0, why: '1234 y 4321 son claves diferentes.' },
          { t: 'Elegir 5 cartas de un mazo para una mano de póquer', c: 1, why: 'La mano es la misma sin importar el orden.' },
          { t: 'Definir el podio (1.º, 2.º y 3.º) de una carrera', c: 0, why: 'Cada posición es distinta.' },
          { t: 'Elegir 2 postres para llevar entre 6 opciones', c: 1, why: 'Llevar flan y helado es igual que helado y flan.' }
        ],
        hints: ['¿Cambiar el orden da un resultado distinto?'],
        explain: 'Si el orden importa se usan variaciones o permutaciones; si no, combinaciones.' },

      { id: 'mat-disc-x1-06', type: 'tf', q: 'Marcá V o F:',
        statements: [
          { t: '5! = 120.', ok: true, why: '5 × 4 × 3 × 2 × 1 = 120.' },
          { t: 'C(5,2) = 10.', ok: true, why: '5! / (2! × 3!) = 120 / 12 = 10.' },
          { t: 'C(n,k) siempre es mayor que las variaciones P(n,k).', ok: false, why: 'Es menor o igual, porque se divide por k!.' },
          { t: '0! = 0.', ok: false, why: 'Por definición, 0! = 1.' },
          { t: 'C(8,3) = C(8,5).', ok: true, why: 'C(n,k) = C(n,n-k).' }
        ],
        hints: ['Repasá la tabla y las propiedades de la lección.'],
        explain: 'Conocer estas igualdades ahorra cuentas en el parcial.' },

      { id: 'mat-disc-x1-07', type: 'fill', lang: 'js', q: 'Completá la función recursiva que calcula el factorial y la que calcula combinaciones.',
        code: `function fact(n) {\n    return n <= 1 ? [[0]] : n * fact(n - 1);\n}\nfunction comb(n, k) {\n    return fact(n) / (fact(k) * fact([[1]]));\n}`,
        blanks: [
          { a: ['1'], hint: 'caso base' },
          { a: ['n - k', 'n-k'], hint: 'lo que queda sin elegir' }
        ],
        hints: ['Caso base: 0! y 1! valen lo mismo.'],
        explain: 'fact(0) = fact(1) = 1. C(n,k) = n! / (k! × (n-k)!).' }
    ]
  }
]);
