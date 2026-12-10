/* Nudos · Tema puntual — nudos prácticos (marineros y cotidianos) y una introducción a la teoría matemática de nudos.
   Nota de seguridad: este módulo NO enseña escalada, trabajo en altura ni rescate. Para eso hacen falta cursos certificados
   con instructor (clubes de montaña, escuelas de guías, bomberos, Cruz Roja, etc.).
   Marcado [a verificar]: datos orientativos que varían según la fuente, el material y el fabricante. */
(function () {
  const CTX = 'Tema puntual de nudos (uso práctico y teoría matemática básica). Evaluá precisión, que explique para qué sirve y cuándo NO usar cada nudo, y que no presente información de escalada o rescate como sustituto de un curso';
  const E = (id, q, rubric, model, hints) => ({ id: 'nudos-' + id, type: 'essay', real: false, ctx: CTX, q, rubric, model, hints: hints || [] });

  const SEG = `<p class="warn" style="border-left:4px solid var(--c);padding:6px 10px;background:var(--c-soft)"><b>⚠ Seguridad.</b> Este módulo sirve para uso cotidiano, náutico recreativo y cultura general. <b>No</b> reemplaza un curso de escalada, trabajo en altura, espeleología o rescate: ahí un nudo mal hecho o mal elegido puede matar. Para eso, aprendé con instructores certificados y práctica supervisada.</p>`;

  UTN.addSubject({
    id: 'nudos',
    name: 'Nudos · Tema puntual',
    short: 'Nudos',
    color: 'tec',
    blurb: 'Para qué sirve cada nudo, cómo se hace, cuándo no usarlo, cómo se deshace y se asegura; y qué es un nudo para un matemático.',
    stages: [

      /* ───────────── 1. Vocabulario, cuerdas y seguridad básica ───────────── */
      {
        id: 'nudos-1',
        title: 'Vocabulario, cuerdas y seguridad básica',
        level: 1,
        req: [],
        lesson: `
<p>Antes de hacer nudos conviene hablar el mismo idioma. En náutica la cuerda se llama <b>cabo</b>; en montaña, <b>cuerda</b>.</p>
<table>
<tr><th>Palabra</th><th>Qué es</th></tr>
<tr><td><b>Chicote</b></td><td>El extremo libre con el que trabajás (el que "mueve" el nudo).</td></tr>
<tr><td><b>Firme</b></td><td>La parte larga que no trabaja, la que va hacia la carga o hacia el resto del cabo.</td></tr>
<tr><td><b>Seno</b></td><td>Una curva o doblez de la cuerda en el medio, sin cruzarse (un "bucle abierto", en U).</td></tr>
<tr><td><b>Gaza</b></td><td>Un ojo o lazo cerrado hecho en el extremo de un cabo (con un nudo o con una costura).</td></tr>
<tr><td><b>Vuelta</b></td><td>Rodear un objeto (poste, aro, otra cuerda) con el cabo.</td></tr>
<tr><td><b>Cote (medio cote)</b></td><td>Vuelta del chicote alrededor del firme, pasando por dentro del seno que se forma.</td></tr>
</table>
<p><b>Familias de nudos</b> según su función:</p>
<ul>
<li><b>Nudos de tope</b>: engordan el extremo para que no se escape por un agujero o polea (simple, ocho).</li>
<li><b>Gazas</b>: hacen un lazo en el extremo (as de guía, ocho doble).</li>
<li><b>Vueltas o amarres</b>: atan el cabo a un objeto (ballestrinque, vuelta redonda y dos medios cotes).</li>
<li><b>Uniones (empalmes)</b>: juntan dos cuerdas (vuelta de escota, pescador doble).</li>
<li><b>Ligaduras</b>: aprietan algo envuelto (nudo plano para un paquete o una venda).</li>
</ul>
<p><b>Cuerdas</b>: las naturales (cáñamo, sisal, algodón) se pudren con la humedad; las sintéticas duran más. El <b>nailon (poliamida)</b> estira y absorbe golpes; el <b>poliéster</b> estira poco y aguanta bien el sol; el <b>polipropileno</b> flota y es barato pero se degrada con el sol. En montaña se distinguen las cuerdas <b>dinámicas</b> (estiran para frenar caídas) de las <b>estáticas o semiestáticas</b> (estiran poco).</p>
<p><b>Seguridad básica</b>: todo nudo <b>debilita</b> la cuerda (la curva cerrada concentra el esfuerzo); nunca uses una cuerda cerca de su carga de rotura; revisala (cortes, partes duras o derretidas, desgaste); evitá bordes filosos; no te pares en el seno de un cabo que se puede tensar ni en la línea de un cabo muy tenso (si se corta, latiguea); usá guantes si el cabo puede correr entre las manos (quemaduras por fricción).</p>
${SEG}`,
        exercises: [
          { id: 'nudos-1-01', type: 'match',
            q: 'Uní cada término con su significado.',
            pairs: [
              { l: 'Chicote', r: 'Extremo libre con el que se trabaja' },
              { l: 'Firme', r: 'Parte del cabo que va hacia la carga y no se mueve' },
              { l: 'Seno', r: 'Doblez en U en medio del cabo' },
              { l: 'Gaza', r: 'Ojo o lazo cerrado en el extremo' },
              { l: 'Cote', r: 'Vuelta del chicote alrededor del firme, por dentro del seno' }
            ],
            explain: '<p>El <b>chicote</b> es lo que movés; el <b>firme</b> es lo que queda quieto o va hacia la carga. Un <b>seno</b> es una U sin cruce; una <b>gaza</b> es un ojo terminado en el extremo. El <b>cote</b> (o medio cote) es la vuelta básica que aparece en muchos amarres.</p>' },

          { id: 'nudos-1-02', type: 'classify',
            q: 'Clasificá cada nudo según su función principal.',
            cats: ['Tope', 'Gaza (lazo en el extremo)', 'Amarre a un objeto', 'Unión de dos cuerdas'],
            items: [
              { t: 'Nudo de ocho (simple)', c: 0, why: 'Engorda el extremo para que no se escape por un agujero o polea.' },
              { t: 'Nudo simple (medio nudo)', c: 0, why: 'Es el tope más básico, aunque se traba mucho y debilita más que el ocho.' },
              { t: 'As de guía', c: 1, why: 'Hace un lazo fijo en el extremo que no se cierra con la carga.' },
              { t: 'Ocho doble (gaza en ocho)', c: 1, why: 'Es una gaza muy segura, típica de escalada (se aprende en curso).' },
              { t: 'Ballestrinque', c: 2, why: 'Ata un cabo a un poste o barra; se ajusta rápido.' },
              { t: 'Vuelta redonda y dos medios cotes', c: 2, why: 'Amarre a un aro o poste que aguanta carga y se puede soltar bajo tensión.' },
              { t: 'Vuelta de escota', c: 3, why: 'Une dos cabos, incluso de distinto grosor.' },
              { t: 'Pescador doble', c: 3, why: 'Une dos cuerdas (por ejemplo, para cerrar un anillo de cordino); queda muy trabado.' }
            ],
            explain: '<p>Pensar primero <b>qué tiene que hacer el nudo</b> (frenar, hacer un ojo, atar a algo, unir) es la mitad de elegir bien. El nudo plano, que parece "de unión", en realidad es una <b>ligadura</b>: lo vemos más adelante.</p>' },

          { id: 'nudos-1-03', type: 'mc',
            q: '¿Por qué casi cualquier nudo hace que la cuerda aguante <b>menos</b> que sin nudo?',
            options: [
              { t: 'Porque la curva cerrada del nudo concentra el esfuerzo en las fibras de afuera y las aprieta entre sí', ok: true, why: 'Exacto: en una curva cerrada las fibras no trabajan parejo; por eso el nudo suele ser el punto por donde se corta.' },
              { t: 'Porque el nudo calienta la cuerda al hacerlo', ok: false, why: 'Hacer un nudo no la calienta de forma relevante. La fricción importa cuando la cuerda corre bajo carga, no al atar.' },
              { t: 'No es cierto: un nudo bien hecho la hace más fuerte', ok: false, why: 'Ningún nudo aumenta la resistencia de la cuerda; los mejores solo pierden menos.' },
              { t: 'Porque el nudo acorta la cuerda', ok: false, why: 'Acortarla no cambia cuánto aguanta cada sección.' }
            ],
            explain: '<p>Los porcentajes que circulan (por ejemplo, que el ocho conserva más resistencia que el nudo simple) son <b>orientativos</b> y cambian según el material, el diámetro y el ensayo <i>[a verificar con la ficha del fabricante]</i>. La idea firme es: <b>todo nudo debilita</b>, y por eso se trabaja con un margen grande respecto de la carga de rotura.</p>' },

          { id: 'nudos-1-04', type: 'tf',
            q: 'Marcá V o F sobre cuerdas.',
            statements: [
              { t: 'Una cuerda dinámica estira a propósito para frenar una caída de forma más suave.', ok: true, why: 'Es su función en escalada: absorber energía estirando.' },
              { t: 'El polipropileno es ideal para dejar al sol durante años porque no se degrada.', ok: false, why: 'Al revés: es de los que más sufren con la radiación UV. Flota y es barato, pero dura poco al sol.' },
              { t: 'Las cuerdas de fibras naturales se pueden pudrir si se guardan húmedas.', ok: true, why: 'Cáñamo, sisal o algodón son orgánicos: con humedad aparecen hongos y pierden resistencia.' },
              { t: 'Si una cuerda tiene una parte derretida o dura, sigue siendo igual de segura.', ok: false, why: 'Una zona fundida o vidriosa indica daño por calor o fricción: esa cuerda no se usa para cargas importantes.' },
              { t: 'Una cuerda estática es mejor que una dinámica para frenar la caída de un escalador.', ok: false, why: 'Al estirar poco, transmite un golpe mucho más fuerte. Para escalar de punta se usa cuerda dinámica (y se aprende en curso).' }
            ],
            explain: '<p>Elegir el material importa tanto como el nudo. Para tareas de la vida diaria alcanza con saber que el sol, la humedad, el calor y los bordes filosos <b>debilitan</b> la cuerda.</p>' },

          { id: 'nudos-1-05', type: 'mc',
            q: 'Estás tensando una soga para una carpa con mucha fuerza. ¿Dónde <b>no</b> conviene pararse?',
            options: [
              { t: 'En la línea de la soga tensa y dentro de un seno que se pueda cerrar', ok: true, why: 'Si la soga se corta o se suelta, latiguea en su propia línea; y un seno que se cierra te puede atrapar un pie o una mano.' },
              { t: 'A un costado, fuera de la línea de tiro', ok: false, why: 'Es justamente el lugar recomendado.' },
              { t: 'Da igual, una soga no puede lastimar', ok: false, why: 'Una soga muy tensa que se corta guarda energía y puede golpear fuerte, sobre todo si es elástica (nailon).' }
            ],
            explain: '<p>Regla práctica: <b>nunca en la línea de tiro</b> de algo muy tenso, ni pisando un seno. Es la misma lógica de seguridad que se usa en barcos y obras.</p>' },

          { id: 'nudos-1-06', type: 'fill', lang: 'plain',
            q: 'Completá con el término correcto.',
            code: 'Para que el cabo no se escape por el agujero de una polea hago un nudo de [[0]].\nEl extremo libre con el que trabajo se llama [[1]].\nUn ojo o lazo terminado en el extremo de un cabo es una [[2]].',
            blanks: [
              { a: ['tope'], ci: true, hint: 'frena el extremo' },
              { a: ['chicote'], ci: true, hint: 'empieza con ch' },
              { a: ['gaza'], ci: true, hint: '4 letras' }
            ],
            explain: '<p><b>Tope</b>, <b>chicote</b> y <b>gaza</b> son tres palabras que vas a leer en cualquier manual de nudos en castellano.</p>' },

          { id: 'nudos-1-07', type: 'mc',
            q: 'Un cabo corre rápido entre tus manos mientras baja una carga. ¿Cuál es el riesgo principal y qué hacés?',
            options: [
              { t: 'Quemadura por fricción: usar guantes, no enrollar el cabo en la mano y frenar con una vuelta en un poste o cornamusa', ok: true, why: 'Pasarlo por un objeto (vuelta) toma la fricción por vos; enrollarlo en la mano puede arrastrarte o lastimarte.' },
              { t: 'Ninguno, basta con apretar fuerte', ok: false, why: 'Apretar fuerte un cabo que corre es la forma clásica de quemarse las palmas.' },
              { t: 'Enrollárselo en la muñeca para tener más agarre', ok: false, why: 'Nunca: si la carga tira, te arrastra con ella o te lesiona la mano.' }
            ],
            explain: '<p>La fricción contra un objeto (una vuelta alrededor de un poste) multiplica tu capacidad de frenar. Tu cuerpo nunca debería ser el "freno" ni el "amarre" de una carga.</p>' },

          { id: 'nudos-1-08', type: 'tf',
            q: 'Marcá V o F sobre seguridad y alcance de este módulo.',
            statements: [
              { t: 'Con este módulo ya puedo armar un anclaje para escalar.', ok: false, why: 'No. Anclajes, encordamiento y rescate se aprenden en cursos certificados, con instructor y práctica supervisada.' },
              { t: 'Revisar la cuerda antes de usarla es parte de usar nudos con seguridad.', ok: true, why: 'Un nudo perfecto en una cuerda dañada sigue siendo un riesgo.' },
              { t: 'Si un nudo "se ve parecido" al correcto, funciona igual.', ok: false, why: 'Variantes casi iguales (nudo plano vs nudo de vieja) se comportan muy distinto bajo carga.' },
              { t: 'Practicar en casa con una cuerda cualquiera sirve para ganar memoria en las manos.', ok: true, why: 'Para usos cotidianos, la repetición es lo que hace que el nudo te salga bien sin pensar.' }
            ],
            explain: '<p>Este módulo es para entender y practicar en usos cotidianos. La parte de montaña o rescate se menciona solo para que sepas que existe y dónde aprenderla.</p>' },

          E('1-09', 'Explicá con tus palabras por qué un nudo debilita la cuerda y nombrá tres cosas que revisarías en una cuerda antes de usarla para atar una carga.',
            [
              'Explica que la curva cerrada del nudo concentra el esfuerzo (las fibras no trabajan parejo)',
              'Concluye que hay que usar un margen grande respecto de la carga de rotura',
              'Nombra al menos tres revisiones: cortes o desgaste, zonas derretidas o duras, humedad/podredumbre, daño por sol, suciedad o químicos',
              'Menciona algo de uso seguro (bordes filosos, no pararse en la línea de tiro, guantes)'
            ],
            '<p>En un nudo la cuerda dobla en curvas muy cerradas: las fibras de afuera se estiran más que las de adentro y además se aprietan unas contra otras. El esfuerzo deja de repartirse parejo y la cuerda tiende a cortarse <b>en el nudo</b>. Por eso nunca se trabaja cerca de la carga de rotura.</p><p>Antes de usarla revisaría: 1) cortes, hilos rotos o desgaste de la funda; 2) zonas duras, vidriosas o derretidas (daño por calor o fricción); 3) si es natural, humedad, olor o manchas de hongos; si es sintética, si estuvo mucho tiempo al sol o en contacto con químicos. Y al usarla: evitar bordes filosos y no pararme en la línea de una cuerda muy tensa.</p>',
            ['Primero el porqué (curva cerrada), después la lista de revisión.'])
        ]
      },

      /* ───────────── 2. Topes y gazas: simple, ocho, as de guía ───────────── */
      {
        id: 'nudos-2',
        title: 'Topes y gazas: ocho y as de guía',
        level: 1,
        req: ['nudos-1'],
        lesson: `
<p><b>Nudo simple</b> (medio nudo): un lazo y pasar el chicote por adentro. Sirve de tope rápido, pero se <b>traba</b> mucho después de cargarlo y debilita bastante la cuerda.</p>
<p><b>Nudo de ocho (tope)</b>: más voluminoso, se desarma más fácil y daña menos la cuerda que el simple. Es el tope clásico de las escotas en un velero.</p>
<ol>
<li>Con el chicote, hacé un lazo pasando el chicote <b>por encima</b> del firme.</li>
<li>Seguí rodeando el firme por <b>detrás</b>.</li>
<li>Pasá el chicote <b>por adentro del primer lazo</b>, desde adelante.</li>
<li>Ajustá tirando del chicote y del firme: tiene que verse un "8".</li>
</ol>
<p><b>As de guía</b>: hace una <b>gaza fija</b> que no se cierra con la carga. Muy usado en náutica (amarrar a un bolardo, lanzar un cabo). Ventaja enorme: <b>se deshace fácil</b> aunque haya soportado mucha carga.</p>
<ol>
<li>En el firme, hacé un ojo chico de modo que la parte que va al chicote quede <b>por encima</b>.</li>
<li>Pasá el chicote por ese ojo <b>de abajo hacia arriba</b> ("el conejo sale de la cueva").</li>
<li>Rodeá el firme <b>por detrás</b> ("da la vuelta al árbol").</li>
<li>Volvé a bajar el chicote <b>por el mismo ojo</b> ("vuelve a la cueva").</li>
<li>Sostené chicote y lado de la gaza juntos y tirá del firme para ajustar. Dejá chicote sobrante.</li>
</ol>
<p><b>Puntos débiles del as de guía</b>: se puede <b>aflojar</b> si queda sin carga o con carga que va y viene (cuerda que se sacude, cuerdas rígidas o resbalosas), y puede deformarse si la gaza se tira hacia los costados (carga "en anillo"). Por eso muchas veces se <b>asegura</b> con un nudo de tope o un medio cote con el chicote.</p>
<p><b>Ocho doble (gaza en ocho)</b>: un ocho hecho con la cuerda doblada, o un ocho "reenhebrado" alrededor de algo. Es muy seguro y fácil de revisar a la vista, pero <b>se traba</b> después de cargas fuertes. Es el nudo de encordamiento más difundido en escalada: <b>eso se aprende en un curso, con chequeo de un compañero o instructor</b>, no en una app.</p>
${SEG}`,
        exercises: [
          { id: 'nudos-2-01', type: 'order', lang: 'plain',
            q: 'Ordená los pasos del <b>nudo de ocho</b> (tope). Uno no va.',
            lines: [
              'Hacer un lazo pasando el chicote por encima del firme.',
              'Seguir rodeando el firme por detrás con el chicote.',
              'Pasar el chicote por adentro del primer lazo, desde adelante.',
              'Ajustar tirando del chicote y del firme hasta ver un 8 prolijo.'
            ],
            distractors: ['Pasar el chicote dos veces por el mismo lazo para hacerlo más fuerte.'],
            explain: '<p>Lazo, vuelta por detrás del firme, entrar por el primer lazo, ajustar. Si pasás dos veces por el lazo armás otra cosa (más difícil de revisar). El ocho bien hecho se reconoce porque se ve el 8.</p>' },

          { id: 'nudos-2-02', type: 'order', lang: 'plain',
            q: 'Ordená los pasos del <b>as de guía</b>. Uno no va.',
            lines: [
              'Hacer un ojo chico en el firme, con la parte del chicote por encima.',
              'Pasar el chicote por el ojo de abajo hacia arriba.',
              'Rodear el firme por detrás con el chicote.',
              'Volver a bajar el chicote por el mismo ojo.',
              'Sostener chicote y gaza y tirar del firme para ajustar, dejando chicote sobrante.'
            ],
            distractors: ['Atar los dos chicotes entre sí con un nudo plano.'],
            explain: '<p>La regla del conejo: sale de la cueva (sube por el ojo), da la vuelta al árbol (rodea el firme) y vuelve a la cueva (baja por el ojo). El chicote debe quedar <b>dentro</b> de la gaza; si queda afuera es una variante distinta, menos confiable para algunos usos.</p>' },

          { id: 'nudos-2-03', type: 'mc',
            q: '¿Cuál es la <b>gran ventaja</b> del as de guía frente al ocho doble?',
            options: [
              { t: 'Se deshace con facilidad incluso después de haber soportado mucha carga', ok: true, why: 'Basta con "romperle la espalda" (empujar el collar que rodea el firme) para aflojarlo.' },
              { t: 'Nunca se afloja, ni sin carga', ok: false, why: 'Justamente es su punto débil: sin carga o con carga cíclica puede aflojarse.' },
              { t: 'Es más fácil de revisar a la vista', ok: false, why: 'El ocho doble es más fácil de chequear de un vistazo; por eso se prefiere en escalada.' },
              { t: 'Debilita menos la cuerda que cualquier otro nudo', ok: false, why: 'No hay datos firmes para decir eso, y no es la razón por la que se usa.' }
            ],
            explain: '<p>As de guía: <b>fácil de soltar</b>, ideal en náutica y usos generales. Ocho doble: <b>muy seguro y fácil de revisar</b>, pero se traba. Cada uno tiene su lugar.</p>' },

          { id: 'nudos-2-04', type: 'tf',
            q: 'Marcá V o F sobre el as de guía.',
            statements: [
              { t: 'La gaza del as de guía no se cierra cuando se tira del firme.', ok: true, why: 'Es una gaza fija: por eso sirve para pasarla por un poste o bolardo.' },
              { t: 'Puede aflojarse si queda mucho tiempo sin carga o sacudiéndose.', ok: true, why: 'Es su debilidad conocida, sobre todo en cuerdas rígidas o resbalosas.' },
              { t: 'Un medio cote o un nudo de tope con el chicote ayuda a asegurarlo.', ok: true, why: 'Es la forma habitual de que el chicote no se escape.' },
              { t: 'Es un nudo corredizo: la gaza se achica sola al tirar.', ok: false, why: 'Eso es un nudo corredizo. El as de guía mantiene el tamaño de la gaza.' },
              { t: 'Está bien dejar el chicote cortito, casi al ras del nudo.', ok: false, why: 'Un chicote muy corto es la forma más fácil de que el nudo se escape al acomodarse. Siempre se deja sobrante.' }
            ],
            explain: '<p>El as de guía es "el rey de los nudos" en náutica por lo práctico, pero no es infalible: <b>chicote largo</b>, <b>bien ajustado</b> y, si va a estar sin vigilancia o con carga variable, <b>asegurado</b>.</p>' },

          { id: 'nudos-2-05', type: 'mc',
            q: 'Una escota de un velero se te escapó por la polea y quedó colgando del mástil. ¿Qué nudo evitaba eso?',
            options: [
              { t: 'Un nudo de ocho en el extremo de la escota', ok: true, why: 'Es el tope estándar en náutica: engorda el extremo y se desarma fácil.' },
              { t: 'Un ballestrinque', ok: false, why: 'Es un amarre a un objeto, no un tope.' },
              { t: 'Un nudo plano', ok: false, why: 'Es una ligadura, necesita dos chicotes y no sirve de tope.' },
              { t: 'Ninguno, las poleas nunca dejan escapar el cabo', ok: false, why: 'Si no hay tope, el cabo pasa de largo por la polea.' }
            ],
            explain: '<p>Se prefiere el <b>ocho</b> al nudo simple porque abulta más y se desarma fácil, aun mojado y después de tirones.</p>' },

          { id: 'nudos-2-06', type: 'classify',
            q: '¿Qué nudo elegirías? (usos cotidianos o náuticos, no escalada)',
            cats: ['Nudo de ocho (tope)', 'As de guía', 'Ninguno de los dos'],
            items: [
              { t: 'Que la cuerda no se escape por el ojal de una mochila', c: 0, why: 'Un tope en el extremo.' },
              { t: 'Hacer un lazo fijo para pasarlo por un poste del muelle', c: 1, why: 'Gaza fija que después se suelta fácil.' },
              { t: 'Un lazo para tirarle a alguien que cayó al agua y que se lo pase por debajo de los brazos', c: 1, why: 'Es el uso clásico: la gaza no se cierra y no aprieta a la persona. (Rescate acuático real: con capacitación.)' },
              { t: 'Unir dos cuerdas de distinto grosor', c: 2, why: 'Para eso está la vuelta de escota.' },
              { t: 'Evitar que el extremo de un tendedero se salga del agujero del poste', c: 0, why: 'Otra vez, un tope.' },
              { t: 'Atar rápido un cabo a una baranda y ajustar el largo', c: 2, why: 'Para eso conviene un ballestrinque o una vuelta redonda y dos medios cotes.' }
            ],
            explain: '<p>Cuando dudes, preguntate: ¿necesito un <b>tope</b>, una <b>gaza</b>, un <b>amarre</b> o una <b>unión</b>?</p>' },

          { id: 'nudos-2-07', type: 'mc',
            q: '¿Por qué en escalada se suele preferir el <b>ocho doble</b> para encordarse, en lugar del as de guía?',
            options: [
              { t: 'Porque es muy estable y se revisa a la vista con facilidad (además, se chequea entre compañeros)', ok: true, why: 'Su forma es inconfundible y no se afloja solo; lo que se aprende en curso es cómo hacerlo, peinarlo y verificarlo.' },
              { t: 'Porque es más fácil de desatar', ok: false, why: 'Al revés: después de una caída suele quedar trabado.' },
              { t: 'Porque usa menos cuerda', ok: false, why: 'No es el criterio.' },
              { t: 'Porque el as de guía es ilegal en escalada', ok: false, why: 'No hay tal cosa; algunos escaladores usan variantes del as de guía, pero con técnicas que se aprenden con instrucción.' }
            ],
            explain: '<p>Lo dejamos en el <b>porqué</b>. El <b>cómo</b> (encordarse, verificar, asegurar al compañero) se aprende en un <b>curso certificado</b> con instructor, con práctica supervisada. Una app no reemplaza eso.</p>' },

          { id: 'nudos-2-08', type: 'tf',
            q: 'Marcá V o F sobre topes.',
            statements: [
              { t: 'El nudo simple suele trabarse más que el ocho después de cargarlo.', ok: true, why: 'Por eso el ocho se prefiere como tope cuando después hay que desatarlo.' },
              { t: 'Un nudo de tope sirve para unir dos cuerdas.', ok: false, why: 'Un tope engorda un extremo; no une nada.' },
              { t: 'El nudo de ocho se reconoce porque al ajustarlo se ve la forma de un 8.', ok: true, why: 'Es una de sus virtudes: se revisa a la vista.' },
              { t: 'Un tope en el chicote de otro nudo puede servir para asegurarlo.', ok: true, why: 'Evita que el chicote se escape si el nudo principal se acomoda.' }
            ],
            explain: '<p>Los topes son simples pero importantes: aparecen solos y también como <b>seguro</b> de otros nudos.</p>' },

          E('2-09', 'Explicá paso a paso cómo se hace el as de guía, para qué sirve y cuáles son sus dos puntos débiles. ¿Cómo lo asegurarías?',
            [
              'Describe los pasos en orden (ojo en el firme, chicote sube por el ojo, rodea el firme por detrás, vuelve a bajar)',
              'Dice que forma una gaza fija que no se cierra y que se deshace fácil aunque haya tenido carga',
              'Menciona que puede aflojarse sin carga o con carga cíclica, y/o que se deforma con carga transversal en la gaza',
              'Propone asegurarlo (chicote largo, medio cote o nudo de tope con el chicote)',
              'No lo presenta como nudo para escalar o rescatar sin formación'
            ],
            '<p><b>Cómo:</b> hago un ojo chico en el firme con la parte del chicote encima; paso el chicote por el ojo de abajo hacia arriba; rodeo el firme por detrás; vuelvo a bajar el chicote por el mismo ojo; ajusto sosteniendo chicote y gaza y tirando del firme, dejando chicote sobrante.</p><p><b>Para qué:</b> hace una <b>gaza fija</b> que no se cierra con la carga, ideal para pasar por un poste o bolardo, y se <b>deshace fácil</b> aunque haya soportado mucha carga.</p><p><b>Puntos débiles:</b> 1) se puede <b>aflojar</b> sin carga o con carga que va y viene; 2) si se tira de la gaza hacia los costados (carga en anillo) puede deformarse. <b>Lo aseguro</b> con chicote largo y un medio cote o un nudo de tope con el chicote. Para usos de escalada o rescate, eso se aprende en un curso certificado.</p>',
            ['Pasos → para qué → debilidades → cómo asegurarlo.'])
        ]
      },

      /* ───────────── 3. Amarres y uniones ───────────── */
      {
        id: 'nudos-3',
        title: 'Amarres, corredizo y uniones',
        level: 2,
        req: ['nudos-1'],
        lesson: `
<p><b>Ballestrinque</b> (vuelta de ballestrinque): amarre rápido a un poste, barra o baranda; se ajusta fácil el largo. Se hace con <b>dos vueltas en el mismo sentido</b>, la segunda pasando por debajo de sí misma, de modo que los dos extremos salen en direcciones opuestas por el medio. Si se puede pasar por la punta del poste, también se arma "en seno": dos lazos iguales, el segundo detrás del primero, y se enhebran en el poste.</p>
<p><b>Cuidado:</b> puede <b>deslizarse o aflojarse</b> si el objeto gira, si la carga cambia de dirección o si deja de haber tensión. Para algo que importa, se asegura con <b>uno o dos medios cotes</b>.</p>
<p><b>Vuelta redonda y dos medios cotes</b>: rodeás el objeto con una vuelta completa (dos pasadas), y con el chicote hacés dos medios cotes al firme, <b>en el mismo sentido</b>. La vuelta redonda toma la carga y la fricción; los cotes la sostienen. Ventaja: <b>se puede soltar aunque esté con carga</b>. Ideal para atar un bote a un aro.</p>
<p><b>Nudo corredizo</b>: un lazo que <b>se cierra</b> al tirar del firme. Útil para ajustar un paquete o un atado de leña. <b>Nunca</b> alrededor del cuello, de una persona o de un animal: se cierra y no se abre solo.</p>
<p><b>Nudo plano</b> (rizo o llano): <b>derecha sobre izquierda, izquierda sobre derecha</b>. Los dos chicotes quedan del mismo lado y paralelos a sus firmes. Es una <b>ligadura</b>: venda, paquete, rizar una vela, cordones (el moño del zapato es un nudo plano con dos senos). Si cruzás las dos veces igual sale el <b>nudo de vieja</b>, que resbala.</p>
<p><b>No se usa el nudo plano para unir dos cuerdas que van a soportar carga</b>: con tirones o cuerdas de distinto grosor puede "volcarse" (capotarse) y soltarse.</p>
<p><b>Vuelta de escota</b>: une dos cabos, incluso de <b>distinto grosor</b>. Con el cabo grueso hacés un seno; el chicote del fino entra por el seno desde abajo, rodea las dos ramas del seno y pasa <b>por debajo de sí mismo</b> (no por el seno). Si la diferencia de grosor es grande o el cabo es resbaloso, se hace <b>doble</b> (dos vueltas).</p>
<p><b>Pescador doble</b>: une dos cuerdas con dos nudos dobles que se abrazan. Es muy seguro pero <b>casi imposible de desatar</b> después de cargarlo. Se usa para cerrar anillos de cordino en montaña (eso, en curso).</p>`,
        exercises: [
          { id: 'nudos-3-01', type: 'mc',
            q: 'Atás una hamaca a un árbol con un ballestrinque solo y a la mañana está floja. ¿Qué pasó y cómo se evita?',
            options: [
              { t: 'Con los cambios de carga y el movimiento el ballestrinque se deslizó; se evita asegurándolo con medios cotes o usando un amarre más firme', ok: true, why: 'El ballestrinque es rápido y ajustable, pero bajo carga variable puede correrse.' },
              { t: 'El ballestrinque nunca se afloja; seguro la cuerda estiró', ok: false, why: 'Puede que la cuerda estire, pero el ballestrinque también tiene fama de deslizar con cargas que cambian.' },
              { t: 'Había que usar un nudo plano', ok: false, why: 'El nudo plano no es un amarre a un objeto.' }
            ],
            explain: '<p>Ballestrinque = <b>rápido y ajustable</b>, no "para siempre". Si queda sin vigilancia o con carga que cambia, asegurarlo. <i>Por otra parte, para hamacas y árboles existen correas anchas que cuidan la corteza.</i></p>' },

          { id: 'nudos-3-02', type: 'order', lang: 'plain',
            q: 'Ordená los pasos de la <b>vuelta redonda y dos medios cotes</b> en un aro. Uno no va.',
            lines: [
              'Pasar el chicote alrededor del aro dos veces (vuelta redonda).',
              'Con el chicote, rodear el firme y pasar por dentro del seno: primer medio cote.',
              'Repetir otro medio cote en el mismo sentido, más lejos del aro.',
              'Ajustar los cotes contra la vuelta redonda dejando chicote sobrante.'
            ],
            distractors: ['Hacer el segundo medio cote en sentido contrario al primero.'],
            explain: '<p>Los dos medios cotes en el <b>mismo sentido</b> forman, en el fondo, un ballestrinque alrededor del firme. Si los hacés en sentidos opuestos, el resultado es menos prolijo y tiende a retorcerse <i>[ambas formas aparecen en manuales; la de mismo sentido es la estándar]</i>.</p>' },

          { id: 'nudos-3-03', type: 'tf',
            q: 'Marcá V o F sobre el nudo plano.',
            statements: [
              { t: 'Se hace derecha sobre izquierda y después izquierda sobre derecha.', ok: true, why: 'Alternar el cruce es lo que lo hace "plano" y no "de vieja".' },
              { t: 'Bien hecho, los dos chicotes quedan del mismo lado del nudo.', ok: true, why: 'Si quedan en lados opuestos probablemente sea un nudo de ladrón, que se suelta.' },
              { t: 'Es el nudo ideal para unir dos cuerdas que van a sostener a una persona.', ok: false, why: 'Nunca. Con carga o tirones puede volcarse y soltarse.' },
              { t: 'Sirve para atar una venda o cerrar un paquete.', ok: true, why: 'Es una ligadura: aprieta algo envuelto y queda chato.' },
              { t: 'El moño de los cordones es un nudo plano con dos senos.', ok: true, why: 'Por eso, si lo hacés "de vieja", el moño queda torcido y se desata solo.' }
            ],
            explain: '<p>El nudo plano es probablemente el más mal usado del mundo: se lo usa para unir sogas con carga, que es justo para lo que <b>no</b> sirve. Úsalo como ligadura.</p>' },

          { id: 'nudos-3-04', type: 'mc',
            q: 'Tenés que unir una soga gruesa con un cordel fino para alargarla. ¿Qué nudo?',
            options: [
              { t: 'Vuelta de escota (doble si la diferencia es grande)', ok: true, why: 'Es la unión clásica para cabos de distinto grosor.' },
              { t: 'Nudo plano', ok: false, why: 'Con grosores distintos es todavía menos confiable: se vuelca y se suelta.' },
              { t: 'Ballestrinque', ok: false, why: 'Es un amarre a un objeto, no una unión de dos cuerdas.' },
              { t: 'Nudo corredizo', ok: false, why: 'Hace un lazo que se cierra; no une cuerdas.' }
            ],
            explain: '<p>En la vuelta de escota, el <b>seno</b> se hace con el cabo <b>grueso</b> y el cabo fino es el que da la vuelta. Si lo hacés al revés, aguanta peor.</p>' },

          { id: 'nudos-3-05', type: 'order', lang: 'plain',
            q: 'Ordená los pasos de la <b>vuelta de escota</b>. Uno no va.',
            lines: [
              'Con el cabo grueso, hacer un seno (U).',
              'Pasar el chicote del cabo fino por adentro del seno, desde abajo.',
              'Rodear con el fino las dos ramas del seno por detrás.',
              'Pasar el chicote del fino por debajo de sí mismo, sin pasar por el seno.',
              'Ajustar tirando de los firmes y dejar chicotes sobrantes.'
            ],
            distractors: ['Hacer el seno con el cabo fino y que el grueso dé la vuelta.'],
            explain: '<p>Grueso = seno; fino = el que trabaja. El último paso clave es que el fino pasa por debajo <b>de sí mismo</b>, quedando "mordido".</p>' },

          { id: 'nudos-3-06', type: 'mc',
            q: '¿Para qué <b>no</b> se usa nunca un nudo corredizo?',
            options: [
              { t: 'Alrededor del cuello o del cuerpo de una persona o un animal', ok: true, why: 'Se cierra con la tensión y no se abre solo: riesgo de estrangulamiento o de cortar la circulación.' },
              { t: 'Para ajustar un atado de leña', ok: false, why: 'Es un uso razonable: el lazo se cierra y aprieta el atado.' },
              { t: 'Para cerrar la boca de una bolsa', ok: false, why: 'Uso razonable.' }
            ],
            explain: '<p>Si necesitás un lazo para una persona (por ejemplo, alcanzarle un cabo a alguien en el agua), se usa una <b>gaza fija</b> como el as de guía, y aun así, el rescate se aprende con capacitación.</p>' },

          { id: 'nudos-3-07', type: 'match',
            q: 'Uní cada nudo con su uso típico.',
            pairs: [
              { l: 'Ballestrinque', r: 'Amarre rápido y ajustable a una baranda' },
              { l: 'Vuelta redonda y dos medios cotes', r: 'Atar un bote a un aro y poder soltarlo con carga' },
              { l: 'Nudo plano', r: 'Atar una venda o un paquete' },
              { l: 'Vuelta de escota', r: 'Unir cabos de distinto grosor' },
              { l: 'Pescador doble', r: 'Unión permanente, difícil de desatar' },
              { l: 'Nudo corredizo', r: 'Lazo que se cierra sobre un atado' }
            ],
            explain: '<p>Fijate que cada nudo tiene un "para qué" y también un "para qué no". Lo segundo es lo que evita accidentes.</p>' },

          { id: 'nudos-3-08', type: 'mc',
            q: 'Hiciste un nudo plano, pero los chicotes salieron uno arriba y otro abajo y el nudo queda torcido. ¿Qué hiciste?',
            options: [
              { t: 'Un nudo de vieja: cruzaste las dos veces en el mismo sentido', ok: true, why: 'Es el error más común: derecha sobre izquierda dos veces. Resbala y se desata.' },
              { t: 'Un ballestrinque', ok: false, why: 'El ballestrinque se hace alrededor de un objeto.' },
              { t: 'Está perfecto, así debe quedar', ok: false, why: 'El nudo plano queda simétrico y chato, con los chicotes del mismo lado.' }
            ],
            explain: '<p>Regla: <b>derecha sobre izquierda, izquierda sobre derecha</b>. El de vieja se ve torcido y "a cuarenta y cinco grados" respecto de lo que ata.</p>' },

          E('3-09', 'Un amigo quiere unir dos sogas con un nudo plano para remolcar un auto. Explicale por qué no y qué conviene hacer.',
            [
              'Explica que el nudo plano es una ligadura y que bajo carga o tirones puede volcarse y soltarse',
              'Agrega que si las sogas son de distinto grosor o material es aún peor',
              'Propone una unión adecuada (vuelta de escota doble, pescador doble u otra unión reconocida) o, mejor, una eslinga/cinta de remolque con su gancho',
              'Menciona seguridad: no pararse en la línea de tiro, carga nominal de la soga'
            ],
            '<p>El nudo plano está pensado para <b>ligar</b> algo envuelto (una venda, un paquete). Si tirás de las dos sogas con fuerza y con tirones, como en un remolque, puede <b>volcarse</b>: se transforma en otra forma que se desliza y se suelta, sobre todo si las sogas son de distinto grosor o resbalosas.</p><p>Para unir dos sogas usaría una unión reconocida, como la <b>vuelta de escota doble</b> (se desata después) o el <b>pescador doble</b> (queda trabado). Pero para remolcar lo más seguro es usar una <b>eslinga o cinta de remolque</b> con su carga nominal y sus ganchos, sin nudos. Y nadie parado en la línea de la soga: si se corta, latiguea.</p>',
            ['Por qué falla → qué usar → seguridad.'])
        ]
      },

      /* ───────────── 4. Deshacer, asegurar, elegir ───────────── */
      {
        id: 'nudos-4',
        title: 'Deshacer, asegurar y elegir bien (y los límites)',
        level: 2,
        req: ['nudos-2', 'nudos-3'],
        lesson: `
<p>Un buen nudo cumple cuatro cosas: <b>se hace fácil</b>, <b>aguanta lo que tiene que aguantar</b>, <b>se revisa a la vista</b> y <b>se deshace cuando querés</b>. Ninguno es perfecto en las cuatro.</p>
<h4>Asegurar un nudo</h4>
<ul>
<li><b>Peinarlo</b>: que las vueltas queden paralelas y sin cruces de más.</li>
<li><b>Ajustarlo</b>: tirar de cada rama (firme, chicote, gaza), no solo del firme.</li>
<li><b>Dejar chicote sobrante</b>: si el nudo se acomoda, el chicote no se escapa. Cuánto exactamente varía según el uso y la fuente <i>[a verificar en cada caso; en escalada lo indica el instructor]</i>.</li>
<li><b>Agregar un seguro</b>: un medio cote o un nudo de tope con el chicote.</li>
<li><b>Revisar</b>: mirarlo antes de cargar y de nuevo con el tiempo (los nudos se aflojan con el sacudón).</li>
</ul>
<h4>Deshacer un nudo</h4>
<ul>
<li><b>As de guía</b>: "romperle la espalda": doblá hacia atrás el collar que rodea el firme y se afloja.</li>
<li><b>Ocho</b>: empujá las vueltas hacia el centro para abrirlas; si se trabó, flexionalo de un lado al otro.</li>
<li><b>Nudo plano</b>: tirá de un chicote hacia afuera, en la línea de su firme, y el nudo se vuelca y se desliza (por eso <b>no</b> se usa como unión con carga).</li>
<li><b>Ballestrinque</b>: sin carga se afloja fácil; con carga, primero quitá la tensión.</li>
<li><b>Nudos "con escape"</b> (por ejemplo, el moño de los cordones): se dejan con un seno para soltarlos de un tirón.</li>
<li>Si nada funciona, <b>no fuerces con herramientas filosas</b> sobre una cuerda que vas a seguir usando para carga.</li>
</ul>
<h4>Límites</h4>
<p>Escalada, trabajo en altura, rescate, izaje de cargas pesadas: <b>no es tema de autoaprendizaje</b>. Ahí se usan equipos certificados, cuerdas específicas, técnicas con redundancia y verificaciones cruzadas que se aprenden con instructores (por ejemplo, en clubes de montaña, escuelas de guías, cursos de trabajo en altura con certificación o capacitación de rescate). Este módulo te da el vocabulario para llegar a esos cursos entendiendo de qué hablan.</p>
${SEG}`,
        exercises: [
          { id: 'nudos-4-01', type: 'match',
            q: 'Uní cada nudo con la forma de deshacerlo.',
            pairs: [
              { l: 'As de guía', r: 'Doblar hacia atrás el collar que rodea el firme' },
              { l: 'Ocho trabado', r: 'Empujar las vueltas hacia el centro y flexionarlo' },
              { l: 'Nudo plano', r: 'Tirar de un chicote en la línea de su firme para volcarlo' },
              { l: 'Moño de cordones', r: 'Tirar de un chicote y los senos se escapan' },
              { l: 'Ballestrinque con carga', r: 'Primero sacar la tensión' }
            ],
            explain: '<p>Saber deshacer un nudo es parte de saber hacerlo. Además te explica sus debilidades: si el plano se deshace volcándolo, eso mismo le puede pasar con carga.</p>' },

          { id: 'nudos-4-02', type: 'tf',
            q: 'Marcá V o F sobre cómo asegurar un nudo.',
            statements: [
              { t: 'Hay que ajustar tirando de todas las ramas, no solo del firme.', ok: true, why: 'Si solo tirás del firme, el nudo puede quedar con partes flojas que después se corren.' },
              { t: 'Peinar un nudo es dejar sus vueltas paralelas, sin cruces de más.', ok: true, why: 'Un nudo prolijo se comporta como fue diseñado y se revisa más fácil.' },
              { t: 'Una vez hecho, un nudo no necesita revisarse más.', ok: false, why: 'Los sacudones y los cambios de carga los aflojan: se revisan con el tiempo.' },
              { t: 'Dejar chicote sobrante es una medida de seguridad.', ok: true, why: 'Si el nudo se acomoda bajo carga, el chicote no se escapa.' },
              { t: 'Un medio cote con el chicote puede asegurar un as de guía.', ok: true, why: 'Es una de las formas habituales.' }
            ],
            explain: '<p>Hacer, peinar, ajustar, dejar chicote, asegurar, revisar. En escalada eso se convierte en un protocolo de chequeo entre compañeros que se aprende en curso.</p>' },

          { id: 'nudos-4-03', type: 'classify',
            q: '¿Esto lo podés aprender por tu cuenta para uso cotidiano, o requiere curso certificado?',
            cats: ['Autoaprendizaje razonable', 'Requiere curso certificado'],
            items: [
              { t: 'Atar un bote a un aro en el muelle', c: 0, why: 'Uso náutico recreativo básico (y si navegás, igual conviene un curso de timonel).' },
              { t: 'Encordarse para escalar en una pared', c: 1, why: 'Escalada: curso con instructor y chequeo cruzado.' },
              { t: 'Hacer un tope en una cuerda de tender ropa', c: 0, why: 'Uso cotidiano sin riesgo para personas.' },
              { t: 'Armar un sistema para bajar a una persona herida', c: 1, why: 'Rescate: solo con capacitación específica. Si pasa, llamá a emergencias.' },
              { t: 'Atar una carga en el techo del auto', c: 0, why: 'Cotidiano, con cuidado: cinchas con trinquete suelen ser más seguras que sogas.' },
              { t: 'Trabajar colgado de una cuerda en un andamio o fachada', c: 1, why: 'Trabajo en altura: requiere capacitación y equipo certificado por normativa.' },
              { t: 'Hacer un anclaje en roca o en árboles para rapelar', c: 1, why: 'Anclajes y rappel: curso de montaña.' }
            ],
            explain: '<p>La línea es clara: <b>si una persona puede quedar colgada o caer, no es autoaprendizaje</b>. Para el resto, practicá y revisá.</p>' },

          { id: 'nudos-4-04', type: 'mc',
            q: 'Necesitás un lazo fijo en el extremo de un cabo que <b>después vas a tener que desatar</b> aunque haya hecho mucha fuerza. ¿Qué elegís?',
            options: [
              { t: 'As de guía (asegurado si va a quedar sin vigilancia)', ok: true, why: 'Gaza fija, fácil de deshacer después de cargarla.' },
              { t: 'Ocho doble', ok: false, why: 'Muy seguro, pero tiende a trabarse con mucha carga.' },
              { t: 'Nudo corredizo', ok: false, why: 'No es fijo: se cierra.' },
              { t: 'Pescador doble', ok: false, why: 'Es una unión y queda prácticamente soldado.' }
            ],
            explain: '<p>Ese criterio de "lo voy a tener que desatar" es el que hace al as de guía tan popular en náutica.</p>' },

          { id: 'nudos-4-05', type: 'mc',
            q: 'Ves a alguien que va a colgar una hamaca paraguaya alta con una soga vieja y un nudo plano en el medio. ¿Qué es lo más razonable decirle?',
            options: [
              { t: 'Que la soga vieja y el nudo plano son dos puntos débiles: mejor una soga en buen estado sin uniones, o una unión adecuada, y amarres revisados', ok: true, why: 'Una persona va a cargar ese sistema: cuerda revisada, sin nudos planos de unión y amarres firmes.' },
              { t: 'Que está bien si le da tres vueltas extra al nudo plano', ok: false, why: 'Más vueltas no corrigen que la ligadura no es una unión.' },
              { t: 'Nada, el nudo plano es el más fuerte', ok: false, why: 'Es el mito más común: no lo es para uniones con carga.' }
            ],
            explain: '<p>Lo que sostiene personas se piensa con margen: material en buen estado, nudos adecuados y revisión.</p>' },

          { id: 'nudos-4-06', type: 'steps',
            q: 'Vas a atar una lona a un poste para hacer sombra. Pensalo por pasos.',
            steps: [
              { q: '¿Qué tipo de nudo necesitás para atar al poste?', choices: ['Tope', 'Amarre a un objeto', 'Unión de cuerdas', 'Ligadura'], a: 1, explain: 'Querés atar el cabo a un objeto.' },
              { q: '¿Cuál es rápido y te deja ajustar el largo?', choices: ['Ballestrinque', 'Nudo plano', 'Pescador doble'], a: 0, explain: 'El ballestrinque se ajusta fácil.' },
              { q: 'El viento va a sacudir la lona toda la tarde. ¿Qué agregás?', choices: ['Nada', 'Uno o dos medios cotes como seguro', 'Un nudo corredizo'], a: 1, explain: 'Con carga variable el ballestrinque se puede correr: se asegura con medios cotes.' },
              { q: 'En el otro extremo, la soga tiene que pasar por un ojal de la lona y no salirse. ¿Qué nudo?', text: true, a: ['ocho', 'nudo de ocho', 'ocho de tope', 'tope', 'nudo de tope'], explain: 'Un ocho como tope, o una gaza (as de guía) por el ojal.' }
            ],
            explain: '<p>El método siempre es el mismo: función → nudo → riesgo (carga variable, sin vigilancia) → seguro.</p>' },

          { id: 'nudos-4-07', type: 'tf',
            q: 'Marcá V o F: ¿qué hacer si se te trabó un nudo?',
            statements: [
              { t: 'Flexionarlo de un lado al otro y empujar las vueltas hacia el centro suele aflojarlo.', ok: true, why: 'Es la técnica básica para ochos y similares.' },
              { t: 'Lo mejor es pinchar con un cuchillo entre las vueltas aunque la cuerda se use para carga.', ok: false, why: 'Podés cortar fibras sin darte cuenta. Si usás algo, que sea romo (un pasador o una herramienta de madera).' },
              { t: 'Si un nudo de carga se traba siempre, quizás convenga elegir otro que se deshaga mejor.', ok: true, why: 'Por ejemplo, as de guía en vez de ocho doble para usos náuticos.' },
              { t: 'Mojar la cuerda siempre ayuda a desatarla.', ok: false, why: 'Depende del material; muchas fibras se hinchan o se ponen más resbalosas sin regla fija. No es un método confiable.' }
            ],
            explain: '<p>Paciencia y herramientas romas. Y aprender de qué nudos se traban para elegir mejor la próxima vez.</p>' },

          { id: 'nudos-4-08', type: 'mc',
            q: '¿Cuál es la mejor descripción del rol de este módulo frente a la escalada o el rescate?',
            options: [
              { t: 'Te da vocabulario y criterio general; la técnica y la práctica se aprenden en cursos certificados, con instructor', ok: true, why: 'Es la forma responsable de usar una app de estudio para actividades de riesgo.' },
              { t: 'Te habilita a escalar si aprobás todas las etapas', ok: false, why: 'Ninguna app habilita eso.' },
              { t: 'Reemplaza el curso porque la teoría es la misma', ok: false, why: 'La parte crítica es práctica: verificación, equipo, sistemas, manejo del miedo y del error, con supervisión.' }
            ],
            explain: '<p>En Argentina hay clubes andinos, escuelas de guías de montaña y capacitaciones de trabajo en altura y de rescate. <i>[No verificamos instituciones puntuales: buscá una con instructores certificados en tu zona.]</i></p>' },

          E('4-09', 'Armá tu propio "criterio de elección" de nudos: ¿qué preguntas te hacés antes de elegir uno? Aplicalo a un ejemplo cotidiano.',
            [
              'Pregunta por la función (tope, gaza, amarre, unión, ligadura)',
              'Pregunta si la carga es fija o variable y si el nudo quedará sin vigilancia',
              'Pregunta si después hay que desatarlo con facilidad',
              'Pregunta por el material y el estado de la cuerda',
              'Pregunta si hay riesgo para personas (y en ese caso, remite a curso o equipo certificado)',
              'Aplica las preguntas a un ejemplo concreto y llega a un nudo razonable'
            ],
            '<p><b>Mis preguntas:</b> 1) ¿Qué tiene que hacer: frenar un extremo, hacer un ojo, atar a algo, unir dos cuerdas o apretar un envoltorio? 2) ¿La carga es fija o va a sacudirse? ¿Lo voy a vigilar? 3) ¿Lo tengo que desatar después, quizás con carga? 4) ¿Qué cuerda es y en qué estado está? 5) ¿Puede lastimarse alguien si falla? Si una persona puede caer o quedar colgada, no lo improviso: curso y equipo certificado.</p><p><b>Ejemplo:</b> atar una bolsa de residuos al techo de la carpa para que no la alcancen los animales. Función: amarre a una rama → ballestrinque; la va a mover el viento → lo aseguro con medios cotes; a la mañana la bajo → tiene que desatarse fácil, y el ballestrinque se desata sin carga. Riesgo para personas: ninguno.</p>',
            ['Función → carga → desatar → material → riesgo humano.'])
        ]
      },

      /* ───────────── 5. Teoría matemática de nudos ───────────── */
      {
        id: 'nudos-5',
        title: 'Teoría de nudos (matemática) básica',
        level: 2,
        req: [],
        lesson: `
<p><b>Dos sentidos de "nudo".</b> En la vida diaria, un nudo es algo que hacés con una cuerda que tiene <b>dos extremos</b>; si tenés paciencia, siempre lo podés desarmar sin cortar. En matemática, un <b>nudo</b> es una <b>curva cerrada en el espacio, sin autointersecciones</b> (técnicamente, una copia de la circunferencia metida en el espacio tridimensional). Como no tiene extremos, no se puede "desatar": solo se puede <b>deformar</b> sin cortar ni hacer pasar la curva a través de sí misma.</p>
<p>Un puente entre ambos: si hacés un nudo simple en una cuerda y <b>pegás los extremos</b>, obtenés el <b>trébol</b>. Si hacés un nudo de ocho y pegás los extremos, obtenés el <b>nudo ocho</b> de la matemática (el 4₁).</p>
<ul>
<li><b>Nudos equivalentes</b>: uno se puede deformar en el otro de forma continua, sin cortar ni atravesarse.</li>
<li><b>Nudo trivial (o no-nudo)</b>: el que es equivalente a una circunferencia común. Un "enredo" que se puede desenredar es trivial.</li>
<li><b>Diagrama</b>: el dibujo plano del nudo, marcando en cada <b>cruce</b> qué tramo pasa por arriba (línea continua) y cuál por abajo (línea cortada).</li>
<li><b>Movimientos de Reidemeister</b>: tres cambios locales en un diagrama (I: hacer o quitar un rulito; II: superponer o separar dos tramos; III: deslizar un tramo por encima o por debajo de un cruce). Dos diagramas representan el mismo nudo si y solo si se pasa de uno a otro con estos movimientos (y deformaciones del plano).</li>
<li><b>Invariante</b>: algo que no cambia al deformar el nudo. Si dos nudos tienen distinto invariante, <b>son distintos</b>. Si tienen el mismo, no se puede concluir nada.</li>
<li><b>Número de cruces</b>: el mínimo de cruces entre <b>todos</b> los diagramas posibles del nudo. Trivial: 0. Trébol: 3. Nudo ocho: 4. No hay nudos no triviales con 1 o 2 cruces.</li>
<li><b>Tricoloreabilidad</b>: se puede pintar cada tramo del diagrama con 3 colores, usando al menos 2, de modo que en cada cruce los tres tramos tengan todos el mismo color o los tres colores distintos. Es un invariante: el trébol es tricoloreable y el trivial no, así que <b>el trébol no es trivial</b>. El nudo ocho no es tricoloreable.</li>
<li><b>Quiralidad</b>: el trébol izquierdo y el derecho (imágenes en el espejo) <b>no son equivalentes</b>. El nudo ocho sí es equivalente a su imagen especular (es anfiquiral).</li>
<li><b>Enlaces</b>: varias curvas cerradas entrelazadas (el enlace de Hopf, los anillos de Borromeo).</li>
</ul>
<p>La teoría de nudos tiene aplicaciones en biología (el ADN se anuda y ciertas enzimas lo desanudan), en química y en física.</p>`,
        exercises: [
          { id: 'nudos-5-01', type: 'mc',
            q: 'Para un matemático, ¿por qué un nudo en una cuerda con dos extremos sueltos <b>no</b> es (todavía) un nudo?',
            options: [
              { t: 'Porque un nudo matemático es una curva cerrada; con extremos sueltos siempre se puede desarmar sin cortar', ok: true, why: 'Por eso para estudiarlo se pegan los extremos y se obtiene una curva cerrada.' },
              { t: 'Porque las cuerdas tienen grosor', ok: false, why: 'Es cierto que la curva matemática no tiene grosor, pero el punto central son los extremos.' },
              { t: 'Porque los nudos matemáticos tienen que estar en el plano', ok: false, why: 'Al revés: viven en el espacio 3D; en el plano solo dibujamos diagramas.' }
            ],
            explain: '<p>Con extremos libres, cualquier enredo se puede "deshacer" pasando el extremo de vuelta. Al cerrar la curva, eso ya no se puede y aparecen los nudos de verdad.</p>' },

          { id: 'nudos-5-02', type: 'tf',
            q: 'Marcá V o F.',
            statements: [
              { t: 'El nudo trivial tiene número de cruces 0.', ok: true, why: 'Una circunferencia se dibuja sin cruces.' },
              { t: 'El trébol tiene número de cruces 3.', ok: true, why: 'Es el nudo no trivial más simple.' },
              { t: 'Existe un nudo no trivial con número de cruces 2.', ok: false, why: 'Cualquier diagrama con 1 o 2 cruces se puede simplificar al trivial.' },
              { t: 'Si dibujo el trivial con 5 cruces, su número de cruces pasa a ser 5.', ok: false, why: 'El número de cruces es el <b>mínimo</b> entre todos los diagramas; sigue siendo 0.' },
              { t: 'El nudo ocho tiene número de cruces 4.', ok: true, why: 'Es el 4₁ de las tablas.' }
            ],
            explain: '<p>Un diagrama puede tener cruces "de más". El número de cruces es del <b>nudo</b>, no del dibujo: por eso es un invariante.</p>' },

          { id: 'nudos-5-03', type: 'match',
            q: 'Uní cada concepto con su definición.',
            pairs: [
              { l: 'Nudo (matemático)', r: 'Curva cerrada en el espacio sin autointersecciones' },
              { l: 'Nudo trivial', r: 'Equivalente a una circunferencia' },
              { l: 'Diagrama', r: 'Dibujo plano con cruces marcados arriba/abajo' },
              { l: 'Invariante', r: 'Propiedad que no cambia al deformar el nudo' },
              { l: 'Enlace', r: 'Varias curvas cerradas entrelazadas' },
              { l: 'Quiral', r: 'No equivalente a su imagen en el espejo' }
            ],
            explain: '<p>Este vocabulario alcanza para leer cualquier introducción a la teoría de nudos.</p>' },

          { id: 'nudos-5-04', type: 'mc',
            q: 'Dos nudos tienen el <b>mismo</b> número de cruces. ¿Qué podés concluir?',
            options: [
              { t: 'Nada seguro: pueden ser iguales o distintos', ok: true, why: 'Por ejemplo, hay dos nudos distintos con 5 cruces (5₁ y 5₂). Igual invariante no prueba igualdad.' },
              { t: 'Que son el mismo nudo', ok: false, why: 'Un invariante solo sirve para distinguir: si difiere, son distintos; si coincide, no sabemos.' },
              { t: 'Que son distintos', ok: false, why: 'No: podrían ser el mismo.' }
            ],
            explain: '<p><b>Lógica de los invariantes</b>: invariante distinto ⇒ nudos distintos. Invariante igual ⇒ no se concluye nada. Por eso se buscan invariantes cada vez más finos (polinomios de Alexander, Jones, etc.).</p>' },

          { id: 'nudos-5-05', type: 'match',
            q: 'Uní cada movimiento de Reidemeister con lo que hace en el diagrama.',
            pairs: [
              { l: 'Tipo I', r: 'Agregar o quitar un rulito (un cruce)' },
              { l: 'Tipo II', r: 'Superponer o separar dos tramos (dos cruces)' },
              { l: 'Tipo III', r: 'Deslizar un tramo por arriba o por abajo de un cruce' }
            ],
            explain: '<p>El teorema de Reidemeister dice que con estos tres movimientos (más deformaciones del plano) se pasa entre <b>cualquier</b> par de diagramas del mismo nudo. Así, para probar que algo es invariante alcanza con ver que no cambia con estos tres movimientos.</p>' },

          { id: 'nudos-5-06', type: 'steps',
            q: 'Vamos a probar que el trébol <b>no</b> es el nudo trivial usando la tricoloreabilidad.',
            steps: [
              { q: 'El diagrama estándar del trébol tiene 3 cruces y 3 tramos. Si pintás cada tramo de un color distinto, ¿en cada cruce aparecen los 3 colores?', choices: ['Sí', 'No'], a: 0, explain: 'En cada cruce se encuentran los tres tramos, que tienen los tres colores distintos: se cumple la regla.' },
              { q: '¿Usaste al menos 2 colores?', choices: ['Sí', 'No'], a: 0, explain: 'Usaste 3.' },
              { q: 'Entonces, ¿el trébol es tricoloreable?', choices: ['Sí', 'No'], a: 0, explain: 'Cumple las dos condiciones.' },
              { q: 'El diagrama de la circunferencia tiene un solo tramo. ¿Se puede pintar con al menos 2 colores?', choices: ['Sí', 'No'], a: 1, explain: 'Un solo tramo lleva un solo color: no es tricoloreable.' },
              { q: 'Como la tricoloreabilidad es un invariante, ¿el trébol puede ser equivalente al trivial?', choices: ['Sí', 'No'], a: 1, explain: 'Tienen distinto invariante ⇒ son nudos distintos. El trébol está realmente anudado.' }
            ],
            explain: '<p>Este es el argumento clásico. Lo que lo hace válido es que la tricoloreabilidad no cambia con los movimientos de Reidemeister.</p>' },

          { id: 'nudos-5-07', type: 'classify',
            q: '¿Esta afirmación habla del nudo en <b>sentido práctico</b> o en <b>sentido matemático</b>?',
            cats: ['Sentido práctico (cuerdas)', 'Sentido matemático'],
            items: [
              { t: 'El as de guía se deshace fácil después de cargarlo.', c: 0, why: 'Habla de uso, carga y desatado.' },
              { t: 'El trébol no es equivalente a su imagen en el espejo.', c: 1, why: 'Quiralidad: propiedad topológica.' },
              { t: 'Todo nudo debilita la cuerda.', c: 0, why: 'Propiedad física del material.' },
              { t: 'No existe nudo no trivial con 2 cruces.', c: 1, why: 'Resultado sobre diagramas e invariantes.' },
              { t: 'El ballestrinque puede deslizarse si el poste gira.', c: 0, why: 'Fricción y carga: física.' },
              { t: 'Dos nudos son equivalentes si uno se deforma en el otro sin cortar.', c: 1, why: 'Definición topológica.' }
            ],
            explain: '<p>El sentido práctico habla de <b>fricción, carga, material y uso</b>; el matemático, de <b>forma</b> sin grosor ni fricción. Comparten intuición (y nombres como "ocho"), pero responden preguntas distintas.</p>' },

          { id: 'nudos-5-08', type: 'tf',
            q: 'Marcá V o F.',
            statements: [
              { t: 'Si cerrás un nudo simple de cuerda pegando los extremos, obtenés el trébol.', ok: true, why: 'El nudo simple tiene 3 cruces y al cerrarlo da el trébol.' },
              { t: 'El nudo ocho matemático es tricoloreable.', ok: false, why: 'No lo es; por eso este invariante no alcanza para distinguirlo del trivial (hay que usar otros).' },
              { t: 'El nudo ocho es equivalente a su imagen especular.', ok: true, why: 'Es anfiquiral, a diferencia del trébol.' },
              { t: 'Que un nudo no sea tricoloreable prueba que es trivial.', ok: false, why: 'No: el nudo ocho no es tricoloreable y no es trivial. Un invariante igual no prueba nada.' },
              { t: 'Un enlace puede tener componentes que no están anudadas individualmente pero no se pueden separar.', ok: true, why: 'Ejemplo: el enlace de Hopf (dos circunferencias simples entrelazadas).' }
            ],
            explain: '<p>El nudo ocho es el ejemplo perfecto de por qué hace falta más de un invariante.</p>' },

          E('5-09', 'Explicale a alguien que sabe hacer nudos marineros qué estudia la teoría matemática de nudos y en qué se diferencia de lo que él hace. Incluí el trébol y la idea de invariante.',
            [
              'Define nudo matemático como curva cerrada sin autointersecciones (sin extremos) y explica por qué con extremos todo se desarma',
              'Define equivalencia como deformación sin cortar ni atravesar',
              'Usa el puente: nudo simple con extremos pegados = trébol (o ocho → nudo ocho)',
              'Explica invariante (número de cruces, tricoloreabilidad) y su lógica (distinto ⇒ distintos)',
              'Contrasta con el sentido práctico: allí importan fricción, carga, material y facilidad para desatar'
            ],
            '<p>Vos hacés nudos en una cuerda con dos extremos: te importa que aguanten, que no se aflojen y que después se puedan desatar. Un matemático pega los extremos: un <b>nudo</b> para él es una <b>curva cerrada en el espacio que no se corta a sí misma</b>. Sin extremos, ya no se puede "desatar"; solo se puede deformar sin cortar ni hacer pasar la curva por sí misma, y la pregunta es: <b>¿esto se puede deformar hasta una circunferencia común (el nudo trivial) o no?</b></p><p>Si hacés tu nudo simple y pegás los extremos, obtenés el <b>trébol</b>, el nudo más sencillo de verdad: su dibujo mínimo tiene <b>3 cruces</b>. ¿Cómo sabemos que no se puede desenredar? Con un <b>invariante</b>: algo que no cambia al deformar. Por ejemplo, el trébol se puede pintar con 3 colores siguiendo cierta regla en los cruces y la circunferencia no; como esa propiedad no cambia al deformar, son distintos.</p><p>A él no le importan la fricción, la carga ni el material; a vos sí. Comparten la intuición y algunos nombres (tu nudo de ocho, cerrado, es el "nudo ocho" de las tablas).</p>',
            ['Definición → por qué cerrar → trébol → invariante → contraste.'])
        ]
      }
    ],

    exam: {
      title: 'Simulacro: nudos prácticos y teoría',
      minutes: 25,
      pick: 15,
      types: ['mc', 'tf', 'match', 'classify', 'order'],
      note: 'Mezcla de uso práctico y teoría. No evalúa escalada ni rescate: eso se aprende en cursos certificados.'
    }
  });
})();
