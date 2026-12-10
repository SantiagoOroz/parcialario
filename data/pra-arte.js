/* Música y Expresión */
UTN.addSubject({
  id: 'pra-arte',
  name: 'Música y Expresión',
  short: 'Música',
  color: 'pra',
  blurb: 'Ritmo, pulso, compás, escalas, armonía, acordes mayores y menores, y lectura básica.',
  stages: [
{
    id: 'pra-4', title: 'Música: ritmo, escalas y acordes', level: 2,
    lesson: `
<p>La música se apoya en tres cosas: el <b>ritmo</b> (cuándo suena cada nota), la <b>melodía</b> (la sucesión de notas que forma una línea) y la <b>armonía</b> (las notas que suenan juntas, es decir, los acordes).</p>
<h3>El compás</h3>
<p>El <b>compás</b> agrupa los pulsos en bloques que se repiten. El más común es el <b>4/4</b>: cuatro pulsos por compás. El número de arriba indica cuántos pulsos hay y el de abajo qué figura vale un pulso. Contá en voz alta "1, 2, 3, 4" y marcá el primer tiempo con un poco más de fuerza: ese acento organiza todo.</p>
<h3>La escala mayor</h3>
<p>Una escala mayor tiene siete notas distintas con un patrón fijo de distancias: <b>tono, tono, semitono, tono, tono, tono, semitono</b>. Desde Do, la escala es Do, Re, Mi, Fa, Sol, La, Si, Do, sin sostenidos ni bemoles.</p>
<h3>Acordes básicos</h3>
<table>
<tr><th>Acorde</th><th>Se forma con</th><th>Carácter general</th></tr>
<tr><td>Mayor</td><td>Fundamental, tercera mayor y quinta justa</td><td>Suena más brillante o estable</td></tr>
<tr><td>Menor</td><td>Fundamental, tercera menor y quinta justa</td><td>Suena más oscuro o melancólico</td></tr>
<tr><td>Séptima de dominante</td><td>Acorde mayor más séptima menor</td><td>Genera tensión que pide resolver</td></tr>
</table>
<p>En guitarra, los acordes abiertos más usados (Do, Sol, Re, Mi y La) se aprenden con posiciones fijas de los dedos. La práctica útil es cambiar entre dos acordes con metrónomo, aunque sea lento, antes de intentar canciones completas.</p>
<p>Tocar siguiendo el pulso sin apurarse en las partes fáciles es la base del ritmo. Cuanto más clara es la pulsación, más se nota la diferencia entre tocar bien y solo tocar notas.</p>`,
    exercises: [
      { id:'pra-4-01', type:'mc', q:`En un compás 4/4, ¿qué indica el número de arriba?`,
        options:[
          {t:`Cuántos pulsos tiene cada compás.`, ok:true, why:`El numerador indica la cantidad de pulsos por compás: en 4/4, cuatro.`},
          {t:`El tempo, en pulsos por minuto.`, ok:false, why:`El tempo es una indicación aparte, por ejemplo "negra = 90".`},
          {t:`La cantidad de notas de la melodía.`, ok:false, why:`La melodía puede tener muchas más notas que pulsos; el número del compás no la cuenta.`},
          {t:`La tonalidad de la pieza.`, ok:false, why:`La tonalidad se indica con las alteraciones al comienzo del pentagrama.`}],
        hints:[`Pensá en qué se cuenta cuando decís "uno, dos, tres, cuatro".`, `El número de abajo indica qué figura vale un pulso.`],
        explain:`En el compás 4/4 el número de arriba indica cuatro pulsos por compás, y el de abajo que la negra vale un pulso. El tempo, en cambio, se indica aparte con una cantidad de pulsos por minuto.` },

      { id:'pra-4-02', type:'tf', q:`Marcá V o F sobre ritmo, escalas y acordes.`,
        statements:[
          {t:`En un compás 4/4 el primer tiempo suele marcarse con un poco más de fuerza para organizar el pulso.`, ok:true, why:`El acento en el primer tiempo ayuda a sentir el compás y a no perderse.`},
          {t:`La escala mayor tiene siete notas distintas antes de repetir la octava.`, ok:true, why:`Son siete notas diferentes; la octava es la misma nota que la primera, una altura más arriba.`},
          {t:`El patrón de distancias de la escala mayor es semitono, semitono, tono, tono.`, ok:false, why:`El patrón correcto es tono, tono, semitono, tono, tono, tono, semitono.`},
          {t:`Un acorde mayor y uno menor se diferencian principalmente por la tercera.`, ok:true, why:`Cambiar la tercera mayor por una tercera menor cambia el carácter del acorde.`}],
        hints:[`Contá los pulsos y los acentos antes de responder.`, `Acordate del patrón de la escala mayor: son siete notas con dos semitonos.`],
        explain:`El acento del primer tiempo organiza el compás. La escala mayor tiene siete notas, y su patrón es T-T-S-T-T-T-S. Mayor y menor se diferencian en la tercera, que determina si el acorde suena más brillante o más oscuro.` },

      { id:'pra-4-03', type:'match', q:`Uní cada concepto musical con su definición.`,
        pairs:[
          {l:`Ritmo`, r:`Momento en que suenan las notas y cuánto duran`},
          {l:`Melodía`, r:`Sucesión de notas que se percibe como una línea cantable`},
          {l:`Armonía`, r:`Notas que suenan juntas formando acordes`},
          {l:`Metrónomo`, r:`Herramienta que marca un pulso constante`},
          {l:`Compás`, r:`Agrupación de pulsos que se repite a lo largo de la pieza`}],
        hints:[`Melodía es lo que cantás; armonía es lo que suena debajo.`, `El metrónomo no marca acentos de compás: marca el pulso.`],
        explain:`El ritmo es el tiempo de las notas; la melodía es la línea; la armonía es el conjunto de notas simultáneas. El metrónomo marca un pulso constante para practicar, y el compás es la agrupación repetida de pulsos.` },

      { id:'pra-4-04', type:'classify', q:`Clasificá cada elemento musical según pertenezca al ritmo, a la melodía o a la armonía.`,
        cats:[`Ritmo`, `Melodía`, `Armonía`],
        items:[
          {t:`Duración de cada nota en el tiempo`, c:0, why:`Cuánto dura cada nota y cuándo empieza es ritmo.`},
          {t:`Notas que suenan juntas formando un acorde`, c:2, why:`Las notas simultáneas forman la armonía.`},
          {t:`Sucesión de notas que forma una línea cantable`, c:1, why:`Notas en orden, una detrás de otra, forman la melodía.`},
          {t:`Pulso constante marcado por el metrónomo`, c:0, why:`El pulso pertenece al ritmo.`},
          {t:`Acorde de Sol mayor`, c:2, why:`Es un acorde: armonía.`},
          {t:`Salto de una nota a otra en una canción`, c:1, why:`El intervalo entre notas sucesivas es parte de la melodía.`}],
        hints:[`Preguntate si el elemento es tiempo, sucesión o simultaneidad.`, `Un acorde son notas que suenan juntas.`],
        explain:`El ritmo organiza el tiempo; la melodía es la sucesión de notas; la armonía es lo que suena al mismo tiempo. Distinguirlos ayuda a entender qué escuchar y qué practicar.` },

      { id:'pra-4-05', type:'order', lang:'plain', q:`Ordená los pasos para practicar un cambio de acorde.`,
        lines:[
          `Colocá los dedos del primer acorde y tocalo lento`,
          `Soltá los dedos y buscá la posición del segundo acorde`,
          `Repetí el cambio con el metrónomo a velocidad baja`,
          `Subí la velocidad solo cuando el cambio sale limpio`],
        distractors:[`Tocá la canción completa sin mirar los acordes`],
        hints:[`Primero la posición, después el movimiento, después la velocidad.`, `Si el cambio no sale limpio, no hay que acelerar.`],
        explain:`El orden lógico es: fijar la posición del primer acorde, buscar el segundo, repetir el cambio con metrónomo a velocidad baja y subir la velocidad solo cuando sale limpio. Tocar la canción completa sin dominar los cambios frena el progreso.` },

      { id:'pra-4-06', type:'mc', q:`¿Cuál es el patrón de distancias de una escala mayor?`,
        options:[
          {t:`Tono, tono, semitono, tono, tono, tono, semitono.`, ok:true, why:`Es el patrón que define a la escala mayor, y produce sus siete notas distintas.`},
          {t:`Semitono, semitono, tono, tono, semitono, tono, tono.`, ok:false, why:`Ese patrón empieza con dos semitonos seguidos y corresponde a otro modo, no a la escala mayor.`},
          {t:`Tono, tono, tono, tono, tono, tono, tono.`, ok:false, why:`Solo tonos no producen una escala mayor: la escala necesita semitonos para cerrar la octava.`},
          {t:`Semitono, tono, semitono, tono, semitono, tono, tono.`, ok:false, why:`Empieza con semitono; la escala mayor empieza con tono, tono.`}],
        hints:[`Pensá en el sonido de Do Re Mi: los primeros dos pasos son tonos.`, `La escala mayor tiene dos semitonos, separados por tres tonos, y el patrón se cierra con uno más.`],
        explain:`El patrón fijo de la escala mayor es tono, tono, semitono, tono, tono, tono, semitono. Desde Do se reproduce sin sostenidos ni bemoles, y es la base para armar acordes y melodías.` }
    ]
  },
  {
    id: 'pra-arte-2',
    title: 'Armonía y acordes: mayores, menores y funciones',
    level: 2,
    lesson: `
<p>Un <b>acorde</b> es un conjunto de notas que suenan simultáneamente. La tríada básica se forma superponiendo terceras sobre una nota raíz.</p>
<table>
<tr><th>Tipo de tríada</th><th>Estructura de intervalos</th><th>Sensación auditiva típica</th><th>Ejemplo (con Do)</th></tr>
<tr><td><b>Mayor</b></td><td>Tónica + 3.ª mayor (2 tonos) + 5.ª justa (3,5 tonos)</td><td>Brillante, estable, afirmativo</td><td>Do - Mi - Sol (C)</td></tr>
<tr><td><b>Menor</b></td><td>Tónica + 3.ª menor (1,5 tonos) + 5.ª justa (3,5 tonos)</td><td>Nostálgico, íntimo, melancólico</td><td>Do - Mi♭ - Sol (Cm)</td></tr>
</table>
<p><b>Funciones armónicas tonales:</b> Tónica (reposo, I grado), Subdominante (movimiento suave, IV grado) y Dominante (tensión que pide resolver en la tónica, V grado).</p>`,
    exercises: [
      { id: 'pra-arte-2-01', type: 'mc', q: '¿Cuál es la diferencia interválica entre un acorde Mayor y uno Menor con la misma tónica?',
        options: [
          { t: 'La tercera: el acorde mayor tiene una 3.ª mayor (2 tonos) y el menor una 3.ª menor (1,5 tonos).', ok: true, why: 'La tercera define la modalidad del acorde (mayor o menor).' },
          { t: 'El volumen con el que se tocan las cuerdas.', ok: false, why: 'El volumen es dinámica, no armonía.' },
          { t: 'El acorde menor tiene 10 notas y el mayor solo 1.', ok: false, why: 'Ambos son tríadas de 3 notas.' },
          { t: 'La quinta: el mayor tiene quinta y el menor no.', ok: false, why: 'Ambos comparten la 5.ª justa a 3,5 tonos.' }
        ],
        hints: ['La nota del medio (la tercera) es la que cambia entre Do mayor y Do menor.'],
        explain: 'Do mayor es Do-Mi-Sol (Mi natural = 3.ª mayor). Do menor es Do-Mi♭-Sol (Mi bemol = 3.ª menor).'
      }
    ]
  }
  ],
  exam: {
    title: 'Autoevaluación de Música y Expresión',
    minutes: 25,
    pick: 8,
    types: ['mc', 'tf', 'classify', 'match'],
    note: 'Ritmo, escalas, acordes y teoría musical.'
  }
});
UTN.addGuide('pra-arte', [
{
    id: 'pra-g-4',
    title: 'Música: ritmo, escalas y acordes',
    html: `
<p>La música combina ritmo, melodía y armonía. Entender esas tres piezas permite tocar con más criterio: saber cuándo entra cada nota, qué línea seguir y qué acordes suenan debajo.</p>
<h3>Ritmo y compás</h3>
<p>El <b>compás</b> agrupa los pulsos en bloques repetidos. En 4/4 hay cuatro pulsos por compás, y el primer tiempo suele marcarse con más fuerza. Practicar con metrónomo, aunque sea lento, desarrolla la precisión que hace que la música suene estable.</p>
<h3>Escala mayor</h3>
<p>La escala mayor tiene siete notas distintas con el patrón <b>tono, tono, semitono, tono, tono, tono, semitono</b>. Desde Do se reproduce sin alteraciones. Conocer ese patrón permite armar escalas desde cualquier nota.</p>
<h3>Acordes</h3>
<table><thead><tr><th>Acorde</th><th>Construcción</th><th>Carácter</th></tr></thead><tbody>
<tr><td>Mayor</td><td>Fundamental, tercera mayor, quinta justa</td><td>Brillante o estable</td></tr>
<tr><td>Menor</td><td>Fundamental, tercera menor, quinta justa</td><td>Oscuro o melancólico</td></tr>
<tr><td>Séptima de dominante</td><td>Mayor con séptima menor</td><td>Tensión que pide resolver</td></tr>
</tbody></table>
<div class="tip">Antes de aprender canciones, practicá cambiar entre dos acordes lentamente. El cambio limpio vale más que tocar muchos acordes con errores.</div>
<h3>Guitarra</h3>
<p>Los acordes abiertos (Do, Sol, Re, Mi y La) se aprenden con posiciones fijas. Acelerar solo cuando el cambio sale limpio evita malos hábitos. Si algo duele al presionar las cuerdas, conviene descansar y consultar con un profesional si persiste.</p>
`
  }
]);
