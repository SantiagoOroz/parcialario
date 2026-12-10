/* Núcleo: registro de materias, utilidades, estadística, RNG y progreso */
(function () {
  const UTN = (window.UTN = window.UTN || {});
  UTN.subjects = [];
  UTN.addSubject = function (s) {
    UTN.subjects.push(s);
  };
  /* guías de lectura por materia */
  UTN.guides = {};
  UTN.addGuide = function (subjId, sections) {
    UTN.guides[subjId] = (UTN.guides[subjId] || []).concat(sections);
  };
  /* guía completa de una materia: las secciones escritas a mano (si hay) + la mini-lección de TODAS sus etapas, en orden */
  UTN.guiaCompleta = function (s) {
    if (typeof s === 'string') s = UTN.subjects.find((x) => x.id === s);
    if (!s) return [];
    const propias = UTN.guides[s.id] || [];
    const lecciones = (s.stages || []).map((st, i) => ({ st, i })).filter((x) => x.st.lesson).map((x) => ({ id: 'gl-' + x.st.id, title: x.st.title, html: x.st.lesson, etapa: x.i + 1 }));
    return propias.concat(lecciones);
  };
  /* colores de una nota: verde = aprobado (6+), amarillo = a medias (4 a 5,9), rojo = lejos (menos de 4).
     Así un 80% nunca se ve como reprobado y un 67% no se ve igual que un 20%. */
  UTN.notaCls = (nota10) => (nota10 >= 6 ? 'pass' : nota10 >= 4 ? 'mid' : 'fail');
  /* lo mismo para el resultado de un ejercicio (score 0..1) */
  // se aprueba con 80% o más: no hace falta que esté perfecto
  UTN.aprobado = (score) => score >= 0.8 - 1e-9;
  UTN.resCls = (score) => (UTN.aprobado(score) ? 'ok' : score >= 0.4 ? 'mid' : 'bad');
  /* inserta etapas extra (ej. herramientas) en una materia ya registrada */
  UTN.addStages = function (subjId, at, stages) {
    const s = UTN.subjects.find((x) => x.id === subjId);
    if (s) s.stages.splice(Math.min(at, s.stages.length), 0, ...stages);
  };
  const findStage = (stageId) => {
    for (const s of UTN.subjects) {
      const i = s.stages.findIndex((x) => x.id === stageId);
      if (i >= 0) return { s, i, st: s.stages[i] };
    }
    return null;
  };
  /* suma ejercicios (y si hace falta, un agregado a la lección) a un tema que ya existe en cualquier materia */
  UTN.addExercises = function (stageId, exercises, extra) {
    const f = findStage(stageId);
    if (!f) return;
    f.st.exercises.push(...exercises);
    if (extra && extra.lesson) f.st.lesson = (f.st.lesson || '') + extra.lesson;
  };
  /* mueve un tema a otra materia SIN cambiar su id (así se conserva el progreso guardado) */
  UTN.moveStage = function (stageId, toSubj, at, extra) {
    const f = findStage(stageId),
      d = UTN.subjects.find((x) => x.id === toSubj);
    if (!f || !d) return;
    f.s.stages.splice(f.i, 1);
    if (extra) Object.assign(f.st, extra);
    d.stages.splice(at == null ? d.stages.length : Math.min(at, d.stages.length), 0, f.st);
  };

  /* ---------- utilidades ---------- */
  UTN.esc = function (s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  };
  UTN.norm = function (s) {
    return String(s == null ? '' : s).replace(/\s+/g, ' ').trim();
  };
  UTN.normCode = function (s) {
    // compara código ignorando espacios alrededor de símbolos
    return UTN.norm(s).replace(/\s*([(){}\[\];,.=+\-*/<>!&|:?"'])\s*/g, '$1');
  };
  /* devuelve las lecturas posibles de un número escrito por el alumno.
     "12,5" -> [12.5] ; "1.234,5" -> [1234.5] ; "154.321" -> [154.321, 154321] (ambiguo) */
  UTN.parseNums = function (s) {
    if (s == null) return [];
    let t = String(s).trim().replace(/\s/g, '').replace('%', '');
    if (t === '') return [];
    if (/^-?\d+\/\d+$/.test(t)) {
      const [a, b] = t.split('/').map(Number);
      return [a / b];
    }
    if (/^-?\d{1,3}(\.\d{3}){2,}(,\d+)?$/.test(t) || /^-?\d{1,3}(\.\d{3})+,\d+$/.test(t)) return [Number(t.replace(/\./g, '').replace(',', '.'))];
    if (/^-?\d{1,3}(,\d{3}){2,}(\.\d+)?$/.test(t)) return [Number(t.replace(/,/g, ''))];
    const out = [Number(t.replace(',', '.'))];
    if (/^-?[1-9]\d{0,2}\.\d{3}$/.test(t)) out.push(Number(t.replace('.', '')));
    return out.filter((x) => !isNaN(x));
  };
  UTN.parseNum = function (s) {
    const r = UTN.parseNums(s);
    return r.length ? r[0] : NaN;
  };
  /* cantidad de decimales de un número tal como lo escribe el ejercicio */
  UTN.decimalsOf = function (a) {
    const s = String(a);
    const i = s.indexOf('.');
    return i < 0 || /e/i.test(s) ? 0 : s.length - i - 1;
  };
  /* tolerancia efectiva: si el ejercicio la fija (tol > 0), esa manda.
     Si no, las respuestas enteros o con 2 decimales son exactas, y las de muchos decimales
     aceptan el redondeo a 2 decimales (±0,005), para no castigar el redondeo. */
  UTN.effTol = function (tol, target) {
    if (tol != null && tol > 0) return tol;
    if (Number.isInteger(target) || UTN.decimalsOf(target) <= 2) return 0;
    return 0.005;
  };
  UTN.numMatch = function (s, target, tol) {
    const T = typeof target === 'string' ? UTN.parseNum(target) : Number(target);
    if (isNaN(T)) return false;
    const eff = UTN.effTol(tol, T);
    return UTN.parseNums(s).some((v) => Math.abs(v - T) <= eff + 1e-9);
  };
  UTN.fmt = function (x, d) {
    if (typeof x !== 'number' || !isFinite(x)) return String(x);
    const r = d == null ? Math.round(x * 10000) / 10000 : Number(x.toFixed(d));
    return String(r).replace('.', ',');
  };

  /* ---------- RNG con semilla ---------- */
  UTN.rng = function (seed) {
    let a = seed >>> 0 || 1;
    const next = function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    const R = {
      next,
      int: (lo, hi) => lo + Math.floor(next() * (hi - lo + 1)),
      float: (lo, hi, dec) => {
        const v = lo + next() * (hi - lo);
        return dec == null ? v : Number(v.toFixed(dec));
      },
      pick: (arr) => arr[Math.floor(next() * arr.length)],
      shuffle: (arr) => {
        const b = arr.slice();
        for (let i = b.length - 1; i > 0; i--) {
          const j = Math.floor(next() * (i + 1));
          [b[i], b[j]] = [b[j], b[i]];
        }
        return b;
      },
      sample: (n, fn) => Array.from({ length: n }, (_, i) => fn(i))
    };
    return R;
  };
  UTN.shuffle = function (arr) {
    return UTN.rng((Math.random() * 1e9) | 0).shuffle(arr);
  };

  /* ---------- estadística ---------- */
  const S = (UTN.stats = {});
  const sorted = (a) => a.slice().sort((x, y) => x - y);
  S.round = (x, d = 2) => Math.round(x * Math.pow(10, d)) / Math.pow(10, d);
  S.sum = (a) => a.reduce((s, x) => s + x, 0);
  S.mean = (a) => S.sum(a) / a.length;
  S.median = (a) => {
    const s = sorted(a),
      n = s.length;
    return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2;
  };
  S.modes = (a) => {
    const c = new Map();
    a.forEach((x) => c.set(x, (c.get(x) || 0) + 1));
    const m = Math.max(...c.values());
    if (m === 1 && c.size > 1) return [];
    return [...c.entries()].filter((e) => e[1] === m).map((e) => e[0]).sort((x, y) => x - y);
  };
  S.quantilePos = (a, k) => {
    const s = sorted(a),
      n = s.length;
    const pos = (k * (n + 1)) / 4;
    if (pos <= 1) return s[0];
    if (pos >= n) return s[n - 1];
    const i = Math.floor(pos),
      f = pos - i;
    return s[i - 1] + f * (s[i] - s[i - 1]);
  };
  S.quartiles = (a) => {
    const s = sorted(a),
      n = s.length;
    const lo = s.slice(0, Math.floor(n / 2)),
      hi = s.slice(Math.ceil(n / 2));
    return {
      q1: S.quantilePos(s, 1),
      q2: S.median(s),
      q3: S.quantilePos(s, 3),
      q1t: lo.length ? S.median(lo) : s[0],
      q3t: hi.length ? S.median(hi) : s[n - 1],
      min: s[0],
      max: s[n - 1]
    };
  };
  S.varPop = (a) => {
    const m = S.mean(a);
    return S.sum(a.map((x) => (x - m) ** 2)) / a.length;
  };
  S.varSample = (a) => {
    const m = S.mean(a);
    return S.sum(a.map((x) => (x - m) ** 2)) / (a.length - 1);
  };
  S.sdPop = (a) => Math.sqrt(S.varPop(a));
  S.sdSample = (a) => Math.sqrt(S.varSample(a));
  S.cv = (a, sample) => (sample ? S.sdSample(a) : S.sdPop(a)) / S.mean(a);
  S.freq = (a) => {
    const c = new Map();
    a.forEach((x) => c.set(x, (c.get(x) || 0) + 1));
    const xs = [...c.keys()].sort((x, y) => (typeof x === 'number' ? x - y : String(x).localeCompare(String(y))));
    let F = 0;
    const n = a.length;
    return xs.map((x) => {
      const f = c.get(x);
      F += f;
      return { x, f, F, h: f / n, H: F / n };
    });
  };
  S.grouped = (classes, f) => {
    const n = S.sum(f);
    let F = 0;
    const rows = classes.map((c, i) => {
      F += f[i];
      return { li: c[0], ls: c[1], mc: (c[0] + c[1]) / 2, f: f[i], F, h: f[i] / n, H: F / n };
    });
    const mean = S.sum(rows.map((r) => r.mc * r.f)) / n;
    let mi = rows.findIndex((r) => r.F >= n / 2);
    const mr = rows[mi],
      A = mr.ls - mr.li;
    const Fprev = mi > 0 ? rows[mi - 1].F : 0;
    const median = mr.li + ((n / 2 - Fprev) / mr.f) * A;
    let mo = 0;
    rows.forEach((r, i) => {
      if (r.f > rows[mo].f) mo = i;
    });
    const fr = rows[mo];
    const d1 = fr.f - (mo > 0 ? rows[mo - 1].f : 0);
    const d2 = fr.f - (mo < rows.length - 1 ? rows[mo + 1].f : 0);
    const mode = d1 + d2 === 0 ? fr.mc : fr.li + (d1 / (d1 + d2)) * (fr.ls - fr.li);
    const ss = S.sum(rows.map((r) => r.f * (r.mc - mean) ** 2));
    const quart = (k) => {
      const target = (k * n) / 4;
      const i = rows.findIndex((r) => r.F >= target);
      const r = rows[i],
        Fp = i > 0 ? rows[i - 1].F : 0;
      return r.li + ((target - Fp) / r.f) * (r.ls - r.li);
    };
    return {
      n,
      rows,
      mean,
      median,
      mode,
      medianClass: mi,
      modalClass: mo,
      varPop: ss / n,
      varSample: ss / (n - 1),
      q1: quart(1),
      q3: quart(3)
    };
  };
  S.sturges = (n) => 1 + 3.322 * Math.log10(n);
  S.fact = (n) => {
    let r = 1;
    for (let i = 2; i <= n; i++) r *= i;
    return r;
  };
  S.perm = (n, k) => {
    if (k == null) k = n;
    let r = 1;
    for (let i = 0; i < k; i++) r *= n - i;
    return r;
  };
  S.comb = (n, k) => {
    if (k < 0 || k > n) return 0;
    k = Math.min(k, n - k);
    let r = 1;
    for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i;
    return Math.round(r);
  };
  S.binom = (n, p, k) => S.comb(n, k) * Math.pow(p, k) * Math.pow(1 - p, n - k);
  S.erf = (x) => {
    const t = 1 / (1 + 0.3275911 * Math.abs(x));
    const y =
      1 -
      ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) *
        t *
        Math.exp(-x * x);
    return x >= 0 ? y : -y;
  };
  S.normCdf = (z) => 0.5 * (1 + S.erf(z / Math.SQRT2));
  S.normPdf = (x, mu = 0, s = 1) => Math.exp(-0.5 * ((x - mu) / s) ** 2) / (s * Math.sqrt(2 * Math.PI));

  /* ---------- progreso (localStorage, tolerante a fallos) ---------- */
  const KEY = 'parcialario-tup-v1';
  /* skip: etapas salteadas tras un diagnóstico · conf: calibración de confianza · notes: notas por etapa
     flags: contenido dudoso · cur: bandeja de curiosidad · real: práctica real registrada · days: actividad por día · cfg: ajustes */
  /* diario: entradas del diario de aprendizaje · puentes: conexiones entre temas que explicaste (nota y fecha) */
  /* logros: insignias desbloqueadas · hist: foto diaria del avance (para el gráfico de evolución) · custom: materias que creó el usuario */
  const blank = () => ({ ex: {}, errs: {}, xp: 0, exams: [], seen: {}, srs: {}, cfg: {}, skip: {}, conf: {}, notes: {}, flags: {}, cur: [], real: {}, days: {}, logros: {}, hist: {}, custom: [], diario: [], puentes: {}, notas: [] });
  let P = blank();
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) P = Object.assign(blank(), JSON.parse(raw));
  } catch (e) {}
  UTN.progress = P;
  /* fecha local YYYY-MM-DD (no UTC: a las 21 h de Argentina UTC ya es "mañana") */
  UTN.hoy = function (d) {
    d = d || new Date();
    const z = (n) => (n < 10 ? '0' : '') + n;
    return d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate());
  };
  /* ajustes personales (con valores por defecto) */
  const CFG0 = { pausadas: {}, interes: {}, nuevosDia: 3, retObj: 0.9, confObl: false, hoyMin: 25, hoyAnimo: 'normal', fechas: [], dif: {}, prereq: {}, temaReq: {}, metaDia: 8, proposito: '' };
  UTN.cfg = () => Object.assign({}, CFG0, P.cfg || {});
  UTN.setCfg = function (k, v) {
    P.cfg = P.cfg || {};
    P.cfg[k] = v;
    UTN.save();
  };
  /* actividad del día: ex = ejercicios, rev = repasos, nuevo = temas nuevos que quedaron cubiertos */
  UTN.logDay = function (k, n) {
    const d = (P.days[UTN.hoy()] = P.days[UTN.hoy()] || { ex: 0, rev: 0, nuevo: 0 });
    d[k] = (d[k] || 0) + (n || 1);
  };
  UTN.save = function () {
    try {
      localStorage.setItem(KEY, JSON.stringify(P));
    } catch (e) {}
  };
  UTN.resetProgress = function () {
    Object.keys(P).forEach((k) => delete P[k]);
    Object.assign(P, blank());
    UTN.save();
  };
  /* historial: la nota de cada intento (no solo aprobado o no), para sacar conclusiones después */
  UTN.logNota = function (ex, meta, score, detail) {
    P.notas = P.notas || [];
    P.notas.push({ when: Date.now(), id: ex.id, subj: meta.subj, stage: meta.stage, tipo: ex.mode === 'free' ? 'definicion-libre' : ex.type, n: Math.round(score * 1000) / 1000, d: String(detail || '').slice(0, 160) });
    if (P.notas.length > 5000) P.notas.splice(0, P.notas.length - 5000);
  };
  /* lo que ya habías sacado con 80% o más antes de este cambio deja de figurar como error */
  UTN.revisarAprobados = function () {
    Object.keys(P.ex).forEach((id) => {
      const r = P.ex[id];
      if (r.s === 'fail' && UTN.aprobado(r.best || 0)) {
        r.s = 'ok';
        if (P.errs[id]) P.errs[id].fixed = true;
      }
    });
  };
  UTN.revisarAprobados();
  /* registra el resultado de un ejercicio de práctica */
  UTN.record = function (ex, meta, score, detail) {
    const r = P.ex[ex.id] || { s: null, tries: 0, best: 0 };
    r.tries++;
    const firstTime = r.s !== 'ok';
    r.best = Math.max(r.best || 0, score);
    r.last = Date.now();
    r.h = meta.hints || 0; // pistas usadas en este intento
    if (UTN.aprobado(score)) {
      r.cl = (r.cl || 0) + (!meta.hints && meta.conf !== 'a' ? 1 : 0); // aciertos "limpios": sin pistas y sin ir por intuición
      if (firstTime) P.xp += r.tries === 1 ? 10 : 5;
      r.s = 'ok';
      if (P.errs[ex.id]) P.errs[ex.id].fixed = true;
    } else {
      r.fails = (r.fails || 0) + 1;
      if (r.s !== 'ok') r.s = 'fail';
      P.errs[ex.id] = {
        subj: meta.subj,
        stage: meta.stage,
        when: Date.now(),
        n: ((P.errs[ex.id] && P.errs[ex.id].n) || 0) + 1,
        fixed: false,
        detail: detail || '',
        hc: meta.conf === 's' || (P.errs[ex.id] && P.errs[ex.id].hc) || false // error con mucha confianza: el más valioso para aprender
      };
    }
    if (meta.conf) {
      const c = (P.conf[meta.conf] = P.conf[meta.conf] || { n: 0, ok: 0 });
      c.n++;
      if (UTN.aprobado(score)) c.ok++;
    }
    UTN.logNota(ex, meta, score, detail);
    UTN.logDay('ex');
    P.ex[ex.id] = r;
    UTN.save();
    return r;
  };
  UTN.spendHint = function () {
    P.xp = Math.max(0, P.xp - 1);
    UTN.save();
  };
})();
