/* Cloudflare: conceptos, uso del panel y misiones en un panel simulado (js/cfsim.js).
   Árbol: qué es → DNS → SSL/TLS → caché → seguridad → errores → Workers → almacenamiento → Zero Trust → panel → laboratorios.
   Datos ficticios: mitienda.com.ar y la IP 203.0.113.10 (rango reservado para documentación). */
(function () {
  /* atajos para escribir ejercicios */
  const mc = (id, q, ops, explain, hint) => ({ id, type: 'mc', multi: ops.filter((o) => o[1]).length > 1, q, options: ops.map(([t, ok, why]) => ({ t, ok: !!ok, why })), explain, hints: hint ? [hint] : [] });
  const tf = (id, q, sts, explain) => ({ id, type: 'tf', q, statements: sts.map(([t, ok, why]) => ({ t, ok: !!ok, why })), explain });
  const mt = (id, q, pairs, explain) => ({ id, type: 'match', q, pairs: pairs.map(([l, r]) => ({ l, r })), explain });
  const cl = (id, q, cats, items, explain) => ({ id, type: 'classify', q, cats, items: items.map(([t, c, why]) => ({ t, c, why })), explain });
  const od = (id, q, lines, explain, distractors) => ({ id, type: 'order', lang: 'text', q, lines, distractors: distractors || [], explain });
  const ui = (id, screen, q, spot, explain) => (Array.isArray(spot) ? { id, type: 'ui', screen, q, spots: spot, explain } : { id, type: 'ui', screen, q, spot, explain });
  const sim = (id, o) => Object.assign({ id, type: 'cfsim' }, o);

  /* comprobaciones sobre el estado del simulador */
  const Z = 'mitienda.com.ar';
  const IP = '203.0.113.10';
  const rec = (s, type, name) => s.dns.find((r) => r.type === type && r.name === name);
  const WEB = [{ type: 'A', name: '@', content: IP, proxy: true }, { type: 'CNAME', name: 'www', content: Z, proxy: true }];
  const u = (p) => 'https://' + Z + p;
  const tiene = (r, t) => r.tags.some((x) => x.startsWith(t));

  const materia = {
    id: 'cf',
    name: 'Cloudflare',
    short: 'Cloudflare',
    color: 'cf',
    blurb: 'Qué es y para qué sirve: DNS, SSL, CDN, seguridad, Workers, almacenamiento y Zero Trust. Con un panel simulado para practicar sin romper nada.',
    stages: [
      /* ============ 1. qué es ============ */
      {
        id: 'cf-1', title: 'Qué es Cloudflare y para qué sirve', level: 1, req: [],
        lesson: `
<p><b>Cloudflare</b> es una red mundial de servidores que se puede poner <b>entre tus visitantes y tu servidor</b>. Es un <b>proxy inverso</b>: el visitante habla con Cloudflare, y Cloudflare habla con tu servidor (el <b>origen</b>) cuando hace falta.</p>
<pre class="code">Visitante  →  Cloudflare (el "borde" o edge, cerca del visitante)  →  Tu servidor (origen)</pre>
<p>Por estar en el medio puede:</p>
<ul>
<li><b>Acelerar</b>: guarda copias de tus archivos cerca de cada visitante (CDN).</li>
<li><b>Proteger</b>: filtra ataques antes de que lleguen (DDoS, WAF, bots).</li>
<li><b>Cifrar</b>: certificado HTTPS gratis.</li>
<li><b>Ocultar</b> la IP real de tu servidor.</li>
</ul>
<p><b>Anycast:</b> la misma IP se anuncia desde cientos de ciudades y la red de internet lleva a cada persona al centro de datos más conveniente. Por eso responde rápido y reparte los ataques entre muchos lugares.</p>
<table><tr><th>Producto</th><th>Para qué</th></tr>
<tr><td>DNS</td><td>Traducir tu dominio a direcciones</td></tr>
<tr><td>CDN / Caché</td><td>Servir archivos desde cerca</td></tr>
<tr><td>SSL/TLS</td><td>HTTPS</td></tr>
<tr><td>WAF, DDoS, Turnstile</td><td>Seguridad</td></tr>
<tr><td>Workers y Pages</td><td>Ejecutar código y publicar sitios sin servidor propio</td></tr>
<tr><td>R2, KV, D1</td><td>Guardar archivos y datos</td></tr>
<tr><td>Zero Trust (Access, Tunnel)</td><td>Acceso privado sin VPN clásica</td></tr>
</table>
<p>Tiene un plan <b>Free</b> que incluye DNS, CDN, certificado y protección DDoS. No es un hosting tradicional: tu servidor sigue existiendo, salvo que publiques todo en Workers/Pages.</p>`,
        exercises: [
          mc('cf-1-01', '¿Qué rol cumple Cloudflare cuando un registro está con la nube naranja?', [
            ['Proxy inverso entre el visitante y tu servidor', 1, 'El visitante se conecta a Cloudflare y Cloudflare al origen.'],
            ['Antivirus instalado en la computadora del visitante', 0, 'No instala nada en la máquina del visitante para esto.'],
            ['Reemplaza el código de tu sitio', 0, 'Pasa el tráfico; no reescribe tu aplicación.'],
            ['Es solo el vendedor del dominio', 0, 'Puede registrar dominios, pero eso no es lo que hace el proxy.']
          ], 'Está en el medio del camino: por eso puede acelerar, proteger y cifrar.', 'Pensá por dónde pasa el pedido.'),
          mt('cf-1-02', 'Uní cada necesidad con la herramienta.', [
            ['Que las imágenes carguen rápido en otro continente', 'CDN / Caché'],
            ['Bloquear pedidos que intentan inyectar SQL', 'WAF'],
            ['Correr código sin administrar un servidor', 'Workers'],
            ['Guardar fotos que suben los usuarios', 'R2'],
            ['Publicar un panel de tu casa sin abrir puertos', 'Tunnel']
          ], 'Cada producto resuelve una parte: entrega, filtrado, cómputo, almacenamiento y conectividad.'),
          tf('cf-1-03', 'Marcá V o F.', [
            ['Con Cloudflare delante ya no necesitás un servidor para tu aplicación PHP.', 0, 'El origen sigue ejecutando tu aplicación; Cloudflare la protege y acelera.'],
            ['El plan Free incluye DNS, certificado y protección DDoS.', 1, 'Son parte del plan gratuito.'],
            ['Anycast significa que una misma IP se atiende desde muchos lugares.', 1, 'El enrutamiento lleva a cada usuario a un centro de datos conveniente.'],
            ['Cloudflare vuelve imposible que hackeen tu sitio.', 0, 'Reduce riesgos, pero un código vulnerable o una contraseña débil siguen siendo problemas.']
          ], 'Cloudflare es una capa más de defensa en profundidad, no la única.'),
          od('cf-1-04', 'Ordená el recorrido de un pedido a un sitio detrás de Cloudflare, cuando el archivo <b>no</b> está en caché.', [
            'El navegador pregunta por DNS la IP del dominio',
            'Recibe una IP de Cloudflare',
            'Se conecta al centro de datos cercano (HTTPS)',
            'Cloudflare aplica las reglas de seguridad',
            'Cloudflare pide el archivo al servidor de origen',
            'Responde al navegador y guarda una copia si corresponde'
          ], 'Primero DNS, después conexión al borde, filtrado, origen y respuesta.', ['El navegador se conecta directo a la IP del origen']),
          mc('cf-1-05', '¿Qué es el servidor de <b>origen</b>?', [
            ['Tu servidor, donde vive realmente la aplicación', 1, 'Es de donde Cloudflare obtiene el contenido.'],
            ['El centro de datos de Cloudflare más cercano', 0, 'Eso es el borde (edge).'],
            ['El registrador del dominio', 0, 'El registrador solo gestiona el nombre.'],
            ['La computadora del visitante', 0, 'Ese es el cliente.']
          ], 'Origen = tu servidor. Borde = la red de Cloudflare.'),
          cl('cf-1-06', '¿Esto lo resuelve Cloudflare o sigue siendo tarea tuya?', ['Ayuda Cloudflare', 'Sigue siendo tuyo'], [
            ['Absorber un ataque de millones de pedidos', 0, 'La protección DDoS está en el borde.'],
            ['Corregir un error lógico de tu programa', 1, 'Eso es tu código.'],
            ['Servir CSS e imágenes desde cerca', 0, 'Es la CDN.'],
            ['Hacer copias de seguridad de tu base de datos propia', 1, 'La caché no es un backup.'],
            ['Dar HTTPS entre el visitante y el borde', 0, 'Certificado universal.']
          ], 'Cubre red, entrega y filtrado; tu aplicación y tus datos siguen siendo tu responsabilidad.'),
          mc('cf-1-07', '¿Por qué ocultar la IP del origen mejora la seguridad?', [
            ['Un atacante no puede saltarse a Cloudflare y atacar el servidor directo', 1, 'Si conoce la IP, puede evitar el WAF y la protección DDoS.'],
            ['Porque cifra la base de datos', 0, 'No tiene relación con la base.'],
            ['Porque cambia la contraseña del servidor', 0, 'No toca credenciales.'],
            ['Porque hace el dominio más corto', 0, 'No cambia el nombre.']
          ], 'Conviene además configurar el firewall del servidor para aceptar tráfico web solo desde Cloudflare.'),
          tf('cf-1-08', '1.1.1.1 y la cuenta. Marcá V o F.', [
            ['1.1.1.1 es un resolver DNS público de Cloudflare que cualquiera puede usar.', 1, 'Lo configurás en tu dispositivo o router, aunque no tengas sitio.'],
            ['Para usar 1.1.1.1 tenés que comprar un dominio.', 0, 'No hace falta cuenta ni dominio.'],
            ['Conviene activar la verificación en dos pasos en la cuenta de Cloudflare.', 1, 'Quien entra a la cuenta controla tu dominio entero.']
          ], 'La cuenta que maneja el DNS es crítica: 2FA siempre.')
        ]
      },

      /* ============ 2. DNS ============ */
      {
        id: 'cf-2', title: 'DNS: nameservers, registros y la nube naranja', level: 1, req: ['cf-1'],
        lesson: `
<p>Para usar Cloudflare con tu dominio, en general <b>cambiás los nameservers</b> en el registrador (donde compraste el dominio) por los dos que Cloudflare te asigna. Desde entonces el DNS se administra en Cloudflare. La propagación puede tardar hasta un día.</p>
<table><tr><th>Registro</th><th>Apunta a</th><th>Ejemplo</th></tr>
<tr><td><b>A</b></td><td>IPv4</td><td><code>@ → 203.0.113.10</code></td></tr>
<tr><td><b>AAAA</b></td><td>IPv6</td><td><code>@ → 2001:db8::10</code></td></tr>
<tr><td><b>CNAME</b></td><td>otro nombre</td><td><code>www → mitienda.com.ar</code></td></tr>
<tr><td><b>MX</b></td><td>servidor de correo (con prioridad; menor = primero)</td><td><code>@ → mail.mitienda.com.ar (10)</code></td></tr>
<tr><td><b>TXT</b></td><td>texto: SPF, DKIM, DMARC, verificaciones</td><td><code>v=spf1 mx -all</code></td></tr>
</table>
<p><code>@</code> representa el dominio raíz.</p>
<h4>Proxied ☁🟠 vs DNS only ☁⚪</h4>
<ul>
<li><b>Proxied</b>: el DNS devuelve IPs de Cloudflare. Hay caché, WAF, certificado y la IP real queda oculta.</li>
<li><b>DNS only</b>: devuelve tu IP real. Cloudflare solo resuelve el nombre.</li>
</ul>
<p>Solo se pueden proxear <b>A, AAAA y CNAME</b>, y el proxy está pensado para tráfico <b>HTTP/HTTPS</b> (puertos web). SSH, FTP o correo necesitan <b>DNS only</b> (o productos específicos como Tunnel o Spectrum).</p>`,
        exercises: [
          mt('cf-2-01', 'Uní cada tipo de registro con su función.', [
            ['A', 'Nombre → dirección IPv4'], ['AAAA', 'Nombre → dirección IPv6'], ['CNAME', 'Nombre → otro nombre'], ['MX', 'Quién recibe el correo'], ['TXT', 'Texto: SPF y verificaciones']
          ], 'Son los cinco que más vas a usar.'),
          cl('cf-2-02', '¿Proxied o DNS only?', ['Proxied (naranja)', 'DNS only (gris)'], [
            ['Sitio web principal (HTTPS)', 0, 'Querés caché y protección.'],
            ['www del sitio', 0, 'Mismo caso que la raíz.'],
            ['Host para entrar por SSH', 1, 'SSH no es HTTP: el proxy no lo deja pasar.'],
            ['Host del servidor de correo (al que apunta el MX)', 1, 'El correo no pasa por el proxy web.'],
            ['API pública por HTTPS', 0, 'Se beneficia del WAF y rate limiting.']
          ], 'Web → proxied. Otros protocolos → DNS only.'),
          mc('cf-2-03', 'Querés que <code>www.mitienda.com.ar</code> vaya al mismo lugar que el dominio raíz. ¿Qué creás?', [
            ['CNAME www → mitienda.com.ar', 1, 'Un alias: si cambia la IP de la raíz, www la sigue.'],
            ['MX www → mitienda.com.ar', 0, 'MX es para correo.'],
            ['A www → mitienda.com.ar', 0, 'Un registro A necesita una IP, no un nombre.'],
            ['TXT www → mitienda.com.ar', 0, 'TXT no dirige tráfico.']
          ], 'CNAME = alias de un nombre.'),
          od('cf-2-04', 'Ordená los pasos para pasar un dominio que ya tenés a Cloudflare.', [
            'Agregar el dominio en la cuenta (Add a domain)',
            'Revisar que se hayan importado bien los registros DNS',
            'Copiar los dos nameservers asignados',
            'Cambiarlos en el registrador del dominio',
            'Esperar hasta que el dominio figure como Active'
          ], 'Revisar los registros <b>antes</b> de cambiar nameservers evita cortar el correo o el sitio.', ['Borrar todos los registros del dominio']),
          tf('cf-2-05', 'Marcá V o F.', [
            ['Con un registro proxied, un ping al dominio muestra la IP real de tu servidor.', 0, 'Muestra una IP de Cloudflare.'],
            ['Un registro MX no se puede proxear.', 1, 'Solo A, AAAA y CNAME.'],
            ['En el MX, el número de prioridad más bajo se intenta primero.', 1, '10 va antes que 20.'],
            ['Cambiar a Cloudflare te obliga a transferir el dominio.', 0, 'Alcanza con cambiar nameservers; el registrador puede seguir siendo el mismo.']
          ], 'Registrador, DNS y proxy son tres cosas distintas.'),
          mc('cf-2-06', 'Tenés la web proxied, pero un registro <code>directo.mitienda.com.ar</code> en DNS only apunta a la misma IP. ¿Qué problema hay?', [
            ['Cualquiera puede descubrir la IP real y saltarse la protección', 1, 'Ese registro la publica.'],
            ['El sitio principal deja de funcionar', 0, 'Sigue funcionando.'],
            ['Se duplica la caché', 0, 'Lo gris no usa caché.'],
            ['Ninguno', 0, 'La IP queda expuesta.']
          ], 'Revisá todos los registros que apuntan al origen, no solo el principal.'),
          mc('cf-2-07', '¿Para qué sirve <b>DNSSEC</b>?', [
            ['Firmar las respuestas DNS para que no se puedan falsificar', 1, 'Permite verificar que la respuesta es auténtica.'],
            ['Ocultar la IP del origen', 0, 'Eso lo hace el proxy.'],
            ['Cifrar el contenido de la página', 0, 'Eso es TLS.'],
            ['Acelerar la caché', 0, 'No tiene relación.']
          ], 'DNSSEC da autenticidad al DNS; no cifra la web.'),
          cl('cf-2-08', '¿Qué registro usarías?', ['A', 'CNAME', 'MX', 'TXT'], [
            ['blog → 198.51.100.4', 0, 'Va a una IPv4.'],
            ['tienda → tienda.proveedor.com', 1, 'Va a un nombre.'],
            ['Indicar qué servidores pueden enviar correo en tu nombre (SPF)', 3, 'SPF se publica como TXT.'],
            ['Recibir correos @mitienda.com.ar', 2, 'MX indica el servidor de correo.']
          ], 'IP → A; nombre → CNAME; correo entrante → MX; políticas y verificaciones → TXT.')
        ]
      },

      /* ============ 3. SSL/TLS ============ */
      {
        id: 'cf-3', title: 'SSL/TLS: los modos de cifrado', level: 2, req: ['cf-2'],
        lesson: `
<p>Con el proxy hay <b>dos tramos</b> distintos: visitante ↔ Cloudflare y Cloudflare ↔ origen. El modo de SSL/TLS decide cómo es el segundo.</p>
<table><tr><th>Modo</th><th>Visitante ↔ CF</th><th>CF ↔ Origen</th><th>Cuándo</th></tr>
<tr><td><b>Off</b></td><td>sin cifrar</td><td>sin cifrar</td><td>nunca</td></tr>
<tr><td><b>Flexible</b></td><td>cifrado</td><td><b>sin cifrar</b></td><td>evitarlo</td></tr>
<tr><td><b>Full</b></td><td>cifrado</td><td>cifrado, no valida el certificado</td><td>transición</td></tr>
<tr><td><b>Full (strict)</b></td><td>cifrado</td><td>cifrado y certificado válido</td><td><b>lo recomendado</b></td></tr>
</table>
<ul>
<li><b>Universal SSL</b>: certificado gratis en el borde, para el visitante.</li>
<li><b>Origin CA</b>: certificado gratis para instalar en tu servidor. Solo Cloudflare confía en él.</li>
<li><b>Bucle de redirecciones</b> (<code>ERR_TOO_MANY_REDIRECTS</code>): modo Flexible + un servidor que obliga a usar HTTPS. Cloudflare pide por HTTP, el servidor redirige a HTTPS, y vuelta a empezar. Solución: Full (strict).</li>
<li><b>Always Use HTTPS</b> redirige http → https en el borde. <b>HSTS</b> le dice al navegador que use siempre HTTPS (activarlo solo si estás seguro: cuesta revertirlo).</li>
</ul>`,
        exercises: [
          mt('cf-3-01', 'Uní cada modo con lo que pasa entre Cloudflare y tu servidor.', [
            ['Flexible', 'Viaja sin cifrar'], ['Full', 'Cifrado pero sin validar el certificado'], ['Full (strict)', 'Cifrado y certificado verificado'], ['Off', 'Ni el visitante usa cifrado']
          ], 'Solo Full (strict) evita que alguien se haga pasar por tu origen.'),
          mc('cf-3-02', 'Activaste Cloudflare y el sitio muestra <code>ERR_TOO_MANY_REDIRECTS</code>. Causa más probable:', [
            ['SSL en Flexible y el servidor redirige todo a HTTPS', 1, 'Cloudflare siempre llega por HTTP y lo vuelven a redirigir.'],
            ['El registro A tiene una IP inexistente', 0, 'Eso daría un error 52x.'],
            ['Falta el registro MX', 0, 'No afecta la web.'],
            ['La caché está llena', 0, 'No genera bucles de este tipo.']
          ], 'Pasá a Full (strict) con un certificado válido en el origen.'),
          tf('cf-3-03', 'Marcá V o F.', [
            ['Con Flexible el candado del navegador garantiza cifrado de punta a punta.', 0, 'El tramo al origen va en claro aunque el visitante vea el candado.'],
            ['Un certificado Origin CA sirve para Full (strict).', 1, 'Cloudflare confía en él.'],
            ['Un certificado Origin CA sirve para que visiten tu servidor directo sin advertencias.', 0, 'Los navegadores no confían en esa autoridad.'],
            ['Full acepta un certificado autofirmado en el origen.', 1, 'Cifra, pero no valida quién es.']
          ], 'El candado del visitante solo habla del primer tramo.'),
          cl('cf-3-04', '¿Qué modos funcionan (sin error) en cada caso? Elegí el <b>más seguro posible</b>.', ['Full (strict)', 'Full', 'Flexible'], [
            ['Origen con certificado de una autoridad pública vigente', 0, 'Se puede validar.'],
            ['Origen con certificado Origin CA de Cloudflare', 0, 'También valida.'],
            ['Origen con certificado autofirmado que todavía no podés cambiar', 1, 'Cifra sin validar. Solo provisorio.'],
            ['Origen que no tiene HTTPS en absoluto', 2, 'Es lo único que funciona, pero lo correcto es instalar un certificado.']
          ], 'La meta es siempre llegar a Full (strict).'),
          mc('cf-3-05', '¿Qué hace <b>Always Use HTTPS</b>?', [
            ['Redirige en el borde los pedidos http:// a https://', 1, 'El visitante termina siempre cifrado.'],
            ['Instala un certificado en tu servidor', 0, 'Eso es Origin Server.'],
            ['Cifra la base de datos', 0, 'No tiene relación.'],
            ['Bloquea a quien no use Chrome', 0, 'Nada que ver.']
          ], 'Es una redirección 301 hecha por Cloudflare.'),
          mc('cf-3-06', '¿Qué conviene en <b>Minimum TLS Version</b> hoy?', [
            ['1.2 o superior', 1, 'TLS 1.0 y 1.1 están obsoletos.'],
            ['1.0, así entra todo el mundo', 0, 'Mantiene protocolos inseguros.'],
            ['Da igual', 0, 'Las versiones viejas tienen debilidades conocidas.'],
            ['Desactivar TLS', 0, 'Te quedarías sin HTTPS.']
          ], '1.2 como mínimo es el estándar razonable.'),
          tf('cf-3-07', 'HSTS. Marcá V o F.', [
            ['HSTS hace que el navegador recuerde usar solo HTTPS para el dominio.', 1, 'Es una cabecera que el navegador guarda un tiempo.'],
            ['Si después perdés el HTTPS, los visitantes con HSTS guardado entran igual por HTTP.', 0, 'Quedan sin acceso hasta que venza.']
          ], 'Activalo cuando HTTPS ya funcione de forma estable.'),
          od('cf-3-08', 'Ordená la forma segura de pasar de Flexible a Full (strict).', [
            'Crear un certificado de origen (Origin CA o uno público)',
            'Instalarlo en tu servidor y habilitar el puerto 443',
            'Cambiar el modo a Full (strict)',
            'Probar el sitio y recién ahí activar HSTS'
          ], 'Primero el certificado, después el modo: al revés da error 526 o 525.', ['Apagar SSL mientras tanto'])
        ]
      },

      /* ============ 4. caché ============ */
      {
        id: 'cf-4', title: 'CDN y caché', level: 2, req: ['cf-2'],
        lesson: `
<p>La <b>caché</b> guarda en el borde una copia de la respuesta del origen. El próximo visitante la recibe sin molestar a tu servidor.</p>
<p>Por defecto Cloudflare guarda <b>archivos estáticos según su extensión</b> (CSS, JS, imágenes, fuentes…). <b>El HTML y las respuestas de API no</b>, salvo que lo pidas con una <b>Cache Rule</b>.</p>
<p>La cabecera <code>cf-cache-status</code> dice qué pasó:</p>
<table><tr><th>Valor</th><th>Significa</th></tr>
<tr><td><b>HIT</b></td><td>salió de la caché</td></tr>
<tr><td><b>MISS</b></td><td>no estaba; se pidió al origen y se guardó</td></tr>
<tr><td><b>EXPIRED</b></td><td>había copia pero venció</td></tr>
<tr><td><b>BYPASS</b></td><td>se indicó no usar caché</td></tr>
<tr><td><b>DYNAMIC</b></td><td>ese contenido no se considera cacheable (típico del HTML)</td></tr>
</table>
<ul>
<li><b>TTL</b>: cuánto dura la copia. <b>Edge TTL</b> en Cloudflare, <b>Browser TTL</b> en el navegador.</li>
<li><b>Purge</b>: borrar copias. Mejor <b>Custom Purge</b> (solo lo que cambió) que Purge Everything, que manda todo el tráfico al origen de golpe.</li>
<li><b>Development Mode</b>: saltea la caché por 3 horas mientras trabajás.</li>
<li><b>Versionar</b> archivos (<code>app.v2.css</code>) evita tener que purgar.</li>
<li><b>Peligro</b>: cachear páginas personalizadas (con sesión) puede mostrarle a uno los datos de otro.</li>
</ul>`,
        exercises: [
          mt('cf-4-01', 'Uní cada valor de <code>cf-cache-status</code>.', [
            ['HIT', 'Se respondió desde la caché'], ['MISS', 'No estaba y se pidió al origen'], ['EXPIRED', 'La copia había vencido'], ['BYPASS', 'Se salteó la caché a propósito'], ['DYNAMIC', 'No se considera cacheable']
          ], 'Mirar esta cabecera es la primera forma de diagnosticar la caché.'),
          cl('cf-4-02', '¿Se cachea con la configuración por defecto?', ['Sí', 'No'], [
            ['/estilos.css', 0, 'Extensión estática.'], ['/logo.png', 0, 'Imagen.'], ['/app.js', 0, 'Script.'], ['/ (página HTML)', 1, 'El HTML no se cachea por defecto.'], ['/api/carrito', 1, 'Respuesta dinámica.']
          ], 'Estático por extensión sí; HTML y API no.'),
          mc('cf-4-03', 'Subiste un <code>estilos.css</code> nuevo y los visitantes ven el viejo. ¿La mejor acción?', [
            ['Custom Purge de la URL de ese archivo', 1, 'Renueva solo lo que cambió.'],
            ['Purge Everything', 0, 'Funciona, pero sobrecarga el origen sin necesidad.'],
            ['Borrar el registro DNS', 0, 'Tirarías abajo el sitio.'],
            ['Apagar SSL', 0, 'No tiene relación.']
          ], 'Y a futuro: nombres versionados.'),
          od('cf-4-04', 'Un archivo estático pedido por primera vez y luego otra vez. Ordená.', [
            'Primer pedido: no está en el borde (MISS)', 'Cloudflare lo pide al origen', 'Guarda la copia y responde', 'Segundo pedido: se responde desde la copia (HIT)'
          ], 'La primera visita en cada centro de datos suele ser MISS.'),
          tf('cf-4-05', 'Marcá V o F.', [
            ['Development Mode borra la caché para siempre.', 0, 'La saltea por 3 horas y después vuelve.'],
            ['Cachear la página "Mi cuenta" igual para todos es seguro.', 0, 'Se podrían filtrar datos de un usuario a otro.'],
            ['Una tasa alta de HIT reduce la carga del origen.', 1, 'Esos pedidos no llegan a tu servidor.'],
            ['Usar app.v2.js en lugar de app.js obliga al borde a pedir el archivo nuevo.', 1, 'Es una URL distinta.']
          ], 'La caché es potente y peligrosa a la vez: decidí qué es público.'),
          { id: 'cf-4-06', type: 'steps', q: 'Cuenta de ahorro de la caché, con datos al azar.',
            gen: (R) => {
              const tot = R.int(2, 9) * 100000, pct = R.pick([60, 70, 80, 90]);
              const hit = (tot * pct) / 100;
              return {
                q: `<div>Tu sitio recibe <b>${tot}</b> pedidos por día y el <b>${pct}%</b> sale de la caché (HIT).</div>`,
                steps: [
                  { q: '¿Cuántos pedidos se sirven desde la caché?', a: hit, tol: 0, explain: `${tot} × ${pct}/100 = ${hit}.` },
                  { q: '¿Cuántos llegan al origen?', a: tot - hit, tol: 0, explain: `${tot} − ${hit} = ${tot - hit}.` }
                ]
              };
            },
            explain: 'Cada punto de HIT es trabajo que tu servidor no hace.' },
          mc('cf-4-07', 'Querés que el HTML del blog (<code>/blog/…</code>) se guarde en el borde. ¿Qué usás?', [
            ['Una Cache Rule que lo marque como elegible para caché', 1, 'Así se cachea contenido que por defecto no.'],
            ['Un registro TXT', 0, 'El DNS no controla la caché.'],
            ['El modo Flexible', 0, 'Es de cifrado.'],
            ['Under Attack Mode', 0, 'Es de seguridad.']
          ], 'Las Cache Rules deciden por ruta, host y otras condiciones.'),
          mc('cf-4-08', '¿Qué diferencia Browser TTL de Edge TTL?', [
            ['El primero es cuánto guarda el navegador; el segundo, cuánto guarda Cloudflare', 1, 'Y el del navegador no lo podés purgar a distancia.'],
            ['Son lo mismo', 0, 'Viven en lugares distintos.'],
            ['El Edge TTL es para correo', 0, 'No.'],
            ['El Browser TTL cifra', 0, 'No cifra.']
          ], 'Un Browser TTL muy largo sobre un archivo que cambia da dolores de cabeza.')
        ]
      },

      /* ============ 5. seguridad ============ */
      {
        id: 'cf-5', title: 'Seguridad: DDoS, WAF, límites y bots', level: 2, req: ['cf-2'],
        lesson: `
<ul>
<li><b>DDoS</b>: muchísimas máquinas saturan un servicio. La protección es automática y absorbe el ataque en el borde.</li>
<li><b>WAF</b> (Web Application Firewall): mira cada pedido HTTP. Tiene reglas administradas (contra inyección SQL, XSS, etc.) y <b>reglas personalizadas</b> tuyas.</li>
<li><b>Rate limiting</b>: limita cuántos pedidos puede hacer alguien en un período. Ideal para <code>/login</code>.</li>
<li><b>Bot Fight Mode</b> frena bots conocidos. <b>Turnstile</b> es la alternativa de Cloudflare al CAPTCHA, casi sin fricción.</li>
<li><b>I'm Under Attack Mode</b>: desafía a <i>todos</i> los visitantes. Solo para emergencias: molesta a la gente y puede romper APIs.</li>
</ul>
<p>Una regla personalizada = <b>condición</b> + <b>acción</b>:</p>
<pre class="code">(ip.src.country ne "AR" and starts_with(http.request.uri.path, "/admin"))  →  Block</pre>
<table><tr><th>Acción</th><th>Efecto</th></tr>
<tr><td>Block</td><td>rechaza (403)</td></tr>
<tr><td>Managed Challenge</td><td>Cloudflare decide cómo verificar que es humano</td></tr>
<tr><td>JS Challenge</td><td>el navegador debe resolver una prueba con JavaScript</td></tr>
<tr><td>Skip</td><td>deja pasar salteando otras reglas</td></tr>
</table>
<p>Las reglas se evalúan <b>en orden</b>.</p>`,
        exercises: [
          mt('cf-5-01', 'Uní problema y defensa.', [
            ['Miles de intentos de contraseña en /login', 'Rate limiting'], ['Intentos de inyección SQL en un formulario', 'Reglas del WAF'], ['Millones de pedidos para tirar el sitio', 'Protección DDoS'], ['Spam en un formulario de registro', 'Turnstile'], ['Acceso a /admin desde otros países', 'Custom rule']
          ], 'Cada defensa mira algo distinto: volumen, contenido, frecuencia u origen.'),
          mc('cf-5-02', '¿Qué pedidos bloquea <code>(ip.src.country ne "AR" and starts_with(http.request.uri.path, "/admin"))</code>?', [
            ['Los que van a /admin… desde fuera de Argentina', 1, 'Tienen que cumplirse las dos condiciones.'],
            ['Todos los de fuera de Argentina', 0, 'También exige la ruta /admin.'],
            ['Todos los que van a /admin', 0, 'Desde Argentina pasan.'],
            ['Los de Argentina a /admin', 0, '<code>ne</code> significa distinto.']
          ], '<code>and</code> exige ambas; <code>ne</code> es "no igual".', 'Leé cada parte por separado.'),
          tf('cf-5-03', 'Marcá V o F.', [
            ['Under Attack Mode conviene dejarlo siempre activado.', 0, 'Agrega fricción a todos y puede romper clientes que no son navegadores.'],
            ['El orden de las reglas del WAF importa.', 1, 'Una regla Skip o Block anterior decide antes.'],
            ['Una API consumida por una app móvil puede romperse con un desafío de navegador.', 1, 'La app no puede resolverlo.'],
            ['Bloquear países es suficiente para estar seguro.', 0, 'Con una VPN se cambia de país; es una capa más.']
          ], 'Las defensas se combinan.'),
          cl('cf-5-04', '¿Block, Challenge o Skip?', ['Block', 'Challenge', 'Skip'], [
            ['Pedidos a archivos que solo busca un atacante (/.env)', 0, 'Nadie legítimo los pide.'],
            ['Visitantes con comportamiento dudoso que podrían ser humanos', 1, 'Se les da la chance de demostrarlo.'],
            ['El servicio de monitoreo propio, con IP conocida, que las reglas frenaban por error', 2, 'Se lo exceptúa.']
          ], 'Bloquear lo claramente malo, desafiar lo dudoso, exceptuar lo propio.'),
          mc('cf-5-05', '¿Qué regla de límite es razonable para <code>/login</code>?', [
            ['Unos pocos intentos por minuto por IP', 1, 'Una persona no necesita cientos.'],
            ['1.000.000 por segundo', 0, 'No limita nada.'],
            ['0 pedidos', 0, 'Nadie podría entrar.'],
            ['1 pedido por año', 0, 'Inutiliza el login.']
          ], 'El límite tiene que dejar usar el sitio y frenar la fuerza bruta.'),
          tf('cf-5-06', 'Tokens y cuenta. Marcá V o F.', [
            ['Para un script conviene un API Token con permisos mínimos.', 1, 'Si se filtra, el daño es acotado.'],
            ['La Global API Key es la opción más segura para compartir.', 0, 'Tiene control total de la cuenta.'],
            ['Un token pegado en un repositorio público hay que revocarlo y crear otro.', 1, 'Borrarlo del código no alcanza: ya pudo ser copiado.']
          ], 'Principio de mínimo privilegio.'),
          mc('cf-5-07', '¿Cuáles de estas medidas ayudan aunque el atacante conozca la IP del origen?', [
            ['Firewall del servidor que solo acepta tráfico web desde Cloudflare', 1, 'El ataque directo se rechaza.'],
            ['Publicar el servicio mediante Tunnel sin puertos abiertos', 1, 'No hay a qué conectarse.'],
            ['Una Custom rule del WAF', 0, 'El ataque directo no pasa por el WAF.'],
            ['Subir el Browser TTL', 0, 'No tiene relación.']
          ], 'Lo que va directo al origen no ve ninguna regla de Cloudflare.'),
          od('cf-5-08', 'Tu sitio está bajo ataque ahora. Ordená una respuesta razonable.', [
            'Confirmar en las analíticas qué se está atacando', 'Activar Under Attack Mode para aliviar', 'Crear reglas específicas para el patrón (ruta, país, agente)', 'Desactivar Under Attack Mode cuando las reglas alcancen'
          ], 'Primero entender, aliviar, afinar y volver a la normalidad.', ['Borrar el dominio de Cloudflare'])
        ]
      },

      /* ============ 6. errores ============ */
      {
        id: 'cf-6', title: 'Errores 52x y diagnóstico', level: 3, req: ['cf-3', 'cf-4'],
        lesson: `
<p>Los errores <b>520–526</b> son propios de Cloudflare y casi siempre apuntan al <b>tramo Cloudflare ↔ origen</b>.</p>
<table><tr><th>Código</th><th>Significado</th><th>Revisar</th></tr>
<tr><td><b>520</b></td><td>el origen devolvió algo inesperado</td><td>registros de errores de la aplicación</td></tr>
<tr><td><b>521</b></td><td>el servidor rechaza la conexión</td><td>¿está encendido el servicio web? ¿el firewall bloquea a Cloudflare?</td></tr>
<tr><td><b>522</b></td><td>la conexión no se completa a tiempo</td><td>servidor saturado, firewall, IP equivocada</td></tr>
<tr><td><b>523</b></td><td>origen inalcanzable</td><td>ruta de red, IP del registro DNS</td></tr>
<tr><td><b>524</b></td><td>conectó, pero la respuesta tardó demasiado</td><td>procesos largos: pasarlos a segundo plano</td></tr>
<tr><td><b>525</b></td><td>falló el saludo TLS</td><td>¿el origen tiene HTTPS bien configurado?</td></tr>
<tr><td><b>526</b></td><td>certificado inválido (Full strict)</td><td>vencido, autofirmado o de otro nombre</td></tr>
</table>
<p>Para aislar el problema: probá el origen directamente, o poné el registro en <b>DNS only</b> por un momento (ojo: expone la IP y quita protecciones).</p>`,
        exercises: [
          mt('cf-6-01', 'Uní cada error con su causa.', [
            ['521', 'El servidor web rechaza la conexión'], ['522', 'La conexión agota el tiempo'], ['524', 'La respuesta tarda demasiado'], ['525', 'Falla el saludo TLS'], ['526', 'Certificado del origen inválido']
          ], '525 y 526 son de cifrado; 521–524, de conexión y tiempos.'),
          mc('cf-6-02', 'Venció el certificado de tu servidor y usás Full (strict). ¿Qué error ven?', [
            ['526', 1, 'Cloudflare no puede validar el certificado.'], ['521', 0, 'El servidor sí acepta la conexión.'], ['524', 0, 'No es un problema de demora.'], ['404', 0, 'No es una página inexistente.']
          ], 'Renovar el certificado o instalar uno Origin CA.'),
          mc('cf-6-03', 'Un reporte en PDF tarda varios minutos en generarse y devuelve 524. ¿Solución de fondo?', [
            ['Generarlo en segundo plano y avisar o consultar cuando esté listo', 1, 'El pedido HTTP responde rápido.'],
            ['Activar Under Attack Mode', 0, 'No acelera nada.'],
            ['Purgar la caché', 0, 'El reporte sigue tardando.'],
            ['Cambiar a Flexible', 0, 'No es un problema de cifrado.']
          ], '524 = el origen tardó demasiado en contestar.'),
          cl('cf-6-04', '¿Dónde está el problema?', ['Tu origen o su conexión', 'Tu configuración en Cloudflare'], [
            ['521: el servicio web está apagado', 0, 'El servidor no atiende.'],
            ['NXDOMAIN: falta el registro DNS', 1, 'Se crea en DNS › Records.'],
            ['403 por una regla personalizada demasiado amplia', 1, 'Hay que ajustar la regla.'],
            ['524: consulta lentísima en la base', 0, 'Es rendimiento del origen.']
          ], 'Antes de tocar nada, ubicá el tramo que falla.'),
          od('cf-6-05', 'Ordená un diagnóstico de un error 521.', [
            'Comprobar que el servicio web del servidor esté corriendo', 'Verificar que escuche en el puerto 80 o 443', 'Revisar que el firewall permita las IPs de Cloudflare', 'Confirmar que el registro DNS apunte a la IP correcta'
          ], 'De adentro hacia afuera.'),
          tf('cf-6-06', 'Marcá V o F.', [
            ['Un 521 se arregla purgando la caché.', 0, 'El origen no responde: purgar incluso empeora.'],
            ['Un 404 normalmente viene de tu aplicación, no es un error propio de Cloudflare.', 1, 'Es la página que no existe en el origen.'],
            ['Poner DNS only para probar expone la IP del servidor.', 1, 'Por eso solo momentáneamente.']
          ], 'Los códigos te dicen dónde mirar.'),
          mc('cf-6-07', '¿Qué error esperás si el modo es Full pero el servidor solo atiende HTTP en el puerto 80?', [
            ['525', 1, 'No logra establecer TLS con el origen.'], ['526', 0, 'Para eso habría un certificado que validar.'], ['200', 0, 'No puede conectar cifrado.'], ['301', 0, 'No es una redirección.']
          ], 'Habilitá HTTPS en el origen.'),
          mc('cf-6-08', 'Para ver si la caché está actuando sobre un archivo, ¿qué mirás?', [
            ['La cabecera cf-cache-status', 1, 'En las herramientas de desarrollo (Network) o con <code>curl -I</code>.'],
            ['El registro MX', 0, 'Es de correo.'],
            ['El color del candado', 0, 'Habla del cifrado.'],
            ['Los nameservers', 0, 'Son de DNS.']
          ], '<code>curl -I https://tusitio/archivo.css</code> muestra las cabeceras.')
        ]
      },

      /* ============ 7. Workers y Pages ============ */
      {
        id: 'cf-7', title: 'Workers y Pages: código en el borde', level: 2, req: ['cf-1'],
        lesson: `
<p>Un <b>Worker</b> es código (JavaScript/TypeScript, también otros vía Wasm) que corre en la red de Cloudflare, cerca del usuario. No administrás servidores (<b>serverless</b>). Usa <i>isolates</i> de V8, mucho más livianos que una máquina o contenedor.</p>
<pre class="code">export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === "/api/hora") {
      return new Response(new Date().toISOString());
    }
    return new Response("No encontrado", { status: 404 });
  },
};</pre>
<ul>
<li><code>request</code>: el pedido. <code>env</code>: variables, secretos y <b>bindings</b> (acceso a R2, KV, D1…). <code>ctx.waitUntil()</code>: seguir trabajando después de responder.</li>
<li><b>Wrangler</b> es la herramienta de consola: <code>npm create cloudflare@latest</code>, <code>npx wrangler dev</code> (probar), <code>npx wrangler deploy</code> (publicar).</li>
<li>Se publica en <code>nombre.tu-subdominio.workers.dev</code> o en una <b>ruta</b> o dominio propio.</li>
<li><b>Pages</b>: para sitios estáticos y full-stack, conectable a GitHub (cada push publica; cada rama tiene vista previa). Hoy Workers también sirve archivos estáticos y es el camino que Cloudflare promueve para proyectos nuevos.</li>
<li>El plan Free incluye 100.000 pedidos por día.</li>
<li>Los secretos van con <code>wrangler secret put</code>, nunca escritos en el código.</li>
</ul>`,
        exercises: [
          { id: 'cf-7-01', type: 'fill', lang: 'js', q: 'Completá el Worker mínimo.', code: `export [[0]] {\n  async [[1]](request, env, ctx) {\n    return new [[2]]('Hola');\n  },\n};`,
            blanks: [{ a: ['default'], hint: 'exportación principal' }, { a: ['fetch'], hint: 'el handler de pedidos HTTP' }, { a: ['Response'], hint: 'el objeto de respuesta' }],
            explain: '<code>export default</code> con un método <code>fetch</code> que devuelve un <code>Response</code>.' },
          mt('cf-7-02', 'Uní cada comando o concepto.', [
            ['wrangler dev', 'Probar el Worker mientras desarrollás'], ['wrangler deploy', 'Publicarlo en la red'], ['wrangler secret put', 'Guardar una clave de forma segura'], ['env', 'Variables, secretos y bindings'], ['workers.dev', 'Subdominio gratuito de publicación']
          ], 'Wrangler es la herramienta oficial de consola.'),
          { id: 'cf-7-03', type: 'output', lang: 'js', q: 'El Worker recibe <code>https://x.dev/api/b</code>. ¿Qué texto devuelve? Escribí lo que mostraría.',
            code: `const ruta = "/api/b";\nlet r = "404";\nif (ruta === "/api/a") r = "A";\nelse if (ruta.startsWith("/api/")) r = "API";\nconsole.log(r);`,
            a: 'API', explain: 'No es exactamente <code>/api/a</code>, pero empieza con <code>/api/</code>.' },
          tf('cf-7-04', 'Marcá V o F.', [
            ['Con Workers tenés que instalar y actualizar un sistema operativo.', 0, 'Es serverless.'],
            ['Una variable global de un Worker es un buen lugar para guardar datos permanentes.', 0, 'Cada instancia puede reiniciarse; usá KV, D1, R2 o Durable Objects.'],
            ['Un mismo Worker puede correr en muchas ciudades.', 1, 'Se despliega en toda la red.'],
            ['Es correcto escribir la clave de una API directamente en el código del repositorio.', 0, 'Va como secreto.']
          ], 'Sin estado local y sin secretos en el código.'),
          mc('cf-7-05', '¿Para cuál de estos casos es ideal un Worker?', [
            ['Redirigir o modificar pedidos según el país antes de llegar al origen', 1, 'Lógica corta en el borde.'],
            ['Una API chica sin servidor propio', 1, 'Caso típico.'],
            ['Entrenar un modelo grande durante días', 0, 'Los Workers tienen límites de CPU y memoria.'],
            ['Correr un videojuego de escritorio', 0, 'No es su función.']
          ], 'Tareas cortas que responden a pedidos o eventos.'),
          od('cf-7-06', 'Ordená el flujo para publicar tu primer Worker desde la consola.', [
            'npm create cloudflare@latest', 'cd mi-worker', 'npx wrangler dev  (probar local)', 'npx wrangler deploy'
          ], 'Crear, entrar, probar, publicar.', ['npx wrangler destroy']),
          mc('cf-7-07', '¿Qué ventaja da conectar un repositorio de GitHub a Pages?', [
            ['Cada push publica y las ramas tienen vistas previas', 1, 'Despliegue continuo.'],
            ['El código deja de necesitar pruebas', 0, 'No reemplaza probar.'],
            ['El sitio se vuelve privado automáticamente', 0, 'Para eso está Access.'],
            ['No hace falta dominio ni URL', 0, 'Igual se publica en una URL.']
          ], 'Es CI/CD sin configurar un servidor.'),
          { id: 'cf-7-08', type: 'steps', q: 'Cupo gratuito de Workers.',
            gen: (R) => {
              const usu = R.int(2, 9) * 500, ped = R.int(4, 15);
              const tot = usu * ped;
              return {
                q: `<div>Tu API tiene <b>${usu}</b> usuarios por día y cada uno hace <b>${ped}</b> pedidos. El plan Free permite 100000 por día.</div>`,
                steps: [
                  { q: '¿Cuántos pedidos diarios hacés?', a: tot, tol: 0, explain: `${usu} × ${ped} = ${tot}.` },
                  { q: '¿Entra en el plan Free?', choices: ['Sí', 'No'], a: tot <= 100000 ? 0 : 1, explain: `${tot} frente a 100000.` }
                ]
              };
            },
            explain: 'Estimar antes de publicar evita sorpresas.' }
        ]
      },

      /* ============ 8. almacenamiento ============ */
      {
        id: 'cf-8', title: 'Guardar datos: R2, KV, D1, Durable Objects y Queues', level: 2, req: ['cf-7'],
        lesson: `
<table><tr><th>Servicio</th><th>Qué es</th><th>Usalo para</th></tr>
<tr><td><b>R2</b></td><td>almacenamiento de objetos, compatible con la API S3, <b>sin costo de salida</b></td><td>fotos, videos, backups</td></tr>
<tr><td><b>Workers KV</b></td><td>clave → valor, lecturas muy rápidas, <b>consistencia eventual</b></td><td>configuración, banderas, datos que cambian poco</td></tr>
<tr><td><b>D1</b></td><td>base SQL basada en SQLite</td><td>usuarios, pedidos, datos relacionales</td></tr>
<tr><td><b>Durable Objects</b></td><td>un objeto único con estado y almacenamiento</td><td>coordinar: chat en vivo, contadores exactos, juegos</td></tr>
<tr><td><b>Queues</b></td><td>cola de mensajes</td><td>trabajo diferido: enviar mails, procesar imágenes</td></tr>
<tr><td><b>Hyperdrive</b></td><td>acelera conexiones a tu PostgreSQL/MySQL existente</td><td>usar una base que ya tenés</td></tr>
</table>
<p><b>Consistencia eventual</b>: después de escribir, otros lugares pueden ver el valor viejo durante un rato.</p>
<p>En R2 un <b>bucket</b> es privado por defecto. Se publica con un <b>dominio propio</b>; la URL <code>r2.dev</code> es solo para pruebas.</p>
<pre class="code">await env.BUCKET.put("foto.jpg", request.body);
const valor = await env.CONFIG.get("tema");
const r = await env.DB.prepare("SELECT * FROM alumnos WHERE id = ?").bind(7).first();</pre>`,
        exercises: [
          cl('cf-8-01', '¿Qué servicio elegirías?', ['R2', 'KV', 'D1', 'Durable Objects', 'Queues'], [
            ['Videos que suben los usuarios', 0, 'Archivos grandes.'],
            ['Bandera "modo mantenimiento" que se lee en cada pedido', 1, 'Se lee mucho y cambia poco.'],
            ['Alumnos, materias y notas relacionadas', 2, 'Datos relacionales con SQL.'],
            ['Sala de chat en tiempo real con un único coordinador', 3, 'Necesita estado consistente en un lugar.'],
            ['Enviar 10.000 correos sin hacer esperar al usuario', 4, 'Trabajo diferido.']
          ], 'Elegí según la forma del dato y la consistencia que necesitás.'),
          mc('cf-8-02', '¿Qué significa que KV tenga <b>consistencia eventual</b>?', [
            ['Un cambio puede tardar un rato en verse en todas partes', 1, 'Las copias se actualizan de a poco.'],
            ['A veces borra datos al azar', 0, 'No pierde datos por eso.'],
            ['Solo funciona de vez en cuando', 0, 'Está siempre disponible.'],
            ['Es una base SQL', 0, 'Es clave-valor.']
          ], 'Por eso no sirve para saldos o stock exacto.'),
          tf('cf-8-03', 'R2. Marcá V o F.', [
            ['R2 no cobra el tráfico de salida (egress).', 1, 'Es su ventaja más conocida.'],
            ['Un bucket nuevo es público por defecto.', 0, 'Es privado.'],
            ['Se pueden usar herramientas compatibles con S3.', 1, 'Expone esa API.'],
            ['La URL r2.dev es la recomendada para producción.', 0, 'Es para pruebas; en producción, dominio propio.']
          ], 'Privado por defecto, público solo si lo decidís.'),
          { id: 'cf-8-04', type: 'sql', q: 'D1 es SQLite. Listá el <code>nombre</code> de los productos con stock 0, ordenados alfabéticamente.',
            setup: "CREATE TABLE productos(id INTEGER PRIMARY KEY, nombre TEXT, stock INTEGER); INSERT INTO productos(nombre,stock) VALUES ('Mate',3),('Yerba',0),('Termo',0),('Bombilla',8);",
            solution: 'SELECT nombre FROM productos WHERE stock = 0 ORDER BY nombre;', ordered: true,
            explain: '<code>WHERE stock = 0 ORDER BY nombre</code>. La misma sintaxis sirve en D1.' },
          { id: 'cf-8-05', type: 'fill', lang: 'js', q: 'Completá: guardar en R2 y leer de KV.', code: `await env.BUCKET.[[0]]("foto.jpg", request.body);\nconst tema = await env.CONFIG.[[1]]("tema");`,
            blanks: [{ a: ['put'], hint: 'escribir un objeto' }, { a: ['get'], hint: 'leer una clave' }], explain: '<code>put</code> guarda, <code>get</code> lee.' },
          mc('cf-8-06', '¿Por qué conviene <code>.bind()</code> en las consultas de D1 en lugar de concatenar texto?', [
            ['Evita la inyección SQL', 1, 'Los valores no se interpretan como código.'],
            ['Hace la base más grande', 0, 'No.'],
            ['Es obligatorio para crear tablas', 0, 'No.'],
            ['Cifra la respuesta', 0, 'No cifra.']
          ], 'Consultas preparadas siempre que haya datos del usuario.'),
          mt('cf-8-07', 'Uní servicio y descripción.', [
            ['R2', 'Objetos compatibles con S3'], ['KV', 'Clave-valor distribuido'], ['D1', 'SQL sobre SQLite'], ['Hyperdrive', 'Acelera tu base PostgreSQL o MySQL'], ['Queues', 'Cola de mensajes']
          ], 'Cinco formas de guardar o mover datos.'),
          mc('cf-8-08', 'Un contador de entradas vendidas no puede equivocarse. ¿Qué usás?', [
            ['Durable Objects (o una transacción en D1)', 1, 'Un solo punto coordina las escrituras.'],
            ['Workers KV', 0, 'Con consistencia eventual podrías sobrevender.'],
            ['Una variable global del Worker', 0, 'Hay muchas instancias y se reinician.'],
            ['La caché', 0, 'No es almacenamiento confiable.']
          ], 'Exactitud → consistencia fuerte.')
        ]
      },

      /* ============ 9. Zero Trust ============ */
      {
        id: 'cf-9', title: 'Zero Trust: Tunnel y Access', level: 3, req: ['cf-2', 'cf-5'],
        lesson: `
<p><b>Zero Trust</b>: no confiar en nadie por estar "adentro de la red"; se verifica identidad y contexto en cada acceso.</p>
<ul>
<li><b>Cloudflare Tunnel</b>: el programa <code>cloudflared</code>, en tu máquina, abre una conexión <b>saliente</b> hacia Cloudflare. Publicás un servicio local <b>sin abrir puertos</b> en el router ni tener IP fija. Se crea un CNAME a <code>…cfargotunnel.com</code>.</li>
<li><b>Access</b>: pone un login delante de una aplicación. Políticas como "Allow · emails que terminan en @miempresa.com". Entrar puede ser con Google, GitHub o un código por correo.</li>
<li><b>Gateway</b>: filtra el DNS y la navegación de tus dispositivos. <b>WARP</b> (Cloudflare One Client) es la app que conecta el dispositivo.</li>
</ul>
<p>⚠ Un túnel publica el servicio en internet. Si es un panel de administración, <b>poné Access delante</b>.</p>`,
        exercises: [
          mc('cf-9-01', '¿Qué problema resuelve Cloudflare Tunnel?', [
            ['Publicar un servicio local sin abrir puertos entrantes', 1, 'La conexión la inicia tu máquina.'],
            ['Comprar dominios', 0, 'Eso es el registrador.'],
            ['Comprimir imágenes', 0, 'No.'],
            ['Reemplazar tu sistema operativo', 0, 'No.']
          ], 'Sirve incluso detrás de CGNAT.'),
          od('cf-9-02', 'Ordená cómo publicar de forma segura un panel que corre en tu casa.', [
            'Instalar cloudflared en la máquina', 'Crear el túnel', 'Crear la política de Access para el hostname', 'Agregar el hostname público apuntando a http://localhost:3000', 'Probar entrando con un usuario permitido y uno que no'
          ], 'La política antes de publicar evita una ventana sin protección.', ['Abrir el puerto 3000 en el router']),
          tf('cf-9-03', 'Marcá V o F.', [
            ['Un túnel por sí solo ya pide usuario y contraseña.', 0, 'Para eso se agrega Access.'],
            ['En Zero Trust, estar en la red de la oficina alcanza para confiar.', 0, 'Justamente se verifica cada acceso.'],
            ['Con Tunnel no necesitás IP pública fija.', 1, 'La conexión es saliente.'],
            ['Access puede permitir entrar solo a correos de un dominio.', 1, 'Es un selector común.']
          ], 'Tunnel conecta; Access autoriza.'),
          mt('cf-9-04', 'Uní cada pieza.', [
            ['cloudflared', 'Conector que crea el túnel'], ['Access', 'Login y políticas por aplicación'], ['Gateway', 'Filtrado de DNS y navegación'], ['WARP', 'Cliente en el dispositivo'], ['Turnstile', 'Verificar humanos en formularios']
          ], 'Turnstile no es de Zero Trust: protege formularios públicos.'),
          mc('cf-9-05', 'La política es "Allow · Everyone". ¿Qué logra?', [
            ['Casi nada: cualquiera que se identifique entra', 1, 'No restringe quién.'],
            ['Que solo vos entres', 0, 'Habría que listar tu correo.'],
            ['Bloquea a todos', 0, 'Es Allow.'],
            ['Cifra la base de datos', 0, 'No.']
          ], 'Limitá por correo o dominio.'),
          cl('cf-9-06', '¿Tunnel, Access o WAF?', ['Tunnel', 'Access', 'WAF'], [
            ['Llegar a una máquina sin abrir puertos', 0, 'Conectividad.'], ['Exigir login con correo de la empresa', 1, 'Identidad.'], ['Bloquear un patrón de ataque en pedidos públicos', 2, 'Filtrado de pedidos.']
          ], 'Conectar, autorizar, filtrar.'),
          mc('cf-9-07', '¿Qué diferencia principal hay entre Access y una VPN clásica?', [
            ['Access da acceso por aplicación según identidad; la VPN suele dar acceso a toda la red', 1, 'Menor privilegio.'],
            ['Access no cifra', 0, 'Va sobre HTTPS.'],
            ['La VPN es siempre más segura', 0, 'No necesariamente.'],
            ['No hay diferencia', 0, 'El alcance es muy distinto.']
          ], 'Si roban una credencial, el daño queda más acotado.'),
          tf('cf-9-08', 'Marcá V o F.', [
            ['El token de un túnel es un secreto: quien lo tenga puede correr tu conector.', 1, 'Tratalo como una contraseña.'],
            ['SSH puede publicarse a través de un túnel.', 1, 'Tunnel admite SSH, con el cliente adecuado.']
          ], 'Cuidá los tokens igual que las contraseñas.')
        ]
      },

      /* ============ 10. el panel ============ */
      {
        id: 'cf-10', title: 'Herramienta: ubicarte en el panel', level: 1, req: ['cf-2'], tool: true,
        lesson: `
<p>El panel (<b>dash.cloudflare.com</b>) tiene dos niveles:</p>
<ul>
<li><b>Cuenta</b>: Account home, Domains, Compute (Workers & Pages), Storage & databases (R2, KV, D1), Application security, Zero Trust, Settings.</li>
<li><b>Dominio</b> (al entrar a uno): Overview, DNS, Email, SSL/TLS, Security, Speed, Caching, Rules.</li>
</ul>
<p><kbd>Ctrl</kbd>+<kbd>K</kbd> abre la búsqueda rápida. Cloudflare reorganiza los menús seguido: si algo no está donde recordás, buscalo.</p>
<p>Los ejercicios son maquetas de práctica; pasá el mouse para ver el nombre de cada zona.</p>`,
        exercises: [
          ui('cf-10-01', 'cfhome', 'Querés poner tu dominio en Cloudflare. Hacé clic en la tarjeta para hacerlo.', 'c-domain', 'Add a domain: traer un dominio propio o registrar uno.'),
          ui('cf-10-02', 'cfhome', '¿En qué menú está <b>Workers & Pages</b>?', 's-compute', 'Compute agrupa Workers, Pages, Containers, Queues.'),
          ui('cf-10-03', 'cfhome', 'Vas a crear un <b>bucket R2</b>. ¿Qué menú abrís?', 's-storage', 'Storage & databases: R2, KV, D1…'),
          ui('cf-10-04', 'cfhome', 'Abrí la <b>búsqueda rápida</b>.', 's-search', 'También con Ctrl+K.'),
          ui('cf-10-05', 'cfhome', 'Querés activar la verificación en dos pasos de <b>tu usuario</b>. ¿Dónde hacés clic?', 'h-profile', 'El perfil del usuario (arriba a la derecha) tiene autenticación y API Tokens.'),
          ui('cf-10-06', 'cfhome', 'Vas a configurar un <b>Tunnel</b> y políticas de Access.', 's-zerotrust', 'Están en Zero Trust.'),
          ui('cf-10-07', 'cfzone', 'Hacé clic en el botón para crear un registro nuevo.', 'd-add', 'Add record.'),
          ui('cf-10-08', 'cfzone', '¿Dónde se ve si el registro raíz pasa por el proxy de Cloudflare?', 'd-proxy', 'La columna Proxy status: nube naranja = Proxied.'),
          ui('cf-10-09', 'cfzone', 'Primero entrá a la sección donde se elige <b>Full (strict)</b> y después a la sección donde se <b>purga</b> la caché.', ['z-ssl', 'z-caching'], 'SSL/TLS para el modo de cifrado; Caching › Configuration para purgar.'),
          ui('cf-10-10', 'cfzone', '¿Qué copiás en el registrador del dominio para activar Cloudflare?', 'd-ns', 'Los dos nameservers.'),
          ui('cf-10-11', 'cfzone', '¿En qué sección crearías reglas del WAF?', 'z-security', 'Security.')
        ]
      },

      /* ============ 11-13. laboratorios ============ */
      {
        id: 'cf-11', title: 'Laboratorio: DNS y SSL en el panel', level: 2, req: ['cf-3', 'cf-10'], tool: true,
        lesson: `<p>Estas misiones usan un <b>panel simulado que funciona</b>: creá registros, cambiá modos y después tocá <b>Enviar pedido</b> en "Probar desde internet" para ver qué pasaría. Con <b>¿Voy bien?</b> se marcan los objetivos cumplidos. Es todo de práctica: podés romper y reiniciar.</p>`,
        exercises: [
          sim('cf-11-01', {
            q: '<b>Misión 1 · Publicar el sitio.</b> Acabás de agregar <code>mitienda.com.ar</code>. Tu servidor tiene la IP <code>203.0.113.10</code>. Hacé que respondan el dominio raíz y <code>www</code>, protegidos por Cloudflare.',
            page: 'overview',
            goals: [
              { t: 'Registro <b>A</b> del dominio raíz (@) apuntando a 203.0.113.10', ok: (s) => (rec(s, 'A', '@') || {}).content === IP, why: 'A traduce el nombre a una IPv4.' },
              { t: '<code>www</code> como <b>CNAME</b> de mitienda.com.ar', ok: (s) => (rec(s, 'CNAME', 'www') || {}).content === Z, why: 'El alias sigue a la raíz si cambia la IP.' },
              { t: 'Los dos pasan por el proxy (nube naranja)', ok: (s) => ['@', 'www'].every((n) => s.dns.some((r) => r.name === n && r.proxy)), why: 'Sin proxy no hay caché, WAF ni IP oculta.' }
            ],
            hints: ['DNS · Records → Add record.', 'Para la raíz el nombre es @.'],
            explain: 'A para la raíz y CNAME para www, ambos Proxied: la configuración web más común.' }),
          sim('cf-11-02', {
            q: '<b>Misión 2 · Que llegue el correo.</b> El servidor de correo está en <code>198.51.100.25</code> y se llamará <code>mail.mitienda.com.ar</code>.',
            page: 'dns', start: { dns: WEB },
            goals: [
              { t: 'Registro A <code>mail</code> → 198.51.100.25 en <b>DNS only</b>', ok: (s) => { const r = rec(s, 'A', 'mail'); return !!r && r.content === '198.51.100.25' && !r.proxy; }, why: 'El correo no pasa por el proxy web.' },
              { t: 'MX en la raíz hacia <code>mail.mitienda.com.ar</code> con prioridad 10', ok: (s) => s.dns.some((r) => r.type === 'MX' && r.name === '@' && r.content === 'mail.' + Z && +r.prio === 10), why: 'MX apunta a un nombre, no a una IP.' },
              { t: 'TXT en la raíz con SPF <code>v=spf1 mx -all</code>', ok: (s) => s.dns.some((r) => r.type === 'TXT' && r.name === '@' && r.content.replace(/\s+/g, ' ').toLowerCase() === 'v=spf1 mx -all'), why: 'Dice que solo tus servidores MX envían correo en tu nombre.' },
              { t: 'La web sigue funcionando (no borres sus registros)', ok: (s, p) => p(u('/')).code === 200, why: 'Cuidado al editar un DNS en uso.' }
            ],
            hints: ['Primero el A de mail, apagando la nube.', 'El MX va con nombre @.'],
            explain: 'El trío del correo: A (gris) para el host, MX que lo señala y TXT con SPF. En la vida real se suman DKIM y DMARC.' }),
          sim('cf-11-03', {
            q: '<b>Misión 3 · El bucle infinito.</b> El sitio muestra <code>ERR_TOO_MANY_REDIRECTS</code>. Probalo, entendé por qué y arreglalo sin bajar la seguridad.',
            page: 'overview', start: { dns: WEB, ssl: 'flexible', origin: { forcesHttps: true } },
            goals: [
              { t: 'El sitio responde 200', ok: (s, p) => p(u('/')).code === 200, why: 'Se corta el bucle.' },
              { t: 'El cifrado llega hasta el origen <b>validando</b> el certificado', ok: (s) => s.ssl === 'strict', why: 'Full (strict) es el modo recomendado.' },
              { t: 'Quien entre por <code>http://</code> termina en https', ok: (s) => s.alwaysHttps, why: 'Always Use HTTPS redirige en el borde.' },
              { t: 'Versión mínima de TLS: 1.2 o superior', ok: (s) => +s.minTls >= 1.2, why: '1.0 y 1.1 están obsoletas.' }
            ],
            hints: ['Mirá SSL/TLS · Overview.', 'Los dos últimos están en Edge Certificates.'],
            explain: 'Flexible + origen que fuerza HTTPS = bucle. Full (strict) lo resuelve de raíz.' }),
          sim('cf-11-04', {
            q: '<b>Misión 4 · IP expuesta.</b> Alguien descubrió la IP del servidor. Arreglá los registros web <b>sin romper el acceso SSH</b> (que usa <code>ssh.mitienda.com.ar</code>).',
            page: 'dns',
            start: { dns: [{ type: 'A', name: '@', content: IP, proxy: false }, { type: 'CNAME', name: 'www', content: Z, proxy: false }, { type: 'A', name: 'viejo', content: IP, proxy: false }, { type: 'A', name: 'ssh', content: IP, proxy: false }] },
            goals: [
              { t: 'Raíz y www pasan por el proxy', ok: (s) => ['@', 'www'].every((n) => s.dns.some((r) => r.name === n && r.proxy)), why: 'Así el DNS devuelve IPs de Cloudflare.' },
              { t: 'El registro olvidado <code>viejo</code> ya no publica la IP', ok: (s) => !s.dns.some((r) => r.name === 'viejo' && !r.proxy), why: 'Un subdominio olvidado delata el origen: borralo o proxealo.' },
              { t: 'SSH sigue funcionando', ok: (s) => s.dns.some((r) => r.name === 'ssh' && !r.proxy), why: 'SSH no atraviesa el proxy naranja.' }
            ],
            explain: 'El registro ssh sigue exponiendo la IP: en la vida real convendría mover SSH a un Tunnel y, como la IP ya se conoce, cambiarla y filtrar con firewall.' }),
          sim('cf-11-05', {
            q: '<b>Misión 5 · Error 526.</b> El servidor usa un certificado autofirmado. Hacé que funcione <b>sin salir de Full (strict)</b>.',
            page: 'overview', start: { dns: WEB, ssl: 'strict', origin: { cert: 'self' } },
            goals: [
              { t: 'El sitio responde 200', ok: (s, p) => p(u('/')).code === 200, why: 'El origen ahora presenta un certificado en el que Cloudflare confía.' },
              { t: 'El modo sigue siendo Full (strict)', ok: (s) => s.ssl === 'strict', why: 'Bajar a Full "arregla" el error escondiendo el problema.' },
              { t: 'Certificado Origin CA creado e instalado', ok: (s) => s.originCa, why: 'Es gratis y de larga duración.' }
            ],
            hints: ['SSL/TLS · Origin Server.'],
            explain: 'Ante un 526, arreglá el certificado; no aflojes la validación.' })
        ]
      },
      {
        id: 'cf-12', title: 'Laboratorio: caché, reglas y seguridad', level: 3, req: ['cf-4', 'cf-5', 'cf-10'], tool: true,
        lesson: `<p>Misiones de operación diaria. Usá <b>Probar desde internet</b> cambiando URL, país y cantidad de pedidos. Pista: pedir dos veces el mismo archivo permite ver MISS y después HIT.</p>`,
        exercises: [
          sim('cf-12-01', {
            q: '<b>Misión 6 · El CSS viejo.</b> Publicaste un nuevo <code>/css/estilos.css</code> pero los visitantes ven el anterior. Actualizalo afectando lo menos posible.',
            page: 'overview', start: { dns: WEB, ssl: 'strict' }, url: u('/css/estilos.css'),
            goals: [
              { t: 'Purgaste la URL <code>https://mitienda.com.ar/css/estilos.css</code>', ok: (s) => s.purged.some((x) => x.replace(/\/$/, '') === u('/css/estilos.css')), why: 'Custom Purge renueva solo ese archivo.' },
              { t: 'No purgaste todo', ok: (s) => !s.purgedAll, why: 'Purge Everything manda todo el tráfico al origen.' },
              { t: 'La caché sigue activa', ok: (s) => !s.devMode && s.cacheLevel !== 'bypass', why: 'No hace falta apagarla para actualizar un archivo.' }
            ],
            hints: ['Caching · Configuration → Custom Purge.'],
            explain: 'Purga puntual. Y para la próxima, versionar el nombre del archivo.' }),
          sim('cf-12-02', {
            q: '<b>Misión 7 · Cachear el blog.</b> El blog casi no cambia y satura el servidor. Hacé que <code>/blog/</code> se cachee, sin cachear nunca <code>/cuenta</code>.',
            page: 'overview', start: { dns: WEB, ssl: 'strict' }, url: u('/blog/hola'),
            goals: [
              { t: '<code>/blog/hola</code> es cacheable (MISS en el primer pedido, después HIT)', ok: (s, p) => tiene(p(u('/blog/hola')), 'MISS'), why: 'El HTML necesita una Cache Rule.' },
              { t: '<code>/cuenta</code> no se cachea', ok: (s, p) => { const r = p(u('/cuenta')); return tiene(r, 'DYNAMIC') || tiene(r, 'BYPASS'); }, why: 'Es contenido personal.' }
            ],
            hints: ['Caching · Cache Rules.', 'La ruta de la regla es /blog/'],
            explain: 'Regla acotada a la ruta pública. Nunca "cachear todo" en un sitio con sesiones.' }),
          sim('cf-12-03', {
            q: '<b>Misión 8 · Blindar el sitio.</b> Solo se administra desde Argentina, y hay intentos masivos de contraseñas en <code>/login</code>.',
            page: 'overview', start: { dns: WEB, ssl: 'strict' }, url: u('/admin'),
            goals: [
              { t: '<code>/admin</code> desde fuera de Argentina queda <b>bloqueado</b>', ok: (s, p) => ['CN', 'US', 'BR'].every((pais) => tiene(p(u('/admin'), { pais }), 'bloqueado')), why: 'Dos condiciones: país distinto de AR y ruta /admin.' },
              { t: 'Desde Argentina <code>/admin</code> sigue entrando', ok: (s, p) => p(u('/admin'), { pais: 'AR' }).code === 200, why: 'No te bloquees a vos.' },
              { t: 'El resto del mundo puede ver la portada', ok: (s, p) => p(u('/'), { pais: 'US' }).code === 200, why: 'Una regla demasiado amplia echa clientes.' },
              { t: 'Más de 10 pedidos seguidos a <code>/login</code> se frenan', ok: (s, p) => p(u('/login'), { veces: 20 }).code === 429, why: 'Rate limiting contra fuerza bruta.' },
              { t: 'Un intento normal de login pasa', ok: (s, p) => p(u('/login'), { veces: 1 }).code === 200, why: 'El límite no debe impedir el uso.' }
            ],
            hints: ['Security rules: Country does not equal AR, y URI Path starts with /admin.', 'Rate limiting: /login, por ejemplo 5 por minuto.'],
            explain: 'Regla precisa para el acceso y límite para el abuso. El país es una capa más, no reemplaza una buena contraseña con 2FA.' }),
          sim('cf-12-04', {
            q: '<b>Misión 9 · Redirigir una promo.</b> La publicidad impresa dice <code>mitienda.com.ar/promo</code>. Tiene que llevar a <code>https://mitienda.com.ar/ofertas</code> sin tocar el servidor. Como la promo es temporal, usá un código <b>temporal</b>.',
            page: 'overview', start: { dns: WEB, ssl: 'strict' }, url: u('/promo'),
            goals: [
              { t: '<code>/promo</code> redirige a <code>https://mitienda.com.ar/ofertas</code>', ok: (s, p) => p(u('/promo')).tags.includes('redirige:' + u('/ofertas')), why: 'Redirect Rule en el borde.' },
              { t: 'El código es temporal (302 o 307)', ok: (s, p) => [302, 307].includes(p(u('/promo')).code), why: 'Un 301 queda guardado en navegadores y buscadores.' },
              { t: '<code>/ofertas</code> no queda en bucle', ok: (s, p) => p(u('/ofertas')).code === 200, why: 'El patrón no debe incluir el destino.' }
            ],
            hints: ['Rules · Redirect Rules.', 'Origen: mitienda.com.ar/promo'],
            explain: '301 = permanente; 302/307 = temporal.' }),
          sim('cf-12-05', {
            q: '<b>Misión 10 · Volver a la normalidad.</b> Después de un ataque quedó activado Under Attack Mode y los clientes se quejan. El ataque venía con un agente <code>MaloBot</code>. Dejá una defensa específica y quitá la general.',
            page: 'overview', start: { dns: WEB, ssl: 'strict', underAttack: true },
            goals: [
              { t: 'Under Attack Mode desactivado', ok: (s) => !s.underAttack, why: 'Es solo para la emergencia.' },
              { t: 'Los pedidos con User Agent que contiene <code>MaloBot</code> se bloquean', ok: (s, p) => tiene(p(u('/'), { ua: 'x MaloBot/1.0' }), 'bloqueado'), why: 'Regla específica: operator contains.' },
              { t: 'Los visitantes normales entran sin desafío', ok: (s, p) => p(u('/'), { pais: 'AR' }).code === 200 && p(u('/'), { pais: 'US' }).code === 200, why: 'La defensa no debe molestar a la gente.' }
            ],
            explain: 'De una medida amplia a una precisa. (Un atacante puede cambiar el agente: se combina con rate limiting y reglas administradas.)' })
        ]
      },
      {
        id: 'cf-13', title: 'Laboratorio: Workers, R2 y Zero Trust', level: 3, req: ['cf-8', 'cf-9', 'cf-10'], tool: true,
        lesson: `<p>Publicá código, guardá archivos y exponé un servicio privado, todo en el panel simulado. El simulador de Workers no ejecuta JavaScript de verdad: devuelve el texto que pongas en <code>new Response('…')</code>.</p>`,
        exercises: [
          sim('cf-13-01', {
            q: '<b>Misión 11 · Tu primer Worker.</b> Creá el Worker <code>saludo</code>, hacé que responda <code>Hola desde el borde</code>, desplegalo y conectalo a <code>mitienda.com.ar/api/*</code>.',
            page: 'workers', start: { dns: WEB, ssl: 'strict' }, url: u('/api/hola'),
            goals: [
              { t: 'Existe el Worker <code>saludo</code>', ok: (s) => s.workers.some((w) => w.name === 'saludo'), why: 'Create application.' },
              { t: 'Desplegado respondiendo <code>Hola desde el borde</code>', ok: (s) => s.workers.some((w) => w.name === 'saludo' && w.deployed && w.live.includes('Hola desde el borde')), why: 'Editar no alcanza: hay que hacer Deploy.' },
              { t: '<code>/api/hola</code> lo atiende el Worker', ok: (s, p) => p(u('/api/hola')).tags.includes('worker'), why: 'La ruta con * cubre todo lo que cuelga de /api/.' },
              { t: 'La portada la sigue sirviendo tu servidor', ok: (s, p) => !p(u('/')).tags.includes('worker'), why: 'La ruta no debe ser demasiado amplia.' }
            ],
            hints: ['Workers & Pages → Create application.', 'Después de Deploy: + Add route.'],
            explain: 'Crear → editar → desplegar → enrutar.' }),
          sim('cf-13-02', {
            q: '<b>Misión 12 · Fotos en R2.</b> Creá el bucket <code>fotos-tienda</code>, subí <code>logo.png</code> y publicalo en <code>cdn.mitienda.com.ar</code> (sin usar la URL de desarrollo).',
            page: 'r2', start: { dns: WEB, ssl: 'strict' }, url: 'https://cdn.mitienda.com.ar/logo.png',
            goals: [
              { t: 'Bucket <code>fotos-tienda</code> creado', ok: (s) => s.buckets.some((b) => b.name === 'fotos-tienda'), why: 'Nombres en minúscula y con guiones.' },
              { t: 'Contiene <code>logo.png</code>', ok: (s) => s.buckets.some((b) => b.name === 'fotos-tienda' && b.objects.includes('logo.png')), why: 'Upload.' },
              { t: '<code>https://cdn.mitienda.com.ar/logo.png</code> responde 200', ok: (s, p) => p('https://cdn.mitienda.com.ar/logo.png').code === 200, why: 'Custom Domain crea el registro DNS.' },
              { t: 'La URL pública de desarrollo (r2.dev) queda apagada', ok: (s) => s.buckets.length > 0 && s.buckets.every((b) => !b.dev), why: 'No es para producción.' }
            ],
            explain: 'Privado por defecto; público solo por tu dominio.' }),
          sim('cf-13-03', {
            q: '<b>Misión 13 · Panel privado.</b> En una máquina de tu casa corre un panel en <code>http://localhost:3000</code>. Publicalo en <code>panel.mitienda.com.ar</code> con un túnel y permití entrar solo a correos <code>@mitienda.com.ar</code>.',
            page: 'tunnels', start: { dns: WEB, ssl: 'strict' }, url: 'https://panel.mitienda.com.ar/',
            goals: [
              { t: 'Un túnel publica <code>panel</code> → <code>http://localhost:3000</code>', ok: (s) => s.tunnels.some((t) => t.hosts.some((h) => h.host === 'panel.' + Z && h.service === 'http://localhost:3000')), why: 'Create a tunnel → + Hostname.' },
              { t: 'Sin identificarse, pide login', ok: (s, p) => tiene(p('https://panel.mitienda.com.ar/'), 'login'), why: 'Access delante de la aplicación.' },
              { t: '<code>ana@mitienda.com.ar</code> entra', ok: (s, p) => p('https://panel.mitienda.com.ar/', { email: 'ana@mitienda.com.ar' }).tags.includes('tunel'), why: 'Cumple la política.' },
              { t: '<code>intruso@gmail.com</code> no entra', ok: (s, p) => { const r = p('https://panel.mitienda.com.ar/', { email: 'intruso@gmail.com' }); return r.code === 403; }, why: '"Everyone" dejaría pasar a cualquiera.' }
            ],
            hints: ['Zero Trust · Tunnels y después Zero Trust · Access.', 'Selector: Emails ending in.'],
            explain: 'Tunnel conecta sin abrir puertos; Access decide quién pasa.' })
        ]
      }
    ],
    exam: { title: 'Simulacro de Cloudflare', minutes: 25, pick: 18, types: ['mc', 'tf', 'match', 'classify', 'order', 'ui'], note: 'Conceptos y ubicación en el panel.' }
  };
  // .ex-q es una grilla: el enunciado va envuelto para que el texto no se parta en cada <code> o <b>
  materia.stages.forEach((st) => st.exercises.forEach((e) => (e.q = '<div>' + e.q + '</div>')));
  UTN.addSubject(materia);
})();
