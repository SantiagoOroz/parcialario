/* Filosofía y Ética */
UTN.addSubject({
  id: 'cs-filo',
  name: 'Filosofía y Ética',
  short: 'Filosofía',
  color: 'cs',
  blurb: 'Ética normativa, teoría del conocimiento (epistemología), falacias lógicas y debate crítico.',
  stages: [
{
    id: 'cs-4', title: 'Ética: las tres grandes respuestas', level: 2,
    lesson: `
<p>La <b>ética</b> se pregunta qué debemos hacer y por qué. A lo largo de la historia de la filosofía aparecieron tres grandes respuestas, que miran el problema desde lugares distintos.</p>
<table>
<tr><th>Enfoque</th><th>Qué mira</th><th>Autor de referencia</th></tr>
<tr><td><b>Consecuencialismo</b> (utilitarismo)</td><td>Los <i>resultados</i> de la acción: una acción es correcta si produce el mayor bienestar posible.</td><td>Jeremy Bentham, John Stuart Mill</td></tr>
<tr><td><b>Deontología</b></td><td>El <i>deber</i> y las reglas: hay acciones que son correctas o incorrectas en sí mismas, sin importar sólo el resultado.</td><td>Immanuel Kant</td></tr>
<tr><td><b>Ética de la virtud</b></td><td>El <i>carácter</i> de quien actúa: qué tipo de persona nos volvemos al obrar de una manera u otra.</td><td>Aristóteles</td></tr>
</table>
<p>Cada enfoque tiene fortalezas. El consecuencialismo es sensible al sufrimiento de la gente, pero puede justificar injusticias si el balance total parece favorable. La deontología protege derechos y promesas, pero puede volverse rígida cuando dos deberes chocan. La ética de la virtud se preocupa por la persona, aunque es menos precisa para decidir casos concretos.</p>
<p>En la práctica, un dilema real suele analizarse con los tres lentes: qué pasa si decidimos esto, qué deberes tenemos, y qué haría una persona íntegra en esa situación.</p>
<div class="tip">Ejemplo: decir la verdad sobre un error que cometió un compañero. El consecuencialista pesa las consecuencias; el deontólogo pregunta si hay un deber de honestidad; el de la virtud pregunta qué clase de persona sos al callar.</div>`,
    exercises: [
      { id:'cs-4-01', type:'mc', q:'Según el <b>consecuencialismo</b> (utilitarismo), una acción es correcta cuando:',
        options:[
          {t:'Produce el mayor bienestar posible para el mayor número de personas.', ok:true, why:'Correcto: el criterio es el balance de resultados.'},
          {t:'Cumple una regla que podría valer para todos, sin importar el resultado.', ok:false, why:'Esa es la idea de Kant, es decir, la deontología.'},
          {t:'La mayoría de la gente la hace habitualmente.', ok:false, why:'Lo habitual no define lo correcto para el consecuencialismo.'},
          {t:'Expresa una virtud del carácter de quien la realiza.', ok:false, why:'Eso corresponde a la ética de la virtud.'}],
        explain:'El utilitarismo juzga las acciones por sus consecuencias. Lo central es comparar resultados y elegir el que deja más bienestar.' },
      { id:'cs-4-02', type:'mc', q:'Según Kant, el <b>imperativo categórico</b> exige:',
        options:[
          {t:'Actuar según máximas que puedan valer como ley universal, y tratar a las personas como fines en sí mismas.', ok:true, why:'Correcto: son las dos formulaciones centrales de su propuesta.'},
          {t:'Buscar la mayor cantidad posible de placer en cada decisión.', ok:false, why:'Eso es hedonismo, no la propuesta de Kant.'},
          {t:'Obedecer siempre a la costumbre de la comunidad.', ok:false, why:'Para Kant la moral no se funda en la costumbre, sino en la razón.'},
          {t:'Elegir la opción más conveniente para uno mismo.', ok:false, why:'Eso sería un egoísmo que Kant rechaza.'}],
        explain:'El imperativo categórico es un mandato de la razón que vale sin condiciones. No depende de lo que queremos ni de lo que obtenemos.' },
      { id:'cs-4-03', type:'tf', q:'Marcá V o F sobre las tres grandes respuestas éticas.',
        statements:[
          {t:'Para la ética de la virtud importa sobre todo el carácter de quien actúa.', ok:true, why:'Aristóteles se pregunta qué clase de persona se forma con cada acción.'},
          {t:'Para Kant, si mentir produce un bien grande, entonces mentir es correcto.', ok:false, why:'Para Kant el deber no se negocia con las consecuencias.'},
          {t:'El utilitarismo evalúa las acciones por sus resultados.', ok:true, why:'Es el criterio central del consecuencialismo.'},
          {t:'Las tres corrientes coinciden en la respuesta a cualquier dilema.', ok:false, why:'Justamente por sus diferencias producen respuestas distintas ante un mismo caso.'}],
        explain:'Las tres corrientes no son recetas intercambiables: parten de preguntas distintas y por eso pueden llegar a conclusiones diferentes.' },
      { id:'cs-4-04', type:'match', q:'Uní cada enfoque con la idea que lo define.',
        pairs:[
          {l:'Consecuencialismo', r:'Juzga la acción por sus resultados'},
          {l:'Deontología', r:'Juzga la acción por el deber, aunque el resultado sea malo'},
          {l:'Ética de la virtud', r:'Juzga por el carácter y la excelencia de la persona'},
          {l:'Relativismo moral', r:'Sostiene que lo correcto depende de la cultura o la época'}],
        explain:'El relativismo moral no es una de las tres respuestas clásicas: sirve de contraste, porque niega que exista un criterio ético común.' },
      { id:'cs-4-05', type:'classify', q:'Clasificá cada justificación según el enfoque al que corresponde.', cats:['Consecuencialismo','Deontología','Ética de la virtud'],
        items:[
          {t:'Elegir la opción que genera más felicidad para la mayor cantidad de personas', c:0, why:'El criterio es el balance de resultados.'},
          {t:'Cumplir una promesa aunque ya no convenga, porque es un deber', c:1, why:'El deber vale por sí mismo, con independencia de la conveniencia.'},
          {t:'Ser generoso porque así se forma una buena persona', c:2, why:'El foco está en el carácter y en la excelencia de quien actúa.'},
          {t:'Evaluar un impuesto por los beneficios sociales que produce', c:0, why:'Se juzga por sus consecuencias, no por una regla previa.'}],
        explain:'Cada justificación muestra qué mira el enfoque: resultados (consecuencialismo), deber (deontología) o carácter (virtud).' },
      { id:'cs-4-06', type:'order', lang:'plain', q:'Ordená estas obras y ideas por fecha, de la más antigua a la más reciente. Descartá lo que no corresponde.',
        lines:[
          'Aristóteles escribe la Ética a Nicómaco (siglo IV a. C.).',
          'Kant publica la Fundamentación de la metafísica de las costumbres (1785).',
          'John Stuart Mill publica El utilitarismo (1861).'],
        distractors:['Lanzamiento de la primera computadora personal de uso masivo.'],
        explain:'Aristóteles es el más antiguo, después Kant y luego Mill. Los tres son referentes de las corrientes que vimos, pero el orden importa para ubicarlos en la historia del pensamiento.' }
    ]
  },
  {
    id: 'cs-filo-2',
    title: 'Epistemología: ¿cómo sabemos lo que es verdad?',
    level: 2,
    lesson: `
<p>La <b>epistemología</b> o teoría del conocimiento estudia qué es el saber, cómo se justifica y cuáles son sus límites.</p>
<table>
<tr><th>Corriente</th><th>Fuente de conocimiento</th><th>Exponente</th></tr>
<tr><td><b>Racionalismo</b></td><td>La razón y los principios innatos previos a la experiencia. Los sentidos pueden engañar.</td><td>René Descartes («Pienso, luego existo»)</td></tr>
<tr><td><b>Empirismo</b></td><td>La experiencia sensorial y la observación empírica. La mente nace como una «tabla rasa».</td><td>John Locke, David Hume</td></tr>
<tr><td><b>Criticismo / Síntesis</b></td><td>«Los conceptos sin intuiciones son vacíos; las intuiciones sin conceptos son ciegas». La mente estructura los datos sensibles.</td><td>Immanuel Kant</td></tr>
</table>
<p><b>Triángulo del conocimiento clásico:</b> Creencia Verdadera y Justificada. Para saber algo: 1) tenés que creerlo, 2) debe ser verdad en los hechos, y 3) tenés que tener buenas razones (justificación).</p>`,
    exercises: [
      { id: 'cs-filo-2-01', type: 'classify', q: 'Clasificá cada afirmación según la postura epistemológica predominante.',
        cats: ['Racionalismo', 'Empirismo'],
        items: [
          { t: 'Nuestra mente al nacer es una hoja en blanco donde escribe la experiencia sensorial', c: 1, why: 'Metáfora clásica de la tabula rasa de Locke.' },
          { t: 'Las verdades de la geometría y la lógica se deducen por pura razón sin medir con regla', c: 0, why: 'Conocimiento a priori independiente de la experiencia sensible.' },
          { t: 'Si no lo puedo ver, tocar, medir o registrar en laboratorio, no hay conocimiento válido', c: 1, why: 'Empirismo estricto.' },
          { t: 'Puedo dudar de todos mis sentidos porque a veces sufro ilusiones ópticas', c: 0, why: 'La duda metódica cartesiana desconfía de los sentidos.' }
        ],
        hints: ['Razón pura vs experiencia de los sentidos.'],
        explain: 'Racionalistas confían en la deducción lógica. Empiristas fundamentan el conocimiento en los sentidos.'
      }
    ]
  },
  {
    id: 'cs-filo-3',
    title: 'Falacias lógicas y sesgos de razonamiento',
    level: 1,
    lesson: `
<p>Una <b>falacia</b> es un argumento que parece válido pero contiene un error de razonamiento lógico. Conocerlas protege nuestro propio pensamiento.</p>
<table>
<tr><th>Falacia</th><th>Mecanismo tramposo</th><th>Ejemplo</th></tr>
<tr><td><b>Ad hominem</b></td><td>Atacar a la persona que habla en vez de refutar su idea.</td><td>«Tu propuesta sobre energía solar no sirve porque vos sos muy joven».</td></tr>
<tr><td><b>Hombre de paja</b></td><td>Deformar o exagerar el argumento del otro para que sea fácil atacarlo.</td><td>«Decís que regulemos el tránsito, o sea que querés prohibir salir a la calle».</td></tr>
<tr><td><b>Falso dilema</b></td><td>Presentar solo dos opciones extremas ignorando alternativas intermedias.</td><td>«O estás 100% de acuerdo con este plan, o querés que todo colapse».</td></tr>
<tr><td><b>Apelación a la autoridad</b></td><td>Pretender que algo es verdad solo porque lo dice alguien famoso o prestigioso en otro campo.</td><td>«Este actor dice que esta vitamina cura el insomnio».</td></tr>
<tr><td><b>Causa falsa (Post hoc)</b></td><td>Asumir que porque B ocurrió después de A, A causó B.</td><td>«Cantó el gallo y salió el sol, por lo tanto el gallo hace salir el sol».</td></tr>
</table>`,
    exercises: [
      { id: 'cs-filo-3-01', type: 'match', q: 'Identificá qué falacia se está cometiendo en cada caso.',
        pairs: [
          { l: '«Ese médico dice que fumar hace mal, pero él fuma, así que no es cierto»', r: 'Ad hominem (ataca al emisor, no al dato)' },
          { l: '«O prohibimos internet por completo o dejamos que los chicos vean cualquier cosa»', r: 'Falso dilema (ignora opciones intermedias)' },
          { l: '«Ayer lavé el auto y hoy llovió; lavar el auto atrae la lluvia»', r: 'Causa falsa / Post hoc' },
          { l: '«Proponés mejorar el menú escolar: seguro querés arruinar el presupuesto municipal»', r: 'Hombre de paja (deforma la postura)' }
        ],
        hints: ['Fijate en qué truco lógico está fallando la justificación.'],
        explain: 'Ad hominem ataca a la persona. Falso dilema polariza. Causa falsa confunde correlación con causa. Hombre de paja caricaturiza.'
      }
    ]
  }
  ],
  exam: {
    title: 'Autoevaluación de Filosofía y Ética',
    minutes: 30,
    pick: 10,
    types: ['mc', 'tf', 'classify', 'match'],
    note: 'Ética, teorías del conocimiento y falacias.'
  }
});
UTN.addGuide('cs-filo', [
{
    id: 'cs-g-4',
    title: 'Ética: consecuencialismo, deontología y virtud',
    html: `
<p>La ética busca responder qué debemos hacer y por qué. La filosofía moral ofrece tres respuestas principales, que parten de preguntas distintas.</p>
<h3>Consecuencialismo</h3>
<p>Juzga las acciones por sus resultados. Una acción es correcta si produce el mayor bienestar posible. Su gran aporte es mirar el sufrimiento y el beneficio reales de las personas. Su límite aparece cuando el cálculo global parece justificar injusticias contra alguien en particular.</p>
<h3>Deontología</h3>
<p>Sostiene que hay deberes y reglas que se cumplen aunque el resultado no sea el mejor. Immanuel Kant plantea que hay que actuar según máximas que puedan valer como ley universal, y tratar a cada persona como fin en sí misma. Protege los derechos y las promesas, aunque puede resultar rígida ante deberes que chocan entre sí.</p>
<h3>Ética de la virtud</h3>
<p>Aristóteles pone el foco en el carácter. La pregunta no es sólo qué hago, sino qué clase de persona me formo al hacerlo. La virtud está en el justo medio entre dos extremos: la valentía, por ejemplo, está entre la cobardía y la temeridad.</p>
<h3>Cómo usarlas</h3>
<p>Ante un dilema, conviene mirarlo con los tres lentes: las consecuencias probables, los deberes en juego y el carácter que expresa cada opción. Si las tres respuestas coinciden, la decisión suele ser más sólida. Si no coinciden, el dilema merece más reflexión.</p>
<div class="tip">Un buen argumento ético no sólo llega a una conclusión: muestra por qué esa conclusión es mejor que las alternativas.</div>`
  }
]);
