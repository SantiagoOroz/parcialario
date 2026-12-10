/* Finanzas Personales — contenido educativo con ejemplos hipotéticos (no es asesoramiento financiero) */
(function () {
  // ---------- helpers (los números del texto salen de acá, así coinciden con las respuestas) ----------
  const rnd = (x, d) => Math.round((x + Number.EPSILON) * Math.pow(10, d)) / Math.pow(10, d);
  const fmt = (x, d = 2) => String(rnd(x, d)).replace('.', ',');
  // dinero estilo argentino: $1.234.567,89
  const $ = (x, d = 0) => {
    const s = rnd(x, d).toFixed(d), neg = s[0] === '-', p = (neg ? s.slice(1) : s).split('.');
    return (neg ? '-' : '') + '$' + p[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.') + (p[1] ? ',' + p[1] : '');
  };
  const cuota = (C, i, n) => C * i / (1 - Math.pow(1 + i, -n)); // sistema francés (i en decimal)
  function cronograma(C, i, n) {
    const c = rnd(cuota(C, i, n), 2);
    let s = C; const rows = [];
    for (let k = 1; k <= n; k++) {
      const int = rnd(s * i, 2), am = rnd(c - int, 2), fin = rnd(s - am, 2);
      rows.push({ k, ini: s, int, am, c, fin });
      s = fin;
    }
    return { c, rows };
  }

  // datos fijos que se usan en varias partes
  const CR = cronograma(100000, 0.02, 3);          // lección etapa 5
  const T = cronograma(90000, 0.03, 3);            // tabla etapa 5
  const HEL = rnd(cuota(480000, 0.03, 6), 2);      // heladera etapa 7
  const idxIPC = []; (function () { let v = 100; [2, 3, 1, 2].forEach(p => { v = v * (1 + p / 100); idxIPC.push(v); }); })();

  UTN.addSubject({
    id: 'fin',
    name: 'Finanzas Personales',
    short: 'Finanzas',
    color: 'pye',
    blurb: 'Presupuesto, porcentajes, interés, inflación, cuotas y ahorro: la matemática de las decisiones de plata de todos los días, con ejemplos hipotéticos.',
    stages: [

      // ---------------------------------------------------------------- 1
      {
        id: 'fin-1', title: 'Presupuesto: ingresos, gastos y fondo de emergencia', level: 1,
        lesson: `
<p>Un <b>presupuesto</b> es una planilla donde anotás cuánta plata <b>entra</b> (ingresos) y cuánta <b>sale</b> (gastos) en un período, normalmente un mes. Sirve para saber si te sobra (<b>superávit</b>) o te falta (<b>déficit</b>) antes de que pase el mes.</p>
<table>
<tr><th>Concepto</th><th>Qué es</th><th>Ejemplos</th></tr>
<tr><td><b>Ingresos</b></td><td>Plata que recibís</td><td>sueldo neto, changas, alquileres cobrados</td></tr>
<tr><td><b>Gastos fijos</b></td><td>Monto parecido todos los meses</td><td>alquiler, cuota del gimnasio, seguro</td></tr>
<tr><td><b>Gastos variables</b></td><td>Cambian según el consumo o las decisiones</td><td>supermercado, salidas, ropa, servicios por consumo</td></tr>
<tr><td><b>Ahorro</b></td><td>Lo que apartás para después</td><td>fondo de emergencia, metas</td></tr>
</table>
<p><b>Fórmula base:</b> Saldo del mes = Ingresos − Gastos. Si es positivo hay superávit; si es negativo, déficit.</p>
<p><b>Regla 50/30/20</b> (una guía, no una ley): 50 % para necesidades, 30 % para deseos y 20 % para ahorro o pago de deudas.<br>
Ejemplo hipotético con ingresos de ${$(900000)}: necesidades ${$(450000)}, deseos ${$(270000)}, ahorro ${$(180000)}.</p>
<p><b>Fondo de emergencia</b>: plata de rápido acceso y bajo riesgo para imprevistos (perder el trabajo, una reparación urgente). Un criterio habitual es juntar entre 3 y 6 meses de gastos esenciales.<br>
Ejemplo: gastos esenciales de ${$(300000)} por mes × 3 meses = ${$(900000)}. Si ahorrás ${$(50000)} por mes, tardás ${900000 / 50000} meses (900.000 ÷ 50.000).</p>
<p>Todo es educativo y con números inventados: tu caso real depende de tu situación.</p>`,
        exercises: [
          {
            id: 'fin-1-01', type: 'classify',
            q: 'Clasificá cada gasto como fijo o variable.',
            cats: ['Gasto fijo', 'Gasto variable'],
            items: [
              { t: 'Alquiler mensual', c: 0, why: 'Es el mismo monto todos los meses.' },
              { t: 'Salidas a comer', c: 1, why: 'Depende de cuántas veces salgas y dónde.' },
              { t: 'Cuota del gimnasio', c: 0, why: 'Monto estable mes a mes.' },
              { t: 'Compras del supermercado', c: 1, why: 'Cambian con lo que consumís y con los precios.' },
              { t: 'Seguro del auto (cuota mensual pactada)', c: 0, why: 'Cuota estable durante la vigencia.' },
              { t: 'Ropa y calzado', c: 1, why: 'Es discrecional: comprás cuando querés o necesitás.' }
            ],
            hints: ['Preguntate: ¿este monto es casi igual todos los meses?'],
            explain: 'Fijos: alquiler, gimnasio, seguro. Variables: salidas, supermercado, ropa.'
          },
          {
            id: 'fin-1-02', type: 'steps',
            q: 'Ingresos mensuales netos hipotéticos de <b>$850.000</b>. Aplicá la regla 50/30/20. (Escribí los números sin puntos de miles.)',
            steps: [
              { q: 'Monto para necesidades (50 %)', a: 425000, unit: '$', hint: '850000 · 0,50', explain: '850000 · 0,50 = 425000' },
              { q: 'Monto para deseos (30 %)', a: 255000, unit: '$', hint: '850000 · 0,30', explain: '850000 · 0,30 = 255000' },
              { q: 'Monto para ahorro o deudas (20 %)', a: 170000, unit: '$', hint: '850000 · 0,20', explain: '850000 · 0,20 = 170000' },
              { q: 'Comprobá: ¿cuánto suman los tres montos?', a: 850000, unit: '$', explain: '425000 + 255000 + 170000 = 850000 (50 + 30 + 20 = 100 %).' }
            ],
            explain: 'Los tres porcentajes suman 100 %, así que los tres montos tienen que sumar el ingreso total.'
          },
          {
            id: 'fin-1-03', type: 'steps',
            q: 'Una persona hipotética tiene gastos esenciales de <b>$380.000</b> por mes y quiere un fondo de emergencia de <b>4 meses</b>. Puede ahorrar <b>$95.000</b> por mes. (Sin puntos de miles.)',
            steps: [
              { q: 'Monto objetivo del fondo', a: 1520000, unit: '$', hint: 'gastos esenciales · meses', explain: '380000 · 4 = 1520000' },
              { q: '¿En cuántos meses lo junta ahorrando $95.000 por mes?', a: 16, unit: 'meses', hint: 'objetivo ÷ ahorro mensual', explain: '1520000 ÷ 95000 = 16 meses' },
              { q: 'Si pudiera ahorrar $152.000 por mes, ¿en cuántos meses?', a: 10, unit: 'meses', explain: '1520000 ÷ 152000 = 10 meses' }
            ],
            explain: 'Tiempo = objetivo ÷ ahorro mensual. Si ahorrás más por mes, tardás menos.'
          },
          {
            id: 'fin-1-04', type: 'tf',
            q: 'Marcá V o F.',
            statements: [
              { t: 'Los gastos fijos son los que cambian mucho todos los meses según el consumo.', ok: false, why: 'Eso describe a los variables; los fijos son casi iguales mes a mes.' },
              { t: 'En la regla 50/30/20, el 20 % se destina a ahorro o pago de deudas.', ok: true, why: 'Es la parte "20": ahorro y cancelación de deudas.' },
              { t: 'Si los ingresos son 100 y los gastos 105, hay un déficit de 5.', ok: true, why: 'Saldo = 100 − 105 = −5.' },
              { t: 'El fondo de emergencia conviene tenerlo en algo de rápido acceso y bajo riesgo.', ok: true, why: 'Tiene que estar disponible cuando surja el imprevisto, sin depender de que el mercado esté bien.' },
              { t: 'El presupuesto se hace una vez y no hace falta compararlo con lo que realmente se gastó.', ok: false, why: 'El seguimiento (planificado vs. real) es justamente lo que permite corregir desvíos.' }
            ],
            explain: 'Un presupuesto es una herramienta viva: se planifica, se registra lo real y se ajusta.'
          },
          {
            id: 'fin-1-05', type: 'table',
            q: 'Presupuesto mensual hipotético con ingresos de <b>$900.000</b>. Completá los montos y porcentajes (% = monto ÷ ingreso · 100). Escribí los montos sin puntos de miles.',
            cols: ['Concepto', 'Monto ($)', '% del ingreso'],
            rows: [
              ['Alquiler', '270.000', { a: 30 }],
              ['Servicios (luz, gas, internet)', '54.000', { a: 6 }],
              ['Transporte', { a: 72000 }, '8'],
              ['Comida', '180.000', { a: 20 }],
              ['Salidas y ocio', { a: 90000 }, '10'],
              ['Ahorro', '90.000', { a: 10 }],
              ['Sobrante sin asignar', { a: 144000 }, { a: 16 }]
            ],
            footer: ['Total (= ingresos)', '900.000', { a: 100 }],
            hints: ['Monto = ingreso · porcentaje.', 'El sobrante es el ingreso menos todo lo asignado: 900000 − 756000.'],
            explain: 'Lo asignado suma 756.000 (270+54+72+180+90+90, en miles), así que sobran 144.000, el 16 %. Los porcentajes suman 100 %.'
          },
          {
            id: 'fin-1-06', type: 'mc', multi: false,
            q: 'Con ingresos netos de $600.000, ¿cuánto sugiere la regla 50/30/20 para <b>deseos</b>?',
            options: [
              { t: '$300.000', ok: false, why: 'Eso es el 50 % (necesidades).' },
              { t: '$180.000', ok: true, why: '600000 · 0,30 = 180000.' },
              { t: '$120.000', ok: false, why: 'Eso es el 20 % (ahorro/deudas).' },
              { t: '$200.000', ok: false, why: 'Sería un tercio (33 %), que no es parte de la regla.' }
            ],
            explain: 'Deseos = 30 % del ingreso: 600000 · 0,30 = 180000.'
          },
          {
            id: 'fin-1-07', type: 'match',
            q: 'Unir cada término con su definición.',
            pairs: [
              { l: 'Superávit', r: 'Ingresos mayores que gastos' },
              { l: 'Déficit', r: 'Gastos mayores que ingresos' },
              { l: 'Gasto fijo', r: 'Monto casi igual todos los meses' },
              { l: 'Gasto variable', r: 'Monto que cambia según el consumo' },
              { l: 'Fondo de emergencia', r: 'Reserva líquida para imprevistos' }
            ],
            explain: 'Estas cinco ideas alcanzan para armar y leer cualquier presupuesto básico.'
          },
          {
            id: 'fin-1-08', type: 'fill', lang: 'text',
            q: 'Completá las fórmulas de la planilla.',
            code: `ahorro_posible = ingresos - [[0]]\nfondo_objetivo = gastos_esenciales * [[1]]\nmeses_para_juntarlo = fondo_objetivo / [[2]]`,
            blanks: [
              { a: ['gastos'], hint: 'lo que sale' },
              { a: ['meses', 'cantidad_de_meses'], hint: 'cuántos meses de gastos querés cubrir' },
              { a: ['ahorro_posible', 'ahorro_mensual', 'ahorro'], hint: 'lo que podés apartar por mes' }
            ],
            explain: 'Ahorro posible = ingresos − gastos; fondo = gastos esenciales · meses; tiempo = fondo ÷ ahorro mensual.'
          }
        ]
      },

      // ---------------------------------------------------------------- 2
      {
        id: 'fin-2', title: 'Porcentajes en la vida real: descuentos, aumentos e IVA', level: 1,
        lesson: `
<p>Un porcentaje es una fracción sobre 100: 21 % = 0,21. La clave es usar <b>factores</b>:</p>
<table>
<tr><th>Situación</th><th>Factor</th><th>Ejemplo</th></tr>
<tr><td>Aumento de r %</td><td>1 + r/100</td><td>+8 % → ×1,08</td></tr>
<tr><td>Descuento de r %</td><td>1 − r/100</td><td>−20 % → ×0,80</td></tr>
<tr><td>IVA 21 % (agregar)</td><td>×1,21</td><td>$10.000 → $12.100</td></tr>
<tr><td>IVA 21 % (quitar)</td><td>÷ 1,21</td><td>$12.100 → $10.000</td></tr>
</table>
<p><b>Descuentos encadenados</b>: no se suman, se multiplican los factores. Un 20 % y después un 10 % no es 30 %:<br>
precio × 0,80 × 0,90 = precio × 0,72, o sea un descuento total de <b>28 %</b>.<br>
Ejemplo: lista de ${$(50000)} → con 20 %: ${$(40000)} → con 10 % más: ${$(36000)}.</p>
<p><b>Variación porcentual</b> = (valor final − valor inicial) ÷ valor inicial · 100.<br>
De 2.400 a 3.000: (3000 − 2400) ÷ 2400 = 0,25 → <b>+25 %</b>. De 3.000 a 2.400: −600 ÷ 3000 = −0,20 → <b>−20 %</b>. Las bases son distintas, por eso no son simétricos.</p>
<p><b>IVA</b>: precio final = precio sin IVA × 1,21. Para recuperar el neto se divide por 1,21; <u>no</u> se resta el 21 % del precio final.<br>
Ejemplo: final ${$(121000)} → sin IVA ${$(100000)} → IVA ${$(21000)}.</p>
<p>Truco: antes de operar, escribí el factor; evita la mayoría de los errores.</p>`,
        exercises: [
          {
            id: 'fin-2-01', type: 'steps',
            q: 'Un producto tiene precio de lista de <b>$50.000</b>. Se le aplica un descuento del 20 % y después otro del 10 % sobre el precio ya descontado. (Sin puntos de miles.)',
            steps: [
              { q: 'Precio luego del 20 %', a: 40000, unit: '$', hint: '50000 · 0,80', explain: '50000 · 0,80 = 40000' },
              { q: 'Precio luego del 10 % adicional', a: 36000, unit: '$', hint: '40000 · 0,90', explain: '40000 · 0,90 = 36000' },
              { q: 'Descuento total sobre el precio de lista (en %)', a: 28, unit: '%', hint: '(50000 − 36000) ÷ 50000', explain: '14000 ÷ 50000 = 0,28 → 28 %' },
              { q: 'Si en cambio fuera un único descuento del 30 %, ¿cuánto costaría?', a: 35000, unit: '$', explain: '50000 · 0,70 = 35000, más barato que 36000.' }
            ],
            explain: 'Los descuentos encadenados se multiplican (0,80 · 0,90 = 0,72), no se suman.'
          },
          {
            id: 'fin-2-02', type: 'steps',
            q: 'Un sueldo hipotético de <b>$700.000</b> recibe un aumento del 8 % y, más adelante, otro del 5 %. (Sin puntos de miles.)',
            steps: [
              { q: 'Sueldo después del primer aumento', a: 756000, unit: '$', hint: '700000 · 1,08', explain: '700000 · 1,08 = 756000' },
              { q: 'Sueldo después del segundo aumento', a: 793800, unit: '$', hint: '756000 · 1,05', explain: '756000 · 1,05 = 793800' },
              { q: 'Aumento acumulado (en %)', a: 13.4, tol: 0.01, unit: '%', hint: '1,08 · 1,05 − 1', explain: '1,08 · 1,05 = 1,134 → +13,4 % (no 13 %).' }
            ],
            explain: 'Los aumentos sucesivos también se componen: 1,08 · 1,05 = 1,134.'
          },
          {
            id: 'fin-2-03', type: 'steps',
            q: 'El precio de un artículo pasa de <b>$2.400</b> a <b>$3.000</b> y después vuelve a <b>$2.400</b>.',
            steps: [
              { q: 'Variación porcentual de 2.400 a 3.000', a: 25, unit: '%', hint: '(3000 − 2400) ÷ 2400', explain: '600 ÷ 2400 = 0,25 → +25 %' },
              { q: 'Variación porcentual de 3.000 a 2.400', a: -20, unit: '%', hint: '(2400 − 3000) ÷ 3000', explain: '−600 ÷ 3000 = −0,20 → −20 %' },
              { q: '¿Por qué la suba (25 %) y la baja (20 %) no coinciden si son los mismos $600?', choices: ['Porque cada porcentaje se calcula sobre una base distinta', 'Porque hay un error de cálculo', 'Porque las bajas siempre son más chicas'], a: 0, explain: 'La base es 2.400 en un caso y 3.000 en el otro.' }
            ],
            explain: 'La variación porcentual siempre se calcula sobre el valor inicial.'
          },
          {
            id: 'fin-2-04', type: 'steps',
            q: 'Un artículo cuesta <b>$121.000</b> con IVA incluido (21 %). Otro cuesta <b>$85.000</b> sin IVA. (Sin puntos de miles.)',
            steps: [
              { q: 'Precio sin IVA del primero', a: 100000, unit: '$', hint: '121000 ÷ 1,21', explain: '121000 ÷ 1,21 = 100000' },
              { q: 'IVA contenido en el primero', a: 21000, unit: '$', explain: '121000 − 100000 = 21000' },
              { q: 'Precio final del segundo (con IVA)', a: 102850, unit: '$', hint: '85000 · 1,21', explain: '85000 · 1,21 = 102850' }
            ],
            explain: 'Con IVA = neto · 1,21. Neto = final ÷ 1,21.'
          },
          {
            id: 'fin-2-05', type: 'mc', multi: false,
            q: 'El precio final de un artículo con IVA 21 % es $60.500. ¿Cuál es el precio sin IVA?',
            options: [
              { t: '$50.000 (60.500 ÷ 1,21)', ok: true, why: '50000 · 1,21 = 60500, entonces el neto es 50000.' },
              { t: '$47.795 (restar 21 % de 60.500)', ok: false, why: '60500 · 0,79 = 47795, pero el 21 % se calculó sobre el neto, no sobre el final.' },
              { t: '$60.479 (restar 21 pesos)', ok: false, why: 'El 21 % no son 21 pesos.' },
              { t: '$73.205 (multiplicar por 1,21)', ok: false, why: 'Eso suma otro IVA encima en lugar de quitarlo.' }
            ],
            explain: 'Para sacar el IVA se divide por 1,21. Restar 21 % del final es el error clásico.'
          },
          {
            id: 'fin-2-06', type: 'tf',
            q: 'Marcá V o F.',
            statements: [
              { t: 'Dos descuentos sucesivos de 20 % y 10 % equivalen a un 30 % de descuento.', ok: false, why: 'Equivalen a 28 %, porque el segundo se aplica sobre un precio ya reducido.' },
              { t: 'Un aumento de 50 % seguido de una baja de 50 % deja el precio igual.', ok: false, why: '1,5 · 0,5 = 0,75: queda 25 % más barato que al inicio.' },
              { t: 'Para agregar IVA 21 % se multiplica por 1,21.', ok: true, why: 'Factor 1 + 0,21.' },
              { t: 'La variación porcentual se calcula dividiendo por el valor inicial.', ok: true, why: 'El valor inicial es la base de comparación.' },
              { t: 'Un descuento del 100 % deja el precio en el doble.', ok: false, why: 'Un 100 % de descuento deja el precio en cero (factor 0).' }
            ],
            explain: 'Pensar en factores aclara todos estos casos.'
          },
          {
            id: 'fin-2-07', type: 'table',
            q: 'Completá la tabla de precios con IVA 21 %. (Sin puntos de miles.)',
            cols: ['Producto', 'Precio sin IVA ($)', 'IVA 21 % ($)', 'Precio final ($)'],
            rows: [
              ['A', '10.000', { a: 2100 }, { a: 12100 }],
              ['B', '25.000', { a: 5250 }, { a: 30250 }],
              ['C', { a: 40000 }, '8.400', { a: 48400 }],
              ['D', '7.500', { a: 1575 }, { a: 9075 }]
            ],
            footer: ['Total', '82.500', { a: 17325 }, { a: 99825 }],
            hints: ['IVA = neto · 0,21; final = neto + IVA.', 'En la fila C, neto = IVA ÷ 0,21.'],
            explain: 'Netos: 10000+25000+40000+7500 = 82500. IVA total = 82500 · 0,21 = 17325. Final = 82500 · 1,21 = 99825.'
          },
          {
            id: 'fin-2-08', type: 'steps',
            q: 'Descuentos encadenados con datos nuevos.',
            gen: R => {
              const P = R.int(20, 200) * 1000, d1 = R.pick([10, 15, 20, 25, 30]), d2 = R.pick([5, 10, 15, 20]);
              const p1 = rnd(P * (1 - d1 / 100), 2), p2 = rnd(P * (1 - d1 / 100) * (1 - d2 / 100), 2);
              const tot = rnd((1 - (1 - d1 / 100) * (1 - d2 / 100)) * 100, 2);
              return {
                q: `Un producto cuesta <b>${$(P)}</b>. Se le aplica un descuento del <b>${d1} %</b> y después otro del <b>${d2} %</b> sobre el precio resultante. Respondé con 2 decimales si hace falta (sin puntos de miles).`,
                steps: [
                  { q: `Precio luego del ${d1} %`, a: p1, tol: 0.01, unit: '$', explain: `${P} · ${fmt(1 - d1 / 100, 2)} = ${fmt(p1)}` },
                  { q: `Precio final luego del ${d2} % adicional`, a: p2, tol: 0.01, unit: '$', explain: `${fmt(p1)} · ${fmt(1 - d2 / 100, 2)} = ${fmt(p2)}` },
                  { q: 'Descuento total equivalente (en %)', a: tot, tol: 0.01, unit: '%', explain: `1 − ${fmt(1 - d1 / 100, 2)} · ${fmt(1 - d2 / 100, 2)} = ${fmt(tot / 100, 4)} → ${fmt(tot)} %` }
                ]
              };
            },
            explain: 'Descuento total = 1 − (producto de los factores). Siempre es menor que la suma de los porcentajes.'
          }
        ]
      },

      // ---------------------------------------------------------------- 3
      {
        id: 'fin-3', title: 'Interés simple y compuesto, TNA y TEA', level: 2,
        lesson: `
<p>El <b>interés</b> es el precio del dinero en el tiempo. Hay dos modos de calcularlo:</p>
<table>
<tr><th></th><th>Interés simple</th><th>Interés compuesto</th></tr>
<tr><td>Base de cálculo</td><td>Siempre el capital inicial</td><td>El capital más los intereses ya acumulados</td></tr>
<tr><td>Interés</td><td>I = C · i · n</td><td>I = M − C</td></tr>
<tr><td>Monto final</td><td>M = C · (1 + i · n)</td><td>M = C · (1 + i)<sup>n</sup></td></tr>
</table>
<p>C = capital inicial, i = tasa <u>por período</u> (en decimal), n = cantidad de períodos. Tasa y plazo tienen que estar en la misma unidad (tasa mensual con meses).</p>
<p><b>Ejemplo</b> con C = ${$(100000)}, i = 4 % mensual, n = 3 meses:<br>
Simple: M = 100000 · (1 + 0,04 · 3) = ${$(112000)}.<br>
Compuesto: mes 1 = ${$(104000)}; mes 2 = ${$(108160)}; mes 3 = ${$(112486.4, 2)}. Es decir 100000 · 1,04<sup>3</sup>.</p>
<p><b>TNA vs. TEA.</b> La <b>TNA</b> (tasa nominal anual) es una tasa anual "de vitrina": se divide por la cantidad de capitalizaciones. Con capitalización mensual, la tasa mensual es TNA ÷ 12. La <b>TEA</b> (tasa efectiva anual) es lo que realmente rendís en un año con interés sobre interés:</p>
<p>TEA = (1 + TNA/12)<sup>12</sup> − 1</p>
<p>Ejemplo: TNA 24 % → 2 % mensual → TEA = 1,02<sup>12</sup> − 1 = ${fmt(Math.pow(1.02, 12) * 100 - 100, 2)} %. Por eso <b>para comparar productos conviene mirar la TEA</b>, no la TNA.</p>
<p>Con un solo período, simple y compuesto dan lo mismo; a más períodos, el compuesto rinde más (a favor tuyo si ahorrás, en contra si debés).</p>`,
        exercises: [
          {
            id: 'fin-3-01', type: 'steps',
            q: 'Un capital hipotético de <b>$100.000</b> se coloca a <b>4 % mensual de interés simple</b> durante <b>6 meses</b>. (Sin puntos de miles.)',
            steps: [
              { q: 'Interés generado por mes', a: 4000, unit: '$', hint: 'C · i', explain: '100000 · 0,04 = 4000' },
              { q: 'Interés total en 6 meses', a: 24000, unit: '$', hint: 'C · i · n', explain: '100000 · 0,04 · 6 = 24000' },
              { q: 'Monto final', a: 124000, unit: '$', explain: '100000 + 24000 = 124000' }
            ],
            explain: 'En interés simple el interés mensual es siempre el mismo porque se calcula sobre el capital inicial.'
          },
          {
            id: 'fin-3-02', type: 'steps',
            q: 'El mismo capital de <b>$100.000</b> a <b>4 % mensual compuesto</b> durante 3 meses. Respondé con 2 decimales.',
            steps: [
              { q: 'Monto al final del mes 1', a: 104000, tol: 0.01, unit: '$', hint: '100000 · 1,04', explain: '104000' },
              { q: 'Monto al final del mes 2', a: 108160, tol: 0.01, unit: '$', hint: '104000 · 1,04', explain: '104000 · 1,04 = 108160' },
              { q: 'Monto al final del mes 3', a: 112486.4, tol: 0.01, unit: '$', hint: '108160 · 1,04', explain: '108160 · 1,04 = 112486,40. También: 100000 · 1,04³.' },
              { q: 'Interés total ganado', a: 12486.4, tol: 0.01, unit: '$', explain: '112486,40 − 100000 = 12486,40' },
              { q: '¿Cuánto más ganó que con interés simple (12.000 en 3 meses)?', a: 486.4, tol: 0.01, unit: '$', explain: '12486,40 − 12000 = 486,40: es el interés sobre interés.' }
            ],
            explain: 'Compuesto: M = C · (1 + i)ⁿ. La diferencia con el simple crece con n.'
          },
          {
            id: 'fin-3-03', type: 'steps',
            q: 'Un producto ofrece una <b>TNA del 24 %</b> con capitalización mensual (ejemplo hipotético).',
            steps: [
              { q: 'Tasa efectiva mensual (en %)', a: 2, unit: '%', hint: 'TNA ÷ 12', explain: '24 ÷ 12 = 2 %' },
              { q: 'Factor de capitalización en 12 meses (1,02¹²), con 4 decimales', a: 1.2682, tol: 0.0001, hint: 'Usá la calculadora: 1,02 elevado a 12.', explain: '1,02¹² ≈ 1,268242' },
              { q: 'TEA (en %, 2 decimales)', a: 26.82, tol: 0.01, unit: '%', hint: '(factor − 1) · 100', explain: '(1,268242 − 1) · 100 = 26,82 %' },
              { q: '¿La TEA es mayor, menor o igual que la TNA?', choices: ['Mayor', 'Menor', 'Igual'], a: 0, explain: 'Hay interés sobre interés: 26,82 % > 24 %.' }
            ],
            explain: 'TEA = (1 + TNA/12)¹² − 1. Al capitalizar más seguido, la TEA supera a la TNA.'
          },
          {
            id: 'fin-3-04', type: 'steps',
            q: 'Simple vs. compuesto con datos nuevos.',
            gen: R => {
              const C = R.int(50, 500) * 1000, tna = R.pick([24, 36, 48, 60]), n = R.pick([3, 6, 9, 12]);
              const im = tna / 12;
              const ms = rnd(C * (1 + im / 100 * n), 2), mc = rnd(C * Math.pow(1 + im / 100, n), 2);
              return {
                q: `Se depositan <b>${$(C)}</b> a una <b>TNA de ${tna} %</b> con capitalización mensual (ejemplo hipotético), durante <b>${n} meses</b>. Calculá con 2 decimales y sin puntos de miles.`,
                steps: [
                  { q: 'Tasa mensual (en %)', a: im, tol: 0.01, unit: '%', hint: 'TNA ÷ 12', explain: `${tna} ÷ 12 = ${fmt(im)} %` },
                  { q: 'Monto con interés simple', a: ms, tol: 0.01, unit: '$', hint: 'C · (1 + i · n)', explain: `${C} · (1 + ${fmt(im / 100, 4)} · ${n}) = ${fmt(ms)}` },
                  { q: 'Monto con interés compuesto', a: mc, tol: 0.01, unit: '$', hint: 'C · (1 + i)ⁿ', explain: `${C} · ${fmt(1 + im / 100, 4)}^${n} = ${fmt(mc)}` },
                  { q: 'Diferencia (compuesto − simple)', a: rnd(mc - ms, 2), tol: 0.01, unit: '$', explain: `${fmt(mc)} − ${fmt(ms)} = ${fmt(mc - ms)}` }
                ]
              };
            },
            explain: 'A más plazo y más tasa, mayor es la ventaja del compuesto.'
          },
          {
            id: 'fin-3-05', type: 'mc', multi: false,
            q: 'Con $100.000 al 2 % mensual durante 12 meses, el interés simple da $124.000 y el compuesto $126.824,18. ¿Qué conclusión es correcta?',
            options: [
              { t: 'El compuesto rinde más porque los intereses también generan intereses.', ok: true, why: 'Cada mes la base incluye lo ganado antes.' },
              { t: 'El simple rinde más porque el cálculo es más sencillo.', ok: false, why: 'La sencillez del cálculo no cambia el rendimiento; acá rinde menos.' },
              { t: 'Dan lo mismo porque la tasa mensual es la misma.', ok: false, why: 'Solo coinciden en el primer período.' },
              { t: 'El compuesto solo conviene si se retira el interés cada mes.', ok: false, why: 'Si lo retirás cada mes, no hay capitalización: el interés no genera interés.' }
            ],
            explain: 'Si ahorrás, el compuesto te favorece; si debés a interés compuesto, la deuda crece más rápido.'
          },
          {
            id: 'fin-3-06', type: 'tf',
            q: 'Marcá V o F.',
            statements: [
              { t: 'Con interés simple, el interés de cada período se calcula sobre el capital inicial.', ok: true, why: 'Esa es la definición de interés simple.' },
              { t: 'En el primer período, simple y compuesto dan el mismo monto.', ok: true, why: 'Todavía no hay intereses acumulados.' },
              { t: 'Una TNA del 36 % con capitalización mensual equivale a una TEA del 36 %.', ok: false, why: 'La TEA es 1,03¹² − 1 ≈ 42,58 %.' },
              { t: 'Si se capitaliza más de una vez al año, la TEA es mayor que la TNA.', ok: true, why: 'Hay interés sobre interés dentro del año.' },
              { t: 'Para comparar dos productos conviene mirar la TEA.', ok: true, why: 'Pone a ambos en una misma base anual efectiva.' }
            ],
            explain: 'TNA es nominal; TEA es lo que realmente se obtiene (o se paga) en un año.'
          },
          {
            id: 'fin-3-07', type: 'match',
            q: 'Unir cada sigla con su significado.',
            pairs: [
              { l: 'TNA', r: 'Tasa nominal anual, sin contar la capitalización' },
              { l: 'TEA', r: 'Tasa efectiva anual, incluye interés sobre interés' },
              { l: 'TEM', r: 'Tasa efectiva mensual' },
              { l: 'Capitalización', r: 'Sumar los intereses al capital para que generen más interés' },
              { l: 'Interés simple', r: 'Interés siempre sobre el capital inicial' }
            ],
            explain: 'Con capitalización mensual: TEM = TNA ÷ 12 y TEA = (1 + TEM)¹² − 1.'
          },
          {
            id: 'fin-3-08', type: 'fill', lang: 'text',
            q: 'Completá las fórmulas (i = tasa por período, n = cantidad de períodos).',
            code: `M_compuesto = C * (1 + [[0]]) ** [[1]]\nTEA = (1 + TNA / [[2]]) ** [[3]] - 1`,
            blanks: [
              { a: ['i'], hint: 'tasa por período' },
              { a: ['n'], hint: 'cantidad de períodos' },
              { a: ['12'], hint: 'capitalizaciones por año (mensual)' },
              { a: ['12'], hint: 'mismo número, como exponente' }
            ],
            explain: 'M = C(1 + i)ⁿ y TEA = (1 + TNA/12)¹² − 1 para capitalización mensual.'
          }
        ]
      },

      // ---------------------------------------------------------------- 4
      {
        id: 'fin-4', title: 'Inflación y poder adquisitivo', level: 2,
        lesson: `
<p>La <b>inflación</b> es el aumento sostenido del nivel general de precios. Se mide con un <b>índice de precios</b> (IPC): se valora una canasta de bienes y servicios y se compara su costo entre dos fechas. Todos los números de esta etapa son <u>hipotéticos</u>, de un país imaginario.</p>
<p><b>Inflación del período</b> = (IPC final ÷ IPC inicial − 1) · 100.<br>
Ejemplo: IPC de 200 a 250 → 250 ÷ 200 = 1,25 → inflación de <b>25 %</b>. Una canasta que costaba ${$(80000)} pasa a costar ${$(100000)}.</p>
<p><b>Inflación acumulada</b>: no se suma, se <b>multiplican los factores</b>.<br>
Meses con 3 %, 2 % y 4 %: 1,03 · 1,02 · 1,04 = ${fmt(1.03 * 1.02 * 1.04, 6)} → acumulada de <b>${fmt((1.03 * 1.02 * 1.04 - 1) * 100, 2)} %</b> (la suma simple daría 9 %).</p>
<table>
<tr><th>Concepto</th><th>Qué significa</th></tr>
<tr><td>Valor nominal</td><td>El monto en pesos de cada fecha, sin corregir</td></tr>
<tr><td>Valor real</td><td>El monto expresado en pesos de una misma fecha (poder adquisitivo)</td></tr>
<tr><td>Poder adquisitivo</td><td>Cuánto podés comprar con tu ingreso</td></tr>
</table>
<p><b>Comparar sueldos en el tiempo</b>: hay que "deflactar", es decir dividir por el factor de precios acumulado.<br>
Variación real = (1 + aumento nominal) ÷ (1 + inflación) − 1.<br>
Ejemplo: sueldo +10 % con inflación 20 % → 1,10 ÷ 1,20 = 0,9167: el poder adquisitivo cayó <b>8,33 %</b>, aunque el sueldo "subió".</p>
<p>Si tu ingreso sube igual que los precios, mantenés tu poder adquisitivo; si sube menos, lo perdés.</p>`,
        exercises: [
          {
            id: 'fin-4-01', type: 'steps',
            q: 'En un país hipotético el IPC pasó de <b>200</b> a <b>250</b> en un año. Una canasta costaba <b>$80.000</b> al inicio.',
            steps: [
              { q: 'Inflación anual (en %)', a: 25, unit: '%', hint: '(250 ÷ 200 − 1) · 100', explain: '250 ÷ 200 = 1,25 → 25 %' },
              { q: 'Costo de la canasta al final del año', a: 100000, unit: '$', hint: '80000 · 1,25', explain: '80000 · 1,25 = 100000' }
            ],
            explain: 'Inflación = IPC final ÷ IPC inicial − 1.'
          },
          {
            id: 'fin-4-02', type: 'steps',
            q: 'Inflación mensual hipotética: <b>3 %</b>, <b>2 %</b> y <b>4 %</b> en tres meses seguidos.',
            steps: [
              { q: 'Factor acumulado (4 decimales)', a: 1.0926, tol: 0.0001, hint: '1,03 · 1,02 · 1,04', explain: '1,03 · 1,02 = 1,0506; · 1,04 = 1,092624' },
              { q: 'Inflación acumulada (en %, 2 decimales)', a: 9.26, tol: 0.01, unit: '%', explain: '(1,092624 − 1) · 100 = 9,2624 → 9,26 %' },
              { q: '¿Cuántos puntos porcentuales se pierden si sumás en vez de multiplicar (9 %)?', a: 0.26, tol: 0.01, unit: 'pp', explain: '9,26 − 9 = 0,26 pp' }
            ],
            explain: 'La inflación acumulada se obtiene multiplicando los factores mensuales.'
          },
          {
            id: 'fin-4-03', type: 'steps',
            q: 'Un sueldo hipotético de <b>$500.000</b> recibe un aumento del <b>10 %</b> mientras la inflación del período fue del <b>20 %</b>. Respondé con 2 decimales.',
            steps: [
              { q: 'Sueldo nominal nuevo', a: 550000, unit: '$', explain: '500000 · 1,10 = 550000' },
              { q: 'Sueldo nuevo expresado en pesos del inicio (valor real)', a: 458333.33, tol: 0.01, unit: '$', hint: 'dividí por el factor de inflación 1,20', explain: '550000 ÷ 1,20 = 458333,33' },
              { q: 'Variación real del poder adquisitivo (en %)', a: -8.33, tol: 0.01, unit: '%', hint: '1,10 ÷ 1,20 − 1', explain: '0,91667 − 1 = −8,33 %' }
            ],
            explain: 'El aumento nominal fue menor que la inflación, así que el poder adquisitivo bajó.'
          },
          {
            id: 'fin-4-04', type: 'steps',
            q: 'Comparar sueldos de dos momentos. Año 1: sueldo <b>$400.000</b>, IPC = 100. Año 3: sueldo <b>$700.000</b>, IPC = 160 (todo hipotético).',
            steps: [
              { q: 'Aumento nominal del sueldo (en %)', a: 75, unit: '%', explain: '700000 ÷ 400000 = 1,75 → +75 %' },
              { q: 'Sueldo del año 3 en pesos del año 1', a: 437500, unit: '$', hint: '700000 ÷ (160/100)', explain: '700000 ÷ 1,6 = 437500' },
              { q: 'Variación real del poder adquisitivo (en %, 2 decimales)', a: 9.38, tol: 0.01, unit: '%', hint: '437500 ÷ 400000 − 1', explain: '1,09375 − 1 = 9,375 %' }
            ],
            explain: 'El sueldo nominal subió 75 %, pero los precios subieron 60 %: el aumento real es de ~9,4 %.'
          },
          {
            id: 'fin-4-05', type: 'mc', multi: false,
            q: 'Tu sueldo sube 30 % y la inflación del mismo período fue 40 %. ¿Qué pasó con tu poder adquisitivo?',
            options: [
              { t: 'Cayó aproximadamente 7,14 %', ok: true, why: '1,30 ÷ 1,40 = 0,9286 → −7,14 %.' },
              { t: 'Subió 30 %', ok: false, why: 'Ese es el aumento nominal; hay que descontar la inflación.' },
              { t: 'Cayó exactamente 10 %', ok: false, why: 'Restar 30 − 40 es una aproximación incorrecta; hay que dividir los factores.' },
              { t: 'Se mantuvo igual', ok: false, why: 'Solo se mantiene si el aumento iguala a la inflación.' }
            ],
            explain: 'Variación real = (1 + aumento) ÷ (1 + inflación) − 1.'
          },
          {
            id: 'fin-4-06', type: 'tf',
            q: 'Marcá V o F.',
            statements: [
              { t: 'Si la inflación fue 2 % un mes y 3 % el siguiente, la acumulada es exactamente 5 %.', ok: false, why: '1,02 · 1,03 = 1,0506: 5,06 %.' },
              { t: 'Si el sueldo sube lo mismo que la inflación, el poder adquisitivo se mantiene.', ok: true, why: 'El cociente de factores da 1.' },
              { t: 'Un aumento nominal siempre implica un aumento real.', ok: false, why: 'Si los precios suben más, el aumento real es negativo.' },
              { t: 'Para comparar sueldos de años distintos conviene expresarlos en pesos de una misma fecha.', ok: true, why: 'Eso es deflactar: evita comparar pesos de distinto valor.' },
              { t: 'El IPC mide el costo de una canasta de bienes y servicios entre dos fechas.', ok: true, why: 'Es la idea central de un índice de precios.' }
            ],
            explain: 'Nominal es lo que ves en el recibo; real es lo que podés comprar.'
          },
          {
            id: 'fin-4-07', type: 'table',
            q: 'Inflación mensual hipotética en 4 meses. Completá el factor y el índice acumulado (base 100, 2 decimales).',
            cols: ['Mes', 'Inflación mensual (%)', 'Factor', 'Índice (base 100)'],
            rows: [
              ['1', '2', { a: 1.02 }, { a: rnd(idxIPC[0], 2), tol: 0.01 }],
              ['2', '3', { a: 1.03 }, { a: rnd(idxIPC[1], 2), tol: 0.01 }],
              ['3', '1', { a: 1.01 }, { a: rnd(idxIPC[2], 2), tol: 0.01 }],
              ['4', '2', { a: 1.02 }, { a: rnd(idxIPC[3], 2), tol: 0.01 }]
            ],
            footer: ['Inflación acumulada (%)', '', '', { a: rnd(idxIPC[3] - 100, 2), tol: 0.01 }],
            hints: ['Factor = 1 + inflación/100.', 'Índice del mes = índice del mes anterior · factor.'],
            explain: `Índices: ${idxIPC.map(v => fmt(v, 2)).join('; ')}. Acumulada = ${fmt(idxIPC[3] - 100, 2)} %, mayor que la suma simple (8 %).`
          },
          {
            id: 'fin-4-08', type: 'match',
            q: 'Unir cada necesidad con la herramienta que corresponde.',
            pairs: [
              { l: 'Inflación de varios meses', r: 'Multiplicar los factores mensuales' },
              { l: 'Comparar un sueldo de hace dos años con el actual', r: 'Deflactar con un índice de precios' },
              { l: 'Saber si un aumento le ganó a los precios', r: '(1 + aumento) ÷ (1 + inflación) − 1' },
              { l: 'Valor en pesos de cada fecha sin corregir', r: 'Valor nominal' },
              { l: 'Lo que podés comprar con tu ingreso', r: 'Poder adquisitivo' }
            ],
            explain: 'Con estas herramientas se compara cualquier ingreso o precio a lo largo del tiempo.'
          }
        ]
      },

      // ---------------------------------------------------------------- 5
      {
        id: 'fin-5', title: 'Tarjetas de crédito y préstamos: cuotas, CFT y costo real', level: 2,
        lesson: `
<p>En un préstamo con <b>sistema francés</b> pagás una <b>cuota fija</b> cada período. Cada cuota tiene dos partes: <b>interés</b> (sobre el saldo que debés) y <b>amortización</b> (lo que baja la deuda). Al principio la cuota tiene más interés; al final, más amortización.</p>
<p>Cuota = C · i ÷ (1 − (1 + i)<sup>−n</sup>), con C = capital, i = tasa por período en decimal, n = cantidad de cuotas.</p>
<p><b>Ejemplo hipotético:</b> C = ${$(100000)}, i = 2 % mensual, n = 3. Cuota = ${$(CR.c, 2)}.</p>
<table>
<tr><th>Cuota</th><th>Saldo inicial</th><th>Interés (2 %)</th><th>Amortización</th><th>Cuota</th><th>Saldo final</th></tr>
${CR.rows.map(r => `<tr><td>${r.k}</td><td>${$(r.ini, 2)}</td><td>${$(r.int, 2)}</td><td>${$(r.am, 2)}</td><td>${$(r.c, 2)}</td><td>${$(r.fin, 2)}</td></tr>`).join('\n')}
</table>
<p>Total pagado = ${$(CR.c, 2)} · 3 = ${$(rnd(CR.c * 3, 2), 2)}, o sea unos ${$(rnd(CR.c * 3 - 100000, 2), 2)} de intereses (hay pequeñas diferencias por redondeo).</p>
<p><b>CFT</b> (costo financiero total): incluye la tasa de interés <u>más</u> comisiones, seguros e impuestos. Es el número que hay que comparar entre ofertas, no solo la tasa de interés.</p>
<p><b>Tarjeta de crédito:</b> si pagás el <b>total</b> del resumen antes del vencimiento, normalmente no pagás interés de financiación. Si pagás el <b>mínimo</b>, el resto queda financiado y genera interés. Ejemplo: resumen de ${$(200000)}, pagás ${$(20000)} y queda ${$(180000)}; con 6 % mensual de financiación (hipotético), se suman ${$(10800)} de interés.</p>
<p><b>Costo real</b> = total pagado − precio de contado. Una compra "en cuotas" nunca sale igual que de contado, salvo que sea en cuotas sin interés.</p>`,
        exercises: [
          {
            id: 'fin-5-01', type: 'steps',
            q: 'Un televisor hipotético cuesta <b>$300.000</b> de contado y se ofrece en <b>6 cuotas fijas de $58.000</b>. (Sin puntos de miles.)',
            steps: [
              { q: 'Total pagado en cuotas', a: 348000, unit: '$', hint: '58000 · 6', explain: '58000 · 6 = 348000' },
              { q: 'Costo financiero (total − contado)', a: 48000, unit: '$', explain: '348000 − 300000 = 48000' },
              { q: '¿Qué % más pagás respecto del precio de contado?', a: 16, unit: '%', hint: '48000 ÷ 300000', explain: '48000 ÷ 300000 = 0,16 → 16 %' }
            ],
            explain: 'El costo real de financiarse es total pagado − precio de contado.'
          },
          {
            id: 'fin-5-02', type: 'steps',
            q: 'Préstamo hipotético de <b>$100.000</b>, tasa <b>2 % mensual</b>, sistema francés, <b>3 cuotas</b>. Redondeá la cuota a 2 decimales y usala para los pasos siguientes.',
            steps: [
              { q: 'Cuota fija', a: CR.c, tol: 0.01, unit: '$', hint: 'C · i ÷ (1 − (1 + i)^−n)', explain: `100000 · 0,02 ÷ (1 − 1,02^−3) = ${fmt(CR.c)}` },
              { q: 'Interés de la primera cuota', a: 2000, unit: '$', hint: 'saldo inicial · i', explain: '100000 · 0,02 = 2000' },
              { q: 'Total pagado (cuota redondeada · 3)', a: rnd(CR.c * 3, 2), tol: 0.01, unit: '$', explain: `${fmt(CR.c)} · 3 = ${fmt(CR.c * 3)}` },
              { q: 'Intereses totales pagados', a: rnd(CR.c * 3 - 100000, 2), tol: 0.01, unit: '$', explain: `${fmt(CR.c * 3)} − 100000 = ${fmt(CR.c * 3 - 100000)}` }
            ],
            explain: 'Con cuota fija, el interés de cada mes baja porque el saldo baja.'
          },
          {
            id: 'fin-5-03', type: 'steps',
            q: 'Cuotas con datos nuevos.',
            gen: R => {
              const C = R.int(5, 30) * 10000, ip = R.pick([2, 3, 4, 5]), n = R.pick([3, 6, 12]);
              const c = rnd(cuota(C, ip / 100, n), 2), tot = rnd(c * n, 2);
              return {
                q: `Préstamo hipotético de <b>${$(C)}</b> a <b>${ip} % mensual</b>, sistema francés, en <b>${n} cuotas</b>. Redondeá la cuota a 2 decimales (sin puntos de miles).`,
                steps: [
                  { q: 'Cuota fija', a: c, tol: 0.01, unit: '$', hint: 'C · i ÷ (1 − (1 + i)^−n)', explain: `${C} · ${fmt(ip / 100, 2)} ÷ (1 − ${fmt(1 + ip / 100, 2)}^−${n}) = ${fmt(c)}` },
                  { q: 'Interés de la primera cuota', a: rnd(C * ip / 100, 2), tol: 0.01, unit: '$', explain: `${C} · ${fmt(ip / 100, 2)} = ${fmt(C * ip / 100)}` },
                  { q: 'Total pagado (cuota · n)', a: tot, tol: 0.01, unit: '$', explain: `${fmt(c)} · ${n} = ${fmt(tot)}` },
                  { q: 'Intereses totales', a: rnd(tot - C, 2), tol: 0.01, unit: '$', explain: `${fmt(tot)} − ${C} = ${fmt(tot - C)}` }
                ]
              };
            },
            explain: 'A más cuotas, menor cuota pero más intereses totales.'
          },
          {
            id: 'fin-5-04', type: 'table',
            q: `Cronograma de un préstamo hipotético de <b>${$(90000)}</b> al <b>3 % mensual</b> en 3 cuotas. Cuota fija: <b>${$(T.c, 2)}</b>. Completá con 2 decimales (se acepta ±0,02) y sin puntos de miles. Redondeá cada interés a 2 decimales.`,
            cols: ['Cuota', 'Saldo inicial', 'Interés (3 %)', 'Amortización', 'Saldo final'],
            rows: T.rows.map((r, k) => [
              String(r.k),
              k === 0 ? $(r.ini, 2) : { a: r.ini, tol: 0.02 },
              k === 1 ? $(r.int, 2) : { a: r.int, tol: 0.02 },
              k === 2 ? $(r.am, 2) : { a: r.am, tol: 0.02 },
              k === 2 ? { a: 0, tol: 0.05 } : { a: r.fin, tol: 0.02 }
            ]),
            footer: ['Total', '', { a: rnd(T.rows.reduce((s, r) => s + r.int, 0), 2), tol: 0.03 }, { a: 90000, tol: 0.05 }, ''],
            hints: ['Interés = saldo inicial · 0,03.', 'Amortización = cuota − interés.', 'Saldo final = saldo inicial − amortización; el saldo inicial siguiente es ese saldo final.'],
            explain: `Las amortizaciones suman el capital (90.000) y los intereses suman ${fmt(T.rows.reduce((s, r) => s + r.int, 0))}. El saldo final llega a 0 (con diferencia de centavos por redondeo).`
          },
          {
            id: 'fin-5-05', type: 'mc', multi: false,
            q: 'El resumen de la tarjeta es de $200.000 y pagás solo el mínimo. ¿Qué pasa con el resto?',
            options: [
              { t: 'Queda financiado y se le suma interés de financiación (más impuestos).', ok: true, why: 'Lo no pagado es una deuda que genera costo hasta que se cancele.' },
              { t: 'Se perdona porque ya cumpliste con el mínimo.', ok: false, why: 'El mínimo evita la mora, no cancela la deuda.' },
              { t: 'Se paga más adelante sin ningún costo.', ok: false, why: 'Financiar el saldo tiene costo.' },
              { t: 'Se convierte automáticamente en cuotas sin interés.', ok: false, why: 'Las cuotas sin interés dependen de la promoción del comercio, no del pago mínimo.' }
            ],
            explain: 'Pagar el mínimo es una forma cara de financiarse.'
          },
          {
            id: 'fin-5-06', type: 'steps',
            q: 'Un resumen de tarjeta hipotético es de <b>$200.000</b>. Pagás el mínimo de <b>$20.000</b>. La financiación cuesta <b>6 % mensual</b> (ejemplo, sin impuestos adicionales) y no hacés compras nuevas. (Sin puntos de miles.)',
            steps: [
              { q: 'Saldo que queda financiado', a: 180000, unit: '$', explain: '200000 − 20000 = 180000' },
              { q: 'Interés del mes', a: 10800, unit: '$', hint: '180000 · 0,06', explain: '180000 · 0,06 = 10800' },
              { q: 'Deuda al próximo resumen', a: 190800, unit: '$', explain: '180000 + 10800 = 190800' }
            ],
            explain: 'Aunque pagaste 20.000, la deuda bajó solo 9.200 (de 200.000 a 190.800).'
          },
          {
            id: 'fin-5-07', type: 'classify',
            q: 'Clasificá cada concepto: ¿entra en el CFT de un préstamo o no?',
            cats: ['Entra en el CFT', 'No entra en el CFT'],
            items: [
              { t: 'Tasa de interés del préstamo', c: 0, why: 'Es el componente principal.' },
              { t: 'Comisión por otorgamiento', c: 0, why: 'Es un costo que pagás por tomar el préstamo.' },
              { t: 'Seguro de vida sobre el saldo (si es obligatorio)', c: 0, why: 'Es parte del costo de la operación.' },
              { t: 'Impuestos sobre los intereses', c: 0, why: 'El CFT incluye los impuestos que te cobran.' },
              { t: 'El precio de contado del bien que querés comprar', c: 1, why: 'No es costo del préstamo: es el precio del producto.' },
              { t: 'Un descuento del comercio por pagar en efectivo', c: 1, why: 'No pertenece al préstamo; es una oferta aparte.' }
            ],
            explain: 'El CFT suma todo lo que cuesta el crédito, no solo la tasa de interés.'
          },
          {
            id: 'fin-5-08', type: 'match',
            q: 'Unir cada término con su significado.',
            pairs: [
              { l: 'Capital', r: 'Monto prestado' },
              { l: 'Amortización', r: 'Parte de la cuota que reduce la deuda' },
              { l: 'Sistema francés', r: 'Cuota fija, con interés decreciente y amortización creciente' },
              { l: 'CFT', r: 'Costo total del crédito: tasa, comisiones, seguros e impuestos' },
              { l: 'Pago mínimo', r: 'Evita la mora pero deja saldo financiado' }
            ],
            explain: 'Estos términos aparecen en cualquier oferta de crédito o resumen de tarjeta.'
          }
        ]
      },

      // ---------------------------------------------------------------- 6
      {
        id: 'fin-6', title: 'Ahorro e inversión: plazo fijo, fondos y riesgo', level: 2,
        lesson: `
<p>Ahorrar es no gastar hoy; <b>invertir</b> es poner esa plata a trabajar aceptando alguna incertidumbre. Esta lección es conceptual, con números hipotéticos, y no es una recomendación de inversión.</p>
<table>
<tr><th>Instrumento</th><th>Idea</th><th>Riesgo relativo</th></tr>
<tr><td><b>Plazo fijo</b></td><td>Prestás plata al banco por un plazo y te devuelve capital + interés pactado</td><td>Bajo</td></tr>
<tr><td><b>Fondo común de inversión (FCI)</b></td><td>Muchas personas juntan plata y un administrador la invierte; vos comprás <i>cuotapartes</i></td><td>Depende de qué compre el fondo</td></tr>
<tr><td><b>Acciones</b></td><td>Pequeñas partes de una empresa</td><td>Alto</td></tr>
</table>
<p><b>Interés de plazo fijo</b> (tasa nominal anual): Interés = C · TNA · días ÷ 365.<br>
Ejemplo hipotético: C = ${$(200000)}, TNA 36 %, 30 días → 200000 · 0,36 · 30 ÷ 365 = ${$(200000 * 0.36 * 30 / 365, 2)}.</p>
<p><b>Riesgo y rendimiento</b> suelen ir juntos: una promesa de rendimiento mucho mayor que lo habitual casi siempre trae más riesgo (o es una estafa). <b>Diversificar</b> es repartir la plata en varios activos para que un mal resultado no lo arruine todo: "no poner todos los huevos en la misma canasta".</p>
<p><b>Fondo común de inversión:</b> si ponés ${$(100000)} y la cuotaparte vale ${$(250)}, tenés 400 cuotapartes. Si la cuotaparte sube a ${$(262.5, 2)}, tu inversión vale 400 · 262,50 = ${$(105000)}: rindió 5 %. También puede bajar.</p>
<p><b>Resumen de cuenta:</b> cada línea tiene fecha, concepto, <b>débito</b> (sale plata), <b>crédito</b> (entra plata) y <b>saldo</b>. Saldo nuevo = saldo anterior + créditos − débitos. Revisarlo sirve para detectar cobros que no reconocés.</p>`,
        exercises: [
          {
            id: 'fin-6-01', type: 'steps',
            q: 'Plazo fijo hipotético: <b>$200.000</b> a <b>30 días</b> con <b>TNA del 36 %</b>. Respondé con 2 decimales.',
            steps: [
              { q: 'Interés ganado', a: rnd(200000 * 0.36 * 30 / 365, 2), tol: 0.01, unit: '$', hint: 'C · TNA · días ÷ 365', explain: `200000 · 0,36 · 30 ÷ 365 = ${fmt(200000 * 0.36 * 30 / 365)}` },
              { q: 'Monto total al vencimiento', a: rnd(200000 + 200000 * 0.36 * 30 / 365, 2), tol: 0.01, unit: '$', explain: `200000 + ${fmt(200000 * 0.36 * 30 / 365)} = ${fmt(200000 + 200000 * 0.36 * 30 / 365)}` }
            ],
            explain: 'En 30 días se gana aproximadamente 36 % · 30/365 ≈ 2,96 % del capital.'
          },
          {
            id: 'fin-6-02', type: 'mc', multi: false,
            q: 'Un producto promete un rendimiento muy superior al de un plazo fijo y "sin riesgo". ¿Qué conclusión es razonable?',
            options: [
              { t: 'Hay que desconfiar: mayor rendimiento suele implicar mayor riesgo, o puede ser una estafa.', ok: true, why: 'Riesgo y rendimiento esperado suelen ir de la mano.' },
              { t: 'Es una gran oportunidad porque nadie pierde.', ok: false, why: 'Una promesa de rendimiento alto sin riesgo no es creíble.' },
              { t: 'Solo importa el rendimiento, el riesgo no se toma en cuenta.', ok: false, why: 'Ignorar el riesgo es el error más común al invertir.' },
              { t: 'Si es popular entre conocidos, entonces es seguro.', ok: false, why: 'La popularidad no es una garantía.' }
            ],
            explain: 'Antes de decidir, preguntate qué riesgo asumís a cambio del rendimiento prometido.'
          },
          {
            id: 'fin-6-03', type: 'tf',
            q: 'Marcá V o F.',
            statements: [
              { t: 'Diversificar significa repartir la plata en distintos activos para reducir el impacto de un mal resultado.', ok: true, why: 'Es la idea central de la diversificación.' },
              { t: 'Un fondo común de inversión puede perder valor.', ok: true, why: 'El valor de la cuotaparte sube o baja según los activos del fondo.' },
              { t: 'Todos los fondos comunes de inversión tienen el mismo riesgo.', ok: false, why: 'Depende de en qué invierten (renta fija, variable, mixtos...).' },
              { t: 'Una TNA mayor siempre es mejor sin mirar plazo ni riesgo.', ok: false, why: 'También cuentan el plazo, la liquidez y el riesgo de la entidad.' },
              { t: 'Revisar el resumen de cuenta ayuda a detectar cobros que no reconocés.', ok: true, why: 'Cada débito debería corresponderse con algo que hiciste.' }
            ],
            explain: 'Invertir bien empieza por entender qué comprás y qué puede pasar.'
          },
          {
            id: 'fin-6-04', type: 'classify',
            q: 'Ordená cada instrumento según su riesgo relativo (ejercicio conceptual).',
            cats: ['Riesgo relativo menor', 'Riesgo relativo mayor'],
            items: [
              { t: 'Plazo fijo en un banco regulado', c: 0, why: 'Capital y tasa pactados de antemano.' },
              { t: 'Caja de ahorro', c: 0, why: 'Disponible y con valor nominal estable.' },
              { t: 'Fondo de dinero (muy conservador)', c: 0, why: 'Invierte en instrumentos de corto plazo y bajo riesgo.' },
              { t: 'Acciones de una sola empresa', c: 1, why: 'El precio puede variar mucho y todo depende de una empresa.' },
              { t: 'Fondo de renta variable', c: 1, why: 'Sigue a mercados accionarios, que fluctúan.' },
              { t: 'Criptomonedas', c: 1, why: 'Su precio puede variar mucho en poco tiempo.' }
            ],
            explain: 'Menor riesgo no es "sin riesgo", y menor riesgo suele venir con menor rendimiento esperado.'
          },
          {
            id: 'fin-6-05', type: 'table',
            q: 'Resumen de cuenta hipotético de marzo. Saldo inicial: <b>$150.000</b>. Completá el saldo de cada línea y los totales (sin puntos de miles).',
            cols: ['Fecha', 'Concepto', 'Débito ($)', 'Crédito ($)', 'Saldo ($)'],
            rows: [
              ['02/03', 'Acreditación de sueldo', '', '800.000', { a: 950000 }],
              ['05/03', 'Pago de alquiler', '300.000', '', { a: 650000 }],
              ['08/03', 'Compra en supermercado', '85.500', '', { a: 564500 }],
              ['12/03', 'Transferencia recibida', '', '20.000', { a: 584500 }],
              ['15/03', 'Pago de servicios', '47.300', '', { a: 537200 }]
            ],
            footer: ['Totales', '', { a: 432800 }, { a: 820000 }, { a: 537200 }],
            hints: ['Saldo = saldo anterior + crédito − débito.', 'Comprobación: 150000 + créditos − débitos = saldo final.'],
            explain: 'Débitos: 300000+85500+47300 = 432800. Créditos: 800000+20000 = 820000. Saldo final: 150000 + 820000 − 432800 = 537200.'
          },
          {
            id: 'fin-6-06', type: 'steps',
            q: 'Invertís <b>$100.000</b> en un fondo común hipotético cuando la cuotaparte vale <b>$250</b>. Más tarde la cuotaparte vale <b>$262,50</b>. (Sin puntos de miles; usá punto o coma para decimales.)',
            steps: [
              { q: 'Cantidad de cuotapartes que comprás', a: 400, hint: '100000 ÷ 250', explain: '100000 ÷ 250 = 400' },
              { q: 'Valor de tu inversión cuando la cuotaparte vale 262,50', a: 105000, unit: '$', explain: '400 · 262,5 = 105000' },
              { q: 'Rendimiento (en %)', a: 5, unit: '%', explain: '5000 ÷ 100000 = 0,05 → 5 %' },
              { q: 'Si la cuotaparte hubiera bajado a $240, ¿cuál sería el valor de tu inversión?', a: 96000, unit: '$', explain: '400 · 240 = 96000: una pérdida de 4 %.' }
            ],
            explain: 'En un fondo, el valor depende del precio de la cuotaparte: puede subir o bajar.'
          },
          {
            id: 'fin-6-07', type: 'match',
            q: 'Unir cada término con su significado.',
            pairs: [
              { l: 'Plazo fijo', r: 'Depósito por un plazo con tasa pactada de antemano' },
              { l: 'Cuotaparte', r: 'Unidad de participación de un fondo común de inversión' },
              { l: 'Diversificación', r: 'Repartir la inversión en varios activos' },
              { l: 'Débito', r: 'Movimiento que resta saldo en el resumen' },
              { l: 'Crédito', r: 'Movimiento que suma saldo en el resumen' }
            ],
            explain: 'Son los conceptos básicos para entender productos de ahorro y su resumen.'
          },
          {
            id: 'fin-6-08', type: 'steps',
            q: 'Diversificación hipotética: repartís <b>$100.000</b> así: <b>60 %</b> en el activo A (que rinde <b>+4 %</b>) y <b>40 %</b> en el activo B (que rinde <b>−2 %</b>). (Sin puntos de miles.)',
            steps: [
              { q: 'Valor final de lo invertido en A', a: 62400, unit: '$', hint: '60000 · 1,04', explain: '60000 · 1,04 = 62400' },
              { q: 'Valor final de lo invertido en B', a: 39200, unit: '$', hint: '40000 · 0,98', explain: '40000 · 0,98 = 39200' },
              { q: 'Valor total de la cartera', a: 101600, unit: '$', explain: '62400 + 39200 = 101600' },
              { q: 'Rendimiento de la cartera (en %)', a: 1.6, tol: 0.01, unit: '%', hint: '0,6 · 4 + 0,4 · (−2)', explain: '2,4 − 0,8 = 1,6 %' }
            ],
            explain: 'El rendimiento de una cartera es el promedio ponderado de los rendimientos: la pérdida de B quedó compensada por A.'
          }
        ]
      },

      // ---------------------------------------------------------------- 7
      {
        id: 'fin-7', title: 'Integrador: planificar un año', level: 3,
        lesson: `
<p>Integramos todo en un caso <b>hipotético</b>: armar el plan de un año con ingresos, gastos, una compra en cuotas y un ahorro con interés compuesto. No es asesoramiento: es un ejercicio para practicar.</p>
<table>
<tr><th>Dato</th><th>Valor</th></tr>
<tr><td>Ingreso mensual neto</td><td>${$(900000)}</td></tr>
<tr><td>Bono de fin de año (una vez)</td><td>${$(450000)}</td></tr>
<tr><td>Gastos fijos mensuales</td><td>${$(420000)}</td></tr>
<tr><td>Gastos variables mensuales</td><td>${$(280000)}</td></tr>
<tr><td>Compra: heladera de contado</td><td>${$(480000)} en 6 cuotas fijas, 3 % mensual (sistema francés)</td></tr>
<tr><td>Ahorro</td><td>${$(500000)} a 2 % mensual compuesto durante 12 meses</td></tr>
</table>
<p><b>Pasos del plan:</b></p>
<ol>
<li><b>Ingresos del año</b> = 12 · mensual + bono.</li>
<li><b>Gastos del año</b> = 12 · (fijos + variables).</li>
<li><b>Sobrante mensual</b> = ingresos − gastos. Sobre eso se mide cuánto pesa una cuota.</li>
<li><b>Cuota</b> = C · i ÷ (1 − (1 + i)<sup>−n</sup>). Total pagado = cuota · n; costo financiero = total − precio de contado.</li>
<li><b>Ahorro</b> con interés compuesto: M = C · (1 + i)<sup>n</sup>.</li>
</ol>
<p>Idea para el análisis: antes de aceptar una cuota, comprobá que la cuota entre en el sobrante mensual <i>sin tocar</i> el fondo de emergencia, y mirá el costo financiero total, no solo el valor de la cuota.</p>`,
        exercises: [
          {
            id: 'fin-7-01', type: 'steps',
            q: 'Ingresos y gastos del año según la tabla de la lección. (Sin puntos de miles.)',
            steps: [
              { q: 'Ingresos anuales (12 sueldos + bono)', a: 11250000, unit: '$', hint: '900000 · 12 + 450000', explain: '900000 · 12 = 10800000; + 450000 = 11250000' },
              { q: 'Gastos mensuales totales (fijos + variables)', a: 700000, unit: '$', explain: '420000 + 280000 = 700000' },
              { q: 'Gastos anuales', a: 8400000, unit: '$', explain: '700000 · 12 = 8400000' },
              { q: 'Sobrante mensual (sin contar el bono)', a: 200000, unit: '$', explain: '900000 − 700000 = 200000' },
              { q: 'Sobrante anual', a: 2850000, unit: '$', explain: '11250000 − 8400000 = 2850000 (= 200000 · 12 + 450000)' }
            ],
            explain: 'El sobrante anual incluye el bono: 2.400.000 de los meses más 450.000 del bono.'
          },
          {
            id: 'fin-7-02', type: 'steps',
            q: 'Compra de una heladera de <b>$480.000</b> en <b>6 cuotas</b> al <b>3 % mensual</b> (sistema francés). Redondeá la cuota a 2 decimales y usala en los pasos siguientes.',
            steps: [
              { q: 'Cuota fija', a: HEL, tol: 0.01, unit: '$', hint: 'C · i ÷ (1 − (1 + i)^−n)', explain: `480000 · 0,03 ÷ (1 − 1,03^−6) = ${fmt(HEL)}` },
              { q: 'Total pagado (cuota · 6)', a: rnd(HEL * 6, 2), tol: 0.01, unit: '$', explain: `${fmt(HEL)} · 6 = ${fmt(HEL * 6)}` },
              { q: 'Costo financiero (total − precio de contado)', a: rnd(HEL * 6 - 480000, 2), tol: 0.01, unit: '$', explain: `${fmt(HEL * 6)} − 480000 = ${fmt(HEL * 6 - 480000)}` },
              { q: 'Sobrante mensual luego de pagar la cuota ($200.000 − cuota)', a: rnd(200000 - HEL, 2), tol: 0.01, unit: '$', explain: `200000 − ${fmt(HEL)} = ${fmt(200000 - HEL)}` }
            ],
            explain: 'Durante 6 meses, la cuota se come una parte importante del sobrante mensual.'
          },
          {
            id: 'fin-7-03', type: 'steps',
            q: 'Ahorro de <b>$500.000</b> al <b>2 % mensual compuesto</b> durante 12 meses. Respondé con 2 decimales.',
            steps: [
              { q: 'Monto final', a: rnd(500000 * Math.pow(1.02, 12), 2), tol: 0.01, unit: '$', hint: '500000 · 1,02¹²', explain: `500000 · 1,268242 = ${fmt(500000 * Math.pow(1.02, 12))}` },
              { q: 'Interés ganado', a: rnd(500000 * Math.pow(1.02, 12) - 500000, 2), tol: 0.01, unit: '$', explain: `${fmt(500000 * Math.pow(1.02, 12))} − 500000 = ${fmt(500000 * Math.pow(1.02, 12) - 500000)}` },
              { q: 'Tasa efectiva anual equivalente (en %, 2 decimales)', a: 26.82, tol: 0.01, unit: '%', explain: '1,02¹² − 1 = 0,2682 → 26,82 %' }
            ],
            explain: 'Con capitalización mensual del 2 %, la TNA es 24 % y la TEA, 26,82 %.'
          },
          {
            id: 'fin-7-04', type: 'table',
            q: `Planilla trimestral. La heladera se compra en el mes 1, así que las 6 cuotas caen en el 1.º y 2.º trimestre. Cuota: <b>${$(HEL, 2)}</b> (redondeada). Gastos: 700.000 por mes. Completá con 2 decimales y sin puntos de miles.`,
            cols: ['Trimestre', 'Ingresos', 'Gastos', 'Cuotas', 'Sobrante'],
            rows: [
              ['T1', '2.700.000', '2.100.000', { a: rnd(HEL * 3, 2), tol: 0.01 }, { a: rnd(600000 - HEL * 3, 2), tol: 0.01 }],
              ['T2', '2.700.000', '2.100.000', { a: rnd(HEL * 3, 2), tol: 0.01 }, { a: rnd(600000 - HEL * 3, 2), tol: 0.01 }],
              ['T3', '2.700.000', '2.100.000', { a: 0 }, { a: 600000 }],
              ['T4', { a: 3150000 }, '2.100.000', { a: 0 }, { a: 1050000 }]
            ],
            footer: ['Año', { a: 11250000 }, { a: 8400000 }, { a: rnd(HEL * 6, 2), tol: 0.01 }, { a: rnd(2850000 - HEL * 6, 2), tol: 0.01 }],
            hints: ['Cuotas del trimestre = cuota · 3 (en T1 y T2).', 'Sobrante = ingresos − gastos − cuotas.', 'T4 incluye el bono: 3 · 900000 + 450000.'],
            explain: `Sobrante anual = 2850000 − ${fmt(HEL * 6)} = ${fmt(2850000 - HEL * 6)}. Coincide con la suma de los cuatro trimestres.`
          },
          {
            id: 'fin-7-05', type: 'mc', multi: false,
            q: `En este caso, la cuota de la heladera (${$(HEL, 2)}) frente a un sobrante mensual de $200.000 representa aproximadamente...`,
            options: [
              { t: `el ${fmt(HEL / 2000, 0)} % del sobrante mensual, por lo que deja un margen acotado durante 6 meses`, ok: true, why: `${fmt(HEL)} ÷ 200000 ≈ ${fmt(HEL / 200000, 3)}: casi la mitad del sobrante.` },
              { t: 'el 5 % del sobrante, un impacto casi nulo', ok: false, why: 'Mucho menor que el valor real: la cuota es cerca de la mitad del sobrante.' },
              { t: 'más del 100 % del sobrante, por lo que genera déficit', ok: false, why: `La cuota (${fmt(HEL)}) es menor que 200.000.` },
              { t: 'exactamente un tercio del sobrante', ok: false, why: 'Un tercio serían 66.667; la cuota es bastante mayor.' }
            ],
            explain: 'Medir la cuota como porcentaje del sobrante (no del ingreso total) muestra el margen de maniobra real.'
          },
          {
            id: 'fin-7-06', type: 'tf',
            q: 'Marcá V o F sobre el plan.',
            statements: [
              { t: 'Comprar en cuotas con interés cuesta más que pagar de contado.', ok: true, why: 'El total pagado supera el precio de contado.' },
              { t: 'Para saber si una oferta es mejor conviene comparar el CFT y no solo el valor de la cuota.', ok: true, why: 'Una cuota chica puede esconder un plazo largo y más costo.' },
              { t: 'Si el sobrante del mes alcanza para la cuota, ya no hace falta pensar en el fondo de emergencia.', ok: false, why: 'El fondo cubre imprevistos, que son justamente lo que no está en el plan.' },
              { t: 'El ahorro al 2 % mensual compuesto rinde una TEA superior a la TNA de 24 %.', ok: true, why: '26,82 % > 24 %.' },
              { t: 'Los resultados de este caso valen para cualquier persona.', ok: false, why: 'Son datos inventados con fines educativos.' }
            ],
            explain: 'Un plan sólido combina flujo de caja, costo del crédito y reserva para imprevistos.'
          },
          {
            id: 'fin-7-07', type: 'fill', lang: 'text',
            q: 'Completá las fórmulas de la planilla del plan.',
            code: `sobrante = ingresos - gastos - [[0]]\ncuota = C * i / (1 - (1 + i) ** -[[1]])\nmonto_ahorro = ahorro * (1 + [[2]]) ** meses`,
            blanks: [
              { a: ['cuota', 'cuotas'], hint: 'lo que pagás del préstamo cada mes' },
              { a: ['n'], hint: 'cantidad de cuotas' },
              { a: ['i'], hint: 'tasa por período' }
            ],
            explain: 'Sobrante = ingresos − gastos − cuota; cuota francesa con n períodos; ahorro con (1 + i)^meses.'
          },
          {
            id: 'fin-7-08', type: 'match',
            q: 'Unir cada pregunta del plan con la herramienta que la responde.',
            pairs: [
              { l: '¿Cuánta plata sobra por mes?', r: 'Ingresos − gastos' },
              { l: '¿Cuánto vale la cuota fija de un préstamo?', r: 'Fórmula del sistema francés' },
              { l: '¿Cuánto cuesta realmente financiarme?', r: 'Total pagado − precio de contado' },
              { l: '¿Cuánto tendré luego de ahorrar con intereses sobre intereses?', r: 'Interés compuesto M = C(1 + i)ⁿ' },
              { l: '¿Mi sueldo le ganó a los precios?', r: '(1 + aumento) ÷ (1 + inflación) − 1' }
            ],
            explain: 'Cada decisión financiera cotidiana se reduce a una de estas herramientas.'
          }
        ]
      }
    ],
    exam: {
      title: 'Simulacro de Finanzas Personales',
      minutes: 40,
      pick: 12,
      types: ['mc', 'tf', 'fill', 'steps', 'table', 'classify', 'match'],
      note: 'Mezcla de teoría y cálculo: presupuesto, porcentajes, interés simple y compuesto, inflación, cuotas y ahorro. Tené a mano la calculadora y escribí los números sin puntos de miles. Todos los casos son hipotéticos y educativos.'
    }
  });
})();
