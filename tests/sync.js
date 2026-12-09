/* Sincronización entre dispositivos: dos "dispositivos" (compu y celu) en entornos separados, sin navegador.
   Revisa que el código PARC1 vaya y vuelva, que la mezcla no borre nada y que el XP se SUME entre dispositivos.
   Uso: node tests/sync.js */
const fs = require('fs'), path = require('path'), vm = require('vm');
const base = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(base, 'index.html'), 'utf8');
const srcs = [...html.matchAll(/<script src="((?:js|data)\/[^"]+)"><\/script>/g)].map((m) => m[1]);

function dispositivo(id, android) {
  const store = { 'parcialario-dispositivo': id };
  const el = () => new Proxy(function () {}, { get: (t, k) => (k === 'style' || k === 'dataset' || k === 'classList' ? el() : k === 'querySelectorAll' ? () => [] : k === 'addEventListener' ? () => {} : el()), apply: () => el(), set: () => true });
  const win = {
    localStorage: { getItem: (k) => (k in store ? store[k] : null), setItem: (k, v) => (store[k] = String(v)), removeItem: (k) => delete store[k] },
    document: { getElementById: () => null, createElement: () => el(), documentElement: el(), addEventListener() {}, body: el() },
    matchMedia: () => ({ matches: false }), addEventListener() {}, scrollTo() {}, console, setTimeout() { return 0; }, clearTimeout() {},
    crypto: require('crypto').webcrypto, TextEncoder, TextDecoder, Response, CompressionStream, DecompressionStream, btoa, atob, Uint8Array
  };
  if (android) win.AndroidBridge = {};
  win.window = win;
  const ctx = vm.createContext(win);
  for (const s of srcs) {
    if (['js/app.js', 'js/nube.js', 'js/android.js'].includes(s)) continue;
    vm.runInContext(fs.readFileSync(path.join(base, s), 'utf8'), ctx, { filename: s });
  }
  return ctx.UTN;
}

let fallas = 0;
const ok = (c, t) => { console.log((c ? '  ✓ ' : '  ✗ ') + t); if (!c) fallas++; };

(async () => {
  const pc = dispositivo('pc-aaaa'), celu = dispositivo('celu-bbbb', true);
  const ida = async (de, a) => a.mergeProgress(await a.leerCodigoSync(await de.codigoSync()));
  const ex = pc.subjects[0].stages[0].exercises[0];

  console.log('Código de sincronización');
  pc.progress.xp = 100;
  pc.progress.ex[ex.id] = { s: 'ok', tries: 1, best: 1 };
  const cod = await pc.codigoSync();
  ok(/^PARC1:/.test(cod), 'el código sale comprimido (PARC1)');
  const vuelta = await celu.leerCodigoSync(cod);
  ok(vuelta.ex[ex.id].s === 'ok', 'el código se lee en el otro dispositivo');

  console.log('XP entre dispositivos');
  celu.progress.xp = 60; // historia vieja compartida: como antes, gana el mayor
  await ida(pc, celu);
  ok(celu.progress.xp === 100, 'primera vez: queda el XP mayor (100), no la suma de la historia vieja');
  ok(celu.progress.ex[ex.id] && celu.progress.ex[ex.id].s === 'ok', 'el ejercicio resuelto en la compu aparece en el celu');
  await ida(celu, pc);
  ok(pc.progress.xp === 100, 'la compu sigue en 100');
  pc.progress.xp += 20; // estudia en la compu
  celu.progress.xp += 30; // y en el celu, el mismo día, sin sincronizar entre medio
  await ida(pc, celu);
  await ida(celu, pc);
  ok(celu.progress.xp === 150 && pc.progress.xp === 150, 'lo ganado en cada uno se suma: 100 + 20 + 30 = 150 (antes quedaba 130)');
  await ida(pc, celu);
  await ida(celu, pc);
  await ida(celu, pc);
  ok(celu.progress.xp === 150 && pc.progress.xp === 150, 'mezclar varias veces no duplica nada');
  pc.spendHint(); // una pista resta 1
  await ida(pc, celu);
  ok(celu.progress.xp === 149, 'gastar XP (pistas) también viaja');

  console.log('Compatibilidad');
  const viejo = JSON.parse(JSON.stringify(await celu.leerCodigoSync(await celu.codigoSync())));
  delete viejo.xpc;
  viejo.xp = 400;
  pc.mergeProgress(viejo);
  ok(pc.progress.xp === 400, 'un backup viejo (sin xpc) con más XP sube el total, como antes');
  pc.mergeProgress(Object.assign({}, viejo, { xp: 10 }));
  ok(pc.progress.xp === 400, 'un backup viejo con menos XP no lo baja');

  console.log(fallas ? '\n' + fallas + ' problema(s)' : '\nTodo bien.');
  process.exitCode = fallas ? 1 : 0;
})();
