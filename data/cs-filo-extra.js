/* Filosofía y Ética: etapas extra (dilemas éticos y filosofía política) */
UTN.addStages('cs-filo', 999, [
  {
    id: 'cs-filo-x1',
    title: 'Dilemas éticos: casos para analizar',
    level: 2,
    lesson: `
<p>Una cosa es conocer las teorías éticas y otra aplicarlas a un caso. Esta etapa practica el análisis de <b>dilemas</b>: situaciones donde dos buenas razones chocan.</p>
<table>
<tr><th>Teoría</th><th>Pregunta clave</th><th>Idea para recordar</th></tr>
<tr><td><b>Utilitarismo</b> (Bentham, Mill)</td><td>¿Qué opción produce más bienestar para el mayor número?</td><td>Se suma y se compara el resultado.</td></tr>
<tr><td><b>Deontología</b> (Kant)</td><td>¿Puedo querer que mi máxima valga para todos? ¿Trato a las personas como fines y no solo como medios?</td><td>Hay deberes que no se negocian.</td></tr>
<tr><td><b>Ética de la virtud</b> (Aristóteles)</td><td>¿Qué haría una persona virtuosa?</td><td>Virtud = término medio entre dos extremos.</td></tr>
</table>
<ul>
<li><b>Dilema del tranvía</b>: desviar un tranvía para salvar a cinco personas matando a una. El utilitarista suele aceptar; el kantiano duda porque se usa a una persona como medio.</li>
<li><b>Fórmula de la universalidad</b> (Kant): obrá solo según una máxima que puedas querer como ley universal.</li>
<li><b>Fórmula de la humanidad</b> (Kant): tratá a la humanidad, en vos y en los demás, siempre como un fin y nunca solo como un medio.</li>
<li><b>Término medio</b> (Aristóteles): la valentía está entre la cobardía (defecto) y la temeridad (exceso).</li>
</ul>
<div class="tip">En un examen, no alcanza con decir qué decidirías: tenés que justificar con la teoría. Las teorías pueden dar respuestas distintas al mismo caso, y eso es normal.</div>`,
    exercises: [
      { id: 'cs-filo-x1-01', type: 'mc', q: 'En el dilema del tranvía, alguien dice: "Desvío el tranvía porque así muere una persona en vez de cinco". ¿Qué razonamiento usa?',
        options: [
          { t: 'Utilitarista: elige el resultado con más bienestar total.', ok: true, why: 'Compara consecuencias: menos muertes, mayor bienestar.' },
          { t: 'Kantiano: aplica la fórmula de la humanidad.', ok: false, why: 'Kant objetaría que se usa a una persona como medio para salvar a otras.' },
          { t: 'Aristotélico: busca el término medio entre dos extremos.', ok: false, why: 'El razonamiento es de cálculo de resultados, no de carácter.' },
          { t: 'Relativista: depende de cada cultura.', ok: false, why: 'El argumento no apela a la cultura sino a resultados.' }
        ],
        hints: ['Fijate en qué compara: ¿reglas, carácter o resultados?'],
        explain: 'El utilitarismo evalúa las acciones por sus consecuencias. Es un consecuencialismo.' },

      { id: 'cs-filo-x1-02', type: 'mc', q: 'Una empresa engaña a un cliente "porque total no se va a enterar y nos conviene". ¿Qué fórmula de Kant se viola más claramente?',
        options: [
          { t: 'Tratar a la persona solo como un medio, no como un fin.', ok: true, why: 'Se usa al cliente para el beneficio propio sin respetar su capacidad de decidir informado.' },
          { t: 'Buscar la felicidad del mayor número.', ok: false, why: 'Eso es utilitarismo, no una fórmula kantiana.' },
          { t: 'Elegir el término medio.', ok: false, why: 'Eso es Aristóteles.' },
          { t: 'Cumplir una ley positiva del Estado.', ok: false, why: 'La ética de Kant no depende de que haya o no una ley positiva.' }
        ],
        hints: ['Pensá en el cliente: ¿es un fin en sí mismo o un instrumento?'],
        explain: 'Engañar convierte a la otra persona en un instrumento. Además, la máxima "mentir cuando conviene" no podría universalizarse.' },

      { id: 'cs-filo-x1-03', type: 'classify', q: 'Clasificá cada argumento según la teoría ética que lo sostiene.', cats: ['Utilitarismo', 'Deontología', 'Ética de la virtud'],
        items: [
          { t: '"Hay que mentir poco, porque la mentira generalizada destruiría la confianza de todos."', c: 0, why: 'Mira el efecto agregado sobre el bienestar.' },
          { t: '"Prometí venir, así que vengo aunque me convenga más otra cosa."', c: 1, why: 'Se apoya en el deber de cumplir la promesa.' },
          { t: '"Una persona valiente no huye, pero tampoco se tira a lo loco."', c: 2, why: 'Habla de carácter y de término medio.' },
          { t: '"Reparto la ayuda entre los que más la necesitan para reducir el sufrimiento total."', c: 0, why: 'Optimiza el bienestar.' },
          { t: '"No se debe torturar nunca, ni siquiera para obtener información útil."', c: 1, why: 'Hay acciones prohibidas sin importar el resultado.' },
          { t: '"Practicar la generosidad cada día forma un buen carácter."', c: 2, why: 'La virtud se adquiere con hábito.' }
        ],
        hints: ['Resultado, deber o carácter: elegí qué mira cada frase.'],
        explain: 'Los tres enfoques ponen el centro en cosas distintas: las consecuencias, las reglas o el tipo de persona que uno se vuelve.' },

      { id: 'cs-filo-x1-04', type: 'match', q: 'Uní cada virtud con los extremos entre los que se ubica el término medio.',
        pairs: [
          { l: 'Valentía', r: 'Cobardía y temeridad' },
          { l: 'Generosidad', r: 'Avaricia y despilfarro' },
          { l: 'Amabilidad', r: 'Hosquedad y servilismo' },
          { l: 'Sinceridad sobre uno mismo', r: 'Falsa modestia y jactancia' }
        ],
        hints: ['Cada virtud es un punto medio entre un defecto por carencia y un exceso.'],
        explain: 'Para Aristóteles la virtud es un hábito de elegir el justo medio, que no es matemático: depende de la persona y de la situación.' },

      { id: 'cs-filo-x1-05', type: 'tf', q: 'Marcá V o F sobre el análisis de dilemas.',
        statements: [
          { t: 'Distintas teorías éticas pueden dar respuestas distintas ante el mismo dilema.', ok: true, why: 'Parten de criterios diferentes: consecuencias, deberes o carácter.' },
          { t: 'Para Kant, una máxima es correcta si el resultado es bueno.', ok: false, why: 'Kant mira la forma de la máxima (universalizable), no el resultado.' },
          { t: 'El utilitarismo siempre exige sacrificar a las minorías.', ok: false, why: 'Puede hacerlo en ciertos cálculos, pero no es lo que afirma la teoría.' },
          { t: 'Para Aristóteles, la virtud se adquiere con la práctica y el hábito.', ok: true, why: 'Nos hacemos justos practicando acciones justas.' }
        ],
        hints: ['Cada teoría tiene su criterio propio.'],
        explain: 'Aplicar teorías no es memorizar etiquetas: es justificar una decisión con un criterio claro.' },

      { id: 'cs-filo-x1-06', type: 'order', lang: 'plain', q: 'Ordená los pasos para analizar un dilema ético. Descartá lo que no corresponde.',
        lines: [
          'Identificar los hechos y las personas involucradas',
          'Formular claramente el conflicto entre valores o deberes',
          'Analizarlo desde cada teoría (consecuencias, deber, virtud)',
          'Comparar las respuestas y elegir con argumentos',
          'Reconocer los límites o costos de la decisión tomada'
        ],
        distractors: ['Elegir lo que prefiere la mayoría sin analizar', 'Copiar la respuesta de un compañero'],
        hints: ['Primero se entiende el caso; al final se decide.'],
        explain: 'Un buen análisis es ordenado: hechos, conflicto, teorías, decisión justificada y límites.' },

      { id: 'cs-filo-x1-07', type: 'fill', lang: 'plain', q: 'Completá la fórmula de la universalidad de Kant.',
        code: `Obrá solo según una [[0]] tal que puedas querer al mismo tiempo que se convierta en [[1]] universal.`,
        blanks: [
          { a: ['máxima', 'maxima'], hint: 'el principio subjetivo de tu acción' },
          { a: ['ley'], hint: 'una norma válida para todos' }
        ],
        hints: ['Es el imperativo categórico.'],
        explain: 'La máxima es el principio subjetivo de la acción. Si no puede universalizarse sin contradicción, la acción es inmoral.' }
    ]
  },
  {
    id: 'cs-filo-x2',
    title: 'Filosofía política: el contrato social',
    level: 3,
    lesson: `
<p>¿Por qué obedecemos a un Estado? Los filósofos del <b>contrato social</b> responden imaginando cómo sería la vida sin Estado (el <b>estado de naturaleza</b>) y por qué las personas aceptarían pactar un poder común.</p>
<table>
<tr><th>Autor</th><th>Obra</th><th>Estado de naturaleza</th><th>Qué resulta del pacto</th></tr>
<tr><td><b>Thomas Hobbes</b> (1588-1679)</td><td>Leviatán (1651)</td><td>"Guerra de todos contra todos": miedo y muerte violenta.</td><td>Un soberano fuerte, que garantiza la paz y la seguridad.</td></tr>
<tr><td><b>John Locke</b> (1632-1704)</td><td>Segundo tratado sobre el gobierno civil (1689)</td><td>Libertad e igualdad, con derechos naturales: vida, libertad y propiedad. Falta un juez imparcial.</td><td>Un gobierno limitado; si viola los derechos, el pueblo puede resistirse.</td></tr>
<tr><td><b>Jean-Jacques Rousseau</b> (1712-1778)</td><td>El contrato social (1762)</td><td>Libertad original, corrompida luego por la propiedad y la desigualdad.</td><td>La voluntad general como fuente de la ley y la soberanía del pueblo.</td></tr>
</table>
<ul>
<li>Todos coinciden en que el poder político se justifica por el <b>consentimiento</b> de los gobernados, no por derecho divino.</li>
<li>Montesquieu (<i>Del espíritu de las leyes</i>, 1748) agrega la <b>división de poderes</b> para limitar el poder.</li>
<li>Estas ideas inspiraron las constituciones modernas, incluida la nuestra.</li>
</ul>
<div class="tip">Para recordar: Hobbes = seguridad y autoridad fuerte, Locke = derechos y límites al poder, Rousseau = voluntad general y soberanía popular.</div>`,
    exercises: [
      { id: 'cs-filo-x2-01', type: 'match', q: 'Uní cada autor con su idea central.',
        pairs: [
          { l: 'Hobbes', r: 'Estado de naturaleza como guerra de todos contra todos; soberano fuerte' },
          { l: 'Locke', r: 'Derechos naturales (vida, libertad, propiedad) y gobierno limitado' },
          { l: 'Rousseau', r: 'Voluntad general y soberanía del pueblo' },
          { l: 'Montesquieu', r: 'División de poderes para evitar el abuso' }
        ],
        hints: ['Asociá cada autor con una palabra clave: seguridad, derechos, voluntad general, división.'],
        explain: 'Los cuatro piensan el poder político de manera distinta; juntos forman la base del constitucionalismo moderno.' },

      { id: 'cs-filo-x2-02', type: 'classify', q: 'Clasificá cada frase según el autor al que se asocia.', cats: ['Hobbes', 'Locke', 'Rousseau'],
        items: [
          { t: '"El hombre es un lobo para el hombre."', c: 0, why: 'Resume su visión pesimista del estado de naturaleza.' },
          { t: 'Si el gobierno viola los derechos naturales, el pueblo tiene derecho a resistir.', c: 1, why: 'Locke defiende el derecho de resistencia.' },
          { t: '"El hombre nace libre, y en todas partes está encadenado."', c: 2, why: 'Es la frase inicial de El contrato social.' },
          { t: 'Es mejor un soberano fuerte que la anarquía.', c: 0, why: 'Para Hobbes, la prioridad es la paz.' },
          { t: 'La ley es expresión de la voluntad general.', c: 2, why: 'Idea central de Rousseau.' },
          { t: 'La propiedad privada es un derecho natural que el Estado debe proteger.', c: 1, why: 'Para Locke, la propiedad nace del trabajo.' }
        ],
        hints: ['Hobbes pesimista, Locke liberal moderado, Rousseau democrático.'],
        explain: 'Estas frases y posturas son típicas de cada autor y aparecen seguido en los parciales.' },

      { id: 'cs-filo-x2-03', type: 'mc', q: 'Según Hobbes, ¿por qué las personas aceptan crear un Estado?',
        options: [
          { t: 'Para escapar del miedo y la violencia del estado de naturaleza.', ok: true, why: 'Sin poder común, todos temen a todos; el pacto da seguridad.' },
          { t: 'Porque Dios designó a los reyes.', ok: false, why: 'Hobbes justifica el poder por el pacto, no por el derecho divino.' },
          { t: 'Para proteger la propiedad como derecho natural previo.', ok: false, why: 'Eso se parece más a Locke.' },
          { t: 'Para expresar la voluntad general.', ok: false, why: 'Eso es Rousseau.' }
        ],
        hints: ['Pensá en el "estado de naturaleza" de Hobbes.'],
        explain: 'Para Hobbes la vida sin Estado sería "solitaria, pobre, tosca, embrutecida y breve". El pacto es una salida racional.' },

      { id: 'cs-filo-x2-04', type: 'tf', q: 'Marcá V o F sobre el contrato social.',
        statements: [
          { t: 'Locke sostiene que el gobierno debe ser limitado por los derechos naturales.', ok: true, why: 'Es el núcleo del liberalismo político.' },
          { t: 'Para Rousseau, la soberanía reside en un monarca.', ok: false, why: 'Reside en el pueblo, mediante la voluntad general.' },
          { t: 'Hobbes defendía la división de poderes.', ok: false, why: 'Esa idea es de Montesquieu, y Hobbes prefería un soberano concentrado.' },
          { t: 'Los tres autores justifican el poder político en el consentimiento de los gobernados.', ok: true, why: 'Lo ven como resultado de un pacto, no de un mandato divino.' },
          { t: 'El estado de naturaleza es un hecho histórico comprobado.', ok: false, why: 'Es un recurso teórico para pensar la legitimidad del Estado.' }
        ],
        hints: ['Cuidado con atribuir ideas al autor equivocado.'],
        explain: 'El contrato social es una hipótesis para justificar el poder, no una historia real.' },

      { id: 'cs-filo-x2-05', type: 'order', lang: 'plain', q: 'Ordená estas obras de la más antigua a la más reciente. Descartá lo que no corresponde.',
        lines: [
          'Leviatán (Hobbes, 1651)',
          'Segundo tratado sobre el gobierno civil (Locke, 1689)',
          'Del espíritu de las leyes (Montesquieu, 1748)',
          'El contrato social (Rousseau, 1762)'
        ],
        distractors: ['La República (Platón)'],
        hints: ['Siglo XVII primero, siglo XVIII después.'],
        explain: 'Hobbes y Locke son del siglo XVII; Montesquieu y Rousseau, del XVIII. La República de Platón es de la Antigüedad.' },

      { id: 'cs-filo-x2-06', type: 'fill', lang: 'plain', q: 'Completá las ideas.',
        code: `Para [[0]], la ley expresa la voluntad general.\nPara Locke, los derechos naturales son vida, libertad y [[1]].`,
        blanks: [
          { a: ['Rousseau'], hint: 'autor de El contrato social', ci: true },
          { a: ['propiedad'], hint: 'el tercer derecho natural', ci: true }
        ],
        hints: ['Rousseau y Locke.'],
        explain: 'Rousseau habla de voluntad general; Locke enumera vida, libertad y propiedad.' },

      { id: 'cs-filo-x2-07', type: 'mc', q: 'Si un gobierno viola sistemáticamente los derechos de las personas, ¿qué sostiene Locke?',
        options: [
          { t: 'El pueblo tiene derecho a resistir y reemplazarlo.', ok: true, why: 'El gobierno existe para proteger derechos; si los viola, pierde legitimidad.' },
          { t: 'Hay que obedecer igual, porque el soberano es absoluto.', ok: false, why: 'Eso se parece más a Hobbes.' },
          { t: 'El Estado debe desaparecer.', ok: false, why: 'Locke no propone abolir el Estado sino limitarlo.' },
          { t: 'Nada se puede hacer, porque la ley es la voluntad del rey.', ok: false, why: 'Locke rechaza el absolutismo.' }
        ],
        hints: ['Pensá en qué justifica al gobierno según Locke.'],
        explain: 'Para Locke el poder es una confianza del pueblo. Es la base de la idea moderna de derecho de resistencia.' }
    ]
  }
]);
