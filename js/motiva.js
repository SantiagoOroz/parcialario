/* Motivación y evolución: lo que hace VISIBLE el avance para que dé ganas de volver.
 *
 * Principios (autodeterminación + pequeñas victorias):
 *  - Autonomía: la meta diaria, el "porqué" y el ritmo los pone el usuario; nada se bloquea ni castiga.
 *  - Competencia: ver que se avanza (nivel, evolución en el tiempo, logros, constancia) es lo que sostiene el hábito.
 *  - Sentido: un "porqué" escrito por uno mismo se muestra justo cuando hay que decidir si estudiar o no.
 * Todo se calcula de lo que ya guarda la app (UTN.progress); solo suma `logros` y `hist` (se incluyen en el backup).
 * Se carga después de vistas.js: envuelve las pantallas Hoy / Progreso / Ajustes para agregarles secciones. */
(function () {
  const UTN = window.UTN,
    P = UTN.progress,
    L = UTN.learn,
    esc = UTN.esc;
  const M = (UTN.motiva = {});
  const A = () => UTN.app;
  const V = UTN.views;
  const plural = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');
  const fechaN = (atras) => {
    const d = new Date();
    d.setDate(d.getDate() - atras);
    return d;
  };

  /* ---------- nivel: sube con la experiencia (cuesta cada vez un poco más) ---------- */
  M.RANGOS = ['Curioso', 'Aprendiz', 'Estudiante', 'Analista', 'Estratega', 'Erudito', 'Sabio', 'Maestro'];
  M.nivel = (xp) => {
    xp = Math.max(0, xp | 0);
    const k = Math.floor(Math.sqrt(xp / 30)),
      desde = 30 * k * k,
      hasta = 30 * (k + 1) * (k + 1);
    return { n: k + 1, nombre: M.RANGOS[Math.min(Math.floor(k / 2), M.RANGOS.length - 1)], xp, desde, hasta, pct: (xp - desde) / (hasta - desde) };
  };

  /* ---------- meta del día ---------- */
  M.hoyEj = () => (P.days[UTN.hoy()] || {}).ex || 0;
  M.meta = () => Math.max(0, UTN.cfg().metaDia | 0);
  const anillo = (pct, centro, etiqueta) => {
    const r = 34,
      c = 2 * Math.PI * r;
    return `<svg class="ring${pct >= 1 ? ' full' : ''}" viewBox="0 0 84 84" role="img" aria-label="${esc(etiqueta)}"><circle cx="42" cy="42" r="${r}" class="ring-bg"/><circle cx="42" cy="42" r="${r}" class="ring-fg" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${(c * (1 - Math.min(1, pct))).toFixed(1)}" transform="rotate(-90 42 42)"/><text x="42" y="47" class="ring-t">${esc(centro)}</text></svg>`;
  };
  M.anilloHTML = () => {
    const m = M.meta(),
      h = M.hoyEj();
    if (!m) return `<div class="ring-box"><div class="ring-s"><b>${h}</b> ejercicio${h === 1 ? '' : 's'} hoy</div></div>`;
    return `<div class="ring-box">${anillo(h / m, h + '/' + m, 'Ejercicios de hoy: ' + h + ' de ' + m)}<div class="ring-s">${h >= m ? '<b>Meta cumplida</b>' : 'meta de hoy'}</div></div>`;
  };

  /* ---------- semana: lo de los últimos 7 días contra los 7 anteriores ---------- */
  const rango = (desde, hasta) => {
    const o = { ex: 0, rev: 0, nuevo: 0, dias: 0, mejor: null };
    for (let i = desde; i <= hasta; i++) {
      const k = UTN.hoy(fechaN(i)),
        d = P.days[k];
      if (!d || !(d.ex || d.rev || d.nuevo)) continue;
      o.ex += d.ex || 0;
      o.rev += d.rev || 0;
      o.nuevo += d.nuevo || 0;
      o.dias++;
      if (!o.mejor || (d.ex || 0) > o.mejor.ex) o.mejor = { k, ex: d.ex || 0 };
    }
    return o;
  };
  M.semana = () => {
    const a = rango(0, 6),
      b = rango(7, 13);
    let msg;
    if (!a.dias && !b.dias) msg = 'Todavía no hay actividad para comparar. Con 5 minutos hoy ya arranca la semana.';
    else if (!a.dias) msg = 'Esta semana todavía no empezó. Volver con 5 minutos cuenta: no hace falta compensar nada.';
    else if (a.ex >= b.ex && b.dias) msg = 'Vas igual o mejor que la semana pasada. Seguí así, sin apurarte.';
    else if (b.dias) msg = 'Un poco menos que la semana pasada: es normal. Lo que importa es no cortar del todo.';
    else msg = 'Primera semana con datos: de acá en adelante se puede comparar.';
    return { a, b, msg };
  };
  M.semanaHTML = () => {
    const s = M.semana(),
      dif = s.a.ex - s.b.ex;
    return `<div class="semana"><div><b>${s.a.dias}</b><span>de 7 días con estudio</span></div><div><b>${s.a.ex}</b><span>ejercicios${s.b.dias ? ' <small>(' + (dif >= 0 ? '+' : '') + dif + ' vs. la semana pasada)</small>' : ''}</span></div><div><b>${s.a.rev}</b><span>temas repasados</span></div><div><b>${s.a.nuevo}</b><span>temas nuevos</span></div></div><p class="note">${esc(s.msg)}</p>`;
  };

  /* ---------- constancia: calendario de actividad (estilo "contribuciones") ---------- */
  M.calendarioHTML = (semanas) => {
    semanas = semanas || 17;
    const hoy = new Date(),
      idx = (hoy.getDay() + 6) % 7, // lunes = 0
      m = M.meta() || 8;
    const total = semanas * 7,
      ini = (semanas - 1) * 7 + idx;
    let cel = '';
    for (let i = 0; i < total; i++) {
      const atras = ini - i;
      if (atras < 0) {
        cel += '<i class="l-1"></i>';
        continue;
      }
      const d = fechaN(atras),
        k = UTN.hoy(d),
        x = P.days[k] || {},
        v = (x.ex || 0) + (x.rev || 0) * 3 + (x.nuevo || 0) * 3;
      const nivel = v <= 0 ? 0 : v < m / 2 ? 1 : v < m ? 2 : v < m * 2 ? 3 : 4;
      cel += `<i class="l${nivel}" title="${esc(d.toLocaleDateString('es-AR', { day: 'numeric', month: 'short' }))}: ${v ? plural(x.ex || 0, 'ejercicio') + (x.rev ? ', ' + plural(x.rev, 'repaso') : '') : 'sin actividad'}"></i>`;
    }
    return `<div class="heat" role="img" aria-label="Calendario de actividad de las últimas ${semanas} semanas">${cel}</div><p class="note heat-leg">Menos <i class="l0"></i><i class="l1"></i><i class="l2"></i><i class="l3"></i><i class="l4"></i> más · cada cuadro es un día (el más oscuro: pasaste tu meta del día dos veces)</p>`;
  };

  /* ---------- evolución: cuánto cubriste / firme / dominado a lo largo del tiempo ---------- */
  M.serieEvolucion = (maxDias) => {
    const ks = Object.keys(P.hist || {}).sort();
    if (ks.length < 2) return null;
    const ini = new Date(ks[0] + 'T00:00:00'),
      fin = new Date(UTN.hoy() + 'T00:00:00');
    let n = Math.round((fin - ini) / 864e5) + 1;
    const desde = Math.max(0, n - (maxDias || 90));
    const out = [];
    let ult = { c: 0, f: 0, d: 0 };
    for (let i = 0; i < n; i++) {
      const d = new Date(ini);
      d.setDate(d.getDate() + i);
      const h = P.hist[UTN.hoy(d)];
      if (h) ult = h;
      if (i >= desde) out.push({ k: UTN.hoy(d), c: ult.c || 0, f: ult.f || 0, d: ult.d || 0 });
    }
    return out.length >= 2 ? out : null;
  };
  M.evolucionHTML = () => {
    const s = M.serieEvolucion(90);
    if (!s) return '<p class="note">El gráfico aparece cuando tengas datos de dos días distintos: abrí la app mañana y vas a ver tu primera línea.</p>';
    const W = 600,
      H = 170,
      pl = 30,
      pb = 22,
      pt = 8,
      pr = 8;
    const my = Math.max(5, ...s.map((p) => p.c));
    const X = (i) => pl + (i / (s.length - 1)) * (W - pl - pr),
      Y = (v) => pt + (1 - v / my) * (H - pt - pb);
    const linea = (campo, cls) => `<polyline class="ev ${cls}" points="${s.map((p, i) => X(i).toFixed(1) + ',' + Y(p[campo]).toFixed(1)).join(' ')}"/>`;
    const ult = s[s.length - 1],
      pri = s[0];
    const lbl = (k) => new Date(k + 'T00:00:00').toLocaleDateString('es-AR', { day: 'numeric', month: 'short' });
    return `<svg class="evo-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Evolución: ${ult.c} temas cubiertos, ${ult.f} firmes, ${ult.d} dominados"><line x1="${pl}" y1="${Y(0)}" x2="${W - pr}" y2="${Y(0)}" class="ev-ax"/><line x1="${pl}" y1="${Y(my)}" x2="${W - pr}" y2="${Y(my)}" class="ev-ax dash"/>
      <text x="${pl - 4}" y="${Y(my) + 4}" class="ev-t" text-anchor="end">${my}</text><text x="${pl - 4}" y="${Y(0) + 4}" class="ev-t" text-anchor="end">0</text>
      <text x="${pl}" y="${H - 6}" class="ev-t">${esc(lbl(pri.k))}</text><text x="${W - pr}" y="${H - 6}" class="ev-t" text-anchor="end">hoy</text>
      ${linea('c', 'c')}${linea('f', 'f')}${linea('d', 'd')}</svg>
      <p class="ev-leg"><span class="c">● cubiertos: ${ult.c}</span><span class="f">● firmes o más: ${ult.f}</span><span class="d">● dominados: ${ult.d}</span></p>`;
  };

  /* ---------- logros: insignias por cosas que valen la pena (no por tiempo pasado en la app) ---------- */
  M.contexto = () => {
    const a = A(),
      R = L.resumen();
    const mat = new Set();
    let ejOk = 0;
    Object.keys(P.ex).forEach((id) => {
      if (P.ex[id].s === 'ok') ejOk++;
      const x = a.IDX[id];
      if (x) mat.add(x.s.id);
    });
    const dias = Object.values(P.days);
    let reales = 0;
    Object.values(P.real).forEach((v) => (reales += (v || []).length));
    const sg = (P.conf && P.conf.s) || { n: 0, ok: 0 };
    return {
      ejOk,
      dom: R.cnt.dominado,
      firm: R.cnt.firme + R.cnt.dominado,
      cub: R.total - R.cnt.nuevo - R.cnt.curso,
      racha: L.racha().dias,
      metaDias: dias.filter((d) => d.meta).length,
      revs: dias.reduce((t, d) => t + (d.rev || 0), 0),
      materias: mat.size,
      errAprov: Object.values(P.errs).filter((e) => e.hc && e.fixed).length,
      seguroN: sg.n,
      seguroPct: sg.n ? sg.ok / sg.n : 0,
      reales,
      cur: (P.cur || []).length,
      propios: (P.custom || []).length,
      notas: Object.keys(P.notes || {}).length
    };
  };
  const LG = (id, ico, t, d, ok, prog) => ({ id, ico, t, d, ok, prog });
  M.LOGROS = [
    LG('primer-paso', '👣', 'Primer paso', 'Resolviste tu primer ejercicio.', (c) => c.ejOk >= 1, (c) => [c.ejOk, 1]),
    LG('ej-50', '🔥', 'Entrando en calor', '50 ejercicios resueltos.', (c) => c.ejOk >= 50, (c) => [c.ejOk, 50]),
    LG('ej-300', '⚙️', 'Máquina de aprender', '300 ejercicios resueltos.', (c) => c.ejOk >= 300, (c) => [c.ejOk, 300]),
    LG('ej-1000', '🏔', 'Mil ejercicios', '1000 ejercicios resueltos.', (c) => c.ejOk >= 1000, (c) => [c.ejOk, 1000]),
    LG('firme-1', '🧠', 'Se te quedó', 'Un tema que recordaste pasado un tiempo (firme).', (c) => c.firm >= 1, (c) => [c.firm, 1]),
    LG('dom-1', '💎', 'Dominaste uno', 'Un tema recordado 3 veces con semanas de por medio.', (c) => c.dom >= 1, (c) => [c.dom, 1]),
    LG('dom-5', '💠', 'Cinco dominados', '5 temas dominados de verdad.', (c) => c.dom >= 5, (c) => [c.dom, 5]),
    LG('dom-25', '👑', 'Biblioteca propia', '25 temas dominados.', (c) => c.dom >= 25, (c) => [c.dom, 25]),
    LG('racha-3', '🌱', 'Tres días seguidos', 'Racha de 3 días.', (c) => c.racha >= 3, (c) => [c.racha, 3]),
    LG('racha-7', '🌿', 'Semana completa', 'Racha de 7 días.', (c) => c.racha >= 7, (c) => [c.racha, 7]),
    LG('racha-30', '🌳', 'Un mes', 'Racha de 30 días.', (c) => c.racha >= 30, (c) => [c.racha, 30]),
    LG('meta-1', '🎯', 'Meta cumplida', 'Llegaste a tu meta del día.', (c) => c.metaDias >= 1, (c) => [c.metaDias, 1]),
    LG('meta-7', '🏅', 'Siete metas', 'Cumpliste la meta del día 7 veces.', (c) => c.metaDias >= 7, (c) => [c.metaDias, 7]),
    LG('repaso-1', '🔁', 'Primer repaso', 'Completaste un repaso de un tema.', (c) => c.revs >= 1, (c) => [c.revs, 1]),
    LG('repaso-25', '⏳', 'Memoria entrenada', '25 repasos completados.', (c) => c.revs >= 25, (c) => [c.revs, 25]),
    LG('error-valioso', '💡', 'Error aprovechado', 'Corregiste algo en lo que estabas seguro y fallaste: la mejor forma de aprender.', (c) => c.errAprov >= 1, (c) => [c.errAprov, 1]),
    LG('calibrado', '🎚', 'Te conocés', 'Marcaste "seguro" 20 veces y acertaste el 90 % o más.', (c) => c.seguroN >= 20 && c.seguroPct >= 0.9, (c) => [Math.min(c.seguroN, 20), 20]),
    LG('explorador', '🧭', 'Explorador', 'Ejercicios en 5 materias distintas.', (c) => c.materias >= 5, (c) => [c.materias, 5]),
    LG('polimata', '🌐', 'Polímata', 'Ejercicios en 12 materias distintas.', (c) => c.materias >= 12, (c) => [c.materias, 12]),
    LG('manos', '🛠', 'Manos a la obra', 'Registraste una práctica real.', (c) => c.reales >= 1, (c) => [c.reales, 1]),
    LG('curioso', '❓', 'Mente curiosa', '3 cosas anotadas en la bandeja de curiosidad.', (c) => c.cur >= 3, (c) => [c.cur, 3]),
    LG('notas', '📝', 'Con tus palabras', 'Escribiste notas en 3 temas.', (c) => c.notas >= 3, (c) => [c.notas, 3]),
    LG('constructor', '🧱', 'Constructor', 'Creaste tu primer tema propio.', (c) => c.propios >= 1, (c) => [c.propios, 1])
  ];
  M.logrosHTML = () => {
    const c = A() ? M.contexto() : null,
      got = M.LOGROS.filter((l) => P.logros[l.id]).length;
    return `<p class="note">${got} de ${M.LOGROS.length} desbloqueados. Premian cosas que sirven (repasar, corregir errores, dominar), no horas frente a la pantalla.</p><div class="logros">${M.LOGROS.map((l) => {
      const t = P.logros[l.id],
        pr = !t && c && l.prog ? l.prog(c) : null;
      return `<div class="logro${t ? ' on' : ''}" title="${esc(l.d)}"><span class="lg-i">${t ? l.ico : '🔒'}</span><b>${esc(l.t)}</b><small>${t ? new Date(t).toLocaleDateString('es-AR', { day: 'numeric', month: 'short' }) : pr ? Math.min(pr[0], pr[1]) + ' / ' + pr[1] : esc(l.d)}</small></div>`;
    }).join('')}</div>`;
  };

  /* ---------- avisos en pantalla ---------- */
  M.toast = (ico, titulo, texto) => {
    let box = document.getElementById('toasts');
    if (!box) {
      box = document.createElement('div');
      box.id = 'toasts';
      box.setAttribute('role', 'status');
      box.setAttribute('aria-live', 'polite');
      document.body.appendChild(box);
    }
    const t = document.createElement('div');
    t.className = 'toast';
    t.innerHTML = `<span class="t-ico">${ico}</span><div><b>${esc(titulo)}</b><span>${esc(texto || '')}</span></div>`;
    t.onclick = () => t.remove();
    box.appendChild(t);
    setTimeout(() => t.remove(), 5500);
  };

  /* ---------- revisión: desbloquea logros, sube de nivel, marca la meta y guarda la foto del día ---------- */
  const save0 = UTN.save;
  M.check = () => {
    const a = A();
    if (!a || !a.STGS) return;
    let cambio = false;
    const avisos = [];
    const hoy = UTN.hoy(),
      meta = M.meta(),
      d = P.days[hoy];
    if (meta > 0 && d && (d.ex || 0) >= meta && !d.meta) {
      d.meta = true;
      cambio = true;
      avisos.push(['🎯', 'Meta del día cumplida', 'Todo lo que hagas ahora es de regalo.']);
    }
    const c = M.contexto();
    const silencioso = !P.logros._init; // la primera vez se desbloquea lo que ya tenías, sin llenar la pantalla de avisos
    M.LOGROS.forEach((l) => {
      if (!P.logros[l.id] && l.ok(c)) {
        P.logros[l.id] = Date.now();
        cambio = true;
        if (!silencioso) avisos.push([l.ico, 'Logro: ' + l.t, l.d]);
      }
    });
    if (silencioso) {
      P.logros._init = Date.now();
      cambio = true;
    }
    const nv = M.nivel(P.xp);
    if (P.logros._nivel == null) {
      P.logros._nivel = nv.n;
      cambio = true;
    } else if (nv.n > P.logros._nivel) {
      P.logros._nivel = nv.n;
      cambio = true;
      avisos.push(['⬆️', 'Subiste al nivel ' + nv.n, nv.nombre]);
    }
    const h = { c: c.cub, f: c.firm, d: c.dom },
      p = P.hist[hoy];
    if (!p || p.c !== h.c || p.f !== h.f || p.d !== h.d) {
      P.hist[hoy] = h;
      cambio = true;
    }
    if (cambio) save0.call(UTN);
    avisos.slice(0, 3).forEach((x) => M.toast(x[0], x[1], x[2]));
  };
  let tm = null;
  M.programar = () => {
    clearTimeout(tm);
    tm = setTimeout(() => {
      try {
        M.check();
      } catch (e) {
        console.error(e);
      }
    }, 600);
  };
  UTN.save = function () {
    const r = save0.apply(this, arguments);
    M.programar();
    return r;
  };
  setTimeout(M.programar, 1200); // al abrir la app (ya existe UTN.app)

  /* ---------- repaso rápido: 2 temas mezclados, sin armar plan ---------- */
  M.rapido = () => {
    const a = A();
    let l = a.memDue().slice(0, 2);
    if (l.length < 2) l = l.concat(a.memAdelantables().filter((x) => !l.includes(x)).slice(0, 2 - l.length));
    if (!l.length) return M.toast('🌱', 'Todavía no hay nada para repasar', 'Primero estudiá algún tema y después vuelve acá.');
    a.go({ name: 'mix', kind: 'repaso', ids: l.map((x) => x.st.id) });
  };

  /* ---------- "mi porqué" ---------- */
  M.propositoHTML = () => {
    const t = (UTN.cfg().proposito || '').trim();
    return `<section class="propo"><div class="propo-t">${t ? '<p class="propo-q">“' + esc(t) + '”</p><p class="note">Tu porqué. Léelo antes de decidir si hoy estudiás.</p>' : '<p><b>¿Para qué estudiás?</b></p><p class="note">Escribí tu porqué con tus palabras (ej.: "quiero entender cómo funciona todo" o "quiero ser alguien que sabe resolver problemas"). Te lo muestro en esta pantalla, que es donde se decide si arrancar.</p>'}</div><div class="propo-a"><button type="button" class="btn sm ghost" data-m="propo">${t ? '✎ Editar' : '✎ Escribirlo'}</button></div></section>`;
  };
  const bindProposito = (root) => {
    const b = root.querySelector('[data-m=propo]');
    if (!b) return;
    b.onclick = () => {
      const box = root.querySelector('.propo');
      box.innerHTML = `<div class="propo-t"><textarea rows="3" maxlength="300" class="essay-in" placeholder="Estudio para…">${esc(UTN.cfg().proposito || '')}</textarea></div><div class="propo-a"><button type="button" class="btn sm" data-m="psave">Guardar</button></div>`;
      box.querySelector('[data-m=psave]').onclick = () => {
        UTN.setCfg('proposito', box.querySelector('textarea').value.trim());
        box.outerHTML = M.propositoHTML();
        bindProposito(root);
      };
      box.querySelector('textarea').focus();
    };
  };

  /* ---------- tarjeta de inicio ---------- */
  /* si hay bastante progreso y hace tiempo que no se guarda afuera, se avisa (borrar los datos del navegador o desinstalar la app lo pierde todo) */
  M.backupAviso = () => {
    const ult = (P.cfg || {}).ultimoBackup,
      n = Object.keys(P.ex).length;
    if (n < 20) return '';
    const dias = ult ? Math.floor((Date.now() - ult) / 864e5) : null;
    if (dias != null && dias < 14) return '';
    return `<p class="backup-aviso">💾 ${dias == null ? 'Todavía no guardaste una copia de tu progreso.' : 'Hace ' + dias + ' días que no guardás una copia.'} Si se borran los datos del navegador o desinstalás la app, se pierde todo.<button type="button" class="btn sm ghost" data-m="backup">Guardar copia</button></p>`;
  };
  M.homeHTML = () => {
    const nv = M.nivel(P.xp),
      s = M.semana(),
      r = L.racha();
    return `<section class="tuhoy"><div class="th-ring">${M.anilloHTML()}</div>
      <div class="th-main"><b class="th-nv">Nivel ${nv.n} · ${esc(nv.nombre)}</b><div class="lvlbar" title="${nv.xp - nv.desde} de ${nv.hasta - nv.desde} xp para el próximo nivel"><i style="width:${Math.round(nv.pct * 100)}%"></i></div>
      <small>${nv.hasta - nv.xp} xp para el nivel ${nv.n + 1} · ${plural(r.dias, 'día')} de racha · esta semana: ${plural(s.a.dias, 'día')} de estudio</small></div>
      <div class="th-acts"><button type="button" class="btn sm" data-m="rapido" title="6 ejercicios de 2 temas que toca repasar">⚡ Repaso rápido</button><button type="button" class="btn sm ghost" data-m="temas" title="Crear un tema nuevo para estudiar lo que quieras">➕ Mis temas</button></div>${M.backupAviso()}</section>`;
  };
  M.bindHome = (root) => {
    root.querySelectorAll('[data-m=rapido]').forEach((b) => (b.onclick = M.rapido));
    root.querySelectorAll('[data-m=temas]').forEach((b) => (b.onclick = () => A().go({ name: 'mistemas' })));
    root.querySelectorAll('[data-m=backup]').forEach((b) => (b.onclick = () => UTN.openSyncDialog && UTN.openSyncDialog()));
  };

  /* ---------- pantallas existentes: se les agregan secciones ---------- */
  const envolver = (nombre, extra) => {
    const orig = V[nombre];
    if (!orig) return;
    V[nombre] = function () {
      const r = orig.apply(this, arguments);
      try {
        extra(A().host);
      } catch (e) {
        console.error(e);
      }
      return r;
    };
  };
  envolver('hoy', (el) => {
    const bar = el.querySelector('.hoybar'),
      st = el.querySelector('.hoystats');
    if (bar) bar.insertAdjacentHTML('beforebegin', M.propositoHTML());
    if (st) st.insertAdjacentHTML('afterend', `<section class="sec meta-sec">${M.anilloHTML()}<div><h2>Tu semana</h2>${M.semanaHTML()}<p><button type="button" class="btn sm" data-m="rapido">⚡ Repaso rápido (6 ejercicios)</button> <button type="button" class="btn sm ghost" data-m="temas">➕ Crear un tema propio</button></p></div></section>`);
    bindProposito(el);
    M.bindHome(el);
    // cada curiosidad anotada se puede convertir en un tema propio con un toque
    el.querySelectorAll('[data-h=curcopy]').forEach((b) => {
      const c = P.cur.find((x) => x.id === b.dataset.id);
      if (!c) return;
      const n = document.createElement('button');
      n.type = 'button';
      n.className = 'btn sm';
      n.textContent = '➕ Hacer tema';
      n.onclick = () => A().go({ name: 'mistemas', tema: c.txt, cur: c.id });
      b.before(n);
    });
  });
  envolver('progreso', (el) => {
    const nv = M.nivel(P.xp),
      primera = el.querySelector('.sec');
    if (!primera) return;
    primera.insertAdjacentHTML(
      'beforebegin',
      `<section class="sec"><h2>Nivel ${nv.n} · ${esc(nv.nombre)}</h2><div class="lvlbar"><i style="width:${Math.round(nv.pct * 100)}%"></i></div><p class="note">${nv.xp} xp · faltan ${nv.hasta - nv.xp} para el nivel ${nv.n + 1}. Los puntos salen de resolver bien (y cuestan un poco las pistas): son una brújula, lo que de verdad cuenta son los temas dominados.</p></section>
      <section class="sec"><h2>Evolución</h2><p class="note">Cuántos temas tenés cubiertos, firmes y dominados con el paso de los días. Que suba despacio es lo normal.</p>${M.evolucionHTML()}</section>
      <section class="sec"><h2>Constancia</h2>${M.calendarioHTML(17)}<h3 class="h3s">Esta semana</h3>${M.semanaHTML()}</section>
      <section class="sec"><h2>Logros</h2>${M.logrosHTML()}</section>`
    );
  });
  envolver('ajustes', (el) => {
    const g = el.querySelector('.aj-grid');
    if (!g) return;
    g.insertAdjacentHTML('afterbegin', `<label>Meta diaria de ejercicios<input type="number" min="0" max="100" value="${M.meta()}" data-mj="meta"><small>Un número chico y fácil de cumplir funciona mejor que uno ambicioso. 0 = sin meta.</small></label>`);
    const i = g.querySelector('[data-mj=meta]');
    i.onchange = () => UTN.setCfg('metaDia', Math.max(0, Math.min(100, +i.value || 0)));
    // recordatorio diario: solo en la app de Android (el navegador no puede avisar con la app cerrada)
    const br = window.AndroidBridge && typeof window.AndroidBridge.setReminder === 'function' ? window.AndroidBridge : null;
    if (!br) return;
    let st = { on: false, h: 20, m: 0, perm: true };
    try {
      st = JSON.parse(br.reminderState());
    } catch (e) {}
    const z = (n) => (n < 10 ? '0' : '') + n;
    const sec = document.createElement('section');
    sec.className = 'sec';
    sec.innerHTML = `<h2>🔔 Recordatorio diario</h2><p class="note">La memoria se entrena volviendo a tiempo: un aviso por día, a la hora que elijas, para hacer tus repasos. No usa internet.</p>
      <div class="aj-grid"><label class="chk"><input type="checkbox" id="rec-on" ${st.on ? 'checked' : ''}> Avisarme todos los días</label><label>Hora del aviso<input type="time" id="rec-h" value="${z(st.h)}:${z(st.m)}"></label></div>
      <p class="aviso rec-perm" ${st.on && !st.perm ? '' : 'hidden'}>Falta el permiso de notificaciones: activalo en Ajustes de Android → Aplicaciones → Parcialario → Notificaciones.</p>`;
    g.closest('.sec').after(sec);
    const on = sec.querySelector('#rec-on'),
      hh = sec.querySelector('#rec-h');
    const aplicar = () => {
      const [h, m] = (hh.value || '20:00').split(':').map(Number);
      if (on.checked) br.setReminder(h, m);
      else br.cancelReminder();
    };
    on.onchange = aplicar;
    hh.onchange = () => on.checked && aplicar();
  });
})();
