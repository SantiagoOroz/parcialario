/* Guía de lectura completa: Ciberseguridad (enfoque defensivo): CIA, contraseñas, malware, phishing, redes, web, hardening e incidentes */
UTN.addGuide('ciber', [
  {
    id: 'g-ciber-1',
    title: 'Tríada CIA, amenazas, vulnerabilidades y riesgo',
    html: `
<p>La seguridad de la información protege tres propiedades, conocidas como la <b>tríada CIA</b>. Casi todo incidente se puede describir diciendo cuál de las tres se rompió:</p>
<table>
<thead><tr><th>Propiedad</th><th>Qué garantiza</th><th>Control típico</th><th>Ejemplo de falla</th></tr></thead>
<tbody>
<tr><td><b>Confidencialidad</b></td><td>Solo accede quien está autorizado</td><td>Cifrado, permisos</td><td>Se filtra una base de clientes</td></tr>
<tr><td><b>Integridad</b></td><td>La información no se altera sin autorización</td><td>Hash, firma digital</td><td>Alguien cambia una nota en el sistema</td></tr>
<tr><td><b>Disponibilidad</b></td><td>El servicio funciona cuando se lo necesita</td><td>Backups, redundancia</td><td>Un ransomware deja caído el servidor</td></tr>
</tbody></table>
<div class="tip">Método para clasificar un incidente: preguntate qué le pasó a los datos o al servicio. ¿Alguien los <b>leyó</b> sin permiso? Confidencialidad. ¿Alguien los <b>cambió</b>? Integridad. ¿Dejaron de estar <b>accesibles</b>? Disponibilidad.</div>
<h3>Conceptos clave</h3>
<ul>
<li><b>Activo</b>: lo que tiene valor y se quiere proteger (datos, equipos, reputación, personas).</li>
<li><b>Amenaza</b>: algo que puede causar daño: un atacante, un malware, un corte de luz, un empleado distraído.</li>
<li><b>Vulnerabilidad</b>: una debilidad que la amenaza puede aprovechar: software sin parchear, contraseña débil, puerta abierta.</li>
<li><b>Riesgo</b>: la combinación de la probabilidad de que una amenaza explote una vulnerabilidad y el impacto que tendría. Una estimación simple es <b>Riesgo = Probabilidad × Impacto</b>.</li>
<li><b>Control</b>: medida que reduce el riesgo. Puede ser <b>preventivo</b> (evita), <b>detectivo</b> (avisa) o <b>correctivo</b> (repara).</li>
</ul>
<p>Una amenaza sin vulnerabilidad que explotar tiene riesgo prácticamente nulo. Y las amenazas no vienen solo de afuera: un <b>insider</b> (interno) puede abusar de un acceso legítimo, a veces sin mala intención, por un error.</p>
<h3>Actores</h3>
<p>El <i>cibercriminal</i> busca dinero; el <i>hacktivista</i>, una causa; los <i>actores estatales</i> hacen espionaje o sabotaje; el <i>script kiddie</i> usa herramientas ajenas sin entender cómo funcionan; el <i>hacker ético</i> o <i>pentester</i> prueba sistemas <b>con autorización escrita</b> para mejorarlos. Esa autorización y el alcance acordado son lo que distingue una prueba de intrusión legítima de un delito.</p>
<h3>Defensa en profundidad</h3>
<p>No se confía en una sola barrera. Se combinan capas físicas, de red, de sistema, de aplicación y de personas, de modo que si una falla, las otras siguen protegiendo. Por eso "con un buen antivirus ya no hace falta nada más" es falso.</p>
<h3>Ejemplo resuelto de riesgo</h3>
<p>Riesgo A: servidor sin parches, probabilidad 4 e impacto 5. Riesgo = 4 × 5 = <b>20</b>. Riesgo B: notebook sin cifrar, probabilidad 3 e impacto 3. Riesgo = 3 × 3 = <b>9</b>. Con presupuesto limitado se atiende primero el de mayor valor, o sea el A. Estimar aunque sea con una escala de 1 a 5 permite priorizar.</p>
<div class="warn">Confusiones típicas: decir que el <b>no repudio</b> es parte de la tríada CIA (no lo es); decir que una contraseña filtrada rompe la integridad (rompe la confidencialidad, salvo que además se modifique algo); decir que una amenaza es lo mismo que una vulnerabilidad.</div>
`
  },
  {
    id: 'g-ciber-2',
    title: 'Contraseñas, hash con salt y autenticación multifactor',
    html: `
<p>Una contraseña es más fuerte cuanto más <b>larga</b> e <b>impredecible</b> sea. La longitud pesa más que mezclar símbolos. Si el conjunto de caracteres tiene C símbolos posibles y la contraseña tiene L caracteres, hay <b>C<sup>L</sup></b> combinaciones. Cada carácter extra multiplica el espacio de búsqueda por C.</p>
<table>
<thead><tr><th>Conjunto de caracteres</th><th>C (símbolos)</th><th>Combinaciones con L = 8</th></tr></thead>
<tbody>
<tr><td>Solo minúsculas</td><td>26</td><td>≈ 2,1 × 10<sup>11</sup></td></tr>
<tr><td>Letras y números</td><td>62</td><td>≈ 2,2 × 10<sup>14</sup></td></tr>
<tr><td>Letras, números y símbolos</td><td>≈ 94</td><td>≈ 6,1 × 10<sup>15</sup></td></tr>
</tbody></table>
<h3>Buenas prácticas</h3>
<ul>
<li>Usar una <b>frase de paso</b> larga o una contraseña generada al azar por un <b>gestor de contraseñas</b>.</li>
<li><b>Una contraseña distinta por servicio</b>. Si se filtra una, las demás siguen a salvo. Reutilizar claves habilita el <i>credential stuffing</i>, que prueba credenciales filtradas en otros sitios.</li>
<li>Activar <b>MFA/2FA</b> (autenticación de múltiples factores).</li>
<li>Nunca compartir códigos de verificación, ni siquiera con alguien que diga ser soporte técnico. Ningún soporte legítimo los pide.</li>
</ul>
<h3>Los tres tipos de factor</h3>
<table>
<thead><tr><th>Categoría</th><th>Ejemplos</th></tr></thead>
<tbody>
<tr><td><b>Algo que sabés</b></td><td>Contraseña, PIN</td></tr>
<tr><td><b>Algo que tenés</b></td><td>App autenticadora (TOTP), llave física FIDO2, celular (SMS)</td></tr>
<tr><td><b>Algo que sos</b></td><td>Huella dactilar, rostro</td></tr>
</tbody></table>
<p>MFA real combina factores de categorías <i>distintas</i>. Dos contraseñas siguen siendo un solo factor. Las apps TOTP y las llaves FIDO2 resisten mejor que el SMS, que puede interceptarse.</p>
<h3>Cómo se guarda una contraseña</h3>
<p>Un sistema bien diseñado <b>nunca guarda la contraseña en texto plano</b>. Guarda un <b>hash</b>: una función de un solo sentido, que no se "descifra". Para cada usuario se agrega un <b>salt</b>, un valor aleatorio distinto que se mezcla con la contraseña antes de calcular el hash. Así dos usuarios con la misma clave tienen hashes distintos y las tablas precalculadas quedan inútiles. Para contraseñas se usan algoritmos <b>lentos y diseñados para esto</b>, como bcrypt, scrypt o Argon2. MD5 y SHA-1 sin más no son adecuados para contraseñas, porque son demasiado rápidos.</p>
<div class="exam">V o F: "El salt es un valor aleatorio que se agrega a la contraseña antes de calcular el hash" es <b>verdadero</b>. "Guardar contraseñas en texto plano es aceptable si la base está protegida" es <b>falso</b>: si hay una filtración o un acceso interno indebido, quedan todas expuestas.</div>
<h3>Ejemplo de tiempo de ataque</h3>
<p>Una clave de 8 caracteres con 62 símbolos posibles tiene 62<sup>8</sup> ≈ 2,18 × 10<sup>14</sup> combinaciones. Si un atacante hipotético probara 1 mil millones (10<sup>9</sup>) por segundo, el peor caso serían unos 218.000 segundos (algo más de 2 días). En promedio se encuentra a mitad de camino. Por eso los hashes lentos reducen mucho la velocidad real de cada intento.</p>
<div class="warn">Trampa: sustituir letras por símbolos ("P@ssw0rd1") no sirve. Los diccionarios de ataque ya prueban esas variantes. Lo que cuenta es la longitud y el azar.</div>
`
  },
  {
    id: 'g-ciber-3',
    title: 'Malware, virus, gusanos, troyanos y ransomware',
    html: `
<p><b>Malware</b> es software diseñado para dañar, espiar o tomar control de un sistema. Se distingue por la forma en que actúa y se propaga:</p>
<table>
<thead><tr><th>Tipo</th><th>Característica</th></tr></thead>
<tbody>
<tr><td><b>Virus</b></td><td>Se adjunta a un archivo huésped y necesita que alguien lo ejecute</td></tr>
<tr><td><b>Gusano</b></td><td>Se propaga solo por la red, sin intervención del usuario, aprovechando una vulnerabilidad</td></tr>
<tr><td><b>Troyano</b></td><td>Parece un programa legítimo, pero tiene una función oculta (por ejemplo, una puerta trasera)</td></tr>
<tr><td><b>Ransomware</b></td><td>Cifra los archivos y exige un pago para devolverlos</td></tr>
<tr><td><b>Spyware / keylogger</b></td><td>Espía la actividad o captura lo que se escribe</td></tr>
<tr><td><b>Botnet</b></td><td>Red de equipos infectados controlados a distancia</td></tr>
</tbody></table>
<div class="tip">Regla para clasificar: el virus necesita un huésped, el gusano se propaga solo, el troyano engaña haciéndose pasar por algo útil y el ransomware extorsiona cifrando.</div>
<h3>Vías de infección frecuentes</h3>
<ul>
<li>Adjuntos y links en correos o mensajes.</li>
<li>Software pirata o descargado de sitios dudosos.</li>
<li>Pendrives desconocidos.</li>
<li>Vulnerabilidades sin parchear.</li>
<li>Macros de Office habilitadas sin necesidad.</li>
</ul>
<h3>Ransomware</h3>
<p>Hoy suele combinar el cifrado con la <b>doble extorsión</b>: además de cifrar, amenazan con publicar los datos robados. Las autoridades y los especialistas recomiendan <b>no pagar</b> como primera opción. No hay garantía de recuperar los datos, y pagar financia al delito. Lo que realmente protege es tener <b>backups</b> aislados y probados (ver la sección de backups de esta guía).</p>
<div class="warn">Respuesta incorrecta muy común: "ante un ransomware, pagar el rescate es la mejor opción para volver a operar rápido". Es falsa, sobre todo si hay una copia de seguridad sana.</div>
<h3>Caso de respuesta inmediata</h3>
<p>Una empresa sufre ransomware, pero tiene una copia reciente, desconectada de la red y ya probada. La mejor respuesta es <b>aislar</b> los equipos afectados, <b>erradicar</b> el malware y <b>restaurar desde el backup limpio</b>. Restaurar sobre equipos infectados sin limpiarlos vuelve a cifrar los datos, porque la causa sigue presente.</p>
<div class="exam">Pregunta típica: "un compañero abre un archivo adjunto y el equipo empieza a cifrar carpetas". Lo que corresponde es desconectar el equipo de la red (cable y Wi-Fi), avisar al área de TI o seguridad, identificar el alcance y recién después erradicar y restaurar. Pagar antes de avisar a nadie no es un paso válido.</div>
<h3>Prevención</h3>
<p>Parches al día, antivirus o EDR, no usar la cuenta de administrador en el día a día, deshabilitar macros que no hacen falta, segmentar la red y capacitar a las personas. El malware entra muchas veces por un humano que hizo clic donde no debía.</p>
`
  },
  {
    id: 'g-ciber-4',
    title: 'Backups: regla 3-2-1, restauración probada y tiempos de recuperación',
    html: `
<p>Un <b>backup</b> es una copia de seguridad que permite recuperar los datos si se pierden, se cifran o se borran. Un backup que nunca se restauró <b>no está validado</b>: no sabés si sirve hasta que lo intentás.</p>
<h3>La regla 3-2-1</h3>
<ul>
<li><b>3</b> copias de los datos (el original cuenta como una).</li>
<li><b>2</b> tipos de medios distintos (por ejemplo, disco local y nube, o disco y cinta).</li>
<li><b>1</b> copia fuera del lugar (offsite) o desconectada (offline) o inmutable, para que un incendio o un ransomware no alcancen a todas las copias.</li>
</ul>
<div class="warn">Dos copias en el mismo disco externo no cuentan como dos medios distintos. Y "alcanza con hacer el backup, probar la restauración es opcional" es falso: sin restaurar de prueba no sabés si el backup funciona.</div>
<h3>RPO: cuánto se puede perder</h3>
<p>La antigüedad del último backup sano define cuánta información se pierde. Se la llama <b>RPO</b> (Recovery Point Objective). Ejemplo resuelto: un servidor con 5000 archivos, al que un ransomware le cifra el 40 %. Archivos cifrados: 5000 × 40 / 100 = <b>2000</b>. Sin cifrar: 5000 − 2000 = <b>3000</b>. Si el último backup se hizo hace 12 horas, se pierde como máximo todo lo hecho en esas 12 horas. Por eso la frecuencia de backup se ajusta a lo que el negocio tolera perder.</p>
<h3>Tipos de copia (conceptual)</h3>
<ul>
<li><b>Completa</b>: copia todo. Ocupa más espacio y tarda más, pero restaurar es simple.</li>
<li><b>Incremental</b>: copia lo cambiado desde el último backup de cualquier tipo. Es liviana, pero restaurar requiere encadenar varias copias.</li>
<li><b>Diferencial</b>: copia lo cambiado desde la última copia completa. Un punto intermedio.</li>
</ul>
<h3>Qué hacer con la copia</h3>
<p>Mantener al menos una copia <b>desconectada o inmutable</b>, de modo que el malware que está en la red no pueda cifrarla ni borrarla. Y guardar la clave de recuperación de los backups cifrados en un lugar distinto del equipo.</p>
<div class="exam">V o F: "Una copia debe estar fuera del lugar o desconectada" es <b>verdadero</b>. "Los medios deben ser distintos" también es verdadero, y por eso "dos copias en el mismo disco externo" es falso como segundo medio.</div>
<div class="tip">Completar la regla: "Regla 3-2-1: tres copias, dos medios distintos y una copia fuera del lugar u offline/inmutable". El número 2 corresponde a los medios, no a las copias.</div>
`
  },
  {
    id: 'g-ciber-5',
    title: 'Phishing e ingeniería social',
    html: `
<p>La <b>ingeniería social</b> engaña a las personas en lugar de romper sistemas. Explota la confianza, la urgencia, el miedo y la curiosidad. El <b>phishing</b> es su forma más común: mensajes que se hacen pasar por una entidad legítima para que entregues datos o instales algo.</p>
<table>
<thead><tr><th>Variante</th><th>Canal</th><th>Ejemplo típico</th></tr></thead>
<tbody>
<tr><td><b>Phishing</b></td><td>Correo masivo</td><td>"Tu cuenta será bloqueada, ingresá acá"</td></tr>
<tr><td><b>Spear phishing</b></td><td>Correo dirigido</td><td>Mensaje armado con datos reales de la víctima o de su empresa</td></tr>
<tr><td><b>Smishing</b></td><td>SMS</td><td>"Tu paquete no pudo entregarse, pagá la tasa"</td></tr>
<tr><td><b>Vishing</b></td><td>Llamada de voz</td><td>Falso empleado del banco que pide un código</td></tr>
<tr><td><b>Estafa por WhatsApp</b></td><td>Mensajería</td><td>"Soy tu hijo, cambié de número, mandame plata", o pedido del código de 6 dígitos "por error"</td></tr>
</tbody></table>
<div class="tip">La técnica es la misma (un engaño). Lo que cambia es el canal: correo, SMS, voz o mensajería. Para clasificar, mirá por dónde llega el mensaje.</div>
<h3>Señales de alerta</h3>
<ul>
<li>Urgencia o amenaza: "en 24 horas se cierra tu cuenta".</li>
<li>Remitente o dominio casi igual al real, con un carácter cambiado (por ejemplo, un 0 en lugar de una o).</li>
<li>Links cuyo texto no coincide con el destino real. Pasar el mouse permite ver la dirección sin hacer clic.</li>
<li>Adjuntos inesperados, o pedidos de claves, códigos o datos de tarjeta.</li>
<li>Premios, herencias u ofertas increíbles.</li>
</ul>
<h3>Qué NO demuestra la seguridad</h3>
<p>El <b>candado</b> del navegador indica que la conexión está cifrada, no que el sitio sea honesto: un sitio de phishing también puede tener HTTPS. El <b>logo</b> y el <b>nombre visible</b> del remitente se pueden falsificar. Por eso hay que mirar el dominio real.</p>
<div class="warn">V o F: "si el remitente se ve bien, no hace falta revisar el dominio completo" es <b>falso</b>. "El candado garantiza que el sitio es confiable" también es <b>falso</b>.</div>
<h3>Cómo defenderse</h3>
<p>No hacer clic. <b>Verificar por otro canal</b>: entrar tipeando vos la dirección o la app oficial, o llamar al número que figura en el banco, nunca al que aparece en el mensaje. Activar MFA. Reportar el mensaje. Ninguna entidad seria pide por mensaje tu contraseña, clave token o códigos de verificación.</p>
<h3>Si ya caíste</h3>
<p>Cambiá la contraseña comprometida <b>desde el sitio oficial</b>, cerrá las sesiones activas, activá MFA y cambiá también las claves donde reutilizabas la misma. Avisá enseguida al banco o a TI. Borrar el historial no revoca nada: la clave ya fue entregada, y esperar a ver qué pasa le da tiempo al atacante.</p>
`
  },
  {
    id: 'g-ciber-6',
    title: 'Redes: firewall, IDS/IPS, VPN, Wi-Fi y segmentación',
    html: `
<p>Una red segura combina varios elementos, y cada uno cumple una función distinta. Confundirlos es un error frecuente en el parcial.</p>
<table>
<thead><tr><th>Elemento</th><th>Función</th></tr></thead>
<tbody>
<tr><td><b>Firewall</b></td><td>Filtra el tráfico según reglas (origen, destino, puerto, protocolo)</td></tr>
<tr><td><b>IDS / IPS</b></td><td>El IDS <i>detecta</i> tráfico sospechoso y avisa; el IPS además lo <i>bloquea</i></td></tr>
<tr><td><b>VPN</b></td><td>Túnel cifrado entre tu equipo y otra red. Protege el tráfico en redes no confiables</td></tr>
<tr><td><b>Segmentación / VLAN</b></td><td>Divide la red en zonas separadas para limitar el avance de un atacante</td></tr>
<tr><td><b>Certificado digital</b></td><td>Vincula una clave pública con la identidad de un dominio, emitido por una CA</td></tr>
</tbody></table>
<h3>Política del firewall</h3>
<p>La política recomendada es <b>denegar todo por defecto</b> y permitir solo lo necesario. Cada puerto abierto es una posible puerta de entrada. Aplicar esta idea es el principio de <b>mínimo privilegio</b> aplicado a la red. Desactivar el firewall porque hay antivirus es un error: cumplen funciones distintas y ambos suman.</p>
<h3>Wi-Fi</h3>
<ul>
<li><b>WEP</b> está roto: se puede vulnerar en muy poco tiempo. Obsoleto.</li>
<li><b>WPA</b> es obsoleto.</li>
<li><b>WPA2</b> con clave fuerte sigue siendo aceptable. <b>WPA3</b> es el estándar más moderno, si el equipo lo soporta.</li>
<li><b>WPS</b> debe desactivarse: su PIN tiene debilidades conocidas.</li>
<li>Una <b>red de invitados</b> separada evita que los visitantes alcancen los dispositivos internos.</li>
</ul>
<p>También conviene cambiar la clave y el usuario de administración del router, que vienen por defecto, y mantener su firmware actualizado.</p>
<h3>Wi-Fi público</h3>
<p>En una red pública, otra persona puede intentar espiar el tráfico no cifrado o montar una red falsa con el mismo nombre. Evitá operaciones sensibles como el homebanking, usá una VPN y verificá que el sitio use HTTPS.</p>
<h3>HTTPS, TLS y certificados</h3>
<p>HTTPS es HTTP sobre <b>TLS</b> (el sucesor de SSL). TLS cifra el canal. El <b>certificado digital</b>, emitido por una autoridad certificante (CA) en la que confía el navegador, autentica al servidor. Si el certificado está vencido, no coincide con el dominio o no es de confianza, el navegador advierte: esa advertencia no se ignora.</p>
<div class="exam">V o F: "Una VPN te vuelve inmune a cualquier amenaza, incluso al phishing" es <b>falso</b>: la VPN protege el canal, pero no evita un engaño que vos mismo aceptaste. "HTTPS protege el contenido pero no impide que un sitio sea fraudulento" es <b>verdadero</b>.</div>
<h3>Man-in-the-middle (MitM)</h3>
<p>Un atacante se interpone entre vos y el servidor para leer o alterar la comunicación. Se reduce con HTTPS con certificados válidos, con HSTS (que obliga al navegador a usar HTTPS) y con evitar redes no confiables o usar VPN.</p>
`
  },
  {
    id: 'g-ciber-7',
    title: 'Seguridad en aplicaciones web: OWASP, inyección SQL y XSS',
    html: `
<p>El <b>OWASP Top 10</b> es una lista de los riesgos más críticos en aplicaciones web. Desde el lado de quien desarrolla, lo importante es entender <i>qué error</i> produce cada riesgo y <i>qué defensa</i> lo corrige.</p>
<table>
<thead><tr><th>Riesgo</th><th>Idea</th><th>Defensa principal</th></tr></thead>
<tbody>
<tr><td><b>Inyección (SQL)</b></td><td>El dato del usuario se mezcla con el código de la consulta y cambia su sentido</td><td>Consultas parametrizadas</td></tr>
<tr><td><b>XSS</b></td><td>La aplicación muestra datos sin escapar y el navegador ejecuta un script ajeno</td><td>Escapar la salida, validar entradas, CSP</td></tr>
<tr><td><b>CSRF</b></td><td>Un sitio externo aprovecha tu sesión activa para enviar una acción no deseada</td><td>Tokens anti-CSRF, cookies SameSite</td></tr>
<tr><td><b>Control de acceso roto</b></td><td>Un usuario accede a datos o funciones que no le corresponden</td><td>Verificar permisos en el servidor, en cada pedido</td></tr>
</tbody></table>
<h3>Inyección SQL: el error y la corrección</h3>
<pre class="code java">// INSEGURO: se concatena la entrada del usuario
String sql = "SELECT * FROM usuarios WHERE nombre = '" + nombre + "'";
Statement st = con.createStatement();
ResultSet rs = st.executeQuery(sql);

// SEGURO: consulta parametrizada
String sql2 = "SELECT * FROM usuarios WHERE nombre = ?";
PreparedStatement ps = con.prepareStatement(sql2);
ps.setString(1, nombre);
ResultSet rs2 = ps.executeQuery();</pre>
<p>Con la consulta parametrizada, el dato <i>nunca</i> se interpreta como código SQL: el motor lo trata solo como valor. El signo <code>?</code> es el marcador de posición; <code>prepareStatement</code> prepara la consulta y <code>setString(1, ...)</code> asigna el valor al primer parámetro.</p>
<div class="tip">Para encontrar la vulnerabilidad en un código: buscá el lugar donde se <b>arma el texto</b> de la consulta. Si hay un <code>+</code> que mete una variable dentro del SQL, ahí está el problema.</div>
<h3>XSS</h3>
<p>Si un comentario de usuario se muestra en la página sin escapar y el navegador de otros lo ejecuta como script, hay XSS. La defensa es <b>escapar la salida</b>: mostrar el texto como texto, no como código. Conviene usar las funciones de escape de tu framework en lugar de armar el HTML a mano. Una <b>CSP</b> (Content Security Policy) limita qué scripts puede ejecutar el navegador.</p>
<h3>CSRF y control de acceso roto</h3>
<p>En <b>CSRF</b>, un sitio engaña a tu navegador, que ya tiene tu sesión abierta, para enviar una acción (una transferencia, un cambio de clave). La defensa son tokens anti-CSRF y cookies <b>SameSite</b>.</p>
<p>En <b>control de acceso roto</b>, el sistema no verifica que el recurso pertenezca al usuario. Si cambiando el número en la URL (<code>/factura/1043</code>) ves la factura de otro cliente, hay una falla. Ocultar un botón de administración no es control de acceso: el servidor debe verificar los permisos en cada pedido.</p>
<div class="exam">Clasificá así: entrada convertida en código SQL, inyección. Comentario que ejecuta un script en otros navegadores, XSS. Acción enviada aprovechando la sesión de la víctima, CSRF. Usuario que ve datos ajenos o accede a /admin sin permiso, control de acceso roto.</div>
<h3>Otras reglas básicas</h3>
<ul>
<li>Validar las entradas <b>en el servidor</b>. La validación en el navegador es solo comodidad: se puede saltear.</li>
<li>No mostrar el detalle de los errores al usuario. Se registran internamente y al usuario se le muestra un mensaje genérico.</li>
<li>La cuenta de la base de datos debe tener <b>mínimo privilegio</b>, no permisos de administrador.</li>
<li>Guardar contraseñas con hash y salt, y mantener las dependencias actualizadas.</li>
</ul>
`
  },
  {
    id: 'g-ciber-8',
    title: 'Hardening: parches, mínimo privilegio, cifrado de disco y registros',
    html: `
<p>El <b>hardening</b> (endurecimiento) es reducir la superficie de ataque de un sistema: sacar lo innecesario, configurar con criterio de seguridad y mantener todo actualizado.</p>
<table>
<thead><tr><th>Medida</th><th>Qué hace</th></tr></thead>
<tbody>
<tr><td><b>Parches y actualizaciones</b></td><td>Corrigen vulnerabilidades conocidas. Muchos ataques explotan fallas que ya tenían parche publicado hace meses</td></tr>
<tr><td><b>Mínimo privilegio</b></td><td>Cada usuario o proceso tiene solo los permisos que necesita</td></tr>
<tr><td><b>Cifrado de disco</b></td><td>Protege los datos si el equipo se roba o se pierde: BitLocker (Windows), FileVault (macOS), LUKS (Linux)</td></tr>
<tr><td><b>Desactivar lo innecesario</b></td><td>Servicios, puertos, cuentas y software que no se usan</td></tr>
<tr><td><b>Auditoría y registros (logs)</b></td><td>Permiten detectar actividad anómala e investigar incidentes</td></tr>
<tr><td><b>Copias de seguridad</b></td><td>Garantizan la recuperación de los datos</td></tr>
</tbody></table>
<h3>Mínimo privilegio</h3>
<p>Una persona de administración no necesita permisos para instalar software de cualquier origen. Un servicio web no necesita ejecutarse como administrador. Usar la cuenta de administrador para el trabajo diario es la violación típica de este principio. Con una cuenta común, si alguien la compromete, el daño es acotado, porque el atacante hereda pocos permisos. Cuando hace falta un privilegio puntual, se eleva solo en ese momento.</p>
<h3>Cifrado de disco</h3>
<p>Si el disco está cifrado y el equipo se pierde, quien lo encuentre no puede leer los datos sin la clave. Guardá la <b>clave de recuperación</b> en un lugar seguro y distinto del propio equipo: si la perdés, tampoco podés leer tus datos.</p>
<h3>Registros (logs)</h3>
<p>Conviene registrar inicios de sesión exitosos y fallidos, cambios de permisos y accesos a datos sensibles. Hay que sincronizar la hora de los equipos (con NTP), para que los eventos tengan un orden confiable, y centralizar los logs en un lugar protegido. Revisarlos o configurar alertas permite detectar patrones raros, como muchos intentos fallidos seguidos desde una misma IP.</p>
<div class="warn">Falso: "los logs solo sirven después de un incidente". También sirven para detectar actividad sospechosa a tiempo.</div>
<h3>Tipos de control</h3>
<table>
<thead><tr><th>Tipo</th><th>Cuándo actúa</th><th>Ejemplo</th></tr></thead>
<tbody>
<tr><td><b>Preventivo</b></td><td>Evita que el problema ocurra</td><td>Instalar un parche; cifrar el disco</td></tr>
<tr><td><b>Detectivo</b></td><td>Descubre que algo está pasando</td><td>Alerta por intentos fallidos; revisar registros</td></tr>
<tr><td><b>Correctivo</b></td><td>Repara el daño ya ocurrido</td><td>Restaurar un backup tras un incidente</td></tr>
</tbody></table>
<div class="tip">Preventivos evitan, detectivos descubren, correctivos reparan. Si el enunciado pregunta por la función, mirá el momento en que el control actúa: antes, durante o después.</div>
<h3>Ejemplo resuelto: análisis de registros</h3>
<p>En una hora hubo 250 intentos de inicio de sesión y fallaron 60. Exitosos: 250 − 60 = <b>190</b>. Porcentaje fallido: 60 / 250 × 100 = <b>24 %</b>. Si la alerta salta cuando los fallos superan el 25 %, en este caso <b>no</b> se dispara, aunque el número de fallos sea alto. Una proporción alta de fallos puede indicar fuerza bruta o credential stuffing, y por eso conviene alertar y bloquear temporalmente.</p>
`
  },
  {
    id: 'g-ciber-9',
    title: 'Respuesta a incidentes: fases, evidencia y tiempos',
    html: `
<p>Un <b>incidente de seguridad</b> es un evento que compromete la confidencialidad, la integridad o la disponibilidad de la información. Tener un plan antes de que ocurra marca la diferencia. El ciclo clásico de respuesta tiene seis fases, y no conviene saltear ninguna:</p>
<table>
<thead><tr><th>Fase</th><th>Qué se hace</th></tr></thead>
<tbody>
<tr><td>1. <b>Preparación</b></td><td>Plan, roles, contactos, herramientas, backups y capacitación. Se hace antes del incidente</td></tr>
<tr><td>2. <b>Detección y análisis</b></td><td>Identificar el incidente, evaluar el alcance y la gravedad</td></tr>
<tr><td>3. <b>Contención</b></td><td>Limitar el daño: aislar equipos, bloquear cuentas</td></tr>
<tr><td>4. <b>Erradicación</b></td><td>Eliminar la causa: malware, accesos indebidos, vulnerabilidad explotada</td></tr>
<tr><td>5. <b>Recuperación</b></td><td>Restaurar sistemas y datos, verificar que funcionen y monitorear</td></tr>
<tr><td>6. <b>Lecciones aprendidas</b></td><td>Documentar qué falló, mejorar los controles y actualizar el plan</td></tr>
</tbody></table>
<div class="tip">Mnemotecnia: <b>antes</b> para prepararse, <b>frenar</b> para contener, <b>sacar la causa</b> para erradicar, <b>volver</b> para recuperar y <b>mejorar</b> para aprender.</div>
<h3>Buenas prácticas durante el incidente</h3>
<ul>
<li><b>Preservar la evidencia</b>: no formatear ni borrar antes de analizar. Sin evidencia no se sabe qué pasó ni cómo evitar que se repita.</li>
<li><b>Documentar cada acción</b> con fecha y hora.</li>
<li><b>Comunicar solo por canales confiables</b>, no por el mismo correo o red que pudo estar comprometida.</li>
<li><b>Definir quién habla con terceros</b> (clientes, medios, autoridades). Improvisar esa comunicación empeora el daño.</li>
<li><b>No usar credenciales ajenas</b> para revisar una cuenta sospechosa: es un acceso no autorizado y altera la evidencia.</li>
</ul>
<h3>Ejemplo de decisión</h3>
<p>Detectás que la cuenta de un compañero envía mensajes raros y sospechás que fue comprometida. La mejor primera acción es <b>avisar de inmediato</b> al responsable de seguridad o de TI, para que contengan (bloqueando la cuenta y cambiando credenciales). Esperar a juntar más evidencia le da tiempo al atacante. Borrar los mensajes destruye evidencia y no frena nada.</p>
<div class="exam">Preguntas típicas: "¿Cuál es la primera fase?" Preparación. "¿Qué fase aísla un equipo infectado?" Contención. "¿Qué fase elimina el malware y cierra la vulnerabilidad?" Erradicación. "¿Qué fase cierra el ciclo?" Lecciones aprendidas.</div>
<h3>Tiempos y métricas (ejemplo resuelto)</h3>
<p>Un ataque empieza a las 0 h, se detecta a las 6 h, queda contenido 3 h después de la detección (a las 9 h) y la recuperación lleva 10 h más (termina a las 19 h). Las métricas típicas son el tiempo de detección y el tiempo de respuesta. Como todo lo que viene después depende de cuándo se detecta, <b>detectar antes</b> es la mejora que más reduce el tiempo total y el impacto.</p>
`
  },
  {
    id: 'g-ciber-10',
    title: 'Marco legal argentino: delitos informáticos y datos personales',
    html: `
<p>Hay dos normas argentinas que aparecen en la materia y que conviene identificar bien. Esta guía las presenta como referencias generales de tema. Para obligaciones concretas de comunicación o denuncia ante un incidente real, lo que corresponde es consultar a un profesional del derecho.</p>
<table>
<thead><tr><th>Norma</th><th>Tema</th><th>Qué establece (en líneas generales)</th></tr></thead>
<tbody>
<tr><td><b>Ley 26.388</b> (2008)</td><td>Delitos informáticos</td><td>Modificó el Código Penal e incorporó figuras como el acceso indebido a un sistema o dato informático, la interceptación de comunicaciones, el daño informático y la alteración de datos</td></tr>
<tr><td><b>Ley 25.326</b> (2000)</td><td>Protección de datos personales (habeas data)</td><td>Regula la recolección y el tratamiento de datos personales y reconoce a las personas derechos de acceso, rectificación y supresión</td></tr>
<tr><td><b>AAIP</b></td><td>Autoridad de aplicación</td><td>La Agencia de Acceso a la Información Pública es la autoridad de aplicación en materia de datos personales</td></tr>
</tbody></table>
<div class="tip">Forma de recordarlas: la 26.388 es la que <b>reforma el Código Penal</b> en materia de delitos informáticos; la 25.326 es la norma de <b>datos personales</b> (habeas data), con la AAIP como autoridad de aplicación.</div>
<h3>Qué implica en la práctica</h3>
<p>Acceder sin autorización a un sistema ajeno, o alterar datos ajenos, puede ser un delito. Quien trata datos personales tiene obligaciones de seguridad y de confidencialidad, y las personas pueden pedir acceso, corrección o supresión de sus datos. Estas normas protegen tanto los sistemas como la información de las personas.</p>
<div class="warn">Falso: "las leyes solo protegen los sistemas, no los datos de las personas". La 25.326 es justamente la norma de datos personales. En cambio, acceder a un sistema ajeno sin permiso sí puede constituir un delito según la 26.388.</div>
<h3>Relación con el resto de la materia</h3>
<p>Tener un plan de respuesta, conservar evidencia y documentar cada acción no son solo buenas prácticas técnicas: también ayudan a cumplir obligaciones frente a las personas y a la autoridad. Por eso formatear un equipo apenas ocurre un incidente, sin conservar evidencia, es un error tanto técnico como legal.</p>
<div class="exam">Relacioná: "delitos informáticos, reforma del Código Penal" con la <b>26.388</b>; "protección de datos personales" con la <b>25.326</b>; "autoridad de aplicación de datos personales" con la <b>AAIP</b>.</div>
`
  },
  {
    id: 'g-ciber-11',
    title: 'Cómo estudiarla y repaso final',
    html: `
<p>La materia se apoya en unas pocas ideas que se repiten en todos los temas: la tríada CIA, la defensa en profundidad, el mínimo privilegio, la verificación por otro canal y la preparación para el incidente. Si entendés esas ideas, la mayoría de las preguntas se resuelven por lógica, aunque el escenario cambie.</p>
<h3>Plan de estudio sugerido</h3>
<ol>
<li>Empezá por la tríada CIA y los conceptos de amenaza, vulnerabilidad, riesgo y control. Casi todas las preguntas se apoyan en ellos.</li>
<li>Para cada ataque (malware, phishing, inyección, CSRF, XSS), anotá tres cosas: cómo entra, qué propiedad rompe y qué defensa lo corrige.</li>
<li>Practicá los cálculos con datos cambiados: combinaciones de contraseñas, riesgo, regla 3-2-1, porcentajes de archivos, registros y tiempos de incidente.</li>
<li>Repasá el orden de las fases de respuesta y el orden de los pasos ante un ransomware o un phishing.</li>
<li>Memorizá las trampas: candado no es confianza, dos copias en el mismo disco no son dos medios, WEP y WPA son obsoletos, no pagar el rescate, y el dominio hay que leerlo completo.</li>
</ol>
<h3>Cuadro resumen</h3>
<table>
<thead><tr><th>Tema</th><th>Idea clave</th><th>Trampa frecuente</th></tr></thead>
<tbody>
<tr><td>Tríada CIA</td><td>Confidencialidad, integridad, disponibilidad</td><td>Confundir "leer" con "modificar"</td></tr>
<tr><td>Riesgo</td><td>Riesgo = Probabilidad × Impacto</td><td>Creer que una amenaza sola es riesgo</td></tr>
<tr><td>Contraseñas</td><td>Longitud y azar; hash con salt; MFA con factores distintos</td><td>Sustituir letras por símbolos</td></tr>
<tr><td>Malware</td><td>Virus necesita huésped; gusano se propaga solo; troyano engaña</td><td>Creer que el antivirus alcanza</td></tr>
<tr><td>Ransomware</td><td>Backup offline probado; contener, erradicar, restaurar</td><td>Pagar el rescate antes de avisar</td></tr>
<tr><td>Backups</td><td>3-2-1; restaurar de prueba; RPO = antigüedad del último backup</td><td>Olvidar probar la restauración</td></tr>
<tr><td>Phishing</td><td>Verificar por otro canal; el candado no garantiza honestidad</td><td>Confiar en el logo o en el nombre visible</td></tr>
<tr><td>Redes</td><td>Firewall deniega por defecto; WPA2 o WPA3; WPS desactivado</td><td>Creer que la VPN protege de todo</td></tr>
<tr><td>HTTPS</td><td>TLS cifra el canal; el certificado autentica al servidor</td><td>Ignorar la advertencia de certificado</td></tr>
<tr><td>OWASP</td><td>Parametrizar (SQL), escapar (XSS), token (CSRF), verificar permisos</td><td>Validar solo en el navegador</td></tr>
<tr><td>Hardening</td><td>Parches, mínimo privilegio, cifrado de disco, logs</td><td>Usar admin para el trabajo diario</td></tr>
<tr><td>Respuesta</td><td>Preparación, detección, contención, erradicación, recuperación, lecciones</td><td>Formatear sin conservar evidencia</td></tr>
<tr><td>Marco legal</td><td>Ley 26.388 (delitos informáticos); Ley 25.326 (datos personales); AAIP</td><td>Confundir las dos leyes</td></tr>
</tbody></table>
<div class="tip">Antes de un simulacro, releé la columna "Trampa frecuente" del cuadro. Casi todos los errores de la materia caen ahí: confundir propiedades, creer en el candado, reutilizar contraseñas o usar la cuenta de administrador para todo.</div>
`
  }
]);
