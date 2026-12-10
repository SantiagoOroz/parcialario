/* Cuerpo humano: los sistemas del cuerpo, uno por uno.
   cn-3 (digestivo) y cn-bio-4 (circulatorio y respiratorio) venían de Biología: se mudan acá con sus ids (se conserva el progreso). */
UTN.addSubject({
  id: 'cuerpo',
  name: 'Cuerpo humano',
  short: 'Cuerpo humano',
  color: 'cn',
  blurb: 'Cómo funciona tu cuerpo, sistema por sistema: digestión, corazón y pulmones, nervios y sentidos, defensas, hormonas, huesos, músculos y riñones.',
  stages: [
  {
    id: 'cuerpo-3', title: 'Sistema nervioso, cerebro y sentidos', level: 2, req: [],
    lesson: `
<p>El sistema nervioso recibe información, la procesa y da órdenes. Tiene dos partes: el <b>sistema nervioso central</b> (encéfalo y médula espinal) y el <b>periférico</b> (los nervios que llegan a todo el cuerpo).</p>
<h3>Neuronas</h3>
<p>Tenés unos <b>86 mil millones</b> de neuronas. Cada una recibe señales por sus <b>dendritas</b> y las envía por el <b>axón</b> como impulso eléctrico. Entre neuronas hay un pequeño espacio, la <b>sinapsis</b>, donde la señal pasa con sustancias químicas: los <b>neurotransmisores</b> (dopamina, serotonina, acetilcolina…). Muchos medicamentos y drogas actúan justamente ahí.</p>
<h3>El encéfalo</h3>
<table>
<tr><th>Parte</th><th>Qué hace</th></tr>
<tr><td>Lóbulo frontal</td><td>Planificar, decidir, controlar impulsos, movimiento voluntario. Termina de madurar cerca de los 25 años.</td></tr>
<tr><td>Lóbulo parietal</td><td>Tacto, posición del cuerpo, orientación en el espacio</td></tr>
<tr><td>Lóbulo temporal</td><td>Audición, lenguaje, memoria (hipocampo)</td></tr>
<tr><td>Lóbulo occipital</td><td>Visión</td></tr>
<tr><td>Cerebelo</td><td>Equilibrio y coordinación (el alcohol lo afecta: por eso se pierde el equilibrio)</td></tr>
<tr><td>Tronco encefálico</td><td>Funciones vitales automáticas: respiración, ritmo cardíaco</td></tr>
</table>
<h3>Reflejos y sistema autónomo</h3>
<p>En un <b>reflejo</b> (sacar la mano del fuego) la orden sale de la <b>médula</b> antes de que el cerebro se entere: por eso es tan rápido. El <b>sistema autónomo</b> controla lo involuntario: el <b>simpático</b> prepara para "luchar o huir" (acelera el corazón, dilata pupilas, frena la digestión) y el <b>parasimpático</b> para "descansar y digerir".</p>
<h3>Sentidos que conviene cuidar</h3>
<p>El <b>oído</b>: el ruido fuerte y prolongado (más de ~85 dB, como auriculares al máximo durante horas) destruye células que <b>no se regeneran</b>. La <b>vista</b>: la retina tiene conos (color, mucha luz) y bastones (poca luz). Y el cerebro mismo: el <b>casco</b> previene lesiones que pueden ser permanentes.</p>`,
    exercises: [
      { id: 'cue3-01', type: 'match', q: 'Uní cada parte del encéfalo con su función principal.',
        pairs: [
          { l: 'Lóbulo frontal', r: 'Planificar, decidir y controlar impulsos' },
          { l: 'Lóbulo occipital', r: 'Visión' },
          { l: 'Lóbulo temporal', r: 'Audición y memoria' },
          { l: 'Cerebelo', r: 'Equilibrio y coordinación' },
          { l: 'Tronco encefálico', r: 'Respiración y ritmo cardíaco' }
        ],
        explain: 'Las funciones complejas usan varias zonas a la vez, pero cada una tiene su especialidad.' },
      { id: 'cue3-02', type: 'order', q: 'Ordená el recorrido de un reflejo (tocás algo muy caliente).',
        lines: ['Receptores de la piel detectan el calor', 'Una neurona sensitiva lleva la señal', 'La médula espinal procesa y responde', 'Una neurona motora lleva la orden', 'El músculo se contrae y retirás la mano', 'Recién después el cerebro registra el dolor'],
        explain: 'El circuito pasa por la médula y no espera al cerebro: ganás milisegundos valiosos.' },
      { id: 'cue3-03', type: 'classify', q: '¿Simpático ("luchar o huir") o parasimpático ("descansar y digerir")?', cats: ['Simpático', 'Parasimpático'],
        items: [
          { t: 'Acelera el corazón', c: 0, why: 'Prepara para la acción.' },
          { t: 'Estimula la digestión', c: 1, why: 'En reposo se digiere.' },
          { t: 'Dilata las pupilas', c: 0, why: 'Entra más luz para ver la amenaza.' },
          { t: 'Desacelera la respiración', c: 1, why: 'Estado de calma.' },
          { t: 'Libera glucosa para los músculos', c: 0, why: 'Energía rápida.' }
        ],
        explain: 'Respirar lento y profundo activa el parasimpático: por eso ayuda a calmar la ansiedad.' },
      { id: 'cue3-04', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'Usamos solo el 10 % del cerebro.', ok: false, why: 'Es un mito: las imágenes cerebrales muestran actividad en todo el cerebro.' },
          { t: 'El daño auditivo por ruido fuerte se recupera solo con descanso.', ok: false, why: 'Las células ciliadas del oído interno no se regeneran.' },
          { t: 'El lóbulo frontal termina de madurar alrededor de los 25 años.', ok: true, why: 'Por eso el control de impulsos mejora en la adultez temprana.' },
          { t: 'Los neurotransmisores transmiten la señal entre neuronas en la sinapsis.', ok: true, why: 'Son mensajeros químicos.' }
        ],
        explain: 'Cuidar el oído y la cabeza es prevención de lesiones irreversibles.' },
      { id: 'cue3-05', type: 'steps', q: 'El impulso nervioso en una neurona motora gruesa viaja a unos <b>100 m/s</b>.',
        steps: [
          { q: '¿Cuántos segundos tarda en recorrer 1 m (de la médula a la mano)?', a: 0.01, tol: 0.001, unit: 's', hint: 'tiempo = distancia ÷ velocidad', explain: '1 ÷ 100 = 0,01 s.' },
          { q: 'Expresalo en milisegundos', a: 10, tol: 0.1, unit: 'ms', explain: '0,01 s = 10 ms.' }
        ],
        explain: 'Es rápido, pero no instantáneo; las sinapsis también suman tiempo. El tiempo de reacción al manejar (cerca de 1 segundo) es mucho mayor: lo dominan percibir y decidir, no la conducción del impulso.' },
      { id: 'cue3-06', type: 'mc', q: '¿Por qué el alcohol hace perder el equilibrio?',
        options: [
          { t: 'Porque afecta al cerebelo, que coordina el equilibrio y los movimientos.', ok: true, why: 'También enlentece los reflejos y afecta el juicio (lóbulo frontal).' },
          { t: 'Porque deshidrata los huesos.', ok: false, why: 'No es el mecanismo.' },
          { t: 'Porque tapa los oídos.', ok: false, why: 'No actúa así.' },
          { t: 'Porque acelera el corazón.', ok: false, why: 'No es la causa de la falta de equilibrio.' }
        ],
        explain: 'Es la razón detrás de las pruebas de equilibrio que usan los controles de alcoholemia.' }
    ]
  },
  {
    id: 'cuerpo-4', title: 'Sistema inmune y vacunas', level: 2, req: [],
    lesson: `
<p>El sistema inmune te defiende de virus, bacterias, hongos y parásitos en tres capas:</p>
<ol>
<li><b>Barreras</b>: piel, mucosas, mocos, lágrimas, ácido del estómago.</li>
<li><b>Inmunidad innata</b>: rápida y general. Inflamación (calor, rojez, hinchazón), <b>fiebre</b> y glóbulos blancos que "comen" invasores (fagocitos). No distingue bien de qué microbio se trata.</li>
<li><b>Inmunidad adaptativa</b>: lenta la primera vez (días), pero <b>específica</b> y con <b>memoria</b>. Los <b>linfocitos B</b> fabrican <b>anticuerpos</b> que marcan al invasor; los <b>linfocitos T</b> matan células infectadas y coordinan la respuesta.</li>
</ol>
<h3>Vacunas</h3>
<p>Una vacuna muestra al sistema inmune una parte o una versión inofensiva del microbio para que arme su <b>memoria sin pasar por la enfermedad</b>. Si después llega el microbio real, la respuesta es rápida y fuerte. Cuando mucha gente está vacunada, el microbio circula menos y se protege también a quienes no pueden vacunarse (bebés, personas inmunodeprimidas): es la <b>inmunidad colectiva</b>. Las vacunas de <b>ARNm</b> le dan a tus células la receta para fabricar una proteína del virus; ese ARN se degrada en días y <b>no modifica tu ADN</b>.</p>
<h3>Cuando falla</h3>
<ul>
<li><b>Alergia</b>: reacción exagerada a algo inofensivo (polen, maní). La <b>anafilaxia</b> (dificultad para respirar, hinchazón, desmayo) es una emergencia: se trata con adrenalina y hay que llamar a emergencias.</li>
<li><b>Autoinmunidad</b>: ataca lo propio (diabetes tipo 1, celiaquía, artritis reumatoide).</li>
<li><b>Inmunodeficiencia</b>: defensas bajas (por ejemplo, por VIH sin tratamiento).</li>
</ul>
<p>Los <b>antibióticos</b> matan bacterias y <b>no sirven contra virus</b> (resfrío, gripe, COVID).</p>`,
    exercises: [
      { id: 'cue4-01', type: 'classify', q: '¿Inmunidad innata o adaptativa?', cats: ['Innata', 'Adaptativa'],
        items: [
          { t: 'Fiebre e inflamación', c: 0, why: 'Respuesta rápida y general.' },
          { t: 'Anticuerpos contra un virus específico', c: 1, why: 'Específicos de ese virus.' },
          { t: 'Memoria que protege años después', c: 1, why: 'Es la base de las vacunas.' },
          { t: 'Fagocitos que "comen" cualquier invasor', c: 0, why: 'No distinguen bien al microbio.' },
          { t: 'Linfocitos T que matan células infectadas', c: 1, why: 'Reconocen células infectadas por un microbio específico.' }
        ],
        explain: 'La innata contiene la infección los primeros días; la adaptativa la termina y recuerda.' },
      { id: 'cue4-02', type: 'order', q: 'Ordená lo que pasa con una vacuna.',
        lines: ['Recibís una parte o versión inofensiva del microbio', 'El sistema inmune la reconoce como extraña', 'Linfocitos B y T se activan y se multiplican', 'Se forman anticuerpos y células de memoria', 'Meses o años después llega el microbio real', 'La respuesta es rápida y evita o atenúa la enfermedad'],
        explain: 'La vacuna "ensaya" la respuesta para que el examen real te encuentre preparado.' },
      { id: 'cue4-03', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'Los antibióticos curan el resfrío y la gripe.', ok: false, why: 'Son virus: los antibióticos no les hacen nada y su mal uso genera resistencia.' },
          { t: 'Las vacunas de ARNm modifican tu ADN.', ok: false, why: 'El ARNm no entra al núcleo y se degrada en días.' },
          { t: 'La fiebre es parte de la defensa del cuerpo.', ok: true, why: 'Dificulta la multiplicación de microbios y acelera la respuesta inmune.' },
          { t: 'La inmunidad colectiva protege a quienes no pueden vacunarse.', ok: true, why: 'El microbio encuentra menos personas para contagiar.' }
        ],
        explain: 'Estos son algunos de los temas de salud con más desinformación: conviene tenerlos claros.' },
      { id: 'cue4-04', type: 'match', q: 'Uní cada componente con su función.',
        pairs: [
          { l: 'Linfocitos B', r: 'Fabrican anticuerpos' },
          { l: 'Linfocitos T', r: 'Matan células infectadas y coordinan' },
          { l: 'Anticuerpos', r: 'Marcan a un invasor específico para destruirlo' },
          { l: 'Piel y mucosas', r: 'Primera barrera física' }
        ],
        explain: 'Cada capa tiene su rol; juntas forman una defensa muy eficaz.' },
      { id: 'cue4-05', type: 'mc', q: 'Una persona comió maní, se le hincha la cara y le cuesta respirar. ¿Qué hacés?',
        options: [
          { t: 'Llamo a emergencias ya; si tiene adrenalina autoinyectable, la ayudo a usarla.', ok: true, why: 'La anafilaxia puede matar en minutos.' },
          { t: 'Le doy agua y espero a ver si se le pasa.', ok: false, why: 'Perder tiempo es lo más peligroso.' },
          { t: 'Le doy un antibiótico.', ok: false, why: 'No es una infección.' },
          { t: 'La hago vomitar.', ok: false, why: 'No sirve y puede empeorar las cosas.' }
        ],
        explain: 'Signos de anafilaxia: dificultad para respirar, hinchazón de cara o garganta, mareo o desmayo tras exponerse a algo.' },
      { id: 'cue4-06', type: 'mc', q: '¿Por qué la segunda vez que te contagiás de varicela (si es que pasa) casi no te enfermás?',
        options: [
          { t: 'Por la memoria inmunológica: la respuesta adaptativa ya está preparada y actúa mucho más rápido.', ok: true, why: 'Es el mismo principio que usan las vacunas.' },
          { t: 'Porque el virus se debilita al conocerte.', ok: false, why: 'El virus no cambia por eso.' },
          { t: 'Porque los antibióticos de la primera vez siguen actuando.', ok: false, why: 'No se usan antibióticos para la varicela y no duran años.' },
          { t: 'Por casualidad.', ok: false, why: 'Hay un mecanismo claro.' }
        ],
        explain: 'Primera exposición: una a dos semanas para una respuesta plena. Segunda: pocos días, gracias a las células de memoria (y los anticuerpos que ya circulan).' }
    ]
  },
  {
    id: 'cuerpo-5', title: 'Hormonas, diabetes y reproducción', level: 2, req: [],
    lesson: `
<p>Las <b>hormonas</b> son mensajeros químicos que viajan por la sangre. Las fabrican las glándulas del <b>sistema endocrino</b>.</p>
<table>
<tr><th>Glándula</th><th>Hormona</th><th>Efecto</th></tr>
<tr><td>Hipófisis</td><td>Varias</td><td>"Glándula maestra": regula a las demás</td></tr>
<tr><td>Tiroides</td><td>Tiroxina</td><td>Ritmo del metabolismo (hipo- e hipertiroidismo)</td></tr>
<tr><td>Páncreas</td><td><b>Insulina</b> / glucagón</td><td>Baja / sube el azúcar (glucosa) en sangre</td></tr>
<tr><td>Suprarrenales</td><td>Adrenalina, cortisol</td><td>Respuesta al estrés</td></tr>
<tr><td>Ovarios / testículos</td><td>Estrógenos, progesterona / testosterona</td><td>Caracteres sexuales, ciclo menstrual, producción de gametos</td></tr>
</table>
<p>Funcionan por <b>retroalimentación negativa</b>, como un termostato: si la glucosa sube, el páncreas libera insulina para bajarla; cuando baja, deja de liberarla.</p>
<h3>Diabetes</h3>
<ul>
<li><b>Tipo 1</b>: autoinmune; el páncreas deja de producir insulina. Suele empezar en la infancia o juventud y requiere insulina siempre.</li>
<li><b>Tipo 2</b>: el cuerpo responde mal a la insulina. Es ~90 % de los casos, se asocia a sedentarismo, exceso de peso y genética, y en muchos casos se puede <b>prevenir o retrasar</b> con actividad física y alimentación.</li>
</ul>
<h3>Reproducción y salud sexual</h3>
<p>Los gametos (óvulos y espermatozoides) se forman por meiosis. El ciclo menstrual dura en promedio ~28 días (es normal que varíe entre ~21 y 35) y la ovulación ocurre aproximadamente a mitad del ciclo. La fecundación ocurre en las trompas; el embrión se implanta en el útero; el embarazo dura unas 40 semanas.</p>
<p>El <b>preservativo</b> es el único método que además de prevenir embarazos previene <b>infecciones de transmisión sexual</b> (VIH, sífilis, gonorrea, VPH…). La vacuna contra el VPH está en el calendario nacional. La anticoncepción de emergencia es para emergencias: cuanto antes se toma, más eficaz. En hospitales y centros de salud públicos hay testeo y métodos gratuitos.</p>`,
    exercises: [
      { id: 'cue5-01', type: 'match', q: 'Uní cada hormona con su efecto.',
        pairs: [
          { l: 'Insulina', r: 'Baja la glucosa en sangre' },
          { l: 'Glucagón', r: 'Sube la glucosa en sangre' },
          { l: 'Adrenalina', r: 'Prepara para una emergencia: acelera el corazón' },
          { l: 'Tiroxina', r: 'Regula el ritmo del metabolismo' },
          { l: 'Cortisol', r: 'Hormona del estrés sostenido' }
        ],
        explain: 'Insulina y glucagón son un par opuesto que mantiene la glucosa estable.' },
      { id: 'cue5-02', type: 'classify', q: '¿Diabetes tipo 1 o tipo 2?', cats: ['Tipo 1', 'Tipo 2'],
        items: [
          { t: 'Es autoinmune: el páncreas deja de producir insulina', c: 0, why: 'El sistema inmune destruye las células que la fabrican.' },
          { t: 'Es alrededor del 90 % de los casos', c: 1, why: 'Es la más común.' },
          { t: 'Se puede prevenir o retrasar con actividad física y alimentación', c: 1, why: 'Está asociada al estilo de vida (y a la genética).' },
          { t: 'Requiere insulina desde el diagnóstico', c: 0, why: 'No hay producción propia.' },
          { t: 'El cuerpo produce insulina pero responde mal a ella', c: 1, why: 'Resistencia a la insulina.' }
        ],
        explain: 'Comparten nombre y síntoma (glucosa alta), pero las causas son distintas.' },
      { id: 'cue5-03', type: 'mc', q: 'Después de comer, la glucosa en sangre sube. ¿Qué pasa?',
        options: [
          { t: 'El páncreas libera insulina, la glucosa entra a las células y el nivel vuelve a la normalidad.', ok: true, why: 'Retroalimentación negativa.' },
          { t: 'El páncreas libera glucagón para subirla todavía más.', ok: false, why: 'El glucagón actúa cuando la glucosa está baja.' },
          { t: 'Nada: la glucosa queda alta hasta la próxima comida.', ok: false, why: 'Eso pasa en la diabetes no tratada, no en un cuerpo sano.' },
          { t: 'Los riñones la eliminan toda.', ok: false, why: 'Solo pierden glucosa cuando está muy alta, como en la diabetes.' }
        ],
        explain: 'Es el ejemplo clásico de cómo el cuerpo mantiene el equilibrio (homeostasis).' },
      { id: 'cue5-04', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'El preservativo es el único método anticonceptivo que también previene infecciones de transmisión sexual.', ok: true, why: 'Los métodos hormonales no protegen de ITS.' },
          { t: 'Todos los ciclos menstruales duran exactamente 28 días.', ok: false, why: '28 es un promedio; entre ~21 y 35 días es normal.' },
          { t: 'La vacuna contra el VPH está en el calendario nacional de vacunación.', ok: true, why: 'Previene la mayoría de los cánceres de cuello uterino, entre otros.' },
          { t: 'La anticoncepción de emergencia está pensada para usarse como método habitual.', ok: false, why: 'Es para emergencias; los métodos regulares son más eficaces.' }
        ],
        explain: 'Información confiable sobre salud sexual evita la mayoría de los problemas.' },
      { id: 'cue5-05', type: 'order', q: 'Ordená el comienzo de un embarazo.',
        lines: ['Ovulación: el ovario libera un óvulo', 'Fecundación en la trompa', 'El cigoto empieza a dividirse', 'Implantación del embrión en el útero'],
        explain: 'La implantación ocurre unos 6 a 10 días después de la fecundación, antes de que la persona sepa que está embarazada.' },
      { id: 'cue5-06', type: 'mc', q: '¿Qué tiene de malo vivir con estrés crónico, desde el punto de vista hormonal?',
        options: [
          { t: 'El cortisol alto sostenido afecta el sueño, el sistema inmune, la presión y el metabolismo.', ok: true, why: 'El sistema está diseñado para picos cortos, no para estar siempre encendido.' },
          { t: 'Nada: el estrés siempre mejora el rendimiento.', ok: false, why: 'Un poco puede ayudar; mucho y sostenido, perjudica.' },
          { t: 'Hace que el páncreas deje de funcionar para siempre.', ok: false, why: 'No es así.' },
          { t: 'Baja la adrenalina a cero.', ok: false, why: 'No funciona así.' }
        ],
        explain: 'Por eso dormir, moverse y tener momentos de descanso no son lujos: regulan tu química.' }
    ]
  },
  {
    id: 'cuerpo-6', title: 'Huesos, músculos y riñones', level: 1, req: [],
    lesson: `
<h3>Esqueleto</h3>
<p>Un adulto tiene <b>206 huesos</b> (al nacer hay más, que después se fusionan). Sirven de sostén, protegen órganos, funcionan como palancas para moverte, guardan calcio y en su <b>médula ósea</b> se fabrican las células de la sangre. El hueso es <b>tejido vivo</b>: se renueva todo el tiempo. La masa ósea llega a su máximo alrededor de los 30 años; después se pierde de a poco, y si se pierde mucho aparece la <b>osteoporosis</b>. Se previene con calcio, vitamina D (sol), ejercicio con impacto y de fuerza, y evitando el tabaco.</p>
<ul>
<li><b>Ligamentos</b>: unen hueso con hueso (en las articulaciones).</li>
<li><b>Tendones</b>: unen músculo con hueso.</li>
<li><b>Cartílago</b>: recubre las articulaciones para que deslicen.</li>
</ul>
<h3>Músculos</h3>
<p>Hay tres tipos: <b>esquelético</b> (voluntario, mueve los huesos), <b>liso</b> (involuntario, en intestino y vasos) y <b>cardíaco</b> (involuntario, no se cansa). Los músculos solo pueden <b>tirar</b>, no empujar: por eso trabajan en <b>pares antagonistas</b> (para doblar el codo se contrae el bíceps y se relaja el tríceps; para estirarlo, al revés).</p>
<h3>Riñones</h3>
<p>Filtran la sangre todo el tiempo: unos <b>180 litros por día</b> de plasma, de los que reabsorben casi todo y producen solo 1 a 2 litros de orina. Eliminan desechos (como la urea), regulan el agua, las sales y la presión arterial. Un color de orina amarillo claro suele indicar buena hidratación. El exceso de sal sube la presión, y el abuso de antiinflamatorios puede dañar los riñones.</p>`,
    exercises: [
      { id: 'cue6-01', type: 'match', q: 'Uní cada estructura con lo que hace.',
        pairs: [
          { l: 'Tendón', r: 'Une músculo con hueso' },
          { l: 'Ligamento', r: 'Une hueso con hueso' },
          { l: 'Cartílago', r: 'Recubre las articulaciones para que deslicen' },
          { l: 'Médula ósea', r: 'Fabrica las células de la sangre' }
        ],
        explain: 'Un "esguince" es una lesión de ligamentos; una "tendinitis", de tendones.' },
      { id: 'cue6-02', type: 'classify', q: '¿Qué tipo de músculo es?', cats: ['Esquelético', 'Liso', 'Cardíaco'],
        items: [
          { t: 'Bíceps', c: 0, why: 'Lo movés voluntariamente.' },
          { t: 'Pared del intestino', c: 1, why: 'Mueve el alimento sin que lo decidas.' },
          { t: 'Corazón', c: 2, why: 'Tejido especial que no se fatiga.' },
          { t: 'Cuádriceps', c: 0, why: 'Músculo del muslo, voluntario.' },
          { t: 'Pared de las arterias', c: 1, why: 'Regula el diámetro de los vasos.' }
        ],
        explain: 'Solo el esquelético responde a tu voluntad; los otros dos trabajan solos.' },
      { id: 'cue6-03', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'Los huesos son tejido muerto, como una piedra.', ok: false, why: 'Son tejido vivo que se renueva constantemente.' },
          { t: 'Los músculos solo pueden tirar, no empujar.', ok: true, why: 'Por eso trabajan en pares opuestos.' },
          { t: 'Un bebé tiene más huesos que un adulto.', ok: true, why: 'Muchos se fusionan al crecer.' },
          { t: 'Los riñones filtran unos 180 litros de plasma por día.', ok: true, why: 'Reabsorben casi todo.' }
        ],
        explain: 'Hueso y músculo responden al uso: se fortalecen cuando se los exige.' },
      { id: 'cue6-04', type: 'steps', q: 'Los riñones filtran unos <b>125 ml</b> de plasma por minuto.',
        steps: [
          { q: '¿Cuántos ml filtran en un día? (1 día = 1440 minutos)', a: 180000, unit: 'ml', explain: '125 · 1440 = 180000 ml.' },
          { q: '¿Cuántos litros son?', a: 180, unit: 'L', explain: '180000 ml = 180 L.' },
          { q: 'Si se reabsorbe el 99 %, ¿cuántos litros de orina quedan?', a: 1.8, tol: 0.05, unit: 'L', hint: '1 % de 180', explain: '180 · 0,01 = 1,8 L.' }
        ],
        explain: 'Filtrar mucho y reabsorber casi todo permite controlar con precisión qué se elimina.' },
      { id: 'cue6-05', type: 'mc', q: 'Para doblar el codo, ¿qué hacen el bíceps y el tríceps?',
        options: [
          { t: 'El bíceps se contrae y el tríceps se relaja.', ok: true, why: 'Para estirarlo, se invierten los roles.' },
          { t: 'Los dos se contraen a la vez.', ok: false, why: 'Se opondrían y el brazo no se movería (salvo para estabilizar).' },
          { t: 'El tríceps empuja el antebrazo hacia arriba.', ok: false, why: 'Los músculos no empujan.' },
          { t: 'El codo se mueve solo.', ok: false, why: 'Lo mueven los músculos.' }
        ],
        explain: 'Pares antagonistas: uno tira, el otro cede.' },
      { id: 'cue6-06', type: 'classify', q: '¿Ayuda a prevenir la osteoporosis o no?', cats: ['Ayuda', 'No ayuda (o perjudica)'],
        items: [
          { t: 'Ejercicio de fuerza y con impacto (caminar, saltar)', c: 0, why: 'El hueso se fortalece cuando recibe carga.' },
          { t: 'Calcio suficiente en la dieta', c: 0, why: 'Es su materia prima.' },
          { t: 'Fumar', c: 1, why: 'Acelera la pérdida ósea.' },
          { t: 'Exponerse algo al sol (vitamina D)', c: 0, why: 'Permite absorber el calcio.' },
          { t: 'Pasar el día sentado', c: 1, why: 'Sin carga, el hueso se debilita.' }
        ],
        explain: 'Lo que hagas antes de los 30 define tu "capital" de hueso para el resto de la vida.' }
    ]
  }
  ],
  exam: {
    title: 'Autoevaluación: cuerpo humano',
    minutes: 30,
    pick: 10,
    types: ['mc', 'tf', 'classify', 'match', 'order', 'steps'],
    note: 'Digestión, corazón y pulmones, sistema nervioso, inmunidad, hormonas, huesos, músculos y riñones.'
  }
});
UTN.moveStage('cn-3', 'cuerpo', 0);
UTN.moveStage('cn-bio-4', 'cuerpo', 1, { req: [] });
UTN.addExercises('cn-bio-4', [
  { id: 'cn-bio-4-02', type: 'order', q: 'Ordená el recorrido de la sangre, empezando cuando vuelve del cuerpo.',
    lines: ['Aurícula derecha', 'Ventrículo derecho', 'Arteria pulmonar', 'Capilares de los pulmones (se oxigena)', 'Venas pulmonares', 'Aurícula izquierda', 'Ventrículo izquierdo', 'Aorta y resto del cuerpo'],
    explain: 'Son dos circuitos: el menor (corazón derecho → pulmones → corazón izquierdo) y el mayor (corazón izquierdo → cuerpo → corazón derecho).' },
  { id: 'cn-bio-4-03', type: 'tf', q: 'Marcá V o F.',
    statements: [
      { t: 'Todas las arterias llevan sangre rica en oxígeno.', ok: false, why: 'La arteria pulmonar lleva sangre pobre en oxígeno hacia los pulmones. "Arteria" significa que sale del corazón.' },
      { t: 'El ventrículo izquierdo tiene la pared más gruesa.', ok: true, why: 'Bombea la sangre a todo el cuerpo.' },
      { t: 'La hemoglobina de los glóbulos rojos transporta el oxígeno.', ok: true, why: 'Contiene hierro: por eso la anemia por falta de hierro cansa.' },
      { t: 'Al inspirar, el diafragma se contrae y baja.', ok: true, why: 'Eso agranda el tórax y entra aire.' }
    ],
    explain: 'Arteria = sale del corazón; vena = vuelve. No depende del oxígeno que lleve.' },
  { id: 'cn-bio-4-04', type: 'match', q: 'Uní cada componente de la sangre con su función.',
    pairs: [
      { l: 'Glóbulos rojos', r: 'Transportan oxígeno' },
      { l: 'Glóbulos blancos', r: 'Defienden contra infecciones' },
      { l: 'Plaquetas', r: 'Participan en la coagulación' },
      { l: 'Plasma', r: 'Parte líquida que lleva nutrientes, hormonas y desechos' }
    ],
    explain: 'Un análisis de sangre común (hemograma) mide justamente estos componentes.' },
  { id: 'cn-bio-4-05', type: 'steps', q: 'Contás <b>18 latidos en 15 segundos</b> en tu muñeca. Cada latido expulsa unos <b>70 ml</b> de sangre.',
    steps: [
      { q: 'Frecuencia cardíaca en latidos por minuto', a: 72, unit: 'lpm', hint: '18 · 4', explain: '18 · 4 = 72 lpm.' },
      { q: 'Sangre bombeada por minuto (en ml)', a: 5040, unit: 'ml', hint: '72 · 70', explain: '72 · 70 = 5040 ml ≈ 5 litros por minuto: casi todo tu volumen de sangre.' }
    ],
    explain: 'En reposo, un adulto suele tener entre 60 y 100 lpm. El corazón bombea por minuto, más o menos, toda la sangre del cuerpo.' },
  { id: 'cn-bio-4-06', type: 'mc', q: 'Te toman la presión y da <b>120/80</b>. ¿Qué significan los números?',
    options: [
      { t: '120 es la presión cuando el corazón se contrae (sistólica) y 80, entre latidos (diastólica), en mmHg.', ok: true, why: 'Es un valor normal.' },
      { t: '120 latidos por minuto y 80 respiraciones.', ok: false, why: 'No son frecuencias.' },
      { t: '120 de glucosa y 80 de colesterol.', ok: false, why: 'Son otros análisis.' },
      { t: 'La temperatura en dos escalas.', ok: false, why: 'No.' }
    ],
    explain: 'Medida en consultorio, en general se habla de hipertensión desde 140/90 (algunas guías usan 130/80). No da síntomas: hay que medirla.' },
  { id: 'cn-bio-4-07', type: 'classify', q: 'Factores de riesgo cardiovascular: ¿se pueden modificar o no?', cats: ['Modificable', 'No modificable'],
    items: [
      { t: 'Tabaquismo', c: 0, why: 'Dejar de fumar baja el riesgo en pocos años.' },
      { t: 'Edad', c: 1, why: 'El riesgo crece con los años.' },
      { t: 'Sedentarismo', c: 0, why: 'Moverse ayuda en casi todo.' },
      { t: 'Antecedentes familiares', c: 1, why: 'Genética.' },
      { t: 'Presión alta', c: 0, why: 'Se controla con hábitos y medicación.' },
      { t: 'Colesterol alto', c: 0, why: 'Dieta, ejercicio y, si hace falta, medicación.' }
    ],
    explain: 'Las enfermedades cardiovasculares son la primera causa de muerte en Argentina y en el mundo, y gran parte del riesgo es modificable.' }
], { lesson: `
<h3>Datos útiles</h3>
<p>El corazón tiene dos mitades que no se mezclan: la derecha manda sangre a los pulmones y la izquierda, al cuerpo. En reposo late entre 60 y 100 veces por minuto. La <b>presión arterial</b> se expresa con dos números (sistólica/diastólica, en mmHg); la hipertensión no da síntomas y es uno de los principales factores de riesgo de infarto y ACV.</p>` });
