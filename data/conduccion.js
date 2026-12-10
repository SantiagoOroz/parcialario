/* Manejo y seguridad vial: reglas de la Ley Nacional de Tránsito 24.449, señales, física del frenado,
   manejo en lluvia, ripio, nieve, hielo y viento, y qué hacer ante un siniestro. Las provincias y municipios pueden tener normas propias. */
UTN.addSubject({
  id: 'conduccion',
  name: 'Manejo y seguridad vial',
  short: 'Manejo',
  color: 'pra',
  blurb: 'Las reglas que importan (velocidades, prioridad, Alcohol Cero), por qué la velocidad mata (física del frenado), cómo manejar con lluvia, ripio, nieve y viento, y qué hacer si chocás.',
  stages: [
  {
    id: 'vial-1', title: 'Las reglas básicas: velocidad, prioridad y Alcohol Cero', level: 1, req: [],
    lesson: `
<p>La <b>Ley Nacional de Tránsito 24.449</b> rige en rutas nacionales y en las jurisdicciones que adhieren; las provincias y municipios pueden agregar normas.</p>
<h3>Velocidades máximas (si no hay otra señal)</h3>
<table>
<tr><th>Lugar</th><th>Máxima</th></tr>
<tr><td>Calles urbanas</td><td>40 km/h</td></tr>
<tr><td>Avenidas urbanas</td><td>60 km/h</td></tr>
<tr><td>Zona escolar (en horario de actividad) y pasos a nivel sin barrera</td><td>20 km/h</td></tr>
<tr><td>Rutas (autos y motos)</td><td>110 km/h</td></tr>
<tr><td>Semiautopistas</td><td>120 km/h</td></tr>
<tr><td>Autopistas</td><td>130 km/h</td></tr>
</table>
<p>La máxima no es una recomendación: con lluvia, niebla, ripio o hielo, la velocidad segura es mucho menor.</p>
<h3>Prioridad</h3>
<p>En una encrucijada sin señales, tiene prioridad <b>el que viene por la derecha</b>. Excepciones principales: el peatón que cruza por la senda peatonal, los vehículos de emergencia con sirena, el tren, y quien ya circula por una <b>rotonda</b> respecto de quien quiere entrar. Las señales (PARE, ceda el paso, semáforo) siempre mandan sobre la regla general.</p>
<h3>Obligaciones que salvan vidas</h3>
<ul>
<li><b>Cinturón</b> para todos los ocupantes; <b>casco</b> en moto para conductor y acompañante.</li>
<li>Menores de 10 años, en el <b>asiento trasero</b> con su sistema de retención infantil adecuado.</li>
<li><b>Luces bajas</b> encendidas en rutas nacionales, también de día.</li>
<li>Prohibido usar el celular con la mano mientras se conduce.</li>
<li><b>Alcohol Cero</b>: la Ley 27.714 (2023) fija 0 g/l de alcohol en sangre para conducir en jurisdicción nacional; muchas provincias tienen la misma regla.</li>
</ul>
<p>Para manejar hay que llevar licencia, cédula del vehículo y comprobante del <b>seguro obligatorio</b> (la licencia y la cédula también valen en formato digital, en la app Mi Argentina), y tener la revisión técnica al día donde se exija. La licencia de auto (clase B) se puede sacar desde los 17 años.</p>`,
    exercises: [
      { id: 'vial1-01', type: 'match', q: 'Uní cada lugar con la velocidad máxima general de la Ley 24.449.',
        pairs: [
          { l: 'Calle urbana', r: '40 km/h' },
          { l: 'Avenida urbana', r: '60 km/h' },
          { l: 'Ruta (auto)', r: '110 km/h' },
          { l: 'Autopista', r: '130 km/h' },
          { l: 'Zona escolar en horario de clases', r: '20 km/h' }
        ],
        explain: 'Son máximos generales: las señales pueden fijar otros y las condiciones pueden exigir menos.' },
      { id: 'vial1-02', type: 'mc', q: 'Llegás a una esquina sin semáforo ni señales al mismo tiempo que otro auto que viene por tu derecha. ¿Quién pasa?',
        options: [
          { t: 'El que viene por la derecha.', ok: true, why: 'Es la regla general de prioridad (art. 41).' },
          { t: 'El que va más rápido.', ok: false, why: 'La velocidad no da prioridad.' },
          { t: 'El auto más grande.', ok: false, why: 'Tampoco.' },
          { t: 'El que toca bocina primero.', ok: false, why: 'No existe esa regla.' }
        ],
        explain: 'Aun teniendo prioridad, si el otro no frena, frená vos: tener razón no sirve de nada en un choque.' },
      { id: 'vial1-03', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'En rutas nacionales hay que llevar las luces bajas encendidas también de día.', ok: true, why: 'Te hacen visible a mucha más distancia.' },
          { t: 'Un chico de 8 años puede viajar adelante si usa cinturón.', ok: false, why: 'Los menores de 10 viajan atrás, con su sistema de retención.' },
          { t: 'Por la Ley 27.714, en jurisdicción nacional no se puede manejar con nada de alcohol en sangre.', ok: true, why: 'Alcohol Cero.' },
          { t: 'Quien ya circula por una rotonda tiene prioridad sobre quien quiere entrar.', ok: true, why: 'Es una excepción a la regla de la derecha.' }
        ],
        explain: 'Cinturón, sillita, luces, nada de alcohol y nada de celular: las cinco reglas que más vidas salvan.' },
      { id: 'vial1-04', type: 'classify', q: '¿Está permitido o prohibido?', cats: ['Permitido', 'Prohibido'],
        items: [
          { t: 'Usar el GPS del celular en un soporte, sin manipularlo mientras manejás', c: 0, why: 'Lo prohibido es la operación manual continua.' },
          { t: 'Escribir un mensaje en un semáforo en rojo', c: 1, why: 'Seguís conduciendo; además, el rojo dura poco y te distrae al arrancar.' },
          { t: 'Llevar al acompañante de la moto sin casco "porque es una cuadra"', c: 1, why: 'El casco es obligatorio para los dos.' },
          { t: 'Circular a 60 km/h por una avenida urbana sin otra señal', c: 0, why: 'Es la máxima general.' },
          { t: 'Manejar después de "una sola cerveza" en una ruta nacional', c: 1, why: 'Alcohol Cero.' }
        ],
        explain: 'La distracción con el celular es una de las principales causas de siniestros.' },
      { id: 'vial1-05', type: 'mc', q: '¿Por qué tiene prioridad el peatón que cruza por la senda peatonal?',
        options: [
          { t: 'Porque es el más vulnerable de la vía y la ley le da prioridad en la senda.', ok: true, why: 'Un choque a 50 km/h contra un peatón es muy frecuentemente mortal.' },
          { t: 'No tiene prioridad: los autos van primero.', ok: false, why: 'En la senda, el peatón tiene prioridad.' },
          { t: 'Solo si es mayor de edad.', ok: false, why: 'Todos los peatones.' },
          { t: 'Solo de noche.', ok: false, why: 'Siempre.' }
        ],
        explain: 'Cuanto más rápido vas, menos tiempo tenés para frenar y más grave es el golpe.' }
    ]
  },
  {
    id: 'vial-2', title: 'Señales y situaciones de prioridad', level: 1, req: ['vial-1'],
    lesson: `
<table>
<tr><th>Tipo</th><th>Forma y color</th><th>Ejemplos</th></tr>
<tr><td><b>Reglamentarias</b> (obligan o prohíben)</td><td>Circulares con borde rojo; PARE octogonal rojo; ceda el paso triangular invertido</td><td>Velocidad máxima, prohibido estacionar, prohibido girar</td></tr>
<tr><td><b>Preventivas</b> (avisan un peligro)</td><td>Rombo amarillo con figura negra</td><td>Curva, cruce de animales, calzada resbaladiza, viento lateral</td></tr>
<tr><td><b>Informativas</b></td><td>Rectangulares azules (servicios) o verdes (destinos)</td><td>Hospital, estación de servicio, distancia a una ciudad</td></tr>
<tr><td><b>Transitorias</b></td><td>Naranja</td><td>Obras, desvíos</td></tr>
</table>
<h3>Algunas situaciones clave</h3>
<ul>
<li><b>PARE</b>: detención total, aunque no venga nadie. <b>Ceda el paso</b>: reducís y pasás solo si no obligás a otro a frenar.</li>
<li><b>Semáforo amarillo</b>: anuncia el rojo; hay que detenerse si se puede hacerlo con seguridad, no acelerar para "llegar".</li>
<li><b>Sobrepaso</b>: solo por la izquierda, con visibilidad suficiente, sin doble línea amarilla, nunca en curvas, puentes, cruces ni lomas.</li>
<li><b>Paso a nivel</b>: el tren siempre tiene prioridad; no te detengas sobre las vías.</li>
<li><b>Vehículos de emergencia</b> con sirena: facilitales el paso corriéndote a la derecha.</li>
</ul>`,
    exercises: [
      { id: 'vial2-01', type: 'classify', q: '¿Qué tipo de señal es?', cats: ['Reglamentaria', 'Preventiva', 'Informativa'],
        items: [
          { t: 'Círculo con borde rojo y "60"', c: 0, why: 'Velocidad máxima: obliga.' },
          { t: 'Rombo amarillo con una curva dibujada', c: 1, why: 'Avisa un peligro.' },
          { t: 'Rectángulo azul con una cama', c: 2, why: 'Servicio: alojamiento.' },
          { t: 'Octógono rojo con "PARE"', c: 0, why: 'Obliga a detenerse.' },
          { t: 'Rombo amarillo con una vaca', c: 1, why: 'Animales sueltos.' },
          { t: 'Cartel verde "Ushuaia 210 km"', c: 2, why: 'Destino y distancia.' }
        ],
        explain: 'La forma y el color te dicen qué tipo de señal es antes de leerla.' },
      { id: 'vial2-02', type: 'mc', q: 'Llegás a un cartel de PARE y no viene nadie. ¿Qué hacés?',
        options: [
          { t: 'Me detengo por completo, miro y recién después avanzo.', ok: true, why: 'El PARE exige detención total siempre.' },
          { t: 'Bajo la velocidad y sigo sin detenerme.', ok: false, why: 'Eso sería un ceda el paso, no un PARE.' },
          { t: 'Sigo igual: no viene nadie.', ok: false, why: 'Es una infracción y un riesgo.' },
          { t: 'Toco bocina y paso.', ok: false, why: 'No reemplaza la detención.' }
        ],
        explain: 'El PARE se coloca donde la visibilidad es mala: por eso exige detenerse.' },
      { id: 'vial2-03', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'Con doble línea amarilla continua está prohibido sobrepasar.', ok: true, why: 'Indica que no hay visibilidad suficiente.' },
          { t: 'Ante el amarillo conviene acelerar para cruzar antes del rojo.', ok: false, why: 'Hay que detenerse si se puede hacerlo con seguridad.' },
          { t: 'Se puede sobrepasar por la derecha en una ruta si el de adelante va lento.', ok: false, why: 'El sobrepaso es por la izquierda.' },
          { t: 'Nunca hay que detenerse sobre las vías de un paso a nivel.', ok: true, why: 'Si se baja la barrera, quedás atrapado.' }
        ],
        explain: 'La mayoría de los choques frontales en ruta ocurren en sobrepasos mal hechos.' },
      { id: 'vial2-04', type: 'order', q: 'Ordená cómo hacer un sobrepaso seguro en ruta.',
        lines: ['Verificar que la línea lo permita y que haya visibilidad suficiente', 'Mirar espejos y punto ciego', 'Poner el guiñe izquierdo', 'Sobrepasar decidido, sin quedarte al lado del otro vehículo', 'Volver al carril derecho con guiñe cuando ves al sobrepasado por el espejo interior'],
        explain: 'Si dudás, no sobrepases: esperar un minuto no cuesta nada.' },
      { id: 'vial2-05', type: 'mc', q: 'Escuchás una ambulancia con sirena detrás tuyo en una avenida. ¿Qué hacés?',
        options: [
          { t: 'Me corro hacia la derecha con cuidado y la dejo pasar.', ok: true, why: 'Los vehículos de emergencia en servicio tienen prioridad.' },
          { t: 'Freno de golpe donde estoy.', ok: false, why: 'Puede provocar un choque y no libera el paso.' },
          { t: 'Acelero para que no me alcance.', ok: false, why: 'Es peligroso y no ayuda.' },
          { t: 'La ignoro: tengo luz verde.', ok: false, why: 'La emergencia tiene prioridad.' }
        ],
        explain: 'Unos segundos tuyos pueden ser decisivos para otra persona.' }
    ]
  },
  {
    id: 'vial-3', title: 'Física del frenado: por qué la velocidad mata', level: 2, req: [],
    lesson: `
<p>Para detenerte necesitás dos distancias:</p>
<ol>
<li><b>Distancia de reacción</b>: lo que recorrés mientras ves el peligro y llevás el pie al freno (en promedio, alrededor de <b>1 segundo</b>; más con cansancio, alcohol o celular). Crece <b>proporcional</b> a la velocidad.</li>
<li><b>Distancia de frenado</b>: lo que recorrés con los frenos actuando. Crece con el <b>cuadrado</b> de la velocidad: d = v² ÷ (2·a). Al <b>doble</b> de velocidad, la distancia de frenado se hace <b>cuatro veces</b> mayor.</li>
</ol>
<p>Para pasar de km/h a m/s, dividí por 3,6. En asfalto seco un auto puede desacelerar unos 7 m/s²; en asfalto mojado, bastante menos; en hielo, puede ser 5 a 10 veces menos.</p>
<h3>La energía del choque</h3>
<p>La energía cinética es ½·m·v²: chocar a 100 km/h equivale aproximadamente a caer desde unos 40 metros de altura (un edificio de 13 pisos). Por eso unos pocos km/h más cambian mucho las consecuencias.</p>
<h3>Distancia de seguimiento</h3>
<p>Usá la <b>regla de los 3 segundos</b>: cuando el auto de adelante pasa un poste, contá; si llegás al poste antes de "tres", estás demasiado cerca. Con lluvia, de noche o con ripio, duplicala; con nieve o hielo, mucho más.</p>`,
    exercises: [
      { id: 'vial3-01', type: 'steps', q: 'Vas a <b>90 km/h</b> en asfalto seco. Tiempo de reacción: 1 s; desaceleración de frenado: 7 m/s².',
        steps: [
          { q: 'Velocidad en m/s', a: 25, unit: 'm/s', explain: '90 ÷ 3,6 = 25 m/s.' },
          { q: 'Distancia de reacción', a: 25, unit: 'm', explain: '25 m/s · 1 s = 25 m.' },
          { q: 'Distancia de frenado (v² ÷ 14), con un decimal', a: 44.6, tol: 0.2, unit: 'm', explain: '625 ÷ 14 ≈ 44,6 m.' },
          { q: 'Distancia total para detenerte (redondeá al entero)', a: 70, tol: 0.6, unit: 'm', explain: '25 + 44,6 ≈ 70 m: casi una cuadra.' }
        ],
        explain: 'A 90 km/h necesitás unos 70 m en seco. Con el pavimento mojado o mirando el celular, mucho más.' },
      { id: 'vial3-02', type: 'steps', q: 'Comparemos <b>50 km/h</b> y <b>100 km/h</b> (frenado con 7 m/s², sin contar la reacción).',
        steps: [
          { q: 'Distancia de frenado a 50 km/h (13,9 m/s), con un decimal', a: 13.8, tol: 0.2, unit: 'm', explain: '13,9² ÷ 14 ≈ 13,8 m.' },
          { q: 'Distancia de frenado a 100 km/h (27,8 m/s), con un decimal', a: 55.2, tol: 0.4, unit: 'm', explain: '27,8² ÷ 14 ≈ 55,2 m.' },
          { q: '¿Cuántas veces mayor es? (redondeá al entero)', a: 4, unit: 'veces', explain: 'El doble de velocidad → cuatro veces la distancia de frenado.' }
        ],
        explain: 'La relación cuadrática es lo que hace tan peligroso ir "solo un poco" más rápido.' },
      { id: 'vial3-03', type: 'steps', q: 'Mirás el celular <b>2 segundos</b> a <b>110 km/h</b>.',
        steps: [
          { q: 'Velocidad en m/s, con un decimal', a: 30.6, tol: 0.1, unit: 'm/s', explain: '110 ÷ 3,6 ≈ 30,6 m/s.' },
          { q: 'Metros que recorrés "a ciegas" (redondeá al entero)', a: 61, tol: 1, unit: 'm', explain: '30,6 · 2 ≈ 61 m: más de media cancha de fútbol sin mirar.' }
        ],
        explain: 'Por eso el celular al volante es tan peligroso: dos segundos son decenas de metros.' },
      { id: 'vial3-04', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'Si duplicás la velocidad, la distancia de frenado se duplica.', ok: false, why: 'Se cuadruplica: depende de v².' },
          { t: 'La distancia de reacción aumenta si estás cansado o distraído.', ok: true, why: 'Aumenta el tiempo de reacción.' },
          { t: 'Con lluvia conviene aumentar la distancia con el vehículo de adelante.', ok: true, why: 'La adherencia baja y se frena peor.' },
          { t: 'Chocar a 100 km/h es como caer de unos 40 metros de altura.', ok: true, why: 'v²/(2g) = 27,8² / 19,6 ≈ 39 m.' }
        ],
        explain: 'Las leyes de la física no negocian: la única variable que controlás es tu velocidad y tu atención.' },
      { id: 'vial3-05', type: 'mc', q: 'Aplicás la regla de los 3 segundos y llegás al poste diciendo "uno". ¿Qué significa?',
        options: [
          { t: 'Que vas demasiado cerca: si el de adelante frena de golpe, no te da el tiempo.', ok: true, why: 'Tenés solo un segundo de margen, que se consume en reaccionar.' },
          { t: 'Que vas a la distancia ideal.', ok: false, why: 'Deberían ser al menos 3 segundos.' },
          { t: 'Que vas muy lejos.', ok: false, why: 'Es al revés.' },
          { t: 'Que hay que acelerar.', ok: false, why: 'Hay que alejarse.' }
        ],
        explain: 'Medir en segundos sirve a cualquier velocidad: a más velocidad, más metros.' }
    ]
  },
  {
    id: 'vial-4', title: 'Condiciones difíciles: lluvia, ripio, nieve, hielo y viento', level: 2, req: ['vial-3'],
    lesson: `
<h3>Lluvia y aquaplaning</h3>
<p>Con agua, las cubiertas pueden perder contacto con el asfalto (<b>aquaplaning</b>): el volante se pone liviano. Soltá el acelerador sin frenar de golpe y mantené el volante derecho hasta recuperar adherencia. Prevención: menos velocidad y cubiertas en buen estado.</p>
<h3>Ripio</h3>
<p>El ripio se comporta como "bolitas" bajo las ruedas. Bajá la velocidad (muchas veces 60–80 km/h es el máximo razonable), evitá frenadas y volantazos, mantené distancia para que las piedras del de adelante no te rompan el parabrisas, y cuidado con los <b>serruchos</b> y la acumulación de piedra suelta en los costados y en las curvas.</p>
<h3>Nieve y hielo</h3>
<ul>
<li>Todo suave: acelerar, frenar y girar con movimientos lentos. Usá marchas más largas para arrancar sin patinar.</li>
<li>El <b>hielo negro</b> (una capa fina y transparente) aparece de madrugada, en zonas de sombra, puentes y cuestas: el asfalto parece solo mojado.</li>
<li>Llevá <b>cadenas</b> en zonas de montaña y aprendé a ponerlas antes de necesitarlas. En pasos como el <b>Garibaldi</b> (ruta 3, Tierra del Fuego), consultá el estado de la ruta antes de salir.</li>
<li>Con ABS, frená firme y sostenido; sin ABS, frenadas suaves y repetidas.</li>
</ul>
<h3>Viento lateral</h3>
<p>Muy común en la Patagonia: sujetá el volante con las dos manos, bajá la velocidad y anticipá las ráfagas al salir de cortes del terreno o al cruzarte con camiones.</p>
<h3>Fatiga y noche</h3>
<p>Descansá cada 2 horas o unos 200 km. Los <b>microsueños</b> (cerrar los ojos unos segundos sin darte cuenta) son tan peligrosos como el alcohol. Si bostezás seguido o no recordás los últimos kilómetros, pará. De noche, luces bajas al cruzarte con otro vehículo y mirá hacia el borde derecho para no encandilarte.</p>`,
    exercises: [
      { id: 'vial4-01', type: 'mc', q: 'Bajo la lluvia, sentís el volante liviano y el auto no responde (aquaplaning). ¿Qué hacés?',
        options: [
          { t: 'Suelto el acelerador, no freno de golpe y mantengo el volante derecho hasta recuperar adherencia.', ok: true, why: 'Una frenada o un volantazo sin adherencia provocan un trompo.' },
          { t: 'Freno a fondo.', ok: false, why: 'Sin adherencia, las ruedas se bloquean o el auto gira.' },
          { t: 'Giro bruscamente hacia la banquina.', ok: false, why: 'Al recuperar adherencia, el auto sale disparado hacia donde apuntan las ruedas.' },
          { t: 'Acelero para salir rápido del agua.', ok: false, why: 'Empeora el aquaplaning.' }
        ],
        explain: 'La clave es no hacer movimientos bruscos hasta que las cubiertas vuelvan a tocar el asfalto.' },
      { id: 'vial4-02', type: 'classify', q: '¿Correcto o incorrecto al manejar sobre nieve o hielo?', cats: ['Correcto', 'Incorrecto'],
        items: [
          { t: 'Acelerar, frenar y girar suavemente', c: 0, why: 'Evita perder adherencia.' },
          { t: 'Usar control de crucero', c: 1, why: 'Puede acelerar sin que lo notes sobre una zona resbaladiza.' },
          { t: 'Llevar cadenas y saber ponerlas', c: 0, why: 'Indispensables en montaña.' },
          { t: 'Desconfiar de los puentes y zonas de sombra a la madrugada', c: 0, why: 'Hielo negro.' },
          { t: 'Mantener la distancia de seguimiento de siempre', c: 1, why: 'Hay que multiplicarla.' },
          { t: 'Arrancar en una marcha más larga para no patinar', c: 0, why: 'Menos fuerza en las ruedas.' }
        ],
        explain: 'En hielo, la distancia de frenado puede multiplicarse varias veces.' },
      { id: 'vial4-03', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'En ripio conviene mantener la misma velocidad que en asfalto.', ok: false, why: 'La adherencia es mucho menor: hay que bajarla.' },
          { t: 'El hielo negro puede parecer simplemente asfalto mojado.', ok: true, why: 'Es transparente.' },
          { t: 'Los microsueños pueden durar varios segundos sin que el conductor lo note.', ok: true, why: 'A 100 km/h, 3 segundos son más de 80 metros.' },
          { t: 'Con viento lateral fuerte conviene sujetar el volante con una sola mano.', ok: false, why: 'Con las dos manos y bajando la velocidad.' }
        ],
        explain: 'En la Patagonia, viento, ripio y hielo pueden aparecer en un mismo viaje.' },
      { id: 'vial4-04', type: 'order', q: 'Planificás cruzar el Paso Garibaldi en invierno. Ordená los pasos.',
        lines: ['Consultar el estado de la ruta y el pronóstico', 'Revisar cubiertas, anticongelante y llevar cadenas, abrigo y agua', 'Salir con tiempo, de día y con el tanque lleno', 'Manejar suave, con más distancia y velocidad reducida', 'Si las condiciones empeoran, detenerse en un lugar seguro o volver'],
        explain: 'En la montaña, la decisión más segura a veces es no salir.' },
      { id: 'vial4-05', type: 'mc', q: 'Manejando de noche, bostezás seguido y no recordás los últimos kilómetros. ¿Qué hacés?',
        options: [
          { t: 'Paro en un lugar seguro y descanso (una siesta corta ayuda); si hay otro conductor, cambiamos.', ok: true, why: 'Es la única solución real para la somnolencia.' },
          { t: 'Abro la ventanilla y subo la música.', ok: false, why: 'Alivia unos minutos, pero no evita los microsueños.' },
          { t: 'Tomo un café y sigo dos horas más.', ok: false, why: 'El café ayuda poco y tarda en hacer efecto.' },
          { t: 'Acelero para llegar antes.', ok: false, why: 'Aumenta el riesgo.' }
        ],
        explain: 'Manejar con sueño puede ser tan peligroso como manejar alcoholizado.' }
    ]
  },
  {
    id: 'vial-5', title: 'Mantenimiento básico y qué hacer ante un siniestro', level: 1, req: ['vial-1'],
    lesson: `
<h3>Revisá antes de un viaje</h3>
<ul>
<li><b>Cubiertas</b>: presión en frío según el manual (suele estar en el marco de la puerta); profundidad del dibujo mínima de <b>1,6 mm</b> (mejor bastante más, sobre todo para lluvia y nieve); sin cortes ni globos. Revisá también la de auxilio.</li>
<li><b>Fluidos</b>: aceite, refrigerante, líquido de frenos y del limpiaparabrisas.</li>
<li><b>Luces</b>, escobillas y frenos.</li>
<li>Llevá <b>balizas portátiles</b> y <b>matafuego</b> (obligatorios para autos), botiquín y, mejor, chaleco reflectivo.</li>
</ul>
<h3>Si chocás o presenciás un siniestro</h3>
<ol>
<li><b>Proteger</b>: balizas, luces de emergencia y triángulos a distancia (más lejos en ruta o curva). Bajate del lado seguro.</li>
<li><b>Avisar</b>: si hay heridos, llamar al 107/911.</li>
<li><b>Socorrer</b> sin mover a los heridos, salvo peligro (fuego), y no sacar el casco a un motociclista salvo que no respire.</li>
<li><b>Datos</b>: patente, nombre, DNI, licencia y compañía y número de póliza de seguro del otro conductor; fotos del lugar y testigos.</li>
<li><b>Denunciar</b> el siniestro a tu aseguradora dentro de los <b>3 días</b> (72 horas), aunque no tengas culpa.</li>
</ol>
<p>Si tenés una falla en ruta, salí lo más posible de la calzada, encendé balizas y esperá fuera del auto, del lado de la banquina y lejos del tránsito.</p>`,
    exercises: [
      { id: 'vial5-01', type: 'order', q: 'Tuviste un choque leve en una ruta, sin heridos. Ordená qué hacer.',
        lines: ['Encender las luces de emergencia', 'Bajar del lado seguro y colocar las balizas', 'Intercambiar datos y póliza, sacar fotos y anotar testigos', 'Hacer la denuncia a la aseguradora dentro de los 3 días'],
        explain: 'Primero la seguridad; después los papeles.' },
      { id: 'vial5-02', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'La profundidad mínima del dibujo de las cubiertas es de 1,6 mm.', ok: true, why: 'Es el mínimo legal; con lluvia y nieve conviene bastante más.' },
          { t: 'La presión de las cubiertas se mide mejor en caliente, después de un viaje largo.', ok: false, why: 'Se mide en frío; en caliente da valores más altos.' },
          { t: 'Hay que sacarle el casco a un motociclista herido para que respire mejor.', ok: false, why: 'Solo si no respira y hay que hacer RCP: puede tener lesión cervical.' },
          { t: 'Conviene denunciar el siniestro a la aseguradora aunque no tengas culpa.', ok: true, why: 'Si no, podés perder cobertura.' }
        ],
        explain: 'Muchos problemas en ruta se evitan con un control de 10 minutos antes de salir.' },
      { id: 'vial5-03', type: 'classify', q: '¿Qué datos conviene tomar del otro conductor después de un choque?', cats: ['Sí, tomarlo', 'No es necesario'],
        items: [
          { t: 'Patente', c: 0, why: 'Identifica al vehículo.' },
          { t: 'Compañía de seguros y número de póliza', c: 0, why: 'Indispensable para el reclamo.' },
          { t: 'Nombre, DNI y licencia', c: 0, why: 'Identifica al conductor.' },
          { t: 'A quién votó en las últimas elecciones', c: 1, why: 'Irrelevante.' },
          { t: 'Fotos de los daños y de la posición de los autos', c: 0, why: 'Prueba del siniestro.' }
        ],
        explain: 'Con estos datos, tu aseguradora puede gestionar el reclamo.' },
      { id: 'vial5-04', type: 'mc', q: 'Se te pincha una cubierta en una ruta de noche. ¿Qué es lo más seguro?',
        options: [
          { t: 'Salir todo lo posible de la calzada, poner luces de emergencia y balizas, y cambiarla del lado de la banquina con chaleco o ropa visible.', ok: true, why: 'Reduce el riesgo de que te atropellen.' },
          { t: 'Cambiarla en el medio del carril con las luces apagadas.', ok: false, why: 'Muy peligroso.' },
          { t: 'Seguir manejando con la cubierta pinchada hasta el próximo pueblo.', ok: false, why: 'Podés perder el control y destruir la llanta.' },
          { t: 'Esperar dentro del auto en el carril.', ok: false, why: 'Si te chocan desde atrás, estás en el peor lugar.' }
        ],
        explain: 'Una parte importante de las muertes en ruta ocurre con vehículos detenidos.' },
      { id: 'vial5-05', type: 'match', q: 'Uní cada control con su motivo.',
        pairs: [
          { l: 'Presión de cubiertas', r: 'Adherencia, consumo y desgaste parejo' },
          { l: 'Nivel de refrigerante', r: 'Evitar que el motor recaliente' },
          { l: 'Escobillas', r: 'Ver bien con lluvia o nieve' },
          { l: 'Líquido de frenos', r: 'Que el freno responda' }
        ],
        explain: 'El manual del auto indica los valores y los intervalos de cada control.' }
    ]
  }
  ],
  exam: {
    title: 'Autoevaluación: manejo y seguridad vial',
    minutes: 30,
    pick: 10,
    types: ['mc', 'tf', 'classify', 'match', 'order', 'steps'],
    note: 'Reglas de tránsito, señales, física del frenado, condiciones difíciles y siniestros.'
  }
});
