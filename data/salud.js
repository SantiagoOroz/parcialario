/* Salud y primeros auxilios: lo que conviene saber ANTES de necesitarlo.
   Criterios generales de primeros auxilios para personas sin formación sanitaria (no reemplaza un curso práctico ni la consulta médica). */
UTN.addSubject({
  id: 'salud',
  name: 'Salud y primeros auxilios',
  short: 'Salud',
  color: 'cn',
  blurb: 'Qué hacer en una emergencia (RCP, atragantamiento, quemaduras, ACV), cómo usar bien los medicamentos, comer con criterio y cuidar tu salud mental.',
  stages: [
  {
    id: 'salud-1', title: 'Ante una emergencia: proteger, avisar, socorrer', level: 1, req: [],
    lesson: `
<p>En una emergencia, el orden importa: <b>P-A-S</b>.</p>
<ol>
<li><b>Proteger</b>: primero tu seguridad y la de la víctima (tránsito, fuego, electricidad, gas). Un segundo herido no ayuda a nadie.</li>
<li><b>Avisar</b>: llamar a emergencias cuanto antes. En gran parte del país: <b>107</b> emergencias médicas, <b>911</b> emergencias en general/policía, <b>100</b> bomberos. Pueden variar por provincia: agendá los de tu ciudad hoy.</li>
<li><b>Socorrer</b>: hacer lo que sepas hacer bien, sin agravar la situación.</li>
</ol>
<h3>Qué decir al llamar</h3>
<p><b>Dónde</b> estás (dirección exacta, entre calles, referencias), <b>qué pasó</b>, <b>cuántas personas</b> y en qué estado (¿responde?, ¿respira?). No cortes primero: el operador puede guiarte paso a paso. Si hay más gente, pedile a alguien concreto que llame ("vos, la de campera roja, llamá al 107").</p>
<h3>Evaluar a una persona caída</h3>
<ul>
<li>¿<b>Responde</b>? Hablale fuerte y tocale los hombros.</li>
<li>¿<b>Respira normalmente</b>? Mirá el pecho hasta 10 segundos. Boqueadas aisladas <b>no</b> son respiración normal.</li>
<li>No responde y no respira normal → posible <b>paro cardíaco</b>: llamá y empezá RCP (tema siguiente).</li>
<li>No responde pero respira normal → ponela en <b>posición lateral de seguridad</b> (de costado, cabeza levemente hacia atrás) para que no se ahogue con vómito, y vigilá que siga respirando.</li>
</ul>
<p>No muevas a alguien con posible lesión de columna (caída de altura, choque) salvo que corra peligro donde está.</p>`,
    exercises: [
      { id: 'sal1-01', type: 'order', q: 'Ordená los pasos ante un accidente en la calle.',
        lines: ['Verificar que el lugar sea seguro para vos', 'Ver si la persona responde', 'Ver si respira normalmente', 'Llamar a emergencias (o pedir a alguien concreto que llame)', 'Ayudar según lo que encontraste'],
        explain: 'P-A-S: proteger, avisar, socorrer. Si no responde y no respira, la llamada y la RCP van lo antes posible.' },
      { id: 'sal1-02', type: 'mc', q: 'Al llamar a emergencias, ¿qué es lo primero que tenés que poder decir?',
        options: [
          { t: 'Dónde estás, con la mayor precisión posible.', ok: true, why: 'Si se corta la llamada, al menos saben adónde ir.' },
          { t: 'Tu nombre completo y DNI.', ok: false, why: 'Te lo pueden pedir, pero lo urgente es la ubicación.' },
          { t: 'Qué opinás de lo que pasó.', ok: false, why: 'No ayuda.' },
          { t: 'Nada: cortás apenas atienden para no perder tiempo.', ok: false, why: 'El operador te puede guiar; no cortes primero.' }
        ],
        explain: 'Ubicación, qué pasó, cuántos, estado. Y no cortes hasta que te lo indiquen.' },
      { id: 'sal1-03', type: 'classify', q: 'La persona está en el piso. ¿Qué corresponde?', cats: ['Empezar RCP y llamar', 'Posición lateral de seguridad y vigilar', 'Hablarle, acompañar y evaluar'],
        items: [
          { t: 'No responde y no respira (o solo da boqueadas)', c: 0, why: 'Es un paro cardíaco hasta que se demuestre lo contrario.' },
          { t: 'No responde pero respira normalmente', c: 1, why: 'De costado no se ahoga si vomita.' },
          { t: 'Está consciente, habla y dice que se mareó', c: 2, why: 'Evaluar qué pasó y si hace falta llamar.' }
        ],
        explain: 'Dos preguntas definen qué hacer: ¿responde? ¿respira normal?' },
      { id: 'sal1-04', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'Si hay riesgo eléctrico, primero hay que cortar la corriente antes de tocar a la víctima.', ok: true, why: 'Si no, podés electrocutarte también.' },
          { t: 'Unas boqueadas aisladas cuentan como respiración normal.', ok: false, why: 'Son típicas del paro cardíaco: hay que empezar RCP.' },
          { t: 'Es mejor gritar "¡que alguien llame!" que pedírselo a una persona concreta.', ok: false, why: 'Cuando se le pide a todos, cada uno supone que llamará otro.' },
          { t: 'A una persona con posible lesión de columna no conviene moverla salvo peligro inminente.', ok: true, why: 'Moverla mal puede causar daño permanente.' }
        ],
        explain: 'Es el "efecto espectador": señalar a alguien concreto rompe la parálisis del grupo.' },
      { id: 'sal1-05', type: 'match', q: 'Uní cada número con su servicio (los más comunes en Argentina).',
        pairs: [
          { l: '107', r: 'Emergencias médicas' },
          { l: '911', r: 'Emergencias / policía' },
          { l: '100', r: 'Bomberos' },
          { l: '0800-333-0160', r: 'Centro Nacional de Intoxicaciones' }
        ],
        explain: 'Pueden variar según la provincia: buscá los de tu ciudad y guardalos en el teléfono.' },
      { id: 'sal1-06', type: 'mc', q: '¿Para qué sirve la posición lateral de seguridad?',
        options: [
          { t: 'Para que una persona inconsciente que respira no se ahogue con su lengua o con vómito.', ok: true, why: 'La vía aérea queda libre y los líquidos salen por la boca.' },
          { t: 'Para hacer RCP más cómodo.', ok: false, why: 'La RCP se hace boca arriba sobre superficie dura.' },
          { t: 'Para que la persona se despierte más rápido.', ok: false, why: 'No acelera nada.' },
          { t: 'Para cualquier persona consciente.', ok: false, why: 'Es para quien está inconsciente y respira.' }
        ],
        explain: 'Una vez en esa posición, seguí controlando que respire hasta que llegue ayuda.' }
    ]
  },
  {
    id: 'salud-2', title: 'Paro cardíaco: RCP y desfibrilador (DEA)', level: 2, req: ['salud-1'],
    lesson: `
<p>En un <b>paro cardíaco</b> el corazón deja de bombear: la persona cae, no responde y no respira normalmente. Sin ayuda, el cerebro empieza a dañarse en pocos minutos, y cada minuto sin RCP reduce mucho la probabilidad de sobrevivir. <b>Cualquier RCP es mejor que ninguna</b>.</p>
<h3>Cómo hacer RCP en un adulto</h3>
<ol>
<li>Llamá a emergencias (altavoz) y pedí que alguien busque un <b>DEA</b> (desfibrilador externo automático).</li>
<li>Persona boca arriba sobre superficie firme.</li>
<li>Talón de una mano en el <b>centro del pecho</b>, la otra encima, brazos rectos.</li>
<li>Compresiones de <b>5 a 6 cm</b> de profundidad, a un ritmo de <b>100 a 120 por minuto</b>, dejando que el pecho vuelva entre cada una y con las menores pausas posibles.</li>
<li>Si no sabés o no querés dar ventilaciones, hacé <b>solo compresiones</b>. Si estás entrenado: 30 compresiones y 2 ventilaciones.</li>
<li>Seguí hasta que llegue la ayuda, llegue un DEA, la persona reaccione o no puedas más (si hay otra persona, túrnense cada 2 minutos).</li>
</ol>
<h3>El DEA</h3>
<p>Está pensado para que lo use <b>cualquier persona</b>: lo encendés y te da instrucciones por voz. Analiza el ritmo y solo descarga si corresponde. Nadie debe tocar a la víctima mientras analiza o descarga. En Argentina, la Ley 27.159 promueve tener DEA en lugares públicos y de gran concurrencia.</p>
<div class="tip">Leer esto no alcanza: un curso de RCP de dos horas (hay muchos gratuitos) te da la práctica con muñeco que hace la diferencia.</div>`,
    exercises: [
      { id: 'sal2-01', type: 'steps', q: 'Ritmo y profundidad de las compresiones en un adulto.',
        steps: [
          { q: 'Ritmo mínimo recomendado (compresiones por minuto)', a: 100, unit: 'por min', explain: 'Entre 100 y 120 por minuto.' },
          { q: 'Ritmo máximo recomendado', a: 120, unit: 'por min', explain: 'Más rápido no deja que el corazón se llene.' },
          { q: 'A 110 por minuto, ¿cuántas compresiones hacés en 2 minutos (antes de cambiar de reanimador)?', a: 220, unit: 'compresiones', explain: '110 · 2 = 220.' }
        ],
        explain: 'Ritmo de 100–120, profundidad de 5–6 cm, dejar que el pecho vuelva y no parar.' },
      { id: 'sal2-02', type: 'order', q: 'Ordená qué hacer ante un adulto que cae y no responde ni respira normal.',
        lines: ['Llamar a emergencias y pedir un DEA', 'Ponerlo boca arriba sobre superficie firme', 'Manos en el centro del pecho', 'Comprimir fuerte y rápido sin parar', 'Cuando llega el DEA, encenderlo y seguir sus instrucciones'],
        explain: 'Las compresiones mantienen algo de sangre llegando al cerebro hasta que el DEA o los profesionales puedan revertir el paro.' },
      { id: 'sal2-03', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'Si no sabés hacer ventilaciones, hacer solo compresiones sirve.', ok: true, why: 'La RCP solo con manos es eficaz en los primeros minutos de un paro en adultos.' },
          { t: 'El DEA solo lo pueden usar médicos.', ok: false, why: 'Está diseñado para cualquier persona: da instrucciones por voz.' },
          { t: 'El DEA descarga siempre, aunque no haga falta.', ok: false, why: 'Analiza el ritmo y solo descarga si corresponde.' },
          { t: 'Hay que evitar interrumpir las compresiones.', ok: true, why: 'Cada pausa hace caer la presión que generaste.' }
        ],
        explain: 'El mayor error es no hacer nada por miedo a hacerlo mal.' },
      { id: 'sal2-04', type: 'mc', q: '¿Dónde van las manos para las compresiones en un adulto?',
        options: [
          { t: 'En el centro del pecho, sobre la mitad inferior del esternón.', ok: true, why: 'Ahí se comprime el corazón entre el esternón y la columna.' },
          { t: 'Sobre el lado izquierdo, donde se siente el corazón.', ok: false, why: 'El punto correcto es el centro del pecho.' },
          { t: 'En el abdomen.', ok: false, why: 'No comprime el corazón y puede dañar órganos.' },
          { t: 'En el cuello.', ok: false, why: 'Nunca.' }
        ],
        explain: 'Talón de la mano en el centro del pecho, la otra encima, brazos rectos y hombros sobre las manos.' },
      { id: 'sal2-05', type: 'mc', q: 'Tenés miedo de romperle una costilla al hacer RCP. ¿Qué conviene saber?',
        options: [
          { t: 'Puede pasar, pero una costilla se cura; sin RCP la persona en paro muere. Seguí.', ok: true, why: 'El beneficio supera largamente el riesgo.' },
          { t: 'Si se rompe una costilla, hay que parar.', ok: false, why: 'Parar es mucho peor.' },
          { t: 'Hay que comprimir suave para no lastimar.', ok: false, why: 'Compresiones suaves no mueven sangre.' },
          { t: 'Nunca pasa.', ok: false, why: 'Puede pasar, sobre todo en personas mayores.' }
        ],
        explain: 'En paro cardíaco, la persona ya está clínicamente muerta: solo podés mejorar su situación.' },
      { id: 'sal2-06', type: 'mc', q: 'Una persona en paro hace boqueadas cada tanto. ¿Qué significa?',
        options: [
          { t: 'Que sigue en paro: las boqueadas no son respiración normal; hay que hacer RCP.', ok: true, why: 'Se llaman respiraciones agónicas y son frecuentes al inicio del paro.' },
          { t: 'Que está respirando y no hace falta hacer nada.', ok: false, why: 'Es un error muy común que demora la RCP.' },
          { t: 'Que hay que darle agua.', ok: false, why: 'Nunca dar líquidos a alguien inconsciente.' },
          { t: 'Que hay que ponerlo sentado.', ok: false, why: 'Va boca arriba para la RCP.' }
        ],
        explain: 'Ante la duda (no responde y no respira normal), empezá RCP.' }
    ]
  },
  {
    id: 'salud-3', title: 'Atragantamiento, hemorragias y quemaduras', level: 1, req: ['salud-1'],
    lesson: `
<h3>Atragantamiento (adulto o niño grande)</h3>
<ul>
<li>Si <b>tose con fuerza</b> o puede hablar: alentalo a seguir tosiendo y no le pegues ni le des agua.</li>
<li>Si <b>no puede toser, hablar ni respirar</b> (suele llevarse las manos al cuello): alterná <b>5 golpes firmes en la espalda</b>, entre los omóplatos, con el cuerpo inclinado hacia adelante, y <b>5 compresiones abdominales</b> (maniobra de Heimlich: desde atrás, puño arriba del ombligo, tirones hacia adentro y arriba). Repetí hasta que salga.</li>
<li>Si pierde el conocimiento: llamá a emergencias y empezá RCP.</li>
<li>En <b>bebés</b> no se hacen compresiones abdominales: se alternan 5 golpes en la espalda y 5 compresiones en el pecho.</li>
</ul>
<h3>Hemorragias</h3>
<p>Presión <b>directa y firme</b> sobre la herida con una gasa o tela limpia, sin soltar para "ver cómo va". Si se empapa, poné más encima. No saques objetos clavados (sujetalos para que no se muevan). El <b>torniquete</b> es solo para sangrados masivos de brazos o piernas que no se controlan con presión: se coloca arriba de la herida, muy ajustado, y se anota la hora.</p>
<h3>Quemaduras</h3>
<ul>
<li>Enfriá con <b>agua corriente fresca (no helada) durante unos 20 minutos</b>.</li>
<li>Sacá anillos, relojes y ropa que no esté pegada antes de que se hinche.</li>
<li><b>No</b> pongas hielo, manteca, aceite, pasta dental ni cremas caseras; no revientes las ampollas.</li>
<li>Cubrí con film transparente o un apósito limpio.</li>
<li>Consultá si es grande, profunda, en cara, manos, genitales o articulaciones, o si es eléctrica o química.</li>
</ul>`,
    exercises: [
      { id: 'sal3-01', type: 'mc', q: 'En un restaurante, alguien se atraganta pero <b>tose con fuerza</b> y puede hablar. ¿Qué hacés?',
        options: [
          { t: 'Lo aliento a seguir tosiendo y me quedo atento por si empeora.', ok: true, why: 'La tos fuerte es el mecanismo más eficaz.' },
          { t: 'Le hago la maniobra de Heimlich de inmediato.', ok: false, why: 'Solo si no puede toser, hablar ni respirar.' },
          { t: 'Le doy agua.', ok: false, why: 'Puede empeorar la obstrucción.' },
          { t: 'Le meto los dedos en la boca a ciegas.', ok: false, why: 'Podés empujar el objeto más adentro.' }
        ],
        explain: 'Obstrucción parcial (tose) → toser. Obstrucción completa (no puede toser ni hablar) → golpes en la espalda y compresiones abdominales.' },
      { id: 'sal3-02', type: 'order', q: 'Atragantamiento completo en un adulto consciente: ordená la secuencia.',
        lines: ['Preguntar "¿te estás atragantando?" y ver que no puede toser ni hablar', 'Inclinarlo hacia adelante y dar 5 golpes en la espalda', 'Si no sale, 5 compresiones abdominales (Heimlich)', 'Alternar 5 y 5 hasta que salga', 'Si pierde el conocimiento, llamar y empezar RCP'],
        explain: 'Es el protocolo que enseñan la mayoría de los cursos para legos.' },
      { id: 'sal3-03', type: 'classify', q: 'Quemadura con agua hirviendo en el antebrazo: ¿qué se hace y qué no?', cats: ['Correcto', 'Incorrecto'],
        items: [
          { t: 'Agua corriente fresca durante unos 20 minutos', c: 0, why: 'Frena el daño y calma el dolor.' },
          { t: 'Poner hielo directamente', c: 1, why: 'Puede dañar más el tejido.' },
          { t: 'Untar manteca o pasta dental', c: 1, why: 'Retienen calor y aumentan el riesgo de infección.' },
          { t: 'Sacar el reloj antes de que se hinche', c: 0, why: 'Después puede ser imposible.' },
          { t: 'Reventar las ampollas', c: 1, why: 'La ampolla protege la herida.' },
          { t: 'Cubrir con film o apósito limpio', c: 0, why: 'Protege sin pegarse.' }
        ],
        explain: 'Agua, tiempo y nada casero encima. Si es grande o en zonas delicadas, a la guardia.' },
      { id: 'sal3-04', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'Ante una herida que sangra mucho, lo primero es presión directa y firme.', ok: true, why: 'Controla la gran mayoría de las hemorragias.' },
          { t: 'Hay que sacar un cuchillo clavado para poder limpiar la herida.', ok: false, why: 'El objeto puede estar taponando un vaso: se deja y se inmoviliza.' },
          { t: 'En bebés se hace la maniobra de Heimlich igual que en adultos.', ok: false, why: 'En bebés: golpes en la espalda y compresiones en el pecho.' },
          { t: 'El torniquete es para sangrados masivos de extremidades que no paran con presión.', ok: true, why: 'Bien colocado, salva vidas en esos casos.' }
        ],
        explain: 'En hemorragias, el error más común es soltar la presión cada poco para mirar.' },
      { id: 'sal3-05', type: 'mc', q: '¿Cuándo una quemadura necesita atención médica?',
        options: [
          { t: 'Si es extensa, profunda, en cara, manos, genitales o articulaciones, o si es eléctrica o química.', ok: true, why: 'Tienen más riesgo de secuelas o de daño interno.' },
          { t: 'Nunca: todas se curan solas.', ok: false, why: 'Las graves pueden dejar secuelas o infectarse.' },
          { t: 'Solo si duele más de un día.', ok: false, why: 'Las más profundas a veces duelen menos porque destruyeron los nervios.' },
          { t: 'Solo si es por fuego.', ok: false, why: 'Las eléctricas y químicas son de las más peligrosas.' }
        ],
        explain: 'Las quemaduras eléctricas pueden parecer chicas por fuera y haber dañado mucho por dentro.' }
    ]
  },
  {
    id: 'salud-4', title: 'Señales de alarma: ACV, infarto, monóxido, convulsiones e hipotermia', level: 2, req: ['salud-1'],
    lesson: `
<p>En estas situaciones, <b>reconocer rápido y llamar ya</b> es lo que más cambia el resultado.</p>
<table>
<tr><th>Situación</th><th>Señales</th><th>Qué hacer</th></tr>
<tr><td><b>ACV</b> (accidente cerebrovascular)</td><td>De golpe: cara caída de un lado, brazo o pierna sin fuerza, habla rara o no entiende, pérdida de visión o equilibrio</td><td>Llamar ya y anotar <b>la hora</b> en que empezó: hay tratamientos que solo sirven en las primeras horas</td></tr>
<tr><td><b>Infarto</b></td><td>Dolor u opresión en el pecho que puede ir al brazo, la mandíbula o la espalda, falta de aire, sudor frío, náuseas. En mujeres y diabéticos puede ser más atípico</td><td>Llamar ya; reposo; no manejar uno mismo al hospital</td></tr>
<tr><td><b>Monóxido de carbono</b></td><td>Dolor de cabeza, mareo, náuseas, somnolencia, varias personas de la misma casa a la vez. No tiene olor ni color</td><td>Ventilar, apagar el artefacto, salir al aire libre y llamar</td></tr>
<tr><td><b>Convulsión</b></td><td>Pérdida de conocimiento con sacudidas</td><td>Proteger la cabeza, apartar objetos, <b>no</b> meter nada en la boca ni sujetar; medir el tiempo; después, posición lateral. Llamar si dura más de 5 minutos, se repite o es la primera vez</td></tr>
<tr><td><b>Hipotermia</b></td><td>Temblor intenso, torpeza, confusión; si avanza, deja de temblar</td><td>Llevar a un lugar cálido, sacar ropa mojada, abrigar de a poco (tronco primero), bebidas tibias sin alcohol si está consciente</td></tr>
</table>
<p><b>Monóxido</b>: es una causa frecuente de intoxicación en invierno. Prevención: artefactos a gas revisados por gasista matriculado, rejillas de ventilación sin tapar, llama <b>azul</b> (una llama amarilla o anaranjada indica mala combustión), nunca braseros ni hornallas para calefaccionar un ambiente cerrado.</p>`,
    exercises: [
      { id: 'sal4-01', type: 'classify', q: '¿Qué situación sugiere cada conjunto de señales?', cats: ['ACV', 'Infarto', 'Monóxido de carbono', 'Hipotermia'],
        items: [
          { t: 'De golpe, la comisura de la boca cae de un lado y no puede levantar un brazo', c: 0, why: 'Signos neurológicos de un lado del cuerpo.' },
          { t: 'Opresión en el pecho que se va al brazo izquierdo, con sudor frío', c: 1, why: 'Síntomas típicos de infarto.' },
          { t: 'Toda la familia con dolor de cabeza y náuseas con la estufa prendida', c: 2, why: 'Varias personas a la vez en un ambiente cerrado: sospechar monóxido.' },
          { t: 'Después de caer al agua fría, tiembla mucho y está confuso', c: 3, why: 'Pérdida de temperatura corporal.' }
        ],
        explain: 'Reconocer el patrón te dice qué hacer y qué decir al llamar.' },
      { id: 'sal4-02', type: 'mc', q: 'Sospechás un ACV. Además de llamar, ¿qué dato es clave?',
        options: [
          { t: 'La hora exacta en que empezaron los síntomas (o la última vez que se lo vio bien).', ok: true, why: 'Define si se pueden usar tratamientos que solo sirven en las primeras horas.' },
          { t: 'Qué comió en el almuerzo.', ok: false, why: 'No cambia la decisión urgente.' },
          { t: 'Su grupo sanguíneo.', ok: false, why: 'Lo determinan en el hospital si hace falta.' },
          { t: 'Ninguno: hay que esperar a ver si se le pasa.', ok: false, why: 'Esperar es lo peor: "tiempo es cerebro".' }
        ],
        explain: 'Aunque los síntomas se vayan, hay que consultar: puede ser un aviso de un ACV mayor.' },
      { id: 'sal4-03', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'Durante una convulsión hay que meterle algo en la boca para que no se trague la lengua.', ok: false, why: 'Es un mito peligroso: puede romper dientes o lastimarte.' },
          { t: 'El monóxido de carbono tiene un olor fuerte que avisa.', ok: false, why: 'No tiene olor ni color: por eso es tan peligroso.' },
          { t: 'Una llama amarilla en una estufa a gas puede indicar mala combustión.', ok: true, why: 'Lo correcto es una llama azul; hay que hacerla revisar.' },
          { t: 'A una persona con hipotermia conviene darle alcohol para que entre en calor.', ok: false, why: 'El alcohol dilata los vasos de la piel y hace perder más calor.' }
        ],
        explain: 'Varios de estos mitos causan daño cada año.' },
      { id: 'sal4-04', type: 'order', q: 'Ordená qué hacer durante una convulsión.',
        lines: ['Apartar objetos con los que se pueda golpear', 'Proteger la cabeza (algo blando debajo)', 'Medir cuánto dura, sin sujetarla ni meter nada en la boca', 'Cuando termina, ponerla en posición lateral de seguridad', 'Llamar si dura más de 5 minutos, se repite o es la primera vez'],
        explain: 'La mayoría de las convulsiones terminan solas en pocos minutos; tu tarea es evitar golpes y controlar el tiempo.' },
      { id: 'sal4-05', type: 'mc', q: 'En invierno, en tu casa varias personas tienen dolor de cabeza y somnolencia con el calefactor prendido. ¿Qué hacés?',
        options: [
          { t: 'Abro puertas y ventanas, apago el artefacto, salgo con todos al aire libre y llamo a emergencias.', ok: true, why: 'Es la secuencia correcta ante sospecha de monóxido.' },
          { t: 'Me acuesto a dormir para que se pase.', ok: false, why: 'Dormido seguís respirando monóxido: puede ser mortal.' },
          { t: 'Tomo un analgésico.', ok: false, why: 'No resuelve la causa.' },
          { t: 'Subo el calefactor.', ok: false, why: 'Empeora el problema.' }
        ],
        explain: 'Un detector de monóxido es barato y salva vidas, sobre todo donde se calefacciona mucho.' },
      { id: 'sal4-06', type: 'mc', q: 'Alguien tiene dolor de pecho opresivo hace 15 minutos. ¿Qué conviene?',
        options: [
          { t: 'Llamar a emergencias, dejarlo en reposo y no dejar que maneje.', ok: true, why: 'Puede ser un infarto; la atención temprana salva músculo cardíaco.' },
          { t: 'Esperar unas horas a ver si se pasa.', ok: false, why: 'En un infarto, cada minuto cuenta.' },
          { t: 'Que haga ejercicio para "destrabar" el pecho.', ok: false, why: 'Aumenta la demanda del corazón.' },
          { t: 'Que maneje él solo hasta la guardia.', ok: false, why: 'Si empeora al volante, el riesgo es enorme.' }
        ],
        explain: 'Ante la duda, llamá: es mucho mejor una falsa alarma que llegar tarde.' }
    ]
  },
  {
    id: 'salud-5', title: 'Medicamentos: usarlos bien', level: 1, req: [],
    lesson: `
<h3>Lo básico del prospecto</h3>
<ul>
<li><b>Principio activo</b> (la sustancia que actúa) ≠ <b>marca</b>. Distintas marcas pueden tener el mismo principio activo: en Argentina la receta debe indicar el nombre genérico, así podés elegir la opción más barata.</li>
<li>Respetá <b>dosis</b>, <b>intervalo</b> entre tomas y <b>dosis máxima diaria</b>. "De venta libre" no significa "inofensivo".</li>
</ul>
<h3>Los más usados</h3>
<ul>
<li><b>Paracetamol</b>: dolor y fiebre. En exceso daña el <b>hígado</b> (más con alcohol). Cuidado: muchos antigripales ya lo traen; si los combinás, podés pasarte de la dosis sin darte cuenta.</li>
<li><b>Ibuprofeno, diclofenac, aspirina</b> (antiinflamatorios no esteroideos, AINE): pueden irritar el estómago y dañar el riñón. No combines dos AINE entre sí.</li>
<li><b>Antibióticos</b>: solo con receta y solo contra <b>bacterias</b>. No sirven para resfrío, gripe ni la mayoría de los dolores de garganta, que son virales. Tomalos como te los indicaron. Usarlos mal crea <b>bacterias resistentes</b>, uno de los grandes problemas de salud del mundo.</li>
<li><b>Sedantes y ansiolíticos</b> (por ejemplo, benzodiacepinas): nunca con alcohol; generan dependencia; solo con indicación médica.</li>
</ul>
<h3>Buenas prácticas</h3>
<p>No uses medicamentos recetados a otra persona; avisá a médicos y farmacéuticos todo lo que tomás (incluidos suplementos y yuyos: también interactúan); revisá el vencimiento; guardalos fuera del alcance de chicos. El farmacéutico es un profesional al que podés consultar gratis.</p>`,
    exercises: [
      { id: 'sal5-01', type: 'mc', q: 'Tenés gripe y te ofrecen un antibiótico que le sobró a un familiar. ¿Qué hacés?',
        options: [
          { t: 'No lo tomo: la gripe es viral, el antibiótico no sirve y aumenta la resistencia bacteriana.', ok: true, why: 'Además, nunca conviene tomar medicación recetada a otra persona.' },
          { t: 'Lo tomo, así se me pasa más rápido.', ok: false, why: 'No acelera la curación de una infección viral.' },
          { t: 'Tomo la mitad de la caja para no exagerar.', ok: false, why: 'Sigue sin servir y suma riesgo.' },
          { t: 'Lo tomo junto con un antigripal.', ok: false, why: 'No tiene sentido para un virus.' }
        ],
        explain: 'Si tenés síntomas que no mejoran o empeoran, consultá: el médico decide si hay una infección bacteriana.' },
      { id: 'sal5-02', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'Muchos antigripales contienen paracetamol.', ok: true, why: 'Por eso combinarlos con paracetamol suelto puede superar la dosis segura.' },
          { t: 'Un medicamento de venta libre no puede hacer daño.', ok: false, why: 'En exceso o combinado, cualquiera puede dañar.' },
          { t: 'El paracetamol en exceso puede dañar el hígado.', ok: true, why: 'Es una causa frecuente de intoxicación.' },
          { t: 'Combinar ibuprofeno con diclofenac potencia el efecto sin riesgos.', ok: false, why: 'Son dos AINE: se suman los riesgos para estómago y riñón.' }
        ],
        explain: 'Leé el principio activo de todo lo que tomás, no solo la marca.' },
      { id: 'sal5-03', type: 'match', q: 'Uní cada medicamento o grupo con su riesgo principal.',
        pairs: [
          { l: 'Paracetamol en exceso', r: 'Daño hepático' },
          { l: 'Antiinflamatorios (AINE)', r: 'Irritación del estómago y daño renal' },
          { l: 'Antibióticos mal usados', r: 'Bacterias resistentes' },
          { l: 'Benzodiacepinas con alcohol', r: 'Depresión respiratoria y sedación peligrosa' }
        ],
        explain: 'Conocer el riesgo principal de lo que más usás evita los errores más comunes.' },
      { id: 'sal5-04', type: 'steps', q: 'Un prospecto de paracetamol de 500 mg dice: 1 comprimido cada 6 horas, sin superar <b>3 g por día</b>. Además, tomás un antigripal que trae 500 mg de paracetamol por sobre, dos veces al día.',
        steps: [
          { q: '¿Cuántos mg de paracetamol tomás con 4 comprimidos?', a: 2000, unit: 'mg', explain: '4 · 500 = 2000 mg.' },
          { q: '¿Cuántos mg suma el antigripal en el día?', a: 1000, unit: 'mg', explain: '2 · 500 = 1000 mg.' },
          { q: 'Total diario en gramos', a: 3, tol: 0.01, unit: 'g', explain: '2000 + 1000 = 3000 mg = 3 g: ya estás en el límite de ese prospecto sin darte cuenta.' }
        ],
        explain: 'Sumá el principio activo de todos los productos. Si tenés dudas, preguntá en la farmacia.' },
      { id: 'sal5-05', type: 'mc', q: '¿Qué es un medicamento <b>genérico</b>?',
        options: [
          { t: 'Uno con el mismo principio activo, dosis y forma que el de marca, generalmente más barato.', ok: true, why: 'Lo que actúa es el principio activo.' },
          { t: 'Uno que sirve para cualquier enfermedad.', ok: false, why: 'No: "genérico" se refiere al nombre del principio activo.' },
          { t: 'Uno sin principio activo.', ok: false, why: 'Eso sería un placebo.' },
          { t: 'Uno de menor calidad por definición.', ok: false, why: 'Debe cumplir los mismos requisitos.' }
        ],
        explain: 'Pedir por principio activo te deja comparar precios entre marcas.' },
      { id: 'sal5-06', type: 'classify', q: '¿Buena o mala práctica?', cats: ['Buena práctica', 'Mala práctica'],
        items: [
          { t: 'Contarle al médico qué suplementos y yuyos tomás', c: 0, why: 'También pueden interactuar.' },
          { t: 'Usar el antibiótico que le recetaron a tu hermano', c: 1, why: 'Otra persona, otra infección, otra dosis.' },
          { t: 'Consultar al farmacéutico si dos productos se pueden combinar', c: 0, why: 'Es su especialidad.' },
          { t: 'Tomar el doble de dosis porque duele mucho', c: 1, why: 'Sube el riesgo sin garantizar más alivio.' },
          { t: 'Guardar los remedios fuera del alcance de los chicos', c: 0, why: 'Las intoxicaciones infantiles son frecuentes.' }
        ],
        explain: 'La mayoría de los problemas con medicamentos vienen de combinaciones y dosis, no del medicamento en sí.' }
    ]
  },
  {
    id: 'salud-6', title: 'Alimentación: qué dice la evidencia', level: 1, req: [],
    lesson: `
<p>No hace falta seguir una dieta de moda: la evidencia sobre comer bien es bastante estable. Las <b>Guías Alimentarias para la Población Argentina</b> resumen lo principal:</p>
<ul>
<li>La base: <b>verduras, frutas, legumbres</b> y cereales integrales. Una referencia práctica: que la mitad del plato sean verduras.</li>
<li><b>Agua</b> como bebida principal (unos 2 litros por día, más si hace calor o hacés ejercicio).</li>
<li>Reducir la <b>sal</b> (la OMS recomienda menos de 5 g por día; la mayor parte viene de productos procesados, no del salero) y el <b>azúcar agregado</b> (gaseosas, jugos, golosinas).</li>
<li>Limitar los <b>ultraprocesados</b>: productos industriales con muchos ingredientes que no usarías en tu cocina.</li>
<li>Proteínas variadas: legumbres, huevo, lácteos, pescado, carnes (las procesadas, como fiambres y embutidos, con moderación).</li>
</ul>
<h3>Leer etiquetas</h3>
<p>Por la <b>Ley de Etiquetado Frontal</b> (27.642), los productos llevan <b>octógonos negros</b> cuando tienen "EXCESO EN AZÚCARES", "GRASAS SATURADAS", "GRASAS TOTALES", "SODIO" o "CALORÍAS", y leyendas como "CONTIENE EDULCORANTES" o "CONTIENE CAFEÍNA". Menos sellos suele ser mejor opción. En la lista de <b>ingredientes</b>, el primero es el que más hay.</p>
<h3>Mitos frecuentes</h3>
<p>Los productos "detox" no desintoxican nada (eso lo hacen el hígado y los riñones). "Natural" no significa "sano" ni "seguro". Ningún alimento solo adelgaza o "quema grasa": el peso depende del balance entre lo que comés y lo que gastás, sostenido en el tiempo.</p>`,
    exercises: [
      { id: 'sal6-01', type: 'mc', q: 'Comparás dos yogures: uno tiene el octógono "EXCESO EN AZÚCARES" y el otro ningún sello. ¿Qué te indica?',
        options: [
          { t: 'Que el primero supera el límite de azúcares que fija la ley; el segundo es, en ese aspecto, mejor opción.', ok: true, why: 'Para eso sirven los sellos: comparar rápido.' },
          { t: 'Que el primero es más natural.', ok: false, why: 'El sello habla de nutrientes en exceso, no de naturalidad.' },
          { t: 'Que los dos son iguales.', ok: false, why: 'Justamente se diferencian en eso.' },
          { t: 'Que el segundo seguro tiene edulcorantes.', ok: false, why: 'Si los tuviera, debería decir "CONTIENE EDULCORANTES".' }
        ],
        explain: 'Los sellos no dicen si algo es "bueno" o "malo" en absoluto, pero permiten comparar productos parecidos en segundos.' },
      { id: 'sal6-02', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'La mayor parte de la sal que comemos viene de productos procesados, no del salero.', ok: true, why: 'Pan, fiambres, snacks, quesos, sopas instantáneas.' },
          { t: 'Los productos "detox" eliminan toxinas que el cuerpo no puede eliminar.', ok: false, why: 'El hígado y los riñones ya hacen ese trabajo.' },
          { t: 'Si algo es "natural", es seguro.', ok: false, why: 'Muchos venenos son naturales.' },
          { t: 'En la lista de ingredientes, el primero es el que está en mayor cantidad.', ok: true, why: 'Se ordenan de mayor a menor.' }
        ],
        explain: 'Desconfiá de promesas fáciles; la evidencia sobre alimentación es más aburrida y más sólida.' },
      { id: 'sal6-03', type: 'classify', q: '¿Conviene que sea la base de tu alimentación o consumirlo con moderación?', cats: ['Base', 'Con moderación'],
        items: [
          { t: 'Verduras y frutas', c: 0, why: 'Fibra, vitaminas, minerales.' },
          { t: 'Gaseosas y jugos azucarados', c: 1, why: 'Mucho azúcar sin saciedad.' },
          { t: 'Legumbres (lentejas, garbanzos, porotos)', c: 0, why: 'Proteína, fibra y baratas.' },
          { t: 'Fiambres y embutidos', c: 1, why: 'Mucha sal y grasas; carnes procesadas.' },
          { t: 'Agua', c: 0, why: 'La mejor bebida.' },
          { t: 'Snacks y galletitas industriales', c: 1, why: 'Ultraprocesados.' }
        ],
        explain: 'No hace falta prohibir nada: importa qué es lo habitual y qué lo ocasional.' },
      { id: 'sal6-04', type: 'steps', q: 'Una lata de gaseosa de 354 ml tiene unos <b>35 g de azúcar</b>. La OMS sugiere no pasar de unos <b>50 g de azúcares libres por día</b> (y mejor menos de 25 g).',
        steps: [
          { q: '¿Qué porcentaje del límite de 50 g es una lata? (redondeá al entero)', a: 70, tol: 0.6, unit: '%', hint: '35 ÷ 50 · 100', explain: '35 ÷ 50 = 0,70 → 70 %.' },
          { q: 'Si una cucharadita de azúcar tiene unos 5 g, ¿cuántas cucharaditas tiene la lata?', a: 7, unit: 'cucharaditas', explain: '35 ÷ 5 = 7 cucharaditas.' }
        ],
        explain: 'Las bebidas azucaradas son una de las principales fuentes de azúcar agregado, y no sacian.' },
      { id: 'sal6-05', type: 'match', q: 'Uní cada sello o leyenda con lo que indica.',
        pairs: [
          { l: 'EXCESO EN SODIO', r: 'Mucha sal' },
          { l: 'EXCESO EN GRASAS SATURADAS', r: 'Grasas asociadas a riesgo cardiovascular' },
          { l: 'CONTIENE EDULCORANTES', r: 'Endulzantes no calóricos; no recomendable en niños' },
          { l: 'EXCESO EN CALORÍAS', r: 'Mucha energía por porción de 100 g o 100 ml' }
        ],
        explain: 'Los criterios se aplican sobre 100 g o 100 ml del producto (o sobre su aporte de energía), no sobre la porción.' }
    ]
  },
  {
    id: 'salud-7', title: 'Sueño, salud mental y cuándo pedir ayuda', level: 1, req: [],
    lesson: `
<p>La salud mental es salud: se puede cuidar, puede enfermarse y tiene tratamiento.</p>
<h3>Sueño</h3>
<p>Un adulto necesita en general <b>7 a 9 horas</b>. Dormir poco de forma sostenida afecta la memoria, el ánimo, las defensas y aumenta el riesgo de accidentes. Ayudan: horarios regulares, luz natural de día, poca pantalla y nada de cafeína por la tarde-noche, cuarto oscuro y fresco.</p>
<h3>Cuándo algo deja de ser "un mal momento"</h3>
<p>Estar triste, ansioso o estresado a veces es normal. Conviene consultar cuando:</p>
<ul>
<li>dura <b>más de dos semanas</b> casi todos los días,</li>
<li>interfiere con el trabajo, el estudio, las relaciones o el cuidado de uno mismo,</li>
<li>aparecen ataques de pánico, consumo para "aguantar", aislamiento o pensamientos de no querer vivir.</li>
</ul>
<p>La depresión y los trastornos de ansiedad son frecuentes y <b>tratables</b> (psicoterapia, a veces medicación). Pedir ayuda es una decisión inteligente, no una debilidad. Hay atención gratuita en hospitales y centros de salud públicos.</p>
<h3>Si alguien está en riesgo</h3>
<p>Si alguien habla de quitarse la vida, tomalo en serio. <b>Preguntar directamente</b> ("¿estás pensando en suicidarte?") no instala la idea: abre la conversación. Escuchá sin juzgar, no lo dejes solo si el riesgo es inmediato y ayudalo a contactar ayuda: emergencias (<b>107/911</b>) o el Centro de Asistencia al Suicida (<b>135</b> desde CABA y Gran Buenos Aires, <b>(011) 5275-1135</b> desde todo el país).</p>`,
    exercises: [
      { id: 'sal7-01', type: 'classify', q: '¿Es un motivo para consultar a un profesional de salud mental?', cats: ['Conviene consultar', 'Probablemente es algo pasajero'],
        items: [
          { t: 'Tres semanas sin disfrutar nada y durmiendo mal casi todos los días', c: 0, why: 'Más de dos semanas e interfiere con la vida.' },
          { t: 'Nervios el día antes de un examen', c: 1, why: 'Es una reacción normal y puntual.' },
          { t: 'Ataques de pánico que hacen evitar salir de casa', c: 0, why: 'Interfiere con la vida diaria.' },
          { t: 'Tristeza unos días después de una pelea', c: 1, why: 'Es esperable; si se prolonga, consultar.' },
          { t: 'Pensamientos frecuentes de no querer vivir', c: 0, why: 'Siempre merece consulta, y urgente si hay riesgo.' }
        ],
        explain: 'Duración, intensidad e interferencia con la vida son las tres claves.' },
      { id: 'sal7-02', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'Preguntarle a alguien si piensa en suicidarse puede darle la idea.', ok: false, why: 'La evidencia indica lo contrario: preguntar abre la conversación y suele aliviar.' },
          { t: 'La depresión es tratable.', ok: true, why: 'Con psicoterapia y, en algunos casos, medicación.' },
          { t: 'Dormir 5 horas por noche durante meses no tiene consecuencias si te acostumbrás.', ok: false, why: 'El cuerpo no se adapta: se acumula el daño en memoria, ánimo y salud.' },
          { t: 'Pedir ayuda profesional es señal de debilidad.', ok: false, why: 'Es una decisión inteligente, como ir al médico por cualquier otro problema.' }
        ],
        explain: 'Muchos mitos sobre salud mental demoran la consulta: conocerlos ayuda a vos y a otros.' },
      { id: 'sal7-03', type: 'classify', q: '¿Ayuda o perjudica al sueño?', cats: ['Ayuda', 'Perjudica'],
        items: [
          { t: 'Acostarte y levantarte a horarios parecidos', c: 0, why: 'Regula el reloj biológico.' },
          { t: 'Café o mate a las 21 h', c: 1, why: 'La cafeína dura horas en el cuerpo.' },
          { t: 'Luz natural a la mañana', c: 0, why: 'Ajusta el ritmo circadiano.' },
          { t: 'Celular en la cama hasta dormirte', c: 1, why: 'Estimula y retrasa el sueño.' },
          { t: 'Cuarto oscuro y fresco', c: 0, why: 'Condiciones ideales.' }
        ],
        explain: 'El sueño se entrena con rutina, como cualquier hábito.' },
      { id: 'sal7-04', type: 'order', q: 'Un amigo te dice que no le ve sentido a seguir viviendo. Ordená una respuesta adecuada.',
        lines: ['Tomarlo en serio y no minimizarlo', 'Preguntarle directamente si piensa en suicidarse', 'Escuchar sin juzgar ni sermonear', 'Ayudarlo a contactar ayuda profesional o una línea de asistencia', 'Si el riesgo es inmediato, no dejarlo solo y llamar a emergencias'],
        explain: 'No necesitás ser experto: escuchar, preguntar y conectar con ayuda ya hace muchísimo.' },
      { id: 'sal7-05', type: 'mc', q: '¿Cuántas horas de sueño necesita, en general, una persona adulta?',
        options: [
          { t: 'Entre 7 y 9 horas.', ok: true, why: 'Es la recomendación general para adultos.' },
          { t: 'Con 4 horas alcanza si estás motivado.', ok: false, why: 'La motivación no reemplaza el sueño.' },
          { t: '12 horas como mínimo.', ok: false, why: 'Es más de lo habitual en adultos sanos.' },
          { t: 'No importa la cantidad, solo la calidad.', ok: false, why: 'Importan las dos.' }
        ],
        explain: 'Dormir bien es de las intervenciones más baratas para la memoria y el ánimo.' }
    ]
  }
  ],
  exam: {
    title: 'Autoevaluación: salud y primeros auxilios',
    minutes: 30,
    pick: 12,
    types: ['mc', 'tf', 'classify', 'match', 'order', 'steps'],
    note: 'Emergencias, RCP, atragantamiento, quemaduras, señales de alarma, medicamentos, alimentación y salud mental.'
  }
});
