/* Historia · Edad Contemporánea (1789–hoy): industrialización, imperialismo, guerras mundiales, Guerra Fría y el mundo actual.
   El tema cs-hist-5 viene de la vieja materia "Historia" (conserva su id) y funciona como panorama del siglo XX. */
UTN.addSubject({
  id: 'hist-contemp',
  name: 'Edad Contemporánea (1789–hoy)',
  short: 'Contemporánea',
  color: 'hist',
  blurb: 'Revolución Industrial, imperios, guerras mundiales, Holocausto, Guerra Fría y el mundo globalizado: lo que explica las noticias de hoy.',
  stages: [
  {
    id: 'hc-1', title: 'Revolución Industrial e ideas del siglo XIX', level: 1, req: [],
    lesson: `
<p>La <b>Revolución Industrial</b> empezó en <b>Gran Bretaña</b> hacia 1760–1840 y es, junto con la agricultura, el cambio más grande de la historia humana: por primera vez la producción y el ingreso por persona crecieron de forma <b>sostenida</b>.</p>
<p><b>¿Por qué allí?</b> Carbón abundante y barato, salarios altos (convenía reemplazar trabajo por máquinas), capital del comercio y las colonias, un mercado grande y reglas que protegían la propiedad y los inventos.</p>
<ul>
<li>Máquina de vapor (mejorada por <b>James Watt</b>, 1769), fábricas textiles, <b>ferrocarril</b> (1825–1830), barcos de vapor.</li>
<li><b>Segunda Revolución Industrial</b> (~1870): electricidad, acero, química, petróleo, motor de combustión, teléfono.</li>
</ul>
<p><b>Costos sociales:</b> ciudades superpobladas, jornadas de 14 horas, trabajo infantil, contaminación. Como respuesta surgieron los <b>sindicatos</b>, las leyes laborales y nuevas ideologías.</p>
<h3>Las ideas que se disputaron el siglo XIX</h3>
<table>
<tr><th>Ideología</th><th>Idea central</th></tr>
<tr><td><b>Liberalismo</b></td><td>Libertades individuales, propiedad, mercado, gobierno limitado por una constitución</td></tr>
<tr><td><b>Socialismo</b> (Marx y Engels, <i>Manifiesto comunista</i>, 1848)</td><td>La sociedad está dividida en clases; los trabajadores deben controlar los medios de producción</td></tr>
<tr><td><b>Nacionalismo</b></td><td>Cada nación (pueblo con lengua y cultura comunes) debe tener su Estado: unificaciones de Italia (1861–1870) y Alemania (1871)</td></tr>
</table>
<p>También fue el siglo de la <b>abolición de la esclavitud</b> (Gran Bretaña 1833, EE.UU. 1865 tras la Guerra Civil, Brasil 1888, el último de América).</p>`,
    exercises: [
      { id: 'hc1-01', type: 'mc', q: '¿Qué tiene de único la Revolución Industrial en la historia económica?',
        options: [
          { t: 'Por primera vez la producción por persona empezó a crecer de forma sostenida, generación tras generación.', ok: true, why: 'Antes, cualquier mejora se "comía" con más población.' },
          { t: 'Fue la primera vez que se usaron herramientas.', ok: false, why: 'Hay herramientas desde hace millones de años.' },
          { t: 'Eliminó la pobreza en todo el mundo en pocos años.', ok: false, why: 'Al principio empeoró la vida de muchos trabajadores.' },
          { t: 'Ocurrió al mismo tiempo en todos los países.', ok: false, why: 'Empezó en Gran Bretaña y se expandió de forma muy desigual.' }
        ],
        explain: 'Esa diferencia de "quién se industrializó y cuándo" explica gran parte de la desigualdad entre países de hoy.' },
      { id: 'hc1-02', type: 'classify', q: '¿Primera o Segunda Revolución Industrial?', cats: ['Primera (~1760–1840)', 'Segunda (~1870–1914)'],
        items: [
          { t: 'Máquina de vapor', c: 0, why: 'El motor de la primera.' },
          { t: 'Electricidad en fábricas y ciudades', c: 1, why: 'Fines del siglo XIX.' },
          { t: 'Telares mecánicos en la industria textil', c: 0, why: 'El primer sector industrializado.' },
          { t: 'Motor de combustión y petróleo', c: 1, why: 'Dio origen al automóvil.' },
          { t: 'Acero barato y química industrial', c: 1, why: 'Alemania y EE.UU. lideraron esta etapa.' }
        ],
        explain: 'La primera se basó en carbón y vapor; la segunda, en electricidad, petróleo y ciencia aplicada.' },
      { id: 'hc1-03', type: 'match', q: 'Uní cada ideología con su idea central.',
        pairs: [
          { l: 'Liberalismo', r: 'Libertades individuales y gobierno limitado' },
          { l: 'Socialismo', r: 'Control de los medios de producción por los trabajadores' },
          { l: 'Nacionalismo', r: 'Cada nación debe tener su propio Estado' },
          { l: 'Conservadurismo', r: 'Defender las instituciones y tradiciones frente a los cambios bruscos' }
        ],
        explain: 'Estas cuatro corrientes, con muchas variantes, siguen organizando el debate político actual.' },
      { id: 'hc1-04', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'Brasil fue el último país de América en abolir la esclavitud, en 1888.', ok: true, why: 'Con la Ley Áurea.' },
          { t: 'Italia y Alemania existían como Estados unificados desde la Edad Media.', ok: false, why: 'Se unificaron recién en 1861–1871.' },
          { t: 'Los sindicatos surgieron como respuesta a las condiciones de trabajo industriales.', ok: true, why: 'Para negociar en conjunto salarios y jornadas.' },
          { t: 'El Manifiesto comunista es de 1848.', ok: true, why: 'Escrito por Marx y Engels.' }
        ],
        explain: 'El siglo XIX armó los países, las ideologías y los conflictos del siglo XX.' },
      { id: 'hc1-05', type: 'order', q: 'Ordená cronológicamente.',
        lines: ['Watt mejora la máquina de vapor', 'Revolución Francesa', 'Primer ferrocarril interurbano de pasajeros (Liverpool–Mánchester)', 'Manifiesto comunista', 'Unificación de Alemania', 'Abolición de la esclavitud en Brasil'],
        explain: '1769 · 1789 · 1830 · 1848 · 1871 · 1888.' },
      { id: 'hc1-06', type: 'mc', q: 'Una explicación muy aceptada de por qué la Revolución Industrial empezó en Gran Bretaña es que allí los salarios eran altos y el carbón barato. ¿Por qué eso importa?',
        options: [
          { t: 'Porque hacía rentable reemplazar trabajo humano caro por máquinas que funcionaban con energía barata.', ok: true, why: 'Donde los salarios eran bajos, inventar máquinas no convenía.' },
          { t: 'Porque los obreros ricos compraban las fábricas.', ok: false, why: 'No era así.' },
          { t: 'Porque el carbón era necesario para la agricultura.', ok: false, why: 'Se usaba para energía y metalurgia.' },
          { t: 'No importa: fue solo por la genialidad de unos inventores.', ok: false, why: 'Los inventos se adoptan cuando conviene económicamente.' }
        ],
        explain: 'Las innovaciones se difunden cuando los precios relativos las hacen convenientes: una idea de economía aplicada a la historia.' }
    ]
  },
  {
    id: 'cs-hist-5',
    title: 'Siglo XX: guerras mundiales, guerra fría y globalización',
    level: 2,
    lesson: `
<p><i>Conexión presente:</i> Las fronteras actuales, las Naciones Unidas, la tecnología digital y la geopolítica contemporánea son consecuencias directas del siglo XX.</p>
<ul>
<li><b>Primera Guerra Mundial (1914-1918):</b> Choque de imperialismos, guerra de trincheras, caída de cuatro imperios (Ruso, Alemán, Austro-Húngaro y Otomano).</li>
<li><b>Entreguerras y Totalitarismos:</b> Crisis económica de 1929, ascenso del fascismo en Italia y del nazismo en Alemania, Holocausto.</li>
<li><b>Segunda Guerra Mundial (1939-1945):</b> Conflicto más mortífero de la historia; desenlace con armas nucleares; fundación de la ONU (1945) y Declaración Universal de DDHH (1948).</li>
<li><b>Guerra Fría (1947-1991):</b> Orden bipolar entre EE.UU. (capitalismo) y la URSS (bloque soviético). Carrera armamentista y espacial sin enfrentamiento militar directo entre superpotencias.</li>
<li><b>Fin de la Guerra Fría (1989-1991):</b> Caída del Muro de Berlín, disolución de la URSS y advenimiento de la era global hiperconectada.</li>
</ul>`,
    exercises: [
      { id: 'cs-hist-5-01', type: 'mc', q: '¿Por qué se denominó <b>Guerra Fría</b> al conflicto entre EE.UU. y la Unión Soviética?',
        options: [
          { t: 'Porque nunca hubo un enfrentamiento bélico militar directo a gran escala entre ambas potencias, debido a la disuasión nuclear mutua.', ok: true, why: 'Ambas sabían que una guerra directa equivalía a la destrucción mutua asegurada (MAD).' },
          { t: 'Porque todos los combates ocurrieron en la Antártida y Siberia.', ok: false, why: 'No se combatió allí.' },
          { t: 'Porque las dos potencias eran aliadas pacíficas.', ok: false, why: 'Eran rivales geopolíticas e ideológicas permanentes.' },
          { t: 'Porque duró únicamente los meses de invierno de 1947.', ok: false, why: 'Duró más de cuatro décadas.' }
        ],
        hints: ['El arsenal nuclear garantizaba que una guerra directa destruía el planeta.'],
        explain: 'La doctrina de Destrucción Mutua Asegurada (MAD) impidió el choque directo, trasladando el conflicto a guerras indirectas (Corea, Vietnam) y a la competencia espacial y propagandística.'
      },
      { id: 'cs-hist-5-02', type: 'order', lang: 'plain', q: 'Ordená cronológicamente estos hitos decisivos del siglo XX.',
        lines: [
          'Primera Guerra Mundial y caída de imperios (1914)',
          'Crisis económica del 29 y auge de totalitarismos',
          'Segunda Guerra Mundial y creación de la ONU (1939-1945)',
          'Crisis de los misiles en Cuba y auge de la Guerra Fría (1962)',
          'Caída del Muro de Berlín y fin de la bipolaridad (1989)'
        ],
        distractors: ['Invasión napoleónica a Rusia (1812)'],
        hints: ['La Primera Guerra precede al auge nazi y a la Segunda Guerra.'],
        explain: 'Secuencia: 1.ª Guerra (1914) → Crisis 29 → 2.ª Guerra (1939-45) → Misiles Cuba (1962) → Muro de Berlín (1989).'
      }
    ]
  },
  {
    id: 'hc-3', title: 'Primera Guerra Mundial, crisis del 29 y totalitarismos', level: 2, req: ['hc-1'],
    lesson: `
<h3>Primera Guerra Mundial (1914–1918)</h3>
<p>Causas de fondo: <b>imperialismo</b> (las potencias europeas se habían repartido África y Asia y competían por más), <b>nacionalismos</b>, carrera armamentista y un sistema de <b>alianzas</b> rígido: Triple Entente (Francia, Reino Unido, Rusia) contra la Triple Alianza (Alemania, Austria-Hungría e Italia, que en 1915 se pasó al otro bando). En la guerra, Alemania y Austria-Hungría formaron los Imperios Centrales junto con el Imperio otomano y Bulgaria. Detonante: el asesinato del heredero austrohúngaro en Sarajevo (28 de junio de 1914).</p>
<p>Fue una guerra industrial: trincheras, ametralladoras, gas, tanques. Murieron unos <b>17 millones</b> de personas. En 1917 entró EE.UU. y Rusia salió tras la <b>Revolución Rusa</b> (los bolcheviques de Lenin tomaron el poder). Al final cayeron cuatro imperios. El <b>Tratado de Versalles</b> (1919) culpó a Alemania y le impuso reparaciones enormes: un resentimiento que el nazismo explotó.</p>
<h3>La crisis de 1929</h3>
<p>En octubre de 1929 se derrumbó la Bolsa de Nueva York. Siguió la <b>Gran Depresión</b>: quiebras de bancos, desempleo de hasta 25 % en EE.UU., caída del comercio mundial y proteccionismo. Golpeó fuerte a países exportadores como Argentina.</p>
<h3>Totalitarismos</h3>
<p>Regímenes que buscan controlar <b>todo</b>: partido único, líder venerado, propaganda, policía política, terror y eliminación de opositores. <b>Fascismo</b> en Italia (Mussolini, 1922), <b>nazismo</b> en Alemania (Hitler llega al poder en 1933, por vías legales, y en meses desmantela la democracia) y <b>estalinismo</b> en la URSS (colectivización forzada, purgas, campos de trabajo: el Gulag).</p>`,
    exercises: [
      { id: 'hc3-01', type: 'classify', q: 'Causas de la Primera Guerra Mundial: ¿de fondo o detonante?', cats: ['Causa de fondo', 'Detonante'],
        items: [
          { t: 'Competencia imperialista por colonias', c: 0, why: 'Tensión de décadas.' },
          { t: 'Asesinato del archiduque Francisco Fernando en Sarajevo', c: 1, why: 'La chispa de junio de 1914.' },
          { t: 'Sistema de alianzas que arrastraba a todos', c: 0, why: 'Convirtió un conflicto regional en mundial.' },
          { t: 'Carrera armamentista naval entre Alemania y Gran Bretaña', c: 0, why: 'Aumentaba la desconfianza.' }
        ],
        explain: 'Sin las causas de fondo, Sarajevo habría sido una crisis más.' },
      { id: 'hc3-02', type: 'mc', q: '¿Por qué el Tratado de Versalles (1919) se considera una de las causas de la Segunda Guerra?',
        options: [
          { t: 'Porque humilló a Alemania (culpa, pérdida de territorios, reparaciones enormes) y el nazismo explotó ese resentimiento.', ok: true, why: 'Hitler prometía "romper las cadenas de Versalles".' },
          { t: 'Porque le dio a Alemania más territorio.', ok: false, why: 'Le quitó territorio.' },
          { t: 'Porque creó la ONU.', ok: false, why: 'Creó la Sociedad de las Naciones; la ONU es de 1945.' },
          { t: 'No tuvo relación.', ok: false, why: 'Es una de las causas más citadas.' }
        ],
        explain: 'Una paz que deja a un país grande humillado y con ganas de revancha es inestable.' },
      { id: 'hc3-03', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'Hitler llegó al poder mediante un golpe militar.', ok: false, why: 'Fue nombrado canciller legalmente en 1933 y desde ahí destruyó la democracia.' },
          { t: 'La Gran Depresión empezó con el derrumbe de la Bolsa de Nueva York en 1929.', ok: true, why: 'Octubre de 1929.' },
          { t: 'En 1917, la Revolución Rusa llevó a los bolcheviques al poder.', ok: true, why: 'Liderados por Lenin.' },
          { t: 'El estalinismo era un régimen democrático con varios partidos.', ok: false, why: 'Era un régimen totalitario de partido único.' }
        ],
        explain: 'Las democracias también pueden destruirse desde adentro, usando sus propias reglas.' },
      { id: 'hc3-04', type: 'classify', q: '¿Es un rasgo típico de un régimen totalitario?', cats: ['Rasgo totalitario', 'Rasgo democrático'],
        items: [
          { t: 'Partido único', c: 0, why: 'No se tolera competencia.' },
          { t: 'Prensa libre que puede criticar al gobierno', c: 1, why: 'Los totalitarismos la eliminan.' },
          { t: 'Policía política que persigue opositores', c: 0, why: 'Terror como método.' },
          { t: 'Elecciones competitivas y periódicas', c: 1, why: 'Permiten cambiar el gobierno.' },
          { t: 'Culto a la personalidad del líder', c: 0, why: 'Propaganda constante.' },
          { t: 'Jueces independientes del gobierno', c: 1, why: 'Limitan el poder.' }
        ],
        explain: 'Reconocer estos rasgos sirve para detectar cuando una democracia se va erosionando.' },
      { id: 'hc3-05', type: 'order', q: 'Ordená cronológicamente.',
        lines: ['Atentado de Sarajevo', 'Revolución Rusa', 'Tratado de Versalles', 'Mussolini toma el poder en Italia', 'Crack de la Bolsa de Nueva York', 'Hitler es nombrado canciller'],
        explain: '1914 · 1917 · 1919 · 1922 · 1929 · 1933.' },
      { id: 'hc3-06', type: 'mc', q: 'La crisis de 1929 golpeó fuerte a la Argentina porque:',
        options: [
          { t: 'Su economía dependía de exportar carnes y granos, y el comercio mundial y los precios se derrumbaron.', ok: true, why: 'Cayeron las exportaciones y los ingresos del Estado.' },
          { t: 'Argentina era la mayor potencia industrial del mundo.', ok: false, why: 'Era sobre todo agroexportadora.' },
          { t: 'Argentina participó de la Primera Guerra Mundial.', ok: false, why: 'Fue neutral.' },
          { t: 'No la afectó.', ok: false, why: 'Contribuyó a la crisis política que terminó en el golpe de 1930.' }
        ],
        explain: 'Las crisis mundiales afectan más a los países que dependen de vender pocos productos al exterior.' }
    ]
  },
  {
    id: 'hc-4', title: 'Segunda Guerra Mundial y Holocausto', level: 2, req: ['hc-3'],
    lesson: `
<p>La Segunda Guerra Mundial (<b>1939–1945</b>) fue el conflicto más mortífero de la historia: unos <b>70 a 85 millones</b> de muertos, la mayoría civiles.</p>
<ul>
<li><b>1939:</b> Alemania invade Polonia; Francia y Reino Unido le declaran la guerra.</li>
<li><b>1940:</b> Alemania ocupa Francia. Reino Unido resiste.</li>
<li><b>1941:</b> Alemania invade la URSS. Japón ataca Pearl Harbor y entra EE.UU.</li>
<li><b>1942–43:</b> la batalla de <b>Stalingrado</b> es el punto de quiebre en el este.</li>
<li><b>1944:</b> desembarco aliado en Normandía (Día D, 6 de junio).</li>
<li><b>1945:</b> Alemania se rinde (8 de mayo). EE.UU. lanza bombas atómicas sobre <b>Hiroshima y Nagasaki</b> (agosto) y Japón se rinde.</li>
</ul>
<p>Bandos: el <b>Eje</b> (Alemania, Italia, Japón) contra los <b>Aliados</b> (Reino Unido, URSS, EE.UU., China, Francia libre y otros).</p>
<h3>El Holocausto</h3>
<p>El régimen nazi asesinó de forma sistemática e industrial a unos <b>6 millones de judíos</b> (dos tercios de los judíos de Europa), en fusilamientos masivos y en campos de exterminio como <b>Auschwitz</b>. También persiguió y asesinó a gitanos (romaníes), personas con discapacidad, homosexuales, opositores políticos y prisioneros soviéticos. Fue posible por años de propaganda, leyes discriminatorias (como las de Núremberg de 1935) y la cooperación o indiferencia de mucha gente común.</p>
<h3>Después</h3>
<p>Juicios de <b>Núremberg</b> (1945–46): primera vez que se juzgó a líderes por crímenes contra la humanidad. Creación de la <b>ONU</b> (1945) y <b>Declaración Universal de los Derechos Humanos</b> (1948). El concepto de <b>genocidio</b> se definió en una convención de 1948.</p>`,
    exercises: [
      { id: 'hc4-01', type: 'order', q: 'Ordená cronológicamente.',
        lines: ['Alemania invade Polonia', 'Alemania ocupa Francia', 'Ataque a Pearl Harbor', 'Batalla de Stalingrado', 'Desembarco en Normandía', 'Rendición de Alemania', 'Bombas de Hiroshima y Nagasaki'],
        explain: '1939 · 1940 · 1941 · 1942–43 · 1944 · mayo 1945 · agosto 1945.' },
      { id: 'hc4-02', type: 'classify', q: '¿Eje o Aliados?', cats: ['Eje', 'Aliados'],
        items: [
          { t: 'Alemania', c: 0, why: 'Liderada por Hitler.' },
          { t: 'Unión Soviética (desde 1941)', c: 1, why: 'Antes había firmado un pacto con Alemania (1939).' },
          { t: 'Japón', c: 0, why: 'Expansión en Asia y el Pacífico.' },
          { t: 'Reino Unido', c: 1, why: 'Resistió solo en 1940.' },
          { t: 'Italia (hasta 1943)', c: 0, why: 'Con Mussolini.' },
          { t: 'Estados Unidos (desde 1941)', c: 1, why: 'Tras Pearl Harbor.' }
        ],
        explain: 'Los Aliados unían a democracias liberales y a la URSS comunista: una alianza que se rompió apenas terminó la guerra.' },
      { id: 'hc4-03', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'El Holocausto asesinó a unos 6 millones de judíos.', ok: true, why: 'Está documentado por los propios registros nazis, testimonios y la evidencia física.' },
          { t: 'Las víctimas del nazismo fueron solo judías.', ok: false, why: 'También gitanos, personas con discapacidad, homosexuales, opositores y otros.' },
          { t: 'La mayoría de los muertos de la Segunda Guerra fueron civiles.', ok: true, why: 'Por bombardeos, hambrunas, masacres y genocidio.' },
          { t: 'Los juicios de Núremberg juzgaron a líderes nazis por crímenes contra la humanidad.', ok: true, why: '1945–1946.' }
        ],
        explain: 'Negar o minimizar el Holocausto va contra una de las masas de evidencia más grandes de la historia.' },
      { id: 'hc4-04', type: 'mc', q: '¿Qué hizo posible un crimen de la escala del Holocausto?',
        options: [
          { t: 'Años de propaganda deshumanizante, leyes discriminatorias graduales, un Estado moderno organizado y la cooperación o indiferencia de mucha gente.', ok: true, why: 'No lo hicieron solo unos pocos fanáticos.' },
          { t: 'Una decisión improvisada de un solo día.', ok: false, why: 'Fue un proceso de años, escalonado.' },
          { t: 'Que nadie sabía nada.', ok: false, why: 'Mucha gente sabía o sospechaba.' },
          { t: 'Una catástrofe natural.', ok: false, why: 'Fue una política deliberada.' }
        ],
        explain: 'Estudiarlo sirve para reconocer los primeros pasos: deshumanizar a un grupo, quitarle derechos de a poco, normalizar la violencia.' },
      { id: 'hc4-05', type: 'match', q: 'Uní cada hecho con su importancia.',
        pairs: [
          { l: 'Stalingrado', r: 'Punto de quiebre en el frente oriental' },
          { l: 'Día D', r: 'Apertura del frente occidental en Francia' },
          { l: 'Hiroshima', r: 'Primer uso de un arma atómica en una guerra' },
          { l: 'Núremberg', r: 'Juicio a líderes nazis' },
          { l: 'ONU', r: 'Organización creada en 1945 para mantener la paz' }
        ],
        explain: 'El orden internacional actual (ONU, derechos humanos, armas nucleares) nació de esta guerra.' },
      { id: 'hc4-06', type: 'mc', q: '¿Por qué se creó la Declaración Universal de los Derechos Humanos (1948)?',
        options: [
          { t: 'Como respuesta a los crímenes de la guerra: fijar derechos que ningún Estado puede quitar a ninguna persona.', ok: true, why: 'La idea es que los derechos no dependen de ser ciudadano de un país.' },
          { t: 'Para regular el comercio internacional.', ok: false, why: 'Eso lo tratan otros organismos.' },
          { t: 'Para repartir las colonias.', ok: false, why: 'No tiene relación.' },
          { t: 'Para crear la Unión Europea.', ok: false, why: 'Es otra cosa, muy posterior.' }
        ],
        explain: 'En Argentina, desde 1994, los principales tratados de derechos humanos tienen jerarquía constitucional.' }
    ]
  },
  {
    id: 'hc-5', title: 'Guerra Fría, descolonización y América Latina', level: 2, req: ['hc-4'],
    lesson: `
<p>Tras 1945 el mundo se dividió en dos bloques: <b>EE.UU.</b> (capitalismo, democracia liberal, OTAN 1949) y la <b>URSS</b> (comunismo de partido único, Pacto de Varsovia 1955). No se enfrentaron directamente por la <b>disuasión nuclear</b>, pero compitieron en todo lo demás:</p>
<ul>
<li><b>Guerras indirectas</b>: Corea (1950–53), Vietnam (hasta 1975), Afganistán (1979–89).</li>
<li><b>Carrera espacial</b>: Sputnik (1957), Gagarin (1961), llegada a la Luna (1969).</li>
<li><b>Muro de Berlín</b> (1961–1989): símbolo de la división de Europa.</li>
<li><b>Crisis de los misiles</b> en Cuba (1962): el momento más cerca de una guerra nuclear.</li>
</ul>
<h3>Descolonización</h3>
<p>Entre 1945 y 1975, la mayoría de las colonias de Asia y África se independizaron: la <b>India</b> en 1947 (con la resistencia no violenta de Gandhi), 17 países africanos en 1960. Muchos nuevos Estados heredaron fronteras trazadas por los europeos, origen de conflictos posteriores.</p>
<h3>América Latina</h3>
<p>La <b>Revolución cubana</b> (1959) hizo que EE.UU. temiera "otra Cuba" y apoyara gobiernos militares anticomunistas. En los 70, dictaduras de Argentina, Chile, Uruguay, Paraguay, Bolivia y Brasil coordinaron la persecución de opositores en el <b>Plan Cóndor</b>.</p>
<h3>El final</h3>
<p>La economía soviética se estancó. Las reformas de Gorbachov abrieron el sistema, en <b>1989</b> cayó el Muro de Berlín y en <b>1991</b> se disolvió la URSS.</p>`,
    exercises: [
      { id: 'hc5-01', type: 'classify', q: '¿Bloque occidental o bloque soviético?', cats: ['Bloque occidental (EE.UU.)', 'Bloque soviético (URSS)'],
        items: [
          { t: 'OTAN', c: 0, why: 'Alianza militar de 1949.' },
          { t: 'Pacto de Varsovia', c: 1, why: 'Respuesta soviética de 1955.' },
          { t: 'Economía planificada por el Estado', c: 1, why: 'Sin mercado libre.' },
          { t: 'Plan Marshall para reconstruir Europa', c: 0, why: 'Ayuda económica estadounidense.' },
          { t: 'Sputnik, primer satélite artificial', c: 1, why: '1957.' }
        ],
        explain: 'La competencia era total: militar, económica, tecnológica, deportiva y cultural.' },
      { id: 'hc5-02', type: 'order', q: 'Ordená cronológicamente.',
        lines: ['Independencia de la India', 'Creación de la OTAN', 'Revolución cubana', 'Construcción del Muro de Berlín', 'Crisis de los misiles', 'Llegada a la Luna', 'Caída del Muro de Berlín', 'Disolución de la URSS'],
        explain: '1947 · 1949 · 1959 · 1961 · 1962 · 1969 · 1989 · 1991.' },
      { id: 'hc5-03', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'EE.UU. y la URSS se enfrentaron en batallas directas a gran escala.', ok: false, why: 'Lo evitaron por la disuasión nuclear.' },
          { t: 'El Plan Cóndor coordinó la represión entre dictaduras sudamericanas.', ok: true, why: 'Incluyó secuestros y asesinatos de exiliados en otros países.' },
          { t: 'La India se independizó con un movimiento con fuerte componente no violento.', ok: true, why: 'Liderado por Gandhi.' },
          { t: 'En 1960 se independizaron muchos países africanos.', ok: true, why: 'Se lo llamó "el año de África".' }
        ],
        explain: 'Para América Latina, la Guerra Fría no fue "fría": se vivió en golpes, represión y guerrillas.' },
      { id: 'hc5-04', type: 'mc', q: '¿Por qué la crisis de los misiles (1962) fue tan peligrosa?',
        options: [
          { t: 'La URSS instaló misiles nucleares en Cuba, a 150 km de EE.UU., y el mundo estuvo a punto de una guerra nuclear.', ok: true, why: 'Se resolvió con una negociación secreta: la URSS retiró los misiles y EE.UU. los suyos de Turquía.' },
          { t: 'Porque Cuba invadió EE.UU.', ok: false, why: 'No ocurrió.' },
          { t: 'Porque se lanzaron bombas atómicas.', ok: false, why: 'Por suerte, no.' },
          { t: 'Porque terminó la Guerra Fría.', ok: false, why: 'Siguió casi tres décadas más.' }
        ],
        explain: 'Muestra el rol de la negociación y de las decisiones individuales en momentos críticos.' },
      { id: 'hc5-05', type: 'match', q: 'Uní cada guerra o hecho con su relación con la Guerra Fría.',
        pairs: [
          { l: 'Guerra de Corea', r: 'Dividió la península en dos Estados que siguen hoy' },
          { l: 'Guerra de Vietnam', r: 'Derrota de EE.UU. frente a un gobierno comunista' },
          { l: 'Muro de Berlín', r: 'Símbolo de la división de Europa' },
          { l: 'Afganistán (1979–89)', r: 'Intervención soviética que terminó en retirada' }
        ],
        explain: 'Muchos conflictos actuales (Corea, Afganistán, Medio Oriente) tienen raíces en esta etapa.' }
    ]
  },
  {
    id: 'hc-6', title: 'El mundo desde 1991: globalización y siglo XXI', level: 2, req: ['hc-5'],
    lesson: `
<p>Con el fin de la URSS, EE.UU. quedó como única superpotencia y se aceleró la <b>globalización</b>: comercio, capitales, información y personas circulando a escala mundial.</p>
<ul>
<li><b>Internet</b>: la World Wide Web se hizo pública en 1991; en 2007 aparece el smartphone moderno.</li>
<li><b>China</b>: desde las reformas de mercado de 1978 (Deng Xiaoping) sacó a cientos de millones de personas de la pobreza y se volvió la "fábrica del mundo"; entró a la OMC en 2001. Hoy es la gran rival de EE.UU.</li>
<li><b>11 de septiembre de 2001</b>: atentados de Al Qaeda en EE.UU. → guerras en Afganistán (2001) e Irak (2003).</li>
<li><b>Crisis financiera de 2008</b>: estalla en EE.UU. por préstamos hipotecarios de alto riesgo; quiebra Lehman Brothers y se contagia al mundo.</li>
<li><b>Unión Europea</b> (1993) y el euro (1999–2002); el Reino Unido se fue (Brexit, votado en 2016, efectivo en 2020).</li>
<li><b>Pandemia de COVID-19</b> (2020).</li>
<li><b>Invasión rusa a gran escala de Ucrania</b> (febrero de 2022): la mayor guerra en Europa desde 1945.</li>
<li><b>Cambio climático</b>: Acuerdo de París (2015), con el objetivo de limitar el calentamiento muy por debajo de 2 °C.</li>
</ul>
<p>Cuanto más cerca del presente, más difícil es la historia: faltan fuentes y distancia, y lo que hoy parece decisivo puede no serlo. Por eso conviene distinguir <b>hechos</b> (qué pasó y cuándo) de <b>interpretaciones</b> todavía en debate.</p>`,
    exercises: [
      { id: 'hc6-01', type: 'order', q: 'Ordená cronológicamente.',
        lines: ['Reformas de mercado en China', 'Disolución de la URSS', 'Atentados del 11 de septiembre', 'Quiebra de Lehman Brothers', 'Acuerdo de París sobre el clima', 'Pandemia de COVID-19', 'Invasión rusa a gran escala de Ucrania'],
        explain: '1978 · 1991 · 2001 · 2008 · 2015 · 2020 · 2022.' },
      { id: 'hc6-02', type: 'mc', q: '¿Qué es la <b>globalización</b>?',
        options: [
          { t: 'La integración a escala mundial del comercio, las finanzas, la información y la circulación de personas.', ok: true, why: 'Se aceleró con internet y el fin de la Guerra Fría.' },
          { t: 'Un gobierno mundial único.', ok: false, why: 'No existe tal cosa.' },
          { t: 'Que todos los países tengan la misma cultura.', ok: false, why: 'Hay influencias mutuas, no uniformidad total.' },
          { t: 'Un tratado firmado en 1991.', ok: false, why: 'Es un proceso, no un tratado.' }
        ],
        explain: 'La globalización tiene ganadores y perdedores, y es la base de muchos debates políticos actuales.' },
      { id: 'hc6-03', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'La crisis de 2008 empezó por préstamos hipotecarios de alto riesgo en EE.UU.', ok: true, why: 'Las "hipotecas subprime".' },
          { t: 'China creció sin aplicar ninguna reforma de mercado.', ok: false, why: 'Desde 1978 introdujo mecanismos de mercado manteniendo el partido único.' },
          { t: 'El Reino Unido dejó la Unión Europea.', ok: true, why: 'Brexit, efectivo en 2020.' },
          { t: 'La historia reciente es la más fácil de estudiar porque hay más información.', ok: false, why: 'Hay más información, pero menos distancia y muchas fuentes aún cerradas.' }
        ],
        explain: 'Con el presente, separar hechos de opiniones es todavía más importante.' },
      { id: 'hc6-04', type: 'match', q: 'Uní cada hecho con una de sus consecuencias.',
        pairs: [
          { l: '11 de septiembre de 2001', r: 'Guerras en Afganistán e Irak' },
          { l: 'Crisis de 2008', r: 'Recesión mundial y rescates de bancos' },
          { l: 'Reformas chinas de 1978', r: 'Cientos de millones salen de la pobreza' },
          { l: 'Invasión de Ucrania en 2022', r: 'Suba mundial de precios de energía y alimentos' }
        ],
        explain: 'Hechos lejanos te afectan: la guerra en Ucrania, por ejemplo, encareció el gas y los fertilizantes en todo el mundo.' },
      { id: 'hc6-05', type: 'mc', q: 'Leés: "El conflicto X es la causa de todos los problemas del mundo actual". ¿Qué tiene de problemático?',
        options: [
          { t: 'Es monocausal: los procesos actuales tienen muchas causas, y con poca distancia temporal es fácil sobrestimar un hecho.', ok: true, why: 'Las mismas reglas del método histórico valen para el presente.' },
          { t: 'Nada, si lo dice alguien famoso.', ok: false, why: 'La fama no es evidencia.' },
          { t: 'Que menciona un conflicto.', ok: false, why: 'El problema es la explicación con una sola causa.' },
          { t: 'Que es demasiado corto.', ok: false, why: 'El largo no es el problema.' }
        ],
        explain: 'Multicausalidad, fuentes y distancia: las herramientas del método sirven también para leer noticias.' }
    ]
  }
  ],
  exam: {
    title: 'Autoevaluación: Edad Contemporánea',
    minutes: 35,
    pick: 12,
    types: ['mc', 'tf', 'classify', 'match', 'order'],
    note: 'Revolución Industrial, ideologías, guerras mundiales, Holocausto, Guerra Fría y el mundo actual.'
  }
});
UTN.addExercises('cs-hist-5', [
  { id: 'cs-hist-5-03', type: 'match', q: 'Uní cada período con lo que lo caracteriza.',
    pairs: [
      { l: '1914–1918', r: 'Guerra de trincheras y caída de cuatro imperios' },
      { l: 'Años 30', r: 'Gran Depresión y ascenso de totalitarismos' },
      { l: '1939–1945', r: 'Guerra más mortífera de la historia y Holocausto' },
      { l: '1947–1991', r: 'Mundo bipolar y amenaza nuclear' },
      { l: 'Desde 1991', r: 'Globalización e internet' }
    ],
    explain: 'Con estos cinco bloques tenés el esqueleto del siglo XX para colgar todo lo demás.' },
  { id: 'cs-hist-5-04', type: 'tf', q: 'Marcá V o F.',
    statements: [
      { t: 'La ONU se fundó después de la Segunda Guerra Mundial.', ok: true, why: 'En 1945.' },
      { t: 'La Guerra Fría duró solo unos meses.', ok: false, why: 'Más de cuatro décadas.' },
      { t: 'Cuatro imperios cayeron como consecuencia de la Primera Guerra.', ok: true, why: 'Ruso, alemán, austrohúngaro y otomano.' },
      { t: 'La caída del Muro de Berlín fue en 1989.', ok: true, why: '9 de noviembre de 1989.' }
    ],
    explain: 'El siglo XX se suele llamar "siglo corto": de 1914 a 1991.' }
]);
