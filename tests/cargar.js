/* Carga TODOS los scripts de index.html en un entorno falso (sin navegador) para revisar los datos.
   Uso: node tests/cargar.js */
const fs = require('fs'), path = require('path'), vm = require('vm');
const base = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(base, 'index.html'), 'utf8');
const srcs = [...html.matchAll(/<script src="((?:js|data)\/[^"]+)"><\/script>/g)].map((m) => m[1]);
const store = {};
const el = () => new Proxy(function () {}, { get: (t, k) => (k === 'style' || k === 'dataset' || k === 'classList' ? el() : k === 'querySelectorAll' ? () => [] : k === 'addEventListener' ? () => {} : el()), apply: () => el(), set: () => true });
const win = {
  localStorage: { getItem: (k) => (k in store ? store[k] : null), setItem: (k, v) => (store[k] = String(v)), removeItem: (k) => delete store[k] },
  document: { getElementById: () => el(), createElement: () => el(), documentElement: el(), addEventListener() {}, body: el() },
  matchMedia: () => ({ matches: false }), addEventListener() {}, scrollTo() {}, console, setTimeout() { return 0; }, clearTimeout() {}
};
win.window = win; win.self = win;
const ctx = vm.createContext(win);
ctx.setTimeout = win.setTimeout; ctx.clearTimeout = win.clearTimeout; ctx.localStorage = win.localStorage; ctx.document = win.document; ctx.matchMedia = win.matchMedia;
const errores = [];
for (const s of srcs) {
  if (['js/app.js', 'js/sync.js', 'js/nube.js', 'js/android.js'].includes(s)) continue; // arrancan la interfaz o necesitan el navegador
  try { vm.runInContext(fs.readFileSync(path.join(base, s), 'utf8'), ctx, { filename: s }); }
  catch (e) { errores.push(s + ': ' + e.message); }
}
module.exports = { UTN: ctx.UTN, ctx, errores, srcs, base };
if (require.main === module) {
  const { UTN } = module.exports;
  if (errores.length) { console.log('ERRORES DE CARGA:\n' + errores.join('\n')); process.exitCode = 1; }
  const stg = new Map(), ex = new Map(), prob = [];
  let nS = 0, nSt = 0, nEx = 0;
  const tipos = {};
  (UTN.subjects || []).forEach((s) => { nS++; s.stages.forEach((st) => {
    nSt++;
    if (stg.has(st.id)) prob.push('etapa duplicada: ' + st.id + ' (' + s.id + ' y ' + stg.get(st.id) + ')'); else stg.set(st.id, s.id);
    if (!st.exercises || !st.exercises.length) prob.push('etapa sin ejercicios: ' + st.id);
    (st.exercises || []).forEach((e) => {
      nEx++; tipos[e.type] = (tipos[e.type] || 0) + 1;
      if (!e.id) prob.push('ejercicio sin id en ' + st.id);
      else if (ex.has(e.id)) prob.push('ejercicio duplicado: ' + e.id); else ex.set(e.id, st.id);
      if (!UTN.renderers[e.type]) prob.push('tipo sin renderer: ' + e.type + ' en ' + e.id);
      if (!e.explain && !['code', 'essay', 'er'].includes(e.type)) prob.push('sin explain: ' + e.id);
    });
  }); });
  console.log(`materias: ${nS} · etapas: ${nSt} · ejercicios: ${nEx}`);
  console.log('tipos:', JSON.stringify(tipos));
  const grupos = {};
  prob.forEach((p) => { const k = p.split(':')[0]; (grupos[k] = grupos[k] || []).push(p); });
  Object.entries(grupos).forEach(([k, v]) => console.log(`\n${k}: ${v.length}`, v.slice(0, 6).join('\n   ')));
  if (!prob.length) console.log('Sin problemas de datos.');
}
