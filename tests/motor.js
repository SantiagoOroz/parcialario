/* Pruebas de las reglas de aprendizaje que no dependen de la pantalla. Uso: node tests/motor.js */
const { UTN, errores } = require('./cargar.js');
let fallos = 0;
const ok = (c, m) => { if (!c) { fallos++; console.log('  ✗ ' + m); } else console.log('  ✓ ' + m); };
if (errores.length) { console.log(errores.join('\n')); process.exit(1); }
const S = UTN.SRS, L = UTN.learn, P = UTN.progress;
const ayer = (n) => UTN.hoy(new Date(Date.now() - n * 864e5));

console.log('SRS');
let s = S.nuevo(2);
ok(S.calificar(s, 5).hoyOk === true && S.calificar(s, 5).n === 0, 'acertar el mismo día que se estudió NO avanza el intervalo');
ok(S.calificar(s, 1).n === 0 && S.calificar(s, 1).fails === 1, 'un fallo reinicia aunque sea el mismo día');
s = { last: ayer(2), int: 1, ef: 2.5, n: 0 };
let s1 = S.calificar(s, 5); ok(s1.n === 1 && s1.int === 1, 'primer repaso otro día: n=1, intervalo 1');
let s2 = S.calificar(Object.assign({}, s1, { last: ayer(2) }), 5); ok(s2.n === 2 && s2.int === 6, 'segundo repaso: intervalo 6');
let s3 = S.calificar(Object.assign({}, s2, { last: ayer(8) }), 5); ok(s3.n === 3 && s3.int > 6, 'tercer repaso: el intervalo crece');
ok(!S.dominado({ n: 2, int: 30 }) && !S.dominado({ n: 3, int: 6 }) && S.dominado({ n: 3, int: 15 }), 'dominado = 3 aciertos seguidos y 14+ días');
UTN.setCfg('retObj', 0.9); const base = S.faltan({ last: UTN.hoy(), int: 10 });
UTN.setCfg('retObj', 0.95); const corto = S.faltan({ last: UTN.hoy(), int: 10 });
UTN.setCfg('retObj', 0.85); const largo = S.faltan({ last: UTN.hoy(), int: 10 });
ok(corto < base && base < largo, 'retención objetivo alta = repasos más seguidos (' + corto + ' < ' + base + ' < ' + largo + ')');
UTN.setCfg('retObj', 0.9);

console.log('Fechas y racha');
ok(/^\d{4}-\d\d-\d\d$/.test(UTN.hoy()), 'UTN.hoy() es fecha local YYYY-MM-DD');
P.days = {}; P.days[ayer(1)] = { ex: 3 }; P.days[ayer(2)] = { ex: 3 };
ok(L.racha().dias === 2, 'racha de 2 días (hoy sin actividad todavía no la rompe)');
P.days[ayer(4)] = { ex: 2 };
ok(L.racha().dias === 3, 'un día sin actividad se perdona (3 días activos con 1 hueco)');
P.days[ayer(5)] = { ex: 2 }; P.days[ayer(6)] = { ex: 2 };
ok(L.racha().dias === 5, 'racha con hueco perdonado y días contiguos antes');
P.days = {}; P.days[ayer(1)] = { ex: 1 }; P.days[ayer(3)] = { ex: 1 }; P.days[ayer(5)] = { ex: 1 };
ok(L.racha().dias === 2, 'dos huecos dentro de una semana cortan la racha');

console.log('Ejercicios');
const st = UTN.subjects[0].stages[0];
const nuevo = st.exercises[0], viejo = st.exercises[1];
P.ex[viejo.id] = { s: 'ok', tries: 3, best: 1, last: Date.now(), cl: 3, fails: 0 };
ok(L.pesoEj(nuevo) > L.pesoEj(viejo), 'un ejercicio nunca visto pesa más que uno resuelto limpio varias veces');
P.ex[viejo.id] = { s: 'fail', tries: 4, best: 0, last: Date.now() - 40 * 864e5, fails: 4 };
P.errs[viejo.id] = { hc: true, fixed: false, n: 4 };
ok(L.pesoEj(viejo) > L.pesoEj(nuevo), 'un ejercicio fallado con mucha confianza pesa más');
const pick = L.elegir(st.exercises, 5);
ok(pick.length === 5 && new Set(pick).size === 5, 'elegir() devuelve n ejercicios distintos');
const d = L.dif(st);
ok(d.efectiva >= 1 && d.efectiva <= 3 && d.energia >= 1 && d.min > 0, 'dificultad, energía y minutos de una etapa son válidos');
ok(L.elegirDiag(st, 4).length === Math.min(4, st.exercises.length), 'diagnóstico elige 4 ejercicios');

console.log('Datos');
const mapa = L.mapa; const ids = new Set(UTN.subjects.map((x) => x.id));
ok(Object.keys(mapa.prereq).every((k) => ids.has(k) && mapa.prereq[k].every((p) => ids.has(p))), 'mapa.js: todos los requisitos apuntan a materias que existen');
ok(mapa.skill.every((k) => ids.has(k)) && mapa.compu.every((k) => ids.has(k)), 'mapa.js: habilidades y materias de computación existen');
console.log('Árbol de temas');
{
  const deMateria = {};
  UTN.subjects.forEach((x) => x.stages.forEach((t) => (deMateria[t.id] = x.id)));
  ok(Object.keys(mapa.temas).every((k) => deMateria[k] && mapa.temas[k].every((p) => deMateria[p] === deMateria[k])), 'mapa.js: el árbol de temas apunta a temas que existen y son de la misma materia');
  ok(UTN.subjects.every((x) => x.stages.every((t) => !t.req || t.req.every((p) => x.stages.some((y) => y.id === p)))), 'los req de cada tema apuntan a temas de su materia');
  const conCiclo = (x) => {
    const est = {};
    const vis = (t) => {
      if (est[t.id] === 1) return true;
      if (est[t.id] === 2) return false;
      est[t.id] = 1;
      const r = L.temaReq(x, t).some((id) => vis(x.stages.find((y) => y.id === id)));
      est[t.id] = 2;
      return r;
    };
    return x.stages.some(vis);
  };
  const ciclos = UTN.subjects.filter(conCiclo).map((x) => x.id);
  ok(!ciclos.length, 'ningún árbol de temas tiene ciclos' + (ciclos.length ? ' (' + ciclos.join(', ') + ')' : ''));
  ok(UTN.subjects.filter((x) => x.id.indexOf('ia-') === 0).length === 6 && UTN.subjects.filter((x) => x.id.indexOf('ia-') === 0).every((x) => x.stages.some((t) => (t.req || []).length > 1) || x.stages.some((t, i) => i > 0 && (t.req || []).indexOf(x.stages[i - 1].id) < 0)), 'las 6 materias de IA existen y tienen ramas (no son una fila)');
  // comportamiento con una materia de prueba y una app falsa
  const cub = new Set();
  const viejoApp = UTN.app;
  const fake = { id: 'zz', short: 'ZZ', stages: [{ id: 'zz-a', title: 'A', req: [], exercises: [] }, { id: 'zz-b', title: 'B', req: ['zz-a'], exercises: [] }, { id: 'zz-c', title: 'C', req: [], exercises: [] }, { id: 'zz-d', title: 'D', exercises: [] }] };
  const STG = {};
  fake.stages.forEach((t) => (STG[t.id] = { s: fake, st: t }));
  UTN.app = { STG, memCovered: (t) => cub.has(t.id), memSrs: (t) => (cub.has(t.id) ? (P.srs[t.id] = P.srs[t.id] || { last: UTN.hoy(), int: 1, ef: 2.5, n: 0 }) : null), stageStats: () => ({ tried: 0 }) };
  const [A_, B_, C_, D_] = fake.stages;
  ok(L.temaReq(fake, D_).join() === 'zz-c', 'un tema sin req depende del anterior de la lista');
  const dep = L.profundidades(fake);
  ok(dep['zz-a'] === 0 && dep['zz-b'] === 1 && dep['zz-c'] === 0 && dep['zz-d'] === 1, 'profundidades del árbol');
  ok(L.siguienteTema(fake) === A_, 'sin nada hecho, lo siguiente es la primera raíz');
  ok(L.nodo(fake, B_).k === 'espera' && L.nodo(fake, C_).k === 'listo', 'un tema con base pendiente queda "en espera"; una raíz, "listo"');
  cub.add('zz-a');
  ok(L.siguienteTema(fake) === B_ && L.nodo(fake, B_).k === 'listo', 'con la base hecha, el tema que se apoya en ella queda listo');
  P.srs['zz-a'].olv = UTN.hoy();
  ok(L.nodo(fake, A_).k === 'reforzar' && L.nodo(fake, B_).k === 'espera', 'si olvidás la base, se marca para reforzar y lo de arriba vuelve a esperar');
  ok(L.siguienteTema(fake) === C_, 'con la base olvidada, recomienda otra rama que sí está lista');
  delete P.srs['zz-a'].olv;
  P.srs['zz-a'].last = ayer(10);
  ok(!!L.refuerzo(A_) && L.nodo(fake, B_).baseFloja.length === 1, 'un repaso vencido también pide reforzar y avisa en lo que se apoya');
  UTN.setCfg('temaReq', { 'zz-b': [] });
  ok(L.temaReq(fake, B_).length === 0, 'lo que edites a mano manda sobre el contenido');
  UTN.setCfg('temaReq', { 'zz-b': ['zz-b', 'no-existe', 'zz-c'] });
  ok(L.temaReq(fake, B_).join() === 'zz-c', 'se ignoran requisitos a sí mismo o a temas que no existen');
  UTN.setCfg('temaReq', {});
  delete P.srs['zz-a'];
  UTN.app = viejoApp;
}
console.log('Motivación');
const Mo = UTN.motiva;
ok(Mo.nivel(0).n === 1 && Mo.nivel(29).n === 1 && Mo.nivel(30).n === 2 && Mo.nivel(120).n === 3, 'nivel por experiencia: 0 → 1, 30 → 2, 120 → 3');
ok([0, 5, 31, 500, 9999].every((x) => { const n = Mo.nivel(x); return n.pct >= 0 && n.pct < 1 && n.hasta > n.desde && n.nombre; }), 'la barra del nivel siempre está entre 0 y 1');
ok(new Set(Mo.LOGROS.map((l) => l.id)).size === Mo.LOGROS.length, 'los logros tienen ids únicos');
const c0 = { ejOk: 0, dom: 0, firm: 0, cub: 0, racha: 0, metaDias: 0, revs: 0, materias: 0, errAprov: 0, seguroN: 0, seguroPct: 0, reales: 0, cur: 0, propios: 0, notas: 0 };
const cMax = Object.fromEntries(Object.keys(c0).map((k) => [k, 5000]));
cMax.seguroPct = 1;
ok(Mo.LOGROS.every((l) => !l.ok(c0)), 'sin actividad no se desbloquea ningún logro');
ok(Mo.LOGROS.every((l) => l.ok(cMax)), 'con mucha actividad se pueden desbloquear todos');
ok(!Mo.LOGROS.find((l) => l.id === 'calibrado').ok(Object.assign({}, c0, { seguroN: 30, seguroPct: 0.6 })), 'estar seguro y acertar poco NO da el logro de calibración');
P.days = {}; UTN.setCfg('metaDia', 8);
ok((Mo.calendarioHTML(17).match(/<i class="l/g) || []).length >= 17 * 7 + 5, 'el calendario dibuja 17 semanas de 7 días (+ la leyenda)');
P.hist = {}; ok(Mo.serieEvolucion(90) === null, 'la evolución no se dibuja con menos de dos días de datos');
P.hist[ayer(3)] = { c: 1, f: 0, d: 0 }; P.hist[ayer(1)] = { c: 3, f: 1, d: 0 };
const ser = Mo.serieEvolucion(90);
ok(ser && ser.length === 4 && ser[1].c === 1 && ser[3].c === 3, 'la evolución rellena los días sin foto con el último valor conocido');

console.log('Mis temas');
const MT = UTN.mistemas;
ok(!/<script|onclick|javascript:/i.test(MT.limpiarEj({ type: 'mc', q: '<script>x</script>¿Qué <b onclick="x()">es</b>?', options: [{ t: 'a', ok: true }, { t: 'b', ok: false }] }, 'i1').ex.q), 'se saca script y eventos del HTML que devuelve la IA');
ok(MT.limpiarEj({ type: 'mc', q: 'x', options: [{ t: 'a', ok: false }, { t: 'b', ok: false }] }, 'i').err, 'mc sin respuesta correcta se rechaza');
ok(MT.limpiarEj({ type: 'mc', q: 'x', options: [{ t: 'a', ok: true }, { t: 'b', ok: true }] }, 'i').err, 'mc con todas correctas se rechaza');
ok(MT.limpiarEj({ type: 'classify', q: 'x', cats: ['A', 'B'], items: [{ t: '1', c: 0 }, { t: '2', c: 1 }, { t: '3', c: 5 }] }, 'i').err, 'classify con categoría fuera de rango deja menos de 3 ítems válidos y se rechaza');
ok(MT.limpiarEj({ type: 'code', q: 'x' }, 'i').err, 'tipos no permitidos se rechazan');
ok(MT.limpiarEj({ type: 'essay', q: 'x', rubric: ['a', 'b'], model: 'texto' }, 'i').ex.model === '<p>texto</p>', 'el modelo de un essay en texto plano se envuelve en <p>');
const mk = (n, t) => ({ materia: 'Prueba', tema: t || 'Tema uno', nivel: 2, leccion: 'Texto', ejercicios: Array.from({ length: n }, (_, i) => ({ type: 'tf', q: 'Q' + i, statements: [{ t: 'a', ok: true, why: '' }, { t: 'b', ok: false, why: '' }], explain: 'e' })) });
let fallo = '';
try { MT.importar(mk(3)); } catch (e) { fallo = e.message; }
ok(/ningún tema/.test(fallo), 'un tema con menos de 4 ejercicios válidos no se agrega');
fallo = '';
try { MT.importar('esto no es json'); } catch (e) { fallo = e.message; }
ok(/JSON/.test(fallo), 'texto que no es JSON da un mensaje claro');
const r1 = MT.importar('```json\n' + JSON.stringify(mk(5)) + '\n```');
ok(r1.tipo === 'tema' && r1.subj.custom && r1.subj.stages.length === 1 && r1.subj.stages[0].exercises.length === 5, 'importa un tema desde un bloque ```json');
const r2 = MT.importar(mk(4, 'Tema dos'), r1.subj.id);
ok(r2.subj === r1.subj && r1.subj.stages.length === 2, 'un segundo tema se suma a la misma materia');
const idsPropios = [].concat(...r1.subj.stages.map((st) => st.exercises.map((e) => e.id)));
ok(new Set(idsPropios).size === idsPropios.length && r1.subj.stages[0].id !== r1.subj.stages[1].id, 'los ids de etapas y ejercicios son únicos');
const rp = MT.importar({ materia: 'Prueba', plan: [{ titulo: 'Tema tres', nivel: 1, resumen: 'x' }, { titulo: 'Tema uno' }] }, r1.subj.id);
ok(rp.tipo === 'plan' && rp.n === 1 && r1.subj.plan.length === 1, 'un plan agrega solo los temas que todavía no existen');
MT.importar(mk(4, 'Tema tres'), r1.subj.id);
ok(r1.subj.plan.length === 0 && r1.subj.stages.length === 3, 'al generar un tema del plan, sale de la lista de pendientes');
P.ex[r1.subj.stages[0].exercises[0].id] = { s: 'ok', tries: 1 };
const idBorrado = r1.subj.stages[0].exercises[0].id;
MT.borrarTema(r1.subj.id, r1.subj.stages[0].id);
ok(r1.subj.stages.length === 2 && !P.ex[idBorrado], 'borrar un tema borra también su progreso');
MT.borrarMateria(r1.subj.id);
ok(!UTN.subjects.some((x) => x.id === r1.subj.id) && !P.custom.length, 'borrar la materia la saca de todos lados');
ok(MT.promptTema('Recursión', 1, '', []).includes('Recursión') && MT.promptPlan('Redes', 2).includes('"plan"'), 'los pedidos incluyen el tema y el formato');

console.log(fallos ? '\n' + fallos + ' FALLO(S)' : '\nTodo bien.');
process.exitCode = fallos ? 1 : 0;
