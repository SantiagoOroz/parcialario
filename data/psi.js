/* Psicología: cómo funciona la mente que estudia, decide y se relaciona.
   Árbol: qué es y cómo investiga → (cerebro y percepción) → (sesgos y decisiones) → emociones → motivación → aprendizaje y conducta */
UTN.addSubject({
  id: 'psi',
  name: 'Psicología',
  short: 'Psicología',
  color: 'cs',
  blurb: 'Cerebro, percepción, sesgos y decisiones, emociones, motivación y cómo aprendemos conductas. Con evidencia, no con mitos.',
  stages: [
    {
      id: 'psi-1', title: 'Qué es la psicología y cómo sabe lo que sabe', level: 1, req: [],
      lesson: `
<p>La <b>psicología</b> estudia científicamente la conducta y los procesos mentales: percepción, memoria, emociones, pensamiento, relaciones.</p>
<p>Para saber si algo es cierto no alcanza con la intuición. Se usan métodos:</p>
<ul>
<li><b>Observación</b> y <b>encuestas</b>: describen qué pasa.</li>
<li><b>Estudios correlacionales</b>: miden si dos cosas van juntas (dormir poco y rendir peor).</li>
<li><b>Experimentos</b>: se cambia una variable (la <b>independiente</b>) en un grupo y no en otro (<b>grupo control</b>), asignados <b>al azar</b>, y se mide el efecto (variable <b>dependiente</b>). Es lo único que permite hablar de <b>causa</b>.</li>
</ul>
<p><b>Correlación no implica causalidad</b>: que dos cosas vayan juntas no dice cuál causa cuál, ni descarta una tercera que cause ambas.</p>
<p>Mitos comunes sin evidencia: "solo usamos el 10% del cerebro", "hay gente de hemisferio izquierdo y derecho", "cada uno aprende mejor con su estilo (visual, auditivo…)".</p>`,
      exercises: [
        { id: 'psi-1-01', type: 'mc', q: 'Un estudio encuentra que quienes desayunan tienen mejores notas. ¿Qué se puede concluir?',
          options: [
            { t: 'Que van juntas, pero no que desayunar cause mejores notas: puede haber otra causa (por ejemplo, rutinas más ordenadas).', ok: true, why: 'Es un estudio correlacional: no prueba causa.' },
            { t: 'Que desayunar mejora las notas.', ok: false, why: 'Para afirmar causa haría falta un experimento con asignación al azar.' },
            { t: 'Que sacar buenas notas da hambre.', ok: false, why: 'La causalidad inversa también es posible, pero tampoco está probada.' },
            { t: 'Nada, los estudios no sirven.', ok: false, why: 'Sirve para describir una relación y generar hipótesis.' }
          ],
          explain: 'Correlación ≠ causalidad. Preguntá siempre: ¿hubo experimento? ¿qué otra cosa podría explicarlo?' },
        { id: 'psi-1-02', type: 'match', q: 'En un experimento: a la mitad de los alumnos (elegidos al azar) se les da una técnica de estudio nueva y a la otra mitad no; después se mide la nota. Uní cada parte.',
          pairs: [
            { l: 'Variable independiente', r: 'Usar o no la técnica nueva' },
            { l: 'Variable dependiente', r: 'La nota' },
            { l: 'Grupo control', r: 'Los que estudian como siempre' },
            { l: 'Asignación al azar', r: 'Evita que los grupos sean distintos de entrada' }
          ],
          explain: 'La asignación al azar es la clave: si los más motivados eligieran la técnica, no sabríamos qué causó la diferencia.' },
        { id: 'psi-1-03', type: 'tf', q: '¿Mito o evidencia? Marcá V si es cierto.',
          statements: [
            { t: 'Solo usamos el 10% del cerebro.', ok: false, why: 'Mito: las imágenes cerebrales muestran actividad en todo el cerebro.' },
            { t: 'Adaptar la enseñanza al "estilo de aprendizaje" (visual, auditivo) mejora el aprendizaje.', ok: false, why: 'Los experimentos no lo respaldan. Sí ayuda combinar palabras e imágenes para todos.' },
            { t: 'Dormir mejora la memoria de lo aprendido.', ok: true, why: 'Evidencia sólida sobre consolidación.' },
            { t: 'Hay personas "de hemisferio derecho" (creativas) y "de izquierdo" (lógicas).', ok: false, why: 'Mito: ambos hemisferios trabajan juntos en casi todo.' }
          ],
          explain: 'La psicología científica a menudo contradice la "psicología popular".' },
        { id: 'psi-1-04', type: 'classify', q: '¿Qué método es?',
          cats: ['Encuesta / observación', 'Correlacional', 'Experimento'],
          items: [
            { t: 'Preguntar a 1.000 personas cuántas horas duermen', c: 0, why: 'Describe.' },
            { t: 'Medir si las horas de redes sociales se relacionan con la ansiedad', c: 1, why: 'Mide si dos variables van juntas.' },
            { t: 'Sortear quién duerme 4 horas y quién 8, y después tomar una prueba de memoria', c: 2, why: 'Manipula una variable con asignación al azar.' },
            { t: 'Registrar cómo juegan los chicos en un recreo', c: 0, why: 'Observación.' }
          ],
          explain: 'Solo el experimento permite decir "esto causa aquello".' },
        { id: 'psi-1-05', type: 'mc', q: 'Las ventas de helado y los ahogamientos suben juntos. ¿Cuál es la explicación más probable?',
          options: [
            { t: 'Una tercera variable: el calor aumenta las dos cosas.', ok: true, why: 'Variable de confusión.' },
            { t: 'El helado provoca ahogamientos.', ok: false, why: 'Confunde correlación con causa.' },
            { t: 'Los ahogamientos dan ganas de helado.', ok: false, why: 'Causalidad inversa absurda.' },
            { t: 'Es pura casualidad.', ok: false, why: 'Hay una explicación clara: el verano.' }
          ],
          explain: 'Buscá siempre la tercera variable escondida.' }
      ]
    },
    {
      id: 'psi-2', title: 'Cerebro, atención y percepción', level: 1, req: ['psi-1'],
      lesson: `
<p>El cerebro tiene unos 86.000 millones de <b>neuronas</b> que se comunican por señales eléctricas y químicas (<b>neurotransmisores</b> como dopamina, serotonina). Las conexiones que se usan se fortalecen: <b>neuroplasticidad</b>. Por eso la práctica cambia literalmente el cerebro.</p>
<table>
<tr><th>Zona</th><th>Función principal</th></tr>
<tr><td>Corteza prefrontal</td><td>planificar, controlar impulsos, decidir (madura hasta los ~25 años)</td></tr>
<tr><td>Hipocampo</td><td>formar recuerdos nuevos</td></tr>
<tr><td>Amígdala</td><td>detectar amenazas, miedo, emociones intensas</td></tr>
<tr><td>Cerebelo</td><td>coordinación y habilidades motoras</td></tr>
</table>
<p><b>Atención</b>: es limitada y selectiva. El <b>multitasking</b> real no existe en tareas que piensan: el cerebro alterna rápido y cada cambio cuesta tiempo y errores.</p>
<p><b>Percepción</b>: no vemos el mundo "tal cual"; el cerebro lo <b>interpreta</b> con expectativas. Por eso existen las ilusiones ópticas y la <b>ceguera por falta de atención</b> (no ver un gorila que cruza mientras contás pases de pelota).</p>`,
      exercises: [
        { id: 'psi-2-01', type: 'match', q: 'Uní cada zona del cerebro con su función.',
          pairs: [
            { l: 'Corteza prefrontal', r: 'Planificar y controlar impulsos' },
            { l: 'Hipocampo', r: 'Formar recuerdos nuevos' },
            { l: 'Amígdala', r: 'Detectar amenazas y miedo' },
            { l: 'Cerebelo', r: 'Coordinación motora' }
          ],
          explain: 'Ninguna zona trabaja sola, pero cada una tiene un rol destacado.' },
        { id: 'psi-2-02', type: 'mc', q: 'Estudiás con el chat abierto y respondés mensajes. ¿Qué pasa según la investigación?',
          options: [
            { t: 'El cerebro alterna entre tareas; cada cambio cuesta tiempo y aumenta errores, y aprendés menos.', ok: true, why: 'El costo de cambio de tarea está muy estudiado.' },
            { t: 'Hacés dos cosas a la vez sin perder nada.', ok: false, why: 'En tareas que requieren pensar, no hay multitarea real.' },
            { t: 'Rendís más porque te mantiene despierto.', ok: false, why: 'La evidencia muestra lo contrario.' },
            { t: 'Solo afecta a la gente mayor.', ok: false, why: 'Afecta a todos, también a los "nativos digitales".' }
          ],
          explain: 'Bloques de atención sin interrupciones rinden más que muchas horas fragmentadas.' },
        { id: 'psi-2-03', type: 'tf', q: 'Marcá V o F.',
          statements: [
            { t: 'Practicar una habilidad cambia las conexiones del cerebro.', ok: true, why: 'Neuroplasticidad.' },
            { t: 'La percepción es una copia exacta de la realidad.', ok: false, why: 'Es una interpretación influida por expectativas.' },
            { t: 'La corteza prefrontal termina de madurar alrededor de los 25 años.', ok: true, why: 'Por eso el control de impulsos mejora con la edad.' },
            { t: 'Si algo pasa frente a tus ojos, seguro lo ves.', ok: false, why: 'Ceguera por falta de atención: si tu atención está en otra cosa, no lo registrás.' }
          ],
          explain: 'Lo que no atendés, prácticamente no existe para tu memoria.' },
        { id: 'psi-2-04', type: 'classify', q: '¿Esto ayuda o perjudica la atención?',
          cats: ['Ayuda', 'Perjudica'],
          items: [
            { t: 'Notificaciones activadas', c: 1, why: 'Interrumpen y te hacen cambiar de tarea.' },
            { t: 'Bloques de 25 minutos con pausa', c: 0, why: 'Técnica Pomodoro: atención sostenida + descanso.' },
            { t: 'Dormir 7–9 horas', c: 0, why: 'La falta de sueño baja muchísimo la atención.' },
            { t: 'Tener 15 pestañas abiertas "por si acaso"', c: 1, why: 'Invitan a saltar de una a otra.' },
            { t: 'Hacer ejercicio físico regular', c: 0, why: 'Mejora funciones ejecutivas.' }
          ],
          explain: 'La atención se cuida más con el ambiente que con fuerza de voluntad.' }
      ]
    },
    {
      id: 'psi-3', title: 'Sesgos cognitivos y decisiones', level: 2, req: ['psi-1'],
      lesson: `
<p>Daniel Kahneman describió dos modos de pensar:</p>
<ul>
<li><b>Sistema 1</b>: rápido, automático, intuitivo. Reconoce caras, completa "2 + 2 = …". Ahorra energía pero comete errores sistemáticos.</li>
<li><b>Sistema 2</b>: lento, deliberado, cuesta esfuerzo. Resuelve 17 × 24 o compara planes de celular.</li>
</ul>
<p>Los <b>sesgos cognitivos</b> son atajos del Sistema 1 que fallan de manera predecible:</p>
<table>
<tr><td><b>Confirmación</b></td><td>buscar y recordar lo que confirma lo que ya creés</td></tr>
<tr><td><b>Anclaje</b></td><td>el primer número que ves condiciona tu estimación</td></tr>
<tr><td><b>Disponibilidad</b></td><td>creer más probable lo que recordás fácil (lo que salió en las noticias)</td></tr>
<tr><td><b>Aversión a la pérdida</b></td><td>perder $1.000 duele más de lo que alegra ganarlos</td></tr>
<tr><td><b>Costo hundido</b></td><td>seguir con algo malo porque "ya invertí mucho"</td></tr>
<tr><td><b>Efecto halo</b></td><td>una cualidad (atractivo) tiñe el juicio sobre otras (inteligencia)</td></tr>
<tr><td><b>Efecto arrastre</b></td><td>hacer algo porque lo hace mucha gente</td></tr>
</table>
<p>Saber que existen no te hace inmune, pero ayuda: frená, preguntate "¿qué evidencia me haría cambiar de opinión?" y usá el Sistema 2 en decisiones importantes.</p>`,
      exercises: [
        { id: 'psi-3-01', type: 'match', q: 'Uní cada situación con el sesgo.',
          pairs: [
            { l: 'Un local pone "antes $90.000, ahora $60.000" y te parece barato', r: 'Anclaje' },
            { l: 'Después de ver noticias de accidentes aéreos, te da más miedo volar que viajar en auto', r: 'Disponibilidad' },
            { l: 'Seguís viendo una serie mala porque ya viste 4 temporadas', r: 'Costo hundido' },
            { l: 'Solo leés noticias que confirman tu opinión política', r: 'Confirmación' },
            { l: 'Pensás que alguien simpático y lindo seguro es buen profesional', r: 'Efecto halo' }
          ],
          explain: 'Reconocer el sesgo en el momento es la mitad del trabajo.' },
        { id: 'psi-3-02', type: 'classify', q: '¿Sistema 1 o Sistema 2?',
          cats: ['Sistema 1 (rápido)', 'Sistema 2 (lento)'],
          items: [
            { t: 'Reconocer que alguien está enojado por su cara', c: 0, why: 'Automático.' },
            { t: 'Calcular 17 × 24 de cabeza', c: 1, why: 'Exige esfuerzo.' },
            { t: 'Manejar por una ruta conocida', c: 0, why: 'Con práctica se vuelve automático.' },
            { t: 'Comparar dos préstamos con distinta tasa y plazo', c: 1, why: 'Requiere análisis.' },
            { t: 'Leer un cartel grande en tu idioma', c: 0, why: 'No podés evitar leerlo.' }
          ],
          explain: 'Estudiar es, en parte, pasar cosas del Sistema 2 al Sistema 1 (automatizarlas).' },
        { id: 'psi-3-03', type: 'mc', q: 'Pagaste una entrada de $30.000 para un recital. Ese día estás enfermo y llueve. ¿Cuál es el razonamiento sin sesgo de costo hundido?',
          options: [
            { t: 'La plata ya está gastada vayas o no; decidí solo según si ir te conviene ahora.', ok: true, why: 'El costo hundido no se recupera con ninguna decisión.' },
            { t: 'Tenés que ir porque si no perdés $30.000.', ok: false, why: 'Los $30.000 se perdieron igual; ir enfermo agrega otro costo.' },
            { t: 'Vender la entrada a cualquier precio es perder.', ok: false, why: 'Recuperar algo es mejor que nada, si te sirve.' },
            { t: 'Nunca más comprar entradas.', ok: false, why: 'Generalización exagerada.' }
          ],
          explain: 'Regla: lo que ya gastaste y no se recupera no debe pesar en la decisión de ahora.' },
        { id: 'psi-3-04', type: 'tf', q: 'Marcá V o F.',
          statements: [
            { t: 'Conocer los sesgos te vuelve inmune a ellos.', ok: false, why: 'Ayuda, pero seguimos cayendo; por eso se usan reglas y checklists.' },
            { t: 'Perder algo suele doler más de lo que alegra ganar lo mismo.', ok: true, why: 'Aversión a la pérdida (Kahneman y Tversky).' },
            { t: 'El Sistema 1 siempre se equivoca.', ok: false, why: 'Acierta la mayoría de las veces; falla de forma predecible en ciertos casos.' },
            { t: 'Buscar activamente evidencia en contra de tu opinión reduce el sesgo de confirmación.', ok: true, why: 'Es la estrategia del "abogado del diablo".' }
          ],
          explain: 'Los sesgos se combaten con procedimiento, no solo con conocimiento.' },
        { id: 'psi-3-05', type: 'mc', q: 'Una publicidad dice: "9 de cada 10 personas ya se pasaron a nuestra app". ¿Qué sesgo explota?',
          options: [
            { t: 'Efecto arrastre (prueba social).', ok: true, why: 'Hacer algo porque "todos lo hacen".' },
            { t: 'Anclaje.', ok: false, why: 'No hay un número de referencia para estimar.' },
            { t: 'Costo hundido.', ok: false, why: 'No hay inversión previa.' },
            { t: 'Aversión a la pérdida.', ok: false, why: 'No plantea una pérdida.' }
          ],
          explain: 'Preguntá: ¿9 de cada 10 de quiénes? ¿cómo lo midieron?' }
      ]
    },
    {
      id: 'psi-4', title: 'Emociones, estrés y regulación', level: 2, req: ['psi-2'],
      lesson: `
<p>Las <b>emociones</b> son respuestas rápidas del cuerpo y la mente a algo importante: preparan para actuar. Miedo → huir o protegerse; enojo → defender un límite; tristeza → pedir apoyo y reflexionar. No son "buenas" o "malas": son <b>información</b>.</p>
<p><b>Estrés</b>: la respuesta ante una demanda. Un poco mejora el rendimiento (te activa); mucho lo empeora (curva de <b>Yerkes–Dodson</b>, en forma de U invertida). El estrés crónico afecta el sueño, la memoria y la salud.</p>
<p>Estrategias de <b>regulación emocional</b> con evidencia:</p>
<ul>
<li><b>Nombrar la emoción</b> ("estoy ansioso") baja su intensidad.</li>
<li><b>Reevaluación</b>: reinterpretar la situación ("estos nervios son mi cuerpo preparándose").</li>
<li><b>Respiración lenta</b> (exhalar más largo que inhalar) activa la calma.</li>
<li><b>Ejercicio, sueño y contacto social</b>.</li>
</ul>
<p>La <b>supresión</b> (hacer como que no pasa nada) en general funciona peor: la emoción sigue y gasta energía. Si el malestar es intenso o dura semanas, pedir ayuda profesional es una decisión inteligente, no una debilidad.</p>`,
      exercises: [
        { id: 'psi-4-01', type: 'match', q: 'Uní cada emoción con la función que cumple.',
          pairs: [
            { l: 'Miedo', r: 'Protegerte de un peligro' },
            { l: 'Enojo', r: 'Defender un límite o algo injusto' },
            { l: 'Tristeza', r: 'Procesar una pérdida y buscar apoyo' },
            { l: 'Asco', r: 'Alejarte de algo que puede dañarte (comida podrida)' },
            { l: 'Alegría', r: 'Repetir lo que te hace bien y conectar con otros' }
          ],
          explain: 'Preguntarte "¿qué me está diciendo esta emoción?" es más útil que pelearte con ella.' },
        { id: 'psi-4-02', type: 'mc', q: 'Según la curva de Yerkes–Dodson, ¿cuándo rendís mejor en un examen?',
          options: [
            { t: 'Con un nivel intermedio de activación: algo de nervios, pero no pánico.', ok: true, why: 'U invertida: poco estrés aburre, mucho bloquea.' },
            { t: 'Sin ningún nervio.', ok: false, why: 'Sin activación te cuesta concentrarte.' },
            { t: 'Con el máximo estrés posible.', ok: false, why: 'El exceso bloquea la memoria de trabajo.' },
            { t: 'El estrés no influye.', ok: false, why: 'Influye mucho.' }
          ],
          explain: 'Los nervios moderados son aliados. Si suben demasiado: respiración lenta y reevaluación.' },
        { id: 'psi-4-03', type: 'classify', q: '¿Estrategia que suele ayudar o que suele empeorar?',
          cats: ['Ayuda', 'Suele empeorar'],
          items: [
            { t: 'Ponerle nombre a lo que sentís', c: 0, why: 'Reduce la intensidad.' },
            { t: 'Reprimir y hacer como que no pasa nada', c: 1, why: 'La emoción sigue y consume energía.' },
            { t: 'Respirar lento, exhalando más largo', c: 0, why: 'Activa el sistema de calma.' },
            { t: 'Rumiar: darle vueltas al problema sin hacer nada', c: 1, why: 'Mantiene la emoción activa.' },
            { t: 'Hablar con alguien de confianza', c: 0, why: 'El apoyo social regula.' },
            { t: 'Reinterpretar los nervios como preparación', c: 0, why: 'Reevaluación cognitiva.' }
          ],
          explain: 'Regular no es eliminar la emoción: es que no te maneje.' },
        { id: 'psi-4-04', type: 'tf', q: 'Marcá V o F.',
          statements: [
            { t: 'Las emociones negativas son errores que hay que eliminar.', ok: false, why: 'Son información útil.' },
            { t: 'El estrés crónico puede afectar la memoria y el sueño.', ok: true, why: 'El cortisol sostenido afecta el hipocampo.' },
            { t: 'Pedir ayuda psicológica es para casos extremos solamente.', ok: false, why: 'Sirve también para prevenir y para aprender herramientas.' },
            { t: 'El ejercicio físico ayuda a regular el estado de ánimo.', ok: true, why: 'Evidencia sólida.' }
          ],
          explain: 'Cuidar el cuerpo (sueño, movimiento) es cuidar la mente.' }
      ]
    },
    {
      id: 'psi-5', title: 'Motivación: por qué hacemos lo que hacemos', level: 2, req: ['psi-4'],
      lesson: `
<p>La <b>teoría de la autodeterminación</b> (Deci y Ryan) dice que la motivación más duradera aparece cuando se cubren tres necesidades:</p>
<ul>
<li><b>Autonomía</b>: sentir que elegís.</li>
<li><b>Competencia</b>: sentir que mejorás y que podés.</li>
<li><b>Vínculo</b>: sentirte conectado con otros.</li>
</ul>
<p>Tipos de motivación:</p>
<ul>
<li><b>Intrínseca</b>: lo hacés porque te interesa o disfrutás.</li>
<li><b>Extrínseca</b>: por un premio o para evitar un castigo (nota, plata, aprobación). Sirve, pero si se exagera puede apagar la intrínseca (<b>efecto de sobrejustificación</b>).</li>
</ul>
<p><b>Mentalidad de crecimiento</b> (Dweck): creer que la habilidad se desarrolla con esfuerzo y estrategia ayuda a no abandonar ante el error. Ojo: no es "esforzarse más" a ciegas, sino <b>probar otras estrategias</b> y pedir ayuda.</p>
<p>La <b>dopamina</b> no es "placer": es la señal de <b>anticipación</b> y de "esto es mejor de lo esperado". Por eso las recompensas impredecibles (redes sociales, juegos de azar) enganchan tanto.</p>`,
      exercises: [
        { id: 'psi-5-01', type: 'classify', q: '¿Intrínseca o extrínseca?',
          cats: ['Intrínseca', 'Extrínseca'],
          items: [
            { t: 'Aprendo guitarra porque me encanta cómo suena', c: 0, why: 'El motivo está en la actividad.' },
            { t: 'Estudio para que no me reten', c: 1, why: 'Evitar un castigo.' },
            { t: 'Hago horas extra por el bono', c: 1, why: 'Premio externo.' },
            { t: 'Resuelvo acertijos porque me da curiosidad', c: 0, why: 'Interés propio.' },
            { t: 'Juego para ganar puntos en una tabla', c: 1, why: 'Recompensa externa (aunque sea virtual).' }
          ],
          explain: 'Las dos sirven; la intrínseca suele sostenerse más en el tiempo.' },
        { id: 'psi-5-02', type: 'match', q: 'Uní cada necesidad con un ejemplo que la cubre.',
          pairs: [
            { l: 'Autonomía', r: 'Elegir vos qué tema estudiar hoy' },
            { l: 'Competencia', r: 'Ver en el gráfico que dominás más temas que el mes pasado' },
            { l: 'Vínculo', r: 'Estudiar con un grupo de amigos' }
          ],
          explain: 'Si una actividad te desmotiva, revisá cuál de las tres falta.' },
        { id: 'psi-5-03', type: 'mc', q: '¿Qué frase refleja mejor la mentalidad de crecimiento?',
          options: [
            { t: '"Todavía no me sale; voy a probar otra forma de practicarlo."', ok: true, why: 'Esfuerzo + cambio de estrategia + "todavía".' },
            { t: '"No soy bueno para las matemáticas."', ok: false, why: 'Mentalidad fija: la habilidad como algo dado.' },
            { t: '"Si me esfuerzo igual que antes, alguna vez sale."', ok: false, why: 'Repetir lo mismo sin cambiar de estrategia no es mentalidad de crecimiento.' },
            { t: '"Si me cuesta es porque no es lo mío."', ok: false, why: 'Que cueste es parte normal de aprender.' }
          ],
          explain: 'La palabra clave es "todavía".' },
        { id: 'psi-5-04', type: 'tf', q: 'Marcá V o F.',
          statements: [
            { t: 'La dopamina se relaciona sobre todo con la anticipación de una recompensa.', ok: true, why: 'Es una señal de predicción y "mejor de lo esperado".' },
            { t: 'Pagarle a alguien por algo que ya disfrutaba puede bajar su interés intrínseco.', ok: true, why: 'Efecto de sobrejustificación.' },
            { t: 'Las recompensas impredecibles enganchan menos que las predecibles.', ok: false, why: 'Enganchan más: por eso las tragamonedas y el scroll infinito.' },
            { t: 'Sentir que progresás aumenta la motivación.', ok: true, why: 'Cubre la necesidad de competencia.' }
          ],
          explain: 'Ver tu progreso (como en la pantalla Progreso) alimenta la motivación de competencia.' }
      ]
    },
    {
      id: 'psi-6', title: 'Aprendizaje de conductas: condicionamiento y hábitos', level: 2, req: ['psi-5', 'psi-3'],
      lesson: `
<p><b>Condicionamiento clásico</b> (Pavlov): un estímulo neutro (campana) se asocia a otro que provoca una respuesta (comida → saliva) y termina provocándola solo. Ejemplo humano: el olor del hospital que da ansiedad.</p>
<p><b>Condicionamiento operante</b> (Skinner): las conductas cambian según sus consecuencias.</p>
<table>
<tr><th></th><th>Se agrega algo</th><th>Se quita algo</th></tr>
<tr><td><b>Aumenta la conducta</b></td><td>Refuerzo positivo (felicitación)</td><td>Refuerzo negativo (sacar un ruido molesto)</td></tr>
<tr><td><b>Disminuye la conducta</b></td><td>Castigo positivo (una multa)</td><td>Castigo negativo (quitar el celular)</td></tr>
</table>
<p>"Negativo" no significa malo: significa <b>quitar</b>. El refuerzo negativo <b>aumenta</b> una conducta.</p>
<p><b>Aprendizaje por observación</b> (Bandura): aprendemos mirando a otros y sus consecuencias.</p>
<p>Los <b>hábitos</b> son conductas automatizadas: <b>señal → rutina → recompensa</b>. Para crear uno: hacer obvia la señal, fácil la rutina y satisfactoria la recompensa. Para cortarlo: lo contrario. Es la misma idea que el <b>aprendizaje por refuerzo</b> de la IA.</p>`,
      exercises: [
        { id: 'psi-6-01', type: 'classify', q: 'Clasificá según el condicionamiento operante.',
          cats: ['Refuerzo positivo', 'Refuerzo negativo', 'Castigo positivo', 'Castigo negativo'],
          items: [
            { t: 'Te felicitan por entregar a tiempo, y entregás a tiempo más seguido', c: 0, why: 'Se agrega algo agradable y la conducta aumenta.' },
            { t: 'Te ponés el cinturón para que deje de sonar la alarma del auto', c: 1, why: 'Se quita algo molesto y la conducta aumenta.' },
            { t: 'Te multan por estacionar mal', c: 2, why: 'Se agrega algo desagradable para que disminuya.' },
            { t: 'Te sacan el celular por llegar tarde', c: 3, why: 'Se quita algo agradable para que disminuya.' },
            { t: 'Tomás un analgésico y se va el dolor; la próxima vez lo tomás antes', c: 1, why: 'Quitar el dolor refuerza tomar el analgésico.' }
          ],
          explain: 'Positivo/negativo = agregar/quitar. Refuerzo/castigo = aumenta/disminuye.' },
        { id: 'psi-6-02', type: 'mc', q: 'Te ponés nervioso cada vez que suena el tono de mensajes de tu jefe, incluso en vacaciones. ¿Qué tipo de aprendizaje es?',
          options: [
            { t: 'Condicionamiento clásico: el tono se asoció a situaciones estresantes.', ok: true, why: 'Un estímulo neutro pasó a provocar la respuesta.' },
            { t: 'Refuerzo positivo.', ok: false, why: 'No hay una conducta que aumente por una consecuencia.' },
            { t: 'Aprendizaje por observación.', ok: false, why: 'No lo aprendiste mirando a otro.' },
            { t: 'Mentalidad fija.', ok: false, why: 'No tiene que ver.' }
          ],
          explain: 'Cambiar el tono de esa persona suele ayudar: rompe la asociación.' },
        { id: 'psi-6-03', type: 'order', q: 'Ordená el ciclo de un hábito.',
          lines: ['Señal: algo dispara el hábito (ej.: termino de cenar)', 'Rutina: la conducta (ej.: hago los pendientes)', 'Recompensa: algo satisfactorio (ej.: veo la racha subir)'],
          distractors: ['Castigo: me reto si no lo hago'],
          explain: 'El castigo no forma hábitos estables; la recompensa sí.' },
        { id: 'psi-6-04', type: 'tf', q: 'Marcá V o F.',
          statements: [
            { t: 'El refuerzo negativo sirve para disminuir una conducta.', ok: false, why: 'El refuerzo (positivo o negativo) siempre aumenta la conducta.' },
            { t: 'Podemos aprender una conducta solo viendo a otro hacerla.', ok: true, why: 'Aprendizaje observacional (Bandura).' },
            { t: 'Para cortar un mal hábito ayuda hacer invisible la señal.', ok: true, why: 'Ej.: el celular en otra habitación.' },
            { t: 'El aprendizaje por refuerzo de la IA se inspiró en ideas del condicionamiento operante.', ok: true, why: 'Agente que aprende por recompensas.' }
          ],
          explain: 'Las mismas leyes explican hábitos humanos y agentes de IA.' }
      ]
    }
  ]
});
