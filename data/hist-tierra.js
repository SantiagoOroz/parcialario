/* Historia · La Tierra y la vida antes de la historia escrita: tiempo profundo, origen de la vida, extinciones,
   evolución humana y clima del pasado. Se conecta con Biología (evolución), Geofísica (tectónica) y Astronomía. */
UTN.addSubject({
  id: 'hist-tierra',
  name: 'Historia de la Tierra y de la vida',
  short: 'Historia de la Tierra',
  color: 'hist',
  blurb: '4.540 millones de años en perspectiva: cómo se formó el planeta, cómo apareció y cambió la vida, las grandes extinciones y el origen de nuestra especie.',
  stages: [
  {
    id: 'ht-1', title: 'Tiempo profundo: la escala geológica', level: 1, req: [],
    lesson: `
<p>La dificultad con la historia de la Tierra es la <b>escala</b>: millones de años no significan nada para la intuición. Primero, los números grandes:</p>
<table>
<tr><th>Hecho</th><th>Hace…</th></tr>
<tr><td>Big Bang (origen del universo)</td><td>~13.800 millones de años (Ma)</td></tr>
<tr><td>Formación del Sol y la Tierra</td><td>~4.600 y ~4.540 Ma</td></tr>
<tr><td>Primeras evidencias de vida</td><td>~3.500 Ma (o algo antes)</td></tr>
<tr><td>Explosión cámbrica: aparecen casi todos los grupos de animales</td><td>~540 Ma</td></tr>
<tr><td>Extinción de los dinosaurios (no aves)</td><td>66 Ma</td></tr>
<tr><td>Homo sapiens</td><td>~300.000 años</td></tr>
<tr><td>Escritura</td><td>~5.200 años</td></tr>
</table>
<h3>La escala de tiempo geológico</h3>
<p>Los geólogos dividen la historia del planeta en <b>eones</b>, eras y períodos, según cambios que quedaron en las rocas y los fósiles. Los eones son: <b>Hádico</b> (planeta recién formado), <b>Arcaico</b> (primera vida, solo microbios), <b>Proterozoico</b> (aparece el oxígeno y las células complejas) y <b>Fanerozoico</b> (desde hace ~540 Ma: vida visible, animales y plantas).</p>
<p>El Fanerozoico tiene tres eras: <b>Paleozoico</b> (~540–252 Ma: peces, primeras plantas y animales terrestres), <b>Mesozoico</b> (252–66 Ma: dinosaurios) y <b>Cenozoico</b> (66 Ma–hoy: mamíferos, y al final, nosotros).</p>
<h3>El calendario cósmico de la Tierra</h3>
<p>Si los 4.540 millones de años fueran <b>un año</b>, cada día serían unos 12,4 millones de años. La vida aparece en marzo, los animales recién a mediados de noviembre, los dinosaurios se extinguen el 26 de diciembre, Homo sapiens aparece a las <b>23:25 del 31 de diciembre</b> y toda la historia escrita ocupa los <b>últimos 36 segundos</b>.</p>`,
    exercises: [
      { id: 'ht1-01', type: 'order', q: 'Ordená de más antiguo a más reciente.',
        lines: ['Formación de la Tierra', 'Primeras evidencias de vida (microbios)', 'Gran Oxidación: aparece oxígeno en la atmósfera', 'Explosión cámbrica', 'Primeros dinosaurios', 'Extinción de los dinosaurios no avianos', 'Aparición de Homo sapiens'],
        explain: '4.540 Ma · ~3.500 Ma · ~2.400 Ma · ~540 Ma · ~230 Ma · 66 Ma · ~0,3 Ma.' },
      { id: 'ht1-02', type: 'steps', q: 'Imaginá que toda la historia de la Tierra (<b>4.540 millones de años</b>) es un año calendario.',
        steps: [
          { q: '¿Cuántos millones de años representa un día? (redondeá a dos decimales)', a: 12.44, tol: 0.05, unit: 'Ma', hint: '4540 ÷ 365', explain: '4540 ÷ 365 ≈ 12,44 Ma por día.' },
          { q: 'Los dinosaurios se extinguieron hace 66 Ma. ¿Cuántos días antes del final del año fue?', a: 5.3, tol: 0.15, unit: 'días', hint: '66 ÷ 12,44', explain: '66 ÷ 12,44 ≈ 5,3 días: el 26 de diciembre.' },
          { q: 'Homo sapiens apareció hace 0,3 Ma. ¿Cuántos minutos antes de la medianoche del 31/12?', a: 34.7, tol: 0.6, unit: 'min', hint: '(0,3 ÷ 12,44) · 1440 minutos que tiene un día', explain: '0,3 ÷ 12,44 ≈ 0,0241 días · 1440 ≈ 34,7 minutos: a las 23:25.' }
        ],
        explain: 'Pasar a una escala conocida (un año) es la mejor forma de sentir el tiempo profundo.' },
      { id: 'ht1-03', type: 'match', q: 'Uní cada era con lo que la caracteriza.',
        pairs: [
          { l: 'Paleozoico', r: 'Peces, primeras plantas y animales en tierra firme' },
          { l: 'Mesozoico', r: 'Dinosaurios' },
          { l: 'Cenozoico', r: 'Diversificación de los mamíferos y aparición de los humanos' },
          { l: 'Proterozoico (eón)', r: 'Oxígeno en la atmósfera y primeras células complejas' }
        ],
        explain: 'Los límites entre eras están marcados por grandes extinciones: 252 Ma y 66 Ma.' },
      { id: 'ht1-04', type: 'mc', q: '¿Durante cuánto de la historia de la Tierra hubo <b>solo vida microscópica</b>?',
        options: [
          { t: 'La mayor parte: unos 3.000 millones de años, hasta hace ~600 Ma.', ok: true, why: 'Los animales y plantas visibles son un capítulo reciente.' },
          { t: 'Muy poco: los animales aparecieron al poco tiempo de formarse el planeta.', ok: false, why: 'Hubo miles de millones de años solo de microbios.' },
          { t: 'Nunca hubo solo vida microscópica.', ok: false, why: 'La vida empezó siendo microbiana.' },
          { t: 'Unos 10.000 años.', ok: false, why: 'Es muchísimo más.' }
        ],
        explain: 'Desde ~3.500 Ma hasta ~600 Ma la Tierra fue un planeta de bacterias y otros microorganismos.' },
      { id: 'ht1-05', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'Los humanos y los dinosaurios no avianos nunca convivieron.', ok: true, why: 'Los separan unos 66 millones de años.' },
          { t: 'Toda la historia escrita ocupa una fracción ínfima de la historia de la Tierra.', ok: true, why: 'En el calendario de un año, son los últimos ~36 segundos.' },
          { t: 'La Tierra tiene unos 6.000 años.', ok: false, why: 'Las dataciones radiométricas dan ~4.540 millones de años.' },
          { t: 'El universo es más antiguo que la Tierra.', ok: true, why: '~13.800 Ma contra ~4.540 Ma.' }
        ],
        explain: 'La edad de la Tierra se mide con métodos radiométricos en rocas y meteoritos, con resultados que coinciden entre sí.' },
      { id: 'ht1-06', type: 'mc', q: '¿Cómo se sabe la edad de la Tierra?',
        options: [
          { t: 'Por datación radiométrica de las rocas más antiguas y de meteoritos, que se formaron junto con el sistema solar.', ok: true, why: 'Elementos radiactivos de vida media muy larga (como el uranio) funcionan como relojes.' },
          { t: 'Contando generaciones en textos antiguos.', ok: false, why: 'Los textos cubren solo unos miles de años.' },
          { t: 'Por la cantidad de sal acumulada en los océanos.', ok: false, why: 'Fue un intento de fines del siglo XIX que daba edades muchísimo menores.' },
          { t: 'Nadie lo sabe ni siquiera aproximadamente.', ok: false, why: 'Hay un consenso sólido: ~4.540 millones de años, con un margen de unos 50 Ma.' }
        ],
        explain: 'Es el mismo principio que el radiocarbono, pero con elementos que decaen mucho más lento.' }
    ]
  },
  {
    id: 'ht-2', title: 'Origen y primeras etapas de la vida', level: 2, req: ['ht-1'],
    lesson: `
<p>No se sabe exactamente <b>cómo</b> empezó la vida (es una pregunta abierta de la ciencia), pero sí bastante de <b>cuándo</b> y de <b>qué pasó después</b>.</p>
<ul>
<li><b>~3.500 Ma:</b> primeras evidencias firmes: <b>estromatolitos</b> (capas de roca formadas por comunidades de microbios). Todos los seres vivos actuales descienden de un ancestro común universal (LUCA).</li>
<li><b>~2.400 Ma: Gran Oxidación.</b> Las <b>cianobacterias</b> hacían fotosíntesis y liberaban oxígeno, que se fue acumulando en la atmósfera. Para muchos microbios fue veneno; para otros, una fuente de energía enorme.</li>
<li><b>~2.000 Ma: células eucariotas</b> (con núcleo). Según la teoría de la <b>endosimbiosis</b>, las mitocondrias y los cloroplastos eran bacterias que quedaron viviendo dentro de otra célula: por eso tienen su propio ADN.</li>
<li><b>~600–540 Ma:</b> organismos multicelulares grandes y, en la <b>explosión cámbrica</b>, aparecen casi todos los grandes grupos de animales (con ojos, caparazones, patas).</li>
<li><b>~470 Ma:</b> las plantas colonizan la tierra firme; <b>~375 Ma</b> peces de transición como <i>Tiktaalik</i> (aletas con huesos de "brazo") y, enseguida, los primeros vertebrados con patas.</li>
</ul>
<p>Idea clave: la vida transformó el planeta. El oxígeno que respirás y la capa de ozono que te protege existen porque hubo microbios haciendo fotosíntesis durante cientos de millones de años.</p>`,
    exercises: [
      { id: 'ht2-01', type: 'order', q: 'Ordená estos pasos de la historia de la vida.',
        lines: ['Primeros microbios (estromatolitos)', 'Las cianobacterias llenan de oxígeno la atmósfera', 'Aparecen las células con núcleo (eucariotas)', 'Explosión cámbrica de animales', 'Las plantas colonizan la tierra firme', 'Primeros vertebrados con patas'],
        explain: '~3.500 · ~2.400 · ~2.000 · ~540 · ~470 · ~375 millones de años.' },
      { id: 'ht2-02', type: 'mc', q: '¿Qué fue la <b>Gran Oxidación</b>?',
        options: [
          { t: 'La acumulación de oxígeno en la atmósfera producido por la fotosíntesis de cianobacterias, hace ~2.400 Ma.', ok: true, why: 'Cambió para siempre la química del planeta.' },
          { t: 'La oxidación del hierro de los barcos antiguos.', ok: false, why: 'Es un fenómeno a escala planetaria, no de objetos.' },
          { t: 'Un incendio global que terminó con los dinosaurios.', ok: false, why: 'Son hechos separados por más de 2.000 millones de años.' },
          { t: 'La aparición del oxígeno en el Big Bang.', ok: false, why: 'El oxígeno libre en el aire es producto de la vida.' }
        ],
        explain: 'Sin la Gran Oxidación no habría ni capa de ozono ni animales grandes que respiran oxígeno.' },
      { id: 'ht2-03', type: 'mc', q: 'Según la teoría de la endosimbiosis, ¿por qué las mitocondrias tienen su propio ADN?',
        options: [
          { t: 'Porque descienden de bacterias que quedaron viviendo dentro de otra célula.', ok: true, why: 'Su ADN circular se parece al de las bacterias.' },
          { t: 'Porque se lo copian al núcleo en cada división.', ok: false, why: 'El ADN mitocondrial es distinto del nuclear.' },
          { t: 'Porque son virus.', ok: false, why: 'Se parecen a bacterias, no a virus.' },
          { t: 'No tienen ADN propio.', ok: false, why: 'Sí tienen: por eso se usa el ADN mitocondrial para rastrear linajes maternos.' }
        ],
        explain: 'La endosimbiosis, propuesta por Lynn Margulis, hoy tiene muchísima evidencia a favor.' },
      { id: 'ht2-04', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'La ciencia ya sabe con certeza cómo empezó la vida.', ok: false, why: 'Hay hipótesis bien fundadas, pero es una pregunta abierta.' },
          { t: 'Todos los seres vivos actuales comparten un ancestro común.', ok: true, why: 'Lo muestra el código genético compartido.' },
          { t: 'El oxígeno de la atmósfera es producto de seres vivos.', ok: true, why: 'Viene de la fotosíntesis.' },
          { t: 'Los animales aparecieron antes que las bacterias.', ok: false, why: 'Las bacterias son miles de millones de años más antiguas.' }
        ],
        explain: 'Separar lo que se sabe de lo que todavía se investiga es parte de entender bien la ciencia.' },
      { id: 'ht2-05', type: 'match', q: 'Uní cada organismo o proceso con su importancia.',
        pairs: [
          { l: 'Estromatolitos', r: 'Evidencia más antigua y firme de vida' },
          { l: 'Cianobacterias', r: 'Liberaron el oxígeno de la atmósfera' },
          { l: 'Explosión cámbrica', r: 'Aparecen los grandes grupos de animales' },
          { l: 'Tiktaalik', r: 'Transición de peces a vertebrados terrestres' }
        ],
        explain: 'Cada uno marca un "antes y después" en la historia de la vida.' },
      { id: 'ht2-06', type: 'mc', q: 'La explosión cámbrica (~540 Ma) se llama "explosión" porque:',
        options: [
          { t: 'En pocos millones de años aparecen en el registro fósil casi todos los grandes grupos de animales.', ok: true, why: '"Pocos" en escala geológica: unas decenas de millones de años.' },
          { t: 'Hubo una explosión volcánica que creó la vida.', ok: false, why: 'Es un nombre metafórico.' },
          { t: 'Un asteroide dispersó vida por el planeta.', ok: false, why: 'No hay evidencia de eso.' },
          { t: 'Los animales explotaban al morir.', ok: false, why: 'No tiene que ver.' }
        ],
        explain: 'Influyeron el aumento del oxígeno, la aparición de depredadores y de partes duras que fosilizan bien.' }
    ]
  },
  {
    id: 'ht-3', title: 'Extinciones masivas y la era de los dinosaurios', level: 2, req: ['ht-1'],
    lesson: `
<p>Las especies se extinguen todo el tiempo (extinción "de fondo"). Pero cinco veces la Tierra perdió una enorme parte de su biodiversidad en poco tiempo geológico: las <b>cinco grandes extinciones</b>.</p>
<table>
<tr><th>Extinción</th><th>Hace</th><th>Causa probable</th></tr>
<tr><td>Ordovícico-Silúrico</td><td>~445 Ma</td><td>Glaciación y caída del nivel del mar</td></tr>
<tr><td>Devónico tardío</td><td>~372 Ma</td><td>Falta de oxígeno en los océanos, varias causas</td></tr>
<tr><td><b>Pérmico-Triásico</b> (la peor)</td><td>~252 Ma</td><td>Vulcanismo masivo en Siberia: calentamiento y acidificación. Murió ~90 % de las especies marinas.</td></tr>
<tr><td>Triásico-Jurásico</td><td>~201 Ma</td><td>Vulcanismo al abrirse el Atlántico</td></tr>
<tr><td><b>Cretácico-Paleógeno</b></td><td>66 Ma</td><td>Impacto de un asteroide de ~10 km en Chicxulub (México), más vulcanismo en la India</td></tr>
</table>
<p>Tras cada extinción, los sobrevivientes se diversifican y ocupan los lugares libres: la extinción de 66 Ma dejó el camino abierto a los <b>mamíferos</b>.</p>
<h3>Dinosaurios</h3>
<p>Vivieron unos 165 millones de años (~230–66 Ma). Las <b>aves son dinosaurios</b>: descienden de dinosaurios terópodos, por eso se habla de "dinosaurios no avianos" para los que se extinguieron. Argentina es clave en su estudio: en <b>Ischigualasto</b> (San Juan) están algunos de los más antiguos (<i>Eoraptor</i>, <i>Herrerasaurus</i>) y en Patagonia algunos de los más grandes (<i>Argentinosaurus</i>, <i>Giganotosaurus</i>).</p>
<h3>¿Una sexta extinción?</h3>
<p>Hoy las especies desaparecen muchísimo más rápido que la tasa de fondo. La causa principal es humana: <b>destrucción de hábitats</b>, sobreexplotación, especies invasoras, contaminación y cambio climático. En Tierra del Fuego, el castor introducido en 1946 es un ejemplo de especie invasora que transformó los bosques.</p>`,
    exercises: [
      { id: 'ht3-01', type: 'mc', q: '¿Cuál fue la extinción masiva más grave de la historia de la Tierra?',
        options: [
          { t: 'La del Pérmico-Triásico, hace ~252 Ma.', ok: true, why: 'Desapareció cerca del 90 % de las especies marinas.' },
          { t: 'La de los dinosaurios, hace 66 Ma.', ok: false, why: 'Es la más famosa, pero no la más grave.' },
          { t: 'La de la última glaciación.', ok: false, why: 'Hubo extinciones de megafauna, pero mucho menores.' },
          { t: 'La del Big Bang.', ok: false, why: 'No había vida.' }
        ],
        explain: 'Se la llama "la Gran Mortandad". Su causa principal fue un vulcanismo gigantesco en Siberia.' },
      { id: 'ht3-02', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'Las aves descienden de dinosaurios.', ok: true, why: 'Son dinosaurios terópodos sobrevivientes.' },
          { t: 'Un asteroide fue la causa principal de la extinción de hace 66 Ma.', ok: true, why: 'El cráter de Chicxulub y la capa de iridio en todo el mundo lo muestran; el vulcanismo pudo sumar.' },
          { t: 'Los mamíferos aparecieron después de la extinción de los dinosaurios.', ok: false, why: 'Ya existían desde el Triásico; lo que hicieron después fue diversificarse.' },
          { t: 'Ischigualasto, en San Juan, tiene algunos de los dinosaurios más antiguos conocidos.', ok: true, why: 'Unos 230 millones de años.' }
        ],
        explain: 'Las extinciones no solo destruyen: reorganizan quién domina los ecosistemas.' },
      { id: 'ht3-03', type: 'order', q: 'Ordená las cinco grandes extinciones.',
        lines: ['Ordovícico-Silúrico', 'Devónico tardío', 'Pérmico-Triásico', 'Triásico-Jurásico', 'Cretácico-Paleógeno'],
        explain: '~445 · ~372 · ~252 · ~201 · 66 millones de años.' },
      { id: 'ht3-04', type: 'classify', q: '¿Es una causa de la crisis de biodiversidad actual o no?', cats: ['Causa actual importante', 'No es causa actual'],
        items: [
          { t: 'Destrucción y fragmentación de hábitats (desmonte, urbanización)', c: 0, why: 'Es la causa número uno.' },
          { t: 'Especies invasoras, como el castor en Tierra del Fuego', c: 0, why: 'Alteran ecosistemas que no evolucionaron con ellas.' },
          { t: 'Impacto de un asteroide', c: 1, why: 'Fue la causa hace 66 Ma, no ahora.' },
          { t: 'Sobrepesca y caza', c: 0, why: 'Sobreexplotación de poblaciones.' },
          { t: 'Cambio climático', c: 0, why: 'Una causa creciente.' }
        ],
        explain: 'A diferencia de las cinco anteriores, la crisis actual tiene una causa principal que se puede cambiar: la actividad humana.' },
      { id: 'ht3-05', type: 'mc', q: '¿Por qué después de una extinción masiva suele haber una gran diversificación de especies?',
        options: [
          { t: 'Porque los sobrevivientes ocupan los nichos que quedaron libres y evolucionan en muchas direcciones.', ok: true, why: 'Así los mamíferos ocuparon los lugares de los dinosaurios.' },
          { t: 'Porque las extinciones crean especies nuevas directamente.', ok: false, why: 'Las especies nuevas surgen por evolución a partir de los sobrevivientes.' },
          { t: 'Porque vuelven las especies extinguidas.', ok: false, why: 'Una especie extinguida no vuelve.' },
          { t: 'No pasa: la vida se recupera sin cambios.', ok: false, why: 'Después de cada extinción el mundo vivo es distinto.' }
        ],
        explain: 'La recuperación tarda millones de años y produce comunidades nuevas.' },
      { id: 'ht3-06', type: 'match', q: 'Uní cada fósil o lugar con su dato.',
        pairs: [
          { l: 'Ischigualasto', r: 'Dinosaurios entre los más antiguos (~230 Ma)' },
          { l: 'Argentinosaurus', r: 'Uno de los animales terrestres más grandes conocidos' },
          { l: 'Chicxulub', r: 'Cráter del asteroide de hace 66 Ma' },
          { l: 'Trampas siberianas', r: 'Vulcanismo de la extinción del Pérmico' }
        ],
        explain: 'Argentina es uno de los países más importantes del mundo para la paleontología.' }
    ]
  },
  {
    id: 'ht-4', title: 'Evolución humana: de los primeros homininos a Homo sapiens', level: 2, req: ['ht-1'],
    lesson: `
<p>Los humanos <b>no descendemos del chimpancé</b>: compartimos con él un ancestro común que vivió hace unos <b>6–7 millones de años</b>. La evolución humana no es una escalera sino un <b>arbusto</b>: durante mucho tiempo convivieron varias especies humanas.</p>
<table>
<tr><th>Grupo</th><th>Hace</th><th>Qué lo distingue</th></tr>
<tr><td><i>Australopithecus</i> (ej. "Lucy")</td><td>~4–2 Ma</td><td>Caminaba erguido, cerebro pequeño</td></tr>
<tr><td><i>Homo habilis</i></td><td>~2,4 Ma</td><td>Herramientas de piedra simples</td></tr>
<tr><td><i>Homo erectus</i></td><td>~1,9 Ma</td><td>Cuerpo como el nuestro, primero en salir de África, usó el fuego</td></tr>
<tr><td>Neandertales</td><td>~400.000–40.000 años</td><td>Europa y Asia; enterraban muertos, adaptados al frío</td></tr>
<tr><td><b><i>Homo sapiens</i></b></td><td>~300.000 años</td><td>Surge en África (fósiles de Marruecos); arte, símbolos, comercio a distancia</td></tr>
</table>
<p>Primero vino el <b>bipedismo</b> y mucho después el cerebro grande. Hace ~60–70 mil años grupos de sapiens salieron de África y poblaron el mundo. Se cruzaron con neandertales y denisovanos: las personas no africanas tienen ~1–2 % de ADN neandertal.</p>
<p>Las diferencias visibles entre poblaciones humanas actuales son mínimas a nivel genético: hay más variación genética dentro de África que entre cualquier otra región del mundo.</p>`,
    exercises: [
      { id: 'ht4-01', type: 'mc', q: '¿Cuál es la relación entre los humanos y los chimpancés?',
        options: [
          { t: 'Compartimos un ancestro común que vivió hace unos 6–7 millones de años.', ok: true, why: 'Somos "primos", no descendientes.' },
          { t: 'Los humanos descienden de los chimpancés actuales.', ok: false, why: 'Los chimpancés también evolucionaron desde ese ancestro.' },
          { t: 'No tenemos ningún parentesco.', ok: false, why: 'Compartimos alrededor del 98–99 % del ADN.' },
          { t: 'Los chimpancés descienden de los humanos.', ok: false, why: 'Ninguno desciende del otro.' }
        ],
        explain: 'La pregunta "si venimos del mono, ¿por qué sigue habiendo monos?" se responde con esto: no venimos de ellos.' },
      { id: 'ht4-02', type: 'order', q: 'Ordená de más antiguo a más reciente.',
        lines: ['Ancestro común con los chimpancés', 'Australopithecus (Lucy)', 'Homo habilis', 'Homo erectus sale de África', 'Aparece Homo sapiens', 'Sapiens se dispersa fuera de África', 'Se extinguen los neandertales'],
        explain: '~6–7 Ma · ~3,2 Ma · ~2,4 Ma · ~1,8 Ma · ~300.000 años · ~60–70 mil años · ~40.000 años.' },
      { id: 'ht4-03', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'Durante miles de años convivieron varias especies humanas.', ok: true, why: 'Sapiens, neandertales, denisovanos y otras.' },
          { t: 'El cerebro grande apareció antes que caminar en dos pies.', ok: false, why: 'Fue al revés: Lucy caminaba erguida con un cerebro pequeño.' },
          { t: 'Muchas personas actuales llevan algo de ADN neandertal.', ok: true, why: 'Las de ascendencia no africana tienen ~1–2 %.' },
          { t: 'Homo sapiens surgió en Europa.', ok: false, why: 'Surgió en África.' }
        ],
        explain: 'La evolución humana es un arbusto con ramas que se cruzaron, no una línea recta.' },
      { id: 'ht4-04', type: 'match', q: 'Uní cada especie con su rasgo.',
        pairs: [
          { l: 'Australopithecus', r: 'Bípedo con cerebro pequeño' },
          { l: 'Homo habilis', r: 'Herramientas de piedra simples (olduvayenses)' },
          { l: 'Homo erectus', r: 'Primero en salir de África' },
          { l: 'Neandertal', r: 'Adaptado al frío de Europa' },
          { l: 'Homo sapiens', r: 'Arte, símbolos y poblamiento de todo el mundo' }
        ],
        explain: 'Cada especie muestra una combinación distinta de rasgos que hoy tenemos juntos.' },
      { id: 'ht4-05', type: 'mc', q: '¿Qué dice la genética sobre las diferencias entre poblaciones humanas actuales?',
        options: [
          { t: 'Son muy pequeñas; hay más variación genética dentro de África que entre el resto de las regiones.', ok: true, why: 'Porque los que salieron de África eran un grupo reducido.' },
          { t: 'Hay razas humanas biológicamente separadas.', ok: false, why: 'La variación es continua y no forma grupos separados.' },
          { t: 'Cada continente tiene una especie humana distinta.', ok: false, why: 'Todos somos Homo sapiens.' },
          { t: 'No se puede estudiar.', ok: false, why: 'Se estudia muy bien con ADN.' }
        ],
        explain: 'El color de piel y otros rasgos visibles dependen de muy pocos genes y son adaptaciones recientes (por ejemplo, a la radiación solar).' },
      { id: 'ht4-06', type: 'mc', q: 'Una persona dice: "La evolución es solo una teoría, no está probada". ¿Qué le responderías?',
        options: [
          { t: 'En ciencia, "teoría" es una explicación muy respaldada por evidencia; la evolución tiene evidencia fósil, genética y observada en vivo.', ok: true, why: 'Se observa, por ejemplo, en bacterias que se vuelven resistentes a antibióticos.' },
          { t: 'Tiene razón: es una suposición sin pruebas.', ok: false, why: 'Confunde "teoría" científica con "suposición".' },
          { t: 'La evolución solo se aplica a animales extintos.', ok: false, why: 'Ocurre hoy, en todos los seres vivos.' },
          { t: 'Nadie estudia la evolución desde Darwin.', ok: false, why: 'Es la base de toda la biología actual.' }
        ],
        explain: 'Como la teoría de la gravedad o la teoría celular: "teoría" no significa "duda".' }
    ]
  },
  {
    id: 'ht-5', title: 'Clima del pasado, glaciaciones y poblamiento del mundo', level: 2, req: ['ht-4'],
    lesson: `
<p>El clima de la Tierra cambió muchas veces. Saber cómo y a qué velocidad ayuda a entender el presente.</p>
<ul>
<li><b>Continentes en movimiento:</b> por la tectónica de placas, los continentes estuvieron unidos en <b>Pangea</b> (hace ~335–175 Ma). Sudamérica y África encajan como piezas de rompecabezas y tienen los mismos fósiles a ambos lados del Atlántico.</li>
<li><b>Glaciaciones:</b> en los últimos ~2,6 millones de años hubo ciclos de avance y retroceso del hielo. En el <b>último máximo glacial (~20.000 años)</b> el nivel del mar estaba ~120 m más bajo: Asia y América estaban unidas por <b>Beringia</b>. Tierra del Fuego estaba cubierta de glaciares: el Canal Beagle es un valle tallado por el hielo.</li>
<li><b>Holoceno</b> (desde hace ~11.700 años): un clima inusualmente estable. En ese período surgieron la agricultura y las ciudades.</li>
</ul>
<h3>Cómo se sabe</h3>
<p>Los <b>testigos de hielo</b> de la Antártida guardan burbujas de aire de hace 800.000 años; también se estudian sedimentos, polen fósil, corales y anillos de árboles.</p>
<h3>El poblamiento de América</h3>
<p>Fue el último continente (sin contar la Antártida) en ser poblado por humanos. Los primeros grupos llegaron desde Asia hace <b>al menos 15.000 años</b> (hay sitios más antiguos en debate). <b>Monte Verde</b>, en el sur de Chile, tiene unos 14.500 años, y en Patagonia y Tierra del Fuego hay ocupación humana desde hace más de 10.000 años.</p>
<p>El calentamiento actual es distinto de los cambios naturales por su <b>velocidad</b>: lo que antes llevaba miles de años ahora ocurre en décadas, y su causa principal son los gases de efecto invernadero emitidos por actividades humanas.</p>`,
    exercises: [
      { id: 'ht5-01', type: 'mc', q: '¿Por qué durante la última glaciación se pudo caminar de Asia a América?',
        options: [
          { t: 'Porque el nivel del mar estaba ~120 m más bajo y quedó tierra firme en el estrecho de Bering (Beringia).', ok: true, why: 'El agua estaba "guardada" en los glaciares.' },
          { t: 'Porque los continentes todavía estaban unidos en Pangea.', ok: false, why: 'Pangea se separó hace más de 100 millones de años.' },
          { t: 'Porque el océano Pacífico se congeló entero.', ok: false, why: 'Lo que pasó fue que bajó el nivel del mar.' },
          { t: 'Porque había un puente construido.', ok: false, why: 'Era un puente natural de tierra.' }
        ],
        explain: 'Más hielo en los continentes significa menos agua en los océanos.' },
      { id: 'ht5-02', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'El Canal Beagle es un valle tallado por glaciares.', ok: true, why: 'Durante las glaciaciones, el hielo cubría la región.' },
          { t: 'La agricultura surgió durante el último máximo glacial.', ok: false, why: 'Surgió en el Holoceno, con un clima más cálido y estable.' },
          { t: 'Los testigos de hielo antárticos guardan aire de cientos de miles de años.', ok: true, why: 'Hasta unos 800.000 años.' },
          { t: 'Que el clima haya cambiado antes de forma natural prueba que el cambio actual también es natural.', ok: false, why: 'La velocidad y la causa (emisiones humanas) son distintas.' }
        ],
        explain: 'El clima del pasado es la mejor referencia para entender cuán rápido y por qué cambia hoy.' },
      { id: 'ht5-03', type: 'order', q: 'Ordená cronológicamente.',
        lines: ['Pangea empieza a separarse', 'Comienzan los ciclos glaciales del Cuaternario', 'Último máximo glacial', 'Primeros humanos en América (al menos)', 'Comienza el Holoceno', 'Surge la agricultura en el Creciente Fértil'],
        explain: '~175 Ma · ~2,6 Ma · ~20.000 años · ~15.000 años · ~11.700 años · ~10.000 años.' },
      { id: 'ht5-04', type: 'mc', q: '¿Qué evidencia mostró que los continentes estuvieron unidos?',
        options: [
          { t: 'La forma de las costas que encajan, los mismos fósiles y rocas a ambos lados de los océanos.', ok: true, why: 'Por ejemplo, el reptil Mesosaurus aparece en Sudamérica y en África.' },
          { t: 'Mapas antiguos que los dibujaban juntos.', ok: false, why: 'Pangea es cientos de millones de años anterior a cualquier mapa.' },
          { t: 'Que todos los continentes tienen el mismo clima.', ok: false, why: 'No es así.' },
          { t: 'No hay evidencia, es una suposición.', ok: false, why: 'La tectónica de placas está medida hoy con GPS: los continentes se mueven unos cm por año.' }
        ],
        explain: 'Alfred Wegener lo propuso en 1912; la tectónica de placas explicó el mecanismo en los años 60.' },
      { id: 'ht5-05', type: 'match', q: 'Uní cada fuente con lo que permite reconstruir.',
        pairs: [
          { l: 'Testigos de hielo', r: 'Composición del aire y temperatura de hace miles de años' },
          { l: 'Polen fósil', r: 'Qué plantas crecían en un lugar' },
          { l: 'Anillos de árboles', r: 'Años secos y húmedos' },
          { l: 'Sedimentos marinos', r: 'Temperatura del océano y volumen de hielo' }
        ],
        explain: 'Combinando estas fuentes se reconstruye el clima con bastante precisión.' },
      { id: 'ht5-06', type: 'mc', q: '¿Por qué el clima estable del Holoceno fue clave para la historia humana?',
        options: [
          { t: 'Porque hizo posible la agricultura confiable, la vida sedentaria y, después, las ciudades.', ok: true, why: 'Con un clima impredecible, sembrar era una apuesta muy riesgosa.' },
          { t: 'Porque terminó con todas las enfermedades.', ok: false, why: 'No tiene relación directa.' },
          { t: 'Porque fue cuando aparecieron los humanos.', ok: false, why: 'Sapiens existía desde hacía ~290.000 años.' },
          { t: 'No tuvo importancia.', ok: false, why: 'Toda la historia escrita ocurre en el Holoceno.' }
        ],
        explain: 'La civilización entera se desarrolló en un período climático excepcionalmente estable: otra razón para preocuparse por cambiarlo rápido.' }
    ]
  }
  ],
  exam: {
    title: 'Autoevaluación: historia de la Tierra',
    minutes: 30,
    pick: 10,
    types: ['mc', 'tf', 'classify', 'match', 'order', 'steps'],
    note: 'Tiempo profundo, origen de la vida, extinciones, evolución humana y clima del pasado.'
  }
});
