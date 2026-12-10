/* Oficios y Fabricación */
UTN.addSubject({
  id: 'tec-oficios',
  name: 'Oficios y Fabricación',
  short: 'Fabricación',
  color: 'tec',
  blurb: 'Plomería, carpintería, herramientas manuales, materiales y seguridad en el taller.',
  stages: [
{
    id: 'tec-3', title: 'Plomería: presión, caños y sellado', level: 1,
    lesson: `
<p>En plomería importan tres cosas: la <b>presión</b>, el <b>material de los caños</b> y el <b>sellado</b> de las uniones. La presión del agua sube aproximadamente 1 bar (100 kPa) cada 10 metros de altura. La fórmula es P = ρ × g × h: con agua (ρ = 1000 kg/m³) y g = 9,8 m/s², da P ≈ 9,8 × h en kPa.</p>
<table>
<tr><th>Material</th><th>Uso típico</th></tr>
<tr><td>PVC</td><td>Desagües y agua fría, se pega con adhesivo</td></tr>
<tr><td>Polipropileno (termofusión)</td><td>Agua fría y caliente, se suelda con una máquina</td></tr>
<tr><td>Cobre</td><td>Agua caliente y fría, se une con soldadura o accesorios</td></tr>
<tr><td>Hierro galvanizado</td><td>Instalaciones viejas, con uniones roscadas</td></tr>
</table>
<p>Las uniones roscadas se sellan con <b>cinta de teflón (PTFE)</b> o con <b>cáñamo y pasta sellante</b>. La cinta se enrolla en el sentido de la rosca. La rosca tiene que quedar bien ajustada, sin pasarse: apretar de más rompe el accesorio o deforma la junta.</p>
<p><b>Antes de desarmar</b> cualquier canilla o flexible, cerrá la llave de paso de esa línea y abrí la canilla para vaciar el agua.</p>
<p><b>Gas:</b> esto no es plomería. Las instalaciones y reparaciones de gas las hace solo un gasista matriculado, con materiales certificados. No uses cinta común ni silicona en una línea de gas. Si sentís olor a gas: no prendas llamas ni interruptores, ventilá, cerrá la llave general y llamá a la emergencia de tu distribuidora desde afuera del lugar.</p>`,
    exercises: [
      { id:'tec-3-01', type:'mc', multi:false,
        q:'Aproximadamente, ¿qué presión hay al fondo de una columna de agua de 10 metros de altura?',
        options:[
          {t:'0,1 bar', ok:false, why:'Eso equivale a unos 10 kPa, que es lo que da 1 metro de agua.'},
          {t:'1 bar', ok:true, why:'P = ρ × g × h ≈ 1000 × 9,8 × 10 = 98 000 Pa, unos 0,98 bar, o sea aprox. 1 bar.'},
          {t:'10 bar', ok:false, why:'10 bar serían unos 100 metros de columna de agua.'},
          {t:'100 bar', ok:false, why:'Ese valor corresponde a presiones industriales, no a una columna de 10 metros.'}],
        hints:['Recordá que la presión en un líquido crece con la altura.', 'Usá P = ρ × g × h con ρ del agua = 1000 kg/m³.'],
        explain:'La presión hidrostática en el agua sube unos 100 kPa (1 bar) cada 10 metros. Por eso el tanque en la terraza da presión suficiente para una ducha en el primer piso.' },

      { id:'tec-3-02', type:'tf', q:'Marcá V o F:',
        statements:[
          {t:'Antes de desarmar una canilla conviene cerrar la llave de paso de esa línea.', ok:true, why:'Así evitás que el agua salga a presión mientras trabajás.'},
          {t:'Apretar la rosca con mucha fuerza siempre asegura que no haya goteo.', ok:false, why:'Apretar de más puede rajar el accesorio o deformar la junta. El sellado depende del material y de un ajuste justo.'},
          {t:'Una instalación de gas se puede reparar con cinta de teflón si queda bien ajustada.', ok:false, why:'Las instalaciones de gas las hace un gasista matriculado con materiales certificados. No se improvisa.'},
          {t:'Una presión muy alta en la red puede dañar flexibles y uniones.', ok:true, why:'Por eso algunas instalaciones llevan un reductor de presión.'}],
        hints:['Pensá en qué pasa si la presión es alta y se suelta una unión.', 'Lo de gas tiene su propia regla de seguridad.'],
        explain:'Cortá el agua antes de desarmar, no apretes de más, y no improvises en gas: eso lo hace un matriculado. La presión alta castiga flexibles y uniones.' },

      { id:'tec-3-03', type:'steps',
        q:'Presión al fondo de una columna de agua, con altura al azar.',
        gen:(R)=>{
          const h = R.pick([5, 10, 15, 20]);
          const kPa = 9.8 * h;
          const bar = kPa / 100;
          return {
            q: `Una columna de agua tiene ${h} m de altura. Calculá la presión en su base.`,
            steps: [
              { q:'¿Cuánta presión hay en la base, en kPa?', a: kPa, tol: 0.5, unit:'kPa',
                hint:'P = ρ × g × h. Con ρ = 1000 kg/m³ y g = 9,8 m/s², da P ≈ 9,8 × h en kPa.',
                explain:`P = 1000 × 9,8 × ${h} = ${kPa * 1000} Pa = ${kPa} kPa.` },
              { q:'¿Cuánto es eso en bar?', a: bar, tol: 0.01, unit:'bar',
                hint:'1 bar = 100 kPa.',
                explain:`${kPa} kPa / 100 = ${bar} bar.` }
            ]
          };
        },
        hints:['La altura se mide en metros y la presión sale en kPa.', 'Cada 10 metros son aprox. 1 bar.'],
        explain:'La presión en el fondo depende solo de la altura del agua, no del ancho del tanque. Con eso se entiende por qué un edificio con tanque elevado necesita un reductor de presión en la planta baja.' },

      { id:'tec-3-04', type:'match',
        q:'Uní cada herramienta o material con su uso.',
        pairs:[
          {l:'Cinta de teflón (PTFE)', r:'Sella roscas de agua, se enrolla en el sentido de la rosca'},
          {l:'Cáñamo con pasta sellante', r:'Sella roscas metálicas, se usa con la pasta indicada'},
          {l:'Llave de paso', r:'Corta el agua de una parte de la instalación'},
          {l:'Llave stillson', r:'Sostiene y gira caños o accesorios de metal'}],
        hints:['Pensá cuál corta el agua y cuál sostiene un caño.', 'Los dos selladores sirven para roscas, pero con materiales distintos.'],
        explain:'La llave de paso es la que corta el agua de un sector. La stillson sujeta y gira. El teflón y el cáñamo sellan roscas, cada uno con su forma de uso.' },

      { id:'tec-3-05', type:'classify',
        q:'Clasificá cada elemento según sirva o no para sellar una rosca de agua.',
        cats:['Sirve para sellar roscas de agua','No sirve para roscas'],
        items:[
          {t:'Cinta de teflón', c:0, why:'Es el sellador típico para roscas de agua: delgada y sin olor.'},
          {t:'Cáñamo con pasta sellante', c:0, why:'Sella roscas metálicas cuando se usa la pasta indicada.'},
          {t:'Silicona de baño', c:1, why:'No está pensada para roscas a presión: no garantiza un sellado firme.'},
          {t:'Cinta aisladora', c:1, why:'Es para cables. No aguanta la presión del agua y se despega con la humedad.'}],
        hints:['Pensá en roscas metálicas o plásticas con presión de agua.', 'Lo que se usa en electricidad no siempre sirve en plomería.'],
        explain:'Para roscas de agua se usan el teflón y el cáñamo con pasta. La silicona de baño y la cinta aisladora no sirven: ni aguantan la presión ni quedan firmes.' },

      { id:'tec-3-06', type:'order', lang:'plain',
        q:'Ordená los pasos para cambiar el flexible de una canilla. Uno no va.',
        lines:[
          'Cerrar la llave de paso de esa línea.',
          'Abrir la canilla para vaciar el agua que queda.',
          'Aflojar la tuerca del flexible con la llave correcta.',
          'Colocar el flexible nuevo con el sellador adecuado.',
          'Ajustar la tuerca sin pasarse.',
          'Abrir la llave de paso y revisar que no gotee.'],
        distractors:[
          'Dejar la canilla abierta mientras se ajusta la tuerca.'],
        hints:['Primero cortá el agua.', 'Revisar el goteo es lo último, con el agua ya habilitada.'],
        explain:'Primero se corta el agua y se vacía la línea. Después se afloja, se coloca y se ajusta sin pasarse. Al final se habilita el agua y se revisa. Dejarla abierta mientras se trabaja inunda la casa.' }
    ]
  },
{
    id: 'tec-4', title: 'Carpintería: medir, marcar y cortar con seguridad', level: 1,
    lesson: `
<p>En carpintería el error más caro es el de medida. La regla es <b>medí dos veces, cortá una vez</b>: medí siempre desde la misma referencia (un borde o una cara), anotá la medida y verificala antes de cortar.</p>
<table>
<tr><th>Herramienta</th><th>Para qué sirve</th></tr>
<tr><td>Metro y regla</td><td>Medir y trasladar medidas</td></tr>
<tr><td>Escuadra</td><td>Marcar y verificar ángulos de 90°</td></tr>
<tr><td>Serrucho</td><td>Cortar a mano, en líneas rectas</td></tr>
<tr><td>Sierra eléctrica</td><td>Cortes rápidos y rectos con una máquina</td></tr>
<tr><td>Formón</td><td>Tallar y ajustar uniones</td></tr>
<tr><td>Lija</td><td>Alisar superficies y bordes</td></tr>
</table>
<p>Al cortar, la hoja saca una franja de madera llamada <b>kerf</b>, de unos 2 a 4 mm. Si cortás varias piezas de un mismo tablón, sumá un kerf por cada corte.</p>
<p>Los materiales también cambian el resultado. El pino es barato pero se deforma con la humedad. El MDF es estable para interior, pero se hincha si se moja. El fenólico y la madera tratada resisten mejor la intemperie.</p>
<p><b>Seguridad:</b> usá anteojos siempre y protector auditivo con máquinas. No uses guantes de tela cerca de una hoja o disco que gira, ni ropa suelta. Recogé el pelo. Fijá la pieza con sargentos o en la morsa, y desenchufá la máquina antes de cambiar la hoja.</p>`,
    exercises: [
      { id:'tec-4-01', type:'mc', multi:false,
        q:'¿Cuál es la regla básica antes de cortar una pieza?',
        options:[
          {t:'Cortar primero y medir la pieza después.', ok:false, why:'Cortar sin medir antes lleva a errores que no se corrigen.'},
          {t:'Medir desde una misma referencia, anotar y verificar antes de cortar.', ok:true, why:'Medir siempre desde el mismo borde evita que se acumulen errores.'},
          {t:'Confiar en la primera medida que hiciste.', ok:false, why:'Una medida sin verificar es la fuente de la mayoría de los errores.'},
          {t:'Usar cualquier regla, aunque tenga la punta gastada.', ok:false, why:'Una punta gastada desplaza la medida: conviene usar una referencia en buen estado.'}],
        hints:['Pensá en "medí dos veces, cortá una".', 'La referencia tiene que ser la misma en todas las medidas.'],
        explain:'Medir desde la misma referencia, anotar y verificar antes de cortar. Para marcar el ángulo recto conviene una escuadra, y para medir, una regla o metro en buen estado.' },

      { id:'tec-4-02', type:'tf', q:'Marcá V o F:',
        statements:[
          {t:'Operar una sierra de banco con guantes de tela es seguro porque protegen las manos.', ok:false, why:'Los guantes de tela se pueden enganchar en el disco o la hoja y arrastrar la mano hacia la máquina.'},
          {t:'Antes de cambiar la hoja de una sierra eléctrica hay que desenchufarla.', ok:true, why:'Así evitás un arranque accidental mientras manipulás la hoja.'},
          {t:'El kerf es el ancho de madera que se pierde con cada corte.', ok:true, why:'Con varias piezas, hay que sumar un kerf por cada corte al calcular el largo.'},
          {t:'La escuadra sirve para verificar que una esquina esté a 90 grados.', ok:true, why:'Es la herramienta típica para marcar y comprobar ángulos rectos.'}],
        hints:['Pensá qué pasa si un guante se engancha en algo que gira.', 'Kerf y escuadra son conceptos de medición básicos.'],
        explain:'Seguridad: sin guantes cerca de partes rotativas, y desenchufá antes de tocar la hoja. El kerf se suma en cada corte, y la escuadra comprueba el ángulo recto.' },

      { id:'tec-4-03', type:'steps',
        q:'Corte de piezas iguales desde un tablón, con medidas al azar.',
        gen:(R)=>{
          const n = R.int(3, 5);
          const L = R.pick([40, 50, 60, 80]);
          const kerfCm = 0.3;
          const total = Math.round((n * L + (n - 1) * kerfCm) * 100) / 100;
          return {
            q: `Necesitás ${n} piezas de ${L} cm cada una, cortadas de un mismo tablón. Cada corte de la sierra pierde 3 mm (kerf).`,
            steps: [
              { q:'¿Cuántos cortes hacés para obtener esas piezas?', a: n - 1, tol: 0,
                hint:'Cada corte separa una pieza: con n piezas, hay un corte menos.',
                explain:`Con ${n} piezas hacés ${n - 1} cortes.` },
              { q:'¿Qué largo mínimo tiene que tener el tablón, en cm?', a: total, tol: 0.05, unit:'cm',
                hint:'Sumá las piezas y el kerf de cada corte (3 mm = 0,3 cm).',
                explain:`${n} × ${L} cm + ${n - 1} × 0,3 cm = ${total} cm.` }
            ]
          };
        },
        hints:['Contá cuántos cortes hay antes de sumar.', 'El kerf se pierde en cada corte, no al final.'],
        explain:'Al calcular el largo de un tablón, las piezas son solo una parte: cada corte se come un poco de madera. Por eso conviene dejar un margen de seguridad y verificar la última pieza antes de cortar todo.' },

      { id:'tec-4-04', type:'match',
        q:'Uní cada herramienta con su uso principal.',
        pairs:[
          {l:'Escuadra', r:'Marcar y verificar ángulos de 90°'},
          {l:'Serrucho', r:'Cortar madera a mano, en líneas rectas'},
          {l:'Lija', r:'Alisar la superficie y los bordes'},
          {l:'Formón', r:'Tallar, limpiar y ajustar uniones de madera'}],
        hints:['Hay una herramienta para el ángulo y otra para el corte.', 'El formón trabaja la madera a mano con filo.'],
        explain:'La escuadra marca y comprueba el ángulo recto. El serrucho corta a mano. La lija alisa. El formón talla y ajusta uniones.' },

      { id:'tec-4-05', type:'order', lang:'plain',
        q:'Ordená los pasos antes de cortar una tabla. Uno no va.',
        lines:[
          'Medir desde la referencia y anotar la medida.',
          'Marcar la línea de corte con lápiz y escuadra.',
          'Fijar la pieza con sargentos o en la morsa.',
          'Ponerte los anteojos y revisar la hoja.',
          'Cortar sin forzar la sierra.',
          'Lijar el borde cortado.'],
        distractors:[
          'Cortar sin fijar la pieza para ganar tiempo.'],
        hints:['Antes de marcar hay que medir.', 'Lo último es alisar, cuando la pieza ya está cortada.'],
        explain:'Primero se mide y se marca; después se fija la pieza, se protege y se corta sin forzar. Al final se lija. Cortar sin fijar la pieza es el accidente más común en un taller.' },

      { id:'tec-4-06', type:'classify',
        q:'Clasificá cada práctica como buena práctica o riesgo al trabajar con herramientas.',
        cats:['Buena práctica','Riesgo'],
        items:[
          {t:'Anteojos de seguridad al cortar', c:0, why:'Protegen de virutas y astillas que saltan a alta velocidad.'},
          {t:'Protector auditivo con sierra eléctrica', c:0, why:'El ruido de una máquina puede dañar el oído con el tiempo.'},
          {t:'Guantes de tela al operar el disco de la sierra', c:1, why:'Se pueden enganchar en la hoja y arrastrar la mano.'},
          {t:'Cabello recogido y ropa ajustada', c:0, why:'Lo suelto se puede enredar en una máquina rotativa.'}],
        hints:['Pensá en qué puede engancharse en una máquina que gira.', 'Protegerse no siempre es ponerse algo encima.'],
        explain:'Anteojos, protector auditivo, pelo recogido y ropa ajustada son buenas prácticas. Los guantes de tela cerca de una hoja o disco son un riesgo concreto de accidente.' }
    ]
  },
  {
    id: 'tec-oficios-3',
    title: 'Herramientas manuales y seguridad (EPP)',
    level: 1,
    lesson: `
<p>Trabajar con herramientas exige dominar la técnica correcta y la prevención de accidentes.</p>
<table>
<tr><th>Herramienta</th><th>Uso correcto</th><th>Riesgo a evitar</th></tr>
<tr><td><b>Cúter / Trincheta</b></td><td>Cortar siempre apoyando una regla metálica y deslizando en dirección opuesta al cuerpo.</td><td>Nunca cortar hacia uno mismo ni con la mano libre en la línea de corte.</td></tr>
<tr><td><b>Amoladora / Sierra</b></td><td>Usar siempre el protector de disco y <b>gafas de seguridad homologadas</b>.</td><td>El disco puede partirse y salir despedido a más de 10.000 RPM.</td></tr>
<tr><td><b>Taladro</b></td><td>Fijar la pieza con sargento / morsa antes de perforar.</td><td>Si la mecha se traba, la pieza gira a gran velocidad y lesiona las manos.</td></tr>
</table>`,
    exercises: [
      { id: 'tec-oficios-3-01', type: 'mc', q: '¿Por qué NUNCA se debe usar guantes holgados al operar un taladro de banco o una sierra circular?',
        options: [
          { t: 'Porque la tela puede ser atrapada por el eje rotativo y arrastrar la mano hacia la herramienta en una fracción de segundo.', ok: true, why: 'Regla de oro: en máquinas rotativas no se usan elementos colgantes ni guantes sueltos.' },
          { t: 'Porque los guantes son caros.', ok: false, why: 'No es una cuestión de precio.' },
          { t: 'Porque el taladro no funciona si detecta tela.', ok: false, why: 'No tiene sensores de ese tipo.' },
          { t: 'Porque ensucian la madera.', ok: false, why: 'Es una norma estricta de seguridad humana.' }
        ],
        hints: ['Riesgo de atrapamiento mecánico en ejes que giran.'],
        explain: 'Las herramientas rotativas presentan alto riesgo de atrapamiento; las manos deben estar despejadas sin pulseras ni mangas sueltas.'
      }
    ]
  }
  ],
  exam: {
    title: 'Autoevaluación de Oficios y Fabricación',
    minutes: 30,
    pick: 10,
    types: ['mc', 'tf', 'classify', 'match'],
    note: 'Caños, presión, cortes en madera y normas de taller.'
  }
});
UTN.addGuide('tec-oficios', [
{
    id: 'tec-g-3',
    title: 'Plomería: presión, caños y sellado',
    html: `
<p>En plomería se trabaja con presión, con el material de los caños y con el sellado de las uniones. Un buen trabajo se nota cuando no gotea y cuando la instalación aguanta la presión de la red.</p>
<h3>Presión</h3>
<p>La presión en el fondo de una columna de agua es <b>P = ρ × g × h</b>. Con agua, ρ = 1000 kg/m³ y g = 9,8 m/s², así que P ≈ 9,8 × h en kPa. Cada 10 metros de altura dan aproximadamente 1 bar (100 kPa). Por eso un tanque elevado alcanza para la planta alta, pero en la planta baja puede hacer falta un reductor de presión.</p>
<h3>Caños y uniones</h3>
<table><thead><tr><th>Material</th><th>Uso típico</th></tr></thead><tbody>
<tr><td>PVC</td><td>Desagües y agua fría, se pega</td></tr>
<tr><td>Polipropileno</td><td>Agua fría y caliente, se suelda por termofusión</td></tr>
<tr><td>Cobre</td><td>Agua fría y caliente, se une con soldadura o accesorios</td></tr>
<tr><td>Hierro galvanizado</td><td>Instalaciones viejas, con roscas</td></tr>
</tbody></table>
<p>Las roscas se sellan con <b>teflón</b> o con <b>cáñamo y pasta</b>, en el sentido de la rosca. Apretar de más no garantiza nada: puede rajar el accesorio.</p>
<div class="tip">Antes de desarmar, cerrá la llave de paso de esa línea y abrí la canilla para vaciarla.</div>
<div class="warn"><b>Gas:</b> las instalaciones y reparaciones de gas las hace solo un gasista matriculado. No uses cinta común ni silicona en líneas de gas. Ante olor a gas: nada de llamas ni interruptores, ventilá, cerrá la llave general y llamá a la emergencia de la distribuidora desde afuera.</div>
`
  },
{
    id: 'tec-g-4',
    title: 'Carpintería: medir, marcar y cortar con seguridad',
    html: `
<p>En carpintería el error más común es de medida. Por eso el primer hábito es <b>medir desde una misma referencia</b> (un borde o una cara), anotar la medida y verificar antes de cortar.</p>
<h3>Herramientas básicas</h3>
<ul>
<li><b>Metro y regla</b>: medir y trasladar medidas.</li>
<li><b>Escuadra</b>: marcar y verificar ángulos de 90°.</li>
<li><b>Serrucho</b> y <b>sierra eléctrica</b>: cortar.</li>
<li><b>Formón</b>: tallar y ajustar uniones.</li>
<li><b>Lija</b>: alisar bordes y superficies.</li>
</ul>
<h3>Kerf</h3>
<p>La hoja de la sierra saca una franja de madera de 2 a 4 mm, el <b>kerf</b>. Al cortar varias piezas de un mismo tablón, sumá un kerf por cada corte: con n piezas hay n − 1 cortes, y el largo total es la suma de las piezas más los kerf.</p>
<h3>Materiales</h3>
<p>El pino es barato, pero se deforma con la humedad. El MDF es estable en interior y se hincha si se moja. El fenólico y la madera tratada aguantan mejor la intemperie.</p>
<div class="warn"><b>Seguridad:</b> anteojos siempre, protector auditivo con máquinas, sin guantes de tela ni ropa suelta cerca de partes que giran, pelo recogido. Fijá la pieza con sargentos o en la morsa, y desenchufá la máquina antes de cambiar la hoja.</div>
`
  }
]);
