/* Lengua · ampliación: escribir en la vida real (mails, reclamos, mensajes claros) y comprensión lectora y resumen. */
UTN.addStages('cs-lengua', 999, [
  {
    id: 'len-x2', title: 'Escribir en la vida real: mails, reclamos y mensajes claros', level: 1, req: [],
    lesson: `
<p>La mayor parte de lo que vas a escribir en tu vida no son ensayos: son <b>mails, mensajes y reclamos</b>. Escribirlos bien hace que te respondan antes y mejor.</p>
<h3>Anatomía de un mail formal</h3>
<table>
<tr><th>Parte</th><th>Qué poner</th><th>Ejemplo</th></tr>
<tr><td><b>Asunto</b></td><td>Claro y específico: que se entienda sin abrir el mail</td><td>"Pedido 48213: llegó incompleto"</td></tr>
<tr><td><b>Saludo</b></td><td>Formal y breve</td><td>"Buenos días:" / "Estimada Lic. Pérez:"</td></tr>
<tr><td><b>Motivo</b></td><td>En la <b>primera oración</b>: para qué escribís</td><td>"Les escribo para pedir el reintegro de un cobro duplicado."</td></tr>
<tr><td><b>Datos</b></td><td>Todo lo que el otro necesita para actuar: números, fechas, adjuntos</td><td>N.º de cliente, factura, fecha de compra</td></tr>
<tr><td><b>Pedido concreto</b></td><td>Qué querés que pase y para cuándo</td><td>"¿Podrían confirmarme antes del viernes 12?"</td></tr>
<tr><td><b>Cierre y firma</b></td><td>Saludo final, nombre completo y un dato de contacto</td><td>"Saludos cordiales, Ana Gómez – 2901 555-123"</td></tr>
</table>
<h3>Reclamos que funcionan</h3>
<ul>
<li>Contá los <b>hechos</b> con <b>fechas</b>, sin insultos ni adjetivos de más.</li>
<li>Incluí número de cliente, de pedido o de factura.</li>
<li>Decí exactamente <b>qué pedís</b> (cambio, reintegro, reparación) y en qué plazo.</li>
<li>Guardá comprobantes, capturas y el <b>número de reclamo</b> que te den.</li>
<li>Si no responden o no cumplen, podés recurrir a <b>Defensa del Consumidor</b>, que aplica la Ley 24.240 que viste en Derecho.</li>
</ul>
<h3>Escribir claro</h3>
<ul>
<li><b>Lo importante primero</b>: muchas personas solo leen las dos primeras líneas.</li>
<li><b>Oraciones cortas</b> y <b>una idea por párrafo</b>.</li>
<li><b>Voz activa</b>: "El técnico no vino" es más claro que "No fue realizada la visita".</li>
<li><b>Palabras concretas</b>: "el martes 3 a las 10" en lugar de "a la brevedad".</li>
<li>Sin <b>jerga innecesaria</b>: si el lector no la conoce, explicala o sacala.</li>
</ul>
<h3>Registro formal e informal</h3>
<p>El <b>registro</b> se adapta a quién te lee: con un amigo, "¿Venís mañana?"; con una empresa o un docente, saludo, oraciones completas, sin emojis ni abreviaturas ("xq", "tmb"). Ser formal no es ser rebuscado: "Le escribo para…" alcanza.</p>
<h3>Antes de apretar "Enviar"</h3>
<p>Revisá el <b>destinatario</b> (¿es la persona correcta?, ¿"Responder a todos" hace falta?), los <b>adjuntos</b> (¿los adjuntaste de verdad?) y el <b>tono</b>: si estás enojado, guardalo como borrador y relee en un rato.</p>`,
    exercises: [
      { id: 'lx2-01', type: 'order', q: 'Ordená las partes de un mail formal.',
        lines: ['Asunto claro y específico', 'Saludo', 'Motivo del mail en la primera oración', 'Datos necesarios (números, fechas, adjuntos)', 'Pedido concreto con plazo', 'Cierre y firma con datos de contacto'],
        explain: 'Ese orden permite que el lector entienda en segundos qué pasa y qué tiene que hacer.' },
      { id: 'lx2-02', type: 'mc', q: 'Tenés que reclamar porque te cobraron dos veces la misma factura. ¿Cuál es el mejor asunto?',
        options: [
          { t: '"Cobro duplicado de la factura 0003-00012345 (cliente 77821)"', ok: true, why: 'Dice qué pasó y con qué datos, sin abrir el mail.' },
          { t: '"Reclamo"', ok: false, why: 'Demasiado general: no dice de qué se trata.' },
          { t: '"¡¡¡URGENTE!!! ME ROBARON"', ok: false, why: 'Mayúsculas y exageración restan seriedad y no informan.' },
          { t: '"Hola"', ok: false, why: 'No da ninguna información.' }
        ],
        explain: 'Un buen asunto ayuda a que el mail llegue a la persona correcta y se resuelva más rápido.' },
      { id: 'lx2-03', type: 'classify', q: 'Un reclamo a una empresa de internet. ¿Conviene incluirlo o no?', cats: ['Incluir', 'No incluir'],
        items: [
          { t: 'Número de cliente y dirección del servicio', c: 0, why: 'Sin eso no pueden buscar tu caso.' },
          { t: 'Desde qué fecha no funciona el servicio', c: 0, why: 'Los hechos con fechas sostienen el reclamo.' },
          { t: '"Son unos chantas, como todas las empresas"', c: 1, why: 'Los insultos no ayudan y pueden hacer que no te tomen en serio.' },
          { t: 'Qué pedís: la reparación y el descuento de los días sin servicio', c: 0, why: 'Un pedido concreto es más fácil de cumplir.' },
          { t: 'El número de reclamo que te dieron por teléfono', c: 0, why: 'Prueba que ya lo reclamaste antes.' },
          { t: 'Toda tu historia con la empresa desde 2015', c: 1, why: 'Lo que no sirve para resolver el problema distrae.' }
        ],
        explain: 'Hechos, fechas, datos y un pedido claro: firme pero educado. Guardá todo por si tenés que ir a Defensa del Consumidor.' },
      { id: 'lx2-04', type: 'mc', q: '¿Cuál de estas versiones es más clara?',
        options: [
          { t: '"El técnico no vino el martes 3. Necesito una nueva visita esta semana, por la mañana."', ok: true, why: 'Voz activa, oraciones cortas, datos concretos y un pedido claro.' },
          { t: '"En relación a lo oportunamente acordado, se informa que la visita técnica no fue efectivizada, solicitándose su reprogramación a la brevedad."', ok: false, why: 'Voz pasiva, frases hechas y "a la brevedad" no dicen cuándo.' },
          { t: '"Nadie vino, como siempre. Arréglenlo."', ok: false, why: 'Falta la fecha y el pedido es vago; además, el tono no ayuda.' },
          { t: '"Hola, quería ver qué onda con lo del técnico."', ok: false, why: 'Informal y sin datos.' }
        ],
        explain: 'Escribir claro no es escribir "difícil": es que el otro entienda rápido qué pasó y qué necesitás.' },
      { id: 'lx2-05', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'El motivo del mail conviene ponerlo en la primera oración.', ok: true, why: 'Mucha gente solo lee el principio.' },
          { t: 'En un mail a un docente o a una empresa, "xq" y "tmb" están bien porque se entienden.', ok: false, why: 'En registro formal se escriben las palabras completas.' },
          { t: 'Si estás enojado, conviene guardar el mail como borrador y releerlo más tarde.', ok: true, why: 'Un mensaje escrito en caliente puede arruinar el reclamo.' },
          { t: 'Ser formal significa usar palabras rebuscadas y oraciones largas.', ok: false, why: 'Formal es respetuoso y completo, no complicado.' }
        ],
        explain: 'El registro se adapta al lector; la claridad sirve siempre.' },
      { id: 'lx2-06', type: 'match', q: 'Uní cada problema con lo que hay que revisar antes de enviar.',
        pairs: [
          { l: 'Escribiste "te adjunto el CV" y no está', r: 'Adjuntos' },
          { l: 'Le mandaste a todo el curso algo que era para una sola persona', r: 'Destinatario y "Responder a todos"' },
          { l: 'Releés y suena agresivo', r: 'Tono' },
          { l: 'No dice para cuándo necesitás la respuesta', r: 'Pedido concreto con plazo' }
        ],
        explain: 'Treinta segundos de revisión evitan los errores más comunes (y más vergonzosos).' }
    ]
  },
  {
    id: 'len-x3', title: 'Comprensión lectora y resumen', level: 2, req: ['cs-lengua-2'],
    lesson: `
<p>Leer bien no es leer rápido: es entender qué dice el texto, qué no dice y qué quiere el autor. Es la base para estudiar cualquier materia.</p>
<h3>Antes de leer: propósito y prelectura</h3>
<ul>
<li>Definí <b>para qué</b> leés: ¿buscás un dato, querés entender un tema, vas a estudiar para un examen?</li>
<li>Hacé una <b>prelectura</b> de un minuto: título, subtítulos, negritas, gráficos y la primera oración de cada párrafo. Así sabés de qué trata antes de entrar en detalle.</li>
</ul>
<h3>Durante la lectura</h3>
<table>
<tr><th>Concepto</th><th>Qué es</th></tr>
<tr><td><b>Idea principal</b></td><td>Lo central del párrafo o del texto; si la sacás, el texto pierde sentido</td></tr>
<tr><td><b>Ideas secundarias</b></td><td>Ejemplos, datos, aclaraciones que apoyan a la principal</td></tr>
<tr><td><b>Inferencia</b></td><td>Lo que el texto implica sin decirlo explícitamente</td></tr>
<tr><td><b>Hecho / opinión</b></td><td>Un hecho se puede verificar; una opinión es la valoración del autor</td></tr>
<tr><td><b>Vocabulario por contexto</b></td><td>Deducir qué significa una palabra por las que la rodean (y confirmar con el diccionario si hace falta)</td></tr>
</table>
<h3>Cómo resumir</h3>
<ol>
<li>Identificá la idea principal de cada párrafo (subrayá poco: solo lo esencial).</li>
<li>Sacá ejemplos, repeticiones y detalles accesorios.</li>
<li><b>Reformulá con tus palabras</b>: si solo copiás frases, no sabés si entendiste.</li>
<li>Mantené el <b>orden lógico</b> del original.</li>
<li>Como referencia, un resumen ocupa más o menos <b>un cuarto</b> del texto original.</li>
</ol>
<h3>Resumen, síntesis y paráfrasis</h3>
<table>
<tr><th></th><th>Qué hace</th><th>Extensión</th></tr>
<tr><td><b>Resumen</b></td><td>Reduce el texto a sus ideas principales, respetando el orden del autor</td><td>Más corto</td></tr>
<tr><td><b>Síntesis</b></td><td>Integra las ideas con tu propia organización (puede combinar varias fuentes)</td><td>Más corta</td></tr>
<tr><td><b>Paráfrasis</b></td><td>Dice lo mismo con otras palabras, sin quitar contenido</td><td>Parecida o más larga</td></tr>
</table>
<h3>Citar y no plagiar</h3>
<p>Si usás las <b>palabras exactas</b> de otro, van entre comillas y con la fuente. Si usás sus <b>ideas</b> con tus palabras, igual indicás de dónde salen. Presentar como propio lo que escribió otro es <b>plagio</b>, aunque cambies algunas palabras.</p>`,
    exercises: [
      { id: 'lx3-01', type: 'mc', q: 'Leé el párrafo: <i>"Las abejas son esenciales para la agricultura. Polinizan gran parte de los cultivos que comemos, como manzanas, almendras y zapallos. Sin ellas, muchos alimentos serían escasos y mucho más caros."</i> ¿Cuál es la idea principal?',
        options: [
          { t: 'Las abejas son esenciales para la agricultura.', ok: true, why: 'Las otras oraciones la explican y la ejemplifican.' },
          { t: 'Las abejas polinizan manzanas.', ok: false, why: 'Es un ejemplo, una idea secundaria.' },
          { t: 'Los zapallos son caros.', ok: false, why: 'El texto no dice eso.' },
          { t: 'Hay que comer más almendras.', ok: false, why: 'No aparece en el texto.' }
        ],
        explain: 'La idea principal suele estar en la oración temática; los ejemplos la sostienen.' },
      { id: 'lx3-02', type: 'classify', q: 'Del texto: <i>"El nuevo puente mide 420 metros y costó 3.000 millones de pesos. Es, sin duda, la obra más hermosa de la provincia. Se inauguró en marzo, con dos meses de atraso. Fue una pésima decisión no hacerlo de cuatro carriles."</i> ¿Hecho u opinión del autor?', cats: ['Hecho (verificable)', 'Opinión del autor'],
        items: [
          { t: 'El puente mide 420 metros.', c: 0, why: 'Se puede medir.' },
          { t: 'Es la obra más hermosa de la provincia.', c: 1, why: 'Es una valoración estética.' },
          { t: 'Se inauguró en marzo, con dos meses de atraso.', c: 0, why: 'Se puede comprobar con fechas.' },
          { t: 'Fue una pésima decisión no hacerlo de cuatro carriles.', c: 1, why: 'Es un juicio del autor, aunque pueda fundamentarse.' },
          { t: 'Costó 3.000 millones de pesos.', c: 0, why: 'Se verifica en los registros de la obra.' }
        ],
        explain: 'Las palabras valorativas ("sin duda", "hermosa", "pésima") suelen marcar opiniones.' },
      { id: 'lx3-03', type: 'mc', q: 'Texto: <i>"Cuando Laura llegó a la parada, el colectivo ya doblaba la esquina. Miró el reloj, suspiró y se sentó en el banco."</i> ¿Qué se puede <b>inferir</b>?',
        options: [
          { t: 'Que perdió el colectivo y le tocó esperar el siguiente.', ok: true, why: 'No lo dice explícitamente, pero los indicios (el colectivo se iba, suspiró, se sentó) lo implican.' },
          { t: 'Que Laura odia los colectivos.', ok: false, why: 'Nada en el texto lo indica.' },
          { t: 'Que Laura llegó temprano.', ok: false, why: 'El colectivo ya se iba: llegó tarde.' },
          { t: 'Que el colectivo la esperó.', ok: false, why: 'Ya estaba doblando la esquina.' }
        ],
        explain: 'Inferir es leer lo que el texto implica, apoyándote en pistas concretas; no es inventar.' },
      { id: 'lx3-04', type: 'order', q: 'Ordená los pasos para resumir un texto de estudio.',
        lines: ['Hacer una prelectura (título, subtítulos, primeras oraciones)', 'Leer completo e identificar la idea principal de cada párrafo', 'Descartar ejemplos, repeticiones y detalles accesorios', 'Redactar con tus palabras, respetando el orden lógico', 'Comparar con el original para verificar que no falte nada esencial'],
        explain: 'Un resumen bien hecho ocupa más o menos un cuarto del original y te sirve para repasar.' },
      { id: 'lx3-05', type: 'match', q: 'Uní cada concepto con su definición.',
        pairs: [
          { l: 'Resumen', r: 'Reduce el texto a sus ideas principales, en el orden del autor' },
          { l: 'Síntesis', r: 'Integra ideas (de una o varias fuentes) con tu propia organización' },
          { l: 'Paráfrasis', r: 'Dice lo mismo con otras palabras, sin quitar contenido' },
          { l: 'Cita textual', r: 'Palabras exactas de otro, entre comillas y con la fuente' },
          { l: 'Plagio', r: 'Presentar como propio lo que escribió otra persona' }
        ],
        explain: 'Saber qué tipo de texto te piden evita entregar algo distinto de lo esperado.' },
      { id: 'lx3-06', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'Si cambiás algunas palabras de un texto ajeno y no citás la fuente, no es plagio.', ok: false, why: 'Las ideas siguen siendo de otro: hay que indicar de dónde salen.' },
          { t: 'Subrayar casi todo el texto ayuda a encontrar la idea principal.', ok: false, why: 'Si subrayás todo, no destacás nada: subrayá solo lo esencial.' },
          { t: 'A veces se puede deducir el significado de una palabra por el contexto.', ok: true, why: 'Las palabras de alrededor dan pistas; si hace falta, se confirma con el diccionario.' },
          { t: 'Saber para qué leés cambia cómo conviene leer.', ok: true, why: 'Buscar un dato puntual no es lo mismo que estudiar un tema.' }
        ],
        explain: 'Leer con propósito, subrayar poco y reformular con tus palabras son los hábitos que más mejoran la comprensión.' }
    ]
  }
]);
