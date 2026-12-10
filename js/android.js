/* android.js — Lo que solo existe en la app del celu: widgets y accesos directos.
 *
 * Los widgets (WidgetHoy, WidgetMini, WidgetTarjeta en Java) no pueden correr el juego: muestran lo que este archivo
 * les pasa por AndroidBridge.widgets(json) cada vez que se guarda el progreso, al sincronizar y al salir de la app.
 * Para que sigan teniendo sentido aunque pasen días sin abrir la app, se manda la carga de repasos de los próximos
 * 7 días (el widget suma los días que pasaron) y un mazo de tarjetas de repaso de los temas que ya estudiaste.
 * En la compu (sin AndroidBridge) este archivo no hace nada. */
(function () {
  const UTN = window.UTN;
  const AB = window.AndroidBridge;
  if (!AB || typeof AB.widgets !== 'function') return;
  const P = UTN.progress;
  const A = () => UTN.app;
  const L = () => UTN.learn;
  const M = () => UTN.motiva;

  const div = document.createElement('div');
  const texto = (html) => {
    div.innerHTML = String(html || '');
    div.querySelectorAll('pre, .viz, table, svg').forEach((n) => n.remove());
    return div.textContent.replace(/\s+/g, ' ').trim();
  };
  const corto = (s, n) => (s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, '') + '…' : s);

  /* tarjetas para el widget: V/F y opción múltiple (respuesta única) de los temas que ya estudiaste,
     primero los que toca repasar. Si todavía no estudiaste nada, de los primeros temas de cada materia. */
  function tarjetas() {
    const a = A();
    if (!a) return [];
    const pausada = (s) => L() && L().pausada(s.id);
    let temas = a.memDue().map((x) => x.st);
    const ya = new Set(temas.map((t) => t.id));
    a.STGS.forEach((x) => {
      if (!ya.has(x.st.id) && !pausada(x.s) && a.memCovered(x.st)) temas.push(x.st), ya.add(x.st.id);
    });
    if (temas.length < 3) UTN.subjects.forEach((s) => !pausada(s) && s.stages[0] && !ya.has(s.stages[0].id) && temas.push(s.stages[0]));
    const out = [];
    const seed = Number(UTN.hoy().replace(/-/g, ''));
    for (const st of temas.slice(0, 40)) {
      const x = a.STG[st.id];
      const mat = x ? x.s.short || x.s.name : '';
      const propias = [];
      (st.exercises || []).forEach((ex) => {
        if (ex.type === 'tf' && Array.isArray(ex.statements))
          ex.statements.forEach((s) => {
            const p = texto(s.t);
            if (p && p.length <= 220) propias.push({ p: '¿Verdadero o falso? ' + p, r: s.ok ? 'Verdadero' : 'Falso', e: corto(texto(s.why), 260) });
          });
        if (ex.type === 'mc' && !ex.multi && Array.isArray(ex.options)) {
          const ok = ex.options.filter((o) => o.ok);
          const q = texto(ex.q);
          if (ok.length === 1 && q && q.length <= 220 && !/<pre/i.test(ex.q || '')) propias.push({ p: q, r: corto(texto(ok[0].t), 160), e: corto(texto(ok[0].why), 260) });
        }
      });
      UTN.rng(seed + out.length)
        .shuffle(propias)
        .slice(0, 3)
        .forEach((c) => out.push(Object.assign(c, { m: mat, t: corto(st.title, 60), st: st.id })));
      if (out.length >= 60) break;
    }
    // mezcladas (con semilla del día): se alternan temas en vez de tres seguidas del mismo
    return UTN.rng(seed).shuffle(out.filter((c) => c.p && c.r));
  }

  function datos() {
    const l = L(),
      m = M(),
      a = A();
    const r = l ? l.racha() : { dias: 0, hoy: false };
    const nv = m ? m.nivel(P.xp) : { n: 1, nombre: '', pct: 0 };
    const f = l ? l.fechas().find((x) => x.dias >= 0) : null;
    const subj = f && a ? a.subj(f.subj) : null;
    const n = UTN.nube ? UTN.nube.estado() : {};
    return {
      v: 1,
      hoy: UTN.hoy(),
      ts: Date.now(),
      racha: r.dias,
      rachaHoy: !!r.hoy,
      carga: l ? l.carga(7) : [],
      meta: m ? m.meta() : 0,
      hoyEj: m ? m.hoyEj() : 0,
      xp: P.xp || 0,
      nivel: nv.n,
      rango: nv.nombre,
      pct: Math.round((nv.pct || 0) * 100),
      errores: Object.entries(P.errs || {}).filter(([id, e]) => !e.fixed && (!a || a.IDX[id])).length,
      fecha: f ? { t: (f.label || 'Fecha') + (subj ? ' · ' + (subj.short || subj.name) : ''), dias: f.dias } : null,
      sync: n.ult || 0,
      syncErr: n.err || '',
      tarjetas: tarjetas()
    };
  }

  let tm = null;
  const And = (UTN.android = {});
  And.actualizarWidgets = function (ya) {
    clearTimeout(tm);
    const f = () => {
      try {
        AB.widgets(JSON.stringify(datos()));
      } catch (e) {
        console.error('[widgets]', e);
      }
    };
    if (ya) f();
    else tm = setTimeout(f, 1500);
  };

  /* el progreso cambió → widgets al día (con pausa para no recalcular en cada clic) */
  const save0 = UTN.save;
  UTN.save = function () {
    const r = save0.apply(this, arguments);
    And.actualizarWidgets();
    return r;
  };
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') And.actualizarWidgets(true);
  });

  /* accesos directos desde los widgets / el icono (los llama MainActivity) */
  And.ir = function (dest) {
    const a = A();
    if (!a || !dest) return;
    const [k, arg] = String(dest).split(':');
    if (k === 'hoy') a.go({ name: 'hoy' });
    else if (k === 'pendientes') a.go({ name: 'pendientes' });
    else if (k === 'errores') a.go({ name: 'errors' });
    else if (k === 'rapido' && M()) M().rapido();
    else if (k === 'tema' && a.STG[arg]) {
      const x = a.STG[arg];
      if (a.memCovered(x.st)) a.go({ name: 'repaso', subj: x.s.id, stage: x.st.id });
      else a.go({ name: 'stage', subj: x.s.id, stage: x.i, idx: a.firstPending(x.st) });
    }
  };

  setTimeout(() => And.actualizarWidgets(true), 2500);
})();
