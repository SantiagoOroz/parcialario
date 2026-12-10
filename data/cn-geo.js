/* Geofísica y Clima */
UTN.addSubject({
  id: 'cn-geo',
  name: 'Geofísica y Clima',
  short: 'Geofísica',
  color: 'cn',
  blurb: 'La Tierra como sistema: dinámica orbital, atmósfera, tectónica de placas y ciclo del agua.',
  stages: [
{
    id: 'cn-4', title: 'Movimientos de la Tierra y estaciones', level: 1,
    lesson: `
<p>La Tierra tiene dos movimientos principales. La <b>rotación</b> es el giro sobre su propio eje, que tarda aproximadamente 24 horas. Es la causa de la alternancia entre <b>día y noche</b>.</p>
<p>La <b>traslación</b> es el recorrido de la Tierra alrededor del Sol, que dura aproximadamente un año. Mientras tanto, el eje terrestre está inclinado unos 23,5° respecto de la perpendicular al plano de la órbita.</p>
<table>
<tr><th>Movimiento</th><th>Duración aproximada</th><th>Consecuencia</th></tr>
<tr><td>Rotación</td><td>un día</td><td>día y noche</td></tr>
<tr><td>Traslación</td><td>un año</td><td>estaciones del año</td></tr>
</table>
<p>Las <b>estaciones</b> no se deben a que la Tierra esté más cerca o más lejos del Sol. Se deben a la <b>inclinación del eje</b>: en cada momento, un hemisferio recibe los rayos del Sol más directos y con días más largos, y el otro los recibe más oblicuos y con días más cortos.</p>
<p>Cuando es verano en el hemisferio norte, es invierno en el hemisferio sur, y viceversa. Los <b>solsticios</b> son los días del año en que el día es más largo o más corto, y los <b>equinoccios</b> son los días en que el día y la noche duran casi lo mismo.</p>`,
    exercises: [
      { id:'cn-4-01', type:'mc', q:'¿Qué causa las estaciones del año?',
        options:[
          {t:'La variación de la distancia entre la Tierra y el Sol.', ok:false, why:'La distancia varía poco, y las estaciones se invierten entre hemisferios: la distancia no las explica.'},
          {t:'La inclinación del eje terrestre respecto del plano de la órbita.', ok:true, why:'Correcto: la inclinación hace que cada hemisferio reciba la luz solar con distinto ángulo y duración.'},
          {t:'La rotación de la Tierra sobre su eje.', ok:false, why:'La rotación produce el día y la noche, no las estaciones.'},
          {t:'La influencia de la Luna sobre la atmósfera.', ok:false, why:'La Luna influye en las mareas, no en las estaciones.'}],
        hints:['Pensá en qué pasa con los dos hemisferios al mismo tiempo.','Fijate si la distancia explica que el verano sea opuesto en cada hemisferio.'],
        explain:'La inclinación del eje (unos 23,5°) hace que los hemisferios reciban la luz solar de forma distinta a lo largo del año.' },

      { id:'cn-4-02', type:'tf', q:'Marcá V o F según corresponda.',
        statements:[
          {t:'Las estaciones se deben principalmente a que la Tierra está más cerca del Sol en verano.', ok:false, why:'La causa es la inclinación del eje. De hecho, la Tierra está más cerca del Sol en enero, en pleno verano del hemisferio sur.'},
          {t:'La rotación terrestre produce el día y la noche.', ok:true, why:'Cada giro sobre el eje alterna la cara iluminada y la oscura.'},
          {t:'La traslación tarda aproximadamente un año en completarse.', ok:true, why:'Ese es el período de la órbita alrededor del Sol.'},
          {t:'Cuando es verano en el hemisferio norte, es invierno en el hemisferio sur.', ok:true, why:'Los hemisferios reciben la luz solar de forma opuesta.'}],
        hints:['Recordá qué pasa en enero con la distancia al Sol.','Pensá en qué produce el giro sobre el eje.'],
        explain:'Las estaciones dependen de la inclinación, no de la distancia. La rotación da el día y la noche, y la traslación dura un año.' },

      { id:'cn-4-03', type:'match', q:'Uní cada movimiento o concepto con su consecuencia.',
        pairs:[
          {l:'Rotación', r:'Día y noche'},
          {l:'Traslación', r:'Año y estaciones'},
          {l:'Eje terrestre inclinado', r:'Distinta cantidad de luz solar según el hemisferio'},
          {l:'Solsticio', r:'Día más largo o más corto del año'}],
        hints:['Cada movimiento se relaciona con una escala de tiempo distinta.','El solsticio y el eje inclinado están relacionados con la luz solar.'],
        explain:'La rotación da el día, la traslación da el año, la inclinación explica las estaciones y los solsticios marcan los extremos de la duración del día.' },

      { id:'cn-4-04', type:'classify', q:'Clasificá cada efecto según el movimiento que lo causa.',
        cats:['Rotación','Traslación'],
        items:[
          {t:'Alternancia de día y noche', c:0, why:'Es causada por el giro de la Tierra sobre su eje.'},
          {t:'Recorrido completo alrededor del Sol', c:1, why:'Ese recorrido define el año.'},
          {t:'Giro sobre el eje cada 24 horas aproximadamente', c:0, why:'Es el período de la rotación.'},
          {t:'Cambio de estación del año', c:1, why:'Las estaciones se suceden a lo largo de la traslación.'}],
        hints:['Pensá en la escala de tiempo: horas o meses.','El día depende del giro, el año depende del recorrido.'],
        explain:'La rotación da días y noches cada unas 24 horas. La traslación da el año y, con él, las estaciones.' },

      { id:'cn-4-05', type:'order', lang:'plain', q:'Ordená las estaciones del año en el hemisferio sur, empezando por el verano de diciembre.',
        lines:[
          'Verano (diciembre a febrero)',
          'Otoño (marzo a mayo)',
          'Invierno (junio a agosto)',
          'Primavera (septiembre a noviembre)'],
        distractors:['Eclipse solar total'],
        hints:['Las estaciones se suceden en un orden fijo a lo largo del año.','Empezá por el verano de diciembre y avanzá en el calendario.'],
        explain:'En el hemisferio sur el orden es verano, otoño, invierno y primavera. Un eclipse no es una estación.' },

      { id:'cn-4-06', type:'fill', lang:'plain', q:'Completá con la unidad de tiempo correcta.',
        code:'La Tierra da una vuelta sobre su eje en aproximadamente un [[0]], y una vuelta alrededor del Sol en aproximadamente un [[1]].',
        blanks:[
          {a:['día','dia'], ci:true, hint:'Es la duración de la rotación.'},
          {a:['año','ano'], ci:true, hint:'Es la duración de la traslación.'}],
        hints:['Pensá en la escala de tiempo de cada movimiento.','Un movimiento corresponde a la unidad más corta y el otro a la más larga.'],
        explain:'La rotación dura aproximadamente un día y la traslación aproximadamente un año.' }
    ]
  },
{
    id: 'cn-5', title: 'Atmósfera y circulación general', level: 2,
    lesson: `
<p>La <b>atmósfera</b> es la capa de gases que rodea la Tierra. Se divide en capas según cómo cambia la temperatura con la altura. Las más importantes para el clima son la <b>troposfera</b> y la <b>estratosfera</b>.</p>
<table>
<tr><th>Capa</th><th>Característica principal</th></tr>
<tr><td>Troposfera</td><td>Es la capa más baja. Ocurren casi todos los fenómenos meteorológicos y la temperatura baja con la altura.</td></tr>
<tr><td>Estratosfera</td><td>Contiene la capa de <b>ozono</b>, que absorbe gran parte de la radiación ultravioleta.</td></tr>
<tr><td>Mesosfera</td><td>Es donde se desintegran la mayoría de los meteoros.</td></tr>
<tr><td>Termosfera</td><td>Es la capa donde se producen las auroras.</td></tr>
</table>
<p>La energía del Sol calienta de forma desigual la superficie. En el <b>ecuador</b> llega con más intensidad y el aire caliente <b>asciende</b>; en los polos el aire es más frío y <b>desciende</b>. Este movimiento genera una <b>circulación general</b> del aire.</p>
<p>Cerca de los 30° de latitud, el aire que viene desde el ecuador ya perdió humedad en altura y desciende, sin dejar lluvia. Por eso allí se encuentran muchos de los <b>desiertos</b> del mundo. Los <b>vientos alisios</b> soplan desde las zonas subtropicales hacia el ecuador.</p>`,
    exercises: [
      { id:'cn-5-01', type:'mc', q:'¿Por qué se forman muchos desiertos alrededor de los 30° de latitud?',
        options:[
          {t:'Porque el aire que desciende allí es seco, ya que perdió humedad al ascender en el ecuador.', ok:true, why:'Correcto: el aire que desciende se calienta y no forma nubes, así que llueve poco.'},
          {t:'Porque allí hay cadenas montañosas que bloquean las lluvias.', ok:false, why:'Ese no es el mecanismo general: los desiertos subtropicales se explican por la circulación del aire.'},
          {t:'Porque el mar está demasiado lejos para aportar humedad.', ok:false, why:'La cercanía al mar no explica por sí sola la falta de lluvia a esa latitud.'},
          {t:'Porque el Sol brilla más fuerte sobre el suelo a esa latitud.', ok:false, why:'La intensidad solar es mayor en el ecuador, no a 30°. La clave es el movimiento del aire.'}],
        hints:['Pensá en qué pasa con el aire que sube en el ecuador.','El aire que desciende tiende a no formar nubes.'],
        explain:'El aire asciende en el ecuador, pierde humedad y desciende cerca de los 30°. Ese aire seco y que se calienta favorece los desiertos subtropicales.' },

      { id:'cn-5-02', type:'tf', q:'Marcá V o F según corresponda.',
        statements:[
          {t:'El aire caliente tiende a elevarse y el frío tiende a descender.', ok:true, why:'Por diferencia de densidad, el aire caliente es menos denso y sube.'},
          {t:'La capa de ozono se encuentra en la troposfera.', ok:false, why:'El ozono se concentra en la estratosfera, por encima de la troposfera.'},
          {t:'Los vientos alisios soplan desde las zonas subtropicales hacia el ecuador.', ok:true, why:'Son vientos que van hacia la zona ecuatorial.'},
          {t:'La mayor parte de los fenómenos meteorológicos ocurre en la troposfera.', ok:true, why:'Por eso es la capa más relevante para el clima cotidiano.'}],
        hints:['Recordá en qué capa estás cuando ves nubes.','El aire caliente y el frío se comportan de forma opuesta por su densidad.'],
        explain:'El ozono está en la estratosfera. Las nubes, la lluvia y el viento cotidiano ocurren en la troposfera.' },

      { id:'cn-5-03', type:'match', q:'Uní cada capa de la atmósfera con su característica principal.',
        pairs:[
          {l:'Troposfera', r:'Capa donde ocurren los fenómenos meteorológicos'},
          {l:'Estratosfera', r:'Contiene la capa de ozono'},
          {l:'Mesosfera', r:'Donde se desintegran la mayoría de los meteoros'},
          {l:'Termosfera', r:'Donde se producen las auroras'}],
        hints:['Pensá en qué capa estás cuando ves nubes y lluvia.','El ozono y las auroras están en capas diferentes.'],
        explain:'Cada capa tiene una función distinta: la troposfera es la del clima, la estratosfera protege con ozono, y la mesosfera y la termosfera tienen fenómenos propios.' },

      { id:'cn-5-04', type:'classify', q:'Clasificá cada lugar según el tipo de clima predominante.',
        cats:['Cálido y húmedo','Árido','Frío'],
        items:[
          {t:'Selva tropical', c:0, why:'Combina calor y mucha humedad.'},
          {t:'Desierto del Sahara', c:1, why:'Tiene muy poca lluvia y una gran amplitud térmica.'},
          {t:'Tundra', c:2, why:'Tiene temperaturas bajas casi todo el año.'},
          {t:'Desierto de Atacama', c:1, why:'Es uno de los desiertos más secos del mundo.'}],
        hints:['Pensá en la combinación de temperatura y humedad.','Un desierto se define sobre todo por la falta de lluvia.'],
        explain:'Cálido y húmedo: selva tropical. Árido: desiertos. Frío: tundra.' },

      { id:'cn-5-05', type:'order', lang:'plain', q:'Ordená la secuencia que explica la formación de un desierto subtropical.',
        lines:[
          'El aire caliente del ecuador asciende',
          'Ese aire se enfría y pierde humedad en altura',
          'El aire desciende cerca de los 30° de latitud',
          'Se forman zonas áridas, como los desiertos'],
        distractors:['El ozono absorbe el calor del suelo'],
        hints:['El primer paso es el movimiento del aire en el ecuador.','El último paso es la consecuencia en la superficie.'],
        explain:'Ascenso en el ecuador, pérdida de humedad, descenso a los 30° y zonas áridas. El ozono está en la estratosfera y no interviene en esa secuencia.' },

      { id:'cn-5-06', type:'fill', lang:'plain', q:'Completá con el verbo correcto.',
        code:'El aire caliente [[0]] y el aire frío [[1]] por diferencia de densidad.',
        blanks:[
          {a:['asciende','sube','se eleva'], ci:true, hint:'Es el movimiento del aire menos denso.'},
          {a:['desciende','baja','se hunde'], ci:true, hint:'Es el movimiento del aire más denso.'}],
        hints:['Pensá en qué aire es más denso, el caliente o el frío.','Las dos respuestas son opuestas entre sí.'],
        explain:'El aire caliente es menos denso y asciende; el aire frío es más denso y desciende. Ese movimiento impulsa la circulación general.' }
    ]
  },
  {
    id: 'cn-geo-3',
    title: 'Tectónica de placas, terremotos y volcanes',
    level: 1,
    lesson: `
<p>La <b>litosfera</b> terrestre está dividida en grandes bloques rígidos llamados <b>placas tectónicas</b> que flotan sobre la astenosfera caliente y viscosa.</p>
<table>
<tr><th>Tipo de límite</th><th>Movimiento relativo</th><th>Consecuencias geológicas</th><th>Ejemplo</th></tr>
<tr><td><b>Divergente</b></td><td>Las placas se separan; asciende magma y crea nueva corteza.</td><td>Dorsales oceánicas, volcanismo submarino.</td><td>Dorsal mesoatlántica</td></tr>
<tr><td><b>Convergente</b></td><td>Las placas chocan; una se subduce debajo de la otra o se pliegan.</td><td>Fosas oceánicas, grandes terremotos, cordilleras.</td><td>Cordillera de los Andes</td></tr>
<tr><td><b>Transformante</b></td><td>Las placas se deslizan lateralmente una contra otra.</td><td>Fallas geológicas, terremotos superficiales severos.</td><td>Falla de San Andrés</td></tr>
</table>`,
    exercises: [
      { id: 'cn-geo-3-01', type: 'mc', q: '¿Qué proceso originó la <b>Cordillera de los Andes</b>?',
        options: [
          { t: 'La convergencia y subducción de la placa oceánica de Nazca debajo de la placa continental Sudamericana.', ok: true, why: 'El choque eleva la cordillera y genera volcanismo y sismicidad activa.' },
          { t: 'El impacto de un meteorito gigante.', ok: false, why: 'Es un proceso tectónico de millones de años.' },
          { t: 'La separación pacífica de los continentes.', ok: false, why: 'Es un límite convergente (choque), no divergente.' },
          { t: 'El viento y la erosión fluvial acumulada.', ok: false, why: 'La erosión desgasta montañas, no las levanta a 6000 metros.' }
        ],
        hints: ['Choque entre la placa de Nazca y la Sudamericana.'],
        explain: 'La subducción de la placa de Nazca bajo la Sudamericana pliega la corteza y genera la cordillera andina.'
      }
    ]
  }
  ],
  exam: {
    title: 'Autoevaluación de Geofísica y Clima',
    minutes: 30,
    pick: 10,
    types: ['mc', 'tf', 'classify', 'match'],
    note: 'Movimientos terrestres, estaciones, vientos y placas.'
  }
});
UTN.addGuide('cn-geo', [
{
    id: 'cn-g-4',
    title: 'Movimientos de la Tierra y estaciones',
    html: `
<p>La Tierra tiene dos movimientos principales, y cada uno explica un fenómeno distinto.</p>
<h3>Rotación y traslación</h3>
<table><thead><tr><th>Movimiento</th><th>Duración aproximada</th><th>Consecuencia</th></tr></thead><tbody>
<tr><td>Rotación (giro sobre el eje)</td><td>un día</td><td>día y noche</td></tr>
<tr><td>Traslación (órbita alrededor del Sol)</td><td>un año</td><td>estaciones</td></tr>
</tbody></table>
<h3>Por qué hay estaciones</h3>
<p>Las estaciones se deben a la <b>inclinación del eje</b> terrestre (unos 23,5°), no a la distancia al Sol. Cada hemisferio recibe la luz de forma más directa y con días más largos en su verano, y de forma más oblicua y con días más cortos en su invierno.</p>
<ul>
<li><b>Solsticios</b>: día más largo o más corto del año.</li>
<li><b>Equinoccios</b>: día y noche de duración casi igual.</li>
</ul>
<div class="warn">La Tierra está más cerca del Sol a comienzos de enero, en pleno verano del hemisferio sur. La distancia, entonces, no explica las estaciones.</div>
`
  },
{
    id: 'cn-g-5',
    title: 'Atmósfera y circulación general',
    html: `
<p>La atmósfera se organiza en capas según cómo cambia la temperatura con la altura. Las dos más relevantes para el clima son la troposfera y la estratosfera.</p>
<h3>Capas principales</h3>
<ul>
<li><b>Troposfera</b>: la capa más baja, donde ocurren casi todos los fenómenos meteorológicos.</li>
<li><b>Estratosfera</b>: contiene la capa de ozono, que absorbe gran parte de la radiación ultravioleta.</li>
<li><b>Mesosfera</b>: donde se desintegran la mayoría de los meteoros.</li>
<li><b>Termosfera</b>: donde se producen las auroras.</li>
</ul>
<h3>Circulación del aire</h3>
<p>El ecuador recibe más energía solar: el aire caliente asciende y, al enfriarse y perder humedad en altura, desciende cerca de los 30° de latitud. Ese aire seco favorece la formación de desiertos subtropicales. Los vientos alisios cierran el movimiento, soplando desde las zonas subtropicales hacia el ecuador.</p>
<div class="tip">Regla de oro: el aire caliente es menos denso y sube; el aire frío es más denso y baja.</div>
`
  }
]);
