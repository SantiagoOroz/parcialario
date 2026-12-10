/* Lengua y Escritura */
UTN.addSubject({
  id: 'cs-lengua',
  name: 'Lengua y Escritura',
  short: 'Lengua',
  color: 'cs',
  blurb: 'Estructura textual, gramática funcional, coherencia, cohesión y argumentación efectiva.',
  stages: [
{
    id: 'cs-1', title: 'Tipos de texto: narrativo, expositivo, argumentativo', level: 1,
    lesson: `
<p>Antes de escribir hay que saber <b>qué tipo de texto</b> pide la consigna. Cada tipo tiene una intención distinta y, por eso, una estructura distinta.</p>
<table>
<tr><th>Tipo</th><th>Intención</th><th>Cómo se reconoce</th></tr>
<tr><td><b>Narrativo</b></td><td>Contar hechos</td><td>Personajes, un narrador, una secuencia en el tiempo (planteo, nudo, desenlace).</td></tr>
<tr><td><b>Expositivo</b></td><td>Explicar un tema</td><td>Definiciones, datos, ejemplos y causas. No toma partido.</td></tr>
<tr><td><b>Argumentativo</b></td><td>Convencer de una tesis</td><td>Una <b>tesis</b> (lo que se afirma), <b>razones</b> que la sostienen y una <b>objeción</b> que se responde.</td></tr>
</table>
<p>Un error frecuente es mezclar intenciones: un texto que cuenta una anécdota y después pretende probar algo sin razones queda flojo. Si la consigna dice «explicá», no alcanza con opinar; si dice «defendé», tenés que dar razones.</p>
<p>La señal más útil es el <b>verbo de la consigna</b>. «Narrá», «explicá» y «argumentá» piden textos distintos, aunque hablen del mismo tema.</p>
<div class="tip">Ejemplo con el mismo tema, el reciclaje: contar cómo fue tu primera experiencia clasificando residuos es narrativo; explicar cómo funciona un centro de reciclado es expositivo; defender que debería ser obligatorio en las escuelas es argumentativo.</div>`,
    exercises: [
      { id:'cs-1-01', type:'mc', q:'¿Cuál es la intención principal de un texto <b>expositivo</b>?',
        options:[
          {t:'Convencer al lector de tomar una posición.', ok:false, why:'Eso es propio del texto argumentativo: busca convencer de una tesis.'},
          {t:'Explicar un tema con definiciones, datos y ejemplos, sin tomar partido.', ok:true, why:'Correcto: el expositivo informa o aclara, no defiende una posición.'},
          {t:'Contar una secuencia de hechos protagonizada por personajes.', ok:false, why:'Eso describe al texto narrativo.'},
          {t:'Dar instrucciones para obtener un resultado concreto.', ok:false, why:'Eso es un texto instructivo, que no está entre los tres tipos principales de esta etapa.'}],
        explain:'El texto expositivo explica un tema. Lo reconocés por las definiciones, los datos y los ejemplos. Si aparece una tesis que hay que defender, ya estamos en lo argumentativo.' },
      { id:'cs-1-02', type:'tf', q:'Marcá V o F según corresponda a los tipos de texto.',
        statements:[
          {t:'Un texto narrativo se organiza en torno a personajes y una secuencia de acciones.', ok:true, why:'Correcto: el narrativo cuenta hechos ordenados en el tiempo.'},
          {t:'Un texto argumentativo busca sólo describir un objeto, sin tomar posición.', ok:false, why:'Describir sin tomar posición es propio de un texto descriptivo o expositivo, no argumentativo.'},
          {t:'Un texto expositivo puede apoyarse en definiciones, datos y ejemplos.', ok:true, why:'Esas son las herramientas típicas de la exposición.'},
          {t:'Una tesis es una idea que se presenta como verdad indiscutible, sin necesidad de razones.', ok:false, why:'La tesis es lo que se afirma, pero en un argumento necesita razones que la respalden.'}],
        explain:'La tesis es la posición que el autor defiende. En lo argumentativo siempre se acompaña de razones y se considera la objeción más fuerte.' },
      { id:'cs-1-03', type:'match', q:'Uní cada tipo de texto con su descripción.',
        pairs:[
          {l:'Texto narrativo', r:'Cuenta hechos en secuencia temporal, con personajes'},
          {l:'Texto expositivo', r:'Explica un tema con definiciones, datos y ejemplos'},
          {l:'Texto argumentativo', r:'Sostiene una tesis con razones y responde objeciones'},
          {l:'Texto descriptivo', r:'Presenta cómo es algo, con rasgos y detalles'}],
        explain:'Cada tipo se reconoce por su intención: contar, explicar, convencer o describir. Mirar qué busca el texto ayuda a elegir la estructura.' },
      { id:'cs-1-04', type:'classify', q:'Clasificá cada fragmento según el tipo de texto al que pertenece.', cats:['Narrativo','Expositivo','Argumentativo'],
        items:[
          {t:'La crónica de un viaje contada en orden cronológico, con sus personajes', c:0, why:'Hay personajes y una secuencia de hechos: es narración.'},
          {t:'El artículo que explica cómo funciona la fotosíntesis, con sus etapas', c:1, why:'Explica un tema con datos y definiciones, sin defender una posición.'},
          {t:'La columna que defiende el voto joven con tres razones y responde a los críticos', c:2, why:'Hay una tesis, razones y una objeción respondida: es argumentación.'},
          {t:'La fábula en la que un zorro engaña a un cuervo y termina con una moraleja', c:0, why:'Es un relato con personajes, acciones y desenlace.'}],
        explain:'Los relatos (crónica y fábula) tienen personajes y una secuencia de hechos. El artículo explica, y la columna argumenta porque defiende una tesis con razones.' },
      { id:'cs-1-05', type:'order', lang:'plain', q:'Ordená las partes de un argumento sobre el reciclaje escolar, de principio a fin. Descartá lo que sobra.',
        lines:[
          'Tesis: el reciclaje debería enseñarse de manera obligatoria en las escuelas.',
          'Razón 1: los hábitos que se forman en la infancia duran más.',
          'Razón 2: se reduce la cantidad de residuos que llegan al relleno sanitario.',
          'Objeción: implementarlo cuesta dinero que muchas escuelas no tienen.',
          'Respuesta: el costo se compensa con menos gastos de recolección y con materiales reciclables que se venden.'],
        distractors:['Anécdota personal sobre el día que se rompió el cesto de la cocina.'],
        explain:'El orden es tesis, razones, objeción y respuesta. La anécdota no tiene relación con la tesis, así que se descarta.' },
      { id:'cs-1-06', type:'fill', lang:'plain', q:'Completá el esquema de un texto argumentativo. Escribí la palabra que falta en cada hueco.',
        code:'Un texto argumentativo se organiza en [[0]] (lo que se defiende), [[1]] (lo que sostiene esa posición) y [[2]] (la respuesta a quien piensa distinto).',
        blanks:[
          {a:['tesis'], hint:'Es la idea central que el autor quiere probar.'},
          {a:['razones','argumentos','fundamentos'], hint:'Son las razones que apoyan la tesis.'},
          {a:['objeción','objecion','contraargumento','contrargumento'], hint:'Es la posición contraria que el autor considera y responde.'}],
        ci:true,
        explain:'Esquema básico: tesis, razones y objeción con su respuesta. Sin la objeción, el texto queda unilateral y pierde fuerza.' }
    ]
  },
  {
    id: 'cs-lengua-2',
    title: 'Estructura del párrafo, coherencia y cohesión',
    level: 1,
    lesson: `
<p>Un texto no es una acumulación de oraciones sueltas: es una unidad de sentido. Se apoya en dos pilares:</p>
<table>
<tr><th>Pilar</th><th>En qué consiste</th><th>Cómo se logra</th></tr>
<tr><td><b>Coherencia</b></td><td>Unidad de tema y no contradicción. Las ideas apuntan a un mismo objetivo.</td><td>Estructura clara de párrafos (una idea principal por párrafo) y progresión lógica.</td></tr>
<tr><td><b>Cohesión</b></td><td>Los enlaces lingüísticos y conectores que unen una oración con la siguiente.</td><td>Conectores lógicos, pronombres, sinónimos y elipsis (evitar repeticiones innecesarias).</td></tr>
</table>
<p><b>Estructura del párrafo estándar:</b> Oración temática (presenta la idea) → Desarrollo o evidencia (justifica o ejemplifica) → Conclusión o transición (cierra y conecta con el siguiente).</p>`,
    exercises: [
      { id: 'cs-lengua-2-01', type: 'mc', q: '¿Cuál es la función de la <b>oración temática</b> en un párrafo?',
        options: [
          { t: 'Presentar de forma clara la idea principal que se desarrollará en el párrafo.', ok: true, why: 'Guía al lector sobre el núcleo conceptual del párrafo.' },
          { t: 'Contar una anécdota personal irrelevante.', ok: false, why: 'No aporta a la coherencia.' },
          { t: 'Resumir todo el libro completo en una sola línea.', ok: false, why: 'Aplica a la idea del párrafo, no a toda la obra.' },
          { t: 'Ser obligatoriamente la oración más larga del texto.', ok: false, why: 'La longitud no define la función.' }
        ],
        hints: ['Suele ir al inicio del párrafo para orientar la lectura.'],
        explain: 'La oración temática define el tema central del párrafo. Las demás oraciones lo justifican, ilustran o matizan.'
      },
      { id: 'cs-lengua-2-02', type: 'match', q: 'Uní cada conector con su función cohesiva.',
        pairs: [
          { l: 'Sin embargo / No obstante', r: 'Oposición o contraste (adversativo)' },
          { l: 'Por lo tanto / En consecuencia', r: 'Consecuencia o deducción lógica' },
          { l: 'Asimismo / Además', r: 'Adición de información compatible' },
          { l: 'Es decir / En otras palabras', r: 'Aclaración o reformulación' }
        ],
        hints: ['Fijate qué relación establece entre dos ideas.'],
        explain: 'Sin embargo = contraste. Por lo tanto = consecuencia. Además = suma. Es decir = aclaración.'
      },
      { id: 'cs-lengua-2-03', type: 'tf', q: 'Marcá V o F sobre coherencia y cohesión.',
        statements: [
          { t: 'Un texto puede tener conectores correctos pero carecer de sentido global (cohesión sin coherencia).', ok: true, why: 'Podés unir oraciones gramaticalmente pero que no tengan ninguna relación temática.' },
          { t: 'La elipsis consiste en repetir una palabra muchas veces para que quede grabada.', ok: false, why: 'La elipsis es omitir una palabra que ya se sobreentiende para no sobrecargar el texto.' },
          { t: 'Cada párrafo debería girar en torno a una idea central bien identificable.', ok: true, why: 'Es el principio básico de organización y legibilidad.' }
        ],
        hints: ['La cohesión es gramatical/léxica; la coherencia es semántica/conceptual.'],
        explain: 'Cohesión: lazos formales entre oraciones. Coherencia: unidad de significado del texto.'
      }
    ]
  },
  {
    id: 'cs-lengua-3',
    title: 'Argumentación y refutación de objeciones',
    level: 2,
    lesson: `
<p>Un argumento persuasivo y riguroso no solo acumula razones a favor de su tesis: <b>se hace cargo de la objeción más fuerte</b>.</p>
<table>
<tr><th>Parte del argumento</th><th>Pregunta que responde</th><th>Ejemplo</th></tr>
<tr><td><b>Tesis</b></td><td>¿Qué afirmamos o defendemos?</td><td>La presencialidad plena en talleres prácticos es irremplazable.</td></tr>
<tr><td><b>Razones / Evidencia</b></td><td>¿Por qué debemos creerlo? (datos, principios)</td><td>El aprendizaje motor y la corrección en vivo de posturas y circuitos no se transmiten igual por video.</td></tr>
<tr><td><b>Objeción (contraargumento)</b></td><td>¿Qué objeta quien piensa distinto?</td><td>Las plataformas virtuales reducen los costos de traslado y permiten grabar la clase.</td></tr>
<tr><td><b>Refutación / Concesión</b></td><td>¿Por qué la tesis se sostiene a pesar de la objeción?</td><td>Aunque la teoría se beneficia de la grabación, el riesgo físico y el error de calibración en taller exigen supervisión directa.</td></tr>
</table>`,
    exercises: [
      { id: 'cs-lengua-3-01', type: 'mc', q: '¿Por qué un texto argumentativo fuerte incluye una <b>objeción</b> en lugar de ignorarla?',
        options: [
          { t: 'Porque demuestra honestidad intelectual, anticipa las dudas del lector y fortalece la tesis al responderla.', ok: true, why: 'Desarmar la mejor objeción le quita argumentos al crítico.' },
          { t: 'Porque la consigna siempre exige que gane la postura contraria.', ok: false, why: 'El autor no busca que gane la objeción, sino responderla con solvencia.' },
          { t: 'Porque ocupa espacio y hace que el texto sea más largo.', ok: false, why: 'La calidad argumentativa no es cuestión de relleno.' },
          { t: 'Para contradecirse y dejar al lector sin conclusión.', ok: false, why: 'La refutación refuerza la posición, no la anula.' }
        ],
        hints: ['Pensá qué pasa cuando alguien te convence anticipando exactamente lo que ibas a objetarle.'],
        explain: 'Hacerse cargo de la objeción contraria y responderla demuestra que tu posición resiste el debate real.'
      }
    ]
  }
  ],
  exam: {
    title: 'Autoevaluación de Lengua y Escritura',
    minutes: 30,
    pick: 10,
    types: ['mc', 'tf', 'match', 'classify', 'order', 'fill'],
    note: 'Tipos de texto, conectores, estructura y argumentación.'
  }
});
UTN.addGuide('cs-lengua', [
{
    id: 'cs-g-1',
    title: 'Tipos de texto: narrativo, expositivo, argumentativo',
    html: `
<p>Escribir bien empieza por saber qué se pide. Cada tipo de texto responde a una intención distinta, y la consigna casi siempre la indica con un verbo: narrá, explicá, argumentá.</p>
<h3>Narrativo</h3>
<p>Cuenta hechos en una secuencia. Tiene personajes, un espacio, un tiempo y un narrador. La estructura clásica es planteo, nudo y desenlace. Lo que lo sostiene es la tensión: el lector quiere saber cómo sigue.</p>
<h3>Expositivo</h3>
<p>Explica un tema. Usa definiciones, datos, ejemplos y relaciones de causa y efecto. Su virtud es la claridad: el lector tiene que entender el tema sin que el autor le imponga una posición.</p>
<h3>Argumentativo</h3>
<p>Convence de una tesis. Se organiza en tesis, razones y objeciones. La objeción más fuerte no se esquiva: se responde. Un argumento que ignora a quien piensa distinto suena a propaganda.</p>
<div class="tip">Antes de escribir, escribí en una frase qué quiere lograr tu texto. Si la frase empieza con «quiero contar», es narrativo; «quiero explicar», expositivo; «quiero convencer», argumentativo.</div>
<h3>Errores frecuentes</h3>
<ul>
<li>Mezclar intenciones sin decidir cuál manda.</li>
<li>Afirmar una tesis sin razones.</li>
<li>Explicar un tema pero dejarlo tan neutral que no dice nada.</li>
</ul>`
  }
]);
