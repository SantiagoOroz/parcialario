/* Aprender a aprender: la ciencia de estudiar bien. Es la materia "llave": todo lo demás se aprende mejor con esto.
   Árbol: memoria → (recuperación) y (espaciado) → intercalado y elaboración → ilusión de competencia → plan propio */
UTN.addSubject({
  id: 'apr-meta',
  name: 'Aprender a aprender',
  short: 'Aprender',
  color: 'apr',
  blurb: 'Cómo funciona la memoria y qué técnicas de estudio tienen evidencia: recuperación, espaciado, intercalado, elaboración y cómo no engañarte.',
  stages: [
    {
      id: 'apr-1', title: 'Cómo funciona la memoria', level: 1, req: [],
      lesson: `
<p>Aprender no es "guardar" información: es <b>cambiar tu cerebro</b> para que después puedas <b>recuperarla</b>. Pasa en tres momentos:</p>
<ol>
<li><b>Codificar</b>: le prestás atención a algo y lo conectás con lo que ya sabés. Sin atención no entra.</li>
<li><b>Consolidar</b>: en las horas y días siguientes (sobre todo <b>durmiendo</b>) el recuerdo se estabiliza.</li>
<li><b>Recuperar</b>: lo traés de vuelta cuando lo necesitás. Cada vez que lo recuperás, el recuerdo se vuelve más fuerte.</li>
</ol>
<p>La <b>memoria de trabajo</b> (lo que tenés "en la cabeza" ahora) es chica: unas 4 cosas a la vez. Por eso un tema nuevo cansa: si te tiran 10 ideas juntas, se pierden. La <b>memoria a largo plazo</b>, en cambio, es casi ilimitada.</p>
<p>La <b>curva del olvido</b> (Ebbinghaus, 1885): sin repasar, en un día podés perder más de la mitad de lo que estudiaste. Cada repaso a tiempo hace que la curva caiga más lento.</p>
<p>Idea central: <b>olvidar es normal</b>, no es que seas malo. Lo que importa es volver a tiempo.</p>`,
      exercises: [
        { id: 'apr-1-01', type: 'order', q: 'Ordená las etapas por las que pasa un recuerdo.',
          lines: ['Prestás atención y lo conectás con algo que sabés (codificar)', 'Se estabiliza en las horas siguientes, sobre todo al dormir (consolidar)', 'Lo traés de vuelta cuando lo necesitás (recuperar)'],
          distractors: ['Lo subrayás con resaltador y queda guardado'],
          explain: 'Subrayar no garantiza nada: sin atención y sin recuperar después, el recuerdo se borra.' },
        { id: 'apr-1-02', type: 'mc', q: '¿Por qué una clase con 15 conceptos nuevos seguidos se olvida casi entera?',
          options: [
            { t: 'Porque la memoria de trabajo maneja pocas cosas a la vez (unas 4) y el resto se pierde antes de codificarse.', ok: true, why: 'Es un cuello de botella: lo que no entra a la memoria de trabajo no llega a largo plazo.' },
            { t: 'Porque la memoria a largo plazo se llena.', ok: false, why: 'La memoria a largo plazo es prácticamente ilimitada.' },
            { t: 'Porque hay gente que nace sin memoria para ciertas materias.', ok: false, why: 'La capacidad cambia mucho con la práctica y con cómo se presenta el tema.' },
            { t: 'Porque no la grabaste.', ok: false, why: 'Volver a ver la grabación sin recuperar activamente ayuda poco.' }
          ],
          explain: 'Por eso las lecciones de esta app son cortas y van seguidas de ejercicios: pocas ideas, y enseguida usarlas.' },
        { id: 'apr-1-03', type: 'tf', q: 'Marcá V o F.',
          statements: [
            { t: 'Dormir bien después de estudiar ayuda a que el recuerdo se consolide.', ok: true, why: 'Durante el sueño el cerebro "repasa" y estabiliza lo aprendido.' },
            { t: 'Si olvidaste algo una semana después, es que no tenés capacidad para ese tema.', ok: false, why: 'Olvidar sin repasar le pasa a todos; la curva del olvido es universal.' },
            { t: 'Cada vez que recuperás un recuerdo, se vuelve más fuerte.', ok: true, why: 'Es el efecto de recuperación: el que más fortalece la memoria.' },
            { t: 'La memoria a largo plazo tiene un límite que se alcanza en la universidad.', ok: false, why: 'No se conoce un límite práctico.' }
          ],
          explain: 'Codificar con atención, dormir y recuperar: esas tres cosas hacen casi todo el trabajo.' },
        { id: 'apr-1-04', type: 'match', q: 'Uní cada concepto con su descripción.',
          pairs: [
            { l: 'Memoria de trabajo', r: 'Lo que sostenés en la cabeza ahora; entran pocas cosas' },
            { l: 'Memoria a largo plazo', r: 'Donde queda lo aprendido; casi sin límite' },
            { l: 'Curva del olvido', r: 'Sin repaso, lo aprendido se pierde rápido al principio' },
            { l: 'Consolidación', r: 'Estabilización del recuerdo después de aprenderlo' }
          ],
          explain: 'Estos cuatro conceptos explican por qué esta app te hace volver a los temas.' },
        { id: 'apr-1-05', type: 'mc', q: 'Estudiaste algo el lunes y no lo repasás nunca. Según la curva del olvido, ¿cuándo perdés más?',
          options: [
            { t: 'En los primeros días: la caída es más fuerte al principio y después se aplana.', ok: true, why: 'La curva es empinada al inicio. Por eso el primer repaso conviene hacerlo pronto (1–2 días).' },
            { t: 'Recién al mes, de golpe.', ok: false, why: 'El olvido es gradual y rápido al principio.' },
            { t: 'Pierde lo mismo cada día, en línea recta.', ok: false, why: 'No es lineal: cae rápido y después más lento.' },
            { t: 'No perdés nada si lo entendiste bien.', ok: false, why: 'Entender ayuda a codificar, pero igual se olvida sin recuperar.' }
          ],
          explain: 'El primer repaso es el más urgente. Los siguientes pueden separarse cada vez más.' },
        { id: 'apr-1-06', type: 'classify', q: '¿Esto ayuda a codificar bien o lo dificulta?',
          cats: ['Ayuda', 'Dificulta'],
          items: [
            { t: 'Estudiar con el celular sonando cada 2 minutos', c: 1, why: 'Cada interrupción vacía la memoria de trabajo.' },
            { t: 'Preguntarte "¿a qué se parece esto que ya sé?"', c: 0, why: 'Conectar con lo conocido es codificar con profundidad.' },
            { t: 'Leer 40 páginas de corrido sin parar', c: 1, why: 'Demasiada información nueva sin pausas para procesar.' },
            { t: 'Hacer un ejemplo propio de cada idea', c: 0, why: 'Generar ejemplos obliga a entender, no solo a leer.' },
            { t: 'Dormir 5 horas antes del parcial para estudiar más', c: 1, why: 'Recortar sueño perjudica la consolidación.' }
          ],
          explain: 'Atención sin interrupciones + conexión con lo que sabés = codificación profunda.' }
      ]
    },
    {
      id: 'apr-2', title: 'Práctica de recuperación: probarte en vez de releer', level: 1, req: ['apr-1'],
      lesson: `
<p>La técnica con más evidencia es la <b>práctica de recuperación</b> (efecto <i>testing</i>): intentar <b>sacar de memoria</b> lo que estudiaste, sin mirar.</p>
<p>Releer y subrayar <b>se sienten</b> productivos porque el texto te resulta familiar, pero <b>reconocer no es recordar</b>. En los experimentos, quienes se prueban recuerdan bastante más una semana después que quienes releen el doble de veces.</p>
<p>Formas de hacerlo:</p>
<ul>
<li><b>Hoja en blanco</b>: cerrá el material y escribí todo lo que te acordás. Después compará y marcá lo que faltó.</li>
<li><b>Preguntas</b>: convertí cada título en una pregunta y respondela sin mirar.</li>
<li><b>Flashcards</b> (tarjetas): pregunta de un lado, respuesta del otro. Decí la respuesta <b>antes</b> de darla vuelta.</li>
<li><b>Ejercicios</b>: resolver sin ver la solución (como en esta app).</li>
</ul>
<p>Equivocarse al recuperar <b>también sirve</b>, siempre que después veas la respuesta correcta: el error marca qué corregir. Y lo que más enseña es fallar estando <b>seguro</b>, porque desarma una idea equivocada.</p>`,
      exercises: [
        { id: 'apr-2-01', type: 'mc', q: 'Tenés 1 hora antes de un parcial. ¿Qué te deja recordando más dentro de una semana?',
          options: [
            { t: '20 min leyendo y 40 min respondiendo preguntas sin mirar, corrigiendo después.', ok: true, why: 'Recuperar es lo que más fortalece la memoria a largo plazo.' },
            { t: 'Releer el resumen tres veces.', ok: false, why: 'Da sensación de dominio (todo te suena) pero rinde poco una semana después.' },
            { t: 'Pasar el resumen en limpio con colores.', ok: false, why: 'Copiar es una tarea casi mecánica: poca recuperación.' },
            { t: 'Mirar un video del tema a velocidad 2x.', ok: false, why: 'Es consumo pasivo, igual que releer.' }
          ],
          explain: 'Dedicá la mayor parte del tiempo a probarte. Leer sirve para la primera pasada y para corregir.' },
        { id: 'apr-2-02', type: 'tf', q: 'Marcá V o F sobre la práctica de recuperación.',
          statements: [
            { t: 'Si al intentar recordar no te sale nada, perdiste el tiempo.', ok: false, why: 'Intentar y después ver la respuesta igual mejora la retención (el intento prepara el terreno).' },
            { t: 'Reconocer una respuesta entre opciones es más fácil que recordarla sin pistas.', ok: true, why: 'Por eso escribir la respuesta libre mide mejor lo que sabés.' },
            { t: 'La sensación de "esto ya me lo sé" al releer es un buen indicador de que lo vas a recordar.', ok: false, why: 'Es la ilusión de fluidez: la familiaridad engaña.' },
            { t: 'Fallar con mucha confianza y ver la corrección es de lo que más enseña.', ok: true, why: 'Se llama efecto de hipercorrección.' }
          ],
          explain: 'Por eso la app te pide marcar confianza: un error "seguro" vuelve antes.' },
        { id: 'apr-2-03', type: 'order', q: 'Ordená una sesión con la técnica de la hoja en blanco.',
          lines: ['Leé o estudiá el tema una vez, con atención', 'Cerrá todo y escribí lo que recordás, sin mirar', 'Abrí el material y compará: marcá lo que faltó o estaba mal', 'Al otro día repetí la hoja en blanco, empezando por lo que faltó'],
          distractors: ['Copiá el texto original en la hoja para tenerlo completo'],
          explain: 'La clave es el paso 2: sacar de memoria. Copiar el texto elimina justamente ese esfuerzo.' },
        { id: 'apr-2-04', type: 'classify', q: '¿Es recuperación activa o estudio pasivo?',
          cats: ['Recuperación activa', 'Pasivo'],
          items: [
            { t: 'Explicarle el tema a un amigo sin apuntes', c: 0, why: 'Tenés que sacarlo de tu memoria.' },
            { t: 'Releer los apuntes', c: 1, why: 'Solo reconocés lo que ya está escrito.' },
            { t: 'Hacer flashcards y responder antes de dar vuelta', c: 0, why: 'Recordás antes de ver.' },
            { t: 'Subrayar el libro', c: 1, why: 'Marca lo importante, pero no lo recuperás.' },
            { t: 'Resolver ejercicios de un parcial viejo sin mirar la solución', c: 0, why: 'Es exactamente lo que vas a hacer en el examen.' },
            { t: 'Escuchar un podcast del tema', c: 1, why: 'Consumo pasivo.' }
          ],
          explain: 'Regla práctica: si no hay un momento en el que tenés que producir la respuesta vos, es pasivo.' },
        { id: 'apr-2-05', type: 'mc', q: 'Un compañero te dice: "Yo releo hasta que me lo sé de memoria". ¿Cuál es el problema?',
          options: [
            { t: 'Confunde familiaridad con recuerdo: el texto le suena, pero sin el texto delante quizá no le sale.', ok: true, why: 'Es la trampa más común del estudio.' },
            { t: 'Ninguno: es la mejor técnica.', ok: false, why: 'La evidencia muestra que rinde menos que probarse.' },
            { t: 'Que debería subrayar además de releer.', ok: false, why: 'Sumar otra técnica pasiva no cambia el problema.' },
            { t: 'Que lee muy despacio.', ok: false, why: 'La velocidad no es el problema; es que no recupera.' }
          ],
          explain: 'La prueba honesta: tapá el material. Si no lo podés decir, no lo sabés todavía.' },
        { id: 'apr-2-06', type: 'match', q: 'Uní cada técnica con cómo se hace.',
          pairs: [
            { l: 'Hoja en blanco', r: 'Escribir todo lo que recordás y después comparar' },
            { l: 'Flashcards', r: 'Pregunta de un lado, respuesta del otro' },
            { l: 'Autopreguntas', r: 'Convertir títulos en preguntas y responderlas' },
            { l: 'Enseñar', r: 'Explicarle a otro sin apuntes' }
          ],
          explain: 'Todas comparten lo mismo: producir la respuesta sin verla.' }
      ]
    },
    {
      id: 'apr-3', title: 'Repaso espaciado: volver a tiempo', level: 1, req: ['apr-1'],
      lesson: `
<p>El <b>efecto de espaciado</b>: lo mismo estudiado en varias sesiones separadas se recuerda mucho mejor que todo junto la noche anterior ("atracón").</p>
<p>El atracón sirve para aprobar mañana y olvidar en una semana. El espaciado sirve para <b>saber</b>.</p>
<p>Un esquema simple de intervalos crecientes: <b>1 día → 3 días → 1 semana → 2 semanas → 1 mes</b>. Si en un repaso fallás, el intervalo vuelve a empezar más corto.</p>
<p>El mejor momento para repasar es <b>cuando estás por olvidarte</b>: cuesta un poco recordar, y ese esfuerzo (una "dificultad deseable") es lo que fortalece el recuerdo. Si repasás cuando todavía está fresquísimo, ganás poco.</p>
<p>Esta app hace esto sola: cada tema tiene un intervalo que crece cuando lo recordás y se acorta cuando fallás (los 📌 <b>Pendientes</b>). Por eso <b>un repaso el mismo día no cuenta</b>: todavía no hubo olvido.</p>`,
      exercises: [
        { id: 'apr-3-01', type: 'mc', q: 'Tenés 6 horas para estudiar un tema para dentro de 3 semanas. ¿Cómo las repartís?',
          options: [
            { t: 'En 5–6 sesiones separadas por días, con intervalos que crecen.', ok: true, why: 'Mismo tiempo total, mucho más recuerdo.' },
            { t: '6 horas seguidas la noche anterior.', ok: false, why: 'Atracón: sirve para el día siguiente y se olvida rápido. Además cansa y quita sueño.' },
            { t: '3 horas hoy y 3 horas mañana, y después nada.', ok: false, why: 'Te quedan casi 3 semanas sin repasar: se olvida antes del examen.' },
            { t: 'Da igual cómo se repartan, lo que importa son las horas.', ok: false, why: 'El reparto importa muchísimo: es uno de los efectos más sólidos de la psicología.' }
          ],
          explain: 'Distribuir el mismo esfuerzo en el tiempo rinde más. Sumá un último repaso 1–2 días antes.' },
        { id: 'apr-3-02', type: 'order', q: 'Ordená los repasos de un esquema de intervalos crecientes.',
          lines: ['1 día después', '3 días después', '1 semana después', '2 semanas después', '1 mes después'],
          explain: 'Cada repaso exitoso permite esperar más. Si fallás, el intervalo se acorta.' },
        { id: 'apr-3-03', type: 'tf', q: 'Marcá V o F.',
          statements: [
            { t: 'Repasar cuando el tema está fresquísimo es lo que más fortalece el recuerdo.', ok: false, why: 'Rinde más repasar cuando te cuesta un poco recordar.' },
            { t: 'Si fallás en un repaso, conviene acortar el intervalo hasta el próximo.', ok: true, why: 'Es lo que hacen todos los sistemas de repaso espaciado.' },
            { t: 'El atracón la noche anterior puede servir para aprobar mañana, pero se olvida rápido.', ok: true, why: 'Rendimiento inmediato ≠ aprendizaje duradero.' },
            { t: 'En esta app, acertar un repaso el mismo día que estudiaste no cuenta como repaso.', ok: true, why: 'Todavía no hubo olvido: no prueba que lo recuerdes.' }
          ],
          explain: 'El espaciado aprovecha el olvido: un poco de esfuerzo al recordar es buena señal.' },
        { id: 'apr-3-04', type: 'steps', q: 'Calculá un plan de repaso. Estudiás un tema el <b>día 0</b> y usás el esquema 1 → 3 → 7 → 14 días entre repasos.',
          steps: [
            { q: '¿Qué día es el primer repaso?', a: 1, tol: 0, explain: 'Día 0 + 1 = día 1.' },
            { q: '¿Y el segundo? (3 días después del primero)', a: 4, tol: 0, explain: '1 + 3 = 4.' },
            { q: '¿Y el tercero? (7 días después del segundo)', a: 11, tol: 0, explain: '4 + 7 = 11.' },
            { q: '¿Y el cuarto? (14 días después del tercero)', a: 25, tol: 0, explain: '11 + 14 = 25. Con 4 repasos cubriste casi un mes.' }
          ],
          explain: 'Cuatro repasos cortos en 25 días sostienen el tema mucho mejor que una sola sesión larga.' },
        { id: 'apr-3-05', type: 'mc', q: '¿Por qué en esta app un tema "visto" no es lo mismo que "dominado"?',
          options: [
            { t: 'Porque haberlo resuelto una vez no prueba que lo recuerdes semanas después; dominado exige repasos espaciados exitosos.', ok: true, why: 'Dominado = recordado 3 veces seguidas con intervalos de al menos 14 días.' },
            { t: 'Porque dominado significa que sacaste 10 en todo.', ok: false, why: 'No es la nota de un día: es el recuerdo a lo largo del tiempo.' },
            { t: 'Porque visto es solo leer la lección.', ok: false, why: 'Visto incluye resolver; lo que falta es el tiempo.' },
            { t: 'No hay diferencia, son nombres distintos.', ok: false, why: 'La diferencia es justamente la idea central de la app.' }
          ],
          explain: 'Saber algo de verdad = poder recuperarlo cuando pasó tiempo.' },
        { id: 'apr-3-06', type: 'classify', q: '¿Es espaciado o atracón?',
          cats: ['Espaciado', 'Atracón'],
          items: [
            { t: '20 minutos de inglés por día durante un mes', c: 0, why: 'Muchas sesiones cortas separadas.' },
            { t: 'Estudiar todo el programa el domingo anterior al final', c: 1, why: 'Todo junto, sin tiempo para olvidar y recuperar.' },
            { t: 'Repasar los pendientes de la app cada mañana', c: 0, why: 'Cada tema vuelve cuando corresponde.' },
            { t: 'Una maratón de 8 horas de videos de un curso', c: 1, why: 'Mucho de golpe: se retiene poco.' }
          ],
          explain: 'Poco y seguido le gana a mucho y junto.' }
      ]
    },
    {
      id: 'apr-4', title: 'Intercalar, elaborar y usar ejemplos', level: 2, req: ['apr-2', 'apr-3'],
      lesson: `
<p>Tres técnicas más, que se combinan con recuperación y espaciado:</p>
<ul>
<li><b>Intercalado</b>: mezclar tipos de problemas (A, C, B, A, B…) en vez de hacer todos los de un tipo seguidos (AAA, BBB). Cuesta más y parece que avanzás menos, pero aprendés a <b>elegir qué herramienta usar</b>, que es lo que pide un examen real. Por eso existe el "repaso mezclado".</li>
<li><b>Elaboración</b>: preguntarte <b>por qué</b> y <b>cómo</b>: "¿por qué funciona esto?", "¿cómo se relaciona con lo otro?". Cada conexión es un camino más para recuperar el recuerdo.</li>
<li><b>Ejemplos concretos y dobles</b>: buscar ejemplos reales de una idea abstracta, y combinar palabras con un dibujo o esquema (<b>codificación dual</b>).</li>
</ul>
<p>Y una que las une: la <b>técnica Feynman</b>. Explicá el tema con palabras simples, como a alguien de 12 años. Donde te trabás o usás jerga sin poder explicarla, ahí está el hueco. Volvé al material, llenalo y explicá de nuevo.</p>
<p><b>Dificultades deseables</b>: muchas de estas técnicas hacen que estudiar se sienta <b>más difícil</b>. Esa dificultad es justamente lo que produce aprendizaje duradero. Si todo se siente fácil, probablemente estás reconociendo, no aprendiendo.</p>`,
      exercises: [
        { id: 'apr-4-01', type: 'mc', q: 'Estudiás para un parcial de física con problemas de MRU, caída libre y plano inclinado. ¿Cómo practicás?',
          options: [
            { t: 'Mezclando problemas de los tres tipos al azar.', ok: true, why: 'Así entrenás a reconocer qué tipo es cada problema, como en el examen.' },
            { t: '10 de MRU, después 10 de caída libre, después 10 de plano inclinado.', ok: false, why: 'Por bloques ya sabés qué fórmula usar antes de leer: no entrenás a elegir.' },
            { t: 'Solo los de plano inclinado porque son los más difíciles.', ok: false, why: 'Te quedan sin practicar los otros y no entrenás a distinguirlos.' },
            { t: 'Leer los problemas resueltos del libro.', ok: false, why: 'Sirve como primer paso, pero no es practicar.' }
          ],
          explain: 'Bloques al principio para aprender cada tipo; intercalado después para dominarlos.' },
        { id: 'apr-4-02', type: 'order', q: 'Ordená los pasos de la técnica Feynman.',
          lines: ['Elegí un tema y escribí su nombre arriba de una hoja', 'Explicalo con palabras simples, como a alguien que no sabe nada', 'Marcá dónde te trabaste o usaste jerga sin poder explicarla', 'Volvé al material a llenar esos huecos', 'Explicalo de nuevo, más simple, con un ejemplo'],
          distractors: ['Copiá la definición del libro tal cual para no equivocarte'],
          explain: 'Copiar la definición esconde los huecos. Simplificar los muestra.' },
        { id: 'apr-4-03', type: 'classify', q: '¿Qué técnica es cada una?',
          cats: ['Intercalado', 'Elaboración', 'Codificación dual'],
          items: [
            { t: 'Preguntarte por qué la inflación baja el poder de compra', c: 1, why: 'Preguntar "por qué" es elaborar.' },
            { t: 'Dibujar el ciclo del agua además de leerlo', c: 2, why: 'Palabras + imagen.' },
            { t: 'Hacer una sesión con ejercicios de 3 materias mezcladas', c: 0, why: 'Mezclar tipos de problemas.' },
            { t: 'Relacionar el interés compuesto con el crecimiento de una población', c: 1, why: 'Conectar ideas de distintos temas.' },
            { t: 'Armar un esquema de flechas de una red', c: 2, why: 'Representación visual del concepto.' }
          ],
          explain: 'Las tres crean más caminos para encontrar el recuerdo después.' },
        { id: 'apr-4-04', type: 'tf', q: 'Marcá V o F.',
          statements: [
            { t: 'Si una técnica hace que estudiar se sienta más difícil, seguro es peor.', ok: false, why: 'Muchas dificultades son "deseables": cuestan más y rinden más.' },
            { t: 'Practicar por bloques da la sensación de avanzar más rápido que intercalar.', ok: true, why: 'Por eso la gente prefiere bloques aunque aprenda menos.' },
            { t: 'Usar jerga que no sabés explicar es una señal de un hueco en tu comprensión.', ok: true, why: 'Es lo que detecta la técnica Feynman.' },
            { t: 'Buscar ejemplos propios de una idea ayuda a entenderla.', ok: true, why: 'Pasar de lo abstracto a lo concreto obliga a entender.' }
          ],
          explain: 'Medí tu estudio por cuánto recordás después, no por lo cómodo que se sintió.' },
        { id: 'apr-4-05', type: 'mc', q: 'Querés entender qué es un "embedding" en IA. ¿Cuál es la pregunta de elaboración más útil?',
          options: [
            { t: '¿Por qué representar palabras como vectores permite medir qué tan parecidas son?', ok: true, why: 'Pregunta por el mecanismo: obliga a conectar con lo que sabés de vectores y distancias.' },
            { t: '¿En qué año se inventó?', ok: false, why: 'Es un dato suelto, no profundiza la comprensión.' },
            { t: '¿Cómo se escribe "embedding"?', ok: false, why: 'No tiene que ver con entender el concepto.' },
            { t: '¿Cuántas páginas tiene el capítulo?', ok: false, why: 'No es una pregunta sobre el tema.' }
          ],
          explain: 'Las preguntas de "por qué" y "cómo" son las que construyen comprensión.' },
        { id: 'apr-4-06', type: 'match', q: 'Uní cada problema de estudio con la técnica que lo ataca.',
          pairs: [
            { l: 'En el examen no sé qué fórmula usar', r: 'Intercalado' },
            { l: 'Me lo sé de memoria pero no lo entiendo', r: 'Elaboración / Feynman' },
            { l: 'Me lo olvido a la semana', r: 'Repaso espaciado' },
            { l: 'Releo y siento que sé, pero en el parcial no me sale', r: 'Práctica de recuperación' }
          ],
          explain: 'Cada técnica resuelve un problema distinto; juntas cubren casi todo.' }
      ]
    },
    {
      id: 'apr-5', title: 'No engañarte: ilusiones, confianza y metacognición', level: 2, req: ['apr-2'],
      lesson: `
<p>La <b>metacognición</b> es saber <b>qué sabés y qué no</b>. Es más difícil de lo que parece, porque el cerebro tiene varias trampas:</p>
<ul>
<li><b>Ilusión de fluidez</b>: algo que leíste hace poco te resulta familiar y creés que lo sabés.</li>
<li><b>Ilusión de comprensión</b>: entendés la explicación de otro, pero no podrías generarla vos.</li>
<li><b>Efecto Dunning–Kruger</b>: cuando sabés muy poco de algo, es fácil sobreestimarte, porque todavía no ves todo lo que te falta.</li>
<li><b>Confundir esfuerzo con aprendizaje</b>: 5 horas sentado no es lo mismo que 5 horas de práctica activa.</li>
</ul>
<p><b>Calibración</b>: estar bien calibrado es que cuando decís "estoy seguro" casi siempre acertás, y cuando decís "dudo" acertás más o menos la mitad. Por eso esta app te pide la confianza antes de verificar y te muestra si estás sobreconfiado.</p>
<p>Antídotos: <b>probarte</b> antes de decidir que algo lo sabés, <b>predecir tu nota</b> antes de un simulacro y compararla, y llevar un <b>cuaderno de errores</b>.</p>`,
      exercises: [
        { id: 'apr-5-01', type: 'match', q: 'Uní cada situación con la trampa que muestra.',
          pairs: [
            { l: 'Leí el apunte ayer y hoy "me suena todo"', r: 'Ilusión de fluidez' },
            { l: 'Entendí perfecto la clase pero no puedo resolver el ejercicio solo', r: 'Ilusión de comprensión' },
            { l: 'Vi dos videos de inversión y ya me siento experto', r: 'Dunning–Kruger' },
            { l: 'Pasé 6 horas en la biblioteca, así que estudié mucho', r: 'Confundir esfuerzo con aprendizaje' }
          ],
          explain: 'Las cuatro tienen el mismo antídoto: probarte sin ayuda.' },
        { id: 'apr-5-02', type: 'mc', q: 'De 20 respuestas que marcaste "seguro", acertaste 11. ¿Qué te dice?',
          options: [
            { t: 'Estás sobreconfiado: tu "seguro" acierta poco más de la mitad; conviene revisar qué tenían en común esos errores.', ok: true, why: 'Bien calibrado, "seguro" debería acertar casi siempre (90% o más).' },
            { t: 'Estás bien calibrado.', ok: false, why: '55% de aciertos con "seguro" es muy bajo.' },
            { t: 'Que tenés que dejar de marcar "seguro".', ok: false, why: 'Lo que hay que mejorar es la calibración, no esconder la confianza.' },
            { t: 'Nada, la confianza no importa.', ok: false, why: 'Es una de las señales más útiles de qué repasar.' }
          ],
          explain: 'Errores con confianza alta = ideas equivocadas firmes. Son los primeros a corregir.' },
        { id: 'apr-5-03', type: 'tf', q: 'Marcá V o F.',
          statements: [
            { t: 'Entender una explicación ajena es lo mismo que poder explicarlo vos.', ok: false, why: 'Es la ilusión de comprensión.' },
            { t: 'Predecir tu nota antes de un simulacro y compararla entrena la metacognición.', ok: true, why: 'Te muestra si te sobreestimás o subestimás.' },
            { t: 'Un cuaderno de errores sirve para ver qué tipo de error repetís.', ok: true, why: 'Patrones de error = qué estudiar.' },
            { t: 'Si estudiaste muchas horas, seguro aprendiste mucho.', ok: false, why: 'Lo que cuenta es qué hiciste en esas horas.' }
          ],
          explain: 'Medir lo que sabés con pruebas, no con sensaciones.' },
        { id: 'apr-5-04', type: 'classify', q: '¿Es un buen indicador de que sabés algo, o puede engañarte?',
          cats: ['Buen indicador', 'Puede engañar'],
          items: [
            { t: 'Lo pude explicar sin mirar una semana después', c: 0, why: 'Recuperación espaciada: la mejor prueba.' },
            { t: 'Me suena cuando lo leo', c: 1, why: 'Familiaridad ≠ recuerdo.' },
            { t: 'Resolví un ejercicio nuevo sin pistas', c: 0, why: 'Transferencia a un caso que no viste.' },
            { t: 'Tengo el resumen muy prolijo', c: 1, why: 'El resumen está en el papel, no necesariamente en tu cabeza.' },
            { t: 'Acerté con "seguro" en un repaso de otro día', c: 0, why: 'Confianza calibrada y espaciado.' }
          ],
          explain: 'Las pruebas honestas: sin mirar, con tiempo de por medio y con casos nuevos.' },
        { id: 'apr-5-05', type: 'mc', q: '¿Qué conviene hacer cuando acertás un ejercicio adivinando?',
          options: [
            { t: 'Marcarlo como "intuición": cuenta menos y el tema vuelve antes, porque no lo sabías.', ok: true, why: 'Un acierto por suerte no es conocimiento.' },
            { t: 'Marcarlo "seguro" para sumar puntos.', ok: false, why: 'Te engañás a vos mismo: el tema no vuelve cuando lo necesitás.' },
            { t: 'Nada, un acierto es un acierto.', ok: false, why: 'El objetivo es saber, no sumar.' },
            { t: 'Saltear ese tema para siempre.', ok: false, why: 'Justamente es un tema que no sabés.' }
          ],
          explain: 'La app es tuya: ser honesto con la confianza es lo que la hace útil.' }
      ]
    },
    {
      id: 'apr-6', title: 'Mi sistema: motivación, metas y constancia', level: 2, req: ['apr-4', 'apr-5'],
      lesson: `
<p>Las técnicas no sirven si no estudiás. Para sostenerlo meses:</p>
<ul>
<li><b>Metas de proceso, no solo de resultado</b>: "20 minutos de repaso por día" depende de vos; "sacar 10" no del todo.</li>
<li><b>Empezar muy chico</b>: la parte más difícil es arrancar. Comprometete a 5 minutos; casi siempre seguís.</li>
<li><b>Implementación de intenciones</b>: "Cuando termine de cenar, abro los pendientes". Atar el hábito a algo que ya hacés.</li>
<li><b>Ambiente</b>: el celular en otra habitación vale más que la fuerza de voluntad.</li>
<li><b>Interés propio</b>: conectar el tema con algo que te importa (tu "porqué"). La curiosidad mejora la memoria.</li>
<li><b>No romper la cadena… pero sin culpa</b>: si fallás un día, el objetivo es no fallar dos seguidos.</li>
</ul>
<p>Un plan semanal sano mezcla: <b>repasos</b> (lo que vence), <b>algo nuevo</b> (poco por día), <b>práctica real</b> en las habilidades, y <b>descanso</b>. Es lo que arma la pantalla 🎯 <b>Hoy</b>.</p>`,
      exercises: [
        { id: 'apr-6-01', type: 'classify', q: '¿Meta de proceso o de resultado?',
          cats: ['Proceso', 'Resultado'],
          items: [
            { t: 'Hacer los pendientes de la app todos los días', c: 0, why: 'Depende solo de lo que hacés.' },
            { t: 'Aprobar Programación II con 8', c: 1, why: 'Depende también del examen y otros factores.' },
            { t: 'Practicar 15 minutos de oratoria tres veces por semana', c: 0, why: 'Acción concreta y controlable.' },
            { t: 'Hablar inglés fluido', c: 1, why: 'Resultado lejano; necesita metas de proceso para llegar.' }
          ],
          explain: 'Las metas de resultado orientan; las de proceso te hacen avanzar.' },
        { id: 'apr-6-02', type: 'mc', q: '¿Cuál es una buena "implementación de intención"?',
          options: [
            { t: '"Cuando me siente en el colectivo a la mañana, hago el repaso rápido."', ok: true, why: 'Tiene un disparador concreto (cuándo y dónde) y una acción chica.' },
            { t: '"Voy a estudiar más."', ok: false, why: 'Demasiado vago: no dice cuándo ni qué.' },
            { t: '"Estudiaré cuando tenga ganas."', ok: false, why: 'Las ganas suelen venir después de empezar, no antes.' },
            { t: '"Este año me pongo las pilas."', ok: false, why: 'Es un deseo, no un plan.' }
          ],
          explain: 'Formato: "Cuando [situación], voy a [acción chica]".' },
        { id: 'apr-6-03', type: 'tf', q: 'Marcá V o F.',
          statements: [
            { t: 'Si perdiste la racha un día, lo importante es no perder dos seguidos.', ok: true, why: 'Un día se recupera; dos empiezan un patrón.' },
            { t: 'Tener el celular a la vista no afecta si no lo tocás.', ok: false, why: 'Hay estudios que muestran que su sola presencia reduce la atención.' },
            { t: 'Comprometerse a solo 5 minutos ayuda a arrancar.', ok: true, why: 'Baja la barrera de entrada.' },
            { t: 'Conviene meter muchos temas nuevos por día para avanzar rápido.', ok: false, why: 'Cada tema nuevo genera repasos futuros: demasiados te ahogan después.' }
          ],
          explain: 'Constancia > intensidad.' },
        { id: 'apr-6-04', type: 'order', q: 'Ordená una sesión de estudio de 30 minutos bien armada.',
          lines: ['Celular en otra habitación y una meta concreta para la sesión', 'Primero los repasos que vencen (recuperación espaciada)', 'Después un tema nuevo: lección corta y ejercicios', 'Cerrar con algo que sabés y anotar qué te costó'],
          distractors: ['Empezar viendo redes 10 minutos para entrar en clima'],
          explain: 'Repasar primero asegura lo que ya ganaste; lo nuevo va con la cabeza todavía fresca.' },
        { id: 'apr-6-05', type: 'essay', q: 'Escribí tu plan: <b>qué</b> querés aprender este mes, <b>por qué</b> te importa, <b>cuándo</b> vas a estudiar (disparador concreto) y <b>qué vas a hacer</b> si un día no podés.',
          rubric: ['Nombra temas concretos', 'Explica un porqué personal', 'Tiene un disparador de cuándo y dónde', 'Prevé qué hacer si falla un día'],
          model: 'Este mes: inglés (presente y pasado) y algoritmos de ordenamiento. Me importa porque quiero leer documentación técnica sin traductor y rendir bien Programación. Cuando termine de cenar, abro la app y hago los pendientes y un tema nuevo (25 minutos, celular en la cocina). Si un día no puedo, hago solo el repaso rápido de 6 ejercicios en el colectivo, y nunca salteo dos días seguidos.',
          explain: 'Un plan escrito con disparador concreto se cumple mucho más que una intención vaga. Copiá tu "porqué" en la pantalla Hoy.' }
      ]
    }
  ]
});
