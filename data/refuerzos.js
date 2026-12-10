/* Refuerzos: más ejercicios para temas que tenían muy pocos (se suman con UTN.addExercises, sin tocar los existentes). */

/* ---------- Química ---------- */
UTN.addExercises('cn-quim-2', [
  { id: 'cn-quim-2-02', type: 'tf', q: 'Marcá V o F.',
    statements: [
      { t: 'Que el agua se evapore es un cambio físico.', ok: true, why: 'Sigue siendo agua, en otro estado.' },
      { t: 'Disolver azúcar en agua es un cambio químico.', ok: false, why: 'El azúcar sigue siendo azúcar: si evaporás el agua, la recuperás.' },
      { t: 'Que un clavo se oxide es un cambio químico.', ok: true, why: 'Se forma óxido de hierro, una sustancia nueva.' },
      { t: 'Quemar madera es un cambio físico porque solo cambia de forma.', ok: false, why: 'La combustión forma CO₂, agua y cenizas: es químico.' }
    ],
    explain: 'Pregunta clave: ¿aparece una sustancia nueva? Si sí, es químico.' },
  { id: 'cn-quim-2-03', type: 'match', q: 'Uní cada cambio de estado con su ejemplo.',
    pairs: [
      { l: 'Fusión (sólido → líquido)', r: 'Hielo que se derrite' },
      { l: 'Condensación (gas → líquido)', r: 'Vidrio que se empaña en el baño' },
      { l: 'Sublimación (sólido → gas)', r: 'Hielo seco que "humea"' },
      { l: 'Solidificación (líquido → sólido)', r: 'Agua que se congela en un charco' }
    ],
    explain: 'Todos son cambios físicos: la sustancia no cambia, solo su estado.' },
  { id: 'cn-quim-2-04', type: 'classify', q: '¿Sustancia pura, mezcla homogénea o mezcla heterogénea?', cats: ['Sustancia pura', 'Mezcla homogénea', 'Mezcla heterogénea'],
    items: [
      { t: 'Agua destilada', c: 0, why: 'Una sola sustancia.' },
      { t: 'Agua con sal disuelta', c: 1, why: 'No se distinguen las partes.' },
      { t: 'Agua con arena', c: 2, why: 'Se ven las dos fases.' },
      { t: 'Aire', c: 1, why: 'Mezcla de gases uniforme.' },
      { t: 'Ensalada', c: 2, why: 'Se distinguen los componentes.' },
      { t: 'Oro de 24 quilates', c: 0, why: 'Oro prácticamente puro.' }
    ],
    explain: 'Las mezclas se separan con métodos físicos (filtrar, evaporar, decantar); las sustancias puras no.' },
  { id: 'cn-quim-2-05', type: 'mc', q: 'Al cocinar un huevo, la clara pasa de transparente a blanca y no vuelve atrás al enfriarse. ¿Qué tipo de cambio es?',
    options: [
      { t: 'Químico: las proteínas se desnaturalizan y cambian su estructura de forma irreversible.', ok: true, why: 'Cambio de color y propiedades que no se revierte.' },
      { t: 'Físico: solo cambia de estado.', ok: false, why: 'Si fuera solo un cambio de estado, se revertiría.' },
      { t: 'No hay ningún cambio.', ok: false, why: 'Cambian color, textura y propiedades.' },
      { t: 'Es una sublimación.', ok: false, why: 'No pasa de sólido a gas.' }
    ],
    explain: 'Cocinar es, en gran parte, química: desnaturalización, caramelización, reacción de Maillard (el dorado).' }
]);
UTN.addExercises('cn-quim-3', [
  { id: 'cn-quim-3-02', type: 'mc', q: '¿Qué indica el <b>número atómico</b> de un elemento?',
    options: [
      { t: 'La cantidad de protones en el núcleo: define qué elemento es.', ok: true, why: 'Todo átomo con 6 protones es carbono.' },
      { t: 'La cantidad de neutrones.', ok: false, why: 'Los neutrones pueden variar (isótopos).' },
      { t: 'La masa del átomo en gramos.', ok: false, why: 'Eso es otra cosa.' },
      { t: 'En qué año se descubrió.', ok: false, why: 'No.' }
    ],
    explain: 'La tabla periódica está ordenada por número atómico.' },
  { id: 'cn-quim-3-03', type: 'classify', q: '¿Metal o no metal?', cats: ['Metal', 'No metal'],
    items: [
      { t: 'Hierro', c: 0, why: 'Conductor, maleable.' },
      { t: 'Oxígeno', c: 1, why: 'Gas, no conduce.' },
      { t: 'Cobre', c: 0, why: 'Usado en cables por su conductividad.' },
      { t: 'Carbono', c: 1, why: 'Base de la química orgánica.' },
      { t: 'Sodio', c: 0, why: 'Metal alcalino muy reactivo.' },
      { t: 'Cloro', c: 1, why: 'Halógeno.' }
    ],
    explain: 'Los metales están a la izquierda y al centro de la tabla; los no metales, arriba a la derecha.' },
  { id: 'cn-quim-3-04', type: 'tf', q: 'Marcá V o F.',
    statements: [
      { t: 'Los gases nobles casi no reaccionan porque ya tienen su capa externa completa.', ok: true, why: 'Por eso se usan, por ejemplo, en carteles de neón o en lamparitas.' },
      { t: 'El agua totalmente pura conduce muy bien la electricidad.', ok: false, why: 'Conduce muy poco; el agua común conduce por las sales disueltas (y por eso es peligrosa con electricidad).' },
      { t: 'Los elementos de una misma columna (grupo) tienen propiedades parecidas.', ok: true, why: 'Tienen la misma cantidad de electrones en la capa externa.' },
      { t: 'La sal de mesa (NaCl) tiene enlace iónico.', ok: true, why: 'Metal + no metal.' }
    ],
    explain: 'La posición en la tabla periódica predice cómo se comporta un elemento.' },
  { id: 'cn-quim-3-05', type: 'match', q: 'Uní cada elemento con un dato útil.',
    pairs: [
      { l: 'Hidrógeno', r: 'El elemento más abundante del universo' },
      { l: 'Oxígeno', r: 'El más abundante en la corteza terrestre' },
      { l: 'Silicio', r: 'Base del vidrio y de los chips' },
      { l: 'Carbono', r: 'Base de las moléculas de los seres vivos' },
      { l: 'Litio', r: 'Baterías recargables' }
    ],
    explain: 'Cada elemento tiene usos que dependen de sus propiedades.' }
]);

/* ---------- Física ---------- */
UTN.addExercises('cn-fis-1', [
  { id: 'cn-fis-1-03', type: 'steps', q: 'Una persona tiene una masa de <b>70 kg</b>.',
    steps: [
      { q: 'Peso en la Tierra (g = 9,8 m/s²)', a: 686, unit: 'N', explain: '70 · 9,8 = 686 N.' },
      { q: 'Peso en la Luna (g = 1,62 m/s²), con un decimal', a: 113.4, tol: 0.1, unit: 'N', explain: '70 · 1,62 = 113,4 N.' },
      { q: 'Masa en la Luna', a: 70, unit: 'kg', explain: 'La masa no cambia: es la cantidad de materia.' }
    ],
    explain: 'La balanza "dice kilos" pero en realidad mide una fuerza: en la Luna marcaría mucho menos.' },
  { id: 'cn-fis-1-04', type: 'classify', q: '¿Qué ley de Newton explica mejor cada situación?', cats: ['1.ª (inercia)', '2.ª (F = m·a)', '3.ª (acción y reacción)'],
    items: [
      { t: 'Cuando el colectivo frena, tu cuerpo sigue hacia adelante', c: 0, why: 'Tu cuerpo tiende a mantener su movimiento.' },
      { t: 'Un auto cargado acelera menos con el mismo motor', c: 1, why: 'Más masa, menos aceleración para la misma fuerza.' },
      { t: 'Un cohete avanza expulsando gases hacia atrás', c: 2, why: 'Empuja gases; los gases lo empujan a él.' },
      { t: 'Al remar, empujás el agua hacia atrás y el bote avanza', c: 2, why: 'Acción y reacción.' },
      { t: 'Tirando rápido del mantel, la vajilla queda en su lugar', c: 0, why: 'La vajilla tiende a quedarse quieta.' }
    ],
    explain: 'El cinturón de seguridad existe por la primera ley: sin él, seguís a la velocidad que iba el auto.' },
  { id: 'cn-fis-1-05', type: 'mc', q: '¿Por qué los astronautas "flotan" en la Estación Espacial Internacional, a unos 400 km de altura?',
    options: [
      { t: 'Porque están en caída libre continua alrededor de la Tierra, junto con la estación; la gravedad ahí sigue siendo cerca del 90 % de la de la superficie.', ok: true, why: 'Caen todo el tiempo, pero van tan rápido de costado que nunca llegan al suelo.' },
      { t: 'Porque en el espacio no hay gravedad.', ok: false, why: 'Es el error más común: la gravedad es la que los mantiene en órbita.' },
      { t: 'Porque no hay aire.', ok: false, why: 'El aire no causa el peso.' },
      { t: 'Porque la estación tiene imanes.', ok: false, why: 'No.' }
    ],
    explain: 'Orbitar es caer sin parar alrededor de un planeta.' }
]);
UTN.addExercises('cn-fis-2', [
  { id: 'cn-fis-2-02', type: 'steps', q: 'Se cae un libro de <b>2 kg</b> desde una mesa de <b>1,5 m</b> (g = 9,8 m/s², sin rozamiento).',
    steps: [
      { q: 'Energía potencial inicial, con un decimal', a: 29.4, tol: 0.1, unit: 'J', explain: '2 · 9,8 · 1,5 = 29,4 J.' },
      { q: 'Energía cinética justo antes de tocar el piso', a: 29.4, tol: 0.1, unit: 'J', explain: 'Toda la potencial se transformó en cinética.' },
      { q: 'Velocidad al llegar al piso (√(2·g·h)), con un decimal', a: 5.4, tol: 0.1, unit: 'm/s', explain: '√(2 · 9,8 · 1,5) = √29,4 ≈ 5,4 m/s.' }
    ],
    explain: 'La velocidad de caída no depende de la masa (sin aire): un libro y una moneda llegan juntos.' },
  { id: 'cn-fis-2-03', type: 'match', q: 'Uní cada máquina con la transformación de energía que hace.',
    pairs: [
      { l: 'Represa hidroeléctrica', r: 'Potencial del agua → eléctrica' },
      { l: 'Panel solar', r: 'Luminosa → eléctrica' },
      { l: 'Motor de auto a nafta', r: 'Química → mecánica y calor' },
      { l: 'Aerogenerador', r: 'Cinética del viento → eléctrica' },
      { l: 'Estufa eléctrica', r: 'Eléctrica → térmica' }
    ],
    explain: 'La energía no se crea: siempre se transforma de una forma a otra, y parte se pierde como calor.' },
  { id: 'cn-fis-2-04', type: 'steps', q: 'Subís una bolsa de <b>50 kg</b> de cemento <b>3 m</b> con una soga en <b>10 s</b>.',
    steps: [
      { q: 'Trabajo realizado (m·g·h)', a: 1470, unit: 'J', explain: '50 · 9,8 · 3 = 1.470 J.' },
      { q: 'Potencia media', a: 147, unit: 'W', explain: '1.470 J ÷ 10 s = 147 W.' }
    ],
    explain: 'Potencia = energía ÷ tiempo. El mismo trabajo hecho más rápido requiere más potencia.' },
  { id: 'cn-fis-2-05', type: 'tf', q: 'Marcá V o F.',
    statements: [
      { t: '1 watt equivale a 1 joule por segundo.', ok: true, why: 'Es la definición de potencia.' },
      { t: 'Al frenar un auto, su energía cinética se convierte principalmente en calor en los frenos.', ok: true, why: 'Por eso los frenos se calientan.' },
      { t: 'Existen motores que convierten el 100 % de la energía en trabajo útil.', ok: false, why: 'Siempre hay pérdidas, sobre todo como calor.' },
      { t: 'Si duplicás la altura desde la que cae algo, se duplica su energía potencial.', ok: true, why: 'Ep = m·g·h es proporcional a h.' }
    ],
    explain: 'Los autos eléctricos e híbridos recuperan parte de la energía de frenado: "freno regenerativo".' }
]);

/* ---------- Geofísica ---------- */
UTN.addExercises('cn-geo-3', [
  { id: 'cn-geo-3-02', type: 'tf', q: 'Marcá V o F.',
    statements: [
      { t: 'Los Andes se forman porque la placa de Nazca se hunde debajo de la Sudamericana.', ok: true, why: 'Es un límite convergente con subducción.' },
      { t: 'Hoy se puede predecir el día y la hora exactos de un terremoto.', ok: false, why: 'Se conocen las zonas de riesgo, pero no el momento.' },
      { t: 'Cada punto más en la escala de magnitud libera unas 32 veces más energía.', ok: true, why: 'La escala es logarítmica.' },
      { t: 'Un terremoto bajo el océano puede provocar un tsunami.', ok: true, why: 'Desplaza una enorme masa de agua.' }
    ],
    explain: 'Como no se pueden predecir, la prevención está en construir bien y saber cómo actuar.' },
  { id: 'cn-geo-3-03', type: 'order', q: 'Ordená qué hacer durante y después de un terremoto, si estás adentro de un edificio.',
    lines: ['Agacharte', 'Cubrirte debajo de una mesa firme, lejos de ventanas', 'Sujetarte hasta que termine el movimiento', 'Salir con calma, sin usar ascensores', 'Revisar si hay olor a gas antes de encender nada'],
    explain: '"Agacharse, cubrirse y sujetarse" es la recomendación internacional; salir corriendo durante el temblor causa muchas lesiones.' },
  { id: 'cn-geo-3-04', type: 'match', q: 'Uní cada lugar con su característica geológica.',
    pairs: [
      { l: 'San Juan y Mendoza', r: 'Zona de mayor riesgo sísmico de Argentina' },
      { l: 'Falla Magallanes-Fagnano (Tierra del Fuego)', r: 'Límite transformante entre las placas Sudamericana y de Scotia' },
      { l: 'Dorsal mesoatlántica', r: 'Límite divergente: se crea corteza nueva' },
      { l: 'Volcán Copahue (Neuquén)', r: 'Volcán activo de la cordillera' }
    ],
    explain: 'El terremoto de San Juan de 1944 destruyó la ciudad; en Tierra del Fuego hubo un sismo fuerte en 1949.' },
  { id: 'cn-geo-3-05', type: 'mc', q: '¿Por qué hay tantos volcanes y sismos a lo largo de la costa pacífica de Sudamérica?',
    options: [
      { t: 'Porque ahí la placa de Nazca se subduce bajo la Sudamericana: la fricción genera sismos y la fusión de roca genera magma.', ok: true, why: 'Forma parte del "Cinturón de Fuego del Pacífico".' },
      { t: 'Porque el océano Pacífico es más cálido.', ok: false, why: 'La temperatura del agua no causa volcanes.' },
      { t: 'Por casualidad.', ok: false, why: 'Hay un mecanismo claro.' },
      { t: 'Porque hay muchas montañas que pesan mucho.', ok: false, why: 'Las montañas son consecuencia, no causa.' }
    ],
    explain: 'El mapa de sismos y volcanes del mundo dibuja casi exactamente los bordes de las placas.' }
]);

/* ---------- Lengua ---------- */
UTN.addExercises('cs-lengua-2', [
  { id: 'cs-lengua-2-04', type: 'order', q: 'Ordená las oraciones para formar un párrafo coherente.',
    lines: ['El sueño es fundamental para aprender.', 'Mientras dormimos, el cerebro consolida lo que estudiamos durante el día.', 'Por ejemplo, en varios experimentos, quienes durmieron después de estudiar recordaron más que quienes pasaron la noche en vela.', 'Por lo tanto, trasnochar antes de un examen suele ser una mala estrategia.'],
    explain: 'Oración temática → explicación → evidencia → conclusión, unidas por conectores ("por ejemplo", "por lo tanto").' },
  { id: 'cs-lengua-2-05', type: 'classify', q: '¿Es un problema de coherencia o de cohesión?', cats: ['Coherencia', 'Cohesión'],
    items: [
      { t: 'Un párrafo sobre reciclaje que de golpe habla de fútbol', c: 0, why: 'Rompe la unidad temática.' },
      { t: '"Juan llegó. Juan comió. Juan se fue." (repetición sin pronombres)', c: 1, why: 'Faltan mecanismos de enlace.' },
      { t: 'Afirmar algo en el primer párrafo y lo contrario en el último', c: 0, why: 'Contradicción.' },
      { t: 'Usar "sin embargo" cuando no hay ninguna oposición', c: 1, why: 'Conector mal elegido.' }
    ],
    explain: 'Coherencia: que las ideas tengan sentido juntas. Cohesión: que estén bien enlazadas.' }
]);
UTN.addExercises('cs-lengua-3', [
  { id: 'cs-lengua-3-02', type: 'classify', q: 'Clasificá cada conector según su función.', cats: ['Concesivo (admite una objeción)', 'Causal', 'Conclusivo'],
    items: [
      { t: 'aunque', c: 0, why: 'Introduce algo que se admite sin cambiar la tesis.' },
      { t: 'ya que', c: 1, why: 'Introduce una causa.' },
      { t: 'por lo tanto', c: 2, why: 'Introduce una consecuencia o cierre.' },
      { t: 'si bien', c: 0, why: 'Concesivo.' },
      { t: 'debido a que', c: 1, why: 'Causal.' },
      { t: 'en conclusión', c: 2, why: 'Cierre.' }
    ],
    explain: 'Los concesivos son la herramienta para refutar sin ignorar la objeción.' },
  { id: 'cs-lengua-3-03', type: 'order', q: 'Ordená la estructura clásica de un texto argumentativo.',
    lines: ['Introducción con la tesis', 'Primer argumento con evidencia', 'Segundo argumento con evidencia', 'Objeción más fuerte y su refutación', 'Conclusión que retoma la tesis'],
    explain: 'Responder la objeción antes de que la haga el lector fortalece mucho el texto.' },
  { id: 'cs-lengua-3-04', type: 'mc', q: '¿Cuál es la mejor refutación de la objeción "el transporte público es más lento que el auto"?',
    options: [
      { t: '"Si bien a veces tarda más, un carril exclusivo reduce los tiempos y permite leer o trabajar durante el viaje."', ok: true, why: 'Concede lo razonable y responde con argumentos.' },
      { t: '"Eso lo dice gente que nunca viaja en colectivo."', ok: false, why: 'Es un ad hominem.' },
      { t: '"No es verdad."', ok: false, why: 'Niega sin argumentar.' },
      { t: '"Entonces querés que todos manejen y colapse la ciudad."', ok: false, why: 'Es un hombre de paja.' }
    ],
    explain: 'Una buena refutación reconoce lo que tiene de cierto la objeción y muestra por qué la tesis se sostiene igual.' },
  { id: 'cs-lengua-3-05', type: 'tf', q: 'Marcá V o F.',
    statements: [
      { t: 'Un texto argumentativo fuerte responde a la objeción más fuerte, no a la más débil.', ok: true, why: 'Responder solo a la débil es un hombre de paja.' },
      { t: 'La tesis debería aparecer recién en el último párrafo, como sorpresa.', ok: false, why: 'Conviene presentarla al principio para orientar al lector.' },
      { t: 'Los datos y ejemplos concretos hacen más creíble un argumento.', ok: true, why: 'La evidencia sostiene las razones.' },
      { t: 'Repetir la tesis muchas veces la vuelve más convincente.', ok: false, why: 'La repetición no reemplaza a los argumentos.' }
    ],
    explain: 'Argumentar bien también es pensar bien: ver la mejor versión del argumento contrario.' }
]);

/* ---------- Filosofía ---------- */
UTN.addExercises('cs-filo-2', [
  { id: 'cs-filo-2-02', type: 'match', q: 'Uní cada filósofo con su idea.',
    pairs: [
      { l: 'René Descartes', r: 'Duda metódica: dudar de todo hasta encontrar algo indudable' },
      { l: 'John Locke', r: 'La mente nace como una tabla rasa' },
      { l: 'David Hume', r: 'Problema de la inducción: que algo pasó siempre no garantiza que vuelva a pasar' },
      { l: 'Immanuel Kant', r: 'La mente organiza la experiencia con sus propias estructuras' },
      { l: 'Karl Popper', r: 'Una teoría científica debe poder ser refutada' }
    ],
    explain: 'Estas ideas siguen vivas en cómo pensamos la ciencia y el conocimiento.' },
  { id: 'cs-filo-2-03', type: 'mc', q: 'Alguien adivina el número ganador de la lotería "porque lo soñó". ¿Sabía que iba a salir?',
    options: [
      { t: 'No: tenía una creencia que resultó verdadera, pero sin justificación adecuada.', ok: true, why: 'Falta la tercera condición: buenas razones.' },
      { t: 'Sí: si acertó, lo sabía.', ok: false, why: 'Acertar por suerte no es saber.' },
      { t: 'Sí, porque los sueños son una fuente confiable.', ok: false, why: 'No hay evidencia de eso.' },
      { t: 'No, porque la creencia era falsa.', ok: false, why: 'Era verdadera: salió.' }
    ],
    explain: 'Conocimiento = creencia + verdad + justificación.' },
  { id: 'cs-filo-2-04', type: 'classify', q: '¿Se sabe a priori (solo pensando) o a posteriori (hace falta la experiencia)?', cats: ['A priori', 'A posteriori'],
    items: [
      { t: '2 + 2 = 4', c: 0, why: 'Se deduce sin observar el mundo.' },
      { t: 'Ningún soltero está casado', c: 0, why: 'Es verdadero por definición.' },
      { t: 'El agua hierve a 100 °C a nivel del mar', c: 1, why: 'Hay que medirlo.' },
      { t: 'En Ushuaia nieva en invierno', c: 1, why: 'Se sabe por observación.' }
    ],
    explain: 'Los racionalistas daban más peso al conocimiento a priori; los empiristas, a la experiencia.' },
  { id: 'cs-filo-2-05', type: 'tf', q: 'Marcá V o F.',
    statements: [
      { t: 'Para el empirismo, todo conocimiento viene de la experiencia.', ok: true, why: 'La mente empieza como tabla rasa.' },
      { t: 'Descartes confiaba plenamente en los sentidos.', ok: false, why: 'Desconfiaba de ellos porque pueden engañar.' },
      { t: 'El problema de la inducción plantea que la experiencia pasada no garantiza el futuro.', ok: true, why: 'Lo formuló Hume.' },
      { t: 'Kant intentó combinar razón y experiencia.', ok: true, why: 'Su criticismo es una síntesis.' }
    ],
    explain: 'La ciencia moderna combina las dos cosas: razonamiento (matemática) y experiencia (experimentos).' }
]);

/* ---------- Derecho ---------- */
UTN.addExercises('cs-der-3', [
  { id: 'cs-der-3-03', type: 'classify', q: '¿Parte dogmática (derechos) o parte orgánica (autoridades) de la Constitución?', cats: ['Dogmática', 'Orgánica'],
    items: [
      { t: 'Derecho de huelga', c: 0, why: 'Art. 14 bis.' },
      { t: 'Cómo se compone el Senado', c: 1, why: 'Organización del Poder Legislativo.' },
      { t: 'Libertad de prensa', c: 0, why: 'Arts. 14 y 32.' },
      { t: 'Atribuciones del Presidente', c: 1, why: 'Poder Ejecutivo.' },
      { t: 'Nadie puede ser penado sin juicio previo', c: 0, why: 'Art. 18.' },
      { t: 'Juicio político', c: 1, why: 'Mecanismo de control entre poderes.' }
    ],
    explain: 'Primero, qué derechos tenemos; después, cómo se organiza el poder.' },
  { id: 'cs-der-3-04', type: 'match', q: 'Uní cada acción con lo que protege.',
    pairs: [
      { l: 'Amparo', r: 'Cualquier derecho constitucional lesionado de forma manifiesta' },
      { l: 'Hábeas corpus', r: 'La libertad física ante una detención ilegal' },
      { l: 'Hábeas data', r: 'El acceso y la corrección de tus datos personales' }
    ],
    explain: 'Las tres están en el art. 43 desde la reforma de 1994.' },
  { id: 'cs-der-3-05', type: 'tf', q: 'Marcá V o F.',
    statements: [
      { t: 'La última reforma de la Constitución fue en 1994.', ok: true, why: 'Incorporó, entre otras cosas, el Jefe de Gabinete y el Consejo de la Magistratura.' },
      { t: 'El Presidente puede reformar la Constitución por decreto.', ok: false, why: 'Hace falta una ley del Congreso con dos tercios y una Convención Constituyente (art. 30).' },
      { t: 'Algunos tratados de derechos humanos tienen jerarquía constitucional.', ok: true, why: 'Art. 75 inc. 22.' },
      { t: 'Nadie puede ser obligado a declarar contra sí mismo.', ok: true, why: 'Art. 18.' }
    ],
    explain: 'La Constitución es difícil de reformar a propósito: protege reglas básicas de los cambios de mayoría.' }
]);

/* ---------- Cuerpo y movimiento ---------- */
UTN.addExercises('pra-cuerpo-2', [
  { id: 'pra-cuerpo-2-02', type: 'steps', q: 'Hacés sentadilla con <b>60 kg</b> y sumás <b>2,5 kg</b> por semana si completás todas las repeticiones con buena técnica.',
    steps: [
      { q: '¿Cuántas semanas tardás en llegar a 70 kg?', a: 4, unit: 'semanas', explain: '(70 − 60) ÷ 2,5 = 4.' },
      { q: 'Aumento total en % respecto de 60 kg, con un decimal', a: 16.7, tol: 0.1, unit: '%', explain: '10 ÷ 60 ≈ 16,7 %.' }
    ],
    explain: 'Los aumentos chicos y constantes son sostenibles; los saltos grandes rompen la técnica.' },
  { id: 'pra-cuerpo-2-03', type: 'classify', q: '¿Es una forma válida de progresar?', cats: ['Progresión válida', 'No es progresión útil'],
    items: [
      { t: 'Más peso manteniendo la técnica', c: 0, why: 'Intensidad.' },
      { t: 'Más peso con la espalda curvada', c: 1, why: 'Riesgo de lesión.' },
      { t: 'Una o dos repeticiones más con el mismo peso', c: 0, why: 'Volumen.' },
      { t: 'Bajar más lento y controlado', c: 0, why: 'Más tiempo bajo tensión.' },
      { t: 'Entrenar el mismo músculo al fallo todos los días', c: 1, why: 'No deja recuperar.' }
    ],
    explain: 'Progresar es exigir un poco más, sin perder la técnica y dejando recuperar.' },
  { id: 'pra-cuerpo-2-04', type: 'tf', q: 'Marcá V o F.',
    statements: [
      { t: 'El músculo crece durante el descanso, no durante el entrenamiento.', ok: true, why: 'El entrenamiento es el estímulo; la adaptación ocurre después.' },
      { t: 'Consumir alrededor de 1,6 g de proteína por kg de peso al día suele alcanzar para ganar músculo.', ok: true, why: 'Más allá de eso, el beneficio extra es pequeño.' },
      { t: 'Si no te duele al día siguiente, el entrenamiento no sirvió.', ok: false, why: 'El dolor muscular tardío no mide el progreso.' },
      { t: 'Dormir poco frena la recuperación.', ok: true, why: 'El sueño profundo es clave para la reparación.' }
    ],
    explain: 'Estímulo, comida y sueño: los tres son parte del entrenamiento.' },
  { id: 'pra-cuerpo-2-05', type: 'mc', q: '¿Qué significa terminar una serie con "2 repeticiones en reserva" (RIR 2)?',
    options: [
      { t: 'Que terminaste la serie cuando todavía podías hacer unas 2 repeticiones más con buena técnica.', ok: true, why: 'Es una forma de regular el esfuerzo sin llegar al fallo.' },
      { t: 'Que hiciste 2 repeticiones en total.', ok: false, why: 'No.' },
      { t: 'Que descansaste 2 minutos.', ok: false, why: 'No.' },
      { t: 'Que tenés que repetir la serie 2 veces.', ok: false, why: 'No.' }
    ],
    explain: 'Entrenar cerca del fallo, pero no siempre en el fallo, da buenos resultados con menos fatiga.' }
]);

/* ---------- Hábitos ---------- */
UTN.addExercises('pra-mente-2', [
  { id: 'pra-mente-2-02', type: 'match', q: 'Uní cada acción con la "ley" del hábito que aplica.',
    pairs: [
      { l: 'Dejar las zapatillas al lado de la cama', r: 'Hacerlo obvio' },
      { l: 'Escuchar tu podcast favorito solo mientras caminás', r: 'Hacerlo atractivo' },
      { l: 'Empezar con 2 minutos de lectura', r: 'Hacerlo fácil' },
      { l: 'Tildar el día en un calendario', r: 'Hacerlo satisfactorio' }
    ],
    explain: 'Para cortar un mal hábito, se invierten: invisible, poco atractivo, difícil, insatisfactorio.' },
  { id: 'pra-mente-2-03', type: 'order', q: 'Ordená cómo instalar el hábito de estudiar todos los días.',
    lines: ['Elegir una señal concreta ("después de cenar, en el escritorio")', 'Empezar con una versión mínima (10 minutos)', 'Preparar el lugar antes (materiales listos, celular en otra habitación)', 'Registrar cada día cumplido', 'Aumentar el tiempo de a poco cuando ya sale solo'],
    explain: 'La constancia importa más que la intensidad al principio.' },
  { id: 'pra-mente-2-04', type: 'tf', q: 'Marcá V o F.',
    statements: [
      { t: 'Un hábito tarda exactamente 21 días en formarse.', ok: false, why: 'Un estudio de 2010 encontró una mediana de 66 días, con mucha variación entre personas.' },
      { t: 'Fallar un día arruina todo el hábito.', ok: false, why: 'Un día suelto casi no afecta; la clave es no fallar dos seguidos.' },
      { t: 'Encadenar un hábito nuevo a uno existente ayuda a recordarlo.', ok: true, why: '"Después de cepillarme los dientes, leo una página."' },
      { t: 'Cambiar el ambiente suele funcionar mejor que depender de la fuerza de voluntad.', ok: true, why: 'La voluntad se agota; el ambiente actúa siempre.' }
    ],
    explain: 'Los hábitos se diseñan, no se fuerzan.' },
  { id: 'pra-mente-2-05', type: 'mc', q: '¿Cuál de estas intenciones tiene más chances de cumplirse?',
    options: [
      { t: '"Voy a correr 20 minutos los lunes, miércoles y viernes a las 7, saliendo desde casa."', ok: true, why: 'Dice qué, cuándo y dónde: es una "intención de implementación".' },
      { t: '"Voy a hacer más ejercicio."', ok: false, why: 'Demasiado vaga.' },
      { t: '"Este año voy a estar en forma."', ok: false, why: 'Es un deseo, no un plan.' },
      { t: '"Cuando tenga tiempo, corro."', ok: false, why: 'El tiempo libre "sobrante" casi nunca aparece.' }
    ],
    explain: 'Decidir de antemano el cuándo y el dónde duplica, en varios estudios, la probabilidad de cumplir.' }
]);

/* ---------- Matemática ---------- */
UTN.addExercises('mat-arit-3', [
  { id: 'mat-arit-3-05', type: 'steps', q: 'Un terreno rectangular tiene <b>30 m de perímetro</b> y el largo mide <b>5 m más</b> que el ancho.',
    steps: [
      { q: 'Planteo: 2·(a + a + 5) = 30. ¿Cuánto mide el ancho a?', a: 5, unit: 'm', explain: '4a + 10 = 30 → a = 5.' },
      { q: 'Largo', a: 10, unit: 'm', explain: '5 + 5 = 10.' },
      { q: 'Superficie', a: 50, unit: 'm²', explain: '5 · 10 = 50 m².' }
    ],
    explain: 'Traducir el enunciado a una ecuación es la parte difícil; despejar es mecánico.' },
  { id: 'mat-arit-3-06', type: 'steps', q: 'Resolvé <b>x² − 5x − 14 = 0</b> con la fórmula de Bhaskara.',
    steps: [
      { q: 'Discriminante Δ = b² − 4ac', a: 81, unit: '', explain: '25 − 4·1·(−14) = 25 + 56 = 81.' },
      { q: 'Solución mayor', a: 7, unit: '', explain: '(5 + 9) ÷ 2 = 7.' },
      { q: 'Solución menor', a: -2, unit: '', explain: '(5 − 9) ÷ 2 = −2.' }
    ],
    explain: 'Verificación: 7 · (−2) = −14 = c y 7 + (−2) = 5 = −b.' },
  { id: 'mat-arit-3-07', type: 'mc', q: '"El doble de un número, más 7, es 31." ¿Cuál es el número?',
    options: [
      { t: '12', ok: true, why: '2x + 7 = 31 → 2x = 24 → x = 12.' },
      { t: '19', ok: false, why: '2 · 19 + 7 = 45.' },
      { t: '24', ok: false, why: 'Ese es el doble del número.' },
      { t: '7', ok: false, why: '2 · 7 + 7 = 21.' }
    ],
    explain: 'Plantear, despejar y verificar reemplazando en el enunciado.' }
]);
UTN.addExercises('mat-arit-4', [
  { id: 'mat-arit-4-04', type: 'steps', q: 'Un PIN de <b>4 dígitos</b> (0 a 9).',
    steps: [
      { q: '¿Cuántos PIN distintos hay si se pueden repetir dígitos?', a: 10000, unit: 'PIN', explain: '10 · 10 · 10 · 10 = 10.000.' },
      { q: '¿Y si no se pueden repetir?', a: 5040, unit: 'PIN', explain: '10 · 9 · 8 · 7 = 5.040 (variación).' },
      { q: 'Con 3 intentos al azar (sin repetir intentos), ¿probabilidad de acertar un PIN de 4 dígitos con repetición? (en %, con dos decimales)', a: 0.03, tol: 0.001, unit: '%', explain: '3 ÷ 10.000 = 0,0003 = 0,03 %.' }
    ],
    explain: 'Por eso los bancos bloquean la tarjeta después de pocos intentos.' },
  { id: 'mat-arit-4-05', type: 'steps', q: 'Una lotería sortea <b>6 números de 46</b> (el orden no importa).',
    steps: [
      { q: 'Combinaciones posibles: C(46, 6)', a: 9366819, unit: 'combinaciones', hint: '46·45·44·43·42·41 ÷ 720', explain: '6.744.109.680 ÷ 720 = 9.366.819.' },
      { q: 'Si jugás 1 boleta por semana, ¿cuántos años tardarías en promedio en jugar todas las combinaciones? (52 semanas por año, redondeá al entero)', a: 180131, tol: 2, unit: 'años', explain: '9.366.819 ÷ 52 ≈ 180.131 años.' }
    ],
    explain: 'La combinatoria muestra por qué la lotería es, en promedio, una forma de perder plata.' },
  { id: 'mat-arit-4-06', type: 'classify', q: '¿Permutación, variación o combinación?', cats: ['Permutación (todos, importa el orden)', 'Variación (algunos, importa el orden)', 'Combinación (algunos, no importa el orden)'],
    items: [
      { t: 'De cuántas formas se sientan 6 amigos en 6 sillas', c: 0, why: 'Se ordenan todos: 6!.' },
      { t: 'Elegir presidente, secretario y tesorero entre 10 personas', c: 1, why: 'Se eligen 3 y los cargos son distintos.' },
      { t: 'Elegir 3 delegados iguales entre 10 personas', c: 2, why: 'El grupo es el mismo en cualquier orden.' },
      { t: 'Formar una mano de 5 cartas de un mazo', c: 2, why: 'La mano es la misma en cualquier orden.' },
      { t: 'Ordenar 4 libros en un estante', c: 0, why: '4! = 24.' }
    ],
    explain: 'Preguntate: ¿uso todos o algunos? ¿Cambia algo si cambio el orden?' }
]);

/* ---------- Electrónica ---------- */
UTN.addExercises('tec-elec-3', [
  { id: 'tec-elec-3-02', type: 'match', q: 'Uní cada componente con su función.',
    pairs: [
      { l: 'Resistencia', r: 'Limitar la corriente' },
      { l: 'Capacitor', r: 'Almacenar carga y filtrar variaciones' },
      { l: 'Diodo', r: 'Dejar pasar la corriente en un solo sentido' },
      { l: 'Transistor', r: 'Manejar una carga grande con una señal chica' },
      { l: 'LDR (fotorresistencia)', r: 'Cambiar su resistencia según la luz' }
    ],
    explain: 'Con estos cinco componentes se arma una enorme cantidad de circuitos.' },
  { id: 'tec-elec-3-03', type: 'mc', q: 'Querés que un Arduino (salida de 5 V y pocos mA) encienda un motor de 12 V. ¿Qué usás?',
    options: [
      { t: 'Un transistor (o MOSFET) como interruptor, con un diodo de protección en paralelo al motor.', ok: true, why: 'El Arduino solo maneja la señal; el motor toma corriente de su propia fuente.' },
      { t: 'Conectar el motor directo al pin del Arduino.', ok: false, why: 'El pin no entrega esa corriente y se puede dañar.' },
      { t: 'Una resistencia en serie con el motor.', ok: false, why: 'No soluciona la falta de tensión y corriente.' },
      { t: 'Un capacitor en serie.', ok: false, why: 'Bloquearía la corriente continua.' }
    ],
    explain: 'El diodo absorbe el pico de tensión que genera el motor al apagarse (carga inductiva).' },
  { id: 'tec-elec-3-04', type: 'tf', q: 'Marcá V o F.',
    statements: [
      { t: 'Un LED es un diodo: si lo conectás al revés, no enciende.', ok: true, why: 'Solo conduce en un sentido.' },
      { t: 'Un capacitor deja pasar la corriente continua sin problema.', ok: false, why: 'En continua, una vez cargado, la bloquea.' },
      { t: 'Un termistor cambia su resistencia con la temperatura.', ok: true, why: 'Se usa como sensor de temperatura.' },
      { t: 'Los capacitores electrolíticos tienen polaridad.', ok: true, why: 'Conectados al revés pueden dañarse o explotar.' }
    ],
    explain: 'Respetar la polaridad de diodos, LED y electrolíticos evita la mayoría de los errores de armado.' }
]);
