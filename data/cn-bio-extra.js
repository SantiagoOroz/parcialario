/* Biología · ampliación: evolución, herencia, ecología, microorganismos y energía de la vida. */
UTN.addStages('cn-bio', 999, [
  {
    id: 'bio-x1', title: 'Evolución por selección natural', level: 2, req: ['cn-bio-3'],
    lesson: `
<p>Charles <b>Darwin</b> y Alfred Russel <b>Wallace</b> propusieron en 1858 el mecanismo que explica la diversidad de la vida. Darwin juntó parte de sus ideas en el viaje del <i>Beagle</i>, que pasó por Patagonia y Tierra del Fuego (1832–1834).</p>
<h3>La selección natural en cuatro pasos</h3>
<ol>
<li><b>Variación</b>: los individuos de una población son distintos entre sí.</li>
<li><b>Herencia</b>: parte de esas diferencias se heredan (están en los genes).</li>
<li><b>Más crías de las que sobreviven</b>: no todos llegan a reproducirse.</li>
<li><b>Supervivencia y reproducción diferencial</b>: los que tienen rasgos que les sirven <i>en ese ambiente</i> dejan más descendencia; con las generaciones, esos rasgos se vuelven más frecuentes.</li>
</ol>
<h3>Errores comunes</h3>
<ul>
<li>No es "la supervivencia del más fuerte": es la del que <b>deja más descendencia</b> en ese ambiente.</li>
<li>No tiene un objetivo ni va "hacia lo mejor": si cambia el ambiente, cambia qué conviene.</li>
<li>Los <b>individuos no evolucionan</b>; cambian las <b>poblaciones</b> a lo largo de generaciones. Una jirafa no estira el cuello y se lo pasa a sus crías.</li>
</ul>
<h3>Evidencia</h3>
<p>Fósiles de transición, estructuras homólogas (el brazo humano, el ala del murciélago y la aleta de la ballena tienen los mismos huesos), el ADN compartido y la <b>evolución observada en vivo</b>: bacterias que se vuelven resistentes a antibióticos, insectos resistentes a insecticidas. La <b>selección artificial</b> (perros, maíz, vacas) muestra cuánto puede cambiar una especie en pocas generaciones.</p>`,
    exercises: [
      { id: 'biox1-01', type: 'order', q: 'Ordená cómo una población de bacterias se vuelve resistente a un antibiótico.',
        lines: ['En la población hay variación: unas pocas bacterias ya resisten un poco', 'Se aplica el antibiótico (a veces sin terminar el tratamiento)', 'Mueren las sensibles y sobreviven las resistentes', 'Las sobrevivientes se multiplican', 'La nueva población es mayoritariamente resistente'],
        explain: 'El antibiótico no "crea" la resistencia: selecciona a las que ya la tenían. Es selección natural en días.' },
      { id: 'biox1-02', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'La selección natural favorece al que deja más descendencia en su ambiente, no necesariamente al más fuerte.', ok: true, why: 'Lo que cuenta es la reproducción.' },
          { t: 'Una jirafa que estira mucho el cuello les pasa un cuello más largo a sus crías.', ok: false, why: 'Lo adquirido en vida no se hereda así; eso era la idea de Lamarck.' },
          { t: 'La evolución tiene como objetivo producir seres cada vez más complejos.', ok: false, why: 'No tiene objetivo; muchas especies se simplificaron.' },
          { t: 'Las poblaciones evolucionan; los individuos no.', ok: true, why: 'El cambio está en las frecuencias de rasgos a lo largo de generaciones.' }
        ],
        explain: 'Entender bien la selección natural evita muchas ideas erróneas que circulan.' },
      { id: 'biox1-03', type: 'match', q: 'Uní cada evidencia de la evolución con su ejemplo.',
        pairs: [
          { l: 'Fósiles de transición', r: 'Tiktaalik, entre peces y anfibios' },
          { l: 'Estructuras homólogas', r: 'Mismos huesos en el brazo humano y el ala del murciélago' },
          { l: 'Evolución observada', r: 'Bacterias resistentes a antibióticos' },
          { l: 'Selección artificial', r: 'Razas de perros a partir del lobo' }
        ],
        explain: 'Distintas líneas de evidencia, independientes entre sí, apuntan a lo mismo.' },
      { id: 'biox1-04', type: 'mc', q: 'En una isla con inviernos cada vez más fríos, ¿qué esperarías que pase con una población de ratones con pelaje de distinto grosor?',
        options: [
          { t: 'Que en varias generaciones aumente la proporción de ratones de pelaje grueso.', ok: true, why: 'Sobreviven y se reproducen más.' },
          { t: 'Que a cada ratón le crezca más pelo y lo herede.', ok: false, why: 'Eso sería herencia de caracteres adquiridos.' },
          { t: 'Que todos mueran porque la evolución es muy lenta.', ok: false, why: 'Si hay variación previa, la población puede adaptarse.' },
          { t: 'Nada: la evolución ya no ocurre.', ok: false, why: 'Ocurre todo el tiempo.' }
        ],
        explain: 'La variación previa es la materia prima: sin ella, la población no tiene de dónde adaptarse.' },
      { id: 'biox1-05', type: 'classify', q: '¿Selección natural o selección artificial?', cats: ['Natural', 'Artificial'],
        items: [
          { t: 'El maíz actual a partir del teosinte', c: 1, why: 'Lo seleccionaron agricultores durante miles de años.' },
          { t: 'Insectos resistentes a un insecticida', c: 0, why: 'El ambiente (el insecticida) seleccionó.' },
          { t: 'Vacas lecheras que producen mucha leche', c: 1, why: 'Elegidas por criadores.' },
          { t: 'Pinzones de Galápagos con picos distintos según el alimento', c: 0, why: 'Ejemplo clásico estudiado por Darwin y otros.' }
        ],
        explain: 'Darwin usó la selección artificial como prueba de que la selección puede cambiar mucho a una especie.' },
      { id: 'biox1-06', type: 'mc', q: '¿Por qué es importante terminar un tratamiento antibiótico como lo indicó el médico?',
        options: [
          { t: 'Porque si se corta antes, pueden sobrevivir las bacterias más resistentes y multiplicarse.', ok: true, why: 'Es selección natural a favor de la resistencia.' },
          { t: 'Porque si no, el antibiótico se vence.', ok: false, why: 'No tiene relación.' },
          { t: 'Porque los antibióticos curan virus si se toman muchos días.', ok: false, why: 'No actúan sobre virus.' },
          { t: 'No importa.', ok: false, why: 'Importa para vos y para todos.' }
        ],
        explain: 'La biología evolutiva tiene consecuencias prácticas en salud.' }
    ]
  },
  {
    id: 'bio-x2', title: 'Herencia: genes, dominancia y grupos sanguíneos', level: 2, req: ['cn-bio-3'],
    lesson: `
<p>Tenés dos copias de cada gen: una de tu madre y una de tu padre. Las versiones de un gen se llaman <b>alelos</b>.</p>
<ul>
<li>Un alelo <b>dominante</b> (A) se expresa aunque haya una sola copia; uno <b>recesivo</b> (a) solo si hay dos copias (aa).</li>
<li><b>Genotipo</b>: los alelos que tenés (AA, Aa, aa). <b>Fenotipo</b>: lo que se ve o se mide.</li>
<li>Una persona <b>Aa</b> es <b>portadora</b>: no tiene el rasgo recesivo, pero puede pasarlo.</li>
</ul>
<h3>El cuadro de Punnett</h3>
<p>Si dos portadores (Aa × Aa) tienen hijos, cada hijo tiene: 25 % AA, 50 % Aa y 25 % aa. Así se heredan muchas enfermedades recesivas, como la fibrosis quística: padres sanos pueden tener un hijo afectado.</p>
<h3>Grupos sanguíneos</h3>
<p>El sistema <b>ABO</b> tiene tres alelos: A y B (codominantes) y O (recesivo). Además está el factor <b>Rh</b> (+ o −). Para transfusiones de glóbulos rojos:</p>
<ul>
<li><b>O−</b> es el <b>dador universal</b> (no tiene antígenos A, B ni Rh).</li>
<li><b>AB+</b> es el <b>receptor universal</b>.</li>
</ul>
<p>Saber tu grupo es útil, y donar sangre (si podés) salva vidas: una donación puede ayudar a varias personas.</p>
<p>Ojo: la mayoría de los rasgos (altura, inteligencia, riesgo de diabetes) dependen de <b>muchos genes</b> y del ambiente, no de un solo gen dominante o recesivo.</p>`,
    exercises: [
      { id: 'biox2-01', type: 'steps', q: 'Dos personas <b>portadoras</b> (Aa) de un alelo recesivo tienen un hijo.',
        steps: [
          { q: 'Probabilidad (%) de que el hijo sea aa (tenga el rasgo)', a: 25, unit: '%', explain: 'Combinaciones: AA, Aa, aA, aa → 1 de 4.' },
          { q: 'Probabilidad (%) de que sea portador (Aa)', a: 50, unit: '%', explain: 'Aa y aA: 2 de 4.' },
          { q: 'Probabilidad (%) de que no tenga el alelo (AA)', a: 25, unit: '%', explain: '1 de 4.' }
        ],
        explain: 'Cada hijo es un sorteo independiente: que el primero sea aa no cambia las chances del segundo.' },
      { id: 'biox2-02', type: 'match', q: 'Uní cada término con su significado.',
        pairs: [
          { l: 'Alelo', r: 'Cada versión de un gen' },
          { l: 'Genotipo', r: 'Los alelos que tiene una persona' },
          { l: 'Fenotipo', r: 'El rasgo que se ve o se mide' },
          { l: 'Portador', r: 'Tiene una copia de un alelo recesivo sin expresarlo' }
        ],
        explain: 'Genotipo + ambiente → fenotipo.' },
      { id: 'biox2-03', type: 'mc', q: 'En una emergencia, sin tiempo para analizar el grupo, ¿qué sangre se transfunde?',
        options: [
          { t: 'O negativo: el dador universal de glóbulos rojos.', ok: true, why: 'No tiene antígenos A, B ni Rh que puedan provocar rechazo.' },
          { t: 'AB positivo.', ok: false, why: 'AB+ es el receptor universal, no el dador.' },
          { t: 'Cualquiera, da lo mismo.', ok: false, why: 'Una transfusión incompatible puede ser mortal.' },
          { t: 'A positivo, porque es la más común.', ok: false, why: 'Que sea común no la hace compatible.' }
        ],
        explain: 'Por eso los bancos de sangre necesitan siempre donantes O−.' },
      { id: 'biox2-04', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'Dos padres sin una enfermedad recesiva pueden tener un hijo con esa enfermedad.', ok: true, why: 'Si ambos son portadores, hay un 25 % por hijo.' },
          { t: 'La altura depende de un solo gen dominante.', ok: false, why: 'Depende de cientos de genes y de la nutrición.' },
          { t: 'El grupo O es recesivo respecto de A y B.', ok: true, why: 'Una persona del grupo O es OO.' },
          { t: 'Si el primer hijo de dos portadores salió aa, el segundo seguro será AA.', ok: false, why: 'Cada hijo es independiente: de nuevo 25 % de aa.' }
        ],
        explain: 'La probabilidad no tiene memoria: el mismo error que la "falacia del jugador".' },
      { id: 'biox2-05', type: 'classify', q: 'Una persona <b>A+</b> necesita glóbulos rojos. ¿De qué donantes puede recibir?', cats: ['Compatible', 'Incompatible'],
        items: [
          { t: 'O−', c: 0, why: 'Dador universal.' },
          { t: 'O+', c: 0, why: 'Sin antígenos A ni B; el Rh+ no es problema para un receptor Rh+.' },
          { t: 'A−', c: 0, why: 'Mismo antígeno A; sin Rh.' },
          { t: 'A+', c: 0, why: 'Mismo grupo.' },
          { t: 'B+', c: 1, why: 'Tiene antígeno B, que el receptor A rechaza.' },
          { t: 'AB−', c: 1, why: 'Tiene antígeno B.' }
        ],
        explain: 'Regla: el receptor no puede recibir un antígeno (A, B o Rh) que él no tenga.' }
    ]
  },
  {
    id: 'bio-x3', title: 'Ecología: ecosistemas, cadenas tróficas y biodiversidad', level: 1, req: [],
    lesson: `
<p>Un <b>ecosistema</b> son los seres vivos de un lugar y su ambiente físico (agua, suelo, clima), con sus relaciones.</p>
<h3>Quién come a quién</h3>
<ul>
<li><b>Productores</b>: plantas, algas y algunas bacterias; fabrican materia orgánica con la energía del Sol (fotosíntesis).</li>
<li><b>Consumidores</b>: herbívoros (primarios), carnívoros (secundarios, terciarios).</li>
<li><b>Descomponedores</b>: hongos y bacterias que reciclan la materia muerta y devuelven nutrientes al suelo.</li>
</ul>
<p>En cada paso de la cadena se pierde la mayor parte de la energía (en calor y en mantenerse vivo): en promedio pasa solo cerca del <b>10 %</b> al nivel siguiente. Por eso hay muchos más pastos que guanacos y más guanacos que pumas, y por eso producir carne requiere mucha más tierra que producir vegetales.</p>
<h3>Ciclos</h3>
<p>La energía fluye y se pierde; la <b>materia se recicla</b>: el carbono pasa del aire (CO<sub>2</sub>) a las plantas, a los animales y vuelve al aire por la respiración y la descomposición. Quemar combustibles fósiles libera carbono que estuvo guardado millones de años.</p>
<h3>Biodiversidad y especies invasoras</h3>
<p>Los ecosistemas brindan "servicios" gratis: polinización, agua limpia, suelo fértil, control de plagas. Una <b>especie invasora</b> es una especie introducida que se expande sin controles naturales: el <b>castor</b> en Tierra del Fuego (traído en 1946) inunda y mata bosques nativos de lenga y ñire; el <b>visón</b> y el <b>conejo</b> son otros ejemplos.</p>`,
    exercises: [
      { id: 'biox3-01', type: 'classify', q: 'En un bosque fueguino, ¿qué rol cumple cada uno?', cats: ['Productor', 'Consumidor', 'Descomponedor'],
        items: [
          { t: 'Lenga (árbol)', c: 0, why: 'Hace fotosíntesis.' },
          { t: 'Guanaco', c: 1, why: 'Herbívoro: consumidor primario.' },
          { t: 'Hongos que descomponen troncos caídos', c: 2, why: 'Reciclan la materia.' },
          { t: 'Zorro colorado', c: 1, why: 'Carnívoro.' },
          { t: 'Musgos', c: 0, why: 'También hacen fotosíntesis.' }
        ],
        explain: 'Sin descomponedores, los nutrientes quedarían atrapados en la materia muerta.' },
      { id: 'biox3-02', type: 'steps', q: 'Regla del 10 %: en cada nivel trófico pasa ~10 % de la energía al siguiente. Los pastos de un campo fijan <b>100.000 kcal</b>.',
        steps: [
          { q: 'Energía disponible para los herbívoros', a: 10000, unit: 'kcal', explain: '100000 · 0,10 = 10000.' },
          { q: 'Energía disponible para los carnívoros que comen a esos herbívoros', a: 1000, unit: 'kcal', explain: '10000 · 0,10 = 1000.' },
          { q: 'Y para un superpredador que come a esos carnívoros', a: 100, unit: 'kcal', explain: '1000 · 0,10 = 100.' }
        ],
        explain: 'Por eso las cadenas tróficas rara vez tienen más de 4 o 5 niveles, y los grandes predadores son escasos.' },
      { id: 'biox3-03', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'La energía se recicla en el ecosistema igual que la materia.', ok: false, why: 'La energía fluye y se pierde como calor; la materia se recicla.' },
          { t: 'El castor fue introducido en Tierra del Fuego y daña los bosques nativos.', ok: true, why: 'Sus represas inundan y matan árboles que no evolucionaron con él.' },
          { t: 'Producir 1 kg de carne requiere más superficie que producir 1 kg de vegetales.', ok: true, why: 'Se pierde energía en cada nivel trófico.' },
          { t: 'Los descomponedores no cumplen ninguna función importante.', ok: false, why: 'Sin ellos no habría reciclaje de nutrientes.' }
        ],
        explain: 'Flujo de energía y ciclo de materia: las dos ideas base de la ecología.' },
      { id: 'biox3-04', type: 'mc', q: '¿Por qué una especie invasora suele causar tanto daño?',
        options: [
          { t: 'Porque en el nuevo ambiente no tiene predadores, enfermedades ni competidores que la controlen, y las especies nativas no evolucionaron para enfrentarla.', ok: true, why: 'Se expande sin freno.' },
          { t: 'Porque son especies venenosas.', ok: false, why: 'La mayoría no lo son.' },
          { t: 'Porque son más grandes.', ok: false, why: 'El tamaño no es la clave.' },
          { t: 'No causan daño.', ok: false, why: 'Son una de las principales causas de pérdida de biodiversidad.' }
        ],
        explain: 'Por eso hay controles para no trasladar plantas, animales ni semillas entre regiones.' },
      { id: 'biox3-05', type: 'match', q: 'Uní cada servicio del ecosistema con un ejemplo.',
        pairs: [
          { l: 'Polinización', r: 'Abejas que permiten que haya frutos' },
          { l: 'Regulación del agua', r: 'Bosques y turberas que retienen agua' },
          { l: 'Formación de suelo', r: 'Descomposición de hojas y restos' },
          { l: 'Control de plagas', r: 'Aves que comen insectos' }
        ],
        explain: 'Reemplazar estos servicios con tecnología costaría fortunas, si es que se puede.' }
    ]
  },
  {
    id: 'bio-x4', title: 'Microorganismos: bacterias, virus y hongos', level: 1, req: ['cn-2'],
    lesson: `
<table>
<tr><th></th><th>Bacterias</th><th>Virus</th><th>Hongos</th></tr>
<tr><td>¿Qué son?</td><td>Células procariotas</td><td>Material genético en una cápsula; <b>no son células</b></td><td>Eucariotas (levaduras, mohos, setas)</td></tr>
<tr><td>Tamaño</td><td>~1 micrómetro</td><td>10 a 100 veces más chicos</td><td>Desde microscópicos a muy grandes</td></tr>
<tr><td>¿Se reproducen solos?</td><td>Sí</td><td>No: necesitan entrar en una célula</td><td>Sí</td></tr>
<tr><td>Tratamiento</td><td>Antibióticos</td><td>Antivirales (pocos) y vacunas</td><td>Antifúngicos</td></tr>
</table>
<p>La enorme mayoría de los microbios son <b>inofensivos o útiles</b>: tu intestino tiene billones de bacterias (la <b>microbiota</b>) que ayudan a digerir y a defenderte; las levaduras hacen el pan y la cerveza; las bacterias del yogur fermentan la leche. La penicilina, el primer antibiótico, salió de un hongo (Fleming, 1928).</p>
<h3>Cómo se transmiten las infecciones</h3>
<ul>
<li><b>Aire y gotas</b> (gripe, COVID): ventilar, cubrirse al toser.</li>
<li><b>Contacto</b> (manos, superficies): lavarse las manos con agua y jabón unos 20 segundos.</li>
<li><b>Agua y alimentos</b> (diarreas, salmonella, síndrome urémico hemolítico): cocinar bien la carne picada, no cortar la cadena de frío, lavar verduras. Los alimentos no deben quedar mucho tiempo entre ~5 y 60 °C, donde las bacterias se multiplican rápido.</li>
<li><b>Vectores</b>: el <b>dengue</b> lo transmite el mosquito <i>Aedes aegypti</i>, que se cría en agua acumulada (descacharrar es la mejor prevención).</li>
</ul>`,
    exercises: [
      { id: 'biox4-01', type: 'classify', q: '¿Bacteria, virus u hongo?', cats: ['Bacteria', 'Virus', 'Hongo'],
        items: [
          { t: 'Causante de la gripe', c: 1, why: 'Virus influenza.' },
          { t: 'Levadura del pan', c: 2, why: 'Saccharomyces cerevisiae.' },
          { t: 'Salmonella', c: 0, why: 'Bacteria que contamina alimentos.' },
          { t: 'Causante del dengue', c: 1, why: 'Virus transmitido por mosquito.' },
          { t: 'Penicillium, de donde salió la penicilina', c: 2, why: 'Un moho.' },
          { t: 'Bacterias del yogur', c: 0, why: 'Lactobacilos.' }
        ],
        explain: 'Saber qué tipo de microbio es define el tratamiento: un antibiótico no le hace nada a un virus ni a un hongo.' },
      { id: 'biox4-02', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'Los virus son células muy pequeñas.', ok: false, why: 'No son células: necesitan una célula para multiplicarse.' },
          { t: 'La mayoría de las bacterias son dañinas.', ok: false, why: 'La enorme mayoría son inofensivas o útiles.' },
          { t: 'El dengue se previene eliminando recipientes con agua acumulada.', ok: true, why: 'Ahí se crían las larvas del mosquito.' },
          { t: 'Lavarse las manos con agua y jabón reduce muchas infecciones.', ok: true, why: 'Es una de las medidas de salud más eficaces y baratas.' }
        ],
        explain: 'Conocer las vías de contagio permite elegir la prevención correcta.' },
      { id: 'biox4-03', type: 'match', q: 'Uní cada vía de transmisión con su prevención.',
        pairs: [
          { l: 'Gotas y aire', r: 'Ventilar y cubrirse al toser' },
          { l: 'Manos y superficies', r: 'Lavado de manos' },
          { l: 'Alimentos', r: 'Cocción completa y cadena de frío' },
          { l: 'Mosquitos', r: 'Eliminar agua acumulada y usar repelente' }
        ],
        explain: 'Una misma enfermedad puede tener más de una vía; por eso se combinan medidas.' },
      { id: 'biox4-04', type: 'mc', q: '¿Por qué hay que cocinar bien la carne picada (sobre todo para chicos)?',
        options: [
          { t: 'Porque al picarla, las bacterias de la superficie quedan en el interior; si no se cocina bien, pueden causar enfermedades graves como el síndrome urémico hemolítico.', ok: true, why: 'Argentina tiene una de las tasas más altas del mundo de esta enfermedad en niños.' },
          { t: 'Porque cruda tiene menos proteínas.', ok: false, why: 'No es el motivo.' },
          { t: 'Por el sabor, nada más.', ok: false, why: 'Es una cuestión de seguridad.' },
          { t: 'No hace falta.', ok: false, why: 'Sí hace falta.' }
        ],
        explain: 'En un bife entero las bacterias quedan afuera y se matan al dorarlo; en la carne picada están en todos lados.' },
      { id: 'biox4-05', type: 'mc', q: 'Dejaste un guiso afuera de la heladera toda la noche en verano. ¿Qué conviene?',
        options: [
          { t: 'Descartarlo: pasó muchas horas en la zona de temperatura donde las bacterias se multiplican rápido.', ok: true, why: 'Recalentar no siempre destruye las toxinas que ya produjeron.' },
          { t: 'Recalentarlo bien y comerlo sin problema.', ok: false, why: 'Algunas toxinas bacterianas resisten el calor.' },
          { t: 'Olerlo: si huele bien, está bien.', ok: false, why: 'Muchas bacterias peligrosas no cambian el olor.' },
          { t: 'Ponerle sal para conservarlo.', ok: false, why: 'No lo vuelve seguro.' }
        ],
        explain: 'Regla práctica: lo cocido va a la heladera dentro de las dos horas.' }
    ]
  },
  {
    id: 'bio-x5', title: 'Energía de la vida: fotosíntesis, respiración y fermentación', level: 2, req: ['cn-2'],
    lesson: `
<p>Todos los seres vivos necesitan energía. Casi toda viene, al final, del Sol.</p>
<h3>Fotosíntesis (en los cloroplastos)</h3>
<p>6 CO<sub>2</sub> + 6 H<sub>2</sub>O + luz → C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> (glucosa) + 6 O<sub>2</sub></p>
<p>Las plantas, algas y cianobacterias usan la luz para fabricar azúcar a partir de dióxido de carbono y agua, y liberan oxígeno. La madera de un árbol es, en su mayor parte, carbono que <b>vino del aire</b>.</p>
<h3>Respiración celular (en las mitocondrias)</h3>
<p>C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> + 6 O<sub>2</sub> → 6 CO<sub>2</sub> + 6 H<sub>2</sub>O + energía (ATP)</p>
<p>Es casi la fotosíntesis al revés: las células "queman" la glucosa con oxígeno para obtener <b>ATP</b>, la "moneda" de energía de la célula. Por eso respirás oxígeno y exhalás CO<sub>2</sub>. Las <b>plantas también respiran</b>, todo el día; de día, la fotosíntesis supera a la respiración.</p>
<h3>Fermentación</h3>
<p>Sin oxígeno, algunas células obtienen un poco de energía igual: las <b>levaduras</b> producen alcohol y CO<sub>2</sub> (pan, vino, cerveza) y tus <b>músculos</b>, en un esfuerzo intenso, producen lactato. La fermentación da mucha menos energía que la respiración con oxígeno.</p>`,
    exercises: [
      { id: 'biox5-01', type: 'classify', q: '¿Fotosíntesis o respiración celular?', cats: ['Fotosíntesis', 'Respiración celular'],
        items: [
          { t: 'Ocurre en los cloroplastos', c: 0, why: 'Tienen clorofila.' },
          { t: 'Ocurre en las mitocondrias', c: 1, why: 'Las "centrales energéticas" de la célula.' },
          { t: 'Libera oxígeno', c: 0, why: 'Viene de romper moléculas de agua.' },
          { t: 'Produce ATP a partir de glucosa y oxígeno', c: 1, why: 'Es su función.' },
          { t: 'Usa luz como fuente de energía', c: 0, why: 'Convierte luz en energía química.' },
          { t: 'Libera CO₂', c: 1, why: 'Producto de degradar la glucosa.' }
        ],
        explain: 'Son procesos complementarios: los productos de uno son los insumos del otro.' },
      { id: 'biox5-02', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'Las plantas no respiran, solo hacen fotosíntesis.', ok: false, why: 'Respiran todo el tiempo, como todos los seres vivos con mitocondrias.' },
          { t: 'La mayor parte de la masa seca de un árbol viene del CO₂ del aire.', ok: true, why: 'El carbono de la madera se fijó por fotosíntesis.' },
          { t: 'Las levaduras producen el CO₂ que hace crecer el pan.', ok: true, why: 'Por fermentación de los azúcares de la harina.' },
          { t: 'La fermentación produce más energía que la respiración con oxígeno.', ok: false, why: 'Produce mucha menos.' }
        ],
        explain: 'La idea de que el árbol "sale de la tierra" es intuitiva pero falsa: sale mayormente del aire.' },
      { id: 'biox5-03', type: 'fill', lang: 'plain', q: 'Completá las ecuaciones (resumidas).',
        code: 'Fotosíntesis: CO2 + agua + luz → glucosa + [[0]]\nRespiración: glucosa + [[1]] → CO2 + agua + energía (ATP)',
        blanks: [
          { a: ['oxígeno', 'oxigeno', 'O2'], hint: 'El gas que liberan las plantas.' },
          { a: ['oxígeno', 'oxigeno', 'O2'], hint: 'El gas que respirás.' }
        ],
        ci: true,
        explain: 'Una libera oxígeno; la otra lo consume. Juntas forman un ciclo.' },
      { id: 'biox5-04', type: 'match', q: 'Uní cada proceso con un ejemplo cotidiano.',
        pairs: [
          { l: 'Fermentación alcohólica', r: 'La masa de pan que leva' },
          { l: 'Fermentación láctica', r: 'Hacer yogur' },
          { l: 'Respiración celular', r: 'Exhalar CO₂ al respirar' },
          { l: 'Fotosíntesis', r: 'Una planta que crece junto a la ventana' }
        ],
        explain: 'La química de la vida está en la cocina.' },
      { id: 'biox5-05', type: 'mc', q: '¿Por qué necesitás respirar oxígeno?',
        options: [
          { t: 'Porque tus células lo usan en las mitocondrias para obtener energía (ATP) de los alimentos.', ok: true, why: 'Sin oxígeno, la producción de energía cae drásticamente.' },
          { t: 'Para enfriar los pulmones.', ok: false, why: 'No es su función.' },
          { t: 'Para fabricar glucosa.', ok: false, why: 'Eso lo hacen las plantas con CO₂ y luz.' },
          { t: 'Solo para poder hablar.', ok: false, why: 'Es para obtener energía en cada célula.' }
        ],
        explain: 'Comer y respirar son dos partes del mismo proceso: obtener energía.' }
    ]
  }
]);
UTN.addExercises('cn-bio-3', [
  { id: 'cn-bio-3-03', type: 'order', q: 'Ordená el camino desde el ADN hasta una proteína.',
    lines: ['Un gen del ADN, en el núcleo', 'Se copia en ARN mensajero (transcripción)', 'El ARN sale al citoplasma', 'Un ribosoma lo lee de a tres letras (codones)', 'Se encadenan aminoácidos y se forma la proteína (traducción)'],
    explain: 'ADN → ARN → proteína: el "dogma central" de la biología molecular.' },
  { id: 'cn-bio-3-04', type: 'match', q: 'Uní cada término con su definición.',
    pairs: [
      { l: 'Gen', r: 'Fragmento de ADN con instrucciones para algo (por ejemplo, una proteína)' },
      { l: 'Cromosoma', r: 'ADN muy empaquetado; los humanos tenemos 46' },
      { l: 'Mutación', r: 'Cambio en la secuencia del ADN' },
      { l: 'Genoma', r: 'Todo el ADN de un organismo' }
    ],
    explain: 'Las mutaciones son la fuente última de variación, la materia prima de la evolución.' },
  { id: 'cn-bio-3-05', type: 'tf', q: 'Marcá V o F.',
    statements: [
      { t: 'Los humanos tenemos 23 pares de cromosomas.', ok: true, why: '46 en total; la mitad de cada progenitor.' },
      { t: 'Todas las mutaciones son dañinas.', ok: false, why: 'La mayoría son neutras y algunas son beneficiosas.' },
      { t: 'El ADN usa cuatro "letras": A, T, C y G.', ok: true, why: 'En el ARN, la T se reemplaza por U.' },
      { t: 'La mitosis produce células con la mitad de cromosomas.', ok: false, why: 'Eso es la meiosis; la mitosis da células idénticas.' }
    ],
    explain: 'Cuatro letras alcanzan para escribir las instrucciones de cualquier ser vivo.' },
  { id: 'cn-bio-3-06', type: 'mc', q: '¿Para qué sirve el análisis de ADN que hacen las Abuelas de Plaza de Mayo a través del Banco Nacional de Datos Genéticos?',
    options: [
      { t: 'Para comparar el ADN de una persona con el de familias que buscan nietos apropiados y confirmar el parentesco.', ok: true, why: 'Compartimos la mitad del ADN con cada progenitor y, en promedio, un cuarto con cada abuelo.' },
      { t: 'Para saber la edad exacta de alguien.', ok: false, why: 'El ADN no indica la edad así.' },
      { t: 'Para cambiar el ADN de una persona.', ok: false, why: 'Solo se compara.' },
      { t: 'Para detectar resfríos.', ok: false, why: 'No tiene relación.' }
    ],
    explain: 'La genética aplicada permitió restituir la identidad de más de 130 personas en Argentina.' }
]);
