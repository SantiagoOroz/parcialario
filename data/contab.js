/* Contabilidad, sueldos e impuestos: leer un recibo de sueldo, facturar, entender el IVA y el monotributo,
   la ecuación contable y los costos de un emprendimiento. Datos de Argentina; las normas cambian: verificá la versión vigente. */
UTN.addSubject({
  id: 'contab',
  name: 'Contabilidad, sueldos e impuestos',
  short: 'Contabilidad',
  color: 'pye',
  blurb: 'Lo que hace falta para trabajar o emprender: recibo de sueldo, aguinaldo y vacaciones, facturas e IVA, monotributo, la ecuación contable y cuánto cobrar para no perder plata.',
  stages: [
  {
    id: 'ctb-1', title: 'El recibo de sueldo: bruto, aportes y neto', level: 1, req: [],
    lesson: `
<p>En relación de dependencia, lo que figura en el contrato suele ser el sueldo <b>bruto</b>. Lo que cobrás es el <b>neto</b>: el bruto menos los <b>aportes</b> que te descuentan.</p>
<table>
<tr><th>Aporte del trabajador</th><th>%</th><th>Para qué</th></tr>
<tr><td>Jubilación (SIPA)</td><td>11 %</td><td>Sistema previsional</td></tr>
<tr><td>Ley 19.032 (PAMI)</td><td>3 %</td><td>Atención de jubilados</td></tr>
<tr><td>Obra social</td><td>3 %</td><td>Tu cobertura de salud</td></tr>
<tr><td><b>Total</b></td><td><b>17 %</b></td><td></td></tr>
</table>
<p>Puede haber además cuota sindical u otros descuentos, y, si el sueldo es alto, retención de Ganancias. El <b>empleador</b> paga aparte sus propias <b>contribuciones</b> (jubilación, PAMI, obra social, asignaciones familiares, ART), que no salen de tu bruto: por eso un empleado le cuesta a la empresa bastante más que su sueldo bruto.</p>
<h3>Aguinaldo y vacaciones (Ley de Contrato de Trabajo)</h3>
<ul>
<li><b>SAC (aguinaldo)</b>: en cada semestre corresponde el <b>50 % de la mejor remuneración mensual</b> de ese semestre. Se paga en junio y en diciembre (proporcional si trabajaste menos tiempo).</li>
<li><b>Vacaciones</b> según antigüedad: <b>14</b> días corridos (menos de 5 años), <b>21</b> (5 a 10), <b>28</b> (10 a 20) y <b>35</b> (más de 20). Se pagan a razón del sueldo mensual dividido <b>25</b> por cada día de vacaciones, lo que da un poco más que el sueldo normal.</li>
</ul>
<p>La <b>Ley de Modernización Laboral 27.802</b> (2026) mantuvo estos días y la fórmula del SAC, pero permite <b>fraccionar las vacaciones</b> de común acuerdo en tramos de al menos 7 días; también cambió la base de la indemnización por despido (ya no incluye aguinaldo ni vacaciones). Las leyes laborales cambian: verificá la norma vigente.</p>
<p>El recibo es un documento importante: revisá que estén tu categoría, tu fecha de ingreso y los aportes, porque de eso dependen tu jubilación y tu obra social. Con la clave fiscal de <b>ARCA</b> (ex AFIP) podés ver si tu empleador realmente deposita tus aportes.</p>`,
    exercises: [
      { id: 'ctb1-01', type: 'steps', q: 'Tu sueldo bruto es <b>$1.200.000</b>. Te descuentan solo los aportes de ley (17 %).',
        steps: [
          { q: 'Aporte jubilatorio (11 %)', a: 132000, unit: '$', explain: '1.200.000 · 0,11 = 132.000.' },
          { q: 'Total de aportes (17 %)', a: 204000, unit: '$', explain: '1.200.000 · 0,17 = 204.000.' },
          { q: 'Sueldo neto', a: 996000, unit: '$', explain: '1.200.000 − 204.000 = 996.000.' }
        ],
        explain: 'Cuando negocies un sueldo, aclarás si hablan de bruto o de neto: la diferencia es grande.' },
      { id: 'ctb1-02', type: 'steps', q: 'Aguinaldo. En el primer semestre cobraste de bruto: enero a abril $1.000.000 por mes, y mayo y junio $1.300.000.',
        steps: [
          { q: '¿Cuál es la mejor remuneración mensual del semestre?', a: 1300000, unit: '$', explain: 'La de mayo o junio.' },
          { q: 'Aguinaldo bruto de junio', a: 650000, unit: '$', explain: '50 % de 1.300.000 = 650.000 (también lleva aportes).' }
        ],
        explain: 'El SAC toma la mejor remuneración del semestre, no el promedio.' },
      { id: 'ctb1-03', type: 'steps', q: 'Vacaciones. Tenés 3 años de antigüedad y un sueldo mensual de $1.000.000.',
        steps: [
          { q: '¿Cuántos días corridos de vacaciones te corresponden?', a: 14, unit: 'días', explain: 'Menos de 5 años: 14 días.' },
          { q: 'Valor de cada día de vacaciones (sueldo ÷ 25)', a: 40000, unit: '$', explain: '1.000.000 ÷ 25 = 40.000.' },
          { q: 'Pago por las vacaciones', a: 560000, unit: '$', explain: '14 · 40.000 = 560.000.' }
        ],
        explain: 'Dividir por 25 en lugar de por 30 hace que el día de vacaciones valga más que un día normal.' },
      { id: 'ctb1-04', type: 'classify', q: '¿Lo paga el trabajador (descuento del bruto) o el empleador (contribución aparte)?', cats: ['Aporte del trabajador', 'Contribución del empleador'],
        items: [
          { t: '11 % de jubilación descontado del recibo', c: 0, why: 'Sale de tu bruto.' },
          { t: 'Seguro de riesgos del trabajo (ART)', c: 1, why: 'Lo paga la empresa.' },
          { t: '3 % de obra social descontado', c: 0, why: 'Sale de tu bruto.' },
          { t: 'Asignaciones familiares', c: 1, why: 'Contribución patronal.' },
          { t: '3 % de la Ley 19.032 (PAMI) en tu recibo', c: 0, why: 'Aporte personal.' }
        ],
        explain: 'Trabajador y empleador aportan al sistema; lo del empleador no se ve en tu neto, pero cuenta en el costo laboral.' },
      { id: 'ctb1-05', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'Con 7 años de antigüedad corresponden 21 días de vacaciones.', ok: true, why: 'Entre 5 y 10 años.' },
          { t: 'El aguinaldo se calcula con el promedio de los sueldos del semestre.', ok: false, why: 'Con la mejor remuneración mensual.' },
          { t: 'Con clave fiscal podés verificar si tu empleador deposita tus aportes.', ok: true, why: 'Desde los servicios de ARCA y ANSES.' },
          { t: 'Lo que le cuesta un empleado a la empresa es exactamente su sueldo bruto.', ok: false, why: 'Hay que sumar las contribuciones patronales.' }
        ],
        explain: 'Trabajar "en negro" significa no tener esos aportes: sin jubilación, sin obra social y sin ART.' }
    ]
  },
  {
    id: 'ctb-2', title: 'IVA, facturas y monotributo', level: 2, req: [],
    lesson: `
<h3>IVA</h3>
<p>El <b>Impuesto al Valor Agregado</b> grava el consumo. La tasa general es <b>21 %</b>; hay una reducida de <b>10,5 %</b> (algunos alimentos, construcción de vivienda, entre otros) y una de <b>27 %</b> (ciertos servicios públicos a empresas). Cada eslabón paga IVA solo sobre el valor que agrega:</p>
<p><b>IVA a pagar = IVA de las ventas (débito fiscal) − IVA de las compras (crédito fiscal)</b>.</p>
<p>Si un precio de $12.100 incluye IVA del 21 %, el IVA contenido es 12.100 × 21/121 = $2.100. Desde la Ley 27.743, los tickets al consumidor deben mostrar el IVA contenido. En <b>Tierra del Fuego</b> (Ley 19.640), las operaciones dentro del área aduanera especial están exentas de IVA.</p>
<h3>Monotributo o responsable inscripto</h3>
<table>
<tr><th></th><th>Monotributo</th><th>Responsable inscripto</th></tr>
<tr><td>Para</td><td>Pequeños contribuyentes, con tope de facturación anual por categoría</td><td>Cualquiera, obligatorio por encima del tope</td></tr>
<tr><td>Paga</td><td>Una cuota mensual fija: impuesto integrado + jubilación + obra social</td><td>IVA mensual (débito − crédito), Ganancias, aportes de autónomo</td></tr>
<tr><td>Factura</td><td><b>C</b></td><td><b>A</b> a otro responsable inscripto (IVA discriminado); <b>B</b> a consumidores finales</td></tr>
</table>
<p>Las categorías del monotributo van por letra según lo que facturás en 12 meses; hay que <b>recategorizarse</b> cada seis meses (a comienzo y a mitad de año, en las fechas que fija ARCA) y no pasarse del tope de la categoría más alta. Los topes y las cuotas se actualizan seguido por inflación: consultalos en ARCA. Las facturas se emiten electrónicamente desde ARCA.</p>
<h3>Otros impuestos que vas a escuchar</h3>
<p><b>Ganancias</b> (nacional, sobre ingresos por encima de un mínimo), <b>Ingresos Brutos</b> (provincial, sobre la facturación), <b>Bienes Personales</b> (patrimonio alto), <b>débitos y créditos bancarios</b> (un porcentaje de cada movimiento en cuenta).</p>`,
    exercises: [
      { id: 'ctb2-01', type: 'steps', q: 'Vendés un servicio a <b>$50.000 + IVA 21 %</b>.',
        steps: [
          { q: 'IVA de la factura', a: 10500, unit: '$', explain: '50.000 · 0,21 = 10.500.' },
          { q: 'Total a cobrar', a: 60500, unit: '$', explain: '50.000 + 10.500 = 60.500.' }
        ],
        explain: '"+ IVA" significa que el impuesto se suma al precio; "IVA incluido", que ya está adentro.' },
      { id: 'ctb2-02', type: 'steps', q: 'Un producto cuesta <b>$36.300 con IVA del 21 % incluido</b>.',
        steps: [
          { q: 'Precio sin IVA (36.300 ÷ 1,21)', a: 30000, unit: '$', explain: '36.300 ÷ 1,21 = 30.000.' },
          { q: 'IVA contenido', a: 6300, unit: '$', explain: '36.300 − 30.000 = 6.300.' }
        ],
        explain: 'Para sacar el IVA de un precio final se divide por 1,21; restar el 21 % da un resultado incorrecto.' },
      { id: 'ctb2-03', type: 'steps', q: 'Sos responsable inscripto. En el mes vendiste por $800.000 + IVA y compraste insumos por $300.000 + IVA (todo al 21 %).',
        steps: [
          { q: 'Débito fiscal (IVA de las ventas)', a: 168000, unit: '$', explain: '800.000 · 0,21 = 168.000.' },
          { q: 'Crédito fiscal (IVA de las compras)', a: 63000, unit: '$', explain: '300.000 · 0,21 = 63.000.' },
          { q: 'IVA a pagar en el mes', a: 105000, unit: '$', explain: '168.000 − 63.000 = 105.000 = 21 % del valor agregado (500.000).' }
        ],
        explain: 'Por eso se llama impuesto al valor "agregado": cada uno paga sobre lo que suma.' },
      { id: 'ctb2-04', type: 'classify', q: '¿Qué factura corresponde?', cats: ['Factura A', 'Factura B', 'Factura C'],
        items: [
          { t: 'Un responsable inscripto le vende a otro responsable inscripto', c: 0, why: 'Con IVA discriminado para que el comprador lo compute como crédito.' },
          { t: 'Un responsable inscripto le vende a un consumidor final', c: 1, why: 'El IVA va incluido en el precio.' },
          { t: 'Un monotributista le vende a cualquiera', c: 2, why: 'Los monotributistas emiten factura C.' },
          { t: 'Un responsable inscripto le vende a un turista que compra en su local', c: 1, why: 'Es un consumidor final.' }
        ],
        explain: 'La letra depende de la condición frente al IVA de quien vende y de quien compra.' },
      { id: 'ctb2-05', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'El monotributo incluye en una sola cuota el impuesto, la jubilación y la obra social.', ok: true, why: 'Es su gran simplificación.' },
          { t: 'Un monotributista puede facturar sin límite.', ok: false, why: 'Cada categoría tiene un tope anual: si superás el de tu categoría te recategorizás hacia arriba, y si superás el de la más alta quedás excluido y pasás a responsable inscripto.' },
          { t: 'Ingresos Brutos es un impuesto provincial.', ok: true, why: 'Lo cobra cada provincia sobre la facturación.' },
          { t: 'La recategorización del monotributo se hace cada seis meses.', ok: true, why: 'Dos veces por año (las fechas las fija ARCA), según lo facturado en los últimos 12 meses.' }
        ],
        explain: 'Antes de empezar a facturar conviene consultar a un contador: un error de categoría sale caro.' }
    ]
  },
  {
    id: 'ctb-3', title: 'La ecuación contable y los estados básicos', level: 2, req: [],
    lesson: `
<p>Toda la contabilidad se apoya en una igualdad:</p>
<p style="text-align:center"><b>Activo = Pasivo + Patrimonio neto</b></p>
<ul>
<li><b>Activo</b>: lo que la empresa tiene o le deben (caja, banco, mercadería, cuentas a cobrar, máquinas).</li>
<li><b>Pasivo</b>: lo que debe a terceros (proveedores, préstamos, impuestos a pagar).</li>
<li><b>Patrimonio neto</b>: lo que es de los dueños (lo que aportaron más las ganancias acumuladas).</li>
</ul>
<p>Cada operación afecta al menos dos cuentas y la igualdad se mantiene: es la <b>partida doble</b> (debe y haber), en uso desde el Renacimiento.</p>
<h3>Los estados básicos</h3>
<ul>
<li><b>Estado de situación patrimonial</b> (balance): una "foto" de activo, pasivo y patrimonio en una fecha.</li>
<li><b>Estado de resultados</b>: una "película" del período: ingresos − gastos = ganancia o pérdida.</li>
<li><b>Estado de flujo de efectivo</b>: de dónde vino y adónde fue la plata.</li>
</ul>
<h3>Ganancia no es caja</h3>
<p>Una venta a 90 días es un ingreso del mes (criterio de lo <b>devengado</b>), pero la plata todavía no entró. Una empresa puede ganar plata en los papeles y <b>quedarse sin efectivo</b> para pagar sueldos. Por eso se controlan a la vez el resultado y el flujo de caja.</p>`,
    exercises: [
      { id: 'ctb3-01', type: 'classify', q: '¿Activo, pasivo o patrimonio neto?', cats: ['Activo', 'Pasivo', 'Patrimonio neto'],
        items: [
          { t: 'Plata en la cuenta bancaria', c: 0, why: 'Lo que la empresa tiene.' },
          { t: 'Deuda con un proveedor', c: 1, why: 'Lo que debe.' },
          { t: 'Capital aportado por los socios', c: 2, why: 'Es de los dueños.' },
          { t: 'Facturas que los clientes todavía no pagaron', c: 0, why: 'Cuentas a cobrar: le deben a la empresa.' },
          { t: 'Préstamo bancario', c: 1, why: 'Deuda con terceros.' },
          { t: 'Mercadería en el depósito', c: 0, why: 'Bienes de la empresa.' }
        ],
        explain: 'Si sabés clasificar cuentas, podés leer un balance.' },
      { id: 'ctb3-02', type: 'steps', q: 'Un emprendimiento tiene: caja $200.000, mercadería $500.000, una máquina $1.300.000; debe $400.000 a proveedores y $600.000 al banco.',
        steps: [
          { q: 'Total del activo', a: 2000000, unit: '$', explain: '200.000 + 500.000 + 1.300.000 = 2.000.000.' },
          { q: 'Total del pasivo', a: 1000000, unit: '$', explain: '400.000 + 600.000 = 1.000.000.' },
          { q: 'Patrimonio neto', a: 1000000, unit: '$', explain: 'Activo − pasivo = 2.000.000 − 1.000.000.' }
        ],
        explain: 'El patrimonio neto es lo que quedaría para los dueños si se vendiera todo y se pagaran las deudas.' },
      { id: 'ctb3-03', type: 'mc', q: 'Comprás mercadería por $100.000 a crédito (le vas a pagar al proveedor en 30 días). ¿Qué pasa en la ecuación?',
        options: [
          { t: 'Sube el activo (mercadería) y sube el pasivo (deuda con el proveedor) en $100.000.', ok: true, why: 'La igualdad se mantiene.' },
          { t: 'Baja la caja en $100.000.', ok: false, why: 'Todavía no pagaste.' },
          { t: 'Sube el patrimonio neto.', ok: false, why: 'Comprar no genera ganancia.' },
          { t: 'No cambia nada.', ok: false, why: 'Cambian dos cuentas.' }
        ],
        explain: 'Partida doble: cada operación tiene dos caras y la ecuación siempre cierra.' },
      { id: 'ctb3-04', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'Una empresa con ganancias puede quedarse sin plata para pagar sueldos.', ok: true, why: 'Si vende a plazo y cobra tarde, el resultado y la caja no coinciden.' },
          { t: 'El balance muestra lo que pasó durante todo el año.', ok: false, why: 'Es una foto en una fecha; el estado de resultados muestra el período.' },
          { t: 'Activo = pasivo + patrimonio neto se cumple siempre.', ok: true, why: 'Es la base de la partida doble.' },
          { t: 'Una venta a 90 días se registra como ingreso recién cuando se cobra.', ok: false, why: 'Por lo devengado, se registra cuando se vende.' }
        ],
        explain: 'Muchos emprendimientos rentables cierran por problemas de caja, no por falta de ganancias.' },
      { id: 'ctb3-05', type: 'match', q: 'Uní cada estado contable con lo que muestra.',
        pairs: [
          { l: 'Estado de situación patrimonial', r: 'Qué se tiene y qué se debe en una fecha' },
          { l: 'Estado de resultados', r: 'Ingresos menos gastos del período' },
          { l: 'Flujo de efectivo', r: 'Entradas y salidas reales de dinero' },
          { l: 'Partida doble', r: 'Cada operación afecta al menos dos cuentas' }
        ],
        explain: 'Foto, película y movimiento de caja: tres miradas complementarias.' }
    ]
  },
  {
    id: 'ctb-4', title: 'Costos, precio y punto de equilibrio', level: 2, req: ['ctb-3'],
    lesson: `
<p>Para saber si un emprendimiento gana plata, separá los costos:</p>
<ul>
<li><b>Costos fijos</b>: no dependen de cuánto vendas (alquiler, sueldos fijos, internet, monotributo).</li>
<li><b>Costos variables</b>: crecen con cada unidad (materia prima, envases, comisión de la plataforma de pago).</li>
</ul>
<p>El <b>margen de contribución</b> por unidad es <b>precio − costo variable</b>: lo que cada venta aporta para cubrir los fijos. El <b>punto de equilibrio</b> es la cantidad que hay que vender para no ganar ni perder:</p>
<p style="text-align:center"><b>Unidades de equilibrio = Costos fijos ÷ (Precio − Costo variable unitario)</b></p>
<h3>Markup no es margen</h3>
<p>Si algo te cuesta $1.000 y le sumás 50 % (<b>markup</b>), lo vendés a $1.500. Pero tu <b>margen sobre el precio</b> es 500/1.500 = 33 %. Confundirlos lleva a calcular mal descuentos y comisiones.</p>
<h3>Errores comunes al poner precio</h3>
<ul>
<li>No contar tu propio tiempo como costo.</li>
<li>Olvidar comisiones, impuestos (Ingresos Brutos, IVA si corresponde) y envíos.</li>
<li>Copiar el precio de la competencia sin saber tus costos.</li>
<li>No actualizar precios con la inflación de los insumos.</li>
</ul>`,
    exercises: [
      { id: 'ctb4-01', type: 'steps', q: 'Vendés tortas: precio <b>$15.000</b>; ingredientes y caja por torta <b>$6.000</b>; costos fijos mensuales (alquiler de cocina, gas, monotributo) <b>$450.000</b>.',
        steps: [
          { q: 'Margen de contribución por torta', a: 9000, unit: '$', explain: '15.000 − 6.000 = 9.000.' },
          { q: 'Tortas por mes para el punto de equilibrio', a: 50, unit: 'tortas', explain: '450.000 ÷ 9.000 = 50.' },
          { q: 'Ganancia si vendés 70 tortas', a: 180000, unit: '$', explain: '(70 − 50) · 9.000 = 180.000.' }
        ],
        explain: 'Por encima del punto de equilibrio, cada unidad suma su margen de contribución a la ganancia.' },
      { id: 'ctb4-02', type: 'steps', q: 'Un producto te cuesta <b>$2.000</b> y le aplicás un <b>markup del 60 %</b>.',
        steps: [
          { q: 'Precio de venta', a: 3200, unit: '$', explain: '2.000 · 1,60 = 3.200.' },
          { q: 'Margen sobre el precio (%), con un decimal', a: 37.5, tol: 0.6, unit: '%', explain: '1.200 ÷ 3.200 = 37,5 %.' },
          { q: 'Si hacés un 30 % de descuento sobre el precio, ¿a cuánto lo vendés?', a: 2240, unit: '$', explain: '3.200 · 0,70 = 2.240.' },
          { q: '¿Cuánto ganás por unidad con ese descuento?', a: 240, unit: '$', explain: '2.240 − 2.000 = 240: el margen casi desaparece.' }
        ],
        explain: 'Un descuento del 30 % parece chico frente a un markup del 60 %, pero se lleva la mayor parte de la ganancia.' },
      { id: 'ctb4-03', type: 'classify', q: '¿Costo fijo o variable (para un emprendimiento de remeras estampadas)?', cats: ['Fijo', 'Variable'],
        items: [
          { t: 'Remeras lisas', c: 1, why: 'Una por unidad vendida.' },
          { t: 'Alquiler del taller', c: 0, why: 'Se paga igual vendas o no.' },
          { t: 'Tinta', c: 1, why: 'Depende de cuántas estampes.' },
          { t: 'Cuota mensual del monotributo', c: 0, why: 'Fija por categoría.' },
          { t: 'Comisión de la plataforma de pago por venta', c: 1, why: 'Es un porcentaje de cada venta.' },
          { t: 'Plan de internet', c: 0, why: 'Monto mensual fijo.' }
        ],
        explain: 'Separar fijos y variables es el primer paso para saber cuánto hay que vender.' },
      { id: 'ctb4-04', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'Un markup del 50 % equivale a un margen del 50 % sobre el precio.', ok: false, why: 'Equivale a un margen del 33 %.' },
          { t: 'Tu tiempo de trabajo es un costo aunque no te pagues sueldo.', ok: true, why: 'Si no lo contás, el negocio parece más rentable de lo que es.' },
          { t: 'Si el precio es menor que el costo variable, vender más aumenta la pérdida.', ok: true, why: 'Cada unidad tiene margen negativo.' },
          { t: 'El punto de equilibrio baja si suben los costos fijos.', ok: false, why: 'Sube: hay que vender más para cubrirlos.' }
        ],
        explain: 'Con estas cuentas simples se evitan los errores más caros de los emprendimientos.' },
      { id: 'ctb4-05', type: 'mc', q: 'Tus insumos subieron un 20 % pero mantuviste el precio. ¿Qué pasa con tu punto de equilibrio?',
        options: [
          { t: 'Sube: el margen de contribución por unidad baja, así que necesitás vender más para cubrir los fijos.', ok: true, why: 'Fijos ÷ (margen más chico) = más unidades.' },
          { t: 'Baja.', ok: false, why: 'Es al revés.' },
          { t: 'No cambia: solo depende de los costos fijos.', ok: false, why: 'Depende también del margen.' },
          { t: 'Desaparece.', ok: false, why: 'Siempre existe mientras el margen sea positivo.' }
        ],
        explain: 'Con inflación, revisar precios y costos seguido no es opcional.' }
    ]
  }
  ],
  exam: {
    title: 'Autoevaluación: contabilidad, sueldos e impuestos',
    minutes: 30,
    pick: 10,
    types: ['mc', 'tf', 'classify', 'match', 'steps'],
    note: 'Recibo de sueldo, SAC, vacaciones, IVA, facturas, monotributo, ecuación contable y costos.'
  }
});
