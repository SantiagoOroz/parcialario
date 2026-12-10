/* Música y Expresión · etapas extra */
(function(){
UTN.addStages('pra-arte', 999, [
{
  id: 'pra-arte-x1', title: 'Lectura de ritmo: figuras, silencios y compases', level: 2,
  lesson: `
<p>Leer ritmo es saber <b>cuánto dura</b> cada sonido o silencio y cómo se acomodan dentro del compás. Se mide en pulsos: si la negra vale 1 pulso, el resto se calcula a partir de ella.</p>
<h3>Figuras y silencios (con la negra = 1 pulso)</h3>
<table>
<tr><th>Figura</th><th>Silencio</th><th>Duración</th></tr>
<tr><td>Redonda</td><td>Silencio de redonda</td><td>4 pulsos</td></tr>
<tr><td>Blanca</td><td>Silencio de blanca</td><td>2 pulsos</td></tr>
<tr><td>Negra</td><td>Silencio de negra</td><td>1 pulso</td></tr>
<tr><td>Corchea</td><td>Silencio de corchea</td><td>0,5 pulso</td></tr>
<tr><td>Semicorchea</td><td>Silencio de semicorchea</td><td>0,25 pulso</td></tr>
</table>
<p>El <b>puntillo</b> (un punto al lado de la figura) le suma la mitad de su valor: una blanca con puntillo dura 2 + 1 = 3 pulsos.</p>
<h3>Compases</h3>
<ul>
<li><b>4/4</b>: cuatro pulsos por compás (acento fuerte en el 1, secundario en el 3). Es el de la mayoría del rock y el pop.</li>
<li><b>3/4</b>: tres pulsos; se siente como un balanceo, típico del vals.</li>
<li><b>2/4</b>: dos pulsos, de marcha o polka.</li>
</ul>
<p>Regla de oro: las figuras y silencios de cada compás deben <b>sumar exactamente</b> los pulsos que indica el compás. El <b>tempo</b> (BPM) dice cuántos pulsos hay por minuto: a 60 BPM un pulso dura 1 segundo; a 120 BPM, medio segundo.</p>`,
  exercises: [
    { id:'pra-arte-x1-01', type:'mc', q:`En un compás de 3/4, ¿cuántas negras entran por compás?`,
      options:[
        {t:`Tres.`, ok:true, why:`El 3 de arriba indica tres pulsos y el 4 de abajo que la negra vale un pulso.`},
        {t:`Cuatro.`, ok:false, why:`Cuatro corresponde al 4/4.`},
        {t:`Dos.`, ok:false, why:`Dos corresponde al 2/4.`},
        {t:`Seis.`, ok:false, why:`Seis son corcheas en un 3/4, no negras.`}],
      hints:[`Numerador: pulsos; denominador: figura que vale un pulso.`],
      explain:`En 3/4 hay tres pulsos de negra por compás.` },

    { id:'pra-arte-x1-02', type:'tf', q:`Marcá V o F sobre figuras y silencios.`,
      statements:[
        {t:`Una blanca dura el doble que una negra.`, ok:true, why:`Blanca = 2 pulsos, negra = 1.`},
        {t:`Un silencio de negra dura lo mismo que una negra.`, ok:true, why:`El silencio ocupa el mismo tiempo que la figura equivalente, sin sonido.`},
        {t:`Una blanca con puntillo dura 4 pulsos.`, ok:false, why:`Dura 3: 2 más la mitad de 2.`},
        {t:`Dos corcheas suman un pulso.`, ok:true, why:`Cada corchea vale 0,5.`}],
      hints:[`El puntillo suma la mitad.`],
      explain:`Blanca 2, negra 1, corchea 0,5 y el puntillo suma la mitad del valor.` },

    { id:'pra-arte-x1-03', type:'match', q:`Uní cada figura con su duración (negra = 1 pulso).`,
      pairs:[
        {l:`Redonda`, r:`4 pulsos`},
        {l:`Blanca`, r:`2 pulsos`},
        {l:`Corchea`, r:`0,5 pulso`},
        {l:`Semicorchea`, r:`0,25 pulso`}],
      hints:[`Cada figura vale la mitad de la anterior.`],
      explain:`La serie se divide a la mitad: 4, 2, 1, 0,5, 0,25.` },

    { id:'pra-arte-x1-04', type:'classify', q:`Clasificá cada compás por su cantidad de pulsos.`,
      cats:[`2 pulsos`, `3 pulsos`, `4 pulsos`],
      items:[
        {t:`2/4`, c:0, why:`El numerador es 2.`},
        {t:`3/4`, c:1, why:`El numerador es 3.`},
        {t:`4/4`, c:2, why:`El numerador es 4.`},
        {t:`Un vals típico`, c:1, why:`El vals se escribe en 3/4.`},
        {t:`La mayoría del rock y pop`, c:2, why:`Predomina el 4/4.`},
        {t:`Una marcha simple`, c:0, why:`Las marchas suelen ir en 2/4.`}],
      hints:[`Mirá el número de arriba.`],
      explain:`El numerador indica cuántos pulsos tiene el compás.` },

    { id:'pra-arte-x1-05', type:'fill', lang:'plain', q:`Completá la regla sobre el compás.`,
      code:`La suma de las figuras y silencios de cada compás debe dar exactamente el valor que indica el [[0]]. Una blanca con puntillo en 4/4 deja libre [[1]] pulso.`,
      blanks:[ {a:['compás','compas'], hint:'la indicación 4/4, 3/4...'}, {a:['1','un','uno'], hint:'4 menos 3'} ],
      hints:[`Blanca con puntillo = 3 pulsos.`],
      explain:`Todo compás se llena exactamente; 4 - 3 = 1 pulso libre.` },

    { id:'pra-arte-x1-06', type:'steps',
      q:`Un compás de 4/4 tiene una blanca con puntillo y una corchea. El tempo es de 120 BPM.`,
      steps:[
        {q:`¿Cuántos pulsos ocupa la blanca con puntillo?`, a:3, tol:0, unit:'pulsos', explain:`2 + 1 = 3 pulsos.`},
        {q:`¿Cuántos pulsos faltan para completar el compás, contando la corchea ya escrita (0,5)?`, a:0.5, tol:0, unit:'pulsos', hint:`4 - 3 - 0,5.`, explain:`4 - 3 - 0,5 = 0,5: falta otra corchea o un silencio de corchea.`},
        {q:`A 120 BPM, ¿cuántos segundos dura un compás completo de 4/4?`, a:2, tol:0, unit:'s', hint:`Cada pulso dura 0,5 s.`, explain:`4 pulsos x 0,5 s = 2 segundos.`}],
      hints:[`Paso a paso, sumando pulsos.`],
      explain:`La cuenta de pulsos permite verificar cualquier compás y su duración real según el tempo.` }
  ]
},
{
  id: 'pra-arte-x2', title: 'Escucha activa: forma de una canción', level: 2,
  lesson: `
<p>Escuchar con atención es distinto de oír de fondo. La <b>escucha activa</b> consiste en identificar qué pasa, cuándo pasa y qué efecto produce. La herramienta principal es reconocer la <b>forma</b> de la canción: cómo se organizan sus partes.</p>
<h3>Partes habituales</h3>
<table>
<tr><th>Parte</th><th>Función</th><th>Cómo reconocerla</th></tr>
<tr><td><b>Intro</b></td><td>Presenta clima, tempo y tonalidad</td><td>Suele ser instrumental y breve</td></tr>
<tr><td><b>Estrofa</b></td><td>Cuenta la historia; letra distinta en cada vuelta</td><td>Melodía más contenida</td></tr>
<tr><td><b>Estribillo (coro)</b></td><td>Idea central; se repite igual</td><td>Más intenso, el que se queda en la memoria</td></tr>
<tr><td><b>Puente</b></td><td>Cambia el clima antes del final</td><td>Aparece una sola vez, con otra armonía</td></tr>
<tr><td><b>Outro</b></td><td>Cierra</td><td>Se apaga o corta</td></tr>
</table>
<h3>Una guía para escuchar</h3>
<ul>
<li>Primera escucha: solo sentí la canción y anotá qué sensación deja.</li>
<li>Segunda: marcá el pulso con el pie y contá el compás (¿3 o 4?).</li>
<li>Tercera: anotá cada parte con letras (A = estrofa, B = estribillo, C = puente) y escribí un esquema, por ejemplo <code>Intro - A - B - A - B - C - B</code>.</li>
<li>Fijate qué instrumentos aparecen o se van en cada parte y cómo cambia la intensidad.</li>
</ul>
<p>Para calcular cuánto dura una sección: duración = compases x pulsos por compás ÷ BPM x 60 segundos.</p>`,
  exercises: [
    { id:'pra-arte-x2-01', type:'mc', q:`¿Qué parte de una canción repite siempre la misma letra y suele ser la más recordable?`,
      options:[
        {t:`El estribillo.`, ok:true, why:`Contiene la idea central y se repite igual.`},
        {t:`La estrofa.`, ok:false, why:`La estrofa suele cambiar de letra en cada vuelta.`},
        {t:`La intro.`, ok:false, why:`Suele ser instrumental.`},
        {t:`El puente.`, ok:false, why:`Aparece una sola vez.`}],
      hints:[`Es lo que la gente canta en coro.`],
      explain:`El estribillo repite letra y melodía y funciona como núcleo de la canción.` },

    { id:'pra-arte-x2-02', type:'tf', q:`Marcá V o F sobre escucha y forma.`,
      statements:[
        {t:`Oír música de fondo es lo mismo que la escucha activa.`, ok:false, why:`La escucha activa implica atención y análisis.`},
        {t:`El puente suele aparecer una sola vez con un clima diferente.`, ok:true, why:`Rompe la repetición antes del final.`},
        {t:`Un esquema como A - B - A - B - C - B resume la forma de una canción.`, ok:true, why:`Cada letra identifica una parte distinta.`},
        {t:`La letra de la estrofa suele repetirse igual en todas sus vueltas.`, ok:false, why:`Lo que se repite igual es el estribillo; la estrofa cambia de letra.`}],
      hints:[`Distinguí lo que cambia de lo que se repite.`],
      explain:`La forma se reconoce por repeticiones y contrastes.` },

    { id:'pra-arte-x2-03', type:'match', q:`Uní cada parte con su función.`,
      pairs:[
        {l:`Intro`, r:`Presenta clima y tempo`},
        {l:`Estrofa`, r:`Desarrolla la historia`},
        {l:`Estribillo`, r:`Idea central que se repite`},
        {l:`Puente`, r:`Contraste antes del final`},
        {l:`Outro`, r:`Cierre de la canción`}],
      hints:[`Pensá en el orden en que aparecen.`],
      explain:`Cada parte cumple un rol dentro del recorrido de la canción.` },

    { id:'pra-arte-x2-04', type:'order', lang:'plain', q:`Ordená los pasos de una escucha analítica.`,
      lines:[
        `Escuchar completa solo para sentir la canción`,
        `Marcar el pulso y contar el compás`,
        `Identificar y rotular las partes con letras`,
        `Anotar instrumentos y cambios de intensidad`,
        `Escribir el esquema de la forma`],
      distractors:[`Apagar la canción a la mitad`],
      hints:[`De lo general a lo específico.`],
      explain:`Primero la impresión general, después pulso, partes, detalles y por último el esquema.` },

    { id:'pra-arte-x2-05', type:'classify', q:`Clasificá cada característica como propia de la estrofa o del estribillo.`,
      cats:[`Estrofa`, `Estribillo`],
      items:[
        {t:`La letra cambia en cada vuelta`, c:0, why:`Cada estrofa cuenta algo distinto.`},
        {t:`Se repite igual varias veces`, c:1, why:`Es la marca del estribillo.`},
        {t:`Suele ser la parte más intensa`, c:1, why:`Concentra la energía.`},
        {t:`Desarrolla la historia`, c:0, why:`Es la parte narrativa.`},
        {t:`Es la que queda en la memoria`, c:1, why:`La repetición ayuda a recordarla.`},
        {t:`Melodía más contenida`, c:0, why:`Prepara la llegada del estribillo.`}],
      hints:[`¿Cambia o se repite?`],
      explain:`La estrofa narra y cambia; el estribillo resume y se repite.` },

    { id:'pra-arte-x2-06', type:'steps',
      q:`Una estrofa de una canción en 4/4 dura 16 compases y el tempo es de 120 BPM.`,
      steps:[
        {q:`¿Cuántos pulsos tiene la estrofa?`, a:64, tol:0, unit:'pulsos', hint:`16 x 4.`, explain:`16 compases x 4 pulsos = 64.`},
        {q:`¿Cuántos segundos dura la estrofa?`, a:32, tol:0, unit:'s', hint:`Cada pulso dura 0,5 s a 120 BPM.`, explain:`64 x 0,5 = 32 s.`},
        {q:`Si hay 2 estrofas de 16 compases y 2 estribillos de 8 compases cada uno, ¿cuántos segundos duran en total las cuatro partes?`, a:96, tol:0, unit:'s', hint:`Estribillo: 8 compases = 16 s.`, explain:`2 x 32 + 2 x 16 = 96 s.`}],
      hints:[`Convertí compases a pulsos y pulsos a segundos.`],
      explain:`Con compases, pulsos y BPM se estima la duración de cada sección.` }
  ]
}
]);
})();
