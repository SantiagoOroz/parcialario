/* Inteligencia Artificial · Procesamiento del habla.
   Árbol: cómo se produce la voz → (reconocimiento ASR) y (síntesis TTS) → hablantes, asistentes de voz y ética */
UTN.addSubject({
  id: 'ia-habla',
  name: 'IA · Procesamiento del habla',
  short: 'IA · Habla',
  color: 'ia',
  blurb: 'Cómo se produce la voz, reconocimiento del habla (voz a texto), síntesis (texto a voz), identificar hablantes y asistentes de voz.',
  stages: [
    {
      id: 'ia-habla-1', title: 'Cómo se produce la voz: fuente, filtro y fonemas', level: 1, req: [],
      lesson: `
<p><b>Modelo fuente–filtro</b>: la voz tiene dos partes.</p>
<ul>
<li><b>Fuente</b>: el aire de los pulmones hace vibrar las <b>cuerdas vocales</b>. Su frecuencia es la <b>frecuencia fundamental F0</b> (el tono de la voz): típicamente ~85 a 180 Hz en voces masculinas adultas y ~165 a 255 Hz en femeninas. Cambiar F0 da la entonación (una pregunta sube al final).</li>
<li><b>Filtro</b>: la garganta, la boca, la lengua y los labios forman un tubo que refuerza ciertas frecuencias: los <b>formantes</b> (F1, F2, F3…). La posición de la lengua cambia F1 y F2, y eso distingue las vocales: la "i" tiene F1 bajo y F2 alto; la "a", F1 alto.</li>
</ul>
<p><b>Sonidos sonoros</b> (las cuerdas vibran: vocales, "m", "b", "d") vs <b>sordos</b> (no vibran: "s", "f", "p", "t"). Apoyá la mano en la garganta y decí "sss" y "zzz" para sentir la diferencia.</p>
<p>Un <b>fonema</b> es la unidad mínima de sonido que cambia el significado: "<b>p</b>ata" vs "<b>b</b>ata". El español tiene 5 vocales y unos 17 a 19 fonemas consonánticos según la variedad (en el Río de la Plata, la "ll" y la "y" suenan igual, el yeísmo). La escritura no es igual a la pronunciación: "h" no suena, "c" suena distinto en "casa" y "cena".</p>
<p>En un espectrograma de habla se ven las bandas de los formantes, las rayas de F0 y sus armónicos, y las zonas de ruido de las consonantes sordas.</p>`,
      exercises: [
        { id: 'ia-habla-1-01', type: 'match', q: 'Uní cada parte del modelo fuente–filtro.',
          pairs: [
            { l: 'Cuerdas vocales', r: 'Fuente: vibran y dan la frecuencia fundamental' },
            { l: 'F0', r: 'El tono de la voz y la entonación' },
            { l: 'Formantes', r: 'Frecuencias reforzadas por la forma de la boca' },
            { l: 'Lengua y labios', r: 'Cambian el filtro y así las vocales' }
          ],
          explain: 'Separar fuente y filtro permite, por ejemplo, cambiar el tono de una voz sin cambiar qué dice.' },
        { id: 'ia-habla-1-02', type: 'classify', q: '¿Sonoro (vibran las cuerdas) o sordo?',
          cats: ['Sonoro', 'Sordo'],
          items: [
            { t: 'La "a" de "casa"', c: 0, why: 'Todas las vocales son sonoras.' },
            { t: 'La "s" de "sol"', c: 1, why: 'Solo pasa aire; no vibran las cuerdas.' },
            { t: 'La "m" de "mamá"', c: 0, why: 'Nasal sonora.' },
            { t: 'La "p" de "pato"', c: 1, why: 'Oclusiva sorda.' },
            { t: 'La "b" de "bota"', c: 0, why: 'Es la pareja sonora de la "p".' },
            { t: 'La "f" de "foca"', c: 1, why: 'Fricativa sorda.' }
          ],
          explain: '"p/b" y "t/d" se articulan igual y se diferencian en si vibran las cuerdas vocales.' },
        { id: 'ia-habla-1-03', type: 'mc', q: 'Un detector analiza una grabación y encuentra F0 ≈ 210 Hz que sube al final de la frase. ¿Qué podés inferir?',
          options: [
            { t: 'Probablemente una voz aguda (típica de mujer adulta o de niño) haciendo una pregunta.', ok: true, why: '210 Hz cae en el rango típico femenino o infantil, y la subida final es típica de pregunta en español.' },
            { t: 'Que dijo la vocal "i".', ok: false, why: 'La vocal la definen los formantes, no F0.' },
            { t: 'Que la grabación está saturada.', ok: false, why: 'F0 no dice nada de la saturación.' },
            { t: 'Que es un sonido sordo.', ok: false, why: 'Si tiene F0, las cuerdas vibran: es sonoro.' }
          ],
          explain: 'F0 da información de tono y entonación (prosodia); los formantes, de qué sonido se dice. Los rangos son típicos, no reglas: hay mucha variación.' },
        { id: 'ia-habla-1-04', type: 'tf', q: 'Marcá verdadero o falso.',
          statements: [
            { t: '"Pata" y "bata" se diferencian por un fonema.', ok: true, why: 'Es un par mínimo: cambia /p/ por /b/ y cambia el significado.' },
            { t: 'Las vocales se distinguen sobre todo por sus formantes F1 y F2.', ok: true, why: 'La forma de la boca define dónde caen.' },
            { t: 'En español rioplatense "valla" y "vaya" se pronuncian distinto.', ok: false, why: 'Por el yeísmo suenan igual.' },
            { t: 'La escritura refleja siempre exactamente la pronunciación.', ok: false, why: 'La "h" no suena, la "c" cambia según la vocal, etc.' }
          ],
          explain: 'Un sistema de voz necesita pasar de letras a sonidos (y al revés), y eso no es trivial ni en español.' },
        { id: 'ia-habla-1-05', type: 'mc', q: 'Con la mano en la garganta, decís "sss" y después "zzz" (como zumbido de abeja). ¿Qué notás?',
          options: [
            { t: 'Con "zzz" se siente vibración y con "sss" no: la primera es sonora.', ok: true, why: 'Es la misma posición de la boca; solo cambia si vibran las cuerdas.' },
            { t: 'Las dos vibran igual.', ok: false, why: 'La "s" es sorda.' },
            { t: 'Ninguna vibra.', ok: false, why: 'La "z" sonora sí.' },
            { t: 'Con "sss" vibra más.', ok: false, why: 'Es al revés.' }
          ],
          explain: 'Es un experimento simple para sentir la diferencia entre fuente sonora (vibración) y sorda (solo ruido de aire).' }
      ]
    },
    {
      id: 'ia-habla-2', title: 'Reconocimiento del habla: de voz a texto', level: 2, req: ['ia-habla-1'],
      lesson: `
<p>El <b>reconocimiento automático del habla</b> (ASR) convierte audio en texto.</p>
<p><b>Enfoque clásico</b> (por etapas):</p>
<ol>
<li><b>Características</b>: ventanas de ~25 ms cada 10 ms, convertidas en MFCC o espectrograma mel.</li>
<li><b>Modelo acústico</b>: qué fonemas probablemente suenan en cada ventana.</li>
<li><b>Diccionario de pronunciación</b>: cómo se forman las palabras con fonemas.</li>
<li><b>Modelo de lenguaje</b>: qué secuencias de palabras son probables ("vaca" vs "baca" según el contexto).</li>
<li><b>Decodificación</b>: buscar la frase más probable combinando todo.</li>
</ol>
<p><b>Enfoque moderno</b> (de punta a punta): una sola red (transformer o similar) va del espectrograma al texto. Se entrena con miles de horas de audio transcripto. Técnicas: <b>CTC</b> (alinea solo audio y letras sin marcar a mano dónde empieza cada una) y modelos codificador–decodificador (como Whisper). Pueden ser multilingües y traducir.</p>
<p><b>Métrica: tasa de error de palabras</b> (WER):</p>
<p><code>WER = (S + D + I) / N</code></p>
<p>S = sustituciones, D = palabras borradas, I = palabras insertadas, N = palabras de la transcripción correcta. Puede superar 100% si inserta mucho.</p>
<p>Dificultades: ruido, eco, varias personas hablando a la vez, acentos y dialectos poco representados en los datos, palabras técnicas o nombres propios.</p>`,
      exercises: [
        { id: 'ia-habla-2-01', type: 'steps', q: 'Tasa de error de palabras (datos al azar).',
          gen: (R) => {
            const N = R.pick([10, 20, 25, 40, 50]), S = R.int(0, 4), D = R.int(0, 3), I = R.int(0, 3);
            const wer = Math.round(((S + D + I) / N) * 1000) / 10;
            return {
              q: `La transcripción correcta tiene N = ${N} palabras. El sistema cometió S = ${S} sustituciones, D = ${D} borrados e I = ${I} inserciones.`,
              steps: [
                { q: 'Errores totales (S + D + I)', a: S + D + I, tol: 0, explain: `${S} + ${D} + ${I} = ${S + D + I}` },
                { q: 'WER en porcentaje (1 decimal)', a: wer, tol: 0.1, unit: '%', explain: `${S + D + I} / ${N} · 100 = ${wer}%` }
              ]
            };
          },
          hints: ['Se divide por las palabras de la transcripción correcta, no de la del sistema.'],
          explain: 'Un WER de 5% significa 1 palabra mal cada 20. Las personas transcribiendo suelen rondar 4 a 5% en habla conversacional.' },
        { id: 'ia-habla-2-02', type: 'order', q: 'Ordená las etapas de un reconocedor clásico.',
          lines: ['Cortar el audio en ventanas y calcular características (MFCC o mel)', 'Modelo acústico: estimar los fonemas probables', 'Diccionario: armar palabras con fonemas', 'Modelo de lenguaje y decodificación: elegir la frase más probable'],
          distractors: ['Pasar el audio a JPEG'],
          explain: 'Los sistemas modernos de punta a punta juntan todo en una red, pero siguen haciendo implícitamente estos pasos.' },
        { id: 'ia-habla-2-03', type: 'mc', q: 'El sistema duda entre "vaya" y "valla", que en el Río de la Plata suenan igual. ¿Qué parte ayuda a elegir bien en "¡qué ___ alta que pusieron en la cancha!"?',
          options: [
            { t: 'El modelo de lenguaje: según el contexto, "valla" es mucho más probable.', ok: true, why: 'Suenan igual (yeísmo y b/v); solo el contexto las distingue.' },
            { t: 'El modelo acústico.', ok: false, why: 'Acústicamente son idénticas.' },
            { t: 'La frecuencia de muestreo.', ok: false, why: 'No ayuda a distinguir homófonos.' },
            { t: 'Nada: es imposible.', ok: false, why: 'El contexto resuelve la mayoría de los casos.' }
          ],
          explain: 'Los homófonos (mismo sonido, distinta escritura) se resuelven con conocimiento del lenguaje, no del sonido.' },
        { id: 'ia-habla-2-04', type: 'tf', q: 'Marcá verdadero o falso.',
          statements: [
            { t: 'Un WER puede ser mayor que 100%.', ok: true, why: 'Si el sistema inserta muchas palabras que no se dijeron.' },
            { t: 'Un reconocedor entrenado casi solo con acentos de un país puede andar peor con otros acentos.', ok: true, why: 'Es un sesgo de datos.' },
            { t: 'CTC sirve para entrenar sin marcar a mano en qué milisegundo empieza cada letra.', ok: true, why: 'Considera todas las alineaciones posibles.' },
            { t: 'El ruido de fondo no afecta a los sistemas modernos.', ok: false, why: 'Son más robustos, pero el ruido y el eco siguen subiendo el error.' }
          ],
          explain: 'Evaluar con audio parecido al de uso real (tu acento, tu ambiente) es la única forma de saber cómo va a andar.' },
        { id: 'ia-habla-2-05', type: 'classify', q: '¿Qué tipo de error de transcripción es? Correcto: "mañana tengo parcial de redes".',
          cats: ['Sustitución', 'Borrado', 'Inserción'],
          items: [
            { t: '"mañana tengo parcial de"', c: 1, why: 'Falta "redes".' },
            { t: '"mañana tengo parcial de redes este"', c: 2, why: 'Agregó "este".' },
            { t: '"mañana tengo parcial de reses"', c: 0, why: 'Cambió "redes" por "reses".' },
            { t: '"mañana vengo parcial de redes"', c: 0, why: 'Cambió "tengo" por "vengo".' }
          ],
          explain: 'El WER suma los tres tipos y los divide por la cantidad de palabras correctas (acá, 5).' }
      ]
    },
    {
      id: 'ia-habla-3', title: 'Síntesis del habla: de texto a voz', level: 2, req: ['ia-habla-1'],
      lesson: `
<p>La <b>síntesis de voz</b> (TTS, text to speech) hace el camino inverso. Etapas típicas:</p>
<ol>
<li><b>Normalización del texto</b>: "Dr. Pérez, 15/11, $2.500" → "doctor Pérez, quince de noviembre, dos mil quinientos pesos". Es más difícil de lo que parece ("1/2" ¿es "un medio" o "uno de febrero"?).</li>
<li><b>Grafema a fonema</b> (G2P): de letras a sonidos ("hielo", "guerra", "pingüino").</li>
<li><b>Prosodia</b>: dónde van las pausas, qué palabras se acentúan, la entonación (pregunta, afirmación, emoción). Sin prosodia la voz suena robótica.</li>
<li><b>Modelo acústico</b>: genera un espectrograma mel a partir de los fonemas y la prosodia.</li>
<li><b>Vocoder</b>: convierte el espectrograma en la onda de audio.</li>
</ol>
<p>Antes se usaba <b>síntesis concatenativa</b> (pegar pedacitos grabados de una persona): natural en partes, con saltos en las uniones. Hoy la <b>síntesis neural</b> genera voces muy naturales y con emoción.</p>
<p><b>Clonación de voz</b>: con unos segundos de audio se puede imitar la voz de alguien. Usos buenos: devolverle la voz a personas que la pierden (ELA, cirugías), accesibilidad, doblaje. Riesgos: estafas telefónicas ("mamá, me robaron, transferime"), desinformación. Defensa: desconfiar de pedidos urgentes de dinero por audio, verificar por otro canal, acordar una palabra clave familiar.</p>`,
      exercises: [
        { id: 'ia-habla-3-01', type: 'order', q: 'Ordená las etapas de un sistema de texto a voz.',
          lines: ['Normalizar el texto (números, abreviaturas, símbolos)', 'Convertir letras en fonemas', 'Decidir la prosodia: pausas, acentos y entonación', 'Generar el espectrograma mel con el modelo acústico', 'Convertir el espectrograma en onda con el vocoder'],
          explain: 'Los sistemas neurales más nuevos fusionan varias etapas, pero la normalización sigue siendo clave para leer bien números y siglas.' },
        { id: 'ia-habla-3-02', type: 'mc', q: '¿Cómo debería leer un TTS el texto "El 1/2 de la clase aprobó"?',
          options: [
            { t: '"La mitad de la clase aprobó" o "un medio de la clase": por el contexto es una fracción, no una fecha.', ok: true, why: 'Normalizar requiere entender el contexto.' },
            { t: '"El uno de febrero de la clase aprobó".', ok: false, why: 'En este contexto no es una fecha.' },
            { t: '"El uno barra dos".', ok: false, why: 'Es una lectura literal que nadie usaría.' },
            { t: 'Saltear el número.', ok: false, why: 'Se pierde información.' }
          ],
          explain: 'La normalización del texto es un problema de lenguaje, no de sonido: por eso los modelos de lenguaje ayudan mucho en TTS.' },
        { id: 'ia-habla-3-03', type: 'match', q: 'Uní cada parte del TTS con lo que resuelve.',
          pairs: [
            { l: 'Normalización', r: '"$2.500" → "dos mil quinientos pesos"' },
            { l: 'G2P', r: '"guerra" se pronuncia sin la "u"' },
            { l: 'Prosodia', r: 'Que una pregunta suene a pregunta' },
            { l: 'Vocoder', r: 'Pasar del espectrograma a la onda' }
          ],
          explain: 'Una voz natural necesita las cuatro: si falla la prosodia, suena robótica aunque cada sonido sea perfecto.' },
        { id: 'ia-habla-3-04', type: 'mc', q: 'Te llega un audio con la voz de un familiar pidiéndote que le transfieras dinero urgente porque perdió el celular. ¿Qué hacés?',
          options: [
            { t: 'Corto y lo llamo yo a su número de siempre (o a alguien cercano) para verificar antes de hacer nada.', ok: true, why: 'Con unos segundos de audio se puede clonar una voz; verificar por otro canal desarma la estafa.' },
            { t: 'Transfiero: es su voz.', ok: false, why: 'Hoy una voz idéntica no prueba quién habla.' },
            { t: 'Le pido que repita lo que dijo.', ok: false, why: 'Un sistema de clonación puede repetir o decir cualquier cosa.' },
            { t: 'Le mando mis datos bancarios para que él transfiera.', ok: false, why: 'Es justamente lo que busca una estafa.' }
          ],
          explain: 'Urgencia + pedido de dinero + canal inusual = señal de alerta. Una palabra clave familiar acordada de antemano ayuda mucho.' },
        { id: 'ia-habla-3-05', type: 'tf', q: 'Marcá verdadero o falso.',
          statements: [
            { t: 'La síntesis concatenativa pega fragmentos grabados de una persona real.', ok: true, why: 'Por eso tenía saltos en las uniones.' },
            { t: 'La clonación de voz puede devolverle "su" voz a alguien que la perdió por una enfermedad.', ok: true, why: 'Es uno de los usos más valiosos.' },
            { t: 'Sin prosodia, un TTS suena natural igual.', ok: false, why: 'Suena monótono y robótico.' },
            { t: 'Un TTS necesita saber que "h" no suena en español.', ok: true, why: 'Es parte del paso de letras a fonemas.' }
          ],
          explain: 'La misma tecnología sirve para accesibilidad y para estafas: el contexto de uso es lo que importa.' }
      ]
    },
    {
      id: 'ia-habla-4', title: 'Hablantes, asistentes de voz y privacidad', level: 3, req: ['ia-habla-2'],
      lesson: `
<p>Además de "qué se dijo", el habla trae otra información:</p>
<ul>
<li><b>Detección de actividad de voz</b> (VAD): ¿hay alguien hablando o es ruido/silencio? Ahorra cálculo y sirve para cortar la grabación.</li>
<li><b>Palabra de activación</b> (wake word, "Ok…", "Alexa"): un modelo chiquito que corre siempre en el dispositivo escuchando solo esa palabra. Recién ahí se activa el reconocimiento completo.</li>
<li><b>Verificación de hablante</b>: ¿es esta persona quien dice ser? (1 contra 1, como desbloquear con la voz).</li>
<li><b>Identificación de hablante</b>: ¿quién de este grupo está hablando? (1 contra muchos).</li>
<li><b>Diarización</b>: "¿quién habló cuándo?" en una grabación con varias personas (actas de reuniones).</li>
<li>Reconocimiento de emoción (con resultados poco confiables y riesgos éticos).</li>
</ul>
<p>Un <b>asistente de voz</b> encadena: palabra de activación → ASR → entender la intención (con un modelo de lenguaje) → ejecutar la acción → TTS para responder.</p>
<p><b>Privacidad</b>: la voz es un dato biométrico (identifica a una persona). Conviene saber si el audio se procesa en el dispositivo o en la nube, si se guarda y quién lo escucha. Las <b>falsas activaciones</b> pueden grabar conversaciones privadas.</p>`,
      exercises: [
        { id: 'ia-habla-4-01', type: 'classify', q: '¿Qué tarea es?',
          cats: ['Verificación', 'Identificación', 'Diarización'],
          items: [
            { t: 'Desbloquear el banco por teléfono diciendo una frase con tu voz', c: 0, why: 'Confirma si sos quien decís ser.' },
            { t: 'Generar el acta de una reunión indicando qué dijo cada participante y cuándo', c: 2, why: 'Quién habló cuándo.' },
            { t: 'Saber cuál de los 5 integrantes de la familia le habla al parlante', c: 1, why: 'Elegir una persona entre varias conocidas.' },
            { t: 'Separar en un podcast los turnos del conductor y del invitado', c: 2, why: 'Segmentar por hablante a lo largo del tiempo.' }
          ],
          explain: 'Verificación = 1 contra 1. Identificación = 1 contra N. Diarización = repartir el tiempo entre hablantes.' },
        { id: 'ia-habla-4-02', type: 'order', q: 'Ordená lo que hace un asistente de voz cuando decís "Ok, poné una alarma a las 7".',
          lines: ['El detector de palabra de activación reconoce "Ok"', 'El reconocedor convierte el resto del audio en texto', 'Un modelo entiende la intención: crear alarma, hora 7:00', 'Se ejecuta la acción en el celular', 'La síntesis de voz responde "Listo, alarma a las 7"'],
          explain: 'Junta todo lo de esta materia: activación, ASR, lenguaje y TTS.' },
        { id: 'ia-habla-4-03', type: 'mc', q: '¿Por qué la detección de la palabra de activación corre en el dispositivo y no en la nube?',
          options: [
            { t: 'Para no mandar todo el audio de tu casa a un servidor: solo se envía (si hace falta) lo que viene después de la palabra.', ok: true, why: 'Es más privado, más rápido y gasta menos datos.' },
            { t: 'Porque en la nube no hay modelos de voz.', ok: false, why: 'Hay, y muy grandes.' },
            { t: 'Porque es más preciso que cualquier otro modelo.', ok: false, why: 'Es un modelo chico, justamente para correr siempre con poca energía.' },
            { t: 'No hay razón.', ok: false, why: 'Privacidad, latencia y consumo son razones fuertes.' }
          ],
          explain: 'Igual pueden ocurrir falsas activaciones; conviene revisar la configuración y el historial de grabaciones.' },
        { id: 'ia-habla-4-04', type: 'tf', q: 'Marcá verdadero o falso.',
          statements: [
            { t: 'La voz es un dato biométrico: puede identificar a una persona.', ok: true, why: 'Por eso se usa para verificación y requiere cuidado de privacidad.' },
            { t: 'La verificación por voz es inmune a voces clonadas.', ok: false, why: 'Las voces sintéticas pueden engañar a sistemas que no detectan falsificaciones.' },
            { t: 'La detección de actividad de voz ayuda a no procesar silencios.', ok: true, why: 'Ahorra cálculo y mejora el reconocimiento.' },
            { t: 'Los sistemas que dicen detectar emociones por la voz son totalmente confiables.', ok: false, why: 'Las emociones se expresan distinto según la persona y la cultura; los resultados son poco confiables.' }
          ],
          explain: 'El habla transmite identidad y estado, y eso trae usos útiles y riesgos de privacidad.' },
        { id: 'ia-habla-4-05', type: 'match', q: 'Uní cada tecnología con un uso.',
          pairs: [
            { l: 'VAD', r: 'Saber cuándo alguien empieza y termina de hablar' },
            { l: 'Palabra de activación', r: 'Despertar al parlante inteligente' },
            { l: 'Diarización', r: 'Actas de reuniones con quién dijo qué' },
            { l: 'Subtitulado automático', r: 'Accesibilidad para personas sordas' }
          ],
          explain: 'Muchas de estas tecnologías ya están en el celular: dictado, subtítulos en vivo, asistentes.' }
      ]
    }
  ],
  exam: { title: 'Simulacro de procesamiento del habla', minutes: 25, pick: 10, types: ['mc', 'tf', 'classify', 'match', 'steps', 'order'], note: 'Incluye cálculo de WER con datos nuevos cada vez.' }
});
