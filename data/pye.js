/* Probabilidad y Estadística — contenido del juego (prof. Guillermo Quiroga, UTN FRTDF) */
(function () {
  // ---------- helpers propios (autocontenidos para que los números coincidan con lo que se explica) ----------
  const sum = a => a.reduce((s, x) => s + x, 0);
  const rnd = (x, d) => Math.round(x * Math.pow(10, d)) / Math.pow(10, d);
  const fmt = (x, d = 2) => String(rnd(x, d)).replace('.', ',');
  const sorted = a => a.slice().sort((x, y) => x - y);
  const mean = a => sum(a) / a.length;
  function median(a) {
    const s = sorted(a), n = s.length;
    return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2;
  }
  function modes(a) {
    const c = {}; a.forEach(x => c[x] = (c[x] || 0) + 1);
    const m = Math.max(...Object.values(c));
    return Object.keys(c).filter(k => c[k] === m).map(Number).sort((x, y) => x - y);
  }
  // Cuartil por posición k(n+1)/4 con interpolación
  function qPos(a, k) {
    const s = sorted(a), n = s.length, p = k * (n + 1) / 4;
    if (p <= 1) return s[0];
    if (p >= n) return s[n - 1];
    const i = Math.floor(p), fr = p - i;
    return s[i - 1] + fr * (s[i] - s[i - 1]);
  }
  // Cuartiles de Tukey (mediana de cada mitad; si n es impar, la mediana no entra en las mitades)
  function qTukey(a) {
    const s = sorted(a), n = s.length, h = Math.floor(n / 2);
    return { q1: median(s.slice(0, h)), q3: median(s.slice(n - h)) };
  }
  const varPop = a => { const m = mean(a); return sum(a.map(x => (x - m) ** 2)) / a.length; };
  const varSam = a => { const m = mean(a); return sum(a.map(x => (x - m) ** 2)) / (a.length - 1); };
  function freqRows(a) {
    const c = {}; a.forEach(x => c[x] = (c[x] || 0) + 1);
    const xs = Object.keys(c).map(Number).sort((x, y) => x - y);
    let F = 0; const n = a.length;
    return xs.map(x => { F += c[x]; return { x, f: c[x], F, h: c[x] / n, H: F / n }; });
  }
  function grouped(classes, f) {
    const n = sum(f), A = classes[0][1] - classes[0][0];
    let F = 0;
    const rows = classes.map((c, i) => { F += f[i]; return { li: c[0], ls: c[1], mc: (c[0] + c[1]) / 2, f: f[i], F, h: f[i] / n, H: F / n }; });
    const m = sum(rows.map(r => r.mc * r.f)) / n;
    const im = rows.findIndex(r => r.F >= n / 2);
    const Fa = im > 0 ? rows[im - 1].F : 0;
    const med = rows[im].li + (n / 2 - Fa) / rows[im].f * A;
    let io = 0; f.forEach((v, i) => { if (v > f[io]) io = i; });
    const d1 = f[io] - (io > 0 ? f[io - 1] : 0), d2 = f[io] - (io < f.length - 1 ? f[io + 1] : 0);
    const mo = rows[io].li + (d1 + d2 === 0 ? 0.5 : d1 / (d1 + d2)) * A;
    const vp = sum(rows.map(r => r.f * (r.mc - m) ** 2)) / n;
    return { n, A, rows, mean: m, median: med, im, mode: mo, io, varPop: vp, varSample: vp * n / (n - 1), d1, d2, Fa };
  }
  const fact = n => n <= 1 ? 1 : n * fact(n - 1);
  const comb = (n, k) => fact(n) / (fact(k) * fact(n - k));
  const perm = (n, k) => fact(n) / fact(n - k);
  const binom = (n, p, k) => comb(n, k) * Math.pow(p, k) * Math.pow(1 - p, n - k);
  function normCdf(z) { // Abramowitz-Stegun
    const t = 1 / (1 + 0.2316419 * Math.abs(z));
    const d = 0.3989423 * Math.exp(-z * z / 2);
    const p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
    return z > 0 ? 1 - p : p;
  }
  const viz = (k, spec) => (window.UTN && UTN.viz && UTN.viz[k]) ? UTN.viz[k](spec) : '';
  const num = v => (v === null || v === undefined || v === '' || isNaN(v)) ? null : Number(v);
  const LAST = {}; // último dato generado por ejercicio (por si el motor no pasa ctx a live)
  const dataOf = (id, ctx) => (ctx && ctx.data) ? ctx.data : LAST[id];
  const listHTML = a => `<div class="datos" style="font-family:var(--mono, monospace);line-height:1.7">${a.join(' ; ')}</div>`;

  const SUENO = [5, 6, 6, 8, 7, 7, 9, 5, 4, 8, 11, 6, 7, 8, 7, 8, 8, 7, 8, 10, 8, 9, 7, 9, 10, 8, 9, 9, 10, 6, 5, 6];
  const NOTAS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  const CURSO = {
    A: [1, 2, 2, 1, 2, 7, 3, 3, 2, 2],
    B: [4, 1, 1, 1, 2, 6, 1, 2, 2, 5],
    C: [1, 1, 1, 1, 3, 11, 1, 3, 2, 1]
  };
  const COLE = { classes: [[150, 170], [170, 190], [190, 210], [210, 230], [230, 250]], f: [10, 55, 70, 45, 20] };
  const ALT = { classes: [[150, 160], [160, 170], [170, 180], [180, 190], [190, 200]], f: [78, 145, 229, 40, 8] };
  const PESO = { classes: [[50, 60], [60, 70], [70, 80], [80, 90], [90, 100], [100, 110]], f: [77, 122, 165, 94, 36, 6] };

  // =====================================================================================
  UTN.addSubject({
    id: 'pye',
    name: 'Probabilidad y Estadística',
    short: 'Prob. y Estadística',
    color: 'pye',
    blurb: 'Tablas, medidas, cajas y probabilidades con datos que cambian cada vez: calculás paso a paso y ves tu gráfico armándose.',
    stages: [

      // ---------------------------------------------------------------- 1
      {
        id: 'pye-1', title: 'Datos estadísticos y tipos de variables', level: 1,
        lesson: `
<p><b>Población</b>: todos los elementos que queremos estudiar. <b>Muestra</b>: una parte de la población que efectivamente observamos. <b>Individuo</b> o unidad: cada elemento. <b>Variable</b>: la característica que medimos en cada individuo.</p>
<table>
<tr><th>Tipo</th><th>Qué toma</th><th>Ejemplos</th><th>Gráfico típico</th></tr>
<tr><td><b>Cualitativa nominal</b></td><td>Categorías sin orden</td><td>marca de auto, color de ojos, comida favorita</td><td>barras, circular (torta)</td></tr>
<tr><td><b>Cualitativa ordinal</b></td><td>Categorías con orden</td><td>nivel educativo, talle S/M/L, satisfacción</td><td>barras (respetando el orden)</td></tr>
<tr><td><b>Cuantitativa discreta</b></td><td>Números que se <i>cuentan</i> (saltos)</td><td>n.º de hijos, goles, alumnos, tardanzas</td><td>bastones / barras</td></tr>
<tr><td><b>Cuantitativa continua</b></td><td>Números que se <i>miden</i> (cualquier valor en un intervalo)</td><td>peso, altura, temperatura, tiempo, diámetro</td><td>histograma, polígono de frecuencias</td></tr>
</table>
<p>Truco: preguntate <i>“¿lo cuento o lo mido?”</i>. Si lo contás es discreta; si lo medís con un instrumento es continua. Si la respuesta es una palabra, es cualitativa.</p>
<p>Ojo: que una variable se exprese con números no la hace cuantitativa (un código postal o un número de DNI son etiquetas, no cantidades).</p>`,
        exercises: [
          {
            id: 'pye-1-01', type: 'classify',
            q: 'Actividad 1, ejercicio 1: clasificá cada variable.',
            cats: ['Cualitativa', 'Cuantitativa'],
            items: [
              { t: 'Comida favorita', c: 0, why: 'La respuesta es una categoría (pizza, milanesa...).' },
              { t: 'Profesión que te gusta', c: 0, why: 'Es una categoría, no una cantidad.' },
              { t: 'Número de goles de tu equipo en la última temporada', c: 1, why: 'Es un número que se cuenta.' },
              { t: 'Número de alumnos de tu instituto', c: 1, why: 'Es un conteo.' },
              { t: 'Color de ojos de tus compañeros', c: 0, why: 'Categorías: marrón, verde, celeste...' },
              { t: 'Coeficiente intelectual de tus compañeros', c: 1, why: 'Es un valor numérico medido por un test.' }
            ],
            hints: ['Preguntate si la respuesta es una palabra o un número que tiene sentido sumar o promediar.'],
            explain: 'Cualitativas: comida, profesión, color de ojos. Cuantitativas: goles, alumnos, CI.'
          },
          {
            id: 'pye-1-02', type: 'classify',
            q: 'Actividad 1, ejercicio 2: ¿discreta o continua?',
            cats: ['Discreta', 'Continua'],
            items: [
              { t: 'Número de acciones vendidas cada día en la Bolsa', c: 0, why: 'Se cuentan acciones enteras.' },
              { t: 'Temperaturas registradas cada hora en un observatorio', c: 1, why: 'La temperatura se mide y puede tomar cualquier valor intermedio.' },
              { t: 'Período de duración de un automóvil', c: 1, why: 'Es un tiempo: se mide.' },
              { t: 'Diámetro de las ruedas de varios coches', c: 1, why: 'Es una longitud medida.' },
              { t: 'Número de hijos de 50 familias', c: 0, why: 'Se cuentan: 0, 1, 2... no existe 2,5 hijos.' },
              { t: 'Censo anual de los españoles', c: 0, why: 'Es una cantidad de personas: se cuenta.' }
            ],
            hints: ['¿Lo contás o lo medís?'],
            explain: 'Discretas: acciones, hijos, censo. Continuas: temperatura, duración, diámetro.'
          },
          {
            id: 'pye-1-03', type: 'classify',
            q: 'Actividad 1a y la encuesta del cine: clasificá con precisión.',
            cats: ['Cualitativa nominal', 'Cualitativa ordinal', 'Cuantitativa discreta', 'Cuantitativa continua'],
            items: [
              { t: 'La marca de un auto', c: 0, why: 'Categorías sin orden natural (Ford no es “más” que Fiat).' },
              { t: 'El peso de un auto', c: 3, why: 'Se mide en kg y admite decimales.' },
              { t: 'El color de un auto', c: 0, why: 'Categorías sin orden.' },
              { t: 'La cilindrada de un auto', c: 3, why: 'Es un volumen medido (cm³). Aunque se informe redondeado, la magnitud es continua.' },
              { t: 'Edad (en años cumplidos) de los encuestados', c: 2, why: 'Así registrada (años enteros cumplidos) se trata como discreta. La edad exacta sería continua.' },
              { t: 'Altura de los encuestados (1,70; 1,77...)', c: 3, why: 'Se mide con cinta: continua.' },
              { t: 'Nivel de satisfacción (malo, regular, bueno, excelente)', c: 1, why: 'Categorías que sí tienen un orden.' },
              { t: 'Cantidad de tardanzas en un mes', c: 2, why: 'Se cuentan.' }
            ],
            explain: 'Nominal: sin orden. Ordinal: con orden. Discreta: se cuenta. Continua: se mide.'
          },
          {
            id: 'pye-1-04', type: 'mc',
            q: 'Se eligen 3000 votantes de una ciudad de 5 millones para estudiar intención de voto. ¿Cuál es la <b>población</b>?',
            options: [
              { t: 'Los 5 millones de votantes', ok: true, why: 'La población es el conjunto completo sobre el que queremos sacar conclusiones.' },
              { t: 'Las 3000 personas encuestadas', ok: false, why: 'Eso es la muestra: la parte que efectivamente se observa.' },
              { t: 'La intención de voto', ok: false, why: 'Eso es la variable (lo que se mide en cada individuo).' },
              { t: 'Cada votante encuestado', ok: false, why: 'Eso es el individuo o unidad estadística.' }
            ],
            explain: 'Población = todos; muestra = los que observo; variable = lo que mido; individuo = cada uno.'
          },
          {
            id: 'pye-1-05', type: 'match',
            q: 'Uní cada situación con el gráfico más adecuado.',
            pairs: [
              { l: 'Vida útil de 90 válvulas (horas)', r: 'Histograma' },
              { l: 'Ventas por modelo de auto (Focus, Gol, Corsa...)', r: 'Gráfico de barras' },
              { l: 'Porcentaje de deporte favorito (35% fútbol, 18% básquet...)', r: 'Gráfico circular' },
              { l: 'Comparar las notas de tres comisiones y ver la dispersión', r: 'Diagrama de caja' },
              { l: 'Número de hijos por familia (0, 1, 2, 3...)', r: 'Diagrama de bastones' }
            ],
            explain: 'Continua → histograma. Cualitativa → barras o torta (torta si interesa la parte del total). Discreta → bastones. Comparar distribuciones → cajas en la misma escala.'
          },
          {
            id: 'pye-1-06', type: 'mc',
            q: '¿Por qué <b>no</b> conviene un histograma para la variable “marca de auto”?',
            options: [
              { t: 'Porque el histograma supone un eje numérico continuo con intervalos contiguos, y las marcas son categorías', ok: true, why: 'En el histograma las barras están pegadas porque los intervalos son consecutivos. Las categorías no tienen esa continuidad.' },
              { t: 'Porque hay demasiadas marcas', ok: false, why: 'La cantidad no es el problema: el tipo de variable sí.' },
              { t: 'Porque el histograma solo sirve para porcentajes', ok: false, why: 'El histograma puede usar frecuencias absolutas o relativas.' },
              { t: 'Sí conviene, es lo mismo que un gráfico de barras', ok: false, why: 'No es lo mismo: en barras las columnas van separadas y el orden es arbitrario (nominal).' }
            ],
            explain: 'Variable cualitativa → barras separadas o circular. Histograma solo para cuantitativas agrupadas en intervalos.'
          }
        ]
      },

      // ---------------------------------------------------------------- 2
      {
        id: 'pye-2', title: 'Tablas de frecuencia (datos sin agrupar)', level: 1,
        lesson: `
<p>Con datos <b>sin agrupar</b> cada valor distinto x<sub>i</sub> ocupa una fila.</p>
<table>
<tr><th>Columna</th><th>Qué es</th><th>Cómo se calcula</th></tr>
<tr><td>f<sub>i</sub></td><td>frecuencia absoluta</td><td>cuántas veces aparece x<sub>i</sub></td></tr>
<tr><td>F<sub>i</sub></td><td>frecuencia absoluta acumulada</td><td>F<sub>i</sub> = F<sub>i-1</sub> + f<sub>i</sub> (la última es n)</td></tr>
<tr><td>h<sub>i</sub></td><td>frecuencia relativa</td><td>h<sub>i</sub> = f<sub>i</sub> / n (suman 1)</td></tr>
<tr><td>H<sub>i</sub></td><td>relativa acumulada</td><td>H<sub>i</sub> = F<sub>i</sub> / n (la última es 1)</td></tr>
<tr><td>%</td><td>porcentaje</td><td>h<sub>i</sub> · 100</td></tr>
</table>
<p>Controles rápidos: Σf<sub>i</sub> = n, Σh<sub>i</sub> = 1, la última F<sub>i</sub> = n y la última H<sub>i</sub> = 1. Si no te dan, hay un error de conteo.</p>
<p>F<sub>i</sub> responde “¿cuántos tienen <b>como máximo</b> x<sub>i</sub>?”. Por ejemplo, F = 15 en x = 7 horas significa que 15 estudiantes durmieron 7 horas o menos.</p>`,
        exercises: [
          {
            id: 'pye-2-01', type: 'table',
            q: `Actividad 2, ej. 1: horas que durmieron 32 estudiantes la noche anterior.${listHTML(SUENO)}Completá la tabla. h<sub>i</sub> y H<sub>i</sub> con 4 decimales (se acepta ±0,001).`,
            cols: ['x<sub>i</sub> (horas)', 'f<sub>i</sub>', 'F<sub>i</sub>', 'h<sub>i</sub>', 'H<sub>i</sub>'],
            rows: freqRows(SUENO).map(r => [String(r.x), { a: r.f }, { a: r.F }, { a: rnd(r.h, 4), tol: 0.001 }, { a: rnd(r.H, 4), tol: 0.001 }]),
            footer: ['Total', { a: 32 }, '', { a: 1, tol: 0.001 }, ''],
            hints: ['Primero ordená los datos de menor a mayor y contá cada valor (4, 5, 6, ..., 11).', 'F se acumula: sumá la f de la fila a la F de la fila anterior.', 'h = f / 32. Por ejemplo, si f = 8, h = 0,25.'],
            viz: { kind: 'bar', labels: ['4', '5', '6', '7', '8', '9', '10', '11'], f: [1, 3, 5, 6, 8, 5, 3, 1] },
            explain: 'f: 1, 3, 5, 6, 8, 5, 3, 1. F: 1, 4, 9, 15, 23, 28, 31, 32. h = f/32. La moda es 8 horas (f = 8).'
          },
          {
            id: 'pye-2-02', type: 'table',
            q: 'Datos nuevos cada vez.',
            gen: R => {
              const n = R.pick([20, 24, 25, 30, 40]);
              const lo = R.int(0, 3), k = R.int(4, 6);
              const data = R.sample(n, () => lo + Math.min(k - 1, Math.floor(Math.abs(R.float(0, 1, 3) + R.float(0, 1, 3) + R.float(0, 1, 3)) / 3 * k)));
              const rows = freqRows(data);
              const ctx = R.pick(['tardanzas en el mes de cada empleado administrativo', 'hijos por familia', 'materias aprobadas por alumno en el cuatrimestre', 'goles por partido del equipo']);
              return {
                q: `Se registró la cantidad de <b>${ctx}</b> (n = ${n}).${listHTML(data)}Completá la tabla. h<sub>i</sub>, H<sub>i</sub> con 2 decimales (±0,01) y % con 1 decimal (±0,1).`,
                cols: ['x<sub>i</sub>', 'f<sub>i</sub>', 'F<sub>i</sub>', 'h<sub>i</sub>', 'H<sub>i</sub>', '%'],
                rows: rows.map(r => [String(r.x), { a: r.f }, { a: r.F }, { a: rnd(r.h, 2), tol: 0.011 }, { a: rnd(r.H, 2), tol: 0.011 }, { a: rnd(r.h * 100, 1), tol: 0.11 }]),
                footer: ['Total', { a: n }, '', { a: 1, tol: 0.011 }, '', { a: 100, tol: 0.5 }],
                explain: 'Controlá siempre: Σf = n, última F = n, Σh = 1, Σ% = 100.'
              };
            },
            hints: ['Ordená los datos antes de contar.', 'h = f / n; % = h · 100.']
          },
          {
            id: 'pye-2-03', type: 'steps',
            q: 'Leer una tabla: usando la tabla de las horas de sueño (F: 1, 4, 9, 15, 23, 28, 31, 32 para x = 4…11).',
            steps: [
              { q: '¿Cuántos estudiantes durmieron 7 horas o menos?', a: 15, tol: 0, explain: 'Es la F de x = 7: 15.' },
              { q: '¿Cuántos durmieron más de 8 horas?', a: 9, tol: 0, hint: 'Total menos los que durmieron 8 o menos (F de 8).', explain: '32 − 23 = 9.' },
              { q: '¿Qué porcentaje durmió exactamente 8 horas? (1 decimal)', a: 25, tol: 0.1, explain: '8 / 32 = 0,25 → 25%.' },
              { q: '¿Qué porcentaje durmió menos de 6 horas? (2 decimales)', a: 12.5, tol: 0.01, explain: 'Menos de 6 → x ≤ 5 → F = 4. 4/32 = 12,5%.' }
            ],
            explain: '“Como máximo” y “menos de” se leen en la acumulada; “más de” es n menos la acumulada.'
          },
          {
            id: 'pye-2-04', type: 'tf',
            q: 'Marcá V o F.',
            statements: [
              { t: 'La suma de todas las frecuencias relativas es 1.', ok: true, why: 'Σ f/n = n/n = 1.' },
              { t: 'La última frecuencia absoluta acumulada es igual a n.', ok: true, why: 'Al final acumulaste todos los datos.' },
              { t: 'Una frecuencia relativa puede ser 1,2.', ok: false, why: 'h = f/n y f nunca supera n, así que 0 ≤ h ≤ 1.' },
              { t: 'Para una variable cualitativa nominal tiene sentido la frecuencia acumulada.', ok: false, why: 'Acumular exige un orden. En nominal (marcas, colores) el orden es arbitrario, así que F no significa nada.' },
              { t: 'Si h = 0,15 entonces el porcentaje es 15%.', ok: true, why: '% = h · 100.' }
            ]
          },
          {
            id: 'pye-2-05', type: 'table',
            q: 'Actividad 1a: ventas de autos por modelo en una ciudad. Completá f relativa (3 decimales, ±0,002) y %. ¿Tiene sentido F acá?',
            cols: ['Modelo', 'f<sub>i</sub>', 'h<sub>i</sub>', '%'],
            rows: (() => {
              const m = [['FOCUS', 45], ['STRADA', 33], ['VENTO', 29], ['TUCSON', 40], ['KA', 54], ['GOL', 58], ['CORSA', 47], ['COROLLA', 61], ['CIVIC', 37], ['VERSA', 43]];
              const n = 447;
              return m.map(([k, f]) => [k, String(f), { a: rnd(f / n, 3), tol: 0.002 }, { a: rnd(f / n * 100, 1), tol: 0.2 }]);
            })(),
            footer: ['Total', { a: 447 }, { a: 1, tol: 0.005 }, { a: 100, tol: 0.5 }],
            viz: { kind: 'bar', labels: ['FOCUS', 'STRADA', 'VENTO', 'TUCSON', 'KA', 'GOL', 'CORSA', 'COROLLA', 'CIVIC', 'VERSA'], f: [45, 33, 29, 40, 54, 58, 47, 61, 37, 43] },
            hints: ['Primero sumá todas las ventas: n.', 'n = 447.'],
            explain: 'n = 447. Es cualitativa nominal: no se calcula F ni H (no hay orden). Gráficos adecuados: barras o circular.'
          }
        ]
      },

      // ---------------------------------------------------------------- 3
      {
        id: 'pye-3', title: 'Datos agrupados en intervalos e histograma', level: 2,
        lesson: `
<p>Cuando la variable es continua (o discreta con muchos valores) se agrupa en <b>clases</b> [L<sub>i</sub> ; L<sub>s</sub>).</p>
<ol>
<li><b>Rango</b>: R = x<sub>máx</sub> − x<sub>mín</sub></li>
<li><b>Cantidad de clases (Sturges)</b>: k = 1 + 3,322 · log(n), redondeado al entero</li>
<li><b>Amplitud</b>: A = R / k, redondeada <b>hacia arriba</b> (así el último dato entra)</li>
<li>Límites: la primera clase empieza en x<sub>mín</sub> (o un valor redondo un poco menor); cada clase suma A.</li>
<li><b>Marca de clase</b>: x<sub>i</sub> = (L<sub>i</sub> + L<sub>s</sub>) / 2, el valor que representa a toda la clase.</li>
</ol>
<p>Convención de intervalos: <b>cerrado a izquierda, abierto a derecha</b> [150 ; 160): el 160 va a la clase siguiente.</p>
<p>El <b>histograma</b> dibuja barras pegadas (los intervalos son contiguos), con base = amplitud y altura = frecuencia. El <b>polígono de frecuencias</b> une los puntos medios superiores de las barras.</p>`,
        exercises: [
          {
            id: 'pye-3-01', type: 'steps',
            q: 'Armado de clases con datos nuevos.',
            gen: R => {
              const n = R.pick([30, 36, 40, 45, 50, 60]);
              const base = R.pick([400, 150, 20, 1000]);
              const spread = base === 400 ? 380 : base === 150 ? 60 : base === 20 ? 50 : 900;
              const data = R.sample(n, () => base + Math.round((R.float(0, 1, 3) + R.float(0, 1, 3) + R.float(0, 1, 3)) / 3 * spread));
              const mn = Math.min(...data), mx = Math.max(...data), Rg = mx - mn;
              const k = Math.round(1 + 3.322 * Math.log10(n));
              const A = Math.ceil(Rg / k);
              const kRaw = 1 + 3.322 * Math.log10(n);
              return {
                q: `Se registraron ${n} valores:${listHTML(data)}Seguí los pasos para armar las clases con la regla de Sturges.`,
                steps: [
                  { q: 'Valor mínimo', a: mn, tol: 0 },
                  { q: 'Valor máximo', a: mx, tol: 0 },
                  { q: 'Rango R', a: Rg, tol: 0, hint: 'R = máx − mín', explain: `R = ${mx} − ${mn} = ${Rg}` },
                  { q: 'Cantidad de clases k (Sturges, redondeado al entero)', a: k, tol: 0, hint: 'k = 1 + 3,322 · log(n). log es en base 10.', explain: `k = 1 + 3,322 · log(${n}) = ${fmt(kRaw, 2)} ≈ ${k}` },
                  { q: 'Amplitud A (redondeada hacia arriba al entero)', a: A, tol: 0, hint: 'A = R / k y redondeás para arriba.', explain: `A = ${Rg} / ${k} = ${fmt(Rg / k, 2)} → ${A}` },
                  { q: 'Límite superior de la primera clase (empezando en el mínimo)', a: mn + A, tol: 0, explain: `[${mn} ; ${mn + A})` },
                  { q: 'Marca de clase de la primera clase', a: mn + A / 2, tol: 0.01, hint: '(Li + Ls) / 2', explain: `(${mn} + ${mn + A}) / 2 = ${fmt(mn + A / 2, 1)}` }
                ]
              };
            },
            explain: 'Rango → k → A (hacia arriba) → límites → marcas de clase. Con A redondeada hacia arriba, k·A ≥ R y todos los datos entran.'
          },
          {
            id: 'pye-3-02', type: 'steps',
            q: 'Contar por clase y ver tu histograma.',
            gen: R => {
              const n = R.pick([30, 40, 50]);
              const li = R.pick([400, 500]);
              const A = R.pick([50, 60, 80]);
              const k = 6;
              const data = R.sample(n, () => li + Math.floor((R.float(0, 1, 3) + R.float(0, 1, 3)) / 2 * (k * A - 1)));
              const classes = Array.from({ length: k }, (_, i) => [li + i * A, li + (i + 1) * A]);
              const f = classes.map(c => data.filter(x => x >= c[0] && x < c[1]).length);
              const d = { classes, f };
              LAST['pye-3-02'] = d;
              return {
                q: `Vida útil (horas) de ${n} válvulas:${listHTML(data)}Usá las clases [L<sub>i</sub> ; L<sub>s</sub>) de amplitud ${A} empezando en ${li}. Contá cuántos datos caen en cada una. El histograma se arma con tus conteos.`,
                steps: classes.map((c, i) => ({ q: `f de [${c[0]} ; ${c[1]})`, a: f[i], tol: 0, hint: `Contá los datos ≥ ${c[0]} y &lt; ${c[1]}. El ${c[1]} va a la clase siguiente.` }))
                  .concat([{ q: '¿Cuál es la clase modal? (número de clase, 1 a 6)', a: f.indexOf(Math.max(...f)) + 1, tol: 0, alt: f.map((v, i) => v === Math.max(...f) ? i + 1 : null).filter(v => v !== null), explain: 'La de mayor frecuencia.' }]),
                data: d,
                live: vals => viz('hist', { classes, f: classes.map((_, i) => num(vals[i]) || 0) })
              };
            },
            live: (vals, ctx) => { const d = dataOf('pye-3-02', ctx); return d ? viz('hist', { classes: d.classes, f: d.classes.map((_, i) => num(vals[i]) || 0) }) : ''; },
            hints: ['Ordená mentalmente: recorré la lista una vez y hacé palotes por clase.', 'Controlá que la suma de tus f dé n.'],
            explain: 'Si la suma de tus f no da n, te salteaste o contaste dos veces un dato. Los valores que caen justo en un límite van a la clase de la derecha.'
          },
          {
            id: 'pye-3-03', type: 'table',
            q: 'Actividad 2, ej. 2: altura de 500 empleados. Completá marca de clase, F, h (3 decimales ±0,002) y H.',
            cols: ['Altura (cm)', 'x<sub>i</sub>', 'f<sub>i</sub>', 'F<sub>i</sub>', 'h<sub>i</sub>', 'H<sub>i</sub>'],
            rows: grouped(ALT.classes, ALT.f).rows.map(r => [`[${r.li} ; ${r.ls})`, { a: r.mc }, String(r.f), { a: r.F }, { a: rnd(r.h, 3), tol: 0.002 }, { a: rnd(r.H, 3), tol: 0.002 }]),
            footer: ['Total', '', '500', '', { a: 1, tol: 0.003 }, ''],
            viz: { kind: 'hist', classes: ALT.classes, f: ALT.f },
            explain: 'x: 155, 165, 175, 185, 195. F: 78, 223, 452, 492, 500. h: 0,156; 0,290; 0,458; 0,080; 0,016.'
          },
          {
            id: 'pye-3-04', type: 'mc',
            q: 'Con intervalos [150;160), [160;170), ... ¿en qué clase va un empleado que mide exactamente 170 cm?',
            options: [
              { t: '[170 ; 180)', ok: true, why: 'El intervalo es cerrado a la izquierda: incluye el 170.' },
              { t: '[160 ; 170)', ok: false, why: 'Es abierto a la derecha: el 170 no pertenece.' },
              { t: 'En las dos', ok: false, why: 'Cada dato va a una sola clase; si no, la suma de f superaría n.' },
              { t: 'Se descarta', ok: false, why: 'Nunca se descartan datos.' }
            ]
          },
          {
            id: 'pye-3-05', type: 'tf',
            q: 'Histograma vs barras.',
            statements: [
              { t: 'En un histograma las barras van pegadas.', ok: true, why: 'Representa intervalos contiguos de una variable continua.' },
              { t: 'En un histograma el eje horizontal muestra los límites de las clases.', ok: true, why: 'La base de cada barra es el intervalo.' },
              { t: 'La marca de clase es el límite inferior de la clase.', ok: false, why: 'Es el punto medio: (Li + Ls)/2.' },
              { t: 'Más clases siempre es mejor.', ok: false, why: 'Con demasiadas clases quedan muchas vacías o con f = 1 y se pierde la forma. Sturges da un número razonable.' }
            ]
          }
        ]
      },

      // ---------------------------------------------------------------- 4
      {
        id: 'pye-4', title: 'Medidas de tendencia central', level: 2,
        lesson: `
<table>
<tr><th></th><th>Datos sueltos</th><th>Tabla con f<sub>i</sub></th><th>Datos agrupados</th></tr>
<tr><td><b>Media</b> x̄</td><td>Σx / n</td><td>Σ(x<sub>i</sub>·f<sub>i</sub>) / n</td><td>Σ(marca·f<sub>i</sub>) / n</td></tr>
<tr><td><b>Mediana</b> Me</td><td>ordenar; el del medio (posición (n+1)/2). Si n es par, promedio de los dos centrales</td><td>buscar la primera F<sub>i</sub> ≥ n/2</td><td>Me = L<sub>i</sub> + (n/2 − F<sub>i-1</sub>) / f<sub>i</sub> · A</td></tr>
<tr><td><b>Moda</b> Mo</td><td>el valor que más se repite</td><td>el x<sub>i</sub> de mayor f<sub>i</sub></td><td>Mo = L<sub>i</sub> + d<sub>1</sub>/(d<sub>1</sub>+d<sub>2</sub>) · A</td></tr>
</table>
<p>En la moda agrupada: d<sub>1</sub> = f<sub>modal</sub> − f<sub>anterior</sub>, d<sub>2</sub> = f<sub>modal</sub> − f<sub>siguiente</sub>. L<sub>i</sub>, A y F<sub>i-1</sub> son de la <b>clase</b> correspondiente (la mediana o la modal).</p>
<p><b>¿Cuándo la media no representa?</b> Cuando hay valores extremos (un sueldo de $615.879 entre sueldos de $150.000 arrastra la media hacia arriba) o cuando los datos están muy dispersos. En esos casos la mediana es más robusta. Puede haber varias modas (bimodal) o ninguna.</p>`,
        exercises: [
          {
            id: 'pye-4-01', type: 'steps',
            q: `Horas de sueño (Act. 2): ${listHTML(SUENO)}`,
            steps: [
              { q: 'n', a: 32, tol: 0 },
              { q: 'Σx (suma de todos los datos)', a: 241, tol: 0 },
              { q: 'Media (4 decimales)', a: 7.53125, tol: 0.001, explain: '241 / 32 = 7,5313' },
              { q: 'Posiciones centrales: ¿qué posición es la primera? (n par)', a: 16, tol: 0, explain: 'Con n = 32 los centrales son los datos 16 y 17.' },
              { q: 'Mediana', a: 8, tol: 0, hint: 'F acumulada: hasta 7 hay 15 datos, hasta 8 hay 23.', explain: 'Los datos 16 y 17 valen 8 → Me = 8.' },
              { q: 'Moda', a: 8, tol: 0, explain: '8 aparece 8 veces.' }
            ],
            explain: 'Media 7,53 < Me = Mo = 8: hay algunos valores bajos (4, 5) que tiran la media hacia abajo (leve asimetría a izquierda).'
          },
          {
            id: 'pye-4-02', type: 'steps',
            q: 'Actividad 3, ej. 2: notas de tres comisiones de 25 alumnos.<br>' +
              ['A', 'B', 'C'].map(k => `<b>Curso ${k}</b>: nota 1…10 → f = ${CURSO[k].join(', ')}`).join('<br>'),
            steps: [
              { q: 'Media del curso A', a: 6, tol: 0.01, hint: 'Σ(nota · f) / 25', explain: '150 / 25 = 6' },
              { q: 'Mediana del curso A', a: 6, tol: 0, hint: 'Buscá la posición 13 en la acumulada.', explain: 'F: 1, 3, 5, 6, 8, 15 → la posición 13 está en la nota 6.' },
              { q: 'Media del curso B', a: 6, tol: 0.01, explain: '150 / 25 = 6' },
              { q: 'Moda del curso B', a: 6, tol: 0, explain: 'f = 6 en la nota 6 (le sigue el 10 con f = 5).' },
              { q: 'Media del curso C', a: 6, tol: 0.01, explain: '150 / 25 = 6' },
              { q: 'Si los tres tienen media 6, ¿con eso ya sabés en qué curso la media representa mejor?', choices: ['Sí, son iguales', 'No, hay que mirar la dispersión'], a: 1, explain: 'Igual centro no significa igual distribución. B tiene muchos 1 y 10 (muy disperso); C está concentrado en el 6. Eso se ve con cajas o con la varianza (etapas 5 y 6).' }
            ],
            viz: { kind: 'bar', labels: NOTAS.map(String), f: CURSO.B },
            explain: 'Los tres cursos tienen media 6, mediana 6 y moda 6. La diferencia está en la dispersión: varianzas 5,84 (A), 9,52 (B) y 4,16 (C).'
          },
          {
            id: 'pye-4-03', type: 'steps',
            q: 'Actividad 3, problema 3: colesterol de 200 personas (mg/100 ml).<br>[150;170) 10 · [170;190) 55 · [190;210) 70 · [210;230) 45 · [230;250) 20',
            viz: { kind: 'hist', classes: COLE.classes, f: COLE.f },
            steps: [
              { q: 'Σ(marca · f)', a: 40200, tol: 0, hint: 'Marcas: 160, 180, 200, 220, 240.' },
              { q: 'Media', a: 201, tol: 0.01 },
              { q: 'n/2', a: 100, tol: 0 },
              { q: 'Límite inferior de la clase mediana', a: 190, tol: 0, hint: 'Primera clase con F ≥ 100. F: 10, 65, 135...', explain: 'F = 135 en [190;210).' },
              { q: 'Mediana', a: 200, tol: 0.01, hint: 'Me = 190 + (100 − 65)/70 · 20', explain: '190 + 35/70 · 20 = 200' },
              { q: 'd₁ de la clase modal', a: 15, tol: 0, explain: '70 − 55' },
              { q: 'd₂ de la clase modal', a: 25, tol: 0, explain: '70 − 45' },
              { q: 'Moda (2 decimales)', a: 197.5, tol: 0.01, explain: '190 + 15/40 · 20 = 197,5' }
            ],
            explain: 'x̄ = 201, Me = 200, Mo = 197,5. Valores muy cercanos: distribución casi simétrica.'
          },
          {
            id: 'pye-4-04', type: 'steps',
            q: 'Actividad 2, ej. 2: <b>peso</b> de 500 empleados.<br>[50;60) 77 · [60;70) 122 · [70;80) 165 · [80;90) 94 · [90;100) 36 · [100;110) 6',
            viz: { kind: 'hist', classes: PESO.classes, f: PESO.f },
            steps: [
              { q: 'Media (2 decimales)', a: 73.16, tol: 0.01, hint: 'Marcas 55, 65, ..., 105. Σ(x·f) = 36580.' },
              { q: 'Mediana (2 decimales)', a: 73.09, tol: 0.01, hint: 'n/2 = 250; F: 77, 199, 364...', explain: '70 + (250 − 199)/165 · 10 = 73,09' },
              { q: 'Moda (2 decimales)', a: 73.77, tol: 0.01, explain: 'd₁ = 43, d₂ = 71 → 70 + 43/114 · 10 = 73,77' },
              { q: 'Ítem d): si el peso ideal es la media, ¿qué % de empleados está por encima? (1 decimal, interpolando dentro de la clase)', a: 49.8, tol: 0.3, hint: 'De la clase [70;80) está por encima la fracción (80 − 73,16)/10 de sus 165. Sumale las clases siguientes.', explain: '0,684 · 165 ≈ 112,9; + 94 + 36 + 6 = 248,9 → 248,9/500 ≈ 49,8%' }
            ]
          },
          {
            id: 'pye-4-05', type: 'steps',
            q: 'Media, mediana y moda con datos nuevos.',
            gen: R => {
              const n = R.pick([7, 8, 9, 10, 11, 12]);
              const data = R.sample(n, () => R.int(1, 20));
              if (R.int(0, 1)) data[R.int(0, n - 1)] = data[0];
              const mo = modes(data);
              return {
                q: `Datos: ${listHTML(data)}`,
                steps: [
                  { q: 'Media (2 decimales)', a: rnd(mean(data), 2), tol: 0.01 },
                  { q: 'Mediana', a: median(data), tol: 0.01, hint: n % 2 ? `n impar: posición (n+1)/2 = ${(n + 1) / 2} de los datos ordenados.` : `n par: promedio de las posiciones ${n / 2} y ${n / 2 + 1} ordenadas.`, explain: `Ordenados: ${sorted(data).join(', ')}` },
                  mo.length === 1 && Math.max(...freqRows(data).map(r => r.f)) > 1
                    ? { q: 'Moda', a: mo[0], tol: 0 }
                    : { q: '¿Cuántas modas hay? (0 si todos se repiten igual)', a: Math.max(...freqRows(data).map(r => r.f)) === 1 ? 0 : mo.length, tol: 0, explain: Math.max(...freqRows(data).map(r => r.f)) === 1 ? 'Ningún valor se repite: no hay moda.' : `Modas: ${mo.join(', ')}` }
                ]
              };
            },
            explain: 'Media: suma/n. Mediana: siempre ordenar primero. Moda: mayor frecuencia (puede no existir o haber varias).'
          },
          {
            id: 'pye-4-06', type: 'mc',
            q: 'Actividad 1, ej. 5: sueldos de una empresa entre $143.500 y $615.879, la mayoría cerca de $200.000 y unos pocos gerentes por encima de $500.000. ¿Qué medida representa mejor el sueldo “típico”?',
            options: [
              { t: 'La mediana', ok: true, why: 'No la afectan los valores extremos: solo depende del dato del medio.' },
              { t: 'La media', ok: false, why: 'Los sueldos altísimos la arrastran hacia arriba: queda por encima de lo que cobra la mayoría.' },
              { t: 'El rango', ok: false, why: 'El rango es una medida de dispersión, no de centro.' },
              { t: 'Da lo mismo', ok: false, why: 'Con asimetría fuerte, media y mediana difieren bastante.' }
            ]
          },
          {
            id: 'pye-4-07', type: 'tf',
            q: 'Conceptos.',
            statements: [
              { t: 'Si x̄ > Me la distribución suele ser asimétrica a derecha (cola larga hacia valores altos).', ok: true, why: 'Los valores altos tiran la media hacia arriba.' },
              { t: 'La mediana se puede calcular sin ordenar los datos.', ok: false, why: 'Siempre hay que ordenar.' },
              { t: 'La moda se puede calcular para variables cualitativas.', ok: true, why: 'Es la categoría más frecuente (ej. la marca más vendida). Media y mediana no.' },
              { t: 'La media siempre es uno de los datos.', ok: false, why: 'Ej.: media de 1 y 2 es 1,5.' },
              { t: 'En datos agrupados, la media calculada con marcas de clase es una aproximación.', ok: true, why: 'Se supone que todos los datos de la clase valen la marca.' }
            ]
          }
        ]
      },

      // ---------------------------------------------------------------- 5
      {
        id: 'pye-5', title: 'Cuartiles y diagrama de caja', level: 2,
        lesson: `
<p>Los <b>cuartiles</b> dividen los datos ordenados en 4 partes con igual cantidad: Q<sub>1</sub> (25%), Q<sub>2</sub> = Me (50%), Q<sub>3</sub> (75%).</p>
<p><b>Método de posición</b> (el que usamos): Q<sub>k</sub> está en la posición k·(n+1)/4. Si da con decimales, se interpola: posición 3,25 → x<sub>3</sub> + 0,25·(x<sub>4</sub> − x<sub>3</sub>).</p>
<p><b>Método de Tukey</b> (calculadoras y muchos libros): Q<sub>1</sub> = mediana de la mitad inferior y Q<sub>3</sub> = mediana de la mitad superior. Puede dar un valor algo distinto. El juego acepta los dos y te dice cuál usaste.</p>
<p><b>Cinco números</b>: mín, Q<sub>1</sub>, Me, Q<sub>3</sub>, máx. <b>RIC</b> = Q<sub>3</sub> − Q<sub>1</sub> (el 50% central).</p>
<p><b>Atípicos</b>: datos menores que Q<sub>1</sub> − 1,5·RIC o mayores que Q<sub>3</sub> + 1,5·RIC. Se dibujan como puntos y el bigote llega hasta el último dato no atípico.</p>
<p>Cómo leer cajas: caja corta = datos concentrados (la media representa bien); mediana descentrada en la caja = asimetría; cajas comparadas solo si están <b>en la misma escala</b>.</p>`,
        exercises: [
          {
            id: 'pye-5-01', type: 'steps',
            q: 'Cinco números y tu caja (datos nuevos).',
            gen: R => {
              const n = R.pick([9, 10, 11, 12, 13, 15]);
              const data = R.sample(n, () => R.int(10, 40));
              if (R.int(0, 1)) data[R.int(0, n - 1)] = R.int(70, 95);
              const s = sorted(data), q1 = qPos(data, 1), q3 = qPos(data, 3), me = median(data), T = qTukey(data);
              const ric = q3 - q1, ls = q3 + 1.5 * ric, li = q1 - 1.5 * ric;
              const atip = s.filter(x => x > ls || x < li);
              const d = { five: [s[0], q1, me, q3, s[n - 1]] };
              LAST['pye-5-01'] = d;
              const note = 'Lo calculaste con el método de Tukey (mediana de cada mitad). Con el método de posición k(n+1)/4 da ';
              return {
                q: `Datos: ${listHTML(data)}Ordenalos primero (n = ${n}). Q con 2 decimales.`,
                steps: [
                  { q: 'Mínimo', a: s[0], tol: 0 },
                  { q: 'Q₁', a: rnd(q1, 2), tol: 0.01, alt: [rnd(T.q1, 2)], altNote: note + fmt(q1), hint: `Posición (n+1)/4 = ${fmt((n + 1) / 4)}`, explain: `Ordenados: ${s.join(', ')}. Posición ${fmt((n + 1) / 4)} → ${fmt(q1)}. (Tukey: ${fmt(T.q1)})` },
                  { q: 'Mediana', a: me, tol: 0.01, hint: `Posición (n+1)/2 = ${fmt((n + 1) / 2)}` },
                  { q: 'Q₃', a: rnd(q3, 2), tol: 0.01, alt: [rnd(T.q3, 2)], altNote: note + fmt(q3), hint: `Posición 3(n+1)/4 = ${fmt(3 * (n + 1) / 4)}`, explain: `Posición ${fmt(3 * (n + 1) / 4)} → ${fmt(q3)}. (Tukey: ${fmt(T.q3)})` },
                  { q: 'Máximo', a: s[n - 1], tol: 0 },
                  { q: 'RIC = Q₃ − Q₁', a: rnd(ric, 2), tol: 0.01, alt: [rnd(T.q3 - T.q1, 2)], altNote: 'Con cuartiles de Tukey.' },
                  { q: 'Límite superior para atípicos Q₃ + 1,5·RIC', a: rnd(ls, 2), tol: 0.02, alt: [rnd(T.q3 + 1.5 * (T.q3 - T.q1), 2)], altNote: 'Con cuartiles de Tukey.' },
                  { q: '¿Cuántos datos atípicos hay?', a: atip.length, tol: 0, explain: atip.length ? `Atípicos: ${atip.join(', ')}. El bigote termina en el último dato no atípico y estos se marcan como puntos.` : 'Ninguno: los bigotes llegan al mínimo y al máximo.' }
                ],
                data: d,
                live: vals => liveBox(vals, d)
              };
            },
            live: (vals, ctx) => liveBox(vals, dataOf('pye-5-01', ctx)),
            explain: 'Siempre: ordenar → posiciones → interpolar si hace falta → RIC → límites 1,5·RIC.'
          },
          {
            id: 'pye-5-02', type: 'steps',
            q: 'Actividad 3, ej. 2 b): cajas de las tres comisiones (n = 25; con n = 25 las posiciones son 6,5 / 13 / 19,5).<br>' +
              ['A', 'B', 'C'].map(k => `<b>Curso ${k}</b>: nota 1…10 → f = ${CURSO[k].join(', ')}`).join('<br>'),
            viz: {
              kind: 'box', series: ['A', 'B', 'C'].map(k => {
                const d = []; CURSO[k].forEach((f, i) => { for (let j = 0; j < f; j++) d.push(i + 1); });
                return { name: 'Curso ' + k, five: [d[0], qPos(d, 1), median(d), qPos(d, 3), d[24]] };
              })
            },
            steps: (() => {
              const out = [];
              ['A', 'B', 'C'].forEach(k => {
                const d = []; CURSO[k].forEach((f, i) => { for (let j = 0; j < f; j++) d.push(i + 1); });
                const T = qTukey(d);
                out.push({ q: `Curso ${k}: Q₁`, a: qPos(d, 1), tol: 0.01, alt: [T.q1], altNote: 'Método de Tukey.' });
                out.push({ q: `Curso ${k}: Q₃`, a: qPos(d, 3), tol: 0.01, alt: [T.q3], altNote: 'Método de Tukey.' });
              });
              out.push({ q: '¿En qué comisión la media es más representativa?', choices: ['A', 'B', 'C'], a: 2, explain: 'C tiene la caja más angosta (RIC = 2,5, contra 3,5 de A y 5,5 de B): los datos están concentrados alrededor del 6.' });
              return out;
            })(),
            explain: 'A: Q₁ = 4,5, Q₃ = 8 · B: Q₁ = 3,5, Q₃ = 9 · C: Q₁ = 5, Q₃ = 7,5 (con n = 25 ambos métodos coinciden). La caja más corta indica menor dispersión.'
          },
          {
            id: 'pye-5-03', type: 'mc',
            q: 'Mirando un diagrama de caja, la mediana está muy cerca de Q₁ y el bigote derecho es mucho más largo que el izquierdo. La distribución es:',
            options: [
              { t: 'Asimétrica a derecha (positiva)', ok: true, why: 'La parte alta está más estirada: hay valores grandes alejados.' },
              { t: 'Asimétrica a izquierda', ok: false, why: 'Sería al revés: mediana cerca de Q₃ y bigote izquierdo largo.' },
              { t: 'Simétrica', ok: false, why: 'Simétrica tendría la mediana al centro de la caja y bigotes parecidos.' },
              { t: 'No se puede saber con una caja', ok: false, why: 'La posición de la mediana y el largo de los bigotes muestran la asimetría.' }
            ]
          },
          {
            id: 'pye-5-04', type: 'tf',
            q: 'Diagrama de caja.',
            statements: [
              { t: 'Entre Q₁ y Q₃ está el 50% central de los datos.', ok: true, why: '75% − 25% = 50%.' },
              { t: 'Cada bigote contiene el 25% de los datos (sin contar atípicos).', ok: true, why: 'Del mínimo a Q₁ hay 25%, de Q₃ al máximo otro 25%.' },
              { t: 'La caja muestra la media.', ok: false, why: 'La línea dentro de la caja es la mediana. Algunos programas agregan la media con una cruz, pero no es parte de la caja.' },
              { t: 'Para comparar cajas de distintos grupos deben estar en la misma escala.', ok: true, why: 'Si no, los tamaños no se pueden comparar visualmente.' },
              { t: 'Para el colesterol agrupado en 5 clases (Act. 3 problema 3) el histograma es más adecuado que la caja.', ok: true, why: 'Con datos ya agrupados no conocés los valores individuales; el histograma muestra la forma directamente.' }
            ]
          }
        ]
      },

      // ---------------------------------------------------------------- 6
      {
        id: 'pye-6', title: 'Medidas de dispersión', level: 2,
        lesson: `
<p>Dos grupos pueden tener la misma media y distribuciones muy distintas. Las medidas de dispersión miden <b>cuánto se alejan los datos de la media</b>.</p>
<table>
<tr><th>Medida</th><th>Fórmula</th><th>Comentario</th></tr>
<tr><td>Rango</td><td>máx − mín</td><td>muy sensible a extremos</td></tr>
<tr><td>Varianza poblacional</td><td>σ² = Σ(x − x̄)² / n</td><td>si los datos son <b>toda</b> la población</td></tr>
<tr><td>Varianza muestral</td><td>s² = Σ(x − x̄)² / (n − 1)</td><td>si los datos son una <b>muestra</b> (corrige el sesgo)</td></tr>
<tr><td>Con frecuencias</td><td>Σ f·(x − x̄)² / n &nbsp;o&nbsp; Σf·x²/n − x̄²</td><td>en agrupados, x = marca de clase</td></tr>
<tr><td>Desvío estándar</td><td>σ = √σ² (o s = √s²)</td><td>en las mismas unidades que los datos</td></tr>
<tr><td>Coeficiente de variación</td><td>CV = σ / x̄ · 100%</td><td>sin unidades: compara grupos con medias distintas</td></tr>
</table>
<p>Regla práctica: CV &lt; 10% poca variación (media muy representativa), 10–30% moderada, &gt; 30% alta.</p>`,
        exercises: [
          {
            id: 'pye-6-01', type: 'steps',
            q: 'Dispersión paso a paso (datos nuevos).',
            gen: R => {
              const n = R.int(5, 8);
              const data = R.sample(n, () => R.int(2, 20));
              const m = mean(data), vp = varPop(data), vs = varSam(data);
              return {
                q: `Datos: ${listHTML(data)}Usá 2 decimales.`,
                steps: [
                  { q: 'Media', a: rnd(m, 2), tol: 0.01 },
                  { q: 'Rango', a: Math.max(...data) - Math.min(...data), tol: 0 },
                  { q: 'Σ(x − x̄)²', a: rnd(vp * n, 2), tol: 0.05, hint: 'Restá la media a cada dato, elevá al cuadrado y sumá.', explain: data.map(x => `(${x} − ${fmt(m)})² = ${fmt((x - m) ** 2)}`).join('<br>') },
                  { q: 'Varianza (considerá los datos como población, ÷ n)', a: rnd(vp, 2), tol: 0.02, alt: [rnd(vs, 2)], altNote: `Dividiste por n − 1: esa es la varianza muestral s² = ${fmt(vs)}. La poblacional es ${fmt(vp)}.` },
                  { q: 'Desvío estándar poblacional', a: rnd(Math.sqrt(vp), 2), tol: 0.02, alt: [rnd(Math.sqrt(vs), 2)], altNote: `Ese es el desvío muestral s = ${fmt(Math.sqrt(vs))}.` },
                  { q: 'Coeficiente de variación (%) con el desvío poblacional', a: rnd(Math.sqrt(vp) / m * 100, 2), tol: 0.1, alt: [rnd(Math.sqrt(vs) / m * 100, 2)], altNote: 'Con el desvío muestral.' }
                ]
              };
            },
            explain: 'Varianza: promedio de los desvíos al cuadrado. Desvío: raíz de la varianza. CV: desvío relativo a la media.'
          },
          {
            id: 'pye-6-02', type: 'steps',
            q: 'Actividad 4, ej. 6: empresa 1 sueldo promedio $90.000 con desviación $10.000; empresa 2 promedio $98.000 con desviación $15.000. ¿Dónde hay mayor variación?',
            steps: [
              { q: 'CV empresa 1 (%) con 2 decimales', a: 11.11, tol: 0.01, explain: '10000 / 90000 · 100 = 11,11%' },
              { q: 'CV empresa 2 (%) con 2 decimales', a: 15.31, tol: 0.01, explain: '15000 / 98000 · 100 = 15,31%' },
              { q: '¿En cuál hay mayor variación relativa?', choices: ['Empresa 1', 'Empresa 2', 'Igual'], a: 1 },
              { q: '¿Por qué no alcanza con comparar los desvíos directamente?', choices: ['Porque las medias son distintas y el desvío depende de la escala', 'Porque el desvío siempre es menor que la media', 'Sí alcanza'], a: 0, explain: 'El CV relativiza el desvío a la media. Acá coincide con comparar desvíos, pero en general puede no coincidir.' }
            ]
          },
          {
            id: 'pye-6-03', type: 'steps',
            q: 'Actividad 3, ej. 2 (curso B): nota 1…10 → f = 4, 1, 1, 1, 2, 6, 1, 2, 2, 5. Media = 6.',
            steps: [
              { q: 'Σ f·x²', a: 1138, tol: 0, hint: '4·1² + 1·2² + 1·3² + ...' },
              { q: 'Σf·x²/n', a: 45.52, tol: 0.01 },
              { q: 'Varianza poblacional = Σf·x²/n − x̄²', a: 9.52, tol: 0.01, alt: [9.92], altNote: 'Ese valor es la muestral (÷ 24).' },
              { q: 'Desvío (2 decimales)', a: 3.09, tol: 0.01, alt: [3.15], altNote: 'Desvío muestral.' },
              { q: 'CV (%) con 1 decimal', a: 51.4, tol: 0.2, alt: [52.5], altNote: 'Con desvío muestral.', explain: '3,09/6 ≈ 51,4%: dispersión alta, la media 6 no representa al curso B.' }
            ]
          },
          {
            id: 'pye-6-04', type: 'mc',
            q: '¿Cuándo se divide por n − 1 en lugar de n?',
            options: [
              { t: 'Cuando los datos son una muestra y queremos estimar la varianza de la población', ok: true, why: 'La muestra tiende a subestimar la dispersión real; dividir por n − 1 lo corrige.' },
              { t: 'Cuando n es impar', ok: false, why: 'La paridad no tiene nada que ver.' },
              { t: 'Siempre que los datos estén agrupados', ok: false, why: 'Agrupar no cambia el criterio población/muestra.' },
              { t: 'Nunca; es un error de algunos libros', ok: false, why: 'Es la varianza muestral (insesgada). Es estándar.' }
            ]
          },
          {
            id: 'pye-6-05', type: 'tf',
            q: 'Propiedades.',
            statements: [
              { t: 'La varianza nunca es negativa.', ok: true, why: 'Es una suma de cuadrados.' },
              { t: 'Si a todos los datos les sumo 5, la varianza aumenta 5.', ok: false, why: 'Desplazar los datos no cambia la distancia a la media: la varianza queda igual.' },
              { t: 'Si multiplico todos los datos por 2, el desvío se duplica.', ok: true, why: 'El desvío está en las unidades de los datos; la varianza se multiplica por 4.' },
              { t: 'Las unidades de la varianza de alturas en cm son cm².', ok: true, why: 'Por eso se usa el desvío para interpretar.' }
            ]
          }
        ]
      },

      // ---------------------------------------------------------------- 7
      {
        id: 'pye-7', title: 'Muestreo', level: 1,
        lesson: `
<p>Se trabaja con muestras porque estudiar toda la población es caro, lento o imposible (pruebas destructivas). Para que las conclusiones valgan, la muestra debe ser <b>representativa</b>.</p>
<ul>
<li><b>Aleatorio simple</b>: todos tienen la misma probabilidad de salir (sorteo).</li>
<li><b>Sistemático</b>: se elige uno al azar y luego cada k = N/n elementos.</li>
<li><b>Estratificado</b>: la población se divide en grupos (estratos: sexo, edad, curso) y se toma de cada uno una parte <b>proporcional</b> a su tamaño.</li>
<li><b>Por conglomerados</b>: se sortean grupos enteros (escuelas, manzanas) y se estudian todos sus integrantes.</li>
<li><b>No probabilístico</b> (por conveniencia, voluntarios): rápido pero sesgado.</li>
</ul>
<p>Estratificado proporcional: n<sub>estrato</sub> = n · N<sub>estrato</sub> / N. Redondeá al entero más cercano y controlá que sumen n.</p>`,
        exercises: [
          {
            id: 'pye-7-01', type: 'steps',
            q: 'Actividad 4, ej. 2: población de 5.000.000 votantes, 2.900.000 mujeres. Muestra de 3000 personas.',
            steps: [
              { q: 'Proporción de mujeres en la población (2 decimales)', a: 0.58, tol: 0.001 },
              { q: 'Mujeres en la muestra', a: 1740, tol: 0, explain: '3000 · 0,58 = 1740' },
              { q: 'Hombres en la muestra', a: 1260, tol: 0, explain: '3000 − 1740' },
              { q: '¿Qué tipo de muestreo es?', choices: ['Aleatorio simple', 'Estratificado proporcional', 'Conglomerados', 'Sistemático'], a: 1 }
            ]
          },
          {
            id: 'pye-7-02', type: 'steps',
            q: 'Estratificado con datos nuevos.',
            gen: R => {
              const N = R.pick([800, 1000, 1250, 1500, 2400]);
              const v = R.int(Math.round(N * 0.35), Math.round(N * 0.6));
              const n = R.pick([50, 80, 100, 120]);
              const nv = Math.round(n * v / N);
              return {
                q: `Un colegio tiene ${N} alumnos, de los cuales ${v} son varones. Se quiere una muestra representativa de ${n} alumnos (estilo Act. 4, ej. 3).`,
                steps: [
                  { q: 'Mujeres en la población', a: N - v, tol: 0 },
                  { q: 'Varones en la muestra (redondeado)', a: nv, tol: 0, hint: 'n · varones / N', explain: `${n} · ${v}/${N} = ${fmt(n * v / N)} ≈ ${nv}` },
                  { q: 'Mujeres en la muestra', a: n - nv, tol: 0, explain: 'Completás hasta n para que sumen exacto.' },
                  { q: '¿Cómo elegís a los varones dentro de su estrato?', choices: ['Los primeros de la lista', 'Al azar (sorteo) entre todos los varones', 'Los que se ofrezcan'], a: 1, explain: 'Dentro de cada estrato la selección es aleatoria.' }
                ]
              };
            }
          },
          {
            id: 'pye-7-03', type: 'match',
            q: 'Uní cada situación con el tipo de muestreo.',
            pairs: [
              { l: 'Se sortean 5 escuelas y se encuesta a todos sus alumnos', r: 'Conglomerados' },
              { l: 'De una lista de 1000 se elige uno al azar entre los 10 primeros y luego cada 10', r: 'Sistemático' },
              { l: 'Se sortean 100 DNI de todo el padrón', r: 'Aleatorio simple' },
              { l: 'Se toma el 58% de mujeres y 42% de varones como en la población', r: 'Estratificado' },
              { l: 'Se encuesta a quienes pasan por la puerta del cine', r: 'Por conveniencia' }
            ]
          }
        ]
      },

      // ---------------------------------------------------------------- 8
      {
        id: 'pye-8', title: 'Análisis combinatorio', level: 2,
        lesson: `
<p><b>Principio multiplicativo</b>: si una tarea tiene etapas con a, b, c opciones, hay a·b·c formas.</p>
<p>Dos preguntas deciden la fórmula: <b>¿importa el orden?</b> y <b>¿se pueden repetir elementos?</b></p>
<table>
<tr><th></th><th>Importa el orden</th><th>No importa el orden</th></tr>
<tr><td>Sin repetición</td><td>Variaciones V(n,k) = n! / (n−k)!<br>Permutaciones P<sub>n</sub> = n! (si k = n)</td><td>Combinaciones C(n,k) = n! / (k!·(n−k)!)</td></tr>
<tr><td>Con repetición</td><td>VR(n,k) = n<sup>k</sup></td><td>CR(n,k) = C(n+k−1, k)</td></tr>
</table>
<p>Permutaciones con elementos repetidos (ej. letras de una palabra): n! / (a!·b!·…).</p>
<p>Ejemplos: podio de 3 entre 10 corredores → importa el orden → V(10,3) = 720. Comisión de 3 entre 10 personas → no importa → C(10,3) = 120. Contraseña de 4 dígitos → con repetición y orden → 10⁴.</p>`,
        exercises: [
          {
            id: 'pye-8-01', type: 'classify',
            q: '¿Qué fórmula corresponde?',
            cats: ['Variación', 'Permutación', 'Combinación', 'Variación con repetición'],
            items: [
              { t: 'Elegir presidente, secretario y tesorero entre 12 socios', c: 0, why: 'Importa el orden (cargos distintos), sin repetir, k < n.' },
              { t: 'Formar un equipo de 5 entre 12 jugadores', c: 2, why: 'No importa el orden.' },
              { t: 'Ordenar 6 libros en un estante', c: 1, why: 'Se ordenan todos: 6!.' },
              { t: 'Patentes con 3 letras (26) en cualquier orden y repitiendo', c: 3, why: '26³.' },
              { t: 'Elegir 2 sabores de helado distintos entre 8 para un cucurucho', c: 2, why: 'Da lo mismo cuál va arriba: no importa el orden.' },
              { t: 'Cantidad de PIN de 4 dígitos', c: 3, why: '10⁴: se repiten y el orden importa.' }
            ]
          },
          {
            id: 'pye-8-02', type: 'steps',
            q: 'Contá (datos nuevos).',
            gen: R => {
              const n = R.int(6, 12), k = R.int(2, 4);
              const m = R.int(3, 6);
              return {
                q: `Hay ${n} alumnos en un grupo.`,
                steps: [
                  { q: `¿De cuántas formas se puede elegir un delegado, un subdelegado y un secretario? (k = 3)`, a: perm(n, 3), tol: 0, hint: 'Cargos distintos: importa el orden.', explain: `V(${n},3) = ${n}·${n - 1}·${n - 2} = ${perm(n, 3)}` },
                  { q: `¿Cuántas comisiones de ${k} alumnos se pueden formar?`, a: comb(n, k), tol: 0, hint: 'En una comisión no hay orden.', explain: `C(${n},${k}) = ${comb(n, k)}` },
                  { q: `¿De cuántas formas se sientan ${m} de ellos en ${m} sillas en fila (ya elegidos)?`, a: fact(m), tol: 0, explain: `${m}! = ${fact(m)}` },
                  { q: `Un examen de ${k + 2} preguntas de V/F: ¿cuántas formas de responder hay?`, a: Math.pow(2, k + 2), tol: 0, explain: `2^${k + 2}` }
                ]
              };
            }
          },
          {
            id: 'pye-8-03', type: 'steps',
            q: 'Anagramas y casos especiales.',
            steps: [
              { q: '¿Cuántos anagramas tiene la palabra ROMA?', a: 24, tol: 0, explain: '4! = 24' },
              { q: '¿Y la palabra CASA? (la A se repite 2 veces)', a: 12, tol: 0, explain: '4!/2! = 12' },
              { q: '¿Y ESTADISTICA? (11 letras: S×2, T×2, A×2, I×2)', a: 2494800, tol: 0, hint: '11! / (2!·2!·2!·2!)', explain: '39.916.800 / 16 = 2.494.800' },
              { q: 'Un menú: 3 entradas, 4 platos y 2 postres. ¿Cuántos menús distintos?', a: 24, tol: 0, explain: 'Principio multiplicativo: 3·4·2' }
            ]
          },
          {
            id: 'pye-8-04', type: 'mc',
            q: 'C(10,3) y C(10,7):',
            options: [
              { t: 'Son iguales (120)', ok: true, why: 'Elegir 3 que entran es lo mismo que elegir 7 que quedan afuera: C(n,k) = C(n,n−k).' },
              { t: 'C(10,7) es mayor', ok: false, why: 'Calculalo: 10!/(7!·3!) = 120, igual que C(10,3).' },
              { t: 'C(10,3) = 720', ok: false, why: '720 es V(10,3): ahí sí importa el orden. C divide además por 3! = 6.' },
              { t: 'No se pueden comparar', ok: false, why: 'Son números concretos.' }
            ]
          }
        ]
      },

      // ---------------------------------------------------------------- 9
      {
        id: 'pye-9', title: 'Probabilidad', level: 3,
        lesson: `
<p><b>Laplace</b> (casos equiprobables): P(A) = casos favorables / casos posibles. Siempre 0 ≤ P ≤ 1.</p>
<ul>
<li><b>Complemento</b>: P(Ā) = 1 − P(A). Útil para “al menos uno”.</li>
<li><b>Unión</b>: P(A ∪ B) = P(A) + P(B) − P(A ∩ B). Si son <b>mutuamente excluyentes</b> (no pueden pasar juntos) P(A ∩ B) = 0.</li>
<li><b>Condicional</b>: P(A | B) = P(A ∩ B) / P(B). “Sabiendo que pasó B”.</li>
<li><b>Independencia</b>: A y B independientes si P(A ∩ B) = P(A)·P(B) (equivale a P(A|B) = P(A)).</li>
<li><b>Probabilidad total</b>: P(B) = Σ P(A<sub>i</sub>)·P(B | A<sub>i</sub>) (sumar las ramas del árbol que terminan en B).</li>
<li><b>Bayes</b>: P(A<sub>i</sub> | B) = P(A<sub>i</sub>)·P(B | A<sub>i</sub>) / P(B) (una rama dividido todas las ramas que llegan a B).</li>
</ul>
<p>No confundir excluyentes con independientes: dos sucesos excluyentes con probabilidad positiva <b>nunca</b> son independientes (si pasa uno, el otro seguro no pasa).</p>`,
        exercises: [
          {
            id: 'pye-9-01', type: 'steps',
            q: 'Se tiran dos dados equilibrados.',
            steps: [
              { q: 'Casos posibles', a: 36, tol: 0 },
              { q: 'P(suma = 7) como fracción decimal (3 decimales)', a: 0.167, tol: 0.001, hint: 'Pares: (1,6), (2,5), ..., (6,1).', explain: '6/36 = 0,167' },
              { q: 'P(suma ≥ 10) (3 decimales)', a: 0.167, tol: 0.001, explain: 'Suma 10: 3 casos, 11: 2, 12: 1 → 6/36' },
              { q: 'P(al menos un 6) (3 decimales)', a: 0.306, tol: 0.001, hint: 'Complemento: ningún 6 = (5/6)².', explain: '1 − 25/36 = 11/36 = 0,306' },
              { q: 'P(suma = 8 | el primer dado es 3) (3 decimales)', a: 0.167, tol: 0.001, explain: 'Sabiendo que el primero es 3, el segundo debe ser 5: 1/6.' }
            ]
          },
          {
            id: 'pye-9-02', type: 'steps',
            q: 'Tabla de contingencia (datos nuevos).',
            gen: R => {
              const a = R.int(20, 60), b = R.int(10, 50), c = R.int(15, 55), d = R.int(10, 45);
              const n = a + b + c + d;
              return {
                q: `Encuesta a ${n} estudiantes:<table><tr><th></th><th>Trabaja</th><th>No trabaja</th></tr><tr><th>Aprobó</th><td>${a}</td><td>${b}</td></tr><tr><th>No aprobó</th><td>${c}</td><td>${d}</td></tr></table>Usá 3 decimales.`,
                steps: [
                  { q: 'P(aprobó)', a: rnd((a + b) / n, 3), tol: 0.002 },
                  { q: 'P(trabaja)', a: rnd((a + c) / n, 3), tol: 0.002 },
                  { q: 'P(aprobó y trabaja)', a: rnd(a / n, 3), tol: 0.002 },
                  { q: 'P(aprobó o trabaja)', a: rnd((a + b + c) / n, 3), tol: 0.002, hint: 'P(A)+P(T)−P(A∩T)' },
                  { q: 'P(aprobó | trabaja)', a: rnd(a / (a + c), 3), tol: 0.002, hint: 'Mirá solo la columna “Trabaja”.', explain: `${a}/${a + c}` },
                  { q: '¿Son independientes “aprobó” y “trabaja”? (comparar P(A|T) con P(A))', choices: ['Sí', 'No'], a: Math.abs(a / (a + c) - (a + b) / n) < 0.005 ? 0 : 1, explain: `P(A|T) = ${fmt(a / (a + c), 3)} vs P(A) = ${fmt((a + b) / n, 3)}. Si difieren, no son independientes.` }
                ]
              };
            }
          },
          {
            id: 'pye-9-03', type: 'steps',
            q: 'Árbol y Bayes (datos nuevos).',
            gen: R => {
              const p1 = R.pick([0.5, 0.6, 0.3, 0.45]), p2 = rnd(1 - p1, 2);
              const d1 = R.pick([0.02, 0.03, 0.05]), d2 = R.pick([0.04, 0.06, 0.08]);
              const pd = p1 * d1 + p2 * d2;
              return {
                q: `Una fábrica tiene dos máquinas. La M1 produce el ${fmt(p1 * 100, 0)}% de las piezas y la M2 el ${fmt(p2 * 100, 0)}%. Son defectuosas el ${fmt(d1 * 100, 0)}% de las de M1 y el ${fmt(d2 * 100, 0)}% de las de M2. Se elige una pieza al azar. 4 decimales.`,
                steps: [
                  { q: 'P(M1 y defectuosa)', a: rnd(p1 * d1, 4), tol: 0.0002, explain: `${p1} · ${d1}` },
                  { q: 'P(M2 y defectuosa)', a: rnd(p2 * d2, 4), tol: 0.0002 },
                  { q: 'P(defectuosa) — probabilidad total', a: rnd(pd, 4), tol: 0.0002, explain: 'Suma de las dos ramas que terminan en “defectuosa”.' },
                  { q: 'Bayes: P(M1 | defectuosa)', a: rnd(p1 * d1 / pd, 4), tol: 0.001, explain: `${fmt(p1 * d1, 4)} / ${fmt(pd, 4)}` },
                  { q: 'P(no defectuosa)', a: rnd(1 - pd, 4), tol: 0.0002 }
                ]
              };
            }
          },
          {
            id: 'pye-9-04', type: 'tf',
            q: 'Conceptos.',
            statements: [
              { t: 'Si A y B son mutuamente excluyentes, P(A ∪ B) = P(A) + P(B).', ok: true, why: 'Porque P(A ∩ B) = 0.' },
              { t: 'Excluyentes e independientes significan lo mismo.', ok: false, why: 'Excluyentes: no pueden pasar juntos. Independientes: uno no cambia la probabilidad del otro. Con P > 0 son incompatibles entre sí.' },
              { t: 'P(A | B) siempre es igual a P(B | A).', ok: false, why: 'P(fiebre | gripe) es alta; P(gripe | fiebre) no tanto. Bayes las relaciona.' },
              { t: 'P(al menos uno) = 1 − P(ninguno).', ok: true, why: 'Son complementarios.' },
              { t: 'Una probabilidad puede valer 1,3 si el suceso es muy probable.', ok: false, why: 'Siempre entre 0 y 1.' }
            ]
          },
          {
            id: 'pye-9-05', type: 'mc',
            q: 'Una urna tiene 5 bolas rojas y 3 azules. Se sacan 2 <b>sin reposición</b>. P(las dos rojas) =',
            options: [
              { t: '5/8 · 4/7 = 20/56 ≈ 0,357', ok: true, why: 'Después de sacar una roja quedan 4 rojas de 7.' },
              { t: '5/8 · 5/8 ≈ 0,391', ok: false, why: 'Eso sería con reposición.' },
              { t: '5/8 + 4/7', ok: false, why: '“Y” en sucesos sucesivos se multiplica, no se suma (y da más de 1).' },
              { t: 'C(5,2)/C(8,3)', ok: false, why: 'Se sacan 2, no 3: sería C(5,2)/C(8,2) = 10/28, que da lo mismo que la correcta.' }
            ]
          }
        ]
      },

      // ---------------------------------------------------------------- 10
      {
        id: 'pye-10', title: 'Variables aleatorias y distribuciones', level: 3,
        lesson: `
<p>Una <b>variable aleatoria</b> asigna un número a cada resultado de un experimento. Discreta (n.º de caras) o continua (tiempo de espera).</p>
<p><b>Esperanza</b> E(X) = Σ x·P(x) (la media a largo plazo). <b>Varianza</b> V(X) = Σ x²·P(x) − E(X)².</p>
<h4>Binomial B(n, p)</h4>
<p>n ensayos independientes, cada uno con éxito de probabilidad p. X = cantidad de éxitos.</p>
<p>P(X = k) = C(n,k) · p<sup>k</sup> · (1−p)<sup>n−k</sup> &nbsp;·&nbsp; E(X) = n·p &nbsp;·&nbsp; V(X) = n·p·(1−p)</p>
<h4>Normal N(μ, σ)</h4>
<p>Campana simétrica alrededor de μ. Se estandariza con <b>z = (x − μ) / σ</b> y se busca en la tabla Φ(z) = P(Z ≤ z).</p>
<ul><li>P(X ≤ x) = Φ(z) · P(X ≥ x) = 1 − Φ(z) · P(a ≤ X ≤ b) = Φ(z<sub>b</sub>) − Φ(z<sub>a</sub>)</li>
<li>Regla empírica: μ ± 1σ ≈ 68%, ± 2σ ≈ 95%, ± 3σ ≈ 99,7%.</li></ul>
<h4>Estimación</h4>
<p>La media muestral x̄ estima μ. Intervalo de confianza del 95% (σ conocido): x̄ ± 1,96 · σ/√n.</p>`,
        exercises: [
          {
            id: 'pye-10-01', type: 'steps',
            q: 'Esperanza de una variable discreta. X = ganancia en un juego: X toma −10, 0, 50 con probabilidades 0,6; 0,3; 0,1.',
            steps: [
              { q: 'Suma de probabilidades (control)', a: 1, tol: 0 },
              { q: 'E(X)', a: -1, tol: 0.001, explain: '−10·0,6 + 0·0,3 + 50·0,1 = −6 + 5 = −1' },
              { q: 'E(X²)', a: 310, tol: 0.01, explain: '100·0,6 + 0 + 2500·0,1 = 60 + 250' },
              { q: 'V(X)', a: 309, tol: 0.01, explain: '310 − (−1)² = 309' },
              { q: '¿Conviene jugar a largo plazo?', choices: ['Sí', 'No'], a: 1, explain: 'En promedio perdés $1 por jugada.' }
            ]
          },
          {
            id: 'pye-10-02', type: 'steps',
            q: 'Binomial (datos nuevos).',
            gen: R => {
              const n = R.int(5, 10), p = R.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5]), k = R.int(1, 3);
              const pk = binom(n, p, k), p0 = binom(n, p, 0);
              let leK = 0; for (let i = 0; i <= k; i++) leK += binom(n, p, i);
              return {
                q: `El ${fmt(p * 100, 0)}% de los alumnos aprueba un examen sorpresa. Se eligen ${n} alumnos al azar. X = cantidad que aprueba. 4 decimales.`,
                steps: [
                  { q: 'n', a: n, tol: 0 },
                  { q: 'p', a: p, tol: 0.001 },
                  { q: `P(X = ${k})`, a: rnd(pk, 4), tol: 0.0005, hint: `C(${n},${k}) · ${p}^${k} · ${fmt(1 - p)}^${n - k}`, explain: `${comb(n, k)} · ${fmt(Math.pow(p, k), 6)} · ${fmt(Math.pow(1 - p, n - k), 6)} = ${fmt(pk, 4)}` },
                  { q: 'P(X = 0)', a: rnd(p0, 4), tol: 0.0005 },
                  { q: 'P(al menos uno aprueba)', a: rnd(1 - p0, 4), tol: 0.0005, hint: '1 − P(X = 0)' },
                  { q: `P(X ≤ ${k})`, a: rnd(leK, 4), tol: 0.001, hint: `Sumá P(X=0) + ... + P(X=${k}).` },
                  { q: 'E(X)', a: rnd(n * p, 4), tol: 0.001, explain: 'n·p' },
                  { q: 'V(X)', a: rnd(n * p * (1 - p), 4), tol: 0.001, explain: 'n·p·(1−p)' }
                ],
                viz: { kind: 'bar', labels: Array.from({ length: n + 1 }, (_, i) => String(i)), f: Array.from({ length: n + 1 }, (_, i) => rnd(binom(n, p, i), 3)) }
              };
            }
          },
          {
            id: 'pye-10-03', type: 'steps',
            q: 'Normal (datos nuevos).',
            gen: R => {
              const mu = R.pick([170, 70, 500, 100]), sigma = mu === 170 ? R.pick([8, 10]) : mu === 70 ? R.pick([5, 8]) : mu === 500 ? R.pick([40, 50]) : R.pick([12, 15]);
              const what = { 170: 'la altura (cm) de los empleados', 70: 'el peso (kg)', 500: 'la vida útil (horas) de las válvulas', 100: 'el colesterol (mg/100 ml) de un grupo' }[mu];
              const x1 = mu + R.pick([-1.5, -1, -0.5, 0.5, 1, 1.5, 2]) * sigma;
              const a = mu - sigma * R.pick([1, 2]), b = mu + sigma * R.pick([0.5, 1, 1.5]);
              const z1 = (x1 - mu) / sigma, za = (a - mu) / sigma, zb = (b - mu) / sigma;
              return {
                q: `Supongamos que ${what} sigue una normal con μ = ${mu} y σ = ${sigma}. Usá z con 2 decimales y probabilidades con 4 (se acepta ±0,002 por redondeo de tabla).`,
                steps: [
                  { q: `z para x = ${x1}`, a: rnd(z1, 2), tol: 0.01, hint: 'z = (x − μ)/σ' },
                  { q: `P(X ≤ ${x1})`, a: rnd(normCdf(z1), 4), tol: 0.002 },
                  { q: `P(X > ${x1})`, a: rnd(1 - normCdf(z1), 4), tol: 0.002, hint: '1 − Φ(z)' },
                  { q: `z para x = ${a}`, a: rnd(za, 2), tol: 0.01 },
                  { q: `z para x = ${b}`, a: rnd(zb, 2), tol: 0.01 },
                  { q: `P(${a} ≤ X ≤ ${b})`, a: rnd(normCdf(zb) - normCdf(za), 4), tol: 0.002, hint: 'Φ(z_b) − Φ(z_a)' }
                ],
                viz: { kind: 'normal', mu, sigma, from: a, to: b }
              };
            }
          },
          {
            id: 'pye-10-04', type: 'mc',
            q: '¿Cuál de estas situaciones es binomial?',
            options: [
              { t: 'Tirar 10 veces una moneda y contar las caras', ok: true, why: 'n fijo, ensayos independientes, éxito/fracaso, p constante.' },
              { t: 'Medir la altura de 10 personas', ok: false, why: 'La altura es continua, no es “cantidad de éxitos”.' },
              { t: 'Tirar una moneda hasta que salga cara', ok: false, why: 'n no está fijo (eso es geométrica).' },
              { t: 'Sacar 3 cartas sin reposición de un mazo chico y contar ases', ok: false, why: 'Sin reposición la p cambia en cada extracción (hipergeométrica).' }
            ]
          },
          {
            id: 'pye-10-05', type: 'steps',
            q: 'Intervalo de confianza. Una muestra de n = 64 válvulas dio una vida media x̄ = 600 horas. Se sabe que σ = 80 horas.',
            steps: [
              { q: 'Error estándar σ/√n', a: 10, tol: 0.01 },
              { q: 'Margen de error al 95% (1,96 · σ/√n)', a: 19.6, tol: 0.01 },
              { q: 'Límite inferior del IC 95%', a: 580.4, tol: 0.01 },
              { q: 'Límite superior del IC 95%', a: 619.6, tol: 0.01 },
              { q: 'Si aumento n a 256, el intervalo se vuelve…', choices: ['El doble de ancho', 'La mitad de ancho', 'Igual'], a: 1, explain: '√256 = 16 = 2·√64 → el error estándar se reduce a la mitad.' }
            ]
          },
          {
            id: 'pye-10-06', type: 'tf',
            q: 'Normal.',
            statements: [
              { t: 'En una normal, media, mediana y moda coinciden.', ok: true, why: 'Es simétrica y unimodal.' },
              { t: 'Aproximadamente el 95% de los datos está entre μ − 2σ y μ + 2σ.', ok: true, why: 'Regla empírica (exacto: 1,96σ).' },
              { t: 'P(X = 170) en una normal es positiva.', ok: false, why: 'En una continua la probabilidad de un valor exacto es 0; se calculan intervalos.' },
              { t: 'Un z negativo indica que el valor está por debajo de la media.', ok: true, why: 'z = (x − μ)/σ < 0 ⇔ x < μ.' }
            ]
          }
        ]
      }
    ],

    exam: {
      title: 'Simulacro de práctica',
      minutes: 50,
      pick: 8,
      types: ['steps', 'table', 'classify', 'mc'],
      note: 'Mezcla de tablas, medidas, cajas, dispersión y probabilidad con datos aleatorios. Sin correcciones hasta el final, como en el parcial.'
    }
  });

  // Caja del alumno vs la correcta (solo muestra la correcta cuando completaste los cinco números)
  function liveBox(vals, d) {
    if (!d) return '';
    const mine = [num(vals[0]), num(vals[1]), num(vals[2]), num(vals[3]), num(vals[4])];
    if (mine.some(v => v === null)) {
      return '<p class="muted">Completá mín, Q₁, Me, Q₃ y máx para ver tu caja.</p>';
    }
    return viz('box', { series: [{ name: 'Tu caja', five: mine }, { name: 'Correcta', five: d.five }] });
  }
})();
