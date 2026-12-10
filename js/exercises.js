/* Renderizadores de cada tipo de ejercicio.
   Cada uno: R[type](ex, el, ctx) -> api { grade() -> {score, detail}, peek?(), reveal?(), selfGraded? }
   ctx: { exam:boolean, finish(result) para los que se corrigen solos } */
(function () {
  const UTN = window.UTN,
    esc = UTN.esc,
    V = UTN.viz;
  const R = (UTN.renderers = {});
  const h = (html) => {
    const t = document.createElement('template');
    t.innerHTML = html.trim();
    return t.content.firstElementChild;
  };
  const LET = 'ABCDEFGHIJ';
  const codeLines = (code, lang, cls) =>
    '<ol class="codelines ' + (cls || '') + '">' +
    code
      .replace(/\n$/, '')
      .split('\n')
      .map((ln, i) => '<li data-ln="' + (i + 1) + '"><code>' + (V.hl(ln, lang) || ' ') + '</code></li>')
      .join('') +
    '</ol>';

  /* ---------- opción múltiple ---------- */
  R.mc = function (ex, el, ctx) {
    const opts = UTN.shuffle(ex.options.map((o, i) => Object.assign({ i }, o)));
    const multi = ex.multi || ex.options.filter((o) => o.ok).length > 1;
    const sel = new Set();
    let locked = false;
    el.innerHTML =
      (multi ? '<p class="note">Puede haber más de una correcta.</p>' : '') +
      '<div class="opts">' +
      opts.map((o, k) => `<button type="button" class="opt" data-k="${k}"><span class="opt-l">${LET[k]}</span><span class="opt-t">${o.t}</span></button>`).join('') +
      '</div>';
    el.querySelectorAll('.opt').forEach((b) =>
      b.addEventListener('click', () => {
        if (locked) return;
        const k = +b.dataset.k;
        if (!multi) sel.clear();
        sel.has(k) && multi ? sel.delete(k) : sel.add(k);
        el.querySelectorAll('.opt').forEach((x) => x.classList.toggle('on', sel.has(+x.dataset.k)));
      })
    );
    return {
      grade() {
        const good = opts.map((o, k) => (o.ok ? k : -1)).filter((k) => k >= 0);
        let score;
        if (!multi) score = sel.size && opts[[...sel][0]].ok ? 1 : 0;
        else {
          const hit = [...sel].filter((k) => opts[k].ok).length,
            miss = [...sel].filter((k) => !opts[k].ok).length;
          score = hit === good.length && miss === 0 ? 1 : Math.max(0, (hit - miss) / good.length);
        }
        const detail = sel.size ? 'Elegiste: ' + [...sel].map((k) => opts[k].t.replace(/<[^>]+>/g, '')).join(' | ') : 'Sin responder';
        return { score, detail };
      },
      reveal() {
        locked = true;
        el.querySelectorAll('.opt').forEach((b) => {
          const k = +b.dataset.k,
            o = opts[k];
          b.classList.add(o.ok ? 'ok' : sel.has(k) ? 'bad' : 'dim');
          if (o.ok && !sel.has(k)) b.classList.add('missed');
          if (o.why && (o.ok || sel.has(k) || true))
            b.insertAdjacentHTML('beforeend', `<span class="why">${o.ok ? '✓ ' : sel.has(k) ? '✗ ' : ''}${o.why}</span>`);
          b.disabled = true;
        });
      }
    };
  };

  /* ---------- verdadero / falso ---------- */
  R.tf = function (ex, el) {
    const ans = {};
    let locked = false;
    el.innerHTML =
      '<div class="tf">' +
      ex.statements
        .map(
          (s, i) =>
            `<div class="tf-row" data-i="${i}"><div class="tf-t">${s.t}</div><div class="seg"><button type="button" data-v="1">V</button><button type="button" data-v="0">F</button></div><div class="why" hidden></div></div>`
        )
        .join('') +
      '</div>';
    el.querySelectorAll('.tf-row').forEach((row) => {
      row.querySelectorAll('button').forEach((b) =>
        b.addEventListener('click', () => {
          if (locked) return;
          ans[row.dataset.i] = b.dataset.v === '1';
          row.querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === b));
          row.classList.remove('ok', 'bad');
        })
      );
    });
    const mark = (all) => {
      let good = 0;
      el.querySelectorAll('.tf-row').forEach((row) => {
        const i = row.dataset.i,
          s = ex.statements[i];
        const has = i in ans;
        const ok = has && ans[i] === s.ok;
        if (ok) good++;
        if (has || all) row.classList.toggle('ok', ok), row.classList.toggle('bad', !ok);
        if (all) {
          const w = row.querySelector('.why');
          w.hidden = false;
          w.innerHTML = '<b>' + (s.ok ? 'Verdadero' : 'Falso') + '.</b> ' + (s.why || '');
        }
      });
      return good;
    };
    return {
      peek() {
        mark(false);
      },
      grade() {
        const wrong = ex.statements.filter((s, i) => ans[i] !== s.ok).map((s) => s.t.replace(/<[^>]+>/g, ''));
        return { score: (ex.statements.length - wrong.length) / ex.statements.length, detail: wrong.length ? 'Fallaste: ' + wrong.slice(0, 2).join(' | ') : '' };
      },
      reveal() {
        locked = true;
        mark(true);
      }
    };
  };

  /* ---------- completar código ---------- */
  R.fill = function (ex, el) {
    const parts = (ex.code != null ? ex.code : '[[0]]').split(/\[\[(\d+)\]\]/);
    let html = '';
    parts.forEach((p, i) => {
      if (i % 2 === 0) html += V.hl(p, ex.lang || 'java');
      else {
        const b = ex.blanks[+p] || { a: [''] };
        const w = Math.max(3, ...b.a.map((x) => x.length)) + 1;
        html += `<span class="blank" data-b="${p}"><input type="text" id="${esc(ex.id)}-b${p}" aria-label="Hueco ${+p + 1}" spellcheck="false" autocomplete="off" autocapitalize="off" style="width:${Math.min(w, 46)}ch"><span class="ans" hidden></span></span>`;
      }
    });
    el.innerHTML = '<pre class="code fill"><code>' + html + '</code></pre><div class="blank-hints"></div>';
    const inputs = [...el.querySelectorAll('.blank')];
    const okB = (i) => {
      const b = ex.blanks[i],
        v = inputs.find((x) => x.dataset.b == i).querySelector('input').value;
      const n = (s) => (b.ci ? UTN.normCode(s).toLowerCase() : UTN.normCode(s));
      // respuestas numéricas: acepta coma o punto y redondeo (ver UTN.effTol)
      const isNum = (s) => /^-?\d+([.,]\d+)?$/.test(String(s).trim());
      if (b.a.every(isNum) && UTN.parseNum(v) === UTN.parseNum(v)) return b.a.some((a) => UTN.numMatch(v, a, b.tol));
      return b.a.some((a) => n(a) === n(v));
    };
    inputs.forEach((s) => s.querySelector('input').addEventListener('input', () => s.classList.remove('ok', 'bad')));
    const hintsBox = el.querySelector('.blank-hints');
    const mark = (all) => {
      const notes = [];
      inputs.forEach((s) => {
        const i = +s.dataset.b,
          v = s.querySelector('input').value.trim();
        if (!v && !all) return;
        const ok = okB(i);
        s.classList.toggle('ok', ok);
        s.classList.toggle('bad', !ok);
        if (!ok && ex.blanks[i].hint) notes.push(`<li><b>Hueco ${i + 1}:</b> ${ex.blanks[i].hint}</li>`);
      });
      hintsBox.innerHTML = notes.length ? '<ul>' + notes.join('') + '</ul>' : '';
    };
    return {
      peek() {
        mark(false);
      },
      grade() {
        const n = ex.blanks.length;
        let g = 0;
        const bad = [];
        ex.blanks.forEach((b, i) => (okB(i) ? g++ : bad.push(i + 1)));
        return { score: g / n, detail: bad.length ? 'Huecos incorrectos: ' + bad.join(', ') : '' };
      },
      reveal() {
        mark(true);
        inputs.forEach((s) => {
          const i = +s.dataset.b;
          s.querySelector('input').readOnly = true;
          if (!okB(i)) {
            const a = s.querySelector('.ans');
            a.hidden = false;
            a.textContent = ex.blanks[i].a[0];
          }
        });
      }
    };
  };

  /* ---------- ordenar líneas ---------- */
  R.order = function (ex, el) {
    const lang = ex.lang || 'java';
    const blocks = ex.lines.map((t, i) => ({ id: 'l' + i, t, pos: i })).concat((ex.distractors || []).map((t, i) => ({ id: 'd' + i, t, pos: -1 })));
    let pool = UTN.shuffle(blocks),
      sol = [];
    let locked = false;
    el.innerHTML =
      '<div class="parsons"><div><div class="pz-h">Bloques disponibles <small>(tocá para agregar)</small></div><ul class="pz pool"></ul></div><div><div class="pz-h">Tu solución</div><ol class="pz sol"></ol></div></div>';
    const P = el.querySelector('.pool'),
      S = el.querySelector('.sol');
    const line = (b) => `<code>${V.hl(b.t, lang)}</code>`;
    const draw = () => {
      P.innerHTML = pool.map((b) => `<li><button type="button" class="pz-b" data-id="${b.id}">${line(b)}</button></li>`).join('') || '<li class="pz-empty">Todo ubicado.</li>';
      S.innerHTML =
        sol
          .map(
            (b, i) =>
              `<li data-id="${b.id}"><span class="pz-c">${line(b)}</span><span class="pz-ctl"><button type="button" data-a="up" aria-label="Subir">↑</button><button type="button" data-a="dn" aria-label="Bajar">↓</button><button type="button" data-a="x" aria-label="Quitar">✕</button></span></li>`
          )
          .join('') || '<li class="pz-empty">Agregá bloques en orden.</li>';
    };
    draw();
    P.addEventListener('click', (e) => {
      const b = e.target.closest('.pz-b');
      if (!b || locked) return;
      const k = pool.findIndex((x) => x.id === b.dataset.id);
      sol.push(pool.splice(k, 1)[0]);
      draw();
    });
    S.addEventListener('click', (e) => {
      const btn = e.target.closest('button');
      if (!btn || locked) return;
      const id = btn.closest('li').dataset.id,
        k = sol.findIndex((x) => x.id === id);
      if (btn.dataset.a === 'x') pool.push(sol.splice(k, 1)[0]);
      if (btn.dataset.a === 'up' && k > 0) [sol[k - 1], sol[k]] = [sol[k], sol[k - 1]];
      if (btn.dataset.a === 'dn' && k < sol.length - 1) [sol[k + 1], sol[k]] = [sol[k], sol[k + 1]];
      draw();
    });
    const same = (a, b) => UTN.norm(a) === UTN.norm(b);
    /* Bloques de líneas independientes (asignaciones o declaraciones seguidas que no dependen entre sí)
       pueden ir en cualquier orden: el programa hace lo mismo. ex.free = [[desde, hasta]] (0-based) los fuerza a mano. */
    const isFree = (t) =>
      /^\s*(this\.)?\w+(\.\w+)?\s*[+\-*]?=\s*[^=].*;\s*$/.test(t) || /^\s*(private |protected |public )?(static )?(final )?[\w<>\[\],]+\s+\w+(\s*=.*)?;\s*$/.test(t);
    const lhs = (t) => {
      const m = t.match(/(\w+)\s*[+\-*]?=(?!=)/) || t.match(/(\w+)\s*;\s*$/);
      return m ? m[1] : null;
    };
    const runOf = new Array(ex.lines.length).fill(-1);
    const runs = [];
    if (ex.free) ex.free.forEach(([a, b]) => runs.push(Array.from({ length: b - a + 1 }, (_, k) => a + k)));
    else {
      let cur = [];
      const flush = () => {
        if (cur.length > 1) runs.push(cur);
        cur = [];
      };
      ex.lines.forEach((t, i) => {
        if (!isFree(t) || /^\s*return\b/.test(t)) return flush();
        const indent = t.match(/^\s*/)[0].length;
        const prev = cur.length ? ex.lines[cur[0]] : null;
        const names = cur.map((j) => lhs(ex.lines[j]));
        const rhs = t.split('=').slice(1).join('=');
        const dep = names.some((n) => n && new RegExp('\\b' + n + '\\b').test(rhs)) || cur.some((j) => lhs(t) && new RegExp('\\b' + lhs(t) + '\\b').test(ex.lines[j].split('=').slice(1).join('=')));
        if (prev != null && (prev.match(/^\s*/)[0].length !== indent || dep || names.includes(lhs(t)))) flush();
        cur.push(i);
      });
      flush();
    }
    runs.forEach((r, k) => r.forEach((i) => (runOf[i] = k)));
    /* Corrección permisiva: se alinea la solución del alumno con la esperada por la subsecuencia común
       más larga (LCS). Así una línea fuera de lugar cuenta como UN error (no dos por el desplazamiento),
       y un bloque de más al principio no corre todas las demás. Dentro de un bloque libre cualquier orden vale. */
    const okAt = () => {
      // devuelve array booleano por posición de la solución del alumno
      const n = sol.length,
        m = ex.lines.length;
      const runTxt = runs.map((r) => r.map((i) => UTN.norm(ex.lines[i])));
      const match = (b, j) => b.pos >= 0 && (same(b.t, ex.lines[j]) || (runOf[j] >= 0 && runTxt[runOf[j]].includes(UTN.norm(b.t))));
      const T = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
      for (let i = n - 1; i >= 0; i--)
        for (let j = m - 1; j >= 0; j--) T[i][j] = match(sol[i], j) ? T[i + 1][j + 1] + 1 : Math.max(T[i + 1][j], T[i][j + 1]);
      const res = new Array(n).fill(false);
      const used = runs.map(() => []); // textos ya usados de cada bloque libre (no contar dos veces el mismo)
      let i = 0,
        j = 0;
      while (i < n && j < m) {
        const b = sol[i];
        const k = runOf[j];
        const ok = match(b, j) && T[i][j] === T[i + 1][j + 1] + 1 && (k < 0 || same(b.t, ex.lines[j]) || used[k].filter((t) => t === UTN.norm(b.t)).length < runTxt[k].filter((t) => t === UTN.norm(b.t)).length);
        if (ok) {
          res[i] = true;
          if (k >= 0) used[k].push(UTN.norm(b.t));
          i++;
          j++;
        } else if (T[i + 1][j] >= T[i][j + 1]) i++;
        else j++;
      }
      return res;
    };
    const mark = () => {
      const oks = okAt();
      S.querySelectorAll('li[data-id]').forEach((li, i) => {
        const b = sol[i];
        const ok = oks[i];
        li.classList.toggle('ok', ok);
        li.classList.toggle('bad', !ok);
        if (b.pos < 0) li.classList.add('trap');
      });
    };
    return {
      peek: mark,
      grade() {
        const good = okAt().filter(Boolean).length;
        const traps = sol.filter((b) => b.pos < 0).length;
        const score = Math.max(0, (good - traps) / ex.lines.length);
        return { score: good === ex.lines.length && sol.length === ex.lines.length ? 1 : Math.min(score, 0.99), detail: `${good}/${ex.lines.length} líneas bien ubicadas` + (traps ? `, ${traps} bloque(s) trampa usados` : '') };
      },
      reveal() {
        locked = true;
        mark();
        el.insertAdjacentHTML('beforeend', '<div class="pz-sol"><div class="pz-h">Orden correcto</div>' + V.code(ex.lines.join('\n'), lang) + (runs.length ? '<p class="note">Las líneas de un mismo bloque independiente (por ejemplo, asignar dia, mes y anio) pueden ir en cualquier orden: también se aceptan.</p>' : '') + (ex.distractors && ex.distractors.length ? '<p class="note">Sobraban: ' + ex.distractors.map((d) => '<code>' + esc(d.trim()) + '</code>').join(' · ') + '</p>' : '') + '</div>');
      }
    };
  };

  /* ---------- ¿qué imprime? + traza ---------- */
  R.output = function (ex, el) {
    const lang = ex.lang || 'java';
    el.innerHTML =
      codeLines(ex.code, lang, 'trace-src') +
      `<label class="lbl" for="${esc(ex.id)}-out">Salida por consola (una línea por renglón)</label><textarea id="${esc(ex.id)}-out" class="console-in" rows="${Math.min(8, Math.max(2, ex.a.split('\n').length + 1))}" spellcheck="false"></textarea><div class="trace-box"></div>`;
    const ta = el.querySelector('textarea');
    const lines = (s) => s.replace(/\r/g, '').split('\n').map((x) => x.trim()).filter((x, i, arr) => x !== '' || i < arr.length - 1).join('\n').trim();
    return {
      grade() {
        const mine = lines(ta.value).split('\n'),
          exp = lines(ex.a).split('\n');
        let good = 0;
        exp.forEach((l, i) => {
          if (UTN.norm(mine[i] || '') === UTN.norm(l)) good++;
        });
        const ok = good === exp.length && mine.length === exp.length;
        return { score: ok ? 1 : (good / Math.max(exp.length, mine.length)) * 0.99, detail: 'Escribiste: ' + ta.value.trim().slice(0, 80).replace(/\n/g, ' ⏎ ') };
      },
      reveal() {
        ta.readOnly = true;
        const mine = lines(ta.value).split('\n'),
          exp = lines(ex.a).split('\n');
        let cmp = '<div class="diffout"><div><div class="pz-h">Tu salida</div><pre class="console">';
        const n = Math.max(mine.length, exp.length);
        for (let i = 0; i < n; i++) {
          const ok = UTN.norm(mine[i] || '') === UTN.norm(exp[i] || '');
          cmp += `<span class="${ok ? 'ok' : 'bad'}">${esc(mine[i] || '∅')}</span>\n`;
        }
        cmp += '</pre></div><div><div class="pz-h">Salida real</div><pre class="console">' + esc(ex.a) + '</pre></div></div>';
        const box = el.querySelector('.trace-box');
        box.innerHTML = cmp;
        if (ex.trace && ex.trace.length) box.appendChild(traceTool(ex, el));
      }
    };
  };
  function traceTool(ex, el) {
    let k = 0;
    const wrap = h('<div class="tracer"><div class="tr-h"><b>Traza paso a paso</b><span class="tr-ctl"><button type="button" data-d="-1">◀ Anterior</button><span class="tr-n"></span><button type="button" data-d="1">Siguiente ▶</button></span></div><div class="tr-body"><div class="tr-vars"></div><div class="tr-note"></div><pre class="console tr-out"></pre></div></div>');
    const src = el.querySelector('.trace-src');
    const show = () => {
      const st = ex.trace[k];
      src.querySelectorAll('li').forEach((li) => li.classList.toggle('cur', +li.dataset.ln === st.line));
      wrap.querySelector('.tr-n').textContent = `${k + 1} / ${ex.trace.length}`;
      const vars = st.vars || {};
      wrap.querySelector('.tr-vars').innerHTML = Object.keys(vars).length
        ? '<table><thead><tr><th>Variable</th><th>Valor</th></tr></thead><tbody>' + Object.entries(vars).map(([a, b]) => `<tr><td><code>${esc(a)}</code></td><td><code>${esc(b)}</code></td></tr>`).join('') + '</tbody></table>'
        : '<p class="note">Sin variables todavía.</p>';
      wrap.querySelector('.tr-note').innerHTML = (st.line ? `<span class="pill">línea ${st.line}</span> ` : '') + (st.note || '');
      let out = '';
      for (let i = 0; i <= k; i++) if (ex.trace[i].out) out += ex.trace[i].out + (/\n$/.test(ex.trace[i].out) ? '' : '\n');
      wrap.querySelector('.tr-out').textContent = out || ' ';
    };
    wrap.addEventListener('click', (e) => {
      const b = e.target.closest('button[data-d]');
      if (!b) return;
      k = Math.min(ex.trace.length - 1, Math.max(0, k + +b.dataset.d));
      show();
    });
    show();
    return wrap;
  }

  /* ---------- encontrá el error ---------- */
  R.bug = function (ex, el) {
    const lang = ex.lang || 'java';
    const sel = new Set();
    let locked = false;
    el.innerHTML = '<p class="note">Tocá la(s) línea(s) con error.</p>' + codeLines(ex.code, lang, 'pickable');
    el.querySelectorAll('.pickable li').forEach((li) =>
      li.addEventListener('click', () => {
        if (locked) return;
        const n = +li.dataset.ln;
        sel.has(n) ? sel.delete(n) : sel.add(n);
        li.classList.toggle('on', sel.has(n));
      })
    );
    return {
      grade() {
        const bad = new Set(ex.bad);
        const hit = [...sel].filter((n) => bad.has(n)).length,
          extra = sel.size - hit;
        const score = hit === bad.size && extra === 0 ? 1 : (hit / (bad.size + extra || 1)) * 0.99;
        return { score, detail: sel.size ? 'Marcaste línea(s) ' + [...sel].join(', ') : 'Sin marcar' };
      },
      reveal() {
        locked = true;
        el.querySelectorAll('.pickable li').forEach((li) => {
          const n = +li.dataset.ln;
          if (ex.bad.includes(n)) {
            li.classList.add(sel.has(n) ? 'ok' : 'missed');
          } else if (sel.has(n)) li.classList.add('bad');
        });
        if (ex.fix) el.insertAdjacentHTML('beforeend', '<div class="pz-h">Corrección</div>' + V.code(ex.fix, lang));
        if (ex.why) el.insertAdjacentHTML('beforeend', '<div class="why-box">' + ex.why + '</div>');
      }
    };
  };

  /* ---------- clasificar ---------- */
  R.classify = function (ex, el) {
    const items = UTN.shuffle(ex.items.map((it, i) => Object.assign({ i }, it)));
    const ans = {};
    let locked = false;
    el.innerHTML =
      '<div class="clf">' +
      items
        .map(
          (it, k) =>
            `<div class="clf-row" data-k="${k}"><div class="clf-t">${it.t}</div><div class="seg wrap">${ex.cats.map((c, j) => `<button type="button" data-c="${j}">${esc(c)}</button>`).join('')}</div><div class="why" hidden></div></div>`
        )
        .join('') +
      '</div>';
    el.querySelectorAll('.clf-row').forEach((row) =>
      row.querySelectorAll('button').forEach((b) =>
        b.addEventListener('click', () => {
          if (locked) return;
          ans[row.dataset.k] = +b.dataset.c;
          row.querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === b));
          row.classList.remove('ok', 'bad');
        })
      )
    );
    const mark = (all) =>
      el.querySelectorAll('.clf-row').forEach((row) => {
        const k = row.dataset.k,
          it = items[k];
        if (!(k in ans) && !all) return;
        const ok = ans[k] === it.c;
        row.classList.toggle('ok', ok);
        row.classList.toggle('bad', !ok);
        if (all) {
          const w = row.querySelector('.why');
          w.hidden = false;
          w.innerHTML = '<b>' + esc(ex.cats[it.c]) + '.</b> ' + (it.why || '');
        }
      });
    return {
      peek() {
        mark(false);
      },
      grade() {
        const wrong = items.filter((it, k) => ans[k] !== it.c);
        return { score: (items.length - wrong.length) / items.length, detail: wrong.length ? 'Mal clasificados: ' + wrong.slice(0, 3).map((w) => w.t.replace(/<[^>]+>/g, '')).join(' | ') : '' };
      },
      reveal() {
        locked = true;
        mark(true);
      }
    };
  };

  /* ---------- unir ---------- */
  R.match = function (ex, el) {
    const rights = UTN.shuffle(ex.pairs.map((p, i) => ({ t: p.r, i })));
    el.innerHTML =
      '<div class="match">' +
      ex.pairs
        .map(
          (p, i) =>
            `<div class="m-row" data-i="${i}"><div class="m-l">${p.l}</div><select id="${esc(ex.id)}-m${i}" aria-label="Pareja de ${esc(p.l.replace(/<[^>]+>/g, ''))}"><option value="">— elegí —</option>${rights.map((r) => `<option value="${r.i}">${esc(r.t.replace(/<[^>]+>/g, ''))}</option>`).join('')}</select><div class="why" hidden></div></div>`
        )
        .join('') +
      '</div>';
    const rows = [...el.querySelectorAll('.m-row')];
    rows.forEach((r) => r.querySelector('select').addEventListener('change', () => r.classList.remove('ok', 'bad')));
    const mark = (all) =>
      rows.forEach((r) => {
        const v = r.querySelector('select').value;
        if (v === '' && !all) return;
        const ok = v === r.dataset.i;
        r.classList.toggle('ok', ok);
        r.classList.toggle('bad', !ok);
        if (all && !ok) {
          const w = r.querySelector('.why');
          w.hidden = false;
          w.innerHTML = 'Correcto: <b>' + ex.pairs[r.dataset.i].r + '</b>';
        }
      });
    return {
      peek() {
        mark(false);
      },
      grade() {
        const good = rows.filter((r) => r.querySelector('select').value === r.dataset.i).length;
        return { score: good / rows.length, detail: `${good}/${rows.length} parejas bien` };
      },
      reveal() {
        mark(true);
        rows.forEach((r) => (r.querySelector('select').disabled = true));
      }
    };
  };

  /* ---------- problema por pasos ---------- */
  function checkStep(st, raw) {
    if (st.choices) return { ok: raw === st.a || (st.alt || []).includes(raw), alt: raw !== st.a };
    if (st.text) {
      const v = UTN.normCode(raw || '').toLowerCase();
      return { ok: (Array.isArray(st.a) ? st.a : [st.a]).some((a) => UTN.normCode(a).toLowerCase() === v) };
    }
    const v = UTN.parseNum(raw);
    if (isNaN(v)) return { ok: false, empty: String(raw || '').trim() === '', nan: true };
    const T = typeof st.a === 'string' ? UTN.parseNum(st.a) : st.a;
    const tol = st.tol == null ? 0.01 : st.tol;
    if (UTN.numMatch(raw, T, tol)) return { ok: true, v };
    const alt = (st.alt || []).find((a) => UTN.numMatch(raw, a, tol));
    if (alt != null) return { ok: true, alt: true, v };
    const rel = T !== 0 ? Math.abs(v - T) / Math.abs(T) : Math.abs(v);
    return { ok: false, v, dir: v > T ? 'alto' : 'bajo', close: rel < 0.03 };
  }
  R.steps = function (ex, el, ctx) {
    const N = ex.steps.length;
    const vals = Array(N).fill(null);
    const state = ex.steps.map(() => ({ done: false, first: null, shown: false, hint: 0 }));
    let finished = false;
    el.innerHTML = '<div class="steps"></div><div class="live"></div>';
    const box = el.querySelector('.steps'),
      live = el.querySelector('.live');
    const drawLive = () => {
      if (ex.live) {
        try {
          live.innerHTML = ex.live(vals.map((v, i) => (ex.steps[i].choices ? v : ex.steps[i].text ? v : v == null || v === '' ? null : UTN.parseNum(v))), ex.ctx || {});
        } catch (e) {
          live.innerHTML = '';
        }
      }
    };
    ex.steps.forEach((st, i) => {
      const id = esc(ex.id) + '-s' + i;
      let input;
      if (st.choices) input = `<div class="seg wrap">${st.choices.map((c, j) => `<button type="button" data-c="${j}">${c}</button>`).join('')}</div>`;
      else input = `<span class="num-in"><input id="${id}" type="text" inputmode="${st.text ? 'text' : 'decimal'}" autocomplete="off" spellcheck="false" aria-label="Respuesta del paso ${i + 1}">${st.unit ? '<span class="unit">' + esc(st.unit) + '</span>' : ''}</span>`;
      const row = h(
        `<div class="step${ctx.exam ? '' : i ? ' locked' : ''}" data-i="${i}"><div class="st-n">${i + 1}</div><div class="st-b"><div class="st-q">${st.q}</div><div class="st-in">${input}${ctx.exam ? '' : '<span class="st-btns"><button type="button" class="btn sm" data-a="check">Comprobar</button><button type="button" class="btn sm ghost" data-a="test" title="Mira si vas bien, sin contar el paso">Testear</button>' + (st.hint ? '<button type="button" class="btn sm ghost" data-a="hint">Pista</button>' : '') + '<button type="button" class="btn sm ghost" data-a="show">Ver</button></span>'}</div><div class="st-fb" aria-live="polite"></div></div></div>`
      );
      box.appendChild(row);
      const inp = row.querySelector('input');
      if (inp) {
        inp.addEventListener('input', () => {
          vals[i] = inp.value;
          row.classList.remove('bad');
          drawLive();
        });
        inp.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' && !ctx.exam) row.querySelector('[data-a=check]').click();
        });
      }
      row.querySelectorAll('.seg button').forEach((b) =>
        b.addEventListener('click', () => {
          if (state[i].done) return;
          vals[i] = +b.dataset.c;
          row.querySelectorAll('.seg button').forEach((x) => x.classList.toggle('on', x === b));
          row.classList.remove('bad');
          drawLive();
        })
      );
      row.addEventListener('click', (e) => {
        const b = e.target.closest('[data-a]');
        if (!b || row.classList.contains('locked') || state[i].done) return;
        const fb = row.querySelector('.st-fb');
        if (b.dataset.a === 'hint') {
          fb.innerHTML = '<span class="hint">💡 ' + st.hint + '</span>';
          UTN.spendHint();
          return;
        }
        if (b.dataset.a === 'show') {
          state[i].shown = true;
          if (state[i].first == null) state[i].first = false;
          resolve(i, true);
          return;
        }
        if (b.dataset.a === 'test') {
          // testear: orienta (más alto / más bajo) sin contar el paso
          const t = checkStep(st, vals[i]);
          if (t.empty || (st.choices && vals[i] == null)) {
            fb.innerHTML = '<span class="hint">Escribí una respuesta primero.</span>';
            return;
          }
          if (t.ok) fb.innerHTML = '<span class="okl">Testeo: vas bien.</span> <span class="note">(no cuenta)</span>';
          else if (t.nan) fb.innerHTML = '<span class="err">No pude leer un número. Usá coma o punto para decimales.</span>';
          else fb.innerHTML = `<span class="err">Testeo: vas mal${t.close ? ' (estás muy cerca: revisá el redondeo)' : t.dir ? ` (tu valor es más ${t.dir})` : ''}.</span> <span class="note">(no cuenta)</span>`;
          return;
        }
        const r = checkStep(st, vals[i]);
        if (r.empty || (st.choices && vals[i] == null)) {
          fb.innerHTML = '<span class="hint">Escribí una respuesta primero.</span>';
          return;
        }
        if (state[i].first == null) state[i].first = r.ok;
        if (r.ok) {
          resolve(i, false, r.alt);
        } else {
          row.classList.add('bad');
          let msg = '✗ Mal.';
          if (r.nan) msg = '✗ No pude leer un número. Usá coma o punto para decimales.';
          fb.innerHTML = `<span class="err">${msg}</span>` + (st.hint ? ` <span class="hint">💡 ${st.hint}</span>` : '');
        }
      });
    });
    function resolve(i, shown, alt) {
      const st = ex.steps[i],
        row = box.children[i];
      state[i].done = true;
      row.classList.remove('bad');
      row.classList.add(shown ? 'shown' : 'ok');
      const ansTxt = st.choices ? st.choices[st.a] : st.text ? (Array.isArray(st.a) ? st.a[0] : st.a) : UTN.fmt(st.a) + (st.unit ? ' ' + st.unit : '');
      const inp = row.querySelector('input');
      if (inp) {
        if (shown) inp.value = String(ansTxt).replace(/ .*$/, '');
        inp.readOnly = true;
      }
      if (st.choices) row.querySelectorAll('.seg button').forEach((x) => x.classList.toggle('on', +x.dataset.c === st.a));
      if (shown && !st.choices) vals[i] = String(st.a);
      if (shown && st.choices) vals[i] = st.a;
      row.querySelector('.st-fb').innerHTML =
        (shown ? `<span class="shownlbl">Respuesta: <b>${ansTxt}</b></span> ` : '<span class="okl">✓ Correcto.</span> ') + (alt && st.altNote ? `<span class="hint">${st.altNote}</span> ` : '') + (st.explain ? '<div class="st-ex">' + st.explain + '</div>' : '');
      const nx = box.children[i + 1];
      if (nx) {
        nx.classList.remove('locked');
        const ni = nx.querySelector('input');
        if (ni && !ctx.exam) ni.focus({ preventScroll: true });
      }
      drawLive();
      if (!ctx.exam && state.every((s) => s.done) && !finished) {
        finished = true;
        ctx.finish(gradeNow());
      }
    }
    function gradeNow() {
      const good = state.filter((s) => s.first === true && !s.shown).length;
      const bad = ex.steps.map((s, i) => (state[i].first === true ? null : i + 1)).filter(Boolean);
      return { score: good / N, detail: bad.length ? 'Pasos con error: ' + bad.join(', ') : '' };
    }
    drawLive();
    return {
      selfGraded: !ctx.exam,
      grade() {
        if (ctx.exam) {
          ex.steps.forEach((st, i) => {
            const r = checkStep(st, vals[i]);
            state[i].first = r.ok;
          });
        }
        return gradeNow();
      },
      reveal() {
        ex.steps.forEach((st, i) => {
          const row = box.children[i];
          if (ctx.exam) {
            const ok = state[i].first;
            row.classList.add(ok ? 'ok' : 'bad');
            const ansTxt = st.choices ? st.choices[st.a] : st.text ? (Array.isArray(st.a) ? st.a[0] : st.a) : UTN.fmt(st.a);
            row.querySelector('.st-fb').innerHTML = (ok ? '<span class="okl">✓</span> ' : `<span class="err">✗ Correcto: <b>${ansTxt}</b></span> `) + (st.explain ? '<div class="st-ex">' + st.explain + '</div>' : '');
            row.querySelectorAll('input').forEach((x) => (x.readOnly = true));
            state[i].done = true;
          } else if (!state[i].done) {
            state[i].first = state[i].first || false;
            resolve(i, true);
          }
        });
      }
    };
  };

  /* ---------- completar tabla ---------- */
  R.table = function (ex, el) {
    const cells = [];
    const cellHtml = (c, r, k) => {
      if (c && typeof c === 'object' && 'a' in c) {
        const id = `${esc(ex.id)}-c${r}-${k}`;
        cells.push({ id, c });
        return `<td class="in"><input id="${id}" type="text" inputmode="decimal" autocomplete="off" aria-label="${esc(ex.cols[k] || '')} fila ${r + 1}"><span class="ans" hidden></span></td>`;
      }
      return `<td>${c == null ? '' : typeof c === 'number' ? UTN.fmt(c) : c}</td>`;
    };
    let t = '<div class="hscroll"><table class="ftab"><thead><tr>' + ex.cols.map((c) => `<th>${c}</th>`).join('') + '</tr></thead><tbody>';
    ex.rows.forEach((row, r) => (t += '<tr>' + row.map((c, k) => cellHtml(c, r, k)).join('') + '</tr>'));
    t += '</tbody>';
    if (ex.footer) t += '<tfoot><tr>' + ex.footer.map((c, k) => cellHtml(c, 'T', k)).join('') + '</tr></tfoot>';
    t += '</table></div>';
    el.innerHTML = t;
    const ok = (x) => {
      const tol = x.c.tol == null ? 0.005 : x.c.tol;
      return UTN.numMatch(el.querySelector('#' + CSS.escape(x.id)).value, x.c.a, tol);
    };
    cells.forEach((x) => el.querySelector('#' + CSS.escape(x.id)).addEventListener('input', (e) => e.target.parentNode.classList.remove('ok', 'bad')));
    const mark = (all) =>
      cells.forEach((x) => {
        const inp = el.querySelector('#' + CSS.escape(x.id));
        if (!inp.value.trim() && !all) return;
        const g = ok(x);
        inp.parentNode.classList.toggle('ok', g);
        inp.parentNode.classList.toggle('bad', !g);
      });
    return {
      peek() {
        mark(false);
      },
      grade() {
        const g = cells.filter(ok).length;
        return { score: g / cells.length, detail: `${g}/${cells.length} celdas bien` };
      },
      reveal() {
        mark(true);
        cells.forEach((x) => {
          const inp = el.querySelector('#' + CSS.escape(x.id));
          inp.readOnly = true;
          if (!ok(x)) {
            const a = inp.parentNode.querySelector('.ans');
            a.hidden = false;
            a.textContent = UTN.fmt(x.c.a);
          }
        });
      }
    };
  };

  /* ---------- caso Entidad-Relación (asistente) ---------- */
  R.er = function (ex, el, ctx) {
    const quiet = !!ctx.exam;
    const ents = ex.entities,
      rels = ex.rels || [];
    const entNames = ents.map((e) => e.name);
    const stages = [];
    const pts = { got: 0, tot: 0 };
    const A = { ents: new Set(), pk: {}, special: {}, card: {}, partA: {}, partB: {}, rm: {} };
    ents.forEach((e) => (A.pk[e.id] = []));
    // --- etapa 1: entidades
    const chips = UTN.shuffle(entNames.concat(ex.distractors || []));
    stages.push({
      title: 'Entidades',
      help: 'Marcá cuáles de estos sustantivos del enunciado son <b>entidades</b> (cosas con existencia propia sobre las que guardamos varios datos).',
      body: () => '<div class="chips">' + chips.map((c, i) => `<button type="button" class="chip" data-i="${i}">${esc(c)}</button>`).join('') + '</div>',
      bind(c) {
        c.querySelectorAll('.chip').forEach((b) =>
          b.addEventListener('click', () => {
            const t = chips[+b.dataset.i];
            A.ents.has(t) ? A.ents.delete(t) : A.ents.add(t);
            b.classList.toggle('on');
            b.classList.remove('ok', 'bad');
          })
        );
      },
      check(c, mark) {
        let good = 0;
        c.querySelectorAll('.chip').forEach((b) => {
          const t = chips[+b.dataset.i],
            should = entNames.includes(t),
            ok = A.ents.has(t) === should;
          if (ok) good++;
          if (mark) {
            b.classList.toggle('ok', ok && should);
            b.classList.toggle('bad', !ok);
            b.classList.toggle('miss', !ok && should);
          }
        });
        return { good, tot: chips.length };
      },
      solve(c) {
        A.ents = new Set(entNames);
        c.querySelectorAll('.chip').forEach((b) => {
          const t = chips[+b.dataset.i];
          b.classList.toggle('on', entNames.includes(t));
          b.classList.toggle('ok', entNames.includes(t));
          b.classList.remove('bad', 'miss');
        });
      }
    });
    // --- etapa 2: claves
    stages.push({
      title: 'Claves',
      help: 'Para cada entidad marcá el/los atributo(s) que forman su <b>clave primaria</b>. En una entidad débil marcá su <b>clave parcial</b> (discriminante).',
      body: () =>
        ents
          .map(
            (e) =>
              `<div class="pkrow" data-e="${e.id}"><div class="pk-e">${esc(e.name)}${e.weak ? ' <span class="pill">débil</span>' : ''}</div><div class="chips">${e.attrs.map((a) => `<button type="button" class="chip sm" data-a="${esc(a.n)}">${esc(a.n)}</button>`).join('')}</div></div>`
          )
          .join(''),
      bind(c) {
        c.querySelectorAll('.pkrow').forEach((row) =>
          row.querySelectorAll('.chip').forEach((b) =>
            b.addEventListener('click', () => {
              const arr = A.pk[row.dataset.e],
                a = b.dataset.a,
                k = arr.indexOf(a);
              k >= 0 ? arr.splice(k, 1) : arr.push(a);
              b.classList.toggle('on');
              row.classList.remove('ok', 'bad');
              redraw();
            })
          )
        );
      },
      check(c, mark) {
        let good = 0;
        ents.forEach((e) => {
          const should = e.attrs.filter((a) => a.pk).map((a) => a.n).sort().join('|');
          const ok = A.pk[e.id].slice().sort().join('|') === should;
          if (ok) good++;
          if (mark) {
            const row = c.querySelector(`.pkrow[data-e="${e.id}"]`);
            row.classList.toggle('ok', ok);
            row.classList.toggle('bad', !ok);
          }
        });
        return { good, tot: ents.length };
      },
      solve(c) {
        ents.forEach((e) => {
          A.pk[e.id] = e.attrs.filter((a) => a.pk).map((a) => a.n);
          const row = c.querySelector(`.pkrow[data-e="${e.id}"]`);
          row.querySelectorAll('.chip').forEach((b) => b.classList.toggle('on', A.pk[e.id].includes(b.dataset.a)));
          row.classList.add('ok');
          row.classList.remove('bad');
        });
      }
    });
    // --- etapa 3: atributos especiales (si hay)
    const KIND = ['Simple de la entidad', 'Multivalorado', 'Derivado', 'Compuesto', 'Atributo de la relación'];
    const kindIdx = { multi: 1, deriv: 2, comp: 3 };
    const spItems = [];
    ents.forEach((e) => e.attrs.forEach((a) => a.kind && spItems.push({ t: a.n, where: e.name, c: kindIdx[a.kind] })));
    rels.forEach((r) => (r.attrs || []).forEach((a) => spItems.push({ t: a.n || a, where: 'relación ' + r.name, c: 4 })));
    if (spItems.length) {
      const normals = UTN.shuffle(ents.flatMap((e) => e.attrs.filter((a) => !a.kind && !a.pk).map((a) => ({ t: a.n, where: e.name, c: 0 })))).slice(0, 2);
      const items = UTN.shuffle(spItems.concat(normals));
      stages.push({
        title: 'Atributos',
        help: 'Clasificá estos atributos. Pensá: ¿puede tener varios valores? ¿se calcula? ¿se puede dividir? ¿pertenece a la asociación y no a una entidad sola?',
        body: () =>
          '<div class="clf">' +
          items.map((it, k) => `<div class="clf-row" data-k="${k}"><div class="clf-t"><code>${esc(it.t)}</code></div><div class="seg wrap">${KIND.map((c, j) => `<button type="button" data-c="${j}">${c}</button>`).join('')}</div></div>`).join('') +
          '</div>',
        bind(c) {
          c.querySelectorAll('.clf-row').forEach((row) =>
            row.querySelectorAll('button').forEach((b) =>
              b.addEventListener('click', () => {
                A.special[row.dataset.k] = +b.dataset.c;
                row.querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === b));
                row.classList.remove('ok', 'bad');
              })
            )
          );
        },
        check(c, mark) {
          let good = 0;
          items.forEach((it, k) => {
            const ok = A.special[k] === it.c;
            if (ok) good++;
            if (mark) {
              const row = c.querySelector(`.clf-row[data-k="${k}"]`);
              row.classList.toggle('ok', ok);
              row.classList.toggle('bad', !ok);
            }
          });
          return { good, tot: items.length };
        },
        solve(c) {
          items.forEach((it, k) => {
            A.special[k] = it.c;
            const row = c.querySelector(`.clf-row[data-k="${k}"]`);
            row.querySelectorAll('button').forEach((x) => x.classList.toggle('on', +x.dataset.c === it.c));
            row.classList.add('ok');
            row.classList.remove('bad');
          });
        }
      });
    }
    // --- etapa 4: relaciones
    const nm = (id) => (ents.find((e) => e.id === id) || {}).name || id;
    stages.push({
      title: 'Relaciones',
      help: 'Para cada relación elegí la <b>cardinalidad</b> (leída de izquierda a derecha) y la <b>participación</b> de cada lado. Preguntate en las dos direcciones: “¿cuántos B puede tener un A?” y “¿cuántos A puede tener un B?”. “Obligatoriamente / siempre / al menos uno” → total.',
      body: () =>
        rels
          .map(
            (r) => `<div class="relrow" data-r="${r.id}">
          <div class="rr-name"><b>${esc(nm(r.a))}</b> — <i>${esc(r.name)}</i> — <b>${esc(nm(r.b))}</b></div>
          <div class="rr-sel">
            <label>Cardinalidad <select data-f="card" id="${esc(ex.id)}-${r.id}-card"><option value="">?</option><option>1:1</option><option>1:N</option><option>N:1</option><option>N:M</option></select></label>
            <label>Participación de ${esc(nm(r.a))} <select data-f="partA" id="${esc(ex.id)}-${r.id}-pa"><option value="">?</option><option value="total">total</option><option value="parcial">parcial</option></select></label>
            <label>Participación de ${esc(nm(r.b))} <select data-f="partB" id="${esc(ex.id)}-${r.id}-pb"><option value="">?</option><option value="total">total</option><option value="parcial">parcial</option></select></label>
          </div><div class="why" hidden></div></div>`
          )
          .join(''),
      bind(c) {
        c.querySelectorAll('.relrow').forEach((row) =>
          row.querySelectorAll('select').forEach((s) =>
            s.addEventListener('change', () => {
              A[s.dataset.f][row.dataset.r] = s.value || undefined;
              s.classList.remove('ok', 'bad');
              redraw();
            })
          )
        );
      },
      check(c, mark) {
        let good = 0,
          tot = 0;
        rels.forEach((r) => {
          const row = c.querySelector(`.relrow[data-r="${r.id}"]`);
          const norm = (x) => (x === 'M:N' ? 'N:M' : x);
          [
            ['card', norm(r.card)],
            ['partA', r.partA],
            ['partB', r.partB]
          ].forEach(([f, v]) => {
            tot++;
            const ok = norm(A[f][r.id]) === v || (f === 'card' && v === 'N:M' && A[f][r.id] === 'N:M');
            if (ok) good++;
            if (mark) {
              const s = row.querySelector(`[data-f="${f}"]`);
              s.classList.toggle('ok', ok);
              s.classList.toggle('bad', !ok);
            }
          });
        });
        return { good, tot };
      },
      solve(c) {
        rels.forEach((r) => {
          const row = c.querySelector(`.relrow[data-r="${r.id}"]`);
          A.card[r.id] = r.card === 'M:N' ? 'N:M' : r.card;
          A.partA[r.id] = r.partA;
          A.partB[r.id] = r.partB;
          row.querySelector('[data-f=card]').value = A.card[r.id];
          row.querySelector('[data-f=partA]').value = r.partA;
          row.querySelector('[data-f=partB]').value = r.partB;
          row.querySelectorAll('select').forEach((s) => {
            s.classList.add('ok');
            s.classList.remove('bad');
          });
        });
        redraw();
      }
    });
    // --- etapa 5: modelo relacional (preguntas generadas)
    const T = ex.tables || [];
    const tableOfEnt = (id) => {
      const n = nm(id).toUpperCase();
      return (T.find((t) => t.name.toUpperCase() === n) || {}).name || nm(id);
    };
    const qs = [];
    rels.forEach((r) => {
      const card = r.card === 'M:N' ? 'N:M' : r.card;
      if (card === 'N:M') {
        qs.push({
          q: `La relación <b>${esc(r.name)}</b> (${esc(nm(r.a))} N:M ${esc(nm(r.b))}) se representa…`,
          opts: [`Con una FK en ${esc(tableOfEnt(r.a))}`, `Con una FK en ${esc(tableOfEnt(r.b))}`, 'Con una tabla nueva cuya PK combina las PK de ambas entidades', 'No se representa'],
          a: 2,
          why: 'Una N:M no entra en una sola FK: cada lado tendría que guardar muchos valores. Se crea una tabla intermedia con las dos PK (como FK) que juntas forman la PK compuesta, más los atributos de la relación.'
        });
      } else {
        // buscar en qué tabla quedó la FK
        const pkA = (ents.find((e) => e.id === r.a) || { attrs: [] }).attrs.filter((a) => a.pk).map((a) => a.n);
        const pkB = (ents.find((e) => e.id === r.b) || { attrs: [] }).attrs.filter((a) => a.pk).map((a) => a.n);
        const ta = tableOfEnt(r.a),
          tb = tableOfEnt(r.b);
        const hasFk = (tn, target) => {
          const t = T.find((x) => x.name === tn);
          return t && t.cols.some((c) => c.fk && c.fk.toUpperCase() === String(target).toUpperCase());
        };
        let ans = -1;
        const opts = [`En ${esc(ta)} (FK hacia ${esc(tb)})`, `En ${esc(tb)} (FK hacia ${esc(ta)})`, 'En una tabla nueva intermedia'];
        if (hasFk(ta, tb)) ans = 0;
        else if (hasFk(tb, ta)) ans = 1;
        else if (T.some((t) => t.cols.filter((c) => c.fk).length >= 2 && t.cols.some((c) => c.fk && c.fk.toUpperCase() === ta.toUpperCase()) && t.cols.some((c) => c.fk && c.fk.toUpperCase() === tb.toUpperCase()))) ans = 2;
        if (ans < 0) return;
        void pkA;
        void pkB;
        qs.push({
          q: `Relación <b>${esc(r.name)}</b> (${esc(nm(r.a))} ${card} ${esc(nm(r.b))}). ¿Dónde va la clave foránea?`,
          opts,
          a: ans,
          why:
            card === '1:1'
              ? 'En una 1:1 la FK va del lado con participación total (así nunca queda nula). Se le agrega UNIQUE para que no se repita.'
              : r.identifying
              ? 'Relación identificadora: la entidad débil recibe la PK de su dueña como FK y la usa como parte de su propia PK.'
              : 'En una 1:N la FK va en la tabla del lado N: cada fila de ese lado apunta a un único “padre”.'
        });
      }
    });
    ents.forEach((e) =>
      e.attrs
        .filter((a) => a.kind === 'multi')
        .forEach((a) =>
          qs.push({
            q: `El atributo multivalorado <b>${esc(a.n)}</b> de ${esc(e.name)}…`,
            opts: [`Queda como columna en ${esc(e.name)}`, 'Va a una tabla nueva con la PK de la entidad + el valor', 'Se descarta', 'Se transforma en la PK'],
            a: 1,
            why: 'Una celda guarda un solo valor (1FN). Por eso el multivalorado sale a su propia tabla: (PK de la entidad, valor), con PK compuesta.'
          })
        )
    );
    ents
      .filter((e) => e.weak)
      .forEach((e) => {
        const own = rels.find((r) => r.identifying && (r.a === e.id || r.b === e.id));
        const owner = own ? (own.a === e.id ? own.b : own.a) : null;
        const part = e.attrs.filter((a) => a.pk).map((a) => a.n).join(', ');
        const opk = owner ? (ents.find((x) => x.id === owner) || { attrs: [] }).attrs.filter((a) => a.pk).map((a) => a.n).join(', ') : 'PK de la dueña';
        qs.push({
          q: `¿Cuál es la PK de la tabla de la entidad débil <b>${esc(e.name)}</b>?`,
          opts: [`Solo ${esc(part)}`, `(${esc(opk)}, ${esc(part)})`, `Solo ${esc(opk)}`, 'Un id autonumérico sin relación'],
          a: 1,
          why: 'La entidad débil no se identifica sola: su PK es la PK de la entidad dueña (que además es FK) + su clave parcial.'
        });
      });
    stages.push({
      title: 'Tablas',
      help: 'Ahora pasamos el DER al modelo relacional. Respondé dónde quedan las claves.',
      body: () =>
        '<div class="rmq">' +
        qs
          .map(
            (q, i) =>
              `<div class="rmq-row" data-i="${i}"><div class="st-q">${q.q}</div><div class="seg wrap col">${q.opts.map((o, j) => `<button type="button" data-c="${j}">${o}</button>`).join('')}</div><div class="why" hidden></div></div>`
          )
          .join('') +
        '</div>',
      bind(c) {
        c.querySelectorAll('.rmq-row').forEach((row) =>
          row.querySelectorAll('button').forEach((b) =>
            b.addEventListener('click', () => {
              A.rm[row.dataset.i] = +b.dataset.c;
              row.querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === b));
              row.classList.remove('ok', 'bad');
            })
          )
        );
      },
      check(c, mark) {
        let good = 0;
        qs.forEach((q, i) => {
          const ok = A.rm[i] === q.a;
          if (ok) good++;
          if (mark) {
            const row = c.querySelector(`.rmq-row[data-i="${i}"]`);
            row.classList.toggle('ok', ok);
            row.classList.toggle('bad', !ok);
            if (!ok) {
              const w = row.querySelector('.why');
              w.hidden = false;
              w.innerHTML = q.why;
            }
          }
        });
        return { good, tot: qs.length };
      },
      solve(c) {
        qs.forEach((q, i) => {
          A.rm[i] = q.a;
          const row = c.querySelector(`.rmq-row[data-i="${i}"]`);
          row.querySelectorAll('button').forEach((x) => x.classList.toggle('on', +x.dataset.c === q.a));
          row.classList.add('ok');
          row.classList.remove('bad');
          const w = row.querySelector('.why');
          w.hidden = false;
          w.innerHTML = q.why;
        });
      }
    });

    let cur = 0;
    let firstCheck = {};
    el.innerHTML = `<div class="erw"><ol class="er-steps">${stages.map((s, i) => `<li data-i="${i}">${s.title}</li>`).join('')}</ol><div class="er-diagram"></div><div class="er-stage"></div><div class="er-final" hidden></div></div>`;
    const dia = el.querySelector('.er-diagram'),
      stg = el.querySelector('.er-stage');
    function redraw() {
      const st = stages[cur] ? stages[cur].title : 'fin';
      if (st === 'Entidades' && !firstCheck[0]) {
        dia.innerHTML = '<div class="viz-empty">El diagrama se va armando a medida que avanzás.</div>';
        return;
      }
      const showRels = ['Relaciones', 'Tablas', 'fin'].includes(st);
      const ans = st === 'Relaciones' ? A : null;
      dia.innerHTML = V.er(ex, ans, { noRels: !showRels, pk: A.pk, noRelAttrs: !showRels });
    }
    function showStage() {
      const s = stages[cur];
      el.querySelectorAll('.er-steps li').forEach((li, i) => {
        li.classList.toggle('cur', i === cur);
        li.classList.toggle('done', i < cur);
      });
      stg.innerHTML = `<div class="er-help">${s.help}</div><div class="er-body">${s.body()}</div><div class="er-fb" aria-live="polite"></div><div class="er-btns">${
        quiet ? '<button type="button" class="btn" data-a="next">Guardar y seguir →</button>' : '<button type="button" class="btn" data-a="check">Comprobar</button><button type="button" class="btn ghost" data-a="solve">Ver respuesta</button><button type="button" class="btn ghost" data-a="next" hidden>Continuar →</button>'
      }</div>`;
      s.bind(stg);
      redraw();
      const fb = stg.querySelector('.er-fb');
      stg.querySelector('.er-btns').addEventListener('click', (e) => {
        const b = e.target.closest('button');
        if (!b) return;
        if (b.dataset.a === 'check') {
          const r = s.check(stg, true);
          if (!(cur in firstCheck)) {
            firstCheck[cur] = r;
            pts.got += r.good;
            pts.tot += r.tot;
          }
          if (r.good === r.tot) {
            fb.innerHTML = '<span class="okl">✓ ¡Bien! Todo correcto en esta etapa.</span>';
            stg.querySelector('[data-a=next]').hidden = false;
            stg.querySelector('[data-a=check]').hidden = true;
            stg.querySelector('[data-a=solve]').hidden = true;
          } else fb.innerHTML = `<span class="err">${r.good}/${r.tot} correctos. Corregí lo marcado en rojo y volvé a comprobar.</span>`;
          redraw();
        } else if (b.dataset.a === 'solve') {
          if (!(cur in firstCheck)) {
            const r = s.check(stg, false);
            firstCheck[cur] = { good: 0, tot: r.tot };
            pts.tot += r.tot;
          }
          s.solve(stg);
          fb.innerHTML = '<span class="shownlbl">Respuesta mostrada. Miralo con atención antes de seguir.</span>';
          stg.querySelector('[data-a=next]').hidden = false;
          stg.querySelector('[data-a=check]').hidden = true;
          b.hidden = true;
          redraw();
        } else if (b.dataset.a === 'next') {
          if (quiet && !(cur in firstCheck)) {
            const r = s.check(stg, false);
            firstCheck[cur] = r;
            pts.got += r.good;
            pts.tot += r.tot;
            s.solve(stg); // en examen se avanza con la solución para no arrastrar errores
          }
          cur++;
          if (cur < stages.length) showStage();
          else finish();
        }
      });
    }
    let done = false;
    function finish() {
      stg.innerHTML = '';
      el.querySelectorAll('.er-steps li').forEach((li) => li.classList.add('done'));
      redraw();
      const fin = el.querySelector('.er-final');
      fin.hidden = false;
      fin.innerHTML = '<h4>Modelo relacional final</h4>' + V.relModel(T) + '<h4>DER completo</h4>' + V.er(ex, null, {});
      if (!quiet && !done) {
        done = true;
        ctx.finish({ score: pts.tot ? pts.got / pts.tot : 1, detail: `${pts.got}/${pts.tot} decisiones bien al primer intento` });
      }
    }
    showStage();
    return {
      selfGraded: !quiet,
      grade() {
        // en examen: lo que no se llegó a guardar cuenta como 0
        let tot = pts.tot;
        for (let i = cur; i < stages.length; i++) if (!(i in firstCheck)) tot += stages[i].check(stg, false).tot || 0;
        return { score: tot ? pts.got / tot : 0, detail: `${pts.got}/${tot} decisiones del caso` };
      },
      reveal() {
        if (cur < stages.length) {
          cur = stages.length;
          finish();
        }
      }
    };
  };

  /* ---------- SQL ejecutado en el navegador ---------- */
  let sqlP = null;
  function loadSql() {
    if (sqlP) return sqlP;
    sqlP = new Promise((res, rej) => {
      if (window.initSqlJs) return window.initSqlJs().then(res, rej);
      const s = document.createElement('script');
      s.src = 'https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/sql-asm.js';
      s.onload = () => window.initSqlJs().then(res, rej);
      s.onerror = () => {
        sqlP = null;
        rej(new Error('No se pudo cargar el motor SQL (¿sin conexión?).'));
      };
      document.head.appendChild(s);
    });
    return sqlP;
  }
  UTN.loadSql = loadSql;
  function runSql(SQL, setup, q) {
    const db = new SQL.Database();
    try {
      db.exec('PRAGMA foreign_keys = ON;');
      db.exec(setup);
      const r = db.exec(q);
      const last = r[r.length - 1];
      return last ? { cols: last.columns, rows: last.values } : { cols: [], rows: [] };
    } finally {
      db.close();
    }
  }
  function schemaOf(SQL, setup) {
    const db = new SQL.Database();
    try {
      db.exec(setup);
      const t = db.exec("SELECT name FROM sqlite_master WHERE type='table' ORDER BY rowid");
      if (!t.length) return '';
      return t[0].values
        .map(([n]) => {
          const c = db.exec(`PRAGMA table_info("${n}")`);
          const cnt = db.exec(`SELECT COUNT(*) FROM "${n}"`)[0].values[0][0];
          return `<div class="sch-t"><b>${esc(n)}</b> <small>(${cnt} filas)</small><div>${c[0].values.map((v) => `<span class="${v[5] ? 'pk' : ''}">${esc(v[1])}</span>`).join(', ')}</div></div>`;
        })
        .join('');
    } finally {
      db.close();
    }
  }
  const keyRow = (r) => JSON.stringify(r.map((v) => (typeof v === 'number' ? Math.round(v * 1e6) / 1e6 : v == null ? null : String(v).trim())));
  function compare(mine, exp, ordered) {
    const a = mine.rows.map(keyRow),
      b = exp.rows.map(keyRow);
    if (mine.cols.length !== exp.cols.length) return { ok: false, why: `Tu consulta devuelve ${mine.cols.length} columna(s) y se esperaban ${exp.cols.length}.` };
    if (ordered) {
      const ok = a.length === b.length && a.every((x, i) => x === b[i]);
      return { ok, why: ok ? '' : 'Las filas o su orden no coinciden.' };
    }
    const cnt = new Map();
    b.forEach((x) => cnt.set(x, (cnt.get(x) || 0) + 1));
    const extra = [];
    a.forEach((x, i) => {
      if (cnt.get(x)) cnt.set(x, cnt.get(x) - 1);
      else extra.push(i);
    });
    const missing = [];
    const c2 = new Map();
    a.forEach((x) => c2.set(x, (c2.get(x) || 0) + 1));
    b.forEach((x, i) => {
      if (c2.get(x)) c2.set(x, c2.get(x) - 1);
      else missing.push(i);
    });
    return { ok: !extra.length && !missing.length, extra, missing, why: extra.length || missing.length ? `${extra.length} fila(s) de más y ${missing.length} fila(s) de menos.` : '' };
  }
  R.sql = function (ex, el, ctx) {
    let SQL = null,
      expected = null,
      lastOk = false,
      ran = false;
    el.innerHTML = `<details class="schema"><summary>Ver esquema y datos de prueba</summary><div class="sch-b">Cargando motor SQL…</div></details>
      <label class="lbl" for="${esc(ex.id)}-sql">Tu consulta</label><textarea id="${esc(ex.id)}-sql" class="sql-in" rows="5" spellcheck="false" placeholder="SELECT ..."></textarea>
      <div class="sql-btns"><button type="button" class="btn sm" data-a="run">▶ Ejecutar</button><button type="button" class="btn sm ghost" data-a="exp">Ver resultado esperado</button></div>
      <div class="sql-out" aria-live="polite"></div>`;
    const out = el.querySelector('.sql-out'),
      ta = el.querySelector('textarea');
    loadSql()
      .then((S) => {
        SQL = S;
        expected = runSql(SQL, ex.setup, ex.solution);
        el.querySelector('.sch-b').innerHTML = schemaOf(SQL, ex.setup);
      })
      .catch((e) => {
        el.querySelector('.sch-b').textContent = e.message;
        out.innerHTML = '<p class="err">' + esc(e.message) + ' Igual podés escribir la consulta y comparar con la solución al final.</p>';
      });
    const tab = (r, marks, title) => {
      const rows = r.rows.map((row, i) => {
        const x = row.slice();
        if (marks && marks.has(i)) x._cls = marks.cls;
        return x;
      });
      return V.rel({ title, cols: r.cols, rows });
    };
    function run() {
      if (!SQL) return null;
      ran = true;
      let mine;
      try {
        mine = runSql(SQL, ex.setup, ta.value);
      } catch (e) {
        out.innerHTML = '<div class="err sqlerr"><b>Error de SQL:</b> ' + esc(e.message) + '</div>';
        lastOk = false;
        return { ok: false, why: 'Error: ' + e.message };
      }
      const c = compare(mine, expected, ex.ordered);
      lastOk = c.ok;
      const m1 = new Set(c.extra || []);
      m1.cls = 'extra';
      const m2 = new Set(c.missing || []);
      m2.cls = 'missing';
      out.innerHTML =
        (c.ok ? '<p class="okl">✓ Tu resultado coincide con el esperado.</p>' : '<p class="err">✗ ' + esc(c.why) + ' <small>(rojo = sobra, ámbar = falta)</small></p>') +
        '<div class="sql-cmp"><div>' + tab(mine, m1, 'Tu resultado') + '</div>' + (c.ok ? '' : '<div>' + tab(expected, m2, 'Esperado') + '</div>') + '</div>';
      return c;
    }
    el.querySelector('.sql-btns').addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      if (b.dataset.a === 'run') run();
      if (b.dataset.a === 'exp' && expected) out.innerHTML = '<div class="sql-cmp"><div>' + tab(expected, null, 'Resultado esperado') + '</div></div>';
    });
    ta.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') run();
    });
    return {
      peek: () => run(),
      grade() {
        const c = SQL ? run() : null;
        return { score: c && c.ok ? 1 : 0, detail: 'Consulta: ' + ta.value.trim().replace(/\s+/g, ' ').slice(0, 90) };
      },
      reveal() {
        ta.readOnly = true;
        el.insertAdjacentHTML('beforeend', '<div class="pz-h">Una solución posible</div>' + V.code(ex.solution, 'sql'));
        void ran;
        void lastOk;
        void ctx;
      }
    };
  };
})();
