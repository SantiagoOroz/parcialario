/* Motor de aprendizaje: lo que decide QUÉ conviene estudiar y QUÉ tan firme está cada tema.
 *
 * Ideas que ordena (ver el análisis de diseño):
 *  - "Visto" no es "dominado": un tema se considera dominado solo si sobrevivió a repasos espaciados de semanas.
 *  - Cada tema tiene una dificultad (la declarada + la que muestran tus propios resultados + la que vos le pongas)
 *    y una energía (liviana / media / pesada). El recomendador cruza eso con el tiempo y el ánimo que tenés hoy.
 *  - Todo es una RECOMENDACIÓN: nada se bloquea. El límite de temas nuevos por día es un aviso, no una ley.
 *  - Los ejercicios que más fallás (sobre todo cuando estabas seguro) vuelven más seguido en los repasos.
 * Las vistas están en vistas.js; el estado (UTN.progress) se define en core.js. */
(function () {
  const UTN = window.UTN,
    P = UTN.progress,
    SRS = UTN.SRS;
  const L = (UTN.learn = {});
  const A = () => UTN.app; // lo arma app.js (se usa recién al dibujar, por eso es perezoso)
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const DIA = 86400000;

  /* ---------- mapa de materias: requisitos y cuáles son "habilidades" ---------- */
  L.mapa = { prereq: {}, skill: [], compu: [], temas: {} };
  UTN.setMapa = (m) => {
    const t = Object.assign({}, L.mapa.temas, m.temas || {});
    Object.assign(L.mapa, m);
    L.mapa.temas = t;
  };

  L.pausada = (sid) => !!UTN.cfg().pausadas[sid];
  L.interes = (sid) => UTN.cfg().interes[sid] || 2;
  L.esSkill = (sid) => L.mapa.skill.indexOf(sid) >= 0;
  L.prereq = (sid) => {
    const o = UTN.cfg().prereq || {};
    return o[sid] ? o[sid] : L.mapa.prereq[sid] || [];
  };
  L.cubiertas = (s) => s.stages.filter((st) => A().memCovered(st)).length;
  const subjOk = (pid) => {
    const ps = A().subj(pid);
    if (!ps) return true;
    const c = L.cubiertas(ps);
    return c >= 3 || c / ps.stages.length >= 0.3;
  };
  L.prereqFalta = (sid) => L.prereq(sid).filter((p) => !subjOk(p)).map((p) => A().subj(p)).filter(Boolean);
  L.prereqOk = (sid) => L.prereqFalta(sid).length === 0;

  /* ---------- árbol de temas DENTRO de una materia ----------
   * Cada tema dice de qué otros temas de la misma materia conviene tener base.
   * De dónde sale (manda el primero que exista):
   *   1) lo que vos edites en la pantalla de la materia (cfg.temaReq)
   *   2) data/mapa.js → temas
   *   3) el campo `req` del tema en el contenido
   *   4) si no dice nada: el tema anterior de la lista (una fila, como antes). `req: []` = arranca de cero.
   * Igual que entre materias: recomienda, nunca bloquea. */
  L.subjDe = (st) => (A().STG[st.id] || {}).s;
  L.temaReqBase = (s, st) => {
    if (L.mapa.temas[st.id]) return L.mapa.temas[st.id];
    if (Array.isArray(st.req)) return st.req;
    const i = s.stages.indexOf(st);
    return i > 0 ? [s.stages[i - 1].id] : [];
  };
  L.temaReq = (s, st) => {
    const o = UTN.cfg().temaReq || {};
    const r = Array.isArray(o[st.id]) ? o[st.id] : L.temaReqBase(s, st);
    return r.filter((id) => id !== st.id && s.stages.some((x) => x.id === id));
  };
  /* "tiene base" = lo resolviste completo y no marcaste que lo olvidaste */
  L.temaBase = (st) => A().memCovered(st) && !(P.srs[st.id] || {}).olv;
  L.temaFaltan = (s, st) => L.temaReq(s, st).map((id) => s.stages.find((x) => x.id === id)).filter((x) => x && !L.temaBase(x));
  /* ¿conviene reforzarlo? (refuerzo = volver sobre lo que se está cayendo antes de construir encima) */
  L.refuerzo = (st) => {
    const a = A();
    if (!a.memCovered(st)) return null;
    const s = a.memSrs(st);
    if (s && s.olv) return 'marcaste que no te acordabas';
    const hc = st.exercises.filter((e) => P.errs[e.id] && P.errs[e.id].hc && !P.errs[e.id].fixed).length;
    if (hc) return hc === 1 ? 'un error que cometiste estando seguro' : hc + ' errores que cometiste estando seguro';
    if (s && SRS.vencido(s)) return 'le toca repaso: se está olvidando';
    if (L.dif(st).personal === 'cuesta') return 'lo fallás seguido';
    return null;
  };
  /* estado de un nodo del árbol */
  L.NODOS = {
    listo: 'Podés empezarlo',
    espera: 'Conviene ver antes su base',
    curso: 'En curso',
    visto: 'Visto (falta repasarlo otro día)',
    sabido: 'Firme',
    dominado: 'Dominado',
    reforzar: 'Reforzar'
  };
  L.nodo = (s, st) => {
    const e = L.estado(st);
    const faltan = L.temaFaltan(s, st);
    const ref = L.refuerzo(st);
    let k;
    if (ref) k = 'reforzar';
    else if (e.k === 'dominado') k = 'dominado';
    else if (e.k === 'firme') k = 'sabido';
    else if (e.k === 'visto') k = 'visto';
    else if (e.k === 'curso') k = 'curso';
    else k = faltan.length ? 'espera' : 'listo';
    const baseFloja = L.temaReq(s, st)
      .map((id) => s.stages.find((x) => x.id === id))
      .filter((x) => x && L.refuerzo(x));
    return { k, e, faltan, ref, baseFloja };
  };
  /* el próximo tema que conviene empezar en una materia: uno empezado con su base lista, si no el primero con base lista,
     si no el primero sin cubrir (aunque le falte base: nunca se bloquea) */
  L.siguienteTema = (s) => {
    const a = A();
    const pend = s.stages.filter((st) => !a.memCovered(st));
    if (!pend.length) return null;
    const ok = pend.filter((st) => !L.temaFaltan(s, st).length);
    return ok.find((st) => a.stageStats(st).tried > 0) || ok[0] || pend[0];
  };
  /* profundidad de cada tema en el árbol (0 = raíz). Tolera ciclos que pueda armar una edición a mano. */
  L.profundidades = (s) => {
    const dep = {};
    const go = (st, vis) => {
      if (dep[st.id] != null) return dep[st.id];
      if (vis.indexOf(st.id) >= 0) return 0;
      const d = L.temaReq(s, st).reduce((m, id) => {
        const p = s.stages.find((x) => x.id === id);
        return p ? Math.max(m, go(p, vis.concat(st.id)) + 1) : m;
      }, 0);
      return (dep[st.id] = d);
    };
    s.stages.forEach((st) => go(st, []));
    return dep;
  };

  /* ---------- estado de dominio de un tema ---------- */
  L.ESTADOS = { nuevo: 'Sin empezar', curso: 'En curso', visto: 'Visto', firme: 'Firme', dominado: 'Dominado', olvidado: 'Olvidado' };
  L.ESTADOS_PL = { nuevo: 'sin empezar', curso: 'en curso', visto: 'vistos', firme: 'firmes', dominado: 'dominados', olvidado: 'olvidados' };
  L.ESTADO_AYUDA = {
    nuevo: 'Todavía no lo empezaste.',
    curso: 'Lo estás resolviendo: falta terminarlo.',
    visto: 'Lo resolviste, pero todavía no lo repasaste otro día: puede ser memoria de corto plazo.',
    firme: 'Lo recordaste al menos una vez pasado un tiempo.',
    dominado: 'Lo recordaste 3 veces seguidas con semanas de por medio.',
    olvidado: 'Marcaste que no te acordabas: hay que releerlo.'
  };
  L.estado = (st) => {
    const a = A();
    const r = a.stageStats(st);
    if (!a.memCovered(st)) return r.tried ? { k: 'curso', n: 1, ret: null } : { k: 'nuevo', n: 0, ret: null };
    const s = a.memSrs(st);
    const ret = SRS.retencion(s);
    if (s.olv) return { k: 'olvidado', n: 1, ret };
    const sid = a.STG[st.id].s.id;
    const sinReal = L.esSkill(sid) && !(P.real[st.id] || []).length;
    if (SRS.dominado(s)) return sinReal ? { k: 'firme', n: 3, ret, nota: 'Para darlo por dominado falta una práctica real (es una habilidad).' } : { k: 'dominado', n: 4, ret };
    if ((s.n || 0) >= 1) return { k: 'firme', n: 3, ret };
    return { k: 'visto', n: 2, ret };
  };

  /* ---------- dificultad y energía por unidad ----------
   * nivel     = el que declara el contenido (1 básico · 2 intermedio · 3 parcial)
   * personal  = lo que muestran tus resultados (si fallás mucho "cuesta"; si casi no fallás "fácil")
   * override  = lo que vos le pongas a mano (manda sobre todo lo demás)
   * efectiva  = la que usa el recomendador
   * energía   = cuánto esfuerzo mental pide (por el tipo de ejercicios: código y desarrollo pesan más que opción múltiple) */
  const MIN = { mc: 0.7, tf: 0.8, match: 0.8, classify: 0.9, define: 1.2, fill: 1.4, order: 1.5, bug: 1.5, output: 2, ui: 2, steps: 2.5, table: 2.5, sql: 3, er: 4, essay: 6, code: 8, cfsim: 5 };
  L.minEj = (ex) => MIN[ex.type] || 2;
  L.ENERGIA = { 1: 'liviana', 2: 'media', 3: 'pesada' };
  L.dif = (st) => {
    const exs = st.exercises || [];
    let min = st.lesson ? 2 : 0;
    exs.forEach((e) => (min += L.minEj(e)));
    const avg = exs.length ? min / exs.length : 1;
    const energia = avg >= 3 ? 3 : avg >= 1.4 ? 2 : 1;
    let tries = 0,
      fails = 0;
    exs.forEach((e) => {
      const r = P.ex[e.id];
      if (r) {
        tries += r.tries || 0;
        fails += r.fails || 0;
      }
    });
    const personal = tries >= 4 ? (fails / tries >= 0.4 ? 'cuesta' : fails / tries <= 0.1 ? 'facil' : null) : null;
    const ov = UTN.cfg().dif[st.id] || 0;
    const base = ov || st.level || 2;
    const efectiva = clamp(base + (ov ? 0 : personal === 'cuesta' ? 1 : personal === 'facil' ? -1 : 0), 1, 3);
    return { nivel: st.level || 2, efectiva, energia, min: Math.round(min), personal, override: ov };
  };

  /* ---------- qué ejercicios elegir en un repaso ----------
   * Peso alto: nunca resuelto en repaso, fallado muchas veces, error con mucha confianza, hace tiempo que no aparece, o tiene generador (datos nuevos cada vez).
   * Peso bajo: ya lo resolviste limpio varias veces (te lo acordás de memoria, no por entender). */
  L.pesoEj = (ex) => {
    const r = P.ex[ex.id];
    let w = 1;
    if (!r) w += 2;
    else {
      w += (r.fails || 0) * 1.5;
      if (r.s === 'fail') w += 2;
      w += Math.min(3, (Date.now() - (r.last || 0)) / DIA / 14);
      if ((r.cl || 0) >= 2) w -= 0.6;
    }
    const e = P.errs[ex.id];
    if (e && e.hc && !e.fixed) w += 3;
    if (ex.gen) w += 0.8;
    if (ex.type === 'define' && ex.mode !== 'free') w *= 0.5; // completar huecos es reconocer, no recordar
    if (ex.type === 'essay' || ex.type === 'code' || ex.type === 'cfsim') w *= 0.4; // muy largos para un repaso rápido
    return Math.max(0.15, w);
  };
  /* ejercicios débiles o pendientes de un tema (para reforzar sin repetir la unidad entera):
     error sin corregir, último intento fallado, nunca resuelto bien, o nunca hecho */
  L.flojosTema = (st) =>
    st.exercises.filter((ex) => {
      const r = P.ex[ex.id],
        e = P.errs[ex.id];
      return !r || r.s !== 'ok' || (e && !e.fixed);
    });
  /* muestreo ponderado sin repetición (Efraimidis-Spirakis) */
  L.elegir = (exs, n, pesoFn) => {
    const f = pesoFn || L.pesoEj;
    return exs
      .map((e) => ({ e, k: -Math.log(Math.random() || 1e-9) / f(e) }))
      .sort((a, b) => a.k - b.k)
      .slice(0, n)
      .map((o) => o.e);
  };
  /* ejercicios para un diagnóstico: variados en tipo, cortos, sin huecos regalados */
  L.elegirDiag = (st, n) => {
    let pool = st.exercises.filter((e) => (e.type !== 'define' || e.mode === 'free') && e.type !== 'essay' && e.type !== 'code');
    if (pool.length < n) pool = st.exercises.filter((e) => e.type !== 'essay' && e.type !== 'code');
    if (pool.length < n) pool = st.exercises.slice();
    pool = UTN.shuffle(pool);
    const out = [],
      tipos = {};
    pool.forEach((e) => {
      if (out.length < n && !tipos[e.type]) {
        tipos[e.type] = 1;
        out.push(e);
      }
    });
    pool.forEach((e) => {
      if (out.length < n && out.indexOf(e) < 0) out.push(e);
    });
    return out;
  };
  /* mezcla de ejercicios de varios temas evitando que dos seguidos sean del mismo tema (práctica intercalada) */
  L.intercalar = (items) => {
    const q = UTN.shuffle(items.slice()),
      out = [];
    while (q.length) {
      let i = q.findIndex((x) => !out.length || x.st.id !== out[out.length - 1].st.id);
      if (i < 0) i = 0;
      out.push(q.splice(i, 1)[0]);
    }
    return out;
  };

  /* ---------- temas salteados tras un diagnóstico ---------- */
  L.aplicarSkip = (st, via, nota) => {
    P.skip[st.id] = { when: Date.now(), via, nota: nota == null ? null : nota };
    // por diagnóstico exigente arranca como "firme" (repaso en 7 días); por nivelación, más cauto (3 días, "visto")
    P.srs[st.id] = via === 'diag' ? { last: UTN.hoy(), int: 7, ef: 2.5, n: 1 } : { last: UTN.hoy(), int: 3, ef: 2.3, n: 0 };
    UTN.logDay('nuevo');
    UTN.save();
  };
  L.quitarSkip = (st) => {
    delete P.skip[st.id];
    delete P.srs[st.id];
    UTN.save();
  };

  /* ---------- actividad, racha (con perdón) y carga ---------- */
  L.dia = (k) => P.days[k] || { ex: 0, rev: 0, nuevo: 0 };
  const activo = (k) => {
    const x = P.days[k];
    return !!(x && (x.ex || x.rev || x.nuevo));
  };
  /* Racha: días con actividad. Se perdona UN día sin actividad por cada 7: una racha no debería romperse por un día malo. */
  L.racha = () => {
    const d = new Date();
    let n = 0,
      i = 0,
      ultimoPerdon = -99,
      guard = 0;
    if (!activo(UTN.hoy(d))) {
      d.setDate(d.getDate() - 1);
      i = 1;
    }
    while (guard++ < 500) {
      if (activo(UTN.hoy(d))) n++;
      else if (n === 0) break;
      else if (i - ultimoPerdon >= 7) ultimoPerdon = i;
      else break;
      d.setDate(d.getDate() - 1);
      i++;
    }
    return { dias: n, hoy: activo(UTN.hoy()) };
  };
  L.nuevosHoy = () => Object.keys(P.seen).filter((k) => P.seen[k] === UTN.hoy()).length;
  /* repasos que vencen cada día de la próxima semana. out[0] = hoy (incluye los atrasados) */
  L.carga = (dias) => {
    const a = A(),
      out = new Array((dias || 7) + 1).fill(0);
    a.STGS.forEach((x) => {
      if (!a.memCovered(x.st) || L.pausada(x.s.id)) return;
      const s = a.memSrs(x.st);
      if (s.olv) return;
      out[clamp(SRS.faltan(s), 0, out.length - 1)]++;
    });
    return out;
  };

  /* ---------- fechas objetivo (parciales, entregas) ---------- */
  L.fechas = () => {
    const hoy = new Date(UTN.hoy() + 'T00:00:00').getTime();
    return (UTN.cfg().fechas || [])
      .map((f) => Object.assign({}, f, { dias: Math.round((new Date(f.date + 'T00:00:00').getTime() - hoy) / DIA) }))
      .filter((f) => f.dias >= -1)
      .sort((a, b) => a.dias - b.dias);
  };
  L.boostExamen = (sid) => {
    let b = 0;
    L.fechas().forEach((f) => {
      if (f.subj === sid && f.dias >= 0 && f.dias <= 30) b = Math.max(b, 4 * (1 - f.dias / 30));
    });
    return b;
  };
  L.sinDominar = (s) => s.stages.filter((st) => L.estado(st).k !== 'dominado').length;

  /* ---------- el plan de hoy: tiempo + ánimo → qué hacer ----------
   * Siempre en este orden: 1) repasos (lo que se está olvidando), 2) algo nuevo elegido según tu ánimo, 3) un cierre fácil
   * para terminar la sesión con algo que sale bien. Cada ítem trae su porqué: no es una caja negra. */
  L.ANIMOS = {
    cansado: { ico: '😴', t: 'Cansado', d: 'Poca energía: repasos fáciles y algo liviano.' },
    normal: { ico: '🙂', t: 'Normal', d: 'Ritmo de siempre: seguir con lo que venías.' },
    conganas: { ico: '🔥', t: 'Con ganas', d: 'Aprovechá: lo más difícil y lo que más te cuesta.' },
    curioso: { ico: '🧭', t: 'Curioso', d: 'Elegís vos, según lo que te interese hoy.' }
  };
  const repasoMin = (st) => {
    const exs = st.exercises;
    const avg = exs.length ? exs.reduce((t, e) => t + L.minEj(e), 0) / exs.length : 1;
    return Math.max(1, Math.round(2 * avg + 0.5));
  };
  L.candidatosNuevos = (mins, animo, presupuesto) => {
    const a = A(),
      out = [];
    a.STGS.forEach((x) => {
      if (L.pausada(x.s.id) || a.memCovered(x.st)) return;
      // un solo candidato por materia: el que sigue según el árbol de temas
      if (L.siguienteTema(x.s) !== x.st) return;
      const d = L.dif(x.st);
      const empezado = a.stageStats(x.st).tried > 0;
      const faltan = L.prereqFalta(x.s.id);
      const faltanTema = L.temaFaltan(x.s, x.st);
      const razones = [];
      let sc0 = 0;
      if (faltanTema.length) {
        sc0 -= 2;
        razones.push('le falta base en «' + faltanTema[0].title + '»');
      } else if (L.temaReq(x.s, x.st).length) razones.push('ya tenés la base que pide');
      const floja = L.temaReq(x.s, x.st).map((id) => x.s.stages.find((t) => t.id === id)).filter((t) => t && L.refuerzo(t));
      if (floja.length) {
        sc0 -= 1;
        razones.push('conviene reforzar antes «' + floja[0].title + '»');
      }
      let sc = L.interes(x.s.id) * 1.2 + sc0;
      if (empezado) {
        sc += 2.5;
        razones.push('ya lo empezaste');
      } else if (x.s.stages.some((t) => a.stageStats(t).tried > 0)) {
        sc += 1.5;
        razones.push('venís avanzando en ' + x.s.short);
      }
      const ex = L.boostExamen(x.s.id);
      if (ex > 0) {
        sc += ex;
        razones.push('se acerca una fecha de ' + x.s.short);
      }
      if (faltan.length) {
        sc -= 4;
        razones.push('antes conviene avanzar en ' + faltan.map((f) => f.short).join(' y '));
      } else if (L.prereq(x.s.id).length) sc += 0.5;
      if (animo === 'cansado') {
        sc -= (d.efectiva - 1) * 2 + (d.energia - 1) * 1.2;
        razones.push(d.energia === 1 ? 'es liviano' : 'de lo más liviano que tenés pendiente');
      } else if (animo === 'conganas') {
        sc += (d.efectiva - 1) * 1.0 + (d.energia === 3 ? 0.5 : 0);
        if (d.efectiva >= 2) razones.push(d.personal === 'cuesta' ? 'es de los que más te cuestan' : 'es de los más exigentes');
      } else if (animo === 'curioso') sc += L.interes(x.s.id) * 1.5;
      else sc -= Math.abs(d.efectiva - 2) * 0.5;
      sc += d.min <= presupuesto ? 0.5 : d.min > presupuesto * 1.6 ? -2 : 0;
      out.push({ s: x.s, st: x.st, i: x.i, d, score: sc, razones, empezado, faltan });
    });
    return out.sort((p, q) => q.score - p.score);
  };
  L.plan = (mins, animo) => {
    const a = A(),
      items = [],
      avisos = [];
    const due = a.memDue().filter((x) => !L.pausada(x.s.id));
    const prio = (x) => SRS.urgencia(a.memSrs(x.st), x.st.level) + L.boostExamen(x.s.id) * 40;
    let orden = due.slice().sort((p, q) => prio(q) - prio(p));
    if (animo === 'cansado') orden = orden.slice().sort((p, q) => L.dif(p.st).efectiva - L.dif(q.st).efectiva || prio(q) - prio(p));
    const hayBase = a.STGS.some((x) => a.memCovered(x.st) && !L.pausada(x.s.id));
    const cierreMin = mins >= 25 && hayBase ? 4 : 0;
    const repBudget = Math.round(mins * (animo === 'cansado' ? 0.5 : 0.6));
    /* 1) repasos */
    const rep = [];
    let usado = 0;
    orden.forEach((x) => {
      const m = repasoMin(x.st);
      if (rep.length && usado + m > repBudget) return;
      if (!rep.length && mins < 10 && m > mins) return;
      rep.push(x);
      usado += m;
    });
    if (rep.length) {
      const porque = [];
      if (animo === 'cansado') porque.push('elegí los más fáciles para que cansado igual sume');
      if (rep.length < due.length) porque.push('quedan ' + (due.length - rep.length) + ' más vencidos que entran otro día');
      items.push({ kind: 'repaso', min: usado, ids: rep.map((x) => x.st.id), stages: rep, why: 'Se están olvidando ahora: repasar a tiempo es lo que más rinde. Se mezclan los temas a propósito (cuesta un poco más y se retiene mejor).' + (porque.length ? ' · ' + porque.join(' · ') : '') });
    }
    /* 2) algo nuevo */
    const presup = mins - usado - cierreMin;
    const atrasados = due.length - rep.length;
    const nuevosHoy = L.nuevosHoy(),
      rec = UTN.cfg().nuevosDia;
    const cands = L.candidatosNuevos(mins, animo, presup);
    if (cands.length && presup >= 5) {
      const top = cands[0];
      let why = top.razones.length ? 'Porque ' + top.razones.join(', ') + '.' : 'Es lo siguiente que te falta en ' + top.s.short + '.';
      if (animo === 'curioso') why = 'Hoy elegís vos: acá van las opciones ordenadas por tu interés.';
      items.push({ kind: 'nuevo', min: Math.min(top.d.min, presup), top, otros: cands.slice(1, 5), elegir: animo === 'curioso', why });
      if (atrasados >= 8) avisos.push('Tenés ' + atrasados + ' repasos atrasados además de los de hoy. Un tema nuevo suma repasos mañana; quizás convenga ponerte al día primero (es solo una recomendación).');
      if (nuevosHoy >= rec) avisos.push('Hoy ya empezaste ' + nuevosHoy + ' tema' + (nuevosHoy === 1 ? '' : 's') + ' nuevo' + (nuevosHoy === 1 ? '' : 's') + ' (lo recomendado es ' + rec + '). Podés seguir: solo tené en cuenta que se te acumulan repasos.');
    } else if (!cands.length && !rep.length) avisos.push('No te queda nada nuevo en las materias activas. Activá otra en Ajustes o sumá contenido desde la bandeja de curiosidad.');
    else if (presup < 5 && rep.length) avisos.push('Con ' + mins + ' minutos hoy alcanza con repasar: es lo que más rinde por minuto.');
    /* 3) práctica real de una habilidad que ya sabés "en papel" */
    if (mins >= 25) {
      const x = a.STGS.find((y) => L.esSkill(y.s.id) && !L.pausada(y.s.id) && a.memCovered(y.st) && !(P.real[y.st.id] || []).length);
      if (x) items.push({ kind: 'real', min: 15, s: x.s, st: x.st, i: x.i, why: 'Es una habilidad: aprobar preguntas no alcanza, hay que hacerla. Sin una práctica real registrada no la cuento como dominada.' });
    }
    /* 4) proyecto integrador, solo con ganas y tiempo */
    if (animo === 'conganas' && mins >= 45 && L.integradorTemas().length >= 3) items.push({ kind: 'integrador', min: 40, why: 'Combinar temas que ya sabés en algo concreto es lo que más transfiere a la vida real.' });
    /* 5) cierre fácil */
    if (cierreMin) {
      const usados = new Set(rep.map((x) => x.st.id));
      const fac = a.STGS.filter((x) => a.memCovered(x.st) && !L.pausada(x.s.id) && !usados.has(x.st.id) && !(P.srs[x.st.id] || {}).olv)
        .sort((p, q) => (SRS.retencion(a.memSrs(q.st)) || 0) - (SRS.retencion(a.memSrs(p.st)) || 0))
        .slice(0, 2);
      if (fac.length) items.push({ kind: 'cierre', min: cierreMin, ids: fac.map((x) => x.st.id), stages: fac, why: 'Terminar con algo que sabés y sale bien: así da ganas de volver mañana.' });
    }
    return { items, avisos, due: due.length, atrasados, nuevosHoy, rec };
  };
  /* temas ya firmes de materias de computación (para el proyecto integrador) */
  L.integradorTemas = () => {
    const a = A();
    return a.STGS.filter((x) => L.mapa.compu.indexOf(x.s.id) >= 0 && ['firme', 'dominado'].indexOf(L.estado(x.st).k) >= 0);
  };

  /* ---------- resumen y puntos débiles ---------- */
  L.resumen = () => {
    const a = A(),
      cnt = { nuevo: 0, curso: 0, visto: 0, firme: 0, dominado: 0, olvidado: 0 },
      rets = [],
      por = [];
    a.subjects().forEach((s) => {
      const c = { nuevo: 0, curso: 0, visto: 0, firme: 0, dominado: 0, olvidado: 0 };
      s.stages.forEach((st) => {
        const e = L.estado(st);
        cnt[e.k]++;
        c[e.k]++;
        if (e.ret != null) rets.push(e.ret);
      });
      por.push({ s, c, n: s.stages.length });
    });
    const total = a.STGS.length;
    return { cnt, total, ret: rets.length ? rets.reduce((x, y) => x + y, 0) / rets.length : null, por };
  };
  L.debiles = (n) => {
    const a = A(),
      out = [];
    Object.keys(P.ex).forEach((id) => {
      const x = a.IDX[id];
      if (!x) return;
      const r = P.ex[id],
        e = P.errs[id];
      const hc = !!(e && e.hc && !e.fixed);
      const sc = (r.fails || 0) + (hc ? 3 : 0) + (r.s === 'fail' ? 1 : 0) - (r.cl || 0) * 0.5;
      if (sc >= 2 || hc) out.push({ id, ex: x.ex, s: x.s, st: x.st, fails: r.fails || 0, hc, sc });
    });
    return out.sort((p, q) => q.sc - p.sc).slice(0, n || 12);
  };
  L.calibracion = () => {
    const c = P.conf || {},
      f = (k) => (c[k] && c[k].n ? { n: c[k].n, pct: Math.round((c[k].ok / c[k].n) * 100) } : { n: 0, pct: null });
    return { s: f('s'), d: f('d'), a: f('a') };
  };

  /* ---------- práctica real (habilidades) ---------- */
  L.addReal = (stId, tarea, texto, fb) => {
    (P.real[stId] = P.real[stId] || []).push({ when: Date.now(), tarea: tarea || '', txt: texto, fb: fb || null });
    UTN.logDay('rev');
    UTN.save();
  };

  /* ---------- bandeja de curiosidad ---------- */
  L.addCur = (txt) => {
    txt = String(txt || '').trim();
    if (!txt) return;
    P.cur.unshift({ id: Date.now().toString(36), txt, when: Date.now(), done: false });
    UTN.save();
  };

  /* Prompt listo para pegar en Claude Code: crea contenido nuevo con el formato de esta app */
  L.promptCrear = (tema) =>
    'Quiero sumar un tema nuevo a mi app de estudio (carpeta Estudio-Juego). Leé data/FORMATO.md y mirá un archivo parecido de data/ para copiar el estilo.\n' +
    'Tema: ' + tema + '\n' +
    'Creá una etapa nueva (o un archivo data/<nombre>.js si es una materia nueva y registralo en index.html) con: una mini-lección corta y clara, 8 a 12 ejercicios variados (opción múltiple, V/F, completar, unir, definiciones, algún paso a paso) con explicación de por qué cada opción incorrecta está mal, y pistas progresivas. ' +
    'Empezá fácil y terminá con ejercicios de nivel parcial. Después corré node tests/cargar.js para verificar que no haya IDs repetidos.';
  L.promptRevisar = (f) =>
    'En mi app de estudio (carpeta Estudio-Juego) marqué este contenido como dudoso o incorrecto. Revisalo con una fuente confiable y corregilo en data/ si hace falta (explicame qué estaba mal).\n' +
    'Ejercicio: ' + f.id + ' (etapa ' + f.stage + ', materia ' + f.subj + ')\nEnunciado: ' + f.q + '\nMi duda: ' + f.txt;

  /* copiar al portapapeles (el WebView de Android no siempre permite navigator.clipboard) */
  L.copiar = (txt) =>
    new Promise((res) => {
      const viejo = () => {
        const t = document.createElement('textarea');
        t.value = txt;
        t.style.cssText = 'position:fixed;opacity:0;top:0';
        document.body.appendChild(t);
        t.select();
        let ok = false;
        try {
          ok = document.execCommand('copy');
        } catch (e) {}
        t.remove();
        res(ok);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(() => res(true), viejo);
      else viejo();
    });
})();
