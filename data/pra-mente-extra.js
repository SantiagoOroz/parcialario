/* Hábitos y Productividad · etapas extra */
UTN.addStages('pra-mente', 999, [
{
  id: 'pra-mente-x1', title: 'Pomodoro y bloques de tiempo', level: 2,
  lesson: `
<p>La <b>técnica Pomodoro</b> divide el trabajo en bloques cortos de foco total con pausas. La versión clásica: <b>25 minutos de trabajo + 5 de pausa</b>. Cada 4 pomodoros se hace una pausa larga (15 a 30 minutos).</p>
<table>
<tr><th>Elemento</th><th>Duración clásica</th></tr>
<tr><td>Pomodoro (foco)</td><td>25 min</td></tr>
<tr><td>Pausa corta</td><td>5 min</td></tr>
<tr><td>Ciclo completo (foco + pausa corta)</td><td>30 min</td></tr>
<tr><td>Pausa larga (tras 4 pomodoros)</td><td>15-30 min</td></tr>
</table>
<h3>Bloques de tiempo (time blocking)</h3>
<p>Consiste en reservar en el calendario franjas concretas para cada tarea, en vez de tener solo una lista. Pasos: 1) calcular el tiempo realmente disponible, 2) estimar cuánto lleva cada tarea (y sumarle margen), 3) asignar cada tarea a un bloque, 4) dejar huecos para imprevistos.</p>
<h3>Cálculo de tiempo disponible</h3>
<p><code>tiempo disponible = tiempo total - clases/obligaciones - comidas y traslados</code>. Ej.: de 14:00 a 20:00 son 6 h = 360 min. Si tenés 90 min de clase y 30 de merienda, quedan 240 min.</p>
<ul>
<li>Pomodoro: elegí <b>una</b> tarea por bloque y silenciá notificaciones.</li>
<li>Si te distraés, anotá la distracción y volvé; no cortes el bloque.</li>
<li>Las pausas son parte del método: pararse, tomar agua, estirar.</li>
</ul>`,
  exercises: [
    { id:'pra-mente-x1-01', type:'mc', q:`En la técnica Pomodoro clásica, ¿cómo se estructura un ciclo?`,
      options:[
        {t:`25 minutos de trabajo y 5 de pausa.`, ok:true, why:`Esa es la estructura base.`},
        {t:`5 minutos de trabajo y 25 de pausa.`, ok:false, why:`Está invertido.`},
        {t:`2 horas de trabajo seguidas sin pausa.`, ok:false, why:`El método busca foco corto y pausas regulares.`},
        {t:`60 minutos de trabajo y 10 de pausa.`, ok:false, why:`No es la estructura clásica.`}],
      hints:[`El nombre viene de un temporizador de cocina.`],
      explain:`Pomodoro clásico: 25 min de foco, 5 de pausa; cada 4 pomodoros, pausa larga.` },

    { id:'pra-mente-x1-02', type:'tf', q:`Marcá V o F sobre Pomodoro y bloques de tiempo.`,
      statements:[
        {t:`Durante un pomodoro conviene trabajar en una sola tarea.`, ok:true, why:`Cambiar de tarea rompe la concentración.`},
        {t:`Las pausas se pueden saltear si hay ganas de seguir.`, ok:false, why:`Las pausas sostienen la energía a lo largo del día.`},
        {t:`Al estimar tareas, conviene sumar un margen para imprevistos.`, ok:true, why:`Casi siempre las tareas llevan más de lo estimado.`},
        {t:`Time blocking significa solo hacer una lista de tareas.`, ok:false, why:`Implica asignar horarios concretos en el calendario.`}],
      hints:[`Foco y margen.`],
      explain:`Una tarea por bloque, pausas respetadas y margen en las estimaciones.` },

    { id:'pra-mente-x1-03', type:'classify', q:`Clasificá cada acción según sea parte del foco o de la pausa.`,
      cats:[`Durante el pomodoro`, `Durante la pausa`],
      items:[
        {t:`Resolver ejercicios de la guía`, c:0, why:`Es trabajo de foco.`},
        {t:`Pararte a tomar agua`, c:1, why:`Descanso real.`},
        {t:`Silenciar el celular`, c:0, why:`Protege la concentración.`},
        {t:`Estirar el cuello y la espalda`, c:1, why:`Recarga el cuerpo.`},
        {t:`Anotar una distracción para después`, c:0, why:`Se registra sin cortar el bloque.`}],
      hints:[`¿Es trabajar o descansar?`],
      explain:`El pomodoro es foco puro; la pausa es descanso real, no redes sociales.` },

    { id:'pra-mente-x1-04', type:'fill', lang:'plain', q:`Completá la fórmula del tiempo disponible.`,
      code:`disponible = [[0]] - clases - comidas y [[1]]`,
      blanks:[ {a:['total','tiempo total'], hint:'el punto de partida'}, {a:['traslados','traslado'], hint:'moverte de un lugar a otro'} ],
      hints:[`Se parte del tiempo total y se resta lo que ya está ocupado.`],
      explain:`Al total del día se le restan las obligaciones fijas para saber cuánto queda para estudiar.` },

    { id:'pra-mente-x1-05', type:'order', lang:'plain', q:`Ordená los pasos para planificar una tarde de estudio con bloques.`,
      lines:[
        `Calculá el tiempo realmente disponible`,
        `Listá las tareas y estimá cuánto lleva cada una`,
        `Asigná cada tarea a un bloque del calendario`,
        `Dejá un hueco libre para imprevistos`],
      distractors:[`Empezá a estudiar sin plan y fijate qué pasa`],
      hints:[`Primero cuánto tiempo hay, después qué entra.`],
      explain:`Medir el tiempo, estimar, asignar y dejar margen es el orden lógico.` },

    { id:'pra-mente-x1-06', type:'steps',
      q:`Estudiás de 14:00 a 20:00. Tenés 90 min de clase y 30 min de merienda. Usás pomodoros de 25 min con 5 de pausa (ciclo de 30 min).`,
      steps:[
        {q:`Minutos totales entre 14:00 y 20:00`, a:360, tol:0, unit:'min', explain:`6 h x 60 = 360 min.`},
        {q:`Minutos disponibles tras clase y merienda`, a:240, tol:0, unit:'min', explain:`360 - 90 - 30 = 240 min.`},
        {q:`¿Cuántos ciclos completos de 30 min entran?`, a:8, tol:0, unit:'', explain:`240 / 30 = 8.`},
        {q:`Minutos de foco efectivo en total (8 x 25)`, a:200, tol:0, unit:'min', explain:`8 x 25 = 200 min (3 h 20 min).`}],
      hints:[`Convertí horas a minutos.`],
      explain:`De 360 minutos brutos quedan 200 de foco real. Planificar con este número evita sobreestimar.` },

    { id:'pra-mente-x1-07', type:'match', q:`Uní cada término con su significado.`,
      pairs:[
        {l:`Pomodoro`, r:`Bloque de 25 min de foco`},
        {l:`Pausa larga`, r:`Descanso mayor tras 4 pomodoros`},
        {l:`Time blocking`, r:`Asignar tareas a franjas del calendario`},
        {l:`Margen`, r:`Tiempo extra reservado para imprevistos`}],
      hints:[`Cada uno cumple un rol distinto.`],
      explain:`Los cuatro conceptos se combinan para armar una tarde de estudio realista.` }
  ]
},
{
  id: 'pra-mente-x2', title: 'Estrés de examen y repaso espaciado', level: 3,
  lesson: `
<p>Sentir nervios antes de un examen es normal. Cierta activación ayuda a concentrarse; el problema aparece cuando el estrés es tan alto que bloquea. Hay herramientas generales para manejarlo.</p>
<h3>Respiración</h3>
<p>Una técnica común es alargar la <b>exhalación</b>: inhalar por la nariz 4 segundos y exhalar lento 6 segundos. Un ciclo dura 10 s, o sea 6 ciclos por minuto. Sirve para bajar la activación antes de rendir o cuando te trabás.</p>
<h3>Antes del examen</h3>
<ul>
<li>Dormir bien la noche previa rinde más que una madrugada de estudio.</li>
<li>Repasar con ejercicios (practicar recuperar la información) mejor que releer.</li>
<li>Preparar con anticipación documentos, útiles y traslado.</li>
</ul>
<h3>Repaso espaciado</h3>
<p>Repasar a intervalos crecientes consolida mejor la memoria que estudiar todo junto. Esquema orientativo desde el primer estudio (día 1): repasos a +1, +3, +7 y +14 días.</p>
<table>
<tr><th>Repaso</th><th>Intervalo</th><th>Día (si estudiás el día 1)</th></tr>
<tr><td>R1</td><td>+1 día</td><td>2</td></tr>
<tr><td>R2</td><td>+3 días</td><td>4</td></tr>
<tr><td>R3</td><td>+7 días</td><td>8</td></tr>
<tr><td>R4</td><td>+14 días</td><td>15</td></tr>
</table>
<p><i>Si la ansiedad es intensa o frecuente y afecta tu vida diaria, hablá con un profesional de salud mental o con la oficina de bienestar de tu facultad. Estos consejos son generales.</i></p>`,
  exercises: [
    { id:'pra-mente-x2-01', type:'mc', q:`¿Qué es el repaso espaciado?`,
      options:[
        {t:`Repasar a intervalos de tiempo cada vez más largos.`, ok:true, why:`Los intervalos crecientes consolidan la memoria.`},
        {t:`Estudiar todo en una sola noche.`, ok:false, why:`Eso es estudiar masivamente, no espaciado.`},
        {t:`Repasar solo si te olvidás todo.`, ok:false, why:`El repaso se planifica antes del olvido.`},
        {t:`Leer varias veces seguidas el mismo resumen.`, ok:false, why:`Releer seguido es poco eficaz.`}],
      hints:[`Espaciado = con tiempo entre repasos.`],
      explain:`Repasar con pausas crecientes entre sesiones mejora la retención a largo plazo.` },

    { id:'pra-mente-x2-02', type:'tf', q:`Marcá V o F sobre estrés y ansiedad de examen.`,
      statements:[
        {t:`Sentir cierto nerviosismo antes de un examen es normal.`, ok:true, why:`Es una respuesta común.`},
        {t:`Alargar la exhalación puede ayudar a calmar la activación.`, ok:true, why:`Respirar lento envía señales de calma al cuerpo.`},
        {t:`Dormir mal la noche previa no afecta el rendimiento.`, ok:false, why:`El sueño influye en la atención y la memoria.`},
        {t:`Si la ansiedad es intensa y persistente, conviene consultar a un profesional.`, ok:true, why:`Un profesional puede orientar mejor que un consejo general.`}],
      hints:[`Lo normal vs. lo que merece ayuda.`],
      explain:`Los nervios son normales; las técnicas ayudan, y si es intenso se pide ayuda profesional.` },

    { id:'pra-mente-x2-03', type:'classify', q:`Clasificá cada estrategia según sea útil antes del examen o poco recomendable.`,
      cats:[`Útil`, `Poco recomendable`],
      items:[
        {t:`Resolver ejercicios de práctica sin mirar el apunte`, c:0, why:`Practicar recuperar la información fortalece la memoria.`},
        {t:`Dormir bien la noche anterior`, c:0, why:`Consolida lo estudiado.`},
        {t:`Estudiar toda la noche sin dormir`, c:1, why:`La falta de sueño baja el rendimiento.`},
        {t:`Respirar lento unos minutos antes de empezar`, c:0, why:`Ayuda a bajar la activación.`},
        {t:`Releer 10 veces el mismo resumen`, c:1, why:`Es poco eficaz comparado con practicar.`}],
      hints:[`Pensá en práctica activa y descanso.`],
      explain:`La práctica activa, el sueño y la calma rinden más que releer y trasnochar.` },

    { id:'pra-mente-x2-04', type:'fill', lang:'plain', q:`Completá la técnica de respiración.`,
      code:`Inhalá [[0]] segundos y exhalá [[1]] segundos.`,
      blanks:[ {a:['4','cuatro'], hint:'inhalación'}, {a:['6','seis'], hint:'exhalación más larga'} ],
      hints:[`La exhalación es más larga que la inhalación.`],
      explain:`4 s de inhalación y 6 s de exhalación forman un ciclo de 10 segundos.` },

    { id:'pra-mente-x2-05', type:'order', lang:'plain', q:`Ordená los pasos para armar un calendario de repaso espaciado.`,
      lines:[
        `Anotá la fecha del examen`,
        `Marcá el día del primer estudio de cada tema`,
        `Agregá los repasos a +1, +3, +7 y +14 días`,
        `Verificá que todos caigan antes del examen`],
      distractors:[`Dejá todos los repasos para el día anterior`],
      hints:[`El examen es la referencia final.`],
      explain:`Se parte de la fecha límite y se distribuyen los repasos sin pasar del examen.` },

    { id:'pra-mente-x2-06', type:'steps',
      q:`Estudiás un tema el día 1 y repasás a +1, +3, +7 y +14 días. El examen es el día 20.`,
      steps:[
        {q:`¿En qué día cae el repaso R2 (+3 días)?`, a:4, tol:0, unit:'', explain:`1 + 3 = día 4.`},
        {q:`¿En qué día cae el R4 (+14 días)?`, a:15, tol:0, unit:'', explain:`1 + 14 = día 15.`},
        {q:`¿Cuántos días hay entre el R4 y el examen?`, a:5, tol:0, unit:'días', explain:`20 - 15 = 5 días.`},
        {q:`Un ciclo de respiración dura 10 s. ¿Cuántos ciclos en 3 minutos?`, a:18, tol:0, unit:'ciclos', explain:`180 s / 10 s = 18.`}],
      hints:[`Sumá los intervalos al día 1.`],
      explain:`Con los repasos completos antes del examen queda margen para practicar con simulacros.` },

    { id:'pra-mente-x2-07', type:'match', q:`Uní cada herramienta con su función.`,
      pairs:[
        {l:`Respiración 4-6`, r:`Bajar la activación`},
        {l:`Repaso espaciado`, r:`Consolidar la memoria con el tiempo`},
        {l:`Práctica con ejercicios`, r:`Entrenar recuperar la información`},
        {l:`Dormir bien`, r:`Mejorar atención y memoria`}],
      hints:[`Cada una cubre un frente.`],
      explain:`Combinar calma, repaso, práctica y sueño ofrece una preparación más sólida.` }
  ]
}
]);
