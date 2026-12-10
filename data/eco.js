/* Economía: entender precios, mercados, inflación y las noticias.
   Árbol: escasez y costo de oportunidad → oferta y demanda → (elasticidad) (estructuras de mercado) → macro: PBI, inflación, desempleo → dinero, bancos y tipo de cambio */
UTN.addSubject({
  id: 'eco',
  name: 'Economía',
  short: 'Economía',
  color: 'cs',
  blurb: 'Escasez, oferta y demanda, mercados, PBI, inflación, desempleo, dinero y tipo de cambio: para entender las noticias y decidir mejor.',
  stages: [
    {
      id: 'eco-1', title: 'Escasez, costo de oportunidad e incentivos', level: 1, req: [],
      lesson: `
<p>La economía estudia cómo las personas y las sociedades eligen qué hacer con <b>recursos escasos</b> (tiempo, plata, materias primas) frente a deseos ilimitados.</p>
<p><b>Costo de oportunidad</b>: lo que <b>dejás de hacer</b> al elegir algo. El costo de ir a la facultad no es solo la cuota: también el sueldo que no cobrás en esas horas. Toda decisión tiene uno.</p>
<p><b>Pensar en el margen</b>: las decisiones se toman sobre "una unidad más". ¿Me conviene estudiar <b>una hora más</b>? Depende de cuánto suma esa hora extra, no del total.</p>
<p><b>Incentivos</b>: las personas responden a premios y castigos. Si el colectivo es gratis, más gente lo usa. Si sube un impuesto al cigarrillo, se fuma menos. Muchas políticas fallan por ignorar cómo reacciona la gente.</p>
<p><b>Ventaja comparativa</b>: conviene especializarse en lo que tenés <b>menor costo de oportunidad</b>, aunque otro sea mejor en todo. De ahí vienen los beneficios del comercio.</p>`,
      exercises: [
        { id: 'eco-1-01', type: 'mc', q: 'Tenés la tarde libre: podés trabajar 4 horas y ganar $40.000, o ir a un curso gratis. ¿Cuál es el costo de oportunidad del curso?',
          options: [
            { t: '$40.000: lo que dejás de ganar.', ok: true, why: 'Aunque el curso sea gratis, renunciás a esa plata.' },
            { t: '$0, porque es gratis.', ok: false, why: 'Lo gratis también cuesta: tu tiempo tiene usos alternativos.' },
            { t: '4 horas, sin valor en plata.', ok: false, why: 'Las horas valen por lo que podrías hacer con ellas: acá, $40.000.' },
            { t: 'Lo que cuesta el curso para la institución.', ok: false, why: 'El costo de oportunidad es tuyo: lo que vos resignás.' }
          ],
          explain: 'Costo de oportunidad = la mejor alternativa a la que renunciás.' },
        { id: 'eco-1-02', type: 'tf', q: 'Marcá V o F.',
          statements: [
            { t: 'Si algo es gratis, no tiene costo de oportunidad.', ok: false, why: 'Siempre hay algo que dejás de hacer.' },
            { t: 'La gente responde a los incentivos.', ok: true, why: 'Principio básico de la economía.' },
            { t: 'Pensar en el margen es preguntar si conviene "una unidad más".', ok: true, why: 'Una hora más, un empleado más, una porción más.' },
            { t: 'Si un país es mejor que otro en producir todo, no le conviene comerciar.', ok: false, why: 'Por ventaja comparativa, ambos ganan especializándose.' }
          ],
          explain: 'Escasez → elección → costo de oportunidad: es la base de todo.' },
        { id: 'eco-1-03', type: 'classify', q: '¿El incentivo aumenta o disminuye la conducta?',
          cats: ['Aumenta', 'Disminuye'],
          items: [
            { t: 'Descuento del 30% en bicicletas → uso de bicicleta', c: 0, why: 'Más barato → más uso.' },
            { t: 'Impuesto alto a las bebidas azucaradas → consumo', c: 1, why: 'Más caro → menos consumo.' },
            { t: 'Multas fuertes por exceso de velocidad → manejar rápido', c: 1, why: 'Castigo.' },
            { t: 'Becas por promedio → horas de estudio', c: 0, why: 'Premio.' }
          ],
          explain: 'Antes de opinar de una medida, preguntá: ¿cómo va a reaccionar la gente?' },
        { id: 'eco-1-04', type: 'steps', q: 'Ana tarda 1 hora en programar una página y 2 horas en diseñar un logo. Beto tarda 3 horas en la página y 3 horas en el logo.',
          steps: [
            { q: '¿Cuántos logos "resigna" Ana por cada página que hace? (horas de página / horas de logo)', a: 0.5, tol: 0.01, explain: '1 / 2 = 0,5 logos.' },
            { q: '¿Y Beto?', a: 1, tol: 0.01, explain: '3 / 3 = 1 logo.' },
            { q: '¿Quién tiene ventaja comparativa en páginas? (1 = Ana, 2 = Beto)', a: 1, tol: 0, explain: 'Ana resigna menos: 0,5 < 1.' },
            { q: '¿Y en logos? (1 = Ana, 2 = Beto)', a: 2, tol: 0, explain: 'Para Beto un logo cuesta 1 página; para Ana, 2 páginas. Beto tiene menor costo de oportunidad.' }
          ],
          explain: 'Aunque Ana es más rápida en todo (ventaja absoluta), conviene que ella haga páginas y Beto logos.' }
      ]
    },
    {
      id: 'eco-2', title: 'Oferta, demanda y precio de equilibrio', level: 1, req: ['eco-1'],
      lesson: `
<p>En un mercado se encuentran compradores y vendedores:</p>
<ul>
<li><b>Demanda</b>: cuánto quieren comprar a cada precio. Si el precio sube, se compra <b>menos</b> (curva con pendiente negativa).</li>
<li><b>Oferta</b>: cuánto quieren vender a cada precio. Si el precio sube, se ofrece <b>más</b> (pendiente positiva).</li>
</ul>
<p>El <b>precio de equilibrio</b> es donde la cantidad demandada = cantidad ofrecida. Si el precio está por arriba hay <b>excedente</b> (sobra); por abajo, <b>escasez</b> (falta).</p>
<p>Cambio de <b>precio</b> → movimiento <b>a lo largo</b> de la curva. Cambio de otra cosa → <b>desplazamiento</b> de la curva:</p>
<ul>
<li>Demanda se desplaza por: ingresos, gustos, precio de sustitutos y complementos, expectativas.</li>
<li>Oferta se desplaza por: costos de producción, tecnología, clima, impuestos, cantidad de vendedores.</li>
</ul>
<p>Ejemplo: una sequía baja la oferta de trigo → sube el precio del pan.</p>
<p>Con curvas lineales: Qd = a − b·P y Qo = c + d·P. Igualando: <b>P* = (a − c) / (b + d)</b>.</p>`,
      exercises: [
        { id: 'eco-2-01', type: 'classify', q: '¿Qué curva se desplaza y hacia dónde?',
          cats: ['Demanda ↑', 'Demanda ↓', 'Oferta ↑', 'Oferta ↓'],
          items: [
            { t: 'Una moda hace que todos quieran zapatillas blancas', c: 0, why: 'Cambio de gustos.' },
            { t: 'Una helada arruina la cosecha de naranjas', c: 3, why: 'Menos producción.' },
            { t: 'Una máquina nueva abarata fabricar remeras', c: 2, why: 'Mejora tecnológica.' },
            { t: 'Bajan los sueldos y la gente sale menos a comer (restaurantes)', c: 1, why: 'Menores ingresos.' },
            { t: 'Sube mucho el precio del café y la gente compra más té (mercado del té)', c: 0, why: 'Sustituto más caro.' }
          ],
          explain: 'Preguntá: ¿cambió algo de los compradores (demanda) o de los vendedores (oferta)?' },
        { id: 'eco-2-02', type: 'steps',
          gen: (R) => {
            const b = R.int(2, 5), d = R.int(1, 4), P = R.int(10, 40);
            const c = R.int(0, 30);
            const Q = c + d * P;
            const a = Q + b * P;
            return {
              q: `Mercado de un producto: demanda <b>Qd = ${a} − ${b}·P</b>, oferta <b>Qo = ${c} + ${d}·P</b>.`,
              steps: [
                { q: '¿Cuál es el precio de equilibrio P*?', a: P, tol: 0.01, hint: 'Igualá Qd = Qo y despejá P.', explain: `${a} − ${b}P = ${c} + ${d}P → ${a - c} = ${b + d}P → P = ${P}.` },
                { q: '¿Cuál es la cantidad de equilibrio Q*?', a: Q, tol: 0.01, explain: `Q = ${c} + ${d}·${P} = ${Q}.` },
                { q: `Si el precio fuera ${P + 5}, ¿cuánto sobraría (Qo − Qd)?`, a: (c + d * (P + 5)) - (a - b * (P + 5)), tol: 0.01, explain: `Qo = ${c + d * (P + 5)}, Qd = ${a - b * (P + 5)}: excedente de ${(b + d) * 5}.` }
              ],
              explain: 'Arriba del equilibrio sobra producto; los vendedores tienden a bajar el precio.'
            };
          } },
        { id: 'eco-2-03', type: 'mc', q: 'El gobierno fija un precio máximo para el alquiler, por debajo del de equilibrio. ¿Qué se espera?',
          options: [
            { t: 'Escasez: más gente quiere alquilar y menos dueños ofrecen.', ok: true, why: 'A un precio menor, sube la cantidad demandada y baja la ofrecida.' },
            { t: 'Excedente de departamentos.', ok: false, why: 'Eso pasaría con un precio mínimo por arriba del equilibrio.' },
            { t: 'Nada cambia.', ok: false, why: 'Si el máximo está debajo del equilibrio, la cantidad ofrecida cae.' },
            { t: 'Suben los alquileres.', ok: false, why: 'El precio legal no puede subir; aparecen otros efectos (mercado informal, menos oferta).' }
          ],
          explain: 'Esto no dice si la medida es buena o mala: dice qué efectos hay que prever.' },
        { id: 'eco-2-04', type: 'tf', q: 'Marcá V o F.',
          statements: [
            { t: 'Si sube el precio de un bien, su curva de demanda se desplaza a la izquierda.', ok: false, why: 'Es un movimiento a lo largo de la curva, no un desplazamiento.' },
            { t: 'Si sube el precio de la yerba, puede bajar la demanda de termos (complemento).', ok: true, why: 'Los complementos se consumen juntos.' },
            { t: 'Una mejora tecnológica tiende a bajar el precio de equilibrio.', ok: true, why: 'La oferta aumenta.' },
            { t: 'En el precio de equilibrio no sobra ni falta.', ok: true, why: 'Qd = Qo.' }
          ],
          explain: 'Distinguir "movimiento" de "desplazamiento" es lo que más se pregunta.' }
      ]
    },
    {
      id: 'eco-3', title: 'Elasticidad y estructuras de mercado', level: 2, req: ['eco-2'],
      lesson: `
<p>La <b>elasticidad precio de la demanda</b> mide cuánto cambia la cantidad cuando cambia el precio:</p>
<p style="text-align:center"><b>E = % cambio en la cantidad / % cambio en el precio</b> (en valor absoluto)</p>
<ul>
<li>|E| &gt; 1: <b>elástica</b> (la gente reacciona mucho): bienes con sustitutos, de lujo.</li>
<li>|E| &lt; 1: <b>inelástica</b> (reacciona poco): bienes necesarios sin sustitutos (remedios, nafta a corto plazo).</li>
</ul>
<p>Si la demanda es inelástica, subir el precio <b>aumenta</b> la recaudación; si es elástica, la <b>baja</b>.</p>
<p><b>Estructuras de mercado</b>:</p>
<table>
<tr><th>Tipo</th><th>Vendedores</th><th>Poder sobre el precio</th><th>Ejemplo</th></tr>
<tr><td>Competencia perfecta</td><td>muchos, producto igual</td><td>ninguno</td><td>verduleros de un mercado</td></tr>
<tr><td>Competencia monopolística</td><td>muchos, productos diferenciados</td><td>algo</td><td>restaurantes, peluquerías</td></tr>
<tr><td>Oligopolio</td><td>pocos</td><td>bastante</td><td>telefonía, aerolíneas</td></tr>
<tr><td>Monopolio</td><td>uno</td><td>mucho</td><td>servicio de agua de una ciudad</td></tr>
</table>`,
      exercises: [
        { id: 'eco-3-01', type: 'steps',
          gen: (R) => {
            const dp = R.pick([10, 20, 25, 50]);
            const e = R.pick([0.2, 0.5, 1.5, 2]);
            const dq = dp * e;
            return {
              q: `El precio de un producto sube un <b>${dp}%</b> y la cantidad demandada cae un <b>${dq}%</b>.`,
              steps: [
                { q: '¿Cuánto vale la elasticidad (en valor absoluto)?', a: e, tol: 0.01, explain: `${dq} / ${dp} = ${e}.` },
                { q: '¿Es elástica o inelástica?', choices: ['Elástica (> 1)', 'Inelástica (< 1)'], a: e > 1 ? 0 : 1, explain: e > 1 ? 'Mayor que 1: la gente reacciona mucho.' : 'Menor que 1: la gente reacciona poco.' },
                { q: 'Al subir el precio, la recaudación del vendedor…', choices: ['Sube', 'Baja'], a: e > 1 ? 1 : 0, explain: e > 1 ? 'Pierde más clientes de lo que gana por precio.' : 'Pierde pocos clientes y cobra más a cada uno.' }
              ],
              explain: 'La elasticidad dice si subir el precio conviene o no.'
            };
          } },
        { id: 'eco-3-02', type: 'classify', q: '¿Demanda elástica o inelástica (a corto plazo)?',
          cats: ['Elástica', 'Inelástica'],
          items: [
            { t: 'Insulina para diabéticos', c: 1, why: 'Necesaria y sin sustitutos.' },
            { t: 'Una marca de gaseosa entre muchas', c: 0, why: 'Hay muchos sustitutos.' },
            { t: 'Sal de mesa', c: 1, why: 'Gasto chico y necesario.' },
            { t: 'Viajes de vacaciones al exterior', c: 0, why: 'Bien postergable, tipo lujo.' },
            { t: 'Nafta (esta semana)', c: 1, why: 'A corto plazo no podés cambiar de auto ni de trabajo.' }
          ],
          explain: 'Más sustitutos y menos necesidad → más elástica.' },
        { id: 'eco-3-03', type: 'match', q: 'Uní cada estructura con su ejemplo.',
          pairs: [
            { l: 'Competencia perfecta', r: 'Productores de soja que venden al precio internacional' },
            { l: 'Competencia monopolística', r: 'Cafeterías de un barrio' },
            { l: 'Oligopolio', r: 'Tres empresas de telefonía móvil' },
            { l: 'Monopolio', r: 'Una única distribuidora eléctrica en la ciudad' }
          ],
          explain: 'Menos competencia → más poder para fijar precios.' },
        { id: 'eco-3-04', type: 'tf', q: 'Marcá V o F.',
          statements: [
            { t: 'Un monopolio puede cobrar más que en competencia porque no tiene rivales.', ok: true, why: 'Por eso suelen regularse.' },
            { t: 'Los impuestos a bienes inelásticos recaudan mucho y cambian poco el consumo.', ok: true, why: 'Por eso se gravan cigarrillos y combustibles.' },
            { t: 'En competencia perfecta, cada vendedor puede subir su precio sin perder clientes.', ok: false, why: 'Si sube, le compran al de al lado.' },
            { t: 'En un oligopolio, lo que hace una empresa afecta a las otras.', ok: true, why: 'Por eso hay estrategias y a veces acuerdos ilegales (cartel).' }
          ],
          explain: 'La estructura del mercado explica precios y calidad.' }
      ]
    },
    {
      id: 'eco-4', title: 'Macroeconomía: PBI, inflación y desempleo', level: 2, req: ['eco-2'],
      lesson: `
<p>La <b>macroeconomía</b> mira la economía de un país entero.</p>
<ul>
<li><b>PBI</b> (producto bruto interno): valor de todos los bienes y servicios <b>finales</b> producidos en un país en un período. El <b>PBI real</b> descuenta la inflación (mide cantidades); el <b>nominal</b> no. <b>PBI per cápita</b> = PBI / población.</li>
<li><b>Inflación</b>: aumento <b>generalizado y sostenido</b> de los precios. Se mide con el <b>IPC</b> (índice de precios al consumidor), que sigue el precio de una canasta típica. Causas habituales: emisión de dinero por encima de lo que la economía demanda, déficit fiscal financiado con emisión, expectativas, shocks de costos.</li>
<li><b>Desempleo</b>: personas que buscan trabajo y no consiguen, sobre la población económicamente activa (los que trabajan + los que buscan). Quien no busca no cuenta como desempleado.</li>
</ul>
<p>Las inflaciones mensuales se <b>componen</b>: 5% mensual durante 12 meses no es 60% anual sino (1,05)¹² − 1 ≈ <b>79,6%</b>.</p>
<p><b>Política fiscal</b> (gasto público e impuestos, la maneja el Estado) y <b>política monetaria</b> (tasa de interés y cantidad de dinero, el Banco Central) son las dos herramientas principales.</p>`,
      exercises: [
        { id: 'eco-4-01', type: 'steps',
          gen: (R) => {
            const m = R.pick([2, 3, 4, 5, 8]);
            const n = 12;
            const anual = (Math.pow(1 + m / 100, n) - 1) * 100;
            return {
              q: `La inflación es del <b>${m}% mensual</b> durante todo el año.`,
              steps: [
                { q: '¿Cuál sería el error de multiplicar? (% · 12)', a: m * 12, tol: 0.01, explain: `${m} · 12 = ${m * 12}%: subestima la inflación real.` },
                { q: '¿Cuál es la inflación anual real en %? (1 decimal)', a: Math.round(anual * 10) / 10, tol: 0.15, hint: '(1 + m/100)^12 − 1', explain: `(1 + ${m}/100)^12 − 1 ≈ ${anual.toFixed(1).replace('.', ',')}%.` }
              ],
              explain: 'Los precios suben sobre precios que ya subieron: la inflación se compone, igual que el interés.'
            };
          } },
        { id: 'eco-4-02', type: 'steps', q: 'Un país tiene 40 millones de habitantes: 20 millones trabajan, 2 millones buscan trabajo sin conseguir y el resto no trabaja ni busca (estudiantes, jubilados, niños).',
          steps: [
            { q: '¿Cuál es la población económicamente activa (millones)?', a: 22, tol: 0, explain: '20 ocupados + 2 desocupados.' },
            { q: '¿Cuál es la tasa de desempleo en %? (1 decimal)', a: 9.1, tol: 0.1, explain: '2 / 22 ≈ 9,1%.' },
            { q: 'Si 500.000 desocupados se cansan y dejan de buscar, ¿cuál es la nueva tasa? (1 decimal)', a: 7, tol: 0.1, explain: '1,5 / 21,5 ≈ 7,0%. Bajó el desempleo sin que nadie consiguiera trabajo.' }
          ],
          explain: 'Por eso conviene mirar también la tasa de empleo y no solo la de desempleo.' },
        { id: 'eco-4-03', type: 'classify', q: '¿Se cuenta en el PBI del país?',
          cats: ['Sí', 'No'],
          items: [
            { t: 'Un auto fabricado este año en el país y vendido a un consumidor', c: 0, why: 'Bien final producido en el período.' },
            { t: 'La reventa de un auto usado de 2015', c: 1, why: 'Ya se contó cuando se produjo.' },
            { t: 'El acero que una automotriz compra para fabricar autos', c: 1, why: 'Es un bien intermedio: ya está incluido en el precio del auto.' },
            { t: 'Una clase particular cobrada', c: 0, why: 'Servicio final.' },
            { t: 'Cocinar en tu casa para tu familia', c: 1, why: 'No pasa por el mercado; no se mide.' }
          ],
          explain: 'Solo bienes y servicios FINALES producidos en el período, para no contar dos veces.' },
        { id: 'eco-4-04', type: 'tf', q: 'Marcá V o F.',
          statements: [
            { t: 'Si el PBI nominal sube 50% y la inflación fue 50%, la economía produjo aproximadamente lo mismo.', ok: true, why: 'El PBI real casi no cambió.' },
            { t: 'Que suba el precio de un solo producto ya es inflación.', ok: false, why: 'Inflación es un aumento generalizado y sostenido.' },
            { t: 'El Banco Central maneja la política monetaria.', ok: true, why: 'Tasa de interés y dinero.' },
            { t: 'Una persona que no busca trabajo cuenta como desempleada.', ok: false, why: 'Queda fuera de la población activa.' }
          ],
          explain: 'Estos indicadores aparecen en las noticias todas las semanas.' },
        { id: 'eco-4-05', type: 'match', q: 'Uní cada medida con el tipo de política.',
          pairs: [
            { l: 'Subir la tasa de interés', r: 'Monetaria contractiva' },
            { l: 'Bajar impuestos', r: 'Fiscal expansiva' },
            { l: 'Emitir más dinero', r: 'Monetaria expansiva' },
            { l: 'Reducir el gasto público', r: 'Fiscal contractiva' }
          ],
          explain: 'Expansiva = estimula la actividad (y puede generar inflación). Contractiva = enfría (baja inflación, puede subir desempleo).' }
      ]
    },
    {
      id: 'eco-5', title: 'Dinero, bancos y tipo de cambio', level: 3, req: ['eco-4'],
      lesson: `
<p>El <b>dinero</b> cumple tres funciones: <b>medio de cambio</b> (pagar), <b>unidad de cuenta</b> (poner precios) y <b>reserva de valor</b> (ahorrar). Con mucha inflación, la tercera falla y la gente busca otras monedas.</p>
<p>Los <b>bancos</b> prestan parte de lo que reciben en depósitos; así "crean" dinero (el <b>multiplicador bancario</b>). Por eso, si todos retiran a la vez (corrida), ningún banco tiene todo el efectivo.</p>
<p><b>Tasa de interés real</b> ≈ tasa nominal − inflación. Un plazo fijo al 30% anual con inflación del 40% te hace <b>perder</b> poder de compra (tasa real negativa). Fórmula exacta: (1 + nominal) / (1 + inflación) − 1.</p>
<p><b>Tipo de cambio</b>: cuántos pesos cuesta un dólar. Si sube (el peso se <b>deprecia</b>), las importaciones se encarecen y las exportaciones se vuelven más competitivas. Regímenes: <b>fijo</b> (el Banco Central lo sostiene), <b>flotante</b> (lo fija el mercado) o intermedios (bandas, flotación administrada).</p>
<p>La <b>balanza comercial</b> = exportaciones − importaciones. Si es positiva hay superávit y entran dólares.</p>`,
      exercises: [
        { id: 'eco-5-01', type: 'steps',
          gen: (R) => {
            const i = R.pick([20, 30, 40, 60, 80]);
            const pi = R.pick([25, 35, 50, 70, 100]);
            const real = ((1 + i / 100) / (1 + pi / 100) - 1) * 100;
            return {
              q: `Un plazo fijo paga <b>${i}% anual</b> y la inflación anual es <b>${pi}%</b>.`,
              steps: [
                { q: 'Aproximación: tasa real ≈ nominal − inflación. ¿Cuánto da (en %)?', a: i - pi, tol: 0.01, explain: `${i} − ${pi} = ${i - pi}.` },
                { q: 'Exacta: (1 + i) / (1 + π) − 1, en % con 1 decimal.', a: Math.round(real * 10) / 10, tol: 0.15, explain: `(1 + ${i}/100) / (1 + ${pi}/100) − 1 ≈ ${real.toFixed(1).replace('.', ',')}%.` },
                { q: '¿Ganás o perdés poder de compra?', choices: ['Gano', 'Pierdo'], a: real >= 0 ? 0 : 1, explain: real >= 0 ? 'La tasa le gana a la inflación.' : 'La inflación le gana a la tasa.' }
              ],
              explain: 'Lo que importa es la tasa real: cuánto más podés comprar después.'
            };
          } },
        { id: 'eco-5-02', type: 'match', q: 'Uní cada función del dinero con un ejemplo.',
          pairs: [
            { l: 'Medio de cambio', r: 'Pagar el colectivo' },
            { l: 'Unidad de cuenta', r: 'El menú dice "milanesa $12.000"' },
            { l: 'Reserva de valor', r: 'Guardar plata para las vacaciones' }
          ],
          explain: 'Con inflación alta, la reserva de valor es la primera función que se pierde.' },
        { id: 'eco-5-03', type: 'mc', q: 'El tipo de cambio pasa de $1.000 a $1.200 por dólar. ¿Qué efecto directo tiene?',
          options: [
            { t: 'Los productos importados se encarecen en pesos y los exportadores reciben más pesos por dólar.', ok: true, why: 'El peso se depreció un 20%.' },
            { t: 'Los importados se abaratan.', ok: false, why: 'Al revés: necesitás más pesos para el mismo dólar.' },
            { t: 'No afecta a nadie que no tenga dólares.', ok: false, why: 'Afecta los precios de todo lo que tiene componentes importados.' },
            { t: 'Baja la inflación automáticamente.', ok: false, why: 'Suele presionar los precios hacia arriba (traslado a precios).' }
          ],
          explain: 'Subir el tipo de cambio = depreciación del peso.' },
        { id: 'eco-5-04', type: 'tf', q: 'Marcá V o F.',
          statements: [
            { t: 'Los bancos guardan todo el dinero depositado en efectivo.', ok: false, why: 'Prestan una parte; solo guardan un encaje.' },
            { t: 'Con tasa real negativa, ahorrar en esa moneda hace perder poder de compra.', ok: true, why: 'La inflación le gana al interés.' },
            { t: 'En un régimen de tipo de cambio fijo, el Banco Central necesita reservas para sostenerlo.', ok: true, why: 'Vende dólares cuando hay presión.' },
            { t: 'Superávit comercial significa que se importa más de lo que se exporta.', ok: false, why: 'Es exportar más de lo que se importa.' }
          ],
          explain: 'Con esto podés leer la sección económica de un diario y entender qué está pasando.' }
      ]
    }
  ]
});
