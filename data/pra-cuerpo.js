/* Cuerpo y Movimiento */
UTN.addSubject({
  id: 'pra-cuerpo',
  name: 'Cuerpo y Movimiento',
  short: 'Cuerpo',
  color: 'pra',
  blurb: 'Entrenamiento de fuerza, progresión de cargas, descanso, movilidad y nutrición deportiva básica.',
  stages: [
{
    id: 'pra-3', title: 'Entrenamiento: progresión y descanso', level: 2,
    lesson: `
<p>El cuerpo se adapta al estímulo que recibe, pero la adaptación ocurre <b>después</b> del entrenamiento, durante la recuperación. Por eso el progreso depende de dos cosas: <b>aumentar la exigencia de a poco</b> y <b>dejar que el cuerpo se recupere</b>.</p>
<h3>Sobrecarga progresiva</h3>
<p>Para mejorar hay que hacer un poco más que la vez anterior: más peso, más repeticiones, más series o mejor técnica con el mismo peso. El aumento debe ser pequeño y sostenido. Subir todas las variables a la vez aumenta la fatiga y el riesgo de lesión.</p>
<table>
<tr><th>Variable</th><th>Qué se puede aumentar</th></tr>
<tr><td>Carga</td><td>Peso levantado o resistencia del ejercicio</td></tr>
<tr><td>Repeticiones</td><td>Cantidad de repeticiones por serie, manteniendo la técnica</td></tr>
<tr><td>Series</td><td>Cantidad de series semanales de un grupo muscular</td></tr>
<tr><td>Calidad</td><td>Control del movimiento, rango de trabajo y pausas</td></tr>
</table>
<h3>Descanso y recuperación</h3>
<p>El descanso no es perder tiempo. Incluye los días sin entrenar, el sueño y la alimentación. Como guía general, muchos programas dejan al menos un día entre sesiones que cargan el mismo grupo muscular. El sueño de calidad es uno de los factores más importantes para recuperarse: la fatiga acumulada se nota en menor rendimiento, peor humor y más molestias.</p>
<p>Una señal útil es llevar un registro simple (peso, repeticiones y cómo te sentiste). Si el rendimiento baja varias sesiones seguidas sin una causa clara, puede ser momento de descansar más, no de exigir más.</p>
<p><i>Si sentís dolor articular, punzante o que no cede con el descanso, dejá de entrenar esa zona y consultá con un profesional de la salud o un kinesiólogo antes de seguir.</i></p>`,
    exercises: [
      { id:'pra-3-01', type:'mc', q:`¿Cuándo se produce la adaptación del músculo al entrenamiento?`,
        options:[
          {t:`Durante la serie, mientras se levanta el peso.`, ok:false, why:`Durante la serie se produce el estímulo, pero la adaptación llega después.`},
          {t:`Durante el descanso posterior, cuando el cuerpo se recupera.`, ok:true, why:`La adaptación se construye en la recuperación, por eso el descanso es parte del entrenamiento.`},
          {t:`Solo si se toma un suplemento específico.`, ok:false, why:`Ningún suplemento reemplaza el estímulo ni la recuperación.`},
          {t:`Nunca: el progreso depende solo de la genética.`, ok:false, why:`La genética influye, pero el entrenamiento y la recuperación modifican el rendimiento.`}],
        hints:[`Diferenciá el estímulo de la adaptación.`, `Pensá en lo que pasa entre dos sesiones, no dentro de una sola.`],
        explain:`El entrenamiento genera un estímulo; la adaptación (más fuerza, más resistencia) se consolida durante la recuperación. Por eso descansar bien es parte del plan y no un paréntesis.` },

      { id:'pra-3-02', type:'tf', q:`Marcá V o F sobre progresión y descanso.`,
        statements:[
          {t:`La sobrecarga progresiva implica aumentar gradualmente la exigencia.`, ok:true, why:`Esa es la definición: pequeños aumentos sostenidos en carga, repeticiones, series o calidad.`},
          {t:`Subir todas las variables a la vez es la forma más rápida y segura de progresar.`, ok:false, why:`Subir todo junto multiplica la fatiga y el riesgo de lesión. Conviene avanzar de a una variable por vez.`},
          {t:`Dejar al menos un día entre sesiones que cargan el mismo grupo muscular ayuda a la recuperación.`, ok:true, why:`Da tiempo a que el tejido se recupere y se adapte antes del siguiente estímulo.`},
          {t:`Si el rendimiento cae varias sesiones sin una causa clara, conviene revisar el registro y evaluar si hace falta descansar más.`, ok:true, why:`Una caída sostenida suele ser señal de fatiga acumulada. Registrar permite detectarla a tiempo.`}],
        hints:[`Pensá en la diferencia entre aumentar de a poco y cambiar todo de golpe.`, `La recuperación no es opcional: es parte del plan.`],
        explain:`La progresión funciona con aumentos pequeños y sostenidos. El descanso entre sesiones del mismo grupo muscular es necesario, y una caída de rendimiento sostenida suele indicar fatiga que se debe revisar con el registro.` },

      { id:'pra-3-03', type:'match', q:`Uní cada variable del entrenamiento con un ejemplo de cómo aumentarla.`,
        pairs:[
          {l:`Carga`, r:`Pasar de 10 a 12 kg en un mismo ejercicio`},
          {l:`Repeticiones`, r:`Pasar de 8 a 10 repeticiones manteniendo la técnica`},
          {l:`Series`, r:`Sumar una serie más a un grupo muscular en la semana`},
          {l:`Calidad`, r:`Controlar la bajada del peso durante dos segundos`}],
        hints:[`Cada variable cambia algo distinto: cuánto peso, cuántas veces, cuántas veces por semana o cómo se hace.`, `La calidad no suma peso: suma control.`],
        explain:`Carga es el peso o la resistencia; repeticiones, cuántas veces se repite el movimiento; series, cuántos bloques se hacen; y calidad, cómo se ejecuta el movimiento. Aumentar una variable por vez permite medir qué está funcionando.` },

      { id:'pra-3-04', type:'classify', q:`Clasificá cada elemento según si pertenece al estímulo del entrenamiento o a la recuperación.`,
        cats:[`Estímulo`, `Recuperación`],
        items:[
          {t:`Serie de sentadillas con una carga exigente`, c:0, why:`Es la exigencia que produce el estímulo.`},
          {t:`Dormir las horas necesarias`, c:1, why:`El sueño es uno de los pilares de la recuperación.`},
          {t:`Día de descanso entre sesiones de piernas`, c:1, why:`Ese día deja que el tejido se recupere antes del siguiente estímulo.`},
          {t:`Aumentar un poco el peso de la press de banca`, c:0, why:`Es una progresión de carga, es decir, estímulo.`},
          {t:`Comer suficiente energía y proteína`, c:1, why:`La alimentación sostiene la reparación y la adaptación.`},
          {t:`Sumar una serie más a la semana de un grupo muscular`, c:0, why:`Es un aumento de volumen, o sea, más estímulo.`}],
        hints:[`Preguntate si el elemento exige al cuerpo o le permite reponerse.`, `Un aumento de exigencia es estímulo; todo lo que repara es recuperación.`],
        explain:`El estímulo es lo que exige al músculo: carga, series, volumen. La recuperación es lo que permite que se adapte: sueño, descanso y alimentación. Un plan equilibrado necesita ambos.` },

      { id:'pra-3-05', type:'order', lang:'plain', q:`Ordená los pasos para subir la carga de forma progresiva.`,
        lines:[
          `Registrá la sesión anterior: peso, repeticiones y cómo te sentiste`,
          `Mantené el peso actual hasta completar las repeticiones con buena técnica`,
          `Subí un aumento pequeño en la siguiente sesión`,
          `Observá la respuesta y ajustá si aparece fatiga excesiva`],
        distractors:[`Subí el peso al máximo la primera semana`],
        hints:[`Antes de subir, tiene que haber una base que dominás.`, `El aumento es pequeño y después se evalúa.`],
        explain:`Primero se registra, después se consolida el peso actual con buena técnica, luego se sube un poco y finalmente se evalúa la respuesta. Subir al máximo de golpe es lo contrario de la progresión: aumenta el riesgo sin dar tiempo a adaptarse.` },

      { id:'pra-3-06', type:'mc', q:`Venís con cansancio acumulado y el rendimiento bajó durante dos semanas. ¿Qué es lo más razonable?`,
        options:[
          {t:`Aumentar la carga para compensar la caída.`, ok:false, why:`Subir la exigencia con fatiga acumulada suele empeorar la situación y aumenta el riesgo de lesión.`},
          {t:`Priorizar el descanso, revisar el sueño y reducir un poco el volumen, observando la respuesta.`, ok:true, why:`Es la respuesta prudente frente a fatiga acumulada: recuperar primero y volver a progresar después.`},
          {t:`Entrenar más días para recuperar el rendimiento rápido.`, ok:false, why:`Más sesiones con poca recuperación profundizan la fatiga.`},
          {t:`Ignorar la sensación y seguir igual hasta que pase sola.`, ok:false, why:`La fatiga no se resuelve sola si no se ajusta el plan.`}],
        hints:[`Lo que falla es la recuperación, no el estímulo.`, `Si hay dolor persistente, la respuesta cambia: consultá con un profesional.`],
        explain:`Cuando el rendimiento cae sostenidamente, lo más razonable es recuperar: descanso, sueño y reducir un poco el volumen. Después se vuelve a progresar. Si hay dolor que no cede, corresponde consultar a un profesional de la salud.` }
    ]
  },
  {
    id: 'pra-cuerpo-2',
    title: 'Fuerza y sobrecarga progresiva',
    level: 2,
    lesson: `
<p>El cuerpo solo se adapta y fortalece si se le exige un estímulo superior al que ya domina: es el principio de <b>sobrecarga progresiva</b>.</p>
<table>
<tr><th>Forma de progresar</th><th>Cómo se aplica</th></tr>
<tr><td><b>Aumentar el peso (intensidad)</b></td><td>Levantar 2,5 kg más manteniendo la técnica correcta.</td></tr>
<tr><td><b>Aumentar repeticiones (volumen)</b></td><td>Pasar de 8 a 10 repeticiones con el mismo peso.</td></tr>
<tr><td><b>Mejorar el control motor (densidad/tiempo)</b></td><td>Hacer la fase excéntrica (bajada) más lenta y controlada.</td></tr>
</table>
<p><b>Recuperación:</b> El músculo NO crece durante el entrenamiento; el entrenamiento causa microlesiones. El crecimiento y la adaptación ocurren durante el <b>sueño profundo</b> y la regeneración nutricional (proteínas y calorías adecuadas).</p>`,
    exercises: [
      { id: 'pra-cuerpo-2-01', type: 'mc', q: '¿En qué momento fisiológico se produce la adaptación y reparación muscular?',
        options: [
          { t: 'Durante el descanso y el sueño profundo, con adecuada disponibilidad de nutrientes.', ok: true, why: 'El entrenamiento genera el estímulo/daño; el descanso construye la adaptación.' },
          { t: 'En el instante exacto en que levantás la barra.', ok: false, why: 'Ahí se genera fatiga y microrotura de fibras.' },
          { t: 'Únicamente cuando tomás un suplemento.', ok: false, why: 'Los suplementos son secundarios frente a la comida y el sueño.' },
          { t: 'Al día siguiente sin necesidad de dormir.', ok: false, why: 'Sin sueño no se libera hormona de crecimiento óptima.' }
        ],
        hints: ['El estímulo rompe, el descanso repara.'],
        explain: 'Sin descanso y nutrición suficientes, entrenar fuerte solo produce sobreentrenamiento y lesiones.'
      }
    ]
  }
  ],
  exam: {
    title: 'Autoevaluación de Cuerpo y Movimiento',
    minutes: 25,
    pick: 8,
    types: ['mc', 'tf', 'classify'],
    note: 'Progresión, descanso, fuerza y nutrición.'
  }
});
UTN.addGuide('pra-cuerpo', [
{
    id: 'pra-g-3',
    title: 'Entrenamiento: progresión y descanso',
    html: `
<p>El progreso físico se construye con dos piezas: un <b>estímulo</b> que exige al cuerpo y una <b>recuperación</b> que permite adaptarse. Sin el primero no hay cambio; sin la segunda, el cambio se transforma en fatiga.</p>
<h3>Sobrecarga progresiva</h3>
<p>El cuerpo se adapta cuando la exigencia supera lo que ya hace de forma habitual. Para seguir mejorando hay que aumentar algo de forma gradual: carga, repeticiones, series o calidad del movimiento.</p>
<table><thead><tr><th>Variable</th><th>Ejemplo de aumento</th></tr></thead><tbody>
<tr><td>Carga</td><td>Subir un poco el peso cuando se completan todas las repeticiones con buena técnica</td></tr>
<tr><td>Repeticiones</td><td>Sumar repeticiones dentro del rango antes de subir el peso</td></tr>
<tr><td>Series</td><td>Agregar una serie semanal a un grupo muscular</td></tr>
<tr><td>Calidad</td><td>Bajar el peso de forma controlada y con pausa en el punto más exigente</td></tr>
</tbody></table>
<div class="tip">Regla práctica: cambiá una variable por vez y observá dos o tres semanas antes de cambiar otra.</div>
<h3>Descanso y sueño</h3>
<p>Muchos programas dejan al menos un día entre sesiones que cargan el mismo grupo muscular. El sueño es uno de los factores más importantes de la recuperación. La fatiga acumulada se nota en peor rendimiento, peor humor y más molestias.</p>
<h3>Registro y señales</h3>
<p>Anotar peso, repeticiones y sensaciones permite ver tendencias. Si el rendimiento baja varias sesiones seguidas sin causa clara, lo sensato es revisar el sueño, la alimentación y el volumen antes de exigir más.</p>
<div class="warn">Si hay dolor articular, punzante o que no cede con el descanso, dejá de entrenar esa zona y consultá con un profesional de la salud o un kinesiólogo.</div>
`
  }
]);
