/* Historia · Edad Media (siglos V a XV), en Europa, el mundo islámico, Asia y América.
   El tema cs-hist-3 viene de la vieja materia "Historia" (conserva su id). */
UTN.addSubject({
  id: 'hist-media',
  name: 'Edad Media (siglos V–XV)',
  short: 'Edad Media',
  color: 'hist',
  blurb: 'Mil años mucho más interesantes que el mito de la "edad oscura": feudalismo, Bizancio, el islam, los mongoles, la peste y las civilizaciones de América antes de 1492.',
  stages: [
  {
    id: 'cs-hist-3',
    title: 'Edad Media, feudalismo y el mundo islámico',
    level: 1,
    lesson: `
<p><i>Conexión presente:</i> Las <b>universidades</b>, los <b>gremios profesionales</b>, los municipios autónomos y el intercambio científico euroasiático se gestaron en el Medioevo.</p>
<table>
<tr><th>Ámbito</th><th>Rasgos principales</th></tr>
<tr><td><b>Feudalismo europeo</b></td><td>Fragmentación del poder político en señores feudales; economía agraria de subsistencia con servidumbre; rol unificador de la Iglesia católica.</td></tr>
<tr><td><b>Mundo islámico</b></td><td>Redes comerciales urbanas, preservación y ampliación de la filosofía griega, avances fundamentales en álgebra, medicina, óptica y astronomía.</td></tr>
</table>
<p><b>Superar el mito:</b> La Edad Media no fue una noche oscura de mil años. Fue un período de profundas transformaciones técnicas (arado de vertedera, molinos, rotación trienal) que hicieron posible el posterior Renacimiento.</p>`,
    exercises: [
      { id: 'cs-hist-3-01', type: 'classify', q: 'Clasificá cada rasgo según pertenezca a la Europa feudal o al mundo islámico medieval.',
        cats: ['Europa feudal', 'Mundo islámico medieval'],
        items: [
          { t: 'Economía basada en el feudo rural y servidumbre campesina', c: 0, why: 'Base socioeconómica de los siglos IX a XII en Occidente.' },
          { t: 'Desarrollo del álgebra, la medicina clínica (Avicena) y la preservación de Aristóteles', c: 1, why: 'Centros intelectuales en Bagdad, Córdoba y El Cairo.' },
          { t: 'Poder político fragmentado en castillos y señores de la guerra', c: 0, why: 'Ausencia de un poder central fuerte tras la caída de Roma.' },
          { t: 'Extensa red de comercio marítimo y terrestre entre Asia, África y el Mediterráneo', c: 1, why: 'Rutas comerciales de las caravanas y navegación en el Índico.' }
        ],
        hints: ['El mundo islámico medieval era urbano y comercial; Europa feudal era eminentemente rural.'],
        explain: 'Mientras Europa vivía la dispersión feudal, el mundo islámico florecía como eje comercial y científico.'
      }
    ]
  },
  {
    id: 'hmed-2', title: 'Iglesia, Bizancio, cruzadas y universidades', level: 1, req: ['cs-hist-3'],
    lesson: `
<h3>La Iglesia, el gran poder unificador</h3>
<p>Tras la caída de Roma, la <b>Iglesia católica</b> fue la institución más extendida de Europa occidental: organizaba la vida religiosa, tenía tierras, cobraba el diezmo y sus <b>monasterios</b> copiaban y conservaban libros antiguos. El papa disputaba poder con reyes y emperadores (Carlomagno fue coronado emperador por el papa en el año 800).</p>
<h3>Bizancio</h3>
<p>El Imperio romano de Oriente, con capital en <b>Constantinopla</b> (hoy Estambul), duró hasta <b>1453</b>, cuando la conquistaron los turcos otomanos. Su emperador <b>Justiniano</b> (siglo VI) recopiló el derecho romano: gracias a eso llegó a nuestros códigos. En <b>1054</b> se separaron la Iglesia católica (Roma) y la ortodoxa (Constantinopla): el <b>Cisma de Oriente</b>.</p>
<h3>Cruzadas y Reconquista</h3>
<p>Las <b>cruzadas</b> (1096–1291) fueron expediciones militares cristianas para conquistar Jerusalén y Tierra Santa. Mezclaban fe, ambición de tierras, comercio (Venecia y Génova se enriquecieron) y política. A la larga fracasaron, pero aumentaron el contacto con el mundo islámico y bizantino. En la península ibérica, los reinos cristianos fueron recuperando territorio de <b>al-Ándalus</b> (musulmán desde 711) hasta tomar Granada en <b>1492</b>.</p>
<h3>Universidades</h3>
<p>Las primeras universidades europeas (Bolonia ~1088, París, Oxford, Salamanca) nacieron en la Edad Media como gremios de maestros y estudiantes. De ahí vienen los títulos de bachiller, licenciado y doctor.</p>`,
    exercises: [
      { id: 'hmed2-01', type: 'mc', q: '¿Por qué la caída de Constantinopla en 1453 se usa como fin de la Edad Media?',
        options: [
          { t: 'Porque terminó con el último resto del Imperio romano, el Imperio bizantino.', ok: true, why: 'Es un hito simbólico: se cierra una historia de más de dos mil años.' },
          { t: 'Porque ese año terminó la peste.', ok: false, why: 'La gran peste fue un siglo antes.' },
          { t: 'Porque se inventó la rueda.', ok: false, why: 'La rueda es milenios anterior.' },
          { t: 'Porque Colón llegó a América ese año.', ok: false, why: 'Colón llegó en 1492; es el otro hito posible.' }
        ],
        explain: 'Como toda periodización, es una convención: hay quien prefiere 1492.' },
      { id: 'hmed2-02', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'Los monasterios medievales conservaron y copiaron muchos textos antiguos.', ok: true, why: 'Los monjes copistas fueron clave para que llegaran hasta hoy.' },
          { t: 'El Cisma de 1054 separó a católicos y ortodoxos.', ok: true, why: 'Roma y Constantinopla se excomulgaron mutuamente.' },
          { t: 'Las cruzadas lograron un dominio cristiano permanente de Jerusalén.', ok: false, why: 'Los reinos cruzados duraron menos de dos siglos.' },
          { t: 'Las universidades se inventaron en el siglo XIX.', ok: false, why: 'Nacieron en la Edad Media: Bolonia, hacia 1088.' }
        ],
        explain: 'La Edad Media construyó instituciones que siguen existiendo: universidades, la Iglesia, municipios.' },
      { id: 'hmed2-03', type: 'order', q: 'Ordená cronológicamente.',
        lines: ['Conquista musulmana de la península ibérica', 'Carlomagno coronado emperador', 'Cisma entre católicos y ortodoxos', 'Primera cruzada', 'Caída de Constantinopla', 'Toma de Granada, fin de la Reconquista'],
        explain: '711 · 800 · 1054 · 1096 · 1453 · 1492.' },
      { id: 'hmed2-04', type: 'classify', q: '¿Qué motivos movieron a las cruzadas?', cats: ['Religioso', 'Económico', 'Político'],
        items: [
          { t: 'Recuperar los lugares sagrados de Jerusalén', c: 0, why: 'El motivo declarado.' },
          { t: 'Controlar rutas comerciales del Mediterráneo oriental', c: 1, why: 'Venecia y Génova ganaron mucho.' },
          { t: 'Conseguir tierras para hijos de nobles sin herencia', c: 1, why: 'La herencia solía ir al primogénito.' },
          { t: 'Fortalecer el liderazgo del papa sobre los reyes', c: 2, why: 'El papado ganaba autoridad al convocarlas.' },
          { t: 'Obtener el perdón de los pecados', c: 0, why: 'Se ofrecían indulgencias a los cruzados.' }
        ],
        explain: 'Casi ningún gran hecho histórico tiene un solo motivo.' },
      { id: 'hmed2-05', type: 'match', q: 'Uní cada término con su significado.',
        pairs: [
          { l: 'Bizancio', r: 'Imperio romano de Oriente' },
          { l: 'Al-Ándalus', r: 'Territorio musulmán en la península ibérica' },
          { l: 'Diezmo', r: 'Impuesto a la Iglesia: la décima parte de la producción' },
          { l: 'Reconquista', r: 'Avance de los reinos cristianos ibéricos sobre al-Ándalus' }
        ],
        explain: 'El año 1492 une dos historias: termina la Reconquista y empieza la conquista de América.' },
      { id: 'hmed2-06', type: 'mc', q: '¿Qué aporte de Bizancio llega directamente a nuestro derecho?',
        options: [
          { t: 'La recopilación del derecho romano ordenada por Justiniano.', ok: true, why: 'El "Corpus Iuris Civilis" fue redescubierto en Bolonia y es base del derecho civil.' },
          { t: 'La Constitución de Estados Unidos.', ok: false, why: 'Es del siglo XVIII y no viene de Bizancio.' },
          { t: 'El voto secreto.', ok: false, why: 'No tiene relación.' },
          { t: 'Ninguno.', ok: false, why: 'Sin Justiniano, gran parte del derecho romano se habría perdido.' }
        ],
        explain: 'El Código Civil argentino (Vélez Sarsfield, 1869) y el actual Código Civil y Comercial tienen esa raíz romana.' }
    ]
  },
  {
    id: 'hmed-3', title: 'Ciudades, mongoles, China y la Peste Negra', level: 2, req: ['hmed-2'],
    lesson: `
<h3>Renacen las ciudades</h3>
<p>Entre los siglos XI y XIII, con mejores técnicas agrícolas (arado pesado, molinos, rotación de cultivos), Europa produjo más y creció. Renacieron las <b>ciudades</b> y el comercio, con ferias y bancos. Surgió la <b>burguesía</b> (habitantes de los "burgos", comerciantes y artesanos organizados en <b>gremios</b>), un grupo que no encajaba en el esquema feudal.</p>
<h3>Asia: China y los mongoles</h3>
<p>La China de la dinastía <b>Song</b> (960–1279) era probablemente la sociedad más avanzada del mundo: pólvora, brújula, imprenta y papel moneda. En el siglo XIII, <b>Gengis Kan</b> unió a los mongoles y su imperio llegó a ser el más grande territorio continuo de la historia, de Corea a Europa del Este. Bajo su control, la <b>Ruta de la Seda</b> fue segura: viajaron mercaderes como Marco Polo… y también enfermedades.</p>
<h3>La Peste Negra (1347–1351)</h3>
<p>La peste bubónica, causada por la bacteria <i>Yersinia pestis</i> (transmitida por pulgas de roedores y también entre personas), llegó a Europa por las rutas comerciales y mató a <b>entre un tercio y la mitad</b> de la población. Consecuencias: faltó mano de obra, los campesinos sobrevivientes consiguieron mejores salarios y en Europa occidental la servidumbre se debilitó; también hubo persecuciones (se culpó a los judíos) y crisis religiosa.</p>
<p>El siglo XIV fue de crisis: hambrunas, peste, la Guerra de los Cien Años entre Francia e Inglaterra y revueltas campesinas.</p>`,
    exercises: [
      { id: 'hmed3-01', type: 'mc', q: '¿Por qué la Peste Negra terminó mejorando las condiciones de muchos campesinos?',
        options: [
          { t: 'Porque murió tanta gente que faltaba mano de obra, y los sobrevivientes podían exigir más.', ok: true, why: 'Oferta y demanda aplicada al trabajo.' },
          { t: 'Porque los reyes decidieron ser más generosos.', ok: false, why: 'De hecho intentaron congelar los salarios, sin éxito.' },
          { t: 'Porque la peste solo mató nobles.', ok: false, why: 'Mató a todos los grupos sociales.' },
          { t: 'No las mejoró.', ok: false, why: 'En Europa occidental, a mediano plazo, sí.' }
        ],
        explain: 'Es un ejemplo clásico de consecuencia no buscada.' },
      { id: 'hmed3-02', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'La Peste Negra la causaba una bacteria transmitida por pulgas, entre otras vías.', ok: true, why: 'Yersinia pestis.' },
          { t: 'La pólvora, la brújula y la imprenta se desarrollaron primero en China.', ok: true, why: 'Varios siglos antes que en Europa.' },
          { t: 'El Imperio mongol fue el territorio continuo más grande de la historia.', ok: true, why: 'Del Pacífico a Europa del Este.' },
          { t: 'La Peste Negra mató a menos del 5 % de los europeos.', ok: false, why: 'Entre un tercio y la mitad.' }
        ],
        explain: 'El mundo medieval estaba mucho más conectado de lo que suele creerse, para bien y para mal.' },
      { id: 'hmed3-03', type: 'classify', q: '¿Fue causa o consecuencia de la Peste Negra en Europa?', cats: ['Causa o vía de llegada', 'Consecuencia'],
        items: [
          { t: 'Rutas comerciales que unían Asia con el Mediterráneo', c: 0, why: 'Por ahí viajaron la bacteria, las pulgas y los roedores.' },
          { t: 'Escasez de mano de obra y aumento de salarios', c: 1, why: 'Murió muchísima gente.' },
          { t: 'Ciudades densas con poca higiene', c: 0, why: 'Facilitaban el contagio.' },
          { t: 'Persecución de comunidades judías acusadas de envenenar pozos', c: 1, why: 'Búsqueda de chivos expiatorios.' },
          { t: 'Debilitamiento de la servidumbre en Europa occidental', c: 1, why: 'Los señores tuvieron que ofrecer mejores condiciones.' }
        ],
        explain: 'Una epidemia es un hecho biológico con causas y consecuencias sociales.' },
      { id: 'hmed3-04', type: 'match', q: 'Uní cada término con su definición.',
        pairs: [
          { l: 'Burguesía', r: 'Habitantes de las ciudades dedicados al comercio y los oficios' },
          { l: 'Gremio', r: 'Asociación de artesanos de un mismo oficio' },
          { l: 'Ruta de la Seda', r: 'Red comercial entre China y el Mediterráneo' },
          { l: 'Dinastía Song', r: 'China medieval, muy avanzada técnicamente' }
        ],
        explain: 'La burguesía va a ser protagonista de la Edad Moderna y de las revoluciones.' },
      { id: 'hmed3-05', type: 'mc', q: 'La Peste Negra y la pandemia de COVID-19 se parecen en que:',
        options: [
          { t: 'Ambas se difundieron por las redes de comercio y viaje de su época.', ok: true, why: 'Caravanas y barcos entonces; aviones ahora.' },
          { t: 'Ambas las causó el mismo microbio.', ok: false, why: 'Una bacteria y un virus distintos.' },
          { t: 'Ambas mataron a la mitad de la población mundial.', ok: false, why: 'La mortalidad fue muy distinta.' },
          { t: 'En ninguna hubo búsqueda de culpables.', ok: false, why: 'En ambas aparecieron chivos expiatorios.' }
        ],
        explain: 'Comparar épocas sirve si se distinguen las semejanzas reales de las diferencias.' },
      { id: 'hmed3-06', type: 'order', q: 'Ordená cronológicamente.',
        lines: ['Comienza la dinastía Song en China', 'Renacimiento urbano y comercial en Europa', 'Gengis Kan unifica a los mongoles', 'Viajes de Marco Polo a China', 'Peste Negra en Europa'],
        explain: '960 · siglos XI–XIII · 1206 · fines del s. XIII · 1347–1351.' }
    ]
  },
  {
    id: 'hmed-4', title: 'América antes de 1492: mayas, mexicas, incas y pueblos del actual territorio argentino', level: 2, req: [],
    lesson: `
<p>Cuando llegaron los europeos, América tenía decenas de millones de habitantes y sociedades muy diversas: desde grandes imperios con ciudades más grandes que las europeas hasta grupos de cazadores-recolectores.</p>
<table>
<tr><th>Sociedad</th><th>Dónde y cuándo</th><th>Rasgos clave</th></tr>
<tr><td><b>Mayas</b></td><td>Sur de México y Centroamérica; apogeo ~250–900</td><td>Ciudades-estado (no un imperio), escritura completa, calendario muy preciso, uso del <b>cero</b>, astronomía</td></tr>
<tr><td><b>Mexicas</b> (aztecas)</td><td>Centro de México; Tenochtitlan fundada en 1325</td><td>Imperio basado en el <b>tributo</b> de pueblos sometidos; Tenochtitlan tenía unos 200.000 habitantes</td></tr>
<tr><td><b>Incas</b></td><td>Andes, desde el sur de Colombia hasta el centro de Chile y el noroeste argentino; expansión en el siglo XV</td><td>Capital en Cusco, red de caminos (<b>Qhapaq Ñan</b>), registros con <b>quipus</b>, trabajo por turnos para el Estado (mita)</td></tr>
</table>
<h3>En el actual territorio argentino</h3>
<ul>
<li><b>Noroeste:</b> diaguitas/calchaquíes, agricultores con terrazas y riego; parte de la región quedó bajo dominio inca.</li>
<li><b>Noreste:</b> guaraníes (agricultores de selva) y pueblos del Chaco (qom, wichí, mocoví).</li>
<li><b>Cuyo y centro:</b> huarpes, comechingones.</li>
<li><b>Pampa y Patagonia:</b> tehuelches (aónikenk), y más tarde mapuches desde Chile.</li>
<li><b>Tierra del Fuego:</b> <b>selk'nam</b> (cazadores de guanaco en la isla), <b>haush</b>, y <b>yaganes</b> y kawésqar, canoeros del Beagle y los canales.</li>
</ul>
<p>Hablar de "descubrimiento" de América es una mirada europea: el continente estaba habitado desde hacía más de 15.000 años.</p>`,
    exercises: [
      { id: 'hmed4-01', type: 'classify', q: '¿Mayas, mexicas o incas?', cats: ['Mayas', 'Mexicas', 'Incas'],
        items: [
          { t: 'Red de caminos de miles de kilómetros por los Andes', c: 2, why: 'El Qhapaq Ñan.' },
          { t: 'Ciudades-estado independientes con escritura jeroglífica', c: 0, why: 'Nunca formaron un imperio unificado.' },
          { t: 'Capital en una isla del lago Texcoco', c: 1, why: 'Tenochtitlan, hoy Ciudad de México.' },
          { t: 'Registro de información con cuerdas y nudos (quipus)', c: 2, why: 'Para censos y tributos.' },
          { t: 'Uso del cero y calendario muy preciso', c: 0, why: 'Siglos antes que en Europa.' },
          { t: 'Imperio sostenido por el tributo de pueblos sometidos', c: 1, why: 'Por eso muchos pueblos se aliaron con Cortés.' }
        ],
        explain: 'Eran sociedades muy distintas entre sí, separadas por miles de kilómetros y siglos.' },
      { id: 'hmed4-02', type: 'match', q: 'Uní cada pueblo con su región.',
        pairs: [
          { l: 'Diaguitas', r: 'Noroeste (valles calchaquíes)' },
          { l: 'Guaraníes', r: 'Noreste (selva)' },
          { l: 'Huarpes', r: 'Cuyo' },
          { l: 'Selk\'nam', r: 'Isla Grande de Tierra del Fuego' },
          { l: 'Yaganes', r: 'Canal Beagle (canoeros)' }
        ],
        explain: 'El territorio que hoy es Argentina tenía decenas de pueblos con economías y lenguas distintas.' },
      { id: 'hmed4-03', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'El Imperio inca llegó hasta el noroeste del actual territorio argentino.', ok: true, why: 'Hay caminos y fortalezas incas en Jujuy, Salta, Catamarca, La Rioja, San Juan y Mendoza.' },
          { t: 'Tenochtitlan era más pequeña que cualquier ciudad europea de su época.', ok: false, why: 'Con unos 200.000 habitantes, era más grande que casi todas.' },
          { t: 'Los mayas formaban un único imperio centralizado.', ok: false, why: 'Eran ciudades-estado que competían entre sí.' },
          { t: 'Los selk\'nam eran cazadores de guanacos.', ok: true, why: 'Vivían en la estepa y los bosques de la isla.' }
        ],
        explain: 'Las sociedades americanas tenían una complejidad que la idea de "descubrimiento" esconde.' },
      { id: 'hmed4-04', type: 'mc', q: '¿Por qué muchos historiadores evitan decir que Colón "descubrió" América?',
        options: [
          { t: 'Porque el continente estaba habitado por millones de personas desde hacía más de 15.000 años: el término solo tiene sentido desde Europa.', ok: true, why: 'Por eso se habla de "llegada", "encuentro" o "conquista".' },
          { t: 'Porque Colón nunca llegó a América.', ok: false, why: 'Llegó en 1492, aunque creyó que estaba en Asia.' },
          { t: 'Porque América la descubrieron los romanos.', ok: false, why: 'No hay evidencia.' },
          { t: 'Porque está prohibido decirlo.', ok: false, why: 'Es una discusión sobre precisión, no una prohibición.' }
        ],
        explain: 'Las palabras con que se nombran los hechos llevan un punto de vista: parte de la crítica de fuentes.' },
      { id: 'hmed4-05', type: 'order', q: 'Ordená cronológicamente.',
        lines: ['Primeros pobladores de América', 'Apogeo de las ciudades mayas', 'Fundación de Tenochtitlan', 'Expansión inca por los Andes', 'Llegada de Colón'],
        explain: '+15.000 años · ~250–900 · 1325 · siglo XV · 1492.' },
      { id: 'hmed4-06', type: 'mc', q: '¿Qué era la <b>mita</b> incaica?',
        options: [
          { t: 'Trabajo por turnos que las comunidades debían prestar al Estado (caminos, ejército, cultivos).', ok: true, why: 'Era la forma de "pagar impuestos" en trabajo.' },
          { t: 'Una moneda de oro.', ok: false, why: 'Los incas no usaban moneda.' },
          { t: 'Un dios.', ok: false, why: 'El dios principal era Inti, el Sol.' },
          { t: 'Una forma de escritura.', ok: false, why: 'Eso serían los quipus (registros).' }
        ],
        explain: 'Los españoles retomaron la mita, pero la transformaron en trabajo forzado en minas como Potosí.' }
    ]
  }
  ],
  exam: {
    title: 'Autoevaluación: Edad Media',
    minutes: 30,
    pick: 10,
    types: ['mc', 'tf', 'classify', 'match', 'order'],
    note: 'Feudalismo, islam, Bizancio, cruzadas, peste, mongoles y América antes de 1492.'
  }
});
UTN.addExercises('cs-hist-3', [
  { id: 'cs-hist-3-02', type: 'mc', q: '¿Qué era el <b>vasallaje</b> en el feudalismo?',
    options: [
      { t: 'Un pacto: el señor entregaba un feudo (tierra) y protección; el vasallo le juraba fidelidad y ayuda militar.', ok: true, why: 'Era la relación entre nobles que sostenía el sistema.' },
      { t: 'Un contrato de trabajo con sueldo.', ok: false, why: 'No había salario: se intercambiaban tierra, protección y lealtad.' },
      { t: 'La esclavitud de los campesinos.', ok: false, why: 'Los siervos no eran esclavos: estaban atados a la tierra, no eran propiedad de una persona.' },
      { t: 'Un impuesto a la Iglesia.', ok: false, why: 'Eso era el diezmo.' }
    ],
    explain: 'Arriba, nobles unidos por vasallaje; abajo, siervos que trabajaban la tierra y debían parte de la cosecha.' },
  { id: 'cs-hist-3-03', type: 'tf', q: 'Marcá V o F.',
    statements: [
      { t: 'El islam surgió en Arabia en el siglo VII, con Mahoma.', ok: true, why: 'La Hégira (622) es el año 1 de su calendario.' },
      { t: 'Al-Ándalus fue territorio musulmán en la península ibérica durante siglos.', ok: true, why: 'De 711 a 1492.' },
      { t: 'En la Edad Media no hubo avances técnicos.', ok: false, why: 'Arado pesado, molinos, rotación trienal, relojes mecánicos, anteojos.' },
      { t: 'Los siervos podían irse del feudo cuando quisieran.', ok: false, why: 'Estaban atados a la tierra.' }
    ],
    explain: 'La idea de "edad oscura" viene de los humanistas del Renacimiento, que querían diferenciarse.' },
  { id: 'cs-hist-3-04', type: 'match', q: 'Uní cada nombre del mundo islámico con su aporte.',
    pairs: [
      { l: 'Al-Juarismi', r: 'Álgebra; de su nombre viene "algoritmo"' },
      { l: 'Avicena', r: 'Tratado de medicina usado en Europa por siglos' },
      { l: 'Averroes', r: 'Comentarios a Aristóteles (Córdoba)' },
      { l: 'Casa de la Sabiduría', r: 'Centro de traducción de textos griegos en Bagdad' }
    ],
    explain: 'Sin las traducciones y comentarios árabes, mucho del saber griego habría tardado siglos más en volver a Europa.' },
  { id: 'cs-hist-3-05', type: 'order', q: 'Ordená cronológicamente.',
    lines: ['Hégira de Mahoma', 'Conquista musulmana de la península ibérica', 'Carlomagno coronado emperador', 'Apogeo de la Casa de la Sabiduría de Bagdad'],
    explain: '622 · 711 · 800 · siglo IX.' }
], { lesson: `
<h3>El islam</h3>
<p>Surgió en Arabia en el siglo VII con <b>Mahoma</b> (la Hégira, en 622, es el año 1 del calendario musulmán) y en un siglo se expandió desde la península ibérica hasta la India. Sus califatos unieron rutas comerciales enormes y tradujeron y ampliaron el saber griego, persa e indio. Los números "arábigos" que usamos son en realidad de origen indio, y llegaron a Europa por esta vía; la palabra <b>algoritmo</b> viene del matemático <b>al-Juarismi</b>.</p>` });
