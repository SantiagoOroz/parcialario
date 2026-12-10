/* Comunicación Oral y Oratoria */
UTN.addSubject({
  id: 'pra-voz',
  name: 'Comunicación Oral',
  short: 'Com. Oral',
  color: 'pra',
  blurb: 'Dicción, respiración diafragmática, estructura del discurso y dominio de la exposición.',
  stages: [
{
    id: 'pra-1', title: 'Dicción: respirar, articular y hacer pausas', level: 1,
    lesson: `
<p>La <b>dicción</b> es la forma de pronunciar las palabras para que se entiendan bien. No se trata de hablar más rápido ni más fuerte: se trata de darle a cada sonido su lugar.</p>
<h3>Tres pilares</h3>
<table>
<tr><th>Pilar</th><th>Qué entrena</th><th>Ejercicio simple</th></tr>
<tr><td><b>Respiración</b></td><td>Tener aire suficiente y sostenerlo mientras hablás</td><td>Inhalar por la nariz contando hasta cuatro y soltar el aire despacio en "sss" contando hasta ocho</td></tr>
<tr><td><b>Articulación</b></td><td>Movimiento claro de labios, lengua y mandíbula</td><td>Repetir "pa-pe-pi-po-pu" exagerando cada sílaba</td></tr>
<tr><td><b>Pausa</b></td><td>Separar las ideas para que el oyente pueda procesarlas</td><td>Decir una frase larga y marcar un silencio antes de la idea importante</td></tr>
</table>
<p>Una regla práctica: <b>terminá las palabras</b>. Mucha gente se come la "s" final o la "d" de los participios, y el oyente tiene que adivinar. Hablar apurado tampoco ayuda: el silencio, usado a propósito, es una herramienta y no un error.</p>
<p>Las <b>muletillas</b> ("eh", "o sea", "digamos") aparecen cuando la mente quiere ganar tiempo. La solución no es llenar el hueco con más palabras, sino <b>callarse y pensar</b> un segundo. Un silencio corto se percibe como seguridad; un "eh" se percibe como duda.</p>
<p>Para practicar, grabate leyendo un texto en voz alta durante un minuto y escuchá dos cosas: si se entiende cada palabra y cuántas muletillas aparecieron. Repetí la grabación cada semana y compará.</p>
<p><i>Si notás dolor, ronquera persistente o dificultad para tragar al hablar, consultá con un fonoaudiólogo o con un médico.</i></p>`,
    exercises: [
      { id:'pra-1-01', type:'mc', q:`Querés sostener una frase larga sin quedarte sin aire. ¿Qué conviene hacer?`,
        options:[
          {t:`Tomar aire desde el pecho alto y hablar hasta que se termine.`, ok:false, why:`Respirar desde el pecho alto entrega poco aire y se gasta rápido. Conviene usar el diafragma.`},
          {t:`Respirar desde el diafragma antes de empezar la frase y planear dónde hacer pausas.`, ok:true, why:`Tomar aire de reserva y ubicar las pausas en los puntos naturales de la frase es la técnica correcta.`},
          {t:`Hablar más rápido para terminar antes de quedarte sin aire.`, ok:false, why:`Acelerar empeora la articulación y no resuelve el problema de respiración.`},
          {t:`Retener el aire mientras hablás para que la voz suene más firme.`, ok:false, why:`Retener el aire tensa la garganta: la voz suena forzada, no firme.`}],
        hints:[`Pensá de dónde sale el aire que sostiene la voz.`, `Lo que se entrena es el apoyo, no la velocidad.`],
        explain:`La base es la respiración diafragmática: el aire se toma antes de empezar la frase y la voz se apoya en él. Las pausas se planean en los puntos naturales de la oración (comas, cambios de idea), así no hace falta cortar a la mitad de una palabra.` },

      { id:'pra-1-02', type:'tf', q:`Marcá V o F sobre articulación, velocidad y pausas.`,
        statements:[
          {t:`Exagerar las sílabas en ejercicios de dicción ayuda a fortalecer el movimiento de labios y lengua.`, ok:true, why:`Exagerar el movimiento hace que el cuerpo aprenda posiciones más precisas, que después se usan al hablar normal.`},
          {t:`Hablar más rápido mejora automáticamente la claridad.`, ok:false, why:`La velocidad suele empeorar la claridad. Lo que mejora la comprensión es articular bien y pausar.`},
          {t:`Un silencio breve antes de una idea importante la hace más fácil de seguir.`, ok:true, why:`La pausa marca el cambio de tema y le da tiempo al oyente para prestar atención.`},
          {t:`Las muletillas se corrigen agregando más palabras para tapar el silencio.`, ok:false, why:`Agregar palabras reemplaza una muletilla por otra. La corrección es tolerar el silencio.`}],
        hints:[`Pensá en lo que hace un profesor cuando quiere que prestes atención.`, `Una muletilla tapa un silencio: ¿qué pasa si lo dejás existir?`],
        explain:`Exagerar la articulación entrena la musculatura; hablar rápido la pierde; la pausa es la herramienta más útil para organizar el discurso; y para las muletillas, la solución es silencio y no más palabras.` },

      { id:'pra-1-03', type:'match', q:`Uní cada concepto de dicción con su definición.`,
        pairs:[
          {l:`Muletilla`, r:`Palabra de relleno ("eh", "o sea") que aparece cuando la mente gana tiempo`},
          {l:`Articulación`, r:`Movimiento preciso de labios, lengua y mandíbula al pronunciar`},
          {l:`Diafragma`, r:`Músculo que se usa para inhalar y para sostener el aire al hablar`},
          {l:`Pausa`, r:`Silencio deliberado que separa ideas`}],
        hints:[`Empezá por el concepto que ya conocés mejor.`, `El diafragma es un músculo, no una técnica de voz.`],
        explain:`Muletilla es relleno que aparece por ansiedad o por ganar tiempo. Articulación es la precisión del movimiento de la boca. El diafragma sostiene la respiración al hablar. La pausa es un silencio intencional.` },

      { id:'pra-1-04', type:'classify', q:`Clasificá cada práctica según lo que entrena principalmente.`,
        cats:[`Respiración`, `Articulación`, `Pausa`],
        items:[
          {t:`Inhalar contando hasta cuatro antes de hablar`, c:0, why:`Es control del aire: se entrena la respiración.`},
          {t:`Pronunciar bien la "s" final de cada palabra`, c:1, why:`Es precisión de la pronunciación, es decir, articulación.`},
          {t:`Esperar un segundo antes de responder una pregunta`, c:2, why:`Es un silencio deliberado, una pausa.`},
          {t:`Repetir "pa-pe-pi-po-pu" exagerando cada sílaba`, c:1, why:`Es un ejercicio típico de articulación.`},
          {t:`Soltar el aire de forma controlada durante una frase larga`, c:0, why:`Es el control del flujo de aire que sostiene la voz.`},
          {t:`Marcar un silencio antes de la idea clave`, c:2, why:`La pausa antes de la idea clave le da peso a lo que sigue.`}],
        hints:[`Preguntate si la práctica trabaja el aire, la boca o el silencio.`, `Si el ejercicio involucra un silencio, probablemente sea pausa.`],
        explain:`La respiración trabaja el aire, la articulación trabaja la precisión de los sonidos y la pausa trabaja el silencio. Saber en qué parte del sistema actúa cada ejercicio ayuda a elegir qué practicar cuando algo no sale.` },

      { id:'pra-1-05', type:'order', lang:'plain', q:`Ordená los pasos de un calentamiento de dicción de cinco minutos.`,
        lines:[
          `Inhalá por la nariz contando hasta cuatro`,
          `Exhalá despacio en "sss" contando hasta ocho`,
          `Repetí "pa-pe-pi-po-pu" exagerando cada sílaba`,
          `Leé en voz alta una frase marcando una pausa antes de la idea clave`,
          `Grabate y escuchá si se entiende cada palabra`],
        distractors:[`Gritá la primera frase lo más fuerte que puedas`],
        hints:[`Primero se prepara el aire, después la boca, después el texto.`, `Terminá con una verificación, no con un ejercicio nuevo.`],
        explain:`El orden lógico es: preparar la respiración, después articular, después aplicar pausas en un texto real y por último verificarlo grabándote. Gritar la frase no forma parte del calentamiento: fuerza la garganta y no mejora la dicción.` },

      { id:'pra-1-06', type:'mc', q:`Querés reducir las muletillas en una presentación. ¿Cuál es el primer paso más útil?`,
        options:[
          {t:`Memorizar el discurso entero palabra por palabra.`, ok:false, why:`Memorizar no evita las muletillas: al olvidar una frase aparecen más relleno y nervios.`},
          {t:`Grabarte, detectar en qué momentos aparecen y practicar el silencio en esos puntos.`, ok:true, why:`Primero hay que saber cuándo ocurren. Después se entrena reemplazar el relleno por una pausa.`},
          {t:`Hablar con un tono más alto para que nadie note las pausas.`, ok:false, why:`El tono no reemplaza la pausa; además, forzar la voz cansa y no corrige el hábito.`},
          {t:`Agregar más palabras por frase para que el discurso suene fluido.`, ok:false, why:`Agregar palabras multiplica las oportunidades de muletilla.`}],
        hints:[`Antes de corregir un hábito, hay que observarlo.`, `La solución es una pausa, no una palabra más.`],
        explain:`Para corregir una muletilla primero hay que detectarla: grabarte es la forma más directa. Después se practica el silencio en el lugar donde aparecía el "eh". Con la práctica, la pausa reemplaza al relleno.` }
    ]
  },
  {
    id: 'pra-voz-2',
    title: 'Estructura del discurso y control del nerviosismo',
    level: 1,
    lesson: `
<p>Hablar en público no es un don innato: es una habilidad técnica entrenable.</p>
<table>
<tr><th>Etapa de la charla</th><th>Objetivo</th><th>Técnica</th></tr>
<tr><td><b>Apertura (primeros 30 seg)</b></td><td>Captar la atención inmediata; no empezar pidiendo disculpas.</td><td>Una pregunta provocadora, una estadística impactante o una anécdota concreta.</td></tr>
<tr><td><b>Cuerpo (3 puntos clave)</b></td><td>Desarrollar el mensaje sin dispersarse.</td><td>Regla de 3: la memoria retiene con facilidad tres ideas centrales bien apoyadas.</td></tr>
<tr><td><b>Cierre</b></td><td>Dejar una idea clara y memorable para llevarse a casa.</td><td>Llamado a la acción o frase síntesis potente.</td></tr>
</table>
<p><b>Fisiología del nerviosismo:</b> El temblor y la taquicardia son adrenalina. La solución física es la <b>respiración diafragmática lenta</b> (inhalar en 4 seg, exhalar en 6 seg): activa el sistema parasimpático y reduce el ritmo cardíaco.</p>`,
    exercises: [
      { id: 'pra-voz-2-01', type: 'mc', q: 'Ante la aceleración del pulso antes de una presentación, ¿cuál es la técnica corporal más efectiva?',
        options: [
          { t: 'Hacer respiraciones diafragmáticas lentas prolongando la exhalación para activar el sistema parasimpático.', ok: true, why: 'La exhalación larga envía una señal fisiológica directa al corazón para desacelerar.' },
          { t: 'Tomar tres cafés dobles seguidos.', ok: false, why: 'Aumentaría aún más la taquicardia y la ansiedad.' },
          { t: 'Contener la respiración durante un minuto.', ok: false, why: 'Genera hipoxia y más tensión.' },
          { t: 'Hablar al doble de velocidad para terminar antes.', ok: false, why: 'Dificulta la comprensión y empeora el pánico.' }
        ],
        hints: ['Bajar la activación nerviosa mediante el diafragma.'],
        explain: 'La respiración diafragmática con exhalación larga estimula el nervio vago y estabiliza el ritmo cardíaco.'
      }
    ]
  }
  ],
  exam: {
    title: 'Autoevaluación de Comunicación Oral',
    minutes: 25,
    pick: 8,
    types: ['mc', 'tf', 'classify'],
    note: 'Dicción, respiración y estructura de presentaciones.'
  }
});
UTN.addGuide('pra-voz', [
{
    id: 'pra-g-1',
    title: 'Dicción y oratoria',
    html: `
<p>La <b>dicción</b> es la base de todo lo que se dice en voz alta: si el oyente no entiende las palabras, no importa qué tan buena sea la idea. La oratoria suma a eso la estructura y la presencia de quien habla.</p>
<h3>Mecánica: aire, boca y silencio</h3>
<p>Hay tres sistemas que trabajan juntos. La <b>respiración</b> da energía a la voz; la <b>articulación</b> (labios, lengua y mandíbula) da claridad a cada sonido; y la <b>pausa</b> organiza el sentido del discurso.</p>
<table><thead><tr><th>Problema frecuente</th><th>Causa habitual</th><th>Qué probar</th></tr></thead><tbody>
<tr><td>Quedarse sin aire a mitad de frase</td><td>Respiración desde el pecho alto</td><td>Tomar aire desde el diafragma antes de empezar</td></tr>
<tr><td>Palabras que se pierden</td><td>No se terminan las sílabas finales</td><td>Ejercicios de articulación exagerada, y luego llevarlos al habla normal</td></tr>
<tr><td>Muletillas constantes</td><td>Miedo a un silencio</td><td>Grabarse, detectar los momentos y reemplazar el relleno por una pausa</td></tr>
</tbody></table>
<h3>Voz y expresividad</h3>
<p>La voz se proyecta con apoyo de aire, no con gritos. Una voz forzada cansa y pierde claridad. La <b>entonación</b> marca lo que importa: si todo suena igual, el oyente no sabe qué destacar. Variar el ritmo y el volumen de forma intencional mantiene la atención.</p>
<div class="tip">Un método simple: grabá un minuto de lectura cada semana, escuchá dos cosas (si se entiende cada palabra y cuántas muletillas hay) y compará con la semana anterior.</div>
<h3>Hablar en público</h3>
<p>Una charla es una historia con propósito: un problema, una idea y una conclusión. La estructura reduce los nervios porque sabés qué viene después. Ensayar en voz alta, incluso sin público, es la forma más efectiva de ganar soltura.</p>
<div class="warn">Si notás dolor, ronquera persistente o dificultad para tragar al hablar, consultá con un fonoaudiólogo o con un médico.</div>
`
  }
]);
