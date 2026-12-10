/* Ciberseguridad (enfoque defensivo) */
UTN.addSubject({
  id: 'ciber',
  name: 'Ciberseguridad',
  short: 'Ciberseg.',
  color: 'p2b',
  blurb: 'Fundamentos de seguridad informática desde el lado defensivo: CIA, contraseñas, malware, phishing, redes, aplicaciones web, hardening y respuesta a incidentes.',
  stages: [
{
    id: 'ciber-1', title: 'Conceptos base: CIA, amenaza, vulnerabilidad y riesgo', level: 1,
    lesson: `
<p>La seguridad de la información protege tres propiedades, conocidas como la <b>tríada CIA</b>. Casi todo incidente se puede describir diciendo cuál de las tres se rompió.</p>
<table>
<tr><th>Propiedad</th><th>Qué garantiza</th><th>Ejemplo de control</th><th>Ejemplo de falla</th></tr>
<tr><td><b>Confidencialidad</b></td><td>Solo accede quien está autorizado</td><td>Cifrado, permisos</td><td>Se filtra una base de clientes</td></tr>
<tr><td><b>Integridad</b></td><td>La información no se altera sin autorización</td><td>Hash, firma digital</td><td>Alguien modifica una nota en el sistema</td></tr>
<tr><td><b>Disponibilidad</b></td><td>El servicio funciona cuando se lo necesita</td><td>Backups, redundancia</td><td>Un ransomware deja caído el servidor</td></tr>
</table>
<p>Otros conceptos clave:</p>
<ul>
<li><b>Activo:</b> lo que vale proteger (datos, equipos, reputación).</li>
<li><b>Amenaza:</b> algo que puede causar daño (un atacante, un malware, un corte de luz).</li>
<li><b>Vulnerabilidad:</b> una debilidad que la amenaza puede aprovechar (software sin actualizar, contraseña débil).</li>
<li><b>Riesgo:</b> la probabilidad de que una amenaza explote una vulnerabilidad multiplicada por el impacto. Una forma simple de estimarlo: <b>Riesgo = Probabilidad × Impacto</b>.</li>
<li><b>Control:</b> medida que reduce el riesgo (preventiva, detectiva o correctiva).</li>
</ul>
<p><b>Tipos de actores:</b> el <i>cibercriminal</i> busca dinero; el <i>hacktivista</i> busca una causa; el <i>insider</i> (interno) abusa de un acceso legítimo, a veces sin mala intención; los <i>actores estatales</i> hacen espionaje o sabotaje; los <i>script kiddies</i> usan herramientas ajenas sin entenderlas; el <i>hacker ético</i> (pentester) prueba sistemas con autorización escrita para mejorarlos.</p>
<p><b>Principio de defensa en profundidad:</b> no confiar en una sola barrera. Se combinan capas (físicas, de red, de sistema, de aplicación y de personas), así que si una falla, las otras siguen protegiendo.</p>`,
    exercises: [
      { id:'ciber-1-01', type:'mc', multi:false,
        q:'Un empleado modifica sin autorización las notas de un sistema académico. ¿Qué propiedad de la tríada CIA se vio afectada principalmente?',
        options:[
          {t:'Confidencialidad', ok:false, why:'La confidencialidad se rompe cuando alguien <i>lee</i> información que no debía; acá se alteraron los datos.'},
          {t:'Integridad', ok:true, why:'La integridad garantiza que los datos no se modifiquen sin autorización; acá fueron alterados.'},
          {t:'Disponibilidad', ok:false, why:'El sistema sigue funcionando; el problema no es el acceso al servicio sino la veracidad de los datos.'},
          {t:'No repudio', ok:false, why:'No es una de las tres propiedades de la tríada CIA, y el problema central es la alteración de los datos.'}],
        hints:['Pensá qué le pasó a los datos: ¿se leyeron, se cambiaron o dejaron de estar accesibles?'],
        explain:'Alterar datos sin permiso es una falla de <b>integridad</b>. Leerlos sería confidencialidad y dejarlos inaccesibles sería disponibilidad.' },

      { id:'ciber-1-02', type:'match',
        q:'Unís cada concepto con su definición:',
        pairs:[
          {l:'Amenaza', r:'Evento o actor que puede causar daño a un activo'},
          {l:'Vulnerabilidad', r:'Debilidad que puede ser aprovechada'},
          {l:'Riesgo', r:'Probabilidad de que ocurra un daño por su impacto'},
          {l:'Control', r:'Medida que reduce el riesgo'},
          {l:'Activo', r:'Lo que tiene valor y se quiere proteger'}],
        hints:['La amenaza viene de afuera o adentro; la vulnerabilidad es una debilidad propia.'],
        explain:'Una amenaza aprovecha una vulnerabilidad sobre un activo y produce un riesgo; los controles bajan ese riesgo.' },

      { id:'ciber-1-03', type:'classify',
        q:'Clasificá cada situación según la propiedad de la tríada CIA que se ve principalmente afectada:',
        cats:['Confidencialidad','Integridad','Disponibilidad'],
        items:[
          {t:'Se filtran datos personales de clientes en internet', c:0, why:'Personas no autorizadas accedieron a información privada.'},
          {t:'Un ataque de denegación de servicio deja caída la web', c:2, why:'El servicio no está disponible para los usuarios legítimos.'},
          {t:'Se cambia el monto de una transferencia mientras viaja por la red', c:1, why:'El dato fue alterado sin autorización.'},
          {t:'Un ransomware cifra los archivos del servidor', c:2, why:'Los archivos existen pero nadie puede usarlos: se pierde disponibilidad (y además suele haber robo de datos).'},
          {t:'Un colega mira por encima del hombro tu pantalla con datos sensibles', c:0, why:'Se expuso información a quien no debía verla.'},
          {t:'Un registro de auditoría es borrado para ocultar una acción', c:1, why:'Se altera la evidencia, es decir, se rompe la integridad de los registros.'}],
        hints:['Preguntate: ¿se leyó, se cambió o dejó de estar accesible?'],
        explain:'Leer sin permiso es confidencialidad, modificar sin permiso es integridad, y no poder usar el recurso es disponibilidad.' },

      { id:'ciber-1-04', type:'tf', q:'Marcá V o F:',
        statements:[
          {t:'Una amenaza sin vulnerabilidad que explotar tiene riesgo prácticamente nulo.', ok:true, why:'El riesgo aparece cuando una amenaza puede aprovechar una vulnerabilidad.'},
          {t:'Los ataques siempre vienen de personas externas a la organización.', ok:false, why:'Los insiders (por mala fe o por error) son una fuente importante de incidentes.'},
          {t:'Un pentester contratado con autorización escrita actúa dentro de la ley y busca mejorar la seguridad.', ok:true, why:'La autorización y el alcance acordado son lo que distingue una prueba de intrusión de un delito.'},
          {t:'Con un buen antivirus ya no hace falta ninguna otra medida.', ok:false, why:'La defensa en profundidad combina varias capas; una sola herramienta nunca alcanza.'}],
        hints:['Pensá en la defensa en profundidad y en quién puede ser una amenaza.'],
        explain:'La seguridad es un proceso con varias capas, y las amenazas pueden ser internas o externas. Lo que vuelve legítima una prueba de intrusión es la autorización por escrito.' },

      { id:'ciber-1-05', type:'steps',
        q:'Estimación de riesgo con datos al azar. Se usa la fórmula <b>Riesgo = Probabilidad × Impacto</b>, con ambas en escala de 1 a 5.',
        gen:(R)=>{
          const p1 = R.int(1, 5), i1 = R.int(1, 5);
          const p2 = R.int(1, 5), i2 = R.int(1, 5);
          const r1 = p1 * i1, r2 = p2 * i2;
          const mayor = r1 >= r2 ? 0 : 1;
          return {
            q: `Dos riesgos en una pyme. <b>A</b>: servidor sin parches (probabilidad ${p1}, impacto ${i1}). <b>B</b>: pérdida de un notebook sin cifrar (probabilidad ${p2}, impacto ${i2}).`,
            steps: [
              { q:'¿Cuánto vale el riesgo A?', a: r1, tol: 0, unit:'', hint:'Multiplicá probabilidad por impacto.', explain:`${p1} × ${i1} = ${r1}.` },
              { q:'¿Cuánto vale el riesgo B?', a: r2, tol: 0, unit:'', hint:'Misma cuenta con los datos de B.', explain:`${p2} × ${i2} = ${r2}.` },
              { q:'¿Cuál conviene atender primero? (si empatan, elegí A)', choices:['A (servidor sin parches)','B (notebook sin cifrar)'], a: mayor, explain:`Se prioriza el de mayor valor: A = ${r1}, B = ${r2}.` }
            ]
          };
        },
        hints:['Calculás cada riesgo por separado y después los comparás.'],
        explain:'Cuantificar el riesgo, aunque sea de forma simple, permite priorizar qué controles aplicar primero con presupuesto limitado.' },

      { id:'ciber-1-06', type:'fill', lang:'text',
        q:'Completá con los términos del tema:',
        code:`La tríada CIA son: [[0]], integridad y [[1]].\nUna debilidad que puede ser aprovechada se llama [[2]].`,
        blanks:[ {a:['confidencialidad'], ci:true, hint:'Que solo vea quien está autorizado'}, {a:['disponibilidad'], ci:true, hint:'El servicio responde cuando se lo necesita'}, {a:['vulnerabilidad'], ci:true, hint:'Debilidad'} ],
        hints:['Las tres empiezan con C, I y A.'],
        explain:'Confidencialidad, Integridad y Disponibilidad. Una debilidad explotable es una vulnerabilidad.' }
    ]
},
{
    id: 'ciber-2', title: 'Contraseñas y autenticación', level: 1,
    lesson: `
<p>Una contraseña es más fuerte cuanto más <b>larga</b> e <b>impredecible</b> sea. La <b>longitud</b> pesa más que mezclar símbolos: si el espacio de caracteres es C y la longitud L, hay <b>C<sup>L</sup></b> combinaciones posibles, así que cada carácter extra multiplica la dificultad.</p>
<table>
<tr><th>Conjunto</th><th>Caracteres (C)</th><th>Combinaciones con L = 8</th></tr>
<tr><td>Solo minúsculas</td><td>26</td><td>≈ 2,1 × 10<sup>11</sup></td></tr>
<tr><td>Letras y números</td><td>62</td><td>≈ 2,2 × 10<sup>14</sup></td></tr>
<tr><td>Letras, números y símbolos</td><td>≈ 94</td><td>≈ 6,1 × 10<sup>15</sup></td></tr>
</table>
<p>Buenas prácticas:</p>
<ul>
<li>Usar una <b>frase de paso</b> larga o una contraseña generada al azar por un <b>gestor de contraseñas</b> (Bitwarden, KeePass, 1Password, etc.).</li>
<li><b>Una contraseña distinta por servicio</b>: si se filtra una, las demás siguen a salvo (evita el <i>credential stuffing</i>, que reutiliza credenciales filtradas).</li>
<li>Activar <b>MFA/2FA</b> (segundo factor): algo que sabés (contraseña), algo que tenés (app autenticadora, llave física, SMS) y algo que sos (huella, rostro). Las apps TOTP y las llaves FIDO2 resisten mejor que el SMS.</li>
<li>Nunca compartir códigos de verificación, ni siquiera con alguien que dice ser "soporte".</li>
</ul>
<p><b>Cómo guarda una contraseña un sistema bien hecho:</b> nunca en texto plano. Guarda un <b>hash</b> (función de un solo sentido) calculado con un <b>salt</b> (valor aleatorio único por usuario) usando algoritmos lentos y pensados para esto, como bcrypt, scrypt o Argon2. El salt evita que dos usuarios con la misma contraseña tengan el mismo hash y vuelve inútiles las tablas precalculadas. MD5 y SHA-1 sin más no son adecuados para contraseñas.</p>`,
    exercises: [
      { id:'ciber-2-01', type:'mc', multi:false,
        q:'¿Cuál de estas contraseñas es la más resistente en general?',
        options:[
          {t:'<code>P@ssw0rd1</code>', ok:false, why:'Parece compleja pero es un patrón muy conocido y está en todos los diccionarios de contraseñas.'},
          {t:'<code>Juan1990!</code>', ok:false, why:'Mezcla datos personales con un patrón predecible.'},
          {t:'Una frase larga y aleatoria de 5 palabras sin relación entre sí', ok:true, why:'La longitud y el azar dan muchísimas combinaciones y es fácil de recordar.'},
          {t:'<code>Qwerty123</code>', ok:false, why:'Es de las contraseñas más comunes; se prueba en los primeros intentos.'}],
        hints:['Pensá en longitud e impredecibilidad, no solo en símbolos.'],
        explain:'Una frase de paso larga y aleatoria combina longitud con impredecibilidad. Las sustituciones típicas (a por @, o por 0) no engañan a los diccionarios.' },

      { id:'ciber-2-02', type:'tf', q:'Marcá V o F:',
        statements:[
          {t:'Reutilizar la misma contraseña en varios sitios es riesgoso porque una filtración compromete todas las cuentas.', ok:true, why:'Es el escenario del credential stuffing.'},
          {t:'Guardar las contraseñas de los usuarios en texto plano es aceptable si la base de datos está bien protegida.', ok:false, why:'Si la base se filtra o hay un acceso interno indebido, quedan todas expuestas. Se guarda un hash con salt.'},
          {t:'El salt es un valor aleatorio que se agrega a la contraseña antes de calcular el hash.', ok:true, why:'Hace que contraseñas iguales produzcan hashes distintos.'},
          {t:'Un código de verificación por SMS puede compartirse con el soporte técnico si lo pide por teléfono.', ok:false, why:'Ningún soporte legítimo pide códigos de un solo uso. Quien lo pide está intentando entrar a tu cuenta.'}],
        hints:['Un hash no se puede "descifrar", y el MFA solo sirve si el código es secreto.'],
        explain:'Hash con salt para el almacenamiento, contraseña única por servicio y códigos de verificación siempre secretos.' },

      { id:'ciber-2-03', type:'match',
        q:'Relacioná cada factor de autenticación con su categoría:',
        pairs:[
          {l:'Contraseña o PIN', r:'Algo que sabés'},
          {l:'Llave de seguridad USB (FIDO2)', r:'Algo que tenés'},
          {l:'Huella dactilar', r:'Algo que sos'},
          {l:'Código de la app autenticadora', r:'Algo que tenés (el teléfono)'}],
        hints:['Conocimiento, posesión o biometría.'],
        explain:'MFA real combina factores de categorías <i>distintas</i>. Dos contraseñas siguen siendo un solo factor.' },

      { id:'ciber-2-04', type:'classify',
        q:'Clasificá cada práctica:',
        cats:['Buena práctica','Mala práctica'],
        items:[
          {t:'Usar un gestor de contraseñas con una contraseña maestra larga', c:0, why:'Permite claves únicas y fuertes por servicio.'},
          {t:'Anotar la clave del correo en un papel pegado al monitor', c:1, why:'Cualquiera que pase la ve.'},
          {t:'Activar MFA con app autenticadora en el correo principal', c:0, why:'Aunque roben la clave, falta el segundo factor.'},
          {t:'Usar la misma clave en el banco y en un foro', c:1, why:'Una filtración del foro compromete el banco.'},
          {t:'Cambiar la contraseña por defecto del router', c:0, why:'Las credenciales de fábrica son públicas.'},
          {t:'Guardar contraseñas con MD5 sin salt', c:1, why:'Es rápido de atacar con tablas precalculadas.'}],
        hints:['Preguntate si la práctica reduce o aumenta lo que un atacante puede aprovechar.'],
        explain:'Claves únicas y largas, MFA, y almacenamiento con hash lento y salt son las bases.' },

      { id:'ciber-2-05', type:'steps',
        q:'Tiempo para recorrer un espacio de claves con datos al azar. Escenario didáctico de cálculo: un sistema puede ser atacado fuera de línea a una cierta velocidad de intentos.',
        gen:(R)=>{
          const par = R.pick([[26,7],[26,8],[36,7],[36,8],[62,6],[62,7]]);
          const C = par[0], L = par[1];
          const rate = R.pick([1, 10, 100]);
          const comb = Math.pow(C, L) / 1e9;
          const combR = Math.round(comb * 1e6) / 1e6;
          const tmax = Math.round(comb / rate * 1e4) / 1e4;
          const tavg = Math.round(comb / rate / 2 * 1e4) / 1e4;
          return {
            q: `Una contraseña usa ${C} caracteres posibles y tiene ${L} caracteres de longitud. Un atacante hipotético probaría ${rate} mil millones de combinaciones por segundo (1 mil millón = 10<sup>9</sup>).`,
            steps: [
              { q:'¿Cuántas combinaciones hay en total, en miles de millones (10<sup>9</sup>)?', a: combR, tol: Math.max(0.0001, combR * 0.01), unit:'mil millones',
                hint:'Son C elevado a L. Después dividí por 10<sup>9</sup>.', explain:`${C}<sup>${L}</sup> = ${Math.pow(C, L).toExponential(3)} ≈ ${combR} miles de millones.` },
              { q:'En el peor caso (prueba todo el espacio), ¿cuántos segundos tarda?', a: tmax, tol: Math.max(0.0001, tmax * 0.01), unit:'s',
                hint:'Combinaciones divididas por la velocidad.', explain:`${combR} / ${rate} ≈ ${tmax} s.` },
              { q:'En promedio se encuentra a mitad de camino. ¿Cuántos segundos son en promedio?', a: tavg, tol: Math.max(0.0001, tavg * 0.01), unit:'s',
                hint:'La mitad del peor caso.', explain:`${tmax} / 2 ≈ ${tavg} s.` }
            ]
          };
        },
        hints:['Primero C elevado a L, después dividí por la velocidad.', 'El promedio es la mitad del peor caso.'],
        explain:'Cada carácter extra multiplica el espacio por C. Por eso conviene la longitud, y por eso los sistemas usan hashes lentos (bcrypt, Argon2) que reducen la velocidad real de los intentos.' },

      { id:'ciber-2-06', type:'order', lang:'text',
        q:'Ordená los pasos para activar MFA con app autenticadora en una cuenta propia:',
        lines:[
          'Entrar a la configuración de seguridad de la cuenta',
          'Elegir "verificación en dos pasos" con app autenticadora',
          'Escanear el código QR con la app',
          'Ingresar el código de 6 dígitos para confirmar',
          'Guardar los códigos de recuperación en un lugar seguro'],
        distractors:['Compartir el código QR con un amigo como respaldo'],
        hints:['Primero configuración, después vincular la app, al final el respaldo.'],
        explain:'El QR contiene el secreto que genera tus códigos: nunca se comparte. Los códigos de recuperación permiten entrar si perdés el teléfono.' }
    ]
},
{
    id: 'ciber-3', title: 'Malware, ransomware y backups', level: 1,
    lesson: `
<p><b>Malware</b> es software diseñado para dañar, espiar o tomar control de un sistema. Se distingue por cómo actúa:</p>
<table>
<tr><th>Tipo</th><th>Característica</th></tr>
<tr><td><b>Virus</b></td><td>Se adjunta a un archivo y necesita que lo ejecutes</td></tr>
<tr><td><b>Gusano</b></td><td>Se propaga solo por la red sin intervención del usuario</td></tr>
<tr><td><b>Troyano</b></td><td>Parece un programa legítimo pero tiene función oculta</td></tr>
<tr><td><b>Ransomware</b></td><td>Cifra los archivos y exige un pago para devolverlos</td></tr>
<tr><td><b>Spyware / keylogger</b></td><td>Espía actividad o captura lo que escribís</td></tr>
<tr><td><b>Botnet</b></td><td>Red de equipos infectados controlados a distancia</td></tr>
</table>
<p><b>Vías de infección frecuentes:</b> adjuntos y links en correos, software pirata o descargado de sitios dudosos, pendrives desconocidos, vulnerabilidades sin parchear y macros de Office habilitadas sin necesidad.</p>
<p><b>Ransomware:</b> hoy suele combinar cifrado con <i>doble extorsión</i> (amenazan con publicar los datos robados). Las autoridades y los especialistas recomiendan <b>no pagar</b> como primera opción: no hay garantía de recuperar los datos y se financia al delito. Lo que realmente protege es tener backups.</p>
<p><b>Regla 3-2-1 de backups:</b> <b>3</b> copias de los datos, en <b>2</b> tipos de medios distintos, con <b>1</b> copia fuera del lugar (offsite) o desconectada (offline/inmutable). Y lo más importante: <b>probar la restauración</b>, porque un backup que nunca se restauró no está validado.</p>
<p><b>Prevención:</b> parches al día, antivirus/EDR, no usar cuentas de administrador en el día a día, deshabilitar macros, segmentar la red y capacitar a las personas.</p>`,
    exercises: [
      { id:'ciber-3-01', type:'classify',
        q:'Clasificá cada descripción según el tipo de malware:',
        cats:['Virus','Gusano','Troyano','Ransomware'],
        items:[
          {t:'Se propaga solo por la red explotando una vulnerabilidad', c:1, why:'Autopropagación sin intervención humana: gusano.'},
          {t:'Un "generador de licencias gratis" que además instala una puerta trasera', c:2, why:'Se hace pasar por algo útil con función oculta: troyano.'},
          {t:'Cifra los documentos y muestra una nota pidiendo un pago', c:3, why:'Extorsión por la recuperación de los archivos: ransomware.'},
          {t:'Se pega a un archivo ejecutable y actúa al abrirlo', c:0, why:'Necesita un archivo huésped y la ejecución por el usuario: virus.'},
          {t:'Una planilla con una macro maliciosa que cifra la carpeta compartida', c:3, why:'El resultado final es el cifrado con extorsión: ransomware.'}],
        hints:['Fijate cómo se propaga y qué busca.'],
        explain:'El virus necesita un huésped, el gusano se propaga solo, el troyano engaña y el ransomware extorsiona.' },

      { id:'ciber-3-02', type:'mc', multi:false,
        q:'Una empresa sufre un ransomware, pero tiene una copia de seguridad reciente, desconectada de la red y ya probada. ¿Cuál es la mejor respuesta?',
        options:[
          {t:'Pagar el rescate rápido para volver a operar.', ok:false, why:'No garantiza recuperar los datos y financia al delito; habiendo backup no hace falta.'},
          {t:'Aislar los equipos afectados, erradicar el malware y restaurar desde el backup limpio.', ok:true, why:'Contener, limpiar y recuperar desde una copia fuera del alcance del atacante es el camino correcto.'},
          {t:'Apagar todo y esperar a que el atacante se arrepienta.', ok:false, why:'No se resuelve nada y se pierde tiempo valioso.'},
          {t:'Restaurar el backup sobre los equipos infectados sin limpiarlos.', ok:false, why:'Se volvería a cifrar: hay que erradicar la causa primero.'}],
        hints:['Pensá en los pasos de respuesta: contener, erradicar, recuperar.'],
        explain:'Los backups offline y probados son la mejor defensa. Siempre se restaura sobre sistemas limpios.' },

      { id:'ciber-3-03', type:'tf', q:'Marcá V o F sobre la regla 3-2-1:',
        statements:[
          {t:'La regla pide 3 copias de los datos (incluyendo el original).', ok:true, why:'Original más dos copias, como mínimo.'},
          {t:'Dos copias en el mismo disco externo cuentan como dos medios distintos.', ok:false, why:'Los medios deben ser distintos (por ejemplo, disco local y nube o cinta).'},
          {t:'Una copia debe estar fuera del lugar o desconectada.', ok:true, why:'Así un incendio o un ransomware no alcanza a todas las copias.'},
          {t:'Alcanza con hacer el backup; probar la restauración es opcional.', ok:false, why:'Sin probar la restauración no sabés si el backup sirve.'}],
        hints:['El 3 son copias, el 2 medios y el 1 ubicación.'],
        explain:'3 copias, 2 medios, 1 fuera del lugar, y restauraciones probadas periódicamente.' },

      { id:'ciber-3-04', type:'steps',
        q:'Impacto de un ransomware con datos al azar.',
        gen:(R)=>{
          const N = R.pick([2000, 4000, 5000, 8000, 10000]);
          const pct = R.pick([20, 25, 40, 50, 60, 75]);
          const K = N * pct / 100;
          const H = R.pick([6, 12, 24]);
          return {
            q: `Un servidor de archivos tiene ${N} archivos. Un ransomware cifra el ${pct}% de ellos. El último backup se hizo hace ${H} horas y es sano.`,
            steps: [
              { q:'¿Cuántos archivos quedaron cifrados?', a: K, tol: 0, unit:'archivos', hint:'Porcentaje del total.', explain:`${N} × ${pct}/100 = ${K}.` },
              { q:'¿Cuántos archivos quedaron sin cifrar?', a: N - K, tol: 0, unit:'archivos', hint:'Total menos cifrados.', explain:`${N} − ${K} = ${N - K}.` },
              { q:'Si restaurás desde el backup, ¿cuántas horas de trabajo como máximo se pierden?', a: H, tol: 0, unit:'h', hint:'Es la antigüedad del último backup (RPO).', explain:`Se pierde todo lo hecho desde el último backup: hasta ${H} horas.` }
            ]
          };
        },
        hints:['Un porcentaje se calcula como total × porcentaje / 100.'],
        explain:'La antigüedad del último backup define cuánta información se puede perder (RPO). Por eso la frecuencia de backup debe ajustarse a lo que el negocio tolera perder.' },

      { id:'ciber-3-05', type:'fill', lang:'text',
        q:'Completá la regla de backups:',
        code:`Regla 3-[[0]]-1: tres copias, dos [[1]] distintos y una copia fuera del lugar o [[2]].`,
        blanks:[ {a:['2']}, {a:['medios','tipos de medios','soportes']}, {a:['offline','desconectada','inmutable']} ],
        hints:['Pensá en soportes físicos y en aislamiento de la red.'],
        explain:'3-2-1: tres copias, dos medios y una copia offsite u offline/inmutable.' },

      { id:'ciber-3-06', type:'order', lang:'text',
        q:'Ordená la respuesta inicial ante un equipo con sospecha de ransomware:',
        lines:[
          'Desconectar el equipo de la red (cable y Wi-Fi) sin apagarlo bruscamente si es posible',
          'Avisar al área de seguridad o al responsable de TI',
          'Identificar qué equipos y carpetas están afectados',
          'Erradicar el malware y cambiar las credenciales involucradas',
          'Restaurar los datos desde un backup sano'],
        distractors:['Pagar el rescate antes de avisar a nadie'],
        hints:['Primero evitar que se propague, después evaluar, limpiar y restaurar.'],
        explain:'Contener, comunicar, evaluar el alcance, erradicar y recuperar. Restaurar antes de erradicar reinfecta.' }
    ]
},
{
    id: 'ciber-4', title: 'Phishing e ingeniería social', level: 2,
    lesson: `
<p>La <b>ingeniería social</b> engaña a las personas en lugar de romper sistemas: explota la confianza, la urgencia y el miedo. El <b>phishing</b> es su forma más común: mensajes que se hacen pasar por una entidad legítima para que entregues datos o instales algo.</p>
<table>
<tr><th>Variante</th><th>Canal</th><th>Ejemplo típico</th></tr>
<tr><td><b>Phishing</b></td><td>Correo</td><td>"Tu cuenta será bloqueada, ingresá acá"</td></tr>
<tr><td><b>Spear phishing</b></td><td>Correo dirigido</td><td>Mensaje armado con datos reales de una persona o empresa</td></tr>
<tr><td><b>Smishing</b></td><td>SMS</td><td>"Tu paquete no pudo entregarse, pagá la tasa"</td></tr>
<tr><td><b>Vishing</b></td><td>Llamada</td><td>Falso empleado del banco que pide un código</td></tr>
<tr><td><b>Estafa por WhatsApp</b></td><td>Mensajería</td><td>"Soy tu hijo, cambié de número, mandame plata"; pedido de código de 6 dígitos "por error"</td></tr>
</table>
<p><b>Señales de alerta:</b></p>
<ul>
<li>Urgencia o amenaza ("en 24 horas se cierra tu cuenta").</li>
<li>Remitente o dominio levemente distinto del real (<code>banco-segur0.com</code>).</li>
<li>Links que no coinciden con el texto (pasá el mouse para ver el destino real sin hacer clic).</li>
<li>Adjuntos inesperados, pedidos de claves, códigos o datos de tarjeta.</li>
<li>Premios, herencias u ofertas increíbles.</li>
</ul>
<p><b>Cómo defenderte:</b> no hagas clic; <b>verificá por otro canal</b> (llamá al número oficial o entrá tipeando vos la dirección); activá MFA; reportá el mensaje; y si caíste, cambiá las claves y avisá enseguida a tu banco o a TI. Ninguna entidad seria te pide por mensaje tu contraseña, clave token o códigos de verificación.</p>`,
    exercises: [
      { id:'ciber-4-01', type:'mc', multi:false,
        q:'Te llega un mensaje: "Banco XX: detectamos un acceso sospechoso, ingresá en las próximas 2 horas a este link para evitar el bloqueo". ¿Qué hacés?',
        options:[
          {t:'Hacer clic rápido para evitar el bloqueo.', ok:false, why:'La urgencia es justamente la táctica del atacante.'},
          {t:'Ignorar el link y verificar entrando a la app oficial o llamando al número que figura en el banco.', ok:true, why:'Verificar por otro canal es la defensa más efectiva.'},
          {t:'Responder el mensaje pidiendo más información.', ok:false, why:'Confirmás que tu número está activo y seguís interactuando con el atacante.'},
          {t:'Reenviarlo a tus contactos para avisarles.', ok:false, why:'Podés propagar el link malicioso; mejor reportarlo.'}],
        hints:['Desconfiá de la urgencia y de los links no solicitados.'],
        explain:'No hagas clic. Ingresá por tu cuenta a la app o al sitio oficial, o llamá al teléfono oficial, y reportá el mensaje.' },

      { id:'ciber-4-02', type:'classify',
        q:'Clasificá cada caso según la variante:',
        cats:['Phishing por correo','Smishing','Vishing','Estafa por WhatsApp'],
        items:[
          {t:'Un SMS dice que tu envío está retenido y pide pagar una tasa en un link', c:1, why:'El canal es el SMS.'},
          {t:'Una llamada de un falso empleado del banco que pide tu clave token', c:2, why:'El canal es la voz (llamada telefónica).'},
          {t:'Un mail con el logo de tu proveedor de servicios y un link a un login falso', c:0, why:'Correo electrónico con enlace fraudulento.'},
          {t:'"Hola mamá, cambié de número, hacéme una transferencia urgente"', c:3, why:'Suplantación de un familiar por mensajería.'},
          {t:'Un contacto te pide que le reenvíes el código de 6 dígitos que te llegó "por error"', c:3, why:'Intenta tomar el control de tu cuenta de mensajería.'}],
        hints:['Fijate por qué canal llega el engaño.'],
        explain:'La técnica es la misma (engaño), cambia el canal. Smishing es SMS, vishing es voz.' },

      { id:'ciber-4-03', type:'tf', q:'Marcá V o F:',
        statements:[
          {t:'Un candado en el navegador garantiza que el sitio es legítimo y confiable.', ok:false, why:'El candado indica que la conexión está cifrada, no que el sitio sea honesto; los sitios de phishing también pueden usar HTTPS.'},
          {t:'Una entidad bancaria legítima nunca te pide por mensaje o llamada tu contraseña ni tus códigos.', ok:true, why:'Esos datos son personales e intransferibles.'},
          {t:'El spear phishing usa datos reales de la víctima para ser más creíble.', ok:true, why:'Por eso es más difícil de detectar que el phishing masivo.'},
          {t:'Si el remitente se ve bien, no hace falta revisar el dominio completo.', ok:false, why:'El nombre visible se puede falsificar fácilmente; hay que mirar la dirección real.'}],
        hints:['El candado habla del cifrado, no de la honestidad.'],
        explain:'Verificá siempre el dominio real y no te guíes por el nombre visible, el logo o el candado.' },

      { id:'ciber-4-04', type:'match',
        q:'Unís cada señal de alerta con por qué es sospechosa:',
        pairs:[
          {l:'Mensaje con amenaza de bloqueo en pocas horas', r:'Genera urgencia para que no pienses'},
          {l:'Dominio <code>mercad0libre.com</code>', r:'Imita al sitio real cambiando un carácter'},
          {l:'Adjunto .zip inesperado de un desconocido', r:'Puede contener malware'},
          {l:'Premio de un sorteo en el que no participaste', r:'Cebo para obtener tus datos'}],
        hints:['Cada señal apunta a una táctica del atacante.'],
        explain:'Urgencia, imitación, adjuntos inesperados y cebos son los patrones más repetidos.' },

      { id:'ciber-4-05', type:'order', lang:'text',
        q:'Ordená los pasos cuando recibís un mensaje sospechoso que pide tus datos:',
        lines:[
          'No hacer clic en el link ni abrir adjuntos',
          'Verificar por otro canal (app oficial o teléfono oficial)',
          'Reportar el mensaje como phishing',
          'Eliminar el mensaje y bloquear al remitente'],
        distractors:['Completar el formulario "por las dudas"'],
        hints:['Primero no interactuar, después verificar, reportar y limpiar.'],
        explain:'Cortar la interacción, verificar con una vía confiable, reportar y descartar.' },

      { id:'ciber-4-06', type:'mc', multi:false,
        q:'Caíste en un phishing y escribiste tu contraseña en un sitio falso. ¿Qué hacés primero?',
        options:[
          {t:'Esperar a ver si pasa algo raro.', ok:false, why:'Cada minuto cuenta: el atacante puede usar la cuenta enseguida.'},
          {t:'Cambiar la contraseña desde el sitio oficial, cerrar sesiones activas, activar MFA y avisar a quien corresponda.', ok:true, why:'Cortás el acceso del atacante y reducís el daño.'},
          {t:'Borrar el historial del navegador.', ok:false, why:'No revoca nada: la clave ya fue entregada.'},
          {t:'Cambiar solo la contraseña de otra cuenta.', ok:false, why:'Hay que cambiar la comprometida (y las que reutilicen esa clave).'}],
        hints:['Pensá en cortar el acceso lo antes posible.'],
        explain:'Cambiar claves (también donde se repetía), cerrar sesiones, activar MFA y avisar al banco o a TI.' }
    ]
},
{
    id: 'ciber-5', title: 'Seguridad en redes: firewall, VPN, Wi-Fi y HTTPS', level: 2,
    lesson: `
<p>Una red segura combina varios elementos. Los principales:</p>
<table>
<tr><th>Elemento</th><th>Función</th></tr>
<tr><td><b>Firewall</b></td><td>Filtra tráfico según reglas (origen, destino, puerto, protocolo). Política recomendada: <i>denegar por defecto</i> y permitir solo lo necesario.</td></tr>
<tr><td><b>IDS / IPS</b></td><td>Detecta (IDS) o bloquea (IPS) tráfico sospechoso.</td></tr>
<tr><td><b>VPN</b></td><td>Túnel cifrado entre tu equipo y otra red; protege el tráfico en redes no confiables.</td></tr>
<tr><td><b>Segmentación / VLAN</b></td><td>Separa la red en zonas para limitar el avance de un atacante.</td></tr>
</table>
<p><b>Wi-Fi:</b> WEP está roto y WPA es obsoleto. Usá <b>WPA2</b> con clave fuerte, y <b>WPA3</b> si el equipo lo soporta. Cambiá la clave y el usuario de administración del router, mantené su firmware al día y desactivá WPS. Una red de invitados separada evita que los visitantes lleguen a tus dispositivos.</p>
<p><b>Wi-Fi público:</b> cualquiera en esa red puede intentar espiar el tráfico no cifrado o montar una red falsa con el mismo nombre. Evitá operaciones sensibles (homebanking), usá VPN y verificá que el sitio use HTTPS.</p>
<p><b>HTTPS:</b> HTTP sobre <b>TLS</b>. Cifra el tráfico y autentica al servidor mediante un <b>certificado digital</b> emitido por una autoridad certificante (CA) en la que confía el navegador. Si el certificado está vencido, no coincide con el dominio o no es de confianza, el navegador advierte: no hay que ignorar esa advertencia.</p>
<p><b>Man-in-the-middle (MitM), concepto:</b> un atacante se interpone entre vos y el servidor para leer o alterar la comunicación. HTTPS con certificados válidos, HSTS y evitar redes no confiables reducen mucho este riesgo.</p>`,
    exercises: [
      { id:'ciber-5-01', type:'mc', multi:false,
        q:'¿Qué política de firewall es la más recomendada?',
        options:[
          {t:'Permitir todo por defecto y bloquear lo que se detecte como malo.', ok:false, why:'Siempre vas a ir detrás de lo nuevo.'},
          {t:'Denegar todo por defecto y permitir solo el tráfico necesario.', ok:true, why:'Reduce la superficie de ataque a lo estrictamente necesario.'},
          {t:'Desactivar el firewall del equipo si hay antivirus.', ok:false, why:'Cumplen funciones distintas; ambos suman.'},
          {t:'Abrir todos los puertos para evitar problemas de conexión.', ok:false, why:'Cada puerto abierto es una posible puerta.'}],
        hints:['El principio es el de "mínimo necesario".'],
        explain:'Denegar por defecto y abrir solo lo que hace falta aplica el principio de mínimo privilegio a la red.' },

      { id:'ciber-5-02', type:'classify',
        q:'Clasificá cada protocolo o configuración Wi-Fi:',
        cats:['Recomendado','No recomendado'],
        items:[
          {t:'WPA3', c:0, why:'Es el estándar más moderno.'},
          {t:'WPA2 con clave larga', c:0, why:'Sigue siendo aceptable con una clave fuerte.'},
          {t:'WEP', c:1, why:'Se rompe en minutos; está obsoleto.'},
          {t:'Red abierta sin clave en una oficina', c:1, why:'Cualquiera puede conectarse y espiar tráfico no cifrado.'},
          {t:'WPS activo en el router', c:1, why:'El PIN de WPS tiene debilidades conocidas.'},
          {t:'Red de invitados separada de la red interna', c:0, why:'Limita lo que pueden alcanzar los visitantes.'}],
        hints:['Pensá en qué es antiguo o permite entrar sin esfuerzo.'],
        explain:'WPA2/WPA3 con claves fuertes, router actualizado y red de invitados separada.' },

      { id:'ciber-5-03', type:'tf', q:'Marcá V o F:',
        statements:[
          {t:'Una VPN cifra el tráfico entre tu equipo y el servidor VPN, protegiéndolo en redes no confiables.', ok:true, why:'Ese es su uso principal en Wi-Fi públicos.'},
          {t:'Una VPN te vuelve inmune a cualquier amenaza, incluso al phishing.', ok:false, why:'No protege contra engaños ni malware que vos mismo instales.'},
          {t:'Un certificado vencido en un sitio es una advertencia que conviene no ignorar.', ok:true, why:'Puede indicar mala gestión o una interceptación.'},
          {t:'HTTPS protege el contenido que viaja pero no impide que el propio sitio sea fraudulento.', ok:true, why:'Cifra el canal; no certifica la honestidad del sitio.'}],
        hints:['Cada herramienta protege una cosa concreta.'],
        explain:'Cada control tiene un alcance: VPN y HTTPS protegen el canal, no reemplazan el criterio ni otras medidas.' },

      { id:'ciber-5-04', type:'match',
        q:'Relacioná cada concepto de red con su descripción:',
        pairs:[
          {l:'Firewall', r:'Filtra tráfico según reglas'},
          {l:'IPS', r:'Bloquea tráfico sospechoso detectado'},
          {l:'VPN', r:'Túnel cifrado entre dos puntos'},
          {l:'Segmentación', r:'Divide la red en zonas para contener ataques'},
          {l:'Certificado digital', r:'Vincula una clave pública con la identidad de un dominio'}],
        hints:['Control, detección, cifrado, aislamiento, identidad.'],
        explain:'Son capas complementarias de la defensa en profundidad en redes.' },

      { id:'ciber-5-05', type:'fill', lang:'text',
        q:'Completá:',
        code:`HTTPS es HTTP sobre [[0]] y autentica al servidor con un [[1]] digital.\nPara redes públicas conviene usar una [[2]].`,
        blanks:[ {a:['TLS','SSL/TLS'], ci:true, hint:'Protocolo de cifrado de transporte'}, {a:['certificado'], ci:true, hint:'Lo emite una CA'}, {a:['VPN'], ci:true, hint:'Túnel cifrado'} ],
        hints:['TLS es el sucesor de SSL.'],
        explain:'TLS cifra el canal, el certificado autentica al servidor y la VPN protege el tráfico en redes no confiables.' },

      { id:'ciber-5-06', type:'steps',
        q:'Reglas de firewall con datos al azar. Una pyme tiene una red de oficina con muchos equipos y debe decidir qué servicios exponer.',
        gen:(R)=>{
          const total = R.pick([20, 30, 40, 50]);
          const abiertos = R.pick([3, 5, 8]);
          const cerrados = total - abiertos;
          const pct = Math.round(cerrados / total * 1000) / 10;
          return {
            q: `El servidor tiene ${total} servicios en escucha. Con una política de denegar por defecto, solo se exponen ${abiertos} hacia internet porque son realmente necesarios.`,
            steps: [
              { q:'¿Cuántos servicios quedan sin exponer?', a: cerrados, tol: 0, unit:'servicios', hint:'Total menos expuestos.', explain:`${total} − ${abiertos} = ${cerrados}.` },
              { q:'¿Qué porcentaje del total NO queda expuesto? (un decimal)', a: pct, tol: 0.1, unit:'%', hint:'Sin exponer sobre el total, por 100.', explain:`${cerrados} / ${total} × 100 = ${pct} %.` },
              { q:'Reducir servicios expuestos, ¿cómo afecta a la superficie de ataque?', choices:['La reduce','La aumenta','No cambia'], a: 0, explain:'Menos servicios expuestos significa menos puntos de entrada posibles.' }
            ]
          };
        },
        hints:['Calculá primero cuántos quedan cerrados.'],
        explain:'Reducir la superficie de ataque es una de las medidas más rentables de seguridad.' }
    ]
},
{
    id: 'ciber-6', title: 'Seguridad en aplicaciones web (OWASP)', level: 2,
    lesson: `
<p>El <b>OWASP Top 10</b> es una lista de los riesgos más críticos en aplicaciones web. Vemos los conceptuales más importantes, desde el lado de quien desarrolla y protege.</p>
<table>
<tr><th>Riesgo</th><th>Idea</th><th>Defensa principal</th></tr>
<tr><td><b>Inyección (SQL)</b></td><td>Datos del usuario se mezclan con el código de la consulta y cambian su sentido</td><td>Consultas parametrizadas</td></tr>
<tr><td><b>XSS</b></td><td>La app muestra datos sin escapar y el navegador ejecuta script ajeno</td><td>Escapar la salida, validar entradas, CSP</td></tr>
<tr><td><b>CSRF</b></td><td>Un sitio engaña al navegador logueado para enviar una acción no deseada</td><td>Tokens anti-CSRF, cookies SameSite</td></tr>
<tr><td><b>Control de acceso roto</b></td><td>Un usuario accede a datos o funciones que no le corresponden</td><td>Verificar permisos en el servidor en cada pedido</td></tr>
</table>
<p><b>Inyección SQL, código inseguro vs seguro (Java):</b></p>
<pre class="code java">// INSEGURO: se concatena la entrada del usuario
String sql = "SELECT * FROM usuarios WHERE nombre = '" + nombre + "'";
Statement st = con.createStatement();
ResultSet rs = st.executeQuery(sql);

// SEGURO: consulta parametrizada
String sql2 = "SELECT * FROM usuarios WHERE nombre = ?";
PreparedStatement ps = con.prepareStatement(sql2);
ps.setString(1, nombre);
ResultSet rs2 = ps.executeQuery();</pre>
<p>Con la consulta parametrizada, el dato <i>nunca</i> se interpreta como código SQL: el motor lo trata solo como valor.</p>
<p><b>Otras reglas:</b> validar entradas del lado del servidor (la validación en el navegador es solo comodidad), no mostrar mensajes de error detallados al usuario, usar el principio de mínimo privilegio en la cuenta de la base de datos, guardar contraseñas con hash y salt, y mantener dependencias actualizadas. Para escapar salidas HTML, usá las funciones de tu framework o librería en lugar de armar el texto a mano.</p>`,
    exercises: [
      { id:'ciber-6-01', type:'mc', multi:false,
        q:'¿Cuál es la defensa principal contra la inyección SQL?',
        options:[
          {t:'Validar los datos solo en el navegador con JavaScript.', ok:false, why:'El cliente se puede saltear; la defensa debe estar en el servidor.'},
          {t:'Usar consultas parametrizadas (<code>PreparedStatement</code>).', ok:true, why:'Separan el código SQL de los datos.'},
          {t:'Ocultar los mensajes de error y nada más.', ok:false, why:'Ayuda, pero no corrige la vulnerabilidad.'},
          {t:'Ponerle un nombre difícil a las tablas.', ok:false, why:'La seguridad por oscuridad no es una defensa real.'}],
        hints:['Pensá en separar código y datos.'],
        explain:'Los parámetros nunca se interpretan como SQL. Se complementa con mínimo privilegio en la cuenta de la base de datos.' },

      { id:'ciber-6-02', type:'fill', lang:'java',
        q:'Completá la versión <b>segura</b> de la consulta:',
        code:`String sql = "SELECT * FROM usuarios WHERE email = [[0]]";\nPreparedStatement ps = con.[[1]](sql);\nps.[[2]](1, email);\nResultSet rs = ps.executeQuery();`,
        blanks:[ {a:['?'], hint:'Marcador de parámetro'}, {a:['prepareStatement'], hint:'Método de Connection que prepara la consulta'}, {a:['setString'], hint:'Asigna un valor String al parámetro 1'} ],
        hints:['El marcador de posición es un único carácter.'],
        explain:'La consulta lleva <code>?</code> como marcador, se prepara con <code>prepareStatement</code> y se asigna el valor con <code>setString</code>.' },

      { id:'ciber-6-03', type:'bug', lang:'java',
        q:'Este método busca un usuario. ¿Qué línea tiene la vulnerabilidad de inyección SQL?',
        code:`public ResultSet buscar(Connection con, String nombre) throws SQLException {\n    String sql = "SELECT * FROM usuarios WHERE nombre = '" + nombre + "'";\n    Statement st = con.createStatement();\n    return st.executeQuery(sql);\n}`,
        bad:[2], why:'Se concatena la entrada del usuario directamente dentro del SQL.',
        fix:'String sql = "SELECT * FROM usuarios WHERE nombre = ?"; // y usar PreparedStatement con setString',
        hints:['Buscá dónde se arma el texto de la consulta.'],
        explain:'Concatenar entradas dentro del SQL permite que un dato altere la consulta. Se corrige con <code>PreparedStatement</code>.' },

      { id:'ciber-6-04', type:'classify',
        q:'Clasificá cada situación según el riesgo OWASP:',
        cats:['Inyección SQL','XSS','CSRF','Control de acceso roto'],
        items:[
          {t:'Un comentario de usuario se muestra en la página sin escapar y ejecuta un script en el navegador de otros', c:1, why:'Salida sin escapar: XSS.'},
          {t:'Cambiando el ID en la URL (<code>/factura/1043</code>) se ve la factura de otro cliente', c:3, why:'No se verifica que el recurso pertenezca al usuario.'},
          {t:'Una consulta arma el SQL concatenando el campo de login', c:0, why:'Entrada mezclada con código SQL.'},
          {t:'Un sitio externo hace que tu navegador logueado envíe una transferencia sin que lo notes', c:2, why:'Aprovecha la sesión activa de la víctima: CSRF.'},
          {t:'Un usuario común accede a <code>/admin</code> porque solo se oculta el botón', c:3, why:'Ocultar el botón no es control de acceso: debe verificarse en el servidor.'}],
        hints:['Fijate dónde está la falla: datos, salida, sesión o permisos.'],
        explain:'Inyección: entrada como código. XSS: salida sin escapar. CSRF: abuso de sesión. Control de acceso roto: falta verificar permisos.' },

      { id:'ciber-6-05', type:'tf', q:'Marcá V o F:',
        statements:[
          {t:'Validar entradas solo en el navegador es suficiente.', ok:false, why:'El cliente se puede saltear; hay que validar en el servidor.'},
          {t:'Escapar la salida HTML ayuda a prevenir XSS.', ok:true, why:'El navegador muestra el texto en lugar de ejecutarlo.'},
          {t:'La cuenta de base de datos de la aplicación debería tener privilegios de administrador para evitar errores.', ok:false, why:'Debe tener el mínimo privilegio necesario.'},
          {t:'Mostrar el detalle completo de errores al usuario ayuda a un atacante a conocer la estructura interna.', ok:true, why:'Los mensajes verbosos filtran información útil; se registran internamente y al usuario se le muestra un mensaje genérico.'}],
        hints:['Pensá en el principio de mínimo privilegio y en no filtrar información.'],
        explain:'Defensa en profundidad en aplicaciones: validación en servidor, escape de salida, mínimo privilegio y errores genéricos.' },

      { id:'ciber-6-06', type:'order', lang:'java',
        q:'Ordená el uso correcto de una consulta parametrizada:',
        lines:[
          'String sql = "SELECT * FROM alumnos WHERE legajo = ?";',
          'PreparedStatement ps = con.prepareStatement(sql);',
          'ps.setInt(1, legajo);',
          'ResultSet rs = ps.executeQuery();'],
        distractors:['String sql = "SELECT * FROM alumnos WHERE legajo = " + legajo;'],
        hints:['Primero el texto con el marcador, después preparar, asignar y ejecutar.'],
        explain:'La concatenación del distractor es justo lo que se debe evitar.' },

      { id:'ciber-6-07', type:'match',
        q:'Unís cada defensa con el riesgo que previene:',
        pairs:[
          {l:'Consultas parametrizadas', r:'Inyección SQL'},
          {l:'Escapar la salida y usar CSP', r:'XSS'},
          {l:'Token anti-CSRF y cookies SameSite', r:'CSRF'},
          {l:'Verificar permisos en el servidor en cada pedido', r:'Control de acceso roto'}],
        hints:['Cada defensa ataca la causa específica.'],
        explain:'Cada defensa corrige la causa de su riesgo concreto.' }
    ]
},
{
    id: 'ciber-7', title: 'Hardening: parches, mínimo privilegio, cifrado y registros', level: 2,
    lesson: `
<p>El <b>hardening</b> (endurecimiento) es reducir la superficie de ataque de un sistema: sacar lo innecesario, configurar con seguridad y mantener todo actualizado.</p>
<table>
<tr><th>Medida</th><th>Qué hace</th></tr>
<tr><td><b>Actualizaciones y parches</b></td><td>Corrigen vulnerabilidades conocidas; muchos ataques explotan fallas con parche disponible hace meses.</td></tr>
<tr><td><b>Mínimo privilegio</b></td><td>Cada usuario o proceso tiene solo los permisos que necesita. No usar la cuenta de administrador para el día a día.</td></tr>
<tr><td><b>Cifrado de disco</b></td><td>Protege los datos si roban o pierden el equipo: BitLocker (Windows), FileVault (macOS), LUKS (Linux).</td></tr>
<tr><td><b>Desactivar lo innecesario</b></td><td>Servicios, puertos, cuentas y software que no se usan.</td></tr>
<tr><td><b>Auditoría y registros (logs)</b></td><td>Permiten detectar actividad anómala e investigar incidentes.</td></tr>
<tr><td><b>Copias de seguridad</b></td><td>Garantizan la recuperación de los datos.</td></tr>
</table>
<p><b>Mínimo privilegio, ejemplo:</b> una persona de administración no necesita permisos de instalación de software; un servicio web no necesita ejecutarse como administrador. Si esa cuenta se compromete, el daño es acotado.</p>
<p><b>Registros:</b> conviene registrar inicios de sesión (exitosos y fallidos), cambios de permisos y accesos a datos sensibles; sincronizar la hora de los equipos (NTP); centralizar los logs en un lugar protegido; y revisarlos o alertar ante patrones raros, como muchos intentos fallidos seguidos desde una misma IP.</p>
<p><b>Cifrado de disco:</b> si el disco está cifrado y el equipo se pierde, quien lo encuentre no puede leer los datos sin la clave. Guardá la clave de recuperación en un lugar seguro, distinto del equipo.</p>
<p><b>Frecuencia:</b> activá las actualizaciones automáticas siempre que sea posible, y probá los cambios críticos en un entorno de prueba antes de pasarlos a producción.</p>`,
    exercises: [
      { id:'ciber-7-01', type:'match',
        q:'Relacioná cada sistema operativo con su herramienta de cifrado de disco:',
        pairs:[
          {l:'Windows', r:'BitLocker'},
          {l:'macOS', r:'FileVault'},
          {l:'Linux', r:'LUKS'}],
        hints:['Es cifrado de disco completo.'],
        explain:'BitLocker, FileVault y LUKS cifran el disco para proteger los datos ante robo o pérdida del equipo.' },

      { id:'ciber-7-02', type:'mc', multi:false,
        q:'Un empleado de administración usa a diario una cuenta con permisos de administrador del equipo. ¿Qué principio se está violando?',
        options:[
          {t:'Defensa en profundidad', ok:false, why:'No es el principio central de este caso.'},
          {t:'Mínimo privilegio', ok:true, why:'Debería usar una cuenta común y elevar privilegios solo cuando sea necesario.'},
          {t:'No repudio', ok:false, why:'Refiere a que una acción no pueda negarse; no es el caso.'},
          {t:'Redundancia', ok:false, why:'Refiere a duplicar componentes para disponibilidad.'}],
        hints:['Pensá en cuántos permisos necesita para su tarea.'],
        explain:'Con mínimo privilegio, si la cuenta se compromete, el atacante hereda pocos permisos.' },

      { id:'ciber-7-03', type:'tf', q:'Marcá V o F:',
        statements:[
          {t:'Instalar los parches de seguridad pronto reduce la ventana de exposición a vulnerabilidades conocidas.', ok:true, why:'Los atacantes aprovechan fallas ya publicadas.'},
          {t:'Si un equipo tiene el disco cifrado, perderlo no expone sus datos (con una clave fuerte y bien guardada).', ok:true, why:'Sin la clave, el contenido es ilegible.'},
          {t:'Los registros (logs) solo sirven después de un incidente, no para detectarlo.', ok:false, why:'También sirven para detectar actividad sospechosa a tiempo.'},
          {t:'Dejar abiertos servicios que nadie usa es inofensivo.', ok:false, why:'Cada servicio es una posible entrada y requiere mantenimiento.'}],
        hints:['Pensá en superficie de ataque y en detección.'],
        explain:'Parchear, cifrar, registrar y desactivar lo innecesario son las bases del hardening.' },

      { id:'ciber-7-04', type:'classify',
        q:'Clasificá cada control según su función:',
        cats:['Preventivo','Detectivo','Correctivo'],
        items:[
          {t:'Instalar un parche de seguridad', c:0, why:'Evita que la vulnerabilidad se explote.'},
          {t:'Alerta por múltiples intentos fallidos de login', c:1, why:'Detecta actividad sospechosa.'},
          {t:'Restaurar un backup tras un incidente', c:2, why:'Repara el daño ya ocurrido.'},
          {t:'Cifrar el disco del notebook', c:0, why:'Previene la exposición de los datos si lo pierden.'},
          {t:'Revisar los registros de acceso', c:1, why:'Permite encontrar eventos anómalos.'}],
        hints:['Antes del incidente, durante la detección o después para reparar.'],
        explain:'Preventivos evitan, detectivos descubren, correctivos reparan.' },

      { id:'ciber-7-05', type:'fill', lang:'text',
        q:'Completá:',
        code:`El principio de [[0]] privilegio dice que cada usuario tiene solo los permisos que necesita.\nLas herramientas BitLocker, FileVault y LUKS sirven para [[1]] el disco.`,
        blanks:[ {a:['mínimo','minimo'], ci:true, hint:'Lo menos posible'}, {a:['cifrar','encriptar'], ci:true, hint:'Hacer ilegible sin la clave'} ],
        hints:['Es un principio básico de control de acceso.'],
        explain:'Mínimo privilegio y cifrado de disco son dos pilares del hardening.' },

      { id:'ciber-7-06', type:'steps',
        q:'Análisis de registros con datos al azar. Un servidor registra intentos de inicio de sesión.',
        gen:(R)=>{
          const total = R.pick([200, 250, 400, 500]);
          const fallidos = R.pick([40, 60, 100, 150]);
          const ok = total - fallidos;
          const pct = Math.round(fallidos / total * 1000) / 10;
          const umbral = 25;
          return {
            q: `En una hora hubo ${total} intentos de inicio de sesión, de los cuales ${fallidos} fallaron.`,
            steps: [
              { q:'¿Cuántos intentos fueron exitosos?', a: ok, tol: 0, unit:'', hint:'Total menos fallidos.', explain:`${total} − ${fallidos} = ${ok}.` },
              { q:'¿Qué porcentaje de intentos fallaron? (un decimal)', a: pct, tol: 0.1, unit:'%', hint:'Fallidos sobre el total, por 100.', explain:`${fallidos} / ${total} × 100 = ${pct} %.` },
              { q:`Si la alerta salta cuando los fallos superan el ${umbral}%, ¿se dispara?`, choices:['Sí','No'], a: pct > umbral ? 0 : 1, explain:`${pct} % ${pct > umbral ? 'supera' : 'no supera'} el ${umbral} %.` }
            ]
          };
        },
        hints:['Calculá el porcentaje y comparalo con el umbral.'],
        explain:'Una proporción alta de fallos puede indicar fuerza bruta o credential stuffing; por eso conviene alertar y bloquear temporalmente.' }
    ]
},
{
    id: 'ciber-8', title: 'Respuesta a incidentes y marco legal argentino', level: 3,
    lesson: `
<p>Un <b>incidente de seguridad</b> es un evento que compromete la confidencialidad, integridad o disponibilidad de la información. Tener un plan antes de que ocurra marca la diferencia. El ciclo clásico de respuesta tiene seis fases:</p>
<table>
<tr><th>Fase</th><th>Qué se hace</th></tr>
<tr><td>1. <b>Preparación</b></td><td>Plan, roles, contactos, herramientas, backups, capacitación</td></tr>
<tr><td>2. <b>Detección y análisis</b></td><td>Identificar el incidente, evaluar el alcance y su gravedad</td></tr>
<tr><td>3. <b>Contención</b></td><td>Limitar el daño (aislar equipos, bloquear cuentas)</td></tr>
<tr><td>4. <b>Erradicación</b></td><td>Eliminar la causa (malware, accesos, vulnerabilidad)</td></tr>
<tr><td>5. <b>Recuperación</b></td><td>Restaurar sistemas y datos, verificar que funcionen y monitorear</td></tr>
<tr><td>6. <b>Lecciones aprendidas</b></td><td>Documentar, mejorar controles y actualizar el plan</td></tr>
</table>
<p><b>Buenas prácticas:</b> preservar la evidencia (no formatear antes de analizar), documentar cada acción con fecha y hora, comunicar solo por canales confiables y definir quién habla con terceros.</p>
<p><b>Marco legal argentino (referencias principales):</b></p>
<ul>
<li><b>Ley 26.388 (2008):</b> modificó el Código Penal e incorporó los <b>delitos informáticos</b>, por ejemplo el acceso indebido a un sistema o dato informático, la interceptación de comunicaciones, el daño informático y la alteración de datos.</li>
<li><b>Ley 25.326 (2000):</b> <b>protección de los datos personales</b> (habeas data). Regula la recolección y el tratamiento de datos personales, y reconoce derechos de acceso, rectificación y supresión. La autoridad de aplicación es la Agencia de Acceso a la Información Pública (AAIP).</li>
</ul>
<p>Estas normas establecen que el acceso, la alteración o el uso de datos ajenos sin autorización puede ser un delito, y que quien trata datos personales tiene obligaciones de seguridad y confidencialidad. Ante un incidente real conviene consultar a un profesional del derecho para las obligaciones específicas de comunicación y denuncia.</p>`,
    exercises: [
      { id:'ciber-8-01', type:'order', lang:'text',
        q:'Ordená las fases del ciclo de respuesta a incidentes:',
        lines:[
          'Preparación',
          'Detección y análisis',
          'Contención',
          'Erradicación',
          'Recuperación',
          'Lecciones aprendidas'],
        hints:['Se prepara antes, y se aprende al final para volver a preparar mejor.'],
        explain:'Preparación, detección y análisis, contención, erradicación, recuperación y lecciones aprendidas.' },

      { id:'ciber-8-02', type:'classify',
        q:'Ubicá cada acción en la fase de respuesta que corresponde:',
        cats:['Preparación','Contención','Erradicación','Recuperación','Lecciones aprendidas'],
        items:[
          {t:'Armar el plan de respuesta y definir roles', c:0, why:'Se hace antes de que ocurra un incidente.'},
          {t:'Aislar un equipo infectado de la red', c:1, why:'Limita la propagación del daño.'},
          {t:'Eliminar el malware y cerrar la vulnerabilidad usada', c:2, why:'Ataca la causa raíz.'},
          {t:'Restaurar los datos desde un backup sano', c:3, why:'Vuelve los sistemas a operación.'},
          {t:'Reunión posterior para documentar qué falló y cómo mejorar', c:4, why:'Cierra el ciclo con mejoras.'},
          {t:'Bloquear una cuenta comprometida', c:1, why:'Frena el uso del acceso por el atacante.'}],
        hints:['Antes, para frenar, para sacar la causa, para volver y para mejorar.'],
        explain:'Cada fase tiene un objetivo distinto; no hay que saltearlas.' },

      { id:'ciber-8-03', type:'match',
        q:'Relacioná cada norma argentina con su tema (solo referencias de las que estamos seguros):',
        pairs:[
          {l:'Ley 26.388', r:'Delitos informáticos (reforma del Código Penal)'},
          {l:'Ley 25.326', r:'Protección de datos personales (habeas data)'},
          {l:'AAIP', r:'Autoridad de aplicación en materia de datos personales'}],
        hints:['Una es penal, la otra de datos personales.'],
        explain:'La 26.388 tipifica delitos informáticos; la 25.326 regula los datos personales, con la AAIP como autoridad.' },

      { id:'ciber-8-04', type:'tf', q:'Marcá V o F:',
        statements:[
          {t:'Acceder sin autorización a un sistema informático ajeno puede constituir un delito según la Ley 26.388.', ok:true, why:'La ley incorporó figuras de acceso indebido a sistemas o datos.'},
          {t:'La Ley 25.326 reconoce a las personas derechos de acceso, rectificación y supresión sobre sus datos.', ok:true, why:'Son derechos centrales del habeas data.'},
          {t:'Ante un incidente conviene formatear el equipo enseguida, sin conservar evidencia.', ok:false, why:'Se perdería la evidencia y la información para saber qué pasó.'},
          {t:'La fase de lecciones aprendidas es opcional y no mejora la seguridad futura.', ok:false, why:'Es clave para corregir las fallas y actualizar el plan.'}],
        hints:['La evidencia es valiosa; las leyes protegen sistemas y datos.'],
        explain:'Hay que preservar evidencia y documentar. Las normas protegen tanto los sistemas como los datos de las personas.' },

      { id:'ciber-8-05', type:'mc', multi:false,
        q:'Detectás que una cuenta de un compañero está enviando mensajes raros y sospechás que fue comprometida. ¿Cuál es la mejor primera acción?',
        options:[
          {t:'Esperar a ver qué pasa para tener más evidencia.', ok:false, why:'Mientras tanto el atacante puede seguir actuando.'},
          {t:'Avisar de inmediato al responsable de seguridad o TI para contener (bloquear la cuenta, cambiar credenciales).', ok:true, why:'Reportar rápido y contener limita el daño.'},
          {t:'Entrar vos a la cuenta con su clave para revisar.', ok:false, why:'Usar credenciales ajenas es un acceso no autorizado y altera la evidencia.'},
          {t:'Borrar los mensajes enviados.', ok:false, why:'Destruye evidencia y no frena al atacante.'}],
        hints:['Reportar y contener, sin alterar evidencia.'],
        explain:'La clave es comunicar rápido por el canal correcto, contener y preservar evidencia.' },

      { id:'ciber-8-06', type:'fill', lang:'text',
        q:'Completá:',
        code:`La ley [[0]] incorporó los delitos informáticos al Código Penal argentino.\nLa ley [[1]] regula la protección de datos personales.\nLa fase de [[2]] busca limitar el alcance del daño.`,
        blanks:[ {a:['26.388','26388']}, {a:['25.326','25326']}, {a:['contención','contencion'], ci:true} ],
        hints:['Una es de 2008 y la otra del año 2000.'],
        explain:'Ley 26.388 (delitos informáticos), Ley 25.326 (datos personales) y contención como fase de limitación del daño.' },

      { id:'ciber-8-07', type:'steps',
        q:'Tiempos de un incidente con datos al azar (en horas desde el inicio del ataque).',
        gen:(R)=>{
          const det = R.int(2, 48);
          const cont = R.int(1, 12);
          const rec = R.int(4, 36);
          return {
            q: `Un ataque comenzó a las 0 h. Se detectó a las ${det} h, quedó contenido ${cont} h después de la detección y la recuperación completa llevó ${rec} h más tras la contención.`,
            steps: [
              { q:'¿A qué hora (desde el inicio) quedó contenido el incidente?', a: det + cont, tol: 0, unit:'h', hint:'Detección más tiempo de contención.', explain:`${det} + ${cont} = ${det + cont} h.` },
              { q:'¿A qué hora (desde el inicio) terminó la recuperación?', a: det + cont + rec, tol: 0, unit:'h', hint:'Sumá el tiempo de recuperación.', explain:`${det + cont} + ${rec} = ${det + cont + rec} h.` },
              { q:'¿Qué mejora más el resultado global para reducir el tiempo total?', choices:['Detectar antes','Tardar más en contener','Saltear la erradicación'], a: 0, explain:'Detectar antes acorta todo lo que viene después y limita el daño.' }
            ]
          };
        },
        hints:['Sumá los tiempos en orden cronológico.'],
        explain:'Las métricas de tiempo de detección y de respuesta son indicadores clave: cuanto antes se detecta, menor es el impacto.' }
    ]
}
  ],
  exam: {
    title: 'Simulacro de Ciberseguridad',
    minutes: 40,
    pick: 12,
    types: ['mc','tf','fill','order','classify','match','steps'],
    note: 'Mezcla de conceptos (CIA, riesgo), contraseñas, malware, phishing, redes, seguridad web, hardening y respuesta a incidentes con marco legal argentino.'
  }
});
