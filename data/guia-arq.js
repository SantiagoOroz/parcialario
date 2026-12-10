/* Guía de lectura completa: Arquitectura de Computadoras (hardware, mantenimiento, memoria, almacenamiento y SO) */
UTN.addGuide('arq', [
  {
    id: 'g-arq-1',
    title: 'Qué es una computadora, capas de software y unidades de información',
    html: `
<p>Una <b>computadora</b> es una máquina que recibe datos de entrada, los procesa siguiendo un programa y entrega resultados. El modelo clásico es la <b>arquitectura de Von Neumann</b>: la CPU, la memoria y los dispositivos de entrada/salida se comunican por <b>buses</b>, y tanto las instrucciones como los datos viven en la <b>misma memoria</b>. Esa idea se llama <b>programa almacenado</b>: el programa también es un dato más.</p>
<p>Su contraparte es la <b>arquitectura Harvard</b>, que separa la memoria de instrucciones de la memoria de datos. Regla para el parcial: si la pregunta habla de instrucciones y datos en la misma memoria, es Von Neumann; si están separados, es Harvard. Que el modelo no mencione la cantidad de núcleos es normal: describe la organización lógica, no cuántos procesadores hay.</p>
<h3>Capas de hardware y software</h3>
<table>
<thead><tr><th>Capa</th><th>Qué es</th><th>Ejemplos</th></tr></thead>
<tbody>
<tr><td><b>Hardware</b></td><td>Componentes físicos</td><td>CPU, RAM, SSD, placa madre</td></tr>
<tr><td><b>Firmware</b></td><td>Software grabado en un chip del propio hardware</td><td>BIOS/UEFI, firmware del SSD</td></tr>
<tr><td><b>Software de base</b></td><td>Administra el hardware y da servicios a los programas</td><td>Sistema operativo, drivers</td></tr>
<tr><td><b>Software de aplicación</b></td><td>Resuelve una tarea concreta del usuario</td><td>Navegador, planilla de cálculo</td></tr>
</tbody></table>
<div class="warn">Trampas típicas: la BIOS es firmware (no es el SO ni una aplicación). Un driver es software de base: sin él el hardware no funciona, pero no es hardware.</div>
<h3>Unidades de información</h3>
<ul>
<li>1 <b>byte</b> = 8 <b>bits</b>. Los archivos y las memorias se miden en bytes. Las velocidades de red se miden en <b>bits por segundo</b> (Kbps, Mbps, Gbps).</li>
<li>Prefijos <b>decimales</b> (los usan los fabricantes): 1 KB = 10<sup>3</sup> B, 1 MB = 10<sup>6</sup> B, 1 GB = 10<sup>9</sup> B, 1 TB = 10<sup>12</sup> B.</li>
<li>Prefijos <b>binarios</b> (los muestran muchos sistemas operativos): 1 KiB = 2<sup>10</sup> B, 1 MiB = 2<sup>20</sup> B, 1 GiB = 2<sup>30</sup> B = 1.073.741.824 B.</li>
</ul>
<p>Convención útil: la <b>B mayúscula</b> es byte y la <b>b minúscula</b> es bit. Un enlace de 100 Mbps transfiere 100 / 8 = <b>12,5 MB/s</b> como máximo, no 100 MB/s. Es la trampa más repetida de la materia.</p>
<h3>Ejemplo resuelto</h3>
<p>¿Cuánto tarda en bajar un archivo de 2000 MB por un enlace de 300 Mbps, aprovechando todo el ancho de banda? Primero pasá la velocidad a MB/s: 300 / 8 = 37,5 MB/s. Después, tiempo = tamaño / velocidad = 2000 / 37,5 = <b>53,33 s</b>. Siempre convertí a la misma unidad antes de dividir.</p>
<div class="tip">Método para cualquier problema de unidades: escribí la unidad de cada dato, convertí todo a la base (bytes o bits), hacé la cuenta y recién al final pasá al prefijo que pide el enunciado.</div>
`
  },
  {
    id: 'g-arq-2',
    title: 'Clusters: nodos, alto rendimiento, alta disponibilidad y balanceo',
    html: `
<p>Un <b>cluster</b> es un conjunto de computadoras, llamadas <b>nodos</b>, conectadas por una red rápida que trabajan coordinadas como si fueran un solo sistema. Cada nodo tiene su propia CPU y su propia memoria; lo que los une es la red y el software que coordina el trabajo.</p>
<p>Los clusters se arman con tres objetivos distintos. Confundirlos es el error más común del tema:</p>
<table>
<thead><tr><th>Objetivo</th><th>Qué hace el cluster</th><th>Ejemplo</th></tr></thead>
<tbody>
<tr><td><b>Alto rendimiento (HPC)</b></td><td>Reparte <i>un</i> cálculo enorme entre muchos nodos para terminarlo antes</td><td>Simulaciones climáticas, modelado de fluidos</td></tr>
<tr><td><b>Alta disponibilidad (failover)</b></td><td>Si un nodo falla, otro toma su lugar y el servicio sigue</td><td>Base de datos con un servidor de respaldo listo</td></tr>
<tr><td><b>Balanceo de carga</b></td><td>Un balanceador reparte las <i>peticiones</i> entre servidores equivalentes</td><td>Tienda online con varios servidores web</td></tr>
</tbody></table>
<h3>Ejemplo resuelto (tipo parcial)</h3>
<p>"Una tienda online tiene 5 servidores idénticos y un equipo que reparte las visitas entre ellos. ¿Qué tipo de cluster es?" La respuesta es <b>balanceo de carga</b>. Pistas: hay muchas <i>peticiones</i> independientes y los servidores son equivalentes. Si en cambio el enunciado dijera "un único cálculo se divide para terminar antes", sería HPC.</p>
<p>Una tercera pregunta frecuente: "si un servidor se cae y otro sigue atendiendo sin que el usuario lo note, ¿qué es?" Eso es <b>failover</b>, y como el balanceador además deja de mandarle tráfico al nodo caído, en la práctica muchas veces se combinan.</p>
<h3>Escalar y sus costos</h3>
<ul>
<li><b>Escalado horizontal</b>: sumar nodos (más computadoras). Es el que usa un cluster.</li>
<li><b>Escalado vertical</b>: mejorar una sola máquina (más RAM, mejor CPU). Tiene un techo físico y no tolera fallas por sí solo.</li>
</ul>
<p>Ventajas de un cluster: escala sumando equipos relativamente baratos y tolera fallas de un nodo. Desventajas: más complejidad de red, de sincronización de datos y de administración. Un nodo más no acelera siempre el trabajo; si los nodos deben esperarse entre sí, parte del tiempo se pierde en coordinación.</p>
<div class="warn">Errores típicos: decir que un cluster "es una computadora más potente" (es varias computadoras coordinadas); decir que HPC sirve para repartir visitas web (eso es balanceo); decir que el failover mejora el rendimiento (su objetivo es la disponibilidad).</div>
<div class="exam">Pregunta de V o F: "En un cluster de alta disponibilidad, si un nodo falla otro puede continuar el servicio" es <b>verdadero</b>: esa es la idea del failover.</div>
`
  },
  {
    id: 'g-arq-3',
    title: 'CPU: ciclo de instrucción, núcleos, caché y TDP',
    html: `
<p>La <b>CPU</b> (procesador) ejecuta instrucciones en un ciclo que se repite una y otra vez: <b>búsqueda (fetch)</b>, <b>decodificación (decode)</b> y <b>ejecución (execute)</b>.</p>
<ul>
<li><b>Fetch</b>: la CPU trae la siguiente instrucción desde la memoria.</li>
<li><b>Decode</b>: la <b>unidad de control</b> interpreta qué significa esa instrucción y qué datos necesita.</li>
<li><b>Execute</b>: se realiza la operación, muchas veces en la <b>ALU</b> (unidad aritmético-lógica), y el resultado se guarda en un <b>registro</b> o en memoria.</li>
</ul>
<p>Los registros son la memoria más rápida y más chica; están dentro del propio procesador.</p>
<h3>Características que aparecen en las fichas técnicas</h3>
<table>
<thead><tr><th>Concepto</th><th>Qué significa</th></tr></thead>
<tbody>
<tr><td><b>Núcleos (cores)</b></td><td>Unidades de procesamiento independientes dentro del mismo chip. Cada núcleo puede ejecutar su propio flujo de instrucciones</td></tr>
<tr><td><b>Hilos (threads)</b></td><td>Flujos de ejecución. Con SMT o Hyper-Threading, un núcleo físico atiende en general dos hilos</td></tr>
<tr><td><b>Frecuencia</b></td><td>Ciclos por segundo, en GHz. Es un factor del rendimiento, no el único</td></tr>
<tr><td><b>Caché L1 / L2 / L3</b></td><td>Memoria muy rápida dentro del procesador. L1 es la más cercana al núcleo: la más rápida y la más chica</td></tr>
<tr><td><b>TDP</b></td><td>Potencia térmica de referencia que el sistema de refrigeración debe poder disipar</td></tr>
</tbody></table>
<h3>Por qué más GHz no siempre es más rendimiento</h3>
<p>Dos CPU con la misma frecuencia pueden rendir muy distinto según la arquitectura, la cantidad de núcleos, el tamaño de la caché y cuántas instrucciones completan por ciclo. Por eso la afirmación "una CPU con más GHz siempre rinde más" es <b>falsa</b>. Lo mismo pasa con el TDP: indica calor de referencia, no memoria soportada ni potencia de la fuente para la CPU.</p>
<h3>Caché: por qué existe</h3>
<p>La caché guarda copias de los datos y las instrucciones más usados para no ir a la RAM cada vez. Está organizada por niveles: L1 (pequeña, la más rápida), L2 (más grande) y L3 (la mayor, compartida entre núcleos). Cuanto más cerca del núcleo, más rápida y de menor capacidad. Esto funciona gracias al principio de localidad, que vas a ver en la guía de memoria.</p>
<div class="exam">Una pregunta típica: "¿Cuál es la etapa del ciclo que interpreta la instrucción?" Respuesta: <b>decodificación</b>. Y "¿qué etapa trae la instrucción?": <b>búsqueda (fetch)</b>. Si el enunciado dice que la ALU opera, eso es <b>ejecución</b>.</div>
<div class="warn">Error típico al completar el resumen del ciclo: escribir "lectura" en lugar de "búsqueda" o "fetch". Usá los términos del tema, en español o en inglés, pero que sean esos.</div>
`
  },
  {
    id: 'g-arq-4',
    title: 'Placa madre: socket, chipset, ranuras, BIOS/UEFI y buses',
    html: `
<p>La <b>placa madre</b> (motherboard) es la pieza que conecta todos los componentes. Cada elemento que trae tiene un rol puntual, y saber cuál es cuál se pregunta mucho en el parcial.</p>
<table>
<thead><tr><th>Elemento</th><th>Función</th></tr></thead>
<tbody>
<tr><td><b>Socket</b></td><td>Zócalo donde se coloca la CPU. Debe coincidir con el procesador (por ejemplo LGA1700 de Intel o AM5 de AMD)</td></tr>
<tr><td><b>Chipset</b></td><td>Conjunto de controladores que define cuántos puertos, ranuras PCIe y funciones ofrece la placa</td></tr>
<tr><td><b>Ranuras DIMM</b></td><td>Alojan los módulos de RAM de escritorio</td></tr>
<tr><td><b>Ranura PCIe</b></td><td>Para placas de video y de expansión. Una x16 suele alojar la GPU</td></tr>
<tr><td><b>SATA y M.2</b></td><td>Conexiones para almacenamiento</td></tr>
<tr><td><b>BIOS/UEFI</b></td><td>Firmware en un chip de la placa que inicia el hardware y guarda la configuración</td></tr>
<tr><td><b>Pila CR2032</b></td><td>Mantiene el reloj y la configuración del BIOS cuando la PC está apagada</td></tr>
</tbody></table>
<h3>Compatibilidad: el socket manda</h3>
<p>Un procesador con socket AM5 no encaja en una placa con socket LGA1700: son contactos físicamente distintos, de fabricantes distintos. Ningún BIOS ni adaptador lo resuelve. Antes de comprar, verificá en la lista de la placa el socket, el chipset y la versión de BIOS necesaria. Si el socket coincide pero la placa es vieja, a veces hay que actualizar el BIOS para reconocer un procesador nuevo.</p>
<h3>Factor de forma</h3>
<p><b>ATX</b> es el tamaño grande y estándar; <b>Micro-ATX</b> y <b>Mini-ITX</b> son más chicas. El factor de forma define el tamaño de la placa y la ubicación de los agujeros de fijación, así que tiene que ser compatible con el gabinete.</p>
<h3>Buses</h3>
<p>Los <b>buses</b> son los caminos que comunican los componentes. Hay tres tipos: de <b>datos</b> (transportan la información), de <b>direcciones</b> (indican a qué posición de memoria o dispositivo se accede) y de <b>control</b> (señales de sincronización y órdenes).</p>
<p>El ancho del bus de direcciones determina cuánta memoria se puede direccionar: con <i>n</i> bits hay 2<sup>n</sup> combinaciones, y cada una identifica una posición. Ejemplo: un bus de 16 bits direcciona 2<sup>16</sup> = 65.536 posiciones; si cada posición es de 1 byte, eso es 65.536 / 1024 = <b>64 KiB</b>. Con 32 bits son 2<sup>32</sup> = 4 GiB.</p>
<div class="tip">Para el parcial: "con n bits" siempre es 2<sup>n</sup>. Dividí por 1024 para pasar de bytes a KiB, por 1024² para MiB y por 1024³ para GiB.</div>
`
  },
  {
    id: 'g-arq-5',
    title: 'Memoria RAM y almacenamiento: HDD, SSD SATA, NVMe y M.2',
    html: `
<h3>Memoria RAM</h3>
<p>La RAM es <b>volátil</b>: pierde su contenido al apagar la PC. Por eso el programa y los datos en uso se cargan ahí desde el disco. Las generaciones DDR3, DDR4 y DDR5 <b>no son intercambiables</b>: la muesca de cada módulo está en un lugar distinto, así que una DDR4 no entra en una ranura DDR5. Los módulos de notebook son <b>SO-DIMM</b>, más chicos que los DIMM de escritorio.</p>
<p>Con <b>doble canal</b> (dos módulos iguales en las ranuras correspondientes de la placa) se aprovecha un ancho de banda mayor. Pasarse de capacidad no siempre suma velocidad: primero importa que la RAM sea compatible con la placa en generación, formato y capacidad máxima.</p>
<h3>Tipos de almacenamiento</h3>
<table>
<thead><tr><th>Tipo</th><th>Característica</th><th>Interfaz típica</th></tr></thead>
<tbody>
<tr><td><b>HDD</b></td><td>Platos magnéticos que giran, con cabezales. Barato por GB, más lento y sensible a golpes</td><td>SATA</td></tr>
<tr><td><b>SSD SATA</b></td><td>Memoria flash, sin partes móviles. Unos 550 MB/s máximo en la práctica</td><td>SATA III (6 Gbit/s)</td></tr>
<tr><td><b>SSD NVMe</b></td><td>Memoria flash que se conecta por PCIe. Mucho más veloz que SATA</td><td>M.2 (PCIe) o PCIe</td></tr>
</tbody></table>
<h3>M.2 no es lo mismo que NVMe</h3>
<p><b>M.2</b> es el <i>formato físico</i> de la placa y del módulo (la forma y la ranura). <b>NVMe</b> es el <i>protocolo</i> de acceso, que viaja sobre PCIe. Un M.2 puede ser SATA o NVMe, y la ranura de la placa puede soportar uno, el otro o ambos. Por eso hay que verificar en el manual qué admite cada ranura antes de comprar.</p>
<div class="warn">Trampa frecuente: "M.2 es el protocolo más rápido" o "M.2 y NVMe son sinónimos". Ambas afirmaciones son falsas. Y un HDD nunca es NVMe.</div>
<div class="exam">Afirmación de V o F: "Un HDD tiene partes mecánicas y un SSD no" es <b>verdadera</b>. "La RAM conserva sus datos al apagar la PC" es <b>falsa</b>, porque es volátil.</div>
<h3>Capacidad: GB decimales contra GiB binarios</h3>
<p>Los fabricantes miden en GB decimales (10<sup>9</sup> bytes). El sistema operativo, en cambio, muestra en GiB (2<sup>30</sup> bytes). Como 1 GiB es mayor que 1 GB, el número que ves es menor. Ejemplo resuelto: un disco de <b>500 GB</b> tiene 500 × 10<sup>9</sup> = 500.000.000.000 B. Dividido 1.073.741.824 da unos <b>465,66 GiB</b>. La diferencia de unos 34 GiB no es capacidad perdida: son unidades distintas. En general, la brecha ronda el 7 %.</p>
<div class="tip">Para pasar de GB a GiB: dividí por 1,0737. Para pasar de GiB a GB: multiplicá por 1,0737.</div>
`
  },
  {
    id: 'g-arq-6',
    title: 'GPU, fuente de alimentación, refrigeración y puertos',
    html: `
<h3>GPU</h3>
<p>La <b>GPU</b> es el procesador gráfico. Puede ser <b>integrada</b>, dentro del mismo chip que la CPU y compartiendo la memoria del sistema, o <b>dedicada</b>, en una placa que se conecta a una ranura PCIe y que tiene su propia <b>VRAM</b> (memoria de video). Para trabajos de video, juegos o cálculo intensivo se usa la dedicada.</p>
<h3>Fuente de alimentación (PSU)</h3>
<p>La fuente convierte los 220 V de la red en tensiones continuas de bajo voltaje (+12 V, +5 V y +3,3 V) que usan los componentes. Sus conectores típicos:</p>
<table>
<thead><tr><th>Conector</th><th>Destino</th></tr></thead>
<tbody>
<tr><td><b>24 pines ATX</b></td><td>Alimentación principal de la placa madre</td></tr>
<tr><td><b>EPS 4+4 u 8 pines</b></td><td>Alimentación de la CPU</td></tr>
<tr><td><b>PCIe 6+2 pines</b></td><td>Alimentación de la placa de video</td></tr>
<tr><td><b>SATA</b></td><td>Alimentación de discos SATA (los cables de datos son otros)</td></tr>
</tbody></table>
<p>La certificación <b>80 PLUS</b> indica <b>eficiencia</b>, no potencia. Mide qué porcentaje de la energía que se toma de la red llega como energía útil a los componentes, y en general se evalúa a distintas cargas. Una fuente de 500 W <i>80 PLUS Gold</i> entrega los mismos 500 W nominales que una de 500 W sin certificación, pero desperdicia menos energía como calor. El "80" no son vatios extra.</p>
<h3>Dimensionar una fuente</h3>
<p>Se suma el consumo máximo estimado de cada componente y se agrega margen, en general cerca de un 30 %, para no trabajar la fuente al límite. Ejemplo: CPU de 125 W, GPU de 200 W y 70 W de resto. Suma: 125 + 200 + 70 = 395 W. Con margen: 395 × 1,3 = 513,5 W, que hay que cubrir con una fuente de <b>550 W</b> (múltiplo de 50 superior). Además, la fuente tiene que traer los conectores necesarios.</p>
<h3>Refrigeración</h3>
<ul>
<li><b>Disipador con ventilador</b> (refrigeración por aire) sobre la CPU. Su soporte debe coincidir con el socket y su altura tiene que entrar en el gabinete.</li>
<li><b>Refrigeración líquida</b>: un circuito de líquido lleva el calor hasta un radiador.</li>
<li><b>Pasta térmica</b>: rellena las microirregularidades entre la CPU y el disipador para mejorar la transferencia de calor. Sin ella, el aire atrapado aísla y la CPU se calienta más.</li>
</ul>
<h3>Puertos</h3>
<table>
<thead><tr><th>Puerto</th><th>Uso</th></tr></thead>
<tbody>
<tr><td><b>USB-A / USB-C</b></td><td>Periféricos, carga y transferencia de datos</td></tr>
<tr><td><b>HDMI / DisplayPort</b></td><td>Video y audio digitales</td></tr>
<tr><td><b>RJ-45</b></td><td>Red Ethernet</td></tr>
<tr><td><b>Jack 3,5 mm</b></td><td>Audio analógico</td></tr>
</tbody></table>
<div class="warn">VGA es analógico y no lleva audio, a diferencia de HDMI. Si la pregunta pide "video y audio digital por un solo cable", la respuesta es HDMI o DisplayPort.</div>
`
  },
  {
    id: 'g-arq-7',
    title: 'Cambio seguro de hardware: ESD, compatibilidad y procedimientos',
    html: `
<p>Antes de tocar cualquier componente, hay que cuidar dos cosas: tu seguridad y la del equipo. La <b>descarga electrostática (ESD)</b> es la electricidad estática que acumula el cuerpo. Puede dañar chips aunque no la sientas, porque el daño puede ser invisible y aparecer después.</p>
<h3>Precauciones generales</h3>
<ul>
<li>Apagá la PC, <b>desenchufá</b> el cable de la fuente y mantené presionado el botón de encendido unos segundos para descargar los capacitores.</li>
<li>Descargá la estática tocando una parte metálica sin pintar del gabinete, o usá una <b>pulsera antiestática</b> conectada a tierra.</li>
<li>Sostené las placas por los bordes, sin tocar contactos ni chips. Guardá las piezas en bolsas antiestáticas.</li>
<li>Trabajá sobre una superficie limpia y no conductora, sin alfombra. En notebooks, sacá la batería si es extraíble.</li>
</ul>
<div class="warn">Encender la PC para cambiar una RAM "rápido" es un error: con la fuente conectada, la placa sigue energizada. Siempre apagar y desenchufar.</div>
<h3>Verificar compatibilidad antes de comprar</h3>
<table>
<thead><tr><th>Componente</th><th>Qué chequear</th></tr></thead>
<tbody>
<tr><td>CPU</td><td>Socket y chipset de la placa; versión de BIOS</td></tr>
<tr><td>RAM</td><td>Generación (DDR4 o DDR5), formato (DIMM o SO-DIMM), frecuencia y capacidad máxima de la placa</td></tr>
<tr><td>SSD</td><td>SATA o M.2; si es M.2, si la ranura admite NVMe o SATA; largo del módulo (por ejemplo 2280)</td></tr>
<tr><td>Fuente</td><td>Potencia total necesaria, conectores (24 pines, EPS, PCIe) y tamaño (ATX)</td></tr>
<tr><td>Disipador</td><td>Soporte del socket, altura compatible con el gabinete, TDP de la CPU</td></tr>
</tbody></table>
<h3>Procedimientos resumidos</h3>
<ul>
<li><b>RAM</b>: abrir las trabas de la ranura, alinear la muesca del módulo con la de la ranura y presionar parejo hasta que las trabas hagan clic.</li>
<li><b>Pasta térmica</b>: limpiar la vieja con alcohol isopropílico; aplicar una cantidad del tamaño de una arveja en el centro de la CPU; montar el disipador y ajustar los tornillos en cruz para que la presión sea pareja. No hace falta esparcirla a mano: el disipador la reparte.</li>
<li><b>SSD M.2</b>: retirar el disipador de la placa si lo tiene, insertar el módulo en ángulo (unos 30 grados) alineando la muesca, bajarlo y fijarlo con el tornillo en la posición correcta.</li>
<li><b>Fuente</b>: desconectar todos los cables, quitar los tornillos traseros, colocar la nueva y reconectar 24 pines, EPS y PCIe.</li>
</ul>
<h3>Orden de los pasos</h3>
<p>Primero seguridad (apagar, desenchufar, descargar la estática), después extraer, luego instalar y por último verificar. Tras cualquier cambio, antes de cerrar el gabinete, arrancá la PC y comprobá que el componente se detecta en BIOS/UEFI o en el sistema. Los pasos "soplar contactos con la boca", "forzar con un martillo" o "encender sin disipador para probar" son distractores: nunca se hacen.</p>
<div class="exam">Pregunta típica de ordenamiento: si te piden el cambio de RAM, el orden lógico es apagar y desenchufar, descargar la estática, abrir el gabinete, extraer el módulo viejo, alinear el nuevo por la muesca, presionar hasta que haga clic, cerrar y verificar.</div>
`
  },
  {
    id: 'g-arq-8',
    title: 'Diagnóstico de hardware: POST, herramientas y síntomas',
    html: `
<p>Cuando armás o reparás una PC, verificás el hardware en capas. Primero, lo que hace la propia máquina al encender; después, herramientas de diagnóstico; por último, el aislamiento del componente que falla.</p>
<h3>POST, beeps y BIOS/UEFI</h3>
<p>Al encender, el firmware ejecuta el <b>POST</b> (Power-On Self Test): una autoprueba que comprueba CPU, memoria y dispositivos básicos. Si detecta una falla grave, informa con <b>códigos de beeps</b>, LEDs de diagnóstico o códigos en un display de la placa. Si el POST no pasa, el arranque no sigue.</p>
<p>Los patrones de beeps <b>dependen del fabricante del BIOS</b> (AMI, Award, Phoenix, entre otros). No hay una tabla universal: se consulta el manual de la placa. Si el POST termina bien, se llega a la pantalla de BIOS/UEFI, donde se ven la CPU, la RAM y los discos detectados. Si un disco o una RAM no aparecen ahí, el problema es de hardware o de conexión, no del sistema operativo.</p>
<h3>Herramientas y qué verifican</h3>
<table>
<thead><tr><th>Qué se verifica</th><th>Herramienta o método</th></tr></thead>
<tbody>
<tr><td>RAM</td><td><b>MemTest86</b> o el Diagnóstico de memoria de Windows: escriben y leen patrones; cualquier error indica un módulo defectuoso</td></tr>
<tr><td>Disco</td><td><b>S.M.A.R.T.</b> (CrystalDiskInfo, smartctl): sectores reasignados o pendientes en aumento indican desgaste o daño</td></tr>
<tr><td>Temperaturas</td><td>HWMonitor, HWiNFO o los sensores del BIOS</td></tr>
<tr><td>Estabilidad de la CPU</td><td>Pruebas de estrés como Prime95 o Cinebench</td></tr>
<tr><td>Rendimiento</td><td>Benchmarks: CrystalDiskMark para discos, 3DMark para la GPU</td></tr>
</tbody></table>
<h3>Temperatura y thermal throttling</h3>
<p>Como referencia orientativa, una CPU en reposo ronda los 30 a 50 °C y en carga puede subir hasta unos 80 a 90 °C según el modelo. Cuando llega a su límite térmico, el procesador baja su frecuencia para no dañarse: eso se llama <b>thermal throttling</b>. Un equipo que se apaga o pierde velocidad solo cuando juega suele tener un problema de disipación.</p>
<h3>Síntomas frente a componentes</h3>
<ul>
<li>Pantallazos azules aleatorios que MemTest confirma con errores: <b>RAM</b>.</li>
<li>Ruidos de clic, archivos que no abren, SMART con sectores pendientes: <b>disco</b>.</li>
<li>Apagados bajo carga con CPU a 95 °C: <b>refrigeración</b> (disipador o pasta).</li>
<li>La PC no enciende y no gira ningún ventilador: <b>fuente</b> o conexión eléctrica.</li>
</ul>
<h3>Método de aislamiento</h3>
<p>Dejá el equipo en configuración mínima (CPU, una RAM y video) y agregá o cambiá piezas de a una. Si no da video, no tiene sentido reinstalar Windows: sin imagen no hay sistema operativo que revisar. Primero se verifica la fuente y los cables, después los beeps o LEDs, luego la RAM (reasentándola o probando otra ranura) y, al final, se reemplaza lo que se confirme defectuoso.</p>
<div class="tip">Los síntomas orientan, pero hay que confirmarlos con una prueba. Un síntoma no es un diagnóstico.</div>
<h3>Ejemplo de evaluación de RAM</h3>
<p>Un equipo tiene 16 GiB de RAM y el Administrador de tareas informa 12 GiB en uso. Porcentaje en uso: 12 / 16 × 100 = <b>75 %</b>. Libres: 16 − 12 = <b>4 GiB</b>. Un uso sostenido cerca del 100 % obliga al sistema a usar el swap, y el equipo se vuelve lento.</p>
`
  },
  {
    id: 'g-arq-9',
    title: 'Jerarquía de memoria, localidad y memoria virtual',
    html: `
<h3>Jerarquía de memoria</h3>
<p>Cuanto más cerca de la CPU está una memoria, más rápida, más cara y más chica es. Por eso se organiza en niveles:</p>
<table>
<thead><tr><th>Nivel</th><th>Capacidad típica</th><th>Velocidad</th><th>Volátil</th></tr></thead>
<tbody>
<tr><td>Registros</td><td>Bytes</td><td>Un ciclo de CPU</td><td>Sí</td></tr>
<tr><td>Caché L1 / L2 / L3</td><td>De KiB a decenas de MiB</td><td>Muy alta</td><td>Sí</td></tr>
<tr><td>RAM</td><td>GiB</td><td>Alta</td><td>Sí</td></tr>
<tr><td>SSD / HDD</td><td>GB a TB</td><td>Baja (el HDD es el más lento)</td><td>No</td></tr>
</tbody></table>
<p>La jerarquía funciona gracias al <b>principio de localidad</b>: los programas tienden a reutilizar datos recientes (<b>localidad temporal</b>) y a acceder a direcciones cercanas entre sí (<b>localidad espacial</b>). Un bucle que recorre un arreglo es el ejemplo típico de ambas.</p>
<h3>Memoria virtual</h3>
<p>La <b>memoria virtual</b> da a cada proceso un espacio de direcciones propio y continuo, aislado de los demás. El sistema operativo divide esa memoria en <b>páginas</b> (típicamente de 4 KiB) y la RAM física en <b>marcos</b> del mismo tamaño. La <b>MMU</b> (hardware de la CPU) traduce cada dirección virtual a una dirección física usando una <b>tabla de páginas</b>.</p>
<p>Si el proceso pide una página que no está en la RAM, se produce un <b>fallo de página (page fault)</b>: el sistema la trae desde el disco y continúa. Es un evento normal. Lo que sí frena al equipo es el exceso de fallos, porque el disco es mucho más lento que la RAM.</p>
<ul>
<li><b>Swap</b> (Linux) o <b>pagefile</b> (Windows): área del disco que extiende la RAM. Es un recurso de emergencia, no un reemplazo.</li>
<li><b>Thrashing</b>: el sistema pasa más tiempo intercambiando páginas con el disco que ejecutando programas. Se nota en el disco al 100 % con la RAM llena.</li>
</ul>
<h3>Cálculo de páginas (ejemplo resuelto)</h3>
<p>Un proceso usa 64 MiB de memoria virtual y las páginas son de 4 KiB (4096 B). Bytes: 64 × 1.048.576 = 67.108.864 B. Páginas: 67.108.864 / 4096 = <b>16.384 páginas</b>. Si cada entrada de la tabla ocupa 8 B, la tabla ocupa 16.384 × 8 = 131.072 B = <b>128 KiB</b>. La regla es: cantidad de páginas = tamaño total / tamaño de página.</p>
<h3>Stack y heap</h3>
<table>
<thead><tr><th></th><th>Stack (pila)</th><th>Heap (montículo)</th></tr></thead>
<tbody>
<tr><td>Qué guarda</td><td>Variables locales, parámetros y direcciones de retorno</td><td>Datos dinámicos, por ejemplo los creados con malloc o new</td></tr>
<tr><td>Gestión</td><td>Automática, en orden LIFO (lo último que entra es lo primero que sale)</td><td>Manual, o con recolector de basura según el lenguaje</td></tr>
<tr><td>Falla típica</td><td>Stack overflow (recursión sin caso base)</td><td>Memory leak (memoria reservada que nunca se libera)</td></tr>
</tbody></table>
<div class="warn">Trampa: "el stack almacena los objetos creados con malloc" es falso. Los objetos dinámicos van al heap. El stack guarda los locales y las direcciones de retorno, y cada llamada a función agrega un marco.</div>
`
  },
  {
    id: 'g-arq-10',
    title: 'Particiones, sectores y sistemas de archivos',
    html: `
<h3>Estructura física y lógica</h3>
<ul>
<li><b>Sector</b>: la unidad mínima física de un disco. Tradicionalmente tenía 512 bytes; muchos discos modernos usan sectores de 4096 bytes (formato avanzado de 4 KiB).</li>
<li><b>Bloque o cluster</b>: la unidad de asignación del sistema de archivos (por ejemplo 4 KiB), formada por uno o más sectores. Un archivo de 1 byte ocupa un bloque entero.</li>
<li><b>Partición</b>: una división lógica del disco que se trata como una unidad independiente, con su propio sistema de archivos.</li>
</ul>
<p>La capacidad de un disco se calcula como <b>cantidad de sectores × bytes por sector</b>. Ejemplo: 1.000.000 de sectores de 512 B dan 512.000.000 B, o sea 512 MB decimales.</p>
<h3>MBR contra GPT</h3>
<table>
<thead><tr><th></th><th>MBR</th><th>GPT</th></tr></thead>
<tbody>
<tr><td>Tamaño máximo de disco</td><td>2 TiB (con sectores de 512 B)</td><td>Prácticamente ilimitado</td></tr>
<tr><td>Particiones</td><td>4 primarias, o 3 primarias más 1 extendida que contiene lógicas</td><td>128 por defecto en Windows</td></tr>
<tr><td>Arranque típico</td><td>BIOS (modo Legacy)</td><td>UEFI</td></tr>
<tr><td>Robustez</td><td>Una sola copia de la tabla</td><td>Copia de respaldo y verificación CRC</td></tr>
</tbody></table>
<p>En MBR, una <b>partición extendida</b> es un contenedor que se subdivide en <b>particiones lógicas</b>. Sirve para superar el límite de 4 particiones primarias.</p>
<div class="exam">"¿Cuántas particiones primarias admite un MBR?" Respuesta: <b>4</b>. "Un disco de 4 TB no se puede usar completo con MBR": es verdadero, el límite es 2 TiB. El disco de 4 TB equivale a unos 3,64 TiB.</div>
<h3>Sistemas de archivos</h3>
<table>
<thead><tr><th>Sistema</th><th>Uso habitual</th><th>Notas</th></tr></thead>
<tbody>
<tr><td><b>FAT32</b></td><td>Pendrives y tarjetas</td><td>Compatible con casi todo; archivos de hasta 4 GiB menos 1 byte</td></tr>
<tr><td><b>exFAT</b></td><td>Pendrives y discos externos grandes</td><td>Sin el límite de 4 GiB por archivo</td></tr>
<tr><td><b>NTFS</b></td><td>Windows</td><td>Permisos, journaling, compresión y cifrado</td></tr>
<tr><td><b>ext4</b></td><td>Linux</td><td>Journaling, archivos enormes</td></tr>
<tr><td><b>APFS</b></td><td>macOS e iOS</td><td>Optimizado para SSD, instantáneas</td></tr>
</tbody></table>
<p>El <b>journaling</b> registra las operaciones pendientes antes de hacerlas, para recuperar la consistencia tras un corte de luz. Los límites de FAT32 y de MBR explican por qué hoy se usan exFAT, NTFS y GPT.</p>
<h3>Formatear y borrar</h3>
<p><b>Formatear</b> es crear un sistema de archivos en una partición. El formateo rápido solo reescribe las estructuras de control: los datos siguen ahí y pueden recuperarse. Para borrar de verdad hay que sobrescribir o usar un borrado seguro.</p>
<h3>Comandos de Linux para verificar y preparar</h3>
<ul>
<li><code>lsblk</code>: lista discos y particiones (list block devices).</li>
<li><code>mkfs.ext4 /dev/sdb1</code>: crea un sistema de archivos ext4 en la partición.</li>
<li><code>mount /dev/sdb1 /mnt</code>: conecta la partición al árbol de directorios.</li>
</ul>
<h3>Bloques por partición (ejemplo resuelto)</h3>
<p>Una partición de 2 GiB con bloques de 8 KiB: 2 GiB = 2 × 1.048.576 = 2.097.152 KiB. Bloques: 2.097.152 / 8 = <b>262.144 bloques</b>. Un archivo de 9 KiB ocupa 9 / 8 = 1,125, redondeado hacia arriba, <b>2 bloques</b>. El último bloque queda parcialmente vacío: eso es fragmentación interna.</p>
`
  },
  {
    id: 'g-arq-11',
    title: 'Sistema operativo: capas, modos, interrupciones, procesos y arranque',
    html: `
<h3>Capas del sistema</h3>
<table>
<thead><tr><th>Capa</th><th>Rol</th></tr></thead>
<tbody>
<tr><td><b>Aplicaciones</b> (espacio de usuario)</td><td>Programas del usuario, que corren en modo usuario</td></tr>
<tr><td><b>Bibliotecas y API</b></td><td>Funciones que envuelven las llamadas al sistema</td></tr>
<tr><td><b>Llamadas al sistema (syscalls)</b></td><td>La puerta controlada hacia el kernel: open, read, write, fork</td></tr>
<tr><td><b>Kernel</b></td><td>Planificación de procesos, memoria, archivos, drivers y red. Corre en modo kernel</td></tr>
<tr><td><b>Hardware</b></td><td>CPU, RAM y dispositivos</td></tr>
</tbody></table>
<h3>Modo usuario y modo kernel</h3>
<p>La CPU tiene al menos dos niveles de privilegio. En <b>modo usuario</b> no se pueden ejecutar instrucciones privilegiadas ni acceder directamente al hardware. Cuando un programa necesita un servicio, hace una <b>syscall</b>, que pasa el control al <b>modo kernel</b>. Así un programa defectuoso no tira abajo todo el sistema. El modo kernel no es un modo de velocidad ni de ahorro de energía: es un modo de privilegio.</p>
<h3>Tipos de kernel</h3>
<ul>
<li><b>Monolítico</b> (Linux): casi todos los servicios (archivos, drivers, red) corren en espacio de kernel. Es rápido, pero un driver con errores puede colgar el sistema.</li>
<li><b>Microkernel</b> (Minix, QNX): el núcleo es mínimo (planificación, comunicación entre procesos, memoria) y el resto corre como procesos de usuario. Es más aislado y robusto, pero tiene más cambios de contexto y cuesta rendimiento.</li>
<li><b>Híbrido</b> (Windows NT, macOS): combina ambos enfoques.</li>
</ul>
<h3>Interrupciones y drivers</h3>
<p>Una <b>interrupción</b> es una señal que hace que la CPU suspenda lo que hace y atienda un evento: una tecla, un disco que terminó una lectura, un temporizador. Un <b>driver</b> es el software que sabe comunicarse con un dispositivo específico y se presenta al sistema con una interfaz común.</p>
<h3>Estados de un proceso</h3>
<p>Un proceso pasa por cinco estados: <b>nuevo, listo, ejecutando, bloqueado (en espera) y terminado</b>. Un proceso que espera E/S pasa de ejecutando a bloqueado; cuando la E/S termina, pasa a <b>listo</b>, no directamente a ejecutando: el planificador decide cuándo le toca la CPU. El <b>cambio de contexto</b> es guardar el estado de un proceso y cargar el de otro.</p>
<div class="warn">Trampa de V o F: "un proceso bloqueado pasa a ejecutando apenas termina la E/S" es falso. Primero queda listo.</div>
<h3>Secuencia de arranque</h3>
<p>Encendido, después <b>POST</b>, después el firmware <b>BIOS/UEFI</b> busca el dispositivo de arranque, después el <b>bootloader</b> (GRUB, Windows Boot Manager), que carga el <b>kernel</b>. El kernel inicia drivers y servicios, y recién al final aparece la pantalla de inicio de sesión. Con BIOS, el cargador está en el MBR. Con UEFI, se lee un archivo desde la partición <b>ESP</b> (EFI System Partition), que está en FAT32.</p>
<div class="exam">Ordenamiento típico con UEFI: POST, firmware busca el dispositivo, bootloader desde la ESP, carga del kernel, inicialización de drivers y servicios, pantalla de login. "El usuario abre el navegador" no es un paso del arranque.</div>
<h3>Caso integrador</h3>
<p>Una PC tarda mucho en abrir programas. RAM en 15,2 de 16 GiB (15,2 / 16 = 0,95, o sea <b>95 %</b>), disco al 100 % de actividad y pagefile casi lleno. Lo que describe el disco es <b>thrashing</b>, no thermal throttling. La solución de hardware más directa es <b>ampliar la RAM</b>; cambiar la fuente o el cable HDMI no tiene relación con el problema.</p>
`
  },
  {
    id: 'g-arq-12',
    title: 'Cómo estudiarla y repaso final',
    html: `
<p>Esta materia se estudia en tres bloques que se relacionan: <b>hardware y mantenimiento</b> (qué es cada pieza, cómo se compra, cómo se cambia y cómo se diagnostica), <b>memoria y almacenamiento</b> (cómo se organiza la información en RAM, en caché y en disco) y <b>sistema operativo</b> (cómo se coordina todo, desde el arranque hasta los procesos). Las preguntas de parcial combinan los tres bloques, así que conviene hacer ejercicios mezclados.</p>
<h3>Plan de estudio sugerido</h3>
<ol>
<li>Dominá las conversiones de unidades (bits y bytes, decimal y binario). Son la base de casi todos los cálculos.</li>
<li>Aprendé de memoria las tres preguntas que se repiten: qué componente es, para qué sirve y qué hay que verificar antes de comprar.</li>
<li>Practicá los ordenamientos de procedimientos (cambio de RAM, de pasta térmica, de SSD, de disco nuevo y de arranque). El orden lógico se deduce: seguridad, extracción, instalación, verificación.</li>
<li>Hacé los cálculos de memoria y disco con datos cambiados: porcentaje de RAM, páginas, bloques, sectores y potencia de fuente.</li>
<li>Repasá las trampas: Mbps contra MB/s, GB contra GiB, MBR contra GPT, M.2 contra NVMe, stack contra heap, y 80 PLUS contra potencia.</li>
</ol>
<h3>Cuadro resumen</h3>
<table>
<thead><tr><th>Tema</th><th>Idea clave</th><th>Trampa frecuente</th></tr></thead>
<tbody>
<tr><td>Von Neumann y Harvard</td><td>Von Neumann: programa y datos en la misma memoria</td><td>Confundir con Harvard (memorias separadas)</td></tr>
<tr><td>Unidades</td><td>1 byte = 8 bits; GB decimal, GiB binario</td><td>100 Mbps no son 100 MB/s</td></tr>
<tr><td>Clusters</td><td>HPC reparte un cálculo; failover da disponibilidad; balanceo reparte peticiones</td><td>Confundir balanceo con HPC</td></tr>
<tr><td>CPU</td><td>Fetch, decode, execute; caché L1 más rápida y chica</td><td>Creer que más GHz siempre rinde más</td></tr>
<tr><td>Placa madre</td><td>El socket debe coincidir; 2<sup>n</sup> posiciones con n bits</td><td>Pensar que el BIOS resuelve un socket distinto</td></tr>
<tr><td>RAM y disco</td><td>RAM volátil; HDD mecánico; M.2 es formato y NVMe es protocolo</td><td>Creer que todo M.2 es NVMe</td></tr>
<tr><td>Fuente</td><td>80 PLUS mide eficiencia; margen de 30 % al dimensionar</td><td>Creer que 80 PLUS es potencia</td></tr>
<tr><td>Cambio seguro</td><td>Apagar, desenchufar, descargar estática</td><td>Cambiar piezas con la PC encendida</td></tr>
<tr><td>Diagnóstico</td><td>POST y beeps según el fabricante; MemTest para RAM; SMART para disco</td><td>Reinstalar Windows cuando no hay video</td></tr>
<tr><td>Memoria virtual</td><td>Páginas y marcos; tabla de páginas; swap como emergencia</td><td>Usar swap como si fuera RAM</td></tr>
<tr><td>Almacenamiento</td><td>MBR: 4 primarias y 2 TiB; GPT para discos grandes y UEFI</td><td>Olvidar el límite de 2 TiB de MBR</td></tr>
<tr><td>Sistema operativo</td><td>Syscall para pasar a modo kernel; proceso listo tras la E/S</td><td>Stack y heap intercambiados</td></tr>
</tbody></table>
<div class="tip">Cuando te trabes con un ejercicio, volvé a la fila del cuadro que corresponde al tema y leé la trampa. Casi todos los errores de los simulacros caen en alguna de esas filas.</div>
`
  }
]);
