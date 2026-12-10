/* Física: etapas extra (cinemática y energía en problemas) */
UTN.addStages('cn-fis', 999, [
  {
    id: 'cn-fis-x1',
    title: 'Cinemática: MRU y MRUV con números',
    level: 2,
    lesson: `
<p>La <b>cinemática</b> describe el movimiento sin preguntarse por las fuerzas. Hay dos casos que aparecen siempre en los parciales: el <b>MRU</b> (velocidad constante) y el <b>MRUV</b> (aceleración constante).</p>
<table>
<tr><th>Movimiento</th><th>Ecuaciones</th><th>Clave</th></tr>
<tr><td><b>MRU</b></td><td>x = x<sub>0</sub> + v × t</td><td>La aceleración es 0; la velocidad no cambia.</td></tr>
<tr><td><b>MRUV</b></td><td>v = v<sub>0</sub> + a × t<br>x = x<sub>0</sub> + v<sub>0</sub> × t + 1/2 × a × t<sup>2</sup></td><td>La velocidad cambia lo mismo en cada segundo.</td></tr>
</table>
<ul>
<li>Unidades del SI: posición en <b>m</b>, tiempo en <b>s</b>, velocidad en <b>m/s</b>, aceleración en <b>m/s<sup>2</sup></b>.</li>
<li>Para pasar de km/h a m/s se divide por <b>3,6</b>; para ir de m/s a km/h se multiplica por 3,6.</li>
<li>Si el cuerpo frena, la aceleración es negativa (o se usa su módulo y se resta).</li>
</ul>
<div class="tip">Antes de reemplazar en una fórmula, pasá todo a las mismas unidades. Casi todos los errores de parcial son de unidades, no de física.</div>`,
    exercises: [
      { id: 'cn-fis-x1-01', type: 'mc', q: 'Un colectivo va a <b>90 km/h</b> constantes. ¿Cuál es su velocidad en m/s?',
        options: [
          { t: '25 m/s', ok: true, why: '90 / 3,6 = 25 m/s.' },
          { t: '324 m/s', ok: false, why: 'Multiplicaste por 3,6 en vez de dividir. Para pasar de km/h a m/s se divide.' },
          { t: '90 m/s', ok: false, why: 'Los km/h y los m/s no son lo mismo: falta la conversión.' },
          { t: '15 m/s', ok: false, why: 'Eso sería dividir por 6; el factor correcto es 3,6.' }
        ],
        hints: ['1 m/s equivale a 3,6 km/h.'],
        explain: '1 km/h = 1000 m / 3600 s = 1/3,6 m/s. Entonces 90 km/h = 90 / 3,6 = 25 m/s.' },

      { id: 'cn-fis-x1-02', type: 'tf', q: 'Marcá V o F sobre MRU y MRUV.',
        statements: [
          { t: 'En un MRU la aceleración es cero.', ok: true, why: 'Velocidad constante significa que no hay cambio de velocidad, o sea a = 0.' },
          { t: 'En un MRUV la velocidad permanece constante.', ok: false, why: 'Lo que permanece constante es la aceleración; la velocidad cambia.' },
          { t: 'Una piedra en caída libre (sin rozamiento) es un MRUV con a = g.', ok: true, why: 'Cae con aceleración constante g, cerca de 9,8 m/s².' },
          { t: 'El gráfico posición-tiempo de un MRU es una recta.', ok: true, why: 'x = x0 + v·t es una función lineal del tiempo.' },
          { t: 'Si una velocidad es negativa, el cuerpo está quieto.', ok: false, why: 'El signo solo indica el sentido del movimiento; estar quieto es v = 0.' }
        ],
        hints: ['Pensá qué es lo que se mantiene constante en cada movimiento.'],
        explain: 'MRU: v constante. MRUV: a constante. El signo de la velocidad marca el sentido, no si hay o no movimiento.' },

      { id: 'cn-fis-x1-03', type: 'steps',
        q: 'Un auto viaja en una ruta recta a <b>72 km/h</b> constantes durante <b>15 minutos</b>.',
        steps: [
          { q: '¿Cuál es su velocidad en m/s?', a: 20, tol: 0, unit: 'm/s', hint: 'Dividí por 3,6.', explain: '72 / 3,6 = 20 m/s.' },
          { q: '¿Cuántos segundos son 15 minutos?', a: 900, tol: 0, unit: 's', hint: '1 min = 60 s.', explain: '15 × 60 = 900 s.' },
          { q: '¿Qué distancia recorre, en metros?', a: 18000, tol: 0, unit: 'm', hint: 'En MRU, d = v × t.', explain: 'd = 20 m/s × 900 s = 18000 m.' },
          { q: '¿Cuántos kilómetros son?', a: 18, tol: 0, unit: 'km', hint: 'Dividí por 1000.', explain: '18000 m = 18 km. Chequeo: 72 km/h × 0,25 h = 18 km.' }
        ],
        hints: ['Convertí todo al SI antes de usar d = v × t.'],
        explain: 'MRU: la distancia es velocidad por tiempo, siempre que ambas estén en unidades compatibles.' },

      { id: 'cn-fis-x1-04', type: 'steps',
        q: 'Un ciclista parte del <b>reposo</b> y acelera de forma constante a <b>2,5 m/s<sup>2</sup></b> durante <b>8 s</b> (MRUV).',
        steps: [
          { q: '¿Qué velocidad alcanza a los 8 s?', a: 20, tol: 0, unit: 'm/s', hint: 'v = v0 + a × t, con v0 = 0.', explain: 'v = 0 + 2,5 × 8 = 20 m/s.' },
          { q: '¿Qué distancia recorrió en esos 8 s?', a: 80, tol: 0, unit: 'm', hint: 'x = 1/2 × a × t² cuando parte del reposo.', explain: 'x = 0,5 × 2,5 × 8² = 0,5 × 2,5 × 64 = 80 m.' },
          { q: '¿Cuánto tarda en recorrer los primeros 50 m? (en s, con dos decimales)', a: 6.32, tol: 0.02, unit: 's', hint: '50 = 1,25 × t². Despejá t.', explain: '50 = 0,5 × 2,5 × t² → t² = 40 → t ≈ 6,32 s.' }
        ],
        hints: ['Parte del reposo: v0 = 0 y x0 = 0.'],
        explain: 'Con v0 = 0, las ecuaciones se simplifican: v = a·t y x = 1/2·a·t².' },

      { id: 'cn-fis-x1-05', type: 'fill', lang: 'plain', q: 'Completá las ecuaciones del MRUV (con x<sub>0</sub> = 0).',
        code: `v = v0 + [[0]] * t\nx = v0 * t + 1/2 * a * t[[1]]`,
        blanks: [
          { a: ['a'], hint: 'la magnitud que mide cuánto cambia la velocidad por segundo' },
          { a: ['^2', '**2', '²', '2'], hint: 'el tiempo va elevado a...' }
        ],
        hints: ['La velocidad cambia en proporción al tiempo transcurrido.'],
        explain: 'v = v0 + a·t y x = v0·t + 1/2·a·t². El tiempo está al cuadrado en la posición.' },

      { id: 'cn-fis-x1-06', type: 'match', q: 'Uní cada expresión con lo que calcula o con su unidad.',
        pairs: [
          { l: 'v = Δx / t', r: 'Velocidad media, en m/s' },
          { l: 'a = Δv / t', r: 'Aceleración, en m/s²' },
          { l: 'x = x0 + v·t', r: 'Posición en un MRU' },
          { l: 'v = v0 + a·t', r: 'Velocidad en un MRUV' }
        ],
        hints: ['Fijate en las unidades: la aceleración lleva el tiempo al cuadrado.'],
        explain: 'Cada fórmula describe una magnitud distinta. Reconocer qué calcula cada una evita elegir la ecuación equivocada.' },

      { id: 'cn-fis-x1-07', type: 'steps',
        q: 'Un auto va a <b>20 m/s</b> y frena con aceleración constante de <b>-4 m/s<sup>2</sup></b> hasta detenerse.',
        steps: [
          { q: '¿Cuánto tarda en detenerse?', a: 5, tol: 0, unit: 's', hint: '0 = v0 + a × t. Despejá t.', explain: 't = (0 - 20) / (-4) = 5 s.' },
          { q: '¿Qué distancia recorre hasta detenerse?', a: 50, tol: 0, unit: 'm', hint: 'x = v0·t + 1/2·a·t².', explain: 'x = 20 × 5 + 0,5 × (-4) × 25 = 100 - 50 = 50 m.' },
          { q: 'Si la velocidad inicial fuera el doble (40 m/s) con la misma frenada, ¿cuántos metros necesitaría?', a: 200, tol: 0, unit: 'm', hint: 'Usá x = v0² / (2·|a|).', explain: 'x = 1600 / 8 = 200 m: cuatro veces más. La distancia de frenado crece con el cuadrado de la velocidad.' }
        ],
        hints: ['Cuando se detiene, la velocidad final es 0.'],
        explain: 'Por eso es tan peligroso exceder la velocidad: duplicarla cuadruplica la distancia de frenado.' }
    ]
  },
  {
    id: 'cn-fis-x2',
    title: 'Energía: problemas de cinética, potencial y conservación',
    level: 3,
    lesson: `
<p>La energía permite resolver problemas sin pensar en el tiempo: solo importa el estado inicial y el final. Las tres fórmulas básicas:</p>
<table>
<tr><th>Energía</th><th>Fórmula</th><th>Unidad</th></tr>
<tr><td>Cinética</td><td>E<sub>c</sub> = 1/2 × m × v<sup>2</sup></td><td>Joule (J)</td></tr>
<tr><td>Potencial gravitatoria</td><td>E<sub>p</sub> = m × g × h</td><td>Joule (J)</td></tr>
<tr><td>Mecánica</td><td>E<sub>m</sub> = E<sub>c</sub> + E<sub>p</sub></td><td>Joule (J)</td></tr>
</table>
<p><b>Método para problemas de conservación</b> (sin rozamiento): E<sub>m</sub> inicial = E<sub>m</sub> final. Así, una piedra que cae desde una altura h llega al piso con v = √(2·g·h), sin importar su masa.</p>
<ul>
<li>La masa va en <b>kg</b>, la altura en <b>m</b>, la velocidad en <b>m/s</b>.</li>
<li>Con rozamiento, parte de la energía mecánica se transforma en calor: la mecánica final es menor.</li>
<li>El trabajo de la fuerza neta es igual a la variación de la energía cinética.</li>
</ul>
<div class="tip">En los enunciados se usa g = 10 m/s² para simplificar, o g = 9,8 m/s² cuando se pide precisión. Leé qué valor pide el enunciado.</div>`,
    exercises: [
      { id: 'cn-fis-x2-01', type: 'mc', q: 'Una pelota de <b>2 kg</b> se mueve a <b>3 m/s</b>. ¿Cuál es su energía cinética?',
        options: [
          { t: '9 J', ok: true, why: 'Ec = 1/2 × 2 × 3² = 1 × 9 = 9 J.' },
          { t: '18 J', ok: false, why: 'Olvidaste el 1/2: m × v² daría 18 J.' },
          { t: '6 J', ok: false, why: 'Hiciste m × v sin elevar al cuadrado la velocidad (y sin el 1/2).' },
          { t: '3 J', ok: false, why: 'No coincide con ninguna combinación correcta de la fórmula.' }
        ],
        hints: ['Elevá la velocidad al cuadrado antes de multiplicar.'],
        explain: 'Ec = 1/2 · m · v² = 0,5 × 2 × 9 = 9 J.' },

      { id: 'cn-fis-x2-02', type: 'steps',
        q: 'Una piedra de <b>0,5 kg</b> se suelta desde el borde de un edificio de <b>10 m</b> de altura (sin rozamiento, g = 10 m/s<sup>2</sup>).',
        steps: [
          { q: '¿Cuál es su energía potencial arriba?', a: 50, tol: 0, unit: 'J', hint: 'Ep = m × g × h.', explain: 'Ep = 0,5 × 10 × 10 = 50 J.' },
          { q: '¿Cuál es su energía cinética justo antes de tocar el piso?', a: 50, tol: 0, unit: 'J', hint: 'Toda la potencial se convirtió en cinética.', explain: 'Em se conserva: Ec final = Ep inicial = 50 J.' },
          { q: '¿Con qué velocidad llega al piso? (dos decimales)', a: 14.14, tol: 0.02, unit: 'm/s', hint: '50 = 1/2 × 0,5 × v². Despejá v.', explain: 'v² = 2 × 50 / 0,5 = 200 → v = √200 ≈ 14,14 m/s.' }
        ],
        hints: ['Sin rozamiento, la energía mecánica se conserva.'],
        explain: 'Toda la energía potencial inicial pasa a cinética. Notá que la velocidad final no depende de la masa: v = √(2·g·h).' },

      { id: 'cn-fis-x2-03', type: 'steps',
        q: 'Un ciclista con su bici tiene una masa total de <b>80 kg</b> y va a <b>36 km/h</b>. Frena hasta quedar a <b>5 m/s</b>.',
        steps: [
          { q: '¿Cuál es su velocidad inicial en m/s?', a: 10, tol: 0, unit: 'm/s', hint: 'Dividí por 3,6.', explain: '36 / 3,6 = 10 m/s.' },
          { q: '¿Cuál es su energía cinética inicial?', a: 4000, tol: 0, unit: 'J', hint: 'Ec = 1/2 × m × v².', explain: 'Ec = 0,5 × 80 × 100 = 4000 J.' },
          { q: '¿Cuál es su energía cinética a 5 m/s?', a: 1000, tol: 0, unit: 'J', hint: 'Mismo cálculo con v = 5.', explain: 'Ec = 0,5 × 80 × 25 = 1000 J.' },
          { q: '¿Qué trabajo hicieron los frenos (energía que se perdió como calor)?', a: 3000, tol: 0, unit: 'J', hint: 'Es la diferencia de energía cinética.', explain: 'W = 4000 - 1000 = 3000 J. Al reducir la velocidad a la mitad, la energía cinética baja a la cuarta parte.' }
        ],
        hints: ['El trabajo de los frenos es igual a la energía cinética que se pierde.'],
        explain: 'El trabajo neto es igual a la variación de energía cinética. Esa energía no desaparece: se disipa como calor en los frenos.' },

      { id: 'cn-fis-x2-04', type: 'tf', q: 'Marcá V o F sobre energía.',
        statements: [
          { t: 'La energía se mide en Joules (J).', ok: true, why: '1 J = 1 N · m = 1 kg · m²/s².' },
          { t: 'Si se duplica la masa y la velocidad queda igual, la energía cinética se duplica.', ok: true, why: 'Ec es proporcional a la masa.' },
          { t: 'La energía potencial gravitatoria depende de la altura elegida como referencia.', ok: true, why: 'Se define respecto de un nivel cero, por ejemplo el piso.' },
          { t: 'Con rozamiento, la energía total del universo disminuye.', ok: false, why: 'La energía total se conserva; solo la mecánica baja porque se transforma en calor.' },
          { t: 'Un objeto quieto no puede tener energía mecánica.', ok: false, why: 'Quieto y en altura tiene energía potencial.' }
        ],
        hints: ['Distinguí energía mecánica de energía total.'],
        explain: 'La energía total siempre se conserva. La mecánica se conserva solo si no hay rozamiento ni otras fuerzas disipativas.' },

      { id: 'cn-fis-x2-05', type: 'classify', q: 'Clasificá cada situación según el tipo de energía que predomina.', cats: ['Predomina cinética', 'Predomina potencial'],
        items: [
          { t: 'Un auto circulando a 100 km/h por la ruta', c: 0, why: 'Tiene energía por su movimiento.' },
          { t: 'Un libro sobre el estante más alto de la biblioteca', c: 1, why: 'Está quieto pero a gran altura.' },
          { t: 'Una pelota en el punto más alto de su trayectoria (instante en que se detiene)', c: 1, why: 'Su velocidad vertical es nula, toda la energía es potencial.' },
          { t: 'Un patinador al pie de una rampa, a máxima velocidad', c: 0, why: 'Su altura es mínima y su velocidad máxima.' },
          { t: 'Agua almacenada en un tanque elevado', c: 1, why: 'Su energía depende de la altura a la que está.' },
          { t: 'Un tren en movimiento sobre terreno plano', c: 0, why: 'La altura no cambia; la energía relevante es la de movimiento.' }
        ],
        hints: ['Preguntate: ¿lo que importa es qué tan rápido va o qué tan alto está?'],
        explain: 'En una caída, la energía pasa de potencial a cinética: arriba predomina la potencial; abajo, la cinética.' },

      { id: 'cn-fis-x2-06', type: 'order', lang: 'plain', q: 'Ordená los pasos para resolver un problema de conservación de la energía mecánica. Descartá lo que no corresponde.',
        lines: [
          'Elegir el nivel de referencia (h = 0)',
          'Pasar todos los datos a unidades del SI',
          'Escribir Em inicial = Ec + Ep del estado inicial',
          'Igualar con Em final = Ec + Ep del estado final',
          'Despejar la incógnita y verificar las unidades'
        ],
        distractors: ['Sumar la masa a la velocidad', 'Usar siempre g = 100'],
        hints: ['Primero se define el marco y los datos; recién después se plantea la ecuación.'],
        explain: 'Referencia, unidades, estado inicial, igualdad con el final y despeje. Se puede usar g = 10 o 9,8 según el enunciado.' },

      { id: 'cn-fis-x2-07', type: 'fill', lang: 'js', q: 'Completá la función que calcula la energía cinética y la potencial (g = 9,8).',
        code: `function energiaCinetica(m, v) {\n    return [[0]] * m * v * v;\n}\nfunction energiaPotencial(m, h) {\n    return m * [[1]] * h;\n}`,
        blanks: [
          { a: ['0.5', '0,5', '1/2'], hint: 'la mitad' },
          { a: ['9.8', '9,8', 'g'], hint: 'aceleración de la gravedad' }
        ],
        hints: ['Ec = 1/2 · m · v² y Ep = m · g · h.'],
        explain: 'Con m = 2 kg, v = 3 m/s: Ec = 9 J. Con m = 2 kg y h = 1,5 m: Ep = 2 × 9,8 × 1,5 = 29,4 J.' }
    ]
  }
]);
