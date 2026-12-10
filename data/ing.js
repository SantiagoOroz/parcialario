/* Inglés: de lo básico a leer documentación técnica. Es una HABILIDAD: para dominarla hay que usarla (hablar, escribir, leer de verdad).
   Árbol: presente → (pasado) y (preguntas y negación) → futuro y modales → preposiciones y phrasal verbs → falsos amigos → inglés técnico */
UTN.addSubject({
  id: 'ing',
  name: 'Inglés',
  short: 'Inglés',
  color: 'idi',
  blurb: 'Gramática que se usa de verdad, vocabulario, falsos amigos y lectura de documentación técnica. Se aprende usándolo: registrá práctica real.',
  stages: [
    {
      id: 'ing-1', title: 'Presente simple y continuo', level: 1, req: [],
      lesson: `
<p>El inglés tiene dos presentes y se usan para cosas distintas:</p>
<table>
<tr><th></th><th>Presente simple</th><th>Presente continuo</th></tr>
<tr><td>Para</td><td>hábitos, rutinas, verdades generales</td><td>lo que pasa <b>ahora</b> o en este período</td></tr>
<tr><td>Forma</td><td><code>I work</code> · <code>she work<b>s</b></code></td><td><code>I <b>am</b> work<b>ing</b></code> · <code>she <b>is</b> working</code></td></tr>
<tr><td>Palabras típicas</td><td>always, usually, every day, never</td><td>now, right now, at the moment, today</td></tr>
<tr><td>Ejemplo</td><td>I study every night.</td><td>I'm studying right now.</td></tr>
</table>
<p><b>La -s de tercera persona</b> (he, she, it): <code>she plays</code>, <code>it works</code>, <code>he goes</code>, <code>she studies</code> (consonante + y → ies). Es el error más común.</p>
<p>Verbos de <b>estado</b> (know, like, want, need, understand, believe) casi nunca van en continuo: <code>I know</code>, no <s>I'm knowing</s>.</p>`,
      exercises: [
        { id: 'ing-1-01', type: 'mc', q: 'Elegí la correcta: "My sister ___ in a bank."',
          options: [
            { t: 'works', ok: true, why: 'Tercera persona (my sister = she) en presente simple lleva -s; trabajar en un banco es algo habitual.' },
            { t: 'work', ok: false, why: 'Falta la -s de tercera persona.' },
            { t: 'is work', ok: false, why: 'Mezcla los dos presentes: sería "is working" o "works".' },
            { t: 'working', ok: false, why: 'Le falta el verbo "to be" (is).' }
          ],
          explain: 'He / she / it + verbo + s en presente simple.' },
        { id: 'ing-1-02', type: 'classify', q: '¿Presente simple o continuo?',
          cats: ['Simple (hábito / verdad)', 'Continuo (ahora)'],
          items: [
            { t: 'Water boils at 100 °C.', c: 0, why: 'Verdad general.' },
            { t: "Shh, the baby is sleeping.", c: 1, why: 'Está pasando ahora.' },
            { t: 'I go to the gym on Mondays.', c: 0, why: 'Rutina.' },
            { t: "I'm reading a great book these days.", c: 1, why: 'Período temporal actual.' },
            { t: 'She never drinks coffee.', c: 0, why: '"Never" indica hábito.' },
            { t: 'Look! It is raining.', c: 1, why: 'En este momento.' }
          ],
          explain: 'Pista: always/usually/never → simple; now/look!/these days → continuo.' },
        { id: 'ing-1-03', type: 'tf', q: 'Marcá si la oración es correcta.',
          statements: [
            { t: '"He studys engineering."', ok: false, why: 'Consonante + y → ies: "studies".' },
            { t: '"I am knowing the answer."', ok: false, why: '"Know" es de estado: "I know the answer".' },
            { t: '"They are playing football now."', ok: true, why: 'Continuo con "now".' },
            { t: '"She goes to work by bus."', ok: true, why: 'Go → goes en tercera persona.' }
          ],
          explain: 'Las dos trampas: la -s de tercera y los verbos de estado.' },
        { id: 'ing-1-04', type: 'steps', q: 'Completá con el verbo en la forma correcta.',
          steps: [
            { q: 'She ___ (watch) TV every evening.', text: true, a: ['watches'], explain: 'Termina en -ch → -es.' },
            { q: 'I ___ (cook) dinner right now. (forma corta: I\'m …)', text: true, a: ["i'm cooking", 'am cooking', "'m cooking", 'cooking'], explain: "I'm cooking." },
            { q: 'My dog ___ (like) bones.', text: true, a: ['likes'], explain: 'Verbo de estado, tercera persona: likes.' },
            { q: 'We ___ (not / need) help. Usá la forma corta.', text: true, a: ["don't need", 'do not need'], explain: "Negación en presente simple: don't + verbo." }
          ],
          explain: 'Repetilo en voz alta: el oído también aprende.' },
        { id: 'ing-1-05', type: 'match', q: 'Uní cada palabra con su traducción.',
          pairs: [
            { l: 'always', r: 'siempre' },
            { l: 'usually', r: 'generalmente' },
            { l: 'sometimes', r: 'a veces' },
            { l: 'rarely', r: 'casi nunca' },
            { l: 'never', r: 'nunca' }
          ],
          explain: 'Van antes del verbo principal: "I usually walk", pero después de "to be": "I am always late".' }
      ]
    },
    {
      id: 'ing-2', title: 'Preguntas y negaciones', level: 1, req: ['ing-1'],
      lesson: `
<p>En inglés, para preguntar y negar se usa un <b>auxiliar</b>. En presente simple es <b>do / does</b>:</p>
<ul>
<li>Pregunta: <code><b>Do</b> you like pizza?</code> · <code><b>Does</b> she work here?</code> (con does, el verbo va <b>sin -s</b>).</li>
<li>Negación: <code>I <b>don't</b> like it.</code> · <code>He <b>doesn't</b> work here.</code></li>
</ul>
<p>Con <b>to be</b> no hace falta auxiliar: se invierte. <code>Are you ready?</code> · <code>She isn't here.</code></p>
<p>Palabras de pregunta (<b>wh-questions</b>) van al principio: <code><b>Where</b> do you live?</code> · <code><b>What</b> are you doing?</code></p>
<table>
<tr><td>What</td><td>qué</td><td>Who</td><td>quién</td></tr>
<tr><td>Where</td><td>dónde</td><td>When</td><td>cuándo</td></tr>
<tr><td>Why</td><td>por qué</td><td>How</td><td>cómo</td></tr>
<tr><td>How much / many</td><td>cuánto / cuántos</td><td>Which</td><td>cuál (entre opciones)</td></tr>
</table>`,
      exercises: [
        { id: 'ing-2-01', type: 'order', lang: 'text', q: 'Ordená las palabras para formar la pregunta: <i>¿Dónde trabaja tu hermano?</i>',
          lines: ['Where', 'does', 'your brother', 'work', '?'],
          distractors: ['works'],
          explain: 'Wh-word + does + sujeto + verbo SIN -s.' },
        { id: 'ing-2-02', type: 'mc', q: '"___ she speak French?"',
          options: [
            { t: 'Does', ok: true, why: 'Tercera persona en presente simple: does.' },
            { t: 'Do', ok: false, why: 'Do es para I/you/we/they.' },
            { t: 'Is', ok: false, why: '"Is she speak" mezcla to be con un verbo en forma base.' },
            { t: 'Speaks', ok: false, why: 'Las preguntas necesitan auxiliar.' }
          ],
          explain: 'Does she speak…? (y el verbo queda sin -s).' },
        { id: 'ing-2-03', type: 'tf', q: '¿Es correcta?',
          statements: [
            { t: '"Does he likes music?"', ok: false, why: 'Con does el verbo va en base: "Does he like music?".' },
            { t: '"She doesn\'t eat meat."', ok: true, why: 'Negación correcta.' },
            { t: '"Are you tired?"', ok: true, why: 'Con to be se invierte, sin do.' },
            { t: '"Why you are late?"', ok: false, why: 'Hay que invertir: "Why are you late?".' }
          ],
          explain: 'La -s pasa al auxiliar: does/doesn\'t ya la "lleva".' },
        { id: 'ing-2-04', type: 'match', q: 'Uní la pregunta con su respuesta.',
          pairs: [
            { l: 'Where do you live?', r: 'In Río Grande.' },
            { l: 'How old are you?', r: 'I\'m 22.' },
            { l: 'What do you do?', r: 'I\'m a programming student.' },
            { l: 'How many languages do you speak?', r: 'Two: Spanish and English.' },
            { l: 'Why are you learning English?', r: 'Because I want to work abroad.' }
          ],
          explain: '"What do you do?" pregunta a qué te dedicás, no qué estás haciendo.' },
        { id: 'ing-2-05', type: 'steps', q: 'Pasá a negativo (forma corta).',
          steps: [
            { q: 'I like horror movies. →', text: true, a: ["i don't like horror movies", "i don't like horror movies."], explain: "I don't like horror movies." },
            { q: 'He plays the guitar. →', text: true, a: ["he doesn't play the guitar", "he doesn't play the guitar."], explain: "He doesn't play (sin -s)." },
            { q: 'They are at home. →', text: true, a: ["they aren't at home", "they aren't at home.", "they're not at home", "they're not at home."], explain: "Con to be: aren't." }
          ],
          explain: 'do/does + not para verbos comunes; to be + not directo.' }
      ]
    },
    {
      id: 'ing-3', title: 'Pasado simple y verbos irregulares', level: 1, req: ['ing-1'],
      lesson: `
<p>El <b>pasado simple</b> cuenta acciones terminadas: <code>Yesterday I <b>worked</b> late.</code></p>
<ul>
<li><b>Regulares</b>: + <b>-ed</b> (work → worked, play → played, study → studi<b>ed</b>, stop → stop<b>ped</b>).</li>
<li><b>Irregulares</b>: se aprenden de memoria. Los más usados:</li>
</ul>
<table>
<tr><th>base</th><th>pasado</th><th>base</th><th>pasado</th></tr>
<tr><td>go</td><td>went</td><td>have</td><td>had</td></tr>
<tr><td>do</td><td>did</td><td>make</td><td>made</td></tr>
<tr><td>see</td><td>saw</td><td>get</td><td>got</td></tr>
<tr><td>take</td><td>took</td><td>come</td><td>came</td></tr>
<tr><td>buy</td><td>bought</td><td>think</td><td>thought</td></tr>
<tr><td>write</td><td>wrote</td><td>read</td><td>read (se pronuncia "red")</td></tr>
</table>
<p>Preguntas y negaciones usan <b>did</b> y el verbo vuelve a la base: <code><b>Did</b> you <b>go</b>?</code> · <code>I <b>didn't</b> see it.</code> (no <s>didn't saw</s>).</p>
<p>To be en pasado: <b>was</b> (I/he/she/it) y <b>were</b> (you/we/they).</p>`,
      exercises: [
        { id: 'ing-3-01', type: 'match', q: 'Uní cada verbo con su pasado.',
          pairs: [
            { l: 'go', r: 'went' },
            { l: 'buy', r: 'bought' },
            { l: 'see', r: 'saw' },
            { l: 'take', r: 'took' },
            { l: 'write', r: 'wrote' },
            { l: 'think', r: 'thought' }
          ],
          explain: 'Estos irregulares aparecen en casi cualquier conversación: vale la pena tenerlos automáticos.' },
        { id: 'ing-3-02', type: 'mc', q: '"I ___ him at the party, but he ___ me."',
          options: [
            { t: "saw · didn't see", ok: true, why: 'Pasado afirmativo "saw"; negativo con didn\'t + base "see".' },
            { t: "saw · didn't saw", ok: false, why: 'Después de didn\'t, el verbo va en base.' },
            { t: "seen · didn't see", ok: false, why: '"Seen" es participio (I have seen), no pasado simple.' },
            { t: "see · don't saw", ok: false, why: 'Tiempos mezclados.' }
          ],
          explain: 'El auxiliar did ya marca el pasado: el verbo no se marca dos veces.' },
        { id: 'ing-3-03', type: 'steps', q: 'Escribí el pasado simple.',
          steps: [
            { q: 'study →', text: true, a: ['studied'], explain: 'Consonante + y → ied.' },
            { q: 'stop →', text: true, a: ['stopped'], explain: 'Consonante-vocal-consonante corta: se duplica.' },
            { q: 'have →', text: true, a: ['had'], explain: 'Irregular.' },
            { q: 'make →', text: true, a: ['made'], explain: 'Irregular.' },
            { q: 'get →', text: true, a: ['got'], explain: 'Irregular.' }
          ],
          explain: 'Hacé tarjetas de irregulares y repasalas espaciado.' },
        { id: 'ing-3-04', type: 'tf', q: '¿Es correcta?',
          statements: [
            { t: '"Did you went to class?"', ok: false, why: '"Did you go…?"' },
            { t: '"We were very tired yesterday."', ok: true, why: 'We → were.' },
            { t: '"She was born in 2003."', ok: true, why: 'Nacer = "to be born", en pasado "was born".' },
            { t: '"I buyed a new phone."', ok: false, why: 'Buy es irregular: bought.' }
          ],
          explain: 'Ojo con regularizar irregulares (buyed, goed): es natural, pero hay que corregirlo.' },
        { id: 'ing-3-05', type: 'classify', q: '¿Regular o irregular?',
          cats: ['Regular (-ed)', 'Irregular'],
          items: [
            { t: 'watch', c: 0, why: 'watched' },
            { t: 'come', c: 1, why: 'came' },
            { t: 'need', c: 0, why: 'needed' },
            { t: 'know', c: 1, why: 'knew' },
            { t: 'want', c: 0, why: 'wanted' },
            { t: 'find', c: 1, why: 'found' }
          ],
          explain: 'Hay unos 150 irregulares comunes; con los 50 más usados cubrís casi todo.' }
      ]
    },
    {
      id: 'ing-4', title: 'Futuro y verbos modales', level: 2, req: ['ing-2', 'ing-3'],
      lesson: `
<p><b>Futuro</b>, tres formas frecuentes:</p>
<ul>
<li><b>will</b> + verbo: decisiones del momento, predicciones, promesas. <code>I'll call you later.</code></li>
<li><b>be going to</b> + verbo: planes ya decididos o algo que se ve venir. <code>I'm going to study tonight.</code> · <code>Look at those clouds: it's going to rain.</code></li>
<li><b>Presente continuo</b>: citas ya arregladas. <code>I'm meeting Ana at 6.</code></li>
</ul>
<p><b>Modales</b>: van seguidos del verbo <b>en base, sin "to"</b> y no llevan -s.</p>
<table>
<tr><th>Modal</th><th>Uso</th><th>Ejemplo</th></tr>
<tr><td>can</td><td>poder / saber hacer</td><td>I can swim.</td></tr>
<tr><td>could</td><td>podía / pedido amable</td><td>Could you help me?</td></tr>
<tr><td>should</td><td>consejo (debería)</td><td>You should sleep more.</td></tr>
<tr><td>must</td><td>obligación fuerte / deducción</td><td>You must wear a helmet.</td></tr>
<tr><td>have to</td><td>obligación externa</td><td>I have to work on Saturday.</td></tr>
<tr><td>might / may</td><td>posibilidad</td><td>It might rain.</td></tr>
</table>
<p>Ojo: <b>mustn't</b> = está prohibido; <b>don't have to</b> = no es necesario.</p>`,
      exercises: [
        { id: 'ing-4-01', type: 'mc', q: 'El teléfono suena. Decís: "___ get it!"',
          options: [
            { t: "I'll", ok: true, why: 'Decisión tomada en el momento: will.' },
            { t: "I'm going to", ok: false, why: 'Going to es para planes previos; acá decidiste recién.' },
            { t: 'I get', ok: false, why: 'El presente simple no expresa esa decisión.' },
            { t: 'I must to', ok: false, why: 'Los modales no llevan "to".' }
          ],
          explain: 'Will: lo decido ahora. Going to: ya lo tenía planeado.' },
        { id: 'ing-4-02', type: 'match', q: 'Uní cada oración con su significado.',
          pairs: [
            { l: "You mustn't smoke here.", r: 'Está prohibido fumar acá.' },
            { l: "You don't have to come.", r: 'No es necesario que vengas.' },
            { l: 'You should rest.', r: 'Te aconsejo descansar.' },
            { l: 'It might snow tonight.', r: 'Quizás nieve esta noche.' },
            { l: 'Could you open the window?', r: '¿Podrías abrir la ventana?' }
          ],
          explain: 'La diferencia mustn\'t / don\'t have to confunde a casi todos los hispanohablantes.' },
        { id: 'ing-4-03', type: 'tf', q: '¿Es correcta?',
          statements: [
            { t: '"She cans drive."', ok: false, why: 'Los modales no llevan -s: "She can drive".' },
            { t: '"You should to study."', ok: false, why: 'Sin "to": "You should study".' },
            { t: '"I\'m going to visit my grandma next week."', ok: true, why: 'Plan decidido.' },
            { t: '"Will you help me?"', ok: true, why: 'Pedido con will.' }
          ],
          explain: 'Modal + verbo base, siempre.' },
        { id: 'ing-4-04', type: 'classify', q: '¿Will o going to?',
          cats: ['will', 'going to'],
          items: [
            { t: 'Ya compré los pasajes: ___ travel to Ushuaia in July.', c: 1, why: 'Plan decidido.' },
            { t: 'I think AI ___ change many jobs.', c: 0, why: 'Predicción/opinión.' },
            { t: 'Watch out! You ___ fall!', c: 1, why: 'Se ve venir.' },
            { t: "I promise I ___ tell anyone.", c: 0, why: "Promesa: I won't tell anyone." }
          ],
          explain: 'Las dos se entienden; elegir bien suena más natural.' },
        { id: 'ing-4-05', type: 'steps', q: 'Traducí usando un modal.',
          steps: [
            { q: 'Deberías dormir más. →', text: true, a: ['you should sleep more', 'you should sleep more.'], explain: 'should.' },
            { q: 'Sé nadar. →', text: true, a: ['i can swim', 'i can swim.'], explain: 'can = saber hacer.' },
            { q: 'Tengo que trabajar el sábado. →', text: true, a: ['i have to work on saturday', 'i have to work on saturday.', 'i have to work saturday'], explain: 'have to + on Saturday.' }
          ],
          explain: 'Decilas en voz alta un par de veces.' }
      ]
    },
    {
      id: 'ing-5', title: 'Falsos amigos, preposiciones y phrasal verbs', level: 2, req: ['ing-1'],
      lesson: `
<p><b>Falsos amigos</b>: palabras que se parecen al español pero significan otra cosa.</p>
<table>
<tr><th>Inglés</th><th>Significa</th><th>No significa</th></tr>
<tr><td>actually</td><td>en realidad</td><td>actualmente (= currently)</td></tr>
<tr><td>embarrassed</td><td>avergonzado</td><td>embarazada (= pregnant)</td></tr>
<tr><td>library</td><td>biblioteca</td><td>librería (= bookstore)</td></tr>
<tr><td>realize</td><td>darse cuenta</td><td>realizar (= carry out)</td></tr>
<tr><td>assist</td><td>ayudar</td><td>asistir a (= attend)</td></tr>
<tr><td>sensible</td><td>sensato</td><td>sensible (= sensitive)</td></tr>
<tr><td>career</td><td>carrera profesional</td><td>carrera universitaria (= degree)</td></tr>
</table>
<p><b>Preposiciones de tiempo</b>: <b>at</b> + hora (at 7), <b>on</b> + día (on Monday, on May 5th), <b>in</b> + mes/año/parte del día (in July, in 2026, in the morning).</p>
<p><b>Phrasal verbs</b>: verbo + partícula, con significado nuevo. <code>look for</code> (buscar), <code>find out</code> (averiguar), <code>give up</code> (rendirse), <code>turn on/off</code> (prender/apagar), <code>set up</code> (configurar), <code>figure out</code> (resolver, entender).</p>`,
      exercises: [
        { id: 'ing-5-01', type: 'match', q: 'Uní cada falso amigo con su significado real.',
          pairs: [
            { l: 'actually', r: 'en realidad' },
            { l: 'embarrassed', r: 'avergonzado' },
            { l: 'library', r: 'biblioteca' },
            { l: 'realize', r: 'darse cuenta' },
            { l: 'sensible', r: 'sensato' },
            { l: 'attend', r: 'asistir (a clase)' }
          ],
          explain: '"I\'m embarrassed" es un clásico de malentendidos.' },
        { id: 'ing-5-02', type: 'classify', q: '¿At, on o in?',
          cats: ['at', 'on', 'in'],
          items: [
            { t: '___ 9 o\'clock', c: 0, why: 'Hora exacta.' },
            { t: '___ Friday', c: 1, why: 'Día.' },
            { t: '___ December', c: 2, why: 'Mes.' },
            { t: '___ the evening', c: 2, why: 'Parte del día.' },
            { t: '___ my birthday', c: 1, why: 'Día específico.' },
            { t: '___ night', c: 0, why: 'Excepción: at night.' }
          ],
          explain: 'De lo más chico a lo más grande: at (hora) → on (día) → in (mes, año).' },
        { id: 'ing-5-03', type: 'match', q: 'Uní cada phrasal verb con su significado.',
          pairs: [
            { l: 'look for', r: 'buscar' },
            { l: 'find out', r: 'averiguar' },
            { l: 'give up', r: 'rendirse, dejar' },
            { l: 'set up', r: 'configurar, armar' },
            { l: 'figure out', r: 'descifrar, entender' }
          ],
          explain: 'En documentación técnica aparecen mucho: "set up the environment", "figure out the bug".' },
        { id: 'ing-5-04', type: 'mc', q: '"Actually, I don\'t work there anymore." significa…',
          options: [
            { t: 'En realidad, ya no trabajo ahí.', ok: true, why: 'Actually = en realidad.' },
            { t: 'Actualmente no trabajo ahí más.', ok: false, why: 'Actually no es "actualmente".' },
            { t: 'Actualmente trabajo ahí.', ok: false, why: '"Don\'t… anymore" = ya no.' },
            { t: 'Nunca trabajé ahí.', ok: false, why: 'Anymore implica que antes sí.' }
          ],
          explain: 'Actualmente se dice currently o nowadays.' },
        { id: 'ing-5-05', type: 'tf', q: '¿Es correcta?',
          statements: [
            { t: '"I\'ll see you on Monday."', ok: true, why: 'On + día.' },
            { t: '"The meeting is in 3 pm."', ok: false, why: 'At 3 pm.' },
            { t: '"I gave up smoking last year."', ok: true, why: 'Give up = dejar.' },
            { t: '"I realized the project yesterday" (quiero decir: lo hice).', ok: false, why: 'Realize = darse cuenta. Sería "I carried out / did the project".' }
          ],
          explain: 'Estos errores no impiden entender, pero cambian el significado.' }
      ]
    },
    {
      id: 'ing-6', title: 'Inglés técnico: leer documentación y errores', level: 3, req: ['ing-4', 'ing-5'],
      lesson: `
<p>Casi toda la documentación de programación, los mensajes de error y las preguntas en foros están en inglés. Leerlos rápido es una ventaja enorme.</p>
<p>Vocabulario que aparece todo el tiempo:</p>
<table>
<tr><td>deprecated</td><td>obsoleto (todavía funciona pero se va a quitar)</td></tr>
<tr><td>default</td><td>valor por defecto</td></tr>
<tr><td>required / optional</td><td>obligatorio / opcional</td></tr>
<tr><td>returns</td><td>devuelve</td></tr>
<tr><td>throws</td><td>lanza (una excepción)</td></tr>
<tr><td>null pointer</td><td>referencia nula</td></tr>
<tr><td>out of bounds</td><td>fuera de rango</td></tr>
<tr><td>expected … but found …</td><td>se esperaba … pero se encontró …</td></tr>
<tr><td>cannot find symbol</td><td>no encuentra ese nombre (variable, método)</td></tr>
<tr><td>timeout</td><td>se agotó el tiempo de espera</td></tr>
</table>
<p>Estrategia de lectura: no traduzcas palabra por palabra. Buscá <b>qué hace</b>, <b>qué recibe</b> (parameters), <b>qué devuelve</b> (returns) y <b>qué puede fallar</b> (throws). Los ejemplos de código dicen más que el texto.</p>`,
      exercises: [
        { id: 'ing-6-01', type: 'match', q: 'Uní cada término con su significado.',
          pairs: [
            { l: 'deprecated', r: 'obsoleto, se va a quitar' },
            { l: 'default', r: 'valor por defecto' },
            { l: 'throws', r: 'lanza una excepción' },
            { l: 'out of bounds', r: 'fuera de rango' },
            { l: 'timeout', r: 'se agotó el tiempo de espera' }
          ],
          explain: 'Con estas diez palabras entendés la mitad de los mensajes de error.' },
        { id: 'ing-6-02', type: 'mc', q: 'Documentación: <i>"<code>substring(int beginIndex)</code> — Returns a string that is a substring of this string. Throws <code>IndexOutOfBoundsException</code> if beginIndex is negative or larger than the length of this String object."</i> ¿Qué pasa con <code>"hola".substring(10)</code>?',
          options: [
            { t: 'Lanza IndexOutOfBoundsException porque 10 es mayor que el largo (4).', ok: true, why: '"Larger than the length" = mayor que el largo.' },
            { t: 'Devuelve una cadena vacía.', ok: false, why: 'Eso pasaría con substring(4), no con 10.' },
            { t: 'Devuelve "hola".', ok: false, why: 'Eso sería substring(0).' },
            { t: 'Devuelve null.', ok: false, why: 'La documentación dice que lanza una excepción.' }
          ],
          explain: 'Leé siempre la parte de "Throws": te dice qué puede fallar.' },
        { id: 'ing-6-03', type: 'mc', q: 'El compilador dice: <code>error: cannot find symbol — symbol: variable totl</code>. ¿Qué significa?',
          options: [
            { t: 'Usaste una variable "totl" que no existe (probablemente un error de tipeo de "total").', ok: true, why: 'Cannot find symbol = no encuentra ese nombre.' },
            { t: 'La variable total vale null.', ok: false, why: 'Eso sería un NullPointerException al ejecutar.' },
            { t: 'Falta un punto y coma.', ok: false, why: 'Eso sería "\';\' expected".' },
            { t: 'El archivo no existe.', ok: false, why: 'Habla de un símbolo (nombre), no de un archivo.' }
          ],
          explain: 'Los mensajes de error en inglés son cortos y precisos: leelos enteros antes de buscar en Google.' },
        { id: 'ing-6-04', type: 'tf', q: 'Leé: <i>"This parameter is optional. If omitted, it defaults to 10. Note: this method is deprecated since version 3.0; use <code>fetchAll()</code> instead."</i>',
          statements: [
            { t: 'Hay que pasar el parámetro sí o sí.', ok: false, why: '"Optional": se puede omitir.' },
            { t: 'Si no lo pasás, vale 10.', ok: true, why: '"Defaults to 10".' },
            { t: 'Conviene usar fetchAll() en código nuevo.', ok: true, why: '"Deprecated… use fetchAll() instead".' },
            { t: 'El método dejó de funcionar en la versión 3.0.', ok: false, why: 'Deprecated = desaconsejado, todavía funciona.' }
          ],
          explain: 'Optional, defaults, deprecated, instead: cuatro palabras que cambian cómo usás una función.' },
        { id: 'ing-6-05', type: 'order', lang: 'text', q: 'Ordená las palabras para escribir una pregunta en un foro: <i>¿Cómo puedo arreglar este error?</i>',
          lines: ['How', 'can', 'I', 'fix', 'this error', '?'],
          distractors: ['to'],
          explain: 'Wh-word + modal + sujeto + verbo base. Sin "to" después de can.' },
        { id: 'ing-6-06', type: 'essay', q: 'Escribí en inglés (4–6 oraciones) un mensaje para un foro pidiendo ayuda con un error: qué intentás hacer, qué error aparece, qué probaste y qué esperabas que pasara.',
          rubric: ['Explica el objetivo', 'Incluye el mensaje de error', 'Dice qué probó', 'Gramática entendible (presente/pasado bien usados)'],
          model: "Hi! I'm trying to read a CSV file in Java, but I get this error: java.io.FileNotFoundException: data.csv (No such file or directory). I checked that the file exists and I tried using the full path, but it still fails. I expected the program to print the first line of the file. What am I doing wrong? Thanks in advance!",
          explain: 'Un buen pedido de ayuda: objetivo, error exacto, qué probaste, qué esperabas. Sirve en cualquier idioma.' }
      ]
    }
  ]
});
