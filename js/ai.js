/* IA (Groq): corrige respuestas a desarrollar y código, y explica errores.
   La clave se toma de UTN.AI_KEY (la inyecta build.py solo en la copia local) o de la que el alumno guarde en Ajustes.
   Sin clave o sin conexión, todo cae en autoevaluación con rúbrica. */
(function () {
  const UTN = window.UTN,
    esc = UTN.esc,
    V = UTN.viz;
  const MODEL = 'openai/gpt-oss-120b';
  const AI = (UTN.ai = {});
  AI.key = function () {
    try {
      const k = localStorage.getItem('parcialario-ia-key');
      if (k) return k;
    } catch (e) {}
    return UTN.AI_KEY || '';
  };
  AI.setKey = function (k) {
    try {
      if (k) localStorage.setItem('parcialario-ia-key', k);
      else localStorage.removeItem('parcialario-ia-key');
    } catch (e) {}
  };
  AI.available = () => !!AI.key();
  AI.chat = async function (system, user, json, maxTokens) {
    const key = AI.key();
    if (!key) throw new Error('No hay clave de IA configurada.');
    const body = { model: MODEL, messages: [{ role: 'system', content: system }, { role: 'user', content: user }], temperature: 0.2, max_tokens: maxTokens || 2500 };
    if (json) body.response_format = { type: 'json_object' };
    let r;
    try {
      r = await fetch('https://api.groq.com/openai/v1/chat/completions', { method: 'POST', headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    } catch (e) {
      throw new Error('No se pudo conectar con la IA (¿sin internet? En la versión web publicada la IA está bloqueada: usá el acceso directo del Escritorio).');
    }
    const d = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error((d.error && d.error.message) || 'La IA respondió con error ' + r.status + (r.status === 429 ? ' (límite del plan gratis: esperá un minuto).' : '.'));
    const txt = d.choices && d.choices[0] && d.choices[0].message && d.choices[0].message.content;
    if (!json) return txt || '';
    try {
      return JSON.parse(txt);
    } catch (e) {
      const m = (txt || '').match(/\{[\s\S]*\}/);
      if (m) return JSON.parse(m[0]);
      throw new Error('La IA devolvió algo que no pude leer. Probá de nuevo.');
    }
  };
  const SYS =
    'Sos docente de la Tecnicatura Universitaria en Programación (UTN FRTDF, Argentina). Corregís con criterio de parcial, en español rioplatense (vos), con precisión técnica y sin regalar puntos. Respondé SOLO con JSON válido.';
  AI.gradeEssay = (ex, answer) =>
    AI.chat(
      SYS,
      `${ex.ctx || 'Consigna del parcial teórico de Programación II (Java)'}: ${ex.q.replace(/<[^>]+>/g, '')}
Rúbrica (criterios numerados): ${ex.rubric.map((r, i) => i + 1 + '. ' + r).join(' | ')}
Respuesta modelo de referencia: ${(ex.model || '').replace(/<[^>]+>/g, ' ').slice(0, 3500)}
Respuesta del alumno:
"""${answer.slice(0, 8000)}"""
Evaluá cada criterio: cumplido (true/false) y por qué. Señalá errores conceptuales o de sintaxis concretos (citando lo que escribió). Si incluye código, revisá que compile.
La nota mide si entendió el tema: la redacción, ortografía o repeticiones no restan.
JSON: {"nota": 0-10 con un decimal, "criterios":[{"ok":bool,"comentario":"..."}] (mismo orden que la rúbrica), "errores":["..."], "faltante":"qué le faltó desarrollar", "devolucion":"2-3 oraciones como devolución de la profe"}`,
      true
    );
  AI.gradeCode = (ex, code) =>
    AI.chat(
      SYS,
      `Enunciado del parcial práctico de Programación II (Java, NetBeans): ${ex.q.replace(/<[^>]+>/g, ' ').slice(0, 5000)}
Rúbrica: ${ex.rubric.map((r, i) => i + 1 + '. ' + r).join(' | ')}
Casos de prueba esperados: ${(ex.tests || []).join(' | ')}
Código del alumno:
"""${code.slice(0, 20000)}"""
Revisá como la profe: ¿compila? ¿aplica POO (herencia, abstractas, encapsulamiento, agregación/composición)? ¿cumple cada punto? Simulá mentalmente los casos de prueba con SU código y decí qué resultado daría. Indicá líneas o fragmentos concretos con problemas y cómo corregirlos.
JSON: {"nota":0-10 con un decimal, "compila": bool, "criterios":[{"ok":bool,"comentario":"..."}] (mismo orden que la rúbrica), "pruebas":[{"caso":"...","resultado":"lo que daría su código","ok":bool}], "errores":[{"donde":"fragmento o método","problema":"...","arreglo":"código corregido breve"}], "devolucion":"3-4 oraciones"}`,
      true
    );
  AI.explain = (ex, detail) =>
    AI.chat(
      'Sos un tutor paciente de la Tecnicatura en Programación (UTN). Explicá en español rioplatense, claro y breve (máx. 180 palabras), con un ejemplo mínimo si ayuda. Usá Markdown simple (**negrita**, `código`, listas).',
      `Ejercicio: ${(ex.q || '').replace(/<[^>]+>/g, ' ').slice(0, 2500)}
${ex.code ? 'Código: ' + ex.code.slice(0, 2000) : ''}
Explicación oficial: ${(ex.explain || '').replace(/<[^>]+>/g, ' ').slice(0, 1500)}
Lo que respondió el alumno: ${detail || '(no disponible)'}
Explicale por qué se equivocó y cuál es la idea clave para no volver a fallar, de otra forma que la explicación oficial.`
    );
  /* ---------- aprendizaje activo (repaso con pregunta nueva, práctica real, integrador) ---------- */
  const plano = (h, n) => String(h || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').slice(0, n || 2500);
  const TUTOR = 'Sos un tutor exigente pero amable. Español rioplatense (vos). No regales puntos: si algo es vago o está mal, decilo. Respondé SOLO con JSON válido.';
  /* una pregunta de aplicación que NO está en el banco, sobre el tema */
  AI.preguntaNueva = (st) =>
    AI.chat(
      TUTOR,
      `Tema: "${st.title}". Material de referencia: ${plano(st.lesson, 2800)}
Inventá UNA pregunta nueva que obligue a aplicar o razonar el tema (no de definición, no repetida de un manual: un caso, un "qué pasa si", un "por qué"). Debe poder contestarse en 3-6 oraciones.
JSON: {"pregunta":"...","puntos":["idea clave 1","idea clave 2","idea clave 3"]}`,
      true
    );
  AI.corregirLibre = (st, pregunta, puntos, respuesta) =>
    AI.chat(
      TUTOR,
      `Tema: "${st.title}". Pregunta: ${pregunta}
Ideas clave esperadas: ${(puntos || []).join(' | ') || '(las que correspondan al tema)'}
Material: ${plano(st.lesson, 2000)}
Respuesta del alumno: """${String(respuesta).slice(0, 4000)}"""
Evaluá con criterio. JSON: {"nota":0-10 con un decimal,"bien":"qué explicó bien","falta":"qué le falta o está mal (concreto)","devolucion":"1-2 oraciones"}`,
      true
    );
  /* "explicalo con tus palabras" (técnica Feynman): corrige contra el material del tema */
  AI.feynman = (st, respuesta) => AI.corregirLibre(st, 'Explicá con tus palabras "' + st.title + '" como si se lo contaras a alguien que no sabe nada del tema, con un ejemplo.', [], respuesta);
  /* tarea concreta para practicar el tema en la vida real */
  AI.tarea = (st, subjName) =>
    AI.chat(
      TUTOR,
      `Materia: ${subjName}. Tema: "${st.title}". Material: ${plano(st.lesson, 2000)}
Proponé UNA tarea REAL y concreta (para hacer con el cuerpo, las manos, la voz o la compu, no un cuestionario) de 10 a 30 minutos que demuestre que el tema se sabe hacer. Con criterio de "listo" medible.
JSON: {"tarea":"qué hacer, paso a paso, breve","listo":"cómo sé que salió bien","tiempo":"minutos aprox."}`,
      true
    );
  AI.feedbackReal = (st, tarea, relato) =>
    AI.chat(
      TUTOR,
      `Tema: "${st.title}". Tarea: ${tarea || '(libre)'}. El alumno cuenta cómo le fue: """${String(relato).slice(0, 3000)}"""
JSON: {"bien":"qué hizo bien","mejorar":"1-2 cosas concretas para la próxima vez","siguiente":"un desafío un poco más difícil"}`,
      true
    );
  AI.integrador = (temas) =>
    AI.chat(
      TUTOR,
      `Estos son temas que el alumno ya domina: ${temas.map((t) => '"' + t + '"').join('; ')}.
Diseñá un mini-proyecto integrador que obligue a COMBINARLOS (no uno por uno), de 1 a 3 horas, que termine en algo que funcione o exista.
JSON: {"titulo":"...","descripcion":"2-4 oraciones","pasos":["paso 1","paso 2","paso 3","paso 4"],"listo":"cómo sé que está terminado"}`,
      true
    );
  /* Markdown mínimo -> HTML */
  AI.md = function (t) {
    let h = esc(t || '');
    h = h.replace(/```(\w*)\n([\s\S]*?)```/g, (m, l, c) => '<pre class="code"><code>' + c + '</code></pre>');
    h = h.replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
    h = h.replace(/^\s*[-*] (.*)$/gm, '<li>$1</li>').replace(/(<li>[\s\S]*?<\/li>)(?!\s*<li>)/g, '<ul>$1</ul>');
    return h.replace(/\n{2,}/g, '<br><br>').replace(/\n/g, '<br>');
  };

  /* ---------- tipo essay: consigna a desarrollar ---------- */
  const rubricBox = (ex, idp) =>
    `<div class="rubric"><div class="pz-h">Autoevaluación con la rúbrica</div>${ex.rubric
      .map((r, i) => `<label class="rb-i"><input type="checkbox" id="${idp}-r${i}"> <span>${esc(r)}</span></label>`)
      .join('')}<p class="note">Marcá lo que tu respuesta cumple de verdad. Compará con la respuesta modelo.</p></div>`;
  function aiResultHtml(r, ex) {
    let h = `<div class="ai-res"><div class="ai-h"><span class="ai-badge">IA</span> Nota sugerida: <b>${UTN.fmt(Number(r.nota) || 0, 1)}</b> / 10${r.compila === false ? ' · <span class="err">no compilaría</span>' : ''}</div>`;
    if (r.devolucion) h += `<p>${esc(r.devolucion)}</p>`;
    if (r.criterios && r.criterios.length)
      h += '<ul class="ai-crit">' + r.criterios.map((c, i) => `<li class="${c.ok ? 'ok' : 'bad'}"><b>${c.ok ? '✓' : '✗'} ${esc(ex.rubric[i] || '')}</b><br><span>${esc(c.comentario || '')}</span></li>`).join('') + '</ul>';
    if (r.pruebas && r.pruebas.length)
      h += '<div class="pz-h">Casos de prueba</div><ul class="ai-crit">' + r.pruebas.map((p) => `<li class="${p.ok ? 'ok' : 'bad'}"><b>${p.ok ? '✓' : '✗'} ${esc(p.caso)}</b><br><span>${esc(p.resultado || '')}</span></li>`).join('') + '</ul>';
    if (r.errores && r.errores.length)
      h +=
        '<div class="pz-h">Errores puntuales</div><ul>' +
        r.errores.map((e) => (typeof e === 'string' ? `<li>${esc(e)}</li>` : `<li><b>${esc(e.donde || '')}</b>: ${esc(e.problema || '')}${e.arreglo ? '<pre class="code"><code>' + V.hl(e.arreglo, 'java') + '</code></pre>' : ''}</li>`)).join('') +
        '</ul>';
    if (r.faltante) h += `<p><b>Te faltó:</b> ${esc(r.faltante)}</p>`;
    return h + '<p class="note">La nota de la IA es orientativa: revisá también la respuesta modelo.</p></div>';
  }
  function makeLong(kind) {
    return function (ex, el, ctx) {
      const idp = esc(ex.id);
      const isCode = kind === 'code';
      el.innerHTML = `${isCode ? '<p class="note">Programalo en NetBeans y pegá acá todas tus clases (una debajo de la otra). También podés escribirlo directo.</p>' : '<p class="note">Escribí como en el parcial: definición, características, sintaxis y un ejemplo.</p>'}
        <textarea id="${idp}-ans" class="${isCode ? 'sql-in code-in' : 'essay-in'}" rows="${isCode ? 18 : 12}" spellcheck="${isCode ? 'false' : 'true'}" placeholder="${isCode ? 'public abstract class ...' : 'Una clase es...'}"></textarea>
        <div class="essay-meta"><span class="wc">0 palabras</span><span class="ai-state">${AI.available() ? '🤖 Corrección con IA disponible' : '✍️ Sin IA configurada: vas a autoevaluarte con la rúbrica'}</span></div>
        <div class="ai-out" aria-live="polite"></div>`;
      const ta = el.querySelector('textarea'),
        out = el.querySelector('.ai-out');
      const draftKey = 'parcialario-draft-' + ex.id;
      try {
        ta.value = localStorage.getItem(draftKey) || '';
      } catch (e) {}
      const wc = () => (el.querySelector('.wc').textContent = (ta.value.trim().match(/\S+/g) || []).length + (isCode ? ' palabras · ' + ta.value.split('\n').length + ' líneas' : ' palabras'));
      wc();
      ta.addEventListener('input', () => {
        wc();
        try {
          localStorage.setItem(draftKey, ta.value);
        } catch (e) {}
      });
      ta.addEventListener('keydown', (e) => {
        if (isCode && e.key === 'Tab') {
          e.preventDefault();
          const s = ta.selectionStart;
          ta.value = ta.value.slice(0, s) + '    ' + ta.value.slice(ta.selectionEnd);
          ta.selectionStart = ta.selectionEnd = s + 4;
        }
      });
      let result = null;
      const selfScore = () => {
        const n = ex.rubric.length;
        const c = el.querySelectorAll('.rubric input:checked').length;
        return c / n;
      };
      const api = {
        long: true,
        async gradeAsync() {
          const ans = ta.value.trim();
          if (!ans) return { score: 0, detail: 'Sin responder' };
          if (AI.available()) {
            out.innerHTML = '<p class="ai-wait">🤖 La IA está corrigiendo… (puede tardar unos segundos)</p>';
            try {
              const r = isCode ? await AI.gradeCode(ex, ans) : await AI.gradeEssay(ex, ans);
              result = r;
              out.innerHTML = aiResultHtml(r, ex);
              const score = Math.max(0, Math.min(10, Number(r.nota) || 0)) / 10;
              return { score, detail: `IA: ${UTN.fmt(score * 10, 1)}/10. ` + (r.faltante || r.devolucion || '').slice(0, 120) };
            } catch (e) {
              out.innerHTML = `<p class="err">${esc(e.message)}</p>`;
            }
          }
          return null; // pide autoevaluación
        },
        grade() {
          return { score: selfScore(), detail: 'Autoevaluación con rúbrica' };
        },
        reveal(r) {
          ta.readOnly = true;
          let h = '';
          if (!result) h += rubricBox(ex, idp);
          h += `<details class="model"${result ? '' : ' open'}><summary>${isCode ? 'Solución de referencia' : 'Respuesta modelo'}</summary>${isCode ? (ex.tests && ex.tests.length ? '<div class="pz-h">Casos de prueba</div><ul>' + ex.tests.map((t) => '<li>' + esc(t) + '</li>').join('') + '</ul>' : '') + V.code(ex.solution || '', 'java') : '<div class="lesson-b">' + (ex.model || '') + '</div>'}</details>`;
          out.insertAdjacentHTML('beforeend', h);
          V.hlIn(out);
          void r;
          void ctx;
        }
      };
      return api;
    };
  }
  UTN.renderers.essay = makeLong('essay');
  UTN.renderers.code = makeLong('code');

  /* simulacro "formato real" por materia */
  UTN.setRealExam = function (subjId, cfg) {
    const s = UTN.subjects.find((x) => x.id === subjId);
    if (s) s.realExam = cfg;
  };
})();
