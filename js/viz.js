/* Visualizaciones: resaltado de código, maquetas Swing, gráficos estadísticos, UML, Venn, DER */
(function () {
  const UTN = window.UTN;
  const esc = UTN.esc;
  const V = (UTN.viz = {});

  /* ---------- resaltado de código ---------- */
  const KW = {
    java:
      'abstract boolean break byte case catch char class continue default do double else enum extends final finally float for if implements import instanceof int interface long new null package private protected public return short static super switch this throw throws try void while true false var',
    sql:
      'select from where and or not in is null like between order by group having as on join inner left right outer full cross union intersect except all distinct create table primary key foreign references constraint unique check default insert into values update set delete drop alter add column cascade restrict integer smallint varchar numeric date generated always identity count sum avg min max database if exists rename to text real limit asc desc case when then else end'
  };
  const KWSET = {};
  Object.keys(KW).forEach((l) => (KWSET[l] = new Set(KW[l].split(' '))));
  V.hl = function (code, lang) {
    lang = lang || 'java';
    if (lang === 'plain') return esc(code);
    const kws = KWSET[lang] || KWSET.java;
    const re =
      lang === 'sql'
        ? /(--[^\n]*)|('(?:[^'\\]|\\.)*')|(\b\d+(?:\.\d+)?\b)|([A-Za-z_][\w]*)/g
        : /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)')|(\b\d+(?:\.\d+)?[fFdDlL]?\b)|(@?[A-Za-z_][\w]*)/g;
    let out = '',
      last = 0,
      m;
    while ((m = re.exec(code))) {
      out += esc(code.slice(last, m.index));
      const t = m[0];
      if (m[1]) out += '<span class="t-com">' + esc(t) + '</span>';
      else if (m[2]) out += '<span class="t-str">' + esc(t) + '</span>';
      else if (m[3]) out += '<span class="t-num">' + esc(t) + '</span>';
      else {
        const low = lang === 'sql' ? t.toLowerCase() : t;
        if (kws.has(low)) out += '<span class="t-kw">' + esc(t) + '</span>';
        else if (t[0] === '@') out += '<span class="t-ann">' + esc(t) + '</span>';
        else if (lang === 'java' && /^[A-Z]/.test(t)) out += '<span class="t-type">' + esc(t) + '</span>';
        else out += esc(t);
      }
      last = re.lastIndex;
    }
    return out + esc(code.slice(last));
  };
  V.code = function (code, lang) {
    return '<pre class="code"><code>' + V.hl(code, lang) + '</code></pre>';
  };
  /* resalta los <pre class="code java"> que vengan en HTML de lecciones */
  V.hlIn = function (root) {
    root.querySelectorAll('pre.code:not([data-hl])').forEach((pre) => {
      const lang = pre.classList.contains('sql') ? 'sql' : pre.classList.contains('plain') ? null : 'java';
      pre.setAttribute('data-hl', '1');
      if (!lang) return;
      const txt = pre.textContent;
      pre.innerHTML = '<code>' + V.hl(txt.replace(/^\n/, ''), lang) + '</code>';
    });
  };

  /* ---------- maqueta de formulario Swing ---------- */
  V.mock = function (m) {
    const comp = (c) => {
      const tip = c.id ? ' title="' + esc(c.id) + '" data-id="' + esc(c.id) + '"' : '';
      const off = c.off ? ' sw-off' : '';
      switch (c.k) {
        case 'label':
          return '<span class="sw-label"' + tip + '>' + esc(c.t) + '</span>';
        case 'text':
          return '<span class="sw-text' + off + '"' + tip + '>' + esc(c.v || '') + '</span>';
        case 'area':
          return '<span class="sw-area' + off + '"' + tip + '>' + esc(c.v || '').replace(/\n/g, '<br>') + '</span>';
        case 'combo':
          return '<span class="sw-combo' + off + '"' + tip + '><span>' + esc(c.v || '') + '</span><i>▾</i></span>';
        case 'spin':
          return '<span class="sw-spin' + off + '"' + tip + '><span>' + esc(c.v || '') + '</span><i>▴<br>▾</i></span>';
        case 'check':
          return '<span class="sw-check' + off + '"' + tip + '><i class="' + (c.on ? 'on' : '') + '"></i>' + esc(c.t) + '</span>';
        case 'radio':
          return '<span class="sw-radio' + off + '"' + tip + '><i class="' + (c.on ? 'on' : '') + '"></i>' + esc(c.t) + '</span>';
        case 'button':
          return '<span class="sw-btn' + off + '"' + tip + '>' + esc(c.t) + '</span>';
        case 'title':
          return '<span class="sw-h"' + tip + '>' + esc(c.t) + '</span>';
        default:
          return '';
      }
    };
    let h = '<div class="sw-win" role="img" aria-label="Maqueta de formulario ' + esc(m.title || '') + '">';
    h += '<div class="sw-bar"><span>☕ ' + esc(m.title || 'JFrame') + '</span><span class="sw-ctl">─ ☐ ✕</span></div><div class="sw-body">';
    (m.rows || []).forEach((r) => {
      h += '<div class="sw-row">' + r.map(comp).join('') + '</div>';
    });
    if (m.list) {
      h += '<div class="sw-list">' + m.list.map((x, i) => '<div class="' + (m.listSel === i ? 'sel' : '') + '">' + esc(x) + '</div>').join('') + '</div>';
    }
    if (m.table) {
      h += '<div class="sw-table"><table><thead><tr>' + m.table.cols.map((c) => '<th>' + esc(c) + '</th>').join('') + '</tr></thead><tbody>';
      (m.table.rows || []).forEach((r, i) => {
        h += '<tr class="' + (m.table.sel === i ? 'sel' : '') + '">' + r.map((c) => '<td>' + esc(c) + '</td>').join('') + '</tr>';
      });
      if (!(m.table.rows || []).length) h += '<tr><td colspan="' + m.table.cols.length + '" class="sw-empty">&nbsp;</td></tr>';
      h += '</tbody></table></div>';
    }
    h += '</div></div>';
    return h;
  };

  /* ---------- helpers SVG ---------- */
  const nice = (lo, hi, n) => {
    const span = hi - lo || 1;
    const step0 = span / (n || 5);
    const mag = Math.pow(10, Math.floor(Math.log10(step0)));
    const step = [1, 2, 2.5, 5, 10].map((k) => k * mag).find((s) => s >= step0) || step0;
    const a = Math.floor(lo / step) * step,
      b = Math.ceil(hi / step) * step;
    const ticks = [];
    for (let t = a; t <= b + step / 2; t += step) ticks.push(Number(t.toFixed(10)));
    return { a, b, ticks };
  };
  const numLbl = (x) => {
    const ax = Math.abs(x);
    if (ax >= 1e6) return UTN.fmt(x / 1e6, 1) + ' M';
    if (ax >= 1e4) return UTN.fmt(x / 1e3, 0) + ' k';
    return UTN.fmt(x, 2);
  };
  const wrap = (svg, cap) => '<figure class="viz">' + svg + (cap ? '<figcaption>' + cap + '</figcaption>' : '') + '</figure>';

  /* histograma: clases contiguas */
  V.hist = function (s) {
    const W = 560,
      H = 260,
      L = 46,
      R = 14,
      T = 16,
      B = 40;
    const cls = s.classes,
      f = s.f;
    const lo = cls[0][0],
      hi = cls[cls.length - 1][1];
    const ymax = Math.max(...f, ...(s.f2 || [0]));
    const ny = nice(0, ymax, 4);
    const x = (v) => L + ((v - lo) / (hi - lo)) * (W - L - R);
    const y = (v) => H - B - (v / ny.b) * (H - T - B);
    let g = '';
    ny.ticks.forEach((t) => {
      g += `<line x1="${L}" x2="${W - R}" y1="${y(t)}" y2="${y(t)}" class="grid"/><text x="${L - 6}" y="${y(t) + 4}" class="ax" text-anchor="end">${numLbl(t)}</text>`;
    });
    cls.forEach((c, i) => {
      g += `<rect x="${x(c[0])}" y="${y(f[i])}" width="${x(c[1]) - x(c[0])}" height="${y(0) - y(f[i])}" class="bar ${s.cls || ''}"><title>[${c[0]} – ${c[1]}) : ${f[i]}</title></rect>`;
      if (s.f2 && s.f2[i] != null)
        g += `<rect x="${x(c[0]) + 3}" y="${y(s.f2[i])}" width="${x(c[1]) - x(c[0]) - 6}" height="${y(0) - y(s.f2[i])}" class="bar2"/>`;
      g += `<text x="${x(c[0])}" y="${H - B + 16}" class="ax" text-anchor="middle">${numLbl(c[0])}</text>`;
    });
    g += `<text x="${x(hi)}" y="${H - B + 16}" class="ax" text-anchor="middle">${numLbl(hi)}</text>`;
    if (s.poly) {
      const pts = cls.map((c, i) => `${x((c[0] + c[1]) / 2)},${y(f[i])}`).join(' ');
      g += `<polyline points="${pts}" class="poly"/>`;
    }
    g += `<line x1="${L}" x2="${W - R}" y1="${y(0)}" y2="${y(0)}" class="axis"/>`;
    if (s.xlabel) g += `<text x="${(L + W - R) / 2}" y="${H - 6}" class="ax lbl" text-anchor="middle">${esc(s.xlabel)}</text>`;
    return wrap(`<svg viewBox="0 0 ${W} ${H}" class="chart">${g}</svg>`, s.caption);
  };

  /* barras separadas (cualitativas / discretas) */
  V.bar = function (s) {
    const W = 560,
      H = 250,
      L = 46,
      R = 10,
      T = 14,
      B = 46;
    const n = s.labels.length;
    const ymax = Math.max(...s.f, ...(s.f2 || [0]));
    const ny = nice(0, ymax, 4);
    const bw = (W - L - R) / n;
    const y = (v) => H - B - (v / ny.b) * (H - T - B);
    let g = '';
    ny.ticks.forEach((t) => {
      g += `<line x1="${L}" x2="${W - R}" y1="${y(t)}" y2="${y(t)}" class="grid"/><text x="${L - 6}" y="${y(t) + 4}" class="ax" text-anchor="end">${numLbl(t)}</text>`;
    });
    s.labels.forEach((lb, i) => {
      const x0 = L + i * bw;
      g += `<rect x="${x0 + bw * 0.18}" y="${y(s.f[i])}" width="${bw * 0.64}" height="${y(0) - y(s.f[i])}" rx="2" class="bar"><title>${esc(lb)}: ${s.f[i]}</title></rect>`;
      if (s.f2 && s.f2[i] != null)
        g += `<rect x="${x0 + bw * 0.3}" y="${y(s.f2[i])}" width="${bw * 0.4}" height="${y(0) - y(s.f2[i])}" class="bar2"/>`;
      g += `<text x="${x0 + bw / 2}" y="${H - B + 16}" class="ax" text-anchor="middle">${esc(String(lb).slice(0, 12))}</text>`;
    });
    g += `<line x1="${L}" x2="${W - R}" y1="${y(0)}" y2="${y(0)}" class="axis"/>`;
    return wrap(`<svg viewBox="0 0 ${W} ${H}" class="chart">${g}</svg>`, s.caption);
  };

  /* diagramas de caja con escala común */
  V.box = function (s) {
    const series = s.series.filter((x) => x && x.five && x.five.every((v) => typeof v === 'number' && isFinite(v)));
    if (!series.length) return '<div class="viz-empty">Completá los valores para ver la caja.</div>';
    const all = series.flatMap((x) => x.five.concat(x.out || []));
    const nx = nice(Math.min(...all), Math.max(...all), 6);
    const W = 560,
      L = 92,
      R = 16,
      rowH = 54,
      T = 10;
    const H = T + series.length * rowH + 30;
    const x = (v) => L + ((v - nx.a) / (nx.b - nx.a || 1)) * (W - L - R);
    let g = '';
    nx.ticks.forEach((t) => {
      g += `<line x1="${x(t)}" x2="${x(t)}" y1="${T}" y2="${H - 26}" class="grid"/><text x="${x(t)}" y="${H - 10}" class="ax" text-anchor="middle">${numLbl(t)}</text>`;
    });
    series.forEach((sr, i) => {
      const [mn, q1, me, q3, mx] = sr.five;
      const cy = T + i * rowH + rowH / 2;
      const cls = sr.cls || (i === 0 ? 'b1' : 'b2');
      g += `<text x="${L - 8}" y="${cy + 4}" class="ax lbl" text-anchor="end">${esc(sr.name)}</text>`;
      g += `<line x1="${x(mn)}" x2="${x(q1)}" y1="${cy}" y2="${cy}" class="whisk ${cls}"/><line x1="${x(q3)}" x2="${x(mx)}" y1="${cy}" y2="${cy}" class="whisk ${cls}"/>`;
      g += `<line x1="${x(mn)}" x2="${x(mn)}" y1="${cy - 9}" y2="${cy + 9}" class="whisk ${cls}"/><line x1="${x(mx)}" x2="${x(mx)}" y1="${cy - 9}" y2="${cy + 9}" class="whisk ${cls}"/>`;
      g += `<rect x="${Math.min(x(q1), x(q3))}" y="${cy - 16}" width="${Math.abs(x(q3) - x(q1))}" height="32" class="boxr ${cls}"><title>Q1=${UTN.fmt(q1)}  Me=${UTN.fmt(me)}  Q3=${UTN.fmt(q3)}</title></rect>`;
      g += `<line x1="${x(me)}" x2="${x(me)}" y1="${cy - 16}" y2="${cy + 16}" class="medl"/>`;
      (sr.out || []).forEach((o) => (g += `<circle cx="${x(o)}" cy="${cy}" r="4" class="outp"><title>${UTN.fmt(o)}</title></circle>`));
    });
    return wrap(`<svg viewBox="0 0 ${W} ${H}" class="chart">${g}</svg>`, s.caption);
  };

  /* curva normal con área sombreada */
  V.normal = function (s) {
    const mu = s.mu || 0,
      sg = s.sigma || 1;
    const W = 560,
      H = 220,
      L = 20,
      R = 20,
      T = 14,
      B = 36;
    const lo = mu - 4 * sg,
      hi = mu + 4 * sg;
    const x = (v) => L + ((v - lo) / (hi - lo)) * (W - L - R);
    const pmax = UTN.stats.normPdf(mu, mu, sg);
    const y = (p) => H - B - (p / pmax) * (H - T - B);
    let pts = [];
    for (let i = 0; i <= 160; i++) {
      const v = lo + ((hi - lo) * i) / 160;
      pts.push([x(v), y(UTN.stats.normPdf(v, mu, sg))]);
    }
    let g = '';
    const a = s.from == null ? lo : Math.max(lo, s.from),
      b = s.to == null ? hi : Math.min(hi, s.to);
    if (s.from != null || s.to != null) {
      let ap = [`${x(a)},${y(0)}`];
      for (let i = 0; i <= 100; i++) {
        const v = a + ((b - a) * i) / 100;
        ap.push(`${x(v)},${y(UTN.stats.normPdf(v, mu, sg))}`);
      }
      ap.push(`${x(b)},${y(0)}`);
      g += `<polygon points="${ap.join(' ')}" class="area"/>`;
    }
    g += `<polyline points="${pts.map((p) => p.join(',')).join(' ')}" class="poly"/>`;
    g += `<line x1="${L}" x2="${W - R}" y1="${y(0)}" y2="${y(0)}" class="axis"/>`;
    for (let k = -3; k <= 3; k++) {
      const v = mu + k * sg;
      g += `<line x1="${x(v)}" x2="${x(v)}" y1="${y(0)}" y2="${y(0) + 5}" class="axis"/><text x="${x(v)}" y="${H - B + 18}" class="ax" text-anchor="middle">${numLbl(v)}</text>`;
    }
    return wrap(`<svg viewBox="0 0 ${W} ${H}" class="chart">${g}</svg>`, s.caption);
  };

  /* Venn de dos conjuntos */
  V.venn = function (s) {
    const id = 'v' + Math.random().toString(36).slice(2, 8);
    const W = 360,
      H = 210,
      r = 78,
      ax = 140,
      bx = 220,
      cy = 105;
    const A = `<circle cx="${ax}" cy="${cy}" r="${r}"/>`,
      B = `<circle cx="${bx}" cy="${cy}" r="${r}"/>`;
    let shade = '';
    const sh = s.shade;
    if (sh === 'union') shade = `<g class="vfill">${A}${B}</g>`;
    else if (sh === 'inter') shade = `<clipPath id="${id}c">${A}</clipPath><g class="vfill" clip-path="url(#${id}c)">${B}</g>`;
    else if (sh === 'a-b' || sh === 'b-a') {
      const keep = sh === 'a-b' ? A : B,
        cut = sh === 'a-b' ? B : A;
      shade = `<mask id="${id}m"><rect width="${W}" height="${H}" fill="#fff"/><g fill="#000">${cut}</g></mask><g class="vfill" mask="url(#${id}m)">${keep}</g>`;
    }
    const g = `<defs></defs>${shade}<g class="vline">${A}${B}</g><text x="${ax - 40}" y="${cy - r + 8}" class="ax lbl">${esc(s.a || 'A')}</text><text x="${bx + 28}" y="${cy - r + 8}" class="ax lbl">${esc(s.b || 'B')}</text>`;
    return wrap(`<svg viewBox="0 0 ${W} ${H}" class="chart venn">${g}</svg>`, s.caption);
  };

  /* tabla relacional */
  V.rel = function (s) {
    let h = '<div class="reltab"><table>';
    if (s.title) h += '<caption>' + esc(s.title) + '</caption>';
    h += '<thead><tr>' + s.cols.map((c) => '<th>' + esc(c) + '</th>').join('') + '</tr></thead><tbody>';
    (s.rows || []).forEach((r) => {
      h += '<tr' + (r._cls ? ' class="' + r._cls + '"' : '') + '>' + r.map((c) => '<td>' + (c == null ? '<i class="nul">NULL</i>' : esc(c)) + '</td>').join('') + '</tr>';
    });
    if (!(s.rows || []).length) h += '<tr><td colspan="' + s.cols.length + '" class="nul">(sin filas)</td></tr>';
    return h + '</tbody></table></div>';
  };

  /* ---------- UML de clases ---------- */
  V.uml = function (s) {
    const cls = s.classes,
      links = s.links || [];
    const byName = {};
    cls.forEach((c) => (byName[c.name] = c));
    // niveles: padres arriba
    const parent = {};
    links.filter((l) => l.type === 'herencia').forEach((l) => (parent[l.from] = l.to));
    const level = (n, d = 0) => (parent[n] && d < 6 ? level(parent[n], d + 1) + 1 : 0);
    const rows = {};
    cls.forEach((c) => {
      const lv = level(c.name);
      (rows[lv] = rows[lv] || []).push(c);
    });
    const CW = 190,
      GAP = 30,
      VG = 56;
    const lineH = 15;
    const hOf = (c) => 30 + Math.max(1, (c.attrs || []).length) * lineH + 10 + Math.max(1, (c.methods || []).length) * lineH + 8;
    const levels = Object.keys(rows).map(Number).sort();
    const maxN = Math.max(...levels.map((l) => rows[l].length));
    const W = Math.max(maxN * (CW + GAP) + GAP, 420);
    let yAcc = 14;
    const pos = {};
    levels.forEach((lv) => {
      const r = rows[lv];
      const rh = Math.max(...r.map(hOf));
      const total = r.length * CW + (r.length - 1) * GAP;
      let x0 = (W - total) / 2;
      r.forEach((c) => {
        pos[c.name] = { x: x0, y: yAcc, w: CW, h: hOf(c) };
        x0 += CW + GAP;
      });
      yAcc += rh + VG;
    });
    const H = yAcc - VG + 16;
    const edge = (a, b) => {
      // punto en el borde de a hacia el centro de b
      const ac = { x: a.x + a.w / 2, y: a.y + a.h / 2 },
        bc = { x: b.x + b.w / 2, y: b.y + b.h / 2 };
      const dx = bc.x - ac.x,
        dy = bc.y - ac.y;
      const sx = dx ? a.w / 2 / Math.abs(dx) : Infinity,
        sy = dy ? a.h / 2 / Math.abs(dy) : Infinity;
      const k = Math.min(sx, sy);
      return { x: ac.x + dx * k, y: ac.y + dy * k, ang: Math.atan2(dy, dx) };
    };
    let g = '';
    links.forEach((l) => {
      const A = pos[l.from],
        B = pos[l.to];
      if (!A || !B) return;
      const p = edge(A, B),
        q = edge(B, A);
      const dash = l.type === 'asociacion' && l.dashed ? ' stroke-dasharray="5 4"' : '';
      g += `<line x1="${p.x}" y1="${p.y}" x2="${q.x}" y2="${q.y}" class="uml-l"${dash}/>`;
      if (l.type === 'herencia') {
        const a = q.ang;
        const tri = [0, 2.6, -2.6].map((t, i) => (i === 0 ? [q.x, q.y] : [q.x + 14 * Math.cos(a + Math.PI - 0.45 * Math.sign(t)), q.y + 14 * Math.sin(a + Math.PI - 0.45 * Math.sign(t))]));
        // a apunta desde B hacia A; la punta queda en q mirando a B
        const ang = Math.atan2(p.y - q.y, p.x - q.x);
        const t1 = [q.x + 15 * Math.cos(ang + 0.42), q.y + 15 * Math.sin(ang + 0.42)];
        const t2 = [q.x + 15 * Math.cos(ang - 0.42), q.y + 15 * Math.sin(ang - 0.42)];
        g += `<polygon points="${q.x},${q.y} ${t1} ${t2}" class="uml-tri"/>`;
        void tri;
      } else if (l.type === 'agregacion' || l.type === 'composicion') {
        // rombo en el TODO (from)
        const ang = Math.atan2(q.y - p.y, q.x - p.x);
        const d = (r, t) => [p.x + r * Math.cos(ang + t), p.y + r * Math.sin(ang + t)];
        const pts = [[p.x, p.y], d(9, 0.55), d(18, 0), d(9, -0.55)];
        g += `<polygon points="${pts.map((x) => x.join(',')).join(' ')}" class="${l.type === 'composicion' ? 'uml-dia-f' : 'uml-dia'}"/>`;
      } else if (l.type === 'asociacion') {
        const ang = Math.atan2(p.y - q.y, p.x - q.x);
        g += `<polyline points="${q.x + 11 * Math.cos(ang + 0.45)},${q.y + 11 * Math.sin(ang + 0.45)} ${q.x},${q.y} ${q.x + 11 * Math.cos(ang - 0.45)},${q.y + 11 * Math.sin(ang - 0.45)}" class="uml-l" fill="none"/>`;
      }
      if (l.m) g += `<text x="${q.x + 6}" y="${q.y - 6}" class="ax">${esc(l.m)}</text>`;
      if (l.label) g += `<text x="${(p.x + q.x) / 2 + 4}" y="${(p.y + q.y) / 2 - 4}" class="ax">${esc(l.label)}</text>`;
    });
    cls.forEach((c) => {
      const P = pos[c.name];
      let y = P.y;
      g += `<rect x="${P.x}" y="${P.y}" width="${P.w}" height="${P.h}" class="uml-box"/>`;
      g += `<text x="${P.x + P.w / 2}" y="${y + 20}" text-anchor="middle" class="uml-name${c.abstract ? ' abs' : ''}">${c.abstract ? '«abstract» ' : ''}${esc(c.name)}</text>`;
      y += 28;
      g += `<line x1="${P.x}" x2="${P.x + P.w}" y1="${y}" y2="${y}" class="uml-sep"/>`;
      (c.attrs && c.attrs.length ? c.attrs : ['']).forEach((a, i) => (g += `<text x="${P.x + 8}" y="${y + 14 + i * lineH}" class="uml-t">${esc(a)}</text>`));
      y += Math.max(1, (c.attrs || []).length) * lineH + 8;
      g += `<line x1="${P.x}" x2="${P.x + P.w}" y1="${y}" y2="${y}" class="uml-sep"/>`;
      (c.methods && c.methods.length ? c.methods : ['']).forEach(
        (a, i) => (g += `<text x="${P.x + 8}" y="${y + 14 + i * lineH}" class="uml-t${/abstract/.test(a) ? ' abs' : ''}">${esc(a)}</text>`)
      );
    });
    return wrap(`<div class="hscroll"><svg viewBox="0 0 ${W} ${H}" class="chart uml" style="max-width:${W}px;min-width:${Math.min(W, 560)}px;margin:0 auto">${g}</svg></div>`, s.caption);
  };

  /* ---------- Diagrama Entidad-Relación (notación de Chen con atributos en la caja) ---------- */
  /* ans: {card:{relId:'1:N'}, partA:{}, partB:{}} — si falta, se dibuja con '?' */
  V.er = function (ex, ans, opts) {
    opts = opts || {};
    const CW = 200,
      RH = 190;
    const L = ex.layout || {};
    const ents = ex.entities,
      rels = ex.rels || [];
    const visibleEnt = opts.onlyEnts ? ents.filter((e) => opts.onlyEnts.includes(e.id)) : ents;
    const pos = {};
    const ehOf = (e) => 30 + Math.max(1, e.attrs.length) * 15 + 8;
    let maxC = 0,
      maxR = 0;
    Object.values(L).forEach((p) => {
      maxC = Math.max(maxC, p[0]);
      maxR = Math.max(maxR, p[1]);
    });
    const sideAttrs = rels.some((r) => r.attrs && r.attrs.length && L[r.id] && L[r.id][0] === maxC);
    const W = (maxC + 1) * CW + 20 + (sideAttrs ? 110 : 0),
      H = (maxR + 1) * RH + 20;
    const center = (id) => {
      const p = L[id] || [0, 0];
      return { x: 10 + p[0] * CW + CW / 2, y: 10 + p[1] * RH + RH / 2 };
    };
    visibleEnt.forEach((e) => {
      const c = center(e.id),
        w = 150,
        h = ehOf(e);
      pos[e.id] = { x: c.x - w / 2, y: c.y - h / 2, w, h, cx: c.x, cy: c.y };
    });
    const clip = (b, tx, ty) => {
      const dx = tx - b.cx,
        dy = ty - b.cy;
      const sx = dx ? b.w / 2 / Math.abs(dx) : Infinity,
        sy = dy ? b.h / 2 / Math.abs(dy) : Infinity;
      const k = Math.min(sx, sy);
      return { x: b.cx + dx * k, y: b.cy + dy * k };
    };
    let g = '';
    if (!opts.noRels)
      rels.forEach((r) => {
        const A = pos[r.a],
          B = pos[r.b];
        if (!A || !B) return;
        const c = center(r.id);
        const card = (ans && ans.card && ans.card[r.id]) || (ans ? '?:?' : r.card);
        const [ca, cb] = card.split(':');
        const pa = ans ? ans.partA && ans.partA[r.id] : r.partA;
        const pb = ans ? ans.partB && ans.partB[r.id] : r.partB;
        const side = (E, part, lab, self, offs) => {
          let tx = E.cx,
            ty = E.cy;
          const p = clip(E, c.x + (offs || 0), c.y);
          const dx = p.x - c.x,
            dy = p.y - c.y,
            len = Math.hypot(dx, dy) || 1;
          // borde del rombo
          const k = 1 / (Math.abs(dx) / 56 + Math.abs(dy) / 30);
          const s0 = { x: c.x + dx * Math.min(k, 1), y: c.y + dy * Math.min(k, 1) };
          const nx = (-dy / len) * 2.5,
            ny = (dx / len) * 2.5;
          if (part === 'total') {
            g += `<line x1="${s0.x + nx}" y1="${s0.y + ny}" x2="${p.x + nx}" y2="${p.y + ny}" class="er-l"/><line x1="${s0.x - nx}" y1="${s0.y - ny}" x2="${p.x - nx}" y2="${p.y - ny}" class="er-l"/>`;
          } else {
            g += `<line x1="${s0.x}" y1="${s0.y}" x2="${p.x}" y2="${p.y}" class="er-l${part ? '' : ' unk'}"/>`;
          }
          const lx = p.x + (s0.x - p.x) * 0.22 + nx * 4,
            ly = p.y + (s0.y - p.y) * 0.22 + ny * 4 + 4;
          g += `<text x="${lx}" y="${ly}" class="er-card${lab === '?' ? ' unk' : ''}" text-anchor="middle">${esc(lab)}</text>`;
          void tx;
          void ty;
          void self;
        };
        if (r.a === r.b) {
          side(A, pa, ca, true, -40);
          side(B, pb, cb, true, 40);
        } else {
          side(A, pa, ca);
          side(B, pb, cb);
        }
        const dbl = r.identifying;
        g += `<polygon points="${c.x},${c.y - 30} ${c.x + 56},${c.y} ${c.x},${c.y + 30} ${c.x - 56},${c.y}" class="er-rel"/>`;
        if (dbl) g += `<polygon points="${c.x},${c.y - 24} ${c.x + 46},${c.y} ${c.x},${c.y + 24} ${c.x - 46},${c.y}" class="er-rel in"/>`;
        g += `<text x="${c.x}" y="${c.y + 4}" text-anchor="middle" class="er-rn">${esc(r.name)}</text>`;
        if (r.attrs && r.attrs.length && !opts.noRelAttrs) {
          const horiz = Math.abs(A.cy - B.cy) < 10;
          const n = r.attrs.length;
          r.attrs.forEach((a, i) => {
            // relación horizontal: atributos debajo; vertical o diagonal: a la derecha
            const ax = horiz ? c.x + (i - (n - 1) / 2) * 124 : c.x + 130,
              ay = horiz ? c.y + 64 : c.y + (i - (n - 1) / 2) * 34;
            const x1 = horiz ? c.x : c.x + 56,
              y1 = horiz ? c.y + 30 : c.y;
            const label = String(a.n || a);
            g += `<line x1="${x1}" y1="${y1}" x2="${horiz ? ax : ax - 60}" y2="${horiz ? ay - 14 : ay}" class="er-l thin"/><ellipse cx="${ax}" cy="${ay}" rx="60" ry="14" class="er-att"/><text x="${ax}" y="${ay + 4}" text-anchor="middle" class="er-at" style="font-size:${label.length > 15 ? 10 : 11.5}px">${esc(label.slice(0, 20))}</text>`;
          });
        }
      });
    visibleEnt.forEach((e) => {
      const P = pos[e.id];
      g += `<rect x="${P.x}" y="${P.y}" width="${P.w}" height="${P.h}" class="er-ent"/>`;
      if (e.weak) g += `<rect x="${P.x + 4}" y="${P.y + 4}" width="${P.w - 8}" height="${P.h - 8}" class="er-ent in"/>`;
      g += `<text x="${P.cx}" y="${P.y + 19}" text-anchor="middle" class="er-en">${esc(e.name)}</text>`;
      g += `<line x1="${P.x}" x2="${P.x + P.w}" y1="${P.y + 27}" y2="${P.y + 27}" class="er-sep"/>`;
      const pkSet = opts.pk ? opts.pk[e.id] || [] : e.attrs.filter((a) => a.pk).map((a) => a.n);
      e.attrs.forEach((a, i) => {
        const isPk = pkSet.includes(a.n);
        const mark = a.kind === 'multi' ? '{ }' : a.kind === 'deriv' ? '/' : a.kind === 'comp' ? '( )' : '';
        g += `<text x="${P.x + 10}" y="${P.y + 42 + i * 15}" class="er-at${isPk ? (e.weak ? ' pk weak' : ' pk') : ''}">${esc(a.n)}${mark ? ' <tspan class="er-k">' + mark + '</tspan>' : ''}</text>`;
      });
    });
    return `<div class="hscroll er-wrap"><svg viewBox="0 0 ${W} ${H}" class="chart er" style="max-width:${W}px;min-width:${Math.min(W, 560)}px;margin:0 auto">${g}</svg></div>`;
  };

  /* modelo relacional: lista de tablas con PK subrayada y FK con flecha */
  V.relModel = function (tables, mark) {
    return (
      '<div class="relmodel">' +
      tables
        .map((t) => {
          const cols = t.cols
            .map((c) => {
              let cl = c.pk ? 'pk' : '';
              if (c.fk) cl += ' fk';
              return '<span class="' + cl + '">' + esc(c.n) + (c.fk ? '<sup>FK→' + esc(c.fk) + '</sup>' : '') + '</span>';
            })
            .join(', ');
          return '<div class="rm-t' + (mark && mark[t.name] ? ' ' + mark[t.name] : '') + '"><b>' + esc(t.name) + '</b> (' + cols + ')</div>';
        })
        .join('') +
      '<div class="rm-legend"><span class="pk">subrayado</span> = PK · <span class="fk">FK→TABLA</span> = clave foránea</div></div>'
    );
  };

  V.render = function (spec) {
    if (!spec) return '';
    const f = V[spec.kind];
    return f ? f(spec) : '';
  };
})();
