/* sync.js — Importación / exportación de progreso entre dispositivos
 *
 * Formato del archivo .json exportado:
 * {
 *   _fmt:    "parcialario-backup",   // firma para validar
 *   _ver:    2,                       // versión del esquema (integer, incrementar si cambia la forma)
 *   _app:    "parcialario-tup",       // para distinguir de otros proyectos
 *   _ts:     1234567890,              // timestamp UNIX de la exportación
 *   ex:      { <exId>: { s, tries, best } },
 *   errs:    { <exId>: { subj, stage, when, n, fixed, detail } },
 *   xp:      0,
 *   exams:   [],
 *   seen:    { <stageId>: 1 },
 *   srs:     { <stageId>: { ... } }
 *   // ⚠ NUNCA incluye claves de Groq ni parcialario-ia-key
 * }
 *
 * Estrategia de merge ("sumar sin borrar"):
 *   - xp:    max(local, importado)
 *   - ex:    si el local ya es 'ok', se mantiene; si el importado es 'ok', gana
 *             tries y best se toman el máximo
 *   - errs:  se une; si fixed=true en alguno de los dos, queda fixed=true
 *   - seen:  unión simple
 *   - exams: se concatenan (sin duplicar por ts)
 *   - srs:   se toma el de mayor 'reps' (el más avanzado), o si uno tiene
 *             olv=true y el otro no, gana el que NO lo tiene
 *   - Materias/etapas no presentes localmente: se ignoran graciosamente
 *     (versión anterior: campos extra en el JSON importado son ignorados)
 */
(function () {
  const UTN = window.UTN;
  const P   = UTN.progress;

  const FMT  = 'parcialario-backup';
  const APP  = 'parcialario-tup';
  const VER  = 4;                   // bump esto si cambias el esquema


  /* Todo lo que se guarda y se lleva en un backup (sin claves de IA). Si agregás un campo a UTN.progress, sumalo acá. */
  const CAMPOS = ['ex', 'errs', 'exams', 'seen', 'srs', 'cfg', 'skip', 'conf', 'notes', 'flags', 'cur', 'real', 'days', 'logros', 'hist', 'custom', 'diario', 'puentes', 'xpc', 'notas'];
  const LISTAS = ['exams', 'cur', 'custom', 'diario', 'notas'];
  function snapshotData() {
    UTN.xpPlegar();
    const o = { xp: P.xp || 0 };
    CAMPOS.forEach((k) => { o[k] = JSON.parse(JSON.stringify(P[k] === undefined ? (LISTAS.includes(k) ? [] : {}) : P[k])); });
    return o;
  }
  UTN.snapshotProgreso = snapshotData;

  /* ── IDENTIDAD DE ESTE DISPOSITIVO (no viaja en el backup: cada navegador o celu tiene la suya) ── */
  const KDEV = 'parcialario-dispositivo';
  UTN.dispositivo = function () {
    let d = null;
    try { d = localStorage.getItem(KDEV); } catch (e) {}
    if (!d || !/^[a-z0-9-]{3,48}$/.test(d)) {
      const az = Array.from(crypto.getRandomValues(new Uint8Array(6)), (b) => (b % 36).toString(36)).join('');
      d = (window.AndroidBridge ? 'celu-' : 'pc-') + az;
      try { localStorage.setItem(KDEV, d); } catch (e) {}
    }
    return d;
  };

  /* ── XP QUE SE SUMA ENTRE DISPOSITIVOS ──────────────────────────
   * Antes el XP se mezclaba con max(): si ganabas 50 en la compu y 30 en el celu, quedaban 50.
   * Ahora: xpc.base = el XP que había al empezar (se mezcla con max, como antes) y
   * xpc.por[dispositivo] = { mas, menos } lo que ganó y gastó cada uno desde entonces (solo crecen: se mezclan con max).
   * XP = base + Σ(mas − menos). "Plegar" pasa a la cuenta de este dispositivo lo que cambió P.xp desde la última vez. */
  const xpTotal = (c) => (c.base || 0) + Object.values(c.por || {}).reduce((s, d) => s + (d.mas || 0) - (d.menos || 0), 0);
  UTN.xpPlegar = function () {
    const c = (P.xpc = P.xpc && typeof P.xpc === 'object' ? P.xpc : {});
    if (typeof c.base !== 'number') { c.base = P.xp || 0; c.por = {}; return; }
    c.por = c.por || {};
    const d = (P.xp || 0) - xpTotal(c);
    if (!d) return;
    const yo = (c.por[UTN.dispositivo()] = c.por[UTN.dispositivo()] || { mas: 0, menos: 0 });
    if (d > 0) yo.mas += d; else yo.menos += -d;
  };
  function mezclarXp(data) {
    const c = P.xpc;
    const i = data.xpc;
    if (i && typeof i.base === 'number') {
      c.base = Math.max(c.base || 0, i.base);
      Object.keys(i.por || {}).forEach((k) => {
        const a = i.por[k] || {}, l = (c.por[k] = c.por[k] || { mas: 0, menos: 0 });
        l.mas = Math.max(l.mas || 0, a.mas || 0);
        l.menos = Math.max(l.menos || 0, a.menos || 0);
      });
      P.xp = Math.max(0, xpTotal(c));
    } else {
      // backup viejo (sin xpc): como antes, gana el mayor; la diferencia pasa a la base compartida
      const t = xpTotal(c);
      if ((data.xp || 0) > t) c.base += (data.xp || 0) - t;
      P.xp = Math.max(0, xpTotal(c));
    }
  }

  /* ── CÓDIGO DE SINCRONIZACIÓN (sin archivos ni servidor) ────────
   * El progreso se comprime (gzip) y se pasa a texto: se copia en la compu, se manda por WhatsApp/mail
   * "a uno mismo" y se pega en el celu (o al revés). Siempre se SUMA: no pisa lo que ya hay. */
  const aB64 = (bytes) => { let s = ''; for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000)); return btoa(s); };
  const deB64 = (t) => { const s = atob(t); const b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i); return b; };
  const flujo = async (bytes, Ctor, formato) => {
    const st = new Ctor(formato);
    const w = st.writable.getWriter(); w.write(bytes); w.close();
    return new Uint8Array(await new Response(st.readable).arrayBuffer());
  };
  UTN.codigoSync = async function () {
    const json = JSON.stringify({ _fmt: FMT, _ver: VER, _app: APP, _ts: Date.now(), ...snapshotData() });
    const crudo = new TextEncoder().encode(json);
    if (typeof CompressionStream === 'function') return 'PARC1:' + aB64(await flujo(crudo, CompressionStream, 'gzip'));
    return 'PARC0:' + aB64(crudo);
  };
  UTN.leerCodigoSync = async function (texto) {
    const t = String(texto || '').replace(/\s+/g, '');
    const m = t.match(/^PARC([01]):([A-Za-z0-9+/=]+)$/);
    if (!m) throw new Error('Ese texto no es un código de Parcialario (tiene que empezar con PARC1:). Copialo completo.');
    let bytes;
    try { bytes = deB64(m[2]); } catch (e) { throw new Error('El código está incompleto o tiene caracteres de más.'); }
    if (m[1] === '1') {
      if (typeof DecompressionStream !== 'function') throw new Error('Este navegador no puede descomprimir el código. Usá el archivo de backup.');
      try { bytes = await flujo(bytes, DecompressionStream, 'gzip'); } catch (e) { throw new Error('El código está cortado: copialo de nuevo completo.'); }
    }
    return UTN.parseBackup(new TextDecoder().decode(bytes));
  };
  /* fecha del último backup (archivo o código): para recordar hacerlo de vez en cuando */
  UTN.marcarBackup = function () { P.cfg = P.cfg || {}; P.cfg.ultimoBackup = Date.now(); UTN.save(); };

  /* ── EXPORTAR ─────────────────────────────────────────────────── */
  UTN.exportProgress = function () {
    // Snapshot limpio: sin claves de IA
    const payload = {
      _fmt:  FMT,
      _ver:  VER,
      _app:  APP,
      _ts:   Date.now(),
      ...snapshotData()
    };
    const jsonStr  = JSON.stringify(payload, null, 2);
    const date     = new Date().toISOString().slice(0, 10);
    const filename = `parcialario-progreso-${date}.json`;

    if (window.AndroidBridge && typeof window.AndroidBridge.saveBackup === 'function') {
      return window.AndroidBridge.saveBackup(jsonStr, filename);
    }

    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href     = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(url); a.remove(); }, 1000);
    return true;
  };

  UTN.shareProgress = function () {
    const payload = {
      _fmt:  FMT,
      _ver:  VER,
      _app:  APP,
      _ts:   Date.now(),
      ...snapshotData()
    };
    const jsonStr  = JSON.stringify(payload, null, 2);
    const date     = new Date().toISOString().slice(0, 10);
    const filename = `parcialario-progreso-${date}.json`;

    if (window.AndroidBridge && typeof window.AndroidBridge.shareBackup === 'function') {
      return window.AndroidBridge.shareBackup(jsonStr, filename);
    }
    return false;
  };

  /* ── PARSEAR Y VALIDAR ────────────────────────────────────────── */
  UTN.parseBackup = function (text) {
    let data;
    try { data = JSON.parse(text); }
    catch (e) { throw new Error('El archivo no es JSON válido.'); }

    if (data._fmt !== FMT)  throw new Error('El archivo no es un backup de Parcialario.');
    if (data._app !== APP)  throw new Error('El backup pertenece a otra aplicación.');
    if (typeof data._ver !== 'number') throw new Error('El backup no tiene versión.');
    if (data._ver > VER)
      console.warn(`[sync] Backup de versión ${data._ver} (esta app es v${VER}). Se importará lo compatible.`);

    return data;
  };

  /* ── MERGE (sumar sin sobreescribir lo que ya progresaste) ───── */
  UTN.mergeProgress = function (data) {
    UTN.xpPlegar(); // lo ganado acá desde la última vez queda a nombre de este dispositivo antes de mezclar
    /* ── temas propios primero: así sus ejercicios y repasos ya son "conocidos" al sumar lo demás ── */
    (data.custom || []).forEach((ms) => {
      if (!ms || typeof ms.id !== 'string' || !Array.isArray(ms.stages)) return;
      let loc = P.custom.find((x) => x.id === ms.id);
      if (!loc) {
        loc = { id: ms.id, name: ms.name, short: ms.short, color: 'mis', blurb: ms.blurb, stages: [], plan: [], custom: true };
        P.custom.push(loc);
        UTN.subjects.push(loc);
      }
      const ids = new Set(loc.stages.map((st) => st.id)), tit = new Set(loc.stages.map((st) => st.title.toLowerCase()));
      ms.stages.forEach((st) => {
        if (!st || !Array.isArray(st.exercises) || !st.exercises.length || ids.has(st.id) || tit.has(String(st.title).toLowerCase())) return;
        loc.stages.push(st);
      });
      const pl = new Set(loc.plan.map((p) => p.titulo.toLowerCase()));
      (ms.plan || []).forEach((p) => {
        if (p && p.titulo && !pl.has(p.titulo.toLowerCase()) && !loc.stages.some((st) => st.title.toLowerCase() === p.titulo.toLowerCase())) loc.plan.push(p);
      });
    });
    if (UTN.app && UTN.app.reindexar) UTN.app.reindexar();

    const knownExIds  = new Set(Object.keys(window.UTN._IDX || {}));
    const knownStgIds = new Set(
      (UTN.subjects || []).flatMap(s => s.stages.map(st => st.id))
    );

    /* ── ex ── */
    const srcEx = data.ex || {};
    Object.keys(srcEx).forEach(id => {
      if (knownExIds.size > 0 && !knownExIds.has(id)) return; // materia desconocida: ignorar
      const imp = srcEx[id];
      const loc = P.ex[id];
      if (!loc) {
        P.ex[id] = Object.assign({ tries: 0, best: 0 }, imp);
        return;
      }
      // local existe: solo mejora, nunca retrocede
      if (loc.s !== 'ok' && imp.s === 'ok') loc.s = 'ok';
      loc.tries = Math.max(loc.tries || 0, imp.tries || 0);
      loc.best  = Math.max(loc.best  || 0, imp.best  || 0);
      loc.fails = Math.max(loc.fails || 0, imp.fails || 0);
      loc.cl    = Math.max(loc.cl    || 0, imp.cl    || 0);
      loc.last  = Math.max(loc.last  || 0, imp.last  || 0);
    });

    /* ── errs ── */
    const srcErrs = data.errs || {};
    Object.keys(srcErrs).forEach(id => {
      if (knownExIds.size > 0 && !knownExIds.has(id)) return;
      const imp = srcErrs[id];
      const loc = P.errs[id];
      if (!loc) { P.errs[id] = imp; return; }
      // si alguno dice fixed, queda fixed
      loc.fixed = loc.fixed || imp.fixed;
      loc.hc    = loc.hc || imp.hc || false;
      loc.n     = Math.max(loc.n || 0, imp.n || 0);
      // conserva el detail más reciente
      if ((imp.when || 0) > (loc.when || 0)) {
        loc.when   = imp.when;
        loc.detail = imp.detail;
      }
    });

    /* ── xp: se suma lo de cada dispositivo (ver UTN.xpPlegar) ── */
    mezclarXp(data);

    /* ── exams ── */
    const srcExams = data.exams || [];
    const localTs  = new Set((P.exams || []).map(e => e.when));
    srcExams.forEach(e => {
      if (!localTs.has(e.when)) {
        P.exams.push(e);
        localTs.add(e.when);
      }
    });
    P.exams.sort((a, b) => a.when - b.when);

    /* ── historial de notas: se suman sin repetir ── */
    P.notas = P.notas || [];
    const vistas = new Set(P.notas.map((x) => x.when + '|' + x.id));
    (data.notas || []).forEach((x) => { if (!vistas.has(x.when + '|' + x.id)) P.notas.push(x); });
    P.notas.sort((a, b) => a.when - b.when);

    /* ── seen ── */
    const srcSeen = data.seen || {};
    Object.keys(srcSeen).forEach(id => { P.seen[id] = P.seen[id] || srcSeen[id]; });

    /* ── srs ── */
    const srcSrs = data.srs || {};
    Object.keys(srcSrs).forEach(id => {
      if (knownStgIds.size > 0 && !knownStgIds.has(id)) return;
      const imp = srcSrs[id];
      const loc = P.srs[id];
      if (!loc) { P.srs[id] = imp; return; }
      // si uno está olvidado y el otro no, ganael que no lo está
      if (loc.olv && !imp.olv) { P.srs[id] = imp; return; }
      if (imp.olv && !loc.olv) return;
      // ambos igual: tomar el más avanzado (más reps)
      if ((imp.n || 0) > (loc.n || 0) || ((imp.n || 0) === (loc.n || 0) && (imp.int || 0) > (loc.int || 0))) P.srs[id] = imp;
    });


    /* ── campos nuevos (v3): skip, conf, notes, flags, cur, real, days, cfg ── */
    const uni = (k) => { const src = data[k] || {}; Object.keys(src).forEach((id) => { if (P[k][id] === undefined) P[k][id] = src[id]; }); };
    uni('skip'); uni('notes'); uni('flags');
    Object.keys(data.conf || {}).forEach((k) => {
      const i = data.conf[k], l = (P.conf[k] = P.conf[k] || { n: 0, ok: 0 });
      if ((i.n || 0) > l.n) { l.n = i.n; l.ok = i.ok || 0; }
    });
    Object.keys(data.days || {}).forEach((d) => {
      const i = data.days[d], l = (P.days[d] = P.days[d] || { ex: 0, rev: 0, nuevo: 0 });
      ['ex', 'rev', 'nuevo'].forEach((k) => { l[k] = Math.max(l[k] || 0, i[k] || 0); });
    });
    UTN.revisarAprobados();
    /* diario y puentes (v5): el diario se suma sin duplicar por fecha de creación; de cada puente queda el más reciente */
    P.diario = P.diario || []; P.puentes = P.puentes || {};
    const dHave = new Set(P.diario.map((d) => d.when));
    (data.diario || []).forEach((d) => { if (!dHave.has(d.when)) P.diario.push(d); });
    P.diario.sort((a, b) => a.when - b.when);
    Object.keys(data.puentes || {}).forEach((k) => { const i = data.puentes[k], l = P.puentes[k]; if (!l || (i.when || 0) > (l.when || 0)) P.puentes[k] = i; });
    const curIds = new Set((P.cur || []).map((c) => c.id));
    (data.cur || []).forEach((c) => { if (!curIds.has(c.id)) P.cur.push(c); });
    Object.keys(data.real || {}).forEach((id) => {
      const have = new Set((P.real[id] || []).map((r) => r.when));
      (data.real[id] || []).forEach((r) => { if (!have.has(r.when)) (P.real[id] = P.real[id] || []).push(r); });
    });
    // ajustes: se conserva lo local; solo se completa lo que falte
    const c0 = data.cfg || {};
    Object.keys(c0).forEach((k) => { if (P.cfg[k] === undefined) P.cfg[k] = c0[k]; });

    /* ── logros, evolución y temas propios (v4) ── */
    Object.keys(data.logros || {}).forEach((k) => {
      const v = data.logros[k];
      if (k === '_nivel') P.logros[k] = Math.max(P.logros[k] || 0, v || 0);
      else if (!P.logros[k] || (v && v < P.logros[k])) P.logros[k] = v; // el más antiguo gana
    });
    Object.keys(data.hist || {}).forEach((d) => {
      const i = data.hist[d], l = P.hist[d];
      if (!l) P.hist[d] = i;
      else ['c', 'f', 'd'].forEach((k) => { l[k] = Math.max(l[k] || 0, i[k] || 0); });
    });
    Object.keys(data.days || {}).forEach((d) => { if (data.days[d].meta && P.days[d]) P.days[d].meta = true; });

    UTN.save();
  };

  /* ── IMPORTAR COMPLETO (sobrescribir todo) ────────────────────── */
  UTN.overwriteProgress = function (data) {
    Object.keys(P).forEach(k => delete P[k]);
    const base = { xp: data.xp || 0 };
    CAMPOS.forEach((k) => { base[k] = data[k] !== undefined ? data[k] : (LISTAS.includes(k) ? [] : {}); });
    Object.assign(P, base);
    // las materias propias del backup reemplazan a las actuales (se vuelve a leer todo)
    for (let i = UTN.subjects.length - 1; i >= 0; i--) if (UTN.subjects[i].custom) UTN.subjects.splice(i, 1);
    if (UTN.mistemas) UTN.mistemas.cargar();
    if (UTN.app && UTN.app.reindexar) UTN.app.reindexar();
    UTN.save();
  };

  /* ── UI: diálogo de sync ─────────────────────────────────────── */
  UTN.openSyncDialog = function () {
    const dlg = document.getElementById('syncDlg');
    if (!dlg) return;
    dlg.hidden = false;
    _syncUpdateStats();
  };

  function _syncUpdateStats() {
    const el = document.getElementById('syncStats');
    if (!el) return;
    const done  = Object.values(P.ex || {}).filter(r => r.s === 'ok').length;
    const total = Object.keys(P.ex || {}).length;
    const errs  = Object.values(P.errs || {}).filter(e => !e.fixed).length;
    el.textContent = `${done} ejercicios OK · ${P.xp || 0} XP · ${errs} errores pendientes · ${(P.exams || []).length} simulacros · ${Object.keys(P.skip || {}).length} temas salteados · ${(P.cur || []).length} curiosidades · ${(P.custom || []).length} materias propias · ` + (P.cfg && P.cfg.ultimoBackup ? 'último backup: ' + new Date(P.cfg.ultimoBackup).toLocaleDateString('es-AR') : 'todavía no hiciste backup');
  }

  /* llamado desde index.html una vez cargado el DOM */
  UTN.initSyncUI = function () {
    /* Registrar IDX para saber qué IDs son válidos en el merge */
    // Esto se llama desde app.js cuando el IDX ya está construido
    // UTN._IDX se setea en app.js

    const dlg      = document.getElementById('syncDlg');
    const closeBtn = document.getElementById('syncClose');
    const expBtn   = document.getElementById('syncExport');
    const shareBtn = document.getElementById('syncShare');
    const fileIn   = document.getElementById('syncFile');
    const impMerge = document.getElementById('syncMerge');
    const impOver  = document.getElementById('syncOverwrite');
    const resetBtn = document.getElementById('syncReset');
    const msgEl    = document.getElementById('syncMsg');

    function msg(text, type) {
      msgEl.textContent = text;
      msgEl.className   = 'sync-msg ' + (type || '');
      msgEl.hidden      = !text;
      if (text && msgEl.scrollIntoView) {
        msgEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }

    if (closeBtn) closeBtn.addEventListener('click', () => { dlg.hidden = true; msg(''); });

    if (shareBtn) {
      if (window.AndroidBridge && typeof window.AndroidBridge.shareBackup === 'function') {
        shareBtn.hidden = false;
        shareBtn.addEventListener('click', () => {
          UTN.shareProgress();
        });
      } else {
        shareBtn.hidden = true;
      }
    }

    if (expBtn) expBtn.addEventListener('click', () => {
      const ok = UTN.exportProgress();
      if (ok) UTN.marcarBackup();
      if (window.AndroidBridge) {
        if (ok) {
          msg('✓ Backup guardado en tu carpeta de Descargas.', 'ok');
        } else {
          msg('✗ No se pudo guardar el archivo.', 'err');
        }
      } else {
        msg('✓ Archivo descargado. Guardalo en la nube (Drive, WhatsApp, etc.) para llevarlo a otro dispositivo.', 'ok');
      }
    });

    const copyCode = document.getElementById('syncCopyCode');
    const codeIn = document.getElementById('syncCodeIn');
    const codeMerge = document.getElementById('syncCodeMerge');
    if (copyCode) copyCode.addEventListener('click', async () => {
      try {
        const c = await UTN.codigoSync();
        const ok = UTN.learn && UTN.learn.copiar ? await UTN.learn.copiar(c) : false;
        if (ok) { UTN.marcarBackup(); msg('✓ Código copiado (' + Math.max(1, Math.round(c.length / 1024)) + ' KB). Pegalo en el otro dispositivo.', 'ok'); }
        else { codeIn.value = c; codeIn.focus(); codeIn.select(); msg('No pude copiarlo solo: quedó en la caja de abajo, copialo a mano (seleccionar todo → copiar).', 'warn'); }
        _syncUpdateStats();
      } catch (e) { msg('✗ ' + e.message, 'err'); }
    });
    if (codeMerge) codeMerge.addEventListener('click', async () => {
      try {
        const data = await UTN.leerCodigoSync(codeIn.value);
        UTN.mergeProgress(data);
        codeIn.value = '';
        msg('✓ Progreso sumado. No se borró nada de lo que ya tenías.', 'ok');
        _syncUpdateStats();
        if (UTN.go) UTN.go({ name: 'home' }, false);
      } catch (e) { msg('✗ ' + e.message, 'err'); }
    });

    /* previsualizar nombre del archivo elegido */
    if (fileIn) fileIn.addEventListener('change', () => {
      msg('');
      impMerge.disabled = !fileIn.files.length;
      impOver.disabled  = !fileIn.files.length;
    });

    function readFile(cb) {
      const file = fileIn.files[0];
      if (!file) { msg('Elegí un archivo primero.', 'err'); return; }
      const reader = new FileReader();
      reader.onload = e => {
        let data;
        try { data = UTN.parseBackup(e.target.result); }
        catch (err) { msg('✗ ' + err.message, 'err'); return; }
        cb(data);
      };
      reader.readAsText(file);
    }

    if (impMerge) impMerge.addEventListener('click', () => {
      readFile(data => {
        UTN.mergeProgress(data);
        fileIn.value = '';
        impMerge.disabled = true;
        impOver.disabled  = true;
        msg('✓ Progreso sumado. No se borró nada de lo que ya tenías.', 'ok');
        _syncUpdateStats();
        // refrescar la vista principal si existe
        if (UTN.go) UTN.go({ name: 'home' }, false);
      });
    });

    if (impOver) impOver.addEventListener('click', () => {
      if (!impOver.dataset.sure) {
        impOver.dataset.sure = '1';
        impOver.textContent  = 'Confirmar: se reemplaza TODO tu progreso actual';
        msg('⚠ Esto borra tu progreso local y lo reemplaza por el del archivo. Tocá de nuevo para confirmar.', 'warn');
        return;
      }
      delete impOver.dataset.sure;
      impOver.textContent = 'Reemplazar con el archivo';
      readFile(data => {
        UTN.overwriteProgress(data);
        fileIn.value = '';
        impMerge.disabled = true;
        impOver.disabled  = true;
        msg('✓ Progreso reemplazado.', 'ok');
        _syncUpdateStats();
        if (UTN.go) UTN.go({ name: 'home' }, false);
      });
    });

    if (resetBtn) resetBtn.addEventListener('click', () => {
      if (!resetBtn.dataset.sure) {
        resetBtn.dataset.sure = '1';
        resetBtn.textContent  = 'Confirmar: borrar TODO mi progreso';
        msg('⚠ Esto elimina todo tu progreso. Tocá de nuevo si estás seguro.', 'warn');
        return;
      }
      delete resetBtn.dataset.sure;
      resetBtn.textContent = 'Reiniciar progreso';
      UTN.resetProgress();
      msg('✓ Progreso reiniciado.', 'ok');
      _syncUpdateStats();
      if (UTN.go) UTN.go({ name: 'home' }, false);
    });
  };
})();
