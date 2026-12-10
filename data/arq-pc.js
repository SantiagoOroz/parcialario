/* Arquitectura de Computadoras: hardware, mantenimiento, memoria, almacenamiento y sistema operativo */
UTN.addSubject({
  id: 'arq',
  name: 'Arquitectura de Computadoras',
  short: 'Arq. PC',
  color: 'tec',
  blurb: 'Hardware de la PC, cambio y verificación de componentes, memoria, almacenamiento, clusters y arquitectura del sistema operativo.',
  stages: [
{
    id: 'arq-1', title: 'Conceptos de computadoras y clusters', level: 1,
    lesson: `
<p>Una <b>computadora</b> es una máquina que recibe datos de entrada, los procesa siguiendo un programa almacenado y entrega resultados. El modelo clásico es la <b>arquitectura de Von Neumann</b>: la CPU, la memoria y los dispositivos de entrada/salida se comunican por buses, y tanto las instrucciones como los datos viven en la misma memoria.</p>
<h3>Hardware y software</h3>
<table>
<tr><th>Capa</th><th>Qué es</th><th>Ejemplos</th></tr>
<tr><td><b>Hardware</b></td><td>Componentes físicos</td><td>CPU, RAM, SSD, placa madre</td></tr>
<tr><td><b>Firmware</b></td><td>Software grabado en el hardware</td><td>BIOS/UEFI, firmware del SSD</td></tr>
<tr><td><b>Software de base</b></td><td>Administra el hardware</td><td>Sistema operativo, drivers</td></tr>
<tr><td><b>Software de aplicación</b></td><td>Resuelve tareas del usuario</td><td>Navegador, planilla de cálculo</td></tr>
</table>
<h3>Unidades de información</h3>
<ul>
<li>1 <b>byte</b> = 8 <b>bits</b>. Las velocidades de red se miden en bits por segundo (Mbps) y los archivos en bytes.</li>
<li>Prefijos decimales (fabricantes): 1 KB = 10<sup>3</sup> B, 1 MB = 10<sup>6</sup> B, 1 GB = 10<sup>9</sup> B, 1 TB = 10<sup>12</sup> B.</li>
<li>Prefijos binarios (sistemas): 1 KiB = 2<sup>10</sup> B, 1 MiB = 2<sup>20</sup> B, 1 GiB = 2<sup>30</sup> B = 1.073.741.824 B.</li>
</ul>
<h3>Clusters</h3>
<p>Un <b>cluster</b> es un conjunto de computadoras (<b>nodos</b>) conectadas por una red rápida que trabajan coordinadas como si fueran un solo sistema. Se usan para:</p>
<ul>
<li><b>Alto rendimiento (HPC)</b>: repartir un cálculo enorme entre muchos nodos (simulaciones, clima).</li>
<li><b>Alta disponibilidad (failover)</b>: si un nodo falla, otro toma su lugar y el servicio sigue.</li>
<li><b>Balanceo de carga</b>: un balanceador reparte las peticiones entre varios servidores web.</li>
</ul>
<p>Ventaja: escalar sumando nodos baratos (escalado horizontal) y tolerar fallas. Desventaja: más complejidad de red, de sincronización y de administración.</p>`,
    exercises: [
      { id:'arq-1-01', type:'mc', multi:false,
        q:'En la arquitectura de Von Neumann, ¿qué característica la define?',
        options:[
          {t:'Las instrucciones y los datos se guardan en la misma memoria.', ok:true, why:'Es el concepto de programa almacenado: el programa también es un dato en memoria.'},
          {t:'Las instrucciones están en un chip y los datos en otro, con buses separados.', ok:false, why:'Eso describe la arquitectura Harvard, no la de Von Neumann.'},
          {t:'Solo funciona con procesadores de un único núcleo.', ok:false, why:'El modelo no limita la cantidad de núcleos; describe la organización lógica.'},
          {t:'La memoria no existe y la CPU trabaja solo con registros.', ok:false, why:'La memoria principal es parte central del modelo.'}],
        hints:['Pensá en dónde viven el programa y los datos.'],
        explain:'Von Neumann propone un programa almacenado: instrucciones y datos comparten la memoria y se transportan por los mismos buses. Harvard los separa.' },

      { id:'arq-1-02', type:'tf', q:'Marcá V o F:',
        statements:[
          {t:'Un byte equivale a 8 bits.', ok:true, why:'Es la definición habitual de byte.'},
          {t:'Un enlace de 100 Mbps transfiere 100 MB por segundo.', ok:false, why:'Mbps son megabits por segundo: 100 Mbps = 12,5 MB/s.'},
          {t:'1 GiB es igual a 10^9 bytes.', ok:false, why:'1 GiB = 2^30 = 1.073.741.824 bytes. 10^9 es 1 GB.'},
          {t:'En un cluster de alta disponibilidad, si un nodo falla otro puede continuar el servicio.', ok:true, why:'Esa es la idea del failover.'}],
        hints:['Cuidado con bits vs bytes y con GB vs GiB.'],
        explain:'Los fabricantes usan prefijos decimales (GB) y los sistemas suelen mostrar binarios (GiB). Y la velocidad de red va en bits por segundo.' },

      { id:'arq-1-03', type:'classify', q:'Clasificá cada elemento según su capa:',
        cats:['Hardware','Firmware','Software de base','Software de aplicación'],
        items:[
          {t:'Módulo de memoria RAM', c:0, why:'Es un componente físico.'},
          {t:'BIOS/UEFI de la placa madre', c:1, why:'Es software grabado en un chip de la placa.'},
          {t:'Kernel de Linux', c:2, why:'Es el núcleo del sistema operativo.'},
          {t:'Navegador web', c:3, why:'Resuelve tareas del usuario, corre sobre el SO.'},
          {t:'Driver de la placa de video', c:2, why:'Los drivers forman parte del software de base.'},
          {t:'Fuente de alimentación', c:0, why:'Es un componente físico.'}],
        explain:'El hardware es lo físico; el firmware vive en el hardware; el software de base administra recursos; las aplicaciones sirven al usuario.' },

      { id:'arq-1-04', type:'match', q:'Uní cada término con su definición:',
        pairs:[
          {l:'Nodo', r:'Cada computadora que integra un cluster'},
          {l:'HPC', r:'Cluster que reparte un cálculo pesado entre muchos nodos'},
          {l:'Failover', r:'Otro nodo toma el servicio cuando uno falla'},
          {l:'Balanceador de carga', r:'Reparte las peticiones entre varios servidores'}],
        explain:'Los clusters se arman con nodos y se orientan a rendimiento (HPC), disponibilidad (failover) o reparto de tráfico (balanceo).' },

      { id:'arq-1-05', type:'fill', lang:'text', q:'Completá los comandos de Linux para ver información del hardware:',
        code:`[[0]]        # muestra datos de la CPU\n[[1]] -h     # muestra el uso de la RAM en formato legible\n[[2]] -h     # muestra el espacio de las particiones`,
        blanks:[ {a:['lscpu'], hint:'list CPU'}, {a:['free'], hint:'memoria libre'}, {a:['df'], hint:'disk free'} ],
        explain:'lscpu informa la CPU, free la memoria y df el espacio libre por sistema de archivos.' },

      { id:'arq-1-06', type:'steps',
        q:'Bits y bytes con datos al azar: tiempo de descarga.',
        gen:(R)=>{
          const mbps = R.pick([100, 200, 300, 500, 80, 40]);
          const mb = R.pick([500, 1000, 2000, 4000]);
          const mbs = mbps / 8;
          const t = Math.round(mb / mbs * 100) / 100;
          return {
            q: `Descargás un archivo de ${mb} MB por un enlace de ${mbps} Mbps (se aprovecha todo el ancho de banda).`,
            steps: [
              { q:'¿A cuántos MB/s equivale el enlace?', a: mbs, tol: 0.01, unit:'MB/s', hint:'Dividí los Mbps por 8.', explain:`${mbps} Mbps / 8 = ${mbs} MB/s.` },
              { q:'¿Cuántos segundos tarda la descarga?', a: t, tol: Math.max(0.05, t*0.01), unit:'s', hint:'Tiempo = tamaño / velocidad.', explain:`${mb} MB / ${mbs} MB/s = ${t} s.` }
            ]
          };
        },
        hints:['1 byte = 8 bits.'],
        explain:'Para pasar de megabits a megabytes se divide por 8; luego tiempo = tamaño / velocidad.' },

      { id:'arq-1-07', type:'mc', multi:false,
        q:'Una tienda online tiene 5 servidores idénticos y un equipo que reparte las visitas entre ellos. ¿Qué tipo de cluster es?',
        options:[
          {t:'De balanceo de carga.', ok:true, why:'Se reparten peticiones entre varios servidores equivalentes.'},
          {t:'De cómputo de alto rendimiento para simulaciones.', ok:false, why:'HPC divide un único cálculo, no reparte visitas web.'},
          {t:'Un sistema Harvard.', ok:false, why:'Harvard es una arquitectura de un procesador, no un cluster.'},
          {t:'Una memoria virtual.', ok:false, why:'La memoria virtual es una técnica del SO, no un cluster.'}],
        explain:'El balanceador de carga distribuye el tráfico y además permite seguir funcionando si cae un servidor.' }
    ]
},
{
    id: 'arq-2', title: 'CPU y placa madre: socket, chipset y buses', level: 1,
    lesson: `
<p>La <b>CPU</b> (procesador) ejecuta instrucciones en un ciclo repetido: <b>búsqueda (fetch), decodificación (decode) y ejecución (execute)</b>. Se compone de la <b>unidad de control</b>, la <b>ALU</b> (unidad aritmético-lógica), los <b>registros</b> y la memoria <b>caché</b>.</p>
<h3>Características de una CPU</h3>
<table>
<tr><th>Concepto</th><th>Significado</th></tr>
<tr><td>Núcleos (cores)</td><td>Unidades de procesamiento independientes dentro del chip</td></tr>
<tr><td>Hilos (threads)</td><td>Flujos de ejecución; con SMT/Hyper-Threading cada núcleo atiende 2</td></tr>
<tr><td>Frecuencia</td><td>Ciclos por segundo (GHz); no es el único factor del rendimiento</td></tr>
<tr><td>Caché L1/L2/L3</td><td>Memoria muy rápida dentro de la CPU, de menor a mayor tamaño</td></tr>
<tr><td>TDP</td><td>Potencia térmica de referencia que debe disipar el cooler</td></tr>
</table>
<h3>Placa madre (motherboard)</h3>
<ul>
<li><b>Socket</b>: zócalo donde se coloca la CPU. Debe coincidir con el procesador (por ejemplo LGA1700 de Intel o AM5 de AMD).</li>
<li><b>Chipset</b>: conjunto de controladores que define cuántos puertos, ranuras PCIe y funciones ofrece la placa.</li>
<li><b>Ranuras DIMM</b> para la RAM, <b>PCIe</b> para placas de video y expansión, <b>SATA</b> y <b>M.2</b> para almacenamiento.</li>
<li><b>BIOS/UEFI</b>: firmware en un chip de la placa, con una pila CR2032 que mantiene el reloj y la configuración.</li>
<li><b>Factor de forma</b>: ATX (grande), Micro-ATX, Mini-ITX; define el tamaño y los agujeros de fijación del gabinete.</li>
</ul>
<p>Los <b>buses</b> son los caminos eléctricos que comunican componentes: de datos, de direcciones y de control. El ancho del bus de direcciones determina cuánta memoria se puede direccionar: con <i>n</i> bits se direccionan 2<sup>n</sup> posiciones.</p>`,
    exercises: [
      { id:'arq-2-01', type:'mc', multi:false,
        q:'¿Cuáles son las etapas básicas del ciclo de instrucción de la CPU?',
        options:[
          {t:'Búsqueda, decodificación y ejecución.', ok:true, why:'Fetch, decode, execute.'},
          {t:'Arranque, apagado y suspensión.', ok:false, why:'Son estados de energía de la PC, no etapas de una instrucción.'},
          {t:'Lectura, formateo y particionado.', ok:false, why:'Corresponde al manejo de discos.'},
          {t:'POST, bootloader y kernel.', ok:false, why:'Es la secuencia de arranque del sistema.'}],
        explain:'La CPU busca la instrucción en memoria, la decodifica en la unidad de control y la ejecuta (muchas veces en la ALU).' },

      { id:'arq-2-02', type:'tf', q:'Marcá V o F:',
        statements:[
          {t:'La CPU debe ser compatible con el socket de la placa madre.', ok:true, why:'Si el socket es distinto, físicamente ni encaja.'},
          {t:'Una CPU con más GHz siempre rinde más que una con menos GHz.', ok:false, why:'Influyen núcleos, arquitectura, caché e IPC.'},
          {t:'La caché L1 es más rápida y más chica que la L3.', ok:true, why:'Cuanto más cerca del núcleo, más rápida y de menor capacidad.'},
          {t:'El TDP indica cuántos GB de RAM soporta.', ok:false, why:'El TDP es una referencia térmica, no de memoria.'}],
        explain:'El socket asegura compatibilidad física; el rendimiento depende de varios factores y la caché es jerárquica.' },

      { id:'arq-2-03', type:'match', q:'Uní cada componente de la placa madre con su función:',
        pairs:[
          {l:'Socket', r:'Aloja y conecta la CPU'},
          {l:'Chipset', r:'Define puertos y ranuras disponibles'},
          {l:'Pila CR2032', r:'Mantiene reloj y configuración del BIOS'},
          {l:'Ranura PCIe x16', r:'Suele alojar la placa de video'},
          {l:'Ranura DIMM', r:'Aloja módulos de RAM'}],
        explain:'Cada elemento de la placa cumple un rol puntual; la compatibilidad se verifica contra el manual de la placa.' },

      { id:'arq-2-04', type:'classify', q:'Clasificá cada característica según el componente al que pertenece:',
        cats:['CPU','Placa madre'],
        items:[
          {t:'Cantidad de núcleos', c:0, why:'Es propiedad del procesador.'},
          {t:'Tipo de socket', c:1, why:'El socket es un conector de la placa.'},
          {t:'Caché L3', c:0, why:'Está dentro del chip del procesador.'},
          {t:'Factor de forma ATX', c:1, why:'Define el tamaño de la placa.'},
          {t:'Chipset', c:1, why:'Es el conjunto de controladores de la placa.'},
          {t:'Hyper-Threading / SMT', c:0, why:'Es una función del procesador.'}],
        explain:'La CPU aporta núcleos, hilos y caché; la placa aporta socket, chipset, ranuras y factor de forma.' },

      { id:'arq-2-05', type:'fill', lang:'text', q:'Completá el resumen del ciclo de instrucción:',
        code:`1. [[0]]: la CPU trae la instrucción desde memoria\n2. [[1]]: la unidad de control interpreta la instrucción\n3. [[2]]: la ALU realiza la operación`,
        blanks:[ {a:['fetch','búsqueda','busqueda'], hint:'traer'}, {a:['decode','decodificación','decodificacion'], hint:'interpretar'}, {a:['execute','ejecución','ejecucion'], hint:'realizar'} ],
        explain:'Fetch, decode, execute.' },

      { id:'arq-2-06', type:'steps',
        q:'Direccionamiento: con datos al azar.',
        gen:(R)=>{
          const bits = R.pick([16, 20, 24, 32]);
          const pos = Math.pow(2, bits);
          const kib = pos / 1024;
          return {
            q: `Un procesador antiguo usa un bus de direcciones de ${bits} bits y cada dirección apunta a 1 byte.`,
            steps: [
              { q:'¿Cuántas posiciones de memoria puede direccionar?', a: pos, tol: 0, unit:'', hint:'2 elevado al número de bits.', explain:`2^${bits} = ${pos}.` },
              { q:'¿Cuántos KiB de memoria direcciona como máximo?', a: kib, tol: 0, unit:'KiB', hint:'Dividí las posiciones por 1024.', explain:`${pos} B / 1024 = ${kib} KiB.` }
            ]
          };
        },
        hints:['n bits permiten 2^n combinaciones.'],
        explain:'Un bus de direcciones de n bits direcciona 2^n posiciones; con 32 bits son 4 GiB.' },

      { id:'arq-2-07', type:'mc', multi:false,
        q:'Querés poner un procesador con socket AM5 en una placa con socket LGA1700. ¿Qué pasa?',
        options:[
          {t:'No son compatibles: hay que cambiar la CPU o la placa para que coincida el socket.', ok:true, why:'AM5 es de AMD y LGA1700 de Intel: físicamente distintos.'},
          {t:'Funciona si se actualiza el BIOS.', ok:false, why:'El BIOS no resuelve una diferencia física de pines/contactos.'},
          {t:'Funciona pero con menos rendimiento.', ok:false, why:'Ni siquiera encaja en el zócalo.'},
          {t:'Funciona con un adaptador de RAM.', ok:false, why:'La RAM no tiene relación con el socket de la CPU.'}],
        explain:'Siempre verificá la lista de CPU compatibles de la placa (socket, chipset y versión de BIOS).' }
    ]
},
{
    id: 'arq-3', title: 'RAM, almacenamiento, GPU, fuente, refrigeración y puertos', level: 1,
    lesson: `
<h3>Memoria RAM</h3>
<p>Es memoria volátil: pierde el contenido al apagar. Las generaciones DDR3, DDR4 y DDR5 <b>no son intercambiables</b> (la muesca está en lugares distintos). Los módulos de notebook son <b>SO-DIMM</b>. Con doble canal (dos módulos iguales en las ranuras correctas) aumenta el ancho de banda.</p>
<h3>Almacenamiento</h3>
<table>
<tr><th>Tipo</th><th>Característica</th><th>Interfaz típica</th></tr>
<tr><td><b>HDD</b></td><td>Platos magnéticos giratorios; barato por GB, lento y sensible a golpes</td><td>SATA</td></tr>
<tr><td><b>SSD SATA</b></td><td>Memoria flash, sin partes móviles; unos 550 MB/s máx.</td><td>SATA III (6 Gbit/s)</td></tr>
<tr><td><b>SSD NVMe</b></td><td>Flash sobre PCIe; mucho más veloz</td><td>M.2 (PCIe)</td></tr>
</table>
<p>Ojo: M.2 es el <i>formato</i> físico; puede ser SATA o NVMe. No todo M.2 es NVMe.</p>
<h3>GPU, fuente y refrigeración</h3>
<ul>
<li><b>GPU</b>: procesador gráfico con su propia VRAM; integrada (dentro de la CPU) o dedicada (placa en PCIe).</li>
<li><b>Fuente (PSU)</b>: convierte los 220 V de la red en tensiones continuas (+12 V, +5 V, +3,3 V). Conectores: 24 pines ATX a la placa, 4+4 u 8 pines EPS para la CPU, PCIe 6+2 para la GPU. La certificación <b>80 PLUS</b> indica eficiencia, no potencia.</li>
<li><b>Refrigeración</b>: disipador con ventilador (aire) o refrigeración líquida; la <b>pasta térmica</b> mejora el contacto entre CPU y disipador.</li>
</ul>
<h3>Puertos</h3>
<table>
<tr><th>Puerto</th><th>Uso</th></tr>
<tr><td>USB-A / USB-C</td><td>Periféricos, carga, datos</td></tr>
<tr><td>HDMI / DisplayPort</td><td>Video y audio digital</td></tr>
<tr><td>RJ-45</td><td>Red Ethernet</td></tr>
<tr><td>Jack 3,5 mm</td><td>Audio analógico</td></tr>
</table>`,
    exercises: [
      { id:'arq-3-01', type:'mc', multi:false,
        q:'¿Qué diferencia hay entre M.2 y NVMe?',
        options:[
          {t:'M.2 es el formato físico; NVMe es el protocolo de acceso sobre PCIe.', ok:true, why:'Existen SSD M.2 SATA y SSD M.2 NVMe.'},
          {t:'Son sinónimos exactos.', ok:false, why:'Un M.2 SATA no es NVMe.'},
          {t:'M.2 es para HDD y NVMe para RAM.', ok:false, why:'Ninguno es para HDD o RAM.'},
          {t:'NVMe es el nombre del conector de la fuente.', ok:false, why:'No tiene relación con la fuente.'}],
        explain:'M.2 es la forma de la tarjeta/ranura; NVMe es el protocolo. Verificá en el manual qué soporta cada ranura M.2.' },

      { id:'arq-3-02', type:'tf', q:'Marcá V o F:',
        statements:[
          {t:'La RAM DDR4 entra en una ranura DDR5.', ok:false, why:'La muesca está en otra posición: no son intercambiables.'},
          {t:'Un HDD tiene partes mecánicas y un SSD no.', ok:true, why:'El HDD usa platos y cabezales; el SSD usa chips flash.'},
          {t:'La certificación 80 PLUS indica la eficiencia de la fuente.', ok:true, why:'Mide qué porcentaje de la energía de entrada llega como salida útil.'},
          {t:'La RAM conserva sus datos al apagar la PC.', ok:false, why:'Es volátil.'}],
        explain:'La RAM es volátil y específica por generación; la certificación 80 PLUS no indica potencia.' },

      { id:'arq-3-03', type:'classify', q:'Clasificá cada componente según su categoría:',
        cats:['Almacenamiento','Memoria de trabajo','Alimentación','Refrigeración'],
        items:[
          {t:'SSD NVMe', c:0, why:'Guarda datos de forma permanente.'},
          {t:'Módulo DDR5', c:1, why:'Es la RAM del sistema.'},
          {t:'Fuente de 650 W', c:2, why:'Entrega energía a los componentes.'},
          {t:'Pasta térmica', c:3, why:'Mejora el contacto térmico CPU-disipador.'},
          {t:'HDD de 2 TB', c:0, why:'Almacenamiento magnético.'},
          {t:'Ventilador de gabinete', c:3, why:'Mueve aire para evacuar calor.'}],
        explain:'Es importante distinguir memoria de trabajo (volátil) de almacenamiento (persistente).' },

      { id:'arq-3-04', type:'match', q:'Uní cada conector con su destino típico:',
        pairs:[
          {l:'24 pines ATX', r:'Alimentación principal de la placa madre'},
          {l:'EPS 4+4 pines', r:'Alimentación de la CPU'},
          {l:'PCIe 6+2 pines', r:'Alimentación de la placa de video'},
          {l:'SATA de datos', r:'Cable hacia un disco o SSD SATA'},
          {l:'RJ-45', r:'Red Ethernet'}],
        explain:'La fuente tiene conectores específicos; conectar uno en el lugar equivocado puede dañar componentes.' },

      { id:'arq-3-05', type:'fill', lang:'text', q:'Completá:',
        code:`Memoria RAM de notebook: formato [[0]]\nDisco con platos giratorios: [[1]]\nDisco de estado sólido: [[2]]`,
        blanks:[ {a:['SO-DIMM','sodimm','so dimm'], hint:'versión chica del DIMM', ci:true}, {a:['HDD'], hint:'hard disk drive', ci:true}, {a:['SSD'], hint:'solid state drive', ci:true} ],
        explain:'SO-DIMM es el formato compacto de RAM; HDD es magnético; SSD es de flash.' },

      { id:'arq-3-06', type:'steps',
        q:'Capacidad real de un disco con datos al azar (los fabricantes usan GB decimales; el sistema muestra GiB).',
        gen:(R)=>{
          const gb = R.pick([250, 500, 1000, 2000, 4000]);
          const bytes = gb * 1e9;
          const gib = Math.round(bytes / Math.pow(2,30) * 100) / 100;
          const dif = Math.round((gb - gib) * 100) / 100;
          return {
            q: `Comprás un disco de ${gb} GB (según el fabricante). El sistema operativo muestra la capacidad en GiB.`,
            steps: [
              { q:'¿Cuántos bytes tiene el disco?', a: bytes, tol: 0, unit:'B', hint:'1 GB = 10^9 B.', explain:`${gb} × 10^9 = ${bytes} B.` },
              { q:'¿Cuántos GiB muestra el sistema?', a: gib, tol: 0.02, unit:'GiB', hint:'Dividí por 2^30 = 1.073.741.824.', explain:`${bytes} / 1.073.741.824 = ${gib} GiB.` },
              { q:'¿Cuántos "GB" parecen faltar (GB nominales menos GiB)?', a: dif, tol: 0.03, unit:'', hint:'Restá.', explain:`${gb} − ${gib} = ${dif}. No falta nada: es una diferencia de unidades.` }
            ]
          };
        },
        hints:['GB es 10^9 y GiB es 2^30.'],
        explain:'La diferencia aparente se debe a que 1 GiB es mayor que 1 GB (aprox. 7,4 %). No es capacidad perdida.' },

      { id:'arq-3-07', type:'mc', multi:false,
        q:'Una fuente de 500 W con certificación 80 PLUS Gold, comparada con una de 500 W sin certificación:',
        options:[
          {t:'Entrega la misma potencia nominal, pero con mayor eficiencia.', ok:true, why:'80 PLUS mide eficiencia de conversión.'},
          {t:'Entrega 80 W más.', ok:false, why:'El "80" no es una potencia extra.'},
          {t:'Funciona sin conectarse a la red.', ok:false, why:'No existe tal cosa.'},
          {t:'Solo sirve para placas de video.', ok:false, why:'Alimenta todo el equipo.'}],
        explain:'La eficiencia significa menos calor y menos consumo desde la red para la misma carga.' },

      { id:'arq-3-08', type:'mc', multi:false,
        q:'¿Qué puerto transmite video y audio digital por un solo cable y es muy común en TV y monitores?',
        options:[
          {t:'HDMI', ok:true, why:'Lleva video y audio digitales.'},
          {t:'RJ-45', ok:false, why:'Es de red.'},
          {t:'VGA', ok:false, why:'Es analógico y sin audio.'},
          {t:'Jack 3,5 mm', ok:false, why:'Es solo audio analógico.'}],
        explain:'HDMI y DisplayPort son los estándares digitales actuales para video.' }
    ]
},
{
    id: 'arq-4', title: 'Cambio seguro de hardware', level: 2,
    lesson: `
<p>Antes de tocar cualquier componente hay que cuidar dos cosas: tu seguridad y la del equipo. La <b>descarga electrostática (ESD)</b> es la electricidad estática que acumulás en el cuerpo; puede dañar chips aunque no la sientas.</p>
<h3>Precauciones generales</h3>
<ul>
<li>Apagá la PC, desenchufá el cable de la fuente y mantené presionado el botón de encendido unos segundos para descargar los capacitores.</li>
<li>Usá pulsera antiestática o tocá una parte metálica sin pintar del gabinete antes de manipular piezas.</li>
<li>Sostené las placas por los bordes, sin tocar contactos ni chips. Guardá las piezas en bolsas antiestáticas.</li>
<li>Trabajá sobre una superficie limpia y no conductora, sin alfombra. En notebooks, sacá la batería si es extraíble.</li>
</ul>
<h3>Verificar compatibilidad antes de comprar</h3>
<table>
<tr><th>Componente</th><th>Qué chequear</th></tr>
<tr><td>CPU</td><td>Socket y chipset de la placa, versión de BIOS</td></tr>
<tr><td>RAM</td><td>Generación (DDR4/DDR5), formato (DIMM/SO-DIMM), frecuencia y capacidad máxima de la placa</td></tr>
<tr><td>SSD</td><td>SATA o M.2; si es M.2, que sea NVMe o SATA según la ranura; largo (2280)</td></tr>
<tr><td>Fuente</td><td>Potencia total, conectores (24 pines, EPS, PCIe), tamaño (ATX)</td></tr>
<tr><td>Disipador</td><td>Soporte del socket, altura compatible con el gabinete, TDP de la CPU</td></tr>
</table>
<h3>Procedimientos resumidos</h3>
<ul>
<li><b>RAM</b>: abrir las trabas de la ranura, alinear la muesca, presionar parejo hasta que las trabas hagan clic.</li>
<li><b>Pasta térmica</b>: limpiar la vieja con alcohol isopropílico, aplicar una cantidad del tamaño de una arveja en el centro de la CPU, montar el disipador y ajustar en cruz.</li>
<li><b>Fuente</b>: desconectar todos los cables, quitar tornillos traseros, colocar la nueva y reconectar 24 pines, EPS y PCIe.</li>
</ul>
<p>Tras cualquier cambio, antes de cerrar el gabinete, arrancá la PC y verificá que el componente se detecta.</p>`,
    exercises: [
      { id:'arq-4-01', type:'order', lang:'text', q:'Ordená los pasos para <b>cambiar un módulo de RAM</b> de una PC de escritorio:',
        lines:[
          'Apagar la PC y desenchufar el cable de alimentación',
          'Descargar la estática tocando una parte metálica del gabinete',
          'Abrir el gabinete y ubicar las ranuras DIMM',
          'Abrir las trabas laterales de la ranura y quitar el módulo viejo',
          'Alinear la muesca del módulo nuevo con la de la ranura',
          'Presionar parejo hasta que las trabas hagan clic',
          'Cerrar el gabinete, reconectar y verificar que el sistema detecte la RAM'],
        distractors:['Soplar los contactos con la boca','Limpiar los contactos con un trapo mojado'],
        explain:'Primero seguridad (apagar y descargar), luego extraer, alinear por la muesca e insertar. Al final se verifica en BIOS o en el sistema.' },

      { id:'arq-4-02', type:'order', lang:'text', q:'Ordená los pasos para <b>reemplazar la pasta térmica</b> de la CPU:',
        lines:[
          'Apagar y desenchufar la PC, y descargar la estática',
          'Desmontar el disipador de la CPU',
          'Limpiar la pasta vieja de la CPU y del disipador con alcohol isopropílico',
          'Aplicar una gota del tamaño de una arveja en el centro de la CPU',
          'Montar el disipador y ajustar los tornillos en cruz',
          'Conectar el cable del ventilador al header CPU_FAN',
          'Encender y controlar las temperaturas'],
        distractors:['Esparcir pasta sobre todo el socket','Encender la PC sin disipador para probar'],
        explain:'Sin disipador la CPU se sobrecalienta en segundos. Una cantidad excesiva de pasta no mejora la refrigeración y puede ensuciar el socket.' },

      { id:'arq-4-03', type:'order', lang:'text', q:'Ordená los pasos para <b>instalar un SSD M.2</b> en la placa madre:',
        lines:[
          'Apagar, desenchufar y descargar la estática',
          'Ubicar la ranura M.2 y retirar el disipador de la placa si lo tiene',
          'Insertar el SSD en ángulo en la ranura, alineando la muesca',
          'Apoyar el SSD y fijarlo con el tornillo en la posición 2280',
          'Colocar nuevamente el disipador',
          'Encender y verificar que el disco aparece en BIOS/UEFI'],
        distractors:['Forzar el SSD con un martillo'],
        explain:'El SSD se inserta inclinado unos 30 grados, se baja y se atornilla. Después hay que particionarlo y formatearlo desde el sistema.' },

      { id:'arq-4-04', type:'mc', multi:false,
        q:'¿Por qué hay que tocar una parte metálica del gabinete o usar pulsera antiestática?',
        options:[
          {t:'Para igualar el potencial eléctrico y evitar una descarga electrostática que dañe los chips.', ok:true, why:'La ESD puede destruir circuitos sin que lo sientas.'},
          {t:'Para apagar la fuente.', ok:false, why:'Eso se hace con el interruptor y desenchufando.'},
          {t:'Para calentar los componentes.', ok:false, why:'No tiene que ver con la temperatura.'},
          {t:'Para limpiar el polvo.', ok:false, why:'No limpia nada.'}],
        explain:'Una persona puede acumular miles de volts de estática, muy por encima de lo que daña a un chip.' },

      { id:'arq-4-05', type:'tf', q:'Marcá V o F antes de cambiar hardware:',
        statements:[
          {t:'Es seguro cambiar la RAM con la PC encendida si lo hacés rápido.', ok:false, why:'Hay que apagar y desenchufar; la placa sigue energizada con la fuente conectada.'},
          {t:'Antes de comprar una SSD M.2 conviene confirmar si la ranura admite NVMe o SATA.', ok:true, why:'Algunas ranuras M.2 solo admiten uno de los dos.'},
          {t:'Una fuente con más vatios es siempre mejor para cualquier PC.', ok:false, why:'Importan la potencia necesaria, la calidad y los conectores.'},
          {t:'La pasta térmica se aplica en cantidad mínima y centrada.', ok:true, why:'El disipador la esparce al presionar.'}],
        explain:'El respeto por el procedimiento evita daños; la compatibilidad se verifica antes de comprar.' },

      { id:'arq-4-06', type:'classify', q:'Clasificá cada dato según qué componente hay que verificar para su compatibilidad:',
        cats:['CPU','RAM','Fuente','Gabinete'],
        items:[
          {t:'Socket LGA1700', c:0, why:'Es el tipo de zócalo del procesador.'},
          {t:'DDR5 SO-DIMM vs DIMM', c:1, why:'Define generación y formato.'},
          {t:'Cable EPS de 8 pines disponible', c:2, why:'Conector de alimentación de la CPU.'},
          {t:'Altura máxima del disipador', c:3, why:'Debe entrar en el gabinete.'},
          {t:'Largo máximo de la placa de video', c:3, why:'Lo limita el espacio del gabinete.'},
          {t:'Vatios totales necesarios', c:2, why:'Se suma el consumo de todos los componentes.'}],
        explain:'Cada pieza tiene su criterio de compatibilidad: socket, generación de memoria, conectores y espacio físico.' },

      { id:'arq-4-07', type:'steps',
        q:'Dimensionar una fuente con datos al azar.',
        gen:(R)=>{
          const cpu = R.pick([65, 95, 125, 150]);
          const gpu = R.pick([0, 120, 200, 285, 320]);
          const otros = R.pick([50, 70, 90]);
          const total = cpu + gpu + otros;
          const rec = Math.ceil(total * 1.3 / 50) * 50;
          return {
            q: `Un equipo tiene CPU de ${cpu} W, placa de video de ${gpu} W (0 = integrada) y ${otros} W entre placa, RAM, discos y ventiladores.`,
            steps: [
              { q:'¿Cuántos vatios consume el conjunto a plena carga?', a: total, tol: 0, unit:'W', hint:'Sumá los tres consumos.', explain:`${cpu} + ${gpu} + ${otros} = ${total} W.` },
              { q:'Dejando 30 % de margen (× 1,3) y redondeando hacia arriba a múltiplos de 50 W, ¿qué fuente conviene?', a: rec, tol: 0, unit:'W', hint:`Multiplicá ${total} por 1,3 y subí al múltiplo de 50.`, explain:`${total} × 1,3 = ${(total*1.3).toFixed(1)} W → ${rec} W.` }
            ]
          };
        },
        hints:['El margen evita trabajar la fuente al límite.'],
        explain:'Se suma el consumo máximo, se agrega margen y se elige una fuente de calidad con los conectores necesarios.' }
    ]
},
{
    id: 'arq-5', title: 'Cómo comprobar que el hardware funciona', level: 2,
    lesson: `
<p>Cuando armás o reparás una PC, verificás el hardware en capas: primero lo que hace la propia máquina al encender, luego herramientas de diagnóstico.</p>
<h3>POST, BIOS/UEFI y beeps</h3>
<p>Al encender, el firmware ejecuta el <b>POST</b> (Power-On Self Test): comprueba CPU, memoria y dispositivos básicos. Si falla, informa con <b>códigos de beeps</b>, LED de diagnóstico o códigos en un display de la placa. Los patrones de beeps <b>dependen del fabricante del BIOS</b> (AMI, Award, Phoenix): consultá el manual de la placa. Si todo anda, se llega a la pantalla de BIOS/UEFI, donde se ve la CPU, la RAM y los discos detectados.</p>
<h3>Herramientas de diagnóstico</h3>
<table>
<tr><th>Qué se verifica</th><th>Herramienta / método</th></tr>
<tr><td>RAM</td><td><b>MemTest86</b> o el Diagnóstico de memoria de Windows: escriben y leen patrones; cualquier error indica módulo defectuoso</td></tr>
<tr><td>Disco</td><td><b>S.M.A.R.T.</b> (CrystalDiskInfo, smartctl): sectores reasignados o pendientes indican desgaste</td></tr>
<tr><td>Temperaturas</td><td>HWMonitor, HWiNFO o sensores del BIOS</td></tr>
<tr><td>Estabilidad CPU</td><td>Pruebas de estrés (Prime95, Cinebench)</td></tr>
<tr><td>Rendimiento</td><td>Benchmarks (CrystalDiskMark para discos, 3DMark para GPU)</td></tr>
</table>
<h3>Valores de referencia (orientativos)</h3>
<ul>
<li>CPU en reposo: aprox. 30 a 50 °C. En carga: hasta unos 80 a 90 °C según el modelo; si llega al límite, el procesador baja su frecuencia (<i>thermal throttling</i>).</li>
<li>Si la PC reinicia sola, se cuelga o da pantallazos azules, sospechá de RAM, fuente, temperatura o disco.</li>
</ul>
<p>Método de aislamiento: probar un componente por vez, con configuración mínima (CPU, una RAM, video), y agregar piezas de a una.</p>`,
    exercises: [
      { id:'arq-5-01', type:'mc', multi:false,
        q:'¿Qué es el POST?',
        options:[
          {t:'Una autoprueba que hace el firmware al encender para verificar el hardware básico.', ok:true, why:'Power-On Self Test.'},
          {t:'Un programa que se instala en Windows para medir rendimiento.', ok:false, why:'Eso sería un benchmark.'},
          {t:'Un formato de partición.', ok:false, why:'No es un formato.'},
          {t:'Un tipo de memoria caché.', ok:false, why:'No es caché.'}],
        explain:'Si el POST detecta una falla grave (por ejemplo, sin RAM), emite beeps o códigos y no sigue al arranque.' },

      { id:'arq-5-02', type:'tf', q:'Marcá V o F:',
        statements:[
          {t:'Los códigos de beeps son iguales para todos los fabricantes de BIOS.', ok:false, why:'Varían según el fabricante: hay que usar el manual de la placa.'},
          {t:'MemTest86 sirve para detectar errores en la RAM.', ok:true, why:'Escribe y lee patrones en la memoria.'},
          {t:'Un valor creciente de sectores reasignados en SMART es una señal de alerta del disco.', ok:true, why:'Indica que el disco está sustituyendo sectores dañados.'},
          {t:'Si la CPU llega a su temperatura límite puede reducir su frecuencia.', ok:true, why:'Se llama thermal throttling.'}],
        explain:'El diagnóstico combina señales del firmware y herramientas de software.' },

      { id:'arq-5-03', type:'match', q:'Uní cada herramienta con lo que verifica:',
        pairs:[
          {l:'MemTest86', r:'Errores en la RAM'},
          {l:'S.M.A.R.T.', r:'Estado de salud del disco'},
          {l:'HWMonitor', r:'Temperaturas y tensiones'},
          {l:'CrystalDiskMark', r:'Velocidad de lectura/escritura del disco'},
          {l:'Prime95', r:'Estabilidad de la CPU bajo carga'}],
        explain:'Cada herramienta mira una parte distinta del sistema.' },

      { id:'arq-5-04', type:'order', lang:'text', q:'Ordená el procedimiento para <b>diagnosticar una PC que no da video</b>:',
        lines:[
          'Verificar que la fuente está encendida y los cables conectados',
          'Escuchar beeps o mirar los LED de diagnóstico de la placa',
          'Dejar solo lo mínimo: CPU, una RAM y video',
          'Reasentar el módulo de RAM y probar con otra ranura',
          'Probar con otro módulo de RAM o con la GPU integrada',
          'Reemplazar el componente que se confirme defectuoso'],
        distractors:['Reinstalar Windows'],
        explain:'Sin video no hay sistema operativo, por lo que reinstalar no ayuda. Se aísla el componente fallado desde el hardware.' },

      { id:'arq-5-05', type:'fill', lang:'text', q:'Completá:',
        code:`El [[0]] es la autoprueba del firmware al encender.\n[[1]] es la tecnología de monitoreo de salud que traen los discos.\nCuando la CPU baja su frecuencia por calor se llama thermal [[2]].`,
        blanks:[ {a:['POST'], hint:'Power-On Self Test', ci:true}, {a:['SMART','S.M.A.R.T.','S.M.A.R.T'], hint:'cinco letras', ci:true}, {a:['throttling'], hint:'estrangulamiento', ci:true} ],
        explain:'POST, SMART y thermal throttling son conceptos centrales de verificación.' },

      { id:'arq-5-06', type:'classify', q:'Clasificá cada síntoma según el componente que más probablemente falla:',
        cats:['RAM','Disco','Refrigeración','Fuente'],
        items:[
          {t:'Pantallazos azules aleatorios que MemTest confirma con errores', c:0, why:'Los errores en MemTest apuntan a la RAM.'},
          {t:'Ruidos de clic y archivos que no abren', c:1, why:'Típico de HDD con falla mecánica.'},
          {t:'Apagados al jugar y CPU a 95 °C', c:2, why:'Sobrecalentamiento: disipador o pasta.'},
          {t:'La PC no enciende y no gira ningún ventilador', c:3, why:'Sin energía: fuente o conexión.'},
          {t:'SMART con sectores pendientes en aumento', c:1, why:'Indica daño en el medio de almacenamiento.'}],
        explain:'Los síntomas orientan, pero hay que confirmarlos con pruebas.' },

      { id:'arq-5-07', type:'steps',
        q:'Evaluar una RAM con datos al azar.',
        gen:(R)=>{
          const total = R.pick([8, 16, 32]);
          const usado = Math.round(total * R.pick([0.4, 0.5, 0.75, 0.9]) * 100) / 100;
          const pct = Math.round(usado / total * 10000) / 100;
          const libre = Math.round((total - usado) * 100) / 100;
          return {
            q: `Un equipo tiene ${total} GiB de RAM y el Administrador de tareas informa ${usado} GiB en uso.`,
            steps: [
              { q:'¿Qué porcentaje de la RAM está en uso?', a: pct, tol: 0.1, unit:'%', hint:'usado / total × 100.', explain:`${usado} / ${total} × 100 = ${pct} %.` },
              { q:'¿Cuántos GiB quedan libres?', a: libre, tol: 0.01, unit:'GiB', hint:'total − usado.', explain:`${total} − ${usado} = ${libre} GiB.` }
            ]
          };
        },
        hints:['Porcentaje = parte / total × 100.'],
        explain:'Un uso sostenido cercano al 100 % de la RAM obliga al sistema a usar el swap, y la PC se vuelve lenta.' }
    ]
},
{
    id: 'arq-6', title: 'Jerarquía de memoria y memoria virtual', level: 2,
    lesson: `
<h3>Jerarquía de memoria</h3>
<p>Cuanto más cerca de la CPU, más rápida, más cara y más chica es la memoria. Por eso se organiza en niveles:</p>
<table>
<tr><th>Nivel</th><th>Capacidad típica</th><th>Velocidad</th><th>Volátil</th></tr>
<tr><td>Registros</td><td>Bytes</td><td>Un ciclo</td><td>Sí</td></tr>
<tr><td>Caché L1/L2/L3</td><td>KiB a decenas de MiB</td><td>Muy alta</td><td>Sí</td></tr>
<tr><td>RAM</td><td>GiB</td><td>Alta</td><td>Sí</td></tr>
<tr><td>SSD / HDD</td><td>GB a TB</td><td>Baja (HDD la menor)</td><td>No</td></tr>
</table>
<p>La jerarquía funciona gracias al <b>principio de localidad</b>: los programas tienden a reutilizar datos recientes (localidad temporal) y a acceder a direcciones cercanas (localidad espacial).</p>
<h3>Memoria virtual y paginación</h3>
<p>La <b>memoria virtual</b> da a cada proceso un espacio de direcciones propio y contiguo. El SO divide la memoria en <b>páginas</b> (típicamente 4 KiB) y la RAM en <b>marcos</b> del mismo tamaño. La <b>MMU</b> traduce direcciones virtuales a físicas con una <b>tabla de páginas</b>. Si una página no está en RAM se produce un <b>fallo de página (page fault)</b> y el SO la trae del disco.</p>
<ul>
<li><b>Swap</b> (Linux) o <b>pagefile</b> (Windows): área del disco que extiende la RAM. Es mucho más lenta; si se usa en exceso hay <i>thrashing</i>.</li>
<li>Con direcciones de 32 bits, cada proceso ve hasta 4 GiB; con 64 bits el límite práctico es mucho mayor.</li>
</ul>
<h3>Stack y heap</h3>
<table>
<tr><th></th><th>Stack (pila)</th><th>Heap (montículo)</th></tr>
<tr><td>Contenido</td><td>Variables locales, parámetros, direcciones de retorno</td><td>Datos dinámicos (malloc, new)</td></tr>
<tr><td>Gestión</td><td>Automática, LIFO</td><td>Manual o con recolector de basura</td></tr>
<tr><td>Falla típica</td><td>Stack overflow (recursión infinita)</td><td>Pérdida de memoria (memory leak)</td></tr>
</table>`,
    exercises: [
      { id:'arq-6-01', type:'order', lang:'text', q:'Ordená la jerarquía de memoria de la <b>más rápida y chica</b> a la más lenta y grande:',
        lines:['Registros','Caché L1','Caché L3','Memoria RAM','SSD','HDD'],
        distractors:['Cinta de papel'],
        explain:'La velocidad baja y la capacidad sube al alejarnos de la CPU.' },

      { id:'arq-6-02', type:'mc', multi:false,
        q:'Un page fault ocurre cuando:',
        options:[
          {t:'El proceso accede a una página que no está cargada en la RAM.', ok:true, why:'El SO debe traerla desde el disco (swap o archivo).'},
          {t:'La RAM está físicamente rota.', ok:false, why:'Es un evento normal de la memoria virtual, no una falla de hardware.'},
          {t:'Se apaga la PC.', ok:false, why:'No tiene relación con el apagado.'},
          {t:'El disco se queda sin espacio.', ok:false, why:'Es otra situación distinta.'}],
        explain:'El fallo de página es parte del funcionamiento normal; si hay demasiados, el sistema se vuelve lento.' },

      { id:'arq-6-03', type:'tf', q:'Marcá V o F:',
        statements:[
          {t:'La memoria virtual permite que cada proceso tenga su espacio de direcciones propio.', ok:true, why:'Aísla los procesos entre sí.'},
          {t:'Swap y pagefile cumplen la misma función en Linux y Windows.', ok:true, why:'Extienden la RAM usando disco.'},
          {t:'El stack almacena los objetos creados con malloc.', ok:false, why:'Eso va al heap; el stack guarda locales y direcciones de retorno.'},
          {t:'Usar mucho swap hace al sistema más rápido.', ok:false, why:'El disco es mucho más lento que la RAM.'}],
        explain:'El swap es un recurso de emergencia, no un reemplazo de la RAM.' },

      { id:'arq-6-04', type:'classify', q:'Clasificá cada elemento en stack o heap:',
        cats:['Stack','Heap'],
        items:[
          {t:'Variable local entera de una función', c:0, why:'Se crea y destruye con la llamada.'},
          {t:'Arreglo creado con malloc()', c:1, why:'Reserva dinámica.'},
          {t:'Dirección de retorno de una función', c:0, why:'Se apila en cada llamada.'},
          {t:'Objeto creado con new', c:1, why:'Se aloja en el heap.'},
          {t:'Parámetros pasados por valor', c:0, why:'Se copian en el stack.'}],
        explain:'Stack: automático y LIFO. Heap: dinámico, administrado por el programador o el recolector.' },

      { id:'arq-6-05', type:'match', q:'Uní cada concepto con su definición:',
        pairs:[
          {l:'Página', r:'Bloque de tamaño fijo de memoria virtual (por ejemplo 4 KiB)'},
          {l:'Marco', r:'Bloque de RAM física del mismo tamaño que una página'},
          {l:'Tabla de páginas', r:'Relaciona direcciones virtuales con físicas'},
          {l:'MMU', r:'Hardware que traduce direcciones'},
          {l:'Thrashing', r:'Exceso de intercambio con el disco que frena el sistema'}],
        explain:'Paginación: páginas virtuales se asignan a marcos físicos mediante la tabla de páginas.' },

      { id:'arq-6-06', type:'fill', lang:'text', q:'Completá:',
        code:`Principio por el cual la caché funciona: [[0]]\nBloque de la memoria virtual: [[1]]\nZona del disco que extiende la RAM en Linux: [[2]]`,
        blanks:[ {a:['localidad'], hint:'temporal y espacial', ci:true}, {a:['página','pagina'], hint:'4 KiB', ci:true}, {a:['swap'], hint:'intercambio', ci:true} ],
        explain:'Localidad, páginas y swap.' },

      { id:'arq-6-07', type:'steps',
        q:'Paginación con datos al azar.',
        gen:(R)=>{
          const mib = R.pick([16, 32, 64, 128, 256]);
          const bytes = mib * 1048576;
          const paginas = bytes / 4096;
          const kibTabla = paginas * 8 / 1024;
          return {
            q: `Un proceso usa ${mib} MiB de memoria virtual y el sistema usa páginas de 4 KiB (4096 B).`,
            steps: [
              { q:'¿Cuántos bytes son?', a: bytes, tol: 0, unit:'B', hint:'1 MiB = 1.048.576 B.', explain:`${mib} × 1.048.576 = ${bytes}.` },
              { q:'¿Cuántas páginas ocupa?', a: paginas, tol: 0, unit:'', hint:'bytes / 4096.', explain:`${bytes} / 4096 = ${paginas}.` },
              { q:'Si cada entrada de la tabla de páginas ocupa 8 B, ¿cuántos KiB ocupa la tabla de este proceso?', a: kibTabla, tol: 0.01, unit:'KiB', hint:'páginas × 8 B / 1024.', explain:`${paginas} × 8 = ${paginas*8} B = ${kibTabla} KiB.` }
            ]
          };
        },
        hints:['Dividí el tamaño total por el tamaño de página.'],
        explain:'Cantidad de páginas = tamaño total / tamaño de página. La tabla de páginas consume memoria en proporción.' },

      { id:'arq-6-08', type:'mc', multi:false,
        q:'Una función recursiva sin caso base termina el programa con un error. ¿Cuál es?',
        options:[
          {t:'Stack overflow: la pila se llena de llamadas.', ok:true, why:'Cada llamada apila un marco y la pila es finita.'},
          {t:'Memory leak del heap.', ok:false, why:'La fuga es por memoria dinámica no liberada.'},
          {t:'Page fault resuelto.', ok:false, why:'Es un evento normal.'},
          {t:'Error de socket.', ok:false, why:'No tiene relación.'}],
        explain:'La recursión infinita agota el stack.' }
    ]
},
{
    id: 'arq-7', title: 'Divisiones del almacenamiento: sectores, particiones y sistemas de archivos', level: 2,
    lesson: `
<h3>Estructura física y lógica</h3>
<ul>
<li><b>Sector</b>: unidad mínima física de un disco. Tradicionalmente 512 bytes; los discos modernos usan 4096 bytes (formato avanzado 4Kn).</li>
<li><b>Bloque o cluster</b>: unidad de asignación del sistema de archivos (por ejemplo 4 KiB), formada por uno o más sectores. Un archivo de 1 byte ocupa un bloque entero.</li>
<li><b>Partición</b>: división lógica del disco que se trata como una unidad independiente.</li>
</ul>
<h3>Esquemas de partición</h3>
<table>
<tr><th></th><th>MBR</th><th>GPT</th></tr>
<tr><td>Tamaño máximo de disco</td><td>2 TiB (con sectores de 512 B)</td><td>Prácticamente ilimitado (zettabytes)</td></tr>
<tr><td>Particiones</td><td>4 primarias, o 3 primarias + 1 extendida con lógicas</td><td>128 por defecto en Windows</td></tr>
<tr><td>Arranque</td><td>BIOS (modo Legacy)</td><td>UEFI (también puede arrancar BIOS en algunos casos)</td></tr>
<tr><td>Robustez</td><td>Una sola copia de la tabla</td><td>Copia de respaldo y CRC</td></tr>
</table>
<p>En MBR, una <b>partición extendida</b> es un contenedor que se subdivide en <b>particiones lógicas</b>; sirve para superar el límite de 4.</p>
<h3>Sistemas de archivos</h3>
<table>
<tr><th>Sistema</th><th>Uso</th><th>Notas</th></tr>
<tr><td><b>FAT32</b></td><td>Pendrives, tarjetas</td><td>Compatible con todo; archivos de hasta 4 GiB menos 1 byte</td></tr>
<tr><td><b>exFAT</b></td><td>Pendrives grandes</td><td>Sin el límite de 4 GiB</td></tr>
<tr><td><b>NTFS</b></td><td>Windows</td><td>Permisos, journaling, compresión, cifrado</td></tr>
<tr><td><b>ext4</b></td><td>Linux</td><td>Journaling, archivos enormes</td></tr>
<tr><td><b>APFS</b></td><td>macOS e iOS</td><td>Optimizado para SSD, instantáneas</td></tr>
</table>
<p><b>Formatear</b> es crear un sistema de archivos en una partición. El formateo rápido solo reescribe las estructuras de control: los datos pueden ser recuperables. Para borrar de verdad hay que sobrescribir o usar borrado seguro.</p>`,
    exercises: [
      { id:'arq-7-01', type:'mc', multi:false,
        q:'¿Cuántas particiones primarias admite como máximo un disco MBR?',
        options:[
          {t:'4', ok:true, why:'La tabla MBR tiene 4 entradas.'},
          {t:'2', ok:false, why:'Son 4 entradas.'},
          {t:'128', ok:false, why:'Eso corresponde a GPT por defecto en Windows.'},
          {t:'Ilimitadas', ok:false, why:'Están limitadas por la tabla.'}],
        explain:'En MBR, para tener más de 4 se usa una extendida con lógicas.' },

      { id:'arq-7-02', type:'tf', q:'Marcá V o F:',
        statements:[
          {t:'GPT soporta discos de más de 2 TiB.', ok:true, why:'Usa direcciones de 64 bits.'},
          {t:'FAT32 permite archivos individuales de 10 GiB.', ok:false, why:'El máximo es 4 GiB menos 1 byte.'},
          {t:'Formatear rápido destruye por completo los datos.', ok:false, why:'Solo reinicia las estructuras; los datos pueden recuperarse.'},
          {t:'Una partición extendida contiene particiones lógicas.', ok:true, why:'Es un contenedor.'}],
        explain:'Los límites de FAT32 y de MBR explican por qué hoy se usan exFAT/NTFS y GPT.' },

      { id:'arq-7-03', type:'classify', q:'Clasificá cada sistema de archivos según su uso principal:',
        cats:['Windows','Linux','macOS','Medios extraíbles'],
        items:[
          {t:'NTFS', c:0, why:'Sistema nativo de Windows.'},
          {t:'ext4', c:1, why:'Sistema habitual de Linux.'},
          {t:'APFS', c:2, why:'Sistema de Apple.'},
          {t:'FAT32', c:3, why:'Máxima compatibilidad en pendrives.'},
          {t:'exFAT', c:3, why:'Pendrives y tarjetas grandes.'}],
        explain:'Cada SO prefiere su propio sistema de archivos, y FAT32/exFAT sirven de intercambio.' },

      { id:'arq-7-04', type:'match', q:'Uní cada término con su descripción:',
        pairs:[
          {l:'Sector', r:'Unidad física mínima del disco'},
          {l:'Cluster / bloque', r:'Unidad de asignación del sistema de archivos'},
          {l:'MBR', r:'Esquema con límite de 4 particiones primarias y 2 TiB'},
          {l:'GPT', r:'Esquema moderno asociado a UEFI'},
          {l:'Partición lógica', r:'Vive dentro de una extendida'}],
        explain:'Hay una jerarquía: sectores forman bloques y bloques forman archivos dentro de particiones.' },

      { id:'arq-7-05', type:'order', lang:'text', q:'Ordená los pasos para <b>preparar un disco nuevo</b> para usarlo:',
        lines:[
          'Conectar el disco y verificar que el sistema lo detecta',
          'Inicializar el disco eligiendo GPT o MBR',
          'Crear la partición con el tamaño deseado',
          'Formatear la partición con un sistema de archivos',
          'Asignarle una letra o punto de montaje'],
        distractors:['Desmagnetizar el disco'],
        explain:'Sin tabla de particiones no se puede crear partición, y sin formato no se pueden guardar archivos.' },

      { id:'arq-7-06', type:'fill', lang:'text', q:'Completá estos comandos de Linux:',
        code:`[[0]]     # lista discos y particiones\nsudo mkfs.[[1]] /dev/sdb1   # formatea la partición en ext4\nsudo [[2]] /dev/sdb1 /mnt   # monta la partición`,
        blanks:[ {a:['lsblk'], hint:'list block devices'}, {a:['ext4'], hint:'sistema de Linux'}, {a:['mount'], hint:'montar'} ],
        explain:'lsblk lista, mkfs crea el sistema de archivos y mount lo conecta al árbol de directorios.' },

      { id:'arq-7-07', type:'steps',
        q:'Capacidad por sectores, con datos al azar.',
        gen:(R)=>{
          const sect = R.pick([512, 4096]);
          const n = R.pick([1000000, 2000000, 5000000, 10000000]);
          const bytes = sect * n;
          const mb = bytes / 1e6;
          return {
            q: `Un disco tiene ${n} sectores de ${sect} bytes cada uno.`,
            steps: [
              { q:'¿Cuántos bytes de capacidad tiene?', a: bytes, tol: 0, unit:'B', hint:'sectores × tamaño.', explain:`${n} × ${sect} = ${bytes} B.` },
              { q:'¿Cuántos MB (decimales, 10^6 B) son?', a: mb, tol: 0.01, unit:'MB', hint:'Dividí por 1.000.000.', explain:`${bytes} / 10^6 = ${mb} MB.` }
            ]
          };
        },
        hints:['Capacidad = cantidad de sectores × bytes por sector.'],
        explain:'Es la fórmula base para obtener la capacidad de cualquier disco.' },

      { id:'arq-7-08', type:'steps',
        q:'Bloques por partición, con datos al azar.',
        gen:(R)=>{
          const gib = R.pick([1, 2, 4, 8, 16]);
          const bloqueKiB = R.pick([4, 8, 16, 32]);
          const bloques = gib * 1048576 / bloqueKiB;
          const tam = R.pick([1, 3, 5, 9, 33]);
          const ocupados = Math.ceil(tam / bloqueKiB);
          return {
            q: `Una partición de ${gib} GiB se formatea con bloques de ${bloqueKiB} KiB.`,
            steps: [
              { q:'¿Cuántos bloques tiene la partición?', a: bloques, tol: 0, unit:'', hint:'GiB a KiB: × 1.048.576. Luego dividí por el tamaño del bloque.', explain:`${gib} GiB = ${gib*1048576} KiB; / ${bloqueKiB} = ${bloques}.` },
              { q:`Un archivo de ${tam} KiB, ¿cuántos bloques ocupa?`, a: ocupados, tol: 0, unit:'', hint:'Se redondea hacia arriba.', explain:`ceil(${tam} / ${bloqueKiB}) = ${ocupados}.` }
            ]
          };
        },
        hints:['Un archivo siempre ocupa bloques enteros.'],
        explain:'La fragmentación interna aparece porque el último bloque queda parcialmente vacío.' }
    ]
},
{
    id: 'arq-8', title: 'Arquitectura del sistema operativo y arranque', level: 3,
    lesson: `
<h3>Capas del sistema</h3>
<table>
<tr><th>Capa</th><th>Rol</th></tr>
<tr><td><b>Aplicaciones</b> (userland)</td><td>Programas del usuario, corren en modo usuario</td></tr>
<tr><td><b>Bibliotecas</b> y API</td><td>Funciones que envuelven las llamadas al sistema</td></tr>
<tr><td><b>Llamadas al sistema</b> (syscalls)</td><td>Puerta controlada hacia el kernel (open, read, fork, write)</td></tr>
<tr><td><b>Kernel</b></td><td>Planificación, memoria, archivos, drivers, red; corre en modo kernel</td></tr>
<tr><td><b>Hardware</b></td><td>CPU, RAM, dispositivos</td></tr>
</table>
<h3>Modo usuario y modo kernel</h3>
<p>La CPU tiene al menos dos modos de privilegio. En <b>modo usuario</b> no se pueden ejecutar instrucciones privilegiadas ni acceder directo al hardware. Cuando un programa necesita un servicio, hace una <b>syscall</b>, que provoca un cambio a <b>modo kernel</b>. Así un programa defectuoso no tira abajo todo el sistema.</p>
<h3>Tipos de kernel</h3>
<ul>
<li><b>Monolítico</b> (Linux): casi todos los servicios (archivos, drivers, red) corren en espacio de kernel. Rápido, pero un driver con errores puede colgar el sistema.</li>
<li><b>Microkernel</b> (Minix, QNX): el núcleo es mínimo (planificación, IPC, memoria) y el resto corre como procesos de usuario. Más aislado y robusto, con más cambios de contexto.</li>
<li><b>Híbrido</b> (Windows NT, macOS): combina ambos enfoques.</li>
</ul>
<h3>Interrupciones, drivers y procesos</h3>
<ul>
<li>Una <b>interrupción</b> es una señal que hace que la CPU suspenda lo que hace y atienda un evento (teclado, disco, temporizador).</li>
<li>Un <b>driver</b> es el software que sabe comunicarse con un dispositivo específico.</li>
<li>Estados de un proceso: <b>nuevo, listo, ejecutando, bloqueado (en espera) y terminado</b>. Un proceso pasa de ejecutando a bloqueado al esperar E/S, y de bloqueado a listo cuando la E/S termina.</li>
</ul>
<h3>Secuencia de arranque</h3>
<p>Encendido → <b>POST</b> → firmware <b>BIOS/UEFI</b> busca el dispositivo de arranque → <b>bootloader</b> (GRUB, Windows Boot Manager) → carga el <b>kernel</b> → inicia drivers y servicios → pantalla de login. Con BIOS el cargador está en el MBR; con UEFI se lee el archivo desde la partición ESP (EFI System Partition, en FAT32).</p>`,
    exercises: [
      { id:'arq-8-01', type:'order', lang:'text', q:'Ordená la <b>secuencia de arranque</b> de una PC con UEFI:',
        lines:[
          'Se energiza la placa y el firmware ejecuta el POST',
          'El firmware UEFI busca el dispositivo de arranque',
          'Carga el bootloader desde la partición ESP',
          'El bootloader carga el kernel en memoria',
          'El kernel inicializa drivers y servicios',
          'Aparece la pantalla de inicio de sesión'],
        distractors:['El usuario abre el navegador'],
        explain:'Cada etapa prepara la siguiente: firmware, bootloader, kernel y recién después el userland.' },

      { id:'arq-8-02', type:'mc', multi:false,
        q:'¿Para qué sirve el modo kernel frente al modo usuario?',
        options:[
          {t:'Permite ejecutar instrucciones privilegiadas y acceder al hardware; los programas de usuario no pueden.', ok:true, why:'Es la base de la protección del sistema.'},
          {t:'Hace que los programas corran más rápido.', ok:false, why:'No es un modo de velocidad.'},
          {t:'Es el modo de ahorro de energía.', ok:false, why:'Es un modo de privilegio, no de energía.'},
          {t:'Sirve solo para el arranque.', ok:false, why:'El kernel corre siempre que atiende servicios.'}],
        explain:'Las syscalls son el mecanismo controlado para pasar de modo usuario a modo kernel.' },

      { id:'arq-8-03', type:'classify', q:'Clasificá cada característica según el tipo de kernel:',
        cats:['Monolítico','Microkernel'],
        items:[
          {t:'Los drivers corren dentro del kernel', c:0, why:'Todo en espacio de kernel.'},
          {t:'Los servicios corren como procesos de usuario', c:1, why:'Núcleo mínimo.'},
          {t:'Ejemplo: Linux', c:0, why:'Linux es monolítico (con módulos).'},
          {t:'Ejemplo: Minix', c:1, why:'Minix es un microkernel.'},
          {t:'Un driver defectuoso puede colgar todo el sistema', c:0, why:'Corre con privilegios de kernel.'},
          {t:'Más cambios de contexto por la comunicación entre procesos', c:1, why:'Cuesta rendimiento.'}],
        explain:'Es un compromiso entre rendimiento y aislamiento.' },

      { id:'arq-8-04', type:'tf', q:'Marcá V o F:',
        statements:[
          {t:'Una interrupción hace que la CPU atienda un evento de forma inmediata.', ok:true, why:'Se suspende la tarea y se ejecuta la rutina de servicio.'},
          {t:'Un proceso bloqueado por E/S pasa a ejecutando apenas termina la E/S.', ok:false, why:'Pasa primero a listo y espera que el planificador lo elija.'},
          {t:'Las llamadas al sistema son el puente entre el userland y el kernel.', ok:true, why:'Es la interfaz controlada.'},
          {t:'Con UEFI el bootloader se lee de la partición ESP.', ok:true, why:'ESP es una partición FAT32.'}],
        explain:'Los estados de proceso, interrupciones y syscalls son piezas centrales del SO.' },

      { id:'arq-8-05', type:'match', q:'Uní cada estado o evento de proceso con su descripción:',
        pairs:[
          {l:'Listo', r:'Puede ejecutarse pero espera la CPU'},
          {l:'Ejecutando', r:'Usa la CPU en este momento'},
          {l:'Bloqueado', r:'Espera un evento, por ejemplo E/S'},
          {l:'Terminado', r:'Finalizó su ejecución'},
          {l:'Cambio de contexto', r:'El SO guarda un proceso y carga otro'}],
        explain:'El planificador mueve procesos entre estos estados.' },

      { id:'arq-8-06', type:'fill', lang:'text', q:'Completá:',
        code:`Un programa solicita servicios al kernel mediante una [[0]].\nEl cargador que inicia el SO se llama [[1]].\nEl software que maneja un dispositivo específico es el [[2]].`,
        blanks:[ {a:['syscall','llamada al sistema','system call'], hint:'puerta al kernel', ci:true}, {a:['bootloader','gestor de arranque','cargador de arranque'], hint:'GRUB es uno', ci:true}, {a:['driver','controlador'], hint:'del dispositivo', ci:true} ],
        explain:'Syscall, bootloader y driver.' },

      { id:'arq-8-07', type:'mc', multi:false,
        q:'Instalás un SSD nuevo de 4 TB y el instalador de Windows solo te deja crear 2 TiB. ¿Cuál es la causa más probable?',
        options:[
          {t:'El disco está inicializado como MBR, que no direcciona más de 2 TiB.', ok:true, why:'Hay que convertirlo a GPT y arrancar en UEFI.'},
          {t:'La fuente no tiene potencia suficiente.', ok:false, why:'No afecta la capacidad visible.'},
          {t:'La RAM es insuficiente.', ok:false, why:'No limita la partición.'},
          {t:'El SSD es de 2 TiB reales.', ok:false, why:'4 TB son unos 3,64 TiB.'}],
        explain:'MBR limita a 2 TiB con sectores de 512 B. GPT es la solución, y exige arrancar en modo UEFI.' },

      { id:'arq-8-08', type:'steps',
        q:'Caso integrador. Una PC tarda mucho en abrir programas. El Administrador de tareas muestra RAM 15,2 de 16 GiB en uso, disco al 100 % de actividad y un pagefile de 6 GiB casi lleno.',
        steps:[
          {q:'¿Qué porcentaje de la RAM está en uso?', a:95, tol:0.1, unit:'%', hint:'15,2 / 16 × 100.', explain:'15,2 / 16 = 0,95 → 95 %.'},
          {q:'¿Cuál es el fenómeno que describe el disco al 100 % con la RAM llena?', choices:['Thermal throttling','Thrashing por exceso de paginación','Fallo del POST','Fragmentación de MBR'], a:1, explain:'El sistema intercambia páginas entre RAM y disco sin parar: thrashing.'},
          {q:'¿Qué solución de hardware es la más directa?', choices:['Ampliar la RAM','Cambiar la fuente','Cambiar el cable HDMI','Formatear en FAT32'], a:0, explain:'Más RAM evita el uso excesivo del pagefile. Ayuda también cerrar programas pesados.'}
        ],
        hints:['Pensá qué pasa cuando no hay RAM libre.'],
        explain:'Cuando la RAM se agota, el SO usa el disco como respaldo, mucho más lento, y todo el sistema se resiente.' }
    ]
}
  ],
  exam: {
    title: 'Simulacro de Arquitectura de Computadoras',
    minutes: 40,
    pick: 12,
    types: ['mc','tf','fill','order','classify','match','steps'],
    note: 'Mezcla de teoría de hardware, procedimientos de cambio y verificación, memoria, almacenamiento y arquitectura del SO.'
  }
});
