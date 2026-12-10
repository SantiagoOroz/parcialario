/* Historia · Prehistoria y Antigüedad: de cazadores-recolectores a imperios.
   El tema cs-hist-2 viene de la vieja materia "Historia" (conserva su id). */
UTN.addSubject({
  id: 'hist-antigua',
  name: 'Prehistoria y Antigüedad',
  short: 'Antigüedad',
  color: 'hist',
  blurb: 'De cazadores-recolectores a imperios: agricultura, ciudades, escritura, Grecia, Roma y las grandes civilizaciones y religiones de Asia.',
  stages: [
  {
    id: 'ha-1', title: 'Cazadores-recolectores y Revolución neolítica', level: 1, req: [],
    lesson: `
<p>Durante más del 95 % de la historia de nuestra especie, los humanos fueron <b>cazadores-recolectores</b>: grupos pequeños y nómadas que vivían de lo que cazaban, pescaban y juntaban (<b>Paleolítico</b>, "piedra antigua", por sus herramientas de piedra tallada). Ya tenían arte: la <b>Cueva de las Manos</b> (Santa Cruz) tiene pinturas de hace unos 9.000 años.</p>
<h3>La Revolución neolítica</h3>
<p>Hace unos <b>12.000 años</b> (~10.000 a.C.), en el <b>Creciente Fértil</b> (Medio Oriente), algunos grupos empezaron a <b>domesticar</b> plantas (trigo, cebada) y animales (cabras, ovejas). Pasó de forma <b>independiente</b> en varios lugares: China (arroz, mijo), Mesoamérica (maíz, poroto, zapallo), los Andes (papa, quinoa, llama), Nueva Guinea y África.</p>
<p>Consecuencias en cadena: <b>sedentarismo</b> (aldeas) → <b>excedente</b> (se produce más de lo que se consume y se puede almacenar) → algunas personas dejan de producir comida y se <b>especializan</b> (artesanos, sacerdotes, guerreros) → aparecen la <b>desigualdad</b>, las jerarquías y, más tarde, el Estado.</p>
<p>No todo fue mejora: los primeros agricultores trabajaban más, comían menos variado, eran más bajos y se enfermaban más que los cazadores-recolectores (la convivencia con animales trajo enfermedades nuevas). Pero la agricultura alimentaba a muchas más personas por hectárea, y por eso se impuso.</p>
<p>Después vinieron los <b>metales</b>: cobre, <b>bronce</b> (cobre + estaño, ~3300 a.C.) y <b>hierro</b> (~1200 a.C.).</p>`,
    exercises: [
      { id: 'ha1-01', type: 'classify', q: '¿Paleolítico o Neolítico?', cats: ['Paleolítico', 'Neolítico'],
        items: [
          { t: 'Grupos nómadas que siguen a los animales', c: 0, why: 'Cazadores-recolectores.' },
          { t: 'Aldeas permanentes con graneros', c: 1, why: 'Sedentarismo y excedente.' },
          { t: 'Domesticación de cabras y ovejas', c: 1, why: 'Ganadería.' },
          { t: 'Herramientas de piedra tallada y caza', c: 0, why: 'Base de la subsistencia paleolítica.' },
          { t: 'Cerámica para almacenar granos', c: 1, why: 'Se necesita guardar el excedente.' }
        ],
        explain: 'El cambio clave no fue una herramienta sino una forma de vida: producir el alimento en vez de buscarlo.' },
      { id: 'ha1-02', type: 'order', q: 'Ordená la cadena de consecuencias de la agricultura.',
        lines: ['Domesticación de plantas y animales', 'Sedentarismo en aldeas', 'Producción de excedente', 'Especialización del trabajo', 'Jerarquías sociales y primeros Estados'],
        explain: 'Sin excedente no puede haber gente que no produzca comida, y sin especialistas no hay sacerdotes, guerreros ni burócratas.' },
      { id: 'ha1-03', type: 'match', q: 'Uní cada región con un cultivo domesticado allí.',
        pairs: [
          { l: 'Creciente Fértil', r: 'Trigo y cebada' },
          { l: 'China', r: 'Arroz' },
          { l: 'Mesoamérica', r: 'Maíz' },
          { l: 'Andes', r: 'Papa' }
        ],
        explain: 'La agricultura se inventó varias veces, de forma independiente, en distintos continentes.' },
      { id: 'ha1-04', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'La agricultura se inventó una sola vez y desde allí se difundió a todo el mundo.', ok: false, why: 'Surgió de forma independiente en al menos media docena de regiones.' },
          { t: 'Los primeros agricultores solían tener peor salud que los cazadores-recolectores.', ok: true, why: 'Dieta menos variada, más trabajo y enfermedades de los animales.' },
          { t: 'El excedente permitió que algunas personas se dedicaran a tareas distintas de producir alimento.', ok: true, why: 'Es la base de la especialización.' },
          { t: 'El bronce es una aleación de cobre y estaño.', ok: true, why: 'Es más duro que el cobre solo.' }
        ],
        explain: 'La Revolución neolítica trajo más población y más organización, con costos para la salud y la igualdad.' },
      { id: 'ha1-05', type: 'mc', q: 'Si los primeros agricultores vivían peor, ¿por qué la agricultura terminó imponiéndose?',
        options: [
          { t: 'Porque alimentaba a muchas más personas por hectárea: las sociedades agrícolas crecieron y superaron en número a los cazadores-recolectores.', ok: true, why: 'Una ventaja colectiva, aunque no individual.' },
          { t: 'Porque era menos trabajo.', ok: false, why: 'En general era más trabajo.' },
          { t: 'Porque los cazadores-recolectores se extinguieron por el clima.', ok: false, why: 'Siguieron existiendo; aún hoy hay algunos grupos.' },
          { t: 'Porque un rey la impuso en todo el mundo.', ok: false, why: 'No había Estados todavía.' }
        ],
        explain: 'En la historia, lo que se impone no siempre es lo que hace vivir mejor a cada persona.' },
      { id: 'ha1-06', type: 'order', q: 'Ordená cronológicamente.',
        lines: ['Primeras aldeas agrícolas del Creciente Fértil', 'Pinturas más antiguas de la Cueva de las Manos (Santa Cruz)', 'Primeros objetos de bronce', 'Uso extendido del hierro'],
        explain: '~9000 a.C. · ~7300 a.C. · ~3300 a.C. · ~1200 a.C. Mientras en Medio Oriente ya había aldeas agrícolas, en Patagonia vivían cazadores-recolectores que pintaban cuevas: las dos formas de vida convivieron durante milenios.' }
    ]
  },
  {
    id: 'ha-2', title: 'Primeras civilizaciones: Mesopotamia, Egipto, India y China', level: 1, req: ['ha-1'],
    lesson: `
<p>Desde ~3500 a.C. aparecen las primeras <b>civilizaciones</b>: ciudades, gobierno central, impuestos, ejército, religión organizada, obras públicas y <b>escritura</b>. Todas surgen junto a <b>grandes ríos</b>: agua para regar, suelo fértil por las crecidas y vía de transporte. Organizar el riego exigía coordinación, y eso favoreció a los Estados.</p>
<table>
<tr><th>Civilización</th><th>Río</th><th>Para recordar</th></tr>
<tr><td>Mesopotamia (Sumer, Babilonia)</td><td>Tigris y Éufrates</td><td>Primera escritura (<b>cuneiforme</b>, ~3200 a.C.), nacida para llevar cuentas de granos y deudas. <b>Código de Hammurabi</b> (~1754 a.C.): leyes escritas y públicas, con penas distintas según la clase social.</td></tr>
<tr><td>Egipto</td><td>Nilo</td><td>Faraón considerado divino. Pirámides de Guiza (~2560 a.C.), construidas por trabajadores organizados y alimentados por el Estado (no por esclavos, como dice el mito). Jeroglíficos.</td></tr>
<tr><td>Valle del Indo</td><td>Indo</td><td>Ciudades planificadas con desagües (Harappa, Mohenjo-Daro). Su escritura todavía no se descifró.</td></tr>
<tr><td>China</td><td>Amarillo (Huang He)</td><td>Dinastías y el "Mandato del Cielo". <b>Qin</b> unifica China en 221 a.C. (escritura, medidas y moneda comunes). Los <b>Han</b> abren la Ruta de la Seda; papel (~siglo I–II).</td></tr>
</table>
<p>La escritura se inventó de forma independiente varias veces (Mesopotamia, China, Mesoamérica). El <b>alfabeto</b> fenicio (~1050 a.C.) pasó a los griegos y de ellos al latín: las letras que estás leyendo vienen de ahí.</p>`,
    exercises: [
      { id: 'ha2-01', type: 'mc', q: '¿Por qué las primeras civilizaciones surgieron junto a grandes ríos?',
        options: [
          { t: 'Por el agua para regar, el suelo fértil de las crecidas y el transporte; y porque organizar el riego requería coordinación.', ok: true, why: 'Producían mucho excedente y necesitaban organización.' },
          { t: 'Porque los ríos protegían de los dinosaurios.', ok: false, why: 'Los dinosaurios se extinguieron 66 millones de años antes.' },
          { t: 'Porque en las montañas no se podía hablar.', ok: false, why: 'No tiene sentido.' },
          { t: 'Por casualidad.', ok: false, why: 'El patrón se repite en cuatro regiones distintas.' }
        ],
        explain: 'Agua + suelo fértil + necesidad de organizar = excedente y Estado.' },
      { id: 'ha2-02', type: 'mc', q: '¿Para qué se usó primero la escritura en Mesopotamia?',
        options: [
          { t: 'Para administrar: registrar granos, ganado, impuestos y deudas.', ok: true, why: 'Los textos más antiguos son, básicamente, planillas contables.' },
          { t: 'Para escribir poesía de amor.', ok: false, why: 'La literatura vino después.' },
          { t: 'Para enviar mensajes entre continentes.', ok: false, why: 'No tiene relación.' },
          { t: 'Para escribir la Biblia.', ok: false, why: 'Es miles de años posterior.' }
        ],
        explain: 'La escritura nació como tecnología administrativa: la contabilidad es casi tan antigua como la civilización.' },
      { id: 'ha2-03', type: 'match', q: 'Uní cada civilización con su río.',
        pairs: [
          { l: 'Mesopotamia', r: 'Tigris y Éufrates' },
          { l: 'Egipto', r: 'Nilo' },
          { l: 'Civilización del Indo', r: 'Indo' },
          { l: 'China antigua', r: 'Río Amarillo' }
        ],
        explain: '"Mesopotamia" significa "entre ríos" en griego.' },
      { id: 'ha2-04', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'Las pirámides de Egipto las construyeron esclavos.', ok: false, why: 'La evidencia (pueblos de obreros, registros de raciones) muestra trabajadores organizados y alimentados.' },
          { t: 'El Código de Hammurabi aplicaba las mismas penas a todos.', ok: false, why: 'Las penas dependían de la clase social de víctima y culpable.' },
          { t: 'Nuestro alfabeto deriva del fenicio, a través del griego y el latín.', ok: true, why: 'Por eso "alfabeto" viene de alfa y beta.' },
          { t: 'La escritura se inventó de forma independiente en más de un lugar.', ok: true, why: 'Al menos en Mesopotamia, China y Mesoamérica.' }
        ],
        explain: 'Muchas cosas "que todos saben" de la Antigüedad son mitos; las fuentes arqueológicas cuentan otra cosa.' },
      { id: 'ha2-05', type: 'order', q: 'Ordená cronológicamente.',
        lines: ['Escritura cuneiforme en Sumer', 'Gran Pirámide de Guiza', 'Código de Hammurabi', 'Alfabeto fenicio', 'Unificación de China por Qin'],
        explain: '~3200 a.C. · ~2560 a.C. · ~1754 a.C. · ~1050 a.C. · 221 a.C.' },
      { id: 'ha2-06', type: 'classify', q: '¿Es un rasgo típico de un Estado antiguo o algo que ya tenían los cazadores-recolectores?', cats: ['Rasgo de Estado', 'Ya existía antes'],
        items: [
          { t: 'Cobro de impuestos o tributos', c: 0, why: 'Requiere una autoridad central.' },
          { t: 'Uso del fuego', c: 1, why: 'Los humanos lo usaban desde cientos de miles de años antes.' },
          { t: 'Funcionarios que llevan registros escritos', c: 0, why: 'Burocracia.' },
          { t: 'Lenguaje hablado', c: 1, why: 'Es muy anterior.' },
          { t: 'Obras públicas como canales de riego', c: 0, why: 'Requieren organizar mucha mano de obra.' }
        ],
        explain: 'El Estado se reconoce por concentrar poder, recursos y registros.' }
    ]
  },
  {
    id: 'cs-hist-2',
    title: 'Antigüedad clásica: polis griega y derecho romano',
    level: 1,
    lesson: `
<p><i>Conexión presente:</i> Las palabras <b>política</b>, <b>democracia</b>, <b>república</b> y <b>senado</b> que usamos a diario nacieron en el Mediterráneo clásico.</p>
<table>
<tr><th>Civilización</th><th>Instituciones clave</th><th>Aporte permanente</th></tr>
<tr><td><b>Grecia (Atenas)</b></td><td>Polis (ciudad-estado), asamblea popular (Ekklesía), sorteo y debate público.</td><td>La idea de que el poder público es un asunto de los ciudadanos libres, no de monarquías sagradas.</td></tr>
<tr><td><b>Roma (República e Imperio)</b></td><td>Senado, magistraturas colegiadas, tribunos de la plebe y, sobre todo, el <b>Derecho Romano</b>.</td><td>Instituciones civiles, codificación legal, noción de contratos, propiedad y garantías procesales.</td></tr>
</table>
<p><b>Clave histórica:</b> La democracia ateniense era directa pero excluía a mujeres, esclavos y extranjeros. La república romana combinaba elementos monárquicos (cónsules), aristocráticos (senado) y populares (asambleas).</p>`,
    exercises: [
      { id: 'cs-hist-2-01', type: 'mc', q: '¿Cuál fue el legado institucional más duradero de <b>Roma</b> en el mundo moderno occidental?',
        options: [
          { t: 'El Derecho Romano: la codificación de leyes, contratos y relaciones civiles.', ok: true, why: 'Es la raíz directa del Código Civil en América Latina y Europa continental.' },
          { t: 'La invención de la rueda y la agricultura.', ok: false, why: 'Son inventos milenios anteriores surgidos en Mesopotamia.' },
          { t: 'La democracia directa por sorteo de cargos.', ok: false, why: 'Eso fue característico de Atenas, no de Roma.' },
          { t: 'La abolición total de la esclavitud en el siglo I.', ok: false, why: 'Roma era una sociedad esclavista.' }
        ],
        hints: ['Pensá en los códigos de leyes y el vocabulario jurídico actual.'],
        explain: 'El Derecho Romano proporcionó el vocabulario, las categorías y la lógica de nuestros códigos civiles contemporáneos.'
      },
      { id: 'cs-hist-2-02', type: 'tf', q: 'Marcá V o F sobre la Antigüedad clásica.',
        statements: [
          { t: 'En la Atenas del siglo V a.C., la ciudadanía se extendía a todos los habitantes adultos sin excepción.', ok: false, why: 'Estaban excluidos las mujeres, los esclavos y los metecos (extranjeros).' },
          { t: 'La República Romana tenía magistraturas temporales y colegiadas para evitar la tiranía de una sola persona.', ok: true, why: 'Los cónsules eran dos y duraban un año.' },
          { t: 'La polis griega no era un país unificado, sino una red de ciudades-estado independientes con lengua y dioses compartidos.', ok: true, why: 'Esparta, Atenas, Corinto eran polis soberanas.' }
        ],
        hints: ['La ciudadanía antigua era restrictiva.'],
        explain: 'La polis era una ciudad soberana. La república romana dividía magistraturas en parejas anuales para limitar el poder.'
      }
    ]
  },
  {
    id: 'ha-4', title: 'Imperios, religiones y la caída de Roma', level: 2, req: ['cs-hist-2'],
    lesson: `
<h3>Grandes imperios</h3>
<ul>
<li><b>Persia</b> (desde ~550 a.C., Ciro el Grande): el imperio más grande de su tiempo, con caminos, correo y una política de tolerancia hacia las religiones de los pueblos conquistados.</li>
<li><b>Alejandro Magno</b> (336–323 a.C.) conquistó Persia y llegó hasta la India. Su imperio se dividió al morir, pero dejó el <b>helenismo</b>: la mezcla de cultura griega y oriental, con centro en Alejandría y su biblioteca.</li>
<li><b>Roma</b> pasó de república a imperio con <b>Augusto</b> (27 a.C.) y llegó a su máxima extensión hacia el 117.</li>
</ul>
<h3>La "era axial" (~800–200 a.C.)</h3>
<p>En pocos siglos y en lugares distintos surgieron ideas que todavía organizan la vida de miles de millones de personas: <b>Buda</b> en la India, <b>Confucio</b> en China, los profetas del <b>judaísmo</b> (el monoteísmo) y los filósofos griegos. El <b>cristianismo</b> nació en el siglo I dentro del judaísmo, fue perseguido, legalizado por Constantino (313) y declarado religión oficial del Imperio por Teodosio (380).</p>
<h3>¿Por qué cayó Roma?</h3>
<p>Es un caso clásico de <b>multicausalidad</b>: guerras civiles por el trono, crisis económica e <b>inflación</b> (los emperadores reducían la plata de las monedas para pagar al ejército), impuestos que asfixiaban a los campesinos, dependencia de tropas mercenarias, división del Imperio en dos (395) y presión de pueblos germánicos empujados por los hunos. En <b>476</b> fue depuesto el último emperador de Occidente. El Imperio de <b>Oriente</b> (Bizancio) siguió mil años más, hasta 1453.</p>`,
    exercises: [
      { id: 'ha4-01', type: 'mc', q: '¿Qué fue el <b>helenismo</b>?',
        options: [
          { t: 'La mezcla de cultura griega y oriental que se difundió tras las conquistas de Alejandro Magno.', ok: true, why: 'Su gran centro fue Alejandría, en Egipto.' },
          { t: 'Una religión fundada por Helena de Troya.', ok: false, why: 'No es una religión.' },
          { t: 'El nombre de la democracia ateniense.', ok: false, why: 'Es posterior a la Atenas clásica.' },
          { t: 'Una guerra entre Grecia y Roma.', ok: false, why: 'Es un período cultural.' }
        ],
        explain: '"Héleno" es como los griegos se llamaban a sí mismos.' },
      { id: 'ha4-02', type: 'order', q: 'Ordená cronológicamente.',
        lines: ['Ciro funda el Imperio persa', 'Alejandro conquista Persia', 'Augusto, primer emperador romano', 'Constantino legaliza el cristianismo', 'El cristianismo, religión oficial del Imperio', 'División del Imperio en Oriente y Occidente', 'Cae el Imperio de Occidente'],
        explain: '~550 a.C. · ~330 a.C. · 27 a.C. · 313 · 380 · 395 · 476.' },
      { id: 'ha4-03', type: 'classify', q: 'Causas de la caída de Roma de Occidente: ¿internas o externas?', cats: ['Interna', 'Externa'],
        items: [
          { t: 'Monedas con cada vez menos plata e inflación', c: 0, why: 'Decisión de los propios emperadores.' },
          { t: 'Presión de pueblos germánicos en las fronteras', c: 1, why: 'Venía de afuera.' },
          { t: 'Guerras civiles entre aspirantes al trono', c: 0, why: 'Inestabilidad política interna.' },
          { t: 'El avance de los hunos desde Asia', c: 1, why: 'Empujó a los germanos hacia el Imperio.' },
          { t: 'Impuestos que arruinaban a los campesinos', c: 0, why: 'Debilitaban la base económica.' }
        ],
        explain: 'Las causas externas golpearon a un Imperio ya debilitado por dentro.' },
      { id: 'ha4-04', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'En 476 cayó todo el Imperio romano.', ok: false, why: 'Solo el de Occidente; el de Oriente duró hasta 1453.' },
          { t: 'Buda y Confucio vivieron en siglos parecidos.', ok: true, why: 'Ambos alrededor de los siglos VI–V a.C.' },
          { t: 'El cristianismo fue religión oficial de Roma desde la fundación del Imperio.', ok: false, why: 'Fue perseguido y recién en 380 se volvió oficial.' },
          { t: 'Alejandro Magno llegó hasta la India.', ok: true, why: 'Cruzó el Indo y llegó al Punjab, donde su ejército se negó a seguir.' }
        ],
        explain: 'Las fechas exactas importan menos que el orden y las relaciones entre los hechos.' },
      { id: 'ha4-05', type: 'match', q: 'Uní cada tradición con su idea central.',
        pairs: [
          { l: 'Budismo', r: 'Superar el sufrimiento liberándose del deseo' },
          { l: 'Confucianismo', r: 'Orden social basado en deberes y respeto' },
          { l: 'Judaísmo', r: 'Un único Dios y una ley revelada' },
          { l: 'Filosofía griega', r: 'Explicar el mundo con la razón y el debate' }
        ],
        explain: 'Estas ideas de la "era axial" siguen moldeando la ética y la política de hoy.' },
      { id: 'ha4-06', type: 'mc', q: 'En el siglo III, los emperadores pagaban al ejército con monedas con cada vez menos plata. ¿Qué pasó?',
        options: [
          { t: 'Los precios subieron: la gente desconfiaba de una moneda que valía menos (inflación).', ok: true, why: 'El mismo mecanismo que cuando un Estado emite dinero sin respaldo.' },
          { t: 'La economía creció sin problemas.', ok: false, why: 'Hubo una crisis grave.' },
          { t: 'Los precios bajaron.', ok: false, why: 'Al revés.' },
          { t: 'Nada, nadie lo notó.', ok: false, why: 'Lo notaron muy rápido.' }
        ],
        explain: 'Envilecer la moneda es una forma antigua de "emitir": más monedas con el mismo metal → cada una vale menos.' }
    ]
  }
  ],
  exam: {
    title: 'Autoevaluación: Prehistoria y Antigüedad',
    minutes: 30,
    pick: 10,
    types: ['mc', 'tf', 'classify', 'match', 'order'],
    note: 'Neolítico, primeras civilizaciones, Grecia y Roma, imperios y religiones.'
  }
});
UTN.addExercises('cs-hist-2', [
  { id: 'cs-hist-2-03', type: 'classify', q: '¿Atenas (Grecia clásica) o Roma?', cats: ['Atenas', 'Roma'],
    items: [
      { t: 'Democracia directa en asamblea', c: 0, why: 'Los ciudadanos votaban en persona.' },
      { t: 'Senado y dos cónsules', c: 1, why: 'Instituciones de la República romana.' },
      { t: 'Derecho escrito que llega a nuestros códigos civiles', c: 1, why: 'El Derecho romano.' },
      { t: 'Filosofía de Sócrates, Platón y Aristóteles', c: 0, why: 'Atenas, siglos V–IV a.C.' },
      { t: 'Caminos y acueductos en todo el Mediterráneo', c: 1, why: 'La ingeniería romana.' },
      { t: 'Teatro: tragedia y comedia', c: 0, why: 'Nacieron en las fiestas atenienses.' }
    ],
    explain: 'Grecia aportó sobre todo ideas (filosofía, democracia, teatro); Roma, organización (derecho, administración, ingeniería).' },
  { id: 'cs-hist-2-04', type: 'mc', q: '¿Por qué la democracia ateniense no era una democracia como la de hoy?',
    options: [
      { t: 'Porque excluía a mujeres, esclavos y extranjeros: votaba una minoría de la población.', ok: true, why: 'Los ciudadanos con derechos eran una fracción pequeña de los habitantes.' },
      { t: 'Porque no se votaba nunca.', ok: false, why: 'Se votaba muchísimo, en asamblea.' },
      { t: 'Porque tenía un rey.', ok: false, why: 'No tenía rey.' },
      { t: 'Porque se votaba por internet.', ok: false, why: 'Es un anacronismo.' }
    ],
    explain: 'Atenas inventó la idea, pero la ciudadanía amplia es una conquista mucho más reciente.' },
  { id: 'cs-hist-2-05', type: 'order', q: 'Ordená la historia de Roma.',
    lines: ['Fundación de Roma (según la tradición)', 'Comienza la República', 'Guerras Púnicas contra Cartago', 'Asesinato de Julio César', 'Augusto, primer emperador'],
    explain: '753 a.C. · 509 a.C. · 264–146 a.C. · 44 a.C. · 27 a.C.' },
  { id: 'cs-hist-2-06', type: 'tf', q: 'Marcá V o F.',
    statements: [
      { t: 'El castellano deriva del latín.', ok: true, why: 'Es una lengua romance, como el italiano, el francés o el portugués.' },
      { t: 'Roma era una sociedad esclavista.', ok: true, why: 'La esclavitud era central en su economía.' },
      { t: 'Los Juegos Olímpicos los inventaron los romanos.', ok: false, why: 'Los griegos, en Olimpia, desde el 776 a.C.' },
      { t: 'Los filósofos griegos buscaban explicaciones racionales en vez de mitos.', ok: true, why: 'Ese paso es el origen de la filosofía y la ciencia.' }
    ],
    explain: 'Hablamos una lengua romana y pensamos con categorías griegas.' },
  { id: 'cs-hist-2-07', type: 'match', q: 'Uní cada griego con su aporte.',
    pairs: [
      { l: 'Sócrates', r: 'Método de hacer preguntas; no escribió nada' },
      { l: 'Platón', r: 'Fundó la Academia; teoría de las ideas' },
      { l: 'Aristóteles', r: 'Lógica y clasificación de la naturaleza' },
      { l: 'Heródoto', r: 'Llamado "padre de la historia"' },
      { l: 'Tucídides', r: 'Historia de una guerra con crítica de testimonios' }
    ],
    explain: 'Heródoto y Tucídides son el origen de la historia como disciplina: investigar y contrastar, no solo contar.' }
], { lesson: `
<h3>Para ubicarte en el tiempo</h3>
<p>Roma: fundación según la tradición (753 a.C.) → República (509 a.C.) → vence a Cartago en las Guerras Púnicas (264–146 a.C.) y domina el Mediterráneo → guerras civiles y asesinato de Julio César (44 a.C.) → Imperio con Augusto (27 a.C.).</p>
<p>Grecia: además de la democracia, dejó la <b>filosofía</b> (Sócrates, Platón, Aristóteles), el <b>teatro</b> y la <b>historia</b> como investigación (Heródoto, Tucídides). El castellano viene del latín, y buena parte del vocabulario científico, del griego.</p>` });
