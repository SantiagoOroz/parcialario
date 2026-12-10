/* Comunicación Oral · etapas extra */
(function(){
UTN.addStages('pra-voz', 999, [
{
  id: 'pra-voz-x1', title: 'Presentación de 5 minutos: apertura, cuerpo y cierre', level: 2,
  lesson: `
<p>Cinco minutos parecen poco, pero alcanzan para dejar una idea clara si el tiempo está <b>repartido a propósito</b>. El error típico es gastar tres minutos en el contexto y quedarse sin tiempo para lo importante.</p>
<h3>Reparto sugerido del tiempo</h3>
<table>
<tr><th>Parte</th><th>Duración orientativa</th><th>Qué lleva</th></tr>
<tr><td><b>Apertura</b></td><td>30 a 45 seg</td><td>Un gancho (pregunta, dato o anécdota) y el anuncio de qué vas a contar</td></tr>
<tr><td><b>Cuerpo</b></td><td>3 min 30 seg a 4 min</td><td>Dos o tres ideas, cada una con un ejemplo concreto</td></tr>
<tr><td><b>Cierre</b></td><td>30 a 45 seg</td><td>Resumen en una frase y un llamado a la acción o idea para llevarse</td></tr>
</table>
<h3>Cómo armarla</h3>
<ul>
<li>Escribí primero el <b>mensaje central en una sola oración</b>. Si no entra en una oración, todavía no está claro.</li>
<li>Usá <b>conectores</b> en voz alta ("primero", "segundo", "en resumen") para que el oyente sepa dónde está.</li>
<li>Como referencia, un ritmo cómodo ronda las <b>130 palabras por minuto</b>: en 5 minutos son unas 650 palabras, menos si usás pausas y apoyo visual.</li>
<li>Ensayá con cronómetro y dejá un margen: es mejor terminar en 4:30 que cortarte a los 5:00 sin cierre.</li>
</ul>
<p>El cierre no es "bueno, eso sería todo, gracias": es la última impresión, y conviene prepararlo palabra por palabra.</p>`,
  exercises: [
    { id:'pra-voz-x1-01', type:'mc', q:`Tenés 5 minutos para exponer. ¿Cómo repartís mejor el tiempo?`,
      options:[
        {t:`Apertura breve, cuerpo con la mayor parte del tiempo y un cierre corto preparado.`, ok:true, why:`El cuerpo lleva el contenido; apertura y cierre son cortos pero cuidados.`},
        {t:`Tres minutos de contexto, un minuto de contenido y el resto para improvisar el cierre.`, ok:false, why:`El contexto ocupa casi todo y el mensaje principal queda apurado.`},
        {t:`Cuerpo largo sin apertura ni cierre, así no se pierde tiempo.`, ok:false, why:`Sin apertura no captás atención y sin cierre no dejás una idea para llevar.`},
        {t:`Dividir exactamente en tres partes iguales de 100 segundos.`, ok:false, why:`Apertura y cierre no necesitan tanto tiempo; el cuerpo sí.`}],
      hints:[`¿Dónde está el contenido que querés transmitir?`],
      explain:`Apertura y cierre son breves pero planificados; el cuerpo concentra el desarrollo de dos o tres ideas.` },

    { id:'pra-voz-x1-02', type:'tf', q:`Marcá V o F sobre armar una presentación corta.`,
      statements:[
        {t:`Conviene poder resumir el mensaje central en una sola oración antes de armar la charla.`, ok:true, why:`Si el mensaje no entra en una oración, la charla suele dispersarse.`},
        {t:`Cerrar con "bueno, eso sería todo" es un cierre sólido.`, ok:false, why:`Es una salida, no un cierre: no deja ninguna idea final.`},
        {t:`Los conectores en voz alta ("primero", "segundo") ayudan al oyente a ubicarse.`, ok:true, why:`Funcionan como señales de ruta en un discurso que no se puede releer.`},
        {t:`Ensayar sin cronómetro es suficiente si te sabés el tema.`, ok:false, why:`Saber el tema no dice cuánto tardás: el cronómetro revela los desbordes.`}],
      hints:[`Un discurso se escucha una sola vez: necesita señales.`],
      explain:`Mensaje en una oración, conectores, cierre preparado y ensayo cronometrado son los hábitos que hacen que 5 minutos rindan.` },

    { id:'pra-voz-x1-03', type:'classify', q:`Clasificá cada recurso según la parte de la presentación donde conviene usarlo.`,
      cats:[`Apertura`, `Cuerpo`, `Cierre`],
      items:[
        {t:`Una pregunta que invita a pensar`, c:0, why:`Un gancho inicial capta atención en los primeros segundos.`},
        {t:`Un ejemplo concreto que apoya la segunda idea`, c:1, why:`Los ejemplos sostienen cada idea del desarrollo.`},
        {t:`Resumen del mensaje en una frase`, c:2, why:`El cierre recupera la idea central.`},
        {t:`Anunciar los tres puntos que vas a tratar`, c:0, why:`Es la hoja de ruta que se da al empezar.`},
        {t:`Conectores como "en segundo lugar"`, c:1, why:`Ordenan el paso de una idea a otra dentro del desarrollo.`},
        {t:`Llamado a la acción final`, c:2, why:`Se deja para el final como última impresión.`}],
      hints:[`Pensá en qué momento tiene sentido cada recurso.`],
      explain:`La apertura engancha y orienta, el cuerpo desarrolla con ejemplos y conectores, y el cierre sintetiza e invita a actuar.` },

    { id:'pra-voz-x1-04', type:'order', lang:'plain', q:`Ordená los pasos para preparar una presentación de 5 minutos.`,
      lines:[
        `Definir el mensaje central en una oración`,
        `Elegir dos o tres ideas que lo apoyen`,
        `Buscar un ejemplo concreto para cada idea`,
        `Escribir la apertura y el cierre`,
        `Ensayar en voz alta con cronómetro`],
      distractors:[`Memorizar el texto completo sin ensayar en voz alta`],
      hints:[`Primero qué decir, después cómo empezar y terminar, al final probar.`],
      explain:`Se parte del mensaje, se arman las ideas y ejemplos, se redactan apertura y cierre y recién ahí se ensaya. Memorizar sin ensayar en voz alta no prepara la voz ni el tiempo.` },

    { id:'pra-voz-x1-05', type:'match', q:`Uní cada recurso con su función.`,
      pairs:[
        {l:`Gancho`, r:`Capta la atención en los primeros segundos`},
        {l:`Conector`, r:`Señala el paso de una idea a la siguiente`},
        {l:`Ejemplo`, r:`Vuelve concreta una idea abstracta`},
        {l:`Frase síntesis`, r:`Resume el mensaje en el cierre`}],
      hints:[`Cada recurso cumple un único trabajo.`],
      explain:`Gancho para empezar, conector para guiar, ejemplo para aterrizar y frase síntesis para cerrar.` },

    { id:'pra-voz-x1-06', type:'steps',
      q:`Tu presentación dura 5 minutos (300 segundos). Planeás una apertura de 30 s, un cierre de 45 s y tres ideas con el mismo tiempo cada una. Además, tu ritmo es de 130 palabras por minuto.`,
      steps:[
        {q:`¿Cuántos segundos quedan para el cuerpo?`, a:225, tol:0, unit:'s', hint:`300 menos apertura y cierre.`, explain:`300 - 30 - 45 = 225 s.`},
        {q:`¿Cuántos segundos le tocan a cada idea?`, a:75, tol:0, unit:'s', hint:`Dividí el cuerpo por 3.`, explain:`225 / 3 = 75 s.`},
        {q:`¿Cuántas palabras entran en los 5 minutos completos?`, a:650, tol:0, unit:'palabras', hint:`130 por 5.`, explain:`130 x 5 = 650 palabras como máximo, sin contar pausas.`}],
      hints:[`Paso a paso: primero el cuerpo.`],
      explain:`Repartir el tiempo con números evita sorpresas: 225 s de cuerpo, 75 s por idea y un tope de unas 650 palabras.` }
  ]
},
{
  id: 'pra-voz-x2', title: 'Preguntas del público y manejo de silencios', level: 3,
  lesson: `
<p>Muchas personas ensayan la exposición pero no el momento de las <b>preguntas</b>, y ahí es donde aparece el nerviosismo. Se puede entrenar igual que el resto.</p>
<h3>Responder una pregunta en cuatro movimientos</h3>
<table>
<tr><th>Paso</th><th>Qué hacés</th><th>Ejemplo</th></tr>
<tr><td><b>1. Escuchar</b></td><td>Esperá que termine sin interrumpir</td><td>Asentí y no completes su frase</td></tr>
<tr><td><b>2. Repetir o reformular</b></td><td>Asegurás que entendiste y que todos la escucharon</td><td>"Si entiendo bien, preguntás por los costos."</td></tr>
<tr><td><b>3. Pausar</b></td><td>Un respiro de uno o dos segundos para ordenar la respuesta</td><td>Inhalá y pensá la primera frase</td></tr>
<tr><td><b>4. Responder</b></td><td>Respuesta breve y directa; después verificá si quedó claro</td><td>"¿Eso responde tu duda?"</td></tr>
</table>
<h3>Si no sabés la respuesta</h3>
<p>Decir "no lo sé, pero lo averiguo y te lo mando" genera más confianza que inventar. Inventar es lo que se descubre después.</p>
<h3>Los silencios</h3>
<ul>
<li>Después de preguntar "¿hay preguntas?", esperá <b>al menos 5 segundos</b>. El público necesita tiempo para pensar.</li>
<li>Si nadie pregunta, podés lanzar vos una: "una duda que suele aparecer es...".</li>
<li>Un silencio propio mientras pensás se siente mucho más largo para vos que para el público.</li>
</ul>
<p>Ante una pregunta hostil, no te pongas a la defensiva: reconocé la parte válida, respondé con datos y seguí.</p>`,
  exercises: [
    { id:'pra-voz-x2-01', type:'mc', q:`Alguien del fondo hace una pregunta y no todos la escucharon. ¿Qué hacés primero?`,
      options:[
        {t:`Reformulás la pregunta en voz alta y luego respondés.`, ok:true, why:`Confirmás que entendiste y ponés a todos en contexto.`},
        {t:`Respondés directo sin repetirla.`, ok:false, why:`Parte del público queda sin saber a qué estás respondiendo.`},
        {t:`Le pedís que la escriba y la mande por mail.`, ok:false, why:`Evita el intercambio y transmite que no querés responder.`},
        {t:`Respondés lo que suponés que quiso decir sin verificar.`, ok:false, why:`Podés responder a otra cosa y perder credibilidad.`}],
      hints:[`Pensá en quienes no la escucharon.`],
      explain:`Reformular asegura la comprensión tuya y de la sala, y te regala un par de segundos para pensar.` },

    { id:'pra-voz-x2-02', type:'tf', q:`Marcá V o F sobre preguntas y silencios.`,
      statements:[
        {t:`Después de preguntar "¿hay preguntas?" conviene esperar varios segundos antes de dar por cerrado.`, ok:true, why:`El público necesita tiempo para formular la duda.`},
        {t:`Si no sabés una respuesta, lo mejor es inventar algo verosímil.`, ok:false, why:`Inventar pone en riesgo tu credibilidad; es preferible comprometerte a averiguarlo.`},
        {t:`Interrumpir la pregunta para ganar tiempo muestra seguridad.`, ok:false, why:`Interrumpir da imagen de defensiva y puede hacerte responder otra cosa.`},
        {t:`Un silencio de dos segundos pensando la respuesta se percibe, en general, como reflexión.`, ok:true, why:`Se siente largo para quien habla, pero el público lo lee como seguridad.`}],
      hints:[`Un silencio breve no es un error.`],
      explain:`Esperá, escuchá, reconocé lo que no sabés y usá el silencio como aliado.` },

    { id:'pra-voz-x2-03', type:'order', lang:'plain', q:`Ordená los pasos para responder una pregunta.`,
      lines:[
        `Escuchar la pregunta completa sin interrumpir`,
        `Reformular para confirmar que se entendió`,
        `Respirar y ordenar mentalmente la respuesta`,
        `Responder de forma breve y directa`,
        `Preguntar si la respuesta fue clara`],
      distractors:[`Contestar antes de que termine de preguntar`],
      hints:[`Escuchar va primero y verificar va último.`],
      explain:`Escuchar, reformular, pausar, responder y verificar. Contestar antes de que termine impide entender la pregunta.` },

    { id:'pra-voz-x2-04', type:'classify', q:`Clasificá cada respuesta como recomendable o a evitar ante una pregunta que no sabés.`,
      cats:[`Recomendable`, `A evitar`],
      items:[
        {t:`"No tengo ese dato ahora, lo averiguo y te lo envío."`, c:0, why:`Es honesto y ofrece una solución.`},
        {t:`Inventar una cifra para no quedar mal`, c:1, why:`Si se descubre, pierde la confianza en todo lo demás.`},
        {t:`"Es una buena pregunta; lo que sí sé es..." y responder lo conocido`, c:0, why:`Aprovecha lo que dominás sin fingir.`},
        {t:`Cambiar de tema sin decir nada`, c:1, why:`Se nota la evasión.`},
        {t:`Responder con enojo a quien preguntó`, c:1, why:`Agrede al público y empeora el clima.`},
        {t:`Pedir que lo reformule para entender mejor`, c:0, why:`Es una estrategia legítima y da tiempo para pensar.`}],
      hints:[`La honestidad con una salida concreta suele ser lo mejor.`],
      explain:`Reconocer un límite con un compromiso concreto es una conducta profesional.` },

    { id:'pra-voz-x2-05', type:'fill', lang:'plain', q:`Completá la regla del silencio tras ofrecer preguntas.`,
      code:`Después de preguntar "¿hay preguntas?", esperá al menos [[0]] segundos; si nadie pregunta, podés [[1]] una pregunta frecuente vos mismo.`,
      blanks:[ {a:['5','cinco'], hint:'un número de segundos, entre 3 y 10'}, {a:['lanzar','plantear','hacer'], hint:'verbo para abrir el tema'} ],
      hints:[`El público necesita tiempo, no apuro.`],
      explain:`Cinco segundos o más de espera y, si hace falta, una pregunta propia para romper el hielo.` },

    { id:'pra-voz-x2-06', type:'mc', q:`Te hacen una pregunta con tono agresivo. ¿Cuál es la mejor reacción?`,
      options:[
        {t:`Respirar, reconocer la parte válida y responder con datos de forma tranquila.`, ok:true, why:`Baja la tensión y mantiene tu autoridad.`},
        {t:`Contestar en el mismo tono para no quedar débil.`, ok:false, why:`Escala el conflicto y desvía de lo que importa.`},
        {t:`Ignorar la pregunta y pasar a la siguiente.`, ok:false, why:`Parece evasión y el público lo nota.`},
        {t:`Pedir disculpas repetidas sin responder.`, ok:false, why:`Transmite inseguridad y no resuelve la duda.`}],
      hints:[`Responder al contenido, no al tono.`],
      explain:`Reconocer lo válido, mantener la calma y apoyarte en datos es la forma de sostener la autoridad.` }
  ]
}
]);
})();
