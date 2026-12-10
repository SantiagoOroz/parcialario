/* Electrónica: etapas extra (Ohm/divisor con números y código de colores) */
UTN.addStages('tec-elec', 999, [
  {
    id: 'tec-elec-x1',
    title: 'Ohm, serie, paralelo y divisor de tensión',
    level: 2,
    lesson: `
<p>Tres herramientas resuelven la mayoría de los circuitos simples con resistencias.</p>
<table>
<tr><th>Concepto</th><th>Fórmula</th><th>Cuándo se usa</th></tr>
<tr><td><b>Ley de Ohm</b></td><td>V = I × R</td><td>Relaciona tensión, corriente y resistencia.</td></tr>
<tr><td><b>Serie</b></td><td>R<sub>t</sub> = R<sub>1</sub> + R<sub>2</sub></td><td>La misma corriente pasa por ambas.</td></tr>
<tr><td><b>Paralelo (2 resistencias)</b></td><td>R<sub>t</sub> = (R<sub>1</sub> × R<sub>2</sub>) / (R<sub>1</sub> + R<sub>2</sub>)</td><td>Misma tensión en ambas; la total es menor que la menor.</td></tr>
<tr><td><b>Divisor de tensión</b></td><td>V<sub>out</sub> = V<sub>in</sub> × R<sub>2</sub> / (R<sub>1</sub> + R<sub>2</sub>)</td><td>Obtener una tensión menor a partir de una mayor.</td></tr>
<tr><td><b>Potencia</b></td><td>P = V × I = I<sup>2</sup> × R</td><td>Calor que disipa una resistencia.</td></tr>
</table>
<ul>
<li>1 kΩ = 1000 Ω; 1 mA = 0,001 A.</li>
<li>En el divisor, V<sub>out</sub> se mide sobre R<sub>2</sub> (la resistencia que está hacia masa).</li>
<li>El divisor solo funciona bien si lo que conectás después consume poca corriente.</li>
</ul>
<div class="tip">Si en un cálculo te da un resultado absurdo (corriente enorme, tensión mayor a la de la fuente), revisá las unidades antes de tocar la fórmula.</div>`,
    exercises: [
      { id: 'tec-elec-x1-01', type: 'mc', q: 'Una resistencia de <b>1 kΩ</b> se conecta a <b>5 V</b>. ¿Qué corriente circula?',
        options: [
          { t: '5 mA', ok: true, why: 'I = V / R = 5 / 1000 = 0,005 A = 5 mA.' },
          { t: '5 A', ok: false, why: 'Olvidaste que 1 kΩ son 1000 Ω.' },
          { t: '0,2 mA', ok: false, why: 'Dividiste R por V: 1000 / 5 = 200, que no es una corriente.' },
          { t: '50 mA', ok: false, why: 'Te equivocaste en una potencia de diez.' }
        ],
        hints: ['I = V / R, con R en ohmios.'],
        explain: 'I = 5 V / 1000 Ω = 0,005 A = 5 mA.' },

      { id: 'tec-elec-x1-02', type: 'steps',
        q: 'Ley de Ohm con datos al azar: calculá la corriente y la potencia.',
        gen: (R) => {
          const r2 = (x) => Math.round(x * 100) / 100;
          const V = R.pick([5, 9, 12, 24]);
          const Ohm = R.pick([220, 470, 1000, 2200, 4700]);
          const I = r2(V / Ohm * 1000);
          const P = r2(V * V / Ohm * 1000);
          return {
            q: `Una fuente de <b>${V} V</b> alimenta una resistencia de <b>${Ohm} Ω</b>.`,
            steps: [
              { q: '¿Qué corriente circula, en mA? (dos decimales)', a: I, tol: 0.02, unit: 'mA', hint: 'I = V / R y multiplicá por 1000.', explain: `I = ${V} / ${Ohm} = ${(V / Ohm).toFixed(5)} A = ${I} mA.` },
              { q: '¿Qué potencia disipa, en mW? (dos decimales)', a: P, tol: 0.05, unit: 'mW', hint: 'P = V² / R.', explain: `P = ${V}² / ${Ohm} = ${(V * V / Ohm).toFixed(5)} W = ${P} mW.` }
            ]
          };
        },
        hints: ['Primero la corriente, después la potencia.'],
        explain: 'Con Ohm sacás la corriente; con P = V·I sacás cuánto calor debe aguantar la resistencia.' },

      { id: 'tec-elec-x1-03', type: 'steps',
        q: 'Divisor de tensión con datos al azar.',
        gen: (R) => {
          const r2 = (x) => Math.round(x * 100) / 100;
          const Vin = R.pick([5, 9, 12]);
          const R1 = R.pick([1000, 2200, 4700]);
          const R2 = R.pick([1000, 3300, 10000]);
          const Rt = R1 + R2;
          const I = r2(Vin / Rt * 1000);
          const Vout = r2(Vin * R2 / Rt);
          return {
            q: `Un divisor con <b>R1 = ${R1} Ω</b> (hacia la fuente) y <b>R2 = ${R2} Ω</b> (hacia masa), alimentado con <b>${Vin} V</b>.`,
            steps: [
              { q: '¿Cuál es la resistencia total, en Ω?', a: Rt, tol: 0, unit: 'Ω', hint: 'En serie se suman.', explain: `${R1} + ${R2} = ${Rt} Ω.` },
              { q: '¿Qué corriente circula, en mA? (dos decimales)', a: I, tol: 0.02, unit: 'mA', hint: 'I = Vin / Rt.', explain: `I = ${Vin} / ${Rt} = ${I} mA.` },
              { q: '¿Cuánto vale Vout sobre R2, en V? (dos decimales)', a: Vout, tol: 0.02, unit: 'V', hint: 'Vout = Vin × R2 / (R1 + R2).', explain: `Vout = ${Vin} × ${R2} / ${Rt} = ${Vout} V.` }
            ]
          };
        },
        hints: ['Sumá las resistencias, sacá la corriente y multiplicá por R2.'],
        explain: 'Vout = I × R2 coincide con la fórmula del divisor.' },

      { id: 'tec-elec-x1-04', type: 'steps',
        q: 'Dos resistencias de <b>100 Ω</b> y <b>220 Ω</b> se conectan en serie. Después, dos de <b>1 kΩ</b> iguales se conectan en paralelo.',
        steps: [
          { q: '¿Cuál es la resistencia total del conjunto en serie?', a: 320, tol: 0, unit: 'Ω', hint: 'Se suman.', explain: '100 + 220 = 320 Ω.' },
          { q: '¿Cuál es la resistencia de dos de 1 kΩ en paralelo?', a: 500, tol: 0, unit: 'Ω', hint: 'Para dos iguales, R/2.', explain: '(1000 × 1000) / (1000 + 1000) = 500 Ω.' },
          { q: 'Alimentando 320 Ω con 12 V, ¿qué corriente circula? (en mA)', a: 37.5, tol: 0.1, unit: 'mA', hint: 'I = 12 / 320.', explain: '12 / 320 = 0,0375 A = 37,5 mA.' }
        ],
        hints: ['Serie suma; paralelo baja la resistencia total.'],
        explain: 'En paralelo la resistencia total siempre es menor que la menor de las ramas.' },

      { id: 'tec-elec-x1-05', type: 'tf', q: 'Marcá V o F:',
        statements: [
          { t: 'En serie, la corriente es la misma en todas las resistencias.', ok: true, why: 'No hay otro camino.' },
          { t: 'En paralelo, la resistencia total es mayor que la mayor de las ramas.', ok: false, why: 'Es menor que la menor.' },
          { t: 'En un divisor de tensión, Vout siempre es menor que Vin (sin carga).', ok: true, why: 'Es una fracción R2/(R1+R2).' },
          { t: 'Si la tensión se duplica y R no cambia, la corriente se duplica.', ok: true, why: 'I = V / R es proporcional a V.' },
          { t: 'La potencia en una resistencia se mide en ohmios.', ok: false, why: 'Se mide en vatios (W).' }
        ],
        hints: ['Pensá en lo que cambia en serie y en paralelo.'],
        explain: 'Serie: misma corriente, tensiones que se reparten. Paralelo: misma tensión, corrientes que se reparten.' },

      { id: 'tec-elec-x1-06', type: 'fill', lang: 'c', q: 'Completá el cálculo del divisor en un sketch de Arduino.',
        code: `float vin = 5.0;\nfloat r1 = 1000.0;\nfloat r2 = 2000.0;\nfloat vout = vin * [[0]] / (r1 + [[1]]);`,
        blanks: [
          { a: ['r2'], hint: 'la resistencia sobre la que medís' },
          { a: ['r2'], hint: 'la otra resistencia de la suma' }
        ],
        hints: ['Vout = Vin × R2 / (R1 + R2).'],
        explain: 'Con estos valores, Vout = 5 × 2000 / 3000 = 3,33 V.' }
    ]
  },
  {
    id: 'tec-elec-x2',
    title: 'Código de colores de resistencias',
    level: 2,
    lesson: `
<p>Las resistencias de uso común son demasiado chicas para escribirles el valor, así que se marcan con <b>bandas de colores</b>. En las de 4 bandas se lee de izquierda a derecha, con la banda de tolerancia (dorada o plateada) del lado derecho.</p>
<table>
<tr><th>Color</th><th>Dígito</th><th>Multiplicador</th><th>Tolerancia</th></tr>
<tr><td>Negro</td><td>0</td><td>×1</td><td>-</td></tr>
<tr><td>Marrón</td><td>1</td><td>×10</td><td>1%</td></tr>
<tr><td>Rojo</td><td>2</td><td>×100</td><td>2%</td></tr>
<tr><td>Naranja</td><td>3</td><td>×1 k</td><td>-</td></tr>
<tr><td>Amarillo</td><td>4</td><td>×10 k</td><td>-</td></tr>
<tr><td>Verde</td><td>5</td><td>×100 k</td><td>-</td></tr>
<tr><td>Azul</td><td>6</td><td>×1 M</td><td>-</td></tr>
<tr><td>Violeta</td><td>7</td><td>-</td><td>-</td></tr>
<tr><td>Gris</td><td>8</td><td>-</td><td>-</td></tr>
<tr><td>Blanco</td><td>9</td><td>-</td><td>-</td></tr>
<tr><td>Dorado</td><td>-</td><td>×0,1</td><td>5%</td></tr>
<tr><td>Plateado</td><td>-</td><td>×0,01</td><td>10%</td></tr>
</table>
<p><b>Cómo leerla</b>: 1.ª banda = primer dígito, 2.ª = segundo dígito, 3.ª = multiplicador, 4.ª = tolerancia. Ejemplo: amarillo-violeta-rojo-dorado = 47 × 100 = 4700 Ω = 4,7 kΩ ±5%.</p>
<div class="tip">Con tolerancia ±5%, una resistencia de 1000 Ω puede medir entre 950 y 1050 Ω. Medir con el multímetro (sin alimentar el circuito) es la forma más segura de confirmar.</div>`,
    exercises: [
      { id: 'tec-elec-x2-01', type: 'match', q: 'Uní cada color con su dígito.',
        pairs: [
          { l: 'Marrón', r: '1' },
          { l: 'Rojo', r: '2' },
          { l: 'Naranja', r: '3' },
          { l: 'Verde', r: '5' },
          { l: 'Violeta', r: '7' },
          { l: 'Blanco', r: '9' }
        ],
        hints: ['Negro 0, marrón 1, rojo 2, naranja 3, amarillo 4, verde 5, azul 6, violeta 7, gris 8, blanco 9.'],
        explain: 'Los colores siguen el orden del espectro, más negro, marrón, gris y blanco.' },

      { id: 'tec-elec-x2-02', type: 'steps',
        q: 'Resistencia con bandas <b>rojo - violeta - naranja - dorado</b>.',
        steps: [
          { q: '¿Qué dos dígitos forman las primeras bandas? (número de dos cifras)', a: 27, tol: 0, unit: '', hint: 'Rojo = 2, violeta = 7.', explain: 'Rojo = 2 y violeta = 7, entonces 27.' },
          { q: '¿Cuál es su valor en kΩ?', a: 27, tol: 0, unit: 'kΩ', hint: 'Naranja = ×1000.', explain: '27 × 1000 = 27000 Ω = 27 kΩ.' },
          { q: 'Con tolerancia ±5% (dorado), ¿cuál es el valor mínimo en kΩ?', a: 25.65, tol: 0.01, unit: 'kΩ', hint: '27 × 0,95.', explain: '27 × 0,95 = 25,65 kΩ.' },
          { q: '¿Y el máximo en kΩ?', a: 28.35, tol: 0.01, unit: 'kΩ', hint: '27 × 1,05.', explain: '27 × 1,05 = 28,35 kΩ.' }
        ],
        hints: ['Dígito, dígito, multiplicador, tolerancia.'],
        explain: 'Valor nominal 27 kΩ; real entre 25,65 y 28,35 kΩ.' },

      { id: 'tec-elec-x2-03', type: 'steps',
        q: 'Lectura de resistencias con colores al azar (4 bandas, tolerancia dorada ±5%).',
        gen: (R) => {
          const cols = ['negro', 'marrón', 'rojo', 'naranja', 'amarillo', 'verde', 'azul', 'violeta', 'gris', 'blanco'];
          const mults = ['×1', '×10', '×100', '×1 k', '×10 k', '×100 k'];
          const d1 = R.int(1, 9);
          const d2 = R.int(0, 9);
          const m = R.int(0, 5);
          const val = (d1 * 10 + d2) * Math.pow(10, m);
          const max = Math.round(val * 1.05 * 100) / 100;
          return {
            q: `Una resistencia tiene las bandas <b>${cols[d1]} - ${cols[d2]} - ${cols[m]} - dorado</b>.`,
            steps: [
              { q: '¿Cuál es su valor nominal, en Ω?', a: val, tol: 0, unit: 'Ω', hint: 'Dos dígitos por el multiplicador.', explain: `${d1}${d2} ${mults[m]} = ${val} Ω.` },
              { q: '¿Cuál es el valor máximo posible, en Ω (+5%)?', a: max, tol: 0.01, unit: 'Ω', hint: 'Nominal × 1,05.', explain: `${val} × 1,05 = ${max} Ω.` }
            ]
          };
        },
        hints: ['Primera banda: no puede ser negro, porque sería un número de una cifra.'],
        explain: 'Así se lee cualquier resistencia de 4 bandas: dos dígitos, multiplicador y tolerancia.' },

      { id: 'tec-elec-x2-04', type: 'classify', q: 'Clasificá cada resistencia según su valor.', cats: ['Menos de 1 kΩ', 'Entre 1 kΩ y 99 kΩ', '100 kΩ o más'],
        items: [
          { t: 'Marrón - negro - marrón (10 × 10)', c: 0, why: '100 Ω.' },
          { t: 'Rojo - rojo - rojo (22 × 100)', c: 1, why: '2200 Ω = 2,2 kΩ.' },
          { t: 'Naranja - naranja - marrón (33 × 10)', c: 0, why: '330 Ω.' },
          { t: 'Amarillo - violeta - naranja (47 × 1000)', c: 1, why: '47 kΩ.' },
          { t: 'Marrón - negro - amarillo (10 × 10 000)', c: 2, why: '100 kΩ.' },
          { t: 'Azul - gris - verde (68 × 100 000)', c: 2, why: '6,8 MΩ.' }
        ],
        hints: ['Calculá el valor en ohmios y compará.'],
        explain: 'Pasar a ohmios primero evita errores con los prefijos k y M.' },

      { id: 'tec-elec-x2-05', type: 'mc', q: '¿Qué indica una <b>tercera banda dorada</b> (multiplicador)?',
        options: [
          { t: 'Que hay que multiplicar por 0,1.', ok: true, why: 'Dorado como multiplicador es ×0,1; plateado es ×0,01.' },
          { t: 'Que la tolerancia es 5% sin importar nada más.', ok: false, why: 'Eso es cuando el dorado está en la última posición.' },
          { t: 'Que el valor es 5.', ok: false, why: 'El dorado no representa un dígito.' },
          { t: 'Que la resistencia es de 1 MΩ.', ok: false, why: 'Eso lo indicaría el azul como multiplicador.' }
        ],
        hints: ['La posición de la banda define su significado.'],
        explain: 'El mismo color significa cosas distintas según la posición: dígito, multiplicador o tolerancia.' },

      { id: 'tec-elec-x2-06', type: 'order', lang: 'plain', q: 'Ordená los pasos para leer una resistencia de 4 bandas. Descartá lo que no corresponde.',
        lines: [
          'Orientarla con la banda dorada o plateada a la derecha',
          'Anotar el dígito de la primera banda',
          'Anotar el dígito de la segunda banda',
          'Aplicar el multiplicador de la tercera banda',
          'Leer la tolerancia en la cuarta banda'
        ],
        distractors: ['Leerla siempre de derecha a izquierda', 'Alimentar el circuito y medir sin apagar'],
        hints: ['Primero se orienta, después se lee en orden.'],
        explain: 'Orientación, dos dígitos, multiplicador y tolerancia.' },

      { id: 'tec-elec-x2-07', type: 'tf', q: 'Marcá V o F:',
        statements: [
          { t: 'Amarillo-violeta-rojo-dorado es 4,7 kΩ ±5%.', ok: true, why: '47 × 100 = 4700 Ω.' },
          { t: 'Una resistencia de 1000 Ω con ±5% puede medir 960 Ω.', ok: true, why: 'El rango es 950 a 1050 Ω.' },
          { t: 'Marrón-negro-negro es 100 Ω.', ok: false, why: '10 × 1 = 10 Ω.' },
          { t: 'Conviene medir una resistencia con el circuito apagado.', ok: true, why: 'Si hay tensión o otros componentes, la medición se falsea.' }
        ],
        hints: ['Calculá cada una.'],
        explain: 'Saber leer los colores y su tolerancia evita errores de armado.' }
    ]
  }
]);
