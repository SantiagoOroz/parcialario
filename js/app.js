/* Interfaz: inicio, materias, etapas, reproductor de ejercicios, simulacros y cuaderno de errores */
(function () {
  const UTN = window.UTN,
    esc = UTN.esc,
    V = UTN.viz,
    P = UTN.progress;
  const app = document.getElementById('app');
  const LEVEL = { 1: 'Básico', 2: 'Intermedio', 3: 'Nivel parcial' };
  const TYPE = { mc: 'Opción múltiple', tf: 'Verdadero o falso', fill: 'Completar código', order: 'Ordenar líneas', output: '¿Qué imprime?', bug: 'Encontrá el error', classify: 'Clasificar', match: 'Unir', steps: 'Paso a paso', table: 'Completar tabla', er: 'Caso E-R', sql: 'Consulta SQL', ui: 'Clic en la interfaz', essay: 'A desarrollar', code: 'Programar', define: 'Completar definición', cfsim: 'Simulador de Cloudflare' };

  /* índice de ejercicios */
  const IDX = (UTN._IDX = {});
  // orden general (lo usan los listados planos: ajustes, simulacros…); la pantalla de inicio ordena por áreas (data/areas.js)
  const ORDER = [
    'apr-meta',
    'mat-arit', 'mat-geo', 'mat-calc', 'mat-disc', 'alglin', 'matcomp', 'pye', 'cn-fis',
    'cn-bio', 'cuerpo', 'salud', 'cn-quim', 'cn-geo', 'astronomia',
    'hist-metodo', 'hist-tierra', 'hist-antigua', 'hist-media', 'hist-moderna', 'hist-contemp', 'hist-arg',
    'pensamiento', 'cs-filo', 'psi', 'politica', 'cs-derecho', 'geografia',
    'eco', 'fin', 'contab',
    'cs-lengua', 'ing',
    'p2t', 'p2p', 'algo', 'bd', 'arq', 'redes', 'ciber', 'cf', 'juegos',
    'ia-fund', 'ia-rl', 'ia-vision', 'ia-audio', 'ia-nlp', 'ia-habla', 'datos',
    'tec-elec', 'elec2', 'tec-oficios', 'tec-vis',
    'pra-mente', 'soc', 'pra-voz', 'pra-cuerpo', 'pra-coc', 'pra-arte', 'conduccion',
    'nudos'
  ];
  const rank = (id) => (ORDER.indexOf(id) < 0 ? ORDER.length : ORDER.indexOf(id));
  UTN.subjects.sort((a, b) => rank(a.id) - rank(b.id));
  UTN.subjects.forEach((s) => s.stages.forEach((st) => st.exercises.forEach((ex) => (IDX[ex.id] = { ex, s, st }))));
  const subj = (id) => UTN.subjects.find((s) => s.id === id);
  const stageStats = (st) => {
    const n = st.exercises.length;
    if (P.skip[st.id]) return { n, ok: n, tried: n, clean: 0, stars: 0, skip: true }; // "ya lo sabía": se da por cubierto
    const ok = st.exercises.filter((e) => P.ex[e.id] && P.ex[e.id].s === 'ok').length;
    const tried = st.exercises.filter((e) => P.ex[e.id]).length;
    const clean = st.exercises.filter((e) => P.ex[e.id] && P.ex[e.id].s === 'ok' && P.ex[e.id].tries === 1).length;
    return { n, ok, tried, clean, stars: ok === n ? (clean === n ? 3 : clean >= n * 0.6 ? 2 : 1) : 0 };
  };
  const subjStats = (s) => {
    let n = 0,
      ok = 0;
    s.stages.forEach((st) => {
      const r = stageStats(st);
      n += r.n;
      ok += r.ok;
    });
    return { n, ok };
  };
  const pendingErrors = () => Object.entries(P.errs).filter(([id, e]) => !e.fixed && IDX[id]);

  /* barra superior */
  function topbar() {
    document.getElementById('xp').textContent = P.xp;
    const n = pendingErrors().length;
    const b = document.getElementById('errBadge');
    b.textContent = n;
    b.hidden = !n;
    const pb = document.getElementById('pendBadge');
    const dn = memDue().length;
    pb.textContent = dn;
    pb.hidden = !dn;
  }

  /* navegación */
  let view = { name: 'home' };
  const hist = [];
  function go(v, push = true) {
    if (push) hist.push(view);
    view = v;
    render();
    if (!v.keep) window.scrollTo({ top: 0 });
  }
  function back() {
    view = hist.pop() || { name: 'home' };
    render();
    window.scrollTo({ top: 0 });
  }
  UTN.go = go;

  function render() {
    stopTimer();
    app.onclick = app.onchange = app.oninput = app.onsubmit = null; // las vistas nuevas (vistas.js) ponen los suyos
    topbar();
    const s = view.subj ? subj(view.subj) : null;
    document.documentElement.style.setProperty('--c', s ? `var(--c-${s.color})` : 'var(--ink)');
    document.documentElement.style.setProperty('--c-soft', s ? `var(--c-${s.color}-soft)` : 'var(--paper-2)');
    if (UTN.views && UTN.views[view.name]) return UTN.views[view.name](view);
    if (view.name === 'home') return home();
    if (view.name === 'area') return areaView(view.area);
    if (view.name === 'subject') return subjectView(s);
    if (view.name === 'stage') return stageView(s, view.stage, view.idx || 0, view.only);
    if (view.name === 'exam') return examView(s, view.real, view.sim);
    if (view.name === 'sim') return simView(s, view.lvl, view.seed, view.idx || 0);
    if (view.name === 'errors') return errorsView();
    if (view.name === 'pendientes') return pendientesView();
    if (view.name === 'repaso') return repasoView(view.stage, view.foco);
    if (view.name === 'single') return singleView(view.id);
    if (view.name === 'guide') return guideView(s, view.sec);
    if (view.name === 'roleplay' && s) return UTN.roleplay.mount(app, s, back);
  }

  /* ---------- áreas (data/areas.js) ---------- */
  const cp = (o) => Object.assign({}, o);
  function areasNow() {
    const A = (UTN.areas || []).map((a) => Object.assign(cp(a), { subs: a.subs.map((g) => Object.assign(cp(g), { ids: g.ids.filter((id) => subj(id)) })) }));
    const listed = new Set();
    A.forEach((a) => a.subs.forEach((g) => g.ids.forEach((id) => listed.add(id))));
    const otras = [];
    UTN.subjects.forEach((s) => {
      if (s.custom || s.id === 'apr-meta' || listed.has(s.id)) return;
      const a = A.find((x) => x.id === s.area);
      if (a) a.subs[a.subs.length - 1].ids.push(s.id);
      else otras.push(s.id);
    });
    if (otras.length) A.push({ id: 'otras', icon: '🧩', title: 'Otras materias', color: 'mis', note: 'Materias que todavía no tienen un área asignada en data/areas.js.', subs: [{ ids: otras }] });
    A.push({ id: 'mis', icon: '✍️', title: 'Mis temas', color: 'mis', mine: true, note: 'Lo que creaste vos: cualquier cosa que quieras aprender, con lección y ejercicios propios.', subs: [{ ids: UTN.subjects.filter((s) => s.custom).map((s) => s.id) }] });
    return A.filter((a) => a.mine || a.subs.some((g) => g.ids.length));
  }
  const areaIds = (a) => a.subs.reduce((m, g) => m.concat(g.ids), []);
  const areaDe = (sid) => areasNow().find((a) => areaIds(a).indexOf(sid) >= 0);
  const domCount = (s) => s.stages.filter((x) => UTN.learn.estado(x).k === 'dominado').length;
  function scardHTML(s) {
    const st = subjStats(s);
    const pct = st.n ? Math.round((st.ok / st.n) * 100) : 0;
    const nDom = domCount(s);
    const dp = s.stages.length ? Math.round((nDom / s.stages.length) * 100) : 0;
    const pau = UTN.learn.pausada(s.id);
    let h = `<button type="button" class="scard${pau ? ' paused' : ''}" data-s="${s.id}" style="--c:var(--c-${s.color});--c-soft:var(--c-${s.color}-soft)">
          <span class="scard-tag">${esc(s.short)}${pau ? ' · ⏸ en pausa' : ''}</span>
          <span class="scard-b">${esc(s.blurb || '')}</span>
          <span class="scard-meta"><span>${s.stages.length} etapas · ${st.n} ejercicios</span><span title="Dominado = recordado tras semanas · claro = ya visto">${nDom} dominadas · ${pct}% visto</span></span>
          <span class="meter"><i class="cov" style="width:${pct}%"></i><i class="domi" style="width:${dp}%"></i></span>
        </button>`;
    // la guía va debajo de su tarjeta, en la misma celda de la grilla
    if (UTN.guides[s.id]) h = `<div class="scell">${h}<button type="button" class="glink" data-g="${s.id}" style="--c:var(--c-${s.color})">📖 Guía de ${esc(s.short)}</button></div>`;
    return h;
  }
  function bindCards(root) {
    root.querySelectorAll('.scard').forEach((b) => b.addEventListener('click', () => go({ name: 'subject', subj: b.dataset.s })));
    root.querySelectorAll('.glink').forEach((b) => b.addEventListener('click', () => go({ name: 'guide', subj: b.dataset.g })));
  }
  const norm = (t) => String(t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  function buscar(q) {
    const w = norm(q).split(/\s+/).filter(Boolean);
    if (!w.length) return [];
    const has = (t) => { const n = norm(t); return w.every((x) => n.indexOf(x) >= 0); };
    const out = [];
    UTN.subjects.forEach((s) => { if (has(s.name + ' ' + s.short + ' ' + (s.blurb || ''))) out.push({ s, sc: 0 }); });
    UTN.subjects.forEach((s) => s.stages.forEach((st, i) => { if (has(st.title)) out.push({ s, st, i, sc: 1 }); }));
    return out.slice(0, 14);
  }

  /* ---------- inicio ---------- */
  function home() {
    const pend = pendingErrors();
    const total = Object.keys(IDX).length;
    const done = Object.values(P.ex).filter((r) => r.s === 'ok').length;
    const R = UTN.learn.resumen(),
      rach = UTN.learn.racha();
    const areas = areasNow();
    let html = `<section class="hero">
      <div class="hero-t"><p class="eyebrow">Tu herramienta para aprender de todo · ${UTN.subjects.filter((x) => !x.custom).length} materias en ${areas.filter((a) => !a.mine).length} áreas</p>
      <h1>Parcialario</h1>
      <p class="lead">Saber es poder recordarlo semanas después. Acá cuenta lo que <b>dominás</b>, no lo que resolviste una vez: cada error te dice <em>por qué</em>, cada tema vuelve a tiempo para que no se olvide y se conecta con lo que ya sabés de otras materias.</p></div>
      <div class="hero-stats"><div><b>${R.cnt.dominado}</b><span>temas dominados de ${R.total}</span></div><div><b>${R.ret == null ? '—' : Math.round(R.ret * 100) + '%'}</b><span>retención media de lo estudiado</span></div><div><b>${rach.dias}</b><span>día${rach.dias === 1 ? '' : 's'} de racha</span></div><div><b>${pend.length}</b><span>errores para repasar · ${done}/${total} ejercicios</span></div></div>
    </section>`;
    html += memHoyHTML();
    if (UTN.motiva) html += UTN.motiva.homeHTML();
    if (UTN.conecta) html += UTN.conecta.homeHTML();
    const am = subj('apr-meta');
    if (am) {
      const st = subjStats(am);
      html += `<section class="start-banner" style="--c:var(--c-${am.color});--c-soft:var(--c-${am.color}-soft)"><div><p class="eyebrow">Empezá por acá</p><h2>${esc(am.name)}</h2><p>${esc(am.blurb || '')}</p><p class="note">${am.stages.length} temas · ${st.n ? Math.round((st.ok / st.n) * 100) : 0}% visto</p></div><button type="button" class="btn" data-s="${am.id}">Abrir</button></section>`;
    }
    html += `<section class="areas-sec"><div class="areas-h"><h2>Explorá por área</h2><label class="hsearch"><span class="sr">Buscar materia o tema</span><input type="search" id="hsearch" placeholder="🔎 Buscar materia o tema (ej.: ADN, Malvinas, IVA)" autocomplete="off"></label></div>
      <div id="hsres" class="hsres" hidden></div><div class="areas">`;
    areas.forEach((a) => {
      const subs = areaIds(a).map(subj).filter(Boolean);
      let n = 0, ok = 0, nst = 0, dom = 0;
      subs.forEach((s) => { const r = subjStats(s); n += r.n; ok += r.ok; nst += s.stages.length; dom += domCount(s); });
      const pct = n ? Math.round((ok / n) * 100) : 0;
      html += `<button type="button" class="atile" data-a="${a.id}" style="--c:var(--c-${a.color});--c-soft:var(--c-${a.color}-soft)">
        <span class="atile-top"><span class="atile-i" aria-hidden="true">${a.icon}</span><span class="atile-t">${esc(a.title)}</span></span>
        <span class="atile-s">${subs.length ? subs.map((s) => esc(s.short)).join(' · ') : 'Todavía no creaste ninguno: tocá para empezar.'}</span>
        ${subs.length ? `<span class="atile-m"><span>${subs.length} materia${subs.length === 1 ? '' : 's'} · ${nst} temas</span><span>${dom} dominados · ${pct}% visto</span></span>
        <span class="meter"><i class="cov" style="width:${pct}%"></i><i class="domi" style="width:${nst ? Math.round((dom / nst) * 100) : 0}%"></i></span>` : ''}
      </button>`;
    });
    html += '</div></section>';
    html += `<section class="howto"><h3>Cómo se usa</h3><div class="howto-g">
      <div><b>🎯 Hoy</b><p>Decí cuánto tiempo tenés y cómo venís: arma el plan (repasos, algo nuevo, un cierre fácil). Siempre es una recomendación.</p></div>
      <div><b>Visto ≠ dominado</b><p>Resolver un tema una vez es "visto". Pasa a "firme" y "dominado" solo si lo recordás días y semanas después.</p></div>
      <div><b>¿Seguro?</b><p>Antes de verificar marcá tu confianza. Estar seguro y fallar es el error más valioso: vuelve seguido.</p></div>
      <div><b>⏭ Ya lo sé</b><p>En cualquier tema podés probarte sin pistas: si lo sabés, no perdés tiempo; si no, te muestro qué parte falta.</p></div>
    </div></section>`;
    app.innerHTML = html;
    app.querySelectorAll('.atile').forEach((b) => b.addEventListener('click', () => go({ name: 'area', area: b.dataset.a })));
    const sb = app.querySelector('.start-banner [data-s]');
    if (sb) sb.addEventListener('click', () => go({ name: 'subject', subj: sb.dataset.s }));
    const inp = app.querySelector('#hsearch'),
      box = app.querySelector('#hsres');
    inp.addEventListener('input', () => {
      const r = buscar(inp.value);
      box.hidden = !inp.value.trim();
      box.innerHTML = r.length
        ? r.map((x) => `<button type="button" class="sres" data-s="${x.s.id}"${x.st ? ` data-i="${x.i}"` : ''} style="--c:var(--c-${x.s.color})"><span class="sres-k">${esc(x.s.short)}</span><span>${x.st ? esc(x.st.title) : '<b>Materia completa</b> · ' + esc(x.s.name)}</span></button>`).join('')
        : '<p class="note">No encontré nada con eso. Si querés estudiarlo, podés crearlo en <b>Mis temas</b>.</p>';
    });
    box.addEventListener('click', (e) => {
      const b = e.target.closest('.sres');
      if (!b) return;
      if (b.dataset.i == null) return go({ name: 'subject', subj: b.dataset.s });
      const s = subj(b.dataset.s);
      go({ name: 'stage', subj: s.id, stage: +b.dataset.i, idx: firstPending(s.stages[+b.dataset.i]) });
    });
    if (UTN.motiva) UTN.motiva.bindHome(app);
    if (UTN.conecta) UTN.conecta.bindHome(app);
  }

  /* ---------- área: las materias de un área, por subgrupo ---------- */
  function areaView(id) {
    const a = areasNow().find((x) => x.id === id);
    if (!a) return go({ name: 'home' }, false);
    document.documentElement.style.setProperty('--c', `var(--c-${a.color})`);
    document.documentElement.style.setProperty('--c-soft', `var(--c-${a.color}-soft)`);
    let html = `<nav class="crumbs"><button type="button" class="link" data-back>← Inicio</button></nav>
      <header class="shead"><p class="eyebrow">Área</p><h1><span aria-hidden="true">${a.icon}</span> ${esc(a.title)}</h1><p class="lead">${esc(a.note || '')}</p>${a.mine ? '<p><button type="button" class="btn" data-new>➕ Crear un tema nuevo</button></p>' : ''}</header>`;
    a.subs.forEach((g) => {
      const subs = g.ids.map(subj).filter(Boolean);
      if (!subs.length) return;
      html += `<section class="area-sub">${g.t && a.subs.length > 1 ? `<h2>${esc(g.t)}</h2>` : ''}<div class="track-cards">${subs.map(scardHTML).join('')}</div></section>`;
    });
    app.innerHTML = html;
    app.querySelector('[data-back]').addEventListener('click', () => (hist.length && hist[hist.length - 1].name === 'home' ? back() : go({ name: 'home' })));
    const nb = app.querySelector('[data-new]');
    if (nb) nb.addEventListener('click', () => go({ name: 'mistemas' }));
    bindCards(app);
  }

  /* ---------- materia ---------- */
  function subjectView(s) {
    const st = subjStats(s);
    const ar = s.id === 'apr-meta' ? null : areaDe(s.id);
    let html = `<nav class="crumbs"><button type="button" class="link" data-back>← Volver</button>${ar ? ` <span class="crumb-sep">·</span> <button type="button" class="link" data-area="${ar.id}">${ar.icon} ${esc(ar.title)}</button>` : ''}</nav>
      <header class="shead"><p class="eyebrow">${esc(s.short)}</p><h1>${esc(s.name)}</h1><p class="lead">${esc(s.blurb || '')}</p>
      <div class="meter big"><i class="cov" style="width:${st.n ? (st.ok / st.n) * 100 : 0}%"></i><i class="domi" style="width:${(s.stages.filter((x) => UTN.learn.estado(x).k === 'dominado').length / s.stages.length) * 100}%"></i></div><p class="note">${st.ok} de ${st.n} ejercicios resueltos · ${s.stages.filter((x) => UTN.learn.estado(x).k === 'dominado').length} de ${s.stages.length} temas dominados${UTN.learn.pausada(s.id) ? ' · <b>⏸ en pausa</b>' : ''}</p>${UTN.guiaCompleta(s).length ? `<button type="button" class="btn ghost guide-btn" data-guide>📖 Leer la guía completa <small>(${UTN.guiaCompleta(s).length} temas)</small></button>` : ''}</header>
      ${UTN.roleplay && UTN.roleplay.supports(s.id) ? `<section class="rp-entry"><div><p class="eyebrow">Práctica interactiva</p><h2>🎭 Modo conversación</h2><p>Charlá con personajes de distinta personalidad, con una misión y un imprevisto. Cada escena es distinta y al final recibís una devolución con rúbrica.</p></div><button type="button" class="btn big" data-rp>Empezar una charla</button></section>` : ''}
      <h2 class="path-h">Todos los temas</h2>
      <ol class="path">`;
    s.stages.forEach((stg, i) => {
      const r = stageStats(stg);
      const stars = [1, 2, 3].map((k) => `<i class="${k <= r.stars ? 'on' : ''}">★</i>`).join('');
      let types = (stg.defs ? '📝 Definiciones · ' : stg.tool ? '🛠 Herramienta · ' : stg.project ? '🏗 Proyecto completo · ' : '') + [...new Set(stg.exercises.map((e) => e.type))].map((t) => TYPE[t] || t).join(' · ');
      const req = UTN.learn.temaReq(s, stg);
      if (req.length) types = esc(types) + ' <br><small class="st-req">Se apoya en: ' + req.map((id) => s.stages.findIndex((x) => x.id === id) + 1).join(', ') + '</small>';
      else types = esc(types);
      html += `<li><button type="button" class="stage-card" data-i="${i}">
        <span class="st-num">${i + 1}</span>
        <span class="st-main"><span class="st-title">${esc(stg.title)}</span><span class="st-types">${types}</span></span>
        <span class="st-side"><span class="st-chips">${UTN.learn.chipsHTML(stg)}</span><span class="st-count">${r.ok}/${r.n}</span></span>
      </button></li>`;
    });
    html += '</ol>';
    if (s.exam) {
      const last = P.exams.filter((e) => e.subj === s.id).slice(-3);
      html += `<section class="examcard"><div><p class="eyebrow">Jefe final</p><h2>${esc(s.exam.title)}</h2><p>${s.exam.pick} ejercicios al azar · ${s.exam.minutes} minutos · sin pistas ni corrección hasta entregar.</p>${s.exam.note ? '<p class="note">' + s.exam.note + '</p>' : ''}
        ${last.length ? '<p class="note">Últimas notas: ' + last.map((e) => '<b>' + UTN.fmt(e.score, 1) + '</b>').join(' · ') + '</p>' : ''}</div>
        <button type="button" class="btn big" data-exam>Empezar simulacro</button></section>`;
    }
    if (s.realExam) {
      const R = s.realExam;
      html += `<section class="examcard real"><div><p class="eyebrow">Formato real</p><h2>${esc(R.title)}</h2><p>${esc(R.note || '')}</p><p class="note">${R.pick} consigna${R.pick > 1 ? 's' : ''} · ${R.minutes} minutos · ${UTN.ai.available() ? 'corrige la IA' : 'autoevaluación con rúbrica'}</p></div><button type="button" class="btn big" data-real>Empezar</button></section>`;
    }
    if (UTN.simulacros && UTN.simulacros[s.id]) html += simCard(s);
    if (s.stages.length > 1) html += UTN.learn.arbolHTML(s); // el árbol va abajo de todo
    // lo que se usa una vez (nivelación, aviso de requisitos, agregar tema) va al final, para no molestar arriba
    html += `<section class="s-extra">${UTN.learn.prereqFalta(s.id).length ? `<p class="aviso">💡 Conviene avanzar antes en <b>${UTN.learn.prereqFalta(s.id).map((x) => esc(x.short)).join(', ')}</b> (es solo una recomendación).</p>` : ''}<button type="button" class="btn ghost guide-btn" data-nivel>🎯 ¿Cuánto sé de esto? Nivelación <small>(2 ejercicios por tema)</small></button> ${s.custom ? '<button type="button" class="btn ghost guide-btn" data-addtema>➕ Agregar otro tema a esta materia</button> ' : ''}</section>`;
    app.innerHTML = html;
    if (s.stages.length > 1) UTN.learn.bindArbol(app, s, () => go({ name: 'subject', subj: s.id, keep: true }, false));
    app.querySelectorAll('[data-sim]').forEach((b) => b.addEventListener('click', () => go({ name: 'sim', subj: s.id, lvl: b.dataset.sim, seed: rndSeed() })));
    const rb = app.querySelector('[data-real]');
    if (rb) rb.addEventListener('click', () => go({ name: 'exam', subj: s.id, real: true }));
    app.querySelector('[data-back]').addEventListener('click', back);
    const arb = app.querySelector('[data-area]');
    if (arb) arb.addEventListener('click', () => (hist.length && hist[hist.length - 1].name === 'area' && hist[hist.length - 1].area === arb.dataset.area ? back() : go({ name: 'area', area: arb.dataset.area })));
    app.querySelectorAll('.stage-card').forEach((b) => b.addEventListener('click', () => go({ name: 'stage', subj: s.id, stage: +b.dataset.i, idx: firstPending(s.stages[+b.dataset.i]) })));
    const gb = app.querySelector('[data-guide]');
    if (gb) gb.addEventListener('click', () => go({ name: 'guide', subj: s.id }));
    const nv = app.querySelector('[data-nivel]');
    if (nv) nv.addEventListener('click', () => go({ name: 'nivel', subj: s.id }));
    const at = app.querySelector('[data-addtema]');
    if (at) at.addEventListener('click', () => go({ name: 'mistemas', dest: s.id }));
    const rp = app.querySelector('[data-rp]');
    if (rp) rp.addEventListener('click', () => go({ name: 'roleplay', subj: s.id }));
    const ex = app.querySelector('[data-exam]');
    if (ex) ex.addEventListener('click', () => go({ name: 'exam', subj: s.id }));
  }
  const firstPending = (stg) => {
    const i = stg.exercises.findIndex((e) => !(P.ex[e.id] && P.ex[e.id].s === 'ok'));
    return i < 0 ? 0 : i;
  };

  /* ---------- etapa ---------- */
  function stageView(s, si, idx, only) {
    const stg = s.stages[si];
    const exs = only === 'free' ? stg.exercises.filter((e) => e.mode === 'free') : stg.exercises;
    if (only === 'free' && !exs.length) only = null;
    const seenKey = stg.id;
    const firstVisit = !P.seen[seenKey];
    if (!P.seen[seenKey]) P.seen[seenKey] = UTN.hoy();
    UTN.save();
    const dots = () =>
      exs
        .map((e, i) => {
          const r = P.ex[e.id];
          return `<button type="button" class="dot ${r ? r.s : ''}${i === idx ? ' cur' : ''}" data-i="${i}" aria-label="Ejercicio ${i + 1}${r ? (r.s === 'ok' ? ', resuelto' : ', con error') : ''}">${i + 1}</button>`;
        })
        .join('');
    app.innerHTML = `<nav class="crumbs"><button type="button" class="link" data-back>← ${esc(s.short)}</button></nav>
      <header class="stghead"><p class="eyebrow">Etapa ${si + 1} · <span class="lvl l${stg.level}">${LEVEL[stg.level]}</span></p><h1>${esc(stg.title)}</h1></header>
      ${UTN.learn.stageBarHTML(s, stg)}
      ${stg.lesson ? `<details class="lesson"${firstVisit ? ' open' : ''}><summary>Mini-lección</summary><div class="lesson-b">${stg.lesson}</div></details>` : ''}
      <div class="dots" role="navigation" aria-label="Ejercicios de la etapa">${dots()}</div>
      <div id="player"></div>
      ${stg.defs ? (only ? `<p class="onlybar"><span class="pill">Solo las libres (${exs.length})</span> <button type="button" class="btn sm ghost" data-only="all">Volver a todas</button></p>` : `<p class="onlybar"><button type="button" class="btn sm" data-only="free">Saltar solo a las libres →</button> <span class="note">Para evaluarte sin ayudas, sin pasar por los huecos.</span></p>`) : ''}
      <div class="pnav"><button type="button" class="btn ghost" data-nav="-1" ${idx === 0 ? 'disabled' : ''}>← Anterior</button><button type="button" class="btn ghost" data-nav="1">${idx === exs.length - 1 ? (si < s.stages.length - 1 ? 'Próxima etapa →' : 'Volver a la materia') : 'Siguiente →'}</button></div>
      ${UTN.learn.stageFootHTML(s, stg)}
      ${UTN.conecta ? UTN.conecta.stageHTML(stg) : ''}`;
    V.hlIn(app);
    if (UTN.conecta) UTN.conecta.bind(app);
    UTN.learn.bindStage(app, s, stg, () => render());
    app.querySelector('[data-back]').addEventListener('click', () => go({ name: 'subject', subj: s.id }, false));
    app.querySelectorAll('[data-only]').forEach((b) =>
      b.addEventListener('click', () => {
        const free = b.dataset.only === 'free';
        const firstFree = stg.exercises.findIndex((e) => e.mode === 'free');
        go({ name: 'stage', subj: s.id, stage: si, idx: free ? 0 : Math.max(0, firstFree), only: free ? 'free' : null }, false);
      })
    );
    const nav = (d) => {
      const j = idx + d;
      if (j < 0) return;
      if (j >= exs.length) {
        if (si < s.stages.length - 1) go({ name: 'stage', subj: s.id, stage: si + 1, idx: firstPending(s.stages[si + 1]) }, false);
        else go({ name: 'subject', subj: s.id }, false);
        return;
      }
      go({ name: 'stage', subj: s.id, stage: si, idx: j, only }, false);
    };
    app.querySelectorAll('[data-nav]').forEach((b) => b.addEventListener('click', () => nav(+b.dataset.nav)));
    mountPractice(document.getElementById('player'), exs[idx], { subj: s.id, stage: stg.id, num: idx + 1, of: exs.length, onNext: () => nav(1), onUpdate: () => (app.querySelector('.dots').innerHTML = dots()) });
    app.querySelector('.dots').addEventListener('click', (e) => {
      const d = e.target.closest('.dot');
      if (d) go({ name: 'stage', subj: s.id, stage: si, idx: +d.dataset.i, only }, false);
    });
  }

  /* materializa ejercicios con generador */
  function instance(ex) {
    if (!ex.gen) return ex;
    const seed = (Math.random() * 1e9) | 0;
    let g;
    try {
      g = ex.gen(UTN.rng(seed));
    } catch (e) {
      console.error(e);
      return ex;
    }
    const inst = Object.assign({}, ex, g);
    inst.ctx = { data: g.data };
    return inst;
  }

  /* ---------- tarjeta de ejercicio en modo práctica ---------- */
  function mountPractice(host, ex0, meta) {
    let ex = instance(ex0);
    const card = document.createElement('article');
    card.className = 'excard';
    host.innerHTML = '';
    host.appendChild(card);
    let hintN = 0,
      api = null,
      graded = false,
      conf = null; // confianza declarada: s = seguro · d = dudo · a = intuición (antes "adivino"; la clave interna sigue siendo 'a')
    const rec = P.ex[ex0.id];
    const needConf = !!(meta.needConf || UTN.cfg().confObl);
    function build() {
      graded = false;
      hintN = 0;
      if (meta.run && meta.run.start[ex0.id] == null) meta.run.start[ex0.id] = Date.now();
      card.innerHTML = `<header class="ex-h"><span class="ex-type">${TYPE[ex.type] || ex.type}</span>${meta.num ? `<span class="ex-n">${meta.num} / ${meta.of}</span>` : ''}${rec && rec.s === 'ok' ? '<span class="pill ok">resuelto</span>' : rec && rec.s === 'fail' ? '<span class="pill bad">a repasar</span>' : ''}${ex0.gen ? '<button type="button" class="btn sm ghost" data-a="regen" title="Genera otros datos">🎲 Datos nuevos</button>' : ''}<button type="button" class="btn sm ghost flagbtn${P.flags[ex0.id] ? ' on' : ''}" data-a="flag" title="Marcar este ejercicio como dudoso o incorrecto" aria-label="Marcar como dudoso">🚩</button></header>
        <div class="ex-q">${ex.q || ''}</div>
        ${ex.mock ? V.mock(ex.mock) : ''}${ex.viz ? V.render(ex.viz) : ''}
        <div class="ex-body"></div>
        <div class="hintbox" hidden></div>
        <div class="confrow" hidden><span>¿Qué tan seguro estás?${needConf ? ' <small>(obligatorio)</small>' : ''}</span><button type="button" class="chip" data-a="conf" data-v="s">✅ Seguro</button><button type="button" class="chip" data-a="conf" data-v="d">🤔 Dudo</button><button type="button" class="chip" data-a="conf" data-v="a">💭 Intuición</button></div>
        <div class="ex-foot"><span class="ex-l">${ex.hints && ex.hints.length && !meta.noHints ? `<button type="button" class="btn ghost" data-a="hint">💡 Pista <small>(${ex.hints.length})</small></button>` : ''}<button type="button" class="btn ghost" data-a="peek" hidden>¿Voy bien?</button></span>
        <span class="ex-r"><button type="button" class="btn ghost" data-a="giveup">Ver solución</button><button type="button" class="btn" data-a="check">Verificar</button><button type="button" class="btn ghost" data-a="retry" hidden>Reintentar</button><button type="button" class="btn" data-a="next" hidden>Siguiente →</button></span></div>
        <div class="result" aria-live="polite"></div>`;
      V.hlIn(card);
      api = UTN.renderers[ex.type](ex, card.querySelector('.ex-body'), { exam: false, finish: (r) => done(r) });
      if (api.peek) card.querySelector('[data-a=peek]').hidden = false;
      if (api.selfGraded) {
        card.querySelector('.ex-foot [data-a=check]').hidden = true;
        card.querySelector('.ex-foot [data-a=giveup]').hidden = ex.type === 'er';
      }
      if (!meta.onNext) card.querySelector('[data-a=next]').remove();
      else if (meta.nextLabel) card.querySelector('[data-a=next]').textContent = meta.nextLabel;
      conf = null;
      if (!api.long) card.querySelector('.confrow').hidden = false;
    }
    let lastDetail = '';
    function done(r, gaveUp, revealed) {
      if (graded) return;
      graded = true;
      if (gaveUp) r = { score: 0, detail: 'Pidió la solución. ' + (r.detail || '') };
      lastDetail = r.detail || '';
      const runRes = meta.run ? simRec(meta, ex0, r, card) : null;
      UTN.record(ex0, Object.assign({}, meta, { hints: hintN, conf }), r.score, r.detail);
      const cov = STG[meta.stage];
      if (cov && memCovered(cov.st) && !P.srs[cov.st.id]) {
        memSrs(cov.st); // el tema acaba de quedar cubierto: empieza su memoria
        UTN.logDay('nuevo');
      }
      // nota efectiva para el repaso: con pistas o acertando "por intuición" vale menos (no es lo mismo que saberlo)
      let eff = r.score;
      if (meta.hintPenalty && hintN > 0) eff = Math.min(eff, 0.6);
      if (meta.guessPenalty && conf === 'a' && UTN.aprobado(eff)) eff = Math.min(eff, 0.7);
      meta.onGrade && meta.onGrade(eff, { conf, hints: hintN });
      const calMsg =
        UTN.aprobado(r.score)
          ? conf === 's' && !hintN ? '<p class="cal ok">Estabas seguro y acertaste ✓ buena calibración.</p>' : conf === 'a' ? '<p class="cal mid">Acertaste por intuición: está bien, pero todavía no lo cuento como sabido.</p>' : hintN ? '<p class="cal mid">Resuelto con pistas: cuenta como resuelto, no como dominado.</p>' : ''
          : conf === 's' && !gaveUp ? '<p class="cal bad">⚠ Estabas seguro y fallaste. Es el error más útil: el cerebro corrige mejor lo que creía saber. Quedó marcado para que vuelva seguido.</p>' : '';
      if (!revealed && !(api.long && card.querySelector('.ex-foot [data-a=check]').dataset.self)) api.reveal && api.reveal();
      const ok = UTN.aprobado(r.score);
      const full = r.score >= 0.999;
      const res = card.querySelector('.result');
      res.className = 'result ' + UTN.resCls(r.score);
      res.innerHTML = `<div class="res-h">${full ? '✓ ¡Correcto!' : ok ? `✓ Aprobado: ${Math.round(r.score * 100)}%` : r.score > 0 ? `${r.score >= 0.6 ? 'Casi' : 'En parte'}: ${Math.round(r.score * 100)}% bien` : '✗ No esta vez'}</div>${calMsg}${runRes ? `<p class="res-t">⏱ Tardaste ${fmtT(runRes.ms)} en este ejercicio</p>` : ''}${!full && r.detail ? '<p class="res-d">' + esc(r.detail) + '</p>' : ''}${ex.explain ? '<div class="explain">' + ex.explain + '</div>' : ''}${!ok ? '<p class="note">Quedó anotado en tu cuaderno de errores.</p>' : ''}${!ok && !api.long && UTN.ai.available() ? '<button type="button" class="btn sm ghost" data-a="ai-explain">🤖 Explicámelo de otra forma</button><div class="ai-explain" hidden></div>' : ''}`;
      V.hlIn(res);
      typesetIn(res);
      card.querySelector('.ex-foot [data-a=check]').hidden = true;
      card.querySelector('.ex-foot [data-a=giveup]').hidden = true;
      card.querySelector('[data-a=peek]').hidden = true;
      card.querySelectorAll('[data-a=conf]').forEach((c) => (c.disabled = true));
      card.querySelector('[data-a=retry]').hidden = !!meta.noRetry;
      const nx = card.querySelector('[data-a=next]');
      if (nx) nx.hidden = false;
      topbar();
      meta.onUpdate && meta.onUpdate();
      res.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'nearest' });
    }
    card.addEventListener('click', (e) => {
      const b = e.target.closest('[data-a]');
      if (!b || !card.contains(b) || b.closest('.ex-body')) return;
      const a = b.dataset.a;
      if (a === 'conf') {
        conf = conf === b.dataset.v ? null : b.dataset.v;
        card.querySelectorAll('[data-a=conf]').forEach((c) => c.classList.toggle('on', c.dataset.v === conf));
        const m = card.querySelector('.confmsg');
        if (m) m.remove();
        return;
      }
      if (a === 'flag') {
        let box = card.querySelector('.flagbox');
        if (box) return box.remove();
        box = document.createElement('div');
        box.className = 'flagbox';
        const prev = P.flags[ex0.id];
        box.innerHTML = `<p class="note">¿Qué está mal o te parece dudoso? Queda guardado en <b>Mi progreso</b> para revisarlo con Claude.</p><textarea rows="2" class="essay-in" placeholder="Ej.: la respuesta correcta debería ser otra / el enunciado es ambiguo">${esc(prev ? prev.txt : '')}</textarea><p><button type="button" class="btn sm" data-f="save">Guardar</button> ${prev ? '<button type="button" class="btn sm ghost" data-f="del">Quitar marca</button> ' : ''}<button type="button" class="btn sm ghost" data-f="x">Cancelar</button></p>`;
        card.querySelector('.hintbox').after(box);
        box.addEventListener('click', (ev) => {
          const f = ev.target.closest('[data-f]');
          if (!f) return;
          if (f.dataset.f === 'save') P.flags[ex0.id] = { when: Date.now(), subj: meta.subj, stage: meta.stage, txt: box.querySelector('textarea').value.trim() || '(sin detalle)', q: String(ex0.q || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 220) };
          if (f.dataset.f === 'del') delete P.flags[ex0.id];
          UTN.save();
          card.querySelector('.flagbtn').classList.toggle('on', !!P.flags[ex0.id]);
          box.remove();
        });
        return;
      }
      if (a === 'check' && needConf && !conf && !api.long) {
        if (!card.querySelector('.confmsg')) card.querySelector('.confrow').insertAdjacentHTML('beforeend', '<span class="confmsg err">← marcá primero qué tan seguro estás</span>');
        return;
      }
      if (a === 'check') {
        if (api.long) {
          if (b.dataset.self) return done(api.grade());
          b.disabled = true;
          api.gradeAsync().then((r) => {
            b.disabled = false;
            if (r) return done(r);
            // sin IA: mostrar rúbrica y respuesta modelo para autoevaluarse
            api.reveal();
            b.dataset.self = '1';
            b.textContent = 'Confirmar autoevaluación';
            card.querySelector('.ex-foot [data-a=giveup]').hidden = true;
          });
          return;
        }
        done(api.grade());
      }
      if (a === 'giveup') {
        if (api.long) {
          api.reveal();
          return done({ score: 0, detail: 'Pidió la solución.' }, true, true);
        }
        done(api.grade(), true);
      }
      if (a === 'ai-explain') {
        b.disabled = true;
        const box = card.querySelector('.ai-explain');
        box.hidden = false;
        box.innerHTML = '<p class="ai-wait">🤖 Pensando una explicación…</p>';
        UTN.ai
          .explain(ex, lastDetail)
          .then((t) => (box.innerHTML = '<div class="ai-h"><span class="ai-badge">IA</span> Otra forma de verlo</div>' + UTN.ai.md(t)))
          .catch((e) => (box.innerHTML = '<p class="err">' + esc(e.message) + '</p>'));
      }
      if (a === 'peek') {
        api.peek();
        const r = api.grade();
        const box = card.querySelector('.hintbox');
        box.hidden = false;
        box.className = 'hintbox peek';
        box.innerHTML = r.score >= 0.999 ? '✓ Hasta acá todo bien: podés verificar.' : `Vas ${Math.round(r.score * 100)}% bien. Lo marcado en rojo hay que revisarlo; lo que está vacío todavía no se evalúa.`;
      }
      if (a === 'hint') {
        const box = card.querySelector('.hintbox');
        if (hintN < ex.hints.length) {
          hintN++;
          UTN.spendHint();
          topbar();
        }
        box.hidden = false;
        box.className = 'hintbox';
        box.innerHTML = ex.hints.slice(0, hintN).map((t, i) => `<p><b>Pista ${i + 1}.</b> ${t}</p>`).join('');
        if (hintN >= ex.hints.length) b.disabled = true;
      }
      if (a === 'retry') {
        ex = instance(ex0);
        build();
      }
      if (a === 'regen') {
        ex = instance(ex0);
        build();
      }
      if (a === 'next') meta.onNext();
    });
    build();
  }

  /* ---------- cuaderno de errores ---------- */
  function errorsView() {
    const pend = pendingErrors().sort((a, b) => (b[1].hc ? 1 : 0) - (a[1].hc ? 1 : 0) || b[1].when - a[1].when); // primero los que fallaste estando seguro
    const fixed = Object.entries(P.errs).filter(([id, e]) => e.fixed && IDX[id]);
    let html = `<nav class="crumbs"><button type="button" class="link" data-back>← Volver</button></nav>
      <header class="shead"><p class="eyebrow">Repaso</p><h1>Cuaderno de errores</h1><p class="lead">Todo lo que te salió mal queda acá hasta que lo resuelvas bien. ${fixed.length ? `Ya superaste ${fixed.length}.` : ''}</p></header>`;
    if (!pend.length) html += '<div class="empty"><p><b>No tenés errores pendientes.</b></p><p>Cuando falles un ejercicio aparece acá con lo que respondiste, para que lo reintentes.</p></div>';
    else {
      const bySub = {};
      pend.forEach(([id, e]) => (bySub[IDX[id].s.id] = bySub[IDX[id].s.id] || []).push([id, e]));
      Object.keys(bySub).forEach((sid) => {
        const s = subj(sid);
        html += `<section class="errgroup" style="--c:var(--c-${s.color})"><h2>${esc(s.short)} <small>${bySub[sid].length}</small></h2><ul class="errlist">`;
        bySub[sid].forEach(([id, e]) => {
          const { ex, st } = IDX[id];
          const q = (ex.q || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 140);
          html += `<li><div><span class="ex-type">${TYPE[ex.type]}</span> <span class="note">${esc(st.title)}</span><p>${esc(q)}…</p>${e.detail ? '<p class="note">Tu respuesta: ' + esc(e.detail) + '</p>' : ''}<p class="note">Fallado ${e.n} ${e.n === 1 ? 'vez' : 'veces'}${e.hc ? ' · <b class="hcmark">⚠ estabas seguro: es de los más valiosos para aprender</b>' : ''}</p></div><button type="button" class="btn sm" data-id="${esc(id)}">Reintentar</button></li>`;
        });
        html += '</ul></section>';
      });
    }
    html += `<p class="reset"><button type="button" class="link" data-reset>Borrar todo mi progreso</button></p>`;
    app.innerHTML = html;
    app.querySelector('[data-back]').addEventListener('click', back);
    app.querySelectorAll('[data-id]').forEach((b) => b.addEventListener('click', () => go({ name: 'single', id: b.dataset.id, subj: IDX[b.dataset.id].s.id })));
    const rs = app.querySelector('[data-reset]');
    rs.addEventListener('click', () => {
      if (rs.dataset.sure) {
        UTN.resetProgress();
        go({ name: 'home' }, false);
      } else {
        rs.dataset.sure = '1';
        rs.textContent = 'Tocá de nuevo para confirmar: se borra todo';
      }
    });
  }
  function singleView(id) {
    const { ex, s, st } = IDX[id];
    app.innerHTML = `<nav class="crumbs"><button type="button" class="link" data-back>← Volver</button></nav><header class="stghead"><p class="eyebrow">${esc(s.short)} · ${esc(st.title)}</p></header>${st.lesson ? `<details class="lesson"><summary>Repasar la mini-lección</summary><div class="lesson-b">${st.lesson}</div></details>` : ''}<div id="player"></div>`;
    V.hlIn(app);
    app.querySelector('[data-back]').addEventListener('click', () => back());
    mountPractice(document.getElementById('player'), ex, { subj: s.id, stage: st.id });
  }


  /* ---------- guía de lectura ---------- */
  function guideView(s, sec) {
    const G = UTN.guiaCompleta(s); // guía escrita + mini-lecciones de todas las etapas
    const sep = (g, i) => (g.etapa && !(G[i - 1] && G[i - 1].etapa) && i > 0 ? true : false);
    app.innerHTML = `<nav class="crumbs"><button type="button" class="link" data-back>← ${esc(s.short)}</button></nav>
      <header class="shead"><p class="eyebrow">Guía de lectura</p><h1>${esc(s.name)}</h1><p class="lead">Todo el material explicado, para leer de corrido o saltar al tema que necesites. Para practicar cada tema, volvé a las etapas.</p></header>
      <div class="guide"><nav class="toc" aria-label="Temas"><b>Temas</b><ol>${G.map((g, i) => `${sep(g, i) ? '</ol><b>Mini-lecciones de cada etapa</b><ol start="' + (i + 1) + '">' : ''}<li><a href="#${g.id}" data-sec="${g.id}">${esc(g.title)}</a></li>`).join('')}</ol></nav>
      <div class="guide-b">${G.map((g, i) => `${sep(g, i) ? '<h2 class="eyebrow">Mini-lecciones de cada etapa</h2>' : ''}<section class="gsec" id="${g.id}"><h2><span>${i + 1}</span>${g.etapa ? '<small>Etapa ' + g.etapa + ' · </small>' : ''}${esc(g.title)}</h2><div class="lesson-b">${g.html}</div></section>`).join('')}
      <button type="button" class="btn" data-practice>Ir a practicar ${esc(s.short)} →</button></div></div>`;
    V.hlIn(app);
    app.querySelector('[data-back]').addEventListener('click', () => go({ name: 'subject', subj: s.id }, false));
    app.querySelector('[data-practice]').addEventListener('click', () => go({ name: 'subject', subj: s.id }, false));
    app.querySelectorAll('.toc a').forEach((a) =>
      a.addEventListener('click', (e) => {
        e.preventDefault();
        const t = document.getElementById(a.dataset.sec);
        if (t) t.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      })
    );
    if (sec) {
      const t = document.getElementById(sec);
      if (t) t.scrollIntoView();
    }
  }

  /* ---------- simulacro ---------- */
  let timer = null;
  function stopTimer() {
    if (timer) clearInterval(timer);
    timer = null;
  }
  const rndSeed = () => (Math.random() * 1e9) | 0;
  /* ---------- cronómetro y resumen del simulacro ---------- */
  const fmtT = (ms) => {
    const s = Math.max(0, Math.round((ms || 0) / 1000));
    return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  };
  /* fórmulas en LaTeX: MathJax se carga solo cuando hace falta (bloques con clase .mx) */
  let mjLoading = null;
  function typesetIn(el) {
    const nodes = el ? Array.from(el.querySelectorAll('.mx')) : [];
    if (!nodes.length) return;
    const run = () => (window.MathJax && MathJax.typesetPromise ? MathJax.typesetPromise(nodes).catch(() => {}) : null);
    if (run()) return;
    if (!mjLoading)
      mjLoading = new Promise((res) => {
        window.MathJax = { tex: { inlineMath: [['$', '$']], displayMath: [['$$', '$$']] }, svg: { fontCache: 'global' }, startup: { typeset: false } };
        const sc = document.createElement('script');
        sc.src = 'https://cdn.jsdelivr.net/npm/mathjax@3.2.2/es5/tex-svg.js';
        sc.onload = () => MathJax.startup.promise.then(res, res);
        sc.onerror = res;
        document.head.appendChild(sc);
      });
    mjLoading.then(run);
  }
  const SIMRUNS = {};
  // una corrida = mismo nivel y semilla: reloj total, cuándo se mostró cada ejercicio y su resultado
  function simRun(s, lvl, seed) {
    const k = s.id + '|' + lvl + '|' + seed;
    return SIMRUNS[k] || (SIMRUNS[k] = { t0: Date.now(), start: {}, res: {}, end: null, ans: {} });
  }
  // respuestas escritas en un ejercicio, en orden: texto de cada campo, o el índice de la opción elegida
  function collectAns(body) {
    return Array.from(body.querySelectorAll('input, .seg')).map((el) =>
      el.tagName === 'INPUT' ? el.value : Array.from(el.querySelectorAll('button')).findIndex((b) => b.classList.contains('on'))
    );
  }
  // registra el resultado de un ejercicio de práctica (solo la primera vez) y devuelve el tiempo
  function simRec(meta, ex, r, card) {
    const run = meta.run;
    if (!run.res[ex.id]) run.res[ex.id] = { ms: Date.now() - (run.start[ex.id] || Date.now()), score: r.score, famTitle: ex.famTitle };
    if (!run.ans[ex.id] && card) run.ans[ex.id] = collectAns(card.querySelector('.ex-body'));
    return run.res[ex.id];
  }
  function simReport(exs, run, withGrade) {
    const rows = exs.map((ex, i) => ({ i, ex, r: run.res[ex.id] }));
    const scored = rows.filter((x) => x.r && x.r.score != null);
    const timed = rows.filter((x) => x.r && x.r.ms != null);
    const nota = exs.length ? (scored.reduce((a, x) => a + x.r.score, 0) / exs.length) * 10 : 0;
    const slow = timed.slice().sort((a, b) => b.r.ms - a.r.ms)[0];
    const worst = scored.slice().sort((a, b) => a.r.score - b.r.score || (b.r.ms || 0) - (a.r.ms || 0))[0];
    const total = run.end ? run.end - run.t0 : 0;
    const tips = [];
    if (slow) tips.push(`Donde más tardaste: <b>${esc(slow.ex.famTitle)}</b> (${fmtT(slow.r.ms)}). Practicá ese tipo hasta resolverlo más rápido.`);
    if (worst && worst.r.score < 0.999) tips.push(`Para mejorar la nota: repasá <b>${esc(worst.ex.famTitle)}</b> (${Math.round(worst.r.score * 100)} % bien). Leé su explicación y volvé a intentarlo.`);
    if (!worst || worst.r.score >= 0.999) tips.push('Todo correcto en lo que contestaste. Ahora tratá de bajar el tiempo.');
    return `${withGrade ? `<div class="grade ${UTN.notaCls(nota)}"><span>${UTN.fmt(nota, 1)}</span><small>/ 10</small></div>` : ''}
      <div><h2>Resumen del simulacro</h2><p>Tiempo total: <b>${fmtT(total)}</b>${scored.length < exs.length ? ` · ${exs.length - scored.length} sin contestar` : ''}</p>
      <div class="hscroll"><table class="ftab"><thead><tr><th>#</th><th>Ejercicio</th><th>Resultado</th><th>Tardaste</th></tr></thead><tbody>${rows.map((x) => `<tr><td>${x.i + 1}</td><td>${esc(x.ex.famTitle)}</td><td>${x.r && x.r.score != null ? Math.round(x.r.score * 100) + ' %' : '—'}</td><td>${x.r && x.r.ms != null ? fmtT(x.r.ms) : '—'}</td></tr>`).join('')}</tbody></table></div>
      ${tips.map((t) => `<p>${t}</p>`).join('')}</div>`;
  }
  function simSummary(s, lvl, seed, exs, run) {
    if (!run.end) run.end = Date.now();
    const C = UTN.simulacros[s.id];
    app.innerHTML = `<nav class="crumbs"><button type="button" class="link" data-back>← ${esc(s.short)}</button></nav>
      <header class="stghead"><p class="eyebrow">${esc(C.title)} · <span class="lvl">${esc(C.levels[lvl].name)}</span></p><h1>Terminaste el simulacro</h1></header>
      <div class="exam-score">${simReport(exs, run, true)}</div>
      <p><button type="button" class="btn" data-again>Otro simulacro</button> <button type="button" class="btn ghost" data-back2>Volver a la materia</button></p>`;
    V.hlIn(app);
    app.querySelector('[data-back]').addEventListener('click', () => go({ name: 'subject', subj: s.id }, false));
    app.querySelector('[data-back2]').addEventListener('click', () => go({ name: 'subject', subj: s.id }, false));
    app.querySelector('[data-again]').addEventListener('click', () => go({ name: 'sim', subj: s.id, lvl, seed: rndSeed(), idx: 0 }, false));
  }
  /* simulacro "Simulacro de examen real": tarjeta de niveles dentro de la materia */
  function simCard(s) {
    const C = UTN.simulacros[s.id];
    return `<section class="simcard"><div><p class="eyebrow">Práctica de parcial</p><h2>${esc(C.title)}</h2><p>${esc(C.note)}</p></div>
      <div class="sim-lv">${Object.keys(C.levels).map((k) => `<button type="button" class="simlv" data-sim="${k}"><b>${esc(C.levels[k].name)}</b><span>${esc(C.levels[k].desc)}</span></button>`).join('')}</div></section>`;
  }
  function simView(s, lvl, seed, idx) {
    if (lvl === 'dificil') return examView(s, false, { lvl, seed });
    const C = UTN.simulacros[s.id], L = C.levels[lvl];
    const exs = UTN.simExercises(lvl, seed);
    const run = simRun(s, lvl, seed);
    if (idx >= exs.length) return simSummary(s, lvl, seed, exs, run);
    const go2 = (j) => go({ name: 'sim', subj: s.id, lvl, seed, idx: j }, false);
    app.innerHTML = `<nav class="crumbs"><button type="button" class="link" data-back>← ${esc(s.short)}</button></nav>
      <header class="stghead"><p class="eyebrow">${esc(C.title)} · <span class="lvl">${esc(L.name)}</span></p><h1>Ejercicio ${idx + 1} de ${exs.length}</h1><p class="note">${esc(L.desc)}</p><p class="clock-line"><span>⏱ Total <b class="sw" id="sw">0:00</b></span><span>Este ejercicio <b class="sw" id="swx">0:00</b></span><button type="button" class="btn ghost sm" data-restart>🔄 Reiniciar con otros ejercicios</button></p></header>
      ${L.lesson ? `<details class="lesson"><summary>Cómo se resuelve</summary><div class="lesson-b">${L.lesson}</div></details>` : ''}
      <div class="dots">${exs.map((e, i) => `<button type="button" class="dot${i === idx ? ' cur' : ''}" data-i="${i}" aria-label="Ejercicio ${i + 1}">${i + 1}</button>`).join('')}</div>
      <div id="player"></div>
      <div class="pnav"><button type="button" class="btn ghost" data-nav="-1" ${idx === 0 ? 'disabled' : ''}>← Anterior</button><button type="button" class="btn ghost" data-nav="1">${idx === exs.length - 1 ? 'Terminar →' : 'Siguiente →'}</button></div>`;
    V.hlIn(app);
    app.querySelector('[data-back]').addEventListener('click', () => go({ name: 'subject', subj: s.id }, false));
    const nav = (d) => {
      const j = idx + d;
      if (j < 0) return;
      go2(j);
    };
    app.querySelectorAll('[data-nav]').forEach((b) => b.addEventListener('click', () => nav(+b.dataset.nav)));
    app.querySelectorAll('.dot').forEach((b) => b.addEventListener('click', () => go2(+b.dataset.i)));
    app.querySelector('[data-restart]').addEventListener('click', () => go({ name: 'sim', subj: s.id, lvl, seed: rndSeed(), idx: 0 }, false));
    const tick = () => {
      const t = document.getElementById('sw'), tx = document.getElementById('swx');
      if (t) t.textContent = fmtT(Date.now() - run.t0);
      if (tx) tx.textContent = run.start[exs[idx].id] ? fmtT(Date.now() - run.start[exs[idx].id]) : '0:00';
    };
    tick();
    timer = setInterval(tick, 500);
    const host = document.getElementById('player');
    const ex = exs[idx];
    const prev = run.res[ex.id];
    if (prev && prev.score != null) {
      // ya entregado (o visto la solución): no se vuelve a responder; se muestra el resultado guardado
      const ok = UTN.aprobado(prev.score);
      host.innerHTML = `<article class="excard"><header class="ex-h"><span class="ex-type">${esc(ex.famTitle)}</span><span class="pill ${ok ? 'ok' : 'bad'}">${ok ? 'resuelto' : 'a repasar'}</span></header>
        <div class="ex-q">${ex.q || ''}</div><div class="ex-body"></div>
        <div class="result ${UTN.resCls(prev.score)}"><div class="res-h">Entregado: ${Math.round(prev.score * 100)} % bien</div>${prev.ms != null ? `<p class="res-t">⏱ Tardaste ${fmtT(prev.ms)} en este ejercicio</p>` : ''}${ex.explain ? `<div class="explain">${ex.explain}</div>` : ''}</div></article>`;
      const body = host.querySelector('.ex-body');
      UTN.renderers[ex.type](ex, body, { exam: true, finish: () => {} });
      // volver a poner las respuestas que escribiste
      const saved = run.ans[ex.id];
      if (saved) {
        Array.from(body.querySelectorAll('input, .seg')).forEach((el, i) => {
          const v = saved[i];
          if (el.tagName === 'INPUT') el.value = v == null ? '' : v;
          else if (v >= 0) {
            const b = el.querySelectorAll('button')[v];
            if (b) b.classList.add('on');
          }
        });
      }
      body.querySelectorAll('input, button').forEach((x) => (x.disabled = true));
      V.hlIn(host);
      typesetIn(host);
    } else {
      mountPractice(host, ex, { subj: s.id, stage: 'sim-' + lvl, num: idx + 1, of: exs.length, onNext: () => nav(1), run });
    }
  }
  function examView(s, real, sim) {
    const E = sim ? UTN.simulacros[s.id].levels[sim.lvl] : real ? s.realExam : s.exam;
    const all = sim
      ? UTN.simExercises(sim.lvl, sim.seed).map((ex) => ({ ex, st: { id: 'sim-' + sim.lvl, title: ex.famTitle } }))
      : s.stages.filter((st) => (real ? st.id === E.stage : !st.tool && !st.project && !/-real$/.test(st.id))).flatMap((st) => st.exercises.map((ex) => ({ ex, st }))).filter((x) => !E.types || E.types.includes(x.ex.type));
    const ers = UTN.shuffle(all.filter((x) => x.ex.type === 'er'));
    const rest = UTN.shuffle(all.filter((x) => x.ex.type !== 'er'));
    let pick = [];
    if (ers.length) pick.push(ers[0]);
    pick = rest.slice(0, E.pick - pick.length).concat(pick);
    const run = sim ? simRun(s, sim.lvl, sim.seed) : null;
    let lastCp = Date.now();
    app.innerHTML = `<div class="exambar"><span><b>${esc(E.title)}</b> · ${pick.length} ejercicios</span><span class="clock" id="clock">${E.minutes}:00</span>${run ? '<span class="sw">⏱ <b id="sw">0:00</b></span>' : ''}<button type="button" class="btn" data-submit>Entregar</button>${sim ? '<button type="button" class="btn ghost sm" data-restart>🔄 Otros ejercicios</button>' : ''}</div>
      <nav class="crumbs"><button type="button" class="link" data-back>← Abandonar</button></nav>
      <div class="exam-score" hidden></div>
      <ol class="examlist"></ol>`;
    const list = app.querySelector('.examlist');
    const apis = pick.map((x, i) => {
      const ex = instance(x.ex);
      const li = document.createElement('li');
      li.className = 'excard exam';
      li.innerHTML = `<header class="ex-h"><span class="ex-n">${i + 1}</span><span class="ex-type">${TYPE[ex.type]}</span><span class="note">${esc(x.st.title)}</span></header><div class="ex-q">${ex.q || ''}</div>${ex.mock ? V.mock(ex.mock) : ''}${ex.viz ? V.render(ex.viz) : ''}<div class="ex-body"></div><div class="result"></div>`;
      list.appendChild(li);
      V.hlIn(li);
      const api = UTN.renderers[ex.type](ex, li.querySelector('.ex-body'), { exam: true, finish: () => {} });
      if (run) {
        // entrega por ejercicio: el tiempo es desde la entrega anterior (o desde el inicio)
        li.querySelector('.result').insertAdjacentHTML('beforebegin', '<div class="deliver"><button type="button" class="btn sm" data-deliver>Entregar esta respuesta</button><span class="note dtime"></span></div>');
        li.querySelector('[data-deliver]').addEventListener('click', (e) => {
          if (run.res[ex.id] && run.res[ex.id].ms != null) return;
          const now = Date.now(),
            ms = now - lastCp;
          lastCp = now;
          run.res[ex.id] = Object.assign(run.res[ex.id] || {}, { ms, famTitle: ex.famTitle });
          li.querySelectorAll('.ex-body input, .ex-body button').forEach((x) => (x.disabled = true));
          e.currentTarget.disabled = true;
          e.currentTarget.textContent = '✓ Entregada';
          li.querySelector('.dtime').textContent = `Tardaste ${fmtT(ms)} en este ejercicio`;
        });
      }
      return { api, ex, src: x, li };
    });
    let submitted = false;
    const end = Date.now() + E.minutes * 60000;
    const clock = app.querySelector('#clock');
    timer = setInterval(() => {
      const left = Math.max(0, end - Date.now());
      const m = Math.floor(left / 60000),
        sec = Math.floor((left % 60000) / 1000);
      clock.textContent = `${m}:${String(sec).padStart(2, '0')}`;
      clock.classList.toggle('low', left < 5 * 60000);
      if (run) app.querySelector('#sw').textContent = fmtT(Date.now() - run.t0);
      if (!left) submit();
    }, 500);
    async function submit() {
      if (submitted) return;
      submitted = true;
      stopTimer();
      const sbtn = app.querySelector('[data-submit]');
      sbtn.disabled = true;
      sbtn.textContent = 'Corrigiendo…';
      const pend = [];
      const results = [];
      for (const a of apis) {
        const r = a.api.long ? await a.api.gradeAsync() : a.api.grade();
        if (r === null) pend.push(a);
        results.push(r);
      }
      if (pend.length) {
        // sin IA: autoevaluación de las consignas largas antes de calcular la nota
        pend.forEach((a) => a.api.reveal());
        sbtn.disabled = false;
        sbtn.textContent = 'Calcular nota';
        const sc0 = app.querySelector('.exam-score');
        sc0.hidden = false;
        sc0.innerHTML = '<div><h2>Autoevaluate</h2><p>No hay IA disponible. En cada consigna marcá los puntos de la rúbrica que tu respuesta cumple, comparando con la respuesta modelo. Después tocá “Calcular nota”.</p></div>';
        window.scrollTo({ top: 0 });
        sbtn.onclick = () => finish(results.map((r, i) => r || apis[i].api.grade()), true);
        return;
      }
      finish(results, false);
    }
    function finish(results, selfDone) {
      let sum = 0;
      apis.forEach((a, i) => {
        const r = results[i];
        sum += r.score;
        if (!(a.api.long && selfDone)) a.api.reveal && a.api.reveal();
        const res = a.li.querySelector('.result');
        const ok = UTN.aprobado(r.score);
        const full = r.score >= 0.999;
        res.className = 'result ' + UTN.resCls(r.score);
        res.innerHTML = `<div class="res-h">${full ? '✓ Correcto' : `${ok ? '✓ ' : ''}${Math.round(r.score * 100)}%`}</div>${!full && r.detail ? '<p class="res-d">' + esc(r.detail) + '</p>' : ''}${a.ex.explain ? '<div class="explain">' + a.ex.explain + '</div>' : ''}`;
        V.hlIn(res);
        typesetIn(res);
        const m = { subj: s.id, stage: a.src.st.id };
        if (!ok) UTN.record(a.src.ex, m, r.score, '[simulacro] ' + (r.detail || ''));
        else UTN.logNota(a.src.ex, m, r.score, '[simulacro] ' + (r.detail || ''));
      });
      const score = (sum / apis.length) * 10;
      P.exams.push({ subj: s.id, score, when: Date.now() });
      UTN.save();
      topbar();
      const sc = app.querySelector('.exam-score');
      sc.hidden = false;
      sc.innerHTML = `<div class="grade ${UTN.notaCls(score)}"><span>${UTN.fmt(score, 1)}</span><small>/ 10</small></div><div><h2>${score >= 8 ? 'Muy bien' : score >= 6 ? 'Aprobado' : score >= 4 ? 'Cerca: te falta poco' : 'Todavía no'}</h2><p>${score >= 6 ? 'Revisá igual las correcciones de abajo: lo que falló quedó en tu cuaderno de errores.' : 'Mirá las correcciones de abajo y practicá las etapas donde fallaste. Todo lo incorrecto quedó en tu cuaderno de errores.'}</p><button type="button" class="btn" data-again>Otro simulacro</button></div>`;
      sc.querySelector('[data-again]').addEventListener('click', () => go(sim ? { name: 'sim', subj: s.id, lvl: sim.lvl, seed: rndSeed() } : { name: 'exam', subj: s.id, real }, false));
      if (run) {
        run.end = Date.now();
        apis.forEach((a, i) => {
          run.res[a.ex.id] = Object.assign(run.res[a.ex.id] || {}, { score: results[i].score, famTitle: a.ex.famTitle });
        });
        const sc2 = app.querySelector('.exam-score');
        sc2.insertAdjacentHTML('beforeend', `<div class="hscroll">${simReport(apis.map((a) => a.ex), run, false)}</div>`);
      }
      const sb = app.querySelector('[data-submit]');
      sb.disabled = true;
      sb.textContent = 'Entregado';
      sb.onclick = null;
      window.scrollTo({ top: 0 });
    }
    app.querySelector('[data-submit]').onclick = submit;
    const rs = app.querySelector('[data-restart]');
    if (rs) rs.addEventListener('click', () => go({ name: 'sim', subj: s.id, lvl: sim.lvl, seed: rndSeed(), idx: 0 }, false));
    app.querySelector('[data-back]').addEventListener('click', () => go({ name: 'subject', subj: s.id }, false));
  }

  /* ---------- memoria: repaso espaciado de temas (etapas) ----------
   * Un tema (etapa) entra a la memoria cuando resolvés todos sus ejercicios.
   * Repasarlo es una prueba corta; la nota mueve su próximo repaso (SM-2). */
  const STGS = [];
  UTN.subjects.forEach((s) => s.stages.forEach((st, i) => STGS.push({ s, st, i })));
  const STG = Object.fromEntries(STGS.map((x) => [x.st.id, x]));
  /* vuelve a armar los índices cuando se suman o borran temas propios (js/mistemas.js); se modifican en el lugar */
  const reindexar = () => {
    Object.keys(IDX).forEach((k) => delete IDX[k]);
    UTN.subjects.sort((a, b) => rank(a.id) - rank(b.id));
    UTN.subjects.forEach((s) => s.stages.forEach((st) => st.exercises.forEach((ex) => (IDX[ex.id] = { ex, s, st }))));
    STGS.length = 0;
    UTN.subjects.forEach((s) => s.stages.forEach((st, i) => STGS.push({ s, st, i })));
    Object.keys(STG).forEach((k) => delete STG[k]);
    STGS.forEach((x) => (STG[x.st.id] = x));
  };
  const SRS = UTN.SRS;
  const memCovered = (st) => {
    const r = stageStats(st);
    return r.n > 0 && r.ok === r.n;
  };
  /* crea la memoria del tema la primera vez que queda cubierto */
  const memSrs = (st) => {
    if (!memCovered(st)) return null;
    if (!P.srs[st.id]) {
      P.srs[st.id] = SRS.nuevo(st.level);
      UTN.save();
    }
    return P.srs[st.id];
  };
  const memOlvidado = (st) => !!(P.srs[st.id] && P.srs[st.id].olv);
  const pausada = (x) => UTN.learn && UTN.learn.pausada(x.s.id);
  const memDue = () =>
    STGS.filter((x) => memCovered(x.st) && !memOlvidado(x.st) && !pausada(x) && SRS.vencido(memSrs(x.st)))
      .sort((a, b) => SRS.urgencia(memSrs(b.st), b.st.level) - SRS.urgencia(memSrs(a.st), a.st.level));
  const memOlvidados = () => STGS.filter((x) => memCovered(x.st) && memOlvidado(x.st));
  /* cubiertos que más se están borrando: se pueden repasar por adelantado */
  const memAdelantables = () =>
    STGS.filter((x) => memCovered(x.st) && !memOlvidado(x.st) && !pausada(x) && !SRS.vencido(memSrs(x.st)))
      .sort((a, b) => (SRS.retencion(memSrs(a.st)) ?? 0) - (SRS.retencion(memSrs(b.st)) ?? 0));
  /* próximo tema de cada materia: primero las que ya están en marcha */
  const memNuevos = () => {
    const out = [];
    UTN.subjects.forEach((s) => {
      if (UTN.learn && UTN.learn.pausada(s.id)) return;
      const next = s.stages.findIndex((st) => !memCovered(st));
      if (next < 0) return;
      const started = s.stages.some((st) => stageStats(st).tried > 0);
      out.push({ s, st: s.stages[next], i: next, started });
    });
    return out.sort((a, b) => b.started - a.started);
  };
  const memEstado = (st) => {
    const r = stageStats(st);
    if (!r.tried) return { tono: 'nuevo', txt: 'Sin empezar' };
    if (!memCovered(st)) return { tono: 'curso', txt: r.ok + ' de ' + r.n + ' resueltos' };
    if (memOlvidado(st)) return { tono: 'olvidado', txt: 'Olvidado · releer' };
    const s = memSrs(st);
    const pct = Math.round(SRS.retencion(s) * 100);
    const f = SRS.faltan(s);
    if (f <= 0) return { tono: 'vence', txt: pct + '% · toca repasar' };
    return { tono: 'fresco', txt: pct + '% · próximo en ' + f + (f === 1 ? ' día' : ' días') };
  };
  const plural = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');

  /* panel de inicio: lo que toca hoy */
  function memHoyHTML() {
    const L = UTN.learn;
    const venc = memDue();
    const carga = L.carga(7);
    let html = '<section class="repasobar"><div class="rbmain">';
    if (venc.length) {
      const top = venc[0];
      html += `<span class="eyebrow">${plural(venc.length, 'tema')} para repasar hoy</span>
        <h2>${esc(top.st.title)}</h2>
        <p class="rbwhy">${esc(top.s.short)} · ${Math.round(SRS.retencion(memSrs(top.st)) * 100)}% de retención · mañana vencen ${carga[1]} más</p>`;
    } else {
      const nuevos = memNuevos();
      html += '<span class="eyebrow">Nada vencido hoy</span>';
      html += nuevos.length ? `<h2>Hora de algo nuevo</h2><p class="rbwhy">${esc(nuevos[0].s.short)} · ${esc(nuevos[0].st.title)}</p>` : '<h2>Todo al día</h2>';
    }
    html += `<div class="rbacts"><button type="button" class="btn big" data-act="hoy">🎯 Armar mi plan de hoy</button>`;
    if (venc.length) html += `<button type="button" class="btn ghost" data-act="repasar" data-st="${esc(venc[0].st.id)}">Repasar el más urgente</button>`;
    html += '<button type="button" class="btn ghost" data-act="pend">Ver pendientes</button></div>';
    return html + '</div></section>';
  }

  function pendItem(x, acciones) {
    const e = memEstado(x.st);
    return `<li class="pitem"><div class="pmain"><b>${esc(x.st.title)}</b>
      <small>${esc(x.s.short)} · <span class="ptag ${e.tono}">${esc(e.txt)}</span></small></div>
      <div class="pacts">${acciones}</div></li>`;
  }
  const pendAcc = (x, repasar) =>
    (repasar ? `<button type="button" class="btn sm" data-act="repasar" data-st="${esc(x.st.id)}">Repasar</button>` : '') +
    `<button type="button" class="btn sm ghost" data-act="estudiar" data-s="${esc(x.s.id)}" data-i="${x.i}">Ver etapa</button>` +
    (repasar ? `<button type="button" class="btn sm ghost" data-act="olvidar" data-st="${esc(x.st.id)}">No me acuerdo</button>` : '');

  function pendSection(titulo, lista, repasar, vacio) {
    if (!lista.length) return vacio ? `<section class="sec"><h2>${titulo}</h2><p class="note">${vacio}</p></section>` : '';
    return `<section class="sec"><div class="sechead"><h2>${titulo}</h2><span class="cnt">${lista.length}</span></div>
      <ul class="plist">${lista.map((x) => pendItem(x, pendAcc(x, repasar))).join('')}</ul></section>`;
  }

  function pendientesView() {
    const venc = memDue(),
      olv = memOlvidados(),
      adel = memAdelantables(),
      nuevos = memNuevos().map((n) => ({ s: n.s, st: n.st, i: n.i }));
    let html = `<nav class="crumbs"><button type="button" class="link" data-back>← Inicio</button></nav>
      <header class="shead"><p class="eyebrow">Memoria</p><h1>Pendientes</h1><p class="lead">Lo que ya estudiaste y se está olvidando, lo que toca repasar y lo que te falta empezar.</p></header>`;
    html += pendSection('Para repasar hoy', venc, true, 'Nada vencido. Bien.');
    html += pendSection('Olvidados · releer', olv, false, '');
    html += pendSection('Repasar por adelantado', adel, true, '');
    html += pendSection('Para estudiar algo nuevo', nuevos, false, 'No te queda nada por estudiar.');
    const enPausa = STGS.filter((x) => UTN.learn.pausada(x.s.id) && memCovered(x.st)).length;
    if (enPausa) html += `<p class="aviso">⏸ ${plural(enPausa, 'tema')} de materias en pausa no se muestran acá ni se te recomiendan. Su memoria sigue corriendo: reactivalas en Ajustes cuando quieras retomarlas.</p>`;
    app.innerHTML = html;
    app.querySelector('[data-back]').addEventListener('click', back);
  }

  /* repaso: 6 ejercicios al azar del tema, sin mini-lección ni pistas por defecto.
     foco 'debiles' (botón Reforzar): solo los ejercicios fallados o pendientes del tema, no la unidad entera */
  function repasoView(stId, foco) {
    const { s, st } = STG[stId];
    const debiles = foco === 'debiles' ? UTN.learn.flojosTema(st) : [];
    const selectivo = debiles.length > 0;
    const pick = UTN.learn.elegir(selectivo ? debiles : st.exercises, 6); // más peso a lo que más fallás y a lo que hace más que no ves
    const scores = [];
    app.innerHTML = `<nav class="crumbs"><button type="button" class="link" data-back>← Inicio</button></nav>
      <header class="stghead"><p class="eyebrow">${selectivo ? 'Reforzar' : 'Repaso'} · ${esc(s.short)}</p><h1>${esc(st.title)}</h1>
      <p class="lead">${selectivo ? `Solo lo flojo: ${pick.length} ejercicio${pick.length === 1 ? '' : 's'} que fallaste o tenés pendiente${pick.length === 1 ? '' : 's'}${debiles.length > pick.length ? ` (de ${debiles.length}; los demás salen en el próximo refuerzo)` : ''}, sin repetir lo que ya sabés,` : `${pick.length} ejercicios (los que más te cuestan tienen más chance de salir)`} y una explicación final. Marcá qué tan seguro estás; las pistas bajan la nota. Tu nota decide cuándo vuelve a tocar este tema.</p></header>
      <div class="rep-intro"><button type="button" class="btn big" data-start>Empezar repaso</button>
      <button type="button" class="btn ghost" data-forget>No me acuerdo nada</button></div>
      <div id="player"></div><div class="rep-sum" hidden></div>`;
    app.querySelector('[data-back]').addEventListener('click', () => go({ name: 'home' }, false));
    app.querySelector('[data-forget]').addEventListener('click', () => {
      P.srs[st.id] = SRS.olvidar(memSrs(st));
      UTN.save();
      go({ name: 'pendientes' }, false);
    });
    app.querySelector('[data-start]').addEventListener('click', (e) => {
      e.currentTarget.parentElement.hidden = true;
      run(0);
    });
    function run(i) {
      mountPractice(document.getElementById('player'), pick[i], {
        subj: s.id,
        stage: st.id,
        num: i + 1,
        of: pick.length,
        needConf: true,
        hintPenalty: true,
        guessPenalty: true,
        nextLabel: i + 1 < pick.length ? 'Siguiente →' : 'Seguir ✓',
        onGrade: (sc) => scores.push(sc),
        onNext: () => (i + 1 < pick.length ? run(i + 1) : cierre()),
        onUpdate: () => {}
      });
    }
    /* última parte: explicar con tus palabras / pregunta nueva (recordar de memoria > reconocer) */
    function cierre() {
      const pl = document.getElementById('player');
      pl.innerHTML = '';
      UTN.views.explicar(pl, st, (sc) => finish(sc));
    }
    function finish(extra) {
      let nota = (scores.reduce((a, b) => a + b, 0) / scores.length) * 10;
      if (extra != null) nota = nota * 0.7 + extra * 10 * 0.3;
      const next = SRS.calificar(memSrs(st), SRS.notaAq(nota));
      const hoyOk = !!next.hoyOk;
      if (!hoyOk) P.srs[st.id] = next;
      UTN.logDay('rev');
      UTN.save();
      document.getElementById('player').innerHTML = '';
      const dias = SRS.faltan(P.srs[st.id]);
      const sum = app.querySelector('.rep-sum');
      sum.hidden = false;
      sum.innerHTML = `<div class="grade ${UTN.notaCls(nota)}"><span>${UTN.fmt(nota, 1)}</span><small>/ 10</small></div>
        <div><h2>${nota >= 8 ? 'Muy bien' : nota >= 6 ? 'Bien' : nota >= 4 ? 'A medias: conviene reforzarlo' : 'Hay que reforzarlo'}</h2>
        <p>${hoyOk ? 'Lo estudiaste hoy: acertarlo hoy no cuenta como repaso. Vuelve a contar mañana.' : `Vuelve a tocar en ${dias} ${dias === 1 ? 'día' : 'días'}.`}</p>
        <p><button type="button" class="btn" data-home>Volver al inicio</button></p></div>`;
      sum.querySelector('[data-home]').addEventListener('click', () => go({ name: 'home' }, false));
      topbar();
      window.scrollTo({ top: 0 });
    }
  }

  /* acciones de las tarjetas de memoria (inicio y pendientes) */
  app.addEventListener('click', (e) => {
    const b = e.target.closest('[data-act]');
    if (!b || !app.contains(b)) return;
    const a = b.dataset.act;
    if (a === 'pend') go({ name: 'pendientes' });
    if (a === 'hoy') go({ name: 'hoy' });
    if (a === 'repasar') go({ name: 'repaso', subj: STG[b.dataset.st].s.id, stage: b.dataset.st });
    if (a === 'empezar' || a === 'estudiar') {
      const s = subj(b.dataset.s);
      go({ name: 'stage', subj: s.id, stage: +b.dataset.i, idx: firstPending(s.stages[+b.dataset.i]) });
    }
    if (a === 'olvidar') {
      const st = STG[b.dataset.st].st;
      P.srs[st.id] = SRS.olvidar(memSrs(st));
      UTN.save();
      render();
    }
  });
  document.getElementById('goPend').addEventListener('click', () => go({ name: 'pendientes' }));
  document.getElementById('goHoy').addEventListener('click', () => go({ name: 'hoy' }));
  document.getElementById('goBuscar').addEventListener('click', () => go({ name: 'buscar' }));
  document.getElementById('goProg').addEventListener('click', () => go({ name: 'progreso' }));
  document.getElementById('goAj').addEventListener('click', () => go({ name: 'ajustes' }));

  /* lo que usan los módulos nuevos (aprender.js / vistas.js) */
  UTN.app = { host: app, go, back, render, topbar, vista: () => view, STGS, STG, IDX, subj, subjects: () => UTN.subjects, areas: areasNow, areaDe, stageStats, memCovered, memSrs, memDue, memAdelantables, memEstado, reindexar, mountPractice, firstPending, typeset: typesetIn, LEVEL, TYPE };

  /* ---------- arranque ---------- */
  document.getElementById('goHome').addEventListener('click', () => go({ name: 'home' }));
  document.getElementById('goErrors').addEventListener('click', () => go({ name: 'errors' }));
  document.getElementById('goAi').addEventListener('click', () => {
    const d = document.getElementById('aiDlg');
    d.hidden = !d.hidden;
    let own = false;
    try {
      own = !!localStorage.getItem('parcialario-ia-key');
    } catch (e) {}
    d.querySelector('.ai-status').textContent = UTN.ai.available() ? (own ? 'IA activa con la clave que guardaste.' : 'IA activa (clave incluida en esta copia).') : 'Sin clave: las consignas a desarrollar se autoevalúan con rúbrica.';
  });
  document.getElementById('aiSave').addEventListener('click', () => {
    UTN.ai.setKey(document.getElementById('aiKey').value.trim());
    document.getElementById('aiKey').value = '';
    document.getElementById('aiDlg').hidden = true;
    render();
  });
  document.getElementById('aiClose').addEventListener('click', () => (document.getElementById('aiDlg').hidden = true));
  const themeBtn = document.getElementById('theme');
  const setTheme = (t) => {
    if (t) document.documentElement.setAttribute('data-theme', t);
    else document.documentElement.removeAttribute('data-theme');
    try {
      localStorage.setItem('parcialario-theme', t || '');
    } catch (e) {}
  };
  try {
    const t = localStorage.getItem('parcialario-theme');
    if (t) setTheme(t);
  } catch (e) {}
  themeBtn.addEventListener('click', () => {
    const cur = document.documentElement.getAttribute('data-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    setTheme(cur === 'dark' ? 'light' : 'dark');
  });
  const hot = window.claude && window.claude.hot;
  if (hot && hot.snapshot) hot.snapshot(() => ({ view }));
  const start = (d) => {
    if (d && d.view) view = d.view;
    render();
  };
  if (hot && hot.ready) hot.ready(start);
  else start((hot && hot.data) || {});

  /* ── sync dialog ── */
  document.getElementById('goSync').addEventListener('click', () => {
    if (UTN.openSyncDialog) UTN.openSyncDialog();
  });
  if (UTN.initSyncUI) UTN.initSyncUI();
})();
