/* Vistas del motor de aprendizaje: Hoy, repaso mezclado, diagnósticos, mapa, progreso y ajustes.
   Se enchufan en app.js a través de UTN.views[nombre](vista). Las dibuja dentro de UTN.app.host. */
(function () {
  const UTN = window.UTN,
    esc = UTN.esc,
    P = UTN.progress,
    SRS = UTN.SRS,
    L = UTN.learn;
  const A = () => UTN.app;
  const host = () => A().host;
  const go = (v, push) => A().go(v, push);
  const V = (UTN.views = {});
  const plural = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');
  const plano = (h, n) => String(h || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n || 140);
  const crumbs = (txt) => `<nav class="crumbs"><button type="button" class="link" data-back>← ${esc(txt || 'Inicio')}</button></nav>`;
  const bindBack = (to) => {
    const b = host().querySelector('[data-back]');
    if (b) b.addEventListener('click', to || (() => A().back()));
  };
  const estTag = (k) => `<span class="est ${k}" title="${esc(L.ESTADO_AYUDA[k] || '')}">${L.ESTADOS[k]}</span>`;
  const dots = (n) => '●'.repeat(n) + '○'.repeat(3 - n);

  /* chips de una etapa: estado de dominio + dificultad + energía + tiempo estimado */
  L.chipsHTML = (st) => {
    const e = L.estado(st),
      d = L.dif(st);
    const pct = e.ret != null ? Math.round(e.ret * 100) + '%' : '';
    return `${estTag(e.k)}${pct ? `<span class="dchip" title="Retención estimada hoy">🧠 ${pct}</span>` : ''}<span class="dchip" title="Dificultad${d.override ? ' (la pusiste vos)' : d.personal ? ' (ajustada por tus resultados)' : ''}">${dots(d.efectiva)}${d.override ? ' ✎' : d.personal === 'cuesta' ? ' te cuesta' : d.personal === 'facil' ? ' te sale fácil' : ''}</span><span class="dchip" title="Energía mental que pide">⚡ ${L.ENERGIA[d.energia]}</span><span class="dchip">~${d.min} min</span>`;
  };

  /* ============ ÁRBOL de temas de una materia ============
     Se dibuja arriba de la lista de temas. Las flechas van de la base al tema que se apoya en ella. */
  const ICO_N = { listo: '▶', espera: '○', curso: '◐', visto: '👁', sabido: '✓', dominado: '★', reforzar: '↻' };
  const cortar = (t, n, max) => {
    const out = [];
    let cur = '';
    String(t).split(/\s+/).forEach((w) => {
      if (!cur) cur = w;
      else if ((cur + ' ' + w).length <= n) cur += ' ' + w;
      else {
        out.push(cur);
        cur = w;
      }
    });
    if (cur) out.push(cur);
    if (out.length > max) {
      out.length = max;
      out[max - 1] = out[max - 1].slice(0, n - 1) + '…';
    }
    return out.map((x) => (x.length > n ? x.slice(0, n - 1) + '…' : x));
  };
  const arbolSel = {}; // tema elegido para editar, por materia
  let arbolEditOpen = false;
  L.arbolHTML = (s) => {
    const dep = L.profundidades(s);
    const filas = [];
    s.stages.forEach((st, i) => (filas[dep[st.id]] = filas[dep[st.id]] || []).push({ st, i }));
    const W = 156,
      H = 66,
      GX = 12,
      GY = 34;
    const llenas = filas.filter(Boolean);
    const maxN = Math.max(1, ...llenas.map((f) => f.length));
    const width = 16 + maxN * (W + GX) - GX;
    const pos = {};
    llenas.forEach((f, r) => {
      if (r > 0)
        f.forEach((o) => {
          const ps = L.temaReq(s, o.st).map((id) => pos[id]).filter(Boolean);
          o.bx = ps.length ? ps.reduce((t, p) => t + p.x, 0) / ps.length : 1e6 + o.i;
        });
      if (r > 0) f.sort((a, b) => a.bx - b.bx || a.i - b.i);
      const rowW = f.length * (W + GX) - GX,
        x0 = 8 + (width - 16 - rowW) / 2;
      f.forEach((o, c) => (pos[o.st.id] = { x: x0 + c * (W + GX), y: 8 + r * (H + GY) }));
    });
    const height = 16 + llenas.length * (H + GY) - GY;
    const nodos = {};
    s.stages.forEach((st) => (nodos[st.id] = L.nodo(s, st)));
    let g = '';
    s.stages.forEach((st) =>
      L.temaReq(s, st).forEach((id) => {
        const a1 = pos[id],
          b1 = pos[st.id];
        if (!a1 || !b1) return;
        const x1 = a1.x + W / 2,
          y1 = a1.y + H,
          x2 = b1.x + W / 2,
          y2 = b1.y,
          my = (y1 + y2) / 2;
        const kp = nodos[id].k;
        const cls = kp === 'reforzar' ? ' floja' : ['sabido', 'dominado', 'visto'].indexOf(kp) >= 0 ? ' lista' : '';
        g += `<path class="a-edge${cls}" d="M${x1} ${y1} C${x1} ${my} ${x2} ${my} ${x2} ${y2 - 3}" marker-end="url(#arrA)"/>`;
      })
    );
    s.stages.forEach((st, i) => {
      const p = pos[st.id],
        n = nodos[st.id];
      const lin = cortar(i + 1 + '. ' + st.title, 22, 2);
      const sub = ICO_N[n.k] + ' ' + (n.k === 'reforzar' ? 'Reforzar' : n.k === 'espera' ? 'Falta su base' : n.k === 'listo' ? 'Listo para empezar' : L.NODOS[n.k]);
      const tip = L.NODOS[n.k] + (n.ref ? ': ' + n.ref : '') + (n.faltan.length ? ' · antes conviene: ' + n.faltan.map((x) => x.title).join(', ') : '');
      g += `<g class="a-node ${n.k}" data-i="${i}" tabindex="0" role="button" aria-label="${esc(st.title + '. ' + tip)}"><title>${esc(tip)}</title><rect x="${p.x}" y="${p.y}" width="${W}" height="${H}" rx="10"/>${lin.map((t, j) => `<text x="${p.x + 9}" y="${p.y + 19 + j * 16}" class="a-t">${esc(t)}</text>`).join('')}<text x="${p.x + 9}" y="${p.y + H - 10}" class="a-s">${esc(sub)}</text></g>`;
    });
    const svg = `<svg viewBox="0 0 ${width} ${height}" width="${width}" class="arbol-svg" style="width:100%;max-width:${width}px;min-width:${Math.min(width, 540)}px" role="img" aria-label="Árbol de temas de ${esc(s.short)}"><defs><marker id="arrA" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L8 4 L0 8 z" class="m-arr"/></marker></defs>${g}</svg>`;
    /* qué reforzar y qué sigue */
    const refs = s.stages.filter((st) => nodos[st.id].k === 'reforzar');
    const sig = L.siguienteTema(s);
    let top = '';
    if (refs.length)
      top += `<div class="a-ref"><b>↻ Para reforzar</b> <span class="note">(lo que se está cayendo: si construís encima de una base floja, se cae todo)</span><ul>${refs
        .slice(0, 4)
        .map((st) => `<li><span>${esc(st.title)} <small>· ${esc(nodos[st.id].ref)}</small></span> <button type="button" class="btn sm" data-ar="rep" data-st="${esc(st.id)}">Reforzar</button></li>`)
        .join('')}</ul></div>`;
    if (sig) {
      const ns = nodos[sig.id];
      top += `<p class="a-sig">Lo que sigue: <button type="button" class="link" data-ar="ir" data-i="${s.stages.indexOf(sig)}"><b>${esc(sig.title)}</b></button>${ns.faltan.length ? ` <small class="note">(le falta base en ${ns.faltan.map((x) => '«' + esc(x.title) + '»').join(', ')}: podés empezarlo igual)</small>` : ''}</p>`;
    }
    /* editor */
    const selId = arbolSel[s.id] && s.stages.some((x) => x.id === arbolSel[s.id]) ? arbolSel[s.id] : s.stages[s.stages.length - 1].id;
    const selSt = s.stages.find((x) => x.id === selId);
    const req = L.temaReq(s, selSt);
    const editado = Array.isArray((UTN.cfg().temaReq || {})[selId]);
    const editor = `<details class="notesbox a-edit"${arbolEditOpen ? ' open' : ''}><summary>✎ Editar el árbol (qué tema conviene saber antes de cuál)</summary>
      <p><label>Tema: <select data-ar="sel">${s.stages.map((x, i) => `<option value="${esc(x.id)}"${x.id === selId ? ' selected' : ''}>${i + 1}. ${esc(x.title)}</option>`).join('')}</select></label></p>
      <p class="note">Antes de «${esc(selSt.title)}» conviene saber:${editado ? ' <b>(editado por vos)</b>' : ''}</p>
      <div class="m-pre">${s.stages
        .filter((x) => x.id !== selId)
        .map((x) => `<label><input type="checkbox" data-ar="pre" data-v="${esc(x.id)}" ${req.indexOf(x.id) >= 0 ? 'checked' : ''}> ${s.stages.indexOf(x) + 1}. ${esc(x.title)}</label>`)
        .join('')}</div>
      <p><button type="button" class="btn sm ghost" data-ar="reset1"${editado ? '' : ' disabled'}>Volver al original para este tema</button> <button type="button" class="btn sm ghost" data-ar="resetall">Volver al árbol original de la materia</button></p></details>`;
    return `<section class="arbol"><div class="a-head"><h2>🌳 Árbol de temas</h2><p class="note">Arriba lo que conviene saber primero. Tocá un tema para abrirlo: nada está bloqueado.</p></div>
      ${top}
      <div class="m-leg a-leg"><span class="lg a-listo">▶ listo</span><span class="lg a-espera">○ falta su base</span><span class="lg a-curso">◐ en curso</span><span class="lg a-visto">👁 visto</span><span class="lg a-sabido">✓ firme</span><span class="lg a-dominado">★ dominado</span><span class="lg a-reforzar">↻ reforzar</span></div>
      <div class="hscroll a-wrap">${svg}</div>${editor}</section>`;
  };
  L.bindArbol = (root, s, rerender) => {
    const ir = (i) => go({ name: 'stage', subj: s.id, stage: i, idx: A().firstPending(s.stages[i]) });
    const wrap = root.querySelector('.a-wrap');
    if (wrap && wrap.scrollWidth > wrap.clientWidth) wrap.scrollLeft = (wrap.scrollWidth - wrap.clientWidth) / 2; // en el celu arranca centrado (la raíz está al medio)
    root.querySelectorAll('.a-node').forEach((n) => {
      n.onclick = () => ir(+n.dataset.i);
      n.onkeydown = (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          ir(+n.dataset.i);
        }
      };
    });
    const det = root.querySelector('.a-edit');
    if (det) det.addEventListener('toggle', () => (arbolEditOpen = det.open));
    const guardar = (id, lista) => {
      const o = Object.assign({}, UTN.cfg().temaReq);
      if (lista === null) delete o[id];
      else o[id] = lista;
      UTN.setCfg('temaReq', o);
      rerender();
    };
    root.querySelectorAll('[data-ar]').forEach((n) => {
      const k = n.dataset.ar;
      if (k === 'ir') n.onclick = () => ir(+n.dataset.i);
      if (k === 'rep') n.onclick = () => go({ name: 'repaso', subj: s.id, stage: n.dataset.st, foco: 'debiles' }); // reforzar solo lo flojo
      if (k === 'sel')
        n.onchange = () => {
          arbolSel[s.id] = n.value;
          rerender();
        };
      if (k === 'pre')
        n.onchange = () => {
          const id = root.querySelector('[data-ar="sel"]').value;
          const st = s.stages.find((x) => x.id === id);
          const cur = L.temaReq(s, st).slice();
          const j = cur.indexOf(n.dataset.v);
          if (n.checked && j < 0) cur.push(n.dataset.v);
          if (!n.checked && j >= 0) cur.splice(j, 1);
          arbolSel[s.id] = id;
          guardar(id, cur);
        };
      if (k === 'reset1') n.onclick = () => guardar(root.querySelector('[data-ar="sel"]').value, null);
      if (k === 'resetall')
        n.onclick = () => {
          const o = Object.assign({}, UTN.cfg().temaReq);
          s.stages.forEach((x) => delete o[x.id]);
          UTN.setCfg('temaReq', o);
          rerender();
        };
    });
  };

  /* ============ ejecutor de series de ejercicios (repaso mezclado, diagnóstico, nivelación) ============ */
  function correr(player, items, o) {
    let i = 0;
    const step = () => {
      const it = items[i];
      if (o.onStep) o.onStep(i, it);
      A().mountPractice(player, it.ex, {
        subj: it.s.id,
        stage: it.st.id,
        num: i + 1,
        of: items.length,
        needConf: o.needConf,
        hintPenalty: o.hintPenalty,
        guessPenalty: o.guessPenalty,
        noHints: o.noHints,
        nextLabel: i === items.length - 1 ? 'Terminar ✓' : 'Siguiente →',
        onGrade: (sc, info) => o.onGrade(it, sc, info),
        onNext: () => {
          i++;
          if (i < items.length) step();
          else o.onDone();
        },
        onUpdate: () => {}
      });
      player.scrollIntoView({ block: 'start' });
    };
    step();
  }
  const prom = (a) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0);

  /* ============ cierre del repaso: explicalo con tus palabras / pregunta nueva ============ */
  V.explicar = (el, st, onDone) => {
    const useAI = UTN.ai && UTN.ai.available();
    const fin = (score) => onDone(score);
    const feyn = () => {
      el.innerHTML = `<section class="feyn"><h3>🗣 Última: explicalo con tus palabras</h3>
        <p><b>${esc(st.title)}</b> — como si se lo contaras a alguien que no sabe nada, con un ejemplo. Explicar de memoria es la mejor prueba de que lo entendés (y no solo lo reconocés).</p>
        <textarea rows="6" class="essay-in" placeholder="Es como…"></textarea>
        <p class="feyn-btns"><button type="button" class="btn" data-ok>Comparar con el material</button> <button type="button" class="btn ghost" data-skip>Saltar</button></p><div class="feyn-out"></div></section>`;
      const out = el.querySelector('.feyn-out'),
        ta = el.querySelector('textarea');
      el.querySelector('[data-skip]').onclick = () => fin(null);
      el.querySelector('[data-ok]').onclick = async (ev) => {
        const txt = ta.value.trim();
        if (txt.split(/\s+/).length < 8) return (out.innerHTML = '<p class="err">Escribí un poco más (al menos una frase completa).</p>');
        ev.target.disabled = true;
        if (useAI) {
          out.innerHTML = '<p class="ai-wait">🤖 Leyendo tu explicación…</p>';
          try {
            const r = await UTN.ai.feynman(st, txt);
            const sc = Math.max(0, Math.min(1, (Number(r.nota) || 0) / 10));
            out.innerHTML = `<div class="ai-res"><div class="ai-h"><span class="ai-badge">IA</span> Nota: <b>${UTN.fmt(sc * 10, 1)}</b>/10</div><p>${esc(r.devolucion || '')}</p>${r.bien ? `<p><b>Bien:</b> ${esc(r.bien)}</p>` : ''}${r.falta ? `<p><b>Te faltó:</b> ${esc(r.falta)}</p>` : ''}</div><p><button type="button" class="btn" data-cont>Continuar</button></p>`;
            out.querySelector('[data-cont]').onclick = () => fin(sc);
            return;
          } catch (e) {
            out.innerHTML = `<p class="note">No pude usar la IA (${esc(e.message)}). Autoevaluate:</p>`;
          }
        }
        out.insertAdjacentHTML('beforeend', `<details open class="lesson"><summary>Material del tema (compará con lo que escribiste)</summary><div class="lesson-b">${st.lesson || '<p>(sin mini-lección)</p>'}</div></details>
          <p>¿Cubriste lo esencial?</p><p class="feyn-btns"><button type="button" class="btn" data-v="1">Sí, todo</button> <button type="button" class="btn ghost" data-v="0.5">A medias</button> <button type="button" class="btn ghost" data-v="0">Me faltó mucho</button></p>`);
        out.querySelectorAll('[data-v]').forEach((b) => (b.onclick = () => fin(+b.dataset.v)));
        A().typeset && A().typeset(out);
      };
    };
    if (!useAI) return feyn();
    el.innerHTML = '<p class="ai-wait">🤖 Armando una pregunta nueva sobre este tema…</p>';
    UTN.ai
      .preguntaNueva(st)
      .then((q) => {
        if (!q || !q.pregunta) throw new Error('sin pregunta');
        el.innerHTML = `<section class="feyn"><h3>🤖 Pregunta nueva (no está en el banco)</h3><p><b>${esc(q.pregunta)}</b></p>
          <textarea rows="6" class="essay-in" placeholder="Respondé con tus palabras…"></textarea>
          <p class="feyn-btns"><button type="button" class="btn" data-ok>Corregir</button> <button type="button" class="btn ghost" data-skip>Saltar</button></p><div class="feyn-out"></div></section>`;
        const out = el.querySelector('.feyn-out');
        el.querySelector('[data-skip]').onclick = () => fin(null);
        el.querySelector('[data-ok]').onclick = async (ev) => {
          const txt = el.querySelector('textarea').value.trim();
          if (txt.split(/\s+/).length < 5) return (out.innerHTML = '<p class="err">Escribí un poco más.</p>');
          ev.target.disabled = true;
          out.innerHTML = '<p class="ai-wait">🤖 Corrigiendo…</p>';
          try {
            const r = await UTN.ai.corregirLibre(st, q.pregunta, q.puntos, txt);
            const sc = Math.max(0, Math.min(1, (Number(r.nota) || 0) / 10));
            out.innerHTML = `<div class="ai-res"><div class="ai-h"><span class="ai-badge">IA</span> Nota: <b>${UTN.fmt(sc * 10, 1)}</b>/10</div><p>${esc(r.devolucion || '')}</p>${r.bien ? `<p><b>Bien:</b> ${esc(r.bien)}</p>` : ''}${r.falta ? `<p><b>Te faltó:</b> ${esc(r.falta)}</p>` : ''}</div><p><button type="button" class="btn" data-cont>Continuar</button></p>`;
            out.querySelector('[data-cont]').onclick = () => fin(sc);
          } catch (e) {
            out.innerHTML = `<p class="err">${esc(e.message)}</p><p><button type="button" class="btn ghost" data-skip2>Seguir sin esto</button></p>`;
            out.querySelector('[data-skip2]').onclick = () => fin(null);
          }
        };
      })
      .catch(() => feyn());
  };

  /* ============ repaso mezclado (práctica intercalada de varios temas) ============ */
  V.mix = (v) => {
    const a = A(),
      el = host();
    const stages = (v.ids || []).map((id) => a.STG[id]).filter(Boolean);
    if (!stages.length) return go({ name: 'hoy' }, false);
    const cierre = v.kind === 'cierre';
    const per = cierre ? 2 : stages.length <= 2 ? 3 : 2;
    let items = [];
    stages.forEach((x) => {
      const pick = cierre ? L.elegir(x.st.exercises, per, (e) => 0.3 + ((P.ex[e.id] && P.ex[e.id].cl) || 0)) : L.elegir(x.st.exercises, per);
      pick.forEach((ex) => items.push({ ex, s: x.s, st: x.st }));
    });
    items = L.intercalar(items);
    const scores = {};
    el.innerHTML = `${crumbs('Hoy')}<header class="stghead"><p class="eyebrow">${cierre ? 'Cierre fácil' : 'Repaso mezclado'}</p><h1>${cierre ? 'Terminá con algo que sabés' : stages.length === 1 ? 'Repaso de un tema' : 'Repaso de ' + stages.length + ' temas mezclados'}</h1>
      <p class="lead">${items.length} ejercicios${cierre ? '' : ' de temas distintos, intercalados a propósito: cuesta un poco más pero se retiene mejor y entrenás a reconocer qué herramienta usar'}. Antes de verificar marcá qué tan seguro estás${cierre ? '' : '; las pistas bajan la nota y acertar por intuición cuenta menos'}.</p></header>
      <div class="rep-intro"><button type="button" class="btn big" data-start>Empezar</button></div>
      <div id="player"></div><div class="rep-sum" hidden></div>`;
    bindBack(() => go({ name: 'hoy' }, false));
    const player = el.querySelector('#player');
    const sum = el.querySelector('.rep-sum');
    const extra = {};
    el.querySelector('[data-start]').onclick = (e) => {
      e.currentTarget.parentElement.hidden = true;
      correr(player, items, {
        needConf: true,
        hintPenalty: !cierre,
        guessPenalty: !cierre,
        onGrade: (it, sc) => (scores[it.st.id] = scores[it.st.id] || []).push(sc),
        onDone: () => {
          if (cierre) return fin();
          // la explicación va sobre el tema que peor te salió
          const peor = stages.slice().sort((p, q) => prom(scores[p.st.id] || [1]) - prom(scores[q.st.id] || [1]))[0];
          player.innerHTML = '';
          V.explicar(player, peor.st, (sc) => {
            if (sc != null) extra[peor.st.id] = sc;
            fin();
          });
        }
      });
    };
    function fin() {
      player.innerHTML = '';
      const filas = [];
      stages.forEach((x) => {
        const sc = scores[x.st.id] || [];
        if (!sc.length) return;
        let nota = prom(sc) * 10;
        if (extra[x.st.id] != null) nota = nota * 0.7 + extra[x.st.id] * 10 * 0.3;
        let txt = '';
        if (!cierre) {
          const next = SRS.calificar(a.memSrs(x.st), SRS.notaAq(nota));
          if (next.hoyOk) txt = 'Lo estudiaste hoy: acertarlo hoy no cuenta como repaso. Vuelve a contar mañana.';
          else {
            P.srs[x.st.id] = next;
            const d = SRS.faltan(next);
            txt = next.n === 0 ? `Hay que reforzarlo: vuelve a tocar en ${plural(Math.max(1, d), 'día')}.` : `Muy bien: vuelve a tocar en ${plural(d, 'día')}.`;
          }
        }
        filas.push({ x, nota, txt });
      });
      if (!cierre) UTN.logDay('rev', filas.length);
      UTN.save();
      A().topbar();
      const prom10 = prom(filas.map((f) => f.nota));
      sum.hidden = false;
      sum.innerHTML = `<div class="grade ${UTN.notaCls(prom10)}"><span>${UTN.fmt(prom10, 1)}</span><small>/ 10</small></div><div><h2>${cierre ? '¡Buen cierre!' : prom10 >= 8 ? 'Muy bien' : prom10 >= 6 ? 'Bien' : prom10 >= 4 ? 'A medias: hay que reforzar algunos' : 'Hay que reforzar algunos'}</h2>
        <ul class="plist">${filas.map((f) => `<li class="pitem"><div class="pmain"><b>${esc(f.x.st.title)}</b><small>${esc(f.x.s.short)} · ${UTN.fmt(f.nota, 1)}/10 ${f.txt ? '· ' + esc(f.txt) : ''}</small></div></li>`).join('')}</ul>
        <p><button type="button" class="btn" data-hoy>Volver a Hoy</button></p></div>`;
      sum.querySelector('[data-hoy]').onclick = () => go({ name: 'hoy' }, false);
      window.scrollTo({ top: 0 });
    }
  };

  /* ============ diagnóstico de un tema: "ya lo sé, probame" ============ */
  V.diag = (v) => {
    const a = A(),
      el = host();
    const x = a.STG[v.stage];
    if (!x) return go({ name: 'home' }, false);
    const { s, st } = x;
    const items = L.elegirDiag(st, Math.min(4, st.exercises.length)).map((ex) => ({ ex, s, st }));
    const res = [];
    el.innerHTML = `${crumbs(s.short)}<header class="stghead"><p class="eyebrow">Diagnóstico · ${esc(s.short)}</p><h1>${esc(st.title)}</h1>
      <p class="lead">${items.length} ejercicios <b>sin pistas</b> y marcando qué tan seguro estás. Si lo resolvés bien, el tema se da por sabido (y se repasa en una semana para confirmarlo). Si no, te muestro qué parte te falta: así no perdés tiempo en lo que ya sabés ni te saltás lo que no.</p></header>
      <div class="rep-intro"><button type="button" class="btn big" data-start>Probarme</button></div><div id="player"></div><div class="rep-sum" hidden></div>`;
    bindBack(() => go({ name: 'subject', subj: s.id }, false));
    const player = el.querySelector('#player'),
      sum = el.querySelector('.rep-sum');
    el.querySelector('[data-start]').onclick = (e) => {
      e.currentTarget.parentElement.hidden = true;
      correr(player, items, {
        needConf: true,
        noHints: true,
        guessPenalty: true,
        onGrade: (it, sc, info) => res.push({ it, sc, info }),
        onDone: () => {
          player.innerHTML = '';
          const m = prom(res.map((r) => r.sc));
          const pasa = m >= 0.85;
          sum.hidden = false;
          if (pasa) {
            L.aplicarSkip(st, 'diag', m * 10);
            const sig = s.stages.findIndex((t) => !a.memCovered(t));
            sum.innerHTML = `<div class="grade pass"><span>${UTN.fmt(m * 10, 1)}</span><small>/ 10</small></div><div><h2>Ya lo sabías ✓</h2><p>Quedó como <b>firme</b> y lo vas a repasar en 7 días para confirmarlo.${res.some((r) => r.info && r.info.conf === 'a') ? ' (Acertar por intuición cuenta menos.)' : ''}</p>
              <p>${sig >= 0 ? `<button type="button" class="btn" data-next>Siguiente tema: ${esc(s.stages[sig].title)}</button> ` : ''}<button type="button" class="btn ghost" data-vol>Volver a la materia</button></p></div>`;
            const nb = sum.querySelector('[data-next]');
            if (nb) nb.onclick = () => go({ name: 'stage', subj: s.id, stage: sig, idx: a.firstPending(s.stages[sig]) }, false);
          } else {
            const fall = res.filter((r) => r.sc < 0.85);
            const idx = Math.max(0, st.exercises.indexOf(fall[0].it.ex));
            sum.innerHTML = `<div class="grade ${UTN.notaCls(m * 10)}"><span>${UTN.fmt(m * 10, 1)}</span><small>/ 10</small></div><div><h2>${m >= 0.6 ? 'Bien, pero todavía no lo doy por sabido' : m >= 0.4 ? 'A medias: acá hay para aprender' : 'Todavía no: acá hay para aprender'}</h2>
              <p>Esto es lo que se te escapó (quedó anotado en el cuaderno de errores):</p><ul class="plist">${fall.map((r) => `<li class="pitem"><div class="pmain"><b>${esc(plano(r.it.ex.q, 110))}</b><small>${r.info && r.info.conf === 's' ? '⚠ estabas seguro y fallaste: lo más valioso para aprender' : r.info && r.info.conf === 'a' ? 'fuiste por intuición' : 'dudabas'}</small></div></li>`).join('')}</ul>
              <p><button type="button" class="btn" data-est>Estudiar la etapa</button> <button type="button" class="btn ghost" data-vol>Volver</button></p></div>`;
            sum.querySelector('[data-est]').onclick = () => go({ name: 'stage', subj: s.id, stage: x.i, idx }, false);
          }
          sum.querySelector('[data-vol]').onclick = () => go({ name: 'subject', subj: s.id }, false);
          A().topbar();
          window.scrollTo({ top: 0 });
        }
      });
    };
  };

  /* ============ nivelación de una materia: "no sé cuánto sé de esto" ============ */
  V.nivel = (v) => {
    const a = A(),
      el = host();
    const s = a.subj(v.subj);
    if (!s) return go({ name: 'home' }, false);
    const cand = s.stages.map((st, i) => ({ st, i })).filter((x) => !a.memCovered(x.st)).slice(0, 12);
    el.innerHTML = `${crumbs(s.short)}<header class="stghead"><p class="eyebrow">Nivelación · ${esc(s.short)}</p><h1>¿Cuánto sé de esto?</h1>
      <p class="lead">Te hago 2 ejercicios de cada tema, en orden, sin pistas y con tu confianza marcada. Paro cuando fallás dos temas seguidos: ahí está tu punto de partida. Al final elegís cuáles dar por sabidos (se repasan en 3 días para confirmar). Puede que haya algo adentro de un tema que sepas que no viste: por eso no se da nada por sabido sin que lo confirmes vos.</p></header>
      ${cand.length ? '<div class="rep-intro"><button type="button" class="btn big" data-start>Empezar nivelación</button></div>' : '<div class="empty"><p><b>No quedan temas por nivelar.</b></p></div>'}
      <div class="nv-prog" hidden></div><div id="player"></div><div class="rep-sum" hidden></div>`;
    bindBack(() => go({ name: 'subject', subj: s.id }, false));
    const start = el.querySelector('[data-start]');
    if (!start) return;
    const player = el.querySelector('#player'),
      prog = el.querySelector('.nv-prog'),
      sum = el.querySelector('.rep-sum');
    const out = [];
    let k = 0,
      malos = 0;
    start.onclick = (e) => {
      e.currentTarget.parentElement.hidden = true;
      prog.hidden = false;
      next();
    };
    function next() {
      if (k >= cand.length || malos >= 2) return resumen();
      const x = cand[k];
      const items = L.elegirDiag(x.st, Math.min(2, x.st.exercises.length)).map((ex) => ({ ex, s, st: x.st }));
      const sc = [];
      prog.innerHTML = `<p class="note">Tema ${k + 1} de ${cand.length}: <b>${esc(x.st.title)}</b> · <button type="button" class="btn sm ghost" data-stop>Terminar acá</button></p>`;
      prog.querySelector('[data-stop]').onclick = () => {
        player.innerHTML = '';
        resumen();
      };
      correr(player, items, {
        needConf: true,
        noHints: true,
        guessPenalty: true,
        onGrade: (it, c) => sc.push(c),
        onDone: () => {
          const m = prom(sc);
          out.push({ x, m });
          malos = m < 0.5 ? malos + 1 : 0;
          k++;
          next();
        }
      });
    }
    function resumen() {
      player.innerHTML = '';
      prog.hidden = true;
      sum.hidden = false;
      const sab = out.filter((o) => o.m >= 0.9).length;
      sum.innerHTML = `<div><h2>Resultado</h2><p>${out.length ? `Probaste ${out.length} temas: ${sab} te salieron bien.` : 'No probaste ningún tema.'} Tildá los que querés dar por sabidos (ya vienen marcados los que sacaste bien):</p>
        <ul class="plist">${out.map((o, i) => `<li class="pitem"><label class="nv-l"><input type="checkbox" data-i="${i}" ${o.m >= 0.9 ? 'checked' : ''}> <span><b>${esc(o.x.st.title)}</b><small> · ${Math.round(o.m * 100)}% ${o.m >= 0.9 ? '· parece que lo sabés' : o.m >= 0.5 ? '· a medias: conviene estudiarlo' : '· no lo sabías'}</small></span></label></li>`).join('')}</ul>
        <p><button type="button" class="btn" data-ap>Dar por sabidos los tildados</button> <button type="button" class="btn ghost" data-vol>Volver a la materia</button></p></div>`;
      sum.querySelector('[data-ap]').onclick = () => {
        sum.querySelectorAll('[data-i]:checked').forEach((c) => L.aplicarSkip(out[+c.dataset.i].x.st, 'nivel', out[+c.dataset.i].m * 10));
        A().topbar();
        go({ name: 'subject', subj: s.id }, false);
      };
      sum.querySelector('[data-vol]').onclick = () => go({ name: 'subject', subj: s.id }, false);
    }
  };

  /* ============ extras dentro de cada etapa: estado, dificultad, notas, práctica real ============ */
  L.stageBarHTML = (s, st) => {
    const a = A(),
      e = L.estado(st),
      sk = P.skip[st.id],
      cub = a.memCovered(st),
      ov = UTN.cfg().dif[st.id] || 0;
    return `<section class="stagex"><div class="sx-chips">${L.chipsHTML(st)}</div>
      ${e.nota ? `<p class="note">${esc(e.nota)}</p>` : ''}
      <div class="sx-acts">${!cub && !sk ? '<button type="button" class="btn sm" data-sx="diag" title="4 ejercicios sin pistas: si los resolvés bien, el tema se da por sabido">⏭ Ya lo sé: probarme</button>' : ''}${sk ? `<span class="pill ok">Ya lo sabías (${sk.via === 'diag' ? 'diagnóstico' : 'nivelación'})</span> <button type="button" class="btn sm ghost" data-sx="unskip">En realidad no lo sabía</button>` : ''}
      <label class="sx-dif">Para mí es <select data-sx="dif"><option value="0"${!ov ? ' selected' : ''}>automática</option><option value="1"${ov === 1 ? ' selected' : ''}>fácil</option><option value="2"${ov === 2 ? ' selected' : ''}>media</option><option value="3"${ov === 3 ? ' selected' : ''}>difícil</option></select></label></div></section>`;
  };
  L.stageFootHTML = (s, st) => {
    const notas = P.notes[st.id] || '',
      reales = P.real[st.id] || [];
    const real = L.esSkill(s.id)
      ? `<details class="realbox"${reales.length ? '' : ' open'}><summary>🛠 Práctica real ${reales.length ? `<span class="pill ok">${reales.length} registrada${reales.length === 1 ? '' : 's'}</span>` : '<span class="pill bad">falta</span>'}</summary>
        <p class="note">Esto es una habilidad: se aprende haciéndola. Sin al menos una práctica real registrada no cuento el tema como dominado.</p>
        <div class="rb-task note"></div>
        <p>${UTN.ai.available() ? '<button type="button" class="btn sm ghost" data-sx="tarea">🤖 Pedime una tarea concreta</button>' : ''}</p>
        <textarea rows="4" class="essay-in" data-sx="realtxt" placeholder="Qué hiciste, cuánto tardaste, qué salió mal, qué cambiarías…"></textarea>
        <p><button type="button" class="btn sm" data-sx="real">Registrar práctica</button></p><div class="rb-out"></div>
        ${reales.length ? '<ul class="rb-list">' + reales.slice(-4).reverse().map((r) => `<li><small>${new Date(r.when).toLocaleDateString('es-AR')}</small> ${esc(plano(r.txt, 160))}${r.fb ? `<br><small>🤖 ${esc(r.fb.mejorar || r.fb.bien || '')}</small>` : ''}</li>`).join('') + '</ul>' : ''}</details>`
      : '';
    return `${real}<details class="notesbox"${notas ? ' open' : ''}><summary>📝 Mis notas de este tema</summary><textarea rows="4" class="essay-in" data-sx="notas" placeholder="Tu resumen, un truco, una duda para preguntarle a Claude…">${esc(notas)}</textarea></details>`;
  };
  L.bindStage = (root, s, st, rerender) => {
    let tarea = '';
    root.querySelectorAll('[data-sx]').forEach((n) => {
      const k = n.dataset.sx;
      if (k === 'diag') n.onclick = () => go({ name: 'diag', subj: s.id, stage: st.id });
      if (k === 'unskip')
        n.onclick = () => {
          L.quitarSkip(st);
          A().topbar();
          rerender();
        };
      if (k === 'dif')
        n.onchange = () => {
          const d = Object.assign({}, UTN.cfg().dif);
          if (+n.value) d[st.id] = +n.value;
          else delete d[st.id];
          UTN.setCfg('dif', d);
          rerender();
        };
      if (k === 'notas')
        n.oninput = () => {
          if (n.value.trim()) P.notes[st.id] = n.value;
          else delete P.notes[st.id];
          UTN.save();
        };
      if (k === 'tarea')
        n.onclick = async () => {
          n.disabled = true;
          const box = root.querySelector('.rb-task');
          box.textContent = '🤖 Pensando una tarea…';
          try {
            const r = await UTN.ai.tarea(st, s.name);
            tarea = r.tarea || '';
            box.innerHTML = `<b>Tarea:</b> ${esc(r.tarea || '')}<br><b>Listo cuando:</b> ${esc(r.listo || '')} <small>(${esc(String(r.tiempo || ''))} min)</small>`;
          } catch (e) {
            box.textContent = e.message;
          }
          n.disabled = false;
        };
      if (k === 'real')
        n.onclick = async () => {
          const ta = root.querySelector('[data-sx=realtxt]'),
            out = root.querySelector('.rb-out');
          if (ta.value.trim().length < 15) return (out.innerHTML = '<p class="err">Contá un poco más qué hiciste y cómo te fue.</p>');
          n.disabled = true;
          let fb = null;
          if (UTN.ai.available()) {
            out.textContent = '🤖 Leyendo…';
            try {
              fb = await UTN.ai.feedbackReal(st, tarea, ta.value);
            } catch (e) {}
          }
          L.addReal(st.id, tarea, ta.value.trim(), fb);
          A().topbar();
          if (fb) {
            out.innerHTML = `<div class="ai-res"><p><b>Bien:</b> ${esc(fb.bien || '')}</p><p><b>Para mejorar:</b> ${esc(fb.mejorar || '')}</p><p><b>Siguiente desafío:</b> ${esc(fb.siguiente || '')}</p></div>`;
            setTimeout(rerender, 3500);
          } else rerender();
        };
    });
  };

  /* ============ HOY: el plan según tiempo y ánimo ============ */
  const ICO = { repaso: '🔁', nuevo: '🌱', cierre: '🏁', real: '🛠', integrador: '🏗' };
  V.hoy = () => {
    const a = A(),
      el = host(),
      cfg = UTN.cfg();
    const plan = L.plan(cfg.hoyMin, cfg.hoyAnimo);
    const r = L.racha(),
      carga = L.carga(7);
    const fecha = new Date().toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'long' });
    const tiempos = [10, 25, 45, 90];
    const maxC = Math.max(1, ...carga);
    const lblDia = (i) => (i === 0 ? 'hoy' : i === 1 ? 'mañana' : '+' + i);
    let html = `<header class="shead"><p class="eyebrow">${esc(fecha)}</p><h1>Hoy</h1>
      <p class="lead">Decime cuánto tiempo tenés y cómo venís: armo el plan. Es una recomendación, no una orden: hacé lo que tengas ganas.</p></header>
      <section class="hoybar"><div class="hb-row"><span class="hb-l">Tiempo</span><div class="chips">${tiempos.map((t) => `<button type="button" class="chip${cfg.hoyMin === t ? ' on' : ''}" data-h="min" data-v="${t}">${t} min</button>`).join('')}</div></div>
      <div class="hb-row"><span class="hb-l">Ánimo</span><div class="chips">${Object.entries(L.ANIMOS).map(([k, m]) => `<button type="button" class="chip${cfg.hoyAnimo === k ? ' on' : ''}" data-h="animo" data-v="${k}" title="${esc(m.d)}">${m.ico} ${m.t}</button>`).join('')}</div></div>
      <p class="note">${esc(L.ANIMOS[cfg.hoyAnimo].d)}</p></section>`;
    html += `<section class="hoystats"><div><b>${r.dias}</b><span>día${r.dias === 1 ? '' : 's'} de racha${r.hoy ? '' : ' (hoy todavía no)'} <small>· se perdona 1 día cada 7</small></span></div><div><b>${plan.due}</b><span>repaso${plan.due === 1 ? '' : 's'} para hoy</span></div><div><b>${plan.nuevosHoy}</b><span>tema${plan.nuevosHoy === 1 ? '' : 's'} nuevo${plan.nuevosHoy === 1 ? '' : 's'} hoy <small>· recomendado ${plan.rec}</small></span></div></section>`;
    html += '<section class="sec"><h2>Tu plan</h2>';
    if (!plan.items.length) html += '<div class="empty"><p><b>No hay nada para recomendarte con estos datos.</b></p><p>Probá con otro tiempo o ánimo, o activá más materias en Ajustes.</p></div>';
    else {
      html += '<ol class="plan">';
      plan.items.forEach((it, n) => {
        let titulo = '',
          sub = '',
          acc = '';
        if (it.kind === 'repaso') {
          titulo = 'Repaso mezclado';
          sub = it.stages.map((x) => esc(x.st.title)).join(' · ');
          acc = `<button type="button" class="btn" data-h="plan" data-n="${n}">Empezar</button>`;
        } else if (it.kind === 'cierre') {
          titulo = 'Cierre fácil';
          sub = it.stages.map((x) => esc(x.st.title)).join(' · ');
          acc = `<button type="button" class="btn ghost" data-h="plan" data-n="${n}">Hacer</button>`;
        } else if (it.kind === 'real') {
          titulo = 'Práctica real: ' + it.st.title;
          sub = esc(it.s.short);
          acc = `<button type="button" class="btn ghost" data-h="plan" data-n="${n}">Ir al tema</button>`;
        } else if (it.kind === 'integrador') {
          titulo = 'Proyecto integrador';
          sub = 'Combiná varios temas que ya sabés en algo concreto';
          acc = `<button type="button" class="btn ghost" data-h="plan" data-n="${n}">Ver proyecto</button>`;
        } else if (it.elegir) {
          titulo = 'Elegí qué aprender hoy';
          sub = '';
        } else {
          titulo = it.top.st.title;
          sub = esc(it.top.s.short) + ' <span class="pi-chips">' + L.chipsHTML(it.top.st) + '</span>';
          acc = `<button type="button" class="btn" data-h="plan" data-n="${n}">Empezar</button> <button type="button" class="btn sm ghost" data-h="diag" data-st="${esc(it.top.st.id)}">Ya lo sé</button>`;
        }
        html += `<li class="planit k-${it.kind}"><div class="pi-ico">${ICO[it.kind]}</div><div class="pi-b"><h3>${esc(titulo)} <span class="pi-min">~${it.min} min</span></h3>${sub ? `<p class="pi-sub">${sub}</p>` : ''}<p class="pi-why">${esc(it.why)}</p>`;
        if (it.kind === 'nuevo') {
          const lista = it.elegir ? [it.top].concat(it.otros) : it.otros;
          if (lista.length)
            html += `<details class="pi-otros"${it.elegir ? ' open' : ''}><summary>${it.elegir ? 'Opciones' : 'Otras opciones'}</summary><ul>${lista.map((c) => `<li><div><b>${esc(c.st.title)}</b><small> ${esc(c.s.short)}${c.razones.length ? ' · ' + esc(c.razones[0]) : ''}</small><div class="pi-chips">${L.chipsHTML(c.st)}</div></div><button type="button" class="btn sm ghost" data-h="ir" data-s="${esc(c.s.id)}" data-i="${c.i}">Elegir</button></li>`).join('')}</ul></details>`;
        }
        html += `</div><div class="pi-a">${acc}</div></li>`;
      });
      html += '</ol>';
    }
    plan.avisos.forEach((t) => (html += `<p class="aviso">💡 ${esc(t)}</p>`));
    html += '</section>';
    html += `<section class="sec"><h2>Repasos que se vienen</h2><div class="cargabars">${carga.map((n, i) => `<div class="cb"><span class="cb-n">${n}</span><i style="height:${Math.round((n / maxC) * 56) + 3}px" class="${i === 0 ? 'hoy' : ''}"></i><span class="cb-l">${lblDia(i)}</span></div>`).join('')}</div>
      <p class="note">Cada tema nuevo que dominás suma repasos en los días siguientes. Si ves barras muy altas, conviene frenar un poco con lo nuevo (solo una sugerencia).</p></section>`;
    const fx = L.fechas().filter((f) => f.dias <= 60);
    if (fx.length)
      html += `<section class="sec"><h2>Fechas que se acercan</h2><ul class="plist">${fx
        .map((f) => {
          const s = a.subj(f.subj),
            n = s ? L.sinDominar(s) : 0;
          return `<li class="pitem"><div class="pmain"><b>${esc(f.label || 'Fecha')}</b><small>${s ? esc(s.short) + ' · ' : ''}${f.dias <= 0 ? 'es hoy' : 'en ' + plural(f.dias, 'día')}${s && f.dias > 0 ? ` · ${plural(n, 'tema')} sin dominar → unos ${Math.max(1, Math.ceil(n / f.dias))} por día` : ''}</small></div></li>`;
        })
        .join('')}</ul></section>`;
    const pend = P.cur.filter((c) => !c.done);
    html += `<section class="sec"><h2>🧭 Bandeja de curiosidad</h2><p class="note">Anotá lo que te da curiosidad apenas se te ocurre. Cuando quieras convertirlo en un tema de la app, copiás el pedido ya armado y se lo pasás a Claude.</p>
      <form class="curform" data-h="curform"><input type="text" placeholder="¿Cómo funciona…? ¿Por qué…?" maxlength="200"><button type="submit" class="btn sm">Anotar</button></form>
      ${pend.length ? `<ul class="plist">${pend.map((c) => `<li class="pitem"><div class="pmain"><b>${esc(c.txt)}</b><small>${new Date(c.when).toLocaleDateString('es-AR')}</small></div><div class="pacts"><button type="button" class="btn sm ghost" data-h="curcopy" data-id="${c.id}">📋 Copiar pedido para Claude</button><button type="button" class="btn sm ghost" data-h="curdone" data-id="${c.id}">✓ Listo</button><button type="button" class="btn sm ghost" data-h="curdel" data-id="${c.id}">🗑</button></div></li>`).join('')}</ul>` : '<p class="note">Vacía por ahora.</p>'}</section>`;
    el.innerHTML = html;
    el.onclick = (e) => {
      const b = e.target.closest('[data-h]');
      if (!b || !el.contains(b)) return;
      const h = b.dataset.h;
      if (h === 'min') {
        UTN.setCfg('hoyMin', +b.dataset.v);
        return V.hoy();
      }
      if (h === 'animo') {
        UTN.setCfg('hoyAnimo', b.dataset.v);
        return V.hoy();
      }
      if (h === 'plan') {
        const it = plan.items[+b.dataset.n];
        if (it.kind === 'repaso' || it.kind === 'cierre') return go({ name: 'mix', kind: it.kind, ids: it.ids });
        if (it.kind === 'real') return go({ name: 'stage', subj: it.s.id, stage: it.i, idx: 0 });
        if (it.kind === 'integrador') return go({ name: 'integrador' });
        return go({ name: 'stage', subj: it.top.s.id, stage: it.top.i, idx: a.firstPending(it.top.st) });
      }
      if (h === 'ir') {
        const s = a.subj(b.dataset.s);
        return go({ name: 'stage', subj: s.id, stage: +b.dataset.i, idx: a.firstPending(s.stages[+b.dataset.i]) });
      }
      if (h === 'diag') return go({ name: 'diag', stage: b.dataset.st });
      const c = P.cur.find((x) => x.id === b.dataset.id);
      if (h === 'curcopy' && c)
        L.copiar(L.promptCrear(c.txt)).then((ok) => {
          b.textContent = ok ? '✓ Copiado: pegalo en Claude' : 'No pude copiar';
        });
      if (h === 'curdone' && c) {
        c.done = true;
        UTN.save();
        V.hoy();
      }
      if (h === 'curdel') {
        P.cur = P.cur.filter((x) => x.id !== b.dataset.id);
        UTN.save();
        V.hoy();
      }
    };
    const cf = el.querySelector('[data-h=curform]');
    cf.onsubmit = (e) => {
      e.preventDefault();
      L.addCur(cf.querySelector('input').value);
      V.hoy();
    };
  };

  /* ============ proyecto integrador ============ */
  V.integrador = () => {
    const el = host();
    const temas = UTN.shuffle(L.integradorTemas());
    const elegidos = [];
    const vistas = {};
    temas.forEach((x) => {
      if (elegidos.length < 3 && !vistas[x.s.id]) {
        vistas[x.s.id] = 1;
        elegidos.push(x);
      }
    });
    temas.forEach((x) => {
      if (elegidos.length < 3 && elegidos.indexOf(x) < 0) elegidos.push(x);
    });
    el.innerHTML = `${crumbs('Hoy')}<header class="shead"><p class="eyebrow">Proyecto integrador</p><h1>Combinar para entender</h1><p class="lead">Los ejercicios sueltos entrenan una herramienta a la vez. Un proyecto te obliga a decidir <i>cuál</i> usar y cómo se juntan. Hoy usá estos temas que ya tenés firmes:</p></header>
      <ul class="plist">${elegidos.map((x) => `<li class="pitem"><div class="pmain"><b>${esc(x.st.title)}</b><small>${esc(x.s.short)}</small></div></li>`).join('') || '<li class="note">Todavía no tenés temas firmes de computación.</li>'}</ul>
      <p><button type="button" class="btn big" data-gen ${elegidos.length ? '' : 'disabled'}>${UTN.ai.available() ? '🤖 Armame un proyecto' : 'Armame un proyecto'}</button></p><div class="int-out"></div>`;
    bindBack(() => go({ name: 'hoy' }, false));
    const out = el.querySelector('.int-out');
    const mostrar = (p) => {
      out.innerHTML = `<section class="feyn"><h3>${esc(p.titulo)}</h3><p>${esc(p.descripcion)}</p><ol>${(p.pasos || []).map((t) => `<li>${esc(t)}</li>`).join('')}</ol><p><b>Está terminado cuando:</b> ${esc(p.listo || '')}</p>
        <textarea rows="4" class="essay-in" placeholder="Cuando lo hagas, contá cómo te fue y qué te trabó…"></textarea><p><button type="button" class="btn" data-reg>Registrar proyecto</button></p></section>`;
      out.querySelector('[data-reg]').onclick = () => {
        const t = out.querySelector('textarea').value.trim();
        if (t.length < 15) return;
        (P.real._integrador = P.real._integrador || []).push({ when: Date.now(), tarea: p.titulo, txt: t });
        UTN.logDay('rev');
        UTN.save();
        go({ name: 'hoy' }, false);
      };
    };
    el.querySelector('[data-gen]').onclick = async (ev) => {
      ev.target.disabled = true;
      const nombres = elegidos.map((x) => x.st.title);
      if (UTN.ai.available()) {
        out.innerHTML = '<p class="ai-wait">🤖 Pensando un proyecto…</p>';
        try {
          return mostrar(await UTN.ai.integrador(nombres));
        } catch (e) {}
      }
      mostrar({
        titulo: 'Mini-proyecto con ' + nombres.slice(0, 2).join(' + '),
        descripcion: 'Construí algo chico que use, a la vez: ' + nombres.join('; ') + '.',
        pasos: ['Definí en una frase qué problema real resuelve (sé concreto).', 'Dibujá en papel las piezas y cómo se conectan.', 'Implementá la versión más simple que funcione.', 'Probalo con datos reales y anotá qué falló.', 'Agregá una mejora y explicá tus decisiones en voz alta.'],
        listo: 'funciona de punta a punta con datos reales y podés explicar por qué cada pieza está ahí.'
      });
    };
  };

  /* ============ MAPA de materias ============ */
  V.mapa = (v) => {
    const a = A(),
      el = host();
    const subs = a.subjects();
    const prerq = (sid) => L.prereq(sid).filter((p) => subs.some((s) => s.id === p));
    const dep = {};
    const depth = (sid, vis) => {
      if (dep[sid] != null) return dep[sid];
      if (vis.indexOf(sid) >= 0) return 0;
      const d = prerq(sid).reduce((m, p) => Math.max(m, depth(p, vis.concat(sid)) + 1), 0);
      return (dep[sid] = d);
    };
    subs.forEach((s) => depth(s.id, []));
    const cols = [];
    subs.forEach((s) => (cols[dep[s.id]] = cols[dep[s.id]] || []).push(s));
    const W = 176,
      Hh = 56,
      GX = 64,
      GY = 14;
    const pos = {};
    cols.forEach((c, ci) => c.forEach((s, ri) => (pos[s.id] = { x: 8 + ci * (W + GX), y: 8 + ri * (Hh + GY) })));
    const width = 16 + cols.length * (W + GX) - GX,
      height = 16 + Math.max(...cols.map((c) => c.length)) * (Hh + GY) - GY;
    const info = (s) => {
      const n = s.stages.length,
        dom = s.stages.filter((st) => L.estado(st).k === 'dominado').length,
        cub = L.cubiertas(s);
      const venc = a.memDue().some((x) => x.s.id === s.id);
      let k = cub === 0 ? 'nuevo' : dom / n >= 0.6 ? 'dom' : cub / n >= 0.6 ? 'firm' : 'curso';
      if (L.pausada(s.id)) k += ' pausa';
      return { n, dom, cub, venc, k };
    };
    let svg = `<svg viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" class="mapa-svg" role="img" aria-label="Mapa de materias y sus requisitos"><defs><marker id="arr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L8 4 L0 8 z" class="m-arr"/></marker></defs>`;
    subs.forEach((s) =>
      prerq(s.id).forEach((p) => {
        const a1 = pos[p],
          b1 = pos[s.id];
        if (!a1 || !b1) return;
        const x1 = a1.x + W,
          y1 = a1.y + Hh / 2,
          x2 = b1.x,
          y2 = b1.y + Hh / 2,
          mx = (x1 + x2) / 2;
        svg += `<path class="m-edge" d="M${x1} ${y1} C${mx} ${y1} ${mx} ${y2} ${x2 - 2} ${y2}" marker-end="url(#arr)"/>`;
      })
    );
    subs.forEach((s) => {
      const i = info(s),
        p = pos[s.id];
      svg += `<g class="m-node ${i.k}${v.sel === s.id ? ' sel' : ''}${i.venc ? ' venc' : ''}" data-m="${esc(s.id)}" tabindex="0" role="button" aria-label="${esc(s.short)}"><rect x="${p.x}" y="${p.y}" width="${W}" height="${Hh}" rx="10"/><text x="${p.x + 10}" y="${p.y + 22}" class="m-t">${esc(s.short.length > 24 ? s.short.slice(0, 23) + '…' : s.short)}</text><text x="${p.x + 10}" y="${p.y + 40}" class="m-s">${i.cub}/${i.n} vistas · ${i.dom} dominadas${i.venc ? ' · 🔁' : ''}${L.pausada(s.id) ? ' · ⏸' : ''}</text></g>`;
    });
    svg += '</svg>';
    const sel = v.sel && a.subj(v.sel);
    let panel = '<p class="note">Tocá una materia para ver su detalle y editar sus requisitos.</p>';
    if (sel) {
      const res = sel.stages.map((st) => L.estado(st).k);
      const c = (k) => res.filter((x) => x === k).length;
      const pre = L.prereq(sel.id);
      const falta = L.prereqFalta(sel.id);
      panel = `<div class="m-panel"><h3>${esc(sel.name)}</h3>
        <p class="note">${['dominado', 'firme', 'visto', 'curso', 'nuevo', 'olvidado'].map((k) => `${c(k)} ${L.ESTADOS[k].toLowerCase()}`).join(' · ')}</p>
        ${falta.length ? `<p class="aviso">Conviene avanzar antes en: ${falta.map((f) => esc(f.short)).join(', ')} (recomendación, no es obligatorio).</p>` : pre.length ? '<p class="note">✓ Ya tenés base en sus requisitos.</p>' : ''}
        <p><button type="button" class="btn sm" data-m2="abrir">Abrir materia</button> <button type="button" class="btn sm ghost" data-m2="pausa">${L.pausada(sel.id) ? '▶ Reactivar' : '⏸ Pausar'}</button> <span class="stars-in">Interés: ${[1, 2, 3].map((n) => `<button type="button" class="star${L.interes(sel.id) >= n ? ' on' : ''}" data-m2="int" data-v="${n}" aria-label="Interés ${n}">★</button>`).join('')}</span></p>
        <details class="notesbox"><summary>Editar requisitos (qué conviene saber antes)</summary><div class="m-pre">${subs.filter((x) => x.id !== sel.id).map((x) => `<label><input type="checkbox" data-m2="pre" data-v="${esc(x.id)}" ${pre.indexOf(x.id) >= 0 ? 'checked' : ''}> ${esc(x.short)}</label>`).join('')}</div></details></div>`;
    }
    el.innerHTML = `${crumbs('Inicio')}<header class="shead"><p class="eyebrow">Mapa</p><h1>Qué conviene saber antes de qué</h1><p class="lead">Las flechas van de lo que conviene tener antes a lo que viene después. Es una guía para recomendar (nunca bloquea nada) y podés editarla. El color muestra qué tan firme está cada materia.</p></header>
      <div class="m-leg"><span class="lg nuevo">sin empezar</span><span class="lg curso">en curso</span><span class="lg firm">firme</span><span class="lg dom">dominada</span><span class="lg venc">🔁 repasos vencidos</span></div>
      <div class="hscroll m-wrap">${svg}</div>${panel}`;
    bindBack(() => go({ name: 'home' }, false));
    const pick = (n) => go({ name: 'mapa', sel: n.dataset.m, keep: true }, false);
    el.querySelectorAll('.m-node').forEach((n) => {
      n.onclick = () => pick(n);
      n.onkeydown = (e) => (e.key === 'Enter' || e.key === ' ') && pick(n);
    });
    el.querySelectorAll('[data-m2]').forEach((n) => {
      const k = n.dataset.m2;
      const again = () => go({ name: 'mapa', sel: v.sel, keep: true }, false);
      if (k === 'abrir') n.onclick = () => go({ name: 'subject', subj: v.sel });
      if (k === 'pausa')
        n.onclick = () => {
          const p = Object.assign({}, UTN.cfg().pausadas);
          if (p[v.sel]) delete p[v.sel];
          else p[v.sel] = true;
          UTN.setCfg('pausadas', p);
          A().topbar();
          again();
        };
      if (k === 'int')
        n.onclick = () => {
          UTN.setCfg('interes', Object.assign({}, UTN.cfg().interes, { [v.sel]: +n.dataset.v }));
          again();
        };
      if (k === 'pre')
        n.onchange = () => {
          const cur = L.prereq(v.sel).slice();
          const i = cur.indexOf(n.dataset.v);
          if (n.checked && i < 0) cur.push(n.dataset.v);
          if (!n.checked && i >= 0) cur.splice(i, 1);
          UTN.setCfg('prereq', Object.assign({}, UTN.cfg().prereq, { [v.sel]: cur }));
          again();
        };
    });
  };

  /* ============ MI PROGRESO ============ */
  V.progreso = () => {
    const a = A(),
      el = host();
    const R = L.resumen(),
      C = L.calibracion(),
      r = L.racha();
    const orden = ['dominado', 'firme', 'visto', 'curso', 'olvidado', 'nuevo'];
    const stack = (c, n) => orden.map((k) => (c[k] ? `<i class="sg ${k}" style="width:${(c[k] / n) * 100}%" title="${c[k]} ${L.ESTADOS[k].toLowerCase()}"></i>` : '')).join('');
    const dias14 = [];
    for (let i = 13; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      dias14.push({ k: UTN.hoy(d), x: L.dia(UTN.hoy(d)), lbl: d.getDate() });
    }
    const mx = Math.max(1, ...dias14.map((d) => d.x.ex));
    const interp = (k, c) => {
      if (!c.n) return 'Todavía sin datos.';
      if (k === 's') return c.pct >= 90 ? 'Bien calibrado: cuando estás seguro, acertás.' : c.pct >= 75 ? 'Casi: a veces la seguridad te engaña.' : 'Ojo: estar seguro no te garantiza acertar. Es la ilusión de saber.';
      if (k === 'a') return c.pct >= 50 ? 'Sabés más de lo que creés: confiá un poco más.' : 'Cuando vas por intuición, casi siempre fallás: correcto.';
      return 'Zona intermedia: lo normal es acertar la mayoría.';
    };
    const deb = L.debiles(12);
    const flags = Object.entries(P.flags).map(([id, f]) => Object.assign({ id }, f));
    const notas = P.notas || [];
    const prom = (l) => UTN.fmt((l.reduce((s, x) => s + x.n, 0) / l.length) * 10, 1);
    const nombre = (id) => (UTN.subjects.find((s) => s.id === id) || { short: id }).short;
    const mes = notas.filter((x) => x.when > Date.now() - 30 * 864e5);
    const porMat = {};
    notas.forEach((x) => (porMat[x.subj] = porMat[x.subj] || []).push(x));
    const secNotas = `<section class="sec"><h2>Tus notas</h2>${notas.length ? `<p class="note">${notas.length} intento${notas.length === 1 ? '' : 's'} · promedio <b>${prom(notas)}</b> / 10 · aprobados (8 o más): <b>${Math.round((notas.filter((x) => UTN.aprobado(x.n)).length / notas.length) * 100)}%</b>${mes.length ? ` · últimos 30 días: <b>${prom(mes)}</b>` : ''}</p>
      <ul class="plist">${Object.entries(porMat).sort((a, b) => b[1].length - a[1].length).map(([id, l]) => `<li class="pitem"><div class="pmain"><b>${esc(nombre(id))}</b><small>${l.length} intento${l.length === 1 ? '' : 's'} · promedio ${prom(l)}</small></div></li>`).join('')}</ul>
      <details><summary>Últimas ${Math.min(30, notas.length)} notas</summary><ul class="plist">${notas.slice(-30).reverse().map((x) => `<li class="pitem"><div class="pmain"><b>${UTN.fmt(x.n * 10, 1)} · ${esc(nombre(x.subj))}</b><small>${new Date(x.when).toLocaleDateString('es-AR')} · ${esc(x.d || '')}</small></div></li>`).join('')}</ul></details>` : '<p class="note">Desde ahora se guarda la nota de cada ejercicio que corrijas.</p>'}</section>`;
    el.innerHTML = `${crumbs('Inicio')}<header class="shead"><p class="eyebrow">Mi progreso</p><h1>Lo que de verdad sabés</h1><p class="lead">Resolver un ejercicio una vez no es saberlo. Acá contamos temas <b>dominados</b>: los que recordaste después de semanas.</p></header>
      <section class="statgrid">${orden.map((k) => `<div class="stat ${k}"><b>${R.cnt[k]}</b><span>${L.ESTADOS_PL[k]}</span></div>`).join('')}</section>
      <div class="stackbar big">${stack(R.cnt, R.total)}</div>
      <p class="note">${R.total} temas en total · retención media de lo que estudiaste: <b>${R.ret == null ? '—' : Math.round(R.ret * 100) + '%'}</b> · racha: <b>${r.dias}</b> día${r.dias === 1 ? '' : 's'} · ${Object.values(P.ex).filter((x) => x.s === 'ok').length} ejercicios resueltos alguna vez</p>
      ${secNotas}
      <section class="sec"><h2>Calibración: ¿tu confianza coincide con tus aciertos?</h2>
      <div class="calib">${[['s', '✅ Seguro'], ['d', '🤔 Dudo'], ['a', '💭 Intuición']].map(([k, t]) => `<div><b>${t}</b><div class="meter"><i style="width:${C[k].pct || 0}%"></i></div><span>${C[k].n ? C[k].pct + '% de acierto (' + C[k].n + ')' : 'sin datos'}</span><small>${esc(interp(k, C[k]))}</small></div>`).join('')}</div></section>
      <section class="sec"><h2>Actividad (últimos 14 días)</h2><div class="cargabars thin">${dias14.map((d) => `<div class="cb"><span class="cb-n">${d.x.ex || ''}</span><i style="height:${Math.round((d.x.ex / mx) * 56) + 2}px" class="${d.x.ex || d.x.rev ? 'on' : ''}"></i><span class="cb-l">${d.lbl}</span></div>`).join('')}</div></section>
      <section class="sec"><h2>Por materia</h2><ul class="plist">${R.por.map((p) => `<li class="pitem col"><div class="pmain"><b>${esc(p.s.short)}</b><small>${p.c.dominado} dominados · ${p.c.firme} firmes · ${p.c.visto} vistos · ${p.n} en total${L.pausada(p.s.id) ? ' · ⏸ en pausa' : ''}</small></div><div class="stackbar">${stack(p.c, p.n)}</div></li>`).join('')}</ul></section>
      <section class="sec"><h2>Puntos débiles</h2><p class="note">Ejercicios que más fallás, sobre todo si estabas seguro. Vuelven más seguido en los repasos.</p>${deb.length ? `<ul class="plist">${deb.map((d) => `<li class="pitem"><div class="pmain"><b>${esc(plano(d.ex.q, 100))}</b><small>${esc(d.s.short)} · ${esc(d.st.title)} · ${d.fails} fallo${d.fails === 1 ? '' : 's'}${d.hc ? ' · ⚠ con mucha confianza' : ''}</small></div><div class="pacts"><button type="button" class="btn sm ghost" data-p="one" data-id="${esc(d.id)}">Practicar</button></div></li>`).join('')}</ul>` : '<p class="note">Todavía no hay puntos débiles claros. Bien.</p>'}</section>
      <section class="sec"><h2>🚩 Contenido dudoso</h2><p class="note">Marcaste estas cosas como raras o incorrectas. El contenido lo generó una IA y puede tener errores: mejor corregirlo que aprenderlo mal.</p>${flags.length ? `<ul class="plist">${flags.map((f) => `<li class="pitem"><div class="pmain"><b>${esc(plano(f.q, 90))}</b><small>${esc(f.txt || '')}</small></div><div class="pacts"><button type="button" class="btn sm ghost" data-p="fcopy" data-id="${esc(f.id)}">📋 Pedirle a Claude que lo revise</button><button type="button" class="btn sm ghost" data-p="fdel" data-id="${esc(f.id)}">Descartar</button></div></li>`).join('')}</ul>` : '<p class="note">Nada marcado.</p>'}</section>
      <p><button type="button" class="btn ghost" data-p="mapa">🗺 Ver el mapa de materias</button></p>`;
    bindBack(() => go({ name: 'home' }, false));
    el.onclick = (e) => {
      const b = e.target.closest('[data-p]');
      if (!b) return;
      const k = b.dataset.p;
      if (k === 'one') go({ name: 'single', id: b.dataset.id });
      if (k === 'mapa') go({ name: 'mapa' });
      if (k === 'fdel') {
        delete P.flags[b.dataset.id];
        UTN.save();
        V.progreso();
      }
      if (k === 'fcopy') L.copiar(L.promptRevisar(Object.assign({}, P.flags[b.dataset.id], { id: b.dataset.id }))).then((ok) => (b.textContent = ok ? '✓ Copiado: pegalo en Claude' : 'No pude copiar'));
    };
  };

  /* ============ AJUSTES ============ */
  V.ajustes = () => {
    const a = A(),
      el = host(),
      cfg = UTN.cfg();
    const grupos = {};
    a.subjects().forEach((s) => (grupos[s.color] = null));
    const fx = (cfg.fechas || []).slice().sort((p, q) => p.date.localeCompare(q.date));
    el.innerHTML = `${crumbs('Inicio')}<header class="shead"><p class="eyebrow">Ajustes</p><h1>Hacela a tu medida</h1><p class="lead">Es tu app: todo esto cambia cómo te recomienda, nada bloquea.</p></header>
      <section class="sec"><h2>Ritmo</h2><div class="aj-grid">
        <label>Temas nuevos por día (recomendado)<input type="number" min="0" max="12" value="${cfg.nuevosDia}" data-aj="nuevosDia"><small>Solo es un aviso: si lo pasás, la app te lo dice pero te deja seguir.</small></label>
        <label>Retención que querés mantener: <b id="retv">${Math.round(cfg.retObj * 100)}%</b><input type="range" min="80" max="95" step="1" value="${Math.round(cfg.retObj * 100)}" data-aj="retObj"><small>Más alta = repasos más seguidos (más memoria, más trabajo). Más baja = más espaciados.</small></label>
        <label class="chk"><input type="checkbox" data-aj="confObl" ${cfg.confObl ? 'checked' : ''}> Pedir siempre "¿qué tan seguro estás?" antes de verificar<small>En repasos y diagnósticos ya es obligatorio. Acá lo activás también para la práctica libre.</small></label>
      </div></section>
      <section class="sec"><h2>Materias</h2><p class="note">Pausada = no te recomiendo nada de ella (ni nuevo ni repasos); su memoria sigue corriendo. Interés pesa en las recomendaciones.</p>
      <ul class="plist">${a.subjects().map((s) => `<li class="pitem"><div class="pmain"><b>${esc(s.short)}</b><small>${esc(s.name)}</small></div><div class="pacts"><span class="stars-in">${[1, 2, 3].map((n) => `<button type="button" class="star${L.interes(s.id) >= n ? ' on' : ''}" data-aj="int" data-s="${esc(s.id)}" data-v="${n}" aria-label="Interés ${n}">★</button>`).join('')}</span><label class="sw"><input type="checkbox" data-aj="act" data-s="${esc(s.id)}" ${L.pausada(s.id) ? '' : 'checked'}> activa</label></div></li>`).join('')}</ul></section>
      <section class="sec"><h2>Fechas importantes</h2><p class="note">Parciales, entregas, hackatones. La app prioriza la materia a medida que se acerca la fecha.</p>
      <form class="fxform" data-aj="fxadd"><select name="s">${a.subjects().map((s) => `<option value="${esc(s.id)}">${esc(s.short)}</option>`).join('')}</select><input name="label" type="text" placeholder="Parcial 1" maxlength="60"><input name="date" type="date" required><button type="submit" class="btn sm">Agregar</button></form>
      ${fx.length ? `<ul class="plist">${fx.map((f) => `<li class="pitem"><div class="pmain"><b>${esc(f.label || 'Fecha')}</b><small>${esc((a.subj(f.subj) || {}).short || '')} · ${esc(f.date)}</small></div><button type="button" class="btn sm ghost" data-aj="fxdel" data-id="${esc(f.id)}">Quitar</button></li>`).join('')}</ul>` : ''}</section>
      <section class="sec"><h2>Más</h2><p><button type="button" class="btn ghost" data-aj="resetdif">Borrar las dificultades que puse a mano (${Object.keys(cfg.dif).length})</button> <button type="button" class="btn ghost" data-aj="resetpre">Volver a los requisitos originales (materias y árboles de temas)</button></p>
      <p><button type="button" class="btn ghost" data-aj="backup">💾 Backup / importar progreso</button> <button type="button" class="btn ghost" data-aj="ia">🤖 Clave de IA</button></p>
      <p class="note">Para agregar contenido nuevo: anotalo en la bandeja de curiosidad (pantalla Hoy) y copiá el pedido para Claude, o editá los archivos de la carpeta <code>data/</code> (formato en <code>data/FORMATO.md</code>).</p></section>`;
    bindBack(() => go({ name: 'home' }, false));
    el.onchange = el.oninput = (e) => {
      const n = e.target.closest('[data-aj]');
      if (!n) return;
      const k = n.dataset.aj;
      if (k === 'nuevosDia' && e.type === 'change') UTN.setCfg('nuevosDia', Math.max(0, Math.min(12, +n.value || 0)));
      if (k === 'retObj') {
        document.getElementById('retv').textContent = n.value + '%';
        if (e.type === 'change') {
          UTN.setCfg('retObj', +n.value / 100);
          A().topbar();
        }
      }
      if (k === 'confObl' && e.type === 'change') UTN.setCfg('confObl', n.checked);
      if (k === 'act' && e.type === 'change') {
        const p = Object.assign({}, UTN.cfg().pausadas);
        if (n.checked) delete p[n.dataset.s];
        else p[n.dataset.s] = true;
        UTN.setCfg('pausadas', p);
        A().topbar();
      }
    };
    el.onclick = (e) => {
      const n = e.target.closest('[data-aj]');
      if (!n) return;
      const k = n.dataset.aj;
      if (k === 'int') {
        UTN.setCfg('interes', Object.assign({}, UTN.cfg().interes, { [n.dataset.s]: +n.dataset.v }));
        V.ajustes();
      }
      if (k === 'fxdel') {
        UTN.setCfg('fechas', UTN.cfg().fechas.filter((f) => f.id !== n.dataset.id));
        V.ajustes();
      }
      if (k === 'resetdif') {
        UTN.setCfg('dif', {});
        V.ajustes();
      }
      if (k === 'resetpre') {
        UTN.setCfg('prereq', {});
        UTN.setCfg('temaReq', {});
        V.ajustes();
      }
      if (k === 'backup') document.getElementById('goSync').click();
      if (k === 'ia') document.getElementById('goAi').click();
    };
    el.onsubmit = (e) => {
      const f = e.target.closest('[data-aj=fxadd]');
      if (!f) return;
      e.preventDefault();
      const d = new FormData(f);
      if (!d.get('date')) return;
      UTN.setCfg('fechas', (UTN.cfg().fechas || []).concat([{ id: Date.now().toString(36), subj: d.get('s'), label: String(d.get('label') || '').trim() || 'Fecha', date: d.get('date') }]));
      V.ajustes();
    };
  };
})();
