/* Historia · Cómo se hace la historia: fuentes, tiempo histórico, causas, datación y memoria.
   El tema cs-3 viene de la vieja materia "Historia" (conserva su id para no perder el progreso). */
UTN.addSubject({
  id: 'hist-metodo',
  name: 'Cómo se hace la historia',
  short: 'Método histórico',
  color: 'hist',
  blurb: 'Fuentes, tiempo histórico, causas, datación y memoria: las herramientas para saber qué pasó y no creerte cualquier relato.',
  stages: [
{
    id: 'cs-3', title: 'Cómo se hace historia: fuentes y sesgo', level: 1,
    lesson: `
<p>La historia no es una lista de fechas para memorizar. Es una disciplina que <b>reconstruye el pasado</b> a partir de rastros, y esos rastros hay que interrogarlos antes de creerles.</p>
<p>Las <b>fuentes</b> son los rastros que dejó el pasado. Se dividen en:</p>
<ul>
<li><b>Fuentes primarias</b>: producidas en la época que se estudia, por alguien que estuvo presente o la vivió (cartas, diarios, leyes, fotografías, expedientes).</li>
<li><b>Fuentes secundarias</b>: trabajos posteriores que analizan y sintetizan lo que dicen las fuentes primarias (libros de historia, artículos, enciclopedias).</li>
</ul>
<p>Toda fuente tiene un <b>sesgo</b>: una inclinación que condiciona lo que dice y lo que calla. Un diario personal puede exagerar; un documento oficial puede ocultar conflictos; un libro escrito décadas después puede leer el pasado con preguntas de su propio tiempo.</p>
<p>Para trabajar una fuente, el historiador se pregunta quién la produjo, cuándo, con qué propósito y para quién. La <b>crítica externa</b> verifica si el documento es auténtico. La <b>crítica interna</b> evalúa qué tan confiable es lo que dice.</p>
<p>Por eso, una misma escena puede tener versiones distintas según la fuente. Comparar fuentes, contextualizar y explicitar el sesgo es lo que separa la historia del relato.</p>`,
    exercises: [
      { id:'cs-3-01', type:'mc', q:'¿Qué es una <b>fuente primaria</b>?',
        options:[
          {t:'Un libro escrito años después que resume lo que pasó.', ok:false, why:'Eso es una fuente secundaria: se produce después y analiza el hecho.'},
          {t:'Un testimonio o documento producido en la época estudiada, por alguien que vivió o presenció el hecho.', ok:true, why:'Correcto: su origen es contemporáneo al hecho.'},
          {t:'Una enciclopedia que recopila investigaciones previas.', ok:false, why:'Es una obra de síntesis, es decir, secundaria.'},
          {t:'Cualquier cosa que tenga una fecha escrita.', ok:false, why:'No basta con tener una fecha: importa que sea un testimonio de la época.'}],
        explain:'La clave es el origen temporal y la cercanía al hecho. Un diario de la época es primario; el libro que lo analiza, secundario.' },
      { id:'cs-3-02', type:'mc', q:'Una carta escrita durante una guerra por un soldado, para su familia, es sobre todo:',
        options:[
          {t:'Una prueba neutral de todo lo que sucedió en la guerra.', ok:false, why:'Ninguna fuente es neutral: el soldado escribe desde su lugar y con sus intereses.'},
          {t:'Una fuente primaria valiosa, con el punto de vista de quien la escribió.', ok:true, why:'Es valiosa justamente porque muestra cómo se vivía, pero debe leerse con su sesgo.'},
          {t:'Una fuente secundaria, porque habla de otra persona.', ok:false, why:'Es primaria: fue producida en la época por alguien que vivía el hecho.'},
          {t:'Un documento sin valor histórico, porque es privado.', ok:false, why:'Las cartas privadas son fuentes muy ricas para el historiador.'}],
        explain:'El valor de una fuente no está en ser objetiva, sino en qué permite conocer. La carta muestra la experiencia y la mirada de quien la escribió.' },
      { id:'cs-3-03', type:'tf', q:'Marcá V o F sobre el trabajo con fuentes históricas.',
        statements:[
          {t:'Las fuentes escritas son la única forma de conocer el pasado.', ok:false, why:'También existen fuentes orales, materiales, arqueológicas e iconográficas.'},
          {t:'El historiador debe preguntarse quién produjo la fuente y para qué.', ok:true, why:'Ese es el punto de partida de la crítica de fuentes.'},
          {t:'Un documento oficial de un gobierno puede ocultar intereses.', ok:true, why:'Los documentos oficiales también tienen sesgo y propósito.'},
          {t:'La historia consiste en memorizar fechas, sin interpretarlas.', ok:false, why:'La historia se basa en interpretar y explicar, no en memorizar fechas.'}],
        explain:'Una fuente no habla por sí sola. El trabajo del historiador consiste en interrogarla, contextualizarla y cruzarla con otras.' },
      { id:'cs-3-04', type:'match', q:'Uní cada concepto con su definición.',
        pairs:[
          {l:'Fuente primaria', r:'Documento o testimonio producido en la época estudiada'},
          {l:'Fuente secundaria', r:'Análisis o libro escrito después, sobre el tema'},
          {l:'Sesgo', r:'Inclinación que condiciona lo que dice o calla la fuente'},
          {l:'Contexto', r:'Condiciones sociales, políticas y económicas de la época'}],
        explain:'Las fuentes primarias y secundarias describen el tipo de documento según su origen. El sesgo y el contexto condicionan cómo debe leerse cualquier fuente.' },
      { id:'cs-3-05', type:'classify', q:'Clasificá cada material como fuente primaria o secundaria.', cats:['Fuente primaria','Fuente secundaria'],
        items:[
          {t:'El diario de un viajero europeo que recorrió el país en el siglo XIX', c:0, why:'Fue escrito en la época, por alguien que vivió lo que describe.'},
          {t:'Un libro de historia escrito hoy a partir de archivos y expedientes', c:1, why:'Es un análisis posterior que usa fuentes primarias.'},
          {t:'Una fotografía tomada durante una manifestación de la época', c:0, why:'Es un registro producido en el momento del hecho.'},
          {t:'Una enciclopedia que resume investigaciones anteriores sobre un período', c:1, why:'Sintetiza trabajos previos: es secundaria.'}],
        explain:'Lo que se produjo en la época es primario; lo que lo analiza o resume después es secundario. La fotografía y el diario son registros del momento.' },
      { id:'cs-3-06', type:'fill', lang:'plain', q:'Completá las dos formas de crítica de fuentes.',
        code:'La crítica [[0]] verifica si un documento es auténtico. La crítica [[1]] evalúa qué tan confiable es lo que el documento dice.',
        blanks:[
          {a:['externa'], hint:'Se ocupa del origen, la autenticidad y la integridad material del documento.'},
          {a:['interna'], hint:'Se ocupa del contenido: intención, precisión y sesgo del autor.'}],
        ci:true,
        explain:'La crítica externa pregunta si el documento es lo que parece. La interna pregunta si lo que dice es confiable. Ambas se hacen antes de usar la fuente.' }
    ]
  },
  {
    id: 'hist-met-2', title: 'Tiempo histórico: cronología, siglos y periodización', level: 1, req: [],
    lesson: `
<p>Para ordenar el pasado hacen falta convenciones. Conocerlas evita los errores más típicos.</p>
<h3>Antes y después de Cristo</h3>
<ul>
<li>Contamos los años desde el supuesto nacimiento de Cristo: <b>a.C.</b> (antes) y <b>d.C.</b> (después). También se escribe <b>a.e.c. / e.c.</b> ("antes de la era común / era común"): los números son los mismos.</li>
<li><b>No existe el año 0</b>: del 1 a.C. se pasa al 1 d.C. Entre el 500 a.C. y el 300 d.C. hay 799 años, no 800.</li>
<li>Antes de Cristo los números van "al revés": el 300 a.C. es <b>posterior</b> al 500 a.C.</li>
</ul>
<h3>Siglos</h3>
<p>Un siglo empieza en el año terminado en 01: el siglo XX va de <b>1901 a 2000</b> y el XXI empezó en 2001. Truco: sacá las dos últimas cifras y sumá 1 (1810 → 18 + 1 = <b>siglo XIX</b>). Si el año termina en 00, no sumes (1900 → siglo XIX).</p>
<h3>Periodización</h3>
<table>
<tr><th>Período</th><th>Hitos convencionales</th></tr>
<tr><td>Prehistoria</td><td>Desde los primeros humanos hasta la escritura (~3200 a.C.)</td></tr>
<tr><td>Edad Antigua</td><td>Escritura → caída del Imperio romano de Occidente (476)</td></tr>
<tr><td>Edad Media</td><td>476 → caída de Constantinopla (1453) o llegada de Colón a América (1492)</td></tr>
<tr><td>Edad Moderna</td><td>1453/1492 → Revolución Francesa (1789)</td></tr>
<tr><td>Edad Contemporánea</td><td>1789 → hoy</td></tr>
</table>
<p>La periodización es una <b>herramienta</b>, no algo que "pasó": nadie se despertó en 1492 sintiéndose moderno. Además es <b>eurocéntrica</b>: sus hitos son europeos y no sirven igual para China, África o América. Para Argentina se usan otras etapas: prehispánica, colonial, independiente, etc.</p>
<h3>Tres velocidades del tiempo</h3>
<p>El historiador Fernand Braudel distinguió el <b>acontecimiento</b> (corto: una batalla, una elección), la <b>coyuntura</b> (décadas: un ciclo económico, una ola migratoria) y la <b>larga duración</b> (siglos: la geografía, el clima, las mentalidades). Para entender un hecho hay que mirar las tres.</p>`,
    exercises: [
      { id: 'hm2-01', type: 'mc', q: '¿En qué siglo fue la Revolución de Mayo (1810)?',
        options: [
          { t: 'Siglo XVIII', ok: false, why: 'El XVIII va de 1701 a 1800.' },
          { t: 'Siglo XIX', ok: true, why: '18 + 1 = 19: el siglo XIX va de 1801 a 1900.' },
          { t: 'Siglo XX', ok: false, why: 'El XX empieza en 1901.' },
          { t: 'Siglo XVII', ok: false, why: 'Es dos siglos antes.' }
        ],
        explain: 'Regla rápida: tomá las dos primeras cifras y sumá 1, salvo que el año termine en 00.' },
      { id: 'hm2-02', type: 'classify', q: '¿A qué siglo pertenece cada año?', cats: ['Siglo XV', 'Siglo XIX', 'Siglo XX', 'Siglo XXI'],
        items: [
          { t: '1492', c: 0, why: '14 + 1 = 15.' },
          { t: '1900', c: 1, why: 'Termina en 00: es el último año del siglo XIX.' },
          { t: '1816', c: 1, why: '18 + 1 = 19.' },
          { t: '1901', c: 2, why: 'Primer año del siglo XX.' },
          { t: '2000', c: 2, why: 'Último año del siglo XX, aunque mucha gente festejó el "cambio de siglo" ese año.' },
          { t: '2001', c: 3, why: 'Primer año del siglo XXI.' }
        ],
        explain: 'Los siglos van del año 01 al 00 porque no hubo año 0: el primer siglo fue del año 1 al 100.' },
      { id: 'hm2-03', type: 'steps', q: 'Calculá intervalos teniendo en cuenta que <b>no hay año 0</b>.',
        steps: [
          { q: 'Años entre la fundación de Roma (753 a.C.) y la caída del Imperio de Occidente (476 d.C.)', a: 1228, unit: 'años', hint: 'Sumá los dos números y restá 1 por el año 0 que no existe.', explain: '753 + 476 − 1 = 1228.' },
          { q: 'Años entre el 500 a.C. y el 300 a.C.', a: 200, unit: 'años', hint: 'Los dos son a.C.: se restan.', explain: '500 − 300 = 200 (el 300 a.C. es posterior).' },
          { q: 'Años entre el 44 a.C. (muerte de César) y el 2025', a: 2068, unit: 'años', explain: '44 + 2025 − 1 = 2068.' }
        ],
        explain: 'Si los años están de lados distintos de Cristo, se suman y se resta 1; si están del mismo lado, se restan.' },
      { id: 'hm2-04', type: 'order', q: 'Ordená los períodos de la periodización tradicional.',
        lines: ['Prehistoria', 'Edad Antigua', 'Edad Media', 'Edad Moderna', 'Edad Contemporánea'],
        explain: 'Los cortes son la escritura (~3200 a.C.), 476, 1453/1492 y 1789.' },
      { id: 'hm2-05', type: 'order', q: 'Ordená de más antiguo a más reciente (ojo con los a.C.).',
        lines: ['Código de Hammurabi (~1750 a.C.)', 'Fundación de Roma (753 a.C.)', 'Muerte de Sócrates (399 a.C.)', 'Augusto, primer emperador romano (27 a.C.)', 'Caída del Imperio de Occidente (476 d.C.)'],
        explain: 'En a.C., un número más grande es más antiguo: 1750 a.C. es anterior a 753 a.C.' },
      { id: 'hm2-06', type: 'classify', q: 'Según Braudel, ¿a qué "velocidad" del tiempo corresponde cada cosa?', cats: ['Acontecimiento', 'Coyuntura', 'Larga duración'],
        items: [
          { t: 'El golpe de Estado del 6 de septiembre de 1930', c: 0, why: 'Un hecho puntual, fechado en un día.' },
          { t: 'La ola de inmigración masiva entre 1880 y 1930', c: 1, why: 'Un proceso de décadas.' },
          { t: 'Las llanuras fértiles y el clima templado de la región pampeana', c: 2, why: 'Condiciones geográficas que pesan durante siglos.' },
          { t: 'La crisis económica mundial de los años 30', c: 1, why: 'Un ciclo económico de varios años.' },
          { t: 'La Declaración de la Independencia el 9 de julio de 1816', c: 0, why: 'Un acontecimiento.' }
        ],
        explain: 'El acontecimiento se entiende mejor cuando lo ubicás dentro de su coyuntura y de las estructuras de larga duración.' },
      { id: 'hm2-07', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'El 300 a.C. es posterior al 500 a.C.', ok: true, why: 'Antes de Cristo los años "cuentan hacia atrás".' },
          { t: 'El siglo XXI empezó el 1 de enero de 2001.', ok: true, why: 'El siglo XX terminó el 31 de diciembre de 2000.' },
          { t: 'La división en Edad Antigua, Media y Moderna sirve igual para la historia de China.', ok: false, why: 'Es una periodización pensada desde Europa.' },
          { t: 'Escribir a.e.c. en vez de a.C. cambia los números de los años.', ok: false, why: 'Los números son idénticos; solo cambia el nombre.' }
        ],
        explain: 'Las convenciones de fechas son acuerdos; conocerlas evita errores de cálculo y de interpretación.' },
      { id: 'hm2-08', type: 'mc', q: '¿Por qué se dice que la periodización tradicional es <b>eurocéntrica</b>?',
        options: [
          { t: 'Porque sus hitos (caída de Roma, Constantinopla, Revolución Francesa) son europeos y se aplican al mundo entero.', ok: true, why: 'Para un historiador de China o del mundo andino esos cortes significan poco.' },
          { t: 'Porque fue inventada en el siglo XX.', ok: false, why: 'Se fue armando entre los siglos XV y XIX, pero eso no es lo que la hace eurocéntrica.' },
          { t: 'Porque solo incluye la historia de Grecia.', ok: false, why: 'Incluye muchas cosas, pero siempre desde la perspectiva europea.' },
          { t: 'Porque usa años y no siglos.', ok: false, why: 'Eso no tiene relación.' }
        ],
        explain: 'Toda periodización elige qué hechos importan. Elegir hitos europeos supone que Europa es el centro de la historia.' }
    ]
  },
  {
    id: 'hist-met-3', title: 'Causas y explicación: multicausalidad, anacronismo y presentismo', level: 2, req: ['hist-met-2'],
    lesson: `
<p>Explicar un hecho histórico es responder <b>por qué pasó</b>. Casi nunca hay una sola causa (<b>multicausalidad</b>), y no todas pesan igual ni actúan en el mismo plazo.</p>
<table>
<tr><th>Tipo de causa</th><th>Qué es</th><th>Ejemplo: Primera Guerra Mundial</th></tr>
<tr><td><b>Estructural</b> (de fondo)</td><td>Condiciones de largo plazo que hacen posible el hecho</td><td>Competencia imperialista, nacionalismos, carrera armamentista</td></tr>
<tr><td><b>Coyuntural</b></td><td>Situaciones de mediano plazo que tensan todo</td><td>Sistema de alianzas rígido, crisis en los Balcanes</td></tr>
<tr><td><b>Desencadenante</b></td><td>El hecho puntual que lo dispara</td><td>Asesinato del archiduque Francisco Fernando en Sarajevo (1914)</td></tr>
</table>
<p>El detonante solo no explica nada: sin las causas de fondo, el atentado habría sido una crisis diplomática más.</p>
<h3>Errores de razonamiento típicos</h3>
<ul>
<li><b>Anacronismo</b>: poner en una época cosas que no existían en ella (decir que San Martín defendía "la Argentina" tal como hoy la conocemos).</li>
<li><b>Presentismo</b>: interpretar o juzgar el pasado solo con los valores y preguntas de hoy, sin entender cómo pensaban sus protagonistas. <b>Entender no es justificar</b>: podés explicar la esclavitud en su contexto y condenarla igual.</li>
<li><b>Post hoc</b>: "pasó después, entonces fue por eso".</li>
<li><b>Determinismo</b>: creer que lo que pasó tenía que pasar. La historia tiene <b>contingencia</b>: decisiones y azar que podrían haber sido distintos.</li>
<li><b>"Gran hombre"</b>: explicar todo por un líder sin ver las condiciones sociales y económicas que le dieron poder.</li>
</ul>
<p>Las acciones también tienen <b>consecuencias no buscadas</b>: Colón buscaba una ruta a Asia, no un continente nuevo.</p>`,
    exercises: [
      { id: 'hm3-01', type: 'classify', q: 'Clasificá estas causas de la Revolución de Mayo.', cats: ['Estructural', 'Coyuntural', 'Desencadenante'],
        items: [
          { t: 'El monopolio comercial español, que perjudicaba a comerciantes y productores criollos', c: 0, why: 'Una condición de larguísimo plazo.' },
          { t: 'Las ideas ilustradas y el ejemplo de la independencia de Estados Unidos', c: 0, why: 'Cambios de ideas que venían de décadas.' },
          { t: 'Las invasiones inglesas (1806–1807), que armaron milicias criollas', c: 1, why: 'Hechos recientes que dieron a los criollos fuerza militar propia.' },
          { t: 'La invasión de Napoleón a España (1808) y la prisión del rey', c: 1, why: 'Dejó a las colonias sin una autoridad clara.' },
          { t: 'La noticia, en mayo de 1810, de que había caído la Junta Central de Sevilla', c: 2, why: 'Fue lo que disparó el Cabildo abierto del 22 de mayo.' }
        ],
        explain: 'Sin causas de fondo, la noticia de Sevilla no habría alcanzado para formar un gobierno propio.' },
      { id: 'hm3-02', type: 'mc', q: '¿Cuál de estas frases contiene un <b>anacronismo</b>?',
        options: [
          { t: 'Colón usó un mapa de América para planificar su primer viaje.', ok: true, why: 'Nadie en Europa sabía que existía América: Colón creía llegar a Asia.' },
          { t: 'Los romanos construyeron acueductos para abastecer a sus ciudades.', ok: false, why: 'Es correcto para la época.' },
          { t: 'En 1810 las noticias llegaban de Europa en barco, con semanas de demora.', ok: false, why: 'Correcto: no había telégrafo transatlántico.' },
          { t: 'Los incas registraban información con quipus (cuerdas con nudos).', ok: false, why: 'Es un dato correcto.' }
        ],
        explain: 'Un anacronismo traslada a una época algo (objetos, ideas, conocimientos) que no existía en ella.' },
      { id: 'hm3-03', type: 'match', q: 'Uní cada concepto con su definición.',
        pairs: [
          { l: 'Multicausalidad', r: 'Un hecho tiene varias causas que se combinan' },
          { l: 'Anacronismo', r: 'Ubicar algo en una época en la que no existía' },
          { l: 'Presentismo', r: 'Juzgar el pasado solo con valores de hoy' },
          { l: 'Contingencia', r: 'Lo que pasó podría haber sido distinto' },
          { l: 'Post hoc', r: 'Creer que algo es causa solo porque pasó antes' }
        ],
        explain: 'Son las herramientas básicas para no armar explicaciones simplistas del pasado (ni del presente).' },
      { id: 'hm3-04', type: 'mc', q: 'Alguien dice: "La Primera Guerra Mundial fue causada por el asesinato de un archiduque". ¿Qué le falta a esa explicación?',
        options: [
          { t: 'Distinguir el desencadenante de las causas de fondo: imperialismo, nacionalismos, alianzas y carrera armamentista.', ok: true, why: 'El atentado fue la chispa; el material inflamable ya estaba.' },
          { t: 'Nada: un solo hecho alcanza para explicar una guerra mundial.', ok: false, why: 'Hubo muchos atentados que no causaron guerras.' },
          { t: 'Decir quién disparó.', ok: false, why: 'Es un dato, pero no explica por qué se desató una guerra de esa escala.' },
          { t: 'Aclarar que fue en invierno.', ok: false, why: 'Fue el 28 de junio, y la estación no es la explicación.' }
        ],
        explain: 'Preguntá siempre: ¿por qué este hecho tuvo estas consecuencias justo en este momento? Eso te lleva a las causas de fondo.' },
      { id: 'hm3-05', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'Explicar por qué existía la esclavitud en el siglo XVIII es lo mismo que justificarla.', ok: false, why: 'Entender las causas no implica aprobarlas.' },
          { t: 'El determinismo supone que los hechos no podían haber sido de otra manera.', ok: true, why: 'Por eso ignora el peso de las decisiones y del azar.' },
          { t: 'Explicar la historia solo por las decisiones de un líder deja de lado las condiciones que le dieron poder.', ok: true, why: 'Es el sesgo del "gran hombre".' },
          { t: 'Si B pasó después de A, A seguro causó B.', ok: false, why: 'Es la falacia post hoc: la secuencia no prueba causa.' }
        ],
        explain: 'Pensar históricamente es combinar estructuras, procesos, decisiones y azar.' },
      { id: 'hm3-06', type: 'mc', q: 'La Peste Negra (1347–1351) mató a un tercio de Europa. Al faltar mano de obra, los campesinos sobrevivientes lograron mejores salarios y condiciones. Eso es un ejemplo de:',
        options: [
          { t: 'Una consecuencia no buscada.', ok: true, why: 'Nadie "planeó" la mejora; surgió de la escasez de trabajadores.' },
          { t: 'Un anacronismo.', ok: false, why: 'No hay nada fuera de época.' },
          { t: 'Una causa desencadenante de la peste.', ok: false, why: 'Es una consecuencia, no una causa.' },
          { t: 'Presentismo.', ok: false, why: 'No se está juzgando con valores actuales.' }
        ],
        explain: 'Muchos cambios históricos importantes son efectos que nadie buscó.' },
      { id: 'hm3-07', type: 'classify', q: '¿Es una causa o una consecuencia de la Revolución Industrial?', cats: ['Causa', 'Consecuencia'],
        items: [
          { t: 'Abundancia de carbón en Gran Bretaña', c: 0, why: 'Daba energía barata para las máquinas.' },
          { t: 'Crecimiento acelerado de las ciudades', c: 1, why: 'La gente migró del campo a las fábricas.' },
          { t: 'Capital acumulado por el comercio y las colonias', c: 0, why: 'Permitió invertir en fábricas.' },
          { t: 'Aparición de los sindicatos obreros', c: 1, why: 'Surgieron como respuesta a las condiciones de trabajo.' },
          { t: 'Salarios altos que hacían conveniente reemplazar trabajo por máquinas', c: 0, why: 'Es una de las explicaciones actuales más aceptadas.' }
        ],
        explain: 'Separar causas de consecuencias ordena cualquier proceso, y muchas consecuencias se vuelven causas del proceso siguiente.' }
    ]
  },
  {
    id: 'hist-met-4', title: 'Arqueología y datación: cómo se fecha el pasado', level: 2, req: ['hist-met-2'],
    lesson: `
<p>La <b>arqueología</b> estudia el pasado a partir de restos materiales: herramientas, huesos, construcciones, basura. Para la Prehistoria, sin escritura, es casi la única fuente.</p>
<h3>Datación relativa: qué es más antiguo</h3>
<p>La <b>estratigrafía</b> estudia las capas del suelo. Por la <b>ley de superposición</b>, si nada las removió, la capa de abajo es más antigua que la de arriba. Dice el orden, no cuántos años tiene cada cosa.</p>
<h3>Datación absoluta: cuántos años</h3>
<table>
<tr><th>Método</th><th>Qué fecha</th><th>Alcance</th></tr>
<tr><td><b>Radiocarbono (C-14)</b></td><td>Restos orgánicos: hueso, madera, carbón, semillas</td><td>Hasta ~50.000 años</td></tr>
<tr><td><b>Potasio-argón</b></td><td>Rocas volcánicas (y lo que está entre sus capas)</td><td>Miles de millones de años</td></tr>
<tr><td><b>Dendrocronología</b></td><td>Madera, por los anillos de crecimiento</td><td>Precisión de un año; unos miles de años</td></tr>
</table>
<p><b>Cómo funciona el C-14:</b> los seres vivos incorporan carbono-14 mientras viven. Al morir, deja de entrar y el que tienen decae: cada <b>5.730 años</b> (su vida media) queda la mitad. Midiendo cuánto queda se calcula hace cuánto murió. Después de ~50.000 años queda tan poco que no se puede medir: por eso no sirve para dinosaurios.</p>
<h3>El contexto vale tanto como el objeto</h3>
<p>Dónde estaba algo y junto a qué es información que se pierde para siempre si alguien lo saca sin registrar. En Argentina el patrimonio arqueológico y paleontológico está protegido por la <b>Ley 25.743</b>: no se puede sacar ni vender. Si encontrás algo, dejalo, registrá el lugar (foto, ubicación) y avisá a un museo o a la autoridad de patrimonio.</p>
<p>Hoy también se usa el <b>ADN antiguo</b> para reconstruir migraciones y parentescos.</p>`,
    exercises: [
      { id: 'hm4-01', type: 'steps', q: 'El C-14 tiene una vida media de <b>5.730 años</b>: cada 5.730 años queda la mitad. Un carbón de un fogón conserva el <b>25 %</b> del C-14 que tenía la madera viva.',
        steps: [
          { q: '¿Cuántas vidas medias pasaron? (100 % → 50 % → 25 %)', a: 2, unit: 'vidas medias', explain: 'Dos mitades: 100 → 50 → 25.' },
          { q: '¿Hace cuántos años se quemó, aproximadamente?', a: 11460, unit: 'años', hint: '2 · 5730', explain: '2 · 5730 = 11460 años.' },
          { q: 'Si conservara el 12,5 %, ¿cuántos años tendría?', a: 17190, unit: 'años', hint: 'Tres vidas medias', explain: '3 · 5730 = 17190 años.' }
        ],
        explain: 'Cada vida media se pierde la mitad del C-14 que quedaba, por eso la cuenta va de a mitades y no se resta siempre lo mismo.' },
      { id: 'hm4-02', type: 'mc', q: '¿Cuál de estos objetos se puede fechar <b>directamente</b> con radiocarbono?',
        options: [
          { t: 'Un trozo de carbón de un fogón antiguo.', ok: true, why: 'Es materia orgánica (madera quemada).' },
          { t: 'Una punta de flecha de piedra.', ok: false, why: 'La piedra no es orgánica. Se fecha por lo orgánico que la acompaña.' },
          { t: 'Un fósil de dinosaurio.', ok: false, why: 'Tiene más de 66 millones de años: mucho más que el alcance del C-14.' },
          { t: 'Una moneda de bronce.', ok: false, why: 'Es metal: no tiene C-14 de un ser vivo.' }
        ],
        explain: 'El C-14 mide cuánto tiempo pasó desde que murió un ser vivo, por eso solo sirve para restos orgánicos de menos de ~50.000 años.' },
      { id: 'hm4-03', type: 'order', q: 'En una excavación aparecen estas capas, sin remover. Ordenalas de la <b>más antigua</b> a la <b>más reciente</b>.',
        lines: ['Ceniza volcánica sin restos humanos (abajo de todo)', 'Puntas de piedra y huesos de guanaco', 'Fragmentos de cerámica', 'Un clavo de hierro y vidrio', 'Una lata de gaseosa (en la superficie)'],
        explain: 'Ley de superposición: lo de abajo se depositó primero. Además, el hierro y el vidrio llegaron con los europeos, y la lata es actual.' },
      { id: 'hm4-04', type: 'match', q: 'Uní cada método con lo que permite fechar.',
        pairs: [
          { l: 'Radiocarbono', r: 'Restos orgánicos de hasta ~50.000 años' },
          { l: 'Potasio-argón', r: 'Rocas volcánicas de millones de años' },
          { l: 'Dendrocronología', r: 'Madera, con precisión de un año' },
          { l: 'Estratigrafía', r: 'El orden relativo de las capas' }
        ],
        explain: 'Se combinan: la estratigrafía ordena y los métodos absolutos ponen números.' },
      { id: 'hm4-05', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'La datación relativa dice cuántos años tiene un objeto.', ok: false, why: 'Solo dice si es más antiguo o más reciente que otro.' },
          { t: 'El lugar exacto y lo que rodeaba a un objeto son información histórica.', ok: true, why: 'Sin contexto, un objeto dice muy poco.' },
          { t: 'En Argentina podés llevarte a tu casa restos arqueológicos o fósiles que encuentres.', ok: false, why: 'La Ley 25.743 lo prohíbe: son patrimonio de todos.' },
          { t: 'Los fósiles de homínidos de África se fechan por las capas volcánicas que los rodean.', ok: true, why: 'Con potasio-argón sobre las cenizas de arriba y de abajo.' }
        ],
        explain: 'Fechar bien es la base de cualquier relato sobre la Prehistoria.' },
      { id: 'hm4-06', type: 'mc', q: 'Caminando por la estepa fueguina encontrás una punta de flecha. ¿Qué conviene hacer?',
        options: [
          { t: 'Dejarla donde está, sacar una foto con la ubicación y avisar a un museo o a la autoridad de patrimonio.', ok: true, why: 'Así se conserva el contexto y un especialista puede estudiar el sitio.' },
          { t: 'Llevarla a casa para que no se pierda.', ok: false, why: 'Se pierde el contexto y además es ilegal.' },
          { t: 'Venderla a un coleccionista.', ok: false, why: 'Es ilegal y alimenta el saqueo de sitios.' },
          { t: 'Seguir cavando para buscar más.', ok: false, why: 'Una excavación sin registro destruye el sitio.' }
        ],
        explain: 'Un hallazgo bien registrado puede cambiar lo que se sabe de un lugar; uno sacado de su sitio es solo un objeto lindo.' },
      { id: 'hm4-07', type: 'mc', q: '¿Por qué la arqueología es la fuente principal para estudiar la Prehistoria?',
        options: [
          { t: 'Porque no hay documentos escritos: solo quedan restos materiales.', ok: true, why: 'La Prehistoria se define justamente como el período anterior a la escritura.' },
          { t: 'Porque los arqueólogos son más confiables que los historiadores.', ok: false, why: 'No es una cuestión de confianza sino de qué fuentes existen.' },
          { t: 'Porque la escritura de esa época está en idiomas desconocidos.', ok: false, why: 'Sin escritura no hay textos, ni conocidos ni desconocidos.' },
          { t: 'Porque es más barata.', ok: false, why: 'No tiene que ver con el costo.' }
        ],
        explain: 'Las fuentes disponibles definen qué preguntas se pueden responder sobre cada época.' }
    ]
  },
  {
    id: 'hist-met-5', title: 'Memoria, mitos y propaganda: cómo verificar un relato', level: 2, req: ['cs-3'],
    lesson: `
<h3>Historia y memoria</h3>
<p>La <b>memoria colectiva</b> es cómo un grupo recuerda su pasado: es selectiva, emotiva y está ligada a su identidad (actos, monumentos, feriados). La <b>historia</b> intenta reconstruir el pasado con método: fuentes, crítica y debate entre especialistas. Se necesitan y se corrigen mutuamente. En Argentina, el 24 de marzo es el Día Nacional de la Memoria por la Verdad y la Justicia.</p>
<p>La <b>historia oral</b> (entrevistas a quienes vivieron algo) recupera voces que no quedaron en archivos, pero como toda fuente se contrasta.</p>
<h3>Revisar no es negar</h3>
<p>La historia se <b>revisa</b> todo el tiempo: aparecen fuentes nuevas, preguntas nuevas. Eso es legítimo. El <b>negacionismo</b> es otra cosa: negar hechos probados (por ejemplo, el Holocausto) contra toda la evidencia, en general con fines políticos.</p>
<p>Los Estados y movimientos políticos usan el pasado: fechas patrias, héroes, "tradiciones" que a veces son recientes (el historiador Eric Hobsbawm las llamó <b>tradiciones inventadas</b>).</p>
<h3>Mitos muy difundidos</h3>
<ul>
<li>Los vikingos <b>no</b> usaban cascos con cuernos: es una invención del siglo XIX (vestuario de ópera).</li>
<li>En la Edad Media la gente educada <b>sabía</b> que la Tierra es esférica; Eratóstenes calculó su tamaño hacia el 240 a.C.</li>
<li>Napoleón medía alrededor de 1,69 m, lo normal para su época: el mito viene de confundir pulgadas francesas e inglesas y de la propaganda británica.</li>
<li>La Gran Muralla china <b>no</b> se ve a simple vista desde la Luna.</li>
</ul>
<h3>Cómo verificar una afirmación histórica</h3>
<ol><li>¿Qué fuente lo dice? ¿Es primaria o secundaria? ¿Se puede consultar?</li>
<li>¿Qué dicen los historiadores profesionales sobre el tema? ¿Hay consenso o debate?</li>
<li>¿Quién lo difunde y qué gana con eso?</li>
<li>Las <b>frases célebres sin fuente</b> suelen ser falsas o apócrifas: buscá el documento original (carta, discurso, fecha).</li></ol>`,
    exercises: [
      { id: 'hm5-01', type: 'tf', q: 'Marcá V o F sobre estos "datos históricos" muy repetidos.',
        statements: [
          { t: 'Los vikingos usaban cascos con cuernos en combate.', ok: false, why: 'Ningún casco vikingo hallado tiene cuernos: es una imagen del siglo XIX.' },
          { t: 'En la Edad Media se creía que la Tierra era plana.', ok: false, why: 'La esfericidad era conocida por las personas educadas desde la Antigüedad.' },
          { t: 'Napoleón era muy bajo para su época.', ok: false, why: 'Medía cerca de 1,69 m, una altura normal entonces.' },
          { t: 'Eratóstenes calculó el tamaño de la Tierra en la Antigüedad.', ok: true, why: 'Hacia el 240 a.C., comparando sombras en dos ciudades.' }
        ],
        explain: 'Muchos "datos" que todos repiten no resisten una búsqueda de fuentes.' },
      { id: 'hm5-02', type: 'mc', q: '¿Qué diferencia una revisión histórica legítima del <b>negacionismo</b>?',
        options: [
          { t: 'La revisión se basa en fuentes y evidencia nueva y se somete a debate; el negacionismo niega hechos probados contra la evidencia.', ok: true, why: 'El método es lo que las distingue, no la conclusión.' },
          { t: 'La revisión siempre confirma lo que ya se sabía.', ok: false, why: 'Una revisión puede cambiar bastante lo que se creía.' },
          { t: 'No hay diferencia: toda revisión es negacionismo.', ok: false, why: 'Revisar con evidencia es el trabajo normal de la historia.' },
          { t: 'El negacionismo lo hacen solo historiadores profesionales.', ok: false, why: 'En general viene de fuera de la disciplina y con fines políticos.' }
        ],
        explain: 'Preguntá: ¿con qué evidencia? ¿La discutió alguien que sabe del tema?' },
      { id: 'hm5-03', type: 'classify', q: '¿Describe a la historia (como disciplina) o a la memoria colectiva?', cats: ['Historia', 'Memoria colectiva'],
        items: [
          { t: 'Contrasta fuentes y puede contradecir lo que el grupo cree', c: 0, why: 'Su compromiso es con la evidencia.' },
          { t: 'Se transmite en actos, monumentos y fechas conmemorativas', c: 1, why: 'Son formas de recordar en común.' },
          { t: 'Es selectiva y está ligada a la identidad del grupo', c: 1, why: 'Recuerda lo que le da sentido al grupo.' },
          { t: 'Sus conclusiones se publican y otros especialistas las discuten', c: 0, why: 'El debate entre pares es parte del método.' }
        ],
        explain: 'Las dos son valiosas; confundirlas lleva a pedirle a la historia que confirme identidades o a la memoria que sea "objetiva".' },
      { id: 'hm5-04', type: 'mc', q: 'Te llega una imagen con una frase atribuida a San Martín que justo apoya a un político actual. ¿Qué hacés primero?',
        options: [
          { t: 'Busco la fuente original (carta o documento con fecha) o un historiador que la cite.', ok: true, why: 'Muchísimas frases de próceres que circulan son inventadas o sacadas de contexto.' },
          { t: 'La comparto: si la dijo San Martín, tiene razón.', ok: false, why: 'Primero hay que saber si la dijo, y en qué contexto.' },
          { t: 'Me fijo cuántos "me gusta" tiene.', ok: false, why: 'La popularidad no prueba nada.' },
          { t: 'La descarto porque toda frase histórica es falsa.', ok: false, why: 'Tampoco: hay que verificar, no rechazar todo.' }
        ],
        explain: 'Regla práctica: sin fuente verificable, una cita célebre es solo una frase linda.' },
      { id: 'hm5-05', type: 'mc', q: '¿Para qué sirve especialmente la <b>historia oral</b>?',
        options: [
          { t: 'Para recuperar experiencias de personas o grupos que no dejaron documentos escritos.', ok: true, why: 'Trabajadores, migrantes, pueblos originarios, excombatientes: voces que no están en los archivos oficiales.' },
          { t: 'Para reemplazar todas las fuentes escritas.', ok: false, why: 'Se complementan.' },
          { t: 'Para obtener relatos sin sesgo.', ok: false, why: 'Los recuerdos también tienen sesgo y se modifican con el tiempo.' },
          { t: 'Solo para estudiar la Prehistoria.', ok: false, why: 'Sirve para el pasado reciente, del que quedan testigos vivos.' }
        ],
        explain: 'La memoria de los testigos es una fuente más: valiosa y, como todas, a contrastar.' },
      { id: 'hm5-06', type: 'match', q: 'Uní cada mito con lo que realmente se sabe.',
        pairs: [
          { l: 'Cascos vikingos con cuernos', r: 'Invento del vestuario de ópera del siglo XIX' },
          { l: 'Tierra plana en la Edad Media', r: 'La esfericidad se conocía desde los griegos' },
          { l: 'Napoleón bajísimo', r: 'Altura normal, confusión de unidades y propaganda' },
          { l: 'Muralla china visible desde la Luna', r: 'Es demasiado angosta para verse a esa distancia' }
        ],
        explain: 'Los mitos sobreviven porque son buenas historias, no porque tengan fuentes.' }
    ]
  }
  ],
  exam: {
    title: 'Autoevaluación: método histórico',
    minutes: 30,
    pick: 10,
    types: ['mc', 'tf', 'classify', 'match', 'order', 'steps'],
    note: 'Fuentes, siglos y fechas, causas, datación y verificación de relatos.'
  }
});
UTN.addGuide('hist-metodo', [{
    id: 'cs-g-3',
    title: 'Cómo se hace historia: fuentes y sesgo',
    html: `
<p>La historia es una disciplina que reconstruye el pasado a partir de sus rastros. Su método consiste en formular preguntas, buscar fuentes y evaluarlas antes de sacar conclusiones.</p>
<h3>Fuentes primarias y secundarias</h3>
<p>Las <b>primarias</b> son producidas en la época estudiada: cartas, diarios, leyes, expedientes, fotografías, objetos. Las <b>secundarias</b> son trabajos posteriores que analizan esas fuentes, como libros, artículos o enciclopedias.</p>
<h3>Sesgo</h3>
<p>Toda fuente tiene una perspectiva. Un testimonio puede exagerar, omitir o defender intereses. Un documento oficial puede mostrar lo que el poder quería mostrar. Un análisis actual puede leer el pasado con preguntas de hoy. Reconocer el sesgo no invalida la fuente: la vuelve utilizable.</p>
<h3>Crítica de fuentes</h3>
<ul>
<li><b>Crítica externa</b>: ¿el documento es auténtico? ¿Quién lo produjo, cuándo y dónde?</li>
<li><b>Crítica interna</b>: ¿qué dice, con qué intención y qué tan preciso es?</li>
</ul>
<div class="tip">Cuando un relato histórico te convenza demasiado, preguntate quién lo escribió y para quién. Buscá una segunda fuente que cuente lo mismo desde otro lugar.</div>
<h3>Contexto</h3>
<p>Ninguna fuente se entiende fuera de su época. Las condiciones sociales, económicas y políticas explican por qué se dijo algo, y también por qué se calló.</p>`
  }]);
UTN.addExercises('cs-3', [
  { id: 'cs-3-07', type: 'classify', q: 'Las fuentes no son solo escritas. ¿De qué tipo es cada una?', cats: ['Escrita', 'Oral', 'Material', 'Iconográfica'],
    items: [
      { t: 'El acta del Cabildo del 25 de mayo de 1810', c: 0, why: 'Un documento escrito.' },
      { t: 'Una entrevista grabada a un excombatiente de Malvinas', c: 1, why: 'Un testimonio oral.' },
      { t: 'Restos de un fogón con huesos y puntas de piedra', c: 2, why: 'Restos materiales.' },
      { t: 'Una pintura de la época que muestra el Cabildo', c: 3, why: 'Una imagen.' },
      { t: 'Una moneda acuñada en 1813', c: 2, why: 'Un objeto.' }
    ],
    explain: 'Cada tipo de fuente responde preguntas distintas; combinarlas da una imagen más completa.' },
  { id: 'cs-3-08', type: 'mc', q: 'Dos fuentes de la época cuentan una batalla de manera opuesta. ¿Qué hace un historiador?',
    options: [
      { t: 'Analiza quién produjo cada una y con qué interés, y busca una tercera fuente independiente. La contradicción misma también es un dato.', ok: true, why: 'Así trabaja la crítica de fuentes.' },
      { t: 'Elige la que le parece más convincente.', ok: false, why: 'Convencer no es lo mismo que ser confiable.' },
      { t: 'Descarta las dos.', ok: false, why: 'Las dos sirven, aunque sea para entender cómo cada bando contó los hechos.' },
      { t: 'Promedia las dos versiones.', ok: false, why: 'La verdad no está necesariamente en el medio.' }
    ],
    explain: 'Contrastar fuentes y explicar por qué difieren es el corazón del método histórico.' }
]);
