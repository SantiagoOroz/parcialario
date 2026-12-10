/* Simulacro de examen real — Probabilidad y Estadística.
   Ejercicios generados al azar con los tipos de los finales, recuperatorios y promocionales.
   Tres niveles:
     facil   → tipo de ejercicio, concepto, fórmulas, pasos con pista y "Comprobar" en cada paso (tablas: "¿Voy bien?")
     medio   → tipo de ejercicio y los mismos pasos, solo el nombre de lo que hay que calcular
     dificil → solo el enunciado, con reloj y corrección al entregar, como en el parcial
   Al intentar (o al entregar) cada ejercicio muestra la explicación con cada operación y los datos reales (en LaTeX).
   Respuestas: 2 decimales con margen 0,01; los enteros no necesitan decimales. */
(function () {
  const UTN = (window.UTN = window.UTN || {});

  /* ---------- helpers numéricos ---------- */
  const r2 = (x) => Math.round(x * 100) / 100;
  const f2 = (x) => String(r2(x)).replace('.', ',');
  // número para LaTeX (coma decimal con {,})
  const TX = (x, d) => String(d == null ? r2(x) : Number(x.toFixed(d))).replace('.', '{,}');
  const sum = (a) => a.reduce((s, x) => s + x, 0);
  const sorted = (a) => a.slice().sort((x, y) => x - y);
  const mean = (a) => sum(a) / a.length;
  const median = (a) => {
    const s = sorted(a), n = s.length;
    return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2;
  };
  // cuartil por posición k(n+1)/4 con interpolación (método del juego)
  const qPos = (a, k) => {
    const s = sorted(a), n = s.length, p = (k * (n + 1)) / 4;
    if (p <= 1) return s[0];
    if (p >= n) return s[n - 1];
    const i = Math.floor(p), fr = p - i;
    return s[i - 1] + fr * (s[i] - s[i - 1]);
  };
  const varP = (a) => {
    const m = mean(a);
    return sum(a.map((x) => (x - m) ** 2)) / a.length;
  };
  const varS = (a) => (varP(a) * a.length) / (a.length - 1);
  const modes = (a) => {
    const c = {};
    a.forEach((x) => (c[x] = (c[x] || 0) + 1));
    const m = Math.max(...Object.values(c));
    return Object.keys(c).filter((k) => c[k] === m).map(Number).sort((x, y) => x - y);
  };
  const fact = (n) => {
    let r = 1;
    for (let i = 2; i <= n; i++) r *= i;
    return r;
  };
  const comb = (n, k) => {
    if (k < 0 || k > n) return 0;
    let r = 1;
    for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i;
    return Math.round(r);
  };
  // LaTeX de una combinación: C(n,k) = n(n-1)…(n-k+1) / k!
  const combTex = (n, k) => {
    const num = Array.from({ length: k }, (_, i) => n - i).join(' \\cdot ');
    const den = Array.from({ length: k }, (_, i) => i + 1).join(' \\cdot ');
    return `C(${n},${k}) = \\dfrac{${n}!}{${k}!\\,(${n - k})!} = \\dfrac{${num}}{${den}} = ${comb(n, k)}`;
  };
  // derangements D(n) por recurrencia: D_n = (n-1)(D_{n-1} + D_{n-2})
  const DERANG = [1, 0, 1, 2, 9, 44, 265];
  // lista de sumandos en LaTeX
  const plusTex = (a) => a.map((x) => TX(x, Number.isInteger(x) ? 0 : 2)).join(' + ');

  /* ---------- paso según el nivel ----------
     facil: nombre + fórmula + pista + explicación · medio: solo el nombre · dificil: "Resultado n" */
  const step = (lv, i, o) => {
    const base = {
      a: o.a,
      tol: o.tol == null ? 0.01 : o.tol,
      unit: o.unit,
      alt: o.alt,
      altNote: o.altNote,
      choices: o.choices
    };
    if (lv === 'facil')
      return Object.assign(base, {
        q: `<b>${o.name}</b>${o.f ? ` · <code>${o.f}</code>` : ''}`,
        hint: o.hint,
        explain: o.ex
      });
    if (lv === 'medio') return Object.assign(base, { q: o.name });
    return Object.assign(base, { q: o.libre || `Resultado ${i + 1}` });
  };
  const steps = (lv, list) => list.map((o, i) => step(lv, i, o));

  /* ---------- familias de ejercicios ---------- */
  const FAMS = [];

  /* 1. Tabla de frecuencias completa (datos sin agrupar) */
  FAMS.push({
    id: 'tabla',
    title: 'Tabla de frecuencias',
    type: 'table',
    tipo: 'Tabla de frecuencias (datos sin agrupar)',
    make(R, lv) {
      const k = R.int(5, 7), lo = R.int(0, 4);
      const xs = Array.from({ length: k }, (_, i) => lo + i);
      const n = R.int(22, 30);
      const data = xs.slice();
      while (data.length < n) data.push(R.pick(xs));
      const shown = R.shuffle(data);
      const f = xs.map((x) => data.filter((v) => v === x).length);
      let F = 0;
      const lines = [];
      const rows = xs.map((x, i) => {
        F += f[i];
        lines.push(`$x_i = ${x}$: $f_i = ${f[i]}$, $F_i = ${F}$, $h_i = \\dfrac{${f[i]}}{${n}} = ${TX(f[i] / n)}$, $H_i = \\dfrac{${F}}{${n}} = ${TX(F / n)}$`);
        return [String(x), { a: f[i] }, { a: F }, { a: r2(f[i] / n), tol: 0.01 }, { a: r2(F / n), tol: 0.01 }];
      });
      const q =
        `<p>Se consultó a ${n} personas sobre cuántas veces fueron al cine el último mes. Los datos fueron:</p>` +
        `<p>${shown.join('; ')}</p>` +
        `<p>Armá la tabla de frecuencias completa (xᵢ, fᵢ, Fᵢ, hᵢ, Hᵢ). Los relativos con 2 decimales.</p>` +
        (lv === 'facil'
          ? `<div class="tip"><p><b>Fórmulas:</b> fᵢ = veces que aparece el valor · Fᵢ = fᵢ acumulada (suma de las fᵢ hasta esa fila) · hᵢ = fᵢ / n · Hᵢ = Fᵢ / n. La última Fᵢ es n y la última Hᵢ es 1.</p></div>`
          : '');
      return {
        q,
        cols: ['x<sub>i</sub>', 'f<sub>i</sub>', 'F<sub>i</sub>', 'h<sub>i</sub>', 'H<sub>i</sub>'],
        rows,
        footer: ['Total', { a: n }, '', { a: 1, tol: 0.01 }, ''],
        how: `<p><b>Cómo se hace:</b> contás cuántas veces aparece cada valor (fᵢ), acumulás esas cantidades (Fᵢ), y dividís por n para obtener la proporción (hᵢ) y su acumulada (Hᵢ).</p>
<p>$f_i = $ cantidad de veces que aparece $x_i$. $\\sum f_i = n = ${n}$ (control: tiene que dar ${n}).</p>
<p>$F_i = F_{i-1} + f_i$ (acumulada). $h_i = \\dfrac{f_i}{n}$ y $H_i = \\dfrac{F_i}{n}$.</p>
<p><b>Con tus datos (n = ${n}):</b></p>
<ul>${lines.map((l) => `<li>${l}</li>`).join('')}</ul>
<p><b>Por qué:</b> fᵢ dice cuántos casos hay en cada valor; Fᵢ cuántos hay hasta ese valor; hᵢ y Hᵢ pasan eso a proporción, para comparar sin depender del tamaño de la muestra. Chequeo: la última Fᵢ = ${n} = n, y la última Hᵢ = 1, así que no faltó ningún dato.</p>`
      };
    }
  });

  /* 2. Medidas de centralización y dispersión (datos sin agrupar) */
  FAMS.push({
    id: 'descriptiva',
    title: 'Medidas de centralización y dispersión',
    type: 'steps',
    tipo: 'Medidas de centralización y dispersión (datos sin agrupar)',
    make(R, lv) {
      let data, mo;
      do {
        const n = R.int(20, 30), lo = R.int(20, 60), w = R.int(12, 30);
        data = Array.from({ length: n }, () => R.int(lo, lo + w));
        mo = modes(data);
      } while (mo.length !== 1);
      const n = data.length, S = sum(data), m = mean(data), vp = varP(data), vs = varS(data);
      const sp = Math.sqrt(vp), ss = Math.sqrt(vs);
      const s = sorted(data);
      const q1 = qPos(data, 1), q3 = qPos(data, 3);
      const pos = (k) => (k * (n + 1)) / 4;
      const med = median(data);
      const medTex = n % 2
        ? `$Me = x_{(${(n + 1) / 2})} = ${med}$ (n impar: el dato de la posición $\\dfrac{${n}+1}{2} = ${(n + 1) / 2}$)`
        : `$Me = \\dfrac{x_{(${n / 2})} + x_{(${n / 2 + 1})}}{2} = \\dfrac{${s[n / 2 - 1]} + ${s[n / 2]}}{2} = ${TX(med)}$`;
      // LaTeX sin delimitadores (se usa dentro de $...$)
      const cuartilTex = (k, q) => {
        const p = pos(k);
        if (Number.isInteger(p)) return `Q_${k} = x_{(${p})} = ${TX(q)} \\quad \\text{(posición exacta)}`;
        const i = Math.floor(p), fr = p - i;
        return `\\text{Q}_${k}\\text{ cae en la posición } ${TX(p, 2)}\\text{, entre } x_{(${i})} = ${s[i - 1]} \\text{ y } x_{(${i + 1})} = ${s[i]}.\\;\\; Q_${k} = ${s[i - 1]} + ${TX(fr, 2)} \\cdot (${s[i]} - ${s[i - 1]}) = ${TX(q)}`;
      };
      const desv = data.map((x) => `(${x}-${TX(m)})^2`);
      const sq = data.map((x) => (x - m) ** 2);
      const st = steps(lv, [
        { name: 'Media aritmética (x̄)', f: 'x̄ = Σxᵢ / n', a: r2(m), hint: 'Sumá todos los datos y dividí por n.', ex: `x̄ = (${data.join(' + ')}) / ${n} = ${S} / ${n} = ${f2(m)}.`, libre: 'Media' },
        { name: 'Mediana (Me)', f: 'n impar: dato del medio · n par: promedio de los dos del medio', a: med, hint: 'Ordená los datos primero.', ex: `Ordenados: ${s.join('; ')}. ${n % 2 ? `n impar: el dato de la posición ${(n + 1) / 2}, que es ${med}.` : `n par: promedio de los datos ${n / 2} y ${n / 2 + 1}: (${s[n / 2 - 1]} + ${s[n / 2]}) / 2 = ${f2(med)}.`}`, libre: 'Mediana' },
        { name: 'Moda (Mo)', f: 'valor que más se repite', a: mo[0], hint: 'Contá cuántas veces aparece cada valor.', ex: `Contando, el ${mo[0]} aparece ${s.filter((v) => v === mo[0]).length} veces, más que cualquier otro valor. Mo = ${mo[0]}.`, libre: 'Moda' },
        { name: 'Primer cuartil (Q1)', f: `posición 1·(n+1)/4 = ${f2(pos(1))}`, a: r2(q1), hint: 'Mirá en qué posición cae Q1 en la lista ordenada.', ex: `Posición = (${n}+1)/4 = ${f2(pos(1))}. Q1 = ${f2(q1)} (ver la explicación con cada operación).`, libre: 'Q1' },
        { name: 'Tercer cuartil (Q3)', f: `posición 3·(n+1)/4 = ${f2(pos(3))}`, a: r2(q3), hint: 'Igual que Q1, pero con 3·(n+1)/4.', ex: `Posición = 3·(${n}+1)/4 = ${f2(pos(3))}. Q3 = ${f2(q3)} (ver la explicación con cada operación).`, libre: 'Q3' },
        ...(lv === 'facil'
          ? [{ name: 'Suma de cuadrados Σ(xᵢ − x̄)²', f: 'restá la media a cada dato, elevá al cuadrado y sumá', a: r2(sum(sq)), tol: 0.05, hint: 'Para cada dato: (xᵢ − x̄)². Después sumá todos esos cuadrados.', ex: `Σ(xᵢ − x̄)² = ${data.map((x) => `(${x} − ${f2(m)})²`).join(' + ')} = ${f2(sum(sq))}.` }]
          : []),
        { name: 'Varianza (σ²)', f: 'σ² = Σ(xᵢ − x̄)² / n', a: r2(vp), alt: [r2(vs)], altNote: 'Como muestra se divide por n − 1: también se acepta.', hint: 'Restá la media a cada dato, elevá al cuadrado, sumá y dividí por n.', ex: `Σ(xᵢ − x̄)² = ${f2(sum(sq))} → σ² = ${f2(sum(sq))} / ${n} = ${f2(vp)}. (Muestral: ÷ ${n - 1} = ${f2(vs)}.)` },
        { name: 'Desvío estándar (σ)', f: 'σ = √σ²', a: r2(sp), alt: [r2(ss)], altNote: 'Como muestra (s, ÷ n−1) también se acepta.', hint: 'Es la raíz cuadrada de la varianza.', ex: `σ = √${f2(vp)} = ${f2(sp)}.` },
        { name: 'Coeficiente de variación (CV, %)', f: 'CV = σ / x̄ · 100', a: r2((sp / m) * 100), alt: [r2((ss / m) * 100)], altNote: 'Con el desvío muestral también se acepta.', hint: 'Dividí el desvío por la media y multiplicá por 100.', ex: `CV = ${f2(sp)} / ${f2(m)} · 100 = ${f2((sp / m) * 100)} %.` }
      ]);
      return {
        q: `<p>Las siguientes medidas corresponden a la cantidad de piezas producidas por una máquina durante ${n} días:</p>` +
          `<p>${data.join('; ')}</p>` +
          `<p>Calculá las medidas de centralización (media, mediana, moda), los cuartiles Q1 y Q3, y las medidas de dispersión (varianza, desvío y coeficiente de variación).</p>`,
        steps: st,
        how: `<p><b>Cómo se hace:</b> primero ordenás los datos; después calculás la centralización (x̄, Me, Mo), los cuartiles y por último la dispersión (σ², σ, CV).</p>
<p><b>Por qué en este orden:</b> la mediana y los cuartiles dependen de la posición de los datos ordenados; la varianza usa la media, así que necesitás x̄ antes; y el CV usa el desvío y la media.</p>
<p><b>1. Media.</b> Sumás todos los datos y dividís por la cantidad:</p>
<p>$\\bar{x} = \\dfrac{\\sum x_i}{n} = \\dfrac{${plusTex(data)}}{${n}} = \\dfrac{${S}}{${n}} = ${TX(m)}$</p>
<p><b>2. Mediana.</b> Ordenados: ${s.join(', ')}.</p>
<p>${medTex}</p>
<p><b>3. Moda.</b> Es el valor que más se repite: $Mo = ${mo[0]}$ (aparece ${s.filter((v) => v === mo[0]).length} veces).</p>
<p><b>4. Cuartiles.</b> Por posición: $\\text{pos}(Q_k) = \\dfrac{k(n+1)}{4}$.</p>
<p>$${cuartilTex(1, q1)}$</p>
<p>$${cuartilTex(3, q3)}$</p>
<p><b>5. Varianza.</b> Restás la media a cada dato, lo elevás al cuadrado y sumás:</p>
<p>$\\sum (x_i - \\bar{x})^2 = ${desv.join(' + ')} = ${TX(sum(sq), 2)}$</p>
<p>$\\sigma^2 = \\dfrac{\\sum (x_i - \\bar{x})^2}{n} = \\dfrac{${TX(sum(sq), 2)}}{${n}} = ${TX(vp)}$</p>
<p>Muestral (si lo tomás como muestra): $s^2 = \\dfrac{${TX(sum(sq), 2)}}{${n - 1}} = ${TX(vs)}$. Se aceptan las dos.</p>
<p><b>6. Desvío estándar.</b> $\\sigma = \\sqrt{\\sigma^2} = \\sqrt{${TX(vp)}} = ${TX(sp)}$</p>
<p><b>7. Coeficiente de variación.</b> Relaciona el desvío con la media, en porcentaje:</p>
<p>$CV = \\dfrac{\\sigma}{\\bar{x}} \\cdot 100 = \\dfrac{${TX(sp)}}{${TX(m)}} \\cdot 100 = ${TX((sp / m) * 100)}\\,\\%$</p>
<p><b>Por qué:</b> la media es el centro de equilibrio, la mediana es el dato del medio (no la afecta un valor extremo), la moda es el más frecuente, y el CV permite comparar dispersión entre conjuntos con medias distintas.</p>`
      };
    }
  });

  /* 3. Comparar dispersión entre dos series (coeficiente de variación) */
  FAMS.push({
    id: 'compara',
    title: 'Comparar dispersión',
    type: 'steps',
    tipo: 'Comparación de dispersión (coeficiente de variación)',
    make(R, lv) {
      let a, b;
      do {
        a = Array.from({ length: 7 }, () => R.int(20, 45));
        b = Array.from({ length: 7 }, () => R.int(10, 70));
      } while (Math.abs((Math.sqrt(varP(a)) / mean(a)) - (Math.sqrt(varP(b)) / mean(b))) < 0.02);
      const cv = (x) => (Math.sqrt(varP(x)) / mean(x)) * 100;
      const cvS = (x) => (Math.sqrt(varS(x)) / mean(x)) * 100;
      const hi = cv(a) > cv(b) ? 0 : 1;
      const sd = (x) => Math.sqrt(varP(x));
      const sqTex = (x) => x.map((v) => `(${v}-${TX(mean(x))})^2`).join(' + ');
      const serie = (x, nombre) =>
        `<p><b>${nombre}.</b></p>
<p>$\\bar{x} = \\dfrac{${plusTex(x)}}{7} = \\dfrac{${sum(x)}}{7} = ${TX(mean(x))}$</p>
<p>$\\sum (x_i - \\bar{x})^2 = ${sqTex(x)} = ${TX(sum(x.map((v) => (v - mean(x)) ** 2)), 2)}$</p>
<p>$\\sigma = \\sqrt{\\dfrac{${TX(sum(x.map((v) => (v - mean(x)) ** 2)), 2)}}{7}} = \\sqrt{${TX(varP(x))}} = ${TX(sd(x))}$</p>
<p>$CV = \\dfrac{\\sigma}{\\bar{x}} \\cdot 100 = \\dfrac{${TX(sd(x))}}{${TX(mean(x))}} \\cdot 100 = ${TX(cv(x))}\\,\\%$</p>`;
      const st = steps(lv, [
        { name: 'Media, semana 1 (x̄₁)', f: 'x̄ = Σx / n', a: r2(mean(a)), hint: 'Sumá los 7 valores y dividí por 7.', ex: `x̄₁ = (${a.join(' + ')}) / 7 = ${sum(a)} / 7 = ${f2(mean(a))}.`, libre: 'x̄ semana 1' },
        { name: 'Desvío, semana 1 (σ₁)', f: 'σ = √(Σ(x − x̄)² / n)', a: r2(sd(a)), alt: [r2(Math.sqrt(varS(a)))], altNote: 'Como muestra (÷ n−1) también se acepta.', hint: 'Varianza primero (sumá los cuadrados de las desviaciones) y después la raíz.', ex: `σ₁ = √(Σ(xᵢ − ${f2(mean(a))})² / 7) = √(${f2(varP(a))}) = ${f2(sd(a))}.` },
        { name: 'CV, semana 1 (%)', f: 'CV = σ / x̄ · 100', a: r2(cv(a)), alt: [r2(cvS(a))], altNote: 'Con el desvío muestral también se acepta.', hint: 'σ / x̄ · 100.', ex: `CV₁ = ${f2(sd(a))} / ${f2(mean(a))} · 100 = ${f2(cv(a))} %.` },
        { name: 'Media, semana 2 (x̄₂)', f: 'x̄ = Σx / n', a: r2(mean(b)), hint: 'Igual que la semana 1.', ex: `x̄₂ = (${b.join(' + ')}) / 7 = ${sum(b)} / 7 = ${f2(mean(b))}.`, libre: 'x̄ semana 2' },
        { name: 'Desvío, semana 2 (σ₂)', f: 'σ = √(Σ(x − x̄)² / n)', a: r2(sd(b)), alt: [r2(Math.sqrt(varS(b)))], altNote: 'Como muestra (÷ n−1) también se acepta.', hint: 'Igual que la semana 1.', ex: `σ₂ = √(Σ(xᵢ − ${f2(mean(b))})² / 7) = √(${f2(varP(b))}) = ${f2(sd(b))}.` },
        { name: 'CV, semana 2 (%)', f: 'CV = σ / x̄ · 100', a: r2(cv(b)), alt: [r2(cvS(b))], altNote: 'Con el desvío muestral también se acepta.', hint: 'σ / x̄ · 100.', ex: `CV₂ = ${f2(sd(b))} / ${f2(mean(b))} · 100 = ${f2(cv(b))} %.` },
        { name: '¿Cuál tiene más dispersión relativa?', f: 'el de mayor CV', choices: ['Semana 1', 'Semana 2'], a: hi, hint: 'Comparalos por CV, no por desvío: las medias son distintas.', ex: `CV₁ = ${f2(cv(a))} % y CV₂ = ${f2(cv(b))} %. Más dispersión: ${hi === 0 ? 'semana 1' : 'semana 2'}.`, libre: 'Conclusión' }
      ]);
      return {
        q: `<p>Se contabilizaron los accidentes de tránsito de dos semanas (lunes a domingo):</p>` +
          `<p><b>Semana 1:</b> ${a.join('; ')}<br><b>Semana 2:</b> ${b.join('; ')}</p>` +
          `<p>Compará la dispersión de las dos semanas. Usá el coeficiente de variación (las medias son distintas).</p>`,
        steps: st,
        how: `<p><b>Cómo se hace:</b> calculás para cada semana la media, el desvío y el CV, y comparás los CV.</p>
<p><b>Por qué el CV y no el desvío:</b> el desvío está en las mismas unidades que los datos, así que una semana con más accidentes en promedio tiende a tener un desvío mayor aunque sea igual de pareja. El CV divide el desvío por la media y se vuelve un porcentaje comparable.</p>
${serie(a, 'Semana 1')}
${serie(b, 'Semana 2')}
<p><b>Conclusión.</b> $CV_1 = ${TX(cv(a))}\\,\\%$ y $CV_2 = ${TX(cv(b))}\\,\\%$. ${hi === 0 ? 'La semana 1' : 'La semana 2'} tiene el CV más alto, así que es la de <b>mayor dispersión relativa</b>.</p>`
      };
    }
  });

  /* 4. Combinatoria */
  FAMS.push({
    id: 'combinatoria',
    title: 'Análisis combinatorio',
    type: 'steps',
    tipo: 'Análisis combinatorio',
    make(R, lv) {
      const v = R.int(0, 3);
      if (v === 0) {
        const T = Math.pow(26, 4) * 1000;
        return {
          tipo: 'Variaciones con repetición (principio multiplicativo): se pueden repetir letras y números',
          q: '<p>El sistema de patentamiento utiliza dos letras, tres números y dos letras. Si las letras utilizadas son 26, ¿cuántas patentes distintas pueden hacerse?</p>',
          steps: steps(lv, [
            { name: 'Cantidad de patentes (con repetición)', f: '26 · 26 · 10 · 10 · 10 · 26 · 26', a: T, tol: 0, hint: 'Es CON repetición: una letra puede repetirse en otra posición, así que cada posición tiene todas sus opciones. Multiplicá las opciones de cada posición.', ex: `26 · 26 · 10 · 10 · 10 · 26 · 26 = 26⁴ · 10³ = 456976 · 1000 = ${T}.`, libre: 'Patentes posibles' }
          ]),
          how: `<p><b>Cómo se hace:</b> como cada posición se elige sin depender de las otras, multiplicás la cantidad de opciones de cada posición.</p>
<p>$\\text{letras: } 26 \\cdot 26 \\qquad \\text{números: } 10 \\cdot 10 \\cdot 10 \\qquad \\text{letras: } 26 \\cdot 26$</p>
<p>$N = 26^4 \\cdot 10^3 = 456\\,976 \\cdot 1000 = ${T.toLocaleString('en-US').replace(/,/g, '\\,')}$</p>
<p><b>Por qué se multiplica y no se suma:</b> por cada elección de la primera letra hay 26 de la segunda, y así sucesivamente (principio multiplicativo). Es <b>con repetición</b> porque las letras y los números pueden repetirse: la A puede ir en la primera y en la tercera posición.</p>`
        };
      }
      if (v === 1) {
        // cenas con repetición: se permite pedir el mismo plato más de una vez (dos personas pueden pedir lo mismo)
        const n1 = R.int(6, 9), n2 = R.int(8, 11), n3 = R.int(4, 6);
        const combR = (n, k) => comb(n + k - 1, k);
        const a = combR(n1, 3), b = combR(n2, 2), c = combR(n3, 1), tot = a * b * c;
        return {
          tipo: 'Combinaciones con repetición (no importa el orden, se puede repetir cada opción) + principio multiplicativo',
          q: `<p>La carta de un restaurante contiene ${n1} entradas, ${n2} platos y ${n3} postres distintos. Una cena consiste en 3 entradas, 2 platos y 1 postre, y se pueden repetir opciones dentro de la misma cena. ¿Cuántas cenas distintas pueden formarse?</p>`,
          steps: steps(lv, [
            { name: 'Formas de elegir 3 entradas (con repetición)', f: `C′(${n1},3) = C(${n1 + 2},3)`, a: a, tol: 0, hint: 'Combinación CON repetición: C′ᵏₙ = C(n+k−1, k). No importa el orden y se puede repetir.', ex: `C′(${n1},3) = C(${n1 + 2},3) = ${n1 + 2}·${n1 + 1}·${n1} / (3·2·1) = ${a}.`, libre: 'Entradas' },
            { name: 'Formas de elegir 2 platos (con repetición)', f: `C′(${n2},2) = C(${n2 + 1},2)`, a: b, tol: 0, hint: 'Igual que las entradas: C(n+k−1, k) con k = 2.', ex: `C′(${n2},2) = C(${n2 + 1},2) = ${n2 + 1}·${n2} / (2·1) = ${b}.`, libre: 'Platos' },
            { name: 'Formas de elegir 1 postre (con repetición)', f: `C′(${n3},1) = C(${n3},1) = ${n3}`, a: c, tol: 0, hint: 'Con k = 1 da n: elegir 1 postre entre n.', ex: `C′(${n3},1) = C(${n3},1) = ${n3}.`, libre: 'Postre' },
            { name: 'Total de cenas', f: 'C′(n₁,3) · C′(n₂,2) · C′(n₃,1)', a: tot, tol: 0, hint: 'Multiplicá: cada combinación de entradas se puede combinar con cada una de platos y postres.', ex: `${a} · ${b} · ${c} = ${tot}.`, libre: 'Total' }
          ]),
          how: `<p><b>Cómo se hace:</b> se cuentan las formas de elegir entradas, platos y postre por separado (combinaciones con repetición), y después se multiplican.</p>
<p><b>Por qué con repetición:</b> dos cenas con los mismos platos pero en distinta cantidad son distintas. Por ejemplo, “mani, mani, mani, estofado, estofado, helado” es una cena distinta de “mani, mani, mani, estofado, estofado, flan”. Además, en un restaurante es normal que dos personas pidan el mismo plato, así que la carta permite repetir.</p>
<p><b>Por qué combinación (no variación):</b> el orden en que se listan las opciones no cambia la cena: “sopa y ensalada” es la misma cena que “ensalada y sopa”.</p>
<p><b>Fórmula:</b> las combinaciones de n opciones tomadas de k en k, con repetición, son $C'^{\,k}_{n} = C(n+k-1,\,k)$.</p>
<p><b>Con tus datos:</b></p>
<ul>
<li>Entradas: $C'^{\,3}_{${n1}} = C(${n1 + 2},\,3) = \dfrac{${n1 + 2}\cdot${n1 + 1}\cdot${n1}}{3\cdot2\cdot1} = ${a}$</li>
<li>Platos: $C'^{\,2}_{${n2}} = C(${n2 + 1},\,2) = \dfrac{${n2 + 1}\cdot${n2}}{2\cdot1} = ${b}$</li>
<li>Postre: $C'^{\,1}_{${n3}} = C(${n3},\,1) = ${c}$</li>
</ul>
<p><b>Total:</b> $${a} \cdot ${b} \cdot ${c} = ${tot}$ cenas distintas.</p>`
        };
      }
      if (v === 2) {
        // 10 procesadores distintos, 10 actualizaciones: se usan todas, importa el orden y hay repetición por tipo
        const na = R.int(2, 3), nb = R.int(2, 4), nc = 10 - na - nb;
        const m = 10;
        const num = fact(m), den = fact(na) * fact(nb) * fact(nc);
        const tot = num / den;
        return {
          tipo: 'Permutaciones con repetición (todos los elementos, importa el orden, se repite cada tipo)',
          q: `<p>Se instalan actualizaciones en 10 procesadores distintos: ${na} actualizaciones del tipo “A”, ${nb} del tipo “B” y ${nc} del tipo “C”. Ningún procesador queda libre. ¿De cuántas maneras distintas se pueden instalar?</p>`,
          steps: steps(lv, [
            { name: 'Total de elementos, m! (10!)', f: `10! = 10 · 9 · … · 1`, a: num, tol: 0, hint: 'Tenés 10 procesadores distintos: la cantidad total de ordenamientos es m!.', ex: `10! = 3628800.`, libre: '10!' },
            { name: `Repeticiones: ${na}! · ${nb}! · ${nc}!`, f: `a! · b! · c! = ${na}! · ${nb}! · ${nc}!`, a: den, tol: 0, hint: 'Dividí por el factorial de la cantidad de veces que se repite cada tipo.', ex: `${na}! · ${nb}! · ${nc}! = ${fact(na)} · ${fact(nb)} · ${fact(nc)} = ${den}.`, libre: 'a!·b!·c!' },
            { name: 'Total de maneras', f: `P₁₀^{${na},${nb},${nc}} = 10! / (a!·b!·c!)`, a: tot, tol: 0, hint: 'Dividí el resultado del paso 1 por el del paso 2.', ex: `${num} / ${den} = ${tot}.`, libre: 'Total' }
          ]),
          how: `<p><b>Fundamento (cuadro de conclusiones de los apuntes):</b> para decidir la fórmula, mirá tres cosas:</p>
<ul>
<li><b>Se usan todos los elementos:</b> hay 10 procesadores y ${na} + ${nb} + ${nc} = 10 actualizaciones, así que ninguna queda afuera. Por eso son <i>permutaciones</i>.</li>
<li><b>Importa el orden:</b> los procesadores son distintos. No es lo mismo poner una actualización “A” en el procesador 1 que en el 2.</li>
<li><b>Hay repetición:</b> las actualizaciones de un mismo tipo son iguales entre sí, así que se repiten.</li>
</ul>
<p>Por eso corresponde la <b>permutación con repetición</b>: $P_m^{a,b,c} = \dfrac{m!}{a!\cdot b!\cdot c!}$, donde $m$ es el total y $a$, $b$, $c$ son las veces que se repite cada tipo.</p>
<p><b>Datos:</b> $m = 10$, $a = ${na}$ (tipo A), $b = ${nb}$ (tipo B), $c = ${nc}$ (tipo C).</p>
<p><b>Cálculo:</b></p>
<p>$P_{10}^{${na},${nb},${nc}} = \dfrac{10!}{${na}!\cdot ${nb}!\cdot ${nc}!} = \dfrac{${num}}{${fact(na)} \cdot ${fact(nb)} \cdot ${fact(nc)}} = \dfrac{${num}}{${den}} = ${tot}$</p>
<p><b>Respuesta:</b> ${tot} maneras distintas.</p>`
        };
      }
      const n = R.int(18, 30);
      const V = n * (n - 1), C2 = comb(n, 2);
      return {
        tipo: 'Variaciones sin repetición (importa el orden) y combinaciones sin repetición (no importa el orden)',
        q: `<p>En un curso de ${n} alumnos hay que elegir un delegado y un subdelegado (cargos distintos). Después, para un TP, se arma un grupo de 2 alumnos. ¿De cuántas formas puede hacerse cada cosa?</p>`,
        steps: steps(lv, [
          { name: 'Delegado y subdelegado (variación sin repetición)', f: `V(${n},2) = ${n}·${n - 1}`, a: V, tol: 0, hint: 'Es variación SIN repetición: importa el orden (delegado ≠ subdelegado) y una persona no puede ocupar los dos cargos.', ex: `V(${n},2) = ${n} · ${n - 1} = ${V}.`, libre: 'Delegado y subdelegado' },
          { name: 'Grupo de 2 para el TP (combinación sin repetición)', f: `C(${n},2) = ${n}·${n - 1}/2`, a: C2, tol: 0, hint: 'Es combinación SIN repetición: en el grupo no importa el orden y no se repite persona.', ex: `C(${n},2) = ${n} · ${n - 1} / 2 = ${C2}.`, libre: 'Grupo de 2' }
        ]),
        how: `<p><b>Cómo se hace:</b> el cargo es una variación (el orden importa), el grupo de TP es una combinación (el orden no importa); ambas sin repetición.</p>
<p><b>Por qué la diferencia:</b> en delegado/subdelegado, (Ana, Juan) no es lo mismo que (Juan, Ana); en el grupo de TP, (Ana, Juan) y (Juan, Ana) son el mismo grupo, por eso se divide por 2.</p>
<p><b>Delegado y subdelegado:</b> $V(${n},2) = \\dfrac{${n}!}{(${n}-2)!} = ${n} \\cdot ${n - 1} = ${V}$</p>
<p><b>Grupo de 2:</b> $C(${n},2) = \\dfrac{${n} \\cdot ${n - 1}}{2} = ${C2}$</p>`
      };
    }
  });

  /* 5. Probabilidad total y Bayes */
  FAMS.push({
    id: 'bayes',
    title: 'Probabilidad total y Bayes',
    type: 'steps',
    tipo: 'Probabilidad total y Teorema de Bayes',
    make(R, lv) {
      if (R.int(0, 1) === 0) {
        const p1 = R.int(15, 50);
        let p2, p3;
        do {
          p2 = R.int(15, 100 - p1 - 10);
          p3 = 100 - p1 - p2;
        } while (p3 < 10);
        const p = [p1, p2, p3];
        const e = [R.int(1, 9), R.int(1, 9), R.int(1, 9)];
        const names = ['A', 'B', 'C'];
        const j = R.int(0, 2);
        const prods = p.map((x, i) => x * e[i]);
        const tot = sum(prods) / 100;
        const bay = ((prods[j] / 100) / tot) * 100;
        return {
          q: `<p>Un proceso fabrica piezas con tres máquinas: la A produce el ${p[0]} % de las piezas (${e[0]} % defectuosas), la B el ${p[1]} % (${e[1]} % defectuosas) y la C el ${p[2]} % (${e[2]} % defectuosas).</p>` +
            `<p>Se elige una pieza al azar. a) ¿Qué probabilidad hay de que sea defectuosa? (en %) b) Si resultó defectuosa, ¿qué probabilidad hay de que haya salido de la máquina ${names[j]}? (en %)</p>`,
          steps: steps(lv, [
            { name: 'Probabilidad total: P(defectuosa)', f: 'P(D) = Σ P(Mᵢ) · P(D|Mᵢ)', a: r2(tot), tol: 0.05, hint: 'Probabilidad total: sumá, para cada máquina, su porcentaje de producción por su tasa de defectos.', ex: `P(D) = (${p[0]}·${e[0]} + ${p[1]}·${e[1]} + ${p[2]}·${e[2]}) / 100 = (${prods.join(' + ')}) / 100 = ${f2(tot)} %.`, libre: 'P(defectuosa)' },
            { name: `Bayes: P(máquina ${names[j]} | defectuosa)`, f: `P(${names[j]}|D) = P(${names[j]})·P(D|${names[j]}) / P(D)`, a: r2(bay), tol: 0.05, hint: 'Teorema de Bayes: numerador solo con la máquina pedida; denominador: el resultado del paso anterior.', ex: `P(${names[j]}|D) = (${prods[j]} / 100) / ${f2(tot)} · 100 = ${prods[j]} / ${sum(prods)} · 100 = ${f2(bay)} %. Se acepta ±0,05 % por el redondeo de P(D).`, libre: `P(máquina ${names[j]} | defectuosa)` }
          ]),
          how: `<p><b>Cómo se hace:</b> (a) probabilidad total: sumás la proporción de defectos de cada máquina ponderada por su producción. (b) Bayes: de todas las defectuosas, qué parte salió de la máquina ${names[j]}.</p>
<p><b>Por qué:</b> la pieza defectuosa puede venir de cualquier máquina, así que hay que sumar todos los caminos (probabilidad total). En (b) sabemos que la pieza es defectuosa, así que el universo se reduce a las defectuosas, y dividimos el camino de la máquina ${names[j]} por el total.</p>
<p><b>a) Probabilidad total.</b></p>
<p>$P(D) = \\sum_i P(M_i)\\,P(D|M_i) = \\dfrac{${p[0]}\\cdot${e[0]} + ${p[1]}\\cdot${e[1]} + ${p[2]}\\cdot${e[2]}}{100} = \\dfrac{${sum(prods)}}{100} = ${TX(tot)}\\,\\%$</p>
<p><b>b) Bayes.</b></p>
<p>$P(${names[j]}|D) = \\dfrac{P(${names[j]})\\,P(D|${names[j]})}{P(D)} = \\dfrac{${prods[j]}/100}{${TX(tot)}/100} = \\dfrac{${prods[j]}}{${sum(prods)}} = ${TX(bay)}\\,\\%$</p>`
        };
      }
      const c = [20 * R.int(3, 7), 20 * R.int(3, 7), 20 * R.int(3, 7)];
      const fv = [R.pick([50, 60, 75, 80]), R.pick([50, 60, 75, 80]), R.pick([50, 60, 75, 80])];
      const names = ['alemanes', 'franceses', 'ingleses'];
      const j = R.int(0, 2);
      const N = sum(c);
      const favs = c.map((x, i) => (x * fv[i]) / 100);
      const totF = sum(favs);
      return {
        q: `<p>En un congreso de medicina se reúnen ${N} médicos de tres nacionalidades: ${c[0]} alemanes, ${c[1]} franceses y ${c[2]} ingleses. Ante una encuesta sobre una vacuna, están a favor el ${fv[0]} % de los alemanes, el ${fv[1]} % de los franceses y el ${fv[2]} % de los ingleses.</p>` +
          `<p>Se escoge un médico al azar y está a favor de la vacuna. ¿Qué probabilidad hay de que sea ${names[j]}? (en %)</p>`,
        steps: steps(lv, [
          { name: 'Médicos alemanes a favor', f: `c · f = ${c[0]} · ${fv[0]} %`, a: favs[0], tol: 0, hint: 'Multiplicá la cantidad de alemanes por su porcentaje a favor.', ex: `alemanes a favor = ${c[0]} · ${fv[0]} / 100 = ${f2(favs[0])}.`, libre: 'A favor (alemanes)' },
          { name: 'Médicos franceses a favor', f: `c · f = ${c[1]} · ${fv[1]} %`, a: favs[1], tol: 0, hint: 'Igual que con los alemanes, con los franceses.', ex: `franceses a favor = ${c[1]} · ${fv[1]} / 100 = ${f2(favs[1])}.`, libre: 'A favor (franceses)' },
          { name: 'Médicos ingleses a favor', f: `c · f = ${c[2]} · ${fv[2]} %`, a: favs[2], tol: 0, hint: 'Igual que con los anteriores, con los ingleses.', ex: `ingleses a favor = ${c[2]} · ${fv[2]} / 100 = ${f2(favs[2])}.`, libre: 'A favor (ingleses)' },
          { name: 'Médicos a favor en total', f: 'suma de los tres resultados anteriores', a: totF, tol: 0, hint: 'Sumá los tres números que calculaste.', ex: `Total a favor = ${favs.map((x) => f2(x)).join(' + ')} = ${f2(totF)}.`, libre: 'Total a favor' },
          { name: `P(${names[j]} | a favor) en %`, f: 'P = (a favor del país) / (a favor en total) · 100', a: r2((favs[j] / totF) * 100), tol: 0.01, hint: 'Dividí el segundo resultado por el primero.', ex: `P = ${f2(favs[j])} / ${f2(totF)} · 100 = ${f2((favs[j] / totF) * 100)} %.`, libre: 'Probabilidad' }
        ]),
        how: `<p><b>Cómo se hace:</b> como el médico ya está a favor, el espacio muestral son los médicos a favor. Contás cuántos hay en total y cuántos son ${names[j]}, y dividís.</p>
<p><b>Por qué:</b> es una probabilidad condicional: $P(\\text{${names[j]}} | \\text{a favor}) = \\dfrac{\\text{a favor y ${names[j]}}}{\\text{a favor}}$. Por eso no se divide por ${N}, sino por el total de a favor.</p>
<p><b>Cantidad a favor de cada grupo:</b></p>
<p>$\\text{alemanes: } ${c[0]} \\cdot \\dfrac{${fv[0]}}{100} = ${TX(favs[0])}$ &nbsp; $\\text{franceses: } ${c[1]} \\cdot \\dfrac{${fv[1]}}{100} = ${TX(favs[1])}$ &nbsp; $\\text{ingleses: } ${c[2]} \\cdot \\dfrac{${fv[2]}}{100} = ${TX(favs[2])}$</p>
<p><b>Total a favor:</b> $${TX(favs[0])} + ${TX(favs[1])} + ${TX(favs[2])} = ${TX(totF)}$</p>
<p><b>Probabilidad:</b> $P(\\text{${names[j]}} | \\text{a favor}) = \\dfrac{${TX(favs[j])}}{${TX(totF)}} = ${TX((favs[j] / totF) * 100)}\\,\\%$</p>`
      };
    }
  });

  /* 6. Probabilidad clásica con conteo (sin reposición, complemento, suma) */
  FAMS.push({
    id: 'clasica',
    title: 'Probabilidad con conteo',
    type: 'steps',
    tipo: 'Probabilidad clásica con conteo',
    make(R, lv) {
      const v = R.int(0, 2);
      if (v === 0) {
        const N = R.int(15, 22), D = R.int(2, 5), n = R.int(3, 5), k = R.int(1, 2);
        const tot = comb(N, n), fav = comb(D, k) * comb(N - D, n - k);
        return {
          tipo: 'Probabilidad clásica con combinaciones sin repetición (sin reposición)',
          q: `<p>En una gomería hay ${N} neumáticos, de los cuales ${D} están defectuosos. Si se eligen ${n} al azar, ¿qué probabilidad hay de que exactamente ${k} esté${k > 1 ? 'n' : ''} defectuoso${k > 1 ? 's' : ''}? (en %)</p>`,
          steps: steps(lv, [
            { name: 'Casos posibles (sin repetición)', f: `C(${N},${n})`, a: tot, tol: 0, hint: 'Combinación SIN repetición: elegís n neumáticos distintos, sin importar el orden.', ex: `C(${N},${n}) = ${N}!/(${n}!·${N - n}!) = ${tot}.`, libre: 'Casos posibles' },
            { name: 'Casos favorables', f: `C(${D},${k}) · C(${N - D},${n - k})`, a: fav, tol: 0, hint: 'Los k defectuosos y los n−k buenos se eligen por separado (combinaciones sin repetición) y se multiplican.', ex: `C(${D},${k}) · C(${N - D},${n - k}) = ${comb(D, k)} · ${comb(N - D, n - k)} = ${fav}.`, libre: 'Casos favorables' },
            { name: 'Probabilidad (%)', f: 'P = favorables / posibles · 100', a: r2((fav / tot) * 100), tol: 0.01, hint: 'Dividí los favorables por los posibles.', ex: `P = ${fav} / ${tot} · 100 = ${f2((fav / tot) * 100)} %.`, libre: 'Probabilidad' }
          ]),
          how: `<p><b>Cómo se hace:</b> contás todas las formas de elegir ${n} neumáticos, contás las que tienen exactamente ${k} defectuosos, y dividís.</p>
<p><b>Por qué:</b> cada muestra de ${n} tiene la misma probabilidad; como no se repone el neumático, es combinación sin repetición. Los defectuosos y los buenos se eligen por separado, y se multiplican porque ambas elecciones ocurren juntas.</p>
<p><b>Casos posibles:</b> $${combTex(N, n)}$</p>
<p><b>Casos favorables:</b> $C(${D},${k}) \\cdot C(${N - D},${n - k}) = ${comb(D, k)} \\cdot ${comb(N - D, n - k)} = ${fav}$</p>
<p><b>Probabilidad:</b> $P = \\dfrac{${fav}}{${tot}} = ${TX(fav / tot, 4)} \\Rightarrow ${TX((fav / tot) * 100)}\\,\\%$</p>`
        };
      }
      if (v === 1) {
        // Anita reparte 3 invitaciones (una para cada amigo) al azar: se listan las permutaciones
        const n = 3;
        const perms = [[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]];
        const L = ['A', 'B', 'C'];
        // en la posición i va la invitación del amigo i; coincide si recibe la suya
        const cumple = (p) => p.map((v, i) => (v === i + 1 ? L[i] : null)).filter(Boolean);
        const tot = fact(n);
        const fav = perms.filter((p) => cumple(p).length > 0).length;
        const nom = (p) => `(${p.map((v) => L[v - 1]).join(', ')})`;
        const lista = perms
          .map((p, i) => {
            const c = cumple(p);
            return `<li>${nom(p)} → ${c.length ? `coincide la de ${c.join(' y la de ')} (cumple)` : 'ninguna coincide (no cumple)'}</li>`;
          })
          .join('');
        return {
          tipo: 'Permutaciones sin repetición y definición clásica de probabilidad',
          q: `<p>Anita tiene 3 invitaciones, cada una destinada a un amigo distinto (A, B y C), y las reparte al azar, una por amigo. ¿Qué probabilidad hay de que al menos una de las invitaciones llegue a su destino correcto? (en %)</p>`,
          steps: steps(lv, [
            { name: 'Casos posibles (permutaciones sin repetición)', f: 'P₃ = 3! = 3 · 2 · 1', a: tot, tol: 0, hint: 'Son 3 invitaciones en 3 amigos distintos: importa el orden y no hay repetición. Pₙ = n!.', ex: `P₃ = 3! = 3 · 2 · 1 = ${tot}.`, libre: 'Casos posibles' },
            { name: 'Casos favorables (listando)', f: 'permutaciones con al menos una invitación en su destino', a: fav, tol: 0, hint: 'Escribí las 6 formas de repartir y marcá las que tienen alguna invitación en su amigo correcto.', ex: `De las ${tot} formas, ${fav} tienen al menos una invitación en su destino (ver la lista en la explicación).`, libre: 'Casos favorables' },
            { name: 'Probabilidad (%)', f: 'P = favorables / posibles · 100', a: r2((fav / tot) * 100), tol: 0.01, hint: 'Dividí los favorables por los posibles.', ex: `P = ${fav} / ${tot} · 100 = ${f2((fav / tot) * 100)} %.`, libre: 'Probabilidad' }
          ]),
          how: `<p><b>Cómo se hace:</b> contás todas las formas de repartir las 3 invitaciones, después contás las que tienen al menos una invitación en su destino correcto, y aplicás la definición clásica de probabilidad.</p>
<p><b>1. Casos posibles.</b> Son 3 invitaciones en 3 amigos distintos: importa el orden y no hay repetición, así que es una permutación sin repetición: $P_3 = 3! = 3 \cdot 2 \cdot 1 = ${tot}$.</p>
<p><b>2. Casos favorables.</b> Escribimos las ${tot} formas (en cada posición, la persona que recibe la invitación de A, la de B y la de C) y miramos cuáles tienen alguna invitación en su destino correcto:</p>
<ol>${lista}</ol>
<p>Hay <b>${fav}</b> casos favorables.</p>
<p><b>3. Definición clásica.</b> El espacio muestral es finito y todas las formas son igual de probables, así que $P(\text{al menos una correcta}) = \dfrac{\text{N° casos favorables}}{\text{N° casos posibles}} = \dfrac{${fav}}{${tot}} = ${TX(fav / tot, 4)} \Rightarrow ${TX((fav / tot) * 100)}\,\%$</p>`
        };
      }
      const N = R.int(8, 11), k = R.int(3, 5);
      // impares: 1, 3, 5…  (O de ellos) · pares: 2, 4, 6…  (E de ellos)
      const O = Math.ceil(N / 2), E = Math.floor(N / 2);
      // una suma es impar si el grupo tiene una cantidad impar de números impares (j = 1, 3, 5…)
      const terms = [];
      let odd = 0;
      for (let j = 1; j <= k; j += 2) {
        const t = comb(O, j) * comb(E, k - j);
        if (t > 0) terms.push({ j, t, a: comb(O, j), b: comb(E, k - j) });
        odd += t;
      }
      const total = comb(N, k);
      const oddPlain = terms.map((t) => `C(${O},${t.j})·C(${E},${k - t.j})`).join(' + ');
      return {
        tipo: 'Probabilidad clásica con combinaciones sin repetición (suma de números)',
        q: `<p>En un equipo hay ${N} jugadores con las camisetas numeradas del 1 al ${N}. Si se eligen ${k} jugadores al azar, ¿cuál es la probabilidad de que la suma de sus números sea impar? (en %)</p>`,
        steps: steps(lv, [
          { name: 'Casos posibles (sin repetición)', f: `C(${N},${k})`, a: comb(N, k), tol: 0, hint: 'Combinación SIN repetición: son grupos de jugadores, no importa el orden.', ex: `C(${N},${k}) = ${N}!/(${k}!·${N - k}!) = ${comb(N, k)}.`, libre: 'Casos posibles' },
          { name: 'Casos con suma impar', f: 'cantidad de grupos con suma impar', a: odd, tol: 0, hint: 'Una suma es impar si tiene una cantidad impar de números impares. Contá por grupos.', ex: `${oddPlain} = ${odd} grupos con suma impar (ver la explicación con cada operación).`, libre: 'Casos favorables' },
          { name: 'Probabilidad (%)', f: 'P = favorables / posibles · 100', a: r2((odd / total) * 100), tol: 0.01, hint: 'Dividí los favorables por los posibles.', ex: `P = ${odd} / ${total} · 100 = ${f2((odd / total) * 100)} %.`, libre: 'Probabilidad' }
        ]),
        how: `<p><b>Cómo se hace:</b> contás los grupos posibles de ${k} jugadores, los que tienen suma impar, y dividís.</p>
<p><b>Lógica:</b> la suma de varios números es impar solo si la cantidad de números impares del grupo es impar: cada impar invierte la paridad y cada par no la cambia. Entonces, en vez de mirar cada suma, contamos los grupos según <i>cuántos impares</i> tienen.</p>
<p>Hay $O = ${O}$ impares (1, 3, 5, …) y $E = ${E}$ pares (2, 4, 6, …). Si el grupo tiene $j$ impares, tiene $${k} - j$ pares. Los grupos con $j$ impares se forman eligiendo $j$ de los impares y $${k} - j$ de los pares, así que son $C(O,j) \\cdot C(E,${k}-j)$. Como eligen de grupos distintos, se multiplican.</p>
<p><b>Casos posibles:</b> $${combTex(N, k)}$</p>
<p><b>Casos favorables:</b> sumamos solo los $j$ impares (1, 3, …), porque son los que dan suma impar:</p>
<ul>${terms.map((t) => `<li>$j = ${t.j}$: $C(${O},${t.j}) \\cdot C(${E},${k - t.j}) = ${t.a} \\cdot ${t.b} = ${t.t}$</li>`).join('')}</ul>
<p>$${terms.map((t) => t.t).join(' + ')} = ${odd}$ grupos con suma impar.</p>
<p><b>Probabilidad:</b> $P = \\dfrac{${odd}}{${total}} = ${TX(odd / total, 4)} \\Rightarrow ${TX((odd / total) * 100)}\\,\\%$</p>`
      };
    }
  });

  /* ---------- datos agrupados en intervalos (variable continua) ----------
     Ancho A = (Vmáx − Vmín) / (1 + 3,322·log n), redondeado hacia arriba.
     Intervalos [L; L + A) arrancando en el mínimo, hasta cubrir el máximo. Marca xₘ = (L + Lₛ)/2. */
  const agrupar = (R) => {
    let data, n, mn, mx, A, K;
    do {
      n = R.int(30, 45);
      const lo = R.int(20, 60), w = R.int(20, 45);
      data = Array.from({ length: n }, () => R.int(lo, lo + w));
      mn = Math.min(...data);
      mx = Math.max(...data);
      A = Math.ceil((mx - mn) / (1 + 3.322 * Math.log10(n)));
      K = Math.floor((mx - mn) / A) + 1;
    } while (A < 2);
    const cls = Array.from({ length: K }, (_, i) => {
      const L = mn + i * A;
      return { L, U: L + A, xm: L + A / 2, f: data.filter((x) => x >= L && x < L + A).length };
    });
    let F = 0;
    cls.forEach((c) => {
      c.Fant = F;
      F += c.f;
      c.F = F;
      c.h = c.f / n;
      c.H = F / n;
    });
    return { data, n, mn, mx, A, K, cls };
  };
  const modalUnico = (cls) => {
    const mx = Math.max(...cls.map((c) => c.f));
    const idx = cls.filter((c) => c.f === mx);
    return idx.length === 1 ? cls.indexOf(idx[0]) : -1;
  };

  /* 7. Armado de intervalos (datos sueltos → intervalos) */
  FAMS.push({
    id: 'intervalos',
    title: 'Armado de intervalos de clase',
    type: 'steps',
    tipo: 'Datos agrupados en intervalos (variable continua): armado de intervalos y medidas',
    make(R, lv) {
      let g, im;
      do {
        g = agrupar(R);
        im = modalUnico(g.cls);
      } while (im < 0);
      const { n, mn, mx, A, K, cls } = g;
      const modal = cls[im];
      const ik = cls.findIndex((c) => c.F >= n / 2);
      const med = cls[ik];
      const me = med.L + ((n / 2 - med.Fant) / med.f) * A;
      const lnA = 1 + 3.322 * Math.log10(n);
      const st = steps(lv, [
        ...(lv === 'facil'
          ? [
              { name: 'Valor mínimo (Vmín)', f: 'el dato más chico', a: mn, tol: 0, hint: 'Recorré todos los datos y quedate con el más chico.', ex: `Vmín = ${mn}, el dato más chico de la lista.` },
              { name: 'Valor máximo (Vmáx)', f: 'el dato más grande', a: mx, tol: 0, hint: 'Igual que el mínimo, pero con el más grande.', ex: `Vmáx = ${mx}, el dato más grande de la lista.` }
            ]
          : []),
        { name: 'Ancho de cada intervalo (A)', f: 'A = (Vmáx − Vmín) / (1 + 3,322·log n), redondeado hacia arriba', a: A, tol: 0, hint: `Usá Vmáx = ${mx}, Vmín = ${mn} y n = ${n}. Calculá el denominador con log(${n}) en base 10 y redondeá hacia arriba.`, ex: `A = (${mx} − ${mn}) / (1 + 3,322·log ${n}) = ${mx - mn} / ${TX(lnA, 3)} = ${TX((mx - mn) / lnA, 2)} → ${A} (redondeado hacia arriba).`, libre: 'Ancho A' },
        { name: 'Cantidad de intervalos (K)', f: 'K = (Vmáx − Vmín) / A + 1', a: K, tol: 0, hint: 'Los intervalos arrancan en el mínimo y tienen que cubrir hasta el máximo.', ex: `K = (${mx} − ${mn}) / ${A} + 1 = ${K} intervalos. El último llega a ${mn + K * A}, así que cubre el máximo ${mx}.`, libre: 'Intervalos' },
        { name: 'Frecuencia del primer intervalo (f₁)', f: `contá los datos en [${cls[0].L}; ${cls[0].U})`, a: cls[0].f, tol: 0, hint: `Incluí los datos iguales a ${cls[0].L} y excluí los iguales a ${cls[0].U}.`, ex: `En [${cls[0].L}; ${cls[0].U}) caen ${cls[0].f} datos (los que cumplen ${cls[0].L} ≤ x < ${cls[0].U}).`, libre: 'f₁' },
        { name: 'Marca de clase del intervalo modal (xₘ)', f: 'xₘ = (Lᵢ + Lₛ) / 2', a: modal.xm, tol: 0.01, hint: 'El intervalo modal es el de mayor frecuencia absoluta. Su marca es su punto medio.', ex: `Intervalo modal [${modal.L}; ${modal.U}) con f = ${modal.f}. xₘ = (${modal.L} + ${modal.U}) / 2 = ${TX(modal.xm)}.`, libre: 'Marca modal' },
        { name: 'Mediana agrupada (Me)', f: 'Me = Lᵢ + (n/2 − Fᵢ₋₁) / fᵢ · A', a: r2(me), hint: `n/2 = ${n / 2}. El intervalo mediano es el primero con F ≥ ${n / 2}.`, ex: `n/2 = ${n / 2}. Intervalo mediano [${med.L}; ${med.U}), con F₋₁ = ${med.Fant} y f = ${med.f}. Me = ${med.L} + (${n / 2} − ${med.Fant}) / ${med.f} · ${A} = ${f2(me)}.`, libre: 'Mediana' }
      ]);
      const lines = cls.map((c) => `$[${c.L};\\,${c.U})$: $f_i = ${c.f}$, $F_i = ${c.F}$, $x_m = ${TX(c.xm)}$`);
      return {
        q: `<p>Se midieron ${n} valores de una variable continua (una medición por unidad):</p>` +
          `<p>${g.data.join('; ')}</p>` +
          `<p>Armá los intervalos de clase de igual ancho que cubran todos los datos, y calculá la marca de clase del intervalo modal y la mediana agrupada.</p>`,
        steps: st,
        how: `<p><b>Cómo se hace:</b> primero definís el ancho de los intervalos, después cuántos son, luego contás los datos en cada intervalo y por último calculás las medidas sobre los intervalos.</p>
<p><b>Por qué:</b> una variable continua no tiene valores repetidos que se puedan contar uno por uno, así que se agrupa en intervalos. Para que la tabla sea legible, el número de intervalos sale de la cantidad de datos (Sturges: $K \\approx 1 + 3{,}322\\log n$) y el ancho debe ser igual en todos. Los intervalos son $[L; L+A)$: el límite inferior entra y el superior no, así cada dato cae en un solo intervalo.</p>
<p><b>1. Ancho.</b> $A = \\dfrac{V_{máx} - V_{mín}}{1 + 3{,}322 \\log n} = \\dfrac{${mx} - ${mn}}{1 + 3{,}322 \\cdot \\log ${n}} = \\dfrac{${mx - mn}}{${TX(lnA, 3)}} = ${TX((mx - mn) / lnA, 2)} \\Rightarrow A = ${A}$ (hacia arriba)</p>
<p><b>2. Intervalos</b> (desde ${mn} hasta que cubran ${mx}):</p>
<ul>${lines.map((l) => `<li>${l}</li>`).join('')}</ul>
<p><b>3. Mediana agrupada.</b> $n/2 = ${n / 2}$. La acumulada supera ${n / 2} en el intervalo $[${med.L};${med.U})$, con $F_{i-1} = ${med.Fant}$ y $f_i = ${med.f}$:</p>
<p>$Me = L_i + \\dfrac{n/2 - F_{i-1}}{f_i} \\cdot A = ${med.L} + \\dfrac{${n / 2} - ${med.Fant}}{${med.f}} \\cdot ${A} = ${TX(me)}$</p>
<p><b>Por qué la mediana sale así:</b> la mediana es el valor que deja la mitad de los datos a cada lado. Dentro del intervalo mediano no sabemos dónde están los datos, así que se supone repartidos de forma pareja y se toma la proporción que falta para llegar a n/2.</p>`
      };
    }
  });

  /* 8. Tabla de frecuencias con intervalos ya dados */
  FAMS.push({
    id: 'tablaagrupada',
    title: 'Tabla de frecuencias con intervalos',
    type: 'table',
    tipo: 'Tabla de frecuencias con datos agrupados (intervalos ya definidos)',
    make(R, lv) {
      const g = agrupar(R);
      const { n, A, cls } = g;
      const rows = cls.map((c) => [`${c.L} – ${c.U}`, { a: c.xm, tol: 0.01 }, { a: c.f }, { a: c.F }, { a: r2(c.h), tol: 0.01 }, { a: r2(c.H), tol: 0.01 }]);
      const q =
        `<p>Se midieron ${n} valores de una variable continua. Los intervalos de clase ya están definidos (ancho ${A}, cada intervalo incluye su límite inferior y excluye el superior):</p>` +
        `<p>${R.shuffle(g.data).join('; ')}</p>` +
        `<p>Completá la tabla: marca de clase xᵢ, fᵢ, Fᵢ, hᵢ y Hᵢ.</p>` +
        (lv === 'facil'
          ? `<div class="tip"><p><b>Fórmulas:</b> xᵢ = (Lᵢ + Lₛᵢ) / 2 · fᵢ = datos del intervalo · Fᵢ = acumulada · hᵢ = fᵢ / n · Hᵢ = Fᵢ / n.</p></div>`
          : '');
      return {
        q,
        cols: ['Intervalo', 'x<sub>i</sub>', 'f<sub>i</sub>', 'F<sub>i</sub>', 'h<sub>i</sub>', 'H<sub>i</sub>'],
        rows,
        footer: ['Total', '', { a: n }, '', { a: 1, tol: 0.01 }, ''],
        how: `<p><b>Cómo se hace:</b> para cada intervalo calculás la marca (punto medio), contás los datos que caen en él, los acumulás y dividís por n.</p>
<p><b>Por qué:</b> la marca xᵢ representa a todo el intervalo; fᵢ cuenta cuántos datos caen en el intervalo $[L;\\,L+A)$; Fᵢ suma hasta ese intervalo; hᵢ y Hᵢ son proporciones del total.</p>
<ul>${cls.map((c) => `<li>$[${c.L};\\,${c.U})$: $x_m = \\dfrac{${c.L}+${c.U}}{2} = ${TX(c.xm)}$, $f_i = ${c.f}$, $F_i = ${c.F}$, $h_i = \\dfrac{${c.f}}{${n}} = ${TX(c.h)}$, $H_i = \\dfrac{${c.F}}{${n}} = ${TX(c.H)}$</li>`).join('')}</ul>
<p>Chequeo: $\\sum f_i = ${n} = n$ y la última $H_i = 1$.</p>`
      };
    }
  });

  /* ---------- niveles ---------- */
  const LESSON_FACIL = `
<p>El simulacro saca 5 ejercicios al azar de estos tipos (igual que los finales y recuperatorios). En el nivel fácil, cada paso te dice qué calcular, la fórmula y una pista. Al intentar cada ejercicio ves su explicación con cada operación y los datos reales.</p>
<h4>Tabla de frecuencias</h4>
<ul>
<li><b>fᵢ</b>: cantidad de veces que aparece el valor. Σfᵢ = n.</li>
<li><b>Fᵢ</b>: frecuencia acumulada (suma de las fᵢ hasta la fila).</li>
<li><b>hᵢ = fᵢ / n</b> y <b>Hᵢ = Fᵢ / n</b>: relativas. La última Hᵢ es 1.</li>
</ul>
<h4>Centralización y dispersión (datos sin agrupar)</h4>
<ul>
<li><b>Media:</b> x̄ = Σxᵢ / n.</li>
<li><b>Mediana:</b> ordenás los datos; si n es impar es el del medio, si es par el promedio de los dos del medio.</li>
<li><b>Moda:</b> el valor que más se repite.</li>
<li><b>Cuartiles:</b> Qk está en la posición k·(n+1)/4 de los datos ordenados. Si cae entre dos, interpolás.</li>
<li><b>Varianza:</b> σ² = Σ(xᵢ − x̄)² / n (si es muestra, ÷ n − 1). <b>Desvío:</b> σ = √σ².</li>
<li><b>Coeficiente de variación:</b> CV = σ / x̄ · 100 %. Sirve para comparar dispersión cuando las medias son distintas.</li>
</ul>
<h4>Combinatoria</h4>
<ul>
<li><b>Principio multiplicativo:</b> si hay a opciones y después b, son a · b.</li>
<li><b>Con repetición</b>: las opciones se repiten en cada posición (patentes). <b>Sin repetición</b>: lo ya elegido no vuelve a elegirse.</li>
<li><b>Combinaciones (no importa el orden)</b> C(n,k) = n!/(k!·(n−k)!). <b>Variaciones (importa el orden)</b> V(n,k) = n!/(n−k)!.</li>
</ul>
<h4>Probabilidad</h4>
<ul>
<li><b>Clásica:</b> P = casos favorables / casos posibles. Contás con combinaciones.</li>
<li><b>Probabilidad total:</b> P(D) = Σ P(Mᵢ) · P(D|Mᵢ).</li>
<li><b>Bayes:</b> P(Mⱼ|D) = P(Mⱼ) · P(D|Mⱼ) / P(D).</li>
<li><b>Complemento:</b> P(al menos una) = 1 − P(ninguna).</li>
</ul>
<div class="tip"><p>Escribí siempre la fórmula antes del reemplazo numérico. Respuestas con 2 decimales: con margen de 0,01 ya cuenta como bien. Si el número es entero, no hace falta poner decimales.</p></div>`;

  const LESSON_MEDIO = `
<p>Acá los pasos te dicen <b>qué calcular</b> pero no cómo ni con qué fórmula. Cada ejercicio te dice su tipo arriba. Si te trabás, volvé a la sección de conceptos o pasá al nivel fácil.</p>
<div class="tip"><p>Respuestas con 2 decimales y margen de 0,01. Los enteros no necesitan decimales.</p></div>`;

  const SIM = {
    title: 'Simulacro de examen real',
    note: 'Ejercicios al azar con los tipos de los finales, recuperatorios y promocionales: tablas, medidas, dispersión, combinatoria y probabilidad. Respuestas con 2 decimales y margen de 0,01.',
    pick: 5,
    families: FAMS,
    levels: {
      facil: {
        name: 'Fácil',
        desc: 'Te decimos qué hacer, con fórmulas, pasos, conceptos, pistas y “Comprobar” en cada paso.',
        minutes: 0,
        pick: 5,
        lesson: LESSON_FACIL
      },
      medio: {
        name: 'Medio',
        desc: 'Los mismos pasos, pero solo el nombre de lo que hay que calcular. Sin fórmulas ni conceptos.',
        minutes: 0,
        pick: 5,
        lesson: LESSON_MEDIO
      },
      dificil: {
        name: 'Difícil',
        title: 'Simulacro de examen real · Difícil',
        desc: 'Solo el enunciado, con reloj y sin correcciones hasta entregar, como en el examen.',
        minutes: 60,
        pick: 5
      }
    }
  };
  UTN.simulacros = UTN.simulacros || {};
  UTN.simulacros.pye = SIM;

  /* arma los 5 ejercicios de un simulacro. Misma semilla = mismos datos (para navegar sin que cambien). */
  UTN.simExercises = function (lv, seed) {
    const R = UTN.rng(seed || 1);
    const fams = R.shuffle(FAMS).slice(0, SIM.pick);
    return fams.map((f) => {
      const g = f.make(R, lv);
      const tipo = g.tipo || f.tipo;
      // en fácil y medio se dice el tipo de ejercicio arriba del enunciado
      const q = (lv === 'dificil' ? '' : `<p class="ex-tipo"><b>Tipo de ejercicio:</b> ${tipo}</p>`) + g.q;
      return Object.assign({ id: `pye-sim-${lv}-${f.id}`, type: f.type, famTitle: f.title }, g, {
        q,
        // explicación con las operaciones y los datos reales (se rinde en LaTeX): se muestra al intentar
        explain: g.how ? `<div class="mx">${g.how}</div>` : g.explain
      });
    });
  };
})();
