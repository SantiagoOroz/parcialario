/* Guía de lectura completa: Redes y Comunicaciones (modelos, direccionamiento, subnetting, switching, routing, servicios y diagnóstico) */
UTN.addGuide('redes', [
  {
    id: 'g-redes-1',
    title: 'Qué es una red: alcance, topologías y medios',
    html: `
<p>Una <b>red de computadoras</b> es un conjunto de dispositivos (PC, impresoras, servidores, celulares, routers) conectados para compartir información y recursos. Para no confundirte en el parcial, separá tres ideas que suelen mezclarse: el <b>alcance</b> geográfico, la <b>topología</b> (cómo se conectan los nodos) y el <b>medio</b> por el que viaja la señal.</p>
<h3>Clasificación por alcance</h3>
<table><thead><tr><th>Tipo</th><th>Alcance</th><th>Ejemplo</th></tr></thead><tbody>
<tr><td><b>PAN</b></td><td>Pocos metros, uso personal</td><td>Celular con auriculares Bluetooth</td></tr>
<tr><td><b>LAN</b> (Local Area Network)</td><td>Un edificio, una oficina o una casa</td><td>La red de un laboratorio</td></tr>
<tr><td><b>MAN</b> (Metropolitan Area Network)</td><td>Una ciudad o un campus extenso</td><td>Fibra que une sedes de un mismo municipio</td></tr>
<tr><td><b>WAN</b> (Wide Area Network)</td><td>Países o continentes</td><td>Internet, enlaces entre sucursales lejanas</td></tr>
</tbody></table>
<h3>Topologías</h3>
<ul>
<li><b>Bus</b>: todos los nodos comparten un cable troncal común. Hoy casi no se usa.</li>
<li><b>Anillo</b>: cada nodo se conecta con el siguiente y forma un círculo.</li>
<li><b>Estrella</b>: todos se conectan a un dispositivo central (switch). Es la más usada en LAN. Si falla el cable de una PC, cae solo esa PC; si falla el switch central, cae toda la red, porque es el <i>punto único de falla</i>.</li>
<li><b>Malla</b>: cada nodo tiene enlaces con varios otros. En una <b>malla completa</b> de n nodos hay n(n-1)/2 enlaces. Ejemplo: 5 nodos = 5 × 4 ÷ 2 = 10 enlaces; 8 nodos = 8 × 7 ÷ 2 = 28 enlaces. Crece muy rápido, por eso en la práctica se usan mallas parciales.</li>
<li><b>Árbol</b>: varias estrellas conectadas de forma jerárquica.</li>
</ul>
<h3>Medios de transmisión</h3>
<ul>
<li><b>Par trenzado UTP</b> (cobre): categorías 5e y 6, conector RJ-45. En Ethernet el límite es de <b>100 m por tramo</b>.</li>
<li><b>Fibra óptica</b>: transmite luz, es inmune a la interferencia electromagnética y llega a kilómetros. La <i>monomodo</i> sirve para larga distancia; la <i>multimodo</i>, para distancias cortas.</li>
<li><b>Wi-Fi</b> (IEEE 802.11): inalámbrico, cómodo, pero más expuesto a interferencias y a escuchas si no se cifra.</li>
</ul>
<h3>Trampas de parcial</h3>
<ul>
<li>El alcance no define la topología: una WAN puede tener cualquier forma de conexión.</li>
<li>"Malla completa" (n(n-1)/2 enlaces) no es lo mismo que "malla parcial" (solo algunos enlaces redundantes).</li>
<li>Un UTP de 300 m <b>no</b> cumple Ethernet: hay que usar fibra o equipos intermedios.</li>
</ul>
`
  },
  {
    id: 'g-redes-2',
    title: 'Cableado UTP: normas T568A y T568B, cable directo y cruzado',
    html: `
<p>Un cable UTP tiene <b>4 pares trenzados</b> (8 hilos). Para que el conector RJ-45 se entienda con otro equipo, los hilos tienen que estar en un orden fijo. Hay dos normas, <b>T568A</b> y <b>T568B</b>. Miralas con la ficha en la mano, con la traba hacia abajo y los pines numerados del 1 al 8 de izquierda a derecha.</p>
<table><thead><tr><th>Pin</th><th>T568B</th><th>T568A</th></tr></thead><tbody>
<tr><td>1</td><td>blanco/naranja</td><td>blanco/verde</td></tr>
<tr><td>2</td><td>naranja</td><td>verde</td></tr>
<tr><td>3</td><td>blanco/verde</td><td>blanco/naranja</td></tr>
<tr><td>4</td><td>azul</td><td>azul</td></tr>
<tr><td>5</td><td>blanco/azul</td><td>blanco/azul</td></tr>
<tr><td>6</td><td>verde</td><td>naranja</td></tr>
<tr><td>7</td><td>blanco/marrón</td><td>blanco/marrón</td></tr>
<tr><td>8</td><td>marrón</td><td>marrón</td></tr>
</tbody></table>
<p>Lo único que cambia entre A y B es el intercambio de los pares verde y naranja. Para memorizar la B, pensá: cada color liso va justo después de su par blanco, salvo el azul, que es el par del centro (pines 4 y 5).</p>
<h3>Directo o cruzado</h3>
<ul>
<li><b>Cable directo</b>: la misma norma en los dos extremos (B-B). Se usa para conectar <i>equipos distintos</i>, por ejemplo PC con switch o router con switch.</li>
<li><b>Cable cruzado</b>: A en un extremo y B en el otro. Se usa para conectar <i>equipos iguales</i>, por ejemplo PC con PC o switch con switch (en equipos viejos que no hacen auto-MDIX).</li>
</ul>
<table><thead><tr><th>Conexión</th><th>Cable</th></tr></thead><tbody>
<tr><td>PC - switch</td><td>Directo</td></tr>
<tr><td>Router - switch</td><td>Directo</td></tr>
<tr><td>PC - PC</td><td>Cruzado</td></tr>
<tr><td>Switch - switch (equipos viejos)</td><td>Cruzado</td></tr>
</tbody></table>
<h3>Procedimiento y errores típicos</h3>
<ol>
<li>Pelar la cubierta externa unos 2 cm.</li>
<li>Destrenzar los pares y ordenarlos según la norma elegida.</li>
<li>Emparejar los hilos y cortarlos a la misma longitud.</li>
<li>Insertarlos en el RJ-45 hasta el fondo y crimpar.</li>
<li>Probar con un tester que los 8 hilos tengan continuidad en el orden correcto.</li>
</ol>
<ul>
<li>Usar una norma en un extremo y otra distinta en el otro cuando el enunciado pide un cable directo.</li>
<li>Olvidar que el límite es 100 m por tramo.</li>
<li>Soldar los hilos al conector: no es el método del cableado UTP.</li>
</ul>
`
  },
  {
    id: 'g-redes-3',
    title: 'Modelo OSI y TCP/IP: capas, PDU y encapsulamiento',
    html: `
<p>El <b>modelo OSI</b> divide la comunicación en 7 capas. Cada capa presta un servicio a la de arriba y usa el servicio de la de abajo. El modelo <b>TCP/IP</b>, que es el que realmente usa Internet, agrupa esas capas en 4. Los parciales piden ambos y la relación entre ellos.</p>
<table><thead><tr><th>OSI</th><th>Nombre</th><th>TCP/IP</th><th>PDU</th><th>Ejemplos</th></tr></thead><tbody>
<tr><td>7</td><td>Aplicación</td><td>Aplicación</td><td>Datos</td><td>HTTP, DNS, DHCP, SMTP, FTP, SSH</td></tr>
<tr><td>6</td><td>Presentación</td><td>Aplicación</td><td>Datos</td><td>Cifrado, compresión, TLS</td></tr>
<tr><td>5</td><td>Sesión</td><td>Aplicación</td><td>Datos</td><td>Apertura y cierre de sesiones</td></tr>
<tr><td>4</td><td>Transporte</td><td>Transporte</td><td>Segmento (TCP) / Datagrama (UDP)</td><td>TCP, UDP, puertos</td></tr>
<tr><td>3</td><td>Red</td><td>Internet</td><td>Paquete</td><td>IP, ICMP, routers</td></tr>
<tr><td>2</td><td>Enlace de datos</td><td>Acceso a la red</td><td>Trama</td><td>Ethernet, MAC, switches, ARP</td></tr>
<tr><td>1</td><td>Física</td><td>Acceso a la red</td><td>Bits</td><td>Cables, señales, conectores</td></tr>
</tbody></table>
<h3>Encapsulamiento</h3>
<p>Al enviar, cada capa agrega su encabezado. Ejemplo: el navegador genera un pedido HTTP (<b>datos</b>). TCP le agrega puerto origen 51000 y destino 80, y forma un <b>segmento</b>. IP agrega las direcciones 192.168.1.10 (origen) y 200.45.10.5 (destino), y forma un <b>paquete</b>. Ethernet agrega las MAC y forma una <b>trama</b>. La capa física la convierte en <b>bits</b>. El receptor hace el camino inverso: <b>desencapsulamiento</b>.</p>
<p>Mnemotécnica de arriba hacia abajo: <i>Aplicación, Presentación, Sesión, Transporte, Red, Enlace, Física</i>.</p>
<h3>Dispositivos y capa en la que trabajan</h3>
<ul>
<li><b>Hub</b> (capa 1): repite la señal por todos sus puertos. No distingue destinos.</li>
<li><b>Switch</b> (capa 2): reenvía tramas según la MAC.</li>
<li><b>Router</b> (capa 3): reenvía paquetes según la IP de destino.</li>
<li><b>Cable</b> (capa 1): es el medio físico.</li>
</ul>
<h3>Trampas de parcial</h3>
<ul>
<li>La PDU cambia de nombre en cada capa: segmento (4), paquete (3), trama (2), bits (1). No digas "trama" para IP.</li>
<li>Presentación y sesión no existen como capas separadas en TCP/IP: caen en Aplicación.</li>
<li>Un router no decide con MAC ni con puertos. Un switch no decide con IP.</li>
</ul>
`
  },
  {
    id: 'g-redes-4',
    title: 'TCP vs UDP y protocolos por capa',
    html: `
<p>La capa de transporte (4) es donde más se pregunta en los parciales, porque hay que elegir entre dos protocolos con filosofías opuestas. <b>TCP</b> y <b>UDP</b> identifican el servicio con <b>puertos</b>, pero se comportan de forma muy distinta.</p>
<table><thead><tr><th>Característica</th><th>TCP</th><th>UDP</th></tr></thead><tbody>
<tr><td>Conexión</td><td>Orientado a conexión (establece una sesión antes de enviar datos)</td><td>Sin conexión</td></tr>
<tr><td>Confiabilidad</td><td>Garantiza la entrega: usa confirmaciones (ACK) y retransmisión</td><td>No garantiza nada: si se pierde, se pierde</td></tr>
<tr><td>Orden</td><td>Entrega los datos en orden</td><td>No asegura el orden</td></tr>
<tr><td>Sobrecarga</td><td>Encabezado más grande y más trabajo</td><td>Liviano y rápido</td></tr>
<tr><td>Uso típico</td><td>Web (HTTP/HTTPS), correo, SSH, transferencia de archivos</td><td>DNS (consultas), voz, video, streaming, DHCP</td></tr>
</tbody></table>
<p>Regla práctica: si el enunciado habla de <i>confiabilidad</i>, <i>orden</i> o <i>que no se pierda nada</i>, es TCP. Si habla de <i>velocidad</i>, <i>liviano</i> o de tiempo real (voz, video), es UDP. El error más común es decir que TCP no garantiza la entrega: esa frase describe a UDP.</p>
<h3>Puertos</h3>
<p>El puerto identifica el <i>servicio</i> dentro de un equipo. La combinación de IP y puerto identifica un proceso concreto. Los puertos bien conocidos son:</p>
<table><thead><tr><th>Puerto</th><th>Servicio</th><th>Transporte</th></tr></thead><tbody>
<tr><td>22</td><td>SSH (administración remota segura)</td><td>TCP</td></tr>
<tr><td>25</td><td>SMTP (envío de correo)</td><td>TCP</td></tr>
<tr><td>53</td><td>DNS</td><td>UDP (consultas) y TCP (respuestas grandes)</td></tr>
<tr><td>80</td><td>HTTP</td><td>TCP</td></tr>
<tr><td>110</td><td>POP3 (descarga de correo)</td><td>TCP</td></tr>
<tr><td>443</td><td>HTTPS</td><td>TCP</td></tr>
</tbody></table>
<h3>Ubicación de los protocolos</h3>
<ul>
<li><b>Aplicación</b>: HTTP, DNS, DHCP, SMTP, SSH.</li>
<li><b>Transporte</b>: TCP, UDP.</li>
<li><b>Internet (red)</b>: IP, ICMP (el <code>ping</code> usa ICMP, va encapsulado dentro de IP).</li>
<li><b>Acceso a la red</b>: Ethernet, ARP.</li>
</ul>
<h3>Trampas de parcial</h3>
<ul>
<li>DNS usa el puerto 53 en UDP para la consulta común. No usa el 25 (ese es SMTP).</li>
<li>ICMP no es TCP ni UDP: es de capa de red.</li>
<li>Un servicio puede usar TCP y UDP a la vez (DNS), así que no alcanza con "el puerto 53 = DNS" si el enunciado pregunta por el transporte.</li>
</ul>
`
  },
  {
    id: 'g-redes-5',
    title: 'Direccionamiento IPv4 e IPv6 básico',
    html: `
<p>Una dirección <b>IPv4</b> tiene <b>32 bits</b>, agrupados en 4 octetos de 8 bits, escritos en decimal con puntos: 192.168.1.10. Cada octeto va de 0 a 255. Para pasar un octeto a decimal se suman los pesos de los bits en 1, que son <code>128 64 32 16 8 4 2 1</code>.</p>
<p>Ejemplos: 11000000 = 128 + 64 = <b>192</b>. 00001010 = 8 + 2 = <b>10</b>. 11111111 = <b>255</b>. 00000000 = <b>0</b>.</p>
<h3>Clases históricas</h3>
<table><thead><tr><th>Clase</th><th>Primer octeto</th><th>Máscara por defecto</th><th>Hosts (aprox.)</th><th>Uso</th></tr></thead><tbody>
<tr><td>A</td><td>1 a 126</td><td>255.0.0.0 (/8)</td><td>16.777.214</td><td>Redes enormes</td></tr>
<tr><td>B</td><td>128 a 191</td><td>255.255.0.0 (/16)</td><td>65.534</td><td>Redes medianas</td></tr>
<tr><td>C</td><td>192 a 223</td><td>255.255.255.0 (/24)</td><td>254</td><td>Redes chicas</td></tr>
<tr><td>D</td><td>224 a 239</td><td>-</td><td>-</td><td>Multicast</td></tr>
<tr><td>E</td><td>240 a 255</td><td>-</td><td>-</td><td>Experimental</td></tr>
</tbody></table>
<p>Las clases son históricas. Hoy se usa direccionamiento sin clases (CIDR), donde la máscara o el prefijo define la red, sin importar el primer octeto. Igual, en el parcial suele pedirse la clase por defecto, así que conviene memorizar los rangos.</p>
<h3>Direcciones privadas y especiales</h3>
<ul>
<li><b>Privadas</b> (RFC 1918, no se enrutan en Internet): <code>10.0.0.0/8</code>, <code>172.16.0.0</code> a <code>172.31.255.255</code> (/12) y <code>192.168.0.0/16</code>.</li>
<li><b>Loopback</b>: <code>127.0.0.0/8</code>. La 127.0.0.1 es la propia máquina.</li>
<li><b>APIPA</b>: <code>169.254.0.0/16</code>. Una PC que no obtuvo configuración por DHCP se autoasigna una de estas. Si ves una 169.254.x.x, el DHCP falló.</li>
</ul>
<p>Para clasificar una IP pública o privada, mirá el primer par de octetos y compará con los rangos. Ejemplo: 172.20.5.1 es privada porque 172.20 cae dentro de 172.16 a 172.31. En cambio 172.32.0.1 es pública.</p>
<h3>IPv6</h3>
<p><b>IPv6</b> tiene <b>128 bits</b>, en 8 grupos de 4 dígitos hexadecimales separados por dos puntos. Resuelve el agotamiento de IPv4 (unos 4.300 millones de direcciones). Para abreviar: quitá los ceros a la izquierda de cada grupo y reemplazá <b>una sola vez</b> una secuencia de grupos en cero por <code>::</code>.</p>
<p>Ejemplo: <code>2001:0db8:0000:0000:0000:0000:0000:0001</code> → quitar ceros a la izquierda: <code>2001:db8:0:0:0:0:0:1</code> → reemplazar los ceros: <b>2001:db8::1</b>.</p>
<h3>Trampas de parcial</h3>
<ul>
<li>Un octeto no puede pasar de 255: 192.168.1.256 no es válida.</li>
<li>El <code>::</code> se puede usar una sola vez por dirección, porque si no sería ambiguo cuántos grupos reemplaza.</li>
<li>Una IP privada no es alcanzable directo desde Internet: necesita NAT para salir.</li>
</ul>
`
  },
  {
    id: 'g-redes-6',
    title: 'Máscaras, prefijos y subnetting paso a paso',
    html: `
<p><b>Subnetear</b> es dividir una red en redes más chicas "prestando" bits de la porción de host. La máscara (o el prefijo) indica qué bits son de red (en 1) y cuáles de host (en 0). El prefijo <b>/n</b> es la cantidad de bits en 1. Por eso <b>bits de host = 32 − n</b>.</p>
<h3>Fórmulas básicas</h3>
<ul>
<li>Tamaño de bloque = 2<sup>bits de host</sup></li>
<li>Hosts útiles = 2<sup>bits de host</sup> − 2 (se restan la dirección de red y la de broadcast)</li>
<li>Dirección de red = el múltiplo del bloque que queda justo por debajo de la IP</li>
<li>Broadcast = red + bloque − 1</li>
<li>Rango útil = red + 1 hasta broadcast − 1</li>
</ul>
<table><thead><tr><th>Prefijo</th><th>Máscara</th><th>Bloque</th><th>Hosts útiles</th></tr></thead><tbody>
<tr><td>/24</td><td>255.255.255.0</td><td>256</td><td>254</td></tr>
<tr><td>/25</td><td>255.255.255.128</td><td>128</td><td>126</td></tr>
<tr><td>/26</td><td>255.255.255.192</td><td>64</td><td>62</td></tr>
<tr><td>/27</td><td>255.255.255.224</td><td>32</td><td>30</td></tr>
<tr><td>/28</td><td>255.255.255.240</td><td>16</td><td>14</td></tr>
<tr><td>/29</td><td>255.255.255.248</td><td>8</td><td>6</td></tr>
<tr><td>/30</td><td>255.255.255.252</td><td>4</td><td>2</td></tr>
</tbody></table>
<h3>Ejemplo resuelto: 192.168.10.77/26</h3>
<ol>
<li><b>Bits de host</b>: 32 − 26 = 6. Bloque = 2<sup>6</sup> = 64. Hosts útiles = 64 − 2 = 62.</li>
<li><b>Máscara</b>: el último octeto vale 256 − 64 = 192, entonces 255.255.255.192.</li>
<li><b>Red</b>: múltiplos de 64 son 0, 64, 128, 192. El que queda por debajo de 77 es 64. Red = <b>192.168.10.64</b>.</li>
<li><b>Broadcast</b>: 64 + 64 − 1 = 127. Broadcast = <b>192.168.10.127</b>.</li>
<li><b>Rango útil</b>: <b>192.168.10.65</b> a <b>192.168.10.126</b>.</li>
</ol>
<h3>Cómo elegir el prefijo</h3>
<p>Si necesitás 50 hosts por subred: buscá el menor n tal que 2<sup>n</sup> − 2 ≥ 50. Con n = 5, 2<sup>5</sup> − 2 = 30 no alcanza. Con n = 6, 2<sup>6</sup> − 2 = 62 sí. Entonces 6 bits de host y prefijo <b>/26</b>.</p>
<h3>Trampas de parcial</h3>
<ul>
<li>Restar 2 siempre, en hosts. Una subred /30 tiene 4 direcciones y 2 hosts útiles.</li>
<li>Calcular la red como la IP original "cortada": la red es el múltiplo del bloque, no la IP con el último octeto en cero.</li>
<li>Confundir /26 (62 hosts) con "26 hosts".</li>
</ul>
`
  },
  {
    id: 'g-redes-7',
    title: 'Subnetting: ejemplos resueltos y errores típicos',
    html: `
<p>Después de la mecánica básica, el parcial combina subnetting con dos preguntas: cuántas subredes salen de un bloque grande y en qué rango cae una IP concreta. Esta sección resuelve los dos casos más frecuentes.</p>
<h3>Caso 1: dividir un /24 en 4 subredes</h3>
<p>Red: <b>192.168.10.0/24</b>. Se piden 4 subredes iguales.</p>
<ol>
<li><b>Bits a prestar</b>: 2<sup>b</sup> debe ser al menos 4. Entonces b = 2.</li>
<li><b>Nuevo prefijo</b>: 24 + 2 = <b>/26</b>, máscara 255.255.255.192.</li>
<li><b>Hosts por subred</b>: 2<sup>6</sup> − 2 = 62.</li>
<li><b>Subredes</b> (bloque 64): <b>.0, .64, .128, .192</b>. La tercera es 192.168.10.128/26.</li>
<li><b>Broadcast de la cuarta</b>: 192 + 64 − 1 = <b>255</b>, es decir 192.168.10.255.</li>
</ol>
<p>Regla general: cada bit prestado duplica la cantidad de subredes y divide a la mitad los hosts de cada una.</p>
<h3>Caso 2: prefijo grande que corta en el tercer octeto</h3>
<p>Host <b>172.16.45.77/20</b>. Con /20 hay 32 − 20 = 12 bits de host: 4 bits en el tercer octeto y 8 en el cuarto. Como el corte cae en el tercer octeto, el bloque es 2<sup>4</sup> = 16 en ese octeto.</p>
<ul>
<li>Máscara: 255.255.240.0 (256 − 16 = 240 en el tercer octeto).</li>
<li>Red: múltiplo de 16 menor o igual a 45, o sea 32. Red = <b>172.16.32.0</b>.</li>
<li>Broadcast: 172.16.47.255 (32 + 16 − 1 = 47 en el tercer octeto).</li>
<li>Rango útil: 172.16.32.1 a 172.16.47.254, es decir 4094 hosts.</li>
</ul>
<p>El error típico es tomar 45 como si fuera la red, o calcular el bloque de 256 en vez de 16. Con /20 el bloque en el tercer octeto es 16, no 1 ni 256.</p>
<h3>Caso 3: ¿qué prefijo necesito para cierta cantidad de hosts?</h3>
<p>Para 10 dispositivos: 2<sup>4</sup> − 2 = 14 alcanza, 2<sup>3</sup> − 2 = 6 no. Entonces 4 bits de host y prefijo /28. Para 100 hosts: 2<sup>7</sup> − 2 = 126 alcanza, así que /25.</p>
<h3>Errores que más descuentan</h3>
<ul>
<li>Olvidar que la dirección de red y la de broadcast no se asignan a hosts.</li>
<li>Usar el bloque en el octeto equivocado: si el prefijo es /25, el corte está en el cuarto octeto.</li>
<li>Contar hosts como 2<sup>n</sup> en vez de 2<sup>n</sup> − 2.</li>
<li>Escribir el prefijo como "/n" cuando el enunciado pide la máscara decimal, o al revés.</li>
</ul>
<p>Para enlaces punto a punto entre dos routers se usa /30: 2 hosts útiles, justo lo necesario.</p>
`
  },
  {
    id: 'g-redes-8',
    title: 'Switching y VLAN',
    html: `
<p>Un <b>switch</b> es un dispositivo de capa 2 que reenvía tramas según la <b>dirección MAC</b> de destino. A diferencia del <b>hub</b> (capa 1, que repite todo por todos los puertos), el switch aprende de dónde viene cada equipo y aísla el tráfico.</p>
<h3>Cómo aprende y reenvía</h3>
<p>El switch mantiene una <b>tabla MAC</b> (también llamada CAM) que asocia cada MAC con un puerto. Por ejemplo: AA:AA:AA:00:00:01 → Fa0/1, AA:AA:AA:00:00:02 → Fa0/2.</p>
<ol>
<li><b>Aprende</b>: cuando llega una trama, asocia la MAC de origen con el puerto de entrada.</li>
<li><b>Busca</b> la MAC de destino en la tabla.</li>
<li><b>Reenvía</b> solo por el puerto correspondiente si la conoce.</li>
<li><b>Flooding</b>: si no la conoce, o si es broadcast (FF:FF:FF:FF:FF:FF), la envía por todos los puertos menos el de entrada. Cuando el destino responde, el switch aprende su puerto.</li>
</ol>
<h3>Dominios de colisión y de broadcast</h3>
<ul>
<li><b>Dominio de colisión</b>: cada puerto de un switch es un dominio separado. Con un hub, en cambio, todos los equipos compartían el mismo dominio.</li>
<li><b>Dominio de broadcast</b>: todos los puertos de un switch sin VLAN forman un único dominio de broadcast. Un router o una VLAN lo separan.</li>
</ul>
<h3>VLAN</h3>
<p>Una <b>VLAN</b> (Virtual LAN) divide un switch físico en redes lógicas independientes. Ejemplo: VLAN 10 Ventas (192.168.10.0/24) y VLAN 20 Administración (192.168.20.0/24). Cada VLAN es un dominio de broadcast distinto. Dos equipos de VLAN distintas <b>no se ven a nivel 2</b>: para comunicarse hace falta un dispositivo de capa 3 (router o switch L3), en general con enrutamiento entre VLAN.</p>
<table><thead><tr><th>Tipo de puerto</th><th>Qué lleva</th><th>Quién se conecta</th></tr></thead><tbody>
<tr><td><b>Acceso</b></td><td>Una sola VLAN, sin etiquetas</td><td>Un equipo final (PC, impresora)</td></tr>
<tr><td><b>Trunk</b></td><td>Varias VLAN, etiquetadas con 802.1Q (4 bytes con el ID de VLAN)</td><td>Otro switch o un router</td></tr>
</tbody></table>
<p>Configuración típica en Cisco para crear la VLAN 10 y asignar Fa0/1 como acceso:</p>
<p><code>vlan 10</code>, <code>name VENTAS</code>, <code>interface fa0/1</code>, <code>switchport mode access</code>, <code>switchport access vlan 10</code>. Para un enlace entre switches se usa <code>switchport mode trunk</code>.</p>
<h3>Trampas de parcial</h3>
<ul>
<li>Un hub no distingue destinos: reenvía a todos. Un switch sí.</li>
<li>Con 24 puertos y 3 VLAN hay 24 dominios de colisión y 3 de broadcast.</li>
<li>Las VLAN separan a nivel 2; para hablar entre ellas, capa 3.</li>
<li>El trunk no es "para los equipos": es para llevar varias VLAN entre equipos de red.</li>
</ul>
`
  },
  {
    id: 'g-redes-9',
    title: 'Enrutamiento: tabla de rutas, RIP y OSPF',
    html: `
<p>Un <b>router</b> conecta redes distintas y reenvía paquetes según la <b>IP de destino</b>. Para decidir consulta su <b>tabla de rutas</b>, que indica para cada red de destino el próximo salto y la interfaz de salida.</p>
<table><thead><tr><th>Destino</th><th>Máscara</th><th>Próximo salto</th><th>Interfaz</th><th>Origen</th></tr></thead><tbody>
<tr><td>192.168.1.0</td><td>/24</td><td>conectada</td><td>Gi0/0</td><td>C (directa)</td></tr>
<tr><td>192.168.2.0</td><td>/24</td><td>10.0.0.2</td><td>Gi0/1</td><td>S (estática)</td></tr>
<tr><td>172.16.0.0</td><td>/16</td><td>10.0.0.6</td><td>Gi0/1</td><td>O (OSPF)</td></tr>
<tr><td>0.0.0.0</td><td>/0</td><td>200.45.10.1</td><td>Gi0/2</td><td>S* (ruta por defecto)</td></tr>
</tbody></table>
<h3>Regla de decisión: longest prefix match</h3>
<p>Si varias rutas contienen la IP de destino, gana la de <b>prefijo más largo</b> (la más específica). Ejemplo: un paquete para 10.1.1.50 coincide con 10.0.0.0/8, 10.1.0.0/16, 10.1.1.0/24 y 0.0.0.0/0. Gana <b>10.1.1.0/24</b>.</p>
<p>La ruta <b>0.0.0.0/0</b> coincide con todo, pero es la de prefijo más corto: se usa solo si ninguna otra coincide. Por eso se llama ruta por defecto o "último recurso".</p>
<h3>Gateway por defecto</h3>
<p>Es la IP del router en la LAN. Un host la usa para todo lo que no está en su misma red. Para saber si el destino es local, el host calcula <b>IP AND máscara</b> para sí mismo y para el destino, y compara las redes. Ejemplo: host 192.168.5.20/24 y destino 192.168.6.30: las redes son 192.168.5.0 y 192.168.6.0, distintas, así que el paquete va al gateway.</p>
<h3>Rutas estáticas y dinámicas</h3>
<ul>
<li><b>Estática</b>: la carga el administrador con un comando. Es simple y predecible, pero no se adapta a caídas.</li>
<li><b>RIP</b> (vector distancia): mide la distancia en <i>saltos</i>, con máximo 15. El 16 significa inalcanzable. Es sencillo, para redes chicas, y converge lento.</li>
<li><b>OSPF</b> (estado de enlace): cada router conoce el mapa completo de la red y calcula el camino de menor <i>costo</i>, que depende del ancho de banda. Escala bien, usa áreas (el área 0 es el backbone) y converge rápido.</li>
</ul>
<table><thead><tr><th>Aspecto</th><th>RIP</th><th>OSPF</th></tr></thead><tbody>
<tr><td>Tipo</td><td>Vector distancia</td><td>Estado de enlace</td></tr>
<tr><td>Métrica</td><td>Saltos (máx. 15)</td><td>Costo según ancho de banda</td></tr>
<tr><td>Escalabilidad</td><td>Redes chicas</td><td>Redes medianas y grandes</td></tr>
<tr><td>Convergencia</td><td>Lenta</td><td>Rápida</td></tr>
</tbody></table>
<h3>Comandos Cisco</h3>
<p>Formato: <code>ip route red máscara próximo_salto</code>. Ejemplo: <code>ip route 192.168.2.0 255.255.255.0 10.0.0.2</code>. La ruta por defecto es <code>ip route 0.0.0.0 0.0.0.0 200.45.10.1</code>.</p>
<h3>TTL y reenvío por salto</h3>
<p>En cada router el <b>TTL</b> (time to live) del paquete baja en 1. Si llega a 0, el router descarta el paquete y avisa con ICMP "tiempo excedido". Esa es la base de <code>tracert</code>. La trama original se descarta en cada salto: las MAC cambian, pero la IP de origen y destino se mantienen (salvo que haya NAT).</p>
<h3>Trampas de parcial</h3>
<ul>
<li>No elegir la ruta más larga en cantidad de bits: elegir la de prefijo más largo.</li>
<li>Decir que RIP tiene la métrica en bits o en costo.</li>
<li>Pensar que un router reenvía broadcasts: los corta, porque separa dominios de broadcast.</li>
</ul>
`
  },
  {
    id: 'g-redes-10',
    title: 'Servicios de red: NAT, DNS, DHCP, HTTP',
    html: `
<p>Los servicios de red son las aplicaciones que hacen que todo funcione sin configurar cada cosa a mano. Tres de ellos aparecen casi siempre en el parcial: <b>NAT</b> (para salir a Internet con IP privada), <b>DNS</b> (nombres) y <b>DHCP</b> (configuración automática).</p>
<h3>NAT y PAT</h3>
<p><b>NAT</b> (Network Address Translation) traduce direcciones privadas a públicas en el borde de la red. La variante más usada es <b>PAT</b> (NAT overload): muchas PC comparten una sola IP pública, diferenciadas por el <b>puerto</b>.</p>
<p>Ejemplo: la PC 192.168.1.10:51000 sale como 200.45.10.5:40001. El router guarda la correspondencia y, cuando llega la respuesta al puerto 40001, la devuelve a 192.168.1.10:51000.</p>
<h3>DNS</h3>
<p><b>DNS</b> traduce nombres a IP. Es una base distribuida y jerárquica: raíz (.), dominios de primer nivel (.com, .ar), de segundo nivel (utn.edu.ar) y los hosts. La consulta recorre: resolver local, servidores raíz, servidor del dominio de primer nivel y el servidor <b>autoritativo</b>, que tiene la información oficial. Los resultados se guardan en caché según el <b>TTL</b>.</p>
<table><thead><tr><th>Registro</th><th>Función</th></tr></thead><tbody>
<tr><td><b>A</b></td><td>Nombre a IPv4</td></tr>
<tr><td><b>AAAA</b></td><td>Nombre a IPv6 (4 veces los bits de IPv4: 128)</td></tr>
<tr><td><b>MX</b></td><td>Servidor de correo del dominio (el número es la prioridad)</td></tr>
<tr><td><b>CNAME</b></td><td>Alias que apunta a otro nombre, no a una IP</td></tr>
<tr><td><b>NS</b></td><td>Servidores de nombres autoritativos</td></tr>
</tbody></table>
<h3>DHCP y el proceso DORA</h3>
<p><b>DHCP</b> entrega automáticamente la IP, la máscara, el gateway y el DNS, por un tiempo llamado <i>lease</i>. Usa UDP: puerto 67 en el servidor y 68 en el cliente. El proceso es <b>DORA</b>:</p>
<ol>
<li><b>Discover</b>: el cliente envía un broadcast preguntando si hay un servidor DHCP.</li>
<li><b>Offer</b>: el servidor ofrece una IP libre de su pool.</li>
<li><b>Request</b>: el cliente pide formalmente esa IP.</li>
<li><b>Acknowledge</b>: el servidor confirma y registra el lease.</li>
</ol>
<p>El Discover va por broadcast porque el cliente todavía no tiene IP ni conoce la del servidor. Si hay routers de por medio, se necesita un relay DHCP. Si el pool se agota, el cliente queda sin configuración válida y se autoasigna una APIPA 169.254.x.x.</p>
<h3>HTTP y HTTPS</h3>
<p><b>HTTP</b> es el protocolo de la web: pedido y respuesta, sin cifrar (puerto 80). <b>HTTPS</b> es HTTP sobre <b>TLS</b>: cifra y autentica con certificados (puerto 443). Códigos de estado: <b>200</b> OK, <b>301</b> redirección, <b>404</b> no encontrado, <b>500</b> error del servidor.</p>
<h3>Trampas de parcial</h3>
<ul>
<li>Un CNAME no lleva IP: si el enunciado pide una dirección IP, la respuesta es A o AAAA.</li>
<li>DHCP usa UDP, no TCP.</li>
<li>NAT no cifra nada: solo traduce direcciones.</li>
<li>Un equipo con IP 169.254.x.x no recibió DHCP: no es que tenga una IP "de la red".</li>
</ul>
`
  },
  {
    id: 'g-redes-11',
    title: 'Diagnóstico y troubleshooting (integrador)',
    html: `
<p>Cuando algo no funciona, lo que más ahorra tiempo es seguir un <b>método</b>, no probar cosas al azar. El método por capas recorre el modelo desde lo físico hacia arriba, o al revés, para aislar dónde está la falla.</p>
<h3>Herramientas básicas</h3>
<table><thead><tr><th>Herramienta</th><th>Para qué sirve</th><th>Ejemplo</th></tr></thead><tbody>
<tr><td><code>ipconfig /all</code> (Windows) / <code>ip a</code> (Linux)</td><td>Ver IP, máscara, gateway, DNS y MAC locales</td><td><code>ipconfig /all</code></td></tr>
<tr><td><code>ping</code></td><td>Probar conectividad con ICMP y medir la latencia</td><td><code>ping 8.8.8.8</code></td></tr>
<tr><td><code>tracert</code> (Windows) / <code>traceroute</code> (Linux)</td><td>Ver cada router del camino</td><td><code>tracert www.ejemplo.com</code></td></tr>
<tr><td><code>nslookup</code> / <code>dig</code></td><td>Consultar DNS</td><td><code>nslookup www.ejemplo.com</code></td></tr>
<tr><td><code>netstat -an</code></td><td>Ver conexiones y puertos en escucha</td><td><code>netstat -an</code></td></tr>
<tr><td><code>arp -a</code></td><td>Ver la tabla ARP (IP a MAC)</td><td><code>arp -a</code></td></tr>
</tbody></table>
<h3>Secuencia de pings, de adentro hacia afuera</h3>
<ol>
<li><code>ping 127.0.0.1</code>: prueba la pila TCP/IP de la propia PC.</li>
<li><code>ping</code> a la IP propia: prueba la placa de red.</li>
<li><code>ping</code> al gateway: prueba la LAN.</li>
<li><code>ping 8.8.8.8</code>: prueba la salida a Internet por IP.</li>
<li><code>ping www.google.com</code>: prueba, además, la resolución DNS.</li>
</ol>
<h3>Síntomas y capa probable</h3>
<table><thead><tr><th>Síntoma</th><th>Dónde buscar</th></tr></thead><tbody>
<tr><td>Sin luz de enlace, cable cortado o puerto defectuoso</td><td>Capa 1 (física)</td></tr>
<tr><td>IP 169.254.x.x (APIPA)</td><td>DHCP no respondió: servidor, pool, VLAN del puerto o relay</td></tr>
<tr><td>Ping al gateway falla con IP correcta</td><td>Máscara o gateway mal puestos (capa 3)</td></tr>
<tr><td>Anda por IP pero no por nombre</td><td>DNS mal configurado o caído</td></tr>
<tr><td>Anda ping pero no la web</td><td>Firewall o servicio caído (capas 4 a 7)</td></tr>
</tbody></table>
<h3>Caso integrador de oficina (VLSM)</h3>
<p>Red <b>192.168.20.0/24</b> para tres sectores: Ventas (50 equipos), Administración (25) y Soporte (10). Se asignan subredes de tamaño decreciente, lo que se llama VLSM:</p>
<ul>
<li><b>Ventas</b>: 192.168.20.0/26, 62 hosts útiles (alcanza para 50). Broadcast .63.</li>
<li><b>Administración</b>: 192.168.20.64/27, 30 hosts útiles (alcanza para 25). Rango .65 a .94, broadcast .95.</li>
<li><b>Soporte</b>: 192.168.20.96/28, 14 hosts útiles (alcanza para 10). Rango .97 a .110, broadcast .111.</li>
</ul>
<p>Un equipo de Soporte con IP 192.168.20.100/28 pertenece a la red 192.168.20.96 (bloque 96 a 111).</p>
<h3>Si un equipo tiene IP 169.254.x.x</h3>
<p>No cambies la IP a mano a otra APIPA: sigue sin gateway. Revisá en orden: que el cable y el puerto del switch tengan enlace, que el puerto esté en la VLAN correcta, y que el servidor DHCP esté activo y tenga direcciones libres. Después confirmá con <code>ipconfig</code> y <code>ping</code> al gateway.</p>
<h3>Trampas de parcial</h3>
<ul>
<li>Si el ping a 8.8.8.8 funciona, la falla no es física ni de gateway: sospechá del DNS.</li>
<li>Ping a 127.0.0.1 falla: el problema es la pila TCP/IP local, no la red.</li>
<li>netstat muestra puertos en escucha, no la configuración IP.</li>
</ul>
`
  },
  {
    id: 'g-redes-12',
    title: 'Cómo estudiarla y repaso final',
    html: `
<p>Redes se aprueba con dos habilidades distintas: <b>entender conceptos</b> (modelo OSI, protocolos, switching, routing) y <b>hacer cuentas a mano</b> (binario, subnetting, prefijos). Organizá el estudio en ese doble frente, y practicá el cálculo sin calculadora hasta que salga de memoria.</p>
<h3>Plan de estudio sugerido</h3>
<ul>
<li><b>Primero</b>: aprendé de memoria los rangos privados, las clases, las potencias de 2 hasta 256, y los puertos 22, 25, 53, 80, 110 y 443.</li>
<li><b>Después</b>: resolvé subnetting con datos al azar hasta que el método sea mecánico: bloque, red, broadcast y rango.</li>
<li><b>Luego</b>: dibujá el encapsulamiento de un pedido web y explicá, con tus palabras, qué agrega cada capa.</li>
<li><b>Por último</b>: repasá switching y routing con tablas en papel, y simulá diagnósticos paso a paso.</li>
</ul>
<h3>Cómo practicar bien</h3>
<ul>
<li>Cuando resuelvas un ejercicio, escribí la respuesta de cada paso antes de pasar al siguiente. Así detectás dónde te equivocás.</li>
<li>Para cada error, preguntate qué concepto faltaba, no solo cuál era el número correcto.</li>
<li>Verificá los resultados: red + broadcast tienen que cerrar el bloque, y los hosts deben ser bloque − 2.</li>
</ul>
<h3>Cuadro de resumen</h3>
<table><thead><tr><th>Tema</th><th>Idea clave</th><th>Fórmula o dato para recordar</th></tr></thead><tbody>
<tr><td>Topología en malla</td><td>Enlaces redundantes entre nodos</td><td>n(n-1)/2 enlaces</td></tr>
<tr><td>Cable UTP</td><td>Límite Ethernet por tramo</td><td>100 m; T568B y T568A cambian verde y naranja</td></tr>
<tr><td>OSI</td><td>7 capas, 4 en TCP/IP</td><td>Segmento (4), paquete (3), trama (2), bits (1)</td></tr>
<tr><td>TCP vs UDP</td><td>Confiable vs liviano</td><td>TCP: ACK y orden; UDP: DNS, voz, video</td></tr>
<tr><td>Subnetting</td><td>Bloque y hosts</td><td>Bloque = 2<sup>32−n</sup>; hosts = bloque − 2</td></tr>
<tr><td>Switch</td><td>Aprende MAC y reenvía</td><td>Flooding si la MAC es desconocida o broadcast</td></tr>
<tr><td>VLAN</td><td>Separa broadcast a nivel 2</td><td>Entre VLAN se necesita capa 3</td></tr>
<tr><td>Routing</td><td>Gana el prefijo más largo</td><td>0.0.0.0/0 es el último recurso</td></tr>
<tr><td>RIP vs OSPF</td><td>Saltos vs costo</td><td>RIP máx. 15 saltos; OSPF por ancho de banda</td></tr>
<tr><td>NAT/PAT</td><td>Muchas PC, una IP pública</td><td>Diferencia por puerto</td></tr>
<tr><td>DHCP</td><td>Configuración automática</td><td>Discover, Offer, Request, Acknowledge (UDP 67/68)</td></tr>
<tr><td>DNS</td><td>Nombre a IP</td><td>A (IPv4), AAAA (IPv6), CNAME (alias), MX (correo)</td></tr>
<tr><td>Diagnóstico</td><td>Ir de adentro hacia afuera</td><td>127.0.0.1, IP propia, gateway, 8.8.8.8, nombre</td></tr>
</tbody></table>
<p>Si en el examen dudás, volvé a la pregunta: ¿es un problema de capa 1, 2, 3 o de servicio? Con esa respuesta, la mayoría de los ejercicios se resuelven solos.</p>
`
  }
]);
