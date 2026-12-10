/* Política y Estado: ideologías, sistemas de gobierno, cómo funciona el Estado argentino, elecciones y relaciones internacionales.
   El tema cs-5 (sistemas de gobierno) venía de Derecho: se muda acá con su id. */
UTN.addSubject({
  id: 'politica',
  name: 'Política y Estado',
  short: 'Política',
  color: 'cs',
  blurb: 'Qué es el Estado, qué significan izquierda y derecha, cómo funciona el Estado argentino, cómo se vota y se reparten las bancas, y qué hacen la ONU, el FMI o el Mercosur.',
  stages: [
  {
    id: 'pol-1', title: 'Estado, democracia e ideologías', level: 1, req: [],
    lesson: `
<h3>Estado y gobierno</h3>
<p>El <b>Estado</b> es la organización política de un territorio y su población, con <b>soberanía</b> (no reconoce autoridad superior) y, según la definición de Max Weber, el <b>monopolio del uso legítimo de la fuerza</b>. El <b>gobierno</b> es quien conduce el Estado por un tiempo: los gobiernos pasan, el Estado queda.</p>
<h3>Democracia</h3>
<p>No alcanza con votar. Una democracia plena combina: elecciones libres y competitivas, <b>alternancia</b> posible, libertades (de expresión, prensa, asociación), <b>Estado de derecho</b> (todos, incluido el gobierno, sometidos a la ley) y control entre poderes. Un régimen <b>autoritario</b> concentra el poder y limita la competencia; uno <b>totalitario</b> además busca controlar toda la vida social.</p>
<h3>Izquierda y derecha</h3>
<p>Los términos nacen en la Asamblea francesa de 1789, por dónde se sentaban los diputados. Hoy se usan al menos <b>dos ejes</b>:</p>
<ul>
<li><b>Económico</b>: más intervención del Estado y redistribución ↔ más mercado e iniciativa privada.</li>
<li><b>Libertades</b>: más libertades individuales ↔ más orden, autoridad y tradición.</li>
</ul>
<table>
<tr><th>Corriente</th><th>Idea central</th></tr>
<tr><td>Liberalismo</td><td>Derechos individuales, gobierno limitado, mercado</td></tr>
<tr><td>Libertarismo</td><td>Estado mínimo en lo económico y lo personal</td></tr>
<tr><td>Conservadurismo</td><td>Valorar instituciones y tradiciones, cambios graduales</td></tr>
<tr><td>Socialdemocracia</td><td>Economía de mercado con Estado de bienestar fuerte</td></tr>
<tr><td>Socialismo</td><td>Propiedad social de los medios de producción, igualdad</td></tr>
<tr><td>Populismo</td><td>Más un estilo que una ideología: "el pueblo" contra "la élite"; puede ser de izquierda o de derecha</td></tr>
</table>
<p>Para pensar con criterio: identificá qué valores pone primero cada postura (libertad, igualdad, orden, eficiencia) y qué evidencia hay sobre los resultados de cada política concreta.</p>`,
    exercises: [
      { id: 'pol1-01', type: 'mc', q: '¿Cuál es la diferencia entre <b>Estado</b> y <b>gobierno</b>?',
        options: [
          { t: 'El Estado es la organización permanente (territorio, población, instituciones); el gobierno es quien lo conduce por un período.', ok: true, why: 'Los gobiernos cambian; el Estado continúa.' },
          { t: 'Son sinónimos.', ok: false, why: 'Confundirlos lleva a errores: criticar a un gobierno no es atacar al Estado.' },
          { t: 'El gobierno es más grande que el Estado.', ok: false, why: 'Es al revés: el gobierno es una parte.' },
          { t: 'El Estado solo existe en las monarquías.', ok: false, why: 'Toda organización política moderna es un Estado.' }
        ],
        explain: 'Las deudas, tratados y obligaciones son del Estado: por eso pasan de un gobierno a otro.' },
      { id: 'pol1-02', type: 'classify', q: '¿Es un rasgo de una democracia plena?', cats: ['Sí', 'No'],
        items: [
          { t: 'Elecciones competitivas en las que el gobierno puede perder', c: 0, why: 'La alternancia posible es clave.' },
          { t: 'Prensa que puede criticar al gobierno sin ser perseguida', c: 0, why: 'Libertad de expresión.' },
          { t: 'Un presidente que puede ignorar los fallos judiciales', c: 1, why: 'Viola el Estado de derecho.' },
          { t: 'Votaciones con un solo partido permitido', c: 1, why: 'No hay competencia real.' },
          { t: 'Jueces independientes del poder político', c: 0, why: 'Control entre poderes.' }
        ],
        explain: 'Un régimen puede tener elecciones y no ser una democracia plena si faltan las demás condiciones.' },
      { id: 'pol1-03', type: 'match', q: 'Uní cada corriente con su idea central.',
        pairs: [
          { l: 'Liberalismo', r: 'Derechos individuales y gobierno limitado' },
          { l: 'Conservadurismo', r: 'Cambios graduales y valor de las tradiciones' },
          { l: 'Socialdemocracia', r: 'Mercado con Estado de bienestar fuerte' },
          { l: 'Socialismo', r: 'Propiedad social de los medios de producción' },
          { l: 'Libertarismo', r: 'Estado mínimo en todos los ámbitos' }
        ],
        explain: 'En la práctica, los partidos mezclan ideas de varias corrientes.' },
      { id: 'pol1-04', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'Los términos "izquierda" y "derecha" vienen de la ubicación de los diputados en la Asamblea francesa.', ok: true, why: '1789: los partidarios del rey a la derecha, los revolucionarios a la izquierda.' },
          { t: 'El populismo siempre es de izquierda.', ok: false, why: 'Hay populismos de izquierda y de derecha.' },
          { t: 'Una persona puede estar a favor del libre mercado y también de amplias libertades personales.', ok: true, why: 'Por eso hace falta más de un eje.' },
          { t: 'El Estado de derecho significa que el gobierno también está sometido a la ley.', ok: true, why: 'Nadie está por encima de la ley.' }
        ],
        explain: 'Una sola línea izquierda-derecha simplifica demasiado.' },
      { id: 'pol1-05', type: 'mc', q: 'Según Max Weber, ¿qué define al Estado moderno?',
        options: [
          { t: 'El monopolio del uso legítimo de la fuerza en un territorio.', ok: true, why: 'Solo el Estado puede usar la fuerza de manera legítima (policía, fuerzas armadas, justicia).' },
          { t: 'Tener una bandera.', ok: false, why: 'Es un símbolo, no lo que lo define.' },
          { t: 'Cobrar impuestos altos.', ok: false, why: 'Todos cobran impuestos, pero no es la definición.' },
          { t: 'Tener un rey.', ok: false, why: 'Hay Estados sin monarquía.' }
        ],
        explain: 'Cuando grupos armados disputan ese monopolio (mafias, guerrillas), el Estado se debilita.' }
    ]
  },
  {
    id: 'pol-3', title: 'Cómo funciona el Estado argentino', level: 2, req: ['pol-1'],
    lesson: `
<p>Argentina es una república <b>representativa, republicana y federal</b> (art. 1 de la Constitución). Hay tres niveles de gobierno: <b>nacional</b>, <b>provincial</b> (23 provincias y la Ciudad Autónoma de Buenos Aires) y <b>municipal</b>.</p>
<h3>Poder Legislativo: el Congreso</h3>
<table>
<tr><th></th><th>Diputados</th><th>Senado</th></tr>
<tr><td>Bancas</td><td>257, proporcionales a la población de cada distrito</td><td>72: 3 por provincia y 3 por CABA</td></tr>
<tr><td>Mandato</td><td>4 años; se renueva la mitad cada 2</td><td>6 años; se renueva un tercio cada 2</td></tr>
<tr><td>Representa</td><td>Al pueblo</td><td>A las provincias</td></tr>
</table>
<p><b>Cómo se hace una ley:</b> un proyecto entra por una cámara (de origen), pasa por comisiones, se vota; va a la otra (revisora); si las dos aprueban, el Ejecutivo la <b>promulga</b> o la <b>veta</b>. El Congreso puede insistir con dos tercios de ambas cámaras.</p>
<h3>Poder Ejecutivo</h3>
<p>El <b>Presidente</b> dura 4 años y puede ser reelegido una vez de forma consecutiva. Es jefe de Estado y de gobierno. El <b>Jefe de Gabinete</b> coordina a los ministros y responde ante el Congreso. Los <b>decretos de necesidad y urgencia</b> (DNU) permiten al Ejecutivo dictar normas con rango de ley en casos excepcionales, nunca en materia penal, tributaria, electoral ni de partidos políticos; el Congreso puede rechazarlos.</p>
<h3>Poder Judicial</h3>
<p>La <b>Corte Suprema</b> (hoy fijada por ley en 5 jueces) es el último intérprete de la Constitución. Sus jueces los propone el Presidente y necesitan acuerdo de dos tercios del Senado; los jueces inferiores se seleccionan por concurso en el <b>Consejo de la Magistratura</b>. Un juez solo puede ser removido por mal desempeño o delito (juicio político o jurado de enjuiciamiento).</p>
<h3>Federalismo y plata</h3>
<p>La Nación recauda la mayor parte de los impuestos (IVA, Ganancias) y los reparte con las provincias por la <b>coparticipación</b>. Las provincias cobran Ingresos Brutos e Inmobiliario, y los municipios, tasas. Muchos conflictos políticos son, en el fondo, sobre ese reparto.</p>`,
    exercises: [
      { id: 'pol3-01', type: 'classify', q: '¿Diputados o Senado?', cats: ['Diputados', 'Senado'],
        items: [
          { t: '257 bancas', c: 0, why: 'Proporcionales a la población.' },
          { t: '3 representantes por provincia', c: 1, why: '72 en total.' },
          { t: 'Mandato de 6 años', c: 1, why: 'Se renueva por tercios.' },
          { t: 'Representa al pueblo según la población de cada distrito', c: 0, why: 'Por eso Buenos Aires tiene muchos más diputados que Tierra del Fuego.' },
          { t: 'Da acuerdo a los jueces de la Corte Suprema', c: 1, why: 'Con dos tercios.' }
        ],
        explain: 'En el Senado todas las provincias pesan igual; en Diputados, según su población.' },
      { id: 'pol3-02', type: 'order', q: 'Ordená el camino de un proyecto hasta ser ley.',
        lines: ['Se presenta el proyecto en una cámara', 'Lo estudian las comisiones', 'La cámara de origen lo vota', 'La cámara revisora lo vota', 'El Poder Ejecutivo lo promulga (o lo veta)', 'Se publica en el Boletín Oficial y entra en vigencia'],
        explain: 'Si hay veto, el Congreso puede insistir con dos tercios de los votos en ambas cámaras.' },
      { id: 'pol3-03', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'Un DNU puede crear un impuesto nuevo.', ok: false, why: 'La Constitución prohíbe DNU en materia tributaria, penal, electoral y de partidos.' },
          { t: 'El Presidente puede ser reelegido una sola vez de forma consecutiva.', ok: true, why: 'Desde la reforma de 1994.' },
          { t: 'Los jueces de la Corte Suprema los elige el pueblo por voto directo.', ok: false, why: 'Los propone el Presidente y los aprueba el Senado.' },
          { t: 'La coparticipación reparte impuestos nacionales entre Nación y provincias.', ok: true, why: 'Es la principal fuente de ingresos de muchas provincias.' }
        ],
        explain: 'Conocer estas reglas permite entender (y evaluar) las noticias políticas.' },
      { id: 'pol3-04', type: 'match', q: 'Uní cada impuesto o tasa con el nivel que lo cobra.',
        pairs: [
          { l: 'IVA', r: 'Nación (y se coparticipa)' },
          { l: 'Ingresos Brutos', r: 'Provincia' },
          { l: 'Tasa de alumbrado, barrido y limpieza', r: 'Municipio' },
          { l: 'Impuesto Inmobiliario', r: 'Provincia (en general)' }
        ],
        explain: 'Saber quién cobra qué te dice a quién reclamar por cada servicio.' },
      { id: 'pol3-05', type: 'mc', q: '¿Por qué Tierra del Fuego tiene la misma cantidad de senadores que Buenos Aires, aunque tenga muchos menos habitantes?',
        options: [
          { t: 'Porque el Senado representa a las provincias como iguales, para proteger el federalismo.', ok: true, why: 'La proporcionalidad por población está en Diputados.' },
          { t: 'Por un error de la Constitución.', ok: false, why: 'Es un diseño deliberado.' },
          { t: 'Porque Tierra del Fuego es la capital.', ok: false, why: 'No lo es.' },
          { t: 'No es así: tiene menos senadores.', ok: false, why: 'Todas tienen 3.' }
        ],
        explain: 'Es el mismo diseño que usa EE.UU.: una cámara por población y otra por estados.' },
      { id: 'pol3-06', type: 'mc', q: '¿Qué hace el Consejo de la Magistratura?',
        options: [
          { t: 'Selecciona por concurso a los candidatos a jueces federales inferiores y puede acusarlos por mal desempeño.', ok: true, why: 'Busca que la designación no dependa solo del poder político.' },
          { t: 'Dicta las leyes.', ok: false, why: 'Eso lo hace el Congreso.' },
          { t: 'Elige al Presidente.', ok: false, why: 'Al Presidente lo elige el pueblo.' },
          { t: 'Cobra los impuestos.', ok: false, why: 'Eso lo hace ARCA (ex AFIP) y los organismos provinciales.' }
        ],
        explain: 'Fue creado por la reforma de 1994.' }
    ]
  },
  {
    id: 'pol-4', title: 'Elecciones: cómo se vota y cómo se reparten las bancas', level: 2, req: ['pol-3'],
    lesson: `
<p>El voto en Argentina es <b>universal, secreto y obligatorio</b> (Ley Sáenz Peña de 1912; las mujeres votan desde la ley de 1947). Es obligatorio de 18 a 70 años y <b>optativo</b> a los 16 y 17 años y desde los 70.</p>
<h3>Presidente: balotaje</h3>
<p>Gana en primera vuelta quien obtiene <b>más del 45 %</b> de los votos afirmativos válidos, o <b>al menos el 40 % con más de 10 puntos</b> de diferencia sobre el segundo. Si no, hay <b>segunda vuelta</b> entre los dos más votados.</p>
<h3>Diputados: sistema D'Hondt</h3>
<p>Las bancas se reparten de forma <b>proporcional</b>: los votos de cada lista se dividen por 1, 2, 3… y las bancas van a los cocientes más altos. Para participar del reparto, una lista necesita al menos el 3 % del padrón del distrito.</p>
<h3>Senadores</h3>
<p>En cada provincia se eligen 3: <b>2 para la lista más votada</b> y <b>1 para la segunda</b>.</p>
<h3>Otras herramientas</h3>
<ul>
<li>Las <b>PASO</b> (primarias abiertas, simultáneas y obligatorias, creadas en 2009) se suspendieron para las elecciones de 2025 (Ley 27.783). A diciembre de 2026, el Congreso discutía una reforma electoral para suspenderlas también en 2027 (el proyecto original proponía eliminarlas): verificá su estado actual.</li>
<li>Desde 2025 las elecciones nacionales usan <b>Boleta Única de Papel</b>: una sola boleta con todas las listas.</li>
<li>La Constitución prevé la <b>iniciativa popular</b> (los ciudadanos pueden presentar proyectos de ley) y la <b>consulta popular</b>.</li>
</ul>
<p>Participar no es solo votar: también es informarse, contactar a representantes, sumarse a organizaciones o partidos y fiscalizar elecciones.</p>`,
    exercises: [
      { id: 'pol4-01', type: 'steps', q: 'Un distrito elige <b>3 diputados</b>. Votos: lista A = 50.000; lista B = 30.000; lista C = 20.000. Usá D\'Hondt (dividí por 1, 2 y 3 y tomá los 3 cocientes más altos).',
        steps: [
          { q: 'Cociente de A dividido 2', a: 25000, unit: 'votos', explain: '50000 ÷ 2 = 25000.' },
          { q: '¿Cuántas bancas obtiene A?', a: 2, unit: 'bancas', explain: 'Los tres cocientes más altos son 50000 (A), 30000 (B) y 25000 (A).' },
          { q: '¿Cuántas obtiene B?', a: 1, unit: 'bancas', explain: 'Una, por su cociente de 30000.' },
          { q: '¿Cuántas obtiene C?', a: 0, unit: 'bancas', explain: 'Su mejor cociente (20000) quedó cuarto.' }
        ],
        explain: 'D\'Hondt es proporcional, pero favorece un poco a las listas grandes, sobre todo en distritos que eligen pocas bancas.' },
      { id: 'pol4-02', type: 'classify', q: 'Primera vuelta presidencial: ¿hay ganador directo o balotaje?', cats: ['Gana en primera vuelta', 'Hay balotaje'],
        items: [
          { t: 'Primero 46 %, segundo 30 %', c: 0, why: 'Supera el 45 %.' },
          { t: 'Primero 41 %, segundo 30 %', c: 0, why: 'Más del 40 % y 11 puntos de diferencia.' },
          { t: 'Primero 41 %, segundo 35 %', c: 1, why: 'Solo 6 puntos de diferencia.' },
          { t: 'Primero 38 %, segundo 25 %', c: 1, why: 'No llega al 40 %.' },
          { t: 'Primero 44 %, segundo 36 %', c: 1, why: 'No llega al 45 % y la diferencia es de 8 puntos.' }
        ],
        explain: 'Más del 45 %, o 40 % con más de 10 puntos de ventaja (arts. 97 y 98 de la Constitución).' },
      { id: 'pol4-03', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'A los 16 años se puede votar en elecciones nacionales, de forma optativa.', ok: true, why: 'Desde la ley de 2012.' },
          { t: 'En cada provincia, la lista más votada se queda con los 3 senadores.', ok: false, why: 'Se lleva 2; el tercero va a la segunda lista.' },
          { t: 'El voto en Argentina es secreto.', ok: true, why: 'Desde la Ley Sáenz Peña.' },
          { t: 'Los ciudadanos pueden presentar proyectos de ley por iniciativa popular.', ok: true, why: 'Art. 39 de la Constitución.' }
        ],
        explain: 'Conocer las reglas evita creer rumores sobre "cómo se gana" una elección.' },
      { id: 'pol4-04', type: 'mc', q: '¿Qué diferencia hay entre un sistema <b>proporcional</b> y uno <b>mayoritario</b>?',
        options: [
          { t: 'En el proporcional, las bancas se reparten según el porcentaje de votos; en el mayoritario, el que gana se lleva todo o casi todo.', ok: true, why: 'Diputados es proporcional; el Senado combina mayoría y minoría.' },
          { t: 'En el proporcional siempre gana el oficialismo.', ok: false, why: 'No tiene que ver.' },
          { t: 'No hay diferencia.', ok: false, why: 'Producen congresos muy distintos.' },
          { t: 'El mayoritario no tiene elecciones.', ok: false, why: 'Sí las tiene.' }
        ],
        explain: 'Los proporcionales reflejan mejor la diversidad; los mayoritarios suelen dar gobiernos con mayorías más claras.' },
      { id: 'pol4-05', type: 'mc', q: '¿Qué es la <b>Boleta Única de Papel</b>?',
        options: [
          { t: 'Una sola boleta que trae todas las listas, donde el votante marca su opción.', ok: true, why: 'Reemplaza a las boletas separadas de cada partido.' },
          { t: 'Una boleta solo para el partido del gobierno.', ok: false, why: 'Incluye a todos.' },
          { t: 'El voto electrónico.', ok: false, why: 'Es en papel.' },
          { t: 'Una boleta para votar por correo.', ok: false, why: 'No es eso.' }
        ],
        explain: 'Evita problemas como el robo de boletas y abarata la impresión.' }
    ]
  },
  {
    id: 'pol-5', title: 'Relaciones internacionales y organismos', level: 2, req: ['pol-1'],
    lesson: `
<table>
<tr><th>Organismo</th><th>Qué es</th></tr>
<tr><td><b>ONU</b> (1945)</td><td>Casi todos los países del mundo. La Asamblea General (un país, un voto) y el <b>Consejo de Seguridad</b>, con 5 miembros permanentes con <b>veto</b>: EE.UU., Rusia, China, Francia y Reino Unido.</td></tr>
<tr><td><b>FMI</b></td><td>Presta a países con problemas para pagar sus compromisos externos, a cambio de condiciones de política económica. Argentina es su mayor deudor.</td></tr>
<tr><td><b>Banco Mundial</b></td><td>Financia proyectos de desarrollo (infraestructura, salud, educación).</td></tr>
<tr><td><b>OMC</b></td><td>Reglas del comercio internacional.</td></tr>
<tr><td><b>Mercosur</b> (1991)</td><td>Fundado por Argentina, Brasil, Paraguay y Uruguay: arancel externo común y libre comercio entre sus miembros.</td></tr>
<tr><td><b>OEA</b></td><td>Organización de los Estados Americanos.</td></tr>
<tr><td><b>G20</b></td><td>19 países con grandes economías (desarrolladas y emergentes), la Unión Europea y la Unión Africana. Argentina es miembro.</td></tr>
</table>
<h3>Malvinas y Antártida</h3>
<p>Argentina reclama la soberanía sobre las Islas Malvinas, Georgias del Sur y Sándwich del Sur, ocupadas por Gran Bretaña desde 1833. La <b>Resolución 2065</b> (1965) de la ONU reconoce la disputa e insta a negociar. La Constitución establece que el reclamo es irrenunciable y por medios pacíficos. En la <b>Antártida</b>, el <b>Tratado Antártico</b> (1959) congela los reclamos territoriales (Argentina reclama un sector) y reserva el continente para fines pacíficos y científicos. Todo esto forma parte de la provincia de <b>Tierra del Fuego, Antártida e Islas del Atlántico Sur</b>.</p>
<h3>Ideas para pensar la política internacional</h3>
<p>Los países actúan por <b>intereses</b> (seguridad, comercio, energía) además de valores. Los tratados internacionales obligan al Estado más allá de quién gobierne, y algunos de derechos humanos tienen en Argentina <b>jerarquía constitucional</b>.</p>`,
    exercises: [
      { id: 'pol5-01', type: 'match', q: 'Uní cada organismo con su función.',
        pairs: [
          { l: 'Consejo de Seguridad de la ONU', r: 'Decide sobre paz y seguridad; 5 miembros con veto' },
          { l: 'FMI', r: 'Presta a países con problemas de pagos externos' },
          { l: 'Mercosur', r: 'Bloque comercial sudamericano' },
          { l: 'OMC', r: 'Reglas del comercio entre países' },
          { l: 'Banco Mundial', r: 'Financia proyectos de desarrollo' }
        ],
        explain: 'Muchas noticias económicas argentinas giran alrededor de estos organismos.' },
      { id: 'pol5-02', type: 'classify', q: '¿Tiene poder de veto en el Consejo de Seguridad de la ONU?', cats: ['Sí', 'No'],
        items: [
          { t: 'China', c: 0, why: 'Miembro permanente.' },
          { t: 'Brasil', c: 1, why: 'Puede ser miembro no permanente, sin veto.' },
          { t: 'Francia', c: 0, why: 'Miembro permanente.' },
          { t: 'Alemania', c: 1, why: 'No es miembro permanente.' },
          { t: 'Rusia', c: 0, why: 'Heredó el lugar de la URSS.' },
          { t: 'Argentina', c: 1, why: 'Fue miembro no permanente varias veces.' }
        ],
        explain: 'Los cinco permanentes son los vencedores de la Segunda Guerra; muchos países piden reformar el Consejo.' },
      { id: 'pol5-03', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'El Tratado Antártico congela los reclamos territoriales y reserva la Antártida para fines pacíficos.', ok: true, why: 'Firmado en 1959, con Argentina entre los firmantes originales.' },
          { t: 'La ONU reconoce que existe una disputa de soberanía sobre Malvinas.', ok: true, why: 'Resolución 2065 de 1965.' },
          { t: 'El Mercosur lo fundaron Argentina y Chile.', ok: false, why: 'Argentina, Brasil, Paraguay y Uruguay.' },
          { t: 'Los tratados internacionales dejan de valer cuando cambia el gobierno.', ok: false, why: 'Obligan al Estado, no al gobierno.' }
        ],
        explain: 'Tierra del Fuego es la provincia que incluye formalmente Malvinas y el sector antártico reclamado.' },
      { id: 'pol5-04', type: 'mc', q: '¿Por qué un país acude al FMI?',
        options: [
          { t: 'Cuando no consigue dólares (u otras divisas) para pagar importaciones o deudas y nadie más le presta en condiciones razonables.', ok: true, why: 'Es un "prestamista de última instancia" para países.' },
          { t: 'Para pedir donaciones sin devolución.', ok: false, why: 'Son préstamos que se devuelven con interés.' },
          { t: 'Para organizar elecciones.', ok: false, why: 'No tiene relación.' },
          { t: 'Para resolver conflictos armados.', ok: false, why: 'Eso corresponde a la ONU.' }
        ],
        explain: 'A cambio, el FMI suele exigir metas fiscales y monetarias, lo que genera debates políticos.' },
      { id: 'pol5-05', type: 'order', q: 'Ordená cronológicamente.',
        lines: ['Ocupación británica de Malvinas', 'Creación de la ONU', 'Tratado Antártico', 'Resolución 2065 de la ONU sobre Malvinas', 'Guerra de Malvinas', 'Creación del Mercosur'],
        explain: '1833 · 1945 · 1959 · 1965 · 1982 · 1991.' }
    ]
  }
  ],
  exam: {
    title: 'Autoevaluación: política y Estado',
    minutes: 30,
    pick: 10,
    types: ['mc', 'tf', 'classify', 'match', 'order', 'steps'],
    note: 'Estado, ideologías, sistemas de gobierno, instituciones argentinas, elecciones y organismos internacionales.'
  }
});
UTN.moveStage('cs-5', 'politica', 1, { req: ['pol-1'] });
UTN.addExercises('cs-5', [
  { id: 'cs-5-07', type: 'classify', q: '¿Presidencialismo o parlamentarismo?', cats: ['Presidencialismo', 'Parlamentarismo'],
    items: [
      { t: 'Argentina', c: 0, why: 'El presidente se elige por voto popular.' },
      { t: 'Reino Unido', c: 1, why: 'El primer ministro surge del Parlamento.' },
      { t: 'Estados Unidos', c: 0, why: 'Modelo clásico de presidencialismo.' },
      { t: 'España', c: 1, why: 'Monarquía parlamentaria.' },
      { t: 'El gobierno puede caer por un voto de censura del parlamento', c: 1, why: 'Depende de su confianza.' }
    ],
    explain: 'En América casi todos los países son presidencialistas; en Europa predominan los parlamentarismos.' },
  { id: 'cs-5-08', type: 'mc', q: '¿Qué significa que los poderes tengan "frenos y contrapesos"?',
    options: [
      { t: 'Que cada poder puede limitar a los otros: el Congreso aprueba leyes, el Presidente puede vetarlas, los jueces pueden declararlas inconstitucionales.', ok: true, why: 'Ninguno puede actuar sin control.' },
      { t: 'Que el Presidente controla a los otros dos poderes.', ok: false, why: 'Eso sería concentración de poder.' },
      { t: 'Que los poderes no se relacionan entre sí.', ok: false, why: 'Se controlan mutuamente.' },
      { t: 'Que se frena la economía.', ok: false, why: 'No tiene relación.' }
    ],
    explain: 'La división de poderes funciona si cada uno tiene herramientas reales para controlar a los demás.' }
]);
