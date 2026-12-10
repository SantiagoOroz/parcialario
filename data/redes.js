/* Redes y Comunicaciones */
UTN.addSubject({
  id: 'redes',
  name: 'Redes y Comunicaciones',
  short: 'Redes',
  color: 'tec',
  blurb: 'Modelos OSI y TCP/IP, direccionamiento IPv4, subnetting, switching, enrutamiento, servicios de red y diagnóstico de fallas.',
  stages: [
{
    id: 'redes-1', title: 'Qué es una red: tipos, topologías y medios', level: 1,
    lesson: `
<p>Una <b>red</b> es un conjunto de dispositivos (PC, impresoras, servidores, celulares) conectados para compartir información y recursos. Según su alcance geográfico se clasifican así:</p>
<table>
<tr><th>Tipo</th><th>Alcance</th><th>Ejemplo</th></tr>
<tr><td><b>LAN</b> (Local Area Network)</td><td>Un edificio, una oficina, una casa</td><td>La red de un laboratorio de la facultad</td></tr>
<tr><td><b>MAN</b> (Metropolitan Area Network)</td><td>Una ciudad o campus extenso</td><td>La fibra que une las sedes de la municipalidad</td></tr>
<tr><td><b>WAN</b> (Wide Area Network)</td><td>Países o continentes</td><td>Internet, la red entre sucursales de un banco</td></tr>
</table>
<p><b>Topologías</b> (cómo se conectan los nodos): <b>bus</b> (un cable común), <b>anillo</b>, <b>estrella</b> (todos a un switch central, la más usada hoy), <b>malla</b> (cada nodo con varios otros; la malla completa de n nodos necesita n(n-1)/2 enlaces) y <b>árbol</b> (estrellas jerárquicas).</p>
<p><b>Medios de transmisión:</b></p>
<ul>
<li><b>Par trenzado UTP</b> (cobre): categorías 5e y 6, hasta <b>100 m</b> por tramo, conector RJ-45. Es el cable de las LAN.</li>
<li><b>Fibra óptica</b>: transmite luz, inmune a interferencia electromagnética, llega a kilómetros. Monomodo (larga distancia) y multimodo (distancias cortas).</li>
<li><b>Wi-Fi</b> (IEEE 802.11): medio inalámbrico, cómodo pero más expuesto a interferencias y a escuchas si no se cifra.</li>
</ul>
<p><b>Cableado UTP:</b> tiene 4 pares de colores. Hay dos normas para ordenar los hilos en el RJ-45, vistos con la ficha con la traba hacia abajo:</p>
<table>
<tr><th>Pin</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th></tr>
<tr><td><b>T568B</b></td><td>blanco/naranja</td><td>naranja</td><td>blanco/verde</td><td>azul</td><td>blanco/azul</td><td>verde</td><td>blanco/marrón</td><td>marrón</td></tr>
<tr><td><b>T568A</b></td><td>blanco/verde</td><td>verde</td><td>blanco/naranja</td><td>azul</td><td>blanco/azul</td><td>naranja</td><td>blanco/marrón</td><td>marrón</td></tr>
</table>
<p>Un cable <b>directo</b> usa la misma norma en ambos extremos (ej. B-B) y conecta PC con switch. Un cable <b>cruzado</b> usa A en un extremo y B en el otro y conecta equipos iguales (PC con PC, switch con switch en equipos viejos).</p>`,
    exercises: [
      { id:'redes-1-01', type:'mc', multi:false,
        q:'Una empresa une sus sucursales de Río Grande, Córdoba y Buenos Aires mediante enlaces contratados a un proveedor. ¿Qué tipo de red es?',
        options:[
          {t:'LAN', ok:false, why:'Una LAN abarca un único sitio (oficina o edificio), no ciudades distintas.'},
          {t:'MAN', ok:false, why:'Una MAN cubre una ciudad o un campus; acá hay ciudades muy distantes entre sí.'},
          {t:'WAN', ok:true, why:'Une sitios geográficamente lejanos, normalmente con enlaces de un operador. Ese es el alcance de una WAN.'},
          {t:'PAN', ok:false, why:'Una PAN es una red personal de pocos metros (ej. celular con auriculares Bluetooth).'}],
        hints:['Mirá la distancia entre las sedes.', 'Las redes de alcance nacional se llaman de área amplia.'],
        explain:'El criterio de clasificación es el alcance: LAN (local), MAN (ciudad) y WAN (países o continentes). Unir sucursales de distintas ciudades es una WAN.' },

      { id:'redes-1-02', type:'tf', q:'Marcá V o F sobre topologías y medios:',
        statements:[
          {t:'En una topología en estrella, si falla un cable de una PC, solo esa PC queda sin red.', ok:true, why:'Cada nodo tiene su propio enlace al switch central, por eso una falla en un cable aísla solo a ese nodo.'},
          {t:'En una topología en estrella, si falla el switch central se cae toda la red.', ok:true, why:'El switch es el punto único de falla de la estrella.'},
          {t:'Un tramo de cable UTP puede medir 300 m sin problemas en una LAN.', ok:false, why:'El límite de Ethernet sobre UTP es 100 m por tramo; más allá la señal se degrada.'},
          {t:'La fibra óptica no se ve afectada por interferencia electromagnética.', ok:true, why:'Transmite luz, no corriente eléctrica, por eso es inmune a ese ruido.'}],
        hints:['Pensá cuál es el punto único de falla de la estrella.', 'El límite del UTP es una cifra que conviene memorizar.'],
        explain:'La estrella aísla las fallas de cable pero depende del nodo central. El UTP llega a 100 m; para más distancia se usa fibra o repetidores/switches intermedios.' },

      { id:'redes-1-03', type:'fill', lang:'text',
        q:'Completá el orden de colores de un conector RJ-45 según la norma <b>T568B</b> (pines 1 a 8):',
        code:`1: blanco/naranja\n2: [[0]]\n3: blanco/verde\n4: [[1]]\n5: blanco/azul\n6: [[2]]\n7: blanco/marrón\n8: [[3]]`,
        blanks:[
          {a:['naranja'], hint:'el color del par que sigue al blanco/naranja'},
          {a:['azul'], hint:'par que ocupa los pines 4 y 5'},
          {a:['verde'], hint:'pareja del blanco/verde, pero en el pin 6'},
          {a:['marrón','marron'], hint:'cierra el par blanco/marrón', ci:true}],
        hints:['Cada color liso aparece justo después (o más adelante) que su par blanco.', 'El par azul es el del medio, pines 4 y 5.'],
        explain:'T568B: blanco/naranja, naranja, blanco/verde, azul, blanco/azul, verde, blanco/marrón, marrón. T568A solo intercambia los pares verde y naranja.' },

      { id:'redes-1-04', type:'classify',
        q:'Clasificá cada medio de transmisión:',
        cats:['Cobre','Fibra óptica','Inalámbrico'],
        items:[
          {t:'Cable UTP categoría 6', c:0, why:'Es un par trenzado de cobre.'},
          {t:'Fibra monomodo entre edificios', c:1, why:'Usa pulsos de luz sobre vidrio.'},
          {t:'Wi-Fi 802.11ac', c:2, why:'Transmite por ondas de radio, sin cable.'},
          {t:'Cable coaxial de TV', c:0, why:'El coaxial también es un conductor de cobre.'},
          {t:'Enlace de datos por hilos de vidrio con pulsos de luz', c:1, why:'Si la señal viaja por un hilo de vidrio, es fibra.'},
          {t:'Bluetooth', c:2, why:'Es radio de corto alcance.'}],
        hints:['Preguntate qué viaja: corriente, luz u ondas de radio.'],
        explain:'Cobre transmite señales eléctricas, la fibra transmite luz y los medios inalámbricos usan ondas electromagnéticas por el aire.' },

      { id:'redes-1-05', type:'match',
        q:'Unir cada topología con su característica principal:',
        pairs:[
          {l:'Bus', r:'Todos los nodos comparten un único cable troncal'},
          {l:'Estrella', r:'Cada nodo se conecta a un dispositivo central'},
          {l:'Anillo', r:'Cada nodo se conecta con el siguiente formando un círculo'},
          {l:'Malla', r:'Varios enlaces redundantes entre nodos'}],
        hints:['La palabra de la topología describe la forma.'],
        explain:'Hoy en LAN predomina la estrella con switch; la malla se usa en backbones por su redundancia.' },

      { id:'redes-1-06', type:'order', lang:'text',
        q:'Ordená los pasos para armar un cable UTP directo con norma T568B:',
        lines:['Pelar la cubierta externa del cable unos 2 cm','Destrenzar los pares y ordenarlos según T568B','Emparejar y cortar los hilos a la misma longitud','Insertar los hilos en el conector RJ-45 hasta el fondo','Crimpar con la pinza','Probar el cable con un tester'],
        distractors:['Soldar los hilos al conector'],
        hints:['Primero se prepara el cable, después se ordena y al final se prueba.'],
        explain:'Pelar, destrenzar y ordenar, cortar parejo, insertar, crimpar y verificar con tester que los 8 hilos hagan continuidad en el mismo orden.' },

      { id:'redes-1-07', type:'steps',
        q:'Cuántos enlaces necesita una topología en <b>malla completa</b> (cada nodo conectado con todos los demás), con datos al azar.',
        gen:(R)=>{
          const n = R.int(4, 9);
          const total = n * (n - 1) / 2;
          return {
            q: `Una red en malla completa tiene ${n} nodos. Cada nodo se conecta directamente con todos los demás.`,
            steps: [
              { q:'¿Con cuántos nodos se conecta cada nodo?', a: n - 1, tol: 0, unit:'enlaces',
                hint:'Con todos menos consigo mismo.',
                explain:`Cada nodo se une a los otros ${n} - 1 = ${n - 1}.` },
              { q:'¿Cuántos enlaces hay en total en la red?', a: total, tol: 0, unit:'enlaces',
                hint:'n(n-1)/2, porque cada enlace se cuenta dos veces si multiplicás n por (n-1).',
                explain:`${n} × ${n - 1} / 2 = ${total} enlaces.` }
            ]
          };
        },
        hints:['Cada enlace une dos nodos: si multiplicás n × (n-1) lo contás dos veces.'],
        explain:'La malla completa escala mal: los enlaces crecen con n(n-1)/2. Por eso en la práctica se usan mallas parciales o estrellas.' }
    ]
},
{
    id: 'redes-2', title: 'Modelo OSI y TCP/IP', level: 1,
    lesson: `
<p>El <b>modelo OSI</b> divide la comunicación en 7 capas. Cada capa presta un servicio a la de arriba y usa el de la de abajo. El modelo <b>TCP/IP</b>, el que realmente usa Internet, agrupa esas capas en 4.</p>
<table>
<tr><th>OSI</th><th>Nombre</th><th>TCP/IP</th><th>PDU</th><th>Ejemplos</th></tr>
<tr><td>7</td><td>Aplicación</td><td rowspan="3">Aplicación</td><td rowspan="3">Datos</td><td>HTTP, HTTPS, DNS, DHCP, SMTP, FTP, SSH</td></tr>
<tr><td>6</td><td>Presentación</td><td>Cifrado, compresión, formatos (TLS, JPEG)</td></tr>
<tr><td>5</td><td>Sesión</td><td>Establece y mantiene sesiones</td></tr>
<tr><td>4</td><td>Transporte</td><td>Transporte</td><td>Segmento (TCP) / Datagrama (UDP)</td><td>TCP, UDP, puertos</td></tr>
<tr><td>3</td><td>Red</td><td>Internet</td><td>Paquete</td><td>IP, ICMP, routers</td></tr>
<tr><td>2</td><td>Enlace de datos</td><td rowspan="2">Acceso a la red</td><td>Trama</td><td>Ethernet, MAC, switches, ARP</td></tr>
<tr><td>1</td><td>Física</td><td>Bits</td><td>Cables, hubs, señales</td></tr>
</table>
<p><b>Encapsulamiento:</b> al enviar, cada capa agrega su encabezado. Ejemplo: tu navegador genera un pedido HTTP (datos). TCP le agrega un encabezado con puertos (origen 51000, destino 80) y se forma un <b>segmento</b>. IP agrega las direcciones (192.168.1.10 a 200.45.10.5) y forma un <b>paquete</b>. Ethernet agrega las MAC y forma una <b>trama</b>, que finalmente viaja como <b>bits</b>. El receptor hace el camino inverso: <b>desencapsulamiento</b>.</p>
<p>Regla mnemotécnica de arriba hacia abajo: <i>Aplicación, Presentación, Sesión, Transporte, Red, Enlace, Física</i>.</p>`,
    exercises: [
      { id:'redes-2-01', type:'mc', multi:false,
        q:'¿En qué capa del modelo OSI trabaja un <b>router</b> al decidir por dónde reenviar un paquete?',
        options:[
          {t:'Capa 1 (Física)', ok:false, why:'La capa física maneja señales y medios; un router decide con direcciones lógicas, que están más arriba.'},
          {t:'Capa 2 (Enlace)', ok:false, why:'La capa 2 usa MAC y es propia de los switches.'},
          {t:'Capa 3 (Red)', ok:true, why:'El router decide con la dirección IP de destino, que pertenece a la capa de red.'},
          {t:'Capa 4 (Transporte)', ok:false, why:'La capa 4 usa puertos; el router tradicional no mira puertos para enrutar.'}],
        hints:['El router reenvía mirando direcciones IP.'],
        explain:'Los routers operan en capa 3 (direcciones IP). Los switches en capa 2 (MAC) y los hubs en capa 1.' },

      { id:'redes-2-02', type:'classify',
        q:'Clasificá cada protocolo o dispositivo según la capa TCP/IP en la que trabaja:',
        cats:['Aplicación','Transporte','Internet','Acceso a la red'],
        items:[
          {t:'HTTP', c:0, why:'Es el protocolo de la web, de capa de aplicación.'},
          {t:'DNS', c:0, why:'Resuelve nombres a IP y es un servicio de aplicación.'},
          {t:'TCP', c:1, why:'Ofrece transporte confiable orientado a conexión.'},
          {t:'UDP', c:1, why:'Transporte sin conexión.'},
          {t:'IP', c:2, why:'Direccionamiento lógico: capa de Internet (red).'},
          {t:'ICMP (ping)', c:2, why:'Va encapsulado en IP y es de capa de red.'},
          {t:'Ethernet', c:3, why:'Define tramas y MAC sobre el medio físico.'},
          {t:'SMTP', c:0, why:'Es el protocolo de envío de correo, aplicación.'}],
        hints:['Segmentá por función: aplicación (servicios), transporte (puertos), red (IP), enlace (MAC).'],
        explain:'En TCP/IP las capas 5, 6 y 7 de OSI se agrupan en Aplicación y las capas 1 y 2 en Acceso a la red.' },

      { id:'redes-2-03', type:'match',
        q:'Unir cada capa OSI con la unidad de datos (PDU) que maneja:',
        pairs:[
          {l:'Capa 4 · Transporte (TCP)', r:'Segmento'},
          {l:'Capa 3 · Red', r:'Paquete'},
          {l:'Capa 2 · Enlace', r:'Trama'},
          {l:'Capa 1 · Física', r:'Bits'},
          {l:'Capas 5 a 7', r:'Datos'}],
        hints:['De arriba hacia abajo: datos, segmento, paquete, trama, bits.'],
        explain:'La PDU cambia de nombre en cada capa porque cada una agrega o saca su encabezado.' },

      { id:'redes-2-04', type:'order', lang:'text',
        q:'Ordená el <b>encapsulamiento</b> de un mensaje web desde que el navegador lo genera hasta que sale por el cable:',
        lines:['La aplicación genera los datos (pedido HTTP)','Transporte agrega puertos y forma el segmento','Red agrega las IP y forma el paquete','Enlace agrega las MAC y forma la trama','Física convierte la trama en bits y los envía'],
        distractors:['Enlace agrega las IP y forma el segmento'],
        hints:['El encapsulamiento va de la capa 7 a la capa 1.'],
        explain:'Datos, segmento, paquete, trama, bits. El receptor desencapsula en el orden inverso.' },

      { id:'redes-2-05', type:'tf', q:'Marcá V o F:',
        statements:[
          {t:'El modelo TCP/IP tiene 4 capas y el OSI tiene 7.', ok:true, why:'TCP/IP agrupa presentación y sesión dentro de aplicación, y física con enlace en acceso a la red.'},
          {t:'TCP es un protocolo sin conexión que no garantiza la entrega.', ok:false, why:'Esa descripción es de UDP. TCP es orientado a conexión y confiable.'},
          {t:'Un switch tradicional toma sus decisiones mirando la dirección MAC.', ok:true, why:'Trabaja en capa 2 con direcciones MAC.'},
          {t:'Una trama contiene un paquete en su interior.', ok:true, why:'Encapsulamiento: el paquete IP viaja dentro de la trama Ethernet.'}],
        hints:['Recordá qué PDU está dentro de cuál.'],
        explain:'TCP ofrece confiabilidad (ACK, retransmisión); UDP es liviano y sin garantías, ideal para voz o DNS.' },

      { id:'redes-2-06', type:'fill', lang:'text',
        q:'Completá con el número de capa OSI o la PDU correspondiente:',
        code:`Router        → capa [[0]]\nSwitch        → capa [[1]]\nHTTP          → capa [[2]]\nPDU de capa 2 → [[3]]`,
        blanks:[
          {a:['3'], hint:'red'},
          {a:['2'], hint:'enlace de datos'},
          {a:['7'], hint:'aplicación'},
          {a:['trama','Trama'], hint:'En inglés frame', ci:true}],
        hints:['Router: IP. Switch: MAC. HTTP: lo que ve el usuario.'],
        explain:'Router capa 3, switch capa 2, HTTP capa 7 y la PDU de capa 2 es la trama.' },

      { id:'redes-2-07', type:'steps',
        q:'Un usuario escribe una URL y su PC envía el pedido por la red. Seguilo capa por capa.',
        steps:[
          { q:'¿En qué capa OSI se encuentra el protocolo HTTP?', a:7, tol:0, unit:'',
            hint:'Es el protocolo que usa directamente el navegador.',
            explain:'HTTP es de capa de aplicación (7).' },
          { q:'El pedido HTTP viaja por TCP. ¿Qué PDU se forma al agregar el encabezado de capa 4?', choices:['Datos','Segmento','Paquete','Trama'], a:1,
            explain:'En TCP la PDU de transporte es el segmento.' },
          { q:'Después IP agrega direcciones origen y destino. ¿Cuál es la capa OSI de IP?', a:3, tol:0, unit:'',
            hint:'La capa de red.',
            explain:'IP pertenece a la capa 3 y su PDU es el paquete.' },
          { q:'Finalmente Ethernet agrega las MAC. ¿Qué PDU sale hacia el medio?', choices:['Segmento','Paquete','Trama','Datagrama'], a:2,
            explain:'La capa de enlace forma la trama; luego la capa 1 la convierte en bits.' }],
        hints:['Seguí el orden: 7, 4, 3, 2, 1.'],
        explain:'Cada capa agrega su encabezado: aplicación genera datos, TCP segmento, IP paquete, Ethernet trama, y la capa física los bits.' }
    ]
},
{
    id: 'redes-3', title: 'Direccionamiento IPv4 e IPv6 básico', level: 2,
    lesson: `
<p>Una dirección <b>IPv4</b> tiene <b>32 bits</b>, escritos en 4 octetos de 8 bits en notación decimal con puntos: 192.168.1.10. Cada octeto va de 0 a 255. En binario: 11000000.10101000.00000001.00001010.</p>
<p>Para pasar un octeto a decimal, sumás los pesos de los bits en 1: <code>128 64 32 16 8 4 2 1</code>. Ejemplo: 11000000 = 128 + 64 = 192. Otro: 00001010 = 8 + 2 = 10.</p>
<p>La <b>máscara de subred</b> indica qué parte de la dirección es red (bits en 1) y cuál es host (bits en 0). Se escribe como 255.255.255.0 o como prefijo <b>/24</b> (cantidad de bits en 1).</p>
<table>
<tr><th>Clase</th><th>Primer octeto</th><th>Máscara por defecto</th><th>Uso</th></tr>
<tr><td>A</td><td>1 a 126</td><td>255.0.0.0 (/8)</td><td>Redes enormes (16.777.214 hosts)</td></tr>
<tr><td>B</td><td>128 a 191</td><td>255.255.0.0 (/16)</td><td>Redes medianas (65.534 hosts)</td></tr>
<tr><td>C</td><td>192 a 223</td><td>255.255.255.0 (/24)</td><td>Redes chicas (254 hosts)</td></tr>
<tr><td>D</td><td>224 a 239</td><td>-</td><td>Multicast</td></tr>
<tr><td>E</td><td>240 a 255</td><td>-</td><td>Experimental</td></tr>
</table>
<p>Las clases son históricas; hoy se usa direccionamiento sin clases (CIDR). El 127.x.x.x es <b>loopback</b> (127.0.0.1 es tu propia máquina).</p>
<p><b>Direcciones privadas</b> (RFC 1918, no se enrutan en Internet): <code>10.0.0.0/8</code>, <code>172.16.0.0 a 172.31.255.255 (/12)</code> y <code>192.168.0.0/16</code>. También existe <code>169.254.0.0/16</code> (APIPA): una PC que no consiguió DHCP se autoasigna una de estas.</p>
<p><b>IPv6:</b> 128 bits en 8 grupos hexadecimales de 16 bits separados por dos puntos, ej. <code>2001:0db8:0000:0000:0000:0000:0000:0001</code>. Se abrevia quitando ceros a la izquierda y reemplazando una sola vez una secuencia de grupos en cero por <code>::</code>. Eso da <code>2001:db8::1</code>. Resuelve el agotamiento de IPv4 (unos 4.300 millones de direcciones).</p>`,
    exercises: [
      { id:'redes-3-01', type:'steps',
        q:'Conversión de binario a decimal con un octeto al azar.',
        gen:(R)=>{
          const n = R.int(1, 254);
          const bits = n.toString(2).padStart(8, '0');
          const ones = bits.split('').filter((c) => c === '1').length;
          return {
            q: `El octeto de una dirección IPv4 es <code>${bits}</code>.`,
            steps: [
              { q:'¿Cuántos bits en 1 tiene?', a: ones, tol: 0, unit:'bits',
                hint:'Contá los 1.',
                explain:`En ${bits} hay ${ones} unos.` },
              { q:'¿Qué número decimal representa?', a: n, tol: 0, unit:'',
                hint:'Sumá los pesos 128, 64, 32, 16, 8, 4, 2, 1 de las posiciones con 1.',
                explain:`${bits} = ${n}.` }
            ]
          };
        },
        hints:['El primer bit de la izquierda vale 128 y cada uno siguiente la mitad.'],
        explain:'Cada posición vale una potencia de 2 (128, 64, 32, 16, 8, 4, 2, 1). El decimal es la suma de los pesos de los bits en 1.' },

      { id:'redes-3-02', type:'mc', multi:false,
        q:'La dirección <code>172.20.5.1</code> con máscara por defecto, ¿de qué clase es y es pública o privada?',
        options:[
          {t:'Clase B, privada', ok:true, why:'El primer octeto 172 está en 128-191 (clase B) y 172.16-172.31 es rango privado.'},
          {t:'Clase B, pública', ok:false, why:'Es clase B, pero 172.16.0.0/12 es privado: 172.20 cae adentro.'},
          {t:'Clase C, privada', ok:false, why:'La clase C empieza en 192; 172 es clase B.'},
          {t:'Clase A, pública', ok:false, why:'La clase A llega hasta 126 en el primer octeto.'}],
        hints:['Primero ubicá el primer octeto, después revisá los rangos privados.'],
        explain:'172 corresponde a clase B (/16 por defecto). Y 172.16.0.0 a 172.31.255.255 es espacio privado, así que 172.20.5.1 no se enruta en Internet.' },

      { id:'redes-3-03', type:'classify',
        q:'Clasificá cada dirección IPv4:',
        cats:['Privada','Pública','Especial (loopback / APIPA)'],
        items:[
          {t:'10.4.3.2', c:0, why:'Está dentro de 10.0.0.0/8.'},
          {t:'172.16.0.5', c:0, why:'Dentro de 172.16.0.0/12.'},
          {t:'172.32.0.1', c:1, why:'El rango privado termina en 172.31.255.255; 172.32 es pública.'},
          {t:'192.168.100.1', c:0, why:'Dentro de 192.168.0.0/16.'},
          {t:'8.8.8.8', c:1, why:'Es el DNS público de Google, enrutable en Internet.'},
          {t:'127.0.0.1', c:2, why:'Loopback: apunta a la propia máquina.'},
          {t:'169.254.12.7', c:2, why:'APIPA: autoasignada cuando falla el DHCP.'},
          {t:'200.45.10.5', c:1, why:'No está en ningún rango privado.'}],
        hints:['Recordá los tres bloques privados y los dos especiales.'],
        explain:'Privadas: 10/8, 172.16/12, 192.168/16. Especiales: 127/8 (loopback) y 169.254/16 (APIPA). Todo lo demás es pública.' },

      { id:'redes-3-04', type:'match',
        q:'Unir cada prefijo con su máscara en decimal:',
        pairs:[
          {l:'/8', r:'255.0.0.0'},
          {l:'/16', r:'255.255.0.0'},
          {l:'/24', r:'255.255.255.0'},
          {l:'/25', r:'255.255.255.128'},
          {l:'/30', r:'255.255.255.252'}],
        hints:['Cada 8 bits en 1 llenan un octeto con 255. Con 1 bit extra el octeto vale 128; con 6 bits, 252.'],
        explain:'/25 = 24 + 1 bit (128). /30 = 24 + 6 bits en 1 (11111100 = 252).' },

      { id:'redes-3-05', type:'fill', lang:'text',
        q:'Abreviá la dirección IPv6 <code>2001:0db8:0000:0000:0000:0000:0000:0001</code>:',
        code:`Completa:      2001:0db8:0000:0000:0000:0000:0000:0001\nAbreviada:     [[0]]`,
        blanks:[{a:['2001:db8::1','2001:DB8::1'], hint:'Sacá ceros a la izquierda y reemplazá la secuencia de grupos en 0 por ::', ci:true}],
        hints:['Primero 0db8 pasa a db8; luego los cinco grupos 0000 seguidos se reemplazan por dos puntos dobles.'],
        explain:'2001:db8::1. El :: se puede usar una sola vez por dirección, porque si no sería ambiguo cuántos grupos reemplaza.' },

      { id:'redes-3-06', type:'tf', q:'Marcá V o F:',
        statements:[
          {t:'Una dirección IPv4 tiene 32 bits y una IPv6 tiene 128 bits.', ok:true, why:'Es la diferencia central entre ambas versiones.'},
          {t:'La dirección 192.168.1.256 es una IPv4 válida.', ok:false, why:'Cada octeto llega a 255 como máximo (8 bits).'},
          {t:'La máscara 255.255.255.0 equivale al prefijo /24.', ok:true, why:'Son 24 bits en 1: tres octetos completos.'},
          {t:'Una IP privada como 192.168.0.10 se puede alcanzar directamente desde Internet.', ok:false, why:'Las privadas no se enrutan en Internet; hace falta NAT para salir.'}],
        hints:['Revisá el rango de un octeto: 0 a 255.'],
        explain:'La máscara y el prefijo son dos formas de decir lo mismo. Las IP privadas necesitan NAT para comunicarse con Internet.' },

      { id:'redes-3-07', type:'steps',
        q:'Analizá la dirección <code>192.168.1.10/24</code>.',
        steps:[
          { q:'¿Cuántos bits corresponden a la porción de host?', a:8, tol:0, unit:'bits',
            hint:'32 - 24.',
            explain:'Un /24 deja 32 - 24 = 8 bits para hosts.' },
          { q:'¿Cuántas direcciones totales tiene la red (incluyendo red y broadcast)?', a:256, tol:0, unit:'',
            hint:'2 elevado a los bits de host.',
            explain:'2^8 = 256 direcciones.' },
          { q:'¿Cuántos hosts utilizables hay?', a:254, tol:0, unit:'hosts',
            hint:'Restá la dirección de red y la de broadcast.',
            explain:'256 - 2 = 254 hosts utilizables.' },
          { q:'¿Es una dirección pública o privada?', choices:['Pública','Privada'], a:1,
            explain:'192.168.0.0/16 es espacio privado (RFC 1918).' }],
        hints:['Hosts utilizables = 2^n - 2, con n los bits de host.'],
        explain:'La fórmula general: hosts útiles = 2^(bits de host) - 2. Se resta la dirección de red (todos los bits de host en 0) y la de broadcast (todos en 1).' }
    ]
},
{
    id: 'redes-4', title: 'Subnetting paso a paso', level: 2,
    lesson: `
<p><b>Subnetear</b> es dividir una red en redes más chicas "robando" bits de la porción de host. Cada bit prestado duplica la cantidad de subredes y reduce a la mitad los hosts por subred.</p>
<table>
<tr><th>Prefijo</th><th>Máscara</th><th>Tamaño de bloque</th><th>Hosts útiles</th><th>Subredes si parto de /24</th></tr>
<tr><td>/25</td><td>255.255.255.128</td><td>128</td><td>126</td><td>2</td></tr>
<tr><td>/26</td><td>255.255.255.192</td><td>64</td><td>62</td><td>4</td></tr>
<tr><td>/27</td><td>255.255.255.224</td><td>32</td><td>30</td><td>8</td></tr>
<tr><td>/28</td><td>255.255.255.240</td><td>16</td><td>14</td><td>16</td></tr>
<tr><td>/29</td><td>255.255.255.248</td><td>8</td><td>6</td><td>32</td></tr>
<tr><td>/30</td><td>255.255.255.252</td><td>4</td><td>2</td><td>64</td></tr>
</table>
<p><b>Método paso a paso.</b> Datos: host <code>192.168.10.77/26</code>.</p>
<ol>
<li><b>Bits de host:</b> 32 - 26 = 6. Tamaño de bloque = 2^6 = <b>64</b>. Hosts útiles = 64 - 2 = <b>62</b>.</li>
<li><b>Máscara:</b> el último octeto vale 256 - 64 = 192, entonces 255.255.255.192.</li>
<li><b>Dirección de red:</b> el múltiplo de 64 más cercano sin pasarse de 77: 0, 64, 128... → 64. Red = <b>192.168.10.64</b>.</li>
<li><b>Broadcast:</b> red + bloque - 1 = 64 + 64 - 1 = 127. Broadcast = <b>192.168.10.127</b>.</li>
<li><b>Rango útil:</b> de red + 1 a broadcast - 1 → <b>192.168.10.65 a 192.168.10.126</b>.</li>
</ol>
<p><b>Cantidad de bits a pedir:</b> si necesitás 50 hosts por subred, buscás n tal que 2^n - 2 >= 50. 2^5 - 2 = 30 no alcanza; 2^6 - 2 = 62 sí. Entonces 6 bits de host y prefijo /26.</p>
<p><b>Cantidad de subredes:</b> con b bits prestados hay 2^b subredes. Partiendo de 192.168.10.0/24 y pidiendo 4 subredes: 2 bits prestados → /26 → redes .0, .64, .128, .192.</p>
<p>Cuando el bloque se pasa del último octeto (ej. /20), el mismo método se aplica sobre el octeto donde cae el corte: /20 tiene bloque 16 en el tercer octeto.</p>`,
    exercises: [
      { id:'redes-4-01', type:'steps',
        q:'Subnetting con datos al azar: red, broadcast y rango útil.',
        gen:(R)=>{
          const p = R.pick([26, 27, 28, 29, 30]);
          const y = R.int(5, 250);
          const block = Math.pow(2, 32 - p);
          const net = Math.floor(y / block) * block;
          const bc = net + block - 1;
          const base = '192.168.10.';
          return {
            q: `Un host tiene la dirección <code>${base}${y}/${p}</code>. Calculá los datos de su subred.`,
            steps: [
              { q:'¿Cuánto vale el último octeto de la máscara?', a: 256 - block, tol: 0, unit:'',
                hint:'256 menos el tamaño del bloque (2 elevado a 32 - prefijo).',
                explain:`Bits de host = 32 - ${p} = ${32 - p}. Bloque = ${block}. Máscara: 256 - ${block} = ${256 - block}.` },
              { q:'¿Cuántos hosts útiles tiene cada subred?', a: block - 2, tol: 0, unit:'hosts',
                hint:'Bloque menos 2.',
                explain:`${block} - 2 = ${block - 2}.` },
              { q:'¿Cuál es el último octeto de la dirección de red?', a: net, tol: 0, unit:'',
                hint:`El múltiplo de ${block} más grande que no supere ${y}.`,
                explain:`Múltiplos de ${block}: ${net} ≤ ${y} < ${net + block}. Red = ${base}${net}.` },
              { q:'¿Cuál es el último octeto de la dirección de broadcast?', a: bc, tol: 0, unit:'',
                hint:'Red + bloque - 1.',
                explain:`${net} + ${block} - 1 = ${bc}. Broadcast = ${base}${bc}.` },
              { q:'¿Cuál es el último octeto del primer host útil?', a: net + 1, tol: 0, unit:'',
                hint:'Red + 1.',
                explain:`Primer host: ${base}${net + 1}.` },
              { q:'¿Cuál es el último octeto del último host útil?', a: bc - 1, tol: 0, unit:'',
                hint:'Broadcast - 1.',
                explain:`Último host: ${base}${bc - 1}. Rango útil: ${base}${net + 1} a ${base}${bc - 1}.` }
            ]
          };
        },
        hints:['Primero el tamaño de bloque: 2 elevado a los bits de host.', 'La red es el múltiplo del bloque que queda justo por debajo del host.'],
        explain:'Método: bloque = 2^(32 - prefijo). Red = múltiplo del bloque ≤ host. Broadcast = red + bloque - 1. Rango útil = red + 1 hasta broadcast - 1.' },

      { id:'redes-4-02', type:'steps',
        q:'¿Qué prefijo necesito? Cálculo con cantidad de hosts al azar.',
        gen:(R)=>{
          const need = R.pick([10, 25, 50, 100, 200, 500]);
          let bits = 1;
          while (Math.pow(2, bits) - 2 < need) bits++;
          const prefix = 32 - bits;
          const hosts = Math.pow(2, bits) - 2;
          return {
            q: `Una subred debe alojar al menos <b>${need}</b> dispositivos.`,
            steps: [
              { q:'¿Cuántos bits de host necesitás como mínimo?', a: bits, tol: 0, unit:'bits',
                hint:'El menor n con 2^n - 2 mayor o igual a la cantidad pedida.',
                explain:`2^${bits} - 2 = ${hosts} ≥ ${need}, y con ${bits - 1} bits sólo hay ${Math.pow(2, bits - 1) - 2}.` },
              { q:'¿Cuál es el prefijo (número después de la barra)?', a: prefix, tol: 0, unit:'/',
                hint:'32 menos los bits de host.',
                explain:`32 - ${bits} = /${prefix}.` },
              { q:'¿Cuántos hosts útiles tendrá esa subred?', a: hosts, tol: 0, unit:'hosts',
                hint:'2^bits - 2.',
                explain:`2^${bits} - 2 = ${hosts}.` }
            ]
          };
        },
        hints:['Probá potencias de 2 hasta que 2^n - 2 alcance.'],
        explain:'Para dimensionar: encontrar n mínimo con 2^n - 2 >= hosts necesarios. El prefijo es 32 - n.' },

      { id:'redes-4-03', type:'steps',
        q:'Se debe dividir la red <code>192.168.10.0/24</code> en <b>4 subredes</b> iguales.',
        steps:[
          { q:'¿Cuántos bits hay que prestar de la porción de host?', a:2, tol:0, unit:'bits',
            hint:'2 elevado a b debe ser al menos 4.',
            explain:'2^2 = 4 subredes, así que se piden 2 bits.' },
          { q:'¿Cuál es el nuevo prefijo?', a:26, tol:0, unit:'/',
            hint:'24 + bits prestados.',
            explain:'24 + 2 = /26 (máscara 255.255.255.192).' },
          { q:'¿Cuántos hosts útiles tiene cada subred?', a:62, tol:0, unit:'hosts',
            hint:'Quedan 6 bits de host.',
            explain:'2^6 - 2 = 62 hosts.' },
          { q:'¿Cuál es el último octeto de la dirección de red de la <b>tercera</b> subred?', a:128, tol:0, unit:'',
            hint:'Las redes empiezan en 0 y crecen de a 64.',
            explain:'Subredes: .0, .64, .128, .192. La tercera es 192.168.10.128/26.' },
          { q:'¿Cuál es el último octeto del broadcast de la cuarta subred?', a:255, tol:0, unit:'',
            hint:'Red 192 + bloque 64 - 1.',
            explain:'192 + 64 - 1 = 255, el broadcast de 192.168.10.192/26 es 192.168.10.255.' }],
        hints:['Cada bit prestado duplica la cantidad de subredes.'],
        explain:'Partir un /24 en 4 da cuatro /26, con bloques de 64 y 62 hosts útiles cada una.' },

      { id:'redes-4-04', type:'mc', multi:false,
        q:'Un host tiene la IP <code>172.16.45.77/20</code>. ¿Cuál es su dirección de red?',
        options:[
          {t:'172.16.32.0', ok:true, why:'/20 usa 4 bits de host en el tercer octeto (bloque 16): 45 cae entre 32 y 47, así que la red es 172.16.32.0.'},
          {t:'172.16.45.0', ok:false, why:'Eso sería un /24; con /20 el bloque en el tercer octeto es 16, no 1.'},
          {t:'172.16.40.0', ok:false, why:'40 no es múltiplo de 16.'},
          {t:'172.16.48.0', ok:false, why:'48 es la red siguiente (48-63); 45 queda por debajo.'}],
        hints:['El corte cae en el tercer octeto: 24 - 20 = 4 bits de host en ese octeto → bloque 16.', 'Múltiplos de 16: 0, 16, 32, 48...'],
        explain:'/20 → máscara 255.255.240.0. Bloque 256 - 240 = 16 en el tercer octeto. Red 172.16.32.0, broadcast 172.16.47.255, rango útil 172.16.32.1 a 172.16.47.254 (4094 hosts).' },

      { id:'redes-4-05', type:'order', lang:'text',
        q:'Ordená los pasos para calcular los datos de una subred a partir de una IP con prefijo:',
        lines:['Calcular los bits de host: 32 menos el prefijo','Calcular el tamaño de bloque: 2 elevado a los bits de host','Hallar la dirección de red: múltiplo del bloque menor o igual a la IP','Hallar el broadcast: red + bloque - 1','Hallar el rango útil: red + 1 hasta broadcast - 1'],
        distractors:['Sumar la máscara a la IP origen'],
        hints:['Primero se obtiene el bloque; con el bloque se sale todo lo demás.'],
        explain:'Bits de host → bloque → red → broadcast → rango. Hosts útiles = bloque - 2.' },

      { id:'redes-4-06', type:'fill', lang:'text',
        q:'Completá los datos de la red <code>192.168.1.130/26</code> (bloque de 64):',
        code:`Máscara:       255.255.255.[[0]]\nRed:           192.168.1.[[1]]\nBroadcast:     192.168.1.[[2]]\nHosts útiles:  [[3]]`,
        blanks:[
          {a:['192'], hint:'256 - 64'},
          {a:['128'], hint:'múltiplo de 64 menor o igual a 130'},
          {a:['191'], hint:'128 + 64 - 1'},
          {a:['62'], hint:'64 - 2'}],
        hints:['El bloque es 64: redes .0, .64, .128, .192.'],
        explain:'130 cae en el bloque 128-191. Red .128, broadcast .191, rango útil .129 a .190, 62 hosts.' },

      { id:'redes-4-07', type:'match',
        q:'Unir cada prefijo con la cantidad de hosts útiles por subred:',
        pairs:[
          {l:'/24', r:'254 hosts'},
          {l:'/26', r:'62 hosts'},
          {l:'/27', r:'30 hosts'},
          {l:'/28', r:'14 hosts'},
          {l:'/30', r:'2 hosts'}],
        hints:['Hosts = 2^(32 - prefijo) - 2.'],
        explain:'/30 deja 2 bits de host: 4 - 2 = 2. Por eso se usa en enlaces punto a punto entre routers.' },

      { id:'redes-4-08', type:'tf', q:'Marcá V o F:',
        statements:[
          {t:'En 192.168.1.0/24 la dirección 192.168.1.255 es el broadcast y no se puede asignar a un host.', ok:true, why:'Todos los bits de host en 1 forman la dirección de broadcast.'},
          {t:'Una subred /27 permite 32 hosts utilizables.', ok:false, why:'/27 tiene 32 direcciones, pero 2 se reservan (red y broadcast): 30 útiles.'},
          {t:'Pedir un bit más al subnetear duplica la cantidad de subredes.', ok:true, why:'Con b bits prestados hay 2^b subredes.'},
          {t:'La dirección 10.0.0.0/8 permite 16.777.214 hosts útiles.', ok:true, why:'2^24 - 2 = 16.777.214.'}],
        hints:['Siempre restá red y broadcast al contar hosts.'],
        explain:'Hosts útiles = 2^n - 2. Cada bit prestado duplica subredes y divide por dos los hosts.' }
    ]
},
{
    id: 'redes-5', title: 'Switching y VLAN', level: 2,
    lesson: `
<p>Un <b>switch</b> es un dispositivo de capa 2 que reenvía tramas según la <b>dirección MAC</b> de destino. A diferencia de un <b>hub</b> (capa 1, repite todo por todos los puertos), el switch aprende y aísla el tráfico.</p>
<p><b>Cómo aprende:</b> mantiene una <b>tabla MAC</b> (CAM) que relaciona cada MAC con un puerto.</p>
<table>
<tr><th>MAC</th><th>Puerto</th></tr>
<tr><td>AA:AA:AA:00:00:01</td><td>Fa0/1</td></tr>
<tr><td>AA:AA:AA:00:00:02</td><td>Fa0/2</td></tr>
<tr><td>AA:AA:AA:00:00:03</td><td>Fa0/3</td></tr>
</table>
<ol>
<li>Llega una trama: el switch <b>aprende</b> la MAC origen y la asocia al puerto de entrada.</li>
<li>Busca la MAC destino en la tabla.</li>
<li>Si la conoce, la <b>reenvía</b> solo por ese puerto. Si no la conoce (o es broadcast FF:FF:FF:FF:FF:FF), hace <b>flooding</b>: la manda por todos los puertos menos por el de entrada.</li>
</ol>
<p><b>Dominios:</b> cada puerto de un switch es un <b>dominio de colisión</b> separado. Pero todos los puertos del switch están en el mismo <b>dominio de broadcast</b> (un broadcast llega a todos). Un router, o una VLAN, separa dominios de broadcast.</p>
<p><b>VLAN</b> (Virtual LAN): divide un switch físico en varias redes lógicas. Ejemplo: VLAN 10 Ventas (192.168.10.0/24), VLAN 20 Administración (192.168.20.0/24). Los equipos de VLAN distintas no se ven entre sí a nivel 2; para que se comuniquen hace falta un dispositivo de capa 3 (router o switch L3).</p>
<ul>
<li><b>Puerto de acceso:</b> pertenece a una sola VLAN, el equipo final no sabe nada de VLANs.</li>
<li><b>Puerto trunk:</b> lleva el tráfico de varias VLAN entre switches o hacia un router usando etiquetas <b>802.1Q</b> (4 bytes que indican el ID de VLAN).</li>
</ul>`,
    exercises: [
      { id:'redes-5-01', type:'mc', multi:false,
        q:'Un switch recibe una trama cuya MAC destino <b>no está</b> en su tabla. ¿Qué hace?',
        options:[
          {t:'La descarta.', ok:false, why:'Descartarla rompería la comunicación; el switch primero intenta descubrir al destino.'},
          {t:'La envía por todos los puertos menos por el de entrada (flooding).', ok:true, why:'Es el comportamiento ante unicast desconocido: inunda y espera la respuesta para aprender el puerto.'},
          {t:'La envía solo al puerto del router.', ok:false, why:'El switch no sabe qué hay detrás de cada puerto; no asume un router.'},
          {t:'Pide la dirección IP del destino.', ok:false, why:'El switch no usa IP; ARP lo hacen los hosts.'}],
        hints:['Pensá qué haría un switch que todavía no aprendió esa MAC.'],
        explain:'Ante MAC desconocida o broadcast, hace flooding. Cuando el destino responde, el switch aprende su MAC y el puerto asociado.' },

      { id:'redes-5-02', type:'order', lang:'text',
        q:'Ordená lo que hace un switch cuando recibe una trama:',
        lines:['Recibe la trama por un puerto','Aprende la MAC origen y la asocia al puerto de entrada','Busca la MAC destino en la tabla','Si la encuentra, reenvía solo por ese puerto; si no, la envía por todos los demás'],
        distractors:['Cambia la IP de destino de la trama'],
        hints:['Antes de decidir a dónde va, el switch aprende de dónde vino.'],
        explain:'Aprendizaje, búsqueda y reenvío o flooding. Esa dinámica se conoce como learning y forwarding.' },

      { id:'redes-5-03', type:'tf', q:'Marcá V o F:',
        statements:[
          {t:'Un hub reenvía las tramas únicamente al puerto del destinatario.', ok:false, why:'El hub repite la señal por todos los puertos, no distingue destinos.'},
          {t:'Las VLAN permiten separar dominios de broadcast en un mismo switch físico.', ok:true, why:'Cada VLAN es un dominio de broadcast distinto.'},
          {t:'Dos PC de VLAN diferentes pueden hablarse sin pasar por un dispositivo de capa 3.', ok:false, why:'Necesitan un router o switch L3 para el enrutamiento entre VLAN.'},
          {t:'Un puerto trunk puede transportar varias VLAN usando etiquetas 802.1Q.', ok:true, why:'Para eso sirve el trunk: llevar tráfico etiquetado de varias VLAN.'}],
        hints:['Piensa en cuál capa necesita cada acción.'],
        explain:'Las VLAN aíslan a nivel 2. Entre VLANs distintas se necesita capa 3 (inter-VLAN routing), como "router on a stick" o un switch L3.' },

      { id:'redes-5-04', type:'classify',
        q:'Clasificá cada elemento según la capa en la que opera:',
        cats:['Capa 1 · Física','Capa 2 · Enlace','Capa 3 · Red'],
        items:[
          {t:'Hub', c:0, why:'Solo repite señales eléctricas.'},
          {t:'Cable UTP', c:0, why:'Es el medio físico.'},
          {t:'Switch', c:1, why:'Reenvía tramas por MAC.'},
          {t:'Tabla MAC', c:1, why:'Asocia MAC con puertos: capa 2.'},
          {t:'Router', c:2, why:'Enruta paquetes por IP.'},
          {t:'Etiqueta 802.1Q', c:1, why:'Va dentro de la trama Ethernet.'}],
        hints:['MAC y tramas → capa 2; IP y paquetes → capa 3.'],
        explain:'Hubs y cables son capa 1; switches y VLAN son capa 2; routers capa 3.' },

      { id:'redes-5-05', type:'match',
        q:'Unir cada concepto con su definición:',
        pairs:[
          {l:'Tabla MAC (CAM)', r:'Relaciona direcciones MAC con puertos del switch'},
          {l:'VLAN', r:'Red lógica independiente dentro de un switch'},
          {l:'Puerto de acceso', r:'Pertenece a una sola VLAN y conecta un equipo final'},
          {l:'Puerto trunk', r:'Transporta varias VLAN con etiquetas 802.1Q'},
          {l:'Flooding', r:'Reenvío por todos los puertos menos el de entrada'}],
        hints:['Cada concepto tiene un rol concreto en el switching.'],
        explain:'Estos cinco términos aparecen en cualquier configuración de switches administrables.' },

      { id:'redes-5-06', type:'fill', lang:'text',
        q:'Completá la configuración Cisco para crear la VLAN 10 y asignar el puerto Fa0/1 como acceso:',
        code:`Switch(config)# vlan [[0]]\nSwitch(config-vlan)# name VENTAS\nSwitch(config)# interface fa0/1\nSwitch(config-if)# switchport mode [[1]]\nSwitch(config-if)# switchport access vlan [[2]]`,
        blanks:[
          {a:['10'], hint:'el ID de la VLAN'},
          {a:['access'], hint:'un puerto para un equipo final'},
          {a:['10'], hint:'la misma VLAN creada arriba'}],
        hints:['Para un puerto de PC, el modo es access.'],
        explain:'Se crea la VLAN, se pone el puerto en modo access y se lo asigna a la VLAN 10. Para uplinks entre switches se usa switchport mode trunk.' },

      { id:'redes-5-07', type:'steps',
        q:'Un switch de <b>24 puertos</b> tiene configuradas 3 VLAN (10, 20 y 30), cada una con 8 puertos de acceso.',
        steps:[
          { q:'¿Cuántos dominios de broadcast hay en el switch?', a:3, tol:0, unit:'',
            hint:'Cada VLAN es un dominio de broadcast.',
            explain:'Hay 3 dominios de broadcast, uno por VLAN.' },
          { q:'¿Cuántos dominios de colisión hay (un switch separa cada puerto)?', a:24, tol:0, unit:'',
            hint:'Un dominio por puerto.',
            explain:'Cada puerto del switch es su propio dominio de colisión: 24.' },
          { q:'Si no hubiera VLAN, ¿cuántos dominios de broadcast habría?', a:1, tol:0, unit:'',
            hint:'Todos los puertos comparten el mismo dominio de broadcast.',
            explain:'Sin VLAN, el switch es un único dominio de broadcast.' },
          { q:'Una PC de la VLAN 10 quiere hablar con una de la VLAN 20. ¿Qué se necesita?', choices:['Nada, el switch las comunica','Un dispositivo de capa 3 (router o switch L3)','Un hub','Otro cable UTP directo'], a:1,
            explain:'Hace falta enrutar entre VLAN con un router o un switch L3.' }],
        hints:['Switch = colisión por puerto; VLAN = broadcast por VLAN.'],
        explain:'Switch separa dominios de colisión; VLAN y routers separan dominios de broadcast.' }
    ]
},
{
    id: 'redes-6', title: 'Enrutamiento: router, rutas y NAT', level: 2,
    lesson: `
<p>Un <b>router</b> conecta redes distintas y reenvía paquetes según la <b>dirección IP de destino</b>. Para decidir consulta su <b>tabla de rutas</b>.</p>
<table>
<tr><th>Destino</th><th>Máscara</th><th>Próximo salto</th><th>Interfaz</th><th>Origen</th></tr>
<tr><td>192.168.1.0</td><td>/24</td><td>conectada</td><td>Gi0/0</td><td>C (directa)</td></tr>
<tr><td>192.168.2.0</td><td>/24</td><td>10.0.0.2</td><td>Gi0/1</td><td>S (estática)</td></tr>
<tr><td>172.16.0.0</td><td>/16</td><td>10.0.0.6</td><td>Gi0/1</td><td>O (OSPF)</td></tr>
<tr><td>0.0.0.0</td><td>/0</td><td>200.45.10.1</td><td>Gi0/2</td><td>S* (ruta por defecto)</td></tr>
</table>
<p><b>Regla de decisión:</b> si varias rutas coinciden, gana la de <b>prefijo más largo</b> (longest prefix match). La ruta 0.0.0.0/0 coincide con todo, pero con el prefijo más corto posible: es el último recurso.</p>
<p><b>Gateway por defecto (puerta de enlace):</b> es la IP del router en la LAN. Un host la usa para enviar todo lo que no está en su misma red. Para saber si el destino es local, el host compara su red (IP AND máscara) con la del destino.</p>
<p><b>Rutas estáticas vs dinámicas:</b></p>
<ul>
<li><b>Estática:</b> la carga el administrador. Simple y predecible, pero no se adapta a caídas.</li>
<li><b>RIP</b> (vector distancia): mide la distancia en <i>saltos</i>, máximo 15 (16 = inalcanzable). Sencillo, para redes chicas, converge lento.</li>
<li><b>OSPF</b> (estado de enlace): cada router conoce el mapa completo y calcula el camino de menor <i>costo</i> (según ancho de banda). Escala bien, usa áreas, converge rápido.</li>
</ul>
<p><b>NAT</b> (Network Address Translation): traduce IP privadas a una pública. La variante más usada, <b>PAT</b> (NAT overload), permite que muchas PC compartan una sola IP pública diferenciándolas por el <b>puerto</b>. Ejemplo: 192.168.1.10:51000 sale como 200.45.10.5:40001, y el router recuerda la correspondencia para devolver la respuesta.</p>`,
    exercises: [
      { id:'redes-6-01', type:'mc', multi:false,
        q:'Un router tiene las rutas <code>10.0.0.0/8</code>, <code>10.1.0.0/16</code>, <code>10.1.1.0/24</code> y <code>0.0.0.0/0</code>. Llega un paquete para <code>10.1.1.50</code>. ¿Qué ruta usa?',
        options:[
          {t:'10.0.0.0/8', ok:false, why:'Coincide, pero no es la más específica.'},
          {t:'10.1.0.0/16', ok:false, why:'También coincide, pero hay una con prefijo más largo.'},
          {t:'10.1.1.0/24', ok:true, why:'Es la que coincide con el prefijo más largo (/24).'},
          {t:'0.0.0.0/0', ok:false, why:'La ruta por defecto solo se usa si no coincide ninguna otra.'}],
        hints:['Mirá cuáles contienen a 10.1.1.50 y elegí la más específica.'],
        explain:'Longest prefix match: entre todas las rutas que coinciden, gana la de máscara más larga. Acá /24.' },

      { id:'redes-6-02', type:'steps',
        q:'¿El destino es local o hay que enviar al gateway? Datos al azar con máscara /24.',
        gen:(R)=>{
          const same = R.pick([true, false]);
          const a = R.int(10, 100);
          const b = R.int(110, 200);
          const netA = R.int(1, 50);
          const netB = same ? netA : netA + 1;
          return {
            q: `El host A tiene la IP <code>192.168.${netA}.${a}/24</code> y quiere enviar un paquete al host B, <code>192.168.${netB}.${b}</code>. Su gateway es <code>192.168.${netA}.1</code>.`,
            steps: [
              { q:'¿Cuál es el tercer octeto de la red del host A?', a: netA, tol: 0, unit:'',
                hint:'Con /24 la red se define por los tres primeros octetos.',
                explain:`Red de A: 192.168.${netA}.0/24.` },
              { q:'¿Cuál es el tercer octeto de la red del host B (con la misma máscara)?', a: netB, tol: 0, unit:'',
                hint:'Mismo método.',
                explain:`Red de B: 192.168.${netB}.0/24.` },
              { q:'¿El host A le entrega el paquete directamente a B o al gateway?', choices:['Directo a B (misma red)','Al gateway (otra red)'], a: same ? 0 : 1,
                explain: same ? 'Ambos están en la misma red: el host resuelve la MAC de B con ARP y le envía directo.' : 'Son redes distintas: el host manda el paquete al gateway por defecto para que el router lo reenvíe.' }
            ]
          };
        },
        hints:['Calculá IP AND máscara para ambos y compará.'],
        explain:'Si la red de origen y destino coinciden, la comunicación es local. Si no, el host envía al gateway por defecto.' },

      { id:'redes-6-03', type:'classify',
        q:'Clasificá cada característica según el protocolo de enrutamiento:',
        cats:['RIP','OSPF'],
        items:[
          {t:'Usa la cantidad de saltos como métrica', c:0, why:'RIP mide distancia en saltos.'},
          {t:'Máximo de 15 saltos', c:0, why:'En RIP, 16 es inalcanzable.'},
          {t:'Cada router construye el mapa de la red (estado de enlace)', c:1, why:'OSPF intercambia LSA y arma una base de datos de topología.'},
          {t:'Calcula el camino de menor costo según el ancho de banda', c:1, why:'El costo de OSPF se basa en el ancho de banda de la interfaz.'},
          {t:'Se organiza en áreas para escalar', c:1, why:'OSPF usa áreas (área 0 como backbone).'},
          {t:'Apto para redes chicas y simples', c:0, why:'RIP es sencillo pero no escala.'}],
        hints:['RIP: vector distancia en saltos. OSPF: estado de enlace con costos.'],
        explain:'RIP para entornos simples, OSPF para redes medianas y grandes que necesitan convergencia rápida.' },

      { id:'redes-6-04', type:'tf', q:'Marcá V o F:',
        statements:[
          {t:'El gateway por defecto de un host es la IP del router en su misma red.', ok:true, why:'El host le envía todo lo que va a otras redes.'},
          {t:'Con NAT/PAT, varias PC con IP privada pueden salir a Internet con una sola IP pública.', ok:true, why:'PAT las distingue por puertos.'},
          {t:'La ruta 0.0.0.0/0 se usa antes que cualquier otra porque coincide con todo.', ok:false, why:'Al tener el prefijo más corto, se usa solo cuando ninguna otra ruta coincide.'},
          {t:'Un router reenvía los broadcast hacia otras redes por defecto.', ok:false, why:'Los routers no reenvían broadcasts: delimitan dominios de broadcast.'}],
        hints:['Recordá longest prefix match y qué separa dominios de broadcast.'],
        explain:'El router delimita el dominio de broadcast, usa la ruta más específica y la ruta por defecto es el último recurso.' },

      { id:'redes-6-05', type:'order', lang:'text',
        q:'Ordená lo que ocurre cuando un paquete pasa por un router:',
        lines:['El router recibe la trama y la desencapsula hasta el paquete IP','Consulta la IP de destino en la tabla de rutas','Elige la ruta de prefijo más largo','Decrementa el TTL del paquete','Encapsula el paquete en una nueva trama y lo reenvía por la interfaz de salida'],
        distractors:['Reenvía la trama original sin modificarla'],
        hints:['La trama original se descarta en cada salto; el paquete IP se conserva.'],
        explain:'En cada salto se cambian las MAC de la trama pero el paquete IP mantiene origen y destino (salvo NAT), y el TTL baja en 1.' },

      { id:'redes-6-06', type:'fill', lang:'text',
        q:'Completá la ruta por defecto y la ruta estática en un router Cisco:',
        code:`Router(config)# ip route [[0]] 0.0.0.0 200.45.10.1\nRouter(config)# ip route 192.168.2.0 [[1]] 10.0.0.2`,
        blanks:[
          {a:['0.0.0.0'], hint:'la red de destino "todo"'},
          {a:['255.255.255.0'], hint:'la máscara de un /24'}],
        hints:['Ruta por defecto: red 0.0.0.0 y máscara 0.0.0.0. La segunda requiere la máscara de 192.168.2.0/24.'],
        explain:'ip route <red> <máscara> <próximo salto>. La ruta por defecto es ip route 0.0.0.0 0.0.0.0 <gateway>.' },

      { id:'redes-6-07', type:'match',
        q:'Unir cada término con su significado:',
        pairs:[
          {l:'Gateway por defecto', r:'IP del router por donde el host sale a otras redes'},
          {l:'PAT', r:'Traducción de varias IP privadas a una pública usando puertos'},
          {l:'TTL', r:'Contador que baja en cada salto y evita bucles'},
          {l:'Ruta estática', r:'Cargada manualmente por el administrador'},
          {l:'OSPF', r:'Protocolo de estado de enlace que elige el camino de menor costo'}],
        hints:['Pensá cada término en el contexto de un router.'],
        explain:'Si el TTL llega a 0, el router descarta el paquete e informa con ICMP "tiempo excedido", que es lo que aprovecha tracert.' }
    ]
},
{
    id: 'redes-7', title: 'Servicios de red: DNS, DHCP, HTTP y puertos', level: 2,
    lesson: `
<p><b>DNS</b> (Domain Name System) traduce nombres a direcciones IP. Es una base distribuida y <b>jerárquica</b>: raíz (.), dominios de primer nivel (.com, .ar), dominios de segundo nivel (utn.edu.ar) y hosts (www). Una consulta recorre: resolver local → servidores raíz → TLD → servidor autoritativo del dominio. Los resolvers guardan respuestas en caché según el <b>TTL</b>.</p>
<table>
<tr><th>Registro</th><th>Función</th><th>Ejemplo</th></tr>
<tr><td><b>A</b></td><td>Nombre → IPv4</td><td>www.ejemplo.com → 200.1.2.3</td></tr>
<tr><td><b>AAAA</b></td><td>Nombre → IPv6</td><td>www.ejemplo.com → 2001:db8::10</td></tr>
<tr><td><b>MX</b></td><td>Servidor de correo del dominio</td><td>ejemplo.com → 10 mail.ejemplo.com</td></tr>
<tr><td><b>CNAME</b></td><td>Alias de otro nombre</td><td>ftp.ejemplo.com → www.ejemplo.com</td></tr>
<tr><td><b>NS</b></td><td>Servidor de nombres autoritativo</td><td>ejemplo.com → ns1.ejemplo.com</td></tr>
</table>
<p><b>DHCP</b> entrega configuración IP automáticamente (IP, máscara, gateway, DNS) por un tiempo determinado (<i>lease</i>). Usa UDP puertos 67 (servidor) y 68 (cliente). Su proceso es <b>DORA</b>:</p>
<ol>
<li><b>Discover:</b> el cliente grita por broadcast "¿hay algún servidor DHCP?".</li>
<li><b>Offer:</b> el servidor ofrece una IP (ej. 192.168.1.101).</li>
<li><b>Request:</b> el cliente pide formalmente esa IP.</li>
<li><b>Acknowledge:</b> el servidor confirma y registra el lease.</li>
</ol>
<p><b>HTTP</b> es el protocolo de la web (pedido/respuesta, sin cifrar). <b>HTTPS</b> es HTTP sobre <b>TLS</b>: cifra y autentica con certificados. Códigos de estado: 200 OK, 301 redirección, 404 no encontrado, 500 error del servidor.</p>
<p><b>Puertos comunes:</b></p>
<table>
<tr><th>Puerto</th><th>Servicio</th><th>Transporte</th></tr>
<tr><td>22</td><td>SSH (administración remota segura)</td><td>TCP</td></tr>
<tr><td>25</td><td>SMTP (envío de correo)</td><td>TCP</td></tr>
<tr><td>53</td><td>DNS</td><td>UDP (consultas) y TCP</td></tr>
<tr><td>80</td><td>HTTP</td><td>TCP</td></tr>
<tr><td>443</td><td>HTTPS</td><td>TCP</td></tr>
</table>`,
    exercises: [
      { id:'redes-7-01', type:'order', lang:'text',
        q:'Ordená el proceso <b>DORA</b> de DHCP:',
        lines:['Discover: el cliente envía un broadcast buscando un servidor DHCP','Offer: el servidor ofrece una dirección IP disponible','Request: el cliente solicita formalmente la IP ofrecida','Acknowledge: el servidor confirma el lease'],
        distractors:['Renew: el cliente devuelve la IP al servidor antes de recibirla'],
        hints:['Las iniciales forman la palabra DORA.'],
        explain:'Discover, Offer, Request, Acknowledge. Los dos primeros mensajes del cliente se mandan por broadcast porque todavía no tiene IP.' },

      { id:'redes-7-02', type:'classify',
        q:'Clasificá cada puerto según el servicio que normalmente lo usa:',
        cats:['Web','Correo','Administración remota','Resolución de nombres'],
        items:[
          {t:'80', c:0, why:'HTTP.'},
          {t:'443', c:0, why:'HTTPS.'},
          {t:'25', c:1, why:'SMTP: envío de correo.'},
          {t:'110', c:1, why:'POP3: descarga de correo.'},
          {t:'22', c:2, why:'SSH: consola remota segura.'},
          {t:'3389', c:2, why:'RDP: escritorio remoto de Windows.'},
          {t:'53', c:3, why:'DNS.'}],
        hints:['Memorizá 22, 25, 53, 80 y 443; los demás se deducen.'],
        explain:'Puertos bien conocidos: 22 SSH, 25 SMTP, 53 DNS, 80 HTTP, 110 POP3, 443 HTTPS, 3389 RDP.' },

      { id:'redes-7-03', type:'match',
        q:'Unir cada registro DNS con su función:',
        pairs:[
          {l:'A', r:'Asocia un nombre a una dirección IPv4'},
          {l:'AAAA', r:'Asocia un nombre a una dirección IPv6'},
          {l:'MX', r:'Indica el servidor de correo de un dominio'},
          {l:'CNAME', r:'Define un alias que apunta a otro nombre'},
          {l:'NS', r:'Indica los servidores de nombres autoritativos'}],
        hints:['La A es de "address", AAAA son 4 veces más bits.'],
        explain:'AAAA se llama "quad A" por tener 128 bits (4 veces los 32 de IPv4).' },

      { id:'redes-7-04', type:'fill', lang:'text',
        q:'Completá estas entradas de una zona DNS:',
        code:`www      IN  [[0]]      200.1.2.3\nftp      IN  [[1]]      www.ejemplo.com.\n@        IN  [[2]]      10 mail.ejemplo.com.\nipv6     IN  [[3]]   2001:db8::10`,
        blanks:[
          {a:['A'], hint:'nombre a IPv4'},
          {a:['CNAME'], hint:'alias'},
          {a:['MX'], hint:'correo'},
          {a:['AAAA'], hint:'nombre a IPv6'}],
        hints:['Fijate a qué apunta cada registro: IP, otro nombre, servidor de correo o IPv6.'],
        explain:'A para IPv4, CNAME para alias, MX para el correo (el número es la prioridad) y AAAA para IPv6.' },

      { id:'redes-7-05', type:'mc', multi:false,
        q:'¿Por qué el primer mensaje de DHCP (Discover) se envía por <b>broadcast</b>?',
        options:[
          {t:'Porque el cliente todavía no tiene IP ni conoce la del servidor DHCP.', ok:true, why:'Sin IP propia ni dirección del servidor, usa 0.0.0.0 como origen y 255.255.255.255 como destino.'},
          {t:'Porque DHCP solo funciona con broadcast.', ok:false, why:'Más adelante puede usar unicast (por ejemplo para renovar el lease).'},
          {t:'Porque los routers lo necesitan para aprender la red.', ok:false, why:'Es una comunicación entre cliente y servidor DHCP.'},
          {t:'Para cifrar la comunicación.', ok:false, why:'El broadcast no cifra nada.'}],
        hints:['Pensá qué sabe el cliente al arrancar.'],
        explain:'El cliente no tiene IP ni conoce al servidor, por eso anuncia su pedido a todos. Si hay routers de por medio, hace falta un DHCP relay (ip helper-address).' },

      { id:'redes-7-06', type:'tf', q:'Marcá V o F:',
        statements:[
          {t:'HTTPS usa por defecto el puerto 443 y cifra el tráfico con TLS.', ok:true, why:'Es HTTP sobre TLS.'},
          {t:'DNS usa el puerto 25.', ok:false, why:'El 25 es SMTP; DNS usa el 53.'},
          {t:'Un registro CNAME apunta a una dirección IP.', ok:false, why:'Un CNAME apunta a otro nombre, no a una IP; para IP se usan A o AAAA.'},
          {t:'El servidor DNS autoritativo es el que tiene la información oficial de un dominio.', ok:true, why:'Los resolvers consultan en cadena hasta llegar a él.'}],
        hints:['Repasá la tabla de puertos y de registros.'],
        explain:'DNS 53, SMTP 25, HTTP 80, HTTPS 443, SSH 22. CNAME es alias entre nombres.' },

      { id:'redes-7-07', type:'steps',
        q:'Un servidor DHCP tiene el pool de direcciones desde <code>192.168.1.100</code> hasta <code>192.168.1.150</code> (ambas incluidas) con máscara /24 y gateway 192.168.1.1.',
        steps:[
          { q:'¿Cuántas direcciones puede repartir el pool?', a:51, tol:0, unit:'IPs',
            hint:'150 - 100 + 1, porque ambos extremos están incluidos.',
            explain:'150 - 100 + 1 = 51 direcciones.' },
          { q:'¿Cuántos mensajes tiene el proceso DORA?', a:4, tol:0, unit:'',
            hint:'Discover, Offer, Request, Acknowledge.',
            explain:'Son 4 mensajes.' },
          { q:'¿Qué puerto UDP usa el servidor DHCP?', a:67, tol:0, unit:'',
            hint:'El cliente usa el 68.',
            explain:'El servidor escucha en el 67 y el cliente en el 68.' },
          { q:'La 52da PC pide una IP y el pool está agotado. ¿Qué sucede?', choices:['Recibe la IP 192.168.1.151','Recibe una IP de otro rango sin que nadie lo configure','No recibe oferta y queda sin IP válida (o con APIPA 169.254.x.x)','El router le asigna una'], a:2,
            explain:'Sin direcciones libres el servidor no puede ofrecer; el cliente se autoasigna una APIPA 169.254.x.x y no tiene conectividad fuera de su LAN.' }],
        hints:['Para contar un rango inclusivo: fin - inicio + 1.'],
        explain:'Dimensionar bien el pool y los tiempos de lease evita quedarse sin direcciones.' }
    ]
},
{
    id: 'redes-8', title: 'Diagnóstico y troubleshooting (integrador)', level: 3,
    lesson: `
<p>Cuando algo no funciona, conviene seguir un método. El <b>método por capas</b> recorre el modelo OSI de abajo hacia arriba (o de arriba hacia abajo, o dividiendo a la mitad) para aislar la falla.</p>
<table>
<tr><th>Herramienta</th><th>Para qué sirve</th><th>Ejemplo</th></tr>
<tr><td><code>ipconfig</code> (Windows) / <code>ifconfig</code> o <code>ip a</code> (Linux)</td><td>Ver IP, máscara, gateway y DNS locales</td><td><code>ipconfig /all</code></td></tr>
<tr><td><code>ping</code></td><td>Probar conectividad con ICMP y medir latencia</td><td><code>ping 127.0.0.1</code>, <code>ping 192.168.1.1</code>, <code>ping 8.8.8.8</code></td></tr>
<tr><td><code>tracert</code> (Windows) / <code>traceroute</code> (Linux)</td><td>Ver cada router del camino</td><td><code>tracert www.ejemplo.com</code></td></tr>
<tr><td><code>nslookup</code> / <code>dig</code></td><td>Consultar DNS</td><td><code>nslookup www.ejemplo.com</code></td></tr>
<tr><td><code>netstat</code></td><td>Ver conexiones y puertos en escucha</td><td><code>netstat -an</code></td></tr>
<tr><td><code>arp -a</code></td><td>Ver tabla ARP (IP ↔ MAC)</td><td><code>arp -a</code></td></tr>
</table>
<p><b>Secuencia de pings típica (de adentro hacia afuera):</b></p>
<ol>
<li><code>ping 127.0.0.1</code> → prueba la pila TCP/IP de tu propia PC.</li>
<li><code>ping</code> a tu propia IP → prueba la placa de red.</li>
<li><code>ping</code> al gateway (192.168.1.1) → prueba la LAN.</li>
<li><code>ping 8.8.8.8</code> → prueba la salida a Internet por IP.</li>
<li><code>ping www.google.com</code> → prueba, además, la resolución DNS.</li>
</ol>
<p><b>Síntomas frecuentes:</b> sin cable o enlace caído (capa 1); IP 169.254.x.x (DHCP no respondió); IP duplicada o máscara/gateway mal puestos (capa 3); anda por IP pero no por nombre (DNS); anda ping pero no la web (firewall o servicio caído en capas 4 a 7).</p>
<p><b>Escenario de oficina:</b> red 192.168.20.0/24 con tres sectores: Ventas (50 equipos), Administración (25) y Soporte (10). Se asignan subredes de tamaño decreciente (VLSM): Ventas 192.168.20.0/26, Administración 192.168.20.64/27 y Soporte 192.168.20.96/28.</p>`,
    exercises: [
      { id:'redes-8-01', type:'match',
        q:'Unir cada comando con su uso:',
        pairs:[
          {l:'ping', r:'Verifica conectividad y mide latencia con ICMP'},
          {l:'tracert', r:'Muestra los routers (saltos) hasta el destino'},
          {l:'ipconfig /all', r:'Muestra IP, máscara, gateway, DNS y MAC locales'},
          {l:'nslookup', r:'Consulta al servidor DNS'},
          {l:'netstat -an', r:'Lista conexiones y puertos en escucha'}],
        hints:['El nombre de cada comando sugiere su función.'],
        explain:'Son las cinco herramientas básicas de diagnóstico que se piden en cualquier parcial.' },

      { id:'redes-8-02', type:'order', lang:'text',
        q:'Ordená un diagnóstico de conectividad de adentro hacia afuera:',
        lines:['Verificar el cable y las luces de enlace (capa 1)','ipconfig: comprobar IP, máscara y gateway','ping 127.0.0.1 para probar la pila TCP/IP local','ping al gateway para probar la LAN','ping 8.8.8.8 para probar la salida a Internet','ping www.google.com para probar el DNS'],
        distractors:['Reinstalar el sistema operativo'],
        hints:['Se empieza por lo físico y se va alejando de la PC.'],
        explain:'Con este orden se aisla en qué tramo está la falla: física, configuración, LAN, Internet o DNS.' },

      { id:'redes-8-03', type:'mc', multi:false,
        q:'Una PC puede hacer <code>ping 8.8.8.8</code> con éxito pero no abre <code>www.google.com</code>. ¿Cuál es la causa más probable?',
        options:[
          {t:'Cable desconectado.', ok:false, why:'Si el ping a 8.8.8.8 funciona, la capa física y la salida a Internet están bien.'},
          {t:'El gateway por defecto está mal configurado.', ok:false, why:'Con gateway incorrecto no llegaría ni a 8.8.8.8.'},
          {t:'Falla en la resolución de nombres (DNS).', ok:true, why:'Anda por IP pero no por nombre: el servidor DNS configurado no responde o está mal.'},
          {t:'La máscara de subred es incorrecta.', ok:false, why:'Una máscara errónea afectaría la comunicación con otras redes, y el ping a 8.8.8.8 anduvo.'}],
        hints:['Si por IP anda, el problema está en la traducción de nombres.'],
        explain:'Se confirma con nslookup www.google.com. Solución: corregir el DNS (por ejemplo usar 8.8.8.8 o el del proveedor).' },

      { id:'redes-8-04', type:'classify',
        q:'Clasificá cada síntoma según la capa donde conviene buscar la causa:',
        cats:['Física (capa 1)','Red / IP (capa 3)','Servicios / DNS (capas 4 a 7)'],
        items:[
          {t:'Sin luz de enlace en la placa de red', c:0, why:'Típico de cable o puerto defectuoso.'},
          {t:'La PC tiene IP 169.254.8.12', c:1, why:'APIPA: no recibió configuración IP.'},
          {t:'Ping al gateway falla por tener máscara y gateway mal puestos', c:1, why:'Configuración IP incorrecta.'},
          {t:'Funciona ping a 8.8.8.8 pero no a google.com', c:2, why:'Falla de resolución de nombres.'},
          {t:'Cable UTP cortado por una puerta', c:0, why:'Daño físico.'},
          {t:'El navegador no carga una web, pero hace ping a su IP', c:2, why:'Servicio caído o bloqueado por firewall.'}],
        hints:['Según donde se ubique la causa en el modelo.'],
        explain:'Este razonamiento por capas ahorra tiempo: primero lo físico, después la IP y por último los servicios.' },

      { id:'redes-8-05', type:'fill', lang:'text',
        q:'Completá los comandos de diagnóstico:',
        code:`C:\\> [[0]] 127.0.0.1\nC:\\> [[1]] /all\nC:\\> [[2]] www.ejemplo.com\nC:\\> [[3]] www.ejemplo.com`,
        blanks:[
          {a:['ping'], hint:'prueba la pila TCP/IP local'},
          {a:['ipconfig'], hint:'muestra la configuración IP en Windows'},
          {a:['nslookup'], hint:'consulta DNS'},
          {a:['tracert'], hint:'rastrea los saltos en Windows'}],
        hints:['Usá el nombre de cada herramienta de la tabla.'],
        explain:'ping, ipconfig /all, nslookup y tracert son los comandos básicos en Windows. En Linux: ifconfig o ip a, y traceroute.' },

      { id:'redes-8-06', type:'tf', q:'Marcá V o F:',
        statements:[
          {t:'Si ping 127.0.0.1 falla, el problema está en la pila TCP/IP del propio equipo y no en la red.', ok:true, why:'La dirección loopback no sale a la red; prueba el software local.'},
          {t:'tracert muestra los routers por los que pasa el paquete, usando el TTL.', ok:true, why:'Envía paquetes con TTL creciente y registra quién responde "tiempo excedido".'},
          {t:'Una IP 169.254.x.x indica que el DHCP asignó la configuración correctamente.', ok:false, why:'Es APIPA: el equipo no pudo contactar al servidor DHCP.'},
          {t:'netstat -an permite ver qué puertos están escuchando en el equipo.', ok:true, why:'Lista conexiones y puertos en estado LISTENING.'}],
        hints:['Cada afirmación remite a una herramienta específica.'],
        explain:'Conocer qué prueba cada herramienta permite elegir la correcta para aislar la falla.' },

      { id:'redes-8-07', type:'steps',
        q:'Integrador de oficina. Se subnetea <code>192.168.20.0/24</code> para tres sectores: <b>Ventas</b> (50 equipos), <b>Administración</b> (25) y <b>Soporte</b> (10). Asignación: Ventas 192.168.20.0/26, Administración 192.168.20.64/27, Soporte 192.168.20.96/28.',
        steps:[
          { q:'¿Cuántos hosts útiles tiene la subred de Ventas (/26)?', a:62, tol:0, unit:'hosts',
            hint:'2^6 - 2.',
            explain:'Bloque 64 menos 2 = 62, alcanza para 50 equipos.' },
          { q:'¿Cuántos hosts útiles tiene la subred de Administración (/27)?', a:30, tol:0, unit:'hosts',
            hint:'2^5 - 2.',
            explain:'Bloque 32 menos 2 = 30, alcanza para 25 equipos.' },
          { q:'¿Cuántos hosts útiles tiene la subred de Soporte (/28)?', a:14, tol:0, unit:'hosts',
            hint:'2^4 - 2.',
            explain:'Bloque 16 menos 2 = 14, alcanza para 10 equipos.' },
          { q:'¿Cuál es el último octeto del broadcast de Administración (192.168.20.64/27)?', a:95, tol:0, unit:'',
            hint:'64 + 32 - 1.',
            explain:'64 + 32 - 1 = 95. Rango útil: .65 a .94.' },
          { q:'¿Cuál es el último octeto del broadcast de Soporte (192.168.20.96/28)?', a:111, tol:0, unit:'',
            hint:'96 + 16 - 1.',
            explain:'96 + 16 - 1 = 111. Rango útil: .97 a .110.' },
          { q:'Un equipo de Soporte tiene la IP 192.168.20.100/28. ¿Cuál es el último octeto de su dirección de red?', a:96, tol:0, unit:'',
            hint:'Múltiplos de 16: 96, 112...',
            explain:'100 está en el bloque 96-111, red 192.168.20.96.' }],
        hints:['Cada subred: bloque = 2^(32 - prefijo); broadcast = red + bloque - 1.'],
        explain:'VLSM permite ajustar el tamaño de cada subred a su necesidad y desperdiciar menos direcciones que usando un único prefijo para todas.' },

      { id:'redes-8-08', type:'mc', multi:true,
        q:'En la oficina, una PC de Soporte no consigue acceso a Internet. Muestra IP <code>169.254.31.9</code>. ¿Qué acciones tienen sentido? (marcá todas las correctas)',
        options:[
          {t:'Revisar que el cable y el puerto del switch tengan enlace.', ok:true, why:'Si no hay enlace, el cliente ni siquiera llega al servidor DHCP.'},
          {t:'Verificar que el servidor DHCP esté activo y tenga direcciones libres en el pool.', ok:true, why:'La IP APIPA indica que no hubo oferta de DHCP.'},
          {t:'Comprobar que el puerto esté en la VLAN correcta (o que haya relay DHCP).', ok:true, why:'Si el puerto está en otra VLAN, el Discover no llega al servidor.'},
          {t:'Cambiar la IP manualmente a 169.254.31.10 en la PC.', ok:false, why:'Es otra dirección APIPA: sigue sin gateway ni salida.'},
          {t:'Cambiar el registro MX del dominio.', ok:false, why:'El MX es del correo y no tiene relación con la asignación de IP.'}],
        hints:['Una 169.254.x.x es el síntoma de que falló DHCP.', 'Pensá desde la capa física hacia el servidor.'],
        explain:'Método por capas: enlace físico, VLAN del puerto, servidor DHCP disponible. Una vez que recibe IP del rango de Soporte se confirma con ipconfig y ping al gateway.' }
    ]
}
  ],
  exam: {
    title: 'Simulacro de Redes y Comunicaciones',
    minutes: 40,
    pick: 12,
    types: ['mc','tf','fill','order','classify','match','steps'],
    note: 'Mezcla de teoría (modelo OSI, protocolos, puertos, switching y routing) y cálculo (subnetting y direccionamiento). Practicá el subnetting a mano: red, broadcast y rango útil.'
  }
});
