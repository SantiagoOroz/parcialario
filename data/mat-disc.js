/* Matemática Discreta y Lógica */
UTN.addSubject({
  id: 'mat-disc',
  name: 'Lógica y Matemática Discreta',
  short: 'Mat. Discreta',
  color: 'mat',
  blurb: 'Lógica proposicional, conjuntos, relaciones y grafos: el fundamento matemático de la informática.',
  stages: [
{
    id: 'mat-5', title: 'Lógica proposicional y tablas de verdad', level: 2,
    lesson: `
<p>Una <b>proposición</b> es una frase que es verdadera o falsa, pero no ambas. Se simboliza con letras (p, q) y se combina con <b>conectivos</b>:</p>
<table>
<tr><th>Símbolo</th><th>Nombre</th><th>Es verdadera cuando…</th></tr>
<tr><td>¬p</td><td>negación</td><td>p es falsa</td></tr>
<tr><td>p ∧ q</td><td>conjunción (y)</td><td>p y q son verdaderas</td></tr>
<tr><td>p ∨ q</td><td>disyunción (o)</td><td>al menos una es verdadera</td></tr>
<tr><td>p → q</td><td>condicional (si p, entonces q)</td><td>no pasa que p sea V y q sea F</td></tr>
<tr><td>p ↔ q</td><td>bicondicional</td><td>p y q tienen el mismo valor</td></tr>
</table>
<p>La única forma de que p → q sea <i>falsa</i> es que p sea verdadera y q falsa. Por ejemplo, "si llueve, llevo paraguas" sólo se rompe si llueve y no llevo paraguas.</p>
<h3>Equivalencias útiles</h3>
<ul>
<li>p → q ≡ ¬p ∨ q</li>
<li>p → q ≡ ¬q → ¬p (es el contrarrecíproco)</li>
<li>¬(p ∧ q) ≡ ¬p ∨ ¬q, y ¬(p ∨ q) ≡ ¬p ∧ ¬q (leyes de De Morgan)</li>
</ul>
<p>La negación de "si p entonces q" es <b>p ∧ ¬q</b>, no "si ¬p entonces ¬q". Para comprobar una equivalencia, armá la tabla de verdad y mirá si las columnas coinciden fila por fila.</p>`,
    exercises: [
      { id: 'mat-5-01', type: 'mc', q: `¿Cuándo es <b>falsa</b> la proposición p → q?`,
        options: [
          { t: 'Cuando p es verdadera y q es falsa.', ok: true, why: 'Es el único caso en que el condicional es falso.' },
          { t: 'Cuando p y q son falsas.', ok: false, why: 'Con p falsa, el condicional es verdadero, sin importar q.' },
          { t: 'Cuando p y q son verdaderas.', ok: false, why: 'Si p y q son verdaderas, el condicional es verdadero.' },
          { t: 'Cuando p es falsa y q es verdadera.', ok: false, why: 'Con p falsa el condicional es verdadero.' }],
        hints: ['Pensá en la promesa "si p, entonces q": se incumple sólo si p se cumple y q no.', 'Armá la tabla de verdad de cuatro filas.'],
        explain: `p → q es falsa sólo en la fila V F. Las otras tres filas dan verdadero.` },

      { id: 'mat-5-02', type: 'tf', q: `Marcá V o F según corresponda.`,
        statements: [
          { t: 'p → q ≡ ¬p ∨ q.', ok: true, why: 'Es la equivalencia básica del condicional.' },
          { t: '¬(p ∧ q) ≡ ¬p ∧ ¬q.', ok: false, why: 'Es De Morgan al revés: ¬(p ∧ q) ≡ ¬p ∨ ¬q.' },
          { t: 'p → q ≡ ¬q → ¬p.', ok: true, why: 'Es el contrarrecíproco, equivalente siempre.' },
          { t: 'p ∨ ¬p es una contradicción.', ok: false, why: 'Es una tautología: siempre es verdadera.' },
          { t: 'La negación de "si llueve, llevo paraguas" es "llueve y no llevo paraguas".', ok: true, why: 'La negación de p → q es p ∧ ¬q.' }],
        explain: `Conviene memorizar: el condicional se reemplaza por ¬p ∨ q, De Morgan cambia ∧ por ∨, y la negación del condicional es "p y no q".` },

      { id: 'mat-5-03', type: 'steps', q: `<p>Ejercicio con datos nuevos cada vez: evaluar una fórmula con valores de verdad dados.</p>`,
        gen: R => {
          const p = R.pick([true, false]);
          const q = R.pick([true, false]);
          const imp = !p || q;
          const nq = !q;
          const E = imp && nq;
          const ix = v => (v ? 0 : 1);
          const tv = v => (v ? 'Verdadero' : 'Falso');
          return {
            q: `<p>Con <b>p = ${tv(p)}</b> y <b>q = ${tv(q)}</b>, evaluá la fórmula <b>E = (p → q) ∧ ¬q</b>.</p>`,
            steps: [
              { q: '¿Cuál es el valor de p → q?', choices: ['Verdadero', 'Falso'], a: ix(imp), explain: `Con p = ${tv(p)} y q = ${tv(q)}, p → q es ${tv(imp)}.` },
              { q: '¿Cuál es el valor de ¬q?', choices: ['Verdadero', 'Falso'], a: ix(nq), explain: `q = ${tv(q)}, así que ¬q es ${tv(nq)}.` },
              { q: '¿Cuál es el valor final de E?', choices: ['Verdadero', 'Falso'], a: ix(E), explain: `Conjunción de ${tv(imp)} y ${tv(nq)}: E es ${tv(E)}.` }
            ],
            explain: `E es verdadera sólo cuando p y q son ambas falsas: en ese caso p → q es V y ¬q también es V.`
          };
        },
        hints: ['Calculá primero cada parte entre paréntesis.', 'Una conjunción es verdadera sólo si las dos partes lo son.'],
        explain: `Se evalúa de adentro hacia afuera: primero el condicional, después la negación y por último la conjunción.` },

      { id: 'mat-5-04', type: 'fill', lang: 'js', q: `Completá el código que traduce conectivos a JavaScript. Usá <code>&&</code> para "y" y <code>!</code> para la negación.`,
        code: `const esAdulto = edad >= 18 [[0]] tieneDNI;\nconst sinLluvia = [[1]] llueve;`,
        blanks: [
          { a: ['&&'], hint: 'El operador "y" en JavaScript.' },
          { a: ['!'], hint: 'El operador "no" en JavaScript.' }],
        hints: ['En lógica, "p y q" es p ∧ q.', 'En JavaScript, "no p" se escribe con el signo de exclamación antes.'],
        explain: `p ∧ q se escribe p &amp;&amp; q, y ¬p se escribe !p. Ojo: en JavaScript la negación va antes del valor.` },

      { id: 'mat-5-05', type: 'match', q: `Uní cada conectivo con cuándo es verdadero.`,
        pairs: [
          { l: 'p ∧ q', r: 'Verdadera solo si ambas son verdaderas' },
          { l: 'p ∨ q', r: 'Falsa solo si ambas son falsas' },
          { l: 'p → q', r: 'Falsa solo si p es V y q es F' },
          { l: 'p ↔ q', r: 'Verdadera si tienen el mismo valor' }],
        hints: ['Pensá en cada conectivo como una tabla de cuatro filas.', 'El condicional es el más contraintuitivo.'],
        explain: `Estas cuatro reglas son el corazón de la tabla de verdad. Si las memorizás, podés resolver la mayoría de los ejercicios sin armar la tabla completa.` },

      { id: 'mat-5-06', type: 'order', lang: 'plain', q: `Ordená los pasos para demostrar que p → q ≡ ¬p ∨ q usando una tabla de verdad.`,
        lines: [
          'Listar las cuatro combinaciones de valores de p y q',
          'Calcular ¬p en cada fila',
          'Calcular ¬p ∨ q y p → q en cada fila',
          'Comparar las dos columnas: si coinciden en todas las filas, son equivalentes'],
        distractors: ['Concluir que son contradictorias'],
        hints: ['Primero armá las filas, después las columnas.', 'Equivalente significa que las columnas son iguales en todas las filas.'],
        explain: `Se arma la tabla con las cuatro filas, se calculan las columnas y se comparan. Las dos columnas dan V, F, V, V, así que son equivalentes. Una contradicción sería una fórmula siempre falsa, y no es el caso.` }
    ]
  },
  {
    id: 'mat-disc-2',
    title: 'Teoría de conjuntos y diagramas de Venn',
    level: 1,
    lesson: `
<p>Un <b>conjunto</b> es una colección bien definida de elementos. Las operaciones entre conjuntos corresponden exactamente a los conectivos lógicos:</p>
<table>
<tr><th>Operación</th><th>Símbolo</th><th>Significado lógico</th><th>En código</th></tr>
<tr><td>Unión</td><td>A ∪ B</td><td>x ∈ A <b>o</b> x ∈ B</td><td><code>||</code> (OR)</td></tr>
<tr><td>Intersección</td><td>A ∩ B</td><td>x ∈ A <b>y</b> x ∈ B</td><td><code>&&</code> (AND)</td></tr>
<tr><td>Diferencia</td><td>A \ B</td><td>x ∈ A <b>y</b> x ∉ B</td><td>en A pero no en B</td></tr>
<tr><td>Complemento</td><td>A<sup>c</sup> o ~A</td><td><b>no</b> x ∈ A</td><td><code>!</code> (NOT)</td></tr>
</table>
<p><b>Leyes de De Morgan para conjuntos:</b> (A ∪ B)<sup>c</sup> = A<sup>c</sup> ∩ B<sup>c</sup> y (A ∩ B)<sup>c</sup> = A<sup>c</sup> ∪ B<sup>c</sup>.</p>`,
    exercises: [
      { id: 'mat-disc-2-01', type: 'mc', q: 'Si A = (1, 2, 3) y B = (2, 3, 4), ¿cuál es la <b>intersección</b> A ∩ B?',
        options: [
          { t: '(2, 3)', ok: true, why: 'Son los elementos que pertenecen a ambos conjuntos a la vez.' },
          { t: '(1, 2, 3, 4)', ok: false, why: 'Esa es la unión A ∪ B.' },
          { t: '1', ok: false, why: 'Esa es la diferencia A \ B.' },
          { t: '4', ok: false, why: 'Esa es la diferencia B \ A.' }
        ],
        hints: ['Buscá los elementos compartidos por A y B.'],
        explain: 'A ∩ B = (2, 3). La unión sería (1, 2, 3, 4).'
      },
      { id: 'mat-disc-2-02', type: 'classify', q: 'Clasificá cada operación según su resultado con A = (1, 2, 5) y B = (2, 5, 8).',
        cats: ['(2, 5)', '1', '8', '(1, 2, 5, 8)'],
        items: [
          { t: 'A ∩ B (intersección)', c: 0, why: 'Elementos comunes: 2 y 5.' },
          { t: 'A \ B (diferencia)', c: 1, why: 'Elementos que están en A pero no en B: solo 1.' },
          { t: 'B \ A', c: 2, why: 'Elementos que están en B pero no en A: solo 8.' },
          { t: 'A ∪ B (unión)', c: 3, why: 'Todos los elementos sin duplicar: 1, 2, 5, 8.' }
        ],
        hints: ['Intersección = común. Diferencia = restar los compartidos.'],
        explain: 'A∩B=(2, 5); A\B=1; B\A=8; A∪B=(1, 2, 5, 8).'
      }
    ]
  },
  {
    id: 'mat-disc-3',
    title: 'Grafos y árboles',
    level: 2,
    lesson: `
<p>Un <b>grafo</b> G = (V, E) está formado por un conjunto de <b>vértices</b> (o nodos) y un conjunto de <b>aristas</b> (o arcos) que los conectan.</p>
<ul>
<li><b>Grado de un vértice:</b> cantidad de aristas que inciden en él.</li>
<li><b>Camino:</b> secuencia de vértices conectados por aristas consecutivas.</li>
<li><b>Ciclo:</b> camino cerrado que vuelve al vértice inicial sin repetir aristas ni nodos.</li>
<li><b>Árbol:</b> un grafo <b>conexo</b> y <b>acíclico</b> (sin ciclos). Si tiene <i>n</i> vértices, tiene exactamente <i>n - 1</i> aristas.</li>
</ul>
<p>Los árboles y grafos son la base de las redes, las bases de datos relacionales, los sistemas de archivos y el análisis de algoritmos.</p>`,
    exercises: [
      { id: 'mat-disc-3-01', type: 'mc', q: '¿Qué propiedad define a un <b>árbol</b> en teoría de grafos?',
        options: [
          { t: 'Es un grafo conexo y sin ciclos (acíclico).', ok: true, why: 'Definición exacta de árbol.' },
          { t: 'Es un grafo donde todos los nodos tienen el mismo grado.', ok: false, why: 'Eso es un grafo regular.' },
          { t: 'Es un grafo con ciclos obligatorios.', ok: false, why: 'Un árbol nunca puede tener ciclos.' },
          { t: 'Es cualquier grafo con más de 10 nodos.', ok: false, why: 'El tamaño de nodos no define la estructura de árbol.' }
        ],
        hints: ['Un árbol no tiene caminos cerrados (ciclos) y está todo conectado.'],
        explain: 'Árbol = conexo + sin ciclos. Para n vértices, siempre tiene n - 1 aristas.'
      },
      { id: 'mat-disc-3-02', type: 'fill', lang: 'plain', q: 'Completá: un árbol con 7 vértices tiene exactamente esta cantidad de aristas:',
        code: '[[0]]',
        blanks: [{ a: ['6'], hint: 'Para n vértices, las aristas son n - 1.' }],
        hints: ['n - 1 = 7 - 1 = ?'],
        explain: 'En cualquier árbol: aristas = vértices - 1 = 7 - 1 = 6.'
      }
    ]
  }
  ],
  exam: {
    title: 'Autoevaluación de Matemática Discreta',
    minutes: 30,
    pick: 10,
    types: ['mc', 'tf', 'fill', 'classify', 'match'],
    note: 'Lógica proposicional, tablas de verdad, conjuntos y grafos.'
  }
});
UTN.addGuide('mat-disc', [
{
    id: 'mat-g-5',
    title: 'Lógica proposicional y tablas de verdad',
    html: `
<p>Una proposición es verdadera o falsa. Los conectivos combinan proposiciones: ¬ (no), ∧ (y), ∨ (o), → (si… entonces) y ↔ (si y sólo si).</p>
<h3>Tabla de verdad del condicional</h3>
<table><thead><tr><th>p</th><th>q</th><th>p → q</th><th>¬p ∨ q</th></tr></thead><tbody>
<tr><td>V</td><td>V</td><td>V</td><td>V</td></tr>
<tr><td>V</td><td>F</td><td><b>F</b></td><td><b>F</b></td></tr>
<tr><td>F</td><td>V</td><td>V</td><td>V</td></tr>
<tr><td>F</td><td>F</td><td>V</td><td>V</td></tr>
</tbody></table>
<p>La columna p → q es falsa sólo en la fila V F, y coincide con ¬p ∨ q: por eso son equivalentes.</p>
<h3>Equivalencias para recordar</h3>
<pre class="code plain">p → q  ≡  ¬p ∨ q
p → q  ≡  ¬q → ¬p          (contrarrecíproco)
¬(p → q) ≡ p ∧ ¬q
¬(p ∧ q) ≡ ¬p ∨ ¬q         (De Morgan)</pre>
<div class="tip">Para demostrar una equivalencia, armá la tabla de verdad y comparás las columnas fila por fila. Si todas coinciden, son equivalentes.</div>`
  }
]);
