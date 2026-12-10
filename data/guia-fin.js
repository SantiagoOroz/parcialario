/* Guía de lectura completa: Finanzas Personales (presupuesto, porcentajes, interés, inflación, cuotas, ahorro e inversión). Ejemplos hipotéticos y educativos, sin recomendaciones de productos. */
UTN.addGuide('fin', [
  {
    id: 'g-fin-1',
    title: 'Presupuesto: ingresos, gastos y fondo de emergencia',
    html: `
<p>Un <b>presupuesto</b> es un plan donde anotás cuánta plata <b>entra</b> (ingresos) y cuánta <b>sale</b> (gastos) en un período, normalmente un mes. Sirve para saber, antes de que termine el mes, si te sobra (<b>superávit</b>) o si te falta (<b>déficit</b>). Es la base de todo lo demás de la materia.</p>
<h3>Fórmula base</h3>
<p><b>Saldo del mes = ingresos − gastos.</b> Si el resultado es positivo hay superávit; si es negativo, déficit.</p>
<h3>Clasificación de gastos</h3>
<table><thead><tr><th>Concepto</th><th>Qué es</th><th>Ejemplos</th></tr></thead><tbody>
<tr><td><b>Gasto fijo</b></td><td>Monto casi igual todos los meses</td><td>alquiler, cuota del gimnasio, cuota de un seguro</td></tr>
<tr><td><b>Gasto variable</b></td><td>Cambia según el consumo o las decisiones</td><td>supermercado, salidas, ropa, servicios por consumo</td></tr>
<tr><td><b>Ahorro</b></td><td>Lo que apartás para después</td><td>fondo de emergencia, metas</td></tr>
</tbody></table>
<h3>Regla 50/30/20</h3>
<p>Es una guía, no una ley: 50 % para necesidades, 30 % para deseos y 20 % para ahorro o pago de deudas. Con ingresos hipotéticos de $900.000: necesidades $450.000, deseos $270.000 y ahorro $180.000. Los tres porcentajes suman 100 %, así que los montos suman el ingreso total.</p>
<h3>Fondo de emergencia</h3>
<p>Es plata de rápido acceso y bajo riesgo para imprevistos, como perder el trabajo o una reparación urgente. Un criterio habitual es juntar entre 3 y 6 meses de gastos esenciales.</p>
<p>Ejemplo: gastos esenciales de $300.000 por mes. Para 3 meses, el fondo es $300.000 × 3 = $900.000. Si podés ahorrar $50.000 por mes, tardás 900.000 ÷ 50.000 = <b>18 meses</b>.</p>
<p>Tiempo para juntar un objetivo = objetivo ÷ ahorro mensual. Si ahorrás más por mes, tardás menos.</p>
<h3>Trampas de parcial</h3>
<ul>
<li>Los gastos fijos no son "los que cambian mucho": eso describe a los variables.</li>
<li>Un presupuesto no es algo que se hace una vez. Se compara lo planificado con lo real y se ajusta.</li>
<li>El fondo de emergencia debe estar disponible: no conviene dejarlo en algo que pueda caer justo cuando lo necesitás.</li>
</ul>
<p>Todos los números de esta guía son inventados, con fines educativos.</p>
`
  },
  {
    id: 'g-fin-2',
    title: 'Porcentajes en la vida real: descuentos, aumentos e IVA',
    html: `
<p>Un porcentaje es una fracción sobre 100: 21 % = 0,21. La forma más segura de resolver problemas de porcentajes es usar <b>factores</b> multiplicativos. Escribí el factor antes de operar y evitás la mayoría de los errores.</p>
<table><thead><tr><th>Situación</th><th>Factor</th><th>Ejemplo</th></tr></thead><tbody>
<tr><td>Aumento de r %</td><td>1 + r/100</td><td>+8 % = ×1,08</td></tr>
<tr><td>Descuento de r %</td><td>1 − r/100</td><td>−20 % = ×0,80</td></tr>
<tr><td>Agregar IVA 21 %</td><td>×1,21</td><td>$10.000 pasan a $12.100</td></tr>
<tr><td>Quitar IVA 21 %</td><td>÷1,21</td><td>$12.100 pasan a $10.000</td></tr>
</tbody></table>
<h3>Descuentos y aumentos encadenados</h3>
<p>No se suman: se <b>multiplican</b> los factores. Un descuento de 20 % y después otro de 10 % no es 30 %:</p>
<p>Precio × 0,80 × 0,90 = precio × 0,72, o sea un descuento total de <b>28 %</b>. Con un precio de lista de $50.000: $50.000 → $40.000 (con 20 %) → $36.000 (con 10 % más).</p>
<p>Lo mismo con aumentos: un sueldo de $700.000 con +8 % queda en $756.000; después +5 % lo lleva a $793.800. El acumulado es 1,08 × 1,05 = 1,134, o sea <b>+13,4 %</b>, no 13 %.</p>
<h3>Variación porcentual</h3>
<p><b>Variación % = (valor final − valor inicial) ÷ valor inicial × 100.</b> Siempre se divide por el valor inicial, que es la base de comparación.</p>
<p>De $2.400 a $3.000: (3.000 − 2.400) ÷ 2.400 = 0,25, o sea <b>+25 %</b>. Si después vuelve de $3.000 a $2.400: −600 ÷ 3.000 = −0,20, o sea <b>−20 %</b>. Son los mismos $600, pero con bases distintas, por eso los porcentajes no coinciden.</p>
<h3>IVA 21 %</h3>
<p>Precio final = precio sin IVA × 1,21. Para recuperar el neto se <b>divide</b> por 1,21. No se resta el 21 % del precio final.</p>
<p>Ejemplo: precio final $121.000 → sin IVA = 121.000 ÷ 1,21 = <b>$100.000</b>, y el IVA contenido es $21.000. Error típico: calcular 121.000 × 0,79 = $95.590 como si fuera el neto.</p>
<h3>Trampas de parcial</h3>
<ul>
<li>Dos descuentos sucesivos de 20 % y 10 % equivalen a 28 %, no a 30 %.</li>
<li>Un aumento de 50 % seguido de una baja de 50 % no deja el precio igual: 1,5 × 0,5 = 0,75, queda 25 % más barato.</li>
<li>Un descuento de 100 % deja el precio en cero (factor 0), no en el doble.</li>
</ul>
`
  },
  {
    id: 'g-fin-3',
    title: 'Interés simple y compuesto, TNA y TEA',
    html: `
<p>El <b>interés</b> es el precio del dinero en el tiempo: lo que se gana por prestar plata o lo que se paga por usarla. Hay dos formas de calcularlo, y confundirlas es uno de los errores más frecuentes.</p>
<table><thead><tr><th></th><th>Interés simple</th><th>Interés compuesto</th></tr></thead><tbody>
<tr><td>Base de cálculo</td><td>Siempre el capital inicial</td><td>El capital más los intereses ya acumulados</td></tr>
<tr><td>Interés</td><td>I = C · i · n</td><td>I = M − C</td></tr>
<tr><td>Monto final</td><td>M = C · (1 + i · n)</td><td>M = C · (1 + i)<sup>n</sup></td></tr>
</tbody></table>
<p>C = capital inicial. i = tasa <b>por período</b>, en decimal (4 % = 0,04). n = cantidad de períodos. La tasa y el plazo tienen que estar en la misma unidad: si la tasa es mensual, el plazo se cuenta en meses.</p>
<h3>Ejemplo comparado</h3>
<p>Capital de $100.000 al 4 % mensual durante 3 meses:</p>
<ul>
<li><b>Simple</b>: M = 100.000 × (1 + 0,04 × 3) = <b>$112.000</b>. El interés es $4.000 cada mes.</li>
<li><b>Compuesto</b>: mes 1 = $104.000; mes 2 = 104.000 × 1,04 = $108.160; mes 3 = 108.160 × 1,04 = <b>$112.486,40</b>. Es decir, 100.000 × 1,04<sup>3</sup>.</li>
</ul>
<p>La diferencia de $486,40 es el <i>interés sobre interés</i>. Con un solo período, simple y compuesto dan lo mismo. A más períodos, el compuesto rinde más: te favorece si ahorrás, pero te perjudica si debés.</p>
<h3>TNA y TEA</h3>
<p>La <b>TNA</b> (tasa nominal anual) es una tasa anual "de vitrina": se informa con el año como base, pero no contempla cuántas veces por año se capitalizan los intereses. Con capitalización mensual, la tasa mensual es TNA ÷ 12.</p>
<p>La <b>TEA</b> (tasa efectiva anual) es lo que realmente se rinde o se paga en un año, con interés sobre interés incluido:</p>
<p><b>TEA = (1 + TNA/12)<sup>12</sup> − 1</b></p>
<p>Ejemplo: TNA de 24 % → 2 % mensual → TEA = 1,02<sup>12</sup> − 1 = 1,268242 − 1 = <b>26,82 %</b>. Por eso, para comparar productos, conviene mirar la <b>TEA</b> y no solo la TNA.</p>
<h3>Trampas de parcial</h3>
<ul>
<li>Usar la TNA anual directamente cuando la capitalización es mensual: hay que dividir por 12 para la tasa del período.</li>
<li>Usar n en años con una tasa mensual, o al revés.</li>
<li>Una TNA de 36 % con capitalización mensual no equivale a una TEA de 36 %: la TEA es 1,03<sup>12</sup> − 1 ≈ 42,58 %.</li>
</ul>
`
  },
  {
    id: 'g-fin-4',
    title: 'Inflación y poder adquisitivo',
    html: `
<p>La <b>inflación</b> es el aumento sostenido del nivel general de precios. Se mide con un <b>índice de precios</b> (IPC): se valora una canasta de bienes y servicios en dos fechas y se compara su costo. Todos los números de esta sección son hipotéticos.</p>
<h3>Inflación del período</h3>
<p><b>Inflación = (IPC final ÷ IPC inicial − 1) × 100.</b></p>
<p>Ejemplo: el IPC pasó de 200 a 250. 250 ÷ 200 = 1,25, o sea inflación de <b>25 %</b>. Una canasta que costaba $80.000 pasa a costar 80.000 × 1,25 = <b>$100.000</b>.</p>
<h3>Inflación acumulada</h3>
<p>La inflación de varios meses <b>no se suma: se multiplican los factores</b>. Con inflación de 3 %, 2 % y 4 % en tres meses seguidos:</p>
<p>1,03 × 1,02 × 1,04 = 1,092624, o sea una acumulada de <b>9,26 %</b>. Sumar directamente daría 9 %, y la diferencia de 0,26 pp aparece porque cada mes se aplica sobre precios ya subidos.</p>
<h3>Valor nominal y valor real</h3>
<table><thead><tr><th>Concepto</th><th>Qué significa</th></tr></thead><tbody>
<tr><td>Valor nominal</td><td>El monto en pesos de cada fecha, sin corregir</td></tr>
<tr><td>Valor real</td><td>El monto expresado en pesos de una misma fecha</td></tr>
<tr><td>Poder adquisitivo</td><td>Cuánto podés comprar con tu ingreso</td></tr>
</tbody></table>
<p>Para comparar sueldos de distintos momentos hay que <b>deflactar</b>: dividir por el factor de precios acumulado. Ejemplo: un sueldo de $500.000 sube 10 % y la inflación del período fue 20 %. El sueldo nuevo es $550.000 nominal, pero en pesos del inicio vale 550.000 ÷ 1,20 = $458.333,33.</p>
<p>La variación real del poder adquisitivo es <b>(1 + aumento nominal) ÷ (1 + inflación) − 1</b>. Aquí: 1,10 ÷ 1,20 − 1 = −0,0833, o sea <b>−8,33 %</b>. El sueldo "subió", pero compra menos.</p>
<h3>Otro ejemplo</h3>
<p>Año 1: sueldo $400.000, IPC 100. Año 3: sueldo $700.000, IPC 160. El sueldo nominal subió 75 %, pero el IPC subió 60 %. Deflactado: 700.000 ÷ 1,6 = $437.500 en pesos del año 1, que es un aumento real de unos <b>9,4 %</b>.</p>
<h3>Trampas de parcial</h3>
<ul>
<li>Un aumento nominal no implica aumento real: depende de la inflación del mismo período.</li>
<li>Restar aumento menos inflación (30 − 40 = −10 %) es una aproximación incorrecta. Hay que dividir los factores: 1,30 ÷ 1,40 = 0,9286, o sea −7,14 %.</li>
<li>Sumar las inflaciones mensuales en vez de multiplicarlas.</li>
</ul>
`
  },
  {
    id: 'g-fin-5',
    title: 'Préstamos, cuotas, tarjetas y costo financiero (CFT)',
    html: `
<p>En un préstamo con <b>sistema francés</b> se paga una <b>cuota fija</b> en cada período. Cada cuota tiene dos partes: el <b>interés</b> (sobre el saldo que todavía debés) y la <b>amortización</b> (lo que efectivamente baja la deuda). Al principio la cuota tiene más interés; al final, más amortización, porque el saldo es cada vez menor.</p>
<p><b>Cuota = C · i ÷ (1 − (1 + i)<sup>−n</sup>)</b>, donde C es el capital, i la tasa por período en decimal y n la cantidad de cuotas.</p>
<h3>Ejemplo con cronograma</h3>
<p>Capital $100.000, tasa 2 % mensual, 3 cuotas. Cuota = 2.000 ÷ (1 − 1,02<sup>−3</sup>) ≈ <b>$34.675,48</b>.</p>
<ul>
<li>Cuota 1: interés 100.000 × 0,02 = $2.000; amortización 34.675,48 − 2.000 = $32.675,48; saldo final $67.324,52.</li>
<li>Cuota 2: interés 67.324,52 × 0,02 = $1.346,49; amortización $33.328,99; saldo final $33.995,53.</li>
<li>Cuota 3: interés $679,91; amortización $33.995,57; saldo final 0 (con diferencias de centavos por redondeo).</li>
</ul>
<p>Total pagado ≈ 34.675,48 × 3 = $104.026,44, o sea unos $4.026 de intereses. Con cuota fija, el interés baja cada mes porque el saldo baja.</p>
<h3>Costo real de una compra en cuotas</h3>
<p>Costo real = total pagado − precio de contado. Ejemplo hipotético: un televisor de $300.000 de contado, o 6 cuotas fijas de $58.000. Total = 58.000 × 6 = $348.000. Costo financiero = $48.000, o sea un 16 % más que el contado. Una compra en cuotas sin interés es la única que sale igual.</p>
<h3>CFT: costo financiero total</h3>
<p>El <b>CFT</b> incluye la tasa de interés <u>más</u> comisiones, seguros obligatorios e impuestos. Es el número que hay que comparar entre ofertas, no solo la tasa. Entra en el CFT el costo de tomar el crédito; no entra el precio de contado del bien comprado.</p>
<h3>Tarjeta de crédito y pago mínimo</h3>
<p>Si pagás el <b>total</b> del resumen antes del vencimiento, normalmente no hay interés de financiación. Si pagás solo el <b>mínimo</b>, el resto queda financiado y genera interés. Ejemplo hipotético: resumen de $200.000, pagás $20.000 y quedan $180.000. Con 6 % mensual de financiación: interés = 180.000 × 0,06 = $10.800, y la deuda al próximo resumen sube a $190.800. Pagaste $20.000 y la deuda bajó solo $9.200.</p>
<h3>Trampas de parcial</h3>
<ul>
<li>Pagar el mínimo no cancela la deuda: evita la mora, pero el resto sigue generando costo.</li>
<li>Comparar solo el valor de la cuota: una cuota chica puede esconder un plazo largo y más costo total.</li>
<li>Usar la fórmula con i en porcentaje en vez de decimal (2 % = 0,02).</li>
</ul>
`
  },
  {
    id: 'g-fin-6',
    title: 'Ahorro e inversión: plazo fijo, fondos, riesgo y resumen de cuenta',
    html: `
<p>Ahorrar es no gastar hoy. <b>Invertir</b> es poner esa plata a trabajar aceptando cierta incertidumbre a cambio de un rendimiento esperado. Esta sección es conceptual y con números hipotéticos: no es una recomendación de inversión ni se elige ningún producto concreto.</p>
<h3>Instrumentos en términos generales</h3>
<table><thead><tr><th>Instrumento</th><th>Idea general</th><th>Riesgo relativo</th></tr></thead><tbody>
<tr><td><b>Plazo fijo</b></td><td>Depositás plata por un plazo y te devuelven capital más un interés pactado de antemano</td><td>Bajo, en general</td></tr>
<tr><td><b>Fondo común de inversión (FCI)</b></td><td>Muchas personas juntan plata y un administrador la invierte; comprás <i>cuotapartes</i></td><td>Depende de qué compre el fondo</td></tr>
<tr><td><b>Acciones</b></td><td>Pequeñas partes de una empresa</td><td>Alto, en general</td></tr>
</tbody></table>
<h3>Plazo fijo: cálculo de interés</h3>
<p><b>Interés = C · TNA · días ÷ 365.</b> Ejemplo hipotético: $200.000 a 30 días con TNA 36 %. Interés = 200.000 × 0,36 × 30 ÷ 365 = <b>$5.917,81</b>. Monto al vencimiento: $205.917,81. Es aproximadamente 36 % × 30/365 ≈ 2,96 % del capital.</p>
<h3>Riesgo y rendimiento</h3>
<p>Riesgo y rendimiento esperado suelen ir juntos. Una promesa de rendimiento muy superior a lo habitual, "sin riesgo", casi siempre es motivo para desconfiar: puede haber más riesgo del que se ve o directamente una estafa. Popularidad entre conocidos no es garantía de nada.</p>
<p>Menor riesgo no significa "sin riesgo", y en general viene con menor rendimiento esperado.</p>
<h3>Diversificación</h3>
<p>Diversificar es repartir la plata en varios activos para que un mal resultado en uno no arruine todo. Ejemplo hipotético: $100.000 repartidos 60 % en un activo que rinde +4 % y 40 % en otro que rinde −2 %. Valores finales: 60.000 × 1,04 = $62.400 y 40.000 × 0,98 = $39.200. Total $101.600, o sea rendimiento de <b>+1,6 %</b>. La pérdida de B quedó compensada por A. El rendimiento de la cartera es el promedio ponderado de los rendimientos.</p>
<h3>Fondo común: cuotapartes</h3>
<p>Si ponés $100.000 y la cuotaparte vale $250, comprás 100.000 ÷ 250 = <b>400 cuotapartes</b>. Si la cuotaparte sube a $262,50, la inversión vale 400 × 262,50 = $105.000: rindió 5 %. Si baja a $240, vale $96.000 y perdiste 4 %. El valor depende del precio de la cuotaparte, que puede subir o bajar.</p>
<h3>Resumen de cuenta</h3>
<p>Cada línea tiene fecha, concepto, <b>débito</b> (sale plata), <b>crédito</b> (entra plata) y <b>saldo</b>. Saldo nuevo = saldo anterior + créditos − débitos. Revisarlo sirve para detectar cobros que no reconocés.</p>
<h3>Trampas de parcial</h3>
<ul>
<li>Confundir débito con crédito: el débito resta saldo, el crédito lo suma.</li>
<li>Creer que todos los fondos comunes tienen el mismo riesgo: depende de en qué invierten.</li>
<li>Elegir solo por la TNA más alta, sin mirar plazo, liquidez y riesgo.</li>
</ul>
`
  },
  {
    id: 'g-fin-7',
    title: 'Integrador: planificar un año',
    html: `
<p>Este integrador junta todo lo anterior en un caso hipotético: ingresos, gastos, una compra en cuotas y un ahorro con interés compuesto. Es un ejercicio de práctica, no asesoramiento.</p>
<h3>Datos del caso</h3>
<table><thead><tr><th>Dato</th><th>Valor</th></tr></thead><tbody>
<tr><td>Ingreso mensual neto</td><td>$900.000</td></tr>
<tr><td>Bono de fin de año (una sola vez)</td><td>$450.000</td></tr>
<tr><td>Gastos fijos mensuales</td><td>$420.000</td></tr>
<tr><td>Gastos variables mensuales</td><td>$280.000</td></tr>
<tr><td>Compra: heladera de $480.000 de contado, o 6 cuotas fijas al 3 % mensual (sistema francés)</td><td>cuota ≈ $88.600</td></tr>
<tr><td>Ahorro de $500.000 al 2 % mensual compuesto durante 12 meses</td><td>TEA ≈ 26,82 %</td></tr>
</tbody></table>
<h3>Pasos del plan</h3>
<ol>
<li><b>Ingresos del año</b> = 12 × mensual + bono = 12 × 900.000 + 450.000 = <b>$11.250.000</b>.</li>
<li><b>Gastos del año</b> = 12 × (fijos + variables) = 12 × 700.000 = <b>$8.400.000</b>.</li>
<li><b>Sobrante mensual</b> = 900.000 − 700.000 = <b>$200.000</b>, sin contar el bono.</li>
<li><b>Sobrante anual</b> = 11.250.000 − 8.400.000 = <b>$2.850.000</b>, que equivale a 200.000 × 12 + 450.000.</li>
<li><b>Cuota</b> de la heladera: C · i ÷ (1 − (1 + i)<sup>−n</sup>) con C = 480.000, i = 0,03 y n = 6, lo que da unos $88.600. Total pagado ≈ $531.600. Costo financiero ≈ $51.600.</li>
<li><b>Ahorro</b>: 500.000 × 1,02<sup>12</sup> ≈ <b>$634.121</b>. Interés ganado ≈ $134.121. Su TEA es 26,82 %.</li>
</ol>
<h3>Cómo analizar una cuota</h3>
<p>Comparar la cuota contra el sobrante mensual: $88.600 frente a $200.000 es aproximadamente el 44 % del sobrante. Durante 6 meses esa cuota absorbe casi la mitad de lo que sobra, así que el margen real es acotado. Medir la cuota contra el sobrante (no contra el ingreso total) muestra el margen de maniobra real.</p>
<p>Antes de aceptar una cuota, verificá dos cosas: que entre en el sobrante mensual <i>sin tocar</i> el fondo de emergencia, y mirá el costo financiero total, no solo el valor de la cuota.</p>
<h3>Trampas de parcial</h3>
<ul>
<li>Olvidar que el bono es de una sola vez: no se multiplica por 12.</li>
<li>Calcular el costo financiero como cuota − precio, en vez de total pagado − precio.</li>
<li>Pensar que, porque el sobrante alcanza para la cuota, ya no hace falta el fondo de emergencia: el fondo cubre justamente los imprevistos que no están en el plan.</li>
</ul>
`
  },
  {
    id: 'g-fin-8',
    title: 'Errores típicos y trampas de parcial',
    html: `
<p>Gran parte de lo que se descuenta en finanzas no es falta de concepto, sino un error de procedimiento. Esta sección reúne los que más se repiten, para revisarlos antes de entregar.</p>
<h3>Porcentajes</h3>
<ul>
<li><b>Sumar descuentos o aumentos encadenados</b>: se multiplican los factores. 20 % y 10 % dan 28 %, no 30 %.</li>
<li><b>Base equivocada</b>: la variación porcentual se divide por el valor inicial. De 2.400 a 3.000 es +25 %, pero de 3.000 a 2.400 es −20 %.</li>
<li><b>Quitar el IVA restando 21 %</b>: se divide por 1,21.</li>
</ul>
<h3>Interés</h3>
<ul>
<li><b>Confundir TNA con TEA</b>: si la capitalización es mensual, la tasa del período es TNA ÷ 12, y la TEA se obtiene con (1 + TNA/12)<sup>12</sup> − 1.</li>
<li><b>Usar interés simple cuando el enunciado habla de capitalización</b>: en el compuesto el interés se calcula sobre el capital acumulado.</li>
<li><b>Mezclar unidades</b>: tasa mensual con plazo en años, o tasa anual con plazo en meses.</li>
<li><b>Tasa en porcentaje en la fórmula</b>: usá 0,02, no 2, dentro de las potencias.</li>
</ul>
<h3>Inflación y poder adquisitivo</h3>
<ul>
<li><b>Sumar las inflaciones</b>: se multiplican los factores mensuales.</li>
<li><b>Comparar sueldos sin deflactar</b>: hay que expresarlos en pesos de una misma fecha.</li>
<li><b>Creer que un aumento nominal es un aumento real</b>: depende de la inflación del período.</li>
</ul>
<h3>Préstamos y tarjetas</h3>
<ul>
<li><b>Mirar solo la cuota</b>: hay que mirar el total pagado y el CFT.</li>
<li><b>Creer que el pago mínimo cancela la deuda</b>: el saldo financiado sigue generando interés.</li>
<li><b>Confundir débito con crédito</b> en un resumen de cuenta.</li>
</ul>
<h3>Conceptos</h3>
<ul>
<li><b>Gasto fijo vs. variable</b>: se distingue por la estabilidad del monto, no por su importancia.</li>
<li><b>Riesgo</b>: menor riesgo no es "sin riesgo". Una promesa de alto rendimiento sin riesgo es motivo de desconfianza.</li>
<li><b>Diversificar</b> no elimina pérdidas: reduce el impacto de que un solo activo salga mal.</li>
</ul>
<h3>Antes de entregar, revisá</h3>
<ol>
<li>¿Escribiste la fórmula antes de reemplazar números?</li>
<li>¿La tasa está en decimal y en la misma unidad que el plazo?</li>
<li>¿Los porcentajes se multiplicaron (no se sumaron) cuando había encadenamiento?</li>
<li>¿Escribiste los montos sin puntos de miles, como pide el ejercicio?</li>
</ol>
`
  },
  {
    id: 'g-fin-9',
    title: 'Cómo estudiarla y repaso final',
    html: `
<p>Finanzas Personales se estudia mejor con cálculo a mano y con ejemplos cortos. La mayoría de los conceptos son sencillos, pero se pierden en las cuentas si no se practica el orden: escribir el factor, reemplazar, redondear al final.</p>
<h3>Plan de estudio sugerido</h3>
<ul>
<li><b>Primero</b>: dominá los factores (aumento, descuento, IVA) y la variación porcentual. Son la base de todo lo demás.</li>
<li><b>Después</b>: practicá interés simple y compuesto, y pasá de TNA a TEA hasta que te salga sin dudar.</li>
<li><b>Luego</b>: inflación acumulada y deflactación de sueldos, con ejemplos distintos.</li>
<li><b>Más adelante</b>: cuotas, cronogramas y costo financiero. Hacé al menos un cronograma completo a mano.</li>
<li><b>Por último</b>: el integrador, que junta presupuesto, cuota e interés compuesto en un solo plan.</li>
</ul>
<h3>Cómo practicar bien</h3>
<ul>
<li>Para cada ejercicio, escribí la fórmula antes de reemplazar números.</li>
<li>Verificá: en un presupuesto, los porcentajes suman 100 % y los montos suman el ingreso. En un cronograma, la amortización total es igual al capital.</li>
<li>Para cada error, preguntate qué concepto faltaba, no solo cuál era el número correcto.</li>
</ul>
<h3>Cuadro de resumen</h3>
<table><thead><tr><th>Tema</th><th>Idea clave</th><th>Fórmula o dato para recordar</th></tr></thead><tbody>
<tr><td>Presupuesto</td><td>Saldo = ingresos − gastos</td><td>Superávit si es positivo; déficit si es negativo</td></tr>
<tr><td>Fondo de emergencia</td><td>Gastos esenciales por meses</td><td>Entre 3 y 6 meses; tiempo = objetivo ÷ ahorro mensual</td></tr>
<tr><td>Porcentajes</td><td>Se multiplican los factores</td><td>Descuento 20 % y 10 % = 28 %; IVA: neto × 1,21</td></tr>
<tr><td>Variación %</td><td>Base = valor inicial</td><td>(final − inicial) ÷ inicial × 100</td></tr>
<tr><td>Interés simple</td><td>Siempre sobre el capital inicial</td><td>M = C · (1 + i · n)</td></tr>
<tr><td>Interés compuesto</td><td>Interés sobre interés</td><td>M = C · (1 + i)<sup>n</sup></td></tr>
<tr><td>TNA y TEA</td><td>TNA es nominal; TEA es efectiva</td><td>TEA = (1 + TNA/12)<sup>12</sup> − 1</td></tr>
<tr><td>Inflación</td><td>Se multiplican los factores</td><td>Acumulada = producto de (1 + inflación) − 1</td></tr>
<tr><td>Poder adquisitivo</td><td>Aumento real vs. inflación</td><td>(1 + aumento) ÷ (1 + inflación) − 1</td></tr>
<tr><td>Cuota francesa</td><td>Cuota fija, interés decreciente</td><td>C · i ÷ (1 − (1 + i)<sup>−n</sup>)</td></tr>
<tr><td>Costo financiero</td><td>Lo que cuesta financiarse</td><td>Total pagado − precio de contado</td></tr>
<tr><td>Plazo fijo</td><td>Interés proporcional a los días</td><td>C · TNA · días ÷ 365</td></tr>
<tr><td>Diversificación</td><td>Repartir para reducir el impacto de una pérdida</td><td>Rendimiento de cartera = promedio ponderado</td></tr>
<tr><td>Cuotapartes</td><td>Participación en un fondo</td><td>Cantidad = inversión ÷ valor de la cuotaparte</td></tr>
</tbody></table>
<p>Si en el examen dudás, volvé a la pregunta básica: ¿es una cuenta de porcentaje, de interés, de inflación o de cuotas? Con eso definido, la fórmula sale casi sola.</p>
`
  }
]);
