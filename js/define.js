/* Completar definiciones.
   Texto con huecos: [[respuesta]] o [[respuesta|sinónimo|otro]] (la primera es la canónica).
   modo "cloze": se completan los huecos (hide 'half' = la mitad, 'all' = todos).
   modo "free": escribís la definición con tus palabras; corrige la IA por ideas (si no hay IA, por palabras clave). */
(function () {
  const UTN = window.UTN,
    esc = UTN.esc;
  const strip = (s) =>
    String(s || '')
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9ñ ]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  const parseDef = (def) => {
    const out = [],
      re = /\[\[([^\]]+)\]\]/g;
    let last = 0,
      m;
    while ((m = re.exec(def))) {
      if (m.index > last) out.push({ t: def.slice(last, m.index) });
      out.push({ b: m[1].split('|').map((s) => s.trim()) });
      last = re.lastIndex;
    }
    if (last < def.length) out.push({ t: def.slice(last) });
    return out;
  };
  const plainOf = (def) => parseDef(def).map((s) => (s.t != null ? s.t : s.b[0])).join('');
  const hasIdea = (opts, text) => opts.some((o) => strip(text).includes(strip(o)));
  // distancia de edición: detecta respuestas casi correctas (una letra mal, mayúscula o letras invertidas)
  const near = (a, b) => {
    const lim = a.length > 5 ? 2 : 1;
    if (!b || Math.abs(a.length - b.length) > lim) return false;
    let prev = [...Array(b.length + 1).keys()];
    for (let i = 1; i <= a.length; i++) {
      const cur = [i];
      for (let j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[b.length] > 0 && prev[b.length] <= lim;
  };

  /* corrección por IA: evalúa ideas, no palabras exactas */
  UTN.gradeDefinition = (ex, answer) =>
    UTN.ai.chat(
      'Sos docente de la Tecnicatura en Programación (UTN, Argentina). Corregís definiciones con un único criterio para la nota: si la respuesta demuestra que el alumno entendió el concepto. Aceptás sus palabras, sinónimos y ejemplos. Español rioplatense. Respondé SOLO con JSON válido.',
      `Concepto: ${ex.concept}
Definición de referencia: ${ex.model}
Ideas clave que debe tener: ${ex.blanks.map((b, i) => i + 1 + '. ' + b[0]).join(' | ')}
Respuesta del alumno: """${answer.slice(0, 1500)}"""
Cómo poner la nota:
- Mide SOLO si entendió qué es el concepto. Las ideas clave son una guía, no palabras obligatorias: si una está implícita o dicha de otra forma, cuenta.
- La redacción, ortografía, repeticiones, orden y largo NO cambian la nota.
- 8 o más = entendió el concepto (aunque falte un matiz). Menos de 8 solo si falta algo esencial o dice algo conceptualmente incorrecto.
Sobre la redacción: completá "redaccion" solo si de verdad impide o confunde entender qué quiso decir. En la gran mayoría de los casos va vacía; no busques algo para comentar.
JSON: {"nota": 0-10 con un decimal, "ideas_ok": ["ideas que sí tiene"], "ideas_faltan": ["ideas que faltan o están mal, en palabras generales"], "errores": ["solo errores CONCEPTUALES: algo falso que haya dicho"], "devolucion": "1 o 2 oraciones sobre el concepto, no sobre la redacción", "redaccion": ""}`,
      true
    );

  UTN.renderers.define = function (ex, el) {
    const segs = parseDef(ex.def);
    const blanks = segs.filter((s) => s.b);
    const free = ex.mode === 'free';
    // few: se oculta una de cada tres palabras clave; all: todas
    const hidden = (i) => free || ex.hide !== 'few' || i % 3 === 0;
    const idp = esc(ex.id);
    ex.blanks = blanks.map((b) => b.b);
    ex.concept = ex.concept || '';
    ex.model = ex.model || plainOf(ex.def);

    if (free) {
      el.innerHTML = `<p class="note">Escribí la definición con tus palabras: no hace falta la misma redacción, sí las ideas clave (son ${blanks.length}).</p><textarea id="${idp}-txt" class="essay-in" rows="4" spellcheck="true" placeholder="Es un…"></textarea><div class="ai-out" aria-live="polite"></div>`;
    } else {
      let bi = 0;
      const line = segs
        .map((s) => {
          if (s.t != null) return esc(s.t);
          const i = bi++;
          if (!hidden(i)) return `<b class="def-shown">${esc(s.b[0])}</b>`;
          const w = Math.max(6, ...s.b.map((o) => o.length)) + 1;
          return `<input class="def-in" id="${idp}-d${i}" data-i="${i}" aria-label="Hueco ${i + 1}" autocomplete="off" spellcheck="false" style="width:${w + 2}ch">`;
        })
        .join('');
      el.innerHTML = `<p class="def-line">${line}</p><p class="def-read" hidden></p>`;
    }
    const inputs = [...el.querySelectorAll('.def-in')];
    const ta = el.querySelector('textarea');
    const hiddenIdx = blanks.map((b, i) => i).filter((i) => !free && hidden(i));

    const check = (show) => {
      let good = 0;
      hiddenIdx.forEach((i) => {
        const inp = inputs.find((x) => +x.dataset.i === i);
        const ok = blanks[i].b.some((o) => strip(o) === strip(inp.value));
        if (ok) good++;
        if (show || inp.value.trim()) {
          inp.classList.toggle('ok', ok);
          inp.classList.toggle('bad', !ok);
          inp.classList.toggle('typo', !ok && blanks[i].b.some((o) => near(strip(o), strip(inp.value))));
        }
      });
      // muestra cómo se leyó cada respuesta mal escrita, para ver si hay letras que no son las que se ven
      const valOf = (i) => inputs.find((x) => +x.dataset.i === i).value;
      const wrong = hiddenIdx.filter((i) => valOf(i).trim() && !blanks[i].b.some((o) => strip(o) === strip(valOf(i))));
      const read = el.querySelector('.def-read');
      if (read) {
        read.hidden = !wrong.length;
        read.innerHTML = wrong.map((i) => `Hueco ${i + 1}: leí «${esc(strip(valOf(i)))}», la palabra es «${esc(blanks[i].b[0])}»`).join('<br>');
      }
      return { good, n: hiddenIdx.length };
    };

    const modelBox = () => {
      if (el.querySelector('.def-model')) return;
      el.insertAdjacentHTML('beforeend', `<div class="def-model"><b>Definición modelo:</b> ${esc(ex.model)}</div>`);
    };

    return {
      long: free,
      peek: free ? undefined : () => check(false),
      async gradeAsync() {
        const a = ta.value.trim();
        if (!a) return { score: 0, detail: 'Sin responder' };
        if (!UTN.ai.available()) return null;
        const out = el.querySelector('.ai-out');
        out.innerHTML = '<p class="ai-wait">🤖 La IA está revisando las ideas…</p>';
        try {
          const r = await UTN.gradeDefinition(ex, a);
          const nota = Math.max(0, Math.min(10, Number(r.nota) || 0));
          let h = `<div class="ai-res"><div class="ai-h"><span class="ai-badge">IA</span> Nota: <b>${UTN.fmt(nota, 1)}</b> / 10</div>`;
          if (r.ideas_ok && r.ideas_ok.length) h += `<p><b>Bien:</b> ${esc(r.ideas_ok.join('; '))}</p>`;
          if (r.ideas_faltan && r.ideas_faltan.length) h += `<p><b>Te faltó:</b> ${esc(r.ideas_faltan.join('; '))}</p>`;
          if (r.errores && r.errores.length) h += `<p class="err">${esc(r.errores.join('; '))}</p>`;
          if (r.devolucion) h += `<p>${esc(r.devolucion)}</p>`;
          if (r.redaccion) h += `<p class="note">✍ Redacción (no cambia la nota): ${esc(r.redaccion)}</p>`;
          out.innerHTML = h + '</div>';
          return { score: nota / 10, detail: `IA: ${UTN.fmt(nota, 1)}/10. ${(r.ideas_faltan || []).join(', ').slice(0, 120)}` };
        } catch (e) {
          out.innerHTML = `<p class="err">${esc(e.message)}</p>`;
          return null;
        }
      },
      grade() {
        if (!free) {
          const r = check(false);
          return { score: r.n ? r.good / r.n : 1, detail: `${r.good}/${r.n} huecos` };
        }
        const a = ta.value;
        const miss = blanks.filter((b) => !hasIdea(b.b, a)).length;
        return { score: (blanks.length - miss) / blanks.length, detail: miss ? `Faltan ${miss} idea(s) clave` : 'Todas las ideas clave' };
      },
      reveal() {
        if (!free) {
          check(true);
          inputs.forEach((inp) => {
            const i = +inp.dataset.i;
            if (!blanks[i].b.some((o) => strip(o) === strip(inp.value))) inp.value = blanks[i].b[0];
            inp.readOnly = true;
          });
        } else if (ta) ta.readOnly = true;
        modelBox();
      }
    };
  };

  /* arma una etapa de definiciones: 3 ejercicios por concepto (huecos la mitad, huecos todos, con tus palabras) */
  UTN.defineStage = function (subjId, cfg) {
    const exs = [];
    // título con el concepto, instrucción y ejemplo, cada uno en su propia línea
    const head = (c, instr, ej) => `<span class="def-concept">${esc(c)}</span><span class="def-instr">${instr}</span>${ej}`;
    cfg.items.forEach((it, i) => {
      const base = `${cfg.id}-${String(i + 1).padStart(2, '0')}`;
      // los ejemplos de varias líneas (por ejemplo interfaz + clase que la implementa) se muestran como bloque de código
      const ej = !it.e ? '' : it.e.includes('\n') ? `<span class="def-ej">Ejemplo:</span><pre class="code java">${esc(it.e)}</pre>` : `<span class="def-ej">Ejemplo: <code>${esc(it.e)}</code></span>`;
      const common = { type: 'define', concept: it.c, def: it.d, model: plainOf(it.d), explain: `<b>Definición:</b> ${esc(plainOf(it.d))}` };
      // 3 niveles: pocas palabras ocultas, todas las palabras clave ocultas con la estructura visible, y definición libre
      // con una sola palabra clave, "pocos huecos" es idéntico a "todas": en ese caso no se repite el ejercicio
      const nb = (it.d.match(/\[\[/g) || []).length;
      if (nb > 1) exs.push(Object.assign({ id: base + '-a', mode: 'cloze', hide: 'few', q: head(it.c, 'Completá los huecos.', ej) }, common));
      exs.push(Object.assign({ id: base + '-b', mode: 'cloze', hide: 'all', q: head(it.c, 'Completá todas las palabras clave. La estructura de la frase ya está.', ej) }, common));
      exs.push(Object.assign({ id: base + '-c', mode: 'free', q: head(it.c, 'Escribí la definición completa con tus palabras.', ej) }, common));
    });
    UTN.addStages(subjId, 0, [{ id: cfg.id, title: cfg.title, level: 1, tool: true, defs: true, lesson: cfg.lesson, exercises: exs }]);
  };
})();
