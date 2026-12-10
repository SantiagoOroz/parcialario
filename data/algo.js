/* Algoritmos y estructuras de datos.
   Árbol: qué es un algoritmo → complejidad (Big O) → búsqueda → ordenamiento → recursión → estructuras → grafos */
UTN.addSubject({
  id: 'algo',
  name: 'Algoritmos y estructuras de datos',
  short: 'Algoritmos',
  color: 'p2',
  blurb: 'Pensar soluciones paso a paso y medir cuánto cuestan: Big O, búsqueda, ordenamiento, recursión, pilas, colas, mapas, árboles y grafos.',
  stages: [
    {
      id: 'algo-1', title: 'Qué es un algoritmo y cómo se describe', level: 1, req: [],
      lesson: `
<p>Un <b>algoritmo</b> es una secuencia finita de pasos <b>precisos</b> que resuelve un problema. Una receta de cocina es casi un algoritmo; lo que le falta es precisión ("sal a gusto" no es un paso exacto).</p>
<p>Todo algoritmo tiene:</p>
<ul>
<li><b>Entrada</b>: los datos con los que trabaja (una lista de números, un texto).</li>
<li><b>Salida</b>: el resultado (el número mayor, el texto ordenado).</li>
<li><b>Pasos</b> sin ambigüedad, que terminan en algún momento.</li>
</ul>
<p>Para pensarlos se usa <b>pseudocódigo</b> (pasos en lenguaje casi natural) o diagramas de flujo, y después se traduce a un lenguaje como Java.</p>
<p>Tres bloques alcanzan para escribir cualquier algoritmo: <b>secuencia</b> (uno después del otro), <b>decisión</b> (si… entonces…) y <b>repetición</b> (mientras… / para cada…).</p>
<p>Antes de programar: resolvelo <b>a mano</b> con un ejemplo chico. Si no podés hacerlo con lápiz, no lo vas a poder programar.</p>`,
      exercises: [
        { id: 'algo-1-01', type: 'order', lang: 'text', q: 'Ordená el pseudocódigo para encontrar el número <b>mayor</b> de una lista.',
          lines: ['mayor ← primer elemento de la lista', 'para cada elemento x de la lista:', '    si x > mayor:', '        mayor ← x', 'devolver mayor'],
          distractors: ['mayor ← 0'],
          explain: 'Arrancar con mayor = 0 falla si todos los números son negativos. Arrancar con el primer elemento siempre funciona.' },
        { id: 'algo-1-02', type: 'classify', q: '¿Qué bloque de control es cada paso?',
          cats: ['Secuencia', 'Decisión', 'Repetición'],
          items: [
            { t: 'Mientras queden platos sucios, lavar uno', c: 2, why: 'Se repite hasta que se cumple una condición.' },
            { t: 'Si llueve, llevar paraguas', c: 1, why: 'Elige un camino según una condición.' },
            { t: 'Abrir la puerta, entrar, cerrar la puerta', c: 0, why: 'Pasos uno detrás de otro.' },
            { t: 'Para cada alumno de la lista, calcular su promedio', c: 2, why: 'Recorre todos los elementos.' },
            { t: 'Si la nota es ≥ 6, aprobado; si no, desaprobado', c: 1, why: 'Bifurcación.' }
          ],
          explain: 'Secuencia, decisión y repetición: con estos tres se puede escribir cualquier algoritmo.' },
        { id: 'algo-1-03', type: 'tf', q: 'Marcá V o F.',
          statements: [
            { t: 'Un algoritmo tiene que terminar en algún momento.', ok: true, why: 'Si nunca termina, no resuelve el problema (bucle infinito).' },
            { t: '"Agregar sal a gusto" es un paso preciso de algoritmo.', ok: false, why: 'Es ambiguo: dos personas harían cosas distintas.' },
            { t: 'El mismo problema puede resolverse con distintos algoritmos.', ok: true, why: 'Y pueden tardar muy distinto: eso es lo que mide la complejidad.' },
            { t: 'Un algoritmo solo existe si está escrito en un lenguaje de programación.', ok: false, why: 'El algoritmo es la idea; el programa es una forma de escribirlo.' }
          ],
          explain: 'Precisión, finitud, entrada y salida: eso hace a un algoritmo.' },
        { id: 'algo-1-04', type: 'steps', q: 'Ejecutá a mano el algoritmo del mayor sobre la lista <b>[4, −2, 9, 7, 9, 1]</b>.',
          steps: [
            { q: '¿Con qué valor arranca <code>mayor</code>?', a: 4, tol: 0, explain: 'El primer elemento.' },
            { q: '¿Cuántas veces cambia <code>mayor</code> después del inicio?', a: 1, tol: 0, hint: 'Solo cambia cuando x > mayor (estrictamente).', explain: 'Solo con el 9. El segundo 9 no es mayor que 9.' },
            { q: '¿Qué devuelve?', a: 9, tol: 0, explain: '9.' }
          ],
          explain: 'Hacer la traza a mano es la forma de entender (y depurar) un algoritmo.' },
        { id: 'algo-1-05', type: 'mc', q: 'Tu algoritmo para el promedio de una lista falla con una lista vacía. ¿Qué pasó?',
          options: [
            { t: 'No contempla el caso borde: dividir por la cantidad de elementos (0) da error.', ok: true, why: 'Los casos borde (vacío, un solo elemento, negativos, repetidos) son donde fallan los algoritmos.' },
            { t: 'Los promedios no se pueden calcular con algoritmos.', ok: false, why: 'Claro que sí: sumar y dividir.' },
            { t: 'Hay que usar otro lenguaje.', ok: false, why: 'El problema es lógico, no del lenguaje.' },
            { t: 'El error es de la computadora.', ok: false, why: 'La computadora hace exactamente lo que le dijiste.' }
          ],
          explain: 'Siempre probá: vacío, un elemento, todos iguales, negativos y valores grandes.' }
      ]
    },
    {
      id: 'algo-2', title: 'Complejidad: notación Big O', level: 2, req: ['algo-1'],
      lesson: `
<p>¿Qué tan rápido es un algoritmo? No se mide en segundos (depende de la computadora) sino en <b>cuántos pasos hace según el tamaño n de la entrada</b>.</p>
<p>La notación <b>Big O</b> describe cómo crece ese número cuando n es grande, ignorando constantes:</p>
<table>
<tr><th>Big O</th><th>Nombre</th><th>Ejemplo</th><th>n = 1.000</th></tr>
<tr><td>O(1)</td><td>constante</td><td>acceder a <code>v[5]</code></td><td>1</td></tr>
<tr><td>O(log n)</td><td>logarítmica</td><td>búsqueda binaria</td><td>~10</td></tr>
<tr><td>O(n)</td><td>lineal</td><td>recorrer una lista</td><td>1.000</td></tr>
<tr><td>O(n log n)</td><td>casi lineal</td><td>merge sort</td><td>~10.000</td></tr>
<tr><td>O(n²)</td><td>cuadrática</td><td>dos bucles anidados</td><td>1.000.000</td></tr>
<tr><td>O(2ⁿ)</td><td>exponencial</td><td>probar todos los subconjuntos</td><td>inviable</td></tr>
</table>
<p>Reglas rápidas:</p>
<ul>
<li>Un bucle sobre n elementos → O(n). Dos bucles <b>anidados</b> → O(n²). Dos bucles <b>uno después del otro</b> → O(n) + O(n) = O(n).</li>
<li>Se queda el término que más crece: 3n² + 5n + 100 → O(n²).</li>
<li>Si en cada paso el problema se <b>divide a la mitad</b> → O(log n).</li>
</ul>`,
      exercises: [
        { id: 'algo-2-01', type: 'order', q: 'Ordená de <b>más rápida a más lenta</b> (para n grande).',
          lines: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)', 'O(n²)', 'O(2ⁿ)'],
          explain: 'Para n = 1.000: 1, ~10, 1.000, ~10.000, 1.000.000 y un número con 300 cifras.' },
        { id: 'algo-2-02', type: 'classify', q: '¿Qué complejidad tiene cada fragmento?',
          cats: ['O(1)', 'O(n)', 'O(n²)', 'O(log n)'],
          items: [
            { t: '<code>for (i=0; i&lt;n; i++) suma += v[i];</code>', c: 1, why: 'Un bucle de n vueltas.' },
            { t: '<code>for i… { for j… { if (v[i]==v[j]) … } }</code> (ambos hasta n)', c: 2, why: 'Anidados: n·n.' },
            { t: '<code>x = v[0] + v[n-1];</code>', c: 0, why: 'Dos accesos, sin importar n.' },
            { t: '<code>while (n &gt; 1) n = n / 2;</code>', c: 3, why: 'Se divide a la mitad cada vez.' },
            { t: 'Un bucle hasta n y después otro bucle hasta n (no anidados)', c: 1, why: 'n + n = 2n → O(n).' }
          ],
          explain: 'Contá cuántas veces se ejecuta la línea más interna en función de n.' },
        { id: 'algo-2-03', type: 'mc', q: '¿Cuál es la Big O de 5n² + 300n + 2000?',
          options: [
            { t: 'O(n²)', ok: true, why: 'Para n grande, el término n² domina a todos los demás.' },
            { t: 'O(5n² + 300n + 2000)', ok: false, why: 'Big O se queda solo con el término dominante y sin constantes.' },
            { t: 'O(n)', ok: false, why: 'El término n² crece más rápido que 300n.' },
            { t: 'O(2000)', ok: false, why: 'La constante deja de importar cuando n crece.' }
          ],
          explain: 'Con n = 10.000: 5n² = 500 millones; 300n = 3 millones. El n² es todo.' },
        { id: 'algo-2-04', type: 'steps',
          gen: (R) => {
            const n = R.pick([1000, 2000, 5000, 10000]);
            const f = R.pick([2, 10, 100]);
            return {
              q: `Un algoritmo O(n²) tarda <b>1 segundo</b> con n = ${n.toLocaleString('es-AR')}. Si la entrada crece <b>${f} veces</b>…`,
              steps: [
                { q: '¿Cuántas veces más pasos hace?', a: f * f, tol: 0, hint: 'n² → (k·n)² = k²·n²', explain: `(${f})² = ${f * f}.` },
                { q: '¿Cuántos segundos tarda aproximadamente?', a: f * f, tol: 0, explain: `${f * f} s${f * f >= 3600 ? ' (¡más de una hora!)' : ''}.` },
                { q: 'Y si fuera O(n), ¿cuántos segundos tardaría?', a: f, tol: 0, explain: `Lineal: ${f} veces más → ${f} s.` }
              ],
              explain: 'Por eso importa la complejidad: un algoritmo cuadrático se vuelve inviable rápido cuando crecen los datos.'
            };
          } },
        { id: 'algo-2-05', type: 'tf', q: 'Marcá V o F.',
          statements: [
            { t: 'Big O mide cuántos segundos tarda un programa.', ok: false, why: 'Mide cómo crece la cantidad de pasos según n.' },
            { t: 'Dos bucles anidados de n vueltas cada uno son O(n²).', ok: true, why: 'El de adentro corre n veces por cada vuelta del de afuera.' },
            { t: 'O(log n) es más lento que O(n) para n grande.', ok: false, why: 'Es mucho más rápido: log₂(1.000.000) ≈ 20.' },
            { t: 'Para n muy chico, un algoritmo O(n²) puede ser más rápido que uno O(n log n).', ok: true, why: 'Big O habla de n grande; con datos chicos las constantes pesan.' }
          ],
          explain: 'Big O es una herramienta para comparar cómo escalan los algoritmos.' }
      ]
    },
    {
      id: 'algo-3', title: 'Búsqueda: lineal y binaria', level: 2, req: ['algo-2'],
      lesson: `
<p><b>Búsqueda lineal</b>: mirar uno por uno hasta encontrarlo. Funciona siempre, sobre cualquier lista. Peor caso: <b>O(n)</b>.</p>
<p><b>Búsqueda binaria</b>: solo funciona si la lista está <b>ordenada</b>. Mirás el del medio:</p>
<ul>
<li>Si es el buscado, terminaste.</li>
<li>Si el buscado es <b>menor</b>, descartás la mitad derecha.</li>
<li>Si es <b>mayor</b>, descartás la mitad izquierda.</li>
</ul>
<p>Cada comparación descarta la mitad → <b>O(log n)</b>. En 1.000.000 de elementos alcanza con unas <b>20 comparaciones</b> (2²⁰ ≈ 1.048.576). Es lo mismo que buscar una palabra en un diccionario de papel.</p>
<pre class="code java">int binaria(int[] v, int x) {
    int lo = 0, hi = v.length - 1;
    while (lo &lt;= hi) {
        int mid = (lo + hi) / 2;
        if (v[mid] == x) return mid;
        if (v[mid] &lt; x) lo = mid + 1;
        else hi = mid - 1;
    }
    return -1;   // no está
}</pre>`,
      exercises: [
        { id: 'algo-3-01', type: 'fill', lang: 'java', q: 'Completá la búsqueda binaria.',
          code: `int binaria(int[] v, int x) {\n    int lo = 0, hi = v.length - 1;\n    while (lo [[0]] hi) {\n        int mid = (lo + hi) / 2;\n        if (v[mid] == x) return mid;\n        if (v[mid] < x) lo = [[1]];\n        else hi = [[2]];\n    }\n    return [[3]];\n}`,
          blanks: [{ a: ['<='], hint: 'si lo y hi son iguales todavía queda un elemento' }, { a: ['mid + 1', 'mid+1'], hint: 'el del medio ya se descartó' }, { a: ['mid - 1', 'mid-1'] }, { a: ['-1'], hint: 'valor que indica "no está"' }],
          explain: 'Con <code>&lt;</code> en vez de <code>&lt;=</code> se pierde el último elemento posible. Con <code>lo = mid</code> puede quedar en bucle infinito.' },
        { id: 'algo-3-02', type: 'steps', q: 'Buscás el <b>23</b> con búsqueda binaria en <b>[2, 5, 8, 12, 16, 23, 38, 56, 72, 91]</b> (índices 0 a 9).',
          steps: [
            { q: 'Primer mid = (0 + 9) / 2 (división entera). ¿Qué índice?', a: 4, tol: 0, explain: '9 / 2 = 4. v[4] = 16.' },
            { q: '16 &lt; 23: ¿cuál es el nuevo lo?', a: 5, tol: 0, explain: 'lo = mid + 1 = 5.' },
            { q: 'Nuevo mid = (5 + 9) / 2. ¿Qué índice?', a: 7, tol: 0, explain: '14 / 2 = 7. v[7] = 56 > 23 → hi = 6.' },
            { q: 'Siguiente mid = (5 + 6) / 2. ¿Qué índice?', a: 5, tol: 0, explain: '11 / 2 = 5 y v[5] = 23: encontrado.' },
            { q: '¿Cuántas comparaciones con un elemento hizo en total?', a: 3, tol: 0, explain: '16, 56 y 23. Una lineal habría hecho 6.' }
          ],
          explain: 'Cada paso descarta la mitad de lo que queda.' },
        { id: 'algo-3-03', type: 'steps',
          gen: (R) => {
            const e = R.int(10, 30);
            const n = Math.pow(2, e);
            return {
              q: `Una lista ordenada tiene <b>2<sup>${e}</sup> = ${n.toLocaleString('es-AR')}</b> elementos.`,
              steps: [
                { q: 'En el peor caso, ¿cuántas comparaciones hace la búsqueda lineal?', a: n, tol: 0, explain: 'Una por elemento: n.' },
                { q: '¿Y la binaria (aproximadamente log₂ n)?', a: e, tol: 1, explain: `log₂(2^${e}) = ${e} (±1 según cómo se cuente).` }
              ],
              explain: 'Duplicar la lista le suma a la binaria una sola comparación.'
            };
          } },
        { id: 'algo-3-04', type: 'mc', q: '¿Cuándo NO podés usar búsqueda binaria?',
          options: [
            { t: 'Cuando la lista no está ordenada.', ok: true, why: 'Al descartar una mitad suponés que todo lo de ese lado es menor (o mayor). Sin orden eso es falso.' },
            { t: 'Cuando la lista tiene números negativos.', ok: false, why: 'Los negativos se ordenan igual.' },
            { t: 'Cuando la lista es muy grande.', ok: false, why: 'Al revés: es donde más brilla.' },
            { t: 'Cuando el elemento no está.', ok: false, why: 'Funciona igual: termina devolviendo −1.' }
          ],
          explain: 'Si vas a buscar muchas veces, conviene ordenar una vez (O(n log n)) y después buscar en O(log n).' },
        { id: 'algo-3-05', type: 'tf', q: 'Marcá V o F.',
          statements: [
            { t: 'La búsqueda lineal funciona sobre listas desordenadas.', ok: true, why: 'Mira todos los elementos.' },
            { t: 'En 1.000.000 de elementos ordenados, la binaria necesita alrededor de 20 comparaciones.', ok: true, why: '2²⁰ ≈ 1.048.576.' },
            { t: 'Si la lista tiene un solo elemento, la binaria entra en bucle infinito.', ok: false, why: 'lo = hi = 0: compara una vez y termina.' },
            { t: 'Buscar una palabra en un diccionario de papel se parece a la búsqueda binaria.', ok: true, why: 'Abrís por el medio y descartás una parte.' }
          ],
          explain: 'Lineal: siempre sirve, lenta. Binaria: rapidísima, pero exige orden.' }
      ]
    },
    {
      id: 'algo-4', title: 'Ordenamiento: burbuja, selección, merge y quick', level: 2, req: ['algo-2'],
      lesson: `
<p>Ordenar es de los problemas más estudiados. Los algoritmos simples son <b>O(n²)</b>; los buenos, <b>O(n log n)</b>.</p>
<table>
<tr><th>Algoritmo</th><th>Idea</th><th>Complejidad</th></tr>
<tr><td><b>Burbuja</b></td><td>Comparar vecinos e intercambiarlos si están al revés; los grandes "suben" al final.</td><td>O(n²)</td></tr>
<tr><td><b>Selección</b></td><td>Buscar el mínimo de lo que falta y ponerlo en su lugar.</td><td>O(n²)</td></tr>
<tr><td><b>Inserción</b></td><td>Como ordenar cartas en la mano: cada nueva se inserta en su lugar.</td><td>O(n²); O(n) si ya está casi ordenada</td></tr>
<tr><td><b>Merge sort</b></td><td>Dividir en dos mitades, ordenar cada una (recursión) y <b>mezclarlas</b>.</td><td>O(n log n) siempre</td></tr>
<tr><td><b>Quicksort</b></td><td>Elegir un <b>pivote</b>, poner los menores a la izquierda y los mayores a la derecha, repetir en cada lado.</td><td>O(n log n) promedio; O(n²) peor caso</td></tr>
</table>
<p>Un algoritmo es <b>estable</b> si respeta el orden original de los elementos iguales (importa al ordenar por varios criterios). En la práctica se usa el que trae el lenguaje (<code>Collections.sort</code> en Java usa una variante de merge sort, estable).</p>`,
      exercises: [
        { id: 'algo-4-01', type: 'match', q: 'Uní cada algoritmo con su idea.',
          pairs: [
            { l: 'Burbuja', r: 'Intercambiar vecinos desordenados hasta que no haya cambios' },
            { l: 'Selección', r: 'Buscar el mínimo y ponerlo al principio, repetir' },
            { l: 'Inserción', r: 'Insertar cada elemento en su lugar, como cartas en la mano' },
            { l: 'Merge sort', r: 'Dividir en mitades, ordenar y mezclar' },
            { l: 'Quicksort', r: 'Partir alrededor de un pivote' }
          ],
          explain: 'Los tres primeros son O(n²); merge y quick son O(n log n).' },
        { id: 'algo-4-02', type: 'steps', q: 'Burbuja sobre <b>[5, 1, 4, 2]</b>. Una "pasada" compara (0,1), (1,2), (2,3) e intercambia si el izquierdo es mayor.',
          steps: [
            { q: 'Después de la primera pasada, ¿qué número queda al final?', a: 5, tol: 0, explain: '[1,5,4,2] → [1,4,5,2] → [1,4,2,5]. El mayor "burbujea" al final.' },
            { q: '¿Cuántos intercambios hubo en la primera pasada?', a: 3, tol: 0, explain: '5↔1, 5↔4, 5↔2.' },
            { q: 'Después de la segunda pasada: [1, ?, 4, 5]. ¿Qué número va en la posición 1?', a: 2, tol: 0, explain: '[1,4,2,5] → (1,4) no cambia → (4,2) cambia → [1,2,4,5].' }
          ],
          explain: 'Cada pasada deja un elemento más en su lugar definitivo al final.' },
        { id: 'algo-4-03', type: 'order', lang: 'java', q: 'Ordená el método de <b>selección</b>.',
          lines: ['for (int i = 0; i < v.length - 1; i++) {', '    int min = i;', '    for (int j = i + 1; j < v.length; j++) {', '        if (v[j] < v[min]) min = j;', '    }', '    int aux = v[i]; v[i] = v[min]; v[min] = aux;', '}'],
          distractors: ['    return v[min];'],
          explain: 'Bucle externo: cada posición. Interno: buscar el mínimo de lo que falta. Al final, intercambiar.' },
        { id: 'algo-4-04', type: 'mc', q: 'Tenés que ordenar 10 millones de registros. ¿Qué usás?',
          options: [
            { t: 'Un O(n log n) como merge sort (o el sort del lenguaje).', ok: true, why: 'n log n ≈ 230 millones de pasos; n² serían 10¹⁴: días de cálculo.' },
            { t: 'Burbuja, porque es el más fácil.', ok: false, why: 'O(n²) con 10⁷ elementos es inviable.' },
            { t: 'Selección.', ok: false, why: 'También O(n²).' },
            { t: 'No se puede ordenar tanto.', ok: false, why: 'Con un buen algoritmo tarda segundos.' }
          ],
          explain: 'La elección del algoritmo importa más que la velocidad de la computadora.' },
        { id: 'algo-4-05', type: 'tf', q: 'Marcá V o F.',
          statements: [
            { t: 'Merge sort es O(n log n) incluso en el peor caso.', ok: true, why: 'Siempre divide a la mitad.' },
            { t: 'Quicksort siempre es O(n log n).', ok: false, why: 'En promedio sí; con un mal pivote (lista ya ordenada y pivote = primero) es O(n²).' },
            { t: 'Inserción es muy rápida si la lista ya está casi ordenada.', ok: true, why: 'Cada elemento se mueve poco: casi O(n).' },
            { t: 'Un ordenamiento estable mantiene el orden original entre elementos iguales.', ok: true, why: 'Ej.: ordenar por apellido sin desordenar lo que ya estaba por nombre.' }
          ],
          explain: 'No hay un "mejor" para todo: depende de los datos.' },
        { id: 'algo-4-06', type: 'steps', q: 'Merge sort: mezclá dos listas ya ordenadas <b>[3, 8, 10]</b> y <b>[1, 9, 12]</b> comparando siempre las cabezas.',
          steps: [
            { q: '¿Cuál es el primer elemento del resultado?', a: 1, tol: 0, explain: 'Cabezas 3 y 1 → sale el 1.' },
            { q: '¿Y el tercero?', a: 8, tol: 0, explain: 'Resultado: 1, 3, 8, 9, 10, 12.' },
            { q: '¿Cuántas comparaciones como máximo hace mezclar dos listas de 3? (n − 1 con n = 6)', a: 5, tol: 0, explain: 'Mezclar es lineal: O(n).' }
          ],
          explain: 'Mezclar es O(n) y hay log n niveles de división: total O(n log n).' }
      ]
    },
    {
      id: 'algo-5', title: 'Recursión: un problema dentro de sí mismo', level: 2, req: ['algo-1'],
      lesson: `
<p>Una función es <b>recursiva</b> cuando se llama a sí misma con un problema <b>más chico</b>. Siempre necesita:</p>
<ol>
<li><b>Caso base</b>: el problema tan chico que se responde directo (sin él, se llama para siempre → <code>StackOverflowError</code>).</li>
<li><b>Caso recursivo</b>: resolver una parte y delegar el resto a la misma función con una entrada menor.</li>
</ol>
<pre class="code java">int factorial(int n) {
    if (n &lt;= 1) return 1;          // caso base
    return n * factorial(n - 1);   // caso recursivo
}</pre>
<p>Cada llamada queda "apilada" en la <b>pila de llamadas</b> esperando el resultado de la siguiente. factorial(4) = 4 · factorial(3) = 4 · 3 · factorial(2) = 4 · 3 · 2 · 1 = 24.</p>
<p>Cuidado con recalcular: Fibonacci recursivo ingenuo (<code>fib(n-1) + fib(n-2)</code>) es <b>O(2ⁿ)</b> porque repite cálculos. Guardando resultados ya calculados (<b>memoización</b>) baja a O(n). Esa idea es la base de la <b>programación dinámica</b>.</p>`,
      exercises: [
        { id: 'algo-5-01', type: 'fill', lang: 'java', q: 'Completá la suma recursiva de 1 a n.',
          code: `int suma(int n) {\n    if (n [[0]] 0) return [[1]];\n    return n + suma([[2]]);\n}`,
          blanks: [{ a: ['==', '<='] }, { a: ['0'] }, { a: ['n - 1', 'n-1'] }],
          explain: 'Caso base: suma(0) = 0. Caso recursivo: n + suma(n − 1).' },
        { id: 'algo-5-02', type: 'output', lang: 'java', q: '¿Qué imprime?',
          code: `static void cuenta(int n) {\n    if (n == 0) return;\n    System.out.println(n);\n    cuenta(n - 1);\n}\n// main:\ncuenta(3);`,
          a: '3\n2\n1',
          explain: 'Imprime antes de llamar: 3, después cuenta(2) imprime 2, después 1, y cuenta(0) corta.' },
        { id: 'algo-5-03', type: 'output', lang: 'java', q: '¿Y ahora, con el println <b>después</b> de la llamada?',
          code: `static void cuenta(int n) {\n    if (n == 0) return;\n    cuenta(n - 1);\n    System.out.println(n);\n}\n// main:\ncuenta(3);`,
          a: '1\n2\n3',
          explain: 'Primero se apilan cuenta(3), cuenta(2), cuenta(1); al volver de cada una se imprime: 1, 2, 3.' },
        { id: 'algo-5-04', type: 'mc', q: '¿Qué pasa si una función recursiva no tiene caso base?',
          options: [
            { t: 'Se llama infinitamente hasta llenar la pila de llamadas (StackOverflowError).', ok: true, why: 'Cada llamada ocupa memoria en la pila y nunca se libera.' },
            { t: 'Devuelve 0.', ok: false, why: 'Nunca llega a devolver nada.' },
            { t: 'Java la convierte en un bucle.', ok: false, why: 'Java no hace eso.' },
            { t: 'No compila.', ok: false, why: 'Compila; el error aparece al ejecutar.' }
          ],
          explain: 'Lo primero al escribir recursión: el caso base.' },
        { id: 'algo-5-05', type: 'steps', q: 'Fibonacci: fib(0)=0, fib(1)=1, fib(n)=fib(n−1)+fib(n−2).',
          steps: [
            { q: '¿Cuánto vale fib(7)?', a: 13, tol: 0, explain: '0, 1, 1, 2, 3, 5, 8, 13.' },
            { q: 'En la versión ingenua, ¿cuántas veces se calcula fib(2) dentro de fib(5)?', a: 3, tol: 0, hint: 'Dibujá el árbol de llamadas.', explain: 'fib(5) → fib(4), fib(3); fib(4) → fib(3), fib(2)… fib(2) aparece 3 veces.' },
            { q: 'Con memoización, ¿cuántas veces se calcula cada fib(k)?', a: 1, tol: 0, explain: 'Una sola: después se lee de la tabla. Pasa de O(2ⁿ) a O(n).' }
          ],
          explain: 'Guardar resultados intermedios es la idea de la programación dinámica.' },
        { id: 'algo-5-06', type: 'tf', q: 'Marcá V o F.',
          statements: [
            { t: 'Todo lo que se hace con recursión se puede hacer con bucles.', ok: true, why: 'A veces usando una pila explícita.' },
            { t: 'Merge sort es naturalmente recursivo.', ok: true, why: 'Ordena cada mitad llamándose a sí mismo.' },
            { t: 'La recursión siempre es más rápida que un bucle.', ok: false, why: 'Suele gastar más memoria (la pila); lo que gana es claridad.' },
            { t: 'Recorrer las carpetas de un disco es un buen caso para recursión.', ok: true, why: 'Una carpeta contiene carpetas: estructura recursiva.' }
          ],
          explain: 'La recursión brilla cuando el problema tiene forma de árbol.' }
      ]
    },
    {
      id: 'algo-6', title: 'Estructuras: arreglo, lista, pila, cola y mapa', level: 2, req: ['algo-2'],
      lesson: `
<p>Una <b>estructura de datos</b> es una forma de organizar datos para que ciertas operaciones sean rápidas. Elegir bien vale más que optimizar código.</p>
<table>
<tr><th>Estructura</th><th>Idea</th><th>Rápido</th><th>Lento</th><th>Java</th></tr>
<tr><td><b>Arreglo / ArrayList</b></td><td>Elementos contiguos con índice</td><td>Acceder por índice O(1)</td><td>Insertar al medio O(n), buscar O(n)</td><td><code>ArrayList</code></td></tr>
<tr><td><b>Lista enlazada</b></td><td>Cada nodo apunta al siguiente</td><td>Insertar/sacar en los extremos O(1)</td><td>Acceder por índice O(n)</td><td><code>LinkedList</code></td></tr>
<tr><td><b>Pila (stack)</b></td><td><b>LIFO</b>: el último que entra es el primero que sale</td><td>push / pop O(1)</td><td>—</td><td><code>ArrayDeque</code></td></tr>
<tr><td><b>Cola (queue)</b></td><td><b>FIFO</b>: el primero que entra es el primero que sale</td><td>encolar / desencolar O(1)</td><td>—</td><td><code>ArrayDeque</code>, <code>LinkedList</code></td></tr>
<tr><td><b>Mapa hash</b></td><td>Clave → valor, usando una función hash</td><td>Buscar / insertar por clave O(1) promedio</td><td>Recorrer en orden</td><td><code>HashMap</code></td></tr>
<tr><td><b>Conjunto</b></td><td>Elementos sin repetir</td><td>¿Está x? O(1)</td><td>—</td><td><code>HashSet</code></td></tr>
</table>
<p>Ejemplos: "deshacer" en un editor es una <b>pila</b>; la fila de impresión es una <b>cola</b>; un diccionario palabra → definición es un <b>mapa</b>.</p>`,
      exercises: [
        { id: 'algo-6-01', type: 'classify', q: '¿Qué estructura usarías?',
          cats: ['Pila', 'Cola', 'Mapa', 'Conjunto'],
          items: [
            { t: 'El botón "deshacer" de un editor', c: 0, why: 'Se deshace lo último que hiciste: LIFO.' },
            { t: 'Turnos de atención en un banco', c: 1, why: 'El primero que llegó es el primero atendido: FIFO.' },
            { t: 'Buscar el precio de un producto por su código', c: 2, why: 'Clave (código) → valor (precio).' },
            { t: 'Saber si un usuario ya votó', c: 3, why: 'Solo importa si está o no, sin repetidos.' },
            { t: 'El historial "atrás" del navegador', c: 0, why: 'Volvés a la última página visitada.' },
            { t: 'Tareas a procesar en el orden en que llegaron', c: 1, why: 'FIFO.' }
          ],
          explain: 'LIFO = pila; FIFO = cola; buscar por clave = mapa; pertenencia = conjunto.' },
        { id: 'algo-6-02', type: 'steps', q: 'Una pila arranca vacía. Hacés: push(4), push(7), pop(), push(2), push(9), pop(), pop().',
          steps: [
            { q: '¿Qué devolvió el primer pop?', a: 7, tol: 0, explain: 'Era el último que entró.' },
            { q: '¿Qué devolvió el último pop?', a: 2, tol: 0, explain: 'Pila tras push(9): [4,2,9]; pop → 9; pop → 2.' },
            { q: '¿Cuántos elementos quedan?', a: 1, tol: 0, explain: 'Queda solo el 4.' }
          ],
          explain: 'En una pila, solo se toca el tope.' },
        { id: 'algo-6-03', type: 'steps', q: 'Una cola arranca vacía. Hacés: encolar(A), encolar(B), desencolar(), encolar(C), desencolar().',
          steps: [
            { q: '¿Qué salió primero? (escribí la letra)', text: true, a: ['A', 'a'], explain: 'El primero que entró.' },
            { q: '¿Qué salió segundo?', text: true, a: ['B', 'b'], explain: 'B entró antes que C.' },
            { q: '¿Qué queda en la cola?', text: true, a: ['C', 'c'], explain: 'Solo C.' }
          ],
          explain: 'FIFO: como la fila del supermercado.' },
        { id: 'algo-6-04', type: 'mc', q: 'Tenés 1 millón de DNIs y querés saber muchas veces si un DNI está. ¿Qué estructura conviene?',
          options: [
            { t: 'Un HashSet: preguntar si está es O(1) promedio.', ok: true, why: 'La función hash va directo al lugar donde debería estar.' },
            { t: 'Un ArrayList desordenado.', ok: false, why: 'Cada consulta recorre todo: O(n).' },
            { t: 'Una pila.', ok: false, why: 'Solo da acceso al tope.' },
            { t: 'Una cola.', ok: false, why: 'Solo da acceso al primero.' }
          ],
          explain: 'Para "¿está x?" o "valor de la clave x", mapas y conjuntos hash son la herramienta.' },
        { id: 'algo-6-05', type: 'match', q: 'Uní cada operación con su costo típico.',
          pairs: [
            { l: '<code>arrayList.get(i)</code>', r: 'O(1)' },
            { l: 'Buscar un valor en un ArrayList desordenado', r: 'O(n)' },
            { l: '<code>hashMap.get(clave)</code>', r: 'O(1) promedio' },
            { l: 'Insertar al principio de un ArrayList', r: 'O(n): hay que correr todo' }
          ],
          explain: 'Conocer estos costos evita programas lentos sin motivo.' },
        { id: 'algo-6-06', type: 'mc', q: '¿Para qué sirve una pila al verificar que los paréntesis <code>( [ ] { } )</code> estén bien balanceados?',
          options: [
            { t: 'Cada apertura se apila; cada cierre debe coincidir con el tope, que es la última apertura sin cerrar.', ok: true, why: 'El último que abrió es el primero que debe cerrar: LIFO.' },
            { t: 'Para contar cuántos paréntesis hay.', ok: false, why: 'Contar no alcanza: ")(" tiene la misma cantidad y está mal.' },
            { t: 'Para ordenarlos.', ok: false, why: 'No hay que ordenar nada.' },
            { t: 'No sirve, hay que usar una cola.', ok: false, why: 'Con FIFO se compararía con la primera apertura, que es la equivocada.' }
          ],
          explain: 'Es el mismo mecanismo que usan los compiladores.' }
      ]
    },
    {
      id: 'algo-7', title: 'Árboles y grafos: BFS, DFS y caminos', level: 3, req: ['algo-5', 'algo-6'],
      lesson: `
<p>Un <b>grafo</b> son <b>nodos</b> conectados por <b>aristas</b> (redes sociales, mapas, redes de computadoras). Un <b>árbol</b> es un grafo sin ciclos, con una raíz.</p>
<p><b>Árbol binario de búsqueda (ABB)</b>: cada nodo tiene a la izquierda solo valores menores y a la derecha solo mayores. Buscar es como la binaria: O(log n) si está equilibrado.</p>
<p>Dos formas de recorrer un grafo:</p>
<ul>
<li><b>BFS</b> (en anchura): primero todos los vecinos, después los vecinos de los vecinos. Usa una <b>cola</b>. Encuentra el camino con <b>menos aristas</b>.</li>
<li><b>DFS</b> (en profundidad): ir por un camino hasta el fondo y volver atrás. Usa una <b>pila</b> (o recursión). Sirve para detectar ciclos, recorrer laberintos.</li>
</ul>
<p>Si las aristas tienen <b>peso</b> (distancia, tiempo), el camino más corto se calcula con <b>Dijkstra</b>: ir expandiendo siempre el nodo pendiente más cercano. Es lo que hacen los GPS y los protocolos de enrutamiento como OSPF.</p>`,
      exercises: [
        { id: 'algo-7-01', type: 'match', q: 'Uní cada recorrido o algoritmo con su característica.',
          pairs: [
            { l: 'BFS', r: 'Usa una cola; camino con menos aristas' },
            { l: 'DFS', r: 'Usa una pila o recursión; va hasta el fondo' },
            { l: 'Dijkstra', r: 'Camino más corto con pesos no negativos' },
            { l: 'ABB', r: 'Menores a la izquierda, mayores a la derecha' }
          ],
          explain: 'La estructura auxiliar (cola o pila) define el orden del recorrido.' },
        { id: 'algo-7-02', type: 'steps', q: 'Insertás en un ABB vacío, en este orden: <b>50, 30, 70, 20, 40, 60, 80</b>.',
          steps: [
            { q: '¿Cuál es la raíz?', a: 50, tol: 0, explain: 'El primero insertado.' },
            { q: '¿Quién es el hijo derecho de 30?', a: 40, tol: 0, explain: '40 < 50 → izquierda; 40 > 30 → derecha de 30.' },
            { q: '¿Cuántas comparaciones hacen falta para encontrar el 60? (contando la que lo encuentra)', a: 3, tol: 0, explain: '50 → 70 → 60.' },
            { q: '¿Qué altura tiene el árbol (niveles)?', a: 3, tol: 0, explain: '50 / 30, 70 / 20, 40, 60, 80: tres niveles, perfectamente equilibrado.' }
          ],
          explain: 'Si insertaras 20, 30, 40, 50… en orden, el árbol sería una lista y buscar sería O(n).' },
        { id: 'algo-7-03', type: 'steps', q: 'Grafo: A–B, A–C, B–D, C–D, D–E (no dirigido). Hacés BFS desde A, visitando vecinos en orden alfabético.',
          steps: [
            { q: '¿Cuál es el tercer nodo visitado?', text: true, a: ['C', 'c'], explain: 'A, después sus vecinos B y C.' },
            { q: '¿Cuál es el último?', text: true, a: ['E', 'e'], explain: 'Orden: A, B, C, D, E.' },
            { q: '¿Cuántas aristas tiene el camino más corto de A a E?', a: 3, tol: 0, explain: 'A–B–D–E (o A–C–D–E).' }
          ],
          explain: 'BFS avanza por "capas" de distancia: por eso da el camino con menos aristas.' },
        { id: 'algo-7-04', type: 'classify', q: '¿Conviene modelarlo como árbol o como grafo general (con ciclos)?',
          cats: ['Árbol', 'Grafo general'],
          items: [
            { t: 'Carpetas y archivos de un disco', c: 0, why: 'Cada carpeta tiene un solo padre.' },
            { t: 'Rutas entre ciudades', c: 1, why: 'Hay muchos caminos y ciclos.' },
            { t: 'Organigrama de una empresa', c: 0, why: 'Jerarquía con una raíz.' },
            { t: 'Amistades en una red social', c: 1, why: 'Hay ciclos: amigos de amigos que son tus amigos.' },
            { t: 'Etiquetas HTML de una página', c: 0, why: 'El DOM es un árbol.' }
          ],
          explain: 'Si cada elemento tiene un único "padre", es un árbol.' },
        { id: 'algo-7-05', type: 'tf', q: 'Marcá V o F.',
          statements: [
            { t: 'BFS encuentra el camino más corto en cantidad de aristas.', ok: true, why: 'Recorre por niveles de distancia.' },
            { t: 'Dijkstra funciona con aristas de peso negativo.', ok: false, why: 'Requiere pesos no negativos (para negativos: Bellman–Ford).' },
            { t: 'Un ABB desequilibrado puede tener búsquedas O(n).', ok: true, why: 'Si degenera en una lista.' },
            { t: 'El árbol de temas de esta app es un grafo dirigido sin ciclos.', ok: true, why: 'Las flechas van de la base al tema siguiente y no puede haber ciclos.' }
          ],
          explain: 'Los grafos están en todos lados: redes, mapas, dependencias, y hasta en esta app.' }
      ]
    }
  ]
});
