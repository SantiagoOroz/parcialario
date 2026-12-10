/* Sociabilidad y Comunicación Social */
UTN.addSubject({
  id: 'soc',
  name: 'Sociabilidad y Comunicación Social',
  short: 'Sociabilidad',
  color: 'pra',
  blurb: 'Cómo vincularte bien con otras personas: conversar, escuchar, leer al otro, poner límites, resolver conflictos y cuidar tus vínculos.',
  stages: [
{
    id: 'soc-1', title: 'Qué es ser sociable y cómo entrar a una conversación', level: 1,
    lesson: `
<p>La <b>sociabilidad</b> es la capacidad de relacionarte con otras personas de una forma que sea cómoda para vos y para ellas. No es una personalidad: es un conjunto de habilidades que se entrenan, como manejar o cocinar.</p>
<h3>Mitos frecuentes</h3>
<table>
<tr><th>Mito</th><th>Realidad</th></tr>
<tr><td>"Ser sociable es ser extrovertido"</td><td>La extroversión e introversión describen de dónde sacás energía (con gente o en soledad). Un introvertido puede ser muy sociable: simplemente necesita recargar solo después.</td></tr>
<tr><td>"Timidez e introversión son lo mismo"</td><td>La <b>introversión</b> es una preferencia. La <b>timidez</b> es miedo o incomodidad al juicio de los demás: puede tenerla un extrovertido que quiere hablar pero no se anima.</td></tr>
<tr><td>"Los sociables nacen así"</td><td>Es una práctica: se mejora con exposición gradual y repetición.</td></tr>
</table>
<h3>Entrar a una conversación</h3>
<ul>
<li><b>Observá</b> el contexto: ¿están charlando entre dos o hay un grupo abierto? Los grupos con espacio en el círculo suelen estar abiertos.</li>
<li><b>Acercate</b> con una frase simple: "Hola, ¿qué tal? Soy Martina." o un comentario sobre lo que tienen en común: "¿Vos también cursás Álgebra con Pérez?"</li>
<li><b>Escuchá</b> un poco antes de aportar, y sumá algo relacionado con lo que se estaba diciendo.</li>
</ul>
<p>El mejor punto de partida es lo <b>compartido</b>: el lugar, el evento, la comida, la clase. No hace falta una frase ingeniosa; alcanza con una frase amable y una pregunta genuina.</p>
<p><i>Si la timidez te limita mucho en tu vida diaria, un psicólogo puede ayudarte a trabajarla.</i></p>`,
    exercises: [
      { id:'soc-1-01', type:'mc', q:`¿Cuál describe mejor la diferencia entre timidez e introversión?`,
        options:[
          {t:`La introversión es una preferencia por recargar energía en soledad; la timidez es incomodidad ante el juicio ajeno.`, ok:true, why:`Son dimensiones distintas: una es preferencia, la otra es miedo o incomodidad social.`},
          {t:`Son sinónimos: ambas significan no querer hablar con gente.`, ok:false, why:`Un introvertido puede disfrutar de hablar con gente; solo se cansa antes.`},
          {t:`La timidez es una virtud y la introversión un problema.`, ok:false, why:`Ninguna de las dos es una virtud ni un defecto en sí.`},
          {t:`La introversión solo aparece en la adolescencia.`, ok:false, why:`Es un rasgo estable de personalidad, no una etapa.`}],
        hints:[`Una es sobre energía, la otra sobre miedo.`],
        explain:`Introversión: preferencia por recargar energía a solas. Timidez: incomodidad o miedo a ser juzgado. Pueden darse juntas o por separado.` },

      { id:'soc-1-02', type:'tf', q:`Marcá V o F sobre sociabilidad.`,
        statements:[
          {t:`Una persona introvertida puede ser muy sociable.`, ok:true, why:`Sociabilidad es habilidad para vincularse; no depende de cuánta energía te dé la gente.`},
          {t:`Las habilidades sociales se pueden entrenar.`, ok:true, why:`Se mejoran con práctica y exposición gradual.`},
          {t:`Para ser sociable hay que ser el que más habla en el grupo.`, ok:false, why:`Hablar mucho no equivale a vincularse bien; escuchar es igual de importante.`},
          {t:`Una persona extrovertida nunca es tímida.`, ok:false, why:`Puede querer hablar y sentir igual miedo al juicio.`}],
        hints:[`Separá habilidad de personalidad.`],
        explain:`La sociabilidad es un conjunto de habilidades entrenables, independiente de la extroversión. Timidez y extroversión pueden coexistir.` },

      { id:'soc-1-03', type:'fill', lang:'text', q:`Completá con la palabra clave.`,
        code:`La [[0]] es una preferencia por recargar energía en soledad, mientras que la [[1]] es incomodidad ante el juicio de los demás.`,
        blanks:[ {a:['introversión','introversion'], ci:true, hint:'rasgo de personalidad'}, {a:['timidez'], ci:true, hint:'miedo social'} ],
        hints:[`Una empieza con "intro-".`],
        explain:`Introversión = preferencia; timidez = incomodidad social. No son lo mismo.` },

      { id:'soc-1-04', type:'order', lang:'text', q:`Ordená los pasos para sumarte a una charla de un grupo en una fiesta.`,
        lines:[`Observar si el grupo está abierto`, `Acercarte y saludar con una frase simple`, `Escuchar de qué se está hablando`, `Aportar algo relacionado con el tema`, `Hacer una pregunta genuina a alguien del grupo`],
        distractors:[`Interrumpir para cambiar de tema`],
        hints:[`Primero mirar, después hablar.`],
        explain:`Observar, acercarte, escuchar y recién ahí aportar y preguntar. Interrumpir cambiando de tema suele generar rechazo.` },

      { id:'soc-1-05', type:'match', q:`Uní cada término con su definición.`,
        pairs:[
          {l:`Sociabilidad`, r:`Habilidad de vincularte cómodamente con otras personas`},
          {l:`Introversión`, r:`Preferencia por recargar energía en soledad`},
          {l:`Timidez`, r:`Incomodidad o miedo al juicio de los demás`},
          {l:`Terreno común`, r:`Algo compartido que sirve para iniciar una charla`}],
        hints:[`Descartá primero lo más general.`],
        explain:`Cada término describe un aspecto distinto: habilidad, preferencia, emoción y recurso.` },

      { id:'soc-1-06', type:'mc', q:`Escenario: en una charla de la facultad ves a un compañero solo, con el celular en la mano, esperando que empiece la clase. No lo conocés. ¿Qué opción es mejor para arrancar?`,
        options:[
          {t:`"Hola, ¿vos también cursás Física I? Soy Lucía."`, ok:true, why:`Saluda, se presenta y usa terreno común con una pregunta simple.`},
          {t:`Quedarte esperando a que él te hable.`, ok:false, why:`Puede ser que él espere lo mismo; alguien tiene que dar el primer paso.`},
          {t:`"Seguro estás aburridísimo, ¿no?"`, ok:false, why:`Asume cosas sobre el otro y arranca con un tono negativo.`},
          {t:`Contarle de entrada todos tus problemas con la materia.`, ok:false, why:`Es demasiado íntimo para un primer contacto.`}],
        hints:[`Buscá algo compartido y una pregunta simple.`],
        explain:`Un saludo, tu nombre y una pregunta sobre lo que comparten (la materia) es una entrada liviana y fácil de responder.` }
    ]
},
{
    id: 'soc-2', title: 'Mantener una conversación y cerrarla sin incomodar', level: 1,
    lesson: `
<p>Entrar a una conversación es el primer paso; sostenerla es otra habilidad. Se apoya en tres herramientas: <b>preguntas abiertas</b>, <b>hilar temas</b> y <b>cerrar con elegancia</b>.</p>
<h3>Preguntas cerradas vs. abiertas</h3>
<table>
<tr><th>Cerrada (se responde con sí/no)</th><th>Abierta (invita a contar)</th></tr>
<tr><td>"¿Te gustó la peli?"</td><td>"¿Qué fue lo que más te gustó de la peli?"</td></tr>
<tr><td>"¿Trabajás?"</td><td>"¿Y qué hacés de tu vida aparte de estudiar?"</td></tr>
<tr><td>"¿Fuiste de vacaciones?"</td><td>"¿Cómo fueron tus vacaciones?"</td></tr>
</table>
<h3>Hilar temas</h3>
<p>Una conversación fluye cuando agarrás una <b>palabra o dato</b> que dijo el otro y te colgás de ahí: "Dijiste que vivís en Ushuaia, ¿cómo es el invierno ahí?". Evitá saltar a algo sin conexión, como si fuera un interrogatorio.</p>
<h3>Equilibrio</h3>
<p>Compartí algo propio después de preguntar. Si solo preguntás, parece entrevista; si solo contás, parece monólogo. Buscá un ida y vuelta parejo.</p>
<h3>Cerrar sin incomodar</h3>
<ul>
<li>Marcá el cierre con una frase: "Me encantó charlar, tengo que ir a buscar a un amigo."</li>
<li>Dejá una puerta abierta: "Después seguimos hablando de eso" o "Pasame tu usuario y seguimos."</li>
<li>Evitá excusas falsas o desaparecer sin avisar.</li>
</ul>`,
    exercises: [
      { id:'soc-2-01', type:'mc', q:`¿Cuál de estas es una pregunta abierta?`,
        options:[
          {t:`"¿Te gusta tu carrera?"`, ok:false, why:`Se responde con sí o no.`},
          {t:`"¿Qué es lo que más te gusta de tu carrera?"`, ok:true, why:`Invita a explicar y da material para seguir.`},
          {t:`"¿Estudiás acá?"`, ok:false, why:`Cerrada: sí o no.`},
          {t:`"¿Es difícil, no?"`, ok:false, why:`Cerrada y además sugiere la respuesta.`}],
        hints:[`Buscá la que no se contesta con una sola palabra.`],
        explain:`Las preguntas abiertas suelen empezar con qué, cómo, por qué o contame.` },

      { id:'soc-2-02', type:'tf', q:`Marcá V o F sobre mantener una charla.`,
        statements:[
          {t:`Hilar un tema es retomar algo que dijo el otro para profundizar.`, ok:true, why:`Eso le da continuidad a la charla.`},
          {t:`Conviene hacer muchas preguntas seguidas sin contar nada de vos.`, ok:false, why:`Parece interrogatorio; hay que equilibrar con lo propio.`},
          {t:`Es mejor desaparecer sin avisar que decir que te tenés que ir.`, ok:false, why:`Cerrar con una frase amable evita incomodidad.`},
          {t:`Compartir una experiencia propia relacionada puede sostener la conversación.`, ok:true, why:`Genera reciprocidad y confianza.`}],
        hints:[`Pensá en reciprocidad.`],
        explain:`Una buena charla tiene ida y vuelta, hilado de temas y un cierre claro y amable.` },

      { id:'soc-2-03', type:'fill', lang:'text', q:`Completá con la palabra clave.`,
        code:`Una pregunta [[0]] invita a contar con más detalle, y una pregunta [[1]] se responde con sí o no.`,
        blanks:[ {a:['abierta'], ci:true, hint:'invita a explayarse'}, {a:['cerrada'], ci:true, hint:'respuesta corta'} ],
        hints:[`Son opuestas.`],
        explain:`Abiertas para profundizar; cerradas para confirmar datos puntuales.` },

      { id:'soc-2-04', type:'order', lang:'text', q:`Ordená las partes de un cierre amable de conversación.`,
        lines:[`Resumir algo valioso de la charla ("Qué bueno lo que me contaste")`, `Dar la razón del cierre ("Tengo que ir a clase")`, `Dejar una puerta abierta ("Después seguimos")`, `Despedirte con un saludo`],
        distractors:[`Mirar el celular sin decir nada`],
        hints:[`Primero valorás, después cerrás.`],
        explain:`Valorar lo conversado, dar el motivo, dejar una puerta abierta y saludar. Mirar el celular en silencio se siente como desprecio.` },

      { id:'soc-2-05', type:'classify', q:`Clasificá cada pregunta.`,
        cats:[`Abierta`, `Cerrada`],
        items:[
          {t:`"¿Cómo te fue en el examen?"`, c:0, why:`Invita a contar.`},
          {t:`"¿Aprobaste?"`, c:1, why:`Sí o no.`},
          {t:`"¿Qué hacés los fines de semana?"`, c:0, why:`Respuesta amplia.`},
          {t:`"¿Vivís cerca?"`, c:1, why:`Sí o no.`},
          {t:`"Contame de tu proyecto"`, c:0, why:`Invitación abierta.`}],
        hints:[`¿Se responde con una palabra?`],
        explain:`Las abiertas dan más material para continuar.` },

      { id:'soc-2-06', type:'mc', q:`Escenario: charlás con alguien en un cumple, la charla va bien, pero tenés que irte. ¿Qué decís?`,
        options:[
          {t:`"Che, me encantó lo que contaste de tu viaje. Tengo que ir a saludar a otros, después seguimos."`, ok:true, why:`Valora, da motivo y deja una puerta abierta.`},
          {t:`Te vas sin decir nada.`, ok:false, why:`Parece desinterés.`},
          {t:`"Uy, tengo que atender una llamada urgente" (no es cierto).`, ok:false, why:`Una excusa falsa puede descubrirse y daña la confianza.`},
          {t:`Mirás el reloj varias veces hasta que el otro entienda.`, ok:false, why:`Es pasivo y genera incomodidad.`}],
        hints:[`Elegí la opción honesta y amable.`],
        explain:`Un cierre honesto y cálido es mejor que una excusa falsa o un silencio incómodo.` }
    ]
},
{
    id: 'soc-3', title: 'Escucha activa', level: 2,
    lesson: `
<p>La <b>escucha activa</b> (concepto desarrollado por Carl Rogers y otros autores de la psicología humanista) es escuchar con atención plena para entender, no para responder. Escuchar de verdad es lo que más hace que el otro se sienta valorado.</p>
<h3>Cuatro herramientas</h3>
<table>
<tr><th>Herramienta</th><th>Qué hacés</th><th>Ejemplo</th></tr>
<tr><td><b>Parafrasear</b></td><td>Repetir con tus palabras lo que entendiste</td><td>"O sea, sentís que te cargaron con mucho trabajo y no te preguntaron."</td></tr>
<tr><td><b>Validar</b></td><td>Reconocer que la emoción tiene sentido</td><td>"Tiene lógica que estés cansado después de esa semana."</td></tr>
<tr><td><b>Preguntas de seguimiento</b></td><td>Profundizar en lo que dijo</td><td>"¿Y cómo te sentiste cuando pasó?"</td></tr>
<tr><td><b>Silencio y presencia</b></td><td>No interrumpir, dejar pausas, mirar al otro</td><td>Asentir, dejar el celular boca abajo.</td></tr>
</table>
<h3>Errores comunes</h3>
<ul>
<li><b>Interrumpir</b> para dar tu opinión o tu propia anécdota.</li>
<li><b>Aconsejar de entrada</b>: "Lo que tenés que hacer es...". A veces el otro solo necesita ser escuchado.</li>
<li><b>Minimizar</b>: "No es para tanto." Invalida la emoción.</li>
<li><b>Escuchar para contestar</b>: mientras el otro habla, vos preparás tu respuesta.</li>
</ul>
<p>Validar no significa estar de acuerdo: significa reconocer que lo que siente es comprensible desde su punto de vista.</p>`,
    exercises: [
      { id:'soc-3-01', type:'mc', q:`Un amigo te dice: "Estoy agotado, entre el laburo y la facu no doy más." ¿Cuál es una respuesta de escucha activa?`,
        options:[
          {t:`"Todos estamos igual, no es para tanto."`, ok:false, why:`Minimiza su experiencia.`},
          {t:`"Parece que venís con mucha carga encima. ¿Qué es lo que más te pesa?"`, ok:true, why:`Parafrasea y hace una pregunta de seguimiento.`},
          {t:`"Lo que tenés que hacer es dejar la facu."`, ok:false, why:`Da un consejo sin entender.`},
          {t:`"A mí me pasó peor, te cuento..."`, ok:false, why:`Desvía la atención hacia vos.`}],
        hints:[`Reflejá lo que escuchaste y preguntá.`],
        explain:`Parafrasear y hacer una pregunta abierta muestra que escuchaste y deja espacio para seguir.` },

      { id:'soc-3-02', type:'tf', q:`Marcá V o F.`,
        statements:[
          {t:`Parafrasear es repetir con tus palabras lo que entendiste.`, ok:true, why:`Confirma que entendiste bien y le muestra al otro que lo seguís.`},
          {t:`Validar una emoción es estar de acuerdo con todo lo que el otro opina.`, ok:false, why:`Validar es reconocer que la emoción es comprensible, no aprobar todo.`},
          {t:`Interrumpir con una anécdota propia demuestra empatía.`, ok:false, why:`Suele cortar el relato del otro.`},
          {t:`A veces el otro no necesita consejos sino ser escuchado.`, ok:true, why:`Preguntar "¿querés que te ayude a pensar soluciones o querés desahogarte?" evita malentendidos.`}],
        hints:[`Acordate: validar no es aprobar.`],
        explain:`Escuchar activamente implica presencia, parafraseo y validación, sin interrumpir ni apurarse a aconsejar.` },

      { id:'soc-3-03', type:'fill', lang:'text', q:`Completá con la palabra clave.`,
        code:`Cuando repetís con tus palabras lo que el otro dijo, estás [[0]]; cuando reconocés que su emoción es comprensible, estás [[1]].`,
        blanks:[ {a:['parafraseando'], ci:true, hint:'repetir con otras palabras'}, {a:['validando'], ci:true, hint:'reconocer la emoción'} ],
        hints:[`Ambas son gerundios.`],
        explain:`Parafrasear confirma comprensión; validar reconoce la emoción.` },

      { id:'soc-3-04', type:'order', lang:'text', q:`Ordená una respuesta con escucha activa ante "No sé si seguir en esta carrera."`,
        lines:[`Dejar que termine de hablar sin interrumpir`, `Parafrasear: "Estás dudando si esta carrera es para vos"`, `Validar: "Es normal tener dudas en este punto"`, `Preguntar: "¿Qué cosas te hacen dudar?"`],
        distractors:[`Decir "Dejá, no pasa nada, seguí y listo"`],
        hints:[`Primero escuchar, al final preguntar.`],
        explain:`Escuchar, parafrasear, validar y recién ahí profundizar con una pregunta.` },

      { id:'soc-3-05', type:'match', q:`Uní cada conducta con lo que genera.`,
        pairs:[
          {l:`Parafrasear`, r:`Muestra que entendiste`},
          {l:`Minimizar`, r:`Invalida la emoción del otro`},
          {l:`Interrumpir`, r:`Corta el relato y baja la confianza`},
          {l:`Pregunta de seguimiento`, r:`Profundiza en lo que el otro dijo`}],
        hints:[`Dos son recursos útiles y dos son errores.`],
        explain:`Parafrasear y preguntar acercan; minimizar e interrumpir alejan.` },

      { id:'soc-3-06', type:'mc', q:`Escenario: una compañera te cuenta que desaprobó un parcial y está llorando. Tenés tu celular sonando. ¿Qué hacés?`,
        options:[
          {t:`Silenciás el celular, la mirás y decís: "Uf, qué feo. ¿Querés contarme cómo te fue?"`, ok:true, why:`Presencia, validación y pregunta abierta.`},
          {t:`Respondés el mensaje mientras ella habla.`, ok:false, why:`Demuestra desinterés.`},
          {t:`"Seguro aprobás el recuperatorio, no llores."`, ok:false, why:`Minimiza y cierra la emoción.`},
          {t:`Le contás cuántas veces desaprobaste vos.`, ok:false, why:`Cambia el foco hacia vos.`}],
        hints:[`La atención es lo primero.`],
        explain:`Dejar el celular, validar y preguntar son los pilares de la escucha activa.` }
    ]
},
{
    id: 'soc-4', title: 'Empatía y lectura del otro', level: 2,
    lesson: `
<p>La <b>empatía</b> es la capacidad de comprender lo que otra persona siente o piensa desde su punto de vista. Se suele distinguir entre <b>empatía cognitiva</b> (entender lo que piensa o siente) y <b>empatía afectiva</b> (sentir con el otro). Ninguna implica estar de acuerdo.</p>
<h3>Leer señales</h3>
<ul>
<li><b>Palabras</b>: lo que dice y cómo lo dice ("estoy bien" con tono seco no suena igual que con tono tranquilo).</li>
<li><b>Voz</b>: volumen, ritmo, pausas.</li>
<li><b>Cuerpo</b>: postura, gestos, mirada.</li>
<li><b>Contexto</b>: qué le pasó hoy, cómo suele ser.</li>
</ul>
<p>Una señal aislada no alcanza. Es mejor mirar <b>conjuntos de señales</b> y compararlas con cómo es la persona habitualmente.</p>
<h3>Hechos vs. interpretaciones</h3>
<table>
<tr><th>Hecho (observable)</th><th>Interpretación (lo que yo supongo)</th></tr>
<tr><td>"No me respondió el mensaje en dos días."</td><td>"Está enojado conmigo."</td></tr>
<tr><td>"Se fue sin saludar."</td><td>"Me ignora."</td></tr>
<tr><td>"Habló con voz baja toda la reunión."</td><td>"Está aburrido."</td></tr>
</table>
<p>Las interpretaciones pueden ser acertadas, pero son hipótesis. Una buena práctica es <b>chequear</b>: "Noté que estuviste callado hoy, ¿pasó algo?". Así evitás conclusiones apuradas y mostrás interés.</p>`,
    exercises: [
      { id:'soc-4-01', type:'classify', q:`Clasificá cada frase.`,
        cats:[`Hecho`, `Interpretación`],
        items:[
          {t:`"Llegó 20 minutos tarde."`, c:0, why:`Es observable y verificable.`},
          {t:`"Le da igual la reunión."`, c:1, why:`Es una suposición sobre su motivo.`},
          {t:`"No me saludó al entrar."`, c:0, why:`Se puede observar.`},
          {t:`"Está enojada conmigo."`, c:1, why:`Es una inferencia.`},
          {t:`"Cruzó los brazos mientras hablábamos."`, c:0, why:`Es una conducta observable.`}],
        hints:[`¿Lo podría filmar una cámara?`],
        explain:`Un hecho es lo que una cámara registraría. Todo lo demás es interpretación.` },

      { id:'soc-4-02', type:'mc', q:`Tu amiga responde "estoy bien" con voz baja y sin mirarte. ¿Qué conviene?`,
        options:[
          {t:`Aceptar "estoy bien" y no volver a preguntar.`, ok:false, why:`Podría ser cierto, pero el tono sugiere otra cosa.`},
          {t:`Decirle: "Te noto un poco apagada, ¿querés que charlemos?"`, ok:true, why:`Describís lo que observás y ofrecés espacio sin presionar.`},
          {t:`Insistir hasta que te cuente.`, ok:false, why:`Presionar suele generar resistencia.`},
          {t:`Pensar que está enojada con vos.`, ok:false, why:`Es una conclusión sin chequear.`}],
        hints:[`Describí lo que ves, no lo que suponés.`],
        explain:`Chequear con suavidad respeta al otro y evita errores de interpretación.` },

      { id:'soc-4-03', type:'tf', q:`Marcá V o F.`,
        statements:[
          {t:`Empatizar es estar de acuerdo con el otro.`, ok:false, why:`Empatizar es comprender; se puede no estar de acuerdo.`},
          {t:`Una sola señal alcanza para leer a una persona.`, ok:false, why:`Conviene mirar un conjunto de señales y el contexto.`},
          {t:`Las interpretaciones son hipótesis que conviene chequear.`, ok:true, why:`Preguntar evita errores.`},
          {t:`La empatía cognitiva implica entender lo que el otro piensa o siente.`, ok:true, why:`Es la comprensión del punto de vista ajeno.`}],
        hints:[`Empatía no es acuerdo.`],
        explain:`La empatía combina comprensión y cuidado, y se apoya en observar sin concluir apurado.` },

      { id:'soc-4-04', type:'fill', lang:'text', q:`Completá con la palabra clave.`,
        code:`Lo que se puede observar y verificar es un [[0]]; lo que yo supongo sobre el motivo es una [[1]].`,
        blanks:[ {a:['hecho'], ci:true, hint:'observable'}, {a:['interpretación','interpretacion'], ci:true, hint:'suposición'} ],
        hints:[`Una es objetiva y la otra subjetiva.`],
        explain:`Separar hechos de interpretaciones baja los malentendidos.` },

      { id:'soc-4-05', type:'order', lang:'text', q:`Ordená el proceso de chequear una interpretación.`,
        lines:[`Notar una señal ("Estás muy callado hoy")`, `Reconocer que tu lectura es solo una hipótesis`, `Preguntar con curiosidad ("¿Pasó algo?")`, `Escuchar la respuesta sin juzgar`],
        distractors:[`Decirle "Seguro estás enojado conmigo"`],
        hints:[`Primero observar, después preguntar.`],
        explain:`Observar, asumir que es hipótesis, preguntar y escuchar. Afirmar lo que supones lo cierra.` },

      { id:'soc-4-06', type:'mc', q:`Escenario: un compañero de grupo no responde el chat hace dos días. Pensás: "Seguro no le importa el trabajo". ¿Qué conviene?`,
        options:[
          {t:`Escribirle: "Hola, noté que no pudimos hablar estos días. ¿Está todo bien? Necesitamos repartir tareas."`, ok:true, why:`Describe el hecho, abre una pregunta y plantea la necesidad práctica.`},
          {t:`Hablar mal de él con el resto del grupo.`, ok:false, why:`Parte de una suposición no chequeada.`},
          {t:`Hacer todo vos sin avisar.`, ok:false, why:`Acumula resentimiento sin chequear la realidad.`},
          {t:`Escribirle: "Sos un irresponsable".`, ok:false, why:`Juzga en vez de describir.`}],
        hints:[`Hecho primero, interpretación afuera.`],
        explain:`Describir el hecho y preguntar abre la puerta a una explicación.` }
    ]
},
{
    id: 'soc-5', title: 'Lenguaje no verbal y tono de voz', level: 2,
    lesson: `
<p>Además de las palabras, comunicamos con el <b>cuerpo, la mirada, la distancia y la voz</b>. Estas señales se perciben muchas veces antes que las palabras y pueden reforzarlas o contradecirlas.</p>
<h3>Componentes</h3>
<table>
<tr><th>Componente</th><th>Qué comunica</th><th>Consejo</th></tr>
<tr><td><b>Contacto visual</b></td><td>Atención e interés</td><td>Mirá de forma natural; sostenerlo sin pausa se siente invasivo. Podés alternar.</td></tr>
<tr><td><b>Postura</b></td><td>Apertura o cierre</td><td>Cuerpo orientado al otro, hombros relajados.</td></tr>
<tr><td><b>Gestos y expresión</b></td><td>Emoción y énfasis</td><td>Que acompañen lo que decís.</td></tr>
<tr><td><b>Espacio personal</b></td><td>Confianza y cultura</td><td>Observá si el otro retrocede: suele pedir más distancia.</td></tr>
<tr><td><b>Tono de voz</b></td><td>Emoción detrás de la frase</td><td>Cuidá volumen, ritmo y entonación.</td></tr>
</table>
<h3>Coherencia</h3>
<p>Cuando palabras y gestos dicen cosas distintas ("Me encanta tu idea" con tono seco y brazos cruzados), el otro suele creerle más al cuerpo y a la voz. Buscá <b>coherencia</b>: que lo que decís coincida con cómo lo decís.</p>
<p>Los códigos varían según cultura y persona: el espacio personal, el saludo (beso, abrazo, mano) y la mirada no significan lo mismo en todos lados. Ante la duda, observá y adaptate.</p>`,
    exercises: [
      { id:'soc-5-01', type:'mc', q:`Decís "claro, me parece bien" con tono seco, mirada baja y brazos cruzados. ¿Qué probablemente perciba el otro?`,
        options:[
          {t:`Que estás de acuerdo y entusiasmado.`, ok:false, why:`Los gestos contradicen la frase.`},
          {t:`Que hay incoherencia y probablemente no estés tan de acuerdo.`, ok:true, why:`Ante contradicción, se suele creer más al cuerpo y al tono.`},
          {t:`Nada, porque solo importan las palabras.`, ok:false, why:`Las señales no verbales pesan mucho.`},
          {t:`Que sos tímido.`, ok:false, why:`No se puede deducir; lo claro es la incoherencia.`}],
        hints:[`Pensá qué creerías si lo vieras.`],
        explain:`La coherencia entre palabras y cuerpo es clave para que te crean.` },

      { id:'soc-5-02', type:'tf', q:`Marcá V o F.`,
        statements:[
          {t:`El contacto visual natural transmite atención.`, ok:true, why:`Mostrar atención es su función principal.`},
          {t:`Mirar fijo sin pestañear es siempre señal de confianza.`, ok:false, why:`Puede sentirse invasivo.`},
          {t:`Si alguien retrocede al acercarte, quizá necesita más espacio personal.`, ok:true, why:`Es una señal de ajuste de distancia.`},
          {t:`Los gestos significan lo mismo en todas las culturas.`, ok:false, why:`Varían según cultura y persona.`}],
        hints:[`Cuidado con los absolutos.`],
        explain:`El lenguaje no verbal depende del contexto, la cultura y la persona.` },

      { id:'soc-5-03', type:'fill', lang:'text', q:`Completá con la palabra clave.`,
        code:`Cuando lo que decís coincide con tu tono y tus gestos hay [[0]]; la distancia física cómoda entre dos personas se llama espacio [[1]].`,
        blanks:[ {a:['coherencia'], ci:true, hint:'que todo encaje'}, {a:['personal'], ci:true, hint:'cada uno tiene el suyo'} ],
        hints:[`Una empieza con "co-".`],
        explain:`Coherencia: palabras y cuerpo alineados. Espacio personal: distancia cómoda.` },

      { id:'soc-5-04', type:'match', q:`Uní cada señal con lo que suele transmitir.`,
        pairs:[
          {l:`Contacto visual natural`, r:`Atención e interés`},
          {l:`Brazos cruzados y cuerpo girado`, r:`Posible cierre o incomodidad`},
          {l:`Tono monótono`, r:`Puede leerse como desinterés`},
          {l:`Asentir con la cabeza`, r:`Seguimiento y acuerdo con lo que se dice`}],
        hints:[`Son tendencias, no certezas.`],
        explain:`Cada señal sugiere algo, pero conviene confirmarlo con el contexto.` },

      { id:'soc-5-05', type:'classify', q:`Clasificá cada situación.`,
        cats:[`Coherente`, `Incoherente`],
        items:[
          {t:`Decir "me alegra verte" sonriendo y mirando a los ojos`, c:0, why:`Todo está alineado.`},
          {t:`Decir "no estoy enojado" gritando`, c:1, why:`El tono contradice la frase.`},
          {t:`Decir "me da mucha pena" con tono grave y expresión triste`, c:0, why:`Emoción y gesto coinciden.`},
          {t:`Decir "gracias por la ayuda" con ironía y mirando el celular`, c:1, why:`Gesto y tono no acompañan.`}],
        hints:[`¿Coinciden palabras y cuerpo?`],
        explain:`La coherencia genera credibilidad.` },

      { id:'soc-5-06', type:'mc', q:`Escenario: conversás con un compañero y cada vez que te acercás él da un paso atrás. ¿Qué hacés?`,
        options:[
          {t:`Dejás un poco más de distancia y seguís charlando.`, ok:true, why:`Respetás su espacio personal.`},
          {t:`Te acercás más para mostrar confianza.`, ok:false, why:`Va a incomodarlo más.`},
          {t:`Le decís "no seas raro".`, ok:false, why:`Juzgás su reacción.`},
          {t:`Ignorás la señal.`, ok:false, why:`Es información útil.`}],
        hints:[`Leé la señal y adaptate.`],
        explain:`Adaptar la distancia es una forma de empatía no verbal.` }
    ]
},
{
    id: 'soc-6', title: 'Asertividad: decir que no, pedir y poner límites', level: 2,
    lesson: `
<p>La <b>asertividad</b> es expresar tus necesidades, opiniones y límites de forma clara y respetuosa, sin pasar por encima del otro ni dejarte pasar por encima. Es un tema clásico en la obra de Robert Alberti y Michael Emmons (<i>Your Perfect Right</i>), y de Sharon Anthony Bower y Gordon Bower (<i>Asserting Yourself</i>), que propusieron el método DESC (Describir, Expresar, Especificar, Consecuencias).</p>
<h3>Tres estilos</h3>
<table>
<tr><th>Estilo</th><th>Qué hace</th><th>Ejemplo ante un pedido de prestar los apuntes</th></tr>
<tr><td><b>Pasivo</b></td><td>Se calla, cede, evita el conflicto</td><td>"Bueno... dale, no pasa nada." (aunque le moleste)</td></tr>
<tr><td><b>Agresivo</b></td><td>Impone, ataca o desprecia</td><td>"¡Siempre me pedís lo mismo, sos un aprovechado!"</td></tr>
<tr><td><b>Asertivo</b></td><td>Dice lo que piensa con respeto</td><td>"Hoy los necesito para estudiar. Te los puedo pasar mañana a la tarde."</td></tr>
</table>
<h3>Herramientas</h3>
<ul>
<li><b>Decir que no</b> sin pedir disculpas excesivas: "No voy a poder, gracias por pensar en mí."</li>
<li><b>Pedir un favor</b> con claridad: "¿Podrías pasarme el resumen? Lo necesito para el lunes."</li>
<li><b>Poner un límite</b> con calma: "Me incomoda que me hables así. Prefiero que lo hablemos con otro tono."</li>
<li>Usar mensajes en <b>primera persona</b> ("Yo necesito...") en lugar de acusaciones ("Vos siempre...").</li>
</ul>
<p>Ser asertivo no garantiza que el otro esté de acuerdo; garantiza que te expresaste de forma honesta y respetuosa. Existe además el estilo <b>pasivo-agresivo</b> (indirectas, ironías) que conviene evitar.</p>`,
    exercises: [
      { id:'soc-6-01', type:'classify', q:`Clasificá cada frase según el estilo.`,
        cats:[`Pasiva`, `Agresiva`, `Asertiva`],
        items:[
          {t:`"No, hoy no puedo ayudarte. Si querés, el jueves me tomo un rato."`, c:2, why:`Dice que no con claridad y ofrece una alternativa.`},
          {t:`"Bueno, dale, lo hago yo..." (con fastidio, sin decirlo)`, c:0, why:`Cede aunque no quiere.`},
          {t:`"Sos un caradura, siempre dejás todo para último momento."`, c:1, why:`Ataca a la persona.`},
          {t:`"Me gustaría que avisemos con tiempo cuando hay cambios."`, c:2, why:`Expresa una necesidad con respeto.`},
          {t:`"No te preocupes, no me molesta" (cuando sí te molesta)`, c:0, why:`Oculta lo que siente.`},
          {t:`"¡Callate, nadie te preguntó!"`, c:1, why:`Impone y desprecia.`}],
        hints:[`¿Respeta a los dos o a uno solo?`],
        explain:`El estilo asertivo respeta tus derechos y los del otro.` },

      { id:'soc-6-02', type:'mc', q:`Tu compañero te pide por quinta vez los apuntes y no querés prestarlos hoy. ¿Cuál es una respuesta asertiva?`,
        options:[
          {t:`"Hoy los necesito. Te los puedo prestar mañana a la tarde."`, ok:true, why:`Clara, respetuosa y con alternativa.`},
          {t:`"Bueno, tomá" (y te quedás molesto).`, ok:false, why:`Cede y acumula resentimiento.`},
          {t:`"Ya estoy harto de vos."`, ok:false, why:`Agresiva.`},
          {t:`Ignorar el mensaje.`, ok:false, why:`Evasiva, no resuelve nada.`}],
        hints:[`Decí lo que necesitás y ofrecé una alternativa.`],
        explain:`Asertividad: claridad, respeto y, cuando se puede, una alternativa.` },

      { id:'soc-6-03', type:'tf', q:`Marcá V o F.`,
        statements:[
          {t:`Decir que no sin una gran explicación puede ser asertivo.`, ok:true, why:`Tenés derecho a decir que no sin justificarte en exceso.`},
          {t:`Ser asertivo significa que el otro siempre va a estar de acuerdo.`, ok:false, why:`Garantiza honestidad y respeto, no acuerdo.`},
          {t:`Las indirectas e ironías son una forma asertiva de pedir algo.`, ok:false, why:`Son pasivo-agresivas.`},
          {t:`Los mensajes en primera persona ("yo necesito") reducen la acusación.`, ok:true, why:`Hablan de vos, no del defecto del otro.`}],
        hints:[`Asertividad = claridad + respeto.`],
        explain:`La asertividad se basa en expresar con claridad y respeto, sin garantizar el resultado.` },

      { id:'soc-6-04', type:'fill', lang:'text', q:`Completá con la palabra clave.`,
        code:`El estilo que cede aunque le moleste es el [[0]]; el que impone y ataca es el [[1]]; el que expresa con claridad y respeto es el [[2]].`,
        blanks:[ {a:['pasivo'], ci:true, hint:'se calla'}, {a:['agresivo'], ci:true, hint:'ataca'}, {a:['asertivo'], ci:true, hint:'claro y respetuoso'} ],
        hints:[`Son los tres estilos.`],
        explain:`Pasivo, agresivo y asertivo son los tres estilos clásicos de comunicación.` },

      { id:'soc-6-05', type:'order', lang:'text', q:`Ordená un pedido asertivo (modelo DESC de Bower y Bower).`,
        lines:[`Describir la situación con hechos`, `Expresar cómo te afecta o qué sentís`, `Especificar qué te gustaría que cambie`, `Plantear las consecuencias positivas de ese cambio`],
        distractors:[`Acusar de mala intención al otro`],
        hints:[`D-E-S-C`],
        explain:`El método DESC organiza el pedido: Describir, Expresar, Especificar y Consecuencias.` },

      { id:'soc-6-06', type:'mc', q:`Escenario: un compañero de trabajo te pide que cubras su turno, otra vez, y no podés. ¿Qué decís?`,
        options:[
          {t:`"Esta vez no puedo, tengo un compromiso. Si me avisás con más anticipación, lo veo."`, ok:true, why:`Límite claro, sin culpar, con apertura.`},
          {t:`"Dale, no hay problema" (aunque te arruine el plan).`, ok:false, why:`Pasiva: sacrificás tus necesidades.`},
          {t:`"Siempre me hacés lo mismo, no cuentes conmigo nunca más."`, ok:false, why:`Agresiva y generalizadora.`},
          {t:`Hacés que no viste el mensaje.`, ok:false, why:`Evitás en lugar de comunicar.`}],
        hints:[`Decí no con respeto.`],
        explain:`Un límite asertivo es claro, sin ataque y deja espacio para acordar.` }
    ]
},
{
    id: 'soc-7', title: 'Conflictos, feedback y disculpas', level: 2,
    lesson: `
<p>Los conflictos son normales en cualquier vínculo. Lo que cambia la relación es <b>cómo</b> los manejamos. El psicólogo Marshall Rosenberg desarrolló la <b>Comunicación No Violenta (CNV)</b>, que propone cuatro pasos para expresarte sin atacar.</p>
<h3>Los cuatro pasos de la CNV</h3>
<table>
<tr><th>Paso</th><th>Qué es</th><th>Ejemplo</th></tr>
<tr><td><b>Observación</b></td><td>Describir hechos sin juzgar</td><td>"Esta semana llegaste tarde a tres reuniones."</td></tr>
<tr><td><b>Sentimiento</b></td><td>Decir qué sentís</td><td>"Me siento preocupado."</td></tr>
<tr><td><b>Necesidad</b></td><td>Lo que necesitás detrás del sentimiento</td><td>"Necesito poder contar con el equipo."</td></tr>
<tr><td><b>Pedido</b></td><td>Algo concreto y posible</td><td>"¿Podrías avisarme si vas a llegar tarde?"</td></tr>
</table>
<h3>Feedback constructivo</h3>
<ul>
<li>Hablá de <b>conductas concretas</b>, no de la persona ("En la presentación faltó mostrar los resultados" en vez de "Sos desordenado").</li>
<li>Elegí un momento y lugar adecuados; en privado cuando sea una crítica.</li>
<li>Incluí lo que funcionó y lo que se puede mejorar, y proponé algo para probar.</li>
</ul>
<h3>Pedir disculpas</h3>
<p>Una buena disculpa: <b>reconoce lo que hiciste</b>, <b>expresa pesar</b>, <b>asume responsabilidad</b> y <b>propone reparar o cambiar</b>. Evitá el "perdón, pero..." que cancela lo anterior.</p>
<p><i>Ejemplo:</i> "Tenés razón, me olvidé de avisarte y te dejé esperando. Lo lamento. La próxima vez te escribo apenas me entero."</p>`,
    exercises: [
      { id:'soc-7-01', type:'order', lang:'text', q:`Ordená los pasos de la Comunicación No Violenta de Rosenberg.`,
        lines:[`Observación: describir el hecho`, `Sentimiento: decir cómo te sentís`, `Necesidad: nombrar lo que necesitás`, `Pedido: pedir algo concreto`],
        distractors:[`Culpa: señalar quién tuvo la culpa`],
        hints:[`Observar, sentir, necesitar, pedir.`],
        explain:`Los cuatro componentes de la CNV, en ese orden.` },

      { id:'soc-7-02', type:'classify', q:`Clasificá cada frase según el componente de CNV.`,
        cats:[`Observación`, `Sentimiento`, `Necesidad`, `Pedido`],
        items:[
          {t:`"Anoche llegaste a las 3 de la mañana."`, c:0, why:`Es un hecho observable.`},
          {t:`"Me siento angustiado."`, c:1, why:`Expresa una emoción.`},
          {t:`"Necesito tranquilidad para descansar."`, c:2, why:`Es lo que necesitás.`},
          {t:`"¿Podrías avisarme si vas a volver tarde?"`, c:3, why:`Es un pedido concreto y posible.`}],
        hints:[`Hecho, emoción, necesidad, acción.`],
        explain:`Cada frase cumple una función distinta en la CNV.` },

      { id:'soc-7-03', type:'mc', q:`Querés darle feedback a un compañero sobre su presentación. ¿Cuál es la mejor opción?`,
        options:[
          {t:`"Sos muy desordenado."`, ok:false, why:`Etiqueta a la persona.`},
          {t:`"En la presentación, la parte de resultados quedó para el final y se apuró. Podríamos ponerla antes."`, ok:true, why:`Conducta concreta y propuesta.`},
          {t:`"Todo mal."`, ok:false, why:`Vago, sin información útil.`},
          {t:`Se lo decís delante de todo el grupo.`, ok:false, why:`Una crítica conviene darla en privado.`}],
        hints:[`Conducta concreta + propuesta.`],
        explain:`Un feedback útil habla de hechos puntuales y propone un cambio.` },

      { id:'soc-7-04', type:'tf', q:`Marcá V o F.`,
        statements:[
          {t:`En la CNV se empieza describiendo hechos sin juzgar.`, ok:true, why:`La observación va primero.`},
          {t:`"Perdón, pero vos también hiciste lo mismo" es una buena disculpa.`, ok:false, why:`El "pero" cancela la disculpa.`},
          {t:`Una disculpa efectiva incluye asumir responsabilidad.`, ok:true, why:`Sin eso suena vacía.`},
          {t:`Criticar en público ayuda a que el otro mejore.`, ok:false, why:`Suele generar defensa y vergüenza.`}],
        hints:[`Un "pero" cancela la disculpa.`],
        explain:`La CNV y el buen feedback se basan en hechos, respeto y propuestas.` },

      { id:'soc-7-05', type:'fill', lang:'text', q:`Completá con la palabra clave.`,
        code:`La Comunicación No Violenta fue desarrollada por Marshall [[0]] y se basa en observar, sentir, [[1]] y pedir.`,
        blanks:[ {a:['Rosenberg'], ci:true, hint:'apellido del autor'}, {a:['necesitar'], ci:true, hint:'tercer paso'} ],
        hints:[`Cuatro pasos: observar, sentir, ..., pedir.`],
        explain:`Marshall Rosenberg propuso observación, sentimiento, necesidad y pedido.` },

      { id:'soc-7-06', type:'mc', q:`Escenario: dejaste plantado a un amigo en su cumpleaños por olvido. ¿Qué disculpa es mejor?`,
        options:[
          {t:`"Perdón por lo del cumple, me olvidé y sé que te dolió. Lo lamento. ¿Puedo invitarte a cenar esta semana?"`, ok:true, why:`Reconoce, asume, expresa pesar y propone reparar.`},
          {t:`"Perdón, pero estuve a full, vos entendés."`, ok:false, why:`Justifica y quita valor a la disculpa.`},
          {t:`"Perdón si te molestó."`, ok:false, why:`Condicional: no asume que lastimó.`},
          {t:`No decir nada y esperar que se pase.`, ok:false, why:`El silencio suele empeorar la relación.`}],
        hints:[`Reconocer, asumir, reparar.`],
        explain:`La disculpa efectiva incluye reconocimiento, pesar, responsabilidad y reparación.` }
    ]
},
{
    id: 'soc-8', title: 'Amistades y vínculos adultos', level: 2,
    lesson: `
<p>En la adultez, hacer y sostener amigos requiere <b>intención</b>: ya no tenemos la escuela que nos junta todos los días. La buena noticia es que se puede construir con hábitos simples.</p>
<h3>Cómo se forma una amistad</h3>
<ul>
<li><b>Contacto repetido</b>: ver a las mismas personas en un lugar o actividad (club, taller, equipo de estudio) facilita el vínculo.</li>
<li><b>Interés compartido</b>: una actividad común da tema y excusa para encontrarse.</li>
<li><b>Reciprocidad y apertura gradual</b>: contar cosas personales de a poco, en la medida en que el otro también lo hace.</li>
<li><b>Iniciativa</b>: proponer un plan concreto ("¿Venís el sábado a tomar unos mates?") en lugar de "Un día de estos nos juntamos".</li>
</ul>
<h3>Cómo sostener los vínculos</h3>
<table>
<tr><th>Hábito</th><th>Ejemplo</th></tr>
<tr><td>Escribir sin motivo</td><td>"Vi esto y me acordé de vos."</td></tr>
<tr><td>Recordar fechas o hechos importantes</td><td>Preguntar cómo le fue en el examen del que habló.</td></tr>
<tr><td>Estar en lo difícil</td><td>Acompañar sin necesidad de resolver.</td></tr>
<tr><td>Reciprocidad</td><td>Si siempre propone el otro, proponé vos.</td></tr>
</table>
<h3>Trabajo y facultad</h3>
<p>En ámbitos formales, la sociabilidad se expresa en <b>cooperar, saludar, ofrecer ayuda y respetar los tiempos</b>. No hace falta ser amigo íntimo de todos; sí tener relaciones cordiales y confiables. Pertenecer a un grupo (centro de estudiantes, equipo, comunidad) ayuda al sentido de pertenencia, pero conviene que no te exija dejar de ser vos.</p>`,
    exercises: [
      { id:'soc-8-01', type:'mc', q:`¿Qué ayuda más a formar una amistad en la adultez?`,
        options:[
          {t:`Coincidir repetidamente en una actividad compartida y proponer planes concretos.`, ok:true, why:`El contacto repetido y la iniciativa facilitan el vínculo.`},
          {t:`Esperar que el otro tome siempre la iniciativa.`, ok:false, why:`Desgasta la relación.`},
          {t:`Contar toda tu vida en el primer encuentro.`, ok:false, why:`La apertura debe ser gradual.`},
          {t:`Evitar a las personas distintas a vos.`, ok:false, why:`Limita las posibilidades.`}],
        hints:[`Repetición e iniciativa.`],
        explain:`Contacto repetido, interés compartido, reciprocidad e iniciativa son los pilares.` },

      { id:'soc-8-02', type:'tf', q:`Marcá V o F.`,
        statements:[
          {t:`Un plan concreto ("¿Sábado a las 5?") es más efectivo que "un día de estos nos juntamos".`, ok:true, why:`Reduce la ambigüedad.`},
          {t:`Para sostener una amistad alcanza con verse una vez cada muchos años sin contacto.`, ok:false, why:`Los vínculos necesitan mantenimiento.`},
          {t:`La apertura personal debe ser gradual y recíproca.`, ok:true, why:`Cada uno cuenta en la medida que el otro lo hace.`},
          {t:`En el trabajo hay que ser amigo íntimo de todos.`, ok:false, why:`Alcanza con relaciones cordiales y confiables.`}],
        hints:[`Pensá en reciprocidad.`],
        explain:`Los vínculos se construyen de a poco, con iniciativa y reciprocidad.` },

      { id:'soc-8-03', type:'fill', lang:'text', q:`Completá con la palabra clave.`,
        code:`Ver a las mismas personas en una actividad regular genera [[0]] repetido, y compartir cosas personales de a poco y de forma equilibrada es [[1]].`,
        blanks:[ {a:['contacto'], ci:true, hint:'ver seguido'}, {a:['reciprocidad'], ci:true, hint:'dar y recibir'} ],
        hints:[`Un sustantivo empieza con "reci-".`],
        explain:`Contacto repetido y reciprocidad sostienen la amistad.` },

      { id:'soc-8-04', type:'match', q:`Uní cada hábito con su efecto.`,
        pairs:[
          {l:`Escribir "me acordé de vos"`, r:`Mantiene el vínculo vivo`},
          {l:`Proponer un plan concreto`, r:`Convierte la intención en encuentro`},
          {l:`Acompañar sin resolver`, r:`Da apoyo en momentos difíciles`},
          {l:`Saludar y cooperar en la facultad`, r:`Construye relaciones cordiales`}],
        hints:[`Cada hábito tiene un efecto distinto.`],
        explain:`Pequeños gestos sostienen las relaciones.` },

      { id:'soc-8-05', type:'classify', q:`Clasificá cada conducta.`,
        cats:[`Acerca`, `Aleja`],
        items:[
          {t:`Preguntar cómo le fue en el examen del que habló`, c:0, why:`Muestra interés.`},
          {t:`Cancelar planes siempre a último momento`, c:1, why:`Genera desconfianza.`},
          {t:`Ofrecerte para ayudar a estudiar`, c:0, why:`Muestra cooperación.`},
          {t:`Hablar solo de vos`, c:1, why:`Falta de reciprocidad.`},
          {t:`Agradecer una ayuda`, c:0, why:`Refuerza el vínculo.`}],
        hints:[`Reciprocidad e interés.`],
        explain:`Las conductas de interés y reciprocidad acercan.` },

      { id:'soc-8-06', type:'mc', q:`Escenario: hace meses no hablás con un amigo. Querés retomar. ¿Qué hacés?`,
        options:[
          {t:`Escribirle: "Hola, me acordé de vos. ¿Cómo andás? ¿Nos tomamos un café esta semana?"`, ok:true, why:`Retoma el contacto sin reproches y propone un plan.`},
          {t:`No escribirle por vergüenza.`, ok:false, why:`El tiempo agranda la distancia.`},
          {t:`"Hace meses que no me escribís, qué mal amigo."`, ok:false, why:`Empieza con reproche.`},
          {t:`Esperar a que él escriba.`, ok:false, why:`Puede estar esperando lo mismo.`}],
        hints:[`Iniciativa sin reproche.`],
        explain:`Dar el primer paso con calidez suele ser bien recibido.` }
    ]
},
{
    id: 'soc-9', title: 'Comunicación digital y bienestar', level: 3,
    lesson: `
<p>Los chats y las redes ocupan hoy buena parte de nuestra vida social. Pero el texto <b>pierde</b> señales importantes: tono de voz, gestos, expresión. Por eso aparecen los malentendidos.</p>
<h3>Malentendidos por texto</h3>
<table>
<tr><th>Mensaje</th><th>Posible lectura</th><th>Mejor</th></tr>
<tr><td>"ok."</td><td>Seco o enojado</td><td>"Ok, dale, perfecto 🙂"</td></tr>
<tr><td>"Tenemos que hablar"</td><td>Genera ansiedad</td><td>"¿Podemos charlar un rato hoy? Nada grave."</td></tr>
<tr><td>Mensaje largo en MAYÚSCULAS</td><td>Se lee como gritos</td><td>Usá minúsculas y puntuación normal.</td></tr>
</table>
<h3>Buenas prácticas en chats y grupos</h3>
<ul>
<li>Si algo es delicado, pasalo a una <b>llamada o charla en persona</b>.</li>
<li>Releé antes de enviar: ¿cómo suena sin mi voz?</li>
<li>No interpretes silencios como rechazo; la gente puede estar ocupada.</li>
<li>En grupos de WhatsApp, evitá escribir de más en horarios inadecuados y usá menciones y mensajes claros para tareas.</li>
<li>No hables mal de alguien en un grupo donde esa persona puede leerte o donde otros pueden reenviarlo.</li>
</ul>
<h3>Redes sociales y bienestar</h3>
<p>Las redes muestran muchas veces versiones editadas de la vida de otros. Compararse con eso puede afectar el ánimo. Conviene notar <b>cómo te sentís</b> después de usarlas, seguir cuentas que te sumen y poner límites de tiempo.</p>
<h3>Desconectarse sin desaparecer</h3>
<p>Podés avisar: "Esta semana estoy con poco celular, si es urgente llamame". Así evitás que el otro interprete tu silencio como desinterés. Si notás que el uso del celular te genera malestar persistente, consultá con un profesional de la salud mental.</p>`,
    exercises: [
      { id:'soc-9-01', type:'mc', q:`¿Por qué hay tantos malentendidos en los chats?`,
        options:[
          {t:`Porque el texto pierde tono de voz, gestos y expresión.`, ok:true, why:`Sin esas señales, el receptor completa con su propia interpretación.`},
          {t:`Porque la gente escribe más lento.`, ok:false, why:`No tiene relación.`},
          {t:`Porque los chats son siempre agresivos.`, ok:false, why:`No es así.`},
          {t:`Porque no se puede usar puntuación.`, ok:false, why:`Se puede, y ayuda.`}],
        hints:[`¿Qué señales se pierden?`],
        explain:`El texto elimina señales no verbales, y por eso crece el riesgo de malinterpretar.` },

      { id:'soc-9-02', type:'tf', q:`Marcá V o F.`,
        statements:[
          {t:`Conviene pasar a una llamada si el tema es delicado.`, ok:true, why:`La voz aporta tono y reduce malentendidos.`},
          {t:`Un silencio en el chat siempre significa rechazo.`, ok:false, why:`Puede haber mil razones.`},
          {t:`Releer antes de enviar ayuda a evitar tonos mal interpretados.`, ok:true, why:`Te permite ver cómo suena sin tu voz.`},
          {t:`Hablar mal de alguien en un grupo es seguro porque nadie reenvía.`, ok:false, why:`Los mensajes pueden reenviarse o capturarse.`}],
        hints:[`Pensá en cómo suena sin voz.`],
        explain:`La comunicación digital requiere cuidado extra con el tono y la privacidad.` },

      { id:'soc-9-03', type:'fill', lang:'text', q:`Completá con la palabra clave.`,
        code:`En los chats se pierden el tono de voz y los [[0]], por eso conviene pasar a una [[1]] si el tema es delicado.`,
        blanks:[ {a:['gestos'], ci:true, hint:'lenguaje del cuerpo'}, {a:['llamada'], ci:true, hint:'permite escuchar la voz'} ],
        hints:[`Son señales que no se pueden escribir.`],
        explain:`Gestos y tono se pierden en el texto; una llamada los recupera.` },

      { id:'soc-9-04', type:'order', lang:'text', q:`Ordená los pasos para desconectarte sin desaparecer.`,
        lines:[`Decidir cuánto tiempo vas a estar desconectado`, `Avisar a los vínculos importantes`, `Indicar cómo te pueden ubicar si es urgente`, `Desconectarte sin culpa`, `Retomar el contacto al volver`],
        distractors:[`Borrar todas las cuentas sin avisar`],
        hints:[`Avisar antes de irte.`],
        explain:`Avisar y dejar una vía de contacto evita que el silencio se interprete como desinterés.` },

      { id:'soc-9-05', type:'classify', q:`Clasificá cada mensaje.`,
        cats:[`Claro y cálido`, `Puede malinterpretarse`],
        items:[
          {t:`"Dale, gracias! Después te cuento cómo me fue."`, c:0, why:`Tono amable.`},
          {t:`"ok."`, c:1, why:`Puede leerse como seco.`},
          {t:`"Tenemos que hablar."`, c:1, why:`Genera ansiedad sin información.`},
          {t:`"¿Tenés un rato hoy para charlar? Nada grave."`, c:0, why:`Aclara el tono.`}],
        hints:[`Imaginá recibirlo sin conocer la intención.`],
        explain:`Agregar contexto y calidez reduce los malentendidos.` },

      { id:'soc-9-06', type:'mc', q:`Escenario: pasás tiempo en redes y notás que te sentís peor al compararte con otros. ¿Qué es más razonable?`,
        options:[
          {t:`Revisar qué cuentas te hacen sentir mal, ponerte límites de tiempo y dedicar espacio a vínculos reales.`, ok:true, why:`Ajustás el uso según cómo te hace sentir.`},
          {t:`Aumentar el tiempo para entender mejor a los demás.`, ok:false, why:`Puede empeorar la comparación.`},
          {t:`Borrar las redes y no avisar a nadie.`, ok:false, why:`Podés perder vínculos por falta de aviso.`},
          {t:`Ignorar lo que sentís.`, ok:false, why:`Notar el efecto es el primer paso.`}],
        hints:[`Notá cómo te sentís.`],
        explain:`Las redes muestran versiones editadas; usarlas con criterio protege el bienestar.` }
    ]
}
  ],
  exam: {
    title: 'Simulacro de Sociabilidad y Comunicación Social',
    minutes: 30,
    pick: 10,
    types: ['mc','tf','fill','order','classify','match'],
    note: 'Mezcla de conceptos (escucha activa, asertividad, CNV) y escenarios cotidianos para elegir la respuesta más adecuada.'
  }
});
