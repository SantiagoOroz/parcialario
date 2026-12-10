/* Hábitos y Productividad */
UTN.addSubject({
  id: 'pra-mente',
  name: 'Hábitos y Productividad',
  short: 'Productividad',
  color: 'pra',
  blurb: 'El ciclo del hábito, gestión del tiempo por bloques, trabajo profundo y concentración.',
  stages: [
{
    id: 'pra-5', title: 'Hábitos, objetivos y sueño', level: 2,
    lesson: `
<p>Un <b>hábito</b> es una conducta que se repite casi sin pensar, porque está ligada a una señal y a un contexto. Cambiar un hábito no depende solo de la fuerza de voluntad: depende del diseño del entorno y de la repetición.</p>
<h3>El circuito del hábito</h3>
<table>
<tr><th>Parte</th><th>Qué es</th><th>Ejemplo</th></tr>
<tr><td><b>Señal</b></td><td>Disparador que inicia la conducta</td><td>Llegar a la mesa de estudio</td></tr>
<tr><td><b>Acción</b></td><td>La conducta en sí</td><td>Sentarse a estudiar 25 minutos</td></tr>
<tr><td><b>Recompensa</b></td><td>Lo que refuerza la repetición</td><td>Marcar el día en un registro</td></tr>
</table>
<p>Para crear un hábito nuevo conviene que la acción sea <b>pequeña</b> y se ubique después de algo que ya hacés todos los días. "Estudiar 25 minutos después del café" tiene una señal clara; "estudiar más" no tiene ninguna.</p>
<h3>Objetivos medibles</h3>
<p>Un objetivo sirve si se puede comprobar. "Mejorar en cocina" es un deseo; "cocinar cuatro veces por semana sin pedir comida" tiene un criterio de cumplimiento. Dividí las metas grandes en pasos semanales y revisalos siempre el mismo día.</p>
<h3>El sueño como base</h3>
<p>El sueño sostiene todo lo demás: afecta la atención, la memoria, el humor y la capacidad de decidir. Los adultos suelen necesitar entre siete y nueve horas por noche. Una rutina regular (la misma hora para acostarse y levantarse, y las pantallas lejos de la cama) ayuda a dormir mejor.</p>
<p><i>Si tenés dificultades para dormir de forma persistente, o te sentís agotado durante semanas, consultá con un médico.</i></p>`,
    exercises: [
      { id:'pra-5-01', type:'mc', q:`Según el circuito del hábito, ¿qué cumple la función de disparador?`,
        options:[
          {t:`La señal.`, ok:true, why:`La señal es lo que inicia la conducta, por ejemplo llegar a la mesa de estudio.`},
          {t:`La recompensa.`, ok:false, why:`La recompensa viene después de la acción y refuerza la repetición.`},
          {t:`La acción repetida.`, ok:false, why:`La acción es la conducta en sí, no lo que la dispara.`},
          {t:`El objetivo final.`, ok:false, why:`El objetivo describe adónde se quiere llegar, no qué inicia el hábito cada día.`}],
        hints:[`Pensá en qué ocurre justo antes de la conducta.`, `El disparador es algo que se percibe, como un lugar o un horario.`],
        explain:`El circuito del hábito tiene tres partes: señal, acción y recompensa. La señal es el disparador que empieza todo; la acción es lo que se hace, y la recompensa es lo que hace que se repita.` },

      { id:'pra-5-02', type:'tf', q:`Marcá V o F sobre hábitos, objetivos y sueño.`,
        statements:[
          {t:`Un hábito se sostiene mejor si la acción es pequeña y tiene una señal clara.`, ok:true, why:`Las acciones chicas son fáciles de repetir, y una señal clara evita depender de la motivación del momento.`},
          {t:`Un objetivo medible tiene un criterio que permite saber si se cumplió.`, ok:true, why:`Sin criterio, no hay forma de saber si se logró algo.`},
          {t:`Dormir mal no afecta la atención ni la memoria.`, ok:false, why:`La falta de sueño afecta justamente la atención y la memoria.`},
          {t:`Para crear un hábito alcanza con decidirlo una vez, sin repetirlo.`, ok:false, why:`Un hábito se forma por la repetición; decidirlo una vez no basta.`}],
        hints:[`Pensá qué hace falta para que algo se vuelva automático.`, `El sueño y la atención están muy ligados.`],
        explain:`Los hábitos se forman con acciones pequeñas, señales claras y repetición. Un objetivo medible tiene criterio de cumplimiento. La falta de sueño empeora la atención y la memoria, por eso el descanso es parte del plan.` },

      { id:'pra-5-03', type:'match', q:`Uní cada concepto con el ejemplo que le corresponde.`,
        pairs:[
          {l:`Objetivo medible`, r:`Leer 20 páginas, tres veces por semana`},
          {l:`Hábito`, r:`Preparar la mochila la noche anterior`},
          {l:`Recompensa`, r:`Marcar el día en el registro`},
          {l:`Revisión semanal`, r:`Mirar qué salió bien y qué ajustar el domingo`}],
        hints:[`Un objetivo tiene número y frecuencia.`, `La recompensa es lo que viene después de la acción.`],
        explain:`Un objetivo medible tiene cantidad y frecuencia; un hábito es la conducta repetida; la recompensa refuerza la repetición; y la revisión semanal permite ajustar el plan con datos reales.` },

      { id:'pra-5-04', type:'classify', q:`Clasificá cada elemento según sea señal, acción o recompensa dentro de un hábito.`,
        cats:[`Señal`, `Acción`, `Recompensa`],
        items:[
          {t:`Ver la pava encendida después de cenar`, c:0, why:`Es un disparador que ya existe en el entorno.`},
          {t:`Preparar el mate y sentarse a estudiar`, c:1, why:`Es la conducta que se quiere repetir.`},
          {t:`Anotar el día en el registro`, c:2, why:`Es lo que refuerza el hábito cuando se completa.`},
          {t:`Dejar el teléfono en otra habitación`, c:1, why:`Es una acción concreta, aunque sirva para crear el entorno.`},
          {t:`Terminar el día con la sensación de haberlo cumplido`, c:2, why:`Esa satisfacción refuerza la repetición.`},
          {t:`Dejar las zapatillas junto a la cama`, c:0, why:`Es un disparador visual que avisa qué hacer.`}],
        hints:[`Preguntate si el elemento inicia, ejecuta o refuerza la conducta.`, `Un disparador suele ser algo visible en el entorno.`],
        explain:`La señal inicia la conducta, la acción es la conducta misma, y la recompensa la refuerza. Diseñar señales claras y recompensas simples es lo que hace que un hábito se sostenga.` },

      { id:'pra-5-05', type:'order', lang:'plain', q:`Ordená los pasos para armar un objetivo en pasos semanales.`,
        lines:[
          `Definí el resultado final con un criterio medible`,
          `Dividilo en pasos chicos que puedas hacer en una semana`,
          `Asigná un día fijo de la semana para revisar el avance`,
          `Ajustá el paso siguiente según lo que pasó`],
        distractors:[`Esperá a sentirte motivado para empezar`],
        hints:[`Primero hay que saber qué se quiere medir.`, `La revisión sirve para ajustar, no para juzgarse.`],
        explain:`Primero se define el objetivo con un criterio medible, después se divide en pasos semanales, se fija un día para revisar y finalmente se ajusta el siguiente paso según los resultados. Esperar a sentirse motivado es justamente lo que el sistema intenta evitar.` },

      { id:'pra-5-06', type:'mc', q:`Un amigo dice que va a dormir menos horas para terminar un proyecto. ¿Cuál es la respuesta más fundamentada?`,
        options:[
          {t:`Es buena idea: el tiempo extra compensa cualquier pérdida de descanso.`, ok:false, why:`La falta de sueño afecta la atención y la memoria, por lo que las horas extra rinden menos.`},
          {t:`Dormir pocas horas casi no afecta el rendimiento.`, ok:false, why:`Dormir poco reduce la atención, la memoria y la capacidad de decidir.`},
          {t:`El sueño afecta la atención y la memoria, así que conviene planificar el trabajo dentro de horarios de descanso adecuados.`, ok:true, why:`Planificar el proyecto con descanso suficiente protege el rendimiento a largo plazo.`},
          {t:`Solo importa la cantidad de horas los fines de semana.`, ok:false, why:`El descanso se acumula día a día; un fin de semana no compensa una semana con sueño insuficiente.`}],
        hints:[`Pensá en cómo afecta el sueño a la atención y a la memoria.`, `La pregunta es qué rinde mejor a largo plazo.`],
        explain:`La falta de sueño empeora la atención, la memoria y la toma de decisiones. Por eso conviene planificar el proyecto dentro de horarios que permitan descansar. Un fin de semana no compensa una semana con poco sueño.` }
    ]
  },
  {
    id: 'pra-mente-2',
    title: 'El ciclo del hábito: señal, rutina y recompensa',
    level: 1,
    lesson: `
<p>Los hábitos automatizan decisiones para que el cerebro ahorre energía. Siguen un bucle neurológico de 3 pasos (Charles Duhigg / James Clear):</p>
<table>
<tr><th>Paso del bucle</th><th>Función</th><th>Cómo crear un hábito bueno</th><th>Cómo cortar un hábito malo</th></tr>
<tr><td><b>1. Señal (disparador)</b></td><td>Avisa al cerebro que inicie la conducta.</td><td>Hacerla obvia y visible (dejar el libro sobre la mesa).</td><td>Hacerla invisible (alejar el celular de la mesa de estudio).</td></tr>
<tr><td><b>2. Rutina (acción)</b></td><td>La conducta en sí misma.</td><td>Hacerla fácil y pequeña (empezar con 5 minutos de estudio).</td><td>Hacerla difícil (poner contraseñas complejas o bloqueadores).</td></tr>
<tr><td><b>3. Recompensa</b></td><td>Sensación de satisfacción que fija el hábito.</td><td>Hacerla inmediata y satisfactoria (tildar la tarea, descanso).</td><td>Hacerla insatisfactoria o con costo inmediato.</td></tr>
</table>`,
    exercises: [
      { id: 'pra-mente-2-01', type: 'mc', q: 'Si querés dejar de revisar las redes sociales al estudiar, ¿cuál es la intervención más efectiva según la psicología del hábito?',
        options: [
          { t: 'Hacer invisible la señal: apagar las notificaciones y dejar el celular en otra habitación.', ok: true, why: 'Eliminar el disparador evita gastar fuerza de voluntad resistiendo la tentación constante.' },
          { t: 'Tener el teléfono en la mano prometiendo no mirarlo.', ok: false, why: 'La fuerza de voluntad se agota rápidamente.' },
          { t: 'Estudiar con el televisor encendido para distraerse del teléfono.', ok: false, why: 'Suma más distracciones.' },
          { t: 'Revisar las redes cada 2 minutos como premio.', ok: false, why: 'Fragmenta la atención por completo.' }
        ],
        hints: ['Modificar el entorno para que la tentación no esté a la vista.'],
        explain: 'El diseño del entorno vence a la fuerza de voluntad. Si el disparador no está visible, la rutina no se dispara.'
      }
    ]
  }
  ],
  exam: {
    title: 'Autoevaluación de Hábitos y Productividad',
    minutes: 25,
    pick: 8,
    types: ['mc', 'tf', 'classify'],
    note: 'Ciclo del hábito, sueño y técnicas de concentración.'
  }
});
UTN.addGuide('pra-mente', [
{
    id: 'pra-g-5',
    title: 'Hábitos, objetivos y sueño',
    html: `
<p>Los hábitos son la forma en que se materializan las decisiones. No se sostienen solo por voluntad: dependen de una señal clara, una acción pequeña y una revisión periódica.</p>
<h3>El circuito del hábito</h3>
<table><thead><tr><th>Parte</th><th>Qué es</th><th>Ejemplo</th></tr></thead><tbody>
<tr><td><b>Señal</b></td><td>Disparador que inicia la conducta</td><td>Ver la pava encendida después de cenar</td></tr>
<tr><td><b>Acción</b></td><td>La conducta que se quiere repetir</td><td>Sentarse a estudiar 25 minutos</td></tr>
<tr><td><b>Recompensa</b></td><td>Lo que refuerza la repetición</td><td>Marcar el día en el registro</td></tr>
</tbody></table>
<p>Para que un hábito nuevo arranque, conviene que la acción sea pequeña y que esté atada a algo que ya hacés. Un hábito con señal clara depende menos de la motivación del momento.</p>
<h3>Objetivos medibles</h3>
<p>Un objetivo sirve cuando tiene un criterio de cumplimiento: cantidad y frecuencia. Para metas grandes, conviene dividirlas en pasos semanales y revisarlas siempre el mismo día, ajustando el paso siguiente según lo que pasó.</p>
<div class="tip">Preguntá a cada objetivo: ¿cómo voy a saber que lo cumplí? Si no hay respuesta, reformulalo.</div>
<h3>Sueño</h3>
<p>El sueño afecta la atención, la memoria, el humor y la capacidad de decidir. Los adultos suelen necesitar entre siete y nueve horas por noche. Una rutina regular ayuda: misma hora para acostarse y levantarse, y pantallas lejos de la cama.</p>
<div class="warn">Si el problema para dormir es persistente, o el cansancio dura semanas, consultá con un médico.</div>
`
  }
]);
