/* Modo conversación (IA): charlas realistas con personajes de distintas personalidades y misiones.
   Cada sesión arma una escena distinta (personaje + ánimo del día + imprevisto al azar), la IA
   responde en personaje y al final evalúa la conducta social con una rúbrica.
   Usa la misma clave de Groq que el resto de la IA (UTN.ai). Solo para materias con soporte (ver SUPPORTED). */
(function () {
  const UTN = window.UTN,
    esc = UTN.esc,
    AI = UTN.ai,
    P = UTN.progress;
  const URL = 'https://api.groq.com/openai/v1/chat/completions';
  const MODEL = 'openai/gpt-oss-120b';
  const SUPPORTED = ['soc'];
  const RP = (UTN.roleplay = {});

  /* ---------- personajes ---------- */
  const PERSONAS = [
    {
      id: 'lucia', nombre: 'Lucía', dif: 1,
      rol: 'compañera de cursada, tímida',
      lugar: 'Pasillo de la facu, antes de la clase de Álgebra.',
      voz: 'Tímida. Responde corto, con frases a medias al principio. Se abre si la escuchan de verdad y le hacen preguntas abiertas. Se cierra si la presionan o la apuran.',
      mision: 'Sumala a tu grupo de estudio para el parcial, sin presionarla.',
      exito: 'Acepta si la invitan sin presión, reconocen algo de lo que dijo y le dejan una salida. Pierde si la apuran, la obligan o la ignoran.'
    },
    {
      id: 'tomi', nombre: 'Tomi', dif: 2,
      rol: 'compañero de grupo del TP',
      lugar: 'Chat del grupo de WhatsApp, un día antes de la entrega.',
      voz: 'Simpático pero evasivo. Cambia de tema cuando le piden algo concreto, promete "mañana" y se ríe para escapar. Si le marcan el problema con claridad y sin humillar, se compromete.',
      mision: 'Conseguí que Tomi se comprometa a entregar su parte del TP el viernes.',
      exito: 'Se compromete con una fecha y una tarea concreta. Pierde si queda en "después te digo" o si el alumno lo ataca.'
    },
    {
      id: 'sofi', nombre: 'Sofi', dif: 2,
      rol: 'amiga que se enojó porque faltaste a su reunión',
      lugar: 'Te llegó un mensaje seco después de que faltaste a la reunión de hoy.',
      voz: 'Dolida y seca. Al principio tira indirectas y no quiere hablar del tema. Si el alumno reconoce el daño sin excusas largas y propone algo para reparar, se va ablandando.',
      mision: 'Pedile disculpas y reparalo sin excusas ni justificaciones largas.',
      exito: 'Asume lo que pasó, reconoce el impacto en ella y propone reparar. Pierde si se justifica de más, minimiza o le echa la culpa.'
    },
    {
      id: 'profe', nombre: 'Profe Ramírez', dif: 3,
      rol: 'docente exigente',
      lugar: 'Consulta después de clase. La entrega es mañana.',
      voz: 'Directa, formal y con poco tiempo. Acepta pedidos bien fundados y presentados con anticipación. Desconfía de excusas vagas. No es grosera, pero corta enseguida si la charla se alarga.',
      mision: 'Pedí una extensión de la entrega con argumentos claros y sin sonar a queja.',
      exito: 'Pide la extensión con un motivo concreto, propone una nueva fecha y acepta la respuesta. Pierde si se queja, promete sin fundamento o insiste de forma agresiva.'
    },
    {
      id: 'nico', nombre: 'Nico', dif: 1,
      rol: 'parte de un grupo cerrado en una fiesta',
      lugar: 'Cumpleaños de un amigo en común. Cuatro personas hablan de un viaje.',
      voz: 'Sociable, pero concentrado en su grupo. Responde amable sin hacer lugar de entrada. Si alguien le hace una pregunta sobre lo que hablan o una observación compartida, se abre.',
      mision: 'Sumate a la conversación de ese grupo que no conocés.',
      exito: 'Se presenta o se suma con algo relacionado con lo que se habla, sin interrumpir de golpe, y hace una pregunta. Pierde si interrumpe o cambia de tema abruptamente.'
    },
    {
      id: 'vale', nombre: 'Vale', dif: 2,
      rol: 'amigo que dejó de hablarte hace meses',
      lugar: 'Te escribe después de mucho tiempo sin hablar, por algo de un viejo grupo.',
      voz: 'Cauteloso y algo herido. Responde con cortesía pero no quiere reproches. Si el alumno retoma sin reclamos ni indirectas y pregunta cómo está, se relaja.',
      mision: 'Retomá el vínculo sin reproches y proponé volver a verse.',
      exito: 'Retoma la charla sin reclamos, pregunta por el otro y propone un encuentro concreto o algo parecido. Pierde si reprocha o si el alumno lo cierra con evasivas.'
    },
    {
      id: 'camila', nombre: 'Camila', dif: 2,
      rol: 'compañera de trabajo que siempre te pide cubrir turnos',
      lugar: 'Pasillo del trabajo. Te pide que cubras su turno del sábado por cuarta vez.',
      voz: 'Insistente y acostumbrada a que le digan que sí. Intenta convencer con halagos, presión emocional y "vos sos el único que puede". Si el alumno dice que no con firmeza y amabilidad y ofrece una alternativa, se queda pensando.',
      mision: 'Decí que no de forma asertiva y ofrecé una alternativa.',
      exito: 'Dice que no con claridad, sin pedir mil disculpas ni atacar, y ofrece algo concreto. Pierde si cede por culpa o si explota.'
    },
    {
      id: 'mati', nombre: 'Mati', dif: 3,
      rol: 'compañero que hizo un comentario que te molestó',
      lugar: 'Después de la clase. Hizo un chiste sobre cómo hablás en público, frente a otros.',
      voz: 'Se justifica y dice que era joda. No reconoce mucho al principio. Si el alumno describe lo que sintió en primera persona, sin atacar, y pide algo concreto, se pone más serio y escucha.',
      mision: 'Planteá el malestar con comunicación no violenta (hecho, sentimiento, necesidad y pedido) y pedí lo que necesitás.',
      exito: 'Describe el hecho sin juzgar, habla de su sentimiento y necesidad, y hace un pedido concreto. Pierde si acusa, insulta o se calla todo.'
    },
    {
      id: 'marta', nombre: 'Doña Marta', dif: 1,
      rol: 'vecina que habla mucho',
      lugar: 'Escalera del edificio. Te agarró para contarte una historia larguísima.',
      voz: 'Charlatana y amable. Sigue hablando aunque el otro quiera irse. Si el alumno cierra con calidez, agradece y pone una salida clara, lo deja ir sin ofenderse.',
      mision: 'Salí de la charla con cortesía, sin dejarla con la palabra en la boca.',
      exito: 'Agradece, muestra interés, cierra con una frase y pone una salida concreta. Pierde si se escapa de golpe, es brusco o nunca encuentra cómo cerrar.'
    },
    {
      id: 'ana', nombre: 'Ana', dif: 2,
      rol: 'compañera que monopoliza la reunión de grupo',
      lugar: 'Reunión del grupo de trabajo. Ana lleva diez minutos hablando sola.',
      voz: 'Segura de sí misma y con ganas de protagonismo. No registra que los demás no hablan. Si la interrumpen de forma abrupta se pone a la defensiva; si la encauzan con respeto y dan lugar a otros, lo acepta.',
      mision: 'Lograr que todos aporten sin humillarla ni cortarla de golpe.',
      exito: 'Encauza la charla con respeto, reconoce lo que dijo Ana y le da la palabra a otra persona. Pierde si la humilla, la corta de golpe o no hace nada.'
    }
  ];
  const ANIMOS = ['cansado/a, con poco tiempo', 'de buen humor', 'algo desconfiado/a', 'preocupado/a por otra cosa', 'con ganas de charlar', 'a la defensiva por un día pesado'];
  const IMPREVISTOS = [
    'te llega un mensaje urgente y mira el celular a mitad de la charla',
    'se suma otra persona y cambia el tema de golpe',
    'te hace una pregunta personal incómoda',
    'dice que tiene que irse en cinco minutos',
    'se toma todo a la defensiva desde la primera frase',
    '', '', ''
  ];
  const CRITERIOS = ['Escucha activa', 'Empatía', 'Asertividad', 'Claridad y respeto', 'Cierre o seguimiento'];

  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const stars = (n) => '●'.repeat(n) + '○'.repeat(3 - n);

  /* ---------- llamadas a Groq ---------- */
  async function llm(messages, maxTokens, temp, chat) {
    const key = AI.key();
    if (!key) throw new Error('Falta la clave de IA. Guardala con el botón 🤖 IA de la barra superior y volvé a probar.');
    let r;
    try {
      r = await fetch(URL, {
        method: 'POST',
        headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
        body: JSON.stringify({ model: MODEL, messages, temperature: temp, max_tokens: maxTokens, reasoning_effort: 'low' })
      });
    } catch (e) {
      throw new Error('No hubo conexión con la IA. Revisá internet e intentá de nuevo.');
    }
    const d = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error((d.error && d.error.message) || 'La IA respondió con error ' + r.status + (r.status === 429 ? ' (límite del plan gratis: esperá un minuto).' : '.'));
    const txt = d.choices && d.choices[0] && d.choices[0].message && d.choices[0].message.content;
    const out = (txt || '').trim();
    return chat ? out.replace(/\*[^*]*\*/g, '').replace(/\s+/g, ' ').trim() : out;
  }
  function parseJSON(txt) {
    try {
      return JSON.parse(txt);
    } catch (e) {
      const m = (txt || '').match(/\{[\s\S]*\}/);
      if (m) return JSON.parse(m[0]);
      throw new Error('La IA devolvió algo que no pude leer. Probá terminar de nuevo.');
    }
  }

  function systemFor(p, animo, imprevisto) {
    return [
      `Estás interpretando un personaje en una práctica de habilidades sociales. Sos ${p.nombre}, ${p.rol}.`,
      `Escena: ${p.lugar}`,
      `Tu personalidad: ${p.voz}`,
      `Hoy estás ${animo}.` + (imprevisto ? ` Imprevisto de la escena: ${imprevisto}.` : ''),
      'Reglas:',
      '- Hablá SIEMPRE en español rioplatino (vos), como una persona real por chat o en persona.',
      '- Respondé con 1 o 2 oraciones cortas (a veces una sola palabra). Nada de listas ni acciones entre paréntesis.',
      '- Reaccioná a lo que la otra persona dice de verdad: si la tratan bien te abrís un poco; si la presionan, te cerrás o te ponés a la defensiva. No cedas de golpe.',
      '- Nunca des consejos, nunca salgas del personaje y nunca menciones que es una práctica, una IA o una evaluación.',
      '- No escribas las frases de la otra persona.'
    ].join('\n');
  }

  const JUDGE_SYS =
    'Sos un evaluador de habilidades sociales (escucha activa, empatía, asertividad, comunicación no violenta y cierre de conversaciones). Evaluás con criterio, en español rioplatino, sin ser complaciente. Respondé SOLO con JSON válido.';

  /* ---------- historial de resultados ---------- */
  function saveResult(p, ev, animo, imprevisto) {
    P.rp = P.rp || [];
    P.rp.push({ f: new Date().toISOString().slice(0, 10), p: p.id, n: p.nombre, s: Math.round(ev.puntaje * 10) / 10, l: !!ev.logro, a: animo, i: imprevisto || '' });
    if (P.rp.length > 40) P.rp = P.rp.slice(-40);
    P.xp += Math.max(0, Math.round(ev.puntaje));
    UTN.save();
    const x = document.getElementById('xp');
    if (x) x.textContent = P.xp;
  }

  /* ---------- interfaz ---------- */
  RP.supports = (subjId) => SUPPORTED.indexOf(subjId) >= 0;

  RP.mount = function (host, s, onExit) {
    let st = { mode: 'menu' };
    const ok = AI.available();

    function menu() {
      const hist = (P.rp || []).slice(-5).reverse();
      host.innerHTML = `<nav class="crumbs"><button type="button" class="link" data-back>← ${esc(s.short)}</button></nav>
        <header class="shead"><p class="eyebrow">Modo conversación · IA</p><h1>Practicá una charla real</h1>
        <p class="lead">Cada escena es distinta: un personaje con su forma de ser, un ánimo del día y, a veces, un imprevisto. Tenés una misión. Cuando quieras, terminás y te doy una devolución con rúbrica.</p></header>
        ${ok ? '' : '<p class="rp-warn">Para esto necesitás la clave de IA. Guardala con el botón 🤖 IA de la barra superior y volvé acá.</p>'}
        <div class="rp-grid">
          <button type="button" class="rp-card rp-surprise" data-pick="random" ${ok ? '' : 'disabled'}>
            <span class="rp-dice">🎲</span><b>Escena sorpresa</b><span>Elige la IA al azar entre todos los personajes.</span>
          </button>
          ${PERSONAS.map((p) => `<button type="button" class="rp-card" data-pick="${p.id}" ${ok ? '' : 'disabled'}>
            <span class="rp-dif" title="Dificultad">${stars(p.dif)}</span><b>${esc(p.nombre)}</b><span class="rp-rol">${esc(p.rol)}</span><span class="rp-mis">🎯 ${esc(p.mision)}</span>
          </button>`).join('')}
        </div>
        ${hist.length ? `<section class="rp-hist"><h3>Últimas escenas</h3><ul>${hist.map((h) => `<li><span>${esc(h.f)} · ${esc(h.n)}</span><b>${UTN.fmt(h.s, 1)}/10</b><span class="pill ${h.l ? 'ok' : 'bad'}">${h.l ? 'logrado' : 'no logrado'}</span></li>`).join('')}</ul></section>` : ''}`;
      host.querySelector('[data-back]').addEventListener('click', onExit);
      host.querySelectorAll('[data-pick]').forEach((b) =>
        b.addEventListener('click', () => {
          const id = b.dataset.pick;
          start(id === 'random' ? pick(PERSONAS) : PERSONAS.find((p) => p.id === id));
        })
      );
    }

    function start(p) {
      const animo = pick(ANIMOS);
      const imprevisto = pick(IMPREVISTOS);
      st = { mode: 'chat', p, animo, imprevisto, history: [{ role: 'system', content: systemFor(p, animo, imprevisto) }], shown: [], busy: false };
      renderChat();
      opening();
    }

    /* pinta la pantalla de chat con lo ya dicho (también sirve para seguir una charla tras ver la devolución) */
    function renderChat() {
      const p = st.p;
      host.innerHTML = `<nav class="crumbs"><button type="button" class="link" data-menu>← Otras escenas</button></nav>
        <header class="rp-top"><div class="rp-av">${esc(p.nombre.charAt(0))}</div><div><b>${esc(p.nombre)}</b><span class="note">${esc(p.rol)}</span></div></header>
        <div class="rp-mission"><span class="eyebrow">Tu misión</span><p>${esc(p.mision)}</p><p class="note">📍 ${esc(p.lugar)}</p></div>
        <div class="rp-chat" aria-live="polite"></div>
        <form class="rp-form"><textarea rows="2" placeholder="Escribí lo que le dirías…" aria-label="Tu mensaje"></textarea><button type="submit" class="btn" data-send>Enviar</button></form>
        <div class="rp-end"><button type="button" class="btn ghost" data-finish>Terminar y ver devolución</button></div>`;
      host.querySelector('[data-menu]').addEventListener('click', menu);
      host.querySelector('[data-finish]').addEventListener('click', finish);
      const form = host.querySelector('.rp-form'),
        ta = form.querySelector('textarea');
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const txt = ta.value;
        ta.value = '';
        send(txt);
      });
      ta.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
          e.preventDefault();
          form.requestSubmit();
        }
      });
      st.shown.forEach((x) => bubble(x.who === 'yo' ? 'Vos' : p.nombre, x.text, x.who === 'yo' ? 'me' : 'them'));
    }

    function bubble(who, text, cls) {
      const chat = host.querySelector('.rp-chat');
      if (!chat) return;
      const d = document.createElement('div');
      d.className = 'rp-b ' + cls;
      d.innerHTML = (who ? `<small>${esc(who)}</small>` : '') + esc(text).replace(/\n/g, '<br>');
      chat.appendChild(d);
      chat.scrollTop = chat.scrollHeight;
    }
    function typing(on) {
      const chat = host.querySelector('.rp-chat');
      if (!chat) return;
      const t = chat.querySelector('.rp-typing');
      if (on && !t) {
        const d = document.createElement('div');
        d.className = 'rp-typing';
        d.innerHTML = '<i></i><i></i><i></i>';
        chat.appendChild(d);
        chat.scrollTop = chat.scrollHeight;
      } else if (!on && t) t.remove();
    }
    function setBusy(b) {
      st.busy = b;
      const btn = host.querySelector('[data-send]');
      if (btn) btn.disabled = b;
    }
    function errorNote(msg) {
      const chat = host.querySelector('.rp-chat');
      if (!chat) return;
      const d = document.createElement('p');
      d.className = 'rp-err';
      d.textContent = '⚠ ' + msg;
      chat.appendChild(d);
      chat.scrollTop = chat.scrollHeight;
    }

    async function opening() {
      setBusy(true);
      typing(true);
      try {
        st.history.push({ role: 'user', content: '[La escena empieza ahora. Decí tu primera frase.]' });
        const reply = await llm(st.history, 900, 0.9, true);
        st.history.push({ role: 'assistant', content: reply });
        st.shown.push({ who: 'ajeno', text: reply });
        typing(false);
        bubble(st.p.nombre, reply, 'them');
      } catch (e) {
        typing(false);
        errorNote(e.message);
      }
      setBusy(false);
    }

    async function send(raw) {
      const text = (raw || '').trim();
      if (!text || st.busy || st.mode !== 'chat') return;
      st.history.push({ role: 'user', content: text });
      st.shown.push({ who: 'yo', text });
      bubble('Vos', text, 'me');
      setBusy(true);
      typing(true);
      try {
        const reply = await llm(st.history, 900, 0.9, true);
        st.history.push({ role: 'assistant', content: reply });
        st.shown.push({ who: 'ajeno', text: reply });
        typing(false);
        bubble(st.p.nombre, reply, 'them');
      } catch (e) {
        typing(false);
        errorNote(e.message + ' Tu mensaje quedó en el cuadro para reenviarlo.');
        st.history.pop();
        st.shown.pop();
        const mine = host.querySelectorAll('.rp-b.me');
        if (mine.length) mine[mine.length - 1].remove();
        const ta = host.querySelector('.rp-form textarea');
        if (ta) ta.value = text;
      }
      setBusy(false);
    }

    async function finish() {
      if (st.busy) return;
      const mine = st.shown.filter((x) => x.who === 'yo').length;
      if (mine < 2) {
        errorNote('Hablá un poco más antes de terminar (al menos dos mensajes tuyos).');
        return;
      }
      st.mode = 'eval';
      host.querySelector('.rp-form').hidden = true;
      host.querySelector('.rp-end').hidden = true;
      setBusy(true);
      typing(true);
      const transcript = st.shown.map((x) => (x.who === 'yo' ? 'Alumno: ' : st.p.nombre + ': ') + x.text).join('\n');
      const user = `Objetivo del alumno: ${st.p.mision}
Criterio de logro: ${st.p.exito}
Conversación (Alumno = quien practica; ${st.p.nombre} = personaje):
"""${transcript}"""
Evaluá estos criterios de 0 a 10: ${CRITERIOS.map((c) => '"' + c + '"').join(', ')}. Dá una nota por criterio con un comentario que cite algo concreto que dijo el alumno.
JSON: {"puntaje": 0-10 (promedio ponderado), "logro": true|false, "criterios":[{"nombre":"...","nota":0-10,"comentario":"..."}], "fortalezas":["..."], "mejoras":["..."], "frase_clave":"la frase más efectiva del alumno, citada, y por qué funcionó", "alternativa":"cómo lo podría haber dicho, en 2 o 3 oraciones"}`;
      try {
        const txt = await llm([{ role: 'system', content: JUDGE_SYS }, { role: 'user', content: user }], 1500, 0.3);
        const ev = parseJSON(txt);
        typing(false);
        saveResult(st.p, ev, st.animo, st.imprevisto);
        showResult(ev);
      } catch (e) {
        typing(false);
        errorNote(e.message);
        st.mode = 'chat';
        host.querySelector('.rp-form').hidden = false;
        host.querySelector('.rp-end').hidden = false;
      }
      setBusy(false);
    }

    function showResult(ev) {
      const p = st.p;
      const num = (v) => (isFinite(+v) ? UTN.fmt(+v, 1) : '–');
      const crit = (ev.criterios || [])
        .map((c) => `<tr><td><b>${esc(c.nombre)}</b></td><td class="num">${num(c.nota)}</td><td>${esc(c.comentario || '')}</td></tr>`)
        .join('');
      const list = (arr) => (arr && arr.length ? '<ul>' + arr.map((x) => '<li>' + esc(x) + '</li>').join('') + '</ul>' : '<p class="note">–</p>');
      host.innerHTML = `<nav class="crumbs"><button type="button" class="link" data-menu>← Otras escenas</button></nav>
        <header class="shead"><p class="eyebrow">Devolución · ${esc(p.nombre)}</p>
        <h1>${num(ev.puntaje)} <small>/ 10</small> <span class="pill ${ev.logro ? 'ok' : 'bad'}">${ev.logro ? '🎯 Misión lograda' : 'Misión no lograda'}</span></h1>
        <p class="note">Ánimo de ${esc(p.nombre)}: ${esc(st.animo)}${st.imprevisto ? ' · Imprevisto: ' + esc(st.imprevisto) : ''}</p></header>
        <div class="rp-res">
          <section><h3>Rúbrica</h3><table class="rp-tab"><tr><th>Criterio</th><th>Nota</th><th>Comentario</th></tr>${crit}</table></section>
          <section><h3>Lo que funcionó</h3>${list(ev.fortalezas)}</section>
          <section><h3>Para mejorar</h3>${list(ev.mejoras)}</section>
          <section><h3>Frase clave</h3><p>${esc(ev.frase_clave || '–')}</p></section>
          <section><h3>Cómo lo podrías haber dicho</h3><p>${esc(ev.alternativa || '–')}</p></section>
          <p class="note">Sumaste ${Math.max(0, Math.round(ev.puntaje))} puntos de experiencia.</p>
        </div>
        <div class="rp-end"><button type="button" class="btn" data-menu>Otra escena</button> <button type="button" class="btn ghost" data-retry>Seguir esta charla</button></div>`;
      host.querySelectorAll('[data-menu]').forEach((b) => b.addEventListener('click', menu));
      host.querySelector('[data-retry]').addEventListener('click', () => {
        st.mode = 'chat';
        renderChat();
      });
    }

    menu();
  };
})();
