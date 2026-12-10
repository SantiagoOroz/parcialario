/* Biología: célula, genética, evolución, ecología, microorganismos y energía de la vida.
   Los sistemas del cuerpo (digestivo, circulatorio…) se mudaron a data/cuerpo.js, con sus mismos ids. */
UTN.addSubject({
  id: 'cn-bio',
  name: 'Biología',
  short: 'Biología',
  color: 'cn',
  blurb: 'Cómo funciona la vida: células, ADN y herencia, evolución, ecosistemas, microbios y cómo los seres vivos obtienen energía.',
  stages: [
{
    id: 'cn-2', title: 'La célula: procariota y eucariota', level: 1,
    lesson: `
<p>Todos los seres vivos están formados por <b>células</b>, la unidad más pequeña que cumple las funciones de la vida. Según cómo esté organizado su material genético, las células se dividen en dos grandes grupos.</p>
<table>
<tr><th>Característica</th><th>Procariota</th><th>Eucariota</th></tr>
<tr><td>Núcleo</td><td>No tiene núcleo delimitado por membrana; el ADN está en una zona llamada nucleoide</td><td>Tiene núcleo con envoltura nuclear</td></tr>
<tr><td>Organelos membranosos</td><td>Ausentes</td><td>Presentes: mitocondrias, retículo endoplasmático, Golgi, lisosomas</td></tr>
<tr><td>Ejemplos</td><td>bacterias y arqueas</td><td>protistas, hongos, plantas y animales</td></tr>
</table>
<p>Las células procariotas suelen ser más pequeñas y más simples. Las eucariotas dividen sus funciones en compartimentos: las <b>mitocondrias</b> producen energía (ATP) por respiración celular, y los <b>lisosomas</b> degradan materiales.</p>
<p>Algunas estructuras son comunes a ambos grupos. La <b>membrana plasmática</b> regula el paso de sustancias y los <b>ribosomas</b> fabrican proteínas. Las células vegetales tienen además <b>cloroplastos</b>, donde ocurre la fotosíntesis, y una <b>pared celular</b> de celulosa que las células animales no tienen.</p>
<p>La diferencia central entre ambos tipos no es el tamaño, sino la <b>organización interna</b>. Por eso, al estudiar una célula, lo primero que conviene preguntarse es si tiene núcleo rodeado por membrana.</p>`,
    exercises: [
      { id:'cn-2-01', type:'mc', q:'¿Cuál de estas características corresponde a una célula <b>procariota</b>?',
        options:[
          {t:'Tiene un núcleo delimitado por una membrana.', ok:false, why:'Esa es una característica de las eucariotas.'},
          {t:'Su ADN está en un nucleoide, sin núcleo delimitado por membrana.', ok:true, why:'Correcto: es la forma en que las procariotas organizan su material genético.'},
          {t:'Tiene cloroplastos con clorofila.', ok:false, why:'Los cloroplastos son organelos de eucariotas. Algunas bacterias hacen fotosíntesis sin ellos.'},
          {t:'Tiene mitocondrias que producen ATP.', ok:false, why:'Las mitocondrias son organelos típicos de las eucariotas.'}],
        hints:['Pensá en qué significa "procariota": antes del núcleo.','Comparala con la tabla: ¿qué tiene la eucariota que la procariota no?'],
        explain:'Las procariotas (bacterias y arqueas) no tienen núcleo ni organelos membranosos. Su ADN está libre en el citoplasma, en el nucleoide.' },

      { id:'cn-2-02', type:'tf', q:'Marcá V o F según corresponda.',
        statements:[
          {t:'Las células procariotas tienen mitocondrias.', ok:false, why:'Las mitocondrias son organelos de las eucariotas.'},
          {t:'Las bacterias son células procariotas.', ok:true, why:'Las bacterias son el ejemplo típico de procariotas.'},
          {t:'La pared celular de celulosa es típica de las células vegetales.', ok:true, why:'Las plantas la tienen; los animales no.'},
          {t:'En una célula eucariota el ADN está dentro de un núcleo rodeado por una envoltura nuclear.', ok:true, why:'Ese es el rasgo que define a las eucariotas.'}],
        hints:['Recordá qué organelos son exclusivos de las eucariotas.','Pensá en qué células tienen pared de celulosa.'],
        explain:'Mitocondrias, núcleo verdadero y organelos membranosos son propios de eucariotas. Bacterias y arqueas son procariotas.' },

      { id:'cn-2-03', type:'match', q:'Uní cada organelo con su función principal.',
        pairs:[
          {l:'Mitocondria', r:'Respiración celular: produce ATP'},
          {l:'Cloroplasto', r:'Fotosíntesis en células vegetales'},
          {l:'Ribosoma', r:'Síntesis de proteínas'},
          {l:'Lisosoma', r:'Degradación de materiales dentro de la célula'}],
        hints:['El cloroplasto se relaciona con la luz solar.','La mitocondria es la "central energética" de la célula.'],
        explain:'La mitocondria obtiene energía, el cloroplasto la captura del Sol, el ribosoma arma proteínas y el lisosoma degrada materiales.' },

      { id:'cn-2-04', type:'classify', q:'Clasificá cada ejemplo según el tipo de célula.',
        cats:['Procariota','Eucariota'],
        items:[
          {t:'Escherichia coli', c:0, why:'Es una bacteria, y las bacterias son procariotas.'},
          {t:'Célula de la hoja de un árbol', c:1, why:'Las plantas están formadas por células eucariotas.'},
          {t:'Ameba', c:1, why:'Es un protista unicelular, y los protistas son eucariotas.'},
          {t:'Arquea metanógena', c:0, why:'Las arqueas, como las bacterias, son procariotas.'},
          {t:'Neurona humana', c:1, why:'Las células de los animales son eucariotas.'}],
        hints:['Pensá en qué grupo de seres vivos pertenece cada ejemplo.','Las bacterias y arqueas son las dos grandes familias de procariotas.'],
        explain:'Bacterias y arqueas: procariotas. Protistas, hongos, plantas y animales: eucariotas.' },

      { id:'cn-2-05', type:'order', lang:'plain', q:'Ordená los niveles de organización de un organismo pluricelular, de menor a mayor.',
        lines:['Célula', 'Tejido', 'Órgano', 'Sistema de órganos', 'Organismo'],
        distractors:['Ecosistema'],
        hints:['El nivel más pequeño es la unidad básica de la vida.','El organismo completo es el último nivel de esta lista.'],
        explain:'Célula, tejido, órgano, sistema de órganos y organismo. El ecosistema es un nivel superior al organismo, por eso no entra en la secuencia.' },

      { id:'cn-2-06', type:'fill', lang:'plain', q:'Completá con el tipo de célula correspondiente.',
        code:'Las células [[0]] no tienen núcleo delimitado por membrana, mientras que las células [[1]] sí lo tienen.',
        blanks:[
          {a:['procariotas','procariota'], ci:true, hint:'Son las de las bacterias.'},
          {a:['eucariotas','eucariota'], ci:true, hint:'Son las que tienen organelos membranosos.'}],
        hints:['Pensá en el par de conceptos de la tabla comparativa.','Una de las dos palabras tiene el prefijo "pro", que significa antes.'],
        explain:'Procariota = sin núcleo verdadero; eucariota = con núcleo rodeado por envoltura nuclear.' }
    ]
  },
{
    id: 'cn-3', title: 'Sistema digestivo', level: 1,
    lesson: `
<p>El sistema digestivo transforma los alimentos en moléculas pequeñas que el cuerpo puede absorber. Combina dos procesos: la <b>digestión mecánica</b> (masticación, mezcla y movimientos de los músculos) y la <b>digestión química</b>, en la que actúan las <b>enzimas</b>.</p>
<table>
<tr><th>Órgano</th><th>Qué ocurre</th></tr>
<tr><td>Boca</td><td>Masticación. La saliva contiene amilasa, que empieza a digerir el almidón.</td></tr>
<tr><td>Esófago</td><td>Transporta el bolo alimenticio hasta el estómago mediante movimientos peristálticos.</td></tr>
<tr><td>Estómago</td><td>El ácido clorhídrico y la pepsina digieren parte de las proteínas.</td></tr>
<tr><td>Intestino delgado</td><td>Recibe la bilis (hígado) y las enzimas del páncreas. Ocurre la mayor parte de la absorción, gracias a las vellosidades.</td></tr>
<tr><td>Intestino grueso</td><td>Absorbe agua y electrolitos y forma las heces.</td></tr>
</table>
<p>El <b>hígado</b> produce la <b>bilis</b>, que se almacena en la vesícula biliar y emulsiona las grasas: las separa en gotas pequeñas para que las enzimas puedan actuar sobre ellas. El <b>páncreas</b> aporta enzimas como la lipasa, que digiere grasas.</p>
<p>Las <b>vellosidades</b> del intestino delgado aumentan mucho la superficie de absorción. Por eso el intestino delgado, aunque sea más angosto que el grueso, es el tramo más importante para absorber nutrientes.</p>`,
    exercises: [
      { id:'cn-3-01', type:'mc', q:'¿Dónde se absorbe la mayor parte de los nutrientes?',
        options:[
          {t:'En el estómago.', ok:false, why:'El estómago digiere, pero absorbe muy poco; sólo algunas sustancias como el alcohol.'},
          {t:'En el intestino delgado.', ok:true, why:'Correcto: sus vellosidades aumentan la superficie de absorción.'},
          {t:'En el esófago.', ok:false, why:'El esófago sólo transporta el alimento hasta el estómago.'},
          {t:'En el intestino grueso.', ok:false, why:'El grueso absorbe sobre todo agua y electrolitos, no la mayoría de los nutrientes.'}],
        hints:['Pensá en el tramo con más vellosidades.','El intestino grueso tiene otra función, más cercana a la de terminar el proceso.'],
        explain:'La absorción principal ocurre en el intestino delgado. El grueso se encarga del agua y de formar las heces.' },

      { id:'cn-3-02', type:'tf', q:'Marcá V o F según corresponda.',
        statements:[
          {t:'La amilasa salival empieza a digerir el almidón en la boca.', ok:true, why:'La saliva contiene amilasa, una enzima que actúa sobre los almidones.'},
          {t:'El estómago es el principal órgano de absorción de nutrientes.', ok:false, why:'El estómago casi no absorbe nutrientes; el principal es el intestino delgado.'},
          {t:'La bilis producida por el hígado se almacena en la vesícula biliar.', ok:true, why:'La vesícula biliar almacena la bilis hasta que se necesita en el intestino.'},
          {t:'El intestino grueso es el principal sitio de absorción de grasas.', ok:false, why:'Las grasas se digieren y absorben sobre todo en el intestino delgado.'}],
        hints:['Recordá qué órgano produce la bilis y dónde se guarda.','Pensá en qué parte del intestino tiene las vellosidades.'],
        explain:'Amilasa en la boca, bilis del hígado guardada en la vesícula, y la absorción principal en el intestino delgado.' },

      { id:'cn-3-03', type:'match', q:'Uní cada sustancia o proceso con su función.',
        pairs:[
          {l:'Pepsina', r:'Digiere proteínas en el estómago'},
          {l:'Lipasa pancreática', r:'Digiere grasas'},
          {l:'Bilis', r:'Emulsiona las grasas'},
          {l:'Peristaltismo', r:'Movimientos que hacen avanzar el bolo alimenticio'}],
        hints:['La pepsina trabaja en el órgano que tiene el ácido más fuerte.','La bilis no es una enzima: prepara la grasa para que otras enzimas actúen.'],
        explain:'Cada enzima actúa sobre un tipo de nutriente. La bilis emulsiona, y el peristaltismo mueve el alimento a lo largo del tubo digestivo.' },

      { id:'cn-3-04', type:'classify', q:'Clasificá cada proceso según el tramo del sistema digestivo donde ocurre.',
        cats:['Boca','Estómago','Intestino delgado'],
        items:[
          {t:'Masticación y acción de la amilasa salival', c:0, why:'Ambos ocurren en la boca.'},
          {t:'Ácido clorhídrico y pepsina', c:1, why:'El estómago secreta ácido y pepsina para digerir proteínas.'},
          {t:'Absorción por vellosidades', c:2, why:'Las vellosidades están en el intestino delgado.'},
          {t:'Digestión de grasas con bilis y lipasa pancreática', c:2, why:'La bilis y las enzimas del páncreas llegan al intestino delgado.'}],
        hints:['Pensá en dónde empieza cada proceso.','Las enzimas del páncreas y la bilis actúan después del estómago.'],
        explain:'La digestión empieza en la boca, continúa con el ácido y la pepsina en el estómago, y la absorción principal ocurre en el intestino delgado.' },

      { id:'cn-3-05', type:'order', lang:'plain', q:'Ordená las etapas por las que pasa un bocado de comida.',
        lines:[
          'Masticación en la boca',
          'Deglución y paso por el esófago',
          'Mezcla con ácido y pepsina en el estómago',
          'Digestión y absorción en el intestino delgado',
          'Absorción de agua y formación de heces en el intestino grueso'],
        distractors:['Filtrado de la sangre en los riñones'],
        hints:['El bocado empieza en la boca y termina en el intestino grueso.','El filtrado de la sangre no forma parte del recorrido del alimento.'],
        explain:'El alimento recorre boca, esófago, estómago, intestino delgado y, por último, el intestino grueso. Los riñones no están en ese recorrido.' },

      { id:'cn-3-06', type:'fill', lang:'plain', q:'Completá con la palabra correcta.',
        code:'La bilis se produce en el [[0]] y se almacena en la vesícula biliar. Su función es [[1]] las grasas, facilitando su digestión.',
        blanks:[
          {a:['hígado','higado'], ci:true, hint:'Es el órgano interno más grande del cuerpo.'},
          {a:['emulsionar','emulsificar'], ci:true, hint:'Es separar las grasas en gotas pequeñas.'}],
        hints:['Pensá en el órgano que procesa muchas sustancias de la sangre.','La palabra que buscás describe cómo se mezcla el aceite con el agua.'],
        explain:'El hígado produce la bilis, que emulsiona las grasas para que las enzimas las digieran.' }
    ]
  },
  {
    id: 'cn-bio-3',
    title: 'Genética: ADN, ARN y división celular',
    level: 2,
    lesson: `
<p>El <b>ADN</b> (ácido desoxirribonucleico) guarda las instrucciones genéticas de los seres vivos en una estructura de doble hélice descubierta por Watson, Crick y Franklin.</p>
<table>
<tr><th>Proceso</th><th>¿Qué ocurre?</th><th>Dónde ocurre en eucariotas</th></tr>
<tr><td><b>Replicación</b></td><td>El ADN se duplica a sí mismo antes de que la célula se divida.</td><td>Núcleo celular</td></tr>
<tr><td><b>Transcripción</b></td><td>Se copia una hebra de ADN en una molécula de ARNm (mensajero).</td><td>Núcleo celular</td></tr>
<tr><td><b>Traducción</b></td><td>El ARNm se lee de a 3 letras (codones) en los ribosomas para ensamblar aminoácidos y formar una <b>proteína</b>.</td><td>Citoplasma (en los ribosomas)</td></tr>
</table>
<p><b>Mitosis vs Meiosis:</b> La <b>mitosis</b> produce 2 células hijas genéticamente idénticas (para crecimiento y reparación). La <b>meiosis</b> produce 4 células haploides con la mitad de cromosomas y variabilidad genética (óvulos y espermatozoides).</p>`,
    exercises: [
      { id: 'cn-bio-3-01', type: 'mc', q: '¿Cuál es la función principal de los <b>ribosomas</b> en la célula?',
        options: [
          { t: 'Fabricar (sintetizar) proteínas a partir de la información del ARN mensajero.', ok: true, why: 'Son las fábricas de proteínas de la célula.' },
          { t: 'Bombear sangre a los tejidos.', ok: false, why: 'Esa es la función del corazón.' },
          { t: 'Almacenar grasa de reserva.', ok: false, why: 'Eso lo hacen los adipocitos.' },
          { t: 'Destruir el ADN de la célula.', ok: false, why: 'El ADN se preserva en el núcleo.' }
        ],
        hints: ['Pensá en la traducción del código genético.'],
        explain: 'Los ribosomas leen el ARNm y ensamblan la cadena de aminoácidos correspondiente a cada proteína.'
      },
      { id: 'cn-bio-3-02', type: 'classify', q: 'Clasificá cada rasgo según pertenezca a la Mitosis o a la Meiosis.',
        cats: ['Mitosis', 'Meiosis'],
        items: [
          { t: 'Origina células para el crecimiento corporal y la cicatrización', c: 0, why: 'Mantiene el número exacto de cromosomas de las células somáticas.' },
          { t: 'Produce gametos (óvulos y espermatozoides) con la mitad de cromosomas', c: 1, why: 'Células haploides (n) para la reproducción sexual.' },
          { t: 'Da lugar a 2 células hijas genéticamente idénticas a la madre', c: 0, why: 'Copia fiel, sin entrecruzamiento ni reducción del número de cromosomas.' },
          { t: 'Hay recombinación genética (crossing-over) que genera variabilidad', c: 1, why: 'Permite que los hijos no sean clones de los progenitores.' }
        ],
        hints: ['Mitosis = clones corporales. Meiosis = reproducción sexual variada.'],
        explain: 'Mitosis: crecimiento y reparación celular. Meiosis: gametos y diversidad genética.'
      }
    ]
  },
  {
    id: 'cn-bio-4',
    title: 'Sistemas circulatorio y respiratorio',
    level: 1,
    lesson: `
<p>Los sistemas del cuerpo trabajan coordinados para abastecer de nutrientes y oxígeno a cada célula y retirar los desechos.</p>
<table>
<tr><th>Sistema</th><th>Órganos clave</th><th>Función esencial</th></tr>
<tr><td><b>Circulatorio</b></td><td>Corazón (bomba de 4 cavidades), arterias (salen del corazón), venas (vuelven al corazón), capilares (intercambio fino).</td><td>Transportar oxígeno (vía hemoglobina en glóbulos rojos), nutrientes y hormonas.</td></tr>
<tr><td><b>Respiratorio</b></td><td>Fosas nasales, laringe, tráquea, bronquios, pulmones y <b>alvéolos</b>.</td><td>Intercambio de gases por difusión: entra O<sub>2</sub> a la sangre y sale CO<sub>2</sub>.</td></tr>
</table>`,
    exercises: [
      { id: 'cn-bio-4-01', type: 'mc', q: '¿En qué estructura específica de los pulmones se produce el intercambio gaseoso con la sangre?',
        options: [
          { t: 'En los alvéolos pulmonares, rodeados de capilares sanguíneos.', ok: true, why: 'Sus paredes finísimas permiten la difusión del oxígeno y dióxido de carbono.' },
          { t: 'En la tráquea.', ok: false, why: 'Es un conducto cartilaginoso de paso de aire.' },
          { t: 'En la laringe.', ok: false, why: 'Contiene las cuerdas vocales.' },
          { t: 'En el esófago.', ok: false, why: 'El esófago pertenece al sistema digestivo.' }
        ],
        hints: ['Son millones de diminutos saquitos de aire al final del árbol bronquial.'],
        explain: 'En los alvéolos, el O2 pasa a la sangre por difusión y el CO2 pasa al aire alveolar para ser exhalado.'
      }
    ]
  }
  ],
  exam: {
    title: 'Autoevaluación de Biología',
    minutes: 35,
    pick: 10,
    types: ['mc', 'tf', 'classify', 'match'],
    note: 'Célula, ADN y herencia, evolución, ecología, microorganismos y metabolismo.'
  }
});
UTN.addGuide('cn-bio', [
{
    id: 'cn-g-2',
    title: 'La célula: procariota y eucariota',
    html: `
<p>La <b>célula</b> es la unidad básica de la vida. Todos los seres vivos están formados por una o más células.</p>
<h3>Dos grandes grupos</h3>
<table><thead><tr><th>Característica</th><th>Procariota</th><th>Eucariota</th></tr></thead><tbody>
<tr><td>Núcleo</td><td>Sin núcleo delimitado (nucleoide)</td><td>Con núcleo y envoltura nuclear</td></tr>
<tr><td>Organelos membranosos</td><td>Ausentes</td><td>Presentes</td></tr>
<tr><td>Ejemplos</td><td>bacterias y arqueas</td><td>protistas, hongos, plantas y animales</td></tr>
</tbody></table>
<h3>Organelos principales</h3>
<ul>
<li><b>Mitocondria</b>: respiración celular, produce ATP.</li>
<li><b>Cloroplasto</b>: fotosíntesis (sólo en células vegetales y algas).</li>
<li><b>Ribosoma</b>: síntesis de proteínas.</li>
<li><b>Lisosoma</b>: degradación de materiales.</li>
</ul>
<div class="tip">Las células vegetales tienen además pared celular de celulosa y una gran vacuola central, que los animales no tienen en esa forma.</div>
`
  },
{
    id: 'cn-g-3',
    title: 'Sistema digestivo',
    html: `
<p>El sistema digestivo transforma los alimentos en moléculas pequeñas que el cuerpo puede absorber. Combina digestión <b>mecánica</b> (masticación, movimientos) y <b>química</b> (enzimas).</p>
<h3>Recorrido del alimento</h3>
<ol>
<li><b>Boca</b>: masticación y amilasa salival, que empieza a digerir almidones.</li>
<li><b>Esófago</b>: transporte por peristaltismo.</li>
<li><b>Estómago</b>: ácido clorhídrico y pepsina, que digiere proteínas.</li>
<li><b>Intestino delgado</b>: bilis (del hígado) y enzimas del páncreas. Ocurre la mayor absorción gracias a las vellosidades.</li>
<li><b>Intestino grueso</b>: absorbe agua y forma las heces.</li>
</ol>
<h3>Hígado, bilis y páncreas</h3>
<p>La bilis emulsiona las grasas, es decir, las separa en gotas pequeñas. La vesícula biliar la almacena. El páncreas aporta enzimas como la lipasa.</p>
<div class="warn">La absorción principal no es el estómago: es el intestino delgado.</div>
`
  }
]);
