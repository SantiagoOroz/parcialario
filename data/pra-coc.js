/* Cocina y Alimentos */
UTN.addSubject({
  id: 'pra-coc',
  name: 'Cocina y Alimentos',
  short: 'Cocina',
  color: 'pra',
  blurb: 'Técnicas culinarias fundamentales, seguridad alimentaria, cortes con cuchillo y métodos de cocción.',
  stages: [
{
    id: 'pra-2', title: 'Cocina: técnicas básicas y seguridad alimentaria', level: 1,
    lesson: `
<p>Cocinar bien tiene dos caras: que <b>quede rico</b> y que <b>no enferme</b> a quien lo come. Las técnicas básicas sirven para lo primero; las reglas de higiene y temperatura, para lo segundo.</p>
<h3>La zona de peligro</h3>
<p>Las bacterias se multiplican más rápido entre unos <b>5 °C y 60 °C</b>. Por eso:</p>
<ul>
<li>Los alimentos perecederos van a la heladera apenas se pueda, idealmente a 5 °C o menos.</li>
<li>La comida cocida no debería quedar a temperatura ambiente más de dos horas.</li>
<li>Descongelá en la heladera o en agua fría, nunca sobre la mesada.</li>
</ul>
<h3>Temperaturas internas de referencia</h3>
<table>
<tr><th>Alimento</th><th>Referencia general</th></tr>
<tr><td>Pollo entero o pechuga</td><td>74 °C en el centro</td></tr>
<tr><td>Carne picada</td><td>71 °C en el centro</td></tr>
<tr><td>Pescado</td><td>Se desarma fácilmente con tenedor y deja de estar translúcido en el centro</td></tr>
</table>
<h3>Técnicas que conviene dominar</h3>
<p><b>Saltear</b> es cocinar en sartén bien caliente y con poca cantidad, para que se dore y no hierva. <b>Hervir</b> es cocinar en agua en burbujeo suave, ideal para cocciones largas. <b>Sellar</b> es someter la superficie de la carne a calor intenso para lograr color y sabor.</p>
<p>Con el cuchillo, la seguridad viene de la hoja afilada: exige menos fuerza y resbala menos. Mantené los dedos encogidos (la "garra") y cortá sobre una tabla estable.</p>
<p>Lavarse las manos antes de cocinar y después de tocar carne cruda, y usar tablas separadas para crudos y para alimentos listos para comer, son hábitos simples que previenen la mayoría de los problemas. Ante dudas por una intoxicación o una alergia alimentaria, consultá con un médico.</p>`,
    exercises: [
      { id:'pra-2-01', type:'mc', q:`¿Cuál es la zona de temperatura en la que las bacterias se multiplican con más rapidez?`,
        options:[
          {t:`Entre 5 °C y 60 °C.`, ok:true, why:`Es la zona de peligro: por eso los perecederos deben estar en frío o bien calientes, y no a temperatura ambiente.`},
          {t:`Entre 0 °C y 5 °C.`, ok:false, why:`Ese es el rango de la heladera. Frena el crecimiento, no lo acelera.`},
          {t:`Entre 60 °C y 100 °C.`, ok:false, why:`Con calor alto se mantiene la comida caliente y segura; por encima de 60 °C el crecimiento se frena.`},
          {t:`Por encima de 120 °C.`, ok:false, why:`A esa temperatura las bacterias no sobreviven en la mayoría de los casos.`}],
        hints:[`Pensá en la diferencia entre heladera y comida caliente.`, `La zona de peligro está entre el frío de la heladera y el calor de la cocción.`],
        explain:`La zona de peligro va de unos 5 °C a 60 °C. Por encima de 60 °C la comida se mantiene caliente y el crecimiento se frena; por debajo de 5 °C, la heladera lo frena. Por eso la regla es no dejar la comida en el medio.` },

      { id:'pra-2-02', type:'tf', q:`Marcá V o F sobre seguridad alimentaria.`,
        statements:[
          {t:`Descongelar pollo sobre la mesada a temperatura ambiente es una práctica segura.`, ok:false, why:`La superficie del alimento queda en la zona de peligro mientras el centro sigue congelado. Lo correcto es descongelar en la heladera o en agua fría.`},
          {t:`Dejar comida cocida fuera de la heladera más de dos horas aumenta el riesgo.`, ok:true, why:`Por encima del tiempo recomendado, la comida pasa demasiado tiempo en la zona de peligro.`},
          {t:`Es buena práctica usar la misma tabla para carne cruda y para verduras listas para comer sin lavar la tabla.`, ok:false, why:`Así se transfieren bacterias de la carne cruda a alimentos que no se cocinan. Conviene separar las tablas o lavarlas bien entre usos.`},
          {t:`Con carne picada, la referencia de temperatura interna es un poco más baja que la del pollo.`, ok:true, why:`Como referencia general, la carne picada se considera segura a 71 °C y el pollo a 74 °C.`}],
        hints:[`Pensá qué pasa con el centro de un alimento congelado al descongelarlo sobre la mesada.`, `Cuidado con las tablas: el problema es el contacto entre crudo y listo para comer.`],
        explain:`Descongelar en la mesada expone la superficie a la zona de peligro. Pasar el tiempo recomendado fuera de la heladera multiplica bacterias. Separar tablas evita la contaminación cruzada. Y las referencias de cocción son distintas según el alimento, por eso conviene conocerlas.` },

      { id:'pra-2-03', type:'match', q:`Uní cada técnica de cocción con su descripción.`,
        pairs:[
          {l:`Saltear`, r:`Cocción en sartén caliente con poca cantidad de grasa, buscando dorado sin hervir`},
          {l:`Hervir`, r:`Cocción en agua en burbujeo, útil para cocciones largas`},
          {l:`Sellar`, r:`Aplicar calor intenso a la superficie para lograr color y sabor`},
          {l:`Reducir`, r:`Evaporar líquido para concentrar el sabor de una salsa o un caldo`}],
        hints:[`Las palabras clave son "sartén", "agua" y "superficie".`, `Reducir no es una técnica de calor directo sobre el alimento: es evaporar un líquido.`],
        explain:`Saltear busca dorado en poco tiempo; hervir usa agua como medio; sellar genera color en la superficie; reducir concentra un líquido evaporándolo. Cada técnica produce un resultado distinto, por eso se elige según lo que se busca.` },

      { id:'pra-2-04', type:'classify', q:`Clasificá cada situación según si la comida queda en condición segura o en riesgo de bacterias.`,
        cats:[`Conservación segura`, `Riesgo de bacterias`],
        items:[
          {t:`Pollo cocido guardado en la heladera`, c:0, why:`Está refrigerado después de cocinarlo, dentro del rango seguro.`},
          {t:`Arroz cocido dejado toda la noche sobre la mesada`, c:1, why:`Pasó muchas horas a temperatura ambiente, en la zona de peligro.`},
          {t:`Carne picada cruda a temperatura ambiente durante horas`, c:1, why:`Es una carne cruda expuesta a la zona de peligro durante mucho tiempo.`},
          {t:`Sopa recalentada hasta hervir antes de servir`, c:0, why:`Llevarla a ebullición destruye la mayoría de las bacterias.`},
          {t:`Leche abierta guardada en la heladera`, c:0, why:`Refrigerada, el crecimiento bacteriano se frena.`}],
        hints:[`Preguntate cuánto tiempo pasó el alimento en la zona de 5 a 60 °C.`, `Calentar hasta hervir y refrigerar son los dos caminos a la seguridad.`],
        explain:`La seguridad depende del tiempo y la temperatura. La heladera frena el crecimiento y el calor de cocción lo elimina. Lo que queda a temperatura ambiente durante horas es lo que más riesgo tiene.` },

      { id:'pra-2-05', type:'order', lang:'plain', q:`Ordená los pasos para descongelar carne de forma segura.`,
        lines:[
          `Pasá la carne congelada a la heladera con anticipación`,
          `Ponela en un recipiente para que no gotee sobre otros alimentos`,
          `Lavate las manos después de manipular la carne cruda`,
          `Cocinala apenas termine de descongelarse`],
        distractors:[`Dejala en la mesada hasta que se vea blanda`],
        hints:[`El primer paso es la temperatura, no la cocción.`, `El goteo y el contacto con las manos son riesgos de contaminación.`],
        explain:`El orden es: descongelar en la heladera, usar un recipiente para que no goteen los jugos, lavarse las manos después de tocar la carne cruda y cocinar apenas esté descongelada. Dejarla en la mesada hasta que se ablande es justamente lo que hay que evitar.` },

      { id:'pra-2-06', type:'mc', q:`Salteaste verduras en una sartén llena y quedaron blandas y acuosas. ¿Cuál es la explicación más probable?`,
        options:[
          {t:`Al llenar la sartén baja la temperatura y el agua que sueltan las verduras no se evapora: se cocinan al vapor.`, ok:true, why:`Con poco espacio y calor insuficiente, el agua se acumula y las verduras hierven en lugar de saltearse.`},
          {t:`El aceite se volvió más denso y no permite dorar.`, ok:false, why:`El aceite no cambia por la cantidad de verduras; el problema es el calor y el espacio.`},
          {t:`Las verduras necesitaban más sal antes de empezar.`, ok:false, why:`La sal ayuda al sabor y a extraer agua, pero no explica una cocción acuosa por exceso en la sartén.`},
          {t:`Las sartenes de hierro conducen mal el calor.`, ok:false, why:`El hierro conduce bien el calor; el problema aquí es cargar demasiado la sartén.`}],
        hints:[`Pensá en lo que pasa con el calor cuando agregás mucho alimento de golpe.`, `Cocinar en tandas es la solución habitual.`],
        explain:`Para saltear bien hace falta una superficie caliente y espacio suficiente para que el agua se evapore. Si la sartén está llena, el alimento suelta agua, baja la temperatura y se cocina al vapor. La solución es cocinar en tandas y dejar que la sartén recupere temperatura.` }
    ]
  },
  {
    id: 'pra-coc-2',
    title: 'Cortes con cuchillo, técnica y seguridad',
    level: 1,
    lesson: `
<p>El dominio del cuchillo de chef es la habilidad que más tiempo ahorra y más seguridad brinda en la cocina.</p>
<table>
<tr><th>Corte clásico</th><th>Dimensiones y forma</th><th>Uso culinario</th></tr>
<tr><td><b>Mirepoix</b></td><td>Cubos rústicos de 1 a 2 cm.</td><td>Bases para caldos, guisos y salsas de cocción lenta.</td></tr>
<tr><td><b>Brunoise</b></td><td>Cubitos diminutos y regulares de 1 a 2 mm.</td><td>Rellenos finos, aderezos y terminaciones visuales.</td></tr>
<tr><td><b>Juliana</b></td><td>Tiras finas y alargadas (4 a 5 cm de largo por 2 mm de grosor).</td><td>Salteados al wok, ensaladas y guarniciones.</td></tr>
<tr><td><b>Chiffonade</b></td><td>Tiras finísimas obtenidas enrollando hojas verdes.</td><td>Albahaca, espinaca o lechuga para decoración o cocción rápida.</td></tr>
</table>
<p><b>La técnica de la garra:</b> La mano que sostiene el alimento debe tener los dedos doblados hacia adentro con los nudillos apoyados en la hoja del cuchillo. Así el filo nunca puede cortar las yemas.</p>`,
    exercises: [
      { id: 'pra-coc-2-01', type: 'match', q: 'Uní cada corte clásico con su descripción técnica.',
        pairs: [
          { l: 'Brunoise', r: 'Cubitos milimétricos y precisos (1 a 2 mm)' },
          { l: 'Juliana', r: 'Tiras finas y alargadas de vegetales' },
          { l: 'Chiffonade', r: 'Corte fino de hojas verdes enrolladas' },
          { l: 'Mirepoix', r: 'Cortes irregulares de ~1-2 cm para fondos de cocción' }
        ],
        hints: ['Brunoise = cubitos mínimos. Juliana = tiras.'],
        explain: 'Brunoise para rellenos y salsas finas. Juliana para salteados. Chiffonade para hierbas/hojas.'
      }
    ]
  }
  ],
  exam: {
    title: 'Autoevaluación de Cocina',
    minutes: 25,
    pick: 8,
    types: ['mc', 'tf', 'match', 'classify'],
    note: 'Seguridad alimentaria, temperaturas, contaminación cruzada y cortes.'
  }
});
UTN.addGuide('pra-coc', [
{
    id: 'pra-g-2',
    title: 'Cocina: técnicas y seguridad alimentaria',
    html: `
<p>Cocinar bien combina dos objetivos: que el resultado tenga buen sabor y que la comida sea segura para quien la come. Las técnicas dan el sabor; la higiene y la temperatura cuidan la salud.</p>
<h3>La zona de peligro</h3>
<p>Entre unos <b>5 °C y 60 °C</b> las bacterias se multiplican con rapidez. Por eso los alimentos perecederos deben enfriarse o mantenerse calientes, y no quedar a temperatura ambiente durante horas.</p>
<ul>
<li>Refrigerá los perecederos apenas puedas.</li>
<li>Descongelá en la heladera o en agua fría, nunca sobre la mesada.</li>
<li>Recalentá hasta que la preparación esté bien caliente en todo su volumen.</li>
<li>No dejes la comida cocida fuera de la heladera más de dos horas.</li>
</ul>
<h3>Temperaturas de referencia</h3>
<table><thead><tr><th>Alimento</th><th>Referencia general</th></tr></thead><tbody>
<tr><td>Pollo entero o pechuga</td><td>74 °C en el centro</td></tr>
<tr><td>Carne picada</td><td>71 °C en el centro</td></tr>
<tr><td>Pescado</td><td>Se desarma con tenedor y deja de ser translúcido en el centro</td></tr>
</tbody></table>
<h3>Técnicas básicas</h3>
<p><b>Saltear</b>: sartén caliente y poca cantidad, para dorar. <b>Hervir</b>: agua en burbujeo suave para cocciones largas. <b>Sellar</b>: calor intenso en la superficie de la carne para color y sabor. <b>Reducir</b>: evaporar un líquido para concentrar el sabor.</p>
<h3>Cuchillo y tablas</h3>
<p>Un cuchillo afilado es más seguro que uno sin filo, porque exige menos fuerza. Mantené los dedos encogidos y usá tablas separadas para crudos y para alimentos listos para comer.</p>
<div class="warn">Ante una sospecha de intoxicación o de alergia alimentaria, consultá con un médico. Esta guía es de referencia general y no reemplaza esa consulta.</div>
`
  }
]);
