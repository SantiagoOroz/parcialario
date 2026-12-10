/* Mis temas: estudiar CUALQUIER cosa, no solo lo que viene en la carpeta data/.
 *
 * Se escribe un tema (o un objetivo grande, como "aprender redes") y se arma una mini-lección con ejercicios
 * que entran al mismo sistema de repaso espaciado, dificultad y progreso que el resto de las materias.
 *  - Con clave de IA (Ajustes → IA): se genera acá mismo.
 *  - Sin clave: se copia el pedido, se le pasa a cualquier IA (Claude, ChatGPT, Gemini…) y se pega su respuesta.
 * Lo creado vive en UTN.progress.custom (va en el backup y en el código de sincronización) y se valida: lo que la IA
 * devuelva mal formado se descarta o se rechaza, nunca rompe la app.
 * Se carga antes de app.js para registrar las materias propias junto con las demás. */
(function () {
  const UTN = window.UTN,
    P = UTN.progress,
    esc = UTN.esc;
  const M = (UTN.mistemas = {});
  const NIVEL = { 1: 'desde cero', 2: 'sé algo del tema', 3: 'ya sé bastante' };

  /* ---------- registro de las materias propias ---------- */
  M.cargar = () => {
    if (!Array.isArray(P.custom)) P.custom = [];
    P.custom = P.custom.filter((s) => s && typeof s.id === 'string' && Array.isArray(s.stages));
    P.custom.forEach((s) => {
      s.stages = s.stages.filter((st) => st && Array.isArray(st.exercises) && st.exercises.length);
      s.custom = true;
      s.color = 'mis';
      s.plan = Array.isArray(s.plan) ? s.plan : [];
      if (!UTN.subjects.some((x) => x.id === s.id)) UTN.subjects.push(s);
    });
  };
  M.cargar();
  UTN.customIds = () => UTN.subjects.filter((s) => s.custom).map((s) => s.id);
  const reindexar = () => {
    if (UTN.app && UTN.app.reindexar) UTN.app.reindexar();
  };

  /* ---------- limpieza de lo que devuelve la IA ---------- */
  const sanea = (s) =>
    String(s == null ? '' : s)
      .replace(/<\s*\/?\s*(script|iframe|object|embed|style|link|meta|form|input|button|textarea|svg)\b[^>]*>/gi, '')
      .replace(/\son\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
      .replace(/javascript:/gi, '')
      .slice(0, 6000);
  const arr = (x) => (Array.isArray(x) ? x : []);
  const bool = (v) => v === true || v === 'true' || v === 'verdadero' || v === 'V';
  const slug = (s) =>
    String(s || '')
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 24) || 'tema';
  const aHtml = (s) => {
    s = sanea(s).trim();
    return s && !/<\w+/.test(s) ? '<p>' + s.replace(/\n{2,}/g, '</p><p>').replace(/\n/g, '<br>') + '</p>' : s;
  };

  /* Devuelve { ex } con el ejercicio ya en el formato de la app, o { err } con el motivo. */
  M.limpiarEj = (r, id, tema) => {
    if (!r || typeof r !== 'object') return { err: 'no es un objeto' };
    const type = String(r.type || r.tipo || '').toLowerCase();
    const q = sanea(r.q || r.pregunta || '').trim();
    if (!q) return { err: 'sin enunciado' };
    const ex = { id, type, q, hints: arr(r.hints || r.pistas).slice(0, 3).map(sanea).filter(Boolean), explain: sanea(r.explain || r.explicacion || '') };
    if (type === 'mc') {
      const o = arr(r.options || r.opciones).slice(0, 6).map((x) => ({ t: sanea((x && (x.t || x.texto)) || ''), ok: bool(x && (x.ok !== undefined ? x.ok : x.correcta)), why: sanea((x && (x.why || x.porque)) || '') })).filter((x) => x.t);
      const nok = o.filter((x) => x.ok).length;
      if (o.length < 2 || nok < 1 || nok === o.length) return { err: 'opción múltiple sin una correcta y una incorrecta' };
      ex.options = o;
      ex.multi = nok > 1;
    } else if (type === 'tf') {
      const s = arr(r.statements || r.afirmaciones).slice(0, 6).map((x) => ({ t: sanea((x && (x.t || x.texto)) || ''), ok: bool(x && (x.ok !== undefined ? x.ok : x.correcta)), why: sanea((x && (x.why || x.porque)) || '') })).filter((x) => x.t);
      if (s.length < 2) return { err: 'verdadero/falso con menos de 2 afirmaciones' };
      ex.statements = s;
    } else if (type === 'match') {
      const p = arr(r.pairs || r.pares).slice(0, 8).map((x) => ({ l: sanea((x && x.l) || ''), r: sanea((x && x.r) || '') })).filter((x) => x.l && x.r);
      if (p.length < 3) return { err: 'unir con menos de 3 pares' };
      ex.pairs = p;
    } else if (type === 'classify') {
      const cats = arr(r.cats || r.categorias).slice(0, 4).map((c) => sanea(c).trim()).filter(Boolean);
      const items = arr(r.items).slice(0, 10).map((x) => ({ t: sanea((x && x.t) || ''), c: Number(x && x.c), why: sanea((x && x.why) || '') })).filter((x) => x.t && Number.isInteger(x.c) && x.c >= 0 && x.c < cats.length);
      if (cats.length < 2 || items.length < 3) return { err: 'clasificar sin categorías o ítems válidos' };
      ex.cats = cats;
      ex.items = items;
    } else if (type === 'essay') {
      const rub = arr(r.rubric || r.rubrica).slice(0, 6).map((x) => sanea(x).trim()).filter(Boolean);
      if (rub.length < 2) return { err: 'a desarrollar sin rúbrica' };
      ex.rubric = rub;
      ex.model = aHtml(r.model || r.modelo || '');
      ex.ctx = 'Consigna de estudio autodidacta sobre "' + sanea(tema || '').slice(0, 80) + '"';
    } else return { err: 'tipo no permitido: ' + (type || '(vacío)') };
    return { ex };
  };

  /* ---------- crear materias y temas ---------- */
  const crearMateria = (nombre) => {
    nombre = sanea(nombre).replace(/<[^>]+>/g, '').trim().slice(0, 40) || 'Mis temas';
    const id = 'mis-' + slug(nombre);
    let s = UTN.subjects.find((x) => x.id === id);
    if (s) return s;
    s = { id, name: nombre, short: nombre.length > 26 ? nombre.slice(0, 25) + '…' : nombre, color: 'mis', blurb: 'Tema que creaste vos.', stages: [], plan: [], custom: true };
    UTN.subjects.push(s);
    P.custom.push(s);
    return s;
  };
  const parseJSON = (t) => {
    if (t && typeof t === 'object') return t;
    let s = String(t || '').trim().replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/i, '');
    try {
      return JSON.parse(s);
    } catch (e) {
      const i = s.indexOf('{'),
        j = s.lastIndexOf('}');
      if (i >= 0 && j > i) {
        try {
          return JSON.parse(s.slice(i, j + 1));
        } catch (e2) {}
      }
    }
    throw new Error('No pude leer eso como JSON. Pegá la respuesta completa de la IA, desde la primera { hasta la última }.');
  };
  const idLibre = (base) => {
    let id = base,
      n = 2;
    const usado = (x) => UTN.subjects.some((s) => s.stages.some((st) => st.id === x));
    while (usado(id)) id = base + '-' + n++;
    return id;
  };

  /* Importa lo que devolvió la IA (texto u objeto). Detecta si es un plan de estudio o uno/varios temas.
     dest = id de una materia propia existente (o vacío: se usa el nombre que trae la IA). */
  M.importar = (texto, dest) => {
    const data = parseJSON(texto);
    if (!data || typeof data !== 'object') throw new Error('La respuesta no tiene el formato esperado.');
    let s = dest ? UTN.subjects.find((x) => x.id === dest && x.custom) : null;
    const nombre = data.materia || data.subject || (data.tema ? String(data.tema) : 'Mis temas');
    // plan de estudio: lista de temas pendientes (sin contenido todavía)
    const plan = arr(data.plan || data.temario).filter((x) => x && (x.titulo || x.tema));
    if (plan.length && !arr(data.ejercicios).length && !arr(data.temas).length) {
      s = s || crearMateria(nombre);
      const ya = new Set(s.stages.map((st) => st.title.toLowerCase()).concat(s.plan.map((p) => p.titulo.toLowerCase())));
      let n = 0;
      plan.slice(0, 14).forEach((p) => {
        const titulo = sanea(p.titulo || p.tema).replace(/<[^>]+>/g, '').trim().slice(0, 90);
        if (!titulo || ya.has(titulo.toLowerCase())) return;
        ya.add(titulo.toLowerCase());
        s.plan.push({ titulo, nivel: [1, 2, 3].includes(+p.nivel) ? +p.nivel : 2, resumen: sanea(p.resumen || '').replace(/<[^>]+>/g, '').slice(0, 160) });
        n++;
      });
      if (!n) throw new Error('Ese plan no trae temas nuevos.');
      UTN.save();
      return { tipo: 'plan', subj: s, n, msg: 'Plan agregado a «' + s.name + '»: ' + n + ' temas para ir generando de a uno.' };
    }
    const temas = arr(data.temas).length ? data.temas : arr(data.ejercicios).length ? [data] : [];
    if (!temas.length) throw new Error('No encontré ni un plan ni ejercicios en esa respuesta. Pedile a la IA que use el formato del pedido.');
    s = s || crearMateria(nombre);
    const hechos = [],
      avisos = [];
    temas.slice(0, 6).forEach((t) => {
      const titulo = sanea(t.tema || t.titulo || data.tema || '').replace(/<[^>]+>/g, '').trim().slice(0, 90);
      if (!titulo) return avisos.push('un tema sin título');
      const stId = idLibre(s.id + '-' + (s.stages.reduce((m, st) => Math.max(m, +(st.id.split('-').pop() || 0) || 0), 0) + 1));
      const ok = [];
      arr(t.ejercicios).slice(0, 14).forEach((r, i) => {
        const v = M.limpiarEj(r, stId + '-' + String(i + 1).padStart(2, '0'), titulo);
        if (v.ex) ok.push(v.ex);
        else avisos.push('ejercicio ' + (i + 1) + ': ' + v.err);
      });
      if (ok.length < 4) return avisos.push('«' + titulo + '»: solo ' + ok.length + ' ejercicios válidos (hacen falta 4)');
      ok.forEach((e, i) => (e.id = stId + '-' + String(i + 1).padStart(2, '0')));
      s.stages.push({ id: stId, title: titulo, level: [1, 2, 3].includes(+t.nivel) ? +t.nivel : 2, lesson: aHtml(t.leccion || t.lesson || ''), exercises: ok, propio: true });
      s.plan = s.plan.filter((p) => p.titulo.toLowerCase() !== titulo.toLowerCase());
      hechos.push(titulo);
    });
    if (!hechos.length) throw new Error('No se pudo armar ningún tema. ' + avisos.join('; ') + '. Pedile a la IA que lo genere de nuevo.');
    if (!P.custom.includes(s)) P.custom.push(s);
    if (!UTN.subjects.includes(s)) UTN.subjects.push(s);
    reindexar();
    UTN.save();
    return { tipo: 'tema', subj: s, hechos, avisos, msg: 'Listo: «' + hechos.join('», «') + '» ya está en «' + s.name + '».' + (avisos.length ? ' (Se descartó: ' + avisos.join('; ') + '.)' : '') };
  };

  /* ---------- borrar ---------- */
  const olvidarProgreso = (st) => {
    st.exercises.forEach((e) => {
      delete P.ex[e.id];
      delete P.errs[e.id];
      delete P.flags[e.id];
    });
    ['srs', 'seen', 'skip', 'notes', 'real'].forEach((k) => delete P[k][st.id]);
  };
  M.borrarTema = (sid, stid) => {
    const s = UTN.subjects.find((x) => x.id === sid && x.custom);
    if (!s) return;
    const i = s.stages.findIndex((st) => st.id === stid);
    if (i < 0) return;
    olvidarProgreso(s.stages[i]);
    s.stages.splice(i, 1);
    reindexar();
    UTN.save();
  };
  M.borrarMateria = (sid) => {
    const s = UTN.subjects.find((x) => x.id === sid && x.custom);
    if (!s) return;
    s.stages.forEach(olvidarProgreso);
    UTN.subjects.splice(UTN.subjects.indexOf(s), 1);
    P.custom = P.custom.filter((x) => x !== s);
    reindexar();
    UTN.save();
  };

  /* ---------- pedidos (sirven para la IA integrada y para copiar a cualquier IA) ---------- */
  M.promptTema = (tema, nivel, materia, antes) =>
    `Sos un docente excelente. Creá UN tema de estudio sobre: "${tema}"${materia ? ' (dentro de la materia "' + materia + '")' : ''}.${antes && antes.length ? ' Temas anteriores del plan, para no repetir: ' + antes.join('; ') + '.' : ''}
Nivel del alumno: ${NIVEL[nivel] || NIVEL[2]}.
Respondé SOLO con un objeto JSON válido (sin texto antes ni después, sin bloques de código), en español rioplatense, con esta forma exacta:
{
  "materia": "nombre corto del área (máx. 40 caracteres)",
  "tema": "título del tema",
  "nivel": 2,
  "leccion": "HTML breve (150 a 300 palabras) con <p>, <ul><li>, <b>, <code>. La idea central con un ejemplo concreto. Para el signo < escribí &lt;.",
  "ejercicios": [ de 8 a 10 ejercicios, de fácil a difícil, mezclando estos tipos ]
}
nivel: 1 = básico, 2 = intermedio, 3 = avanzado.
Tipos de ejercicio (usá estos campos exactos):
{"type":"mc","q":"...","options":[{"t":"...","ok":true,"why":"por qué es correcta"},{"t":"...","ok":false,"why":"por qué NO"}],"hints":["pista general","pista más específica"],"explain":"explicación completa"}  (3 o 4 opciones, al menos una correcta)
{"type":"tf","q":"Marcá V o F","statements":[{"t":"afirmación","ok":true,"why":"..."}],"explain":"..."}  (3 o 4 afirmaciones)
{"type":"match","q":"Uní cada concepto con su definición","pairs":[{"l":"concepto","r":"definición"}],"explain":"..."}  (4 o 5 pares)
{"type":"classify","q":"Clasificá cada ítem","cats":["Categoría A","Categoría B"],"items":[{"t":"ítem","c":0,"why":"..."}],"explain":"..."}  (6 ítems; c = índice de su categoría)
{"type":"essay","q":"Explicá con tus palabras ...","rubric":["idea que debe aparecer 1","idea 2","idea 3"],"model":"respuesta modelo","explain":"..."}  (uno solo, al final)
Reglas: preguntas de comprensión y aplicación, no de memoria literal; cada opción incorrecta debe ser una confusión plausible y explicar por qué está mal; todo correcto y verificable, sin inventar datos; JSON válido (comillas dobles, sin comas finales).`;
  M.promptPlan = (tema, nivel) =>
    `Armá un plan de estudio para aprender: "${tema}". Nivel actual del alumno: ${NIVEL[nivel] || NIVEL[2]}.
Respondé SOLO con JSON válido (sin texto antes ni después, sin bloques de código), en español rioplatense:
{"materia":"nombre corto (máx. 40 caracteres)","plan":[{"titulo":"título del tema 1","nivel":1,"resumen":"una frase de qué se aprende"}]}
De 6 a 10 temas en orden pedagógico (de lo básico a lo avanzado), cada uno chico: unos 30 a 60 minutos de estudio. nivel: 1 básico, 2 intermedio, 3 avanzado.`;
  const SYS = 'Sos un docente y diseñador de cursos riguroso. Respondé SOLO con JSON válido, sin texto adicional.';

  /* ---------- pantalla ---------- */
  const V = UTN.views;
  const host = () => UTN.app.host;
  const go = (v, push) => UTN.app.go(v, push);
  const crumbs = (t) => `<nav class="crumbs"><button type="button" class="link" data-back>← ${esc(t || 'Inicio')}</button></nav>`;
  V.mistemas = (v) => {
    const el = host(),
      ia = UTN.ai && UTN.ai.available();
    const propias = UTN.subjects.filter((s) => s.custom);
    const sel = (a, b) => (String(a) === String(b) ? ' selected' : '');
    const lista = propias.length
      ? propias
          .map(
            (s) => `<div class="mt-subj"><div class="mt-sh"><b>${esc(s.name)}</b><small>${s.stages.length} tema${s.stages.length === 1 ? '' : 's'}${s.plan.length ? ' · ' + s.plan.length + ' por generar' : ''}</small><span class="mt-sa"><button type="button" class="btn sm ghost" data-mt="open" data-s="${esc(s.id)}">Abrir</button><button type="button" class="btn sm ghost" data-mt="dels" data-s="${esc(s.id)}" title="Borrar la materia y su progreso">🗑</button></span></div>
          <ul class="plist">${s.stages
            .map((st) => `<li class="pitem"><div class="pmain"><b>${esc(st.title)}</b><small>${st.exercises.length} ejercicios</small></div><div class="pacts"><button type="button" class="btn sm ghost" data-mt="estudiar" data-s="${esc(s.id)}" data-i="${s.stages.indexOf(st)}">Estudiar</button><button type="button" class="btn sm ghost" data-mt="delt" data-s="${esc(s.id)}" data-t="${esc(st.id)}" title="Borrar este tema">🗑</button></div></li>`)
            .join('')}
          ${s.plan
            .map((p, k) => `<li class="pitem plan"><div class="pmain"><b>📌 ${esc(p.titulo)}</b><small>${esc(p.resumen || 'Por generar')}</small></div><div class="pacts">${ia ? `<button type="button" class="btn sm" data-mt="genplan" data-s="${esc(s.id)}" data-k="${k}">🤖 Generar</button>` : ''}<button type="button" class="btn sm ghost" data-mt="copplan" data-s="${esc(s.id)}" data-k="${k}">📋 Pedido</button></div></li>`)
            .join('')}</ul></div>`
          )
          .join('')
      : '<p class="note">Todavía no creaste ninguna. Empezá con el paso 1.</p>';
    el.innerHTML = `${crumbs('Inicio')}<header class="shead"><p class="eyebrow">Mis temas</p><h1>Estudiá lo que quieras</h1>
      <p class="lead">Escribí qué querés aprender y se arma una mini-lección con ejercicios. Después entra al mismo sistema de repaso, dificultad y progreso que todo lo demás. ${ia ? 'Con tu clave de IA se genera acá mismo.' : 'Sin clave de IA: copiás el pedido, se lo pasás a cualquier IA (Claude, ChatGPT, Gemini…) y pegás su respuesta en el paso 2.'}</p></header>
      ${v.msg ? `<p class="aviso">✓ ${esc(v.msg)}</p>` : ''}
      <section class="sec"><h2>1 · ¿Qué querés aprender?</h2>
        <div class="mt-form"><input type="text" id="mt-tema" maxlength="140" placeholder="Ej.: Cómo funcionan las vacunas · Recursión · El Imperio romano · Un tema grande para armar plan" value="${esc(v.tema || '')}">
          <label>Mi nivel<select id="mt-nivel"><option value="1"${sel(1, v.nivel)}>Desde cero</option><option value="2"${sel(2, v.nivel || 2)}>Sé algo</option><option value="3"${sel(3, v.nivel)}>Ya sé bastante</option></select></label>
          <label>Agregar a<select id="mt-dest"><option value="">Materia nueva</option>${propias.map((s) => `<option value="${esc(s.id)}"${sel(s.id, v.dest)}>${esc(s.short)}</option>`).join('')}</select></label></div>
        <p class="mt-btns">${ia ? '<button type="button" class="btn" data-mt="gentema">🤖 Crear el tema</button><button type="button" class="btn ghost" data-mt="genplanes">🤖 Armar un plan de estudio</button>' : ''}<button type="button" class="btn ghost" data-mt="coptema">📋 Copiar pedido: un tema</button><button type="button" class="btn ghost" data-mt="copplanes">📋 Copiar pedido: plan de estudio</button></p>
        <p class="note">Un tema chico se estudia en 30 a 60 minutos. Si es algo grande ("aprender redes"), armá primero un <b>plan</b>: queda la lista ordenada y generás cada tema cuando te toque.</p><div class="mt-out" aria-live="polite"></div></section>
      <section class="sec"><h2>2 · Pegar la respuesta de la IA</h2><p class="note">Lo que te devolvió la otra IA (el JSON completo). Se revisa antes de agregarse: lo que venga mal armado se descarta.</p>
        <textarea id="mt-pega" rows="5" class="essay-in" placeholder='{"materia": "...", "tema": "...", "ejercicios": [...]}'></textarea>
        <p><button type="button" class="btn" data-mt="importar">Agregar a mis temas</button></p><div class="mt-out2" aria-live="polite"></div></section>
      <section class="sec"><h2>Mis materias</h2>${lista}</section>
      <p class="note">Aviso: el contenido lo escribe una IA y puede tener errores. Si algo te suena raro, marcá el 🚩 del ejercicio; mejor dudar que aprenderlo mal.</p>`;
    const q = (s) => el.querySelector(s);
    const bk = el.querySelector('[data-back]');
    if (bk) bk.onclick = () => go({ name: 'home' }, false);
    const estado = () => ({ tema: q('#mt-tema').value.trim(), nivel: +q('#mt-nivel').value, dest: q('#mt-dest').value });
    const salida = (h, cual) => (q(cual || '.mt-out').innerHTML = h);
    const terminar = (r) => {
      if (v.cur) {
        const c = P.cur.find((x) => x.id === v.cur);
        if (c) c.done = true;
        UTN.save();
      }
      go({ name: 'mistemas', msg: r.msg, dest: r.subj.id }, false);
    };
    const generar = async (btn, prompt, dest) => {
      btn.disabled = true;
      salida('<p class="ai-wait">🤖 Armándolo… (puede tardar medio minuto)</p>');
      try {
        const r = M.importar(await UTN.ai.chat(SYS, prompt, true, 6000), dest);
        terminar(r);
      } catch (e) {
        btn.disabled = false;
        salida('<p class="err">' + esc(e.message) + '</p>');
      }
    };
    const pedirTema = (soloCopiar) => {
      const e = estado();
      if (e.tema.length < 3) return salida('<p class="err">Escribí primero qué querés aprender.</p>');
      const s = e.dest && UTN.subjects.find((x) => x.id === e.dest);
      return M.promptTema(e.tema, e.nivel, s ? s.name : '', s ? s.stages.map((st) => st.title) : []);
    };
    const copiar = (b, txt, despues) =>
      UTN.learn.copiar(txt).then((ok) => {
        salida(ok ? '<p class="aviso">✓ Pedido copiado. Pegalo en tu IA favorita y después pegá su respuesta en el paso 2.</p>' : '<p class="err">No pude copiar automáticamente.</p>');
        if (despues) despues();
      });
    el.onclick = (e) => {
      const b = e.target.closest('[data-mt]');
      if (!b || !el.contains(b)) return;
      const k = b.dataset.mt,
        s = UTN.subjects.find((x) => x.id === b.dataset.s);
      if (k === 'gentema') {
        const t = pedirTema();
        if (t) generar(b, t, estado().dest);
      }
      if (k === 'coptema') {
        const t = pedirTema();
        if (t) copiar(b, t);
      }
      if (k === 'genplanes' || k === 'copplanes') {
        const e2 = estado();
        if (e2.tema.length < 3) return salida('<p class="err">Escribí primero qué querés aprender.</p>');
        const t = M.promptPlan(e2.tema, e2.nivel);
        if (k === 'genplanes') generar(b, t, e2.dest);
        else copiar(b, t);
      }
      if (k === 'genplan' && s) {
        const p = s.plan[+b.dataset.k];
        generar(b, M.promptTema(p.titulo + (p.resumen ? ' — ' + p.resumen : ''), p.nivel, s.name, s.stages.map((st) => st.title)), s.id);
      }
      if (k === 'copplan' && s) {
        const p = s.plan[+b.dataset.k];
        q('#mt-dest').value = s.id;
        copiar(b, M.promptTema(p.titulo + (p.resumen ? ' — ' + p.resumen : ''), p.nivel, s.name, s.stages.map((st) => st.title)));
      }
      if (k === 'importar') {
        const txt = q('#mt-pega').value.trim();
        if (!txt) return salida('<p class="err">Pegá primero la respuesta de la IA.</p>', '.mt-out2');
        try {
          terminar(M.importar(txt, q('#mt-dest').value));
        } catch (err) {
          salida('<p class="err">' + esc(err.message) + '</p>', '.mt-out2');
        }
      }
      if (k === 'open' && s) go({ name: 'subject', subj: s.id });
      if (k === 'estudiar' && s) go({ name: 'stage', subj: s.id, stage: +b.dataset.i, idx: UTN.app.firstPending(s.stages[+b.dataset.i]) });
      if (k === 'delt' || k === 'dels') {
        if (!b.dataset.sure) {
          b.dataset.sure = '1';
          b.textContent = '¿Seguro? Tocá de nuevo';
          return;
        }
        if (k === 'delt') M.borrarTema(b.dataset.s, b.dataset.t);
        else M.borrarMateria(b.dataset.s);
        go({ name: 'mistemas', msg: 'Borrado.' }, false);
      }
    };
  };
})();
