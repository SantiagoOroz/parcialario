/* Astronomía · Tema puntual
   Para entender el cielo y para poder explicar temas de espacio.
   Datos de misiones verificados en la web el 2-dic-2026 (fuentes: nasa.gov, science.nasa.gov, argentina.gob.ar/conae, chequeado.com).
   Lo que no se pudo verificar está marcado con "(a verificar)". */
(function () {
  const CTX = 'Tema puntual de astronomía general. Evaluá precisión científica (sin errores conceptuales), claridad para alguien que no sabe del tema y uso de ejemplos o datos concretos';
  const E = (id, q, rubric, model, hints) => ({ id: 'astro-7-' + id, type: 'essay', real: false, ctx: CTX, q, rubric, model, hints: hints || [] });

  UTN.addSubject({
    id: 'astronomia',
    name: 'Astronomía · Tema puntual',
    short: 'Astronomía',
    color: 'mis',
    blurb: 'Entender el cielo (fases, eclipses, estaciones, coordenadas), las estrellas, las galaxias y el universo, y saber explicar misiones y datos espaciales.',
    stages: [

      /* ───────────────────────── 1 ───────────────────────── */
      {
        id: 'astro-1',
        title: 'El cielo a simple vista y las coordenadas celestes',
        level: 1,
        req: [],
        lesson: `<p>Antes de los telescopios, la astronomía fue <b>mirar con atención</b>. Todo lo que ves en el cielo parece pegado a una <b>esfera celeste</b> que gira alrededor tuyo: en realidad es la <b>Tierra la que rota</b> de oeste a este, por eso las estrellas salen por el este y se ponen por el oeste.</p>
<h4>Coordenadas locales (horizontales)</h4>
<ul>
<li><b>Altura</b>: ángulo sobre el horizonte (0° horizonte, 90° cenit).</li>
<li><b>Acimut</b>: dirección sobre el horizonte, medida desde el norte hacia el este (N=0°, E=90°, S=180°, O=270°).</li>
<li>Cambian con el lugar y la hora: sirven para "dónde lo veo ahora".</li>
</ul>
<h4>Coordenadas ecuatoriales (las del catálogo)</h4>
<ul>
<li><b>Declinación (δ)</b>: como la latitud, pero en el cielo. +90° polo norte celeste, −90° polo sur celeste.</li>
<li><b>Ascensión recta (α)</b>: como la longitud, medida en <b>horas</b> (0 h a 24 h) hacia el este desde el punto vernal (donde está el Sol en el equinoccio de marzo).</li>
<li>Casi no cambian con el tiempo (salvo la lenta <b>precesión</b>, un ciclo de ~26.000 años): por eso se usan en catálogos.</li>
</ul>
<h4>Reglas que conviene saber</h4>
<ul>
<li>La <b>altura del polo celeste</b> visible es igual a tu <b>latitud</b>. En Buenos Aires (34,6° S) el polo sur celeste está a 34,6° de altura, hacia el sur.</li>
<li><b>Altura de culminación</b> (cuando el astro cruza el meridiano): <code>h = 90° − |φ − δ|</code>, con φ latitud y δ declinación con signo (sur negativo).</li>
<li>Una estrella es <b>circumpolar</b> (nunca se pone) si está a menos de φ grados del polo visible. Desde Buenos Aires, la Cruz del Sur (δ ≈ −60°) es circumpolar.</li>
<li>El <b>día sideral</b> (vuelta respecto de las estrellas) dura <b>23 h 56 min</b>; el día solar, 24 h. Por eso cada noche las estrellas salen ~4 minutos antes y el cielo cambia con las estaciones.</li>
<li>La <b>eclíptica</b> es el camino anual aparente del Sol; está inclinada <b>23,44°</b> respecto del ecuador celeste. Los planetas y la Luna andan siempre cerca de ella (por eso las constelaciones del zodíaco).</li>
<li>Hay <b>88 constelaciones</b> oficiales (UAI): son <b>regiones</b> del cielo, no solo dibujos. Un <b>asterismo</b> es un dibujo que no es constelación oficial (ej. Las Tres Marías, en Orión).</li>
</ul>
<div class="tip">Para orientarte en el hemisferio sur: prolongá el eje largo de la Cruz del Sur unas 4,5 veces y llegás cerca del polo sur celeste; bajá en vertical al horizonte y ahí está el sur.</div>`,
        exercises: [
          { id: 'astro-1-01', type: 'mc', q: '¿Por qué las estrellas parecen moverse de este a oeste durante la noche?',
            options: [
              { t: 'Porque la Tierra rota de oeste a este sobre su eje.', ok: true, why: 'El movimiento diurno es aparente: es el reflejo de la rotación terrestre.' },
              { t: 'Porque las estrellas giran alrededor de la Tierra una vez por día.', ok: false, why: 'Es el modelo geocéntrico antiguo; las estrellas están a distancias enormes y su movimiento propio es mínimo.' },
              { t: 'Porque la Tierra gira alrededor del Sol.', ok: false, why: 'La traslación produce el cambio del cielo a lo largo del año, no el movimiento de cada noche.' },
              { t: 'Porque la Vía Láctea rota.', ok: false, why: 'La galaxia rota, pero una vuelta tarda ~230 millones de años: no se nota en una noche.' }
            ],
            hints: ['Pensá en qué se mueve de verdad: vos o las estrellas.'],
            explain: '<p>El <b>movimiento diurno</b> del cielo es aparente: la Tierra rota hacia el este, entonces todo lo que está "afuera" parece moverse hacia el oeste.</p>' },

          { id: 'astro-1-02', type: 'match', q: 'Uní cada coordenada con lo que mide.',
            pairs: [
              { l: 'Altura', r: 'Ángulo sobre el horizonte' },
              { l: 'Acimut', r: 'Dirección sobre el horizonte desde el norte hacia el este' },
              { l: 'Declinación', r: 'Ángulo al norte o sur del ecuador celeste' },
              { l: 'Ascensión recta', r: 'Ángulo (en horas) hacia el este desde el punto vernal' },
              { l: 'Cenit', r: 'Punto justo sobre tu cabeza' }
            ],
            explain: '<p>Altura y acimut son <b>locales</b> (dependen de dónde y cuándo mirás). Declinación y ascensión recta son <b>ecuatoriales</b> y sirven para catálogos.</p>' },

          { id: 'astro-1-03', type: 'tf', q: 'Marcá V o F.',
            statements: [
              { t: 'La altura del polo celeste visible es igual a la latitud del observador.', ok: true, why: 'Es una regla geométrica: en el ecuador el polo está en el horizonte (0°) y en el polo, en el cenit (90°).' },
              { t: 'Desde el hemisferio sur se ve la estrella Polar todas las noches.', ok: false, why: 'La Polar está cerca del polo norte celeste, que desde el hemisferio sur queda bajo el horizonte.' },
              { t: 'La ascensión recta se mide en horas, minutos y segundos.', ok: true, why: '24 h = 360°, o sea 1 h = 15°.' },
              { t: 'Las coordenadas altura y acimut de una estrella son fijas y se usan en catálogos.', ok: false, why: 'Cambian todo el tiempo con la rotación terrestre y según el lugar; los catálogos usan α y δ.' },
              { t: 'Las constelaciones oficiales son 88 y cubren todo el cielo.', ok: true, why: 'La Unión Astronómica Internacional fijó sus límites en 1928–1930.' },
              { t: 'Las estrellas de una constelación están todas a la misma distancia.', ok: false, why: 'Es una perspectiva: pueden estar a distancias muy distintas.' }
            ],
            explain: '<p>Ojo con el polo: cada hemisferio ve "su" polo celeste. El sur no tiene una estrella polar brillante; se usa la Cruz del Sur.</p>' },

          { id: 'astro-1-04', type: 'steps',
            q: 'Calculá la <b>altura de culminación</b> de una estrella con <code>h = 90° − |φ − δ|</code> (φ latitud, δ declinación, sur negativo).',
            gen: (R) => {
              const lugares = [['Buenos Aires', -34.6], ['Córdoba', -31.4], ['Río Grande', -53.8], ['Salta', -24.8], ['Mendoza', -32.9]];
              const estrellas = [['Sirio', -16.7], ['Canopus', -52.7], ['Acrux (Cruz del Sur)', -63.1], ['Betelgeuse', 7.4], ['Antares', -26.4], ['Rigel', -8.2]];
              const L = R.pick(lugares), S = R.pick(estrellas);
              const h = +(90 - Math.abs(L[1] - S[1])).toFixed(1);
              return {
                q: `Estás en <b>${L[0]}</b> (φ = ${L[1]}°). ¿A qué altura máxima sobre el horizonte llega <b>${S[0]}</b> (δ = ${S[1]}°)?`,
                steps: [
                  { q: '¿Cuánto vale |φ − δ| (en grados)?', a: +Math.abs(L[1] - S[1]).toFixed(1), tol: 0.15, unit: '°', hint: 'Restá con signo y después tomá valor absoluto.', explain: `|${L[1]} − (${S[1]})| = ${Math.abs(L[1] - S[1]).toFixed(1)}°.` },
                  { q: 'Altura de culminación h', a: h, tol: 0.15, unit: '°', explain: `h = 90° − ${Math.abs(L[1] - S[1]).toFixed(1)}° = ${h}°. ${h < 0 ? 'Es negativa: desde ahí esa estrella <b>nunca sale</b>.' : ''}` },
                  { q: '¿Hacia qué punto cardinal culmina?', choices: ['Hacia el norte', 'Hacia el sur', 'Justo en el cenit'], a: S[1] > L[1] ? 0 : (S[1] < L[1] ? 1 : 2), explain: 'Si la declinación es mayor (más al norte) que tu latitud, la estrella culmina hacia el norte; si es menor, hacia el sur.' }
                ]
              };
            },
            explain: '<p>La fórmula sale de que el ecuador celeste culmina a <code>90° − |φ|</code> y cada grado de declinación lo corre un grado.</p>' },

          { id: 'astro-1-05', type: 'mc', q: 'Desde Buenos Aires (φ ≈ −34,6°), ¿cuál de estas estrellas es <b>circumpolar</b> (nunca se pone)?',
            options: [
              { t: 'Acrux, de la Cruz del Sur (δ ≈ −63°)', ok: true, why: 'Es circumpolar si δ &lt; −(90° − 34,6°) = −55,4°. −63° cumple.' },
              { t: 'Sirio (δ ≈ −17°)', ok: false, why: 'Está a 73° del polo sur celeste, más que la altura del polo (34,6°): sale y se pone.' },
              { t: 'Betelgeuse (δ ≈ +7°)', ok: false, why: 'Está al norte del ecuador celeste; sale y se pone.' },
              { t: 'Antares (δ ≈ −26°)', ok: false, why: 'Está a 64° del polo: se pone.' }
            ],
            hints: ['Las circumpolares están a menos de φ grados del polo visible.'],
            explain: '<p>Condición: distancia al polo sur celeste (90° + δ) &lt; |φ|. Para Acrux: 90 − 63 = 27° &lt; 34,6°.</p>' },

          { id: 'astro-1-06', type: 'mc', q: 'Una estrella sale hoy a las 21:00. ¿Aproximadamente a qué hora sale dentro de un mes?',
            options: [
              { t: 'A las 19:00', ok: true, why: 'Sale ~4 min antes cada día: 30 × 4 min = 2 h antes.' },
              { t: 'A las 21:00, igual', ok: false, why: 'Eso pasaría si el día sideral durara 24 h; dura 23 h 56 min.' },
              { t: 'A las 23:00', ok: false, why: 'Es al revés: las estrellas se adelantan, no se atrasan.' },
              { t: 'A las 20:56', ok: false, why: 'Esos 4 minutos se acumulan cada día, no una sola vez.' }
            ],
            explain: '<p>Por la traslación, la Tierra necesita girar un poquito más (~1°) para volver a tener el Sol en el mismo lugar. El día sideral es 23 h 56 min, y las estrellas se adelantan ~2 h por mes: por eso hay "constelaciones de verano" y "de invierno".</p>' },

          { id: 'astro-1-07', type: 'classify', q: '¿Cada dato depende del lugar/hora del observador o es propio de la estrella?',
            cats: ['Depende del observador (local)', 'Propio de la estrella (catálogo)'],
            items: [
              { t: 'Altura sobre el horizonte', c: 0, why: 'Cambia con la hora y la latitud.' },
              { t: 'Acimut', c: 0, why: 'Cambia con la rotación terrestre.' },
              { t: 'Hora de salida', c: 0, why: 'Depende del lugar y de la fecha.' },
              { t: 'Declinación', c: 1, why: 'Coordenada ecuatorial; casi fija.' },
              { t: 'Ascensión recta', c: 1, why: 'Coordenada ecuatorial; casi fija.' },
              { t: 'Constelación a la que pertenece', c: 1, why: 'Es una región fija del cielo.' }
            ],
            explain: '<p>Para encontrar un objeto: buscás α y δ en un catálogo y una app (Stellarium, por ejemplo) los convierte a altura y acimut para tu lugar y hora.</p>' },

          { id: 'astro-1-08', type: 'tf', q: 'La eclíptica y el zodíaco. Marcá V o F.',
            statements: [
              { t: 'La eclíptica es el camino aparente del Sol entre las estrellas a lo largo del año.', ok: true, why: 'Es la proyección del plano de la órbita terrestre.' },
              { t: 'La eclíptica coincide con el ecuador celeste.', ok: false, why: 'Están inclinados 23,44° (la inclinación del eje terrestre).' },
              { t: 'Los planetas se ven siempre cerca de la eclíptica.', ok: true, why: 'Sus órbitas están casi en el mismo plano que la terrestre.' },
              { t: 'Un asterismo como Las Tres Marías es una constelación oficial.', ok: false, why: 'Las Tres Marías (el cinturón de Orión) son parte de la constelación de Orión.' },
              { t: 'La precesión hace que las coordenadas ecuatoriales cambien lentamente (ciclo de ~26.000 años).', ok: true, why: 'Por eso los catálogos indican la época (J2000).' }
            ],
            explain: '<p>La eclíptica cruza 13 constelaciones (incluye Ofiuco); los "signos" astrológicos no coinciden con las constelaciones actuales por la precesión. La astrología no es ciencia.</p>' }
        ]
      },

      /* ───────────────────────── 2 ───────────────────────── */
      {
        id: 'astro-2',
        title: 'Tierra, Luna y Sol: fases, eclipses y estaciones',
        level: 1,
        req: ['astro-1'],
        lesson: `<h4>Fases de la Luna</h4>
<p>La Luna siempre tiene <b>media cara iluminada</b> por el Sol; lo que cambia es <b>cuánto de esa mitad vemos</b> desde la Tierra. Ciclo de fases (mes <b>sinódico</b>): <b>29,53 días</b>. La vuelta respecto de las estrellas (mes <b>sideral</b>) dura 27,32 días.</p>
<ul>
<li><b>Luna nueva</b>: Luna entre la Tierra y el Sol; no se ve, sale y se pone con el Sol.</li>
<li><b>Cuarto creciente</b>: se ve de tarde y a la noche temprano; culmina al atardecer.</li>
<li><b>Luna llena</b>: Tierra entre el Sol y la Luna; sale al atardecer y está toda la noche.</li>
<li><b>Cuarto menguante</b>: sale a la medianoche, se ve a la mañana.</li>
</ul>
<p>En el <b>hemisferio sur</b> la Luna se ve "dada vuelta" respecto del norte: el creciente tiene iluminado el lado <b>izquierdo</b> (forma de C, "la Luna miente" al revés que en el norte).</p>
<p>Vemos siempre la misma cara porque la Luna tiene <b>rotación sincrónica</b>: rota una vez por cada vuelta (acoplamiento de marea). La "cara oculta" no es oscura: recibe tanta luz como la otra.</p>
<h4>Eclipses</h4>
<ul>
<li><b>Solar</b>: en luna nueva, la sombra de la Luna cae sobre la Tierra. Total, anular (la Luna está lejos y no tapa todo) o parcial.</li>
<li><b>Lunar</b>: en luna llena, la Luna entra en la sombra de la Tierra. Se ve rojiza por la luz refractada en la atmósfera terrestre.</li>
<li>No hay eclipses todos los meses porque la órbita lunar está inclinada <b>~5,1°</b>: solo hay eclipse cuando la Luna nueva o llena cae cerca de un <b>nodo</b> (cruce con la eclíptica). Hay "temporadas de eclipses" cada ~6 meses. El ciclo de <b>Saros</b> (18 años 11 días 8 horas) repite eclipses parecidos.</li>
<li>Nunca mires el Sol sin filtro certificado (ISO 12312-2): ni con lentes de sol ni con radiografías.</li>
</ul>
<p>En Argentina: eclipse total de Sol del <b>2 de julio de 2019</b> (Cuyo) y del <b>14 de diciembre de 2020</b> (Norpatagonia); anular del <b>2 de octubre de 2024</b> (Santa Cruz).</p>
<h4>Estaciones</h4>
<p>Se deben a la <b>inclinación del eje (23,44°)</b>, no a la distancia al Sol. En el verano de un hemisferio el Sol sube más alto (sus rayos llegan más perpendiculares) y está más horas sobre el horizonte. Prueba: la Tierra está más <b>cerca</b> del Sol (perihelio, ~147 millones de km) a <b>principios de enero</b>, en pleno verano del sur e invierno del norte.</p>
<table><tr><th>Fecha aprox.</th><th>Hemisferio sur</th><th>Sol al mediodía</th></tr>
<tr><td>20-21 mar</td><td>Equinoccio de otoño</td><td>Sobre el ecuador (δ = 0°)</td></tr>
<tr><td>20-21 jun</td><td>Solsticio de invierno (noche más larga)</td><td>Sobre el trópico de Cáncer (δ = +23,44°)</td></tr>
<tr><td>22-23 sep</td><td>Equinoccio de primavera</td><td>Sobre el ecuador</td></tr>
<tr><td>21-22 dic</td><td>Solsticio de verano (día más largo)</td><td>Sobre el trópico de Capricornio (δ = −23,44°)</td></tr></table>
<p><b>Mareas</b>: la gravedad de la Luna (y menos la del Sol) estira los océanos: dos pleamares por día. Mareas vivas en luna nueva y llena (Sol y Luna alineados); muertas en cuartos.</p>`,
        exercises: [
          { id: 'astro-2-01', type: 'mc', q: '¿Por qué hay fases de la Luna?',
            options: [
              { t: 'Porque desde la Tierra vemos distintas porciones de la mitad iluminada por el Sol.', ok: true, why: 'Es un efecto de geometría Sol–Tierra–Luna.' },
              { t: 'Porque la sombra de la Tierra tapa parte de la Luna.', ok: false, why: 'Eso es un eclipse lunar, que solo pasa algunas lunas llenas.' },
              { t: 'Porque la Luna se aleja y se acerca de la Tierra.', ok: false, why: 'La distancia varía poco (~356.000 a ~406.000 km) y no cambia la forma iluminada.' },
              { t: 'Porque las nubes tapan parte de la Luna.', ok: false, why: 'Las fases se ven igual con cielo despejado.' }
            ],
            explain: '<p>El error más común es confundir fases con la sombra de la Tierra. Si fuera la sombra, en cuarto creciente la Tierra estaría entre el Sol y la Luna, y no lo está: están a 90°.</p>' },

          { id: 'astro-2-02', type: 'order', q: 'Ordená las fases a partir de la luna nueva.',
            lines: ['Luna nueva', 'Creciente (cuarto creciente)', 'Gibosa creciente', 'Luna llena', 'Gibosa menguante', 'Cuarto menguante', 'Luna nueva siguiente (~29,5 días después)'],
            distractors: ['Eclipse lunar'],
            explain: '<p>El ciclo completo es el mes sinódico (29,53 días). El eclipse lunar no es una fase: es un evento que pasa a veces en luna llena.</p>' },

          { id: 'astro-2-03', type: 'match', q: 'Uní cada fase con cuándo se ve mejor.',
            pairs: [
              { l: 'Luna llena', r: 'Sale al atardecer y está toda la noche' },
              { l: 'Cuarto creciente', r: 'Alta al atardecer, se pone a la medianoche' },
              { l: 'Cuarto menguante', r: 'Sale a la medianoche, alta al amanecer' },
              { l: 'Luna nueva', r: 'No se ve: está cerca del Sol' }
            ],
            explain: '<p>Truco: la Luna llena está opuesta al Sol, así que hace lo contrario que él (sale cuando el Sol se pone). En cuartos está a 90°: 6 horas de diferencia.</p>' },

          { id: 'astro-2-04', type: 'tf', q: 'Eclipses. Marcá V o F.',
            statements: [
              { t: 'Un eclipse solar solo puede ocurrir en luna nueva.', ok: true, why: 'La Luna tiene que estar entre el Sol y la Tierra.' },
              { t: 'Hay un eclipse solar todos los meses.', ok: false, why: 'La órbita lunar está inclinada ~5°: casi siempre la sombra pasa por arriba o por abajo de la Tierra.' },
              { t: 'Un eclipse lunar se ve desde todo el lado nocturno de la Tierra.', ok: true, why: 'La Luna realmente se oscurece; cualquiera que la tenga sobre el horizonte lo ve. El solar, en cambio, se ve total solo en una franja angosta.' },
              { t: 'En un eclipse anular la Luna está más lejos de la Tierra y no llega a tapar todo el disco solar.', ok: true, why: 'Queda un anillo de fuego.' },
              { t: 'Durante un eclipse lunar total la Luna desaparece por completo.', ok: false, why: 'Se ve rojiza: la atmósfera terrestre refracta luz roja hacia la sombra.' },
              { t: 'Mirar un eclipse solar parcial con lentes de sol comunes es seguro.', ok: false, why: 'Hace falta filtro certificado ISO 12312-2; si no, hay riesgo de daño permanente en la retina.' }
            ],
            explain: '<p>Para un eclipse hacen falta dos condiciones: fase correcta (nueva o llena) y Luna cerca de un nodo de su órbita.</p>' },

          { id: 'astro-2-05', type: 'mc', q: '¿Cuál es la causa principal de las estaciones?',
            options: [
              { t: 'La inclinación del eje terrestre (23,44°) respecto del plano de la órbita.', ok: true, why: 'Cambia la altura del Sol al mediodía y la duración del día.' },
              { t: 'Que en verano la Tierra está más cerca del Sol.', ok: false, why: 'La Tierra está más cerca a principios de enero, que es verano en el sur pero invierno en el norte. Si fuera la distancia, los dos hemisferios tendrían verano a la vez.' },
              { t: 'La actividad del Sol, que cambia cada 6 meses.', ok: false, why: 'El ciclo solar dura ~11 años y casi no afecta la temperatura.' },
              { t: 'La rotación de la Tierra.', ok: false, why: 'La rotación produce el día y la noche.' }
            ],
            explain: '<p>Argumento clave para explicarlo: <b>cuando en Argentina es verano, en España es invierno</b>, a la misma distancia del Sol. Entonces la distancia no puede ser la causa.</p>' },

          { id: 'astro-2-06', type: 'steps',
            q: 'Calculá la altura del Sol al mediodía en los solsticios, con <code>h = 90° − |φ − δ☉|</code>.',
            gen: (R) => {
              const L = R.pick([['Buenos Aires', -34.6], ['Río Grande', -53.8], ['Tucumán', -26.8], ['Neuquén', -38.95], ['Ushuaia', -54.8]]);
              const dic = +(90 - Math.abs(L[1] + 23.44)).toFixed(1);
              const jun = +(90 - Math.abs(L[1] - 23.44)).toFixed(1);
              return {
                q: `Lugar: <b>${L[0]}</b> (φ = ${L[1]}°). Declinación del Sol: −23,44° el 21 de diciembre y +23,44° el 21 de junio.`,
                steps: [
                  { q: 'Altura del Sol al mediodía el 21 de diciembre', a: dic, tol: 0.2, unit: '°', explain: `90 − |${L[1]} − (−23,44)| = ${dic}°.` },
                  { q: 'Altura del Sol al mediodía el 21 de junio', a: jun, tol: 0.2, unit: '°', explain: `90 − |${L[1]} − 23,44| = ${jun}°.` },
                  { q: 'Diferencia entre ambas', a: +(dic - jun).toFixed(1), tol: 0.3, unit: '°', explain: 'Siempre da 2 × 23,44 = 46,9° (si el Sol no pasa por el cenit): es el efecto de la inclinación del eje.' }
                ]
              };
            },
            explain: '<p>Con el Sol más alto, la misma energía se reparte en menos superficie y atraviesa menos atmósfera: por eso calienta más.</p>' },

          { id: 'astro-2-07', type: 'classify', q: '¿Verdad o mito?',
            cats: ['Correcto', 'Mito'],
            items: [
              { t: 'La Luna muestra siempre la misma cara porque rota una vez por órbita', c: 0, why: 'Rotación sincrónica por acoplamiento de marea.' },
              { t: 'La cara oculta de la Luna está siempre a oscuras', c: 1, why: 'Recibe luz como la otra; en luna nueva está totalmente iluminada.' },
              { t: 'Las mareas vivas ocurren en luna nueva y llena', c: 0, why: 'Sol y Luna alineados suman su efecto.' },
              { t: 'En el hemisferio sur el cuarto creciente se ve como una C', c: 0, why: 'Está iluminado el lado izquierdo (visto mirando al norte).' },
              { t: 'En verano estamos más cerca del Sol', c: 1, why: 'Solo coincide para el sur, y no es la causa.' },
              { t: 'La Luna no tiene gravedad', c: 1, why: 'Tiene ~1/6 de la gravedad terrestre; por eso los astronautas caminan saltando.' }
            ],
            explain: '<p>Estos mitos aparecen mucho cuando explicás astronomía: conviene tener a mano el argumento que los desarma.</p>' },

          { id: 'astro-2-08', type: 'steps',
            q: 'Diferencia entre mes sideral (27,32 d) y sinódico (29,53 d).',
            steps: [
              { q: '¿Cuántos grados avanza la Tierra en su órbita durante un mes sinódico? (360° / 365,25 d × 29,53 d)', a: 29.1, tol: 0.3, unit: '°', explain: '360 / 365,25 × 29,53 ≈ 29,1°.' },
              { q: '¿Cuántos días más le lleva a la Luna volver a la misma fase que a la misma estrella?', a: 2.21, tol: 0.05, unit: 'días', explain: '29,53 − 27,32 = 2,21 días: es lo que tarda la Luna en recorrer esos ~29° extra para "alcanzar" al Sol.' },
              { q: 'Entonces, ¿qué mes se usa para calendarios de fases?', choices: ['Sideral', 'Sinódico'], a: 1, explain: 'Las fases dependen de la posición respecto del Sol: mes sinódico.' }
            ],
            explain: '<p>Es la misma lógica que el día sideral (23 h 56 min) y el solar (24 h): moverte alrededor del Sol obliga a girar un poquito más.</p>' }
        ]
      },

      /* ───────────────────────── 3 ───────────────────────── */
      {
        id: 'astro-3',
        title: 'El sistema solar',
        level: 1,
        req: ['astro-2'],
        lesson: `<p>Se formó hace <b>~4.600 millones de años</b> a partir del colapso de una nube de gas y polvo. El <b>Sol</b> tiene el <b>99,8 %</b> de la masa del sistema.</p>
<h4>Planetas</h4>
<table><tr><th>Tipo</th><th>Planetas</th><th>Rasgos</th></tr>
<tr><td>Rocosos (terrestres)</td><td>Mercurio, Venus, Tierra, Marte</td><td>Chicos, densos, superficie sólida, pocas o ninguna luna</td></tr>
<tr><td>Gigantes gaseosos</td><td>Júpiter, Saturno</td><td>Hidrógeno y helio, anillos, muchas lunas</td></tr>
<tr><td>Gigantes helados</td><td>Urano, Neptuno</td><td>Agua, amoníaco y metano bajo una envoltura de H/He</td></tr></table>
<p>Desde 2006 (UAI) un <b>planeta</b>: 1) orbita al Sol, 2) es casi esférico por su propia gravedad, 3) <b>limpió su órbita</b>. Plutón no cumple la 3: es <b>planeta enano</b> (como Ceres, Eris, Haumea y Makemake).</p>
<h4>Unidad astronómica y leyes de Kepler</h4>
<ul>
<li><b>1 UA</b> = distancia media Tierra–Sol ≈ <b>149,6 millones de km</b>. La luz la recorre en <b>~8 min 20 s</b>.</li>
<li>1ª ley: órbitas <b>elípticas</b> con el Sol en un foco.</li>
<li>2ª ley: barre áreas iguales en tiempos iguales (más rápido cerca del Sol).</li>
<li>3ª ley: <code>P² = a³</code> (P en años, a en UA, para cuerpos que orbitan al Sol).</li>
</ul>
<h4>Cuerpos menores</h4>
<ul>
<li><b>Cinturón de asteroides</b>: entre Marte y Júpiter.</li>
<li><b>Cinturón de Kuiper</b>: más allá de Neptuno (30–50 UA): Plutón, Arrokoth.</li>
<li><b>Nube de Oort</b>: hipotética, a miles de UA; origen de cometas de período largo.</li>
<li><b>Cometas</b>: hielo y polvo; la cola apunta siempre <b>en contra del Sol</b> (viento solar y presión de radiación), no hacia atrás de su movimiento.</li>
<li><b>Meteoro</b> (estrella fugaz) = el destello en la atmósfera; <b>meteorito</b> = lo que llega al suelo (ej. Campo del Cielo, Chaco).</li>
</ul>
<h4>Datos que impresionan (y sirven para explicar)</h4>
<ul>
<li><b>Venus</b> es el más caliente (~465 °C) por su efecto invernadero de CO₂, aunque Mercurio esté más cerca. Rota al revés y muy lento.</li>
<li><b>Júpiter</b> tiene más masa que todos los demás planetas juntos (×2,5).</li>
<li><b>Marte</b>: Olympus Mons, el volcán más alto conocido; color rojo por óxido de hierro.</li>
<li><b>Europa</b> (Júpiter) y <b>Encélado</b> (Saturno) tienen océanos bajo el hielo: candidatos para buscar vida.</li>
</ul>`,
        exercises: [
          { id: 'astro-3-01', type: 'order', q: 'Ordená los planetas desde el más cercano al Sol.',
            lines: ['Mercurio', 'Venus', 'Tierra', 'Marte', 'Júpiter', 'Saturno', 'Urano', 'Neptuno'],
            distractors: ['Plutón', 'Ceres'],
            explain: '<p>Plutón y Ceres son planetas enanos. Ceres está en el cinturón de asteroides; Plutón, en el de Kuiper.</p>' },

          { id: 'astro-3-02', type: 'classify', q: 'Clasificá cada cuerpo.',
            cats: ['Planeta rocoso', 'Gigante gaseoso', 'Gigante helado', 'Planeta enano'],
            items: [
              { t: 'Marte', c: 0, why: 'Superficie sólida, denso.' },
              { t: 'Venus', c: 0, why: 'Rocoso con atmósfera densa de CO₂.' },
              { t: 'Saturno', c: 1, why: 'Hidrógeno y helio; densidad menor que el agua.' },
              { t: 'Júpiter', c: 1, why: 'El más grande; H y He.' },
              { t: 'Neptuno', c: 2, why: 'Mucha agua, amoníaco y metano ("hielos").' },
              { t: 'Urano', c: 2, why: 'Gigante helado; rota "acostado" (eje a ~98°).' },
              { t: 'Plutón', c: 3, why: 'No limpió su órbita.' },
              { t: 'Ceres', c: 3, why: 'El mayor objeto del cinturón de asteroides.' }
            ],
            explain: '<p>La división entre rocosos y gigantes viene de la formación: cerca del Sol hacía mucho calor para que se condensaran hielos, y solo quedó roca y metal.</p>' },

          { id: 'astro-3-03', type: 'mc', q: '¿Por qué Plutón dejó de ser considerado planeta en 2006?',
            options: [
              { t: 'Porque no limpió su órbita de otros cuerpos.', ok: true, why: 'Comparte su zona con muchos objetos del cinturón de Kuiper.' },
              { t: 'Porque es demasiado chico para ser esférico.', ok: false, why: 'Plutón sí es casi esférico; por eso es planeta enano y no un cuerpo menor.' },
              { t: 'Porque no orbita al Sol.', ok: false, why: 'Sí orbita al Sol (en ~248 años).' },
              { t: 'Porque se descubrió que es un cometa.', ok: false, why: 'No lo es: es un cuerpo helado con superficie y atmósfera tenue.' }
            ],
            explain: '<p>El descubrimiento de <b>Eris</b> (2005), de tamaño parecido, obligó a definir "planeta". La UAI eligió los 3 criterios y Plutón quedó como planeta enano.</p>' },

          { id: 'astro-3-04', type: 'steps',
            q: 'Usá la 3ª ley de Kepler <code>P² = a³</code> (P en años, a en UA).',
            gen: (R) => {
              const c = R.pick([['Marte', 1.524], ['Júpiter', 5.203], ['Saturno', 9.537], ['Ceres', 2.77], ['Urano', 19.19], ['Neptuno', 30.07]]);
              const P = Math.sqrt(Math.pow(c[1], 3));
              const tol = Math.max(0.02, +(P * 0.01).toFixed(2));
              return {
                q: `El semieje mayor de la órbita de <b>${c[0]}</b> es a = ${c[1]} UA. ¿Cuánto dura su año?`,
                steps: [
                  { q: '¿Cuánto vale a³?', a: +Math.pow(c[1], 3).toFixed(2), tol: Math.max(0.05, +(Math.pow(c[1], 3) * 0.01).toFixed(2)), hint: 'a × a × a', explain: `${c[1]}³ ≈ ${Math.pow(c[1], 3).toFixed(2)}.` },
                  { q: 'Período P en años terrestres', a: +P.toFixed(2), tol, unit: 'años', explain: `P = √(a³) ≈ ${P.toFixed(2)} años.` }
                ]
              };
            },
            explain: '<p>Kepler la encontró empíricamente (1619); Newton la explicó con la gravedad. Sirve para cualquier cuerpo que orbite al Sol, incluido un asteroide o una sonda.</p>' },

          { id: 'astro-3-05', type: 'steps',
            q: 'Tiempo de viaje de la luz (c ≈ 300.000 km/s). Con esto se explica por qué no se puede "manejar en vivo" un rover en Marte.',
            gen: (R) => {
              const d = R.pick([[54.6, 'Marte en su máxima cercanía'], [401, 'Marte en su máxima lejanía'], [149.6, 'el Sol'], [628, 'Júpiter en oposición (su mayor cercanía)']]);
              const s = d[0] * 1e6 / 3e5;
              return {
                q: `La distancia a <b>${d[1]}</b> es de unos <b>${d[0]} millones de km</b>.`,
                steps: [
                  { q: '¿Cuántos segundos tarda la luz (o una señal de radio)?', a: +s.toFixed(0), tol: Math.max(2, +(s * 0.01).toFixed(0)), unit: 's', explain: `${d[0]} × 10⁶ km / 300.000 km/s ≈ ${s.toFixed(0)} s.` },
                  { q: 'En minutos', a: +(s / 60).toFixed(1), tol: 0.2, unit: 'min', explain: `${s.toFixed(0)} / 60 ≈ ${(s / 60).toFixed(1)} min.` }
                ]
              };
            },
            explain: '<p>Con Marte el retraso de ida va de ~3 a ~22 minutos: los rovers se programan con órdenes del día y tienen navegación autónoma.</p>' },

          { id: 'astro-3-06', type: 'tf', q: 'Marcá V o F.',
            statements: [
              { t: 'Venus es más caliente que Mercurio aunque esté más lejos del Sol.', ok: true, why: 'Su atmósfera de CO₂ (~90 veces la presión terrestre) produce un efecto invernadero extremo.' },
              { t: 'La cola de un cometa apunta hacia atrás de su movimiento.', ok: false, why: 'Apunta en contra del Sol; al alejarse del Sol, la cola va "adelante".' },
              { t: 'Un meteorito es una roca espacial que llegó al suelo.', ok: true, why: 'El destello en el cielo es el meteoro; la roca en el espacio, meteoroide.' },
              { t: 'Júpiter tiene más masa que todos los otros planetas juntos.', ok: true, why: 'Unas 2,5 veces la suma del resto.' },
              { t: 'El cinturón de asteroides está tan lleno que las sondas deben esquivar rocas constantemente.', ok: false, why: 'Los asteroides están separados, en promedio, por cientos de miles de km o más.' },
              { t: 'Europa, luna de Júpiter, tendría un océano de agua líquida bajo su corteza de hielo.', ok: true, why: 'Lo indican mediciones de Galileo; la sonda Europa Clipper (lanzada en oct-2024) va a estudiarlo.' }
            ],
            explain: '<p>Lo del cinturón de asteroides es un mito de película: muchas sondas lo cruzaron sin maniobras especiales.</p>' },

          { id: 'astro-3-07', type: 'match', q: 'Uní cada lugar con su característica.',
            pairs: [
              { l: 'Cinturón de asteroides', r: 'Entre Marte y Júpiter; rocas y metal' },
              { l: 'Cinturón de Kuiper', r: 'Más allá de Neptuno; cuerpos helados como Plutón' },
              { l: 'Nube de Oort', r: 'Esfera lejanísima, origen de cometas de período largo' },
              { l: 'Gran Mancha Roja', r: 'Tormenta gigante en Júpiter' },
              { l: 'Olympus Mons', r: 'Volcán gigante en Marte' }
            ],
            explain: '<p>La Nube de Oort no se observó directamente: se deduce de las órbitas de los cometas de período largo.</p>' },

          { id: 'astro-3-08', type: 'steps',
            q: 'Modelo a escala: si el Sol fuera una pelota de <b>30 cm</b> de diámetro (diámetro real ≈ 1.392.000 km), ¿dónde y de qué tamaño estaría la Tierra?',
            steps: [
              { q: 'Factor de escala: ¿cuántos km reales representa 1 cm del modelo?', a: 46400, tol: 300, unit: 'km', explain: '1.392.000 km / 30 cm ≈ 46.400 km por cm.' },
              { q: 'Diámetro de la Tierra en el modelo (real 12.742 km)', a: 0.27, tol: 0.02, unit: 'cm', explain: '12.742 / 46.400 ≈ 0,27 cm: menos de 3 mm, una cabeza de alfiler.' },
              { q: 'Distancia Sol–Tierra en el modelo (real 149.600.000 km), en metros', a: 32.2, tol: 0.5, unit: 'm', explain: '149.600.000 / 46.400 ≈ 3.224 cm ≈ 32 m.' }
            ],
            explain: '<p>Es el mejor recurso para explicar el espacio: casi todo es vacío. En esa escala, Neptuno quedaría a ~970 m y la estrella más cercana (Próxima Centauri) a unos <b>8.800 km</b>.</p>' }
        ]
      },

      /* ───────────────────────── 4 ───────────────────────── */
      {
        id: 'astro-4',
        title: 'Estrellas: brillo, color, espectro y vida',
        level: 2,
        req: ['astro-1'],
        lesson: `<h4>Distancias</h4>
<ul>
<li><b>Año luz</b> (al): distancia que recorre la luz en un año ≈ 9,46 billones de km. Es distancia, no tiempo.</li>
<li><b>Paralaje</b>: el corrimiento aparente de una estrella cercana cuando la Tierra está en lados opuestos de su órbita. <code>d (pc) = 1 / p (″)</code>.</li>
<li><b>1 pársec</b> = 3,26 al. Próxima Centauri, la más cercana: p ≈ 0,768″ → 1,30 pc ≈ <b>4,24 al</b>.</li>
<li>La misión <b>Gaia</b> (ESA, 2013–2025) midió paralajes de más de mil millones de estrellas.</li>
</ul>
<h4>Magnitudes (brillo)</h4>
<ul>
<li><b>Magnitud aparente m</b>: cuánto brilla vista desde acá. <b>Más chica = más brillante</b> (Sirio −1,46; Sol −26,7; límite a ojo desnudo ~6).</li>
<li>5 magnitudes = factor <b>100</b> en brillo; 1 magnitud = factor ≈ <b>2,512</b>.</li>
<li><b>Magnitud absoluta M</b>: la que tendría a 10 pc. Mide la luminosidad real.</li>
<li><b>Módulo de distancia</b>: <code>m − M = 5·log₁₀(d / 10 pc)</code>.</li>
</ul>
<h4>Color, temperatura y espectro</h4>
<ul>
<li>Las estrellas se comportan aproximadamente como <b>cuerpos negros</b>. Ley de <b>Wien</b>: <code>λmax = 2,898×10⁻³ m·K / T</code>. Más caliente → más azul.</li>
<li>Clases espectrales de más caliente a más fría: <b>O B A F G K M</b> (cada una con subtipos 0–9). El Sol es <b>G2 V</b>, ~5.772 K.</li>
<li>Las <b>líneas de absorción</b> del espectro dicen la composición (y con el efecto Doppler, la velocidad radial).</li>
</ul>
<h4>Diagrama Hertzsprung-Russell (HR)</h4>
<p>Eje x: temperatura (o clase espectral) <b>decreciendo hacia la derecha</b>; eje y: luminosidad. Regiones:</p>
<ul>
<li><b>Secuencia principal</b> (diagonal, ~90 % de las estrellas): fusionan hidrógeno en el núcleo.</li>
<li><b>Gigantes y supergigantes</b> (arriba a la derecha): frías pero enormes, muy luminosas (Betelgeuse, Antares).</li>
<li><b>Enanas blancas</b> (abajo a la izquierda): calientes pero chiquitas (Sirio B).</li>
</ul>
<h4>Vida de una estrella</h4>
<p>La <b>masa</b> decide todo. Más masa → más luminosa y <b>vida más corta</b> (el Sol: ~10.000 millones de años; una estrella de 20 masas solares: pocos millones).</p>
<ul>
<li><b>Como el Sol</b>: nebulosa → protoestrella → secuencia principal → gigante roja → nebulosa planetaria → <b>enana blanca</b>.</li>
<li><b>Masiva (&gt; ~8 M☉)</b>: nebulosa → secuencia principal → supergigante → <b>supernova</b> → <b>estrella de neutrones</b> o <b>agujero negro</b>.</li>
<li>Los elementos más pesados que el helio se fabricaron en estrellas: "somos polvo de estrellas" es literal (el hierro de tu sangre, el calcio de tus huesos).</li>
</ul>`,
        exercises: [
          { id: 'astro-4-01', type: 'mc', q: 'Una estrella A tiene magnitud aparente 1 y una B tiene magnitud 6. ¿Qué podés decir?',
            options: [
              { t: 'A se ve 100 veces más brillante que B.', ok: true, why: '5 magnitudes de diferencia = factor 100, y menor magnitud = más brillante.' },
              { t: 'B se ve 5 veces más brillante que A.', ok: false, why: 'La escala es al revés (mayor número = más débil) y es logarítmica.' },
              { t: 'A es 100 veces más luminosa que B en realidad.', ok: false, why: 'La magnitud aparente depende de la distancia; para comparar luminosidades hace falta la absoluta.' },
              { t: 'A está más cerca que B.', ok: false, why: 'No necesariamente: B podría ser cercana y poco luminosa.' }
            ],
            explain: '<p>Dos trampas: la escala está "invertida" (herencia de Hiparco, que llamó de 1ª magnitud a las más brillantes) y es <b>logarítmica</b>.</p>' },

          { id: 'astro-4-02', type: 'steps',
            q: 'Distancia por paralaje y módulo de distancia.',
            gen: (R) => {
              const s = R.pick([['Próxima Centauri', 0.768, 11.13], ['Sirio', 0.379, -1.46], ['Alfa Centauri A', 0.747, 0.01], ['Vega', 0.130, 0.03], ['Altair', 0.195, 0.77]]);
              const d = 1 / s[1];
              const M = s[2] - 5 * Math.log10(d / 10);
              return {
                q: `<b>${s[0]}</b> tiene una paralaje de ${s[1]}″ y magnitud aparente m = ${s[2]}.`,
                steps: [
                  { q: 'Distancia en pársecs', a: +d.toFixed(2), tol: Math.max(0.03, +(d * 0.01).toFixed(2)), unit: 'pc', explain: `d = 1 / ${s[1]} ≈ ${d.toFixed(2)} pc.` },
                  { q: 'Distancia en años luz (1 pc = 3,26 al)', a: +(d * 3.26).toFixed(1), tol: Math.max(0.1, +(d * 3.26 * 0.01).toFixed(1)), unit: 'al', explain: `${d.toFixed(2)} × 3,26 ≈ ${(d * 3.26).toFixed(1)} al.` },
                  { q: 'Magnitud absoluta M = m − 5·log₁₀(d/10)', a: +M.toFixed(2), tol: 0.1, explain: `M = ${s[2]} − 5·log₁₀(${d.toFixed(2)}/10) ≈ ${M.toFixed(2)}. (Sol: M = 4,83).` }
                ]
              };
            },
            explain: '<p>Si M es menor que 4,83 la estrella es más luminosa que el Sol; si es mayor, menos. Próxima Centauri (M ≈ 15,5) es una enana roja muy débil: no se ve a ojo desnudo aunque sea la más cercana.</p>' },

          { id: 'astro-4-03', type: 'steps',
            q: 'Ley de Wien: <code>λmax = 2,898×10⁻³ m·K / T</code>.',
            gen: (R) => {
              const s = R.pick([['el Sol', 5772], ['Betelgeuse', 3600], ['Rigel', 12100], ['Sirio A', 9940], ['Antares', 3570], ['Próxima Centauri', 3040]]);
              const nm = 2.898e-3 / s[1] * 1e9;
              return {
                q: `La temperatura superficial de <b>${s[0]}</b> es ≈ ${s[1]} K.`,
                steps: [
                  { q: 'λmax en nanómetros', a: +nm.toFixed(0), tol: Math.max(3, +(nm * 0.01).toFixed(0)), unit: 'nm', explain: `2,898×10⁻³ / ${s[1]} = ${(nm / 1e9).toExponential(2)} m ≈ ${nm.toFixed(0)} nm.` },
                  { q: '¿En qué zona del espectro cae ese pico?', choices: ['Ultravioleta (&lt; 400 nm)', 'Visible (400–700 nm)', 'Infrarrojo (&gt; 700 nm)'], a: nm < 400 ? 0 : (nm <= 700 ? 1 : 2), explain: 'Visible ≈ 400–700 nm. Una estrella con pico en UV se ve blanco-azulada; una con pico en IR se ve rojiza.' }
                ]
              };
            },
            explain: '<p>El color de una estrella es un <b>termómetro</b>: azul = caliente, roja = fría. Al revés que en las canillas.</p>' },

          { id: 'astro-4-04', type: 'order', q: 'Ordená las clases espectrales de la más caliente a la más fría.',
            lines: ['O', 'B', 'A', 'F', 'G', 'K', 'M'],
            distractors: ['S (Sol)'],
            explain: '<p>Regla mnemotécnica clásica: "Oh Be A Fine Girl/Guy, Kiss Me". El Sol es G2.</p>' },

          { id: 'astro-4-05', type: 'classify', q: '¿En qué región del diagrama HR está cada estrella?',
            cats: ['Secuencia principal', 'Gigante / supergigante', 'Enana blanca'],
            items: [
              { t: 'El Sol', c: 0, why: 'Fusiona H en el núcleo: G2 V (V = secuencia principal).' },
              { t: 'Betelgeuse', c: 1, why: 'Supergigante roja de Orión.' },
              { t: 'Sirio B', c: 2, why: 'Compañera enana blanca de Sirio A.' },
              { t: 'Próxima Centauri', c: 0, why: 'Enana roja M: secuencia principal, extremo inferior.' },
              { t: 'Antares', c: 1, why: 'Supergigante roja en Escorpio.' },
              { t: 'Sirio A', c: 0, why: 'Estrella A1 V de secuencia principal.' }
            ],
            explain: '<p>Ojo: "enana roja" y "enana blanca" no son lo mismo. La enana roja está en la secuencia principal (fusiona H); la blanca es un remanente que ya no fusiona.</p>' },

          { id: 'astro-4-06', type: 'order', q: 'Ordená la vida de una estrella <b>masiva</b> (unas 20 masas solares).',
            lines: ['Nube molecular (nebulosa) que colapsa', 'Protoestrella', 'Secuencia principal (fusión de H)', 'Supergigante roja (fusiona elementos cada vez más pesados)', 'Núcleo de hierro que colapsa: supernova', 'Estrella de neutrones o agujero negro'],
            distractors: ['Nebulosa planetaria y enana blanca'],
            explain: '<p>La nebulosa planetaria y la enana blanca son el final de las estrellas como el Sol. Las masivas terminan en supernova: sus restos siembran elementos pesados para nuevas estrellas y planetas.</p>' },

          { id: 'astro-4-07', type: 'tf', q: 'Marcá V o F.',
            statements: [
              { t: 'Las estrellas más masivas viven menos.', ok: true, why: 'Consumen su combustible mucho más rápido: la luminosidad crece aproximadamente como M³–M⁴.' },
              { t: 'El Sol va a terminar como supernova.', ok: false, why: 'No tiene masa suficiente: será gigante roja y luego enana blanca, en ~5.000 millones de años.' },
              { t: 'El año luz es una unidad de tiempo.', ok: false, why: 'Es una distancia: ~9,46 billones de km.' },
              { t: 'Cuando mirás una estrella a 100 al, ves la luz que salió hace 100 años.', ok: true, why: 'Mirar lejos es mirar al pasado.' },
              { t: 'Las estrellas rojas son más calientes que las azules.', ok: false, why: 'Al revés: Wien, más caliente → λ más corta → más azul.' },
              { t: 'El espectro de una estrella permite saber de qué está hecha.', ok: true, why: 'Cada elemento deja líneas de absorción en longitudes de onda características.' }
            ],
            explain: '<p>La frase "esa estrella ya podría estar muerta" casi nunca aplica a las que ves a ojo: están a decenas o cientos de años luz y viven millones de años.</p>' },

          { id: 'astro-4-08', type: 'match', q: 'Uní cada objeto con su descripción.',
            pairs: [
              { l: 'Enana blanca', r: 'Núcleo expuesto de una estrella como el Sol, del tamaño de la Tierra' },
              { l: 'Estrella de neutrones', r: 'Remanente de ~20 km con más masa que el Sol' },
              { l: 'Púlsar', r: 'Estrella de neutrones que gira y emite haces como un faro' },
              { l: 'Agujero negro', r: 'Región de la que ni la luz puede escapar' },
              { l: 'Nebulosa planetaria', r: 'Capas expulsadas por una estrella moribunda de baja masa' }
            ],
            explain: '<p>"Nebulosa planetaria" es un nombre histórico engañoso: no tiene nada que ver con planetas (en telescopios viejos parecían discos de planetas).</p>' }
        ]
      },

      /* ───────────────────────── 5 ───────────────────────── */
      {
        id: 'astro-5',
        title: 'Galaxias y cosmología básica',
        level: 2,
        req: ['astro-4'],
        lesson: `<h4>Nuestra galaxia</h4>
<ul>
<li>La <b>Vía Láctea</b> es una galaxia espiral barrada de ~100.000 al de diámetro y de 100.000 a 400.000 millones de estrellas.</li>
<li>El Sol está a ~26.000 al del centro, en un brazo menor, y da una vuelta en ~230 millones de años.</li>
<li>En el centro hay un agujero negro supermasivo, <b>Sagitario A*</b>, de ~4 millones de masas solares (imagen del Event Horizon Telescope, 2022).</li>
<li>La franja blanca que ves en el cielo oscuro es el disco visto de canto; la parte más brillante (Sagitario/Escorpio) se ve muy bien desde el hemisferio sur en invierno.</li>
</ul>
<h4>Otras galaxias</h4>
<ul>
<li>Tipos (Hubble): <b>espirales</b>, <b>elípticas</b>, <b>irregulares</b> (y lenticulares).</li>
<li>Desde el sur se ven a ojo las <b>Nubes de Magallanes</b> (irregulares, satélites de la Vía Láctea, ~160.000 y ~200.000 al).</li>
<li><b>Andrómeda</b> (M31), a ~2,5 millones de al, es el objeto más lejano visible a ojo desnudo. Se acerca a nosotros.</li>
<li>Las galaxias forman <b>grupos</b> (el Grupo Local), cúmulos y supercúmulos.</li>
<li>La <b>materia oscura</b> se deduce de que las galaxias rotan demasiado rápido para la masa visible.</li>
</ul>
<h4>Universo en expansión</h4>
<ul>
<li>Ley de <b>Hubble-Lemaître</b>: <code>v = H₀ · d</code>. Las galaxias lejanas se alejan más rápido. H₀ ≈ <b>70 km/s/Mpc</b> (hay una "tensión": distintos métodos dan ~67 o ~73).</li>
<li><b>Corrimiento al rojo</b> (z): la luz se estira por la expansión del espacio. <code>z ≈ v/c</code> para velocidades chicas.</li>
<li>No es una explosión "en un punto": el <b>espacio mismo</b> se expande, como puntos en un globo que se infla. No hay centro.</li>
</ul>
<h4>El Big Bang y sus pruebas</h4>
<ul>
<li>Edad del universo: <b>~13.800 millones de años</b>.</li>
<li>Pruebas: 1) la expansión; 2) el <b>fondo cósmico de microondas</b> (CMB), luz de cuando el universo tenía ~380.000 años, hoy a <b>2,725 K</b>; 3) la abundancia de hidrógeno y helio (~75 % / ~25 % en masa) que predice la nucleosíntesis primordial.</li>
<li>Contenido actual estimado: ~5 % materia ordinaria, ~27 % materia oscura, ~68 % <b>energía oscura</b> (que acelera la expansión, descubierta en 1998 con supernovas Ia).</li>
<li><b>Universo observable</b>: radio de ~46.000 millones de al (mayor que 13.800 millones porque el espacio se siguió expandiendo mientras viajaba la luz).</li>
</ul>`,
        exercises: [
          { id: 'astro-5-01', type: 'mc', q: '¿Qué es la franja blanquecina que se ve cruzando el cielo en una noche oscura?',
            options: [
              { t: 'El disco de nuestra propia galaxia visto desde adentro.', ok: true, why: 'Millones de estrellas lejanas y polvo en el plano galáctico.' },
              { t: 'Una nube de gas en la atmósfera.', ok: false, why: 'No se mueve con el viento: gira con las estrellas.' },
              { t: 'La galaxia de Andrómeda.', ok: false, why: 'Andrómeda es una manchita alargada, solo visible desde el norte de Argentina y bajo en el cielo.' },
              { t: 'Las Nubes de Magallanes.', ok: false, why: 'Son dos manchas separadas, no una franja.' }
            ],
            explain: '<p>Galileo (1610) vio con su telescopio que la Vía Láctea estaba hecha de innumerables estrellas.</p>' },

          { id: 'astro-5-02', type: 'match', q: 'Uní cada objeto con su distancia aproximada.',
            pairs: [
              { l: 'Luna', r: '~1,3 segundos luz' },
              { l: 'Sol', r: '~8 minutos luz' },
              { l: 'Próxima Centauri', r: '~4,2 años luz' },
              { l: 'Centro de la Vía Láctea', r: '~26.000 años luz' },
              { l: 'Galaxia de Andrómeda', r: '~2,5 millones de años luz' }
            ],
            explain: '<p>Expresar distancias en tiempo de luz ayuda a explicar: la Luna que ves es la de hace 1,3 s; Andrómeda, la de cuando aparecían los primeros humanos del género <i>Homo</i>.</p>' },

          { id: 'astro-5-03', type: 'steps',
            q: 'Ley de Hubble-Lemaître: <code>v = H₀ · d</code>, con H₀ = 70 km/s/Mpc.',
            gen: (R) => {
              const d = R.pick([50, 100, 200, 300, 500]);
              const v = 70 * d;
              const z = v / 299792;
              return {
                q: `Una galaxia está a <b>${d} Mpc</b> (1 Mpc ≈ 3,26 millones de al).`,
                steps: [
                  { q: 'Velocidad de alejamiento', a: v, tol: Math.max(10, v * 0.01), unit: 'km/s', explain: `70 × ${d} = ${v} km/s.` },
                  { q: 'Corrimiento al rojo aproximado z ≈ v/c (c ≈ 300.000 km/s)', a: +z.toFixed(3), tol: 0.002, explain: `${v} / 300.000 ≈ ${z.toFixed(3)}.` },
                  { q: 'Si se aleja, ¿hacia dónde se corren sus líneas espectrales?', choices: ['Hacia el azul (λ más cortas)', 'Hacia el rojo (λ más largas)'], a: 1, explain: 'La expansión estira la longitud de onda: corrimiento al rojo.' }
                ]
              };
            },
            explain: '<p>1/H₀ da una estimación grosera de la edad del universo: con 70 km/s/Mpc da ~14.000 millones de años, cerca del valor real (13.800).</p>' },

          { id: 'astro-5-04', type: 'tf', q: 'Big Bang. Marcá V o F.',
            statements: [
              { t: 'El Big Bang fue una explosión en un punto del espacio vacío.', ok: false, why: 'Fue la expansión del espacio mismo, en todas partes a la vez; no hay un centro.' },
              { t: 'El fondo cósmico de microondas es una de las pruebas del Big Bang.', ok: true, why: 'Es la luz del universo temprano, enfriada a 2,725 K por la expansión.' },
              { t: 'Las galaxias lejanas se alejan más rápido que las cercanas.', ok: true, why: 'Es la ley de Hubble-Lemaître.' },
              { t: 'La edad del universo se estima en ~13.800 millones de años.', ok: true, why: 'Principalmente por el CMB (misión Planck) y la expansión.' },
              { t: 'Se sabe con certeza qué es la materia oscura.', ok: false, why: 'Se detecta por su gravedad, pero su naturaleza sigue siendo desconocida.' },
              { t: 'La Galaxia de Andrómeda se aleja de nosotros por la expansión.', ok: false, why: 'Se acerca (~110 km/s): a escala local domina la gravedad. Chocaría con la Vía Láctea en ~4.500 millones de años.' }
            ],
            explain: '<p>La expansión domina a grandes escalas; dentro de grupos de galaxias (y dentro de vos) gana la gravedad u otras fuerzas, así que nada "se estira" a nivel local.</p>' },

          { id: 'astro-5-05', type: 'classify', q: 'Clasificá cada galaxia según su tipo.',
            cats: ['Espiral', 'Elíptica', 'Irregular'],
            items: [
              { t: 'Vía Láctea', c: 0, why: 'Espiral barrada.' },
              { t: 'Andrómeda (M31)', c: 0, why: 'Espiral grande del Grupo Local.' },
              { t: 'Gran Nube de Magallanes', c: 2, why: 'Irregular (con una barra), satélite de la Vía Láctea.' },
              { t: 'Pequeña Nube de Magallanes', c: 2, why: 'Irregular enana.' },
              { t: 'M87 (Virgo)', c: 1, why: 'Elíptica gigante; su agujero negro fue el primero fotografiado (EHT, 2019).' }
            ],
            explain: '<p>Las espirales tienen gas y forman estrellas (brazos azulados); las elípticas tienen estrellas viejas y poco gas.</p>' },

          { id: 'astro-5-06', type: 'mc', q: '¿Por qué los astrónomos creen que existe la <b>materia oscura</b>?',
            options: [
              { t: 'Porque las estrellas en las afueras de las galaxias giran demasiado rápido para la masa que vemos.', ok: true, why: 'Curvas de rotación planas (Vera Rubin, años 70), además de lentes gravitacionales y el CMB.' },
              { t: 'Porque hay regiones del cielo sin estrellas.', ok: false, why: 'Las zonas oscuras de la Vía Láctea son nubes de polvo, materia común.' },
              { t: 'Porque los agujeros negros son oscuros.', ok: false, why: 'Los agujeros negros son materia común colapsada y no alcanzan para explicar el efecto.' },
              { t: 'Porque el universo se expande cada vez más rápido.', ok: false, why: 'Eso se atribuye a la energía oscura, que es otra cosa.' }
            ],
            explain: '<p>Materia oscura (atrae, ~27 %) y energía oscura (acelera la expansión, ~68 %) son cosas distintas; las dos tienen nombre de "no sabemos qué es".</p>' },

          { id: 'astro-5-07', type: 'order', q: 'Ordená de menor a mayor escala.',
            lines: ['Tierra', 'Sistema solar', 'Vía Láctea', 'Grupo Local', 'Supercúmulo de Laniakea', 'Universo observable'],
            explain: '<p>El Grupo Local incluye la Vía Láctea, Andrómeda, la galaxia del Triángulo y decenas de galaxias enanas.</p>' },

          { id: 'astro-5-08', type: 'mc', q: 'El universo tiene 13.800 millones de años. ¿Cómo puede ser que el radio del universo <b>observable</b> sea ~46.000 millones de años luz?',
            options: [
              { t: 'Porque mientras la luz viajaba el espacio se siguió expandiendo, y hoy esas fuentes están más lejos.', ok: true, why: 'Distancia comóvil actual mayor que el tiempo de viaje × c.' },
              { t: 'Porque la luz viajaba más rápido al principio.', ok: false, why: 'La velocidad de la luz local es siempre la misma.' },
              { t: 'Porque es un error de medición.', ok: false, why: 'Es una consecuencia directa del modelo y de las mediciones.' },
              { t: 'Porque las galaxias se mueven más rápido que la luz por el espacio.', ok: false, why: 'Nada se mueve más rápido que la luz a través del espacio; lo que crece es el espacio entre ellas.' }
            ],
            explain: '<p>Es una de las preguntas más típicas cuando explicás cosmología: separá "distancia cuando salió la luz", "tiempo de viaje" y "distancia hoy".</p>' }
        ]
      },

      /* ───────────────────────── 6 ───────────────────────── */
      {
        id: 'astro-6',
        title: 'Instrumentos, observación, misiones y datos abiertos',
        level: 2,
        req: ['astro-3', 'astro-4'],
        lesson: `<h4>Telescopios</h4>
<ul>
<li><b>Refractor</b> (lentes) y <b>reflector</b> (espejos). Los grandes son todos reflectores: un espejo se puede sostener por atrás y no tiene aberración cromática.</li>
<li>Lo importante es la <b>apertura D</b> (diámetro), no el aumento. Capacidad de juntar luz ∝ <b>D²</b>; resolución angular <code>θ ≈ 1,22 λ / D</code> (radianes).</li>
<li>Aumento = focal del objetivo / focal del ocular. Mucho aumento con poca apertura = imagen borrosa y oscura.</li>
<li>Para empezar: binoculares 7×50 o 10×50 y una app de mapa del cielo (Stellarium, gratis).</li>
</ul>
<h4>Por qué ir al espacio</h4>
<ul>
<li>La atmósfera es transparente al <b>visible</b> y a la <b>radio</b>, en parte al infrarrojo; bloquea rayos <b>gamma, X y casi todo el UV</b>. Para observarlos hay que salir de la atmósfera.</li>
<li>Además la turbulencia ("seeing") empasta las imágenes. La <b>óptica adaptativa</b> la corrige en tierra.</li>
</ul>
<h4>Observatorios y misiones (fechas verificadas al 2-dic-2026)</h4>
<table><tr><th>Misión</th><th>Qué hace</th></tr>
<tr><td><b>Hubble</b> (NASA/ESA, 1990)</td><td>Visible y UV en órbita baja.</td></tr>
<tr><td><b>James Webb</b> (NASA/ESA/CSA, lanzado 25-dic-2021)</td><td>Infrarrojo, en el punto L2 a ~1,5 millones de km. Galaxias tempranas, atmósferas de exoplanetas.</td></tr>
<tr><td><b>Gaia</b> (ESA, 2013–2025)</td><td>Posiciones, paralajes y movimientos de &gt;1.000 millones de estrellas.</td></tr>
<tr><td><b>Nancy Grace Roman</b> (NASA, lanzado 30-ago-2026 en Falcon Heavy)</td><td>Infrarrojo de campo amplio hacia L2: energía oscura y exoplanetas.</td></tr>
<tr><td><b>Artemis II</b> (NASA, 1 al 10 de abril de 2026)</td><td>Primer vuelo tripulado a la Luna desde 1972: sobrevuelo lunar con 4 astronautas en Orion (sin alunizaje).</td></tr>
<tr><td><b>Europa Clipper</b> (NASA, lanzada oct-2024)</td><td>Llega a Júpiter en 2030 para estudiar el océano de Europa.</td></tr>
<tr><td><b>JUICE</b> (ESA, lanzada abr-2023)</td><td>Lunas heladas de Júpiter; llegada prevista 2031.</td></tr>
<tr><td><b>Voyager 1 y 2</b> (NASA, 1977)</td><td>Los objetos humanos más lejanos; ya en el espacio interestelar.</td></tr>
<tr><td><b>Vera C. Rubin</b> (Chile, primeras imágenes jun-2025)</td><td>Relevamiento de todo el cielo austral cada pocas noches (LSST).</td></tr></table>
<h4>Argentina</h4>
<ul>
<li><b>CONAE</b>: satélites de observación de la Tierra <b>SAOCOM 1A (2018) y 1B (2020)</b>, radar en banda L; <b>SAC-D/Aquarius</b> (2011, con NASA). <b>SABIA-Mar</b> (con INVAP, para el mar argentino) está en ensayos y su lanzamiento se prevé para <b>2027</b> (dato de jul–sep 2026).</li>
<li>Observatorios: <b>Córdoba</b> (1871), <b>La Plata</b>, <b>CASLEO</b> (San Juan), Instituto Argentino de Radioastronomía, <b>Observatorio Pierre Auger</b> (rayos cósmicos, Malargüe) y la antena de espacio profundo de la ESA en Malargüe (DS3).</li>
</ul>
<h4>Datos abiertos para usar y citar</h4>
<ul>
<li><b>NASA Exoplanet Archive</b>: todos los exoplanetas confirmados (más de 6.000; la NASA anunció ese hito en septiembre de 2025).</li>
<li><b>JPL Horizons</b>: posiciones (efemérides) de planetas, lunas, asteroides y sondas.</li>
<li><b>MAST</b>: archivo de Hubble, Webb, TESS y otras.</li>
<li><b>ESA Gaia Archive</b>, <b>NASA Eyes on the Solar System</b> (3D), <b>APOD</b> (imagen astronómica del día), catálogo de imágenes de la CONAE.</li>
</ul>
<h4>Exoplanetas</h4>
<ul>
<li><b>Tránsito</b>: el brillo de la estrella baja un poquito cuando el planeta pasa adelante (Kepler, TESS). La caída ≈ (R_planeta / R_estrella)².</li>
<li><b>Velocidad radial</b>: la estrella "se bambolea" y su espectro se corre por Doppler (el primer exoplaneta de una estrella tipo Sol, 51 Pegasi b, 1995).</li>
<li><b>Imagen directa</b> y <b>microlentes</b> (Roman usará esta técnica).</li>
</ul>`,
        exercises: [
          { id: 'astro-6-01', type: 'mc', q: '¿Qué característica de un telescopio es la más importante para ver objetos débiles?',
            options: [
              { t: 'El diámetro (apertura) del espejo o lente.', ok: true, why: 'La luz que junta crece con D²; también mejora la resolución.' },
              { t: 'El aumento máximo.', ok: false, why: 'Un aumento alto sin apertura da una imagen borrosa y oscura. Es el gancho de venta de los telescopios malos.' },
              { t: 'El largo del tubo.', ok: false, why: 'El largo depende de la focal; no define cuánta luz junta.' },
              { t: 'El color del tubo.', ok: false, why: 'No influye.' }
            ],
            explain: '<p>Un telescopio es, antes que nada, un <b>balde para juntar luz</b>.</p>' },

          { id: 'astro-6-02', type: 'steps',
            q: 'Comparar telescopios por su apertura.',
            gen: (R) => {
              const a = R.pick([[6.5, 'James Webb (6,5 m)'], [8.4, 'Rubin (8,4 m)'], [2.4, 'Hubble (2,4 m)'], [2.15, 'CASLEO Jorge Sahade (2,15 m)']]);
              const b = R.pick([[0.007, 'ojo humano (7 mm)'], [0.114, 'telescopio aficionado (114 mm)'], [0.05, 'binocular de 50 mm']]);
              const ratio = Math.pow(a[0] / b[0], 2);
              const theta = 1.22 * 550e-9 / a[0] * 206265;
              return {
                q: `Compará el <b>${a[1]}</b> con un <b>${b[1]}</b>, en luz visible (λ = 550 nm).`,
                steps: [
                  { q: '¿Cuántas veces más luz junta el grande? (D₁/D₂)²', a: Math.round(ratio), tol: Math.max(1, Math.round(ratio * 0.01)), explain: `(${a[0]} / ${b[0]})² ≈ ${Math.round(ratio)}.` },
                  { q: 'Resolución del grande θ = 1,22·λ/D, en segundos de arco (1 rad = 206.265″)', a: +theta.toFixed(3), tol: 0.002, unit: '″', explain: `1,22 × 550×10⁻⁹ / ${a[0]} × 206.265 ≈ ${theta.toFixed(3)}″ (límite teórico; en tierra lo empeora la atmósfera si no hay óptica adaptativa).` }
                ]
              };
            },
            explain: '<p>Webb observa sobre todo en infrarrojo: con λ más larga su resolución real es peor que el número de este cálculo en visible.</p>' },

          { id: 'astro-6-03', type: 'classify', q: '¿Desde dónde conviene observar en cada banda?',
            cats: ['Se puede desde tierra', 'Hace falta ir al espacio'],
            items: [
              { t: 'Luz visible', c: 0, why: 'La atmósfera es transparente (aunque el espacio evita la turbulencia).' },
              { t: 'Ondas de radio', c: 0, why: 'Ventana de radio: radiotelescopios en tierra, como los del IAR o ALMA.' },
              { t: 'Rayos X', c: 1, why: 'La atmósfera los absorbe: Chandra, XMM-Newton.' },
              { t: 'Rayos gamma (fotones directos)', c: 1, why: 'Absorbidos: Fermi. En tierra solo se detectan indirectamente por las cascadas que producen.' },
              { t: 'Ultravioleta lejano', c: 1, why: 'La capa de ozono y el oxígeno lo bloquean.' },
              { t: 'Infrarrojo medio y lejano', c: 1, why: 'El vapor de agua lo absorbe y el calor ambiente lo contamina: Webb, Spitzer.' }
            ],
            explain: '<p>Algunas bandas de infrarrojo cercano sí pasan, sobre todo desde lugares altos y secos (por eso Atacama o los Andes).</p>' },

          { id: 'astro-6-04', type: 'match', q: 'Uní cada misión con su objetivo.',
            pairs: [
              { l: 'James Webb', r: 'Infrarrojo desde L2: primeras galaxias y atmósferas de exoplanetas' },
              { l: 'Gaia', r: 'Mapa 3D de más de mil millones de estrellas' },
              { l: 'Artemis II', r: 'Sobrevuelo tripulado de la Luna (abril de 2026)' },
              { l: 'Europa Clipper', r: 'Estudiar el océano bajo el hielo de una luna de Júpiter' },
              { l: 'SAOCOM', r: 'Radar argentino en banda L para observar la Tierra (humedad del suelo)' },
              { l: 'TESS', r: 'Buscar exoplanetas por tránsito en estrellas cercanas' }
            ],
            explain: '<p>Al explicar una misión, decí siempre: quién la hace, qué mide, desde dónde y qué pregunta responde.</p>' },

          { id: 'astro-6-05', type: 'steps',
            q: 'Método de tránsito: la caída de brillo ≈ (R_planeta / R_estrella)².',
            gen: (R) => {
              const p = R.pick([['un planeta como Júpiter', 71492], ['un planeta como la Tierra', 6371], ['un planeta como Neptuno', 24622]]);
              const s = R.pick([['una estrella como el Sol', 696340], ['una enana roja de 0,2 radios solares', 139268]]);
              const dep = Math.pow(p[1] / s[1], 2) * 100;
              return {
                q: `¿Cuánto baja el brillo cuando <b>${p[0]}</b> (R = ${p[1]} km) pasa delante de <b>${s[0]}</b> (R = ${s[1]} km)?`,
                steps: [
                  { q: 'Cociente R_planeta / R_estrella', a: +(p[1] / s[1]).toFixed(4), tol: 0.0005, explain: `${p[1]} / ${s[1]} ≈ ${(p[1] / s[1]).toFixed(4)}.` },
                  { q: 'Caída de brillo en porcentaje', a: +dep.toFixed(3), tol: Math.max(0.002, +(dep * 0.02).toFixed(3)), unit: '%', explain: `(${(p[1] / s[1]).toFixed(4)})² × 100 ≈ ${dep.toFixed(3)} %.` }
                ]
              };
            },
            explain: '<p>Una Tierra frente al Sol produce una caída de ~0,008 %: por eso hace falta un telescopio espacial. Frente a una enana roja la señal es mucho mayor (ej. el sistema TRAPPIST-1).</p>' },

          { id: 'astro-6-06', type: 'mc', q: 'Querés hacer una app que muestre dónde está Marte cualquier día de 2027. ¿Qué fuente de datos usás?',
            options: [
              { t: 'JPL Horizons (efemérides de la NASA).', ok: true, why: 'Da posiciones calculadas de planetas, lunas, asteroides y sondas para cualquier fecha y lugar.' },
              { t: 'NASA Exoplanet Archive.', ok: false, why: 'Tiene planetas de otras estrellas, no posiciones del sistema solar.' },
              { t: 'APOD.', ok: false, why: 'Es una imagen por día con explicación; sirve para divulgar, no para posiciones.' },
              { t: 'El catálogo de imágenes de SAOCOM.', ok: false, why: 'SAOCOM mira la Tierra, no el cielo.' }
            ],
            explain: '<p>Siempre citá la fuente y la fecha de consulta en la app: "Posiciones: JPL Horizons, consultado el ...".</p>' },

          { id: 'astro-6-07', type: 'tf', q: 'Marcá V o F (datos al 2-dic-2026).',
            statements: [
              { t: 'Artemis II alunizó en abril de 2026.', ok: false, why: 'Fue un sobrevuelo: no entró en órbita lunar ni alunizó. Despegó el 1 y amerizó el 10 de abril de 2026.' },
              { t: 'El telescopio Roman se lanzó en agosto de 2026, antes de lo comprometido.', ok: true, why: 'Despegó el 30-ago-2026 en un Falcon Heavy; el compromiso era mayo de 2027.' },
              { t: 'El James Webb orbita la Tierra a 600 km como el Hubble.', ok: false, why: 'Está en torno al punto L2, a ~1,5 millones de km; el Hubble sí está en órbita baja.' },
              { t: 'SABIA-Mar ya está en órbita.', ok: false, why: 'Según la CONAE y la prensa (jul–sep 2026), está en ensayos ambientales y se lanzaría en 2027.' },
              { t: 'Las Voyager se lanzaron en 1977 y siguen enviando datos.', ok: true, why: 'Con instrumentos apagándose de a poco para ahorrar energía (estado de cada instrumento: a verificar en el sitio de la NASA).' }
            ],
            explain: '<p>Las fechas de misiones cambian seguido: antes de explicarlas en público, revisá la página oficial y decí la fecha de tu dato.</p>' },

          { id: 'astro-6-08', type: 'classify', q: '¿Qué método de detección de exoplanetas describe cada frase?',
            cats: ['Tránsito', 'Velocidad radial', 'Imagen directa'],
            items: [
              { t: 'El brillo de la estrella baja periódicamente', c: 0, why: 'El planeta tapa parte del disco.' },
              { t: 'Las líneas del espectro se corren al azul y al rojo con un período', c: 1, why: 'Efecto Doppler por el bamboleo de la estrella.' },
              { t: 'Se tapa la luz de la estrella con un coronógrafo y se fotografía el planeta', c: 2, why: 'Funciona mejor con planetas grandes, jóvenes y lejos de su estrella.' },
              { t: 'Da el radio del planeta', c: 0, why: 'Por la profundidad del tránsito.' },
              { t: 'Da la masa mínima del planeta', c: 1, why: 'Por la amplitud del bamboleo.' },
              { t: 'Lo usaron Kepler y TESS', c: 0, why: 'Telescopios espaciales de tránsitos.' }
            ],
            explain: '<p>Combinando tránsito (radio) y velocidad radial (masa) se obtiene la <b>densidad</b>: así se distingue un planeta rocoso de uno gaseoso.</p>' }
        ]
      },

      /* ───────────────────────── 7 ───────────────────────── */
      {
        id: 'astro-7',
        title: 'Explicar el espacio: preguntas a desarrollar',
        level: 3,
        req: ['astro-2', 'astro-5', 'astro-6'],
        lesson: `<p>Saber astronomía es poder <b>explicarla bien</b>. Cada consigna tiene <b>rúbrica</b> y <b>respuesta modelo</b>: corrige la IA o te autoevaluás.</p>
<h4>Cómo explicar un tema de espacio</h4>
<ol>
<li><b>Respuesta directa</b> en la primera oración.</li>
<li>Una <b>analogía o escala</b> (pelota, globo, minutos luz).</li>
<li><b>Un dato concreto</b> con su fuente y fecha si es de una misión.</li>
<li><b>Desarmá el mito</b> que la otra persona probablemente tiene.</li>
<li>Decí lo que <b>no se sabe</b>: también es ciencia.</li>
</ol>`,
        exercises: [
          E('01', 'Explicale a alguien de 12 años por qué hace más calor en verano. Tiene que quedar claro por qué no es la distancia al Sol.',
            [
              'Nombra la inclinación del eje terrestre (~23,4°) como causa',
              'Explica los dos efectos: Sol más alto (rayos más concentrados) y días más largos',
              'Desarma el mito de la distancia con un argumento (hemisferios opuestos o perihelio en enero)',
              'Usa una analogía concreta (linterna inclinada, etc.)',
              'Lenguaje adecuado para la edad, sin errores'
            ],
            `<p>Hace calor en verano porque <b>el eje de la Tierra está inclinado</b> (unos 23 grados) y, durante una parte del año, nuestro hemisferio queda "mirando" más hacia el Sol.</p>
<p>Eso hace dos cosas: el Sol del mediodía <b>sube mucho más alto</b> y los días son <b>más largos</b>. Probá con una linterna: si apuntás derecho al piso, hace un círculo chiquito y muy brillante; si la inclinás, la luz se desparrama en una mancha grande y más débil. En verano el Sol nos "apunta derecho".</p>
<p>¿Y la distancia? La Tierra está más <b>cerca</b> del Sol a principios de <b>enero</b>. En Argentina es verano, pero en España, en esa misma fecha, es pleno invierno. Si la distancia fuera la causa, los dos lugares tendrían verano juntos.</p>`,
            ['Causa → dos efectos → analogía → mito desarmado.']),

          E('02', '¿Por qué no hay un eclipse de Sol cada luna nueva? Explicalo sin fórmulas.',
            [
              'Dice que en luna nueva la Luna está entre el Sol y la Tierra',
              'Explica que la órbita de la Luna está inclinada ~5° respecto de la de la Tierra',
              'Explica que la sombra pasa por arriba o por abajo salvo cuando la luna nueva cae cerca de un nodo',
              'Menciona las temporadas de eclipses (~cada 6 meses)',
              'Distingue que el eclipse total se ve en una franja angosta'
            ],
            `<p>En cada luna nueva la Luna pasa entre la Tierra y el Sol, pero casi siempre <b>pasa un poco por arriba o por abajo</b>: su órbita está inclinada unos <b>5 grados</b> respecto de la órbita de la Tierra. Pensá en dos aros de hula-hula cruzados: solo se tocan en dos puntos (los <b>nodos</b>).</p>
<p>Solo cuando la luna nueva cae cerca de uno de esos cruces la sombra de la Luna toca la Tierra. Eso pasa en <b>temporadas de eclipses</b>, aproximadamente cada seis meses, y por eso hay al menos dos eclipses de Sol por año (muchos parciales). Además, la sombra total es chica: el eclipse total solo se ve en una <b>franja de unos cientos de km</b>; en Argentina lo vimos en 2019 (Cuyo) y 2020 (Norpatagonia).</p>`),

          E('03', 'Alguien te dice: "Las estrellas que vemos ya están todas muertas". ¿Qué le respondés?',
            [
              'Explica que la luz tarda en llegar y vemos el pasado (año luz)',
              'Da distancias típicas de estrellas visibles (decenas a cientos o pocos miles de años luz)',
              'Compara con la vida de las estrellas (millones a miles de millones de años)',
              'Concluye que casi todas siguen existiendo; a lo sumo alguna masiva podría haber explotado',
              'Tono respetuoso y claro'
            ],
            `<p>Tiene una parte de razón: la luz tarda en llegar, así que <b>vemos las estrellas como eran en el pasado</b>. Sirio está a ~8,6 años luz: la vemos como era hace 8,6 años.</p>
<p>Pero casi todas las estrellas que se ven a simple vista están a <b>decenas o cientos de años luz</b> (unas pocas, a miles), y una estrella vive <b>millones o miles de millones de años</b>. Que una se haya muerto justo en los últimos cientos de años es muy improbable. La excepción posible son las supergigantes como <b>Betelgeuse</b> (~550 años luz, distancia incierta), que algún día explotará como supernova, pero lo más probable es que hoy siga ahí.</p>
<p>Donde sí la frase aplica es con galaxias lejanas: las vemos como eran hace miles de millones de años.</p>`),

          E('04', 'Explicá qué es el Big Bang y nombrá al menos dos pruebas, desarmando la idea de "una explosión en un punto".',
            [
              'Define el Big Bang como la expansión de un universo temprano muy caliente y denso hace ~13.800 millones de años',
              'Aclara que el espacio mismo se expande y no hay centro (analogía del globo o del pan con pasas)',
              'Prueba 1: expansión/corrimiento al rojo (Hubble-Lemaître)',
              'Prueba 2: fondo cósmico de microondas (~2,7 K)',
              'Prueba 3 o aclaración: abundancia de H y He, o qué no explica (qué hubo "antes")'
            ],
            `<p>El <b>Big Bang</b> es el modelo según el cual hace unos <b>13.800 millones de años</b> el universo estaba muchísimo más caliente y denso, y desde entonces se <b>expande y se enfría</b>.</p>
<p>No fue una explosión en un lugar del espacio: <b>es el espacio mismo el que se estira</b>, en todas partes a la vez. Imaginá un pan con pasas leudando: cada pasa ve que las demás se alejan, y las más lejanas se alejan más rápido. Ninguna pasa es el centro.</p>
<p><b>Pruebas:</b> 1) las galaxias se alejan con una velocidad proporcional a su distancia (<b>Hubble-Lemaître</b>, corrimiento al rojo); 2) el <b>fondo cósmico de microondas</b>, un "resplandor" que llega de todas las direcciones a 2,7 K, es la luz de cuando el universo tenía ~380.000 años; 3) la proporción de <b>hidrógeno y helio</b> (~3 a 1 en masa) coincide con lo que predice el modelo.</p>
<p>Lo que el modelo no explica es qué pasó "antes" o en el primer instante: eso sigue abierto.</p>`),

          E('05', 'Explicá el diagrama HR a alguien que lo ve por primera vez y qué nos dice sobre la vida de una estrella como el Sol.',
            [
              'Explica los ejes (temperatura/color decreciente hacia la derecha; luminosidad hacia arriba)',
              'Describe la secuencia principal y que ahí las estrellas fusionan hidrógeno',
              'Ubica gigantes/supergigantes y enanas blancas y por qué están ahí (radio)',
              'Relaciona con la evolución del Sol (secuencia principal → gigante roja → enana blanca)',
              'Menciona que la masa determina el lugar y el destino'
            ],
            `<p>El diagrama <b>Hertzsprung-Russell</b> es un gráfico con la <b>temperatura</b> (o el color) en el eje horizontal —ojo, las calientes y azules van a la <b>izquierda</b>— y la <b>luminosidad</b> en el vertical.</p>
<p>Si ponés miles de estrellas, la mayoría cae en una diagonal: la <b>secuencia principal</b>. Son estrellas que fusionan hidrógeno en el núcleo; arriba a la izquierda están las masivas, calientes y luminosas, y abajo a la derecha las enanas rojas. Arriba a la derecha están las <b>gigantes y supergigantes</b>: frías pero enormes, por eso brillan mucho. Abajo a la izquierda, las <b>enanas blancas</b>: calientes pero del tamaño de la Tierra.</p>
<p>El Sol está en el medio de la secuencia principal (G2). Cuando se le acabe el hidrógeno del núcleo, dentro de ~5.000 millones de años, se inflará como <b>gigante roja</b> (se moverá hacia arriba a la derecha), expulsará sus capas como nebulosa planetaria y terminará como <b>enana blanca</b>. La <b>masa</b> es lo que decide dónde empieza y cómo termina cada estrella.</p>`),

          E('06', 'Explicá qué fue Artemis II, por qué importa y qué viene después. Citá fechas.',
            [
              'Fecha y tipo de misión: 1 al 10 de abril de 2026, sobrevuelo tripulado sin alunizaje',
              'Tripulación (Wiseman, Glover, Koch, Hansen) o al menos que eran 4 y uno canadiense',
              'Por qué importa: primer vuelo tripulado más allá de la órbita baja desde Apolo 17 (1972); prueba de SLS y Orion',
              'Menciona algún resultado o problema concreto (escudo térmico, sistemas de soporte vital)',
              'Qué sigue: Artemis III y el objetivo de alunizar cerca del polo sur, aclarando que las fechas pueden cambiar'
            ],
            `<p><b>Artemis II</b> fue el primer vuelo tripulado hacia la Luna desde <b>Apolo 17 (1972)</b>. Despegó el <b>1 de abril de 2026</b> desde el Centro Espacial Kennedy en el cohete <b>SLS</b>, con <b>Reid Wiseman, Victor Glover, Christina Koch y Jeremy Hansen</b> (este último de la agencia canadiense) en la nave <b>Orion</b>. Rodeó la Luna el 6 de abril sin entrar en órbita ni alunizar y <b>amerizó el 10 de abril</b> en el Pacífico.</p>
<p>Importa porque fue la <b>prueba con personas</b> de todo el sistema: soporte vital, navegación, comunicaciones y el escudo térmico en una reentrada a ~40.000 km/h. Según los informes posteriores, el escudo térmico se comportó mucho mejor que en Artemis I, y hubo problemas menores (una línea de ventilación del baño que se congeló) que se están analizando.</p>
<p>Lo que sigue es <b>Artemis III</b>, con el objetivo de volver a alunizar, cerca del <b>polo sur lunar</b>, donde hay hielo de agua en cráteres en sombra permanente. Su fecha y su perfil exacto dependen de los módulos de alunizaje comerciales: conviene consultarlo en nasa.gov antes de darlo como dato.</p>`),

          E('07', 'Querés armar una actividad o una app de divulgación con datos abiertos de astronomía. ¿Qué fuentes usarías y cómo las citarías? Proponé un ejemplo concreto.',
            [
              'Propone una actividad o app concreta con un público definido',
              'Nombra al menos dos fuentes reales y adecuadas (JPL Horizons, Exoplanet Archive, MAST, Gaia, APOD, CONAE)',
              'Explica qué dato saca de cada una',
              'Dice cómo citaría (fuente + fecha de consulta) y diferencia dato en vivo de descargado',
              'Reconoce alguna limitación'
            ],
            `<p>Haría <b>"Mundos de otras estrellas"</b>, una página para secundaria que muestra exoplanetas reales en un diagrama tamaño vs. temperatura y deja comparar cada uno con la Tierra.</p>
<ul>
<li><b>NASA Exoplanet Archive</b>: radio, masa, período y temperatura de equilibrio de los planetas confirmados (más de 6.000 desde septiembre de 2025). Bajaría una tabla en CSV y la actualizaría cada mes.</li>
<li><b>Gaia (ESA)</b>: distancia y posición de la estrella para ubicarla en un mapa del cielo.</li>
<li><b>APOD</b> o <b>MAST</b> (imágenes de Webb): ilustraciones reales cuando existan; si no, aclararía que es una ilustración artística.</li>
</ul>
<p>Al pie: "Datos: NASA Exoplanet Archive (descargado el 2-dic-2026) y ESA Gaia DR3". Limitaciones: muchos planetas solo tienen radio o solo masa, así que la "densidad" no siempre se puede calcular, y lo diría en pantalla.</p>`),

          E('08', '¿Por qué los telescopios más grandes del mundo se instalan en montañas desérticas (Atacama, los Andes) y otros se mandan al espacio?',
            [
              'Explica la absorción atmosférica (UV, X, gamma; IR por vapor de agua)',
              'Explica la turbulencia (seeing) y la ventaja de la altura y el aire estable',
              'Menciona cielo seco, despejado y sin contaminación lumínica',
              'Dice qué ventaja tiene el espacio y qué ventaja tiene la tierra (tamaño, costo, mantenimiento)',
              'Da al menos un ejemplo real de cada caso'
            ],
            `<p>La atmósfera es el principal obstáculo. <b>Absorbe</b> los rayos gamma, X y casi todo el ultravioleta, y el <b>vapor de agua</b> absorbe gran parte del infrarrojo; además, la <b>turbulencia</b> hace titilar las estrellas y empasta las imágenes.</p>
<p>En una montaña alta y desértica como <b>Atacama</b> o los <b>Andes argentinos</b> (CASLEO en San Juan) hay menos atmósfera arriba, aire muy seco y estable, muchas noches despejadas y poca contaminación lumínica. Ahí están telescopios enormes como el <b>Observatorio Vera Rubin</b> (8,4 m) o el radiotelescopio <b>ALMA</b>. En tierra se pueden hacer espejos más grandes, más baratos y fáciles de mantener, y la <b>óptica adaptativa</b> corrige buena parte de la turbulencia.</p>
<p>Al espacio se va cuando hace falta ver lo que la atmósfera bloquea o lograr estabilidad extrema: el <b>James Webb</b> (infrarrojo, a 1,5 millones de km), <b>Chandra</b> (rayos X) o <b>Roman</b> (lanzado en agosto de 2026). El costo es que son mucho más caros y casi no se pueden reparar.</p>`)
        ]
      }
    ],
    exam: {
      title: 'Simulacro de astronomía',
      minutes: 35,
      pick: 15,
      types: ['mc', 'tf', 'match', 'classify', 'order', 'steps'],
      note: 'Mezcla de conceptos del cielo, el sistema solar, las estrellas, la cosmología y las misiones, con algunos cálculos cortos.'
    }
  });
})();
