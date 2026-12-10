/* Historia · Edad Moderna (1450–1800): imprenta, conquista de América, Reforma, ciencia, Ilustración y revoluciones.
   El tema cs-hist-4 viene de la vieja materia "Historia" (conserva su id). */
UTN.addSubject({
  id: 'hist-moderna',
  name: 'Edad Moderna (1450–1800)',
  short: 'Edad Moderna',
  color: 'hist',
  blurb: 'Imprenta, conquista de América, Reforma, Revolución Científica, Ilustración y revoluciones: el período que armó el mundo actual.',
  stages: [
  {
    id: 'hmod-1', title: 'Renacimiento e imprenta', level: 1, req: [],
    lesson: `
<p>El <b>Renacimiento</b> (siglos XV–XVI, empezando en las ciudades italianas como Florencia) fue un movimiento cultural que volvió a mirar a Grecia y Roma. Su base fue el <b>humanismo</b>: poner al ser humano y su capacidad en el centro, estudiar los textos antiguos en su idioma original y criticar la autoridad.</p>
<ul>
<li>Arte: perspectiva, estudio del cuerpo (Leonardo da Vinci, Miguel Ángel).</li>
<li>Política: Maquiavelo (<i>El Príncipe</i>) analiza el poder como es, no como debería ser.</li>
<li>Lo financiaban los <b>mecenas</b>: banqueros y comerciantes ricos como los Médici.</li>
</ul>
<h3>La imprenta, una revolución de la información</h3>
<p>Hacia <b>1450</b>, <b>Gutenberg</b> combinó en Maguncia (Alemania) tipos móviles de metal, tinta de aceite y una prensa. En China y Corea ya existían tipos móviles, pero el sistema de Gutenberg se adaptaba muy bien a un alfabeto de pocas letras. En 50 años había millones de libros en Europa.</p>
<p>Consecuencias: los libros se abarataron, las ideas circularon más rápido y con menos errores de copia, crecieron la alfabetización y las lenguas nacionales, y se hicieron posibles la Reforma protestante y la Revolución Científica. Es comparable con lo que hizo internet: más gente puede publicar, y también circulan más panfletos falsos.</p>`,
    exercises: [
      { id: 'hmod1-01', type: 'mc', q: '¿Qué era el <b>humanismo</b>?',
        options: [
          { t: 'Una corriente que ponía al ser humano y su razón en el centro y estudiaba directamente los textos de Grecia y Roma.', ok: true, why: 'Fue la base intelectual del Renacimiento.' },
          { t: 'Un movimiento de ayuda humanitaria.', ok: false, why: 'El nombre confunde, pero era una corriente intelectual.' },
          { t: 'Un rechazo total a la religión.', ok: false, why: 'La mayoría de los humanistas eran cristianos.' },
          { t: 'Una escuela de medicina.', ok: false, why: 'Abarcaba todas las disciplinas.' }
        ],
        explain: 'Volver a las fuentes originales (y no a los comentarios de los comentarios) es una actitud que sigue siendo útil.' },
      { id: 'hmod1-02', type: 'classify', q: '¿Es una consecuencia de la imprenta?', cats: ['Consecuencia de la imprenta', 'No es consecuencia'],
        items: [
          { t: 'Libros más baratos y numerosos', c: 0, why: 'Copiar a mano llevaba meses.' },
          { t: 'Difusión rápida de las ideas de Lutero', c: 0, why: 'Sus textos se imprimieron por cientos de miles.' },
          { t: 'La caída del Imperio romano de Occidente', c: 1, why: 'Fue mil años antes.' },
          { t: 'Menos errores al copiar textos científicos', c: 0, why: 'Todas las copias de una edición son iguales.' },
          { t: 'Más circulación de panfletos falsos y propaganda', c: 0, why: 'Toda tecnología de información también difunde engaños.' }
        ],
        explain: 'La imprenta no "causó" la modernidad sola, pero aceleró todo lo que venía.' },
      { id: 'hmod1-03', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'Gutenberg fue el primero en el mundo en usar tipos móviles.', ok: false, why: 'Ya existían en China y Corea; su aporte fue un sistema muy eficiente.' },
          { t: 'El Renacimiento empezó en las ciudades italianas.', ok: true, why: 'Florencia, Venecia, Roma.' },
          { t: 'Los mecenas financiaban a artistas y sabios.', ok: true, why: 'Por prestigio y poder.' },
          { t: 'Maquiavelo escribió sobre cómo funciona el poder en la práctica.', ok: true, why: 'Por eso "maquiavélico" significa calculador.' }
        ],
        explain: 'El Renacimiento fue posible porque había ciudades ricas que pagaban por arte y conocimiento.' },
      { id: 'hmod1-04', type: 'match', q: 'Uní cada nombre con lo que hizo.',
        pairs: [
          { l: 'Gutenberg', r: 'Imprenta de tipos móviles de metal' },
          { l: 'Leonardo da Vinci', r: 'Pintor, ingeniero y estudioso de la anatomía' },
          { l: 'Maquiavelo', r: 'El Príncipe, análisis realista del poder' },
          { l: 'Los Médici', r: 'Banqueros mecenas de Florencia' }
        ],
        explain: 'Arte, técnica, política y dinero: el Renacimiento fue todo junto.' },
      { id: 'hmod1-05', type: 'mc', q: '¿En qué se parecen la imprenta e internet?',
        options: [
          { t: 'Ambas abarataron muchísimo copiar y difundir información, para ideas valiosas y también para falsedades.', ok: true, why: 'Por eso las dos generaron crisis de autoridad y de confianza.' },
          { t: 'Ambas las inventó la misma persona.', ok: false, why: 'Hay más de 500 años de diferencia.' },
          { t: 'Ninguna cambió la sociedad.', ok: false, why: 'Las dos la cambiaron profundamente.' },
          { t: 'Ambas redujeron la cantidad de textos disponibles.', ok: false, why: 'Al revés.' }
        ],
        explain: 'Estudiar la imprenta ayuda a pensar qué está pasando con internet y la IA.' }
    ]
  },
  {
    id: 'hmod-2', title: 'Expansión europea y conquista de América', level: 2, req: ['hmod-1'],
    lesson: `
<h3>Por qué salieron a navegar</h3>
<p>Europa quería llegar a las especias, la seda y el oro de Asia sin pasar por intermediarios venecianos y musulmanes. Mejores barcos (la <b>carabela</b>), la brújula, el astrolabio y los mapas hicieron posible navegar lejos de la costa. Portugal bordeó África (Vasco da Gama llegó a la India en 1498); Castilla financió a <b>Colón</b>, que en <b>1492</b> llegó a América creyendo estar en Asia.</p>
<ul>
<li><b>Tratado de Tordesillas (1494):</b> Castilla y Portugal se repartieron el mundo con una línea (por eso en Brasil se habla portugués).</li>
<li><b>Magallanes y Elcano (1519–1522):</b> primera vuelta al mundo. En 1520 cruzaron el estrecho que lleva su nombre y vieron fogatas en la costa sur: de ahí "Tierra del Fuego".</li>
<li><b>Conquista:</b> Cortés derrotó a los mexicas (1519–1521) con miles de aliados indígenas que odiaban su dominio; Pizarro capturó al inca Atahualpa (1532) en medio de una guerra civil inca.</li>
</ul>
<h3>La catástrofe demográfica</h3>
<p>La población indígena cayó entre un 50 y un 90 % en el primer siglo. La causa principal fueron las <b>enfermedades</b> traídas de Europa (viruela, sarampión, gripe), frente a las que no había inmunidad; se sumaron la guerra, el trabajo forzado (<b>encomienda</b>, <b>mita</b> en las minas de plata de <b>Potosí</b>) y la destrucción de las comunidades. Para reemplazar mano de obra, se trajo a millones de <b>africanos esclavizados</b> (unos 12 millones fueron embarcados entre los siglos XVI y XIX).</p>
<h3>El intercambio colombino</h3>
<p>Plantas y animales cruzaron el océano: de América salieron la papa, el maíz, el tomate, el cacao y el tabaco; a América llegaron el caballo, la vaca, la oveja, el trigo y la caña de azúcar. La papa ayudó a alimentar el crecimiento de la población europea.</p>
<p>La plata de Potosí salía por el Pacífico o, de contrabando, por Buenos Aires. En 1776 se creó el <b>Virreinato del Río de la Plata</b>, con capital en Buenos Aires.</p>`,
    exercises: [
      { id: 'hmod2-01', type: 'mc', q: '¿Cuál fue la principal causa de la caída de la población indígena americana tras 1492?',
        options: [
          { t: 'Las enfermedades traídas desde Europa, como la viruela, ante las que no tenían inmunidad.', ok: true, why: 'A eso se sumaron guerra, trabajo forzado y desarticulación de las comunidades.' },
          { t: 'Solo las batallas contra los españoles.', ok: false, why: 'Las batallas mataron mucho menos que las epidemias.' },
          { t: 'Una sequía continental.', ok: false, why: 'No hay evidencia de eso como causa principal.' },
          { t: 'La población no cayó.', ok: false, why: 'Cayó entre un 50 y un 90 %.' }
        ],
        explain: 'Las epidemias muchas veces llegaban antes que los propios conquistadores.' },
      { id: 'hmod2-02', type: 'order', q: 'Ordená cronológicamente.',
        lines: ['Colón llega a América', 'Tratado de Tordesillas', 'Vasco da Gama llega a la India', 'Magallanes cruza el estrecho y ve la "Tierra del Fuego"', 'Cortés conquista Tenochtitlan', 'Pizarro captura a Atahualpa', 'Creación del Virreinato del Río de la Plata'],
        explain: '1492 · 1494 · 1498 · 1520 · 1521 · 1532 · 1776.' },
      { id: 'hmod2-03', type: 'classify', q: 'Intercambio colombino: ¿qué fue de América a Europa y qué vino de Europa a América?', cats: ['De América a Europa', 'De Europa a América'],
        items: [
          { t: 'Papa', c: 0, why: 'Domesticada en los Andes.' },
          { t: 'Caballo', c: 1, why: 'Se había extinguido en América hacía milenios.' },
          { t: 'Tomate', c: 0, why: 'De Mesoamérica.' },
          { t: 'Vaca', c: 1, why: 'Transformó las pampas.' },
          { t: 'Cacao', c: 0, why: 'Base del chocolate.' },
          { t: 'Trigo', c: 1, why: 'Hoy un cultivo clave en Argentina.' }
        ],
        explain: 'La pampa ganadera y triguera es resultado directo del intercambio colombino.' },
      { id: 'hmod2-04', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'El nombre "Tierra del Fuego" viene de las fogatas que vio la expedición de Magallanes.', ok: true, why: 'Eran fuegos de los pueblos originarios.' },
          { t: 'Cortés conquistó a los mexicas solo con soldados españoles.', ok: false, why: 'Tuvo miles de aliados indígenas, como los tlaxcaltecas.' },
          { t: 'En Brasil se habla portugués por el Tratado de Tordesillas.', ok: true, why: 'La línea dejó esa región para Portugal.' },
          { t: 'Colón supo desde el principio que había llegado a un continente nuevo.', ok: false, why: 'Murió creyendo que había llegado a Asia.' }
        ],
        explain: 'La conquista se explica por alianzas, epidemias y conflictos internos, no solo por superioridad técnica.' },
      { id: 'hmod2-05', type: 'match', q: 'Uní cada término colonial con su significado.',
        pairs: [
          { l: 'Encomienda', r: 'Indígenas asignados a un español que cobraba su tributo en trabajo' },
          { l: 'Mita (colonial)', r: 'Trabajo forzado por turnos, sobre todo en minas' },
          { l: 'Potosí', r: 'Cerro de plata, una de las ciudades más grandes del mundo' },
          { l: 'Virreinato', r: 'Gran unidad de gobierno colonial a cargo de un virrey' }
        ],
        explain: 'La economía colonial del actual territorio argentino giraba alrededor de abastecer a Potosí.' },
      { id: 'hmod2-06', type: 'mc', q: '¿Qué buscaban los europeos al lanzarse a navegar en el siglo XV?',
        options: [
          { t: 'Llegar directamente a las especias, la seda y el oro de Asia, evitando intermediarios.', ok: true, why: 'Quien controlara esas rutas se haría muy rico.' },
          { t: 'Encontrar un continente nuevo que sabían que existía.', ok: false, why: 'No sabían que existía América.' },
          { t: 'Escapar de la peste.', ok: false, why: 'No fue el motivo.' },
          { t: 'Hacer turismo.', ok: false, why: 'Es un anacronismo.' }
        ],
        explain: 'Comercio, competencia entre reinos, religión y tecnología se combinaron.' },
      { id: 'hmod2-07', type: 'steps', q: 'Se estima que unos <b>12,5 millones</b> de africanos fueron embarcados como esclavos hacia América, y unos <b>10,7 millones</b> llegaron vivos.',
        steps: [
          { q: '¿Cuántos millones murieron en el viaje?', a: 1.8, tol: 0.05, unit: 'millones', explain: '12,5 − 10,7 = 1,8 millones.' },
          { q: '¿Qué porcentaje de los embarcados murió en la travesía? (redondeá al entero)', a: 14, tol: 0.6, unit: '%', hint: '1,8 ÷ 12,5 · 100', explain: '1,8 ÷ 12,5 = 0,144 → ~14 %.' }
        ],
        explain: 'Las cifras vienen de bases de datos que reconstruyen miles de viajes a partir de registros de barcos.' }
    ]
  },
  {
    id: 'hmod-3', title: 'Reforma protestante, guerras de religión y Estados modernos', level: 2, req: ['hmod-1'],
    lesson: `
<p>En <b>1517</b>, <b>Martín Lutero</b> publicó sus 95 tesis contra la venta de <b>indulgencias</b> (perdones de castigos por los pecados a cambio de dinero). Gracias a la imprenta, sus ideas se difundieron en semanas. Sostenía que la salvación depende de la fe y que cada persona puede leer la Biblia (la tradujo al alemán).</p>
<ul>
<li>Otras reformas: <b>Calvino</b> (Ginebra) y la <b>Iglesia anglicana</b>, creada cuando Enrique VIII rompió con el papa.</li>
<li>La Iglesia católica respondió con la <b>Contrarreforma</b>: el Concilio de Trento (1545–1563), la Inquisición y nuevas órdenes como los <b>jesuitas</b>, que en América fundaron las misiones guaraníes (en la actual provincia de Misiones, Paraguay y Brasil).</li>
<li>Hubo un siglo de <b>guerras de religión</b>. La peor, la Guerra de los Treinta Años (1618–1648), terminó con la <b>Paz de Westfalia</b> (1648), que estableció el principio de <b>soberanía</b>: cada Estado decide sobre su territorio sin intervención externa.</li>
</ul>
<h3>Absolutismo</h3>
<p>Los reyes concentraron poder: ejércitos permanentes, burocracia, impuestos nacionales. El modelo fue <b>Luis XIV</b> de Francia (se le atribuye la frase "el Estado soy yo", probablemente apócrifa). Se justificaba con el <b>derecho divino</b>: el poder del rey viene de Dios. En Inglaterra, en cambio, el Parlamento limitó al rey (Revolución Gloriosa de 1688): el comienzo de la monarquía constitucional.</p>`,
    exercises: [
      { id: 'hmod3-01', type: 'mc', q: '¿Qué criticaba Lutero en sus 95 tesis?',
        options: [
          { t: 'La venta de indulgencias: perdones a cambio de dinero.', ok: true, why: 'Para él, la salvación dependía de la fe, no de pagos.' },
          { t: 'La existencia de Dios.', ok: false, why: 'Era un monje profundamente creyente.' },
          { t: 'La imprenta.', ok: false, why: 'Al contrario: la usó muchísimo.' },
          { t: 'La conquista de América.', ok: false, why: 'No era su tema.' }
        ],
        explain: 'Una crítica puntual se volvió una ruptura enorme porque había causas de fondo: poder de los príncipes alemanes, resentimiento contra Roma y la imprenta.' },
      { id: 'hmod3-02', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'Los jesuitas fundaron misiones con guaraníes en la región de la actual provincia de Misiones.', ok: true, why: 'Hay ruinas declaradas Patrimonio de la Humanidad, como San Ignacio Miní.' },
          { t: 'La Paz de Westfalia estableció el principio de soberanía de los Estados.', ok: true, why: 'Base del sistema internacional moderno.' },
          { t: 'La Iglesia anglicana se creó porque Lutero viajó a Inglaterra.', ok: false, why: 'Surgió cuando Enrique VIII rompió con el papa.' },
          { t: 'En el absolutismo, el poder del rey se justificaba como de origen divino.', ok: true, why: 'Teoría del derecho divino de los reyes.' }
        ],
        explain: 'De las guerras de religión salió, a la larga, la idea de tolerancia y de Estado soberano.' },
      { id: 'hmod3-03', type: 'match', q: 'Uní cada término con su definición.',
        pairs: [
          { l: 'Indulgencia', r: 'Perdón del castigo por los pecados otorgado por la Iglesia' },
          { l: 'Contrarreforma', r: 'Respuesta católica a la Reforma (Concilio de Trento)' },
          { l: 'Absolutismo', r: 'El rey concentra todo el poder sin límites legales' },
          { l: 'Soberanía', r: 'Cada Estado manda dentro de su territorio' }
        ],
        explain: 'Son conceptos que siguen apareciendo en política y derecho internacional.' },
      { id: 'hmod3-04', type: 'order', q: 'Ordená cronológicamente.',
        lines: ['Imprenta de Gutenberg', 'Las 95 tesis de Lutero', 'Concilio de Trento', 'Guerra de los Treinta Años', 'Paz de Westfalia', 'Revolución Gloriosa en Inglaterra'],
        explain: '~1450 · 1517 · 1545–1563 · 1618–1648 · 1648 · 1688.' },
      { id: 'hmod3-05', type: 'mc', q: '¿Por qué la Reforma de Lutero se expandió tanto más rápido que intentos anteriores parecidos?',
        options: [
          { t: 'Por la imprenta, que difundió sus textos masivamente, y por el apoyo de príncipes alemanes que querían independizarse de Roma.', ok: true, why: 'Tecnología + intereses políticos.' },
          { t: 'Porque nadie se opuso.', ok: false, why: 'Hubo una oposición feroz.' },
          { t: 'Porque Lutero era rey.', ok: false, why: 'Era un monje.' },
          { t: 'Por internet.', ok: false, why: 'Anacronismo.' }
        ],
        explain: 'Hubo reformadores antes (Wyclif, Hus), pero sin imprenta y sin apoyo de los poderosos fueron aplastados.' }
    ]
  },
  {
    id: 'cs-hist-4',
    title: 'Modernidad, revoluciones e Ilustración',
    level: 2,
    lesson: `
<p><i>Conexión presente:</i> Los <b>derechos humanos</b>, el <b>método científico</b>, la <b>división de poderes</b> y el <b>capitalismo industrial</b> son producto de este período (siglos XVI a XIX).</p>
<table>
<tr><th>Hito</th><th>Impacto decisivo</th></tr>
<tr><td><b>Revolución Científica (siglos XVI-XVII)</b></td><td>Copérnico, Galileo, Newton: el conocimiento se basa en la observación, la experimentación y el modelo matemático, no en la autoridad religiosa.</td></tr>
<tr><td><b>La Ilustración (siglo XVIII)</b></td><td>Confianza en la razón para transformar la sociedad. Soberanía popular (Rousseau), división de poderes (Montesquieu) y derechos individuales (Locke).</td></tr>
<tr><td><b>Revolución Industrial (fines s. XVIII)</b></td><td>Máquina de vapor, fábricas, urbanización acelerada, surgimiento del proletariado industrial y del capitalismo moderno.</td></tr>
<tr><td><b>Revolución Francesa (1789)</b></td><td>Fin del absolutismo y de los privilegios feudales en Francia, con eco en toda Europa: Declaración de los Derechos del Hombre y del Ciudadano; lema «Libertad, Igualdad, Fraternidad».</td></tr>
</table>`,
    exercises: [
      { id: 'cs-hist-4-01', type: 'mc', q: '¿Cuál fue la ruptura epistemológica fundamental de la <b>Revolución Científica</b>?',
        options: [
          { t: 'Reemplazar el principio de autoridad por la observación empírica sistemática y la comprobación matemática.', ok: true, why: 'Ya no se acepta una verdad solo porque lo dijo Aristóteles o un texto sagrado.' },
          { t: 'Creer que la Tierra era plana.', ok: false, why: 'Se demostró el modelo heliocéntrico.' },
          { t: 'Eliminar el uso de instrumentos de medición.', ok: false, why: 'Al revés: se inventaron el telescopio, microscopio y barómetro.' },
          { t: 'Prohibir el estudio de la física.', ok: false, why: 'Fue la era dorada de la fundación de la física con Newton.' }
        ],
        hints: ['Antes se creía en una afirmación porque la decía una autoridad consagrada.'],
        explain: 'El método científico reemplazó la autoridad dogmática por la evidencia contrastable y la formulación matemática.'
      },
      { id: 'cs-hist-4-02', type: 'match', q: 'Uní a cada pensador ilustrado con su idea matriz.',
        pairs: [
          { l: 'Montesquieu', r: 'División de poderes (Ejecutivo, Legislativo, Judicial)' },
          { l: 'Rousseau', r: 'El contrato social y la soberanía popular' },
          { l: 'John Locke', r: 'Derechos naturales inalienables: vida, libertad y propiedad' },
          { l: 'Adam Smith', r: 'División del trabajo y economía de mercado' }
        ],
        hints: ['Pensá en los fundamentos de las constituciones republicanas.'],
        explain: 'Montesquieu propuso la separación de poderes. Rousseau fundó la soberanía del pueblo. Locke inspiró el liberalismo político.'
      }
    ]
  }
  ],
  exam: {
    title: 'Autoevaluación: Edad Moderna',
    minutes: 30,
    pick: 10,
    types: ['mc', 'tf', 'classify', 'match', 'order', 'steps'],
    note: 'Renacimiento, imprenta, conquista de América, Reforma, ciencia, Ilustración y revoluciones.'
  }
});
UTN.addExercises('cs-hist-4', [
  { id: 'cs-hist-4-03', type: 'order', q: 'Ordená cronológicamente.',
    lines: ['Copérnico propone el heliocentrismo', 'Galileo observa con telescopio las lunas de Júpiter', 'Newton publica las leyes del movimiento y la gravitación', 'Independencia de los Estados Unidos', 'Revolución Francesa'],
    explain: '1543 · 1610 · 1687 · 1776 · 1789.' },
  { id: 'cs-hist-4-04', type: 'tf', q: 'Marcá V o F.',
    statements: [
      { t: 'La independencia de Estados Unidos (1776) se inspiró en ideas ilustradas como los derechos naturales.', ok: true, why: 'La Declaración de Independencia sigue de cerca a Locke.' },
      { t: 'La Revolución Francesa empezó con la toma de la Bastilla en 1789.', ok: true, why: '14 de julio de 1789.' },
      { t: 'La Revolución Industrial empezó en Francia.', ok: false, why: 'Empezó en Gran Bretaña.' },
      { t: 'Las ideas de la Ilustración influyeron en la Revolución de Mayo de 1810.', ok: true, why: 'Moreno, Belgrano y Castelli las conocían bien.' }
    ],
    explain: 'Las revoluciones atlánticas (EE.UU., Francia, Haití, Hispanoamérica) forman una cadena de ideas y hechos.' },
  { id: 'cs-hist-4-05', type: 'classify', q: '¿Antiguo Régimen o ideas de la Revolución Francesa?', cats: ['Antiguo Régimen', 'Revolución Francesa'],
    items: [
      { t: 'Sociedad dividida en estamentos con privilegios de nacimiento', c: 0, why: 'Clero, nobleza y tercer estado.' },
      { t: 'Igualdad ante la ley', c: 1, why: 'Declaración de los Derechos del Hombre y del Ciudadano.' },
      { t: 'El poder del rey viene de Dios', c: 0, why: 'Derecho divino.' },
      { t: 'La soberanía reside en la nación', c: 1, why: 'El poder viene del pueblo.' },
      { t: 'La nobleza no paga impuestos', c: 0, why: 'Era uno de sus privilegios.' }
    ],
    explain: 'La Revolución Francesa reemplazó la idea de privilegio por la de derecho igual para todos (al menos en los papeles).' },
  { id: 'cs-hist-4-06', type: 'mc', q: '¿Por qué la Revolución de Haití (1791–1804) es tan importante?',
    options: [
      { t: 'Fue la primera rebelión de personas esclavizadas que fundó un Estado independiente y abolió la esclavitud.', ok: true, why: 'Haití fue el segundo país independiente de América.' },
      { t: 'Porque fue la primera revolución industrial.', ok: false, why: 'No tiene relación.' },
      { t: 'Porque restauró la monarquía francesa.', ok: false, why: 'Fue contra el dominio francés.' },
      { t: 'No fue importante.', ok: false, why: 'Aterrorizó a todas las sociedades esclavistas de América.' }
    ],
    explain: 'Muestra que las ideas de libertad e igualdad fueron tomadas por grupos que sus autores no habían incluido.' }
], { lesson: `
<h3>Las revoluciones atlánticas</h3>
<p><b>Estados Unidos</b> declaró su independencia en 1776, con ideas de Locke (derechos naturales, gobierno con consentimiento de los gobernados). En <b>Francia</b>, la crisis fiscal llevó a la Revolución de 1789: fin de los privilegios del Antiguo Régimen y Declaración de los Derechos del Hombre. En <b>Haití</b> (1791–1804), las personas esclavizadas se rebelaron y fundaron el primer Estado independiente de América Latina. Estas revoluciones, más la invasión de Napoleón a España (1808), son el contexto directo de las independencias hispanoamericanas.</p>` });
