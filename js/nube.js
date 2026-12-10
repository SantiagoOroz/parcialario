/* nube.js — Sincronización automática entre la compu y el celu.
 *
 * Usa el worker "parcialario-sync" (Cloudflare, cuenta personal). Cada dispositivo sube su progreso
 * comprimido (el mismo código PARC1 de "Copiar mi código") y baja el de los otros dispositivos.
 * La mezcla es UTN.mergeProgress: SIEMPRE suma, nunca borra (ver sync.js).
 *
 * Cuándo: al abrir, cada 20 minutos con la app abierta, al volver a la app y al cerrarla/ocultarla (solo sube).
 * En Android además corre una vez por día en segundo plano (SyncJob.java abre este mismo juego sin pantalla, con #fondo).
 *
 * La clave (Bearer) NUNCA viaja en el backup ni en el APK:
 *  - compu: build.py la mete en la copia local (Parcialario.html) desde clave-sync.txt
 *  - celu: se carga por cable (adb) o pegándola en "Exportar / Importar" → Sincronización automática. */
(function () {
  const UTN = window.UTN;
  const AB = window.AndroidBridge;
  const URL_NUBE = 'https://parcialario-sync.tu-subdominio.workers.dev';
  const KCLAVE = 'parcialario-nube-clave';
  const KEST = 'parcialario-nube';
  const CADA = 20 * 60 * 1000;
  const fondo = location.hash === '#fondo';

  const N = (UTN.nube = {});
  const leer = (k, def) => {
    try {
      const v = localStorage.getItem(k);
      return v == null ? def : JSON.parse(v);
    } catch (e) {
      return def;
    }
  };
  const est = () => Object.assign({ vistos: {}, hash: '', ult: 0, err: '', subido: 0 }, leer(KEST, {}));
  const guardarEst = (e) => {
    try {
      localStorage.setItem(KEST, JSON.stringify(e));
    } catch (x) {}
  };

  /* ── configuración que llega del celu (cargada por cable con adb): clave de sync y clave de IA ── */
  if (AB && typeof AB.tomarConfig === 'function') {
    try {
      const c = JSON.parse(AB.tomarConfig() || '{}');
      if (c.syncToken) localStorage.setItem(KCLAVE, JSON.stringify(String(c.syncToken).trim()));
      if (c.iaKey && UTN.ai && !localStorage.getItem('parcialario-ia-key')) UTN.ai.setKey(String(c.iaKey).trim());
    } catch (e) {}
  }
  N.clave = () => leer(KCLAVE, '') || UTN.SYNC_TOKEN || '';
  N.activa = () => !!N.clave();
  N.setClave = (t) => {
    try {
      if (t) localStorage.setItem(KCLAVE, JSON.stringify(String(t).trim()));
      else localStorage.removeItem(KCLAVE);
    } catch (e) {}
  };
  N.estado = est;
  N.nombre = () => (AB ? 'Celular' : 'Compu') + ' · ' + UTN.dispositivo().slice(-4);

  /* huella del progreso (FNV-1a): si no cambió desde la última subida, no se vuelve a subir */
  const huella = (s) => {
    let h = 0x811c9dc5;
    for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 0x01000193);
    return (h >>> 0).toString(36) + ':' + s.length;
  };

  const pedir = async (ruta, opt) => {
    const ctl = typeof AbortController === 'function' ? new AbortController() : null;
    const t = ctl && setTimeout(() => ctl.abort(), 25000);
    try {
      const r = await fetch(URL_NUBE + ruta, Object.assign({ cache: 'no-store', signal: ctl && ctl.signal }, opt, { headers: Object.assign({ Authorization: 'Bearer ' + N.clave() }, (opt && opt.headers) || {}) }));
      if (r.status === 401) throw new Error('La clave de sincronización no es válida.');
      if (!r.ok) throw new Error('El servidor respondió ' + r.status + '.');
      return r.json();
    } catch (e) {
      if (e.name === 'AbortError') throw new Error('Sin respuesta del servidor (¿hay internet?).');
      if (e instanceof TypeError) throw new Error('Sin conexión a internet.');
      throw e;
    } finally {
      if (t) clearTimeout(t);
    }
  };

  /* sube el progreso propio si cambió */
  const subir = async (e, forzar) => {
    const h = huella(JSON.stringify(UTN.snapshotProgreso()));
    if (!forzar && h === e.hash) return false;
    const codigo = await UTN.codigoSync();
    await pedir('/progreso/' + UTN.dispositivo(), { method: 'PUT', body: codigo, headers: { 'Content-Type': 'text/plain', 'X-Nombre': N.nombre() } });
    e.hash = h;
    e.subido = Date.now();
    return true;
  };

  let enCurso = null;
  /* baja lo de los otros dispositivos, lo suma y sube lo propio. Devuelve { traidos, subido } */
  N.sincronizar = function (opt) {
    opt = opt || {};
    if (!N.activa()) return Promise.resolve({ traidos: 0, subido: false, off: true });
    if (enCurso) return enCurso;
    enCurso = (async () => {
      const e = est();
      try {
        const yo = UTN.dispositivo();
        const lista = (await pedir('/progreso')).dispositivos || [];
        let traidos = 0;
        for (const d of lista) {
          if (d.id === yo || !(d.ts > (e.vistos[d.id] || 0))) continue;
          const r = await pedir('/progreso/' + encodeURIComponent(d.id));
          UTN.mergeProgress(await UTN.leerCodigoSync(r.codigo));
          e.vistos[d.id] = r.ts || d.ts;
          traidos++;
        }
        const propio = lista.find((d) => d.id === yo);
        const subido = await subir(e, !propio || opt.forzar);
        e.ult = Date.now();
        e.err = '';
        guardarEst(e);
        if (traidos) refrescar(lista.filter((d) => d.id !== yo).map((d) => d.nombre).join(', '), opt.silencio);
        if (UTN.android) UTN.android.actualizarWidgets(true);
        return { traidos, subido };
      } catch (err) {
        e.err = err.message || String(err);
        guardarEst(e);
        if (UTN.android) UTN.android.actualizarWidgets(true);
        throw err;
      } finally {
        enCurso = null;
      }
    })();
    return enCurso;
  };

  /* solo subir (al ocultar o cerrar la app): no mezcla nada para no cambiar la pantalla mientras se va */
  N.subirAhora = function () {
    if (!N.activa() || enCurso) return;
    const e = est();
    subir(e, false)
      .then((s) => {
        if (s) guardarEst(Object.assign(est(), { hash: e.hash, subido: e.subido }));
      })
      .catch(() => {});
  };

  /* después de sumar progreso de otro dispositivo: actualizar barra y la pantalla si no se está en medio de un ejercicio */
  const TRANQUILAS = ['home', 'hoy', 'progreso', 'pendientes', 'errors', 'ajustes'];
  function refrescar(origen, silencio) {
    const A = UTN.app;
    if (!A) return;
    try {
      A.topbar();
      const v = A.vista && A.vista();
      if (v && TRANQUILAS.includes(v.name)) A.render();
    } catch (e) {}
    if (!silencio && !fondo && UTN.motiva && UTN.motiva.toast) UTN.motiva.toast('☁', 'Progreso sincronizado', 'Se sumó lo que hiciste en: ' + (origen || 'otro dispositivo') + '.');
  }

  /* ── cuándo sincronizar ── */
  const auto = () => N.sincronizar({ silencio: false }).catch(() => {});
  N.alVolver = () => {
    if (Date.now() - est().ult > 10 * 60 * 1000) auto();
  };
  N.alPausar = () => N.subirAhora();
  if (fondo) {
    // corrida diaria en segundo plano (Android): sincroniza, actualiza los widgets y avisa que terminó
    setTimeout(() => {
      N.sincronizar({ silencio: true })
        .then((r) => AB && AB.fondoListo && AB.fondoListo(JSON.stringify({ ok: true, traidos: r.traidos, subido: r.subido })))
        .catch((e) => AB && AB.fondoListo && AB.fondoListo(JSON.stringify({ ok: false, error: e.message })));
    }, 300);
  } else {
    setTimeout(auto, 1500);
    setInterval(auto, CADA);
    window.addEventListener('online', auto);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') N.alPausar();
      else N.alVolver();
    });
    window.addEventListener('pagehide', () => N.alPausar());
  }

  /* ── sección en el diálogo "Exportar / Importar" ── */
  const fecha = (t) => (t ? new Date(t).toLocaleString('es-AR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : 'nunca');
  function pintar(box) {
    const e = est();
    const on = N.activa();
    box.innerHTML = `<b style="font-size:.95rem">☁ Sincronización automática</b>
      <p class="note">${on ? 'Tu progreso se sincroniza solo entre la compu y el celu (al abrir, cada 20 min y al cerrar; en el celu también una vez por día aunque no abras la app). Siempre <em>suma</em>: no borra nada.' : 'Todavía no está activada en este dispositivo. Pegá la clave de sincronización (está en <code>clave-sync.txt</code>, en la carpeta del juego) y guardala.'}</p>
      ${on ? `<p class="note" id="nubeEst">Este dispositivo: <b>${UTN.esc(N.nombre())}</b> · última sincronización: <b>${fecha(e.ult)}</b>${e.err ? ' · <span style="color:var(--bad)">' + UTN.esc(e.err) + '</span>' : ''}</p>
      <div class="syncdlg-row"><button type="button" class="btn" id="nubeYa">🔄 Sincronizar ahora</button><button type="button" class="btn ghost sm" id="nubeCambiar">Cambiar clave</button></div>` : ''}
      <div class="syncdlg-row" id="nubeClaveBox"${on ? ' hidden' : ''}><input id="nubeClave" type="password" autocomplete="off" placeholder="Clave de sincronización" style="flex:1;min-width:180px"><button type="button" class="btn sm" id="nubeGuardar">Guardar y sincronizar</button></div>`;
    const msg = (t, c) => {
      const m = document.getElementById('syncMsg');
      if (!m) return;
      m.textContent = t;
      m.className = 'sync-msg ' + (c || '');
      m.hidden = !t;
    };
    const correr = (forzar) => {
      msg('Sincronizando…', '');
      N.sincronizar({ forzar, silencio: true })
        .then((r) => {
          msg('✓ Sincronizado. ' + (r.traidos ? 'Se sumó el progreso de ' + r.traidos + ' dispositivo' + (r.traidos === 1 ? '' : 's') + '. ' : 'No había nada nuevo de otros dispositivos. ') + (r.subido ? 'Tu progreso quedó subido.' : 'Tu progreso ya estaba subido.'), 'ok');
          pintar(box);
        })
        .catch((err) => {
          msg('✗ ' + err.message, 'err');
          pintar(box);
        });
    };
    const ya = box.querySelector('#nubeYa');
    if (ya) ya.onclick = () => correr(true);
    const cam = box.querySelector('#nubeCambiar');
    if (cam) cam.onclick = () => (box.querySelector('#nubeClaveBox').hidden = false);
    box.querySelector('#nubeGuardar').onclick = () => {
      const v = box.querySelector('#nubeClave').value.trim();
      if (!/^[A-Za-z0-9_-]{16,}$/.test(v)) return msg('✗ Esa clave no parece válida: copiala completa.', 'err');
      N.setClave(v);
      pintar(box);
      correr(true);
    };
  }
  N.pintar = pintar;
  function montarUI() {
    const inner = document.querySelector('#syncDlg .syncdlg-in');
    const stats = document.getElementById('syncStats');
    if (!inner || !stats || document.getElementById('nubeBox')) return;
    const box = document.createElement('div');
    box.id = 'nubeBox';
    stats.insertAdjacentElement('afterend', box);
    box.insertAdjacentElement('beforebegin', document.createElement('hr'));
    pintar(box);
    const abrir = UTN.openSyncDialog;
    UTN.openSyncDialog = function () {
      const r = abrir.apply(this, arguments);
      pintar(box);
      return r;
    };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', montarUI);
  else montarUI();
})();
