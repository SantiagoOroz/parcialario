/* Derecho y Ciudadanía */
UTN.addSubject({
  id: 'cs-derecho',
  name: 'Derecho y Ciudadanía',
  short: 'Derecho',
  color: 'cs',
  blurb: 'Normas jurídicas, división de poderes, Constitución Nacional y garantías de derechos humanos.',
  stages: [
{
    id: 'cs-2', title: 'Qué es el derecho: normas, fuentes y jerarquía', level: 1,
    lesson: `
<p>El <b>derecho</b> es el conjunto de normas que regulan la convivencia y que el Estado puede hacer cumplir. Una <b>norma jurídica</b> es una regla de conducta, dictada por una autoridad competente, que es obligatoria y que puede hacerse valer ante un juez.</p>
<p>Las normas no son todas iguales. Tienen un orden: las de rango superior no pueden contradecir a las de rango inferior, y si ocurre, prevalece la superior. Este orden se llama <b>jerarquía normativa</b>.</p>
<p>En la Argentina, la cima es la <b>Constitución Nacional</b>. Debajo aparecen los <b>tratados internacionales</b> (algunos con jerarquía constitucional y otros con jerarquía superior a las leyes), las <b>leyes</b> dictadas por el Congreso y, después, los <b>decretos</b> del Poder Ejecutivo y otras normas de menor rango.</p>
<p>Las <b>fuentes del derecho</b> son de dónde sale una norma. Las más conocidas son la <b>ley</b>, la <b>costumbre</b> (práctica reiterada que se considera obligatoria), la <b>jurisprudencia</b> (criterios que sostienen los tribunales) y la <b>doctrina</b> (la opinión de los especialistas).</p>
<div class="tip">Regla práctica: si una ley contradice a la Constitución, la ley no vale en esa parte. Un decreto no puede cambiar lo que dice una ley.</div>`,
    exercises: [
      { id:'cs-2-01', type:'mc', q:'¿Cuál de estas definiciones corresponde a una <b>norma jurídica</b>?',
        options:[
          {t:'Una regla de conducta obligatoria, dictada por autoridad competente y que puede hacerse valer ante un juez.', ok:true, why:'Correcto: obligatoriedad, origen en autoridad competente y posibilidad de exigir su cumplimiento.'},
          {t:'Un consejo social que la gente sigue porque le resulta útil.', ok:false, why:'Un consejo no es obligatorio ni puede exigirse ante un tribunal.'},
          {t:'Una descripción de cómo se comportan las personas en una sociedad.', ok:false, why:'Eso es una descripción. La norma prescribe cómo se debe actuar.'},
          {t:'Una práctica que se repite, sin importar si alguien la reconoce como obligatoria.', ok:false, why:'Eso sería una costumbre sin el carácter normativo que exige el derecho.'}],
        explain:'La norma jurídica tiene tres rasgos: es obligatoria, la dicta una autoridad competente y puede exigirse su cumplimiento. Sin eso, es sólo una recomendación.' },
      { id:'cs-2-02', type:'mc', q:'Si una <b>ley nacional</b> contradice a la <b>Constitución Nacional</b>, ¿qué ocurre?',
        options:[
          {t:'Prevalece la Constitución, porque es la norma suprema.', ok:true, why:'Correcto: ninguna norma inferior puede contradecir a la Constitución.'},
          {t:'Prevalece la ley, porque fue dictada más recientemente.', ok:false, why:'La fecha no define la jerarquía. Lo que define es el rango de la norma.'},
          {t:'Prevalece la ley, porque es más específica.', ok:false, why:'La especificidad no altera el orden jerárquico.'},
          {t:'Se aplican las dos a la vez, sin que una tenga prioridad.', ok:false, why:'Las normas no se aplican en conjunto cuando se contradicen: la superior prevalece.'}],
        explain:'El principio de supremacía constitucional ordena todo el sistema. Una ley contraria a la Constitución no puede sostenerse en esa parte.' },
      { id:'cs-2-03', type:'tf', q:'Marcá V o F sobre las fuentes y la jerarquía del derecho.',
        statements:[
          {t:'La Constitución Nacional es la norma suprema del ordenamiento jurídico argentino.', ok:true, why:'Es el punto de partida de toda la jerarquía.'},
          {t:'Un decreto puede contradecir una ley, porque el Poder Ejecutivo tiene la última palabra.', ok:false, why:'Un decreto está por debajo de la ley y no puede contradecirla.'},
          {t:'Algunos tratados internacionales tienen jerarquía constitucional según la reforma de 1994.', ok:true, why:'Así lo establece la Constitución reformada en 1994, para un listado de tratados.'},
          {t:'La costumbre nunca puede ser fuente del derecho.', ok:false, why:'La costumbre es una fuente del derecho, en distintos grados según el sistema.'}],
        explain:'La jerarquía va desde la Constitución hacia abajo. La costumbre y la jurisprudencia también son fuentes, aunque con otro peso que la ley escrita.' },
      { id:'cs-2-04', type:'match', q:'Uní cada fuente del derecho con su definición.',
        pairs:[
          {l:'Ley', r:'Norma dictada por el Poder Legislativo'},
          {l:'Decreto', r:'Norma dictada por el Poder Ejecutivo'},
          {l:'Costumbre', r:'Práctica reiterada que se considera obligatoria'},
          {l:'Jurisprudencia', r:'Criterios que sostienen los tribunales en casos similares'}],
        explain:'Cada fuente tiene un origen distinto: el Poder Legislativo dicta leyes, el Ejecutivo decretos, la práctica social genera costumbres y los tribunales construyen jurisprudencia.' },
      { id:'cs-2-05', type:'classify', q:'Clasificá cada caso según sea derecho público o derecho privado.', cats:['Derecho público','Derecho privado'],
        items:[
          {t:'La Constitución Nacional, que organiza los poderes del Estado', c:0, why:'Regula la organización del Estado y la relación entre el Estado y los ciudadanos.'},
          {t:'El Código Penal, que define los delitos y sus penas', c:0, why:'Es norma pública: el Estado castiga conductas en nombre de la sociedad.'},
          {t:'Un contrato de alquiler firmado entre dos particulares', c:1, why:'Regula relaciones entre personas privadas, sin que el Estado sea parte.'},
          {t:'El Código Civil y Comercial de la Nación, en materia de contratos y personas', c:1, why:'Regula en gran medida relaciones entre particulares, aunque convive con normas públicas.'}],
        explain:'Lo público regula al Estado y su relación con las personas; lo privado, las relaciones entre particulares. El Código Civil y Comercial es la referencia principal del derecho privado argentino.' },
      { id:'cs-2-06', type:'order', lang:'plain', q:'Ordená las normas argentinas de mayor a menor jerarquía. Descartá lo que no es una norma.',
        lines:[
          'Constitución Nacional, como norma suprema.',
          'Leyes dictadas por el Congreso de la Nación.',
          'Decretos dictados por el Poder Ejecutivo.',
          'Resoluciones de un ministerio, de alcance administrativo.'],
        distractors:['Consejo de un docente sobre cómo estudiar para un parcial.'],
        explain:'Los tratados internacionales se ubican entre la Constitución y las leyes según el caso, y en esta secuencia no se incluyen para simplificar. Lo que sobra no es una norma jurídica.' }
    ]
  },
{
    id: 'cs-5', title: 'Sistemas de gobierno y división de poderes', level: 2,
    lesson: `
<p>Un sistema de gobierno define <b>cómo se relacionan</b> los órganos que ejercen el poder del Estado. La pregunta de fondo es: ¿quién puede poner y sacar al gobierno, y cómo se controla a quien gobierna?</p>
<p>La <b>división de poderes</b>, formulada por Montesquieu en <i>El espíritu de las leyes</i> (1748), busca evitar que un solo órgano concentre el poder y termine abusando de él. Se distinguen tres funciones: <b>legislativa</b> (dictar leyes), <b>ejecutiva</b> (administrarlas) y <b>judicial</b> (resolver conflictos aplicándolas).</p>
<table>
<tr><th>Sistema</th><th>Cómo se elige y se mantiene el gobierno</th></tr>
<tr><td><b>Presidencialismo</b></td><td>El jefe de gobierno y de Estado es elegido por el pueblo y dura un mandato fijo. Ejecutivo y legislativo son independientes entre sí.</td></tr>
<tr><td><b>Parlamentarismo</b></td><td>El gobierno surge del parlamento y depende de su confianza. Puede caer por un voto de censura.</td></tr>
</table>
<p>La Argentina es una <b>república representativa y federal</b>, con un sistema presidencialista. Los poderes son el Ejecutivo, el Legislativo y el Judicial, y las provincias conservan autonomía dentro del esquema federal.</p>
<p>Cada sistema tiene ventajas: el presidencialismo ofrece estabilidad de mandato, pero puede generar bloqueos cuando el Ejecutivo y el Legislativo son de signos opuestos. El parlamentarismo tiende a resolver esos bloqueos, aunque puede darle mucho peso a las mayorías parlamentarias.</p>`,
    exercises: [
      { id:'cs-5-01', type:'mc', q:'En el <b>presidencialismo</b>, el Poder Ejecutivo:',
        options:[
          {t:'Es elegido por voto popular, tiene un mandato fijo y no depende de la confianza del parlamento para mantenerse.', ok:true, why:'Correcto: es la característica distintiva del sistema presidencial.'},
          {t:'Depende de la confianza del parlamento, que puede retirársela en cualquier momento.', ok:false, why:'Esa es la característica del parlamentarismo.'},
          {t:'No existe, porque el poder se concentra en el Legislativo.', ok:false, why:'En presidencialismo el Ejecutivo existe y es independiente del Legislativo.'},
          {t:'Es designado por el Poder Judicial de manera permanente.', ok:false, why:'El Judicial no designa al jefe de gobierno en el presidencialismo.'}],
        explain:'La separación entre Ejecutivo y Legislativo es lo que define al presidencialismo. Ambos tienen legitimidad propia, cada uno por su lado.' },
      { id:'cs-5-02', type:'mc', q:'Montesquieu propuso la división de poderes para:',
        options:[
          {t:'Evitar que un solo órgano concentre el poder y abuse de él.', ok:true, why:'Correcto: la división busca controles mutuos entre órganos.'},
          {t:'Eliminar al Estado y dejar que la sociedad se organice sola.', ok:false, why:'Montesquieu defiende la existencia de un Estado con reglas claras.'},
          {t:'Dar todo el poder directamente al pueblo, sin representación.', ok:false, why:'Eso no es división de poderes, sino una forma de democracia directa.'},
          {t:'Hacer que los tres poderes tengan exactamente las mismas funciones.', ok:false, why:'La idea es justamente que cada poder cumpla una función distinta.'}],
        explain:'La división de poderes no es sólo separación: es un sistema de frenos y contrapesos. Cada poder limita a los otros.' },
      { id:'cs-5-03', type:'tf', q:'Marcá V o F sobre los sistemas de gobierno.',
        statements:[
          {t:'En el parlamentarismo, el gobierno depende de la confianza del parlamento.', ok:true, why:'Ese vínculo es lo que define al sistema.'},
          {t:'La Argentina es una república representativa y federal.', ok:true, why:'Así lo establece la Constitución Nacional.'},
          {t:'En un sistema presidencial, el presidente puede ser removido en cualquier momento por voto del parlamento.', ok:false, why:'En presidencialismo el mandato es fijo, y la remoción tiene requisitos específicos, no el voto de confianza.'},
          {t:'La división de poderes implica que los poderes no pueden controlarse entre sí.', ok:false, why:'Justamente la idea es que se controlen mutuamente.'}],
        explain:'El control mutuo entre poderes es el corazón de la división. Un poder que no puede ser controlado tiende a abusar.' },
      { id:'cs-5-04', type:'match', q:'Uní cada poder o principio con su función.',
        pairs:[
          {l:'Poder Legislativo', r:'Dicta las leyes'},
          {l:'Poder Ejecutivo', r:'Administra y ejecuta las leyes'},
          {l:'Poder Judicial', r:'Resuelve conflictos aplicando las leyes'},
          {l:'Federalismo', r:'Reparte el poder entre el gobierno nacional y las provincias'}],
        explain:'Los tres poderes se distinguen por su función: legislar, ejecutar y juzgar. El federalismo es otra forma de dividir el poder, esta vez territorialmente.' },
      { id:'cs-5-05', type:'classify', q:'Clasificá cada rasgo según el sistema al que corresponde.', cats:['Presidencialismo','Parlamentarismo'],
        items:[
          {t:'El jefe de gobierno se elige por voto directo y tiene un mandato fijo', c:0, why:'Ese es el esquema típico del presidencialismo.'},
          {t:'El gobierno puede caer por una moción de censura aprobada en el parlamento', c:1, why:'La responsabilidad política ante el parlamento es propia del parlamentarismo.'},
          {t:'Presidente y Congreso pueden ser de partidos opuestos y convivir durante años', c:0, why:'La independencia de los poderes permite esa convivencia en el presidencialismo.'},
          {t:'El primer ministro surge de la mayoría parlamentaria', c:1, why:'El gobierno se forma a partir del parlamento, no al revés.'}],
        explain:'La diferencia central está en el origen y la permanencia del gobierno: en presidencialismo es elegido y dura un mandato fijo; en parlamentarismo surge del parlamento y depende de su confianza.' },
      { id:'cs-5-06', type:'fill', lang:'plain', q:'Completá la descripción del sistema argentino.',
        code:'La Argentina adopta una forma de gobierno [[0]], representativa y federal, con un sistema [[1]].',
        blanks:[
          {a:['republicana','republicano'], hint:'Es la forma de gobierno en la que el poder se divide y se ejerce por tiempo limitado.'},
          {a:['presidencialista','presidencial'], hint:'El Ejecutivo es elegido por separado del Congreso y tiene un mandato fijo.'}],
        ci:true,
        explain:'La Constitución Nacional define a la Argentina como república representativa y federal. Su sistema de gobierno es presidencialista, con división de poderes.' }
    ]
  },
  {
    id: 'cs-der-3',
    title: 'Constitución Nacional argentina y garantías',
    level: 2,
    lesson: `
<p>La <b>Constitución Nacional</b> es la norma suprema de la República Argentina. Se organiza en dos partes principales:</p>
<table>
<tr><th>Parte de la Constitución</th><th>Contenido</th><th>Artículos clave</th></tr>
<tr><td><b>Parte Dogmática (1.ª parte)</b></td><td>Declaraciones, derechos y garantías individuales y colectivas. Establece los límites que el Estado no puede traspasar.</td><td>Art. 14 (derechos civiles), Art. 14 bis (derechos del trabajador y seguridad social), Art. 18 (debido proceso).</td></tr>
<tr><td><b>Parte Orgánica (2.ª parte)</b></td><td>Estructura y atribuciones de las autoridades de la Nación: Poder Legislativo, Ejecutivo y Judicial.</td><td>Poder Legislativo (bicameral), Poder Ejecutivo (presidencialista), Poder Judicial (Corte Suprema y tribunales inferiores).</td></tr>
</table>
<p><b>Garantías fundamentales del Art. 18:</b> Juicio previo fundado en ley anterior al hecho del proceso; jueces naturales; inviolabilidad de la defensa en juicio y del domicilio; nadie puede ser obligado a declarar contra sí mismo.</p>`,
    exercises: [
      { id: 'cs-der-3-01', type: 'mc', q: '¿Qué garantía protege el principio de <b>defensa en juicio</b> (Art. 18 de la CN)?',
        options: [
          { t: 'Que toda persona tiene derecho a ser oída, presentar pruebas y contar con asistencia letrada antes de cualquier condena.', ok: true, why: 'Es el núcleo del debido proceso adjetivo.' },
          { t: 'Que nadie puede ir a la justicia sin permiso del Presidente.', ok: false, why: 'El acceso a la justicia es un derecho inviolable.' },
          { t: 'Que las leyes pueden aplicarse retroactivamente para castigar conductas pasadas.', ok: false, why: 'Está prohibida la ley penal retroactiva.' },
          { t: 'Que los juicios son secretos y sin posibilidad de apelación.', ok: false, why: 'Los actos de gobierno y los procesos son republicanos y públicos.' }
        ],
        hints: ['Pensá en los derechos que tenés si enfrentás una acusación.'],
        explain: 'El Art. 18 garantiza que nadie puede ser condenado sin juicio previo fundado en ley anterior al hecho del proceso.'
      },
      { id: 'cs-der-3-02', type: 'match', q: 'Uní cada garantía constitucional con la situación que protege.',
        pairs: [
          { l: 'Habeas Corpus', r: 'Protección inmediata de la libertad física ante detención ilegal' },
          { l: 'Acción de Amparo', r: 'Tutela urgente ante vulneración manifiesta de cualquier derecho constitucional' },
          { l: 'Habeas Data', r: 'Derecho a conocer, rectificar o suprimir datos personales registrados' },
          { l: 'Principio de inocencia', r: 'Toda persona se presume inocente hasta que una sentencia firme demuestre lo contrario' }
        ],
        hints: ['Garantías incorporadas con rango expreso en la reforma de 1994 (Art. 43).'],
        explain: 'Habeas corpus: libertad física. Habeas data: datos íntimos y registros. Amparo: derechos en general. Principio de inocencia: debido proceso.'
      }
    ]
  }
  ],
  exam: {
    title: 'Autoevaluación de Derecho y Ciudadanía',
    minutes: 35,
    pick: 10,
    types: ['mc', 'tf', 'classify', 'match', 'order'],
    note: 'Normas, división de poderes, Constitución y garantías fundamentales.'
  }
});
UTN.addGuide('cs-derecho', [
{
    id: 'cs-g-2',
    title: 'Derecho: normas, fuentes y jerarquía',
    html: `
<p>El derecho es un sistema de normas que regulan la convivencia y que pueden exigirse ante un tribunal. Entender cómo se ordenan es la base para leer cualquier otro tema jurídico.</p>
<h3>Qué es una norma jurídica</h3>
<p>Es una regla de conducta obligatoria, dictada por una autoridad competente y sancionable en caso de incumplimiento. Lo que la distingue de un consejo o de una costumbre es la posibilidad de exigir su cumplimiento.</p>
<h3>Jerarquía normativa</h3>
<p>Las normas se ordenan en niveles. La Constitución Nacional es la norma suprema: ninguna ley ni decreto puede contradecirla. Por debajo se ubican los tratados internacionales, las leyes del Congreso, los decretos del Poder Ejecutivo y las normas administrativas de menor rango. Si una norma inferior contradice a una superior, prevalece la superior.</p>
<h3>Fuentes del derecho</h3>
<ul>
<li><b>Ley</b>: norma escrita dictada por el Poder Legislativo.</li>
<li><b>Costumbre</b>: práctica reiterada que se considera obligatoria.</li>
<li><b>Jurisprudencia</b>: criterios que sostienen los tribunales.</li>
<li><b>Doctrina</b>: opinión de los especialistas, que orienta pero no obliga.</li>
</ul>
<h3>Derecho público y privado</h3>
<p>El derecho público regula al Estado y su relación con las personas. El derecho privado regula relaciones entre particulares. Muchas situaciones tocan ambos planos a la vez.</p>
<div class="warn">Esta guía explica conceptos generales. No reemplaza el asesoramiento de un abogado sobre un caso concreto.</div>`
  },
{
    id: 'cs-g-5',
    title: 'Sistemas de gobierno y división de poderes',
    html: `
<p>Un sistema de gobierno define cómo se organizan los poderes del Estado y cómo se controla a quien gobierna. Entender esas reglas permite evaluar propuestas políticas con más criterio.</p>
<h3>División de poderes</h3>
<p>Montesquieu propuso, en <i>El espíritu de las leyes</i> (1748), separar el poder en tres funciones: legislativa, ejecutiva y judicial. La idea no es sólo repartir tareas, sino que cada poder limite a los demás. Por eso existen controles mutuos, como el veto presidencial o la posibilidad de declarar inconstitucional una ley.</p>
<h3>Presidencialismo</h3>
<p>El jefe de gobierno es elegido por el pueblo y dura un mandato fijo. Ejecutivo y Legislativo son independientes: uno no puede disolver al otro por una crisis política. Su fortaleza es la estabilidad; su desafío es el bloqueo cuando los poderes están en manos de fuerzas opuestas.</p>
<h3>Parlamentarismo</h3>
<p>El gobierno surge del parlamento y depende de su confianza. Si pierde esa confianza, puede caer. Su fortaleza es la capacidad de resolver conflictos; su desafío es la concentración de poder en las mayorías parlamentarias.</p>
<h3>La Argentina</h3>
<p>La Constitución Nacional define una república representativa y federal, con sistema presidencialista. Las provincias conservan autonomía dentro del esquema federal, y el Poder Judicial controla la constitucionalidad de las normas.</p>
<div class="warn">Comparar sistemas no significa que uno sea bueno y el otro malo en todos los casos. Cada uno resuelve algunos problemas y genera otros.</div>`
  }
]);
