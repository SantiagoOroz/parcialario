/* Cocina y Alimentos · etapas extra */
(function(){
UTN.addStages('pra-coc', 999, [
{
  id: 'pra-coc-x1', title: 'Conservación y cocción segura: la cadena de frío y calor', level: 2,
  lesson: `
<p>La seguridad de un alimento depende de cuánto tiempo pasa en la <b>zona de peligro (5 a 60 °C)</b>, donde las bacterias se multiplican más rápido. La estrategia es simple: lo frío, bien frío; lo caliente, bien caliente.</p>
<h3>Temperaturas clave</h3>
<table>
<tr><th>Situación</th><th>Referencia</th></tr>
<tr><td>Heladera</td><td>5 °C o menos</td></tr>
<tr><td>Freezer</td><td>-18 °C</td></tr>
<tr><td>Comida caliente en servicio</td><td>60 °C o más</td></tr>
<tr><td>Recalentar sobras</td><td>Hasta que estén bien calientes en el centro (alrededor de 74 °C)</td></tr>
<tr><td>Pollo / carne picada</td><td>74 °C / 71 °C en el centro</td></tr>
</table>
<h3>Hábitos de conservación</h3>
<ul>
<li>Guardá las sobras en la heladera dentro de las <b>2 horas</b> de cocinadas (1 hora si hace mucho calor).</li>
<li>Dividí en recipientes poco profundos: se enfrían más rápido que una olla grande.</li>
<li>En la heladera, la carne cruda va <b>abajo</b>, para que no gotee sobre lo listo para comer.</li>
<li>Rotulá con fecha; las sobras cocidas suelen aguantar unos 3 a 4 días refrigeradas.</li>
<li>No vuelvas a congelar lo que descongelaste a temperatura ambiente.</li>
</ul>
<h3>Contaminación cruzada</h3>
<p>Es el pasaje de bacterias de un alimento crudo a otro listo. Se evita con tablas y utensilios separados, lavado de manos y limpiando las superficies. Ante una intoxicación o síntomas persistentes, consultá con un médico.</p>`,
  exercises: [
    { id:'pra-coc-x1-01', type:'mc', q:`Sobró guiso. ¿Qué conviene hacer?`,
      options:[
        {t:`Dividirlo en recipientes poco profundos y refrigerarlo dentro de las 2 horas.`, ok:true, why:`Se enfría más rápido y pasa menos tiempo en la zona de peligro.`},
        {t:`Dejar la olla tapada en la mesada hasta que se enfríe por completo.`, ok:false, why:`Una olla grande tarda horas en enfriarse, todo ese tiempo en zona de peligro.`},
        {t:`Guardarlo en el freezer sin rotular y sacarlo cuando haga falta.`, ok:false, why:`Sin fecha no sabés cuánto lleva guardado.`},
        {t:`Dejarlo toda la noche afuera porque está tapado.`, ok:false, why:`Tapar no frena las bacterias.`}],
      hints:[`Cuanto menos tiempo tibio, mejor.`],
      explain:`Recipientes chicos y heladera en menos de 2 horas.` },

    { id:'pra-coc-x1-02', type:'tf', q:`Marcá V o F sobre conservación.`,
      statements:[
        {t:`La carne cruda se ubica en el estante inferior de la heladera.`, ok:true, why:`Así no gotea sobre alimentos listos para comer.`},
        {t:`El freezer se mantiene a unos -18 °C.`, ok:true, why:`Es la referencia habitual de congelación.`},
        {t:`Hervir un alimento que estuvo toda la noche afuera lo vuelve siempre seguro.`, ok:false, why:`Algunas toxinas bacterianas resisten el calor; lo mejor es no arriesgar.`},
        {t:`La zona de peligro va aproximadamente de 5 a 60 °C.`, ok:true, why:`Ahí las bacterias se multiplican más rápido.`}],
      hints:[`Pensá en el orden de los estantes y en las temperaturas.`],
      explain:`Orden en la heladera, temperaturas de referencia y no confiar en el calor para arreglar un error.` },

    { id:'pra-coc-x1-03', type:'classify', q:`Clasificá cada temperatura según su ubicación respecto de la zona de peligro.`,
      cats:[`Por debajo (frío seguro)`, `Zona de peligro`, `Por encima (calor seguro)`],
      items:[
        {t:`4 °C`, c:0, why:`Es una temperatura de heladera.`},
        {t:`25 °C`, c:1, why:`Es temperatura ambiente: zona de peligro.`},
        {t:`70 °C`, c:2, why:`Mantiene la comida caliente de forma segura.`},
        {t:`-18 °C`, c:0, why:`Es la temperatura del freezer.`},
        {t:`37 °C`, c:1, why:`Es la temperatura ideal para el crecimiento bacteriano.`},
        {t:`74 °C`, c:2, why:`Es la cocción segura del pollo.`}],
      hints:[`Los límites son 5 °C y 60 °C.`],
      explain:`Ni por debajo de 5 ni por encima de 60 hay multiplicación importante.` },

    { id:'pra-coc-x1-04', type:'match', q:`Uní cada alimento o situación con su temperatura de referencia.`,
      pairs:[
        {l:`Pechuga de pollo (centro)`, r:`74 °C`},
        {l:`Carne picada (centro)`, r:`71 °C`},
        {l:`Freezer`, r:`-18 °C`},
        {l:`Heladera`, r:`5 °C o menos`}],
      hints:[`El pollo es el más alto de los alimentos crudos.`],
      explain:`Conocer los valores de referencia permite usar el termómetro con criterio.` },

    { id:'pra-coc-x1-05', type:'fill', lang:'plain', q:`Completá las reglas.`,
      code:`La zona de peligro va de 5 °C a [[0]] °C. Las sobras deben guardarse en la heladera dentro de las [[1]] horas.`,
      blanks:[ {a:['60'], hint:'límite superior'}, {a:['2','dos'], hint:'un número chico de horas'} ],
      hints:[`Son dos números fáciles de recordar.`],
      explain:`Zona de peligro hasta 60 °C y 2 horas como máximo a temperatura ambiente.` },

    { id:'pra-coc-x1-06', type:'order', lang:'plain', q:`Ordená los pasos para preparar y guardar pollo de manera segura.`,
      lines:[
        `Descongelar el pollo en la heladera`,
        `Lavarse las manos y usar una tabla exclusiva para crudos`,
        `Cocinar hasta 74 °C en el centro`,
        `Servir y dejar a mano solo lo necesario`,
        `Refrigerar las sobras dentro de las 2 horas`],
      distractors:[`Dejar las sobras toda la noche en la mesada`],
      hints:[`Del congelado a las sobras.`],
      explain:`Cada paso cuida un punto crítico: descongelado, higiene, cocción y enfriado.` }
  ]
},
{
  id: 'pra-coc-x2', title: 'Compras, porciones y costo por porción', level: 3,
  lesson: `
<p>Planificar bien evita comprar de más, desperdiciar y pasarse del presupuesto. Tres cálculos alcanzan para casi todo.</p>
<h3>1. Factor de escala</h3>
<p><code>factor = personas nuevas ÷ personas de la receta</code>. Si la receta es para 4 y necesitás para 6, el factor es 6 ÷ 4 = <b>1,5</b>. Multiplicá cada ingrediente por el factor.</p>
<table>
<tr><th>Ingrediente (4 personas)</th><th>x 1,5 (6 personas)</th></tr>
<tr><td>320 g de fideos</td><td>480 g</td></tr>
<tr><td>0,8 L de salsa</td><td>1,2 L</td></tr>
<tr><td>2 cebollas</td><td>3 cebollas</td></tr>
</table>
<h3>2. Cantidad por persona (referencias orientativas)</h3>
<ul>
<li>Pasta seca: 80 a 100 g por persona.</li>
<li>Carne con hueso: 300 a 400 g; sin hueso: 150 a 200 g.</li>
<li>Arroz crudo: 60 a 80 g.</li>
</ul>
<h3>3. Costo por porción</h3>
<p><code>costo por porción = costo total ÷ cantidad de porciones</code>. Sumá todos los ingredientes que comprás para la receta y dividí.</p>
<h3>Para comprar</h3>
<ul>
<li>Armá la lista por sectores del supermercado y revisá lo que ya tenés.</li>
<li>Redondeá hacia arriba al envase disponible: si necesitás 480 g de fideos y vienen de 500 g, comprás un paquete.</li>
<li>Comparar precio por kilo o por litro permite elegir mejor que mirar el precio del envase.</li>
</ul>`,
  exercises: [
    { id:'pra-coc-x2-01', type:'mc', q:`Una receta es para 4 personas y vas a cocinar para 10. ¿Cuál es el factor de escala?`,
      options:[
        {t:`2,5`, ok:true, why:`10 ÷ 4 = 2,5.`},
        {t:`1,5`, ok:false, why:`1,5 sería para 6 personas.`},
        {t:`6`, ok:false, why:`6 es la diferencia de personas, no el factor.`},
        {t:`0,4`, ok:false, why:`Dividiste al revés (4 ÷ 10).`}],
      hints:[`Personas nuevas sobre personas de la receta.`],
      explain:`El factor es 10 ÷ 4 = 2,5 y se aplica a todos los ingredientes.` },

    { id:'pra-coc-x2-02', type:'tf', q:`Marcá V o F sobre planificar compras.`,
      statements:[
        {t:`Comparar precio por kilo ayuda a elegir entre envases de distinto tamaño.`, ok:true, why:`El precio del envase solo no permite comparar.`},
        {t:`Si necesitás 480 g y los paquetes son de 500 g, comprás un paquete.`, ok:true, why:`Redondeás hacia arriba al envase disponible.`},
        {t:`Conviene comprar sin revisar la alacena, para no olvidarse nada.`, ok:false, why:`Revisar lo que ya tenés evita repetir compras.`},
        {t:`El costo por porción se calcula multiplicando el costo total por las porciones.`, ok:false, why:`Se divide el costo total por las porciones.`}],
      hints:[`Fijate en la operación: dividir o multiplicar.`],
      explain:`Revisar, comparar por unidad y redondear al envase son hábitos de compra eficientes.` },

    { id:'pra-coc-x2-03', type:'match', q:`Uní cada cálculo con su fórmula.`,
      pairs:[
        {l:`Factor de escala`, r:`Personas nuevas ÷ personas de la receta`},
        {l:`Costo por porción`, r:`Costo total ÷ cantidad de porciones`},
        {l:`Cantidad total de pasta`, r:`Gramos por persona x personas`},
        {l:`Precio por kilo`, r:`Precio del envase ÷ kilos del envase`}],
      hints:[`Todas son divisiones o multiplicaciones simples.`],
      explain:`Cuatro fórmulas simples cubren la mayoría de las planificaciones.` },

    { id:'pra-coc-x2-04', type:'classify', q:`Clasificá cada situación como ahorro o desperdicio.`,
      cats:[`Ahorra`, `Desperdicia`],
      items:[
        {t:`Armar la lista revisando primero la alacena`, c:0, why:`Evita duplicar productos.`},
        {t:`Comprar el doble "por las dudas" de verduras frescas`, c:1, why:`Las verduras frescas se pudren si no se usan.`},
        {t:`Comparar el precio por kilo entre marcas`, c:0, why:`Permite elegir mejor.`},
        {t:`Cocinar el doble y no guardar las sobras`, c:1, why:`La comida se tira.`},
        {t:`Congelar porciones sobrantes rotuladas`, c:0, why:`Se aprovecha en otra comida.`},
        {t:`Ir de compras con hambre`, c:1, why:`Aumenta las compras impulsivas.`}],
      hints:[`Pensá si se aprovecha o se tira.`],
      explain:`Planificar y conservar bien reduce el gasto y el desperdicio.` },

    { id:'pra-coc-x2-05', type:'order', lang:'plain', q:`Ordená los pasos para planificar una comida para un grupo.`,
      lines:[
        `Definir el menú y la cantidad de personas`,
        `Calcular el factor de escala de la receta`,
        `Multiplicar cada ingrediente por el factor`,
        `Restar lo que ya tenés en casa`,
        `Armar la lista y redondear a los envases disponibles`],
      distractors:[`Comprar todo al azar y calcular después`],
      hints:[`Primero cuántos, después cuánto, al final qué comprar.`],
      explain:`Del menú a la lista, con el stock restado antes de comprar.` },

    { id:'pra-coc-x2-06', type:'steps',
      q:`Receta para 4 personas: 320 g de fideos, 0,8 L de salsa y 480 g de carne picada. Vas a cocinar para 6. La compra total fue de $8.730 y rinde 6 porciones.`,
      steps:[
        {q:`¿Cuál es el factor de escala?`, a:1.5, tol:0, hint:`6 ÷ 4.`, explain:`6 ÷ 4 = 1,5.`},
        {q:`¿Cuántos gramos de fideos necesitás?`, a:480, tol:0, unit:'g', hint:`320 x 1,5.`, explain:`320 x 1,5 = 480 g.`},
        {q:`¿Cuántos litros de salsa?`, a:1.2, tol:0, unit:'L', hint:`0,8 x 1,5.`, explain:`0,8 x 1,5 = 1,2 L.`},
        {q:`¿Cuántos gramos de carne picada?`, a:720, tol:0, unit:'g', hint:`480 x 1,5.`, explain:`480 x 1,5 = 720 g.`},
        {q:`¿Cuál es el costo por porción (en pesos)?`, a:1455, tol:0, unit:'$', hint:`8.730 ÷ 6.`, explain:`8.730 ÷ 6 = 1.455 pesos por porción.`}],
      hints:[`Calculá el factor primero.`],
      explain:`Con el factor 1,5 escalás todo y el costo se divide por las porciones.` }
  ]
}
]);
})();
