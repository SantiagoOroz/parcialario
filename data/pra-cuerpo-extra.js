/* Cuerpo y Movimiento · etapas extra */
UTN.addStages('pra-cuerpo', 999, [
{
  id: 'pra-cuerpo-x1', title: 'Rutina semanal de fuerza y cardio', level: 2,
  lesson: `
<p>Una rutina semanal ordena <b>cuándo</b> entrenás fuerza, <b>cuándo</b> hacés cardio y <b>cuándo</b> descansás. Una semana realista que podés sostener rinde más que una perfecta que abandonás a las dos semanas.</p>
<h3>Ejemplo de semana (nivel principiante)</h3>
<table>
<tr><th>Día</th><th>Actividad</th></tr>
<tr><td>Lunes</td><td>Fuerza: cuerpo completo</td></tr>
<tr><td>Martes</td><td>Cardio suave (caminata, bici) 25-30 min</td></tr>
<tr><td>Miércoles</td><td>Descanso o movilidad</td></tr>
<tr><td>Jueves</td><td>Fuerza: cuerpo completo</td></tr>
<tr><td>Viernes</td><td>Cardio moderado 25-30 min</td></tr>
<tr><td>Sábado</td><td>Fuerza o actividad recreativa</td></tr>
<tr><td>Domingo</td><td>Descanso</td></tr>
</table>
<h3>Cálculos útiles</h3>
<ul>
<li><b>Volumen</b> = series x repeticiones x peso. Ej.: 3 x 10 x 20 kg = 600 kg.</li>
<li><b>Progresión de carga</b>: aumentos chicos (por ejemplo 2,5 a 5%) cuando completás todas las repeticiones con buena técnica.</li>
<li><b>Minutos de cardio semanales</b> = sesiones x duración.</li>
</ul>
<p>Los programas de salud general suelen hablar de acumular actividad aeróbica moderada a lo largo de la semana y sumar trabajo de fuerza varios días. Son referencias generales, no una indicación personal.</p>
<p><i>Si tenés alguna condición de salud, lesión o hace mucho que no entrenás, consultá con un profesional (médico, kinesiólogo o profesor de educación física) antes de armar tu rutina.</i></p>`,
  exercises: [
    { id:'pra-cuerpo-x1-01', type:'mc', q:`¿Qué característica tiene una buena rutina semanal para empezar?`,
      options:[
        {t:`Es sostenible: entrenás de forma regular y con días de descanso.`, ok:true, why:`La constancia con recuperación rinde más que un plan extremo difícil de mantener.`},
        {t:`Incluye todos los grupos al máximo los siete días.`, ok:false, why:`Sin días de descanso se acumula fatiga y sube el riesgo de lesión.`},
        {t:`Se arma solo con cardio, porque la fuerza no es necesaria.`, ok:false, why:`Combinar fuerza y cardio da beneficios complementarios.`},
        {t:`Cambia por completo todas las semanas.`, ok:false, why:`Sin continuidad no se puede aplicar progresión ni medir avances.`}],
      hints:[`Pensá en lo que podés sostener durante meses.`],
      explain:`Una rutina útil es regular, equilibrada y con descanso. La constancia pesa más que la intensidad extrema.` },

    { id:'pra-cuerpo-x1-02', type:'tf', q:`Marcá V o F sobre la planificación semanal.`,
      statements:[
        {t:`Conviene alternar días de fuerza con días de cardio o descanso.`, ok:true, why:`Alternar reparte la carga y favorece la recuperación.`},
        {t:`El domingo de descanso es tiempo perdido.`, ok:false, why:`El descanso es parte del progreso: ahí se consolida la adaptación.`},
        {t:`La progresión se aplica con aumentos pequeños y graduales.`, ok:true, why:`Los saltos grandes elevan fatiga y riesgo de lesión.`},
        {t:`Si tenés una lesión, podés ignorarla y seguir la rutina igual.`, ok:false, why:`Con dolor o lesión hay que consultar a un profesional antes de seguir.`}],
      hints:[`Recordá la relación entre estímulo y recuperación.`],
      explain:`Alternar, descansar y progresar de a poco son las bases. Ante dolor o lesión se consulta a un profesional.` },

    { id:'pra-cuerpo-x1-03', type:'classify', q:`Clasificá cada actividad como fuerza o cardio.`,
      cats:[`Fuerza`, `Cardio`],
      items:[
        {t:`Sentadillas con mancuernas`, c:0, why:`Trabajo contra resistencia.`},
        {t:`Trote suave de 25 minutos`, c:1, why:`Actividad aeróbica sostenida.`},
        {t:`Remo con banda elástica`, c:0, why:`Ejercicio de resistencia para la espalda.`},
        {t:`Bicicleta a ritmo moderado`, c:1, why:`Aeróbico de intensidad moderada.`},
        {t:`Flexiones de brazos`, c:0, why:`Se trabaja contra el peso corporal.`},
        {t:`Caminata rápida`, c:1, why:`Aeróbico accesible.`}],
      hints:[`Fuerza = vencer una resistencia. Cardio = sostener el esfuerzo en el tiempo.`],
      explain:`La fuerza trabaja contra una resistencia; el cardio mantiene un esfuerzo aeróbico sostenido.` },

    { id:'pra-cuerpo-x1-04', type:'fill', lang:'plain', q:`Completá la fórmula del volumen de entrenamiento.`,
      code:`volumen = [[0]] x repeticiones x [[1]]`,
      blanks:[ {a:['series'], hint:'cuántos bloques'}, {a:['peso','carga','kg'], hint:'lo que levantás'} ],
      hints:[`Son tres factores que se multiplican.`],
      explain:`Volumen = series x repeticiones x peso. Sirve para comparar sesiones y medir si estás progresando.` },

    { id:'pra-cuerpo-x1-05', type:'order', lang:'plain', q:`Ordená los pasos para armar tu semana de entrenamiento.`,
      lines:[
        `Definí cuántos días podés entrenar de forma realista`,
        `Distribuí los días de fuerza dejando descanso entre ellos`,
        `Agregá las sesiones de cardio en los días restantes`,
        `Anotá cargas y sensaciones para ajustar la semana siguiente`],
      distractors:[`Entrená todos los días sin descanso para ir más rápido`],
      hints:[`Primero la realidad de tu tiempo, al final la revisión.`],
      explain:`Se parte del tiempo disponible, se reparte fuerza con descanso, se completa con cardio y se registra para ajustar.` },

    { id:'pra-cuerpo-x1-06', type:'steps',
      q:`Planificás tu semana. Sentadilla con 60 kg: 4 series de 8 repeticiones. Cardio: 3 sesiones de 25 minutos por semana.`,
      steps:[
        {q:`Volumen de la sentadilla (kg) = 4 x 8 x 60`, a:1920, tol:0, unit:'kg', explain:`4 x 8 = 32 repeticiones; 32 x 60 = 1920 kg.`},
        {q:`Si subís la carga un 5%, ¿cuántos kg levantás?`, a:63, tol:0, unit:'kg', explain:`60 x 1,05 = 63 kg.`},
        {q:`Volumen con 63 kg (4 x 8 x 63)`, a:2016, tol:0, unit:'kg', explain:`32 x 63 = 2016 kg.`},
        {q:`Minutos de cardio semanales`, a:75, tol:0, unit:'min', explain:`3 x 25 = 75 minutos.`}],
      hints:[`Resolvé de a un paso.`],
      explain:`Calcular volumen y minutos semanales te da números concretos para comparar semanas.` },

    { id:'pra-cuerpo-x1-07', type:'match', q:`Uní cada concepto con su definición.`,
      pairs:[
        {l:`Volumen`, r:`Series x repeticiones x peso`},
        {l:`Progresión`, r:`Aumentar la exigencia de a poco`},
        {l:`Día de descanso`, r:`Permite la recuperación y adaptación`},
        {l:`Registro`, r:`Anotar cargas y sensaciones`}],
      hints:[`Cada término responde a una pregunta distinta.`],
      explain:`Volumen mide cuánto trabajaste, progresión cómo avanzás, descanso cómo te recuperás y registro cómo lo seguís.` }
  ]
},
{
  id: 'pra-cuerpo-x2', title: 'Hidratación, sueño y recuperación', level: 2,
  lesson: `
<p>La recuperación depende de hábitos simples: <b>tomar suficiente líquido</b>, <b>dormir bien</b> y <b>comer adecuadamente</b>. Acá vemos algunos cálculos orientativos. No reemplazan la evaluación de un profesional.</p>
<h3>Hidratación</h3>
<p>Una regla orientativa muy usada es unos <b>30 a 35 ml de líquido por kg de peso</b> por día, más lo que se pierde al transpirar. Ej.: 70 kg x 35 ml = 2450 ml = 2,45 L. Las necesidades reales varían con clima, actividad y salud.</p>
<h3>IMC (índice de masa corporal)</h3>
<p><code>IMC = peso (kg) / altura (m)<sup>2</sup></code>. Es una referencia estadística de población: no distingue entre músculo y grasa ni diagnostica por sí solo.</p>
<table>
<tr><th>IMC</th><th>Categoría habitual (adultos)</th></tr>
<tr><td>&lt; 18,5</td><td>Bajo peso</td></tr>
<tr><td>18,5 a 24,9</td><td>Rango normal</td></tr>
<tr><td>25 a 29,9</td><td>Sobrepeso</td></tr>
<tr><td>30 o más</td><td>Obesidad</td></tr>
</table>
<h3>Sueño</h3>
<p>Para adultos se suele recomendar entre 7 y 9 horas por noche. La regularidad de horarios ayuda tanto como la cantidad. Pantallas y cafeína tarde pueden empeorar el descanso.</p>
<p><i>Si tenés dudas sobre tu peso, tu hidratación o tu sueño (por ejemplo, insomnio persistente), consultá con un médico o nutricionista.</i></p>`,
  exercises: [
    { id:'pra-cuerpo-x2-01', type:'mc', q:`¿Qué limitación tiene el IMC?`,
      options:[
        {t:`No distingue entre masa muscular y grasa.`, ok:true, why:`Una persona muy musculosa puede tener IMC alto sin exceso de grasa.`},
        {t:`Solo sirve para deportistas.`, ok:false, why:`Es un indicador de población general.`},
        {t:`Reemplaza un examen médico.`, ok:false, why:`Es una referencia, no un diagnóstico.`},
        {t:`Se calcula dividiendo la altura por el peso.`, ok:false, why:`Es al revés: peso dividido altura al cuadrado.`}],
      hints:[`Pensá qué mide realmente la fórmula.`],
      explain:`El IMC usa solo peso y altura, por eso no diferencia composición corporal. Es orientativo.` },

    { id:'pra-cuerpo-x2-02', type:'tf', q:`Marcá V o F sobre hidratación y sueño.`,
      statements:[
        {t:`Las necesidades de líquido cambian con el clima y la actividad.`, ok:true, why:`Transpirar más implica reponer más.`},
        {t:`Un adulto debería dormir 3 o 4 horas para recuperarse.`, ok:false, why:`La referencia habitual es de 7 a 9 horas.`},
        {t:`Los horarios regulares de sueño ayudan al descanso.`, ok:true, why:`La regularidad ordena el ritmo del cuerpo.`},
        {t:`Los 35 ml por kg son una cifra exacta para todas las personas.`, ok:false, why:`Es una regla orientativa que varía según el caso.`}],
      hints:[`Las reglas generales son orientativas.`],
      explain:`Las cifras de hidratación y sueño son referencias generales y se ajustan a cada persona.` },

    { id:'pra-cuerpo-x2-03', type:'classify', q:`Clasificá cada hábito según ayude o perjudique el descanso.`,
      cats:[`Ayuda`, `Perjudica`],
      items:[
        {t:`Acostarte y levantarte a horarios similares`, c:0, why:`La regularidad mejora la calidad del sueño.`},
        {t:`Tomar mucho café a la noche`, c:1, why:`La cafeína tarde dificulta dormirse.`},
        {t:`Reducir pantallas antes de dormir`, c:0, why:`Menos estimulación favorece conciliar el sueño.`},
        {t:`Dormir en un cuarto oscuro y ventilado`, c:0, why:`El entorno influye en el descanso.`},
        {t:`Estudiar con el celular en la cama hasta tarde`, c:1, why:`La luz y la actividad mental retrasan el sueño.`}],
      hints:[`Preguntate si ayuda a relajarte o a activarte.`],
      explain:`Horarios regulares y un entorno tranquilo ayudan; estimulantes y pantallas tardías perjudican.` },

    { id:'pra-cuerpo-x2-04', type:'fill', lang:'plain', q:`Completá la fórmula del IMC.`,
      code:`IMC = [[0]] (kg) / [[1]] (m) al cuadrado`,
      blanks:[ {a:['peso'], hint:'en kg'}, {a:['altura','estatura'], hint:'en metros'} ],
      hints:[`Se usa la altura en metros, elevada al cuadrado.`],
      explain:`IMC = peso / altura². Con 70 kg y 1,75 m da 22,86.` },

    { id:'pra-cuerpo-x2-05', type:'order', lang:'plain', q:`Ordená los pasos para calcular el IMC.`,
      lines:[
        `Anotá el peso en kilogramos`,
        `Anotá la altura en metros`,
        `Elevá la altura al cuadrado`,
        `Dividí el peso por ese resultado`],
      distractors:[`Multiplicá el peso por la altura`],
      hints:[`Primero los datos, después las operaciones.`],
      explain:`Datos primero; luego altura al cuadrado y división del peso.` },

    { id:'pra-cuerpo-x2-06', type:'steps',
      q:`Persona de ejemplo: 70 kg, 1,75 m. Duerme de 23:30 a 7:00. Cálculos orientativos.`,
      steps:[
        {q:`Litros de líquido orientativos por día con 35 ml/kg`, a:2.45, tol:0.01, unit:'L', explain:`70 x 35 = 2450 ml = 2,45 L.`},
        {q:`Altura al cuadrado (1,75²)`, a:3.0625, tol:0.001, unit:'m²', explain:`1,75 x 1,75 = 3,0625.`},
        {q:`IMC = 70 / 3,0625 (dos decimales)`, a:22.86, tol:0.01, unit:'', explain:`70 / 3,0625 = 22,857..., que se redondea a 22,86 (rango normal).`},
        {q:`Horas de sueño entre 23:30 y 7:00`, a:7.5, tol:0, unit:'h', explain:`De 23:30 a 24:00 son 0,5 h; de 0:00 a 7:00 son 7 h; total 7,5 h.`}],
      hints:[`Convertí ml a L dividiendo por 1000.`],
      explain:`Los resultados son referencias generales. Ante dudas, consultá con un profesional.` },

    { id:'pra-cuerpo-x2-07', type:'match', q:`Uní cada dato con su valor orientativo.`,
      pairs:[
        {l:`Sueño adulto habitual`, r:`7 a 9 horas`},
        {l:`IMC en rango normal`, r:`18,5 a 24,9`},
        {l:`Líquido orientativo por kg`, r:`30 a 35 ml`},
        {l:`IMC en sobrepeso`, r:`25 a 29,9`}],
      hints:[`Son referencias, no reglas exactas.`],
      explain:`Estos valores son marcos generales que un profesional ajusta a cada persona.` }
  ]
}
]);
