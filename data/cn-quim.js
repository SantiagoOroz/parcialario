/* Química */
UTN.addSubject({
  id: 'cn-quim',
  name: 'Química',
  short: 'Química',
  color: 'cn',
  blurb: 'Ácidos, bases, pH, estados de la materia, tabla periódica, enlaces y reacciones químicas.',
  stages: [
{
    id: 'cn-1', title: 'Ácidos, bases y pH', level: 1,
    lesson: `
<p>El <b>pH</b> indica qué tan ácida o básica es una solución acuosa. Se calcula a partir de la concentración de iones hidrógeno (H<sup>+</sup>) y se expresa en una escala de 0 a 14.</p>
<p>Es una escala <b>logarítmica</b>: cada unidad de pH corresponde a un cambio de 10 veces en la concentración de H<sup>+</sup>. Por eso una solución de pH 3 tiene 10 veces más H<sup>+</sup> que una de pH 4, y 100 veces más que una de pH 5.</p>
<table>
<tr><th>Clasificación</th><th>pH (a 25 °C)</th><th>Ejemplos</th></tr>
<tr><td>Ácida</td><td>menor que 7</td><td>jugo de limón, vinagre, jugo gástrico</td></tr>
<tr><td>Neutra</td><td>7</td><td>agua pura</td></tr>
<tr><td>Básica</td><td>mayor que 7</td><td>amoníaco, lejía, jabón</td></tr>
</table>
<p>Según Brønsted-Lowry, un <b>ácido</b> es una sustancia que <b>dona</b> protones (H<sup>+</sup>) y una <b>base</b> es la que los <b>acepta</b>. Por ejemplo, el ácido clorhídrico cede H<sup>+</sup> al agua: HCl + H<sub>2</sub>O → H<sub>3</sub>O<sup>+</sup> + Cl<sup>-</sup>.</p>
<p>Cuando un ácido reacciona con una base hay una <b>neutralización</b>, que produce sal y agua: HCl + NaOH → NaCl + H<sub>2</sub>O. Los <b>indicadores</b>, como el tornasol o la fenolftaleína, cambian de color según el pH y sirven para detectar el punto de neutralización.</p>
<p>La sangre arterial tiene un pH cercano a 7,4. El cuerpo lo regula con mucho cuidado, porque pequeños desvíos pueden ser peligrosos.</p>`,
    exercises: [
      { id:'cn-1-01', type:'mc', q:'¿Qué mide el <b>pH</b> de una solución?',
        options:[
          {t:'La cantidad total de sal disuelta.', ok:false, why:'La cantidad de sal no define el pH; lo define la concentración de iones H<sup>+</sup>.'},
          {t:'La concentración de iones hidrógeno (H<sup>+</sup>), expresada en escala logarítmica.', ok:true, why:'Correcto: el pH es el negativo del logaritmo de esa concentración.'},
          {t:'La temperatura a la que hierve el líquido.', ok:false, why:'La temperatura de ebullición es otra propiedad, no el pH.'},
          {t:'La densidad de la solución.', ok:false, why:'La densidad relaciona masa y volumen; no indica acidez.'}],
        hints:['Pensá en qué ion es el que vuelve ácida a una sustancia.','El pH se basa en un logaritmo, no en una cantidad lineal.'],
        explain:'pH = −log [H<sup>+</sup>]. Cuanto menor el pH, mayor la concentración de H<sup>+</sup> y más ácida la solución.' },

      { id:'cn-1-02', type:'tf', q:'Marcá V o F según corresponda.',
        statements:[
          {t:'Una solución de pH 3 es más ácida que una de pH 5.', ok:true, why:'Cuanto menor es el pH, mayor es la concentración de H<sup>+</sup>.'},
          {t:'El agua pura a 25 °C tiene pH 7 y es neutra.', ok:true, why:'Es el valor de referencia de la escala a esa temperatura.'},
          {t:'Un ácido es una sustancia que acepta protones (H<sup>+</sup>).', ok:false, why:'Es al revés: el ácido dona H<sup>+</sup> y la base los acepta.'},
          {t:'Cada unidad de pH de diferencia equivale a un cambio de 10 veces en la concentración de H<sup>+</sup>.', ok:true, why:'Es consecuencia de que la escala sea logarítmica en base 10.'}],
        hints:['Recordá qué hace un ácido con el H+ según Brønsted-Lowry.','La escala de pH es logarítmica en base 10.'],
        explain:'Ácido = dona H<sup>+</sup>; base = acepta H<sup>+</sup>. Menor pH, más ácido. Cada unidad de pH es un factor 10.' },

      { id:'cn-1-03', type:'match', q:'Uní cada concepto con su definición.',
        pairs:[
          {l:'Ácido', r:'Dona iones H<sup>+</sup> al agua'},
          {l:'Base', r:'Acepta iones H<sup>+</sup>'},
          {l:'Neutralización', r:'Reacción entre ácido y base que produce sal y agua'},
          {l:'Indicador', r:'Sustancia que cambia de color según el pH'}],
        hints:['Dos de los conceptos son opuestos entre sí.','La neutralización necesita un ácido y una base, y el resultado incluye agua.'],
        explain:'El ácido dona y la base acepta. La neutralización da sal y agua. Los indicadores muestran el pH con un color.' },

      { id:'cn-1-04', type:'classify', q:'Clasificá cada sustancia según su pH aproximado.',
        cats:['Ácida','Básica','Neutra'],
        items:[
          {t:'Jugo de limón', c:0, why:'Tiene pH bajo, menor que 7.'},
          {t:'Lejía', c:1, why:'Es una solución básica, con pH mayor que 7.'},
          {t:'Agua pura a 25 °C', c:2, why:'Su pH es 7, el punto de referencia de la escala.'},
          {t:'Vinagre', c:0, why:'Contiene ácido acético, así que su pH es menor que 7.'},
          {t:'Amoníaco doméstico', c:1, why:'Es una base: su pH es mayor que 7.'}],
        hints:['Pensá en sabores ácidos conocidos, como el limón.','El agua pura es el punto de referencia de la escala.'],
        explain:'Menor que 7: ácida. Igual a 7: neutra. Mayor que 7: básica.' },

      { id:'cn-1-05', type:'order', lang:'plain', q:'Ordená los pasos de una valoración ácido-base sencilla.',
        lines:[
          'Medís un volumen conocido de ácido y le agregás un indicador.',
          'Agregás la base gota a gota desde una bureta.',
          'Observás el cambio de color que marca el punto final.',
          'Calculás la concentración del ácido a partir del volumen de base gastado.'],
        distractors:['Calentás la solución hasta que se evapore el agua.'],
        hints:['Primero necesitás una muestra y un indicador.','Al final se hace un cálculo con los volúmenes medidos.'],
        explain:'Se parte de una muestra con indicador, se agrega la base de a poco hasta el cambio de color y, con el volumen gastado, se calcula la concentración.' },

      { id:'cn-1-06', type:'fill', lang:'plain', q:'Completá con la palabra correcta.',
        code:'Cada unidad de pH corresponde a un cambio de [[0]] veces en la concentración de H+. Una solución de pH 2 es [[1]] ácida que una de pH 4.',
        blanks:[
          {a:['10','diez'], ci:true, hint:'La escala es logarítmica en base 10.'},
          {a:['más','mas'], ci:true, hint:'Menor pH significa más H+, y eso es más acidez.'}],
        hints:['Pensá en la base del logaritmo que usa la escala.','Comparalo: ¿cuál de los dos valores tiene más H+?'],
        explain:'Cada unidad de pH equivale a un factor 10 en [H+]. Dos unidades dan un factor 100: pH 2 tiene 100 veces más H+ que pH 4.' }
    ]
  },
  {
    id: 'cn-quim-2',
    title: 'Materia: estados y cambios físicos vs químicos',
    level: 1,
    lesson: `
<p>La <b>materia</b> es todo lo que ocupa un lugar en el espacio y tiene masa. Se presenta en tres estados fundamentales en la vida cotidiana (sólido, líquido, gaseoso) más el plasma.</p>
<table>
<tr><th>Tipo de cambio</th><th>¿Cambia la sustancia?</th><th>Ejemplo</th><th>Reversibilidad</th></tr>
<tr><td><b>Cambio físico</b></td><td>NO. Solo cambia el estado o la forma geométrica.</td><td>Agua líquida que se congela en hielo; papel que se corta.</td><td>Suele ser fácil de revertir.</td></tr>
<tr><td><b>Cambio químico</b></td><td>SÍ. Los enlaces se rompen y se forman sustancias nuevas con propiedades distintas.</td><td>Combustión del gas de cocina; oxidación de un clavo de hierro; digestión.</td><td>No se revierte con métodos físicos simples.</td></tr>
</table>
<p><b>Señales de un cambio químico:</b> liberación o absorción de calor, emisión de luz, cambio de color, desprendimiento de gas o formación de un precipitado sólido.</p>`,
    exercises: [
      { id: 'cn-quim-2-01', type: 'classify', q: 'Clasificá cada transformación según sea cambio físico o químico.',
        cats: ['Cambio físico', 'Cambio químico'],
        items: [
          { t: 'Hervir agua hasta que se convierte en vapor', c: 0, why: 'Sigue siendo H2O, solo cambió de estado líquido a gaseoso.' },
          { t: 'Quemar un trozo de madera en la chimenea', c: 1, why: 'La madera reacciona con el oxígeno produciendo cenizas, CO2 y vapor de agua.' },
          { t: 'Disolver una cucharada de sal en agua', c: 0, why: 'Si evaporás el agua recuperás la sal (cambio físico).' },
          { t: 'Oxidación de una reja de hierro a la intemperie', c: 1, why: 'El hierro se combina con oxígeno y humedad formando óxido de hierro.' }
        ],
        hints: ['Preguntate si al final las moléculas siguen siendo las mismas o no.'],
        explain: 'Físico: evaporar, congelar, disolver sal. Químico: combustión, oxidación, descomposición.'
      }
    ]
  },
  {
    id: 'cn-quim-3',
    title: 'Tabla periódica y enlaces químicos',
    level: 2,
    lesson: `
<p>Los átomos se unen para alcanzar estabilidad electrónica (completar su último nivel con 8 electrones: <i>regla del octeto</i>).</p>
<table>
<tr><th>Tipo de enlace</th><th>Mecanismo</th><th>Elementos que lo forman</th><th>Propiedades típicas</th></tr>
<tr><td><b>Enlace iónico</b></td><td>Transferencia de electrones (uno cede, otro gana); atracción electrostática entre iones.</td><td>Metal + No metal (ej. Na<sup>+</sup>Cl<sup>-</sup>)</td><td>Altos puntos de fusión, solubles en agua, conducen electricidad disueltos o fundidos.</td></tr>
<tr><td><b>Enlace covalente</b></td><td>Compartición de pares de electrones entre átomos.</td><td>No metal + No metal (ej. H<sub>2</sub>O, CO<sub>2</sub>, O<sub>2</sub>)</td><td>Puntos de fusión más bajos, malos conductores de electricidad.</td></tr>
<tr><td><b>Enlace metálico</b></td><td>Iones positivos inmersos en una «nube de electrones deslocalizados».</td><td>Metales entre sí (ej. Cobre, Hierro)</td><td>Excelentes conductores térmicos y eléctricos, maleables y dúctiles.</td></tr>
</table>`,
    exercises: [
      { id: 'cn-quim-3-01', type: 'match', q: 'Uní cada sustancia con su tipo principal de enlace químico.',
        pairs: [
          { l: 'Cloruro de sodio (sal común, NaCl)', r: 'Enlace iónico (metal + no metal)' },
          { l: 'Agua (H2O)', r: 'Enlace covalente (no metales que comparten electrones)' },
          { l: 'Cable de cobre puro (Cu)', r: 'Enlace metálico (nube de electrones libres)' },
          { l: 'Dióxido de carbono (CO2)', r: 'Enlace covalente' }
        ],
        hints: ['Identificá si los elementos son metales o no metales.'],
        explain: 'NaCl: iónico. H2O y CO2: covalentes. Cobre: metálico.'
      }
    ]
  }
  ],
  exam: {
    title: 'Autoevaluación de Química',
    minutes: 30,
    pick: 10,
    types: ['mc', 'tf', 'classify', 'match', 'fill'],
    note: 'pH, estados, cambios químicos y enlaces.'
  }
});
UTN.addGuide('cn-quim', [
{
    id: 'cn-g-1',
    title: 'Ácidos, bases y pH',
    html: `
<p>El <b>pH</b> es una forma práctica de expresar la concentración de iones hidrógeno (H<sup>+</sup>) en una solución acuosa. Como la escala es logarítmica, cada unidad de pH equivale a un cambio de 10 veces en esa concentración.</p>
<h3>Ácidos y bases</h3>
<ul>
<li><b>Ácido</b>: sustancia que dona H<sup>+</sup> al agua. Ejemplo: el ácido clorhídrico.</li>
<li><b>Base</b>: sustancia que acepta H<sup>+</sup>. Ejemplo: el hidróxido de sodio.</li>
</ul>
<p>Una escala útil: pH menor que 7 es ácido, igual a 7 es neutro y mayor que 7 es básico.</p>
<h3>Neutralización</h3>
<p>Un ácido y una base reaccionan para formar sal y agua. Por ejemplo: HCl + NaOH → NaCl + H<sub>2</sub>O.</p>
<div class="tip">Para recordar: <b>menor pH, más ácido</b>. Dos unidades de diferencia equivalen a 100 veces más H<sup>+</sup>.</div>
`
  }
]);
