/* Herramientas para aprender "de todo" conectado:
   🔗 Conexiones entre temas de distintas materias (data/conexiones.js) · 🧩 Puentes: explicar cómo se relacionan dos temas
   🔍 Buscador en todo el contenido · 🎲 Sorprendeme: un tema nuevo listo para empezar · 📔 Diario de aprendizaje.
   Se enchufa como vistas (UTN.views) y agrega piezas a la pantalla de inicio y a cada tema. */
(function () {
  const UTN = window.UTN,
    esc = UTN.esc,
    P = UTN.progress,
    L = UTN.learn;
  const A = () => UTN.app;
  const go = (v, push) => A().go(v, push);
  const V = UTN.views;
  const C = (UTN.conecta = {});
  P.diario = P.diario || [];
  P.puentes = P.puentes || {};
  const plano = (h) => String(h || '').replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/g, ' ').replace(/\s+/g, ' ').trim();
  const sinTildes = (t) => String(t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const crumbs = (txt) => `<nav class="crumbs"><button type="button" class="link" data-back>← ${esc(txt || 'Inicio')}</button></nav>`;
  const bindBack = (root) => {
    const b = root.querySelector('[data-back]');
    if (b) b.onclick = () => A().back();
  };
  const stg = (id) => A().STG[id];
  const abrir = (id) => {
    const x = stg(id);
    if (!x) return;
    go({ name: 'stage', subj: x.s.id, stage: x.s.stages.indexOf(x.st), idx: A().firstPending(x.st) });
  };
  const chip = (x) => `<span class="cx-sub" style="--c:var(--c-${x.s.color})">${esc(x.s.short)}</span>`;
  const keyP = (a, b) => [a, b].sort().join('|');

  /* ---------- conexiones ---------- */
  C.lista = () => (UTN.conexiones || []).filter((c) => stg(c[0]) && stg(c[1]));
  C.de = (id) =>
    C.lista()
      .filter((c) => c[0] === id || c[1] === id)
      .map((c) => ({ otro: c[0] === id ? c[1] : c[0], why: c[2], key: keyP(c[0], c[1]) }));

  /* bloque al pie de cada tema */
  C.stageHTML = (st) => {
    const l = C.de(st.id);
    if (!l.length) return '';
    return `<details class="notesbox cx-box" open><summary>🔗 Este tema se conecta con… <small>(${l.length})</small></summary>
      <p class="note">La misma idea vista desde otra materia. Conectar temas es de lo que más ayuda a recordar y a entender.</p>
      <ul class="cx-list">${l
        .map((c) => {
          const x = stg(c.otro);
          const pz = P.puentes[c.key];
          return `<li><div><button type="button" class="link" data-cx="ir" data-id="${esc(c.otro)}"><b>${esc(x.st.title)}</b></button> ${chip(x)}<br><small>${esc(c.why)}</small></div><button type="button" class="btn sm ghost" data-cx="puente" data-a="${esc(st.id)}" data-b="${esc(c.otro)}" title="Explicá con tus palabras cómo se relacionan">🧩 ${pz ? 'Explicar de nuevo' : 'Explicá la conexión'}</button></li>`;
        })
        .join('')}</ul></details>`;
  };
  C.bind = (root) => {
    root.querySelectorAll('[data-cx]').forEach((b) => {
      if (b.dataset.cx === 'ir') b.onclick = () => abrir(b.dataset.id);
      if (b.dataset.cx === 'puente') b.onclick = () => go({ name: 'puente', a: b.dataset.a, b: b.dataset.b });
    });
  };

  /* pantalla con todas las conexiones, filtrable por materia */
  V.conexiones = (v) => {
    const el = A().host;
    const all = C.lista();
    const subs = [...new Set(all.flatMap((c) => [stg(c[0]).s, stg(c[1]).s]))].sort((a, b) => UTN.subjects.indexOf(a) - UTN.subjects.indexOf(b));
    const f = v.f || '';
    const vis = f ? all.filter((c) => stg(c[0]).s.id === f || stg(c[1]).s.id === f) : all;
    const hechos = all.filter((c) => P.puentes[keyP(c[0], c[1])]).length;
    el.innerHTML = `${crumbs()}<header class="stghead"><p class="eyebrow">Herramienta</p><h1>🔗 Conexiones entre materias</h1>
      <p class="lead">${all.length} lugares donde una idea aparece en dos materias. Un tema conectado con otros se recuerda mejor y se entiende más hondo. Tocá 🧩 para explicar una conexión con tus palabras.</p>
      <p class="note">Puentes explicados: <b>${hechos}</b> de ${all.length}.</p></header>
      <p class="cx-filtro"><label>Materia: <select data-f><option value="">Todas</option>${subs.map((s) => `<option value="${esc(s.id)}"${s.id === f ? ' selected' : ''}>${esc(s.short)}</option>`).join('')}</select></label> <button type="button" class="btn sm" data-azar>🧩 Un puente al azar</button></p>
      <ul class="cx-list cx-all">${vis
        .map((c) => {
          const a = stg(c[0]),
            b = stg(c[1]);
          const pz = P.puentes[keyP(c[0], c[1])];
          return `<li><div><button type="button" class="link" data-cx="ir" data-id="${esc(c[0])}">${esc(a.st.title)}</button> ${chip(a)} <span class="cx-arr">⟷</span> <button type="button" class="link" data-cx="ir" data-id="${esc(c[1])}">${esc(b.st.title)}</button> ${chip(b)}<br><small>${esc(c[2])}</small>${pz ? ` <small class="pill ok">🧩 ${UTN.fmt(pz.sc * 10, 0)}/10</small>` : ''}</div><button type="button" class="btn sm ghost" data-cx="puente" data-a="${esc(c[0])}" data-b="${esc(c[1])}">🧩</button></li>`;
        })
        .join('')}</ul>`;
    bindBack(el);
    C.bind(el);
    el.querySelector('[data-f]').onchange = (e) => go({ name: 'conexiones', f: e.target.value, keep: true }, false);
    el.querySelector('[data-azar]').onclick = () => C.puenteAzar(vis);
  };

  /* elige una conexión: primero las que tienen al menos un tema visto y no se explicaron, o se explicaron hace más tiempo */
  C.puenteAzar = (lista) => {
    const l = (lista || C.lista()).slice();
    if (!l.length) return;
    const visto = (id) => !!P.seen[id];
    const peso = (c) => {
      const pz = P.puentes[keyP(c[0], c[1])];
      let w = (visto(c[0]) ? 2 : 0.3) + (visto(c[1]) ? 2 : 0.3);
      if (pz) w *= Math.min(1, (Date.now() - pz.when) / (14 * 864e5)) * (1.2 - pz.sc) + 0.05;
      return w;
    };
    let tot = l.reduce((t, c) => t + peso(c), 0),
      r = Math.random() * tot;
    const c = l.find((x) => (r -= peso(x)) <= 0) || l[0];
    go({ name: 'puente', a: c[0], b: c[1] });
  };

  /* 🧩 puente: explicar cómo se relacionan dos temas, después ver la clave y autoevaluarse (o la IA) */
  V.puente = (v) => {
    const el = A().host;
    const a = stg(v.a),
      b = stg(v.b);
    if (!a || !b) return go({ name: 'conexiones' }, false);
    const c = C.lista().find((x) => keyP(x[0], x[1]) === keyP(v.a, v.b));
    const why = c ? c[2] : '';
    const key = keyP(v.a, v.b);
    const prev = P.puentes[key];
    el.innerHTML = `${crumbs('Volver')}<header class="stghead"><p class="eyebrow">🧩 Puente entre materias</p><h1>¿Qué tienen que ver?</h1>
      <p class="lead"><b>${esc(a.st.title)}</b> ${chip(a)} <span class="cx-arr">⟷</span> <b>${esc(b.st.title)}</b> ${chip(b)}</p></header>
      <section class="feyn"><p>Explicá con tus palabras <b>qué idea comparten</b> estos dos temas, con un ejemplo. No tiene que ser perfecto: el esfuerzo de conectar es lo que fija.</p>
      ${prev ? `<p class="note">La última vez (${new Date(prev.when).toLocaleDateString('es-AR')}) escribiste: <i>${esc(prev.txt.slice(0, 220))}${prev.txt.length > 220 ? '…' : ''}</i></p>` : ''}
      <textarea rows="6" class="essay-in" placeholder="Los dos hablan de… por ejemplo…"></textarea>
      <p class="feyn-btns"><button type="button" class="btn" data-ok>Ver la clave</button> <button type="button" class="btn ghost" data-lec>Repasar las dos lecciones</button></p>
      <div class="pz-lec" hidden></div><div class="feyn-out"></div></section>`;
    bindBack(el);
    const out = el.querySelector('.feyn-out'),
      ta = el.querySelector('textarea');
    el.querySelector('[data-lec]').onclick = (e) => {
      const box = el.querySelector('.pz-lec');
      box.hidden = !box.hidden;
      if (!box.innerHTML)
        box.innerHTML = [a, b].map((x) => `<details class="lesson"><summary>${esc(x.s.short)} · ${esc(x.st.title)}</summary><div class="lesson-b">${x.st.lesson || '<p>(sin mini-lección)</p>'}</div></details>`).join('');
      A().typeset && A().typeset(box);
      e.currentTarget.textContent = box.hidden ? 'Repasar las dos lecciones' : 'Ocultar lecciones';
    };
    const guardar = (sc) => {
      P.puentes[key] = { sc, when: Date.now(), txt: ta.value.trim().slice(0, 1200) };
      P.xp += Math.round(5 + sc * 10);
      UTN.save();
      A().topbar();
      out.insertAdjacentHTML('beforeend', `<p class="ok-msg">Guardado (+${Math.round(5 + sc * 10)} xp). <button type="button" class="btn sm" data-otro>🧩 Otro puente</button> <button type="button" class="btn sm ghost" data-todas>Ver todas las conexiones</button></p>`);
      out.querySelector('[data-otro]').onclick = () => C.puenteAzar();
      out.querySelector('[data-todas]').onclick = () => go({ name: 'conexiones' });
    };
    el.querySelector('[data-ok]').onclick = async (ev) => {
      const txt = ta.value.trim();
      if (txt.split(/\s+/).length < 6) return (out.innerHTML = '<p class="err">Escribí al menos una frase: aunque no estés seguro, intentarlo es lo que sirve.</p>');
      ev.target.disabled = true;
      ta.readOnly = true;
      if (UTN.ai && UTN.ai.available() && UTN.ai.corregirLibre) {
        out.innerHTML = '<p class="ai-wait">🤖 Leyendo tu conexión…</p>';
        try {
          const r = await UTN.ai.corregirLibre(a.st, `¿Qué relación hay entre «${a.st.title}» (${a.s.name}) y «${b.st.title}» (${b.s.name})?`, [why, 'Da un ejemplo concreto'], txt);
          const sc = Math.max(0, Math.min(1, (Number(r.nota) || 0) / 10));
          out.innerHTML = `<div class="ai-res"><div class="ai-h"><span class="ai-badge">IA</span> Nota: <b>${UTN.fmt(sc * 10, 1)}</b>/10</div><p>${esc(r.devolucion || '')}</p>${r.falta ? `<p><b>Te faltó:</b> ${esc(r.falta)}</p>` : ''}</div><p class="note"><b>Clave:</b> ${esc(why)}</p>`;
          return guardar(sc);
        } catch (e) {
          out.innerHTML = `<p class="note">No pude usar la IA (${esc(e.message)}). Autoevaluate:</p>`;
        }
      }
      out.insertAdjacentHTML('beforeend', `<div class="cx-clave"><b>La clave:</b> ${esc(why)}</div><p>¿Tu explicación iba por ahí?</p><p class="feyn-btns"><button type="button" class="btn" data-v="1">Sí, y con ejemplo</button> <button type="button" class="btn ghost" data-v="0.6">Más o menos</button> <button type="button" class="btn ghost" data-v="0.2">No la veía</button></p>`);
      out.querySelectorAll('[data-v]').forEach(
        (b) =>
          (b.onclick = () => {
            out.querySelectorAll('[data-v]').forEach((x) => (x.disabled = true));
            guardar(+b.dataset.v);
          })
      );
    };
  };

  /* ---------- 🔍 buscador ---------- */
  let indice = null;
  const armarIndice = () => {
    indice = [];
    UTN.subjects.forEach((s) =>
      s.stages.forEach((st) => {
        const ej = st.exercises.map((e) => plano(e.q) + ' ' + plano(e.explain)).join(' ');
        indice.push({ s, st, t: sinTildes(st.title), m: sinTildes(s.name + ' ' + s.short), l: sinTildes(plano(st.lesson)), e: sinTildes(ej), lesson: plano(st.lesson) });
      })
    );
    Object.entries(UTN.guides || {}).forEach(([sid, secs]) => {
      const s = UTN.subjects.find((x) => x.id === sid);
      if (!s) return;
      secs.forEach((g, i) => indice.push({ s, guia: g.id, gt: g.title, t: sinTildes(g.title || ''), m: sinTildes(s.name), l: sinTildes(plano(g.html || g.body || g.content || '')), e: '', lesson: plano(g.html || g.body || g.content || '') }));
    });
  };
  const fragmento = (txt, q) => {
    const n = sinTildes(txt),
      i = n.indexOf(q);
    if (i < 0) return esc(txt.slice(0, 140)) + (txt.length > 140 ? '…' : '');
    const a = Math.max(0, i - 60),
      b = Math.min(txt.length, i + q.length + 80);
    return (a ? '…' : '') + esc(txt.slice(a, i)) + '<mark>' + esc(txt.slice(i, i + q.length)) + '</mark>' + esc(txt.slice(i + q.length, b)) + (b < txt.length ? '…' : '');
  };
  C.buscar = (q) => {
    if (!indice) armarIndice();
    const words = sinTildes(q).split(/\s+/).filter((w) => w.length > 1);
    if (!words.length) return [];
    return indice
      .map((x) => {
        let sc = 0;
        for (const w of words) {
          const p = (x.t.includes(w) ? 10 : 0) + (x.m.includes(w) ? 4 : 0) + (x.l.includes(w) ? 3 : 0) + (x.e.includes(w) ? 1 : 0);
          if (!p) return null;
          sc += p;
        }
        return { x, sc };
      })
      .filter(Boolean)
      .sort((a, b) => b.sc - a.sc)
      .slice(0, 40);
  };
  V.buscar = (v) => {
    const el = A().host;
    el.innerHTML = `${crumbs()}<header class="stghead"><p class="eyebrow">Herramienta</p><h1>🔍 Buscar en todo</h1><p class="lead">Temas, lecciones, ejercicios y guías de todas las materias. Sin tildes ni mayúsculas.</p></header>
      <p><input type="search" class="srch" placeholder="Ej.: interés compuesto, recursión, mitocondria, phishing…" value="${esc(v.q || '')}" autocomplete="off"></p><div class="srch-res"></div>`;
    bindBack(el);
    const inp = el.querySelector('.srch'),
      res = el.querySelector('.srch-res');
    const pintar = () => {
      const q = inp.value.trim();
      view.q = q;
      if (q.length < 2) return (res.innerHTML = '<p class="note">Escribí al menos 2 letras.</p>');
      const r = C.buscar(q);
      const q0 = sinTildes(q).split(/\s+/).filter((w) => w.length > 1)[0] || '';
      res.innerHTML = r.length
        ? `<p class="note">${r.length}${r.length === 40 ? '+' : ''} resultado${r.length === 1 ? '' : 's'}</p><ul class="plist">${r
            .map(({ x }) => `<li class="pitem srch-it" data-sid="${esc(x.s.id)}" ${x.st ? `data-st="${esc(x.st.id)}"` : `data-g="${esc(x.guia)}"`}><div class="pmain"><b>${x.st ? esc(x.st.title) : '📖 ' + esc(x.gt)}</b><small>${esc(x.s.short)}${x.st ? ' · ' + L.ESTADOS[L.estado(x.st).k] : ' · guía'}</small><small class="srch-frag">${fragmento(x.lesson, q0)}</small></div></li>`)
            .join('')}</ul>`
        : `<p>No encontré nada con «${esc(q)}».</p><p class="note">¿Querés aprenderlo? Creá un tema propio con <button type="button" class="link" data-mis>➕ Mis temas</button> (la IA o cualquier chat te arma la lección y los ejercicios).</p>`;
      res.querySelectorAll('.srch-it').forEach(
        (li) =>
          (li.onclick = () => {
            if (li.dataset.st) abrir(li.dataset.st);
            else go({ name: 'guide', subj: li.dataset.sid, sec: li.dataset.g });
          })
      );
      const mb = res.querySelector('[data-mis]');
      if (mb) mb.onclick = () => go({ name: 'mistemas' });
    };
    const view = v;
    let t = 0;
    inp.oninput = () => {
      clearTimeout(t);
      t = setTimeout(pintar, 160);
    };
    pintar();
    inp.focus();
  };

  /* ---------- 🎲 sorprendeme: un tema que nunca abriste y cuya base ya tenés ---------- */
  C.sorpresa = () => {
    const cand = [];
    UTN.subjects.forEach((s) => {
      if (L.pausada(s.id)) return;
      s.stages.forEach((st) => {
        if (P.seen[st.id] || P.skip[st.id]) return;
        const n = L.nodo(s, st);
        const w = (n.k === 'listo' ? 3 : 0.4) * (L.interes(s.id) || 2) * (st.level === 1 ? 1.5 : 1);
        cand.push({ s, st, w });
      });
    });
    if (!cand.length) return UTN.motiva ? UTN.motiva.toast('🏆', 'Ya abriste todos los temas', 'Probá un 🧩 puente o creá un tema propio.') : null;
    let r = Math.random() * cand.reduce((t, c) => t + c.w, 0);
    const c = cand.find((x) => (r -= x.w) <= 0) || cand[0];
    go({ name: 'stage', subj: c.s.id, stage: c.s.stages.indexOf(c.st), idx: 0 });
  };

  /* ---------- 📔 diario de aprendizaje ---------- */
  const PREG = [
    ['aprendi', '¿Qué aprendí hoy?', 'Lo más importante, con tus palabras…'],
    ['costo', '¿Qué me costó o no entendí del todo?', 'Lo que todavía está flojo…'],
    ['conecte', '¿Con qué lo conecté (otra materia, algo de mi vida)?', 'Esto se parece a…'],
    ['pregunta', '¿Qué pregunta me quedó?', 'Me gustaría saber…']
  ];
  C.diarioHoy = () => P.diario.some((d) => d.d === UTN.hoy());
  V.diario = () => {
    const el = A().host;
    const hoy = P.diario.filter((d) => d.d === UTN.hoy()).slice(-1)[0];
    const dias = new Set(P.diario.map((d) => d.d)).size;
    el.innerHTML = `${crumbs()}<header class="stghead"><p class="eyebrow">Herramienta</p><h1>📔 Diario de aprendizaje</h1>
      <p class="lead">Dos minutos al terminar de estudiar. Escribir qué aprendiste es otra forma de recuperarlo, y anotar lo que te costó y tus preguntas te dice qué estudiar después.</p>
      <p class="note">${P.diario.length ? `${P.diario.length} entrada${P.diario.length === 1 ? '' : 's'} en ${dias} día${dias === 1 ? '' : 's'}.` : 'Todavía no escribiste ninguna entrada.'}</p></header>
      <section class="sec diario-form"><h2>${hoy ? 'Hoy ya escribiste: podés sumar otra' : 'Hoy'}</h2>
      ${PREG.map(([k, t, ph]) => `<label class="lbl">${t}</label><textarea rows="2" class="essay-in" data-k="${k}" placeholder="${ph}"></textarea>`).join('')}
      <p><button type="button" class="btn" data-save>Guardar entrada</button> <span class="note">Las preguntas que te queden las podés convertir en un tema propio en ➕ Mis temas.</span></p></section>
      <section class="sec"><h2>Entradas anteriores</h2>${
        P.diario.length
          ? '<ul class="diario-list">' +
            P.diario
              .slice()
              .reverse()
              .slice(0, 60)
              .map((d) => `<li><div class="d-h"><b>${new Date(d.when).toLocaleDateString('es-AR', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}</b> <button type="button" class="link d-del" data-del="${d.when}" title="Borrar esta entrada">borrar</button></div>${PREG.filter(([k]) => d[k]).map(([k, t]) => `<p><small>${t}</small><br>${esc(d[k])}</p>`).join('')}</li>`)
              .join('') +
            '</ul>'
          : '<p class="note">Acá van a aparecer tus entradas.</p>'
      }</section>`;
    bindBack(el);
    el.querySelector('[data-save]').onclick = () => {
      const e = { d: UTN.hoy(), when: Date.now() };
      let algo = false;
      el.querySelectorAll('[data-k]').forEach((t) => {
        const v = t.value.trim();
        if (v) {
          e[t.dataset.k] = v.slice(0, 2000);
          algo = true;
        }
      });
      if (!algo) return;
      const primera = !C.diarioHoy();
      P.diario.push(e);
      if (primera) P.xp += 10;
      UTN.save();
      A().topbar();
      if (UTN.motiva && primera) UTN.motiva.toast('📔', 'Entrada guardada', '+10 xp. Volvé a leerla en unos días: es un repaso gratis.');
      go({ name: 'diario', keep: true }, false);
    };
    el.querySelectorAll('[data-del]').forEach(
      (b) =>
        (b.onclick = () => {
          if (!confirm('¿Borrar esta entrada del diario?')) return;
          const i = P.diario.findIndex((d) => String(d.when) === b.dataset.del);
          if (i >= 0) P.diario.splice(i, 1);
          UTN.save();
          go({ name: 'diario', keep: true }, false);
        })
    );
  };

  /* ---------- bloque de herramientas en el inicio ---------- */
  C.homeHTML = () => {
    const nCx = C.lista().length,
      nPz = Object.keys(P.puentes).length;
    return `<section class="tools"><h2>Herramientas</h2><div class="tools-g">
      <button type="button" class="tool" data-tool="buscar"><b>🔍 Buscar</b><span>Cualquier concepto, en todas las materias</span></button>
      <button type="button" class="tool" data-tool="sorpresa"><b>🎲 Sorprendeme</b><span>Un tema que nunca abriste y para el que ya tenés base</span></button>
      <button type="button" class="tool" data-tool="puente"><b>🧩 Puente</b><span>Explicá cómo se conectan dos temas de materias distintas (${nPz}/${nCx})</span></button>
      <button type="button" class="tool" data-tool="conexiones"><b>🔗 Conexiones</b><span>Las ${nCx} ideas que aparecen en dos materias</span></button>
      <button type="button" class="tool" data-tool="diario"><b>📔 Diario</b><span>${C.diarioHoy() ? '✓ Hoy ya escribiste' : 'Qué aprendiste hoy, qué te costó, qué preguntas te quedaron'}</span></button>
      <button type="button" class="tool" data-tool="mapa"><b>🗺 Mapa</b><span>Qué materia conviene saber antes de cuál</span></button>
    </div></section>`;
  };
  C.bindHome = (root) =>
    root.querySelectorAll('[data-tool]').forEach(
      (b) =>
        (b.onclick = () => {
          const k = b.dataset.tool;
          if (k === 'sorpresa') return C.sorpresa();
          if (k === 'puente') return C.puenteAzar();
          go({ name: k });
        })
    );
})();
