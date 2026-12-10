/* Pensamiento crítico y evidencia: argumentar, detectar falacias, entender cómo se prueba algo,
   leer números y gráficos, verificar información y distinguir ciencia de pseudociencia.
   El tema cs-filo-3 (falacias) venía de Filosofía: se muda acá con su id. */
UTN.addSubject({
  id: 'pensamiento',
  name: 'Pensamiento crítico y evidencia',
  short: 'Pensamiento crítico',
  color: 'cs',
  blurb: 'Herramientas para no dejarte engañar (ni engañarte a vos mismo): argumentos, falacias, correlación y causa, números tramposos, verificación de noticias y ciencia vs. pseudociencia.',
  stages: [
  {
    id: 'pc-1', title: 'Argumentos: premisas, conclusión y validez', level: 1, req: [],
    lesson: `
<p>Un <b>argumento</b> es un conjunto de razones (<b>premisas</b>) que pretenden apoyar una <b>conclusión</b>. Analizar uno es preguntarse dos cosas: ¿las premisas son verdaderas? y ¿la conclusión se sigue de ellas?</p>
<h3>Deducción e inducción</h3>
<ul>
<li><b>Deductivo</b>: si las premisas son verdaderas, la conclusión <b>no puede</b> ser falsa. "Todos los mamíferos tienen pulmones; la ballena es un mamífero; entonces la ballena tiene pulmones."</li>
<li><b>Inductivo</b>: las premisas hacen la conclusión <b>probable</b>, no segura. "Todos los cisnes que vi eran blancos, entonces todos los cisnes son blancos" (hasta que aparece un cisne de cuello negro, como los de la Patagonia).</li>
</ul>
<p>Un argumento puede ser <b>válido</b> (la forma es correcta) y aun así tener una conclusión falsa si alguna premisa es falsa. Lo que queremos son argumentos válidos <b>con premisas verdaderas</b>.</p>
<h3>Premisas ocultas</h3>
<p>Muchos argumentos esconden una premisa: "Es natural, así que es sano" supone que "todo lo natural es sano" (falso: la cicuta es natural). Hacer explícita la premisa oculta suele mostrar el problema.</p>
<h3>Hechos, opiniones y valores</h3>
<p>Un <b>hecho</b> se puede comprobar ("la inflación de 2023 superó el 200 %"); una <b>opinión</b> interpreta ("fue el peor año económico de la década"); un <b>juicio de valor</b> dice qué está bien o mal ("el Estado debería…"). Las tres son legítimas, pero se discuten de manera distinta. Y la <b>carga de la prueba</b> la tiene quien afirma algo, no quien duda.</p>`,
    exercises: [
      { id: 'pc1-01', type: 'classify', q: '¿Hecho comprobable, opinión o juicio de valor?', cats: ['Hecho', 'Opinión / interpretación', 'Juicio de valor'],
        items: [
          { t: 'El agua hierve a 100 °C a nivel del mar.', c: 0, why: 'Se puede medir.' },
          { t: 'Esa película es aburrida.', c: 1, why: 'Depende del gusto.' },
          { t: 'Los impuestos deberían ser más bajos.', c: 2, why: 'Dice qué debería ser.' },
          { t: 'Argentina tiene 23 provincias y una ciudad autónoma.', c: 0, why: 'Se verifica en fuentes oficiales.' },
          { t: 'Ese gobierno fue el más corrupto de la historia.', c: 1, why: 'Es una interpretación discutible, aunque se apoye en hechos.' },
          { t: 'Mentir está mal.', c: 2, why: 'Afirmación moral.' }
        ],
        explain: 'Los hechos se verifican con evidencia; las opiniones se fundamentan; los juicios de valor se discuten con principios.' },
      { id: 'pc1-02', type: 'mc', q: '"Todos los gatos vuelan. Michi es un gato. Entonces Michi vuela." ¿Qué tiene este argumento?',
        options: [
          { t: 'Es válido (la forma es correcta), pero una premisa es falsa, así que no prueba nada.', ok: true, why: 'Validez es sobre la forma; la verdad de las premisas es otra cuestión.' },
          { t: 'Es inválido porque la conclusión es falsa.', ok: false, why: 'Un argumento válido con una premisa falsa puede tener conclusión falsa.' },
          { t: 'Es perfecto.', ok: false, why: 'La primera premisa es falsa.' },
          { t: 'Es inductivo.', ok: false, why: 'Es deductivo: pretende que la conclusión se siga necesariamente.' }
        ],
        explain: 'Para que un argumento pruebe algo necesita forma válida Y premisas verdaderas.' },
      { id: 'pc1-03', type: 'mc', q: '"Este té es 100 % natural, así que no puede hacerte mal." ¿Cuál es la premisa oculta?',
        options: [
          { t: 'Todo lo natural es inofensivo.', ok: true, why: 'Al hacerla explícita se ve que es falsa: hay venenos naturales.' },
          { t: 'El té es una bebida.', ok: false, why: 'Es cierto, pero no es lo que sostiene la conclusión.' },
          { t: 'Lo artificial es caro.', ok: false, why: 'No aparece en el razonamiento.' },
          { t: 'No hay premisa oculta.', ok: false, why: 'Hay una, y es la clave.' }
        ],
        explain: 'Esta forma de razonar se llama "apelación a la naturaleza".' },
      { id: 'pc1-04', type: 'classify', q: '¿Razonamiento deductivo o inductivo?', cats: ['Deductivo', 'Inductivo'],
        items: [
          { t: 'Todos los triángulos tienen tres lados; esta figura es un triángulo; tiene tres lados.', c: 0, why: 'La conclusión es necesaria.' },
          { t: 'Los últimos 20 inviernos nevó en Ushuaia; el próximo también va a nevar.', c: 1, why: 'Probable, no seguro.' },
          { t: 'Probé 5 restaurantes de esta cadena y todos eran buenos; el sexto también lo será.', c: 1, why: 'Generaliza desde casos.' },
          { t: 'Si llueve, la calle se moja; llueve; la calle se moja.', c: 0, why: 'Forma lógica válida (modus ponens).' }
        ],
        explain: 'La ciencia usa mucho la inducción: por eso sus conclusiones son revisables cuando aparece evidencia nueva.' },
      { id: 'pc1-05', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'Quien afirma algo extraordinario tiene que aportar la evidencia.', ok: true, why: 'La carga de la prueba es de quien afirma.' },
          { t: 'Si no podés demostrar que algo es falso, entonces es verdadero.', ok: false, why: 'Es la falacia de "apelación a la ignorancia".' },
          { t: 'Un argumento inductivo bueno hace su conclusión probable, no segura.', ok: true, why: 'Siempre puede aparecer un caso nuevo.' },
          { t: 'Una opinión bien fundamentada se apoya en hechos.', ok: true, why: 'Opinión no es lo mismo que capricho.' }
        ],
        explain: 'Pedir evidencia a quien afirma no es ser cerrado: es la regla básica de cualquier discusión seria.' }
    ]
  },
  {
    id: 'pc-3', title: 'Correlación, causa y cómo se prueba algo', level: 2, req: ['pc-1'],
    lesson: `
<p>Que dos cosas vayan juntas (<b>correlación</b>) no significa que una cause la otra. Hay al menos tres alternativas:</p>
<ul>
<li><b>Variable de confusión</b>: un tercer factor causa las dos. Las ventas de helado y los ahogamientos suben juntas… porque las dos aumentan en verano.</li>
<li><b>Causalidad inversa</b>: la flecha va al revés. "Los que van al hospital se mueren más" — porque los más enfermos son los que van.</li>
<li><b>Azar</b>: con suficientes datos, aparecen coincidencias.</li>
</ul>
<h3>Cómo se prueba una causa</h3>
<p>El mejor método es el <b>experimento controlado aleatorizado</b>: se reparte a las personas <b>al azar</b> en dos grupos; uno recibe el tratamiento y el otro un <b>placebo</b> (grupo control). Si es <b>doble ciego</b>, ni los participantes ni los investigadores saben quién recibió qué. Así, la única diferencia sistemática entre grupos es el tratamiento.</p>
<h3>Niveles de evidencia (de menos a más confiable)</h3>
<p>Anécdota u opinión → estudios observacionales → ensayos aleatorizados → <b>revisiones sistemáticas</b> que combinan muchos estudios. Un estudio aislado puede fallar; lo sólido es el <b>consenso</b> de muchos estudios.</p>
<h3>Trampas frecuentes</h3>
<ul>
<li><b>Anécdota</b>: "a mi tía le funcionó" no es evidencia (pudo mejorar sola, o por placebo).</li>
<li><b>Sesgo de supervivencia</b>: ver solo los casos que "sobrevivieron" (los que dejaron la facultad y se hicieron millonarios), no los miles que no.</li>
<li><b>Regresión a la media</b>: después de un valor extremo, lo normal es volver a valores comunes. Por eso muchas "curas" parecen funcionar: la gente consulta cuando está peor, y después mejora igual.</li>
</ul>`,
    exercises: [
      { id: 'pc3-01', type: 'classify', q: '¿Qué explica mejor cada correlación?', cats: ['Variable de confusión', 'Causalidad inversa', 'Probablemente azar'],
        items: [
          { t: 'Las ciudades con más pizzerías tienen más robos', c: 0, why: 'Ciudades más grandes tienen más de las dos cosas.' },
          { t: 'Las personas que usan bastón se caen más', c: 1, why: 'Usan bastón porque ya tenían problemas de equilibrio.' },
          { t: 'Las películas de cierto actor coinciden con años de mucha lluvia', c: 2, why: 'Coincidencia sin mecanismo.' },
          { t: 'Los chicos con más vocabulario tienen zapatos más grandes', c: 0, why: 'La edad causa las dos.' },
          { t: 'La gente que toma analgésicos tiene más dolor de cabeza', c: 1, why: 'Los toman porque les duele.' }
        ],
        explain: 'Antes de aceptar una causa, buscá un tercer factor, revisá el sentido de la flecha y desconfiá de coincidencias sin mecanismo.' },
      { id: 'pc3-02', type: 'order', q: 'Ordená de evidencia más débil a más fuerte.',
        lines: ['Testimonio de un conocido', 'Serie de casos de un médico, sin grupo de comparación', 'Estudio observacional grande', 'Ensayo controlado aleatorizado y doble ciego', 'Revisión sistemática de muchos ensayos'],
        explain: 'Un testimonio no es evidencia y una serie de casos sin comparación tampoco prueba causa; un estudio aislado puede fallar; muchos estudios bien hechos que coinciden son lo más sólido.' },
      { id: 'pc3-03', type: 'mc', q: '¿Para qué sirve repartir a los participantes <b>al azar</b> en un experimento?',
        options: [
          { t: 'Para que los grupos sean parecidos en todo lo demás, y la única diferencia sistemática sea el tratamiento.', ok: true, why: 'Así se controlan incluso los factores que nadie pensó en medir.' },
          { t: 'Para que el experimento sea más divertido.', ok: false, why: 'No es el motivo.' },
          { t: 'Para que el resultado salga positivo.', ok: false, why: 'Al contrario: evita que el investigador influya.' },
          { t: 'No sirve: es mejor elegir a mano quién va a cada grupo.', ok: false, why: 'Elegir a mano introduce sesgos.' }
        ],
        explain: 'La aleatorización es lo que permite pasar de "van juntos" a "esto causa aquello".' },
      { id: 'pc3-04', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: '"A mi primo le funcionó" demuestra que un tratamiento sirve.', ok: false, why: 'Pudo mejorar solo, por placebo o por otra cosa.' },
          { t: 'En un estudio doble ciego, ni los pacientes ni los investigadores saben quién recibe el tratamiento.', ok: true, why: 'Evita que las expectativas influyan.' },
          { t: 'Si dos cosas están correlacionadas, una causa la otra.', ok: false, why: 'Correlación no implica causalidad.' },
          { t: 'Mirar solo a los que triunfaron sin estudio es un ejemplo de sesgo de supervivencia.', ok: true, why: 'Faltan los miles que no triunfaron.' }
        ],
        explain: 'Estas cuatro ideas alcanzan para desconfiar de la mayoría de los titulares engañosos.' },
      { id: 'pc3-05', type: 'mc', q: 'Una persona prueba un remedio casero justo cuando su dolor de espalda estaba en su peor momento, y a los días mejora. ¿Qué explicación alternativa hay?',
        options: [
          { t: 'Regresión a la media: los dolores fluctúan, y después del peor momento suelen mejorar solos.', ok: true, why: 'La gente busca remedios cuando está peor; cualquier cosa parece funcionar.' },
          { t: 'Ninguna: el remedio funcionó seguro.', ok: false, why: 'Sin comparación no se puede saber.' },
          { t: 'Que el dolor era imaginario.', ok: false, why: 'El dolor era real; lo que se cuestiona es la causa de la mejora.' },
          { t: 'Que la espalda no puede doler.', ok: false, why: 'No tiene sentido.' }
        ],
        explain: 'Por eso hace falta un grupo de comparación que no reciba el remedio.' },
      { id: 'pc3-06', type: 'mc', q: 'Un titular dice: "Los que toman café viven más". ¿Qué pregunta conviene hacer primero?',
        options: [
          { t: '¿Fue un experimento o un estudio observacional? ¿Qué otras diferencias tienen los que toman café?', ok: true, why: 'Puede haber variables de confusión (ingresos, salud previa, hábitos).' },
          { t: '¿Qué marca de café?', ok: false, why: 'No es lo primero.' },
          { t: 'Ninguna: si salió en un diario, está probado.', ok: false, why: 'Los titulares suelen exagerar.' },
          { t: '¿El café es rico?', ok: false, why: 'No tiene relación con la evidencia.' }
        ],
        explain: 'La mayoría de los estudios de alimentación son observacionales: muestran asociación, no causa.' }
    ]
  },
  {
    id: 'pc-4', title: 'Números que engañan: porcentajes, riesgos y gráficos', level: 2, req: ['pc-1'],
    lesson: `
<h3>Riesgo relativo vs. absoluto</h3>
<p>"Este alimento <b>duplica</b> el riesgo de una enfermedad" suena terrible. Pero si el riesgo pasa de 1 en 10.000 a 2 en 10.000, el aumento <b>absoluto</b> es de 1 caso cada 10.000 personas. Siempre preguntá: <b>¿de cuánto a cuánto?</b></p>
<h3>Promedio y mediana</h3>
<p>Si en una oficina 9 personas ganan $1 millón y el dueño gana $21 millones, el <b>promedio</b> es $3 millones, aunque nadie salvo el dueño gane eso. La <b>mediana</b> (el valor del medio) es $1 millón y describe mejor al "empleado típico". Con ingresos y precios de viviendas, mirá la mediana.</p>
<h3>Gráficos tramposos</h3>
<ul>
<li><b>Eje que no empieza en cero</b>: una diferencia de 50 % contra 52 % parece enorme.</li>
<li><b>Escalas distintas</b> en dos gráficos que se comparan.</li>
<li><b>Recortar el período</b> para mostrar solo la parte que conviene (<i>cherry picking</i>).</li>
</ul>
<h3>Otras trampas</h3>
<ul>
<li><b>Tasa base</b>: un test que acierta "el 99 %" puede dar muchísimos falsos positivos si la enfermedad es muy rara.</li>
<li><b>Muestras sesgadas</b>: una encuesta en una red social solo mide a quienes la siguen y responden.</li>
<li><b>"Hasta 70 % de descuento"</b>: puede ser un solo producto.</li>
<li><b>Números sin contexto</b>: "500 casos" ¿sobre cuántos? ¿en cuánto tiempo? ¿comparado con qué?</li>
</ul>`,
    exercises: [
      { id: 'pc4-01', type: 'steps', q: 'Un estudio dice que un medicamento "reduce a la mitad" el riesgo de un problema. Sin el medicamento, lo sufren <b>4 de cada 1.000</b> personas; con el medicamento, <b>2 de cada 1.000</b>.',
        steps: [
          { q: 'Reducción relativa del riesgo (%)', a: 50, unit: '%', explain: '(4 − 2) ÷ 4 = 50 %.' },
          { q: 'Reducción absoluta: ¿cuántos casos menos cada 1.000 personas?', a: 2, unit: 'casos', explain: '4 − 2 = 2 casos cada 1.000.' },
          { q: '¿A cuántas personas hay que tratar para evitar 1 caso? (1000 ÷ casos evitados)', a: 500, unit: 'personas', explain: '1000 ÷ 2 = 500. Se llama "número necesario a tratar".' }
        ],
        explain: '"La mitad" y "2 de cada 1.000" describen lo mismo, pero dan impresiones muy distintas. Pedí siempre el número absoluto.' },
      { id: 'pc4-02', type: 'steps', q: 'Sueldos en una empresa chica (en miles de $): 800, 850, 900, 900, 950, 1000, 6000.',
        steps: [
          { q: 'Promedio (en miles)', a: 1628.57, tol: 0.5, unit: 'miles', hint: 'Suma ÷ 7', explain: '11400 ÷ 7 ≈ 1628,57.' },
          { q: 'Mediana (el valor del medio, ya están ordenados)', a: 900, unit: 'miles', explain: 'El cuarto de siete valores: 900.' }
        ],
        explain: 'Un solo sueldo alto infla el promedio; la mediana muestra mejor lo que gana una persona típica.' },
      { id: 'pc4-03', type: 'classify', q: '¿Es una forma de presentar datos que puede engañar?', cats: ['Puede engañar', 'Es una buena práctica'],
        items: [
          { t: 'Un gráfico de barras cuyo eje empieza en 48 en vez de 0', c: 0, why: 'Exagera diferencias pequeñas.' },
          { t: 'Informar riesgo absoluto además del relativo', c: 1, why: 'Da la dimensión real.' },
          { t: 'Mostrar solo los meses que convienen de una serie', c: 0, why: 'Cherry picking.' },
          { t: 'Indicar el tamaño de la muestra y cómo se eligió', c: 1, why: 'Permite evaluar la confiabilidad.' },
          { t: 'Una encuesta hecha solo entre seguidores de una cuenta', c: 0, why: 'Muestra sesgada.' }
        ],
        explain: 'Un dato puede ser verdadero y aun así engañar por cómo se presenta.' },
      { id: 'pc4-04', type: 'mc', q: 'Una enfermedad afecta a 1 de cada 10.000 personas. Un test la detecta bien, pero da falso positivo en el 1 % de los sanos. Te da positivo. ¿Qué es más probable?',
        options: [
          { t: 'Que sea un falso positivo: en 10.000 personas habrá ~100 falsos positivos y solo ~1 enfermo real.', ok: true, why: 'La tasa base es tan baja que los falsos positivos dominan.' },
          { t: 'Que tengas la enfermedad con 99 % de seguridad.', ok: false, why: 'Es el error más común: ignorar la tasa base.' },
          { t: 'Que el test esté roto.', ok: false, why: 'Funciona como se describió.' },
          { t: 'Es exactamente 50 y 50.', ok: false, why: 'Hay que hacer la cuenta.' }
        ],
        explain: 'Por eso un positivo en un test de tamizaje se confirma con otro estudio antes de concluir nada.' },
      { id: 'pc4-05', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: '"Duplica el riesgo" puede significar pasar de 1 a 2 casos en 10.000.', ok: true, why: 'Relativo alto, absoluto chico.' },
          { t: 'La mediana es más sensible a valores extremos que el promedio.', ok: false, why: 'Es al revés: el promedio se deja arrastrar por los extremos.' },
          { t: 'Una encuesta online abierta representa bien a toda la población.', ok: false, why: 'Responde quien quiere: sesgo de autoselección.' },
          { t: '"500 casos" sin decir sobre cuántos ni en cuánto tiempo es un dato incompleto.', ok: true, why: 'Faltan el denominador y el período.' }
        ],
        explain: 'Las preguntas mágicas: ¿de cuánto a cuánto? ¿sobre cuántos? ¿comparado con qué?' }
    ]
  },
  {
    id: 'pc-5', title: 'Verificar información y detectar desinformación', level: 1, req: [],
    lesson: `
<p>No hace falta ser periodista para verificar. Un método simple, de cuatro pasos (conocido como SIFT):</p>
<ol>
<li><b>Pará</b>. Si algo te provoca una emoción fuerte (indignación, miedo, euforia) y ganas de compartirlo ya, es justo el momento de frenar.</li>
<li><b>Investigá la fuente</b>. ¿Quién lo publica? Hacé <b>lectura lateral</b>: abrí otra pestaña y buscá qué dicen <i>otros</i> sobre esa fuente, en vez de quedarte leyendo su propia página.</li>
<li><b>Buscá mejor cobertura</b>. Si es cierto e importante, lo van a estar contando varios medios confiables. Si solo lo dice una cuenta, sospechá.</li>
<li><b>Rastreá el original</b>. Buscá el estudio, el documento o el video completo. Muchas veces la noticia es verdadera pero está sacada de contexto, es vieja o es de otro país.</li>
</ol>
<h3>Señales de alarma</h3>
<ul>
<li>"Compartilo antes de que lo borren", "lo que no te quieren contar".</li>
<li>Capturas de pantalla sin enlace, sin fecha ni autor.</li>
<li>Imágenes fuera de contexto: con una <b>búsqueda inversa de imágenes</b> ves dónde apareció antes.</li>
<li>Audios y videos que pueden ser generados con <b>IA</b>: desconfiá de declaraciones escandalosas que ningún medio confirma.</li>
</ul>
<p>En Argentina hay organizaciones de verificación de datos (como Chequeado) que publican cómo chequearon cada dato. Y vale para vos también: si compartiste algo falso, corregirlo es parte de hacerlo bien.</p>`,
    exercises: [
      { id: 'pc5-01', type: 'order', q: 'Te llega un mensaje indignante que "hay que compartir ya". Ordená cómo verificarlo.',
        lines: ['Parar antes de compartir', 'Averiguar quién lo publicó (lectura lateral)', 'Buscar si medios confiables cuentan lo mismo', 'Rastrear el documento, estudio o video original', 'Recién entonces decidir si compartir'],
        explain: 'Cuatro minutos de verificación evitan difundir algo falso a cientos de personas.' },
      { id: 'pc5-02', type: 'mc', q: '¿Qué es la <b>lectura lateral</b>?',
        options: [
          { t: 'Salir del sitio y buscar en otras fuentes qué se sabe de ese sitio o autor.', ok: true, why: 'Así trabajan los verificadores profesionales.' },
          { t: 'Leer el artículo completo de principio a fin con mucha atención.', ok: false, why: 'Un sitio engañoso puede verse muy convincente desde adentro.' },
          { t: 'Leer solo los comentarios.', ok: false, why: 'No es una forma de verificar.' },
          { t: 'Leer de costado la pantalla.', ok: false, why: 'Es un nombre metafórico.' }
        ],
        explain: 'Los estudios muestran que los verificadores profesionales evalúan una fuente más rápido y mejor que expertos académicos, justamente porque leen lateralmente.' },
      { id: 'pc5-03', type: 'classify', q: '¿Señal de alarma o señal de confianza?', cats: ['Señal de alarma', 'Señal de confianza'],
        items: [
          { t: '"Compartilo antes de que lo borren"', c: 0, why: 'Busca que no verifiques.' },
          { t: 'Enlace al documento o estudio original', c: 1, why: 'Podés comprobarlo.' },
          { t: 'Captura de pantalla sin fecha ni autor', c: 0, why: 'Imposible de rastrear.' },
          { t: 'Varios medios independientes cuentan lo mismo', c: 1, why: 'Confirmación cruzada.' },
          { t: 'Audio de un político diciendo algo escandaloso que nadie más registró', c: 0, why: 'Puede ser falso o generado con IA.' },
          { t: 'La nota corrige un error y lo aclara', c: 1, why: 'Las fuentes serias reconocen errores.' }
        ],
        explain: 'Ninguna señal sola es prueba, pero juntas orientan muy bien.' },
      { id: 'pc5-04', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'Una foto real puede usarse para desinformar si se la saca de contexto.', ok: true, why: 'Por ejemplo, una foto de otro año o de otro país.' },
          { t: 'Si un contenido me genera mucha emoción, es más probable que sea verdadero.', ok: false, why: 'La desinformación busca justamente emociones fuertes.' },
          { t: 'La búsqueda inversa de imágenes permite ver dónde apareció antes una foto.', ok: true, why: 'Muy útil para detectar fotos recicladas.' },
          { t: 'Si lo compartió un amigo de confianza, no hace falta verificar.', ok: false, why: 'Tu amigo también puede haber sido engañado.' }
        ],
        explain: 'La desinformación se propaga por personas bienintencionadas que no frenaron a verificar.' },
      { id: 'pc5-05', type: 'mc', q: 'Te das cuenta de que compartiste algo falso en un grupo. ¿Qué conviene hacer?',
        options: [
          { t: 'Avisar en el mismo grupo que era falso, con el enlace que lo desmiente.', ok: true, why: 'Corrige el daño y da el ejemplo.' },
          { t: 'Borrarlo sin decir nada.', ok: false, why: 'Los que ya lo vieron siguen creyéndolo.' },
          { t: 'Dejarlo: total ya lo vieron.', ok: false, why: 'Puede seguir circulando.' },
          { t: 'Compartir otra cosa para que no se note.', ok: false, why: 'No corrige nada.' }
        ],
        explain: 'Corregirse en público es incómodo, pero es lo que hace confiable a una persona (o a un medio).' }
    ]
  },
  {
    id: 'pc-6', title: 'Ciencia y pseudociencia', level: 2, req: ['pc-3'],
    lesson: `
<p>La ciencia no es una lista de verdades sino un <b>método para equivocarse cada vez menos</b>. Sus rasgos:</p>
<ul>
<li><b>Falsabilidad</b> (Karl Popper): una afirmación científica dice qué observación la refutaría. "Mañana va a llover o no va a llover" no se puede refutar, así que no dice nada.</li>
<li><b>Revisión por pares</b>: otros especialistas revisan el trabajo antes de publicarlo.</li>
<li><b>Replicación</b>: otros equipos repiten el experimento y obtienen lo mismo.</li>
<li><b>Autocorrección</b>: cuando aparece mejor evidencia, la ciencia cambia de idea. Eso es una fortaleza, no una debilidad.</li>
</ul>
<h3>Señales de pseudociencia</h3>
<ul>
<li>Se apoya en <b>testimonios</b> y no en ensayos controlados.</li>
<li>No se puede refutar: si funciona, es prueba; si no funciona, "no creíste lo suficiente".</li>
<li>Usa palabras científicas sin significado ("energía cuántica", "vibraciones", "desintoxicar").</li>
<li>Dice que "la ciencia oficial" lo oculta, y casi siempre <b>vende algo</b>.</li>
<li>No cambia en décadas, aunque aparezca evidencia en contra.</li>
</ul>
<p>Ejemplos: la <b>homeopatía</b> (en las diluciones habituales no queda ni una molécula de la sustancia; los estudios no muestran efecto mayor que el placebo), la astrología o la biodecodificación. El riesgo real no es el producto en sí, sino <b>dejar un tratamiento eficaz</b> por uno que no funciona.</p>
<h3>Dos principios útiles</h3>
<p><b>Navaja de Ockham</b>: entre dos explicaciones que dan cuenta de lo mismo, preferí la que supone menos cosas. Y, como decía Carl Sagan, <b>afirmaciones extraordinarias requieren evidencia extraordinaria</b>.</p>`,
    exercises: [
      { id: 'pc6-01', type: 'classify', q: '¿Rasgo de la ciencia o señal de pseudociencia?', cats: ['Ciencia', 'Pseudociencia'],
        items: [
          { t: 'Cambia de conclusión cuando aparece evidencia mejor', c: 0, why: 'Autocorrección.' },
          { t: '"Funciona si creés en él"', c: 1, why: 'Imposible de refutar.' },
          { t: 'Otros equipos repiten el experimento', c: 0, why: 'Replicación.' },
          { t: 'Se apoya en testimonios de clientes satisfechos', c: 1, why: 'Anécdotas, sin grupo de control.' },
          { t: 'Dice qué resultado demostraría que está equivocada', c: 0, why: 'Falsabilidad.' },
          { t: '"La industria oculta esta cura natural"', c: 1, why: 'Conspiración en lugar de evidencia.' }
        ],
        explain: 'Lo que distingue a la ciencia no es el tema sino el método.' },
      { id: 'pc6-02', type: 'mc', q: '¿Por qué que la ciencia "cambie de opinión" no es un problema?',
        options: [
          { t: 'Porque corregirse con mejor evidencia es justamente lo que la hace confiable a largo plazo.', ok: true, why: 'Un sistema que nunca cambia no puede mejorar.' },
          { t: 'Porque significa que nada de lo que dice es cierto.', ok: false, why: 'La mayoría del conocimiento se mantiene y se refina.' },
          { t: 'Porque los científicos cambian por moda.', ok: false, why: 'Cambian por evidencia, y con mucha resistencia.' },
          { t: 'Sí es un problema: debería ser siempre igual.', ok: false, why: 'Eso sería dogma, no ciencia.' }
        ],
        explain: 'Desconfiá más de quien nunca cambió de idea en 50 años que de quien actualiza sus conclusiones.' },
      { id: 'pc6-03', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: '"Mañana va a llover o no va a llover" es una afirmación falsable.', ok: false, why: 'Ningún resultado la contradice: no dice nada.' },
          { t: 'El mayor riesgo de una pseudoterapia es que la persona abandone un tratamiento eficaz.', ok: true, why: 'Eso puede tener consecuencias graves.' },
          { t: 'En la homeopatía, en las diluciones habituales, no queda ni una molécula de la sustancia original.', ok: true, why: 'Las diluciones superan el número de Avogadro.' },
          { t: 'Una afirmación extraordinaria puede aceptarse con evidencia débil.', ok: false, why: 'Requiere evidencia extraordinaria.' }
        ],
        explain: 'Pedir evidencia proporcional a lo que se afirma es una buena regla para todo.' },
      { id: 'pc6-04', type: 'mc', q: 'Encontrás luces raras en el cielo en una foto. ¿Cuál es la explicación que conviene considerar primero, según la navaja de Ockham?',
        options: [
          { t: 'Un reflejo en la lente, un avión, un satélite o un dron.', ok: true, why: 'Explican lo observado con menos supuestos.' },
          { t: 'Una nave extraterrestre.', ok: false, why: 'Supone muchas cosas sin evidencia.' },
          { t: 'Un portal a otra dimensión.', ok: false, why: 'Todavía más supuestos.' },
          { t: 'Que la cámara es mágica.', ok: false, why: 'No.' }
        ],
        explain: 'No significa que lo extraordinario sea imposible: significa que primero descartás lo común.' },
      { id: 'pc6-05', type: 'match', q: 'Uní cada concepto con su significado.',
        pairs: [
          { l: 'Falsabilidad', r: 'Poder decir qué observación refutaría la idea' },
          { l: 'Revisión por pares', r: 'Especialistas revisan un trabajo antes de publicarlo' },
          { l: 'Replicación', r: 'Otros repiten el estudio y obtienen lo mismo' },
          { l: 'Navaja de Ockham', r: 'Preferir la explicación con menos supuestos' }
        ],
        explain: 'Con estas cuatro herramientas podés evaluar casi cualquier afirmación que te llegue.' }
    ]
  }
  ],
  exam: {
    title: 'Autoevaluación: pensamiento crítico',
    minutes: 30,
    pick: 10,
    types: ['mc', 'tf', 'classify', 'match', 'order', 'steps'],
    note: 'Argumentos, falacias, causalidad, números engañosos, verificación y ciencia.'
  }
});
UTN.moveStage('cs-filo-3', 'pensamiento', 1, { req: ['pc-1'] });
UTN.addExercises('cs-filo-3', [
  { id: 'cs-filo-3-02', type: 'match', q: 'Más falacias frecuentes: uní cada una con su ejemplo.',
    pairs: [
      { l: 'Pendiente resbaladiza', r: '«Si dejamos que salgan una noche, terminan abandonando el colegio»' },
      { l: 'Ad populum', r: '«Lo usa todo el mundo, así que debe ser bueno»' },
      { l: 'Tu quoque ("vos también")', r: '«¿Me decís que no fume? Vos fumabas a mi edad»' },
      { l: 'Generalización apresurada', r: '«Me atendió mal un empleado: ese banco es pésimo»' },
      { l: 'Apelación a la ignorancia', r: '«Nadie probó que no existan fantasmas, así que existen»' }
    ],
    explain: 'Que una idea sea popular, que el otro sea incoherente o que no se haya refutado no la vuelve verdadera.' },
  { id: 'cs-filo-3-03', type: 'mc', q: 'En un debate, alguien responde a tu argumento: «Eso lo decís porque sos de tal partido». ¿Qué falacia es?',
    options: [
      { t: 'Ad hominem: ataca a quien habla en lugar de responder el argumento.', ok: true, why: 'El argumento es bueno o malo independientemente de quién lo diga.' },
      { t: 'Hombre de paja.', ok: false, why: 'No deforma tu argumento; lo ignora.' },
      { t: 'Falso dilema.', ok: false, why: 'No plantea dos opciones.' },
      { t: 'No es una falacia.', ok: false, why: 'Lo es.' }
    ],
    explain: 'Una buena respuesta: «Puede ser, pero ¿qué tiene de incorrecto el argumento?».' },
  { id: 'cs-filo-3-04', type: 'tf', q: 'Marcá V o F.',
    statements: [
      { t: 'Que alguien cometa una falacia no prueba que su conclusión sea falsa.', ok: true, why: 'Solo muestra que ese argumento no la sostiene. Es la "falacia de la falacia".' },
      { t: 'Citar a un experto en su propia especialidad es siempre una falacia.', ok: false, why: 'Es razonable si es su campo y hay consenso; es falaz si habla fuera de su área.' },
      { t: 'El hombre de paja consiste en deformar la postura del otro para atacarla más fácil.', ok: true, why: 'Lo honesto es responder la versión más fuerte del argumento ajeno.' },
      { t: 'Si mucha gente cree algo, eso lo vuelve verdadero.', ok: false, why: 'Es la falacia ad populum.' }
    ],
    explain: 'Detectar falacias sirve para pensar mejor, no para ganar discusiones a cualquier precio.' },
  { id: 'cs-filo-3-05', type: 'classify', q: '¿Es una falacia o un argumento razonable?', cats: ['Falacia', 'Razonable'],
    items: [
      { t: '«Según el consenso de los climatólogos, el calentamiento actual se debe principalmente a la actividad humana»', c: 1, why: 'Autoridad legítima: expertos en su campo y con consenso.' },
      { t: '«Un futbolista famoso recomienda esta criptomoneda, así que es una buena inversión»', c: 0, why: 'Autoridad fuera de su campo.' },
      { t: '«Si aprobamos este impuesto, mañana nos van a cobrar por respirar»', c: 0, why: 'Pendiente resbaladiza.' },
      { t: '«Tres estudios grandes e independientes encontraron el mismo efecto»', c: 1, why: 'Evidencia replicada.' }
    ],
    explain: 'Apelar a expertos está bien cuando hablan de su especialidad y hay acuerdo entre ellos.' }
]);
