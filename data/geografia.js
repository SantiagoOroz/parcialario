/* Geografía: ubicarse (coordenadas, husos, mapas), Argentina física y humana, recursos y territorio.
   Lo físico del planeta (estaciones, atmósfera, tectónica) está en "Geofísica y Clima". */
UTN.addSubject({
  id: 'geografia',
  name: 'Geografía',
  short: 'Geografía',
  color: 'cs',
  blurb: 'Ubicarte en el mundo y en la Argentina: coordenadas y husos horarios, leer mapas y escalas, regiones y climas, población, recursos y el territorio austral.',
  stages: [
  {
    id: 'geo-1', title: 'Coordenadas y husos horarios', level: 1, req: [],
    lesson: `
<p>Cualquier punto de la Tierra se ubica con dos números:</p>
<ul>
<li><b>Latitud</b>: cuánto al norte o al sur del <b>Ecuador</b> (0° a 90° N o S). Las líneas de igual latitud son los <b>paralelos</b>. Un grado de latitud mide unos <b>111 km</b>.</li>
<li><b>Longitud</b>: cuánto al este u oeste del <b>meridiano de Greenwich</b> (0° a 180° E u O). Las líneas son los <b>meridianos</b>.</li>
</ul>
<p>Buenos Aires está cerca de 34,6° S y 58,4° O; Ushuaia, cerca de 54,8° S y 68,3° O. Todo el país está en el hemisferio <b>sur</b> y <b>occidental</b>.</p>
<h3>Husos horarios</h3>
<p>La Tierra gira 360° en 24 horas: <b>15° por hora</b>. Por eso el mundo se divide en husos, que se expresan respecto del <b>UTC</b> (tiempo universal). Argentina usa <b>UTC−3</b> en todo el territorio, aunque por su longitud la mayor parte del país corresponde "geográficamente" al huso UTC−4. Consecuencia: el Sol está más alto cerca de las 13 o 14 h, no a las 12, y en el oeste y el sur oscurece muy tarde en verano.</p>
<p>Para calcular la hora en otro lugar, sumá o restá la diferencia de husos. Al cruzar la <b>línea internacional de cambio de fecha</b> (cerca de 180°) cambia el día.</p>`,
    exercises: [
      { id: 'geo1-01', type: 'steps', q: 'Diferencias horarias. Argentina está en UTC−3.',
        steps: [
          { q: 'Si en Buenos Aires son las 10:00, ¿qué hora es en Madrid en invierno europeo (UTC+1)? (solo la hora, en número)', a: 14, unit: 'h', explain: 'De −3 a +1 hay 4 horas: 10 + 4 = 14.' },
          { q: 'Si en Buenos Aires son las 20:00, ¿qué hora es en Tokio (UTC+9)? (0 a 23)', a: 8, unit: 'h', explain: 'Diferencia de 12 horas: 20 + 12 = 32 → las 8 del día siguiente.' },
          { q: '¿Cuántos grados de longitud gira la Tierra por hora?', a: 15, unit: '°', explain: '360° ÷ 24 h = 15° por hora.' }
        ],
        explain: 'Sumá la diferencia de husos y, si pasás de 24, corré al día siguiente.' },
      { id: 'geo1-02', type: 'match', q: 'Uní cada concepto con su definición.',
        pairs: [
          { l: 'Latitud', r: 'Distancia angular al norte o al sur del Ecuador' },
          { l: 'Longitud', r: 'Distancia angular al este u oeste de Greenwich' },
          { l: 'Paralelo', r: 'Línea imaginaria de igual latitud' },
          { l: 'Meridiano', r: 'Línea imaginaria de polo a polo, de igual longitud' }
        ],
        explain: 'La latitud se mide desde el Ecuador; la longitud, desde Greenwich.' },
      { id: 'geo1-03', type: 'order', q: 'Ordená estas ciudades de norte a sur (de menor a mayor latitud sur).',
        lines: ['La Quiaca', 'San Miguel de Tucumán', 'Córdoba', 'Buenos Aires', 'Bahía Blanca', 'Comodoro Rivadavia', 'Río Gallegos', 'Ushuaia'],
        explain: 'De ~22° S en La Quiaca a ~55° S en Ushuaia: más de 3.500 km de norte a sur.' },
      { id: 'geo1-04', type: 'steps', q: 'Distancias con latitud: 1° de latitud ≈ 111 km.',
        steps: [
          { q: 'Buenos Aires está a ~34,6° S y Ushuaia a ~54,8° S. Diferencia de latitud (en grados)', a: 20.2, tol: 0.05, unit: '°', explain: '54,8 − 34,6 = 20,2°.' },
          { q: 'Distancia norte-sur aproximada (km, redondeá a la decena)', a: 2242, tol: 15, unit: 'km', explain: '20,2 · 111 ≈ 2.242 km (en línea recta norte-sur).' }
        ],
        explain: 'Con la latitud podés estimar distancias norte-sur sin mapa.' },
      { id: 'geo1-05', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'Argentina está entera en el hemisferio sur y en el occidental.', ok: true, why: 'Al sur del Ecuador y al oeste de Greenwich.' },
          { t: 'Por su longitud, a la mayor parte de Argentina le correspondería el huso UTC−4.', ok: true, why: 'Usa UTC−3: por eso el mediodía solar llega más tarde que las 12.' },
          { t: 'Hacia el este, la hora local es más temprana.', ok: false, why: 'Hacia el este el Sol sale antes: la hora es más tarde.' },
          { t: 'La longitud va de 0° a 90°.', ok: false, why: 'Va de 0° a 180° hacia el este o el oeste; la latitud es la que llega a 90°.' }
        ],
        explain: 'Por la diferencia entre hora oficial y solar, en Ushuaia el Sol pasa por lo más alto cerca de la 13:30.' }
    ]
  },
  {
    id: 'geo-2', title: 'Leer mapas: escalas, proyecciones y orientación', level: 1, req: ['geo-1'],
    lesson: `
<h3>Escala</h3>
<p>La <b>escala</b> dice cuánto se redujo la realidad. <b>1:50.000</b> significa que 1 cm en el mapa son 50.000 cm reales = <b>500 m</b>. Cuanto más grande el denominador, más territorio entra y menos detalle hay (<b>escala chica</b>). La <b>escala gráfica</b> (una barrita con distancias) sigue siendo correcta aunque amplíes o reduzcas el mapa.</p>
<h3>Proyecciones</h3>
<p>Es imposible aplanar una esfera sin deformarla. La <b>proyección de Mercator</b> (la de muchos mapas y de los mapas web) conserva las formas y los ángulos, útil para navegar, pero <b>agranda las zonas cercanas a los polos</b>: Groenlandia parece del tamaño de África, cuando África es unas 14 veces más grande. Ningún mapa plano es "el correcto": cada proyección elige qué deformar.</p>
<h3>Mapas topográficos y orientación</h3>
<ul>
<li>Las <b>curvas de nivel</b> unen puntos de igual altura: muy juntas = pendiente fuerte; separadas = terreno suave.</li>
<li>Para orientarte sin GPS: el Sol sale aproximadamente por el este y se pone por el oeste; en el hemisferio sur, al mediodía el Sol está hacia el <b>norte</b>.</li>
<li>Las coordenadas que da el celular (por ejemplo, −54.80, −68.30) son latitud y longitud en grados decimales: el signo negativo indica sur y oeste.</li>
</ul>
<p>En Argentina, la cartografía oficial la hace el <b>Instituto Geográfico Nacional</b> (IGN), que publica mapas como el bicontinental, con la Antártida en su verdadera proporción.</p>`,
    exercises: [
      { id: 'geo2-01', type: 'steps', q: 'Un mapa de senderismo tiene escala <b>1:50.000</b>.',
        steps: [
          { q: '¿Cuántos metros reales representa 1 cm del mapa?', a: 500, unit: 'm', explain: '50.000 cm = 500 m.' },
          { q: 'Un sendero mide 7 cm en el mapa. ¿Cuántos km reales mide?', a: 3.5, tol: 0.01, unit: 'km', explain: '7 · 500 m = 3.500 m = 3,5 km.' },
          { q: 'Caminando a 4 km/h en llano, ¿cuántos minutos tardarías?', a: 52.5, tol: 0.6, unit: 'min', explain: '3,5 ÷ 4 = 0,875 h = 52,5 min (en montaña, sumá tiempo por la subida).' }
        ],
        explain: 'Escala → distancia real → tiempo: así se planifica una salida.' },
      { id: 'geo2-02', type: 'mc', q: '¿Cuál de estas escalas muestra <b>más detalle</b>?',
        options: [
          { t: '1:10.000', ok: true, why: 'Menor denominador: escala más grande, más detalle y menos territorio.' },
          { t: '1:250.000', ok: false, why: 'Muestra más territorio con menos detalle.' },
          { t: '1:1.000.000', ok: false, why: 'Escala muy chica: mapas de países.' },
          { t: 'Todas muestran lo mismo.', ok: false, why: 'Cambian mucho.' }
        ],
        explain: 'Para caminar conviene 1:25.000 o 1:50.000; para viajar por rutas, 1:500.000 o menor.' },
      { id: 'geo2-03', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'En la proyección de Mercator, Groenlandia aparece mucho más grande de lo que es.', ok: true, why: 'Mercator agranda las zonas cercanas a los polos.' },
          { t: 'Existe una proyección plana sin ninguna deformación.', ok: false, why: 'Es matemáticamente imposible.' },
          { t: 'Curvas de nivel muy juntas indican una pendiente fuerte.', ok: true, why: 'Se sube mucho en poca distancia.' },
          { t: 'En el hemisferio sur, al mediodía el Sol está hacia el norte.', ok: true, why: 'Al revés que en el hemisferio norte.' }
        ],
        explain: 'Saber qué deforma cada mapa evita conclusiones equivocadas sobre tamaños.' },
      { id: 'geo2-04', type: 'mc', q: 'El celular te muestra <b>−34.60, −58.38</b>. ¿Qué significa?',
        options: [
          { t: '34,60° de latitud sur y 58,38° de longitud oeste (Buenos Aires).', ok: true, why: 'El signo negativo indica sur y oeste.' },
          { t: '34,60° norte y 58,38° este.', ok: false, why: 'Los negativos son sur y oeste.' },
          { t: 'Una altura de 34 metros.', ok: false, why: 'Son coordenadas.' },
          { t: 'La temperatura.', ok: false, why: 'No.' }
        ],
        explain: 'Primero va la latitud y después la longitud.' },
      { id: 'geo2-05', type: 'steps', q: 'En un mapa a escala <b>1:200.000</b>, dos pueblos están a 12,5 cm.',
        steps: [
          { q: '¿Cuántos km representa 1 cm?', a: 2, unit: 'km', explain: '200.000 cm = 2.000 m = 2 km.' },
          { q: 'Distancia real entre los pueblos (km)', a: 25, unit: 'km', explain: '12,5 · 2 = 25 km en línea recta.' }
        ],
        explain: 'Por ruta la distancia suele ser mayor que en línea recta.' }
    ]
  },
  {
    id: 'geo-3', title: 'Argentina física: relieve, climas y biomas', level: 1, req: [],
    lesson: `
<p>Argentina es el <b>octavo país más grande del mundo</b>, con unos 2,8 millones de km² en el continente americano. Su variedad se explica sobre todo por dos factores: la <b>latitud</b> (de ~22° S a ~55° S) y la <b>cordillera de los Andes</b> al oeste.</p>
<h3>Relieve</h3>
<ul>
<li><b>Andes</b> al oeste, con el <b>Aconcagua</b> (6.961 m), el pico más alto de América.</li>
<li><b>Puna</b>: altiplano a más de 3.500 m en el noroeste.</li>
<li><b>Llanuras</b> al este y centro: Chaco-pampeana, muy fértil.</li>
<li><b>Mesetas</b> en la Patagonia, escalonadas hacia el Atlántico.</li>
<li>La <b>Laguna del Carbón</b> (Santa Cruz, −105 m) es uno de los puntos más bajos de América.</li>
</ul>
<h3>Climas</h3>
<p>La humedad llega desde el Atlántico, así que las lluvias <b>disminuyen de este a oeste</b>: Misiones recibe más de 1.800 mm al año y gran parte del oeste, menos de 300 mm. En la Patagonia, los vientos del oeste descargan su humedad en Chile al subir los Andes y llegan secos: la estepa patagónica es una "sombra de lluvia". El viento <b>zonda</b> en Cuyo es aire que baja seco y caliente de la cordillera.</p>
<h3>Biomas principales</h3>
<table>
<tr><th>Bioma</th><th>Dónde</th></tr>
<tr><td>Selva paranaense</td><td>Misiones (cataratas del Iguazú)</td></tr>
<tr><td>Yungas</td><td>Laderas húmedas de Salta, Jujuy y Tucumán</td></tr>
<tr><td>Chaco (bosque seco)</td><td>Chaco, Formosa, Santiago del Estero</td></tr>
<tr><td>Pampa (pastizal)</td><td>Buenos Aires, sur de Córdoba y Santa Fe, La Pampa</td></tr>
<tr><td>Monte</td><td>Zonas áridas del centro-oeste</td></tr>
<tr><td>Estepa patagónica</td><td>Mesetas patagónicas</td></tr>
<tr><td>Bosque andino-patagónico</td><td>Cordillera sur: lenga, ñire, coihue (Tierra del Fuego)</td></tr>
</table>`,
    exercises: [
      { id: 'geo3-01', type: 'match', q: 'Uní cada bioma con su región.',
        pairs: [
          { l: 'Selva paranaense', r: 'Misiones' },
          { l: 'Yungas', r: 'Laderas húmedas del noroeste' },
          { l: 'Pastizal pampeano', r: 'Llanura de Buenos Aires y alrededores' },
          { l: 'Estepa', r: 'Mesetas patagónicas' },
          { l: 'Bosque de lengas y ñires', r: 'Cordillera patagónica y Tierra del Fuego' }
        ],
        explain: 'Lluvia y temperatura explican qué vegetación crece en cada lugar.' },
      { id: 'geo3-02', type: 'mc', q: '¿Por qué la estepa patagónica es tan seca si está cerca de la cordillera nevada?',
        options: [
          { t: 'Porque los vientos húmedos del Pacífico descargan la lluvia en Chile al subir los Andes y llegan secos al lado argentino.', ok: true, why: 'Es el efecto de "sombra de lluvia".' },
          { t: 'Porque hace mucho calor.', ok: false, why: 'Es fría; la sequedad viene del viento.' },
          { t: 'Porque está a nivel del mar.', ok: false, why: 'La altura no es la causa.' },
          { t: 'Porque no hay viento.', ok: false, why: 'Hay mucho viento del oeste.' }
        ],
        explain: 'El mismo efecto produce el viento zonda en Cuyo.' },
      { id: 'geo3-03', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'En la llanura argentina, las lluvias disminuyen de este a oeste.', ok: true, why: 'La humedad viene del Atlántico.' },
          { t: 'El Aconcagua es la montaña más alta de América.', ok: true, why: '6.961 m.' },
          { t: 'Argentina es uno de los cinco países más grandes del mundo.', ok: false, why: 'Es el octavo.' },
          { t: 'La Puna es una llanura baja del litoral.', ok: false, why: 'Es un altiplano a más de 3.500 m en el noroeste.' }
        ],
        explain: 'Latitud y cordillera explican la mayor parte de la diversidad de paisajes.' },
      { id: 'geo3-04', type: 'classify', q: '¿Húmedo o árido?', cats: ['Húmedo', 'Árido o semiárido'],
        items: [
          { t: 'Misiones', c: 0, why: 'Más de 1.800 mm anuales.' },
          { t: 'Puna jujeña', c: 1, why: 'Altiplano seco.' },
          { t: 'Llanura de Entre Ríos', c: 0, why: 'Cerca de la humedad atlántica y los grandes ríos.' },
          { t: 'Meseta del Chubut', c: 1, why: 'Sombra de lluvia.' },
          { t: 'Llanos de La Rioja', c: 1, why: 'Muy seco: monte.' },
          { t: 'Bosque fueguino en la cordillera', c: 0, why: 'Recibe la humedad del oeste en altura.' }
        ],
        explain: 'Más de la mitad del territorio argentino es árido o semiárido: el agua es un recurso clave.' },
      { id: 'geo3-05', type: 'order', q: 'Ordená de mayor a menor altura.',
        lines: ['Aconcagua', 'Puna', 'Meseta patagónica', 'Llanura pampeana', 'Laguna del Carbón'],
        explain: '6.961 m · más de 3.500 m · cientos de metros · cerca del nivel del mar · −105 m.' }
    ]
  },
  {
    id: 'geo-4', title: 'Argentina humana: población, regiones y recursos', level: 2, req: ['geo-3'],
    lesson: `
<h3>Población</h3>
<p>El <b>Censo 2022</b> contó <b>46.044.703</b> habitantes. Rasgos principales:</p>
<ul>
<li>Muy <b>urbana</b>: más del 90 % vive en ciudades.</li>
<li>Muy <b>concentrada</b>: cerca de un tercio vive en el Área Metropolitana de Buenos Aires (AMBA), mientras grandes zonas tienen menos de 1 habitante por km². La densidad promedio es de unos 16 hab/km².</li>
<li><b>Envejecimiento</b>: la natalidad cayó fuerte en la última década; hay proporcionalmente más adultos mayores, lo que presiona sobre el sistema previsional.</li>
<li>Larga historia de <b>inmigración</b> (europea entre 1870 y 1930; hoy, sobre todo de países limítrofes, Perú y Venezuela).</li>
</ul>
<h3>Regiones y economías</h3>
<table>
<tr><th>Región</th><th>Actividades destacadas</th></tr>
<tr><td>Pampeana</td><td>Soja, maíz, trigo, ganadería, industria; la mayor parte de la población y del PBI</td></tr>
<tr><td>Noroeste (NOA)</td><td>Caña de azúcar, tabaco, minería; <b>litio</b> en la Puna</td></tr>
<tr><td>Noreste (NEA)</td><td>Yerba mate, té, forestación, algodón; turismo en Iguazú</td></tr>
<tr><td>Cuyo</td><td>Vid y vino en oasis de riego, minería</td></tr>
<tr><td>Patagonia</td><td>Petróleo y gas (<b>Vaca Muerta</b>, en Neuquén), pesca, energía, turismo, lana</td></tr>
</table>
<p>Argentina exporta sobre todo productos <b>agroindustriales</b> (harina y aceite de soja, maíz, trigo, carne) y cada vez más <b>energía y minería</b>. Los recursos naturales generan dólares, pero sus precios internacionales varían mucho: por eso la economía es sensible a las cosechas y a los precios del mundo.</p>`,
    exercises: [
      { id: 'geo4-01', type: 'match', q: 'Uní cada región con un recurso o actividad característica.',
        pairs: [
          { l: 'Pampeana', r: 'Soja, maíz y ganadería' },
          { l: 'Puna (NOA)', r: 'Litio' },
          { l: 'Neuquén', r: 'Vaca Muerta: petróleo y gas no convencional' },
          { l: 'Cuyo', r: 'Vitivinicultura con riego' },
          { l: 'Misiones', r: 'Yerba mate y té' }
        ],
        explain: 'Cada región tiene su perfil productivo, ligado a su clima y a sus recursos.' },
      { id: 'geo4-02', type: 'steps', q: 'Densidad de población. Argentina tiene ~46.044.703 habitantes y ~2.780.000 km² (sector continental americano).',
        steps: [
          { q: 'Densidad promedio (hab/km², con un decimal)', a: 16.6, tol: 0.15, unit: 'hab/km²', explain: '46.044.703 ÷ 2.780.000 ≈ 16,6.' },
          { q: 'Si un tercio de la población vive en el AMBA, ¿cuántos millones de personas son? (redondeá a una cifra decimal)', a: 15.3, tol: 0.1, unit: 'millones', explain: '46,04 ÷ 3 ≈ 15,3 millones.' }
        ],
        explain: 'El promedio esconde la enorme concentración: el AMBA es muy densa y la Patagonia casi vacía.' },
      { id: 'geo4-03', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'Más del 90 % de los argentinos vive en ciudades.', ok: true, why: 'Es uno de los países más urbanizados de América Latina.' },
          { t: 'La población está distribuida de forma pareja en todo el territorio.', ok: false, why: 'Está muy concentrada en el AMBA y algunas grandes ciudades.' },
          { t: 'Las exportaciones agroindustriales son la principal fuente de dólares del país.', ok: true, why: 'Aunque energía y minería crecen.' },
          { t: 'La natalidad en Argentina viene en aumento fuerte en la última década.', ok: false, why: 'Cayó marcadamente.' }
        ],
        explain: 'La geografía humana explica muchos debates económicos y políticos.' },
      { id: 'geo4-04', type: 'mc', q: '¿Por qué la economía argentina es sensible a una sequía en la región pampeana?',
        options: [
          { t: 'Porque la cosecha de granos es una de las principales fuentes de exportaciones y de dólares.', ok: true, why: 'Una mala cosecha reduce los dólares que entran al país.' },
          { t: 'Porque en la región pampeana vive poca gente.', ok: false, why: 'Es la más poblada.' },
          { t: 'No es sensible.', ok: false, why: 'La sequía de 2022–2023 tuvo un impacto enorme.' },
          { t: 'Porque se importa toda la comida.', ok: false, why: 'Argentina es exportadora de alimentos.' }
        ],
        explain: 'Clima y economía están muy conectados en un país exportador de materias primas.' },
      { id: 'geo4-05', type: 'classify', q: '¿Recurso renovable o no renovable?', cats: ['Renovable', 'No renovable'],
        items: [
          { t: 'Petróleo de Vaca Muerta', c: 1, why: 'Se formó en millones de años.' },
          { t: 'Viento patagónico para energía eólica', c: 0, why: 'Se renueva constantemente.' },
          { t: 'Litio de la Puna', c: 1, why: 'Mineral.' },
          { t: 'Pesca (si se respetan las cuotas)', c: 0, why: 'Renovable mientras no se sobreexplote.' },
          { t: 'Suelo fértil pampeano', c: 0, why: 'Renovable muy lentamente: la erosión lo degrada rápido.' }
        ],
        explain: 'Hasta los recursos renovables se agotan si se usan más rápido de lo que se recuperan.' }
    ]
  },
  {
    id: 'geo-5', title: 'Territorio austral: Tierra del Fuego, mar, Malvinas y Antártida', level: 2, req: ['geo-1'],
    lesson: `
<p>La provincia de <b>Tierra del Fuego, Antártida e Islas del Atlántico Sur</b> es la única con territorio en dos continentes: incluye el sector argentino de la isla Grande de Tierra del Fuego, la isla de los Estados, las islas Malvinas, Georgias del Sur y Sándwich del Sur, y el sector antártico reclamado. Por eso el IGN usa el <b>mapa bicontinental</b>.</p>
<h3>Tierra del Fuego</h3>
<ul>
<li>Ciudades principales: <b>Río Grande</b>, <b>Ushuaia</b> (capital) y <b>Tolhuin</b>.</li>
<li>Al norte, estepa; al sur, bosque de lengas y ñires y la cordillera, que acá corre de oeste a este.</li>
<li>Economía: la <b>Ley 19.640</b> (1972) creó un régimen especial con exención de varios impuestos para promover la población y la industria (electrónica, textil); además, hidrocarburos, pesca y turismo (Ushuaia es puerta de entrada a la Antártida).</li>
<li>El <b>canal Beagle</b> la separa de las islas chilenas del sur.</li>
</ul>
<h3>Mar Argentino</h3>
<p>Argentina tiene 12 millas de mar territorial y 200 de <b>zona económica exclusiva</b>. Además, la ONU (2016) aceptó el límite exterior de su <b>plataforma continental</b>, lo que le da derechos sobre el suelo y subsuelo marino en una superficie enorme. El mar es clave para la pesca (langostino, merluza, calamar).</p>
<h3>Antártida</h3>
<p>Argentina reclama el sector entre los meridianos 25° O y 74° O, al sur de los 60° S. Mantiene la <b>base Orcadas</b> ocupada sin interrupción desde <b>1904</b>, la presencia permanente más antigua en la Antártida, y bases como Marambio y Esperanza. El <b>Tratado Antártico</b> (1959) congela los reclamos y reserva el continente para la paz y la ciencia; el Protocolo de Madrid (1991) prohíbe la explotación minera.</p>`,
    exercises: [
      { id: 'geo5-01', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'Tierra del Fuego es la única provincia con territorio en dos continentes.', ok: true, why: 'Incluye el sector antártico reclamado.' },
          { t: 'La base Orcadas está ocupada sin interrupción desde 1904.', ok: true, why: 'Es la presencia permanente más antigua en la Antártida.' },
          { t: 'El Tratado Antártico permite la explotación minera libre.', ok: false, why: 'El Protocolo de Madrid la prohíbe.' },
          { t: 'Ushuaia es la capital de Tierra del Fuego.', ok: true, why: 'Río Grande es la ciudad más poblada.' }
        ],
        explain: 'El territorio austral es estratégico por sus recursos, su posición y la ciencia antártica.' },
      { id: 'geo5-02', type: 'match', q: 'Uní cada concepto con su significado.',
        pairs: [
          { l: 'Mar territorial', r: '12 millas con plena soberanía' },
          { l: 'Zona económica exclusiva', r: '200 millas con derechos sobre los recursos' },
          { l: 'Plataforma continental', r: 'Suelo y subsuelo marino, aun más allá de las 200 millas' },
          { l: 'Ley 19.640', r: 'Régimen especial impositivo de Tierra del Fuego' }
        ],
        explain: 'Los espacios marítimos le dan al país derechos sobre pesca, petróleo y minerales del fondo marino.' },
      { id: 'geo5-03', type: 'mc', q: '¿Por qué se creó el régimen de la Ley 19.640 en Tierra del Fuego?',
        options: [
          { t: 'Para promover la población y la actividad económica de una zona aislada y estratégica.', ok: true, why: 'Con exenciones impositivas atrajo industria y habitantes.' },
          { t: 'Para cobrar más impuestos en la isla.', ok: false, why: 'Es al revés: exime de varios impuestos.' },
          { t: 'Para prohibir la industria.', ok: false, why: 'Buscaba promoverla.' },
          { t: 'Para administrar la Antártida.', ok: false, why: 'Es un régimen económico.' }
        ],
        explain: 'Gracias a él se instalaron en Río Grande y Ushuaia las fábricas de electrónica; su costo y beneficios se debaten periódicamente.' },
      { id: 'geo5-04', type: 'classify', q: '¿Forma parte de la provincia de Tierra del Fuego, Antártida e Islas del Atlántico Sur (según la ley argentina)?', cats: ['Sí', 'No'],
        items: [
          { t: 'Isla de los Estados', c: 0, why: 'Al este de la isla Grande.' },
          { t: 'Islas Malvinas', c: 0, why: 'Reclamadas como parte de la provincia.' },
          { t: 'Sector antártico entre 25° O y 74° O', c: 0, why: 'Departamento Antártida Argentina.' },
          { t: 'Isla Navarino', c: 1, why: 'Es chilena, al sur del canal Beagle.' },
          { t: 'Península Valdés', c: 1, why: 'Está en Chubut.' }
        ],
        explain: 'El canal Beagle marca el límite con Chile en el sur de la isla.' },
      { id: 'geo5-05', type: 'order', q: 'Ordená cronológicamente.',
        lines: ['Argentina ocupa la base Orcadas', 'Firma del Tratado Antártico', 'Ley 19.640 de promoción fueguina', 'Tierra del Fuego pasa de territorio nacional a provincia', 'Protocolo de Madrid (protección ambiental antártica)', 'La ONU acepta el límite de la plataforma continental argentina'],
        explain: '1904 · 1959 · 1972 · 1990 (ley de provincialización) · 1991 · 2016.' }
    ]
  }
  ],
  exam: {
    title: 'Autoevaluación: geografía',
    minutes: 30,
    pick: 10,
    types: ['mc', 'tf', 'classify', 'match', 'order', 'steps'],
    note: 'Coordenadas, husos, mapas y escalas, Argentina física y humana, territorio austral.'
  }
});
