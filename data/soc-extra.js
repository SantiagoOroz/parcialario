/* Sociabilidad y Comunicación Social · etapas extra y variantes generadas */
(function(){
UTN.addStages('soc', 999, [
{
  id: 'soc-x1', title: 'Conversar en grupo: turnos, silencios e inclusión', level: 2,
  lesson: `
<p>En un grupo, la conversación funciona como un juego de <b>turnos</b>. Cuando alguien habla sin parar, los demás se callan; cuando nadie arranca, aparece un silencio incómodo. Sociabilizar en grupo es repartir la palabra de forma más o menos pareja, para que nadie se sienta afuera.</p>
<h3>Señales de que el grupo está desparejo</h3>
<table>
<tr><th>Situación</th><th>Qué pasa</th><th>Qué podés hacer</th></tr>
<tr><td>Una persona cuenta todo</td><td>Los demás escuchan y dejan de aportar</td><td>Agradecer el aporte y pasar la palabra: "Qué bueno, ¿y vos qué opinás, Juli?"</td></tr>
<tr><td>Se hace un silencio largo</td><td>Nadie sabe quién arranca</td><td>Retomar con una pregunta abierta sobre algo del contexto</td></tr>
<tr><td>Alguien habla poco</td><td>Puede estar incómodo o esperando una pausa</td><td>Preguntarle algo concreto y fácil de responder, sin ponerlo en el centro</td></tr>
</table>
<h3>Estrategias</h3>
<ul>
<li><b>Dejá terminar</b> a quien habla antes de sumar tu idea. No hace falta ganarle al siguiente comentario.</li>
<li><b>Hilá lo que dijo otro</b>: "Lo que decís de los horarios me hace pensar en..." reparte el protagonismo.</li>
<li><b>Preguntá por nombre</b> a quien está callado, con una pregunta que pueda responder sin presión.</li>
<li><b>Tolerá los silencios</b>: a veces la gente piensa antes de hablar. Cinco segundos de silencio no son un fracaso.</li>
</ul>
<p>Incluir no es forzar. Si la persona no quiere hablar, alcanza con que sepa que su opinión es bienvenida cuando quiera darla.</p>`,
  exercises: [
    { id:'soc-x1-01', type:'mc', q:`Estás en una reunión de estudio y Mauro lleva diez minutos hablando sin parar de su viaje. Los demás apenas acotan algo. ¿Qué es lo más adecuado?`,
      options:[
        {t:`Agradecer lo que contó y pasar la palabra: "Qué bueno, ¿y vos qué opinás, Sofi?"`, ok:true, why:`Reconoce su aporte y reparte la conversación sin dejar a nadie en evidencia.`},
        {t:`Interrumpirlo de golpe para cambiar de tema, aunque sea un tema que a vos te interese mucho más que a él.`, ok:false, why:`Corta de forma brusca y puede hacerlo sentir mal, aunque la intención sea buena.`},
        {t:`Hablar más fuerte para que el grupo te escuche a vos.`, ok:false, why:`Compite por el espacio en lugar de repartirlo.`},
        {t:`Quedarte callado hasta que se canse, sin decir nada.`, ok:false, why:`Deja al grupo en silencio y nadie se suma; tampoco reparte la palabra.`}],
      hints:[`Pensá en cómo repartir la palabra, no en quién gana.`],
      explain:`Monopolizar la charla deja afuera a los demás. Reconocer el aporte y pasar la palabra mantiene el vínculo y reparte los turnos.` },

    { id:'soc-x1-02', type:'tf', q:`Marcá V o F sobre conversar en grupo.`,
      statements:[
        {t:`Hacer una pregunta concreta a alguien que habló poco puede ayudarlo a sumarse.`, ok:true, why:`Una pregunta fácil de responder baja la presión de participar.`},
        {t:`Un silencio de unos segundos indica que la charla murió.`, ok:false, why:`Muchas veces la gente está pensando; un silencio breve es normal.`},
        {t:`Interrumpir para terminar la idea de otra persona es una forma de incluirla.`, ok:false, why:`Le quita la palabra. Incluir es dejarla hablar.`},
        {t:`Hilar tu comentario con lo que dijo una compañera reparte el protagonismo.`, ok:true, why:`Conectar con lo ajeno le da valor a su aporte.`}],
      hints:[`Pensá en qué hace sentir al otro que su palabra vale.`],
      explain:`Incluir es dejar espacio, preguntar con cuidado y reconocer los aportes. Los silencios breves no son un fracaso.` },

    { id:'soc-x1-03', type:'fill', lang:'text', q:`Completá con la palabra clave.`,
      code:`Para que todos participen conviene respetar los [[0]] de habla y evitar [[1]] la charla.`,
      blanks:[ {a:['turnos'], ci:true, hint:'el orden en que se habla'}, {a:['monopolizar'], ci:true, hint:'acaparar la palabra'} ],
      hints:[`Una palabra es el orden de intervención; la otra es acaparar.`],
      explain:`Respetar los turnos y no monopolizar son dos reglas básicas para que el grupo participe.` },

    { id:'soc-x1-04', type:'order', lang:'text', q:`Ordená los pasos para incluir a una compañera que lleva varios minutos sin hablar.`,
      lines:[`Notar que lleva un rato callada`, `Esperar una pausa natural en la charla`, `Hacerle una pregunta concreta y fácil de responder`, `Escuchar su respuesta sin interrumpirla`, `Agradecer su aporte y retomar el hilo del grupo`],
      distractors:[`Decirle en voz alta que siempre se calla`],
      hints:[`Primero observar, después invitar.`],
      explain:`Notar, esperar la pausa, preguntar, escuchar y agradecer. Señalarla en público la pone en evidencia.` },

    { id:'soc-x1-05', type:'match', q:`Uní cada concepto con lo que describe.`,
      pairs:[
        {l:`Monopolizar`, r:`Concentrar la palabra y dejar afuera a los demás`},
        {l:`Hilar`, r:`Conectar tu aporte con lo que dijo otra persona`},
        {l:`Pasar la palabra`, r:`Invitar a otra persona a opinar`},
        {l:`Silencio incómodo`, r:`Pausa que se puede retomar con una pregunta abierta`}],
      hints:[`Cada término describe una acción dentro del grupo.`],
      explain:`Acaparar, conectar, invitar y retomar son formas concretas de repartir la conversación.` },

    { id:'soc-x1-06', type:'classify', q:`Clasificá cada frase según si incluye a alguien o lo deja afuera.`,
      cats:[`Incluye`, `Excluye`],
      items:[
        {t:`"¿Y vos qué pensás de esto, Sofi?"`, c:0, why:`Invita a participar sin presionar.`},
        {t:`"Como ya dijimos todo, sigo yo con mi tema."`, c:1, why:`Corta la participación de los demás.`},
        {t:`"Lo que decís de los horarios me hace pensar en otra cosa. ¿Vos qué opinás, Nico?"`, c:0, why:`Conecta con lo dicho y le da la palabra a otra persona.`},
        {t:`"Dejá, que no entiende de esto."`, c:1, why:`Desvaloriza a una persona del grupo.`}],
      hints:[`¿La frase abre la puerta o la cierra?`],
      explain:`Incluir es invitar y valorar; excluir es cortar o desvalorizar.` },

    { id:'soc-x1-07', type:'mc', q:`Escenario: en el grupo de WhatsApp de un trabajo práctico, tres personas nunca responden. Sabés que una de ellas tiene poco tiempo esta semana. ¿Qué hacés?`,
      options:[
        {t:`Escribir una pregunta concreta a cada uno, con plazo y la opción de avisar.`, ok:true, why:`Invita a participar, ordena las tareas y deja lugar a decir que no.`},
        {t:`Mandar un audio de diez minutos reprochando el silencio.`, ok:false, why:`El reproche genera defensividad y no resuelve la tarea.`},
        {t:`Armar el trabajo solo, sin contarle nada a nadie, y avisar al grupo cuando esté terminado como si nada hubiera pasado.`, ok:false, why:`Resuelve lo práctico, pero deja afuera a todo el grupo.`},
        {t:`Dejar de escribir al grupo para no molestar.`, ok:false, why:`Evitar la charla no reparte la tarea y puede dejar al grupo sin rumbo.`}],
      hints:[`Pensá en una pregunta concreta y fácil de responder.`],
      explain:`Un pedido concreto, con plazo y margen para avisar, incluye a todos sin culpar a nadie.` }
  ]
},
{
  id: 'soc-x2', title: 'Pedir ayuda y agradecer sin sentirte en deuda', level: 2,
  lesson: `
<p>Pedir ayuda no es una señal de debilidad. Muchas personas se sienten halagadas cuando les pedís algo, porque les da la oportunidad de aportar. El problema suele estar en <b>cómo</b> se pide y en <b>cómo</b> se agradece.</p>
<h3>Pedir ayuda bien</h3>
<ul>
<li><b>Sé concreto</b>: "¿Me podrías explicar el punto 3 de la guía?" es mejor que "¿Me ayudás con todo?"</li>
<li><b>Decí el alcance y el plazo</b>: "Si tenés diez minutos esta semana..." le permite decir que sí sin hacer cuentas enormes.</li>
<li><b>Dejá lugar a un no</b>: "Si no podés, no pasa nada, busco en otro lado." Una ayuda dada por obligación pesa.</li>
</ul>
<h3>Agradecer con sentido</h3>
<table>
<tr><th>Agradecimiento genérico</th><th>Agradecimiento específico</th></tr>
<tr><td>"Gracias, sos un genio."</td><td>"Gracias por repasar conmigo los ejercicios de integrales, me salvaste el parcial."</td></tr>
<tr><td>"Gracias por todo."</td><td>"Me sirvió mucho que me pasaras tu resumen, lo usé anoche."</td></tr>
</table>
<h3>Reciprocidad sin contabilidad</h3>
<p>Los vínculos sanos no funcionan como un cuaderno de cuentas, pero sí necesitan equilibrio a lo largo del tiempo. Si siempre recibís y nunca devolvés, la relación se vuelve incómoda. Devolver no tiene que ser exacto ni inmediato: puede ser un café, un apunte o simplemente estar disponible cuando el otro te necesite.</p>
<p>Agradecer bien también implica no convertir cada favor en una deuda. Frases como "Ahora me debés una" convierten la gratitud en presión.</p>`,
  exercises: [
    { id:'soc-x2-01', type:'mc', q:`¿Cuál es la forma más clara de pedir ayuda?`,
      options:[
        {t:`"¿Me ayudás con el trabajo?"`, ok:false, why:`Es vago: la otra persona no sabe qué parte implica ni cuánto tiempo le llevaría.`},
        {t:`"¿Me podrías explicar la diferencia entre estos conceptos? Es para el jueves."`, ok:true, why:`Dice qué necesitás y para cuándo: es concreto y deja margen para responder.`},
        {t:`"Necesito que me resuelvas todo el trabajo práctico, es urgente y no puedo hacerlo solo."`, ok:false, why:`Pide demasiado y deja poco lugar a un no.`},
        {t:`"Si no es mucho pedir, y si podés, alguna vez... ¿no sé?"`, ok:false, why:`Tanta vuelta confunde y resta claridad.`}],
      hints:[`Sé concreto y dejá lugar a un no.`],
      explain:`Una petición clara dice qué, para cuándo y deja margen para responder sin presión.` },

    { id:'soc-x2-02', type:'tf', q:`Marcá V o F sobre pedir y agradecer ayuda.`,
      statements:[
        {t:`Agradecer de forma específica muestra que realmente prestaste atención a la ayuda.`, ok:true, why:`Nombrar lo que hizo el otro demuestra que lo valorás de verdad.`},
        {t:`Conviene decir "me debés una" para que el otro sepa que lo vas a tener en cuenta.`, ok:false, why:`Convierte el favor en una deuda y puede generar presión.`},
        {t:`Devolver un favor no tiene que ser exacto ni inmediato.`, ok:true, why:`La reciprocidad se da a lo largo del tiempo y de distintas formas.`},
        {t:`Pedir ayuda con un plazo y un alcance concreto facilita que el otro pueda decir que sí.`, ok:true, why:`Un pedido acotado reduce el costo de responder.`}],
      hints:[`Pensá en la reciprocidad como algo que se construye en el tiempo.`],
      explain:`Agradecer con detalle y devolver con el tiempo fortalecen el vínculo; las deudas explícitas lo tensan.` },

    { id:'soc-x2-03', type:'fill', lang:'text', q:`Completá con la palabra clave.`,
      code:`Un agradecimiento es más valioso cuando es [[0]], es decir, cuando nombra lo que la otra persona hizo. Y para no sentirte en [[1]], podés devolver el favor cuando puedas.`,
      blanks:[ {a:['específico','especifico'], ci:true, hint:'lo opuesto a genérico'}, {a:['deuda'], ci:true, hint:'lo que queda pendiente'} ],
      hints:[`Pensá en nombrar lo concreto.`],
      explain:`Agradecer con detalle y devolver sin contabilidad mantiene el vínculo equilibrado.` },

    { id:'soc-x2-04', type:'order', lang:'text', q:`Ordená los pasos para pedir ayuda de forma clara y respetuosa.`,
      lines:[`Identificar qué parte exacta necesitás`, `Pensar cuánto tiempo y esfuerzo implica para la otra persona`, `Pedir con concreción y con un plazo`, `Dejar lugar para que diga que no`, `Agradecer de forma específica al terminar`],
      distractors:[`Exigir una respuesta inmediata`],
      hints:[`Primero entender tu necesidad, después pedir.`],
      explain:`Definir la necesidad, medir el costo para el otro, pedir con claridad, dejar lugar al no y agradecer con detalle.` },

    { id:'soc-x2-05', type:'match', q:`Uní cada término con lo que significa.`,
      pairs:[
        {l:`Agradecimiento específico`, r:`Nombra lo que el otro hizo y para qué te sirvió`},
        {l:`Pedido concreto`, r:`Indica qué necesitás, cuánto y hasta cuándo`},
        {l:`Reciprocidad`, r:`Devolver el favor en la medida de tus posibilidades`},
        {l:`Presión por deuda`, r:`Convierte el favor en una obligación incómoda`}],
      hints:[`Unos describen cómo pedir o agradecer; otro, una dinámica del vínculo.`],
      explain:`Estos conceptos describen cómo pedir, agradecer y devolver sin generar tensiones.` },

    { id:'soc-x2-06', type:'classify', q:`Clasificá cada agradecimiento según sea sólido o débil.`,
      cats:[`Sólido`, `Débil`],
      items:[
        {t:`"Gracias por explicarme la guía, la entendí por fin."`, c:0, why:`Nombra lo que hizo y el efecto que tuvo.`},
        {t:`"Gracias, sos un capo."`, c:1, why:`Es amable, pero no dice qué te sirvió.`},
        {t:`"Gracias por los apuntes del martes, me salvaron el examen."`, c:0, why:`Es específico y muestra el impacto real.`},
        {t:`"Gracias por todo."`, c:1, why:`Es genérico y podría decírsele a cualquiera.`}],
      hints:[`¿Se entiende qué hizo la otra persona?`],
      explain:`Un agradecimiento que nombra la acción y su efecto se siente sincero; el genérico se diluye.` },

    { id:'soc-x2-07', type:'mc', q:`Escenario: un compañero te prestó su notebook para una entrega y ya te la devolvió. ¿Cuál es el mejor agradecimiento?`,
      options:[
        {t:`"Gracias, me salvaste: con tu notebook llegué a entregar a tiempo. Avisame si necesitás algo."`, ok:true, why:`Es específico, reconoce el impacto y se ofrece a devolver el favor sin cobrarlo.`},
        {t:`"Bien, gracias. Chau."`, ok:false, why:`Es correcto, pero seco: no muestra que valoraste la ayuda.`},
        {t:`"Ya te devolví, así que ahora me debés una."`, ok:false, why:`Convierte la gratitud en una deuda.`},
        {t:`"Gracias, sos lo mejor del mundo, de verdad no sé qué habría hecho sin vos. Nunca lo voy a olvidar."`, ok:false, why:`Es exagerado y genérico: no dice qué te sirvió.`}],
      hints:[`Buscá el agradecimiento que nombra lo que pasó.`],
      explain:`Agradecer con detalle y ofrecerte a devolver el favor, sin deudas explícitas, es lo más sincero.` }
  ]
},
{
  id: 'soc-x3', title: 'Hacer contactos sin sonar forzado', level: 2,
  lesson: `
<p>El <b>networking</b> suena a algo comercial, pero en realidad es algo cotidiano: conocer gente que puede aportarte ideas, oportunidades o simplemente compañía profesional. Se vuelve forzado cuando el objetivo es "sacar algo" en lugar de conocer a la persona.</p>
<h3>Presentarte en una frase</h3>
<p>Una buena presentación tiene tres partes: <b>quién sos</b>, <b>qué estudiás o hacés</b> y <b>algo que te interese</b>. Por ejemplo: "Soy Tomás, estudio Sistemas en la UTN y estoy armando mi primer proyecto con Python." No hace falta un discurso.</p>
<h3>El seguimiento</h3>
<p>Después de conocer a alguien, el contacto se consolida con un mensaje corto y específico dentro de los días siguientes. Mencionar algo que se habló muestra que escuchaste:</p>
<table>
<tr><th>Momento</th><th>Mensaje forzado</th><th>Mensaje natural</th></tr>
<tr><td>Al día siguiente de una charla en un evento</td><td>"Hola, ¿cómo estás? Quería ver si podés ayudarme con mi carrera."</td><td>"Hola, Laura, soy Tomás. Nos conocimos ayer en la charla de datos y me quedó dando vueltas lo del proyecto de visualización. ¿Te pasó el enlace?"</td></tr>
</table>
<ul>
<li><b>Dar antes de pedir</b>: compartir un recurso, una noticia o una idea que pueda interesarle.</li>
<li><b>Ser breve</b>: dos o tres líneas alcanzan.</li>
<li><b>Aceptar que no todos responden</b>: no es un rechazo personal; la gente anda con poco tiempo.</li>
</ul>
<p>La clave es tratar el contacto como una relación que se cuida de a poco, no como una lista de favores.</p>`,
  exercises: [
    { id:'soc-x3-01', type:'mc', q:`¿Cuál es la presentación más natural en un evento de la facultad?`,
      options:[
        {t:`"Soy Tomás, estudio Sistemas en la UTN y me interesa la programación de videojuegos."`, ok:true, why:`Dice quién es, qué estudia y un punto de interés para conversar.`},
        {t:`"Soy Tomás, el mejor alumno de mi curso, así que seguro te interesa conocerme."`, ok:false, why:`Se autoelogia y suena forzado.`},
        {t:`"Tomás. Eso es todo."`, ok:false, why:`Es tan escueto que no da ningún punto de conexión.`},
        {t:`"Soy Tomás, tengo 20 años, vivo en Río Grande, tengo dos gatos, juego al fútbol y estudio Sistemas."`, ok:false, why:`Enumera datos sin foco y agota al otro.`}],
      hints:[`Tres cosas: quién sos, qué hacés y un punto de interés.`],
      explain:`Una presentación breve con un punto de interés abre una conversación sin sonar a discurso.` },

    { id:'soc-x3-02', type:'tf', q:`Marcá V o F sobre contactos y seguimientos.`,
      statements:[
        {t:`Un buen seguimiento menciona algo que se habló en el encuentro.`, ok:true, why:`Demuestra que escuchaste y le da un motivo concreto para responder.`},
        {t:`Conviene escribirle a alguien recién conocido para pedirle un favor grande.`, ok:false, why:`Sin vínculo previo, un pedido grande suena forzado.`},
        {t:`Compartir un recurso útil antes de pedir algo genera un vínculo más natural.`, ok:true, why:`Dar primero construye reciprocidad.`},
        {t:`Si alguien no responde a tu seguimiento, conviene insistir todos los días.`, ok:false, why:`La insistencia presiona; un mensaje más, con calma, alcanza.`}],
      hints:[`Pensá en lo que se siente recibir un mensaje presionado.`],
      explain:`Un seguimiento breve, específico y generoso funciona mejor que la insistencia o el pedido prematuro.` },

    { id:'soc-x3-03', type:'fill', lang:'text', q:`Completá con la palabra clave.`,
      code:`Una presentación útil dice quién sos, qué estudiás o hacés y algo que te [[0]]. El seguimiento, en cambio, conviene que sea [[1]].`,
      blanks:[ {a:['interesa','interese'], ci:true, hint:'algo que te motiva'}, {a:['breve'], ci:true, hint:'corto'} ],
      hints:[`La segunda palabra describe la extensión del mensaje.`],
      explain:`Presentarte con un punto de interés y hacer un seguimiento breve son la base del contacto natural.` },

    { id:'soc-x3-04', type:'order', lang:'text', q:`Ordená los pasos de un seguimiento después de conocer a alguien en un evento.`,
      lines:[`Recordar un tema concreto que se habló`, `Escribir un mensaje corto y específico`, `Compartir algo útil que pueda interesarle`, `Proponer un encuentro breve, si tiene sentido`, `Aceptar la respuesta, sea cual sea`],
      distractors:[`Enviar el mismo mensaje genérico a todos los contactos`],
      hints:[`Primero recordar, después escribir.`],
      explain:`Recordar el tema, escribir breve, dar algo útil, proponer si corresponde y aceptar la respuesta forman un seguimiento natural.` },

    { id:'soc-x3-05', type:'match', q:`Uní cada concepto con lo que describe.`,
      pairs:[
        {l:`Autopresentación`, r:`Quién sos, qué hacés y un punto de interés`},
        {l:`Seguimiento específico`, r:`Retoma algo que se habló en el encuentro`},
        {l:`Dar antes de pedir`, r:`Aporta algo útil antes de necesitar algo`},
        {l:`Presión por respuesta`, r:`Insistir de forma incómoda cuando el otro no contesta`}],
      hints:[`Dos describen buenas prácticas y dos, errores.`],
      explain:`Presentarte, retomar lo hablado y dar primero acercan; presionar aleja.` },

    { id:'soc-x3-06', type:'classify', q:`Clasificá cada mensaje según suene natural o forzado.`,
      cats:[`Natural`, `Forzado`],
      items:[
        {t:`"Hola, nos conocimos en el taller de robótica. ¿Seguís con el proyecto del brazo?"`, c:0, why:`Retoma un contexto compartido.`},
        {t:`"Hola, ¿cuándo me podés recomendar en tu empresa? Es urgente."`, c:1, why:`Pide algo grande sin vínculo previo.`},
        {t:`"Te comparto este artículo de lo que hablamos ayer, quizás te sirva."`, c:0, why:`Da algo útil y recuerda el tema.`},
        {t:`"Hola, vi que sos muy exitoso, así que necesito tus contactos."`, c:1, why:`Adula y pide de entrada.`}],
      hints:[`¿El mensaje da algo o solo pide?`],
      explain:`Un contacto natural parte de algo compartido y ofrece algo; el forzado adula o pide de entrada.` },

    { id:'soc-x3-07', type:'mc', q:`Escenario: en un congreso conociste a una ingeniera con la que charlaste veinte minutos sobre energías renovables. Dos semanas después querés retomar el contacto. ¿Qué hacés?`,
      options:[
        {t:`Le escribís un mensaje breve recordando la charla y compartís un artículo, sin pedir nada.`, ok:true, why:`Retoma el vínculo desde lo compartido y da algo sin presionar.`},
        {t:`Le escribís pidiéndole que te recomiende para un puesto esta semana, aunque apenas la conocés y no hubo ningún seguimiento desde el congreso.`, ok:false, why:`Pide algo grande sin vínculo consolidado.`},
        {t:`No le escribís, porque ya pasó mucho tiempo y sería raro.`, ok:false, why:`El silencio agranda la distancia; un mensaje breve sigue siendo bienvenido.`},
        {t:`Le mandás una cadena de mensajes con todo tu currículum adjunto.`, ok:false, why:`Es invasivo y convierte el contacto en una postulación.`}],
      hints:[`Retomá desde lo que compartieron, sin pedir nada todavía.`],
      explain:`Un recordatorio breve con algo útil reactiva el vínculo sin sonar a búsqueda de favores.` }
  ]
},
{
  id: 'soc-x4', title: 'Presencia digital: publicar, comentar y respetar la privacidad ajena', level: 3,
  lesson: `
<p>Lo que publicás y comentás en redes forma parte de tu vida social. Una foto, un comentario o una captura pueden tener mucho más alcance del que imaginaste, y muchas veces afectan a personas que no eligieron estar ahí. La <b>presencia digital</b> responsable implica pensar en quién aparece, en qué contexto y con qué consecuencias.</p>
<h3>Antes de publicar</h3>
<ul>
<li>¿Aparece alguien más? Si es así, preguntale antes. Si pide que no se publique, no se publica.</li>
<li>¿Se entiende sin contexto? Una frase sacada de una charla puede sonar muy distinta.</li>
<li>¿Lo dirías en voz alta frente a esa persona? Si la respuesta es no, conviene pensarlo de nuevo.</li>
</ul>
<h3>Comentar y responder</h3>
<table>
<tr><th>Situación</th><th>Lo que conviene</th></tr>
<tr><td>Un comentario crítico sobre una publicación ajena</td><td>Argumentar sobre la idea, sin ataques personales</td></tr>
<tr><td>Un malentendido público</td><td>Responder breve en público y, si hace falta, seguir en privado</td></tr>
<tr><td>Un tema personal o delicado de alguien</td><td>Escribir en privado, no en el hilo visible</td></tr>
<tr><td>Un chat privado que alguien quiere compartir</td><td>No reenviarlo; preguntar antes si la otra persona está de acuerdo</td></tr>
</table>
<p>Las <b>capturas de pantalla</b> merecen un cuidado especial: lo que se compartió en privado no pasa a ser público solo porque lo tengas. Respetar eso es parte de la confianza en cualquier grupo.</p>`,
  exercises: [
    { id:'soc-x4-01', type:'mc', q:`¿Qué conviene hacer antes de publicar una foto de un grupo de amigos?`,
      options:[
        {t:`Preguntar a quienes aparecen si quieren que se publique, y bajarla si alguien lo pide.`, ok:true, why:`Respeta el consentimiento de cada persona que aparece.`},
        {t:`Publicarla sin preguntar: si están en la foto, ya aceptaron implícitamente y no hace falta molestarlos con eso.`, ok:false, why:`Estar en una foto no equivale a autorizar su publicación.`},
        {t:`Etiquetar a todos sin avisar para que vean la publicación.`, ok:false, why:`Etiquetar sin aviso expone a las personas sin su consentimiento.`},
        {t:`Publicarla solo si salís bien vos.`, ok:false, why:`Piensa solo en tu imagen y deja de lado la de los demás.`}],
      hints:[`Preguntá antes, no después.`],
      explain:`Estar en una foto no es lo mismo que haber dado permiso para publicarla. Consultar es la forma respetuosa.` },

    { id:'soc-x4-02', type:'tf', q:`Marcá V o F sobre privacidad y respuestas en redes.`,
      statements:[
        {t:`Una captura de un chat privado puede reenviarse fácilmente, por eso conviene preguntar antes de compartirla.`, ok:true, why:`Lo que se comparte en privado no siempre debe pasar a un grupo.`},
        {t:`Si alguien pide que bajes una foto suya, lo correcto es bajarla.`, ok:true, why:`Respetar ese pedido es parte del cuidado de la privacidad ajena.`},
        {t:`Responder un comentario ofensivo con otro ofensivo mantiene el respeto.`, ok:false, why:`Escalar el conflicto en público daña a todos, incluido vos.`},
        {t:`Un tema delicado de un compañero se trata mejor en privado que en un hilo público.`, ok:true, why:`Así se protege a la persona y se evita la exposición.`}],
      hints:[`Pensá qué pasaría si el contenido llegara a otros.`],
      explain:`La presencia digital respetuosa protege la privacidad ajena y evita escalar conflictos en público.` },

    { id:'soc-x4-03', type:'fill', lang:'text', q:`Completá con la palabra clave.`,
      code:`Antes de publicar, preguntá si aparece alguien más: eso es pedir [[0]]. Un tema personal se resuelve mejor en un mensaje [[1]].`,
      blanks:[ {a:['permiso'], ci:true, hint:'autorización'}, {a:['privado','privada'], ci:true, hint:'que no es público'} ],
      hints:[`Las dos palabras hablan de autorización y de alcance.`],
      explain:`Pedir permiso antes de publicar y tratar lo delicado en privado son dos hábitos de respeto digital.` },

    { id:'soc-x4-04', type:'order', lang:'text', q:`Ordená los pasos para responder un comentario que te molestó en una de tus publicaciones.`,
      lines:[`Leer el comentario completo y esperar a calmarte`, `Identificar si el punto es válido o es un ataque`, `Responder con una frase breve y sin insultos`, `Si el tema es personal, seguir la charla en un mensaje privado`],
      distractors:[`Responder en caliente con insultos`],
      hints:[`Primero calmarte, después responder.`],
      explain:`Calmarte, evaluar, responder breve y pasar a privado si corresponde evita que el conflicto crezca.` },

    { id:'soc-x4-05', type:'match', q:`Uní cada acción con el riesgo o el cuidado que implica.`,
      pairs:[
        {l:`Captura de pantalla`, r:`Puede reenviarse y sacarse de contexto`},
        {l:`Etiquetar a alguien`, r:`Lo expone ante su círculo sin avisar`},
        {l:`Pedir permiso antes de publicar`, r:`Respeta la privacidad ajena`},
        {l:`Responder en privado`, r:`Permite tratar un tema delicado sin exposición`}],
      hints:[`Dos son riesgos y dos son cuidados.`],
      explain:`Las capturas y las etiquetas pueden exponer; pedir permiso y responder en privado cuidan a los demás.` },

    { id:'soc-x4-06', type:'classify', q:`Clasificá cada acción digital según sea respetuosa o invasiva.`,
      cats:[`Respetuosa`, `Invasiva`],
      items:[
        {t:`Publicar una foto grupal después de consultarlo con todos`, c:0, why:`Cuenta con el acuerdo de quienes aparecen.`},
        {t:`Compartir en el grupo de la facultad una captura de un chat privado`, c:1, why:`Expone una conversación que era privada.`},
        {t:`Comentar una publicación con un argumento claro y sin insultos`, c:0, why:`Discute la idea con respeto.`},
        {t:`Etiquetar a un compañero en una queja sobre su trabajo`, c:1, why:`Lo expone sin que lo haya pedido.`}],
      hints:[`¿Quién decidió que esto se viera?`],
      explain:`La diferencia está en el consentimiento y en si se discute la idea o se expone a la persona.` },

    { id:'soc-x4-07', type:'mc', q:`Escenario: en un grupo de WhatsApp con cuarenta personas, un compañero comparte una captura de un mensaje privado que vos le escribiste. ¿Qué hacés?`,
      options:[
        {t:`Le pedís en privado que la baje y le explicás que ese mensaje era personal.`, ok:true, why:`Pone el límite con calma y en un espacio no público.`},
        {t:`Respondés en el grupo con otra captura de un mensaje tuyo, para desquitarte y que todos vean que vos también podés exponer a alguien.`, ok:false, why:`Escala la exposición y cruza el mismo límite que te molestó.`},
        {t:`Te quedás callado y dejás pasar, aunque te moleste.`, ok:false, why:`Tu malestar también importa; si no lo decís, la exposición puede repetirse.`},
        {t:`Reenviás la captura a otro grupo para que todos vean qué pasó.`, ok:false, why:`Amplía la exposición de una conversación privada.`}],
      hints:[`Poné el límite en privado.`],
      explain:`Un límite claro y en privado protege tu intimidad sin exponer a nadie más.` }
  ]
}
]);

/* ---------- variantes generadas de las etapas soc-1 a soc-9 ---------- */
const S = UTN.subjects.find(s => s.id === 'soc');
if (!S) return;

const O = (t, ok, why) => ({ t, ok, why });

/* gen de opción múltiple: elige un escenario del pool y desordena las opciones */
function mkMC(pool, hints){
  return (R) => {
    const sc = R.pick(pool);
    return {
      q: sc.q,
      options: R.shuffle(sc.o.map(o => ({ t: o.t, ok: o.ok, why: o.why }))),
      hints: hints.slice(),
      explain: sc.e
    };
  };
}

/* gen de verdadero/falso: elige un escenario del pool y mezcla las afirmaciones */
function mkTF(pool, hints){
  return (R) => {
    const sc = R.pick(pool);
    return {
      q: sc.q,
      statements: R.shuffle(sc.s.map(o => ({ t: o.t, ok: o.ok, why: o.why }))),
      hints: hints.slice(),
      explain: sc.e
    };
  };
}

function addVariants(stageId, vars){
  const st = S.stages.find(x => x.id === stageId);
  if (!st) return;
  vars.forEach((v, i) => {
    st.exercises.push({
      id: stageId + '-v' + (i + 1),
      type: v.type,
      q: v.type === 'mc' ? 'Elegí la respuesta más adecuada.' : 'Marcá V o F.',
      gen: v.type === 'mc' ? mkMC(v.pool, v.hints) : mkTF(v.pool, v.hints)
    });
  });
}

/* ===== soc-1: entrar a una conversación, introversión y timidez ===== */
addVariants('soc-1', [
  { type:'mc', hints:[`Buscá algo compartido y una pregunta simple.`], pool:[
    { q:`Llegás a una reunión donde varios conocidos charlan sobre un recital al que fuiste. ¿Cómo entrás?`, e:`Sumarse con algo vivido y una pregunta simple es la entrada más liviana.`, o:[
      O(`Decís "Yo también fui, ¿en qué sector estaban? ¿Se escuchó bien desde atrás?" y escuchás lo que te cuentan.`, true, `Usa algo compartido y abre una pregunta fácil.`),
      O(`Te quedás parado esperando que alguien te invite.`, false, `Esperar la invitación deja la iniciativa en el otro y te aísla.`),
      O(`Cambiás de tema de golpe.`, false, `Corta la charla y te pone en el centro sin invitación.`),
      O(`Hacés un chiste sobre un conocido ausente.`, false, `Habla de alguien que no está y puede incomodar al grupo.`) ]},
    { q:`En el ascensor de la facultad te cruzás con un profesor que sale de un examen. ¿Qué hacés?`, e:`Un saludo y una referencia compartida alcanzan para un contacto cordial.`, o:[
      O(`Lo saludás: "¿Cómo viene la mañana?"`, true, `Saludo y pregunta simple sobre el contexto compartido.`),
      O(`Mirás el celular para evitar cualquier conversación, aunque lo hayas visto llegar y sepas que te reconoce.`, false, `Es una forma de evitar el contacto, no de iniciarlo.`),
      O(`Le preguntás por qué bajó tu nota del parcial anterior, porque te parece injusto.`, false, `Es un reclamo fuera de lugar en un encuentro casual.`),
      O(`Le contás tu vida completa mientras suben los pisos.`, false, `Es demasiado íntimo para un contacto casual.`) ]},
    { q:`En la parada del colectivo hay un grupo hablando de fútbol y vos no seguís a ningún equipo. ¿Qué conviene?`, e:`Escuchar y preguntar con curiosidad real permite sumarse sin fingir interés.`, o:[
      O(`Escuchar un rato y preguntar qué les gusta del partido, sin fingir pasión.`, true, `Muestra interés genuino sin inventar nada.`),
      O(`Decir que el fútbol es una pérdida de tiempo.`, false, `Desvaloriza algo que a otros les importa.`),
      O(`Fingir que seguís a un equipo que no te interesa para no quedar afuera del grupo de la parada.`, false, `Mentir sobre tus gustos genera un vínculo frágil.`),
      O(`Alejarte.`, false, `Te excluís sin necesidad; podrías escuchar y preguntar.`) ]},
    { q:`Un compañero se va a la mitad de la fiesta porque se cansó de hablar. ¿Qué es lo más razonable concluir?`, e:`Recargar energía a solas es una preferencia de la introversión; no indica enojo con nadie.`, o:[
      O(`Probablemente recargue energía a solas.`, true, `Es una lectura razonable y no supone nada sobre vos.`),
      O(`Que está enojado con el grupo y que seguramente se fue para no seguir escuchando.`, false, `Es una interpretación sin datos que la respalden.`),
      O(`Que es antisocial, así que no vale la pena insistir con él en otra ocasión.`, false, `Es una etiqueta que no describe lo que pasó.`),
      O(`Que le caés mal, aunque no sepas bien por qué se fue tan de repente.`, false, `Es una conclusión apurada sobre vos sin chequear nada.`) ]},
    { q:`Querés hablar con alguien nuevo en tu grupo de estudio. ¿Qué pregunta es la mejor para arrancar?`, e:`Una pregunta sobre su recorrido es abierta, liviana y fácil de contestar.`, o:[
      O(`¿Hace cuánto cursás en esta carrera, y cómo te está yendo hasta ahora con las materias?`, true, `Es liviana, abierta y fácil de responder.`),
      O(`¿Por qué no sos más sociable?`, false, `Juzga a la persona y puede molestarla.`),
      O(`¿Y tus notas cómo andan?`, false, `Es un tema íntimo para un primer contacto.`),
      O(`¿Cuánto ganás?`, false, `Es una pregunta personal y fuera de lugar.`) ]}
  ]},
  { type:'tf', hints:[`Separá habilidad de personalidad.`], pool:[
    { q:`Marcá V o F sobre entrar a una charla.`, e:`Un comentario sobre lo compartido y una pregunta genuina son el mejor punto de partida.`, s:[
      O(`Un comentario sobre algo compartido, como el lugar o la clase, es un buen punto de partida.`, true, `Lo común da tema sin esfuerzo.`),
      O(`Interrumpir a un grupo con un tema totalmente ajeno ayuda a que te escuchen.`, false, `Cortar el hilo genera rechazo, no atención.`),
      O(`Una pregunta simple y genuina alcanza para arrancar una conversación.`, true, `No hace falta una frase ingeniosa.`),
      O(`Si alguien está solo, lo más amable es ignorarlo para no molestar.`, false, `Ignorarlo lo deja más aislado.`) ]},
    { q:`Marcá V o F sobre timidez e introversión.`, e:`Timidez es miedo al juicio; introversión es preferencia por energía a solas. Pueden darse juntas o por separado.`, s:[
      O(`Una persona tímida puede tener ganas de hablar y aun así sentir miedo al juicio.`, true, `La timidez es incomodidad ante la evaluación, no falta de deseo.`),
      O(`La introversión es una preferencia por energía a solas, no un defecto.`, true, `Describe de dónde se recarga una persona.`),
      O(`Si alguien es callado en una reunión, seguro es tímido.`, false, `Puede ser introvertido, estar cansado o no tener nada que aportar en ese momento.`),
      O(`La timidez se supera solo si naciste extrovertido.`, false, `La timidez se trabaja con exposición gradual, no depende de cómo se nace.`) ]},
    { q:`Marcá V o F sobre el terreno común.`, e:`Lo compartido (lugar, evento, serie, clase) sirve para arrancar sin esfuerzo.`, s:[
      O(`El lugar, el evento o la comida compartida funcionan como terreno común.`, true, `Son disparadores naturales de conversación.`),
      O(`Hablar de cosas que no tienen nada que ver con el contexto causa buena impresión.`, false, `Desconecta de lo que pasa y cuesta seguir el hilo.`),
      O(`Podés usar algo que ambos vieron, como una serie, para arrancar charla.`, true, `Ya existe una experiencia en común sobre la que hablar.`),
      O(`Hablar de temas íntimos desde el primer encuentro muestra confianza.`, false, `Genera incomodidad; la confianza se construye de a poco.`) ]},
    { q:`Marcá V o F sobre practicar la sociabilidad.`, e:`La sociabilidad es un conjunto de habilidades que se entrena con exposición gradual.`, s:[
      O(`Exponerte de a poco a situaciones sociales ayuda a mejorar las habilidades.`, true, `La práctica repetida reduce la incomodidad.`),
      O(`La sociabilidad es un rasgo fijo que no se puede entrenar.`, false, `Es una habilidad, y como tal se mejora.`),
      O(`Un introvertido tiene que cambiar su personalidad para ser sociable.`, false, `Puede ser sociable manteniendo su forma de recargar energía.`),
      O(`Escuchar antes de hablar ayuda a encontrar algo en común.`, true, `Escuchar muestra qué le interesa al otro.`) ]},
    { q:`Marcá V o F sobre un primer contacto.`, e:`Un saludo, tu nombre y una pregunta sobre lo que escuchaste son suficientes.`, s:[
      O(`Presentarte con tu nombre y una frase simple es suficiente para empezar.`, true, `La simpleza facilita que el otro responda.`),
      O(`Contar tus problemas personales en el primer contacto genera cercanía rápida.`, false, `Es demasiado íntimo para ese momento.`),
      O(`Mirar el celular todo el tiempo transmite que estás disponible para hablar.`, false, `Transmite lo contrario: desinterés.`),
      O(`Hacer una pregunta sobre algo que el otro acaba de comentar muestra que escuchás.`, true, `Retomar lo dicho es una señal clara de atención.`) ]}
  ]},
  { type:'mc', hints:[`Pensá en qué es energía y qué es miedo.`], pool:[
    { q:`Una compañera dice: "Me pongo nerviosa cuando tengo que hablar en público, pero en charlas chicas me siento bien." ¿Qué describe mejor su situación?`, e:`Puede sentir timidez ante el juicio en público y estar cómoda en grupos chicos. Son contextos distintos.`, o:[
      O(`Tiene timidez frente al juicio en público.`, true, `La incomodidad depende del contexto y del tamaño del grupo.`),
      O(`Es introvertida en todos los contextos y no puede cambiarlo, aunque se esfuerce mucho por hacerlo.`, false, `Lo que describe es miedo en público, no una preferencia en todo momento.`),
      O(`Es antisocial y evita a la gente, así que conviene dejar de insistirle con charlas.`, false, `Su relato muestra que disfruta de las charlas chicas.`),
      O(`Es extrovertida, así que los nervios no tienen ningún sentido en su caso.`, false, `La extroversión no impide sentir miedo al juicio.`) ]},
    { q:`Un chico del curso casi no habla en clase, pero cuando lo buscás para charlar en el café se lo ve muy cómodo. ¿Qué es lo más probable?`, e:`Muchas personas participan mejor en grupos chicos y tranquilos; no hace falta que hablen más en público.`, o:[
      O(`Prefiere espacios chicos y tranquilos, donde se siente más cómodo para hablar sin presión de todo el grupo.`, true, `Es un patrón frecuente y no implica falta de interés.`),
      O(`No le gusta la clase.`, false, `Lo que muestra es que disfruta de la charla íntima.`),
      O(`Es imposible tener una charla con él.`, false, `Se ve que sí puede charlar cuando el contexto le resulta cómodo.`),
      O(`Quiere que lo obliguen.`, false, `Nada en la situación indica eso.`) ]},
    { q:`Querés charlar con alguien que lee un libro en la biblioteca. ¿Qué frase tiene más terreno común?`, e:`Preguntar por el libro usa algo presente y abre una pregunta fácil.`, o:[
      O(`"¿Ese libro es para la materia o lo leés por gusto?"`, true, `Usa lo que tenés delante y abre una respuesta fácil.`),
      O(`"Qué raro que leas tanto, ¿no te aburrís de estar siempre con libros encima?"`, false, `Juzga el hábito de la otra persona.`),
      O(`"Dejá de leer."`, false, `Le pide que corte algo que estaba haciendo.`),
      O(`"¿Cuánto te costó ese libro?"`, false, `Es un dato personal que no aporta a la charla.`) ]},
    { q:`En un grupo de viaje, uno dice que la comida estuvo muy buena. ¿Cuál es la mejor forma de sumarte?`, e:`Responder con algo vivido y una pregunta que invite a contar es lo más natural.`, o:[
      O(`"Sí, muy buena. ¿Cuál fue el plato que más te gustó?"`, true, `Suma algo propio y deja que el otro cuente.`),
      O(`"La comida de mi casa es mucho mejor que todo lo que se sirve en los restaurantes de la zona."`, false, `Compara y corta la conversación.`),
      O(`"Yo no como eso, nunca, así que no puedo opinar, pero me imagino que estaba bien."`, false, `Se desmarca del tema y no aporta nada.`),
      O(`Cambiar de tema a un viaje de hace diez años que no tiene nada que ver con lo que dijo.`, false, `Corta el hilo sin conexión con lo dicho.`) ]},
    { q:`Un compañero se sienta solo al lado tuyo en una clase y no lo conocés. ¿Qué hacés?`, e:`Presentarte y preguntar algo simple es una entrada amable y clara.`, o:[
      O(`Te presentás con tu nombre, le preguntás de qué materia está y le contás qué te pareció la clase.`, true, `Es una entrada amable y fácil de responder.`),
      O(`Te cambiás de lugar sin decir nada, para no tener que hablar con alguien que no conocés.`, false, `Se siente como un rechazo silencioso.`),
      O(`Le pedís sus apuntes sin presentarte.`, false, `Pide algo antes de conocerse.`),
      O(`Te quedás con los auriculares puestos toda la clase.`, false, `Evita el contacto y no aporta nada al vínculo.`) ]}
  ]}
]);

/* ===== soc-2: mantener la charla, preguntas abiertas y cierre ===== */
addVariants('soc-2', [
  { type:'mc', hints:[`Buscá la que no se contesta con una sola palabra.`], pool:[
    { q:`¿Cuál de estas preguntas invita a contar más?`, e:`Las preguntas que piden detalle empiezan con qué, cómo, por qué o contame.`, o:[
      O(`"¿Qué te gustó más del viaje a Bariloche, y qué fue lo que más te sorprendió?"`, true, `Pide elegir un aspecto y contar.`),
      O(`"¿Fuiste a Bariloche?"`, false, `Se responde con un sí o un no.`),
      O(`"¿Bariloche te gustó, sí?"`, false, `Es cerrada y sugiere la respuesta.`),
      O(`"¿Bariloche es lindo?"`, false, `Es cerrada y casi no deja espacio para contar.`) ]},
    { q:`Tu amiga te cuenta que empezó a cocinar. ¿Qué pregunta abre mejor la charla?`, e:`Una pregunta sobre la primera experiencia invita a contar anécdotas.`, o:[
      O(`"¿Qué fue lo primero que cocinaste?"`, true, `Pide una historia concreta.`),
      O(`"¿Cocinás bien o te cuesta bastante, como le pasa a la mayoría de la gente?"`, false, `Es cerrada y pone a prueba a la otra persona.`),
      O(`"¿Ya comiste? Porque si no, te invito a probar lo que hice yo."`, false, `Cambia el tema hacia algo logístico.`),
      O(`"¿Te gusta cocinar, no? Porque se nota bastante por cómo hablás de la comida."`, false, `Es cerrada y sugiere la respuesta.`) ]},
    { q:`Un compañero comenta que se mudó a Mar del Plata. ¿Cuál es el hilo más natural?`, e:`Hilar implica retomar la palabra del otro y preguntar algo relacionado.`, o:[
      O(`"Mar del Plata, ¿y cómo es vivir ahí comparado con antes?"`, true, `Retoma la palabra clave y profundiza.`),
      O(`"Ah, ok."`, false, `No da pie para seguir hablando.`),
      O(`"Cambiando de tema, ¿tenés el apunte de Física que me faltaba?"`, false, `Salta a otro tema sin conexión.`),
      O(`"¿Y ya te compraste el auto allá? Porque en Mar del Plata el estacionamiento es un lío."`, false, `Es un tema que nadie abrió y sin base en lo que dijo.`) ]},
    { q:`Llevan cuarenta minutos de charla y tenés que irte. ¿Cuál es el cierre más amable?`, e:`Un cierre amable tiene un motivo real y deja una puerta abierta.`, o:[
      O(`"Me encantó charlar, pero me tengo que ir. Si querés, seguimos el martes con un café."`, true, `Valora la charla, da un motivo y deja una puerta abierta.`),
      O(`"Chau, me voy."`, false, `Es brusco y no deja una puerta abierta.`),
      O(`"Me tengo que ir, me llaman por una urgencia." (no es cierto)`, false, `Una excusa falsa puede descubrirse y dañar la confianza.`),
      O(`"Estoy cansado de esto."`, false, `Es una despedida negativa que puede herir.`) ]},
    { q:`Tu compañera te cuenta que tiene un examen el lunes. ¿Qué hacés para mantener la charla?`, e:`Preguntar por la preparación y compartir una experiencia propia equilibra la conversación.`, o:[
      O(`Le preguntás cómo se prepara y le contás tu experiencia.`, true, `Pregunta, comparte algo propio y mantiene el ida y vuelta.`),
      O(`Le preguntás cuántas horas estudió, cómo organiza el día y qué materias le cuestan más.`, false, `Queda como un interrogatorio sin reciprocidad.`),
      O(`Le decís que no se preocupe, que los exámenes siempre salen bien, y cambiás de tema.`, false, `Minimiza lo que contó y corta la charla.`),
      O(`Le hacés cinco preguntas seguidas sin contar nada de vos, como si fuera una entrevista.`, false, `Suena a entrevista y no hay equilibrio.`) ]}
  ]},
  { type:'tf', hints:[`Pensá en el ida y vuelta.`], pool:[
    { q:`Marcá V o F sobre hilar temas.`, e:`Retomar lo que dijo el otro da continuidad; cambiar de tema sin conexión corta la charla.`, s:[
      O(`Retomar una palabra que dijo el otro es una forma de hilar.`, true, `Conecta tu comentario con lo que se acaba de decir.`),
      O(`Cambiar de tema sin conexión muestra que escuchaste bien.`, false, `Muestra que no siguió el hilo.`),
      O(`Hilar temas le da continuidad a la charla.`, true, `La conversación avanza de forma natural.`),
      O(`Ignorar lo que dijo el otro y seguir con tu historia genera ida y vuelta.`, false, `Es un monólogo, no un intercambio.`) ]},
    { q:`Marcá V o F sobre el equilibrio en una charla.`, e:`Preguntar y compartir alternadamente da una conversación pareja.`, s:[
      O(`Compartir algo propio después de preguntar favorece el equilibrio.`, true, `Devuelve la palabra y muestra confianza.`),
      O(`Solo preguntar sin contar nada puede sentirse como una entrevista.`, true, `Falta el ida y vuelta.`),
      O(`Un monólogo de diez minutos sobre vos genera una charla equilibrada.`, false, `El otro queda fuera de la conversación.`),
      O(`La reciprocidad se nota en un ida y vuelta parejo.`, true, `Es el principio de una charla sana.`) ]},
    { q:`Marcá V o F sobre cerrar una conversación.`, e:`Un cierre amable valora lo hablado, da un motivo y deja una puerta abierta.`, s:[
      O(`Un cierre amable suele incluir una frase con motivo y una puerta abierta.`, true, `Deja al otro con buena sensación.`),
      O(`Desaparecer sin avisar es la mejor forma de cerrar.`, false, `Parece desinterés o descortesía.`),
      O(`Una excusa falsa para irte puede dañar la confianza si se descubre.`, true, `La honestidad protege el vínculo.`),
      O(`Mirar el reloj varias veces ayuda a que el otro entienda que te vas.`, false, `Es una señal ambigua y genera incomodidad.`) ]},
    { q:`Marcá V o F sobre preguntas.`, e:`Las preguntas abiertas invitan a contar; las cerradas se responden con sí o no.`, s:[
      O(`"¿Qué pensás de la película?" es una pregunta abierta.`, true, `Pide opinión y desarrollo.`),
      O(`"¿Te gustó?" es una pregunta cerrada.`, true, `Se responde con una palabra.`),
      O(`"¿Fue difícil, no?" invita a explayarse igual que una abierta.`, false, `Sugiere la respuesta y cierra la charla.`),
      O(`Las preguntas abiertas suelen empezar con qué, cómo o por qué.`, true, `Es una pista útil para formularlas.`) ]},
    { q:`Marcá V o F sobre los cierres y las señales de cortesía.`, e:`Valorar lo conversado y dejar una puerta abierta deja buena impresión.`, s:[
      O(`Valorar lo que dijo el otro antes de irte deja buena impresión.`, true, `Muestra que escuchaste y te importó.`),
      O(`Dejar una puerta abierta puede ser un "después seguimos hablando".`, true, `Invita a retomar el contacto.`),
      O(`Mirar el celular en silencio al despedirte es una buena forma de cerrar.`, false, `Se siente como desprecio.`),
      O(`Si una charla se pone pesada, conviene quedarte igual para no quedar mal.`, false, `Podés cerrar con una frase amable sin forzarte.`) ]}
  ]},
  { type:'mc', hints:[`Elegí la opción honesta y amable.`], pool:[
    { q:`Un amigo te cuenta que empieza un trabajo nuevo y está nervioso. ¿Qué es lo mejor para sostener la charla?`, e:`Preguntar por lo que lo preocupa muestra interés sin minimizar.`, o:[
      O(`"¿Qué es lo que más te preocupa?"`, true, `Reconoce la emoción y abre una pregunta.`),
      O(`"Ah, qué bien, chau."`, false, `Cierra el tema sin darle espacio.`),
      O(`"Todo va a salir bien, no te preocupes tanto por eso, en serio, ya vas a ver cómo es."`, false, `Minimiza lo que siente.`),
      O(`"¿Y cuánto te pagan ahí, más o menos, si se puede saber?"`, false, `Es un dato íntimo que no responde a lo que contó.`) ]},
    { q:`Estás en una charla con un conocido y se empieza a repetir el mismo tema. ¿Qué hacés?`, e:`Retomar algo mencionado antes renueva la charla sin cortarla.`, o:[
      O(`Retomás el viaje que está planeando.`, true, `Trae de vuelta un hilo ya dicho y lo profundiza.`),
      O(`Seguís hablando del clima un rato más, porque es lo único que se te ocurre en ese momento.`, false, `Mantiene el tema pero sin avance.`),
      O(`Cambiás de tema a los impuestos, que es algo que te preocupa bastante últimamente.`, false, `Salta a un tema sin relación con lo charlado.`),
      O(`Te quedás callado hasta que se vaya, dejando que la charla se apague sola sin decir nada.`, false, `Deja la charla morir y se siente como un corte.`) ]},
    { q:`Te presentan a un grupo y querés sostener la conversación. ¿Qué hacés?`, e:`Preguntar algo abierto y sumar una experiencia propia relacionada equilibra la charla.`, o:[
      O(`Preguntás algo abierto a alguien, escuchás la respuesta y sumás una experiencia propia que tenga que ver con lo que dijo.`, true, `Combina pregunta y aporte propio.`),
      O(`Hablás solo de tu trabajo.`, false, `Es un monólogo sin reciprocidad.`),
      O(`Preguntás a todos si están casados.`, false, `Es personal e incómodo.`),
      O(`Te limitás a responder "sí" y "no".`, false, `No da material para seguir la charla.`) ]},
    { q:`Querés cerrar una charla con alguien con quien no querés hablar mucho más. ¿Cuál es la frase más adecuada?`, e:`Valorar, dar un motivo real y dejar una puerta abierta mantiene la cortesía sin mentir.`, o:[
      O(`"Me encantó lo que contaste. Tengo que irme. Después seguimos."`, true, `Valora, da un motivo y deja la puerta abierta.`),
      O(`"Mejor me voy, chau."`, false, `Es brusco y puede herir.`),
      O(`"Ya es tarde para hablar, no sé por qué sigo acá, la verdad es que me aburro."`, false, `Es descortés y deja al otro en mal lugar.`),
      O(`"Me llama mi mamá, tengo que atender." (no es cierto)`, false, `Una excusa falsa se puede descubrir.`) ]},
    { q:`Tu compañero de la facultad menciona que trabaja de noche y estudia de día. ¿Cuál es la mejor continuación?`, e:`Preguntar cómo se organiza y compartir algo propio sostiene el intercambio.`, o:[
      O(`"¿Cómo hacés para organizarte con el cansancio?"`, true, `Pregunta por su experiencia.`),
      O(`"Qué difícil, ¿no? Yo no podría hacerlo, la verdad, me quedaría dormido en cualquier lado."`, false, `Es cerrada y sugiere la respuesta, aunque luego comparte algo propio.`),
      O(`"Yo nunca trabajé de noche, así que no tengo idea de cómo se hace eso, la verdad."`, false, `Corta el tema sin preguntar.`),
      O(`"¿Y dormís bien?"`, false, `Es personal y cerrado.`) ]}
  ]}
]);

/* ===== soc-3: escucha activa ===== */
addVariants('soc-3', [
  { type:'mc', hints:[`Reflejá lo que escuchaste y preguntá.`], pool:[
    { q:`Un amigo te dice: "Me cansé de que mi familia no me entienda." ¿Qué respuesta es de escucha activa?`, e:`Reflejar la frustración y preguntar invita a profundizar sin apurar consejos.`, o:[
      O(`"Suena frustrante sentir que no te entienden en tu propia casa. ¿Qué es lo que más te cuesta de eso?"`, true, `Parafrasea la emoción y pregunta para seguir.`),
      O(`"En mi familia pasa lo mismo, te entiendo."`, false, `Desvía la atención hacia vos.`),
      O(`"Tenés que hablar con ellos."`, false, `Da un consejo antes de entender.`),
      O(`"No es para tanto."`, false, `Minimiza lo que siente.`) ]},
    { q:`Una compañera dice: "El profe me corrigió todo el trabajo en rojo y me sentí re mal." ¿Qué respuesta es la mejor?`, e:`Validar la emoción y preguntar qué pasó después es escucha activa.`, o:[
      O(`"Debe haber sido desmotivante. ¿Qué te dijo?"`, true, `Valida la emoción y abre una pregunta concreta.`),
      O(`"Ni te preocupes, a todos nos corrigen cosas, es lo normal en cualquier materia."`, false, `Minimiza lo que siente.`),
      O(`"En mi caso me pasó peor, te cuento lo que me hizo un docente el año pasado."`, false, `Cambia el foco hacia vos.`),
      O(`"Mejor no te fijes en eso y pensá en otra cosa, que ya pasó."`, false, `Invalida la emoción y evita el tema.`) ]},
    { q:`Un vecino dice: "Hace tres días que el colectivo no pasa y llego tarde a todo." ¿Qué respuesta refleja escucha activa?`, e:`Parafrasear la situación y preguntar por alternativas muestra comprensión y apertura.`, o:[
      O(`"Qué complicado, con tanto retraso se te hace difícil. ¿Probaste otra línea?"`, true, `Refleja el problema y pregunta con interés.`),
      O(`"Todos llegamos tarde a veces."`, false, `Minimiza su problema.`),
      O(`"Comprate un auto y listo, así no dependés de nadie para moverte por la ciudad y no llegás tarde nunca más."`, false, `Da un consejo sin escuchar.`),
      O(`"Yo vivo cerca de la parada, así que no tengo ese problema."`, false, `Desvía la conversación hacia vos.`) ]},
    { q:`Tu hermana dice: "Estoy con un proyecto que no sale y me siento inútil." ¿Qué respuesta es la más útil para escucharla?`, e:`Parafrasear la carga y preguntar por lo que quiere sostiene la conversación sin apurar soluciones.`, o:[
      O(`"Parece que te está pesando mucho. ¿Qué te gustaría que pase con el proyecto?"`, true, `Parafrasea y pregunta por su deseo.`),
      O(`"No digas eso, sos muy capaz." (y cambiás de tema enseguida)`, false, `Reasegura apurado y corta la emoción antes de escuchar.`),
      O(`"Lo que tenés que hacer es pedir ayuda a tu jefe."`, false, `Aconseja sin entender el problema.`),
      O(`"Mirá lo que hice yo con mi proyecto."`, false, `Desvía la atención hacia vos.`) ]},
    { q:`Un compañero dice: "Me dio vergüenza hablar en la reunión, siento que digo cosas tontas." ¿Qué respuesta muestra escucha activa?`, e:`Validar la vergüenza como algo común y preguntar qué pasó invita a seguir hablando.`, o:[
      O(`"Es común. ¿Qué te hizo sentir así?"`, true, `Valida y pregunta por el disparador.`),
      O(`"Las cosas tontas no existen, dejá de pensar eso."`, false, `Corta la emoción con una orden.`),
      O(`"Eso te pasa por hablar sin pensar lo que vas a decir antes de abrir la boca."`, false, `Juzga a la persona.`),
      O(`"Yo tampoco hablo nunca en las reuniones, así que no te preocupes."`, false, `Cambia el foco y no pregunta nada.`) ]}
  ]},
  { type:'tf', hints:[`Acordate: validar no es aprobar.`], pool:[
    { q:`Marcá V o F sobre parafrasear y preguntar.`, e:`Parafrasear confirma comprensión y las preguntas de seguimiento profundizan.`, s:[
      O(`Parafrasear es repetir con tus palabras lo que entendiste.`, true, `Confirma que lo seguís y que entendiste bien.`),
      O(`Validar equivale a aprobar todo lo que el otro dice.`, false, `Validar es reconocer que la emoción es comprensible.`),
      O(`Una pregunta de seguimiento invita a profundizar.`, true, `Le da espacio al otro para seguir contando.`),
      O(`Interrumpir con una anécdota propia demuestra que estás escuchando.`, false, `Corta el relato y pone el foco en vos.`) ]},
    { q:`Marcá V o F sobre señales de presencia.`, e:`La presencia se muestra con gestos y con pausas, sin distraerse.`, s:[
      O(`Dejar el celular boca abajo transmite atención.`, true, `Reduce la distracción visible.`),
      O(`Asentir y mirar al otro ayuda a que se sienta escuchado.`, true, `Son señales no verbales de presencia.`),
      O(`Responder un mensaje mientras el otro habla muestra interés.`, false, `Demuestra que estás distraído.`),
      O(`Dejar pausas puede dar lugar a que el otro siga hablando.`, true, `El silencio invita a continuar.`) ]},
    { q:`Marcá V o F sobre minimizar y aconsejar.`, e:`Minimizar y aconsejar de entrada suelen cerrar la conversación.`, s:[
      O(`Decir "no es para tanto" invalida la emoción del otro.`, true, `Resta importancia a lo que siente.`),
      O(`Dar un consejo antes de escuchar siempre es lo mejor.`, false, `Muchas veces el otro solo necesita ser escuchado.`),
      O(`A veces la persona solo necesita desahogarse.`, true, `Escuchar sin resolver también es ayuda.`),
      O(`Preguntar "¿querés ideas o querés desahogarte?" ayuda a evitar malentendidos.`, true, `Le da al otro el control de la conversación.`) ]},
    { q:`Marcá V o F sobre validar.`, e:`Validar reconoce la emoción desde el punto de vista del otro, sin necesidad de compartir la opinión.`, s:[
      O(`Validar es reconocer que la emoción tiene sentido desde su punto de vista.`, true, `Describe la validación con precisión.`),
      O(`Se puede validar una emoción aunque no compartas la opinión.`, true, `Validar no es acordar.`),
      O(`Decir "bueno, no llores" es una forma de validar.`, false, `Minimiza y cierra la emoción.`),
      O(`"Tiene lógica que te sientas así después de eso" es una validación.`, true, `Reconoce la emoción como comprensible.`) ]},
    { q:`Marcá V o F sobre errores comunes en la escucha.`, e:`Interrumpir, escuchar para responder y aconsejar pronto son errores frecuentes.`, s:[
      O(`Escuchar para preparar tu respuesta es un error de la escucha activa.`, true, `Te distrae de lo que el otro dice.`),
      O(`Interrumpir para dar tu opinión mejora la conversación.`, false, `Corta el relato del otro.`),
      O(`El silencio puede ser una herramienta útil para escuchar.`, true, `Da espacio para que el otro siga.`),
      O(`Ponerte a aconsejar en el primer minuto suele ser efectivo.`, false, `Antes conviene entender qué pasa.`) ]}
  ]},
  { type:'mc', hints:[`Preguntate si la respuesta da lugar a que el otro siga hablando.`], pool:[
    { q:`Tu amigo dice: "Ayer me dejaron afuera del grupo de la práctica." ¿Cuál es el principal problema de responder "Ah, eso pasa, no te calentes"?`, e:`Minimiza lo que siente y cierra la charla antes de que pueda contar más.`, o:[
      O(`Minimiza lo que siente y cierra la charla antes de que cuente más.`, true, `Corta la emoción y la invalida sin escucharla.`),
      O(`Es demasiado largo para una charla informal y le quita naturalidad al momento.`, false, `La longitud no es el problema.`),
      O(`Usa palabras técnicas.`, false, `No hay ninguna palabra técnica en la frase.`),
      O(`Está mal porque es una pregunta que el otro no tiene obligación de contestar.`, false, `No es una pregunta; el problema es lo que cierra.`) ]},
    { q:`¿Qué hace la escucha activa frente a un "no sé qué hacer con mi vida"?`, e:`Parafrasear, validar y después preguntar con curiosidad abre espacio sin imponer una salida.`, o:[
      O(`Parafrasea, valida y después pregunta con curiosidad qué le preocupa más, sin darle una salida hecha.`, true, `Sigue el orden: entender, reconocer y explorar.`),
      O(`Da una lista de carreras.`, false, `Aconseja sin haber escuchado.`),
      O(`Cambia de tema.`, false, `Evita la emoción en lugar de acompañarla.`),
      O(`Le dice que decida solo.`, false, `Deja al otro sin apoyo.`) ]},
    { q:`Una compañera te cuenta que le fue mal en una entrevista de trabajo. ¿Qué frase es la mejor?`, e:`Reconocer la frustración y preguntar qué sintió invita a contar sin juzgar.`, o:[
      O(`"Debe haber sido frustrante. ¿Qué sentiste?"`, true, `Reconoce la emoción y pregunta por ella.`),
      O(`"Bueno, siempre hay otra entrevista, así que no te quedes pensando en eso."`, false, `Minimiza y cierra el tema.`),
      O(`"A mí me pasó lo mismo en una entrevista y tuve que esperar meses para conseguir algo..." (y seguís vos)`, false, `Desplaza la charla hacia tu experiencia.`),
      O(`"¿Y por qué no te preparaste mejor antes de ir, si sabías que era importante?"`, false, `Juzga y culpa.`) ]},
    { q:`Según la escucha activa, ¿cuándo conviene dar un consejo?`, e:`Dar consejos después de escuchar, o cuando el otro los pide, evita que se sientan juzgados.`, o:[
      O(`Cuando la otra persona lo pide o después de haberla escuchado.`, true, `Respeta el momento y la necesidad del otro.`),
      O(`Apenas empieza a hablar, para que no se extienda demasiado con el relato.`, false, `Corta antes de entender.`),
      O(`Siempre, porque un consejo rápido es más útil que cualquier escucha.`, false, `Escuchar suele ser más útil que aconsejar.`),
      O(`Nunca, aunque lo pida.`, false, `Si lo piden, negarse también puede ser un error.`) ]},
    { q:`Tu hermano te dice que está preocupado por su examen. ¿Qué respuesta refleja mejor la presencia?`, e:`Dejar el celular y preguntar qué lo preocupa más muestra atención real.`, o:[
      O(`Dejás el celular, lo mirás, le preguntás qué parte del examen lo preocupa más y lo escuchás sin apuro.`, true, `Combina presencia, atención y una pregunta concreta.`),
      O(`Le contestás mientras mirás la tele.`, false, `Minimiza y muestra distracción.`),
      O(`Le recordás cuánto estudiaste vos.`, false, `Lleva la charla hacia vos.`),
      O(`Le decís que vos ya sabés todo.`, false, `Invalida la preocupación y no escucha.`) ]}
  ]}
]);

/* ===== soc-4: empatía, hechos e interpretaciones ===== */
addVariants('soc-4', [
  { type:'mc', hints:[`Describí lo que ves, no lo que suponés.`], pool:[
    { q:`¿Cuál de estas frases describe un hecho observable?`, e:`Un hecho es lo que una cámara podría registrar; lo demás son suposiciones.`, o:[
      O(`Llegó media hora tarde a la reunión.`, true, `Se puede verificar con el horario.`),
      O(`Le molestó que llegáramos tarde, aunque no lo dijo y se nota en cómo nos mira.`, false, `El estado interno de la persona es una suposición.`),
      O(`Seguro no le importa el proyecto, porque nunca hace los aportes que le pedimos.`, false, `Es un supuesto sobre su motivación.`),
      O(`Está cansado de todos nosotros y ya no quiere trabajar con este equipo.`, false, `Es una interpretación de algo que no se ve.`) ]},
    { q:`Un compañero no te saludó hoy. ¿Cuál es la lectura más empática y honesta?`, e:`Es un hecho que no saludó; el motivo es una hipótesis que conviene chequear.`, o:[
      O(`Quizás tuvo un día complicado; puedo preguntarle si está bien.`, true, `Considera otras posibilidades y chequea con una pregunta.`),
      O(`Me está ignorando a propósito, y ya es la tercera vez que pasa esta semana.`, false, `Afirma un motivo sin datos suficientes.`),
      O(`Seguro se cree superior a los demás desde que le dieron ese cargo nuevo.`, false, `Es un juicio sobre su carácter.`),
      O(`Ya no le caigo bien.`, false, `Es una conclusión apurada sobre vos.`) ]},
    { q:`Tu amiga canceló un plan por tercera vez. ¿Cuál es la mejor forma de chequear?`, e:`Describir el hecho y preguntar con curiosidad abre la conversación sin acusar.`, o:[
      O(`"Noté que cancelaste varias veces. ¿Pasa algo que quieras contarme, o preferís que lo charlemos después?"`, true, `Describe el hecho y pregunta con interés.`),
      O(`"Sos una irresponsable, ya no cuento con vos."`, false, `Juzga y acusa.`),
      O(`No le digo nada.`, false, `Saca conclusiones sin chequear.`),
      O(`Le escribo a todo el grupo para contar que no viene.`, false, `Expone algo que es personal.`) ]},
    { q:`Un profesor devuelve el parcial con cara seria. ¿Cuál de estas frases es un hecho?`, e:`La cara seria es observable; lo que supongas sobre lo que piensa es una interpretación.`, o:[
      O(`El profesor puso cara seria.`, true, `Es algo que se observó directamente.`),
      O(`El profesor está decepcionado de mí y lo viene pensando desde hace tiempo.`, false, `Es una interpretación de su estado de ánimo.`),
      O(`El profesor no me quiere, y eso se nota en cómo me corrige cada trabajo.`, false, `Es una conclusión sobre sus sentimientos.`),
      O(`El profesor cree que no estudié lo suficiente para el examen.`, false, `Es una suposición sobre lo que piensa.`) ]},
    { q:`Un familiar habla con voz baja toda la cena. ¿Cuál es la lectura más prudente?`, e:`Lo observable es la voz baja; el motivo es una hipótesis. Preguntar suavemente es lo prudente.`, o:[
      O(`Habla con voz baja; no sé el motivo, así que puedo preguntarle cómo está.`, true, `Separa lo observado de lo supuesto y chequea.`),
      O(`Está deprimido y no nos quiere contar nada, aunque nosotros estemos preocupados por él.`, false, `Concluye algo grave sin datos.`),
      O(`Está enojado con nosotros.`, false, `Es una suposición sin chequear.`),
      O(`Le aburre la cena.`, false, `Es una interpretación que no se puede verificar.`) ]}
  ]},
  { type:'tf', hints:[`Empatía no es acuerdo.`], pool:[
    { q:`Marcá V o F sobre hechos e interpretaciones.`, e:`Los hechos se observan; las interpretaciones son hipótesis que conviene chequear.`, s:[
      O(`"Se fue antes de terminar la reunión" es un hecho.`, true, `Se puede observar.`),
      O(`"Se fue porque no le importa el equipo" es un hecho.`, false, `Es un motivo que no se puede observar.`),
      O(`Las interpretaciones pueden ser acertadas, pero son hipótesis.`, true, `Por eso conviene chequearlas.`),
      O(`Chequear con una pregunta suave ayuda a evitar errores.`, true, `Permite que el otro explique.`) ]},
    { q:`Marcá V o F sobre la empatía.`, e:`La empatía es comprender el punto de vista ajeno; no exige acuerdo.`, s:[
      O(`Empatizar implica comprender el punto de vista del otro.`, true, `Es la comprensión del punto de vista ajeno.`),
      O(`Empatizar es estar de acuerdo con todo lo que dice.`, false, `Se puede comprender sin acordar.`),
      O(`Se puede comprender a alguien sin compartir su opinión.`, true, `Comprender y acordar son cosas distintas.`),
      O(`La empatía solo sirve si coincidís con la otra persona.`, false, `Justamente sirve también cuando no coincidís.`) ]},
    { q:`Marcá V o F sobre leer las señales de otra persona.`, e:`Conviene mirar un conjunto de señales y compararlo con el modo habitual de la persona.`, s:[
      O(`Conviene mirar las palabras, la voz, el cuerpo y el contexto.`, true, `Un conjunto de señales da una lectura más confiable.`),
      O(`Una sola señal, como cruzar los brazos, alcanza para saber qué siente alguien.`, false, `Una señal aislada no alcanza.`),
      O(`Comparar las señales con cómo es la persona habitualmente ayuda a leerla.`, true, `Evita sacar conclusiones desde un solo momento.`),
      O(`El tono de voz no aporta información.`, false, `El tono suele aportar mucha información emocional.`) ]},
    { q:`Marcá V o F sobre hechos e interpretaciones en frases concretas.`, e:`Lo que puede verse o registrarse es hecho; lo que se supone del interior del otro, interpretación.`, s:[
      O(`"Me mandó un mensaje a las tres de la mañana" es un hecho.`, true, `Es verificable.`),
      O(`"Está obsesionado conmigo" es una interpretación.`, true, `Es una suposición sobre lo que siente.`),
      O(`"Ya no me quiere" es un hecho.`, false, `Es una conclusión sobre sus sentimientos.`),
      O(`"Cruzó los brazos durante la reunión" es un hecho.`, true, `Es una conducta observable.`) ]},
    { q:`Marcá V o F sobre chequear una interpretación.`, e:`Preguntar con curiosidad abre el diálogo; afirmar lo que suponés lo cierra.`, s:[
      O(`Afirmar lo que suponés sin preguntar cierra la conversación.`, true, `Convierte la hipótesis en certeza.`),
      O(`Preguntar "¿pasó algo?" con curiosidad abre la conversación.`, true, `Invita al otro a contar su versión.`),
      O(`Notar una señal y preguntar por ella es parte de la empatía.`, true, `Muestra atención y respeto.`),
      O(`Es mejor no preguntar nunca para no equivocarse.`, false, `Así se pierde la posibilidad de entender.`) ]}
  ]},
  { type:'mc', hints:[`Pensá en el contexto y en varias señales a la vez.`], pool:[
    { q:`Tu compañera responde "todo bien" con cara seria. ¿Cuál es la mejor respuesta tuya?`, e:`Ofrecer espacio sin presionar respeta la respuesta y deja la puerta abierta.`, o:[
      O(`"Dale, si necesitás charlar, acá estoy, sin apuro y sin que tengas que explicarme nada."`, true, `Ofrece espacio sin presionar ni asumir.`),
      O(`"Bueno, ok."`, false, `Acepta la respuesta sin chequear nada.`),
      O(`"Te noto seria, ¿te pasa algo?"`, false, `Presiona y exige una respuesta.`),
      O(`"Ah, me voy."`, false, `Se retira sin ofrecer nada.`) ]},
    { q:`Notaste algo en la actitud de un amigo y no estás seguro de lo que pasa. ¿Qué conviene?`, e:`Chequear con una pregunta abierta y respetuosa es la forma más segura de confirmar.`, o:[
      O(`Chequear con una pregunta abierta.`, true, `Confirma la hipótesis sin imponer una conclusión.`),
      O(`Asumir que tenés razón y actuar en consecuencia, sin preguntar nada a nadie.`, false, `Actúa sobre una suposición.`),
      O(`Preguntarle delante de todos para que hable y se le haga más fácil contar lo que pasa.`, false, `Lo expone sin necesidad.`),
      O(`Ignorar la señal porque seguro no es nada y no vale la pena preocuparse.`, false, `Descarta información útil.`) ]},
    { q:`Un compañero siempre llega tarde y hoy vino con cara de cansado. ¿Qué conviene considerar?`, e:`Leer el contexto y varias señales juntas evita conclusiones apuradas.`, o:[
      O(`Si el atraso es habitual en él y si tuvo un día complicado.`, true, `Combina contexto, historia y conducta actual.`),
      O(`Solo la hora de llegada.`, false, `Una sola señal no alcanza.`),
      O(`Que está enojado con el grupo y que seguramente no quiere seguir trabajando con nosotros.`, false, `Es una suposición sin datos.`),
      O(`Nada.`, false, `Es una afirmación falsa sobre el cansancio.`) ]},
    { q:`¿Cuál es la diferencia entre empatía cognitiva y afectiva?`, e:`La cognitiva es comprender; la afectiva es sentir con el otro. Ambas son distintas.`, o:[
      O(`La cognitiva es entender lo que el otro piensa o siente; la afectiva es sentir con él, y ambas se pueden usar a la vez.`, true, `Describe las dos dimensiones con precisión.`),
      O(`Son lo mismo.`, false, `Son dimensiones diferentes de la empatía.`),
      O(`La cognitiva es sentir.`, false, `Invierte los conceptos.`),
      O(`Solo sirve para psicólogos.`, false, `Es una capacidad que cualquier persona puede usar.`) ]},
    { q:`Un amigo te cuenta que murió su abuela y después se queda en silencio. ¿Qué respuesta refleja empatía sin asumir?`, e:`Acompañar y ofrecer distintas formas de estar, sin suponer lo que necesita, es lo más empático.`, o:[
      O(`"Lo siento mucho. Estoy."`, true, `Ofrece acompañamiento sin imponer una forma.`),
      O(`"Bueno, ya va a pasar, no pienses tanto en eso y tratá de distraerte un rato."`, false, `Minimiza el dolor.`),
      O(`"Yo también perdí a mis abuelos, sé exactamente cómo te sentís en este momento."`, false, `Asume que sabe lo que siente y se desplaza hacia vos.`),
      O(`"¿Vas a ir al velorio o no? Mirá que es importante que te organices."`, false, `Es práctico y frío en ese momento.`) ]}
  ]}
]);

/* ===== soc-5: lenguaje no verbal, coherencia y espacio personal ===== */
addVariants('soc-5', [
  { type:'mc', hints:[`Pensá en si el cuerpo acompaña la frase.`], pool:[
    { q:`Decís "qué bueno que viniste" con los brazos abiertos y una sonrisa. ¿Qué transmitís?`, e:`Cuando palabra, gesto y tono coinciden, el mensaje es coherente y cálido.`, o:[
      O(`Calidez: los gestos y el tono acompañan.`, true, `La coherencia hace creíble el mensaje.`),
      O(`Desinterés, porque la frase es muy corta y no se explaya en nada en particular.`, false, `La longitud no cambia el mensaje.`),
      O(`Sarcasmo, porque sonreís mientras hablás y eso puede leerse de varias maneras distintas.`, false, `La sonrisa acompaña la frase; no hay ironía.`),
      O(`Nada, porque solo importan las palabras y el resto es decoración.`, false, `Los gestos pesan tanto como las palabras.`) ]},
    { q:`Un compañero, al hablar con vos, mira siempre al piso. ¿Qué conviene pensar?`, e:`Una mirada baja puede ser timidez, incomodidad o cansancio; el contexto ayuda a leerla.`, o:[
      O(`Puede ser timidez o incomodidad; conviene observar el contexto.`, true, `Es una señal ambigua que pide contexto.`),
      O(`Que miente seguro, porque no mira a la cara cuando habla con alguien que conoce.`, false, `La mirada baja no prueba una mentira.`),
      O(`Que no le interesa la charla.`, false, `Es una conclusión apurada.`),
      O(`Que es agresivo.`, false, `Nada en esa señal indica agresividad.`) ]},
    { q:`Estás en una charla y cada vez que te acercás, el otro se inclina hacia atrás. ¿Qué hacés?`, e:`Adaptar la distancia a la señal es una forma de respeto y de empatía no verbal.`, o:[
      O(`Dejás un poco más de distancia, observás si se relaja y ajustás la charla a lo que te muestra con el cuerpo.`, true, `Lee la señal y se adapta.`),
      O(`Te acercás más.`, false, `Aumenta la incomodidad.`),
      O(`Le decís "no seas tan frío".`, false, `Juzga la reacción en lugar de respetarla.`),
      O(`Seguís igual.`, false, `Ignorar la señal no ayuda al vínculo.`) ]},
    { q:`¿Cuál de estos gestos suele transmitir atención en una charla?`, e:`Mirar con naturalidad y asentir muestran que seguís lo que dice el otro.`, o:[
      O(`Asentir y mirar con naturalidad.`, true, `Muestra seguimiento sin resultar invasivo.`),
      O(`Mirar fijo sin pestañear durante minutos enteros, para que el otro vea que lo escuchás de verdad.`, false, `Puede resultar invasivo.`),
      O(`Mirar el celular cada tanto, aunque sea para revisar la hora o un mensaje rápido.`, false, `Transmite distracción.`),
      O(`Cruzar los brazos y mirar a otro lado mientras el otro habla.`, false, `Indica cierre o desinterés.`) ]},
    { q:`Tu jefe dice "todo bien con el proyecto" con tono cortante y la mirada en el suelo. ¿Qué es lo más prudente?`, e:`Notar la incoherencia y preguntar con calma permite entender sin imponer una conclusión.`, o:[
      O(`Notar la incoherencia y preguntar con calma cómo viene el proyecto.`, true, `Chequea sin confrontar.`),
      O(`Creerle porque lo dijo con palabras y no seguir preguntando sobre el tema.`, false, `Ignora la señal de tono y cuerpo.`),
      O(`Responderle con el mismo tono cortante.`, false, `Escala la tensión.`),
      O(`Asumir que está enojado con vos y dejar de hablarle durante un buen tiempo.`, false, `Es una suposición que aleja.`) ]}
  ]},
  { type:'tf', hints:[`Cuidado con los absolutos.`], pool:[
    { q:`Marcá V o F sobre coherencia.`, e:`La coherencia entre palabras y cuerpo genera credibilidad.`, s:[
      O(`Decir "me encanta" con tono neutro y brazos cruzados es una señal coherente.`, false, `Las palabras contradicen el tono y el cuerpo.`),
      O(`Cuando palabras y cuerpo coinciden, el mensaje gana credibilidad.`, true, `El otro confía en lo que ve y oye.`),
      O(`El tono de voz puede contradecir las palabras.`, true, `Por eso conviene revisar ambos.`),
      O(`Alinear lo que decís con cómo lo decís ayuda a que te crean.`, true, `Es la base de la coherencia.`) ]},
    { q:`Marcá V o F sobre espacio personal.`, e:`La distancia cómoda depende de cada persona y de la cultura.`, s:[
      O(`El espacio personal cómodo varía según la persona y la cultura.`, true, `No hay una distancia única para todos.`),
      O(`Si alguien retrocede al acercarte, suele pedir más distancia.`, true, `Es una señal de ajuste.`),
      O(`Acercarte más cuando el otro retrocede demuestra confianza.`, false, `Aumenta la incomodidad.`),
      O(`El espacio personal es igual en todos los contextos.`, false, `Cambia según el lugar y la relación.`) ]},
    { q:`Marcá V o F sobre contacto visual.`, e:`El contacto visual natural y alternado transmite atención sin resultar invasivo.`, s:[
      O(`Mirar de forma natural y alternar ayuda a que la mirada no resulte invasiva.`, true, `Sostener sin pausa puede incomodar.`),
      O(`Sostener la mirada sin pausa siempre es señal de confianza.`, false, `Puede sentirse invasivo.`),
      O(`Evitar completamente la mirada siempre significa desinterés.`, false, `Puede deberse a timidez o cultura.`),
      O(`El contacto visual suele transmitir atención e interés.`, true, `Es su función principal.`) ]},
    { q:`Marcá V o F sobre gestos y tono.`, e:`Los gestos y el tono acompañan y refuerzan el mensaje, pero varían según cultura.`, s:[
      O(`Los gestos que acompañan lo que decís refuerzan el énfasis.`, true, `Le dan fuerza a la frase.`),
      O(`Asentir con la cabeza suele indicar seguimiento.`, true, `Muestra que seguís la charla.`),
      O(`Los gestos tienen el mismo significado en todas las culturas.`, false, `Varían según la cultura y la persona.`),
      O(`Un tono monótono puede leerse como desinterés.`, true, `Transmite poca emoción.`) ]},
    { q:`Marcá V o F sobre el lenguaje no verbal en general.`, e:`El cuerpo y la voz suelen percibirse antes que las palabras, y conviene adaptarse al contexto.`, s:[
      O(`El cuerpo y la voz suelen percibirse antes que las palabras.`, true, `Son señales que llegan primero.`),
      O(`Ante la duda sobre un código cultural, conviene observar y adaptarse.`, true, `Es la forma más respetuosa.`),
      O(`Ignorar la distancia que pide el otro es una buena forma de crear vínculo.`, false, `Lo aleja.`),
      O(`Los brazos cruzados siempre significan enojo.`, false, `Pueden significar frío, comodidad o cansancio.`) ]}
  ]},
  { type:'mc', hints:[`Preguntate qué dice el cuerpo y qué dice la frase.`], pool:[
    { q:`Un compañero dice "me parece bien tu idea" mientras mira el celular y no te mira. ¿Qué es lo más probable?`, e:`Cuando la mirada y la atención no acompañan, la aprobación suele ser poco sincera o poco involucrada.`, o:[
      O(`Que no esté tan involucrado, y que su aprobación sea poco sincera, porque la atención no acompaña las palabras.`, true, `La atención visible no acompaña las palabras.`),
      O(`Que está entusiasmado.`, false, `Mirar el celular no muestra entusiasmo.`),
      O(`Que tiene hambre.`, false, `Es una suposición sin relación con la señal.`),
      O(`Que no se puede saber nada.`, false, `Hay señales claras de desatención.`) ]},
    { q:`¿Cuál es la mejor manera de demostrar interés en una videollamada?`, e:`Mirar la cámara, asentir y preguntar son señales de atención que se ven en pantalla.`, o:[
      O(`Mirar la cámara y asentir.`, true, `Son señales visibles de atención en pantalla.`),
      O(`Apagar la cámara y escuchar en silencio, sin decir nada hasta el final.`, false, `El otro no ve que estás presente.`),
      O(`Leer los mensajes del chat mientras el otro habla, para no perder ningún comentario.`, false, `Se nota la distracción.`),
      O(`Mirar tu propia imagen en la pantalla todo el tiempo, para ver cómo salís en la cámara.`, false, `Es una distracción que resta foco.`) ]},
    { q:`Dos personas saludan a alguien: una con un beso en la mejilla y otra con un apretón de manos. ¿Qué conviene?`, e:`Los saludos varían según la cultura y la persona; lo correcto es observar y adaptarse.`, o:[
      O(`Entender que los saludos varían según cultura y persona, y adaptarte.`, true, `Respeta los códigos de cada uno.`),
      O(`Suponer que el beso es la forma correcta siempre, porque es lo que se hace en tu familia.`, false, `Aplica una sola regla a todos.`),
      O(`Evitar saludar.`, false, `El saludo es una forma de conectar.`),
      O(`Imponer tu saludo habitual.`, false, `No considera al otro.`) ]},
    { q:`Tu amiga dice "no me pasa nada" con los hombros caídos y voz baja. ¿Qué hacés?`, e:`Notar la incoherencia y ofrecer espacio, sin presionar, es la forma más cuidadosa de acompañar.`, o:[
      O(`Le decís: "¿Querés contarme algo, o preferís que charlemos de otra cosa? Estoy acá si querés."`, true, `Nota la señal y deja que elija.`),
      O(`Le creés y cambiás de tema.`, false, `Ignora la incoherencia.`),
      O(`Le decís que exagera.`, false, `Minimiza lo que siente.`),
      O(`Le preguntás en voz alta, frente a todo el grupo, qué le pasa.`, false, `La expone delante de otros.`) ]},
    { q:`¿Qué señal no verbal suele indicar apertura al diálogo?`, e:`Una postura orientada al otro, con hombros relajados, invita a conversar.`, o:[
      O(`Postura abierta, hombros relajados.`, true, `Comunica disponibilidad.`),
      O(`Brazos cruzados y cuerpo girado hacia la puerta, como si ya estuviera por irse.`, false, `Indica cierre o ganas de irse.`),
      O(`Mirada fija en el piso y voz muy baja mientras se contesta lo que se pregunta.`, false, `Muestra retraimiento.`),
      O(`Manos en los bolsillos y cara de fastidio mientras se escucha al otro hablar.`, false, `Expresa malestar.`) ]}
  ]}
]);

/* ===== soc-6: asertividad ===== */
addVariants('soc-6', [
  { type:'mc', hints:[`Decí lo que necesitás con respeto.`], pool:[
    { q:`Tu compañero te pide que lo acompañes al cine hoy, pero tenés un parcial mañana. ¿Cuál es la respuesta asertiva?`, e:`Decir que no con un motivo claro y una alternativa es asertivo.`, o:[
      O(`"Hoy no puedo, tengo que estudiar para un parcial. ¿Lo dejamos para la semana?"`, true, `Dice que no con motivo y propone otra opción.`),
      O(`"Bueno, ok, voy." (aunque no quieras ir)`, false, `Cede y oculta lo que necesitás.`),
      O(`"Qué pesado sos, siempre querés salir a algún lado y me pedís cosas en el peor momento."`, false, `Ataca y juzga a la persona.`),
      O(`"Ni lo pienso, no me hables más de planes como este."`, false, `Corta el vínculo de forma agresiva.`) ]},
    { q:`Tu vecino pone música fuerte a las dos de la mañana por cuarta vez. ¿Cuál es la respuesta más asertiva?`, e:`Describir el hecho, decir cómo te afecta y pedir algo concreto es asertividad aplicada.`, o:[
      O(`"Me cuesta dormir con la música a esta hora. ¿Podrías bajar el volumen después de las 23, cuando ya es tarde?"`, true, `Describe, expresa y pide algo concreto.`),
      O(`Golpear la pared.`, false, `Es agresivo y escala el conflicto.`),
      O(`Aguantar en silencio.`, false, `Es pasivo y el problema se repite.`),
      O(`Dejarle una nota anónima.`, false, `Es agresivo y pasivo-agresivo a la vez.`) ]},
    { q:`Una amiga te pide plata prestada y no querés prestársela. ¿Cuál es la respuesta asertiva?`, e:`Decir que no con respeto, y ofrecer otra forma de ayudar si podés, es asertivo.`, o:[
      O(`"Esta vez no puedo. Veo cómo ayudarte."`, true, `Dice que no con claridad y deja una alternativa.`),
      O(`"Te la presto, aunque me moleste y después no tenga ni para el colectivo."`, false, `Cede y se sacrifica.`),
      O(`"Sos una caradura, nunca me devolvés nada y ya me tenés cansado con eso."`, false, `Ataca a la persona.`),
      O(`Le dejás de contestar los mensajes sin explicar nada, hasta que deje de pedírtelo.`, false, `Evita el tema en lugar de comunicarlo.`) ]},
    { q:`¿Cuál es una forma asertiva de poner un límite?`, e:`Un límite asertivo describe el efecto en vos y propone otro modo, sin atacar.`, o:[
      O(`"Me incomoda ese tono. Prefiero otro."`, true, `Usa primera persona y propone un cambio.`),
      O(`"Me hablás así porque sos un maleducado y nadie te enseñó a tratar a la gente."`, false, `Juzga a la persona.`),
      O(`"Está bien, no pasa nada" (aunque te moleste).`, false, `Oculta lo que sentís.`),
      O(`Te levantás y salís sin decir palabra, dejando la conversación en el aire.`, false, `Evita comunicar el límite.`) ]},
    { q:`Un compañero de trabajo te pide que le expliques otra vez algo que ya explicaste. ¿Qué respuesta es asertiva?`, e:`Ofrecer un resumen breve, sin reproche ni sumisión, es una respuesta clara y respetuosa.`, o:[
      O(`"Ya lo expliqué, pero te lo puedo resumir en dos minutos, así lo tenés claro antes de la reunión."`, true, `Señala lo ya dicho y ofrece algo concreto.`),
      O(`"Siempre pedís lo mismo."`, false, `Reprocha y ataca.`),
      O(`"Bueno, lo que vos quieras." (mientras suspirás)`, false, `Cede con fastidio.`),
      O(`Lo ignorás.`, false, `No comunica nada y deja la tensión.`) ]}
  ]},
  { type:'tf', hints:[`Asertividad = claridad + respeto.`], pool:[
    { q:`Marcá V o F sobre los estilos de comunicación.`, e:`Ser asertivo es expresar con claridad y respeto; no garantiza que el otro esté de acuerdo.`, s:[
      O(`Decir que no sin justificarte en exceso puede ser asertivo.`, true, `Tenés derecho a decir que no sin dar demasiadas explicaciones.`),
      O(`Ceder siempre para evitar conflictos es un estilo asertivo.`, false, `Es el estilo pasivo.`),
      O(`El estilo pasivo suele aparecer cuando decís "no pasa nada" aunque te moleste.`, true, `Oculta lo que siente la persona.`),
      O(`Ser asertivo garantiza que el otro acepte tu pedido.`, false, `Garantiza honestidad y respeto, no el resultado.`) ]},
    { q:`Marcá V o F sobre mensajes en primera persona.`, e:`Hablar desde lo que vos necesitás reduce la acusación y facilita el diálogo.`, s:[
      O(`Usar "yo necesito" reduce la acusación.`, true, `Habla de vos y no del defecto del otro.`),
      O(`"Vos siempre llegás tarde" es un mensaje en primera persona.`, false, `Es una acusación en segunda persona.`),
      O(`Describir hechos concretos ayuda a que el otro no se ponga a la defensiva.`, true, `Se discute algo verificable.`),
      O(`Las ironías son una forma asertiva de marcar un límite.`, false, `Son indirectas y pasivo-agresivas.`) ]},
    { q:`Marcá V o F sobre el método DESC.`, e:`DESC significa describir, expresar, especificar y plantear consecuencias.`, s:[
      O(`DESC significa describir, expresar, especificar y consecuencias.`, true, `Son los cuatro pasos del método.`),
      O(`En el método DESC conviene empezar acusando al otro.`, false, `Empieza describiendo hechos.`),
      O(`Especificar qué cambio querés hace el pedido más claro.`, true, `Le dice al otro qué hacer.`),
      O(`El método DESC solo sirve para pedir dinero.`, false, `Sirve para cualquier pedido o límite.`) ]},
    { q:`Marcá V o F sobre el estilo pasivo-agresivo.`, e:`El pasivo-agresivo expresa el enojo de forma indirecta, lo que dificulta el diálogo.`, s:[
      O(`Las indirectas y los comentarios con ironía son pasivo-agresivos.`, true, `Expresan enojo sin decirlo claro.`),
      O(`El estilo pasivo-agresivo es más claro que el asertivo.`, false, `Es menos claro, no más.`),
      O(`Evitar las indirectas ayuda a que el otro entienda lo que necesitás.`, true, `La claridad facilita el acuerdo.`),
      O(`Un "dale, como quieras" dicho con fastidio puede ser pasivo-agresivo.`, true, `Dice una cosa y transmite otra.`) ]},
    { q:`Marcá V o F sobre asertividad en general.`, e:`La asertividad no implica imponer ni evitar escuchar al otro.`, s:[
      O(`La asertividad busca expresar lo que necesitás con respeto.`, true, `Es su definición central.`),
      O(`La asertividad implica imponer tu punto de vista.`, false, `Eso es agresividad.`),
      O(`Ofrecer una alternativa al decir que no suele facilitar el acuerdo.`, true, `Muestra voluntad de llegar a un punto medio.`),
      O(`Ser asertivo significa no tener que escuchar al otro.`, false, `Escuchar es parte de la comunicación asertiva.`) ]}
  ]},
  { type:'mc', hints:[`Mirá si el mensaje respeta a los dos o solo a uno.`], pool:[
    { q:`"Dale, lo hago yo, no pasa nada." Lo decís con un suspiro y sin decir que te molesta. ¿Qué estilo es?`, e:`Cede, oculta lo que siente y no pone límites: es pasivo.`, o:[
      O(`Pasivo: cede y oculta lo que siente.`, true, `No expresa su necesidad y acumula malestar.`),
      O(`Agresivo: impone su punto de vista con enojo y sin escuchar a nadie.`, false, `No hay imposición ni ataque.`),
      O(`Asertivo: dice lo que siente con respeto.`, false, `No dice lo que siente.`),
      O(`Empático: entiende al otro.`, false, `La empatía no describe un estilo de pedido o límite.`) ]},
    { q:`"Hoy no puedo, pero el jueves sí, ¿te sirve?" ¿Qué estilo muestra esta respuesta?`, e:`Dice que no con claridad y ofrece una alternativa: es asertiva.`, o:[
      O(`Asertivo: dice que no y ofrece alternativa.`, true, `Respeta a los dos y propone algo concreto.`),
      O(`Pasivo: cede sin decir lo que quiere, aunque se note un poco de fastidio en el tono y en la forma de decirlo.`, false, `No cede: dice que no.`),
      O(`Agresivo: ataca a la persona con un tono de reproche y desprecio.`, false, `No hay ataque.`),
      O(`Pasivo-agresivo: deja una indirecta.`, false, `No hay indirecta; es clara.`) ]},
    { q:`¿Cuál de estas frases es agresiva?`, e:`Ataca a la persona en lugar de describir la conducta.`, o:[
      O(`"Sos un caradura, siempre dejás todo para último momento."`, true, `Ataca a la persona y generaliza.`),
      O(`"Me gustaría que me avises con tiempo cuando cambies planes."`, false, `Es asertiva: expresa una necesidad.`),
      O(`"Bueno, dale, como digas."`, false, `Es pasiva, no agresiva.`),
      O(`"Hoy no puedo ayudarte, pero el viernes sí, si te sirve."`, false, `Es asertiva y ofrece alternativa.`) ]},
    { q:`¿Cuál es la mejor manera de pedir algo sin caer en la pasividad?`, e:`Pedir con claridad, decir para qué y preguntar si el plazo sirve es asertivo.`, o:[
      O(`"Necesito que me pases el informe antes del viernes. ¿Te queda bien?"`, true, `Pide algo concreto y deja margen para acordar.`),
      O(`"Dale, si no podés no pasa nada, lo hago yo, no te preocupes por mí, ya estoy acostumbrado a hacerlo."`, false, `Cede antes de pedir.`),
      O(`"¿Cuándo me pasás el informe, che?" (con fastidio)`, false, `Es indirecto y pasivo-agresivo.`),
      O(`Esperar a que se dé cuenta.`, false, `Evita pedir y deja la necesidad sin expresar.`) ]},
    { q:`Tu compañero te interrumpe otra vez en la reunión. ¿Cuál es una respuesta asertiva?`, e:`Pedir que te dejen terminar, con un compromiso de volver a su comentario, es asertivo.`, o:[
      O(`"Dejame terminar y seguimos."`, true, `Pone el límite y ofrece un espacio para su aporte.`),
      O(`"Ya estoy harto de que me interrumpas todo el tiempo, no sé por qué lo seguís haciendo."`, false, `Es agresiva: expresa enojo sin pedir nada concreto.`),
      O(`Te callás y no decís nada hasta que termine la reunión.`, false, `Es pasiva: no defendés tu turno.`),
      O(`"Bueno, perdón, seguí vos, no quiero molestarte más."`, false, `Es pasiva: cede sin decir lo que necesitás.`) ]}
  ]}
]);

/* ===== soc-7: CNV, feedback y disculpas ===== */
addVariants('soc-7', [
  { type:'mc', hints:[`Observación, sentimiento, necesidad, pedido.`], pool:[
    { q:`"Me preocupa que no respondas los mensajes del grupo; necesito saber si vas a poder con tu parte." ¿Qué componente de la CNV es "necesito saber si vas a poder"?`, e:`Lo que necesitás detrás del sentimiento es la necesidad.`, o:[
      O(`Necesidad: lo que necesitás detrás del sentimiento.`, true, `Expresa qué hace falta para sentirte tranquilo.`),
      O(`Observación: describe un hecho, como que el otro no responde los mensajes del grupo.`, false, `Ese es el hecho "no respondés", no la necesidad.`),
      O(`Pedido: algo concreto y posible.`, false, `Todavía no se pide nada concreto.`),
      O(`Culpa: quién tuvo la responsabilidad.`, false, `La CNV no busca culpables.`) ]},
    { q:`¿Cuál de estas frases es una observación según la CNV?`, e:`La observación describe un hecho concreto, sin juicios ni emociones.`, o:[
      O(`"El martes llegaste a las diez y la reunión empezaba a las nueve."`, true, `Describe un hecho verificable.`),
      O(`"Siempre llegás tarde, sos un irresponsable y no se puede confiar en vos."`, false, `Juzga a la persona.`),
      O(`"Me siento decepcionada por lo que pasó con el trabajo de esta semana."`, false, `Es un sentimiento, no una observación.`),
      O(`"Me gustaría que avisaras antes."`, false, `Es un pedido o una necesidad.`) ]},
    { q:`¿Cuál es un pedido bien formulado según la CNV?`, e:`Un pedido concreto, posible y con un momento definido facilita la respuesta.`, o:[
      O(`"¿Podrías avisarme si no vas a llegar?"`, true, `Es concreto y posible.`),
      O(`"Nunca cumplís con nada, andá sabiendo que así no se puede trabajar."`, false, `Es una acusación.`),
      O(`"Me tenés harta, cambiá ya y dejá de hacer lo que hacés."`, false, `Es exigente y vago.`),
      O(`"Deberías ser más responsable con tus compromisos, es algo bastante obvio para todos."`, false, `Es un juicio sobre la persona.`) ]},
    { q:`Un compañero dice: "Me sentí dejado de lado cuando no me avisaron de la reunión." ¿Qué parte es el sentimiento?`, e:`"Me sentí dejado de lado" expresa cómo se sintió la persona.`, o:[
      O(`"Me sentí dejado de lado por el grupo y me dolió bastante."`, true, `Es el sentimiento expresado en primera persona.`),
      O(`"No me avisaron de la reunión", el hecho.`, false, `Es el hecho observado.`),
      O(`"Cuando no me avisaron", el contexto del hecho, y cómo se armó todo el asunto con el grupo y la fecha.`, false, `Es el contexto del hecho.`),
      O(`Ninguna: es solo una queja.`, false, `Sí contiene un sentimiento claro.`) ]},
    { q:`Después de una discusión, ¿qué componente de la CNV conviene nombrar primero?`, e:`Empezar por la observación, describiendo el hecho sin juzgar, prepara el terreno para lo demás.`, o:[
      O(`La observación: describir el hecho sin juzgar.`, true, `Es el primer paso de la CNV.`),
      O(`El pedido: qué querés que cambie, con el mayor detalle posible y todas las condiciones.`, false, `Se nombra después de describir y sentir.`),
      O(`La culpa del otro.`, false, `La CNV no busca culpables.`),
      O(`La necesidad.`, false, `Sin el hecho, la necesidad queda abstracta.`) ]}
  ]},
  { type:'tf', hints:[`Un "pero" cancela la disculpa.`], pool:[
    { q:`Marcá V o F sobre feedback constructivo.`, e:`El feedback útil describe conductas concretas, incluye lo que funcionó y propone algo para probar.`, s:[
      O(`Hablar de conductas concretas ayuda a que el feedback sea útil.`, true, `Se puede actuar sobre algo específico.`),
      O(`Decir "sos desordenado" es un feedback constructivo.`, false, `Etiqueta a la persona.`),
      O(`Incluir lo que funcionó y lo que se puede mejorar equilibra el feedback.`, true, `Evita que suene solo como crítica.`),
      O(`Dar una crítica en público suele ser lo más eficaz.`, false, `Suele generar defensa y vergüenza.`) ]},
    { q:`Marcá V o F sobre disculpas.`, e:`Una buena disculpa reconoce, expresa pesar, asume responsabilidad y propone reparar.`, s:[
      O(`Reconocer lo que hiciste es parte de una buena disculpa.`, true, `Muestra que entendiste el error.`),
      O(`"Perdón, pero vos también..." es una disculpa completa.`, false, `El "pero" cancela la disculpa.`),
      O(`Expresar pesar y proponer reparar fortalecen la disculpa.`, true, `Muestran compromiso con el vínculo.`),
      O(`"Perdón si te molestó" asume responsabilidad plena.`, false, `Es condicional: no asume que lastimó.`) ]},
    { q:`Marcá V o F sobre la CNV.`, e:`La CNV empieza por la observación; los sentimientos y la necesidad vienen después.`, s:[
      O(`En la CNV el orden habitual empieza por la observación.`, true, `Describir el hecho es el primer paso.`),
      O(`El sentimiento va antes que el hecho en la CNV.`, false, `Primero se describe el hecho.`),
      O(`Nombrar la necesidad ayuda a que el otro entienda qué está en juego.`, true, `Da sentido al pedido.`),
      O(`Un pedido concreto es más útil que una queja general.`, true, `Se puede responder de forma concreta.`) ]},
    { q:`Marcá V o F sobre feedback y conflictos.`, e:`Dar feedback en privado y describir conductas reduce la defensa del otro.`, s:[
      O(`La culpa del otro es uno de los cuatro pasos de la CNV.`, false, `Los pasos son observación, sentimiento, necesidad y pedido.`),
      O(`Un feedback en privado suele recibirse mejor.`, true, `Evita la exposición.`),
      O(`Decir "todo mal" es un feedback específico.`, false, `Es vago y no da información útil.`),
      O(`Asumir que lastimaste al otro, sin condiciones, es parte de disculparse.`, true, `Reconocer el daño sin excusas es central.`) ]},
    { q:`Marcá V o F sobre dar y recibir críticas.`, e:`El feedback y las disculpas se apoyan en hechos, respeto y propuestas.`, s:[
      O(`Describir una conducta concreta es más útil que etiquetar a una persona.`, true, `Permite cambiar lo que se puede cambiar.`),
      O(`Proponer algo para probar cierra un feedback constructivo.`, true, `Lo vuelve accionable.`),
      O(`El silencio después de un conflicto siempre resuelve el problema.`, false, `Suele dejar la tensión sin resolver.`),
      O(`Marshall Rosenberg desarrolló la Comunicación No Violenta.`, true, `Es el autor de la CNV.`) ]}
  ]},
  { type:'mc', hints:[`Reconocer, asumir, reparar.`], pool:[
    { q:`Llegaste tarde a una reunión sin avisar. ¿Cuál es la disculpa más efectiva?`, e:`Reconocer el error, asumirlo y comprometerse a avisar la próxima vez es una disculpa completa.`, o:[
      O(`"Llegué tarde y no avisé. Fue un error mío, lo lamento. La próxima aviso antes y te escribo si surge algo."`, true, `Reconoce, asume, expresa pesar y propone cambiar.`),
      O(`"Perdón, pero el tránsito estaba terrible."`, false, `El "pero" justifica y quita valor a la disculpa.`),
      O(`"Perdón si alguien se enojó."`, false, `Es condicional y no asume el error.`),
      O(`"Bueno, ya pasó."`, false, `Cierra sin reconocer.`) ]},
    { q:`Tu colega te dice que tu informe tiene errores en las cifras. ¿Cuál es la mejor respuesta?`, e:`Reconocer el error, asumir responsabilidad y proponer corregirlo es lo más maduro.`, o:[
      O(`"Tenés razón, lo corrijo hoy."`, true, `Reconoce, asume y propone reparar.`),
      O(`"Los números son así, no es tan grave y nadie se va a dar cuenta de eso."`, false, `Minimiza el error.`),
      O(`"Bueno, no es mi culpa, los datos que me pasaron ya venían mal desde el principio."`, false, `Traslada la responsabilidad.`),
      O(`"Ni lo mires, es un detalle sin importancia para lo que estamos haciendo."`, false, `Desestima la crítica.`) ]},
    { q:`¿Cuál es un feedback constructivo para un compañero que habla muy rápido en las presentaciones?`, e:`Describir la conducta en un momento puntual y proponer probar algo es feedback útil.`, o:[
      O(`"En la presentación hablaste muy rápido en la parte de datos. ¿Probamos pausar entre diapositivas?"`, true, `Describe una conducta concreta y propone algo para probar.`),
      O(`"Hablás como una ametralladora."`, false, `Exagera y etiqueta.`),
      O(`"Sos un desastre con las presentaciones, siempre es lo mismo con vos y no mejorás nunca."`, false, `Juzga a la persona.`),
      O(`"Bien, todo mal."`, false, `Es vago y no da información útil.`) ]},
    { q:`¿Qué falta en esta disculpa? "Perdón, me olvidé de la reunión y te dejé esperando."`, e:`La disculpa reconoce y expresa pesar, pero no propone reparar ni cambiar a futuro.`, o:[
      O(`Proponer reparar o cambiar a futuro.`, true, `Sin eso, la disculpa queda incompleta.`),
      O(`Reconocer lo que hiciste, con el detalle de qué pasó exactamente.`, false, `Ya está: "me olvidé de la reunión".`),
      O(`Expresar pesar, con un tono sincero y sin apuro.`, false, `Ya está: "perdón".`),
      O(`Explicar por qué pasó, con todos los detalles de lo que se te cruzó ese día.`, false, `Explicar no es obligatorio y puede sonar a excusa.`) ]},
    { q:`Un amigo te critica por no contestar nunca los mensajes. ¿Cuál es la respuesta más madura?`, e:`Reconocer la crítica y proponer un cambio concreto muestra responsabilidad.`, o:[
      O(`"Tenés razón, me cuesta contestar seguido. Voy a intentar avisarte."`, true, `Reconoce, asume y propone un cambio concreto.`),
      O(`"Bueno, vos también tardás a veces en contestarme, así que no seas tan exigente con eso."`, false, `Devuelve la crítica y evita asumir algo.`),
      O(`"No es para tanto."`, false, `Minimiza lo que el otro siente.`),
      O(`"Ya sé."`, false, `Desestima el enojo del otro.`) ]}
  ]}
]);

/* ===== soc-8: amistades y vínculos adultos ===== */
addVariants('soc-8', [
  { type:'mc', hints:[`Repetición e iniciativa.`], pool:[
    { q:`Querés hacerte amigo de alguien del taller de cerámica. ¿Qué te ayuda más?`, e:`El contacto repetido, sumado a una propuesta concreta, convierte la intención en vínculo.`, o:[
      O(`Ir a todas las clases y proponer un café.`, true, `Combina contacto repetido e iniciativa.`),
      O(`Esperar que te invite a todos lados, sin mover nada de tu lado, para no parecer insistente con la otra persona.`, false, `Deja la iniciativa en el otro.`),
      O(`Hablarle solo de tu vida personal en cada clase, para que te conozca bien desde el principio.`, false, `Falta reciprocidad y equilibrio.`),
      O(`Evitarlo porque es muy distinto a vos en gustos y forma de hablar.`, false, `Limita las posibilidades de conectar.`) ]},
    { q:`Un compañero de trabajo siempre te saluda y te ayuda. ¿Qué es lo más adecuado para fortalecer la relación?`, e:`Agradecer algo concreto y ofrecer ayuda a tu vez construye reciprocidad sin forzar la amistad.`, o:[
      O(`Agradecerle algo concreto y, en otro momento, ofrecerle tu ayuda, para que el intercambio sea parejo y sin presiones.`, true, `Devuelve la gentileza con reciprocidad.`),
      O(`Pedirle que sea tu amigo íntimo.`, false, `Fuerza la cercanía.`),
      O(`Dejar de saludarlo.`, false, `Enfría un vínculo sano.`),
      O(`Contarle tus secretos.`, false, `La apertura debe ser gradual.`) ]},
    { q:`Hace un mes que no ves a una amiga de la secundaria. ¿Qué mensaje favorece el vínculo?`, e:`Recordar algo compartido y proponer un plan concreto retoma el vínculo sin reproches.`, o:[
      O(`"Me acordé de cuando fuimos al río. ¿Querés que nos veamos el finde?"`, true, `Recuerda algo compartido y propone un plan.`),
      O(`"Perdón, nunca te escribo, pero vos tampoco me escribiste nunca, así que empatados."`, false, `Empieza con culpa y reproche.`),
      O(`"¿Seguís viva?"`, false, `Es una broma que puede sonar a reproche.`),
      O(`"Me enteré por otra persona que estás ocupada, así que no te escribo más para no molestarte."`, false, `Se aleja con un mensaje que suena a resentimiento.`) ]},
    { q:`¿Cuál es una forma de sostener una amistad a distancia?`, e:`Mensajes breves, sin motivo y con algo que te recordó a la otra persona, mantienen el vínculo vivo.`, o:[
      O(`Mandarle un mensaje sin motivo.`, true, `Muestra que pensás en la otra persona.`),
      O(`Esperar a verla una vez al año para ponerte al día con todo lo que pasó en ese tiempo.`, false, `Deja el vínculo sin mantenimiento.`),
      O(`Dejarla en visto durante semanas, para ver si ella se acuerda de vos sin que vos hagas nada.`, false, `Genera distancia y desconfianza.`),
      O(`Hablarle solo cuando necesitás algo, como un favor o un consejo para un trámite.`, false, `Falta reciprocidad.`) ]},
    { q:`Tu grupo de estudio siempre se junta en el mismo bar. ¿Qué te ayuda a integrarte?`, e:`Proponer un encuentro concreto con día y hora es una iniciativa clara que facilita sumarse.`, o:[
      O(`Proponer el próximo encuentro con día y hora, así todos saben cuándo y dónde verse.`, true, `La propuesta concreta reduce la ambigüedad.`),
      O(`Esperar a que alguien arme el plan y después ver si te sumás o no, según cómo te quede el horario.`, false, `Deja el vínculo a la espera.`),
      O(`Ir solo los días que te quedan cómodos, sin avisar al grupo cuando no vas a poder venir.`, false, `Genera confusión en el grupo.`),
      O(`Dejar de ir.`, false, `Te aleja sin necesidad.`) ]}
  ]},
  { type:'tf', hints:[`Pensá en reciprocidad.`], pool:[
    { q:`Marcá V o F sobre iniciativa en amistades.`, e:`Un plan concreto y la iniciativa compartida ayudan a sostener el vínculo.`, s:[
      O(`Un plan concreto como "el sábado a las cinco" reduce la ambigüedad.`, true, `Facilita que el otro responda.`),
      O(`Esperar siempre que el otro proponga planes ayuda a sostener el vínculo.`, false, `Desgasta la relación.`),
      O(`Tomar la iniciativa de vez en cuando es una forma de cuidar la amistad.`, true, `Muestra interés.`),
      O(`Decir "un día de estos nos juntamos" suele concretar encuentros.`, false, `Es ambiguo y rara vez se concreta.`) ]},
    { q:`Marcá V o F sobre apertura y reciprocidad.`, e:`La apertura personal es gradual y recíproca.`, s:[
      O(`La apertura personal conviene que sea gradual.`, true, `Se comparte cada vez más según la confianza.`),
      O(`Si siempre proponés vos y nunca te devuelven la iniciativa, conviene hablarlo.`, true, `Ajustar el equilibrio cuida el vínculo.`),
      O(`Contar toda tu intimidad en el primer encuentro fortalece la amistad.`, false, `Puede abrumar al otro.`),
      O(`La reciprocidad no hace falta si la relación es buena.`, false, `Es parte de lo que hace sana una relación.`) ]},
    { q:`Marcá V o F sobre vínculos en el trabajo y la facultad.`, e:`En ámbitos formales alcanza con relaciones cordiales y confiables.`, s:[
      O(`En el trabajo alcanza con relaciones cordiales y confiables.`, true, `No hace falta ser amigo íntimo de todos.`),
      O(`Ser amigo íntimo de todos los compañeros es necesario para trabajar bien.`, false, `No es necesario ni esperable.`),
      O(`Saludar y cooperar son formas de sociabilidad laboral.`, true, `Son hábitos básicos del trato cotidiano.`),
      O(`Respetar los tiempos de los demás ayuda a un buen clima.`, true, `Facilita la convivencia.`) ]},
    { q:`Marcá V o F sobre mantener vínculos.`, e:`Los vínculos necesitan pequeños gestos de cuidado y memoria.`, s:[
      O(`Los vínculos necesitan mantenimiento, aun sin verse seguido.`, true, `Un contacto periódico los sostiene.`),
      O(`Un "te acordé" sin motivo puede fortalecer la relación.`, true, `Muestra que te acordás de la otra persona.`),
      O(`Una amistad se sostiene sola sin ningún contacto.`, false, `Necesita algún tipo de contacto.`),
      O(`Recordar algo importante que te contó el otro es una señal de cuidado.`, true, `Demuestra que lo escuchaste.`) ]},
    { q:`Marcá V o F sobre pertenecer a un grupo.`, e:`Un grupo sano da sentido de pertenencia sin pedirte que dejes de ser vos.`, s:[
      O(`Pertenecer a un grupo ayuda a sentirte parte de algo.`, true, `Aporta sentido de comunidad.`),
      O(`Un grupo que te exige dejar de ser vos no es un buen vínculo.`, true, `La pertenencia no debe borrar la identidad.`),
      O(`Para pertenecer al grupo hay que cambiar tu forma de ser por completo.`, false, `No hace falta borrar lo que sos.`),
      O(`Un grupo de amigos puede funcionar como una comunidad de apoyo.`, true, `Es una de sus funciones más valiosas.`) ]}
  ]},
  { type:'mc', hints:[`Fijate si la conducta acerca o aleja.`], pool:[
    { q:`¿Cuál de estas conductas acerca más a una persona en un grupo?`, e:`Preguntar por lo que le importa muestra interés real y reciprocidad.`, o:[
      O(`Preguntarle cómo le fue en lo que te contó.`, true, `Muestra que escuchás y recordás.`),
      O(`Hablar siempre de vos y de tus propios planes para el fin de semana y el año que viene.`, false, `Falta reciprocidad.`),
      O(`Cancelar a último momento.`, false, `Genera desconfianza.`),
      O(`Ignorar los temas que le importan y cambiar de tema cada vez que los menciona.`, false, `Muestra desinterés.`) ]},
    { q:`Un amigo siempre te escribe "qué onda", pero nunca propone nada. ¿Qué podés hacer?`, e:`Proponer un plan concreto y observar la respuesta es una iniciativa clara y sin reproches.`, o:[
      O(`Proponer un plan concreto.`, true, `Da una oportunidad clara sin reproches.`),
      O(`Dejar de escribirle sin explicar nada, para ver si él se da cuenta de que ya no le escribís.`, false, `Se aleja sin comunicar.`),
      O(`Quejarte con otros amigos en un grupo aparte de que nunca hace nada por la amistad.`, false, `Habla a espaldas de la persona.`),
      O(`Esperar un año entero para ver si cambia por su cuenta, sin hacer ningún gesto de tu parte.`, false, `Deja pasar el tiempo sin avanzar.`) ]},
    { q:`¿Qué dato ayuda más a diferenciar un vínculo sano de uno desequilibrado?`, e:`En un vínculo sano ambas partes dan y reciben de manera más o menos pareja.`, o:[
      O(`Ambos dan y reciben iniciativa, interés y apoyo de forma más o menos pareja, sin que uno cargue todo.`, true, `Refleja la reciprocidad.`),
      O(`Que uno siempre tenga la razón.`, false, `No indica equilibrio.`),
      O(`Que se vean todos los días.`, false, `La frecuencia no define la calidad.`),
      O(`Que nunca discutan.`, false, `Los conflictos son normales.`) ]},
    { q:`Tu amiga atraviesa un momento difícil y no querés resolverle nada. ¿Qué acompañamiento es más adecuado?`, e:`Escuchar, estar presente y preguntar qué necesita acompaña sin imponer soluciones.`, o:[
      O(`Escucharla, estar presente y preguntarle qué necesita.`, true, `Acompaña sin imponer.`),
      O(`Darle una lista de soluciones de inmediato, con pasos concretos y tiempos para cada una.`, false, `Aconseja antes de escuchar.`),
      O(`Hacer como si no pasara nada.`, false, `Ignora lo que vive.`),
      O(`Contarle tu problema más grande.`, false, `Lleva la atención hacia vos.`) ]},
    { q:`Un compañero de la facultad siempre estudia con vos, pero nunca te invita a nada más. ¿Qué es razonable?`, e:`Acercarse de a poco, sin reproches, permite ver si el vínculo puede crecer.`, o:[
      O(`Charlar de a poco sobre otros planes.`, true, `Explora el vínculo sin presionar.`),
      O(`Reprocharle que nunca te invitó a nada fuera de la facultad, aunque sea una vez al año.`, false, `Genera distancia.`),
      O(`Dejar de estudiar con él sin decir nada, para que se dé cuenta por su cuenta.`, false, `Corta sin comunicar.`),
      O(`Ofenderte y no volver a hablarle, como si la amistad se hubiera terminado para siempre.`, false, `Reacciona sin darle oportunidad.`) ]}
  ]}
]);

/* ===== soc-9: comunicación digital y bienestar ===== */
addVariants('soc-9', [
  { type:'mc', hints:[`Pensá cómo suena sin tu voz.`], pool:[
    { q:`Un compañero responde "ok." a tu propuesta. ¿Qué es lo más razonable?`, e:`Un mensaje breve puede ser simplemente breve; conviene confirmar en lugar de suponer enojo.`, o:[
      O(`Pensar que puede ser breve y preguntarle si el plan le sirve.`, true, `Confirma sin suponer.`),
      O(`Asumir que está enojado con vos, dejar de escribirle durante unos días y guardar distancia hasta ver qué pasa.`, false, `Es una suposición sin chequear.`),
      O(`Responder con un "ok" igual de seco.`, false, `Escala la frialdad.`),
      O(`Mandarle un audio de diez minutos reprochándole la respuesta.`, false, `Desproporcionado y reprochador.`) ]},
    { q:`Vas a dar una mala noticia por WhatsApp. ¿Qué es lo más adecuado?`, e:`Avisar que querés charlar y ofrecer una llamada evita que el mensaje llegue frío o ansioso.`, o:[
      O(`Avisar con calma que querés charlarlo, dar un poco de contexto y ofrecer una llamada para hablarlo mejor.`, true, `Da contexto y el canal adecuado.`),
      O(`Escribir todo en mayúsculas.`, false, `Se lee como un grito.`),
      O(`Mandar el mensaje a medianoche.`, false, `Llega en mal momento y sin contexto.`),
      O(`Enviar "Tenemos que hablar".`, false, `Genera ansiedad.`) ]},
    { q:`¿Cuál es la mejor forma de releer un mensaje antes de mandarlo?`, e:`Preguntarte cómo suena sin tu voz ni tus gestos ayuda a evitar malentendidos.`, o:[
      O(`Preguntarte cómo suena sin tu voz.`, true, `Imagina la lectura del otro.`),
      O(`Revisar solo si tiene faltas de ortografía y que las tildes estén bien puestas.`, false, `La ortografía no es el problema principal.`),
      O(`Agregar más signos de exclamación para que se note el ánimo con el que lo escribiste.`, false, `Puede sonar exagerado.`),
      O(`Mandarlo de una y no pensar, porque en general no pasa nada si el mensaje sale tal cual.`, false, `No hay chequeo del tono.`) ]},
    { q:`Estás en un grupo de WhatsApp y alguien se queja de otra persona que no está. ¿Qué conviene?`, e:`No sumarte y tratar el tema en privado con quien corresponde evita escalar la situación.`, o:[
      O(`No sumarte y, si hace falta, hablarlo en privado con quien corresponde.`, true, `Evita exponer y escalar.`),
      O(`Sumarte con un comentario para que vean que estás de acuerdo con lo que dijeron.`, false, `Alimenta el chisme.`),
      O(`Reenviar la queja a la persona aludida.`, false, `Expone y genera conflicto.`),
      O(`Hacer una captura.`, false, `Amplía la exposición.`) ]},
    { q:`Un amigo tarda dos días en responderte. ¿Qué lectura es más razonable?`, e:`El silencio puede deberse a muchas razones; no siempre significa rechazo.`, o:[
      O(`Puede estar ocupado; el silencio no siempre significa rechazo, así que conviene esperar un poco antes de sacar conclusiones.`, true, `Considera otras explicaciones posibles.`),
      O(`Que ya no le importás.`, false, `Es una conclusión sin datos.`),
      O(`Que te está evitando.`, false, `Es una suposición sin chequear.`),
      O(`Que tiene algo en tu contra.`, false, `No hay evidencia de eso.`) ]}
  ]},
  { type:'tf', hints:[`Notá cómo te sentís después de usar redes.`], pool:[
    { q:`Marcá V o F sobre redes y bienestar.`, e:`Las redes muestran versiones editadas; conviene notar cómo te afectan.`, s:[
      O(`Las redes muestran versiones editadas de la vida de otros.`, true, `Se publica lo que se quiere mostrar.`),
      O(`Compararte con publicaciones de otros siempre mejora tu ánimo.`, false, `Suele afectarlo.`),
      O(`Conviene notar cómo te sentís después de usar redes.`, true, `Es el primer paso para cuidarte.`),
      O(`Seguir solo cuentas que te suman puede cuidar el bienestar.`, true, `Ajusta lo que consumís.`) ]},
    { q:`Marcá V o F sobre desconectarse sin desaparecer.`, e:`Avisar y dejar una vía de contacto evita que el silencio se malinterprete.`, s:[
      O(`Avisar que vas a estar con poco celular evita malentendidos.`, true, `Explica tu silencio.`),
      O(`Desaparecer sin avisar es la mejor forma de desconectarte.`, false, `Genera preocupación o desinterés.`),
      O(`Dejar una vía de contacto para lo urgente es una buena práctica.`, true, `Sirve para emergencias.`),
      O(`Borrar todas las cuentas sin avisar a nadie es un buen cuidado.`, false, `Puede perder vínculos sin aviso.`) ]},
    { q:`Marcá V o F sobre privacidad en chats.`, e:`Lo que se escribe en un chat puede reenviarse; conviene cuidarlo.`, s:[
      O(`Una captura de un chat privado puede reenviarse fácilmente.`, true, `Por eso conviene pensar antes de compartir.`),
      O(`Hablar mal de alguien en un grupo es privado.`, false, `Los grupos pueden reenviarse y capturarse.`),
      O(`Antes de compartir un mensaje ajeno conviene preguntar si la persona está de acuerdo.`, true, `Respeta su privacidad.`),
      O(`Un mensaje enviado en un chat grupal no puede volver a mostrarse.`, false, `Puede capturarse o reenviarse.`) ]},
    { q:`Marcá V o F sobre mensajes ambiguos.`, e:`El contexto y la calidez reducen los malentendidos del texto.`, s:[
      O(`Agregar contexto y calidez reduce el riesgo de malentendidos.`, true, `Aclara la intención.`),
      O(`"Tenemos que hablar" sin más información genera ansiedad.`, true, `Falta información.`),
      O(`Escribir en mayúsculas suena como una conversación tranquila.`, false, `Se lee como gritos.`),
      O(`Un "¡Dale, gracias!" amable aclara el tono.`, true, `La calidez se lee en el mensaje.`) ]},
    { q:`Marcá V o F sobre el malestar con el celular.`, e:`Si el malestar es persistente, conviene consultar; notarlo es un primer paso útil.`, s:[
      O(`Si el celular te genera malestar persistente, conviene consultar a un profesional.`, true, `El malestar sostenido merece atención.`),
      O(`El malestar persistente con el celular se resuelve ignorándolo.`, false, `Ignorarlo no lo resuelve.`),
      O(`Notar el efecto de las redes en tu ánimo es un primer paso útil.`, true, `Ayuda a tomar decisiones.`),
      O(`Compararte constantemente con otros no tiene efecto en el ánimo.`, false, `Sí puede afectarlo.`) ]}
  ]},
  { type:'mc', hints:[`Pensá en el respeto por quien no está presente.`], pool:[
    { q:`Alguien comenta en tu publicación algo que te molesta. ¿Cuál es la mejor respuesta?`, e:`Responder con calma en público y pasar a privado si es personal cuida la conversación y a vos mismo.`, o:[
      O(`Responder con calma en público y, si el tema es personal, seguir la charla por mensaje privado para cuidarlo.`, true, `Mantiene el respeto y protege lo personal.`),
      O(`Responder con un insulto.`, false, `Escala el conflicto.`),
      O(`Compartir una captura.`, false, `Expone a la otra persona.`),
      O(`Borrar y bloquear.`, false, `Puede ser una reacción desproporcionada.`) ]},
    { q:`Vas a publicar una foto de un evento donde aparecen varias personas. ¿Qué es lo más respetuoso?`, e:`Consultar antes respeta el derecho de cada persona a decidir qué se publica de ella.`, o:[
      O(`Preguntarles antes si quieren que se publique.`, true, `Pide consentimiento antes de exponer.`),
      O(`Publicarla: ya están en la foto y se entiende quiénes son, así que no hace falta nada más.`, false, `Estar en la foto no es permiso.`),
      O(`Subirla sin etiquetar a nadie, así no se enteran ni les llegan notificaciones de ningún tipo.`, false, `Igual expone a las personas sin avisar.`),
      O(`Publicarla solo si salís bien vos en la foto, que es lo que te importa de verdad.`, false, `Piensa solo en vos.`) ]},
    { q:`Una compañera te pide que bajes una foto en la que aparece ella. ¿Qué hacés?`, e:`Respetar el pedido sobre la propia imagen es lo correcto; disculparse por no consultar suma.`, o:[
      O(`La bajás y, si la publicaste sin consultar, le pedís disculpas.`, true, `Respeta su pedido y reconoce el error.`),
      O(`La dejás porque es tuya y la sacaste vos, así que podés hacer con ella lo que quieras.`, false, `Desconoce el derecho de ella sobre su imagen.`),
      O(`La dejás y le decís que exagera.`, false, `Minimiza su pedido.`),
      O(`La reemplazás por otra en la que también aparece.`, false, `Sigue exponiéndola.`) ]},
    { q:`Un compañero te cuenta algo personal por chat y después alguien te pide la captura. ¿Qué respondés?`, e:`Lo que se habló en privado merece cuidado; no se comparte sin acuerdo de quien lo escribió.`, o:[
      O(`Que no la comparte, porque lo que se habló en privado merece cuidado.`, true, `Protege la confianza del compañero.`),
      O(`Que sí, siempre que no le pongas el nombre de la persona que escribió el mensaje.`, false, `Igual expone la conversación.`),
      O(`Que sí, así todos se enteran de lo que pasó entre ustedes dos en ese momento.`, false, `Expone a la persona sin su permiso.`),
      O(`Que sí, aunque el compañero no lo haya pedido ni autorizado en ningún momento.`, false, `Ignora su privacidad.`) ]},
    { q:`Querés opinar sobre una decisión que tomó alguien en redes. ¿Cuál es la forma más adecuada?`, e:`Discutir la idea con respeto y sin ataques personales mantiene la conversación sana.`, o:[
      O(`Argumentar sobre la idea, con respeto y sin ataques personales, citando lo que te parece mal para que la discusión sea útil.`, true, `Discute el contenido sin atacar a la persona.`),
      O(`Burlarte del perfil.`, false, `Ataca a la persona.`),
      O(`Compartirla con sarcasmo.`, false, `Expone y ridiculiza.`),
      O(`Atacar a la persona.`, false, `Es agresivo y dañino.`) ]}
  ]}
]);

})();
