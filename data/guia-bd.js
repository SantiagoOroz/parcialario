/* Guía de lectura completa: Base de Datos (Silberschatz cap. 2, PostgreSQL) */
UTN.addGuide('bd', [
  {
    id: 'g-bd-1',
    title: 'Qué es una base de datos y un SGBD',
    html: `
<p>Una <b>base de datos</b> es un conjunto de datos relacionados entre sí, guardados de forma organizada y persistente, que describen una parte del mundo real (una biblioteca, un instituto, un mercadito). Un <b>Sistema Gestor de Bases de Datos (SGBD)</b> es el software que permite crear esa base, guardar los datos, consultarlos y protegerlos. PostgreSQL, MySQL, SQL Server y SQLite son SGBD.</p>
<h3>Por qué no alcanza con planillas</h3>
<p>El TP de la concesionaria lo plantea: la empresa usaba <i>planillas separadas</i>. Eso trae problemas clásicos que un SGBD resuelve:</p>
<table><thead><tr><th>Problema con archivos sueltos</th><th>Qué hace el SGBD</th></tr></thead><tbody>
<tr><td><b>Redundancia</b>: el mismo cliente copiado en varias planillas</td><td>Cada dato se guarda una vez y se referencia con claves</td></tr>
<tr><td><b>Inconsistencia</b>: el teléfono cambia en una planilla y en otra no</td><td>Al haber una sola copia no hay versiones distintas</td></tr>
<tr><td>Datos inválidos (precio negativo, auto vendido dos veces)</td><td><b>Restricciones de integridad</b>: CHECK, UNIQUE, FK…</td></tr>
<tr><td>Dos personas editan a la vez y se pisan</td><td><b>Control de concurrencia</b> y transacciones</td></tr>
<tr><td>Cualquiera ve todo</td><td><b>Seguridad</b>: usuarios, roles y permisos</td></tr>
<tr><td>Para cada consulta nueva hay que programar</td><td>Un lenguaje de consulta general: <b>SQL</b></td></tr>
</tbody></table>
<h3>Niveles de abstracción y modelos</h3>
<ul>
<li><b>Nivel físico</b>: cómo se guardan los bytes en disco (no lo vemos).</li>
<li><b>Nivel lógico</b>: qué datos hay y cómo se relacionan (tablas, columnas, claves).</li>
<li><b>Nivel de vistas</b>: lo que ve cada usuario.</li>
</ul>
<p>El diseño se hace en tres pasos, y son exactamente las consignas del parcial y de los TPs:</p>
<pre class="code plain">Enunciado (mundo real)
   │  1. Modelo CONCEPTUAL  → Diagrama Entidad-Relación (DER)
   ▼
   │  2. Modelo LÓGICO      → Modelo relacional (tablas, PK, FK)
   ▼
   │  3. Modelo FÍSICO      → Script SQL (CREATE TABLE …) en PostgreSQL
   ▼
Base de datos funcionando</pre>
<h3>Lenguajes</h3>
<ul>
<li><b>DDL</b> (Data Definition Language): define la estructura. <code>CREATE</code>, <code>ALTER</code>, <code>DROP</code>.</li>
<li><b>DML</b> (Data Manipulation Language): maneja los datos. <code>INSERT</code>, <code>UPDATE</code>, <code>DELETE</code>, <code>SELECT</code>.</li>
<li><b>DCL</b>: permisos. <code>GRANT</code>, <code>REVOKE</code>.</li>
</ul>
<div class="tip">Instancia vs esquema: el <b>esquema</b> es el diseño (las tablas y sus columnas), cambia poco. La <b>instancia</b> son los datos que hay en un momento dado, cambian todo el tiempo.</div>
`
  },
  {
    id: 'g-bd-2',
    title: 'Modelo Entidad-Relación: entidades y atributos',
    html: `
<h3>Entidad y conjunto de entidades</h3>
<p>Una <b>entidad</b> es un objeto o cosa del mundo real que se puede distinguir de los demás y sobre el que queremos guardar información (el libro "Rayuela", el alumno con legajo 1001). Un <b>conjunto de entidades</b> es el grupo de entidades del mismo tipo que comparten propiedades: LIBRO, ALUMNO. En la práctica, cuando decimos "la entidad ALUMNO" hablamos del conjunto.</p>
<p>Cómo encontrarlas en un enunciado: buscá los <b>sustantivos</b> sobre los que se guardan <b>varios datos</b>. Suelen ser:</p>
<ul><li>Personas: cliente, socio, profesor, vendedor.</li><li>Objetos: producto, libro, habitación, bicicleta.</li><li>Eventos o transacciones: pedido, venta, préstamo, reserva, alquiler.</li></ul>
<div class="warn">No todo sustantivo es entidad. "La institución educativa", "la empresa", "el sistema" son el contexto, no una entidad. Y "teléfono" o "email" son atributos (un solo dato), no entidades.</div>
<h3>Atributos</h3>
<p>Un <b>atributo</b> es una propiedad de la entidad, la información puntual que guardamos. Cada atributo toma valores de un <b>dominio</b> (conjunto de valores permitidos: enteros positivos, fechas, 'abierto'/'cerrado').</p>
<table><thead><tr><th>Tipo</th><th>Qué es</th><th>Ejemplo</th><th>Cómo se dibuja (Chen)</th></tr></thead><tbody>
<tr><td><b>Simple</b></td><td>No se puede dividir</td><td>precio, legajo</td><td>Elipse</td></tr>
<tr><td><b>Compuesto</b></td><td>Se divide en partes con sentido</td><td>nombre_completo = nombre + apellido; dirección = calle + número + ciudad</td><td>Elipse con elipses hijas</td></tr>
<tr><td><b>Monovalorado</b></td><td>Un solo valor por entidad</td><td>fecha_nacimiento</td><td>Elipse</td></tr>
<tr><td><b>Multivalorado</b></td><td>Varios valores para la misma entidad</td><td>teléfonos de una persona; autores de un libro</td><td>Doble elipse</td></tr>
<tr><td><b>Derivado</b></td><td>Se calcula a partir de otro</td><td>edad (de fecha_nacimiento), importe_total</td><td>Elipse punteada</td></tr>
<tr><td><b>Nulo / opcional</b></td><td>Puede no tener valor</td><td>fecha_devolucion de un préstamo aún abierto</td><td>(se marca como opcional)</td></tr>
</tbody></table>
<h3>Claves</h3>
<ul>
<li><b>Superclave</b>: uno o más atributos que juntos identifican de forma única a cada entidad. Puede sobrar algo: {legajo, nombre} es superclave del alumno.</li>
<li><b>Clave candidata</b>: superclave <b>mínima</b>, sin atributos de más: {legajo}, y también {dni} si es único.</li>
<li><b>Clave primaria (PK)</b>: la candidata que elige el diseñador. Nunca se repite ni es nula. En el DER se <u>subraya</u>.</li>
</ul>
<pre class="code plain">Superclaves ⊇ Claves candidatas ⊇ Clave primaria
{legajo, nombre, email}   →  superclave (le sobra)
{legajo}, {dni}           →  candidatas
{legajo}                  →  primaria elegida</pre>
<div class="exam">Multiple choice del modelo: "Una superclave es…" → <b>un conjunto de uno o más atributos que permite identificar unívocamente una entidad</b>. No hace falta que sea numérica ni que tenga dos atributos.</div>
<h3>Entidad débil</h3>
<p>Es una entidad que <b>no tiene clave primaria propia</b>: solo se identifica junto con otra entidad, su <b>entidad propietaria (identificadora)</b>. Tiene una <b>clave parcial</b> (discriminante) que distingue a las débiles de un mismo dueño.</p>
<p>Ejemplo de la Biblioteca Almafuerte: cada EJEMPLAR es una copia física de un LIBRO. El código interno 1, 2, 3 se repite entre libros distintos; recién (isbn, codigo_interno) identifica un ejemplar.</p>
<ul><li>Se dibuja con <b>doble rectángulo</b>; la relación con su dueña es un <b>doble rombo</b> (relación identificadora) y la participación de la débil es <b>total</b>.</li><li>La clave parcial se subraya con línea punteada.</li></ul>
<div class="tip">Pregunta para detectarla: "¿si borro al dueño, esto sigue teniendo sentido y se puede identificar solo?" Si la respuesta es no, es débil.</div>
`
  },
  {
    id: 'g-bd-3',
    title: 'Relaciones, cardinalidad y participación',
    html: `
<p>Una <b>relación</b> es una asociación entre entidades: un PROFESOR <i>dicta</i> un CURSO. Se dibuja con un <b>rombo</b> con un verbo. El <b>grado</b> es cuántas entidades participan: binaria (2, la más común), ternaria (3), recursiva o unaria (la entidad consigo misma: un EMPLEADO <i>supervisa</i> a otro EMPLEADO).</p>
<h3>Cardinalidad</h3>
<p>Dice con <b>cuántas</b> entidades del otro lado se puede asociar cada una. Método infalible: hacé la pregunta <b>en las dos direcciones</b>.</p>
<pre class="code plain">¿Cuántos CURSOS puede dictar un PROFESOR?   → varios  ⇒ lado CURSO = N
¿Cuántos PROFESORES dictan un CURSO?        → uno     ⇒ lado PROFESOR = 1
                                              ⇒ PROFESOR 1 : N CURSO</pre>
<table><thead><tr><th>Tipo</th><th>Significa</th><th>Ejemplo</th></tr></thead><tbody>
<tr><td><b>1:1</b></td><td>Cada uno con a lo sumo uno del otro lado</td><td>PERSONA – PASAPORTE; AUTO – VENTA (un auto se vende como máximo una vez)</td></tr>
<tr><td><b>1:N</b></td><td>Uno del lado 1 con muchos del lado N; cada N con un solo 1</td><td>DEPARTAMENTO – EMPLEADO; CLIENTE – PEDIDO</td></tr>
<tr><td><b>N:M</b></td><td>Muchos con muchos</td><td>ESTUDIANTE – CURSO; PEDIDO – PRODUCTO</td></tr>
</tbody></table>
<h3>Participación</h3>
<ul>
<li><b>Total (obligatoria)</b>: <i>todas</i> las entidades del conjunto participan al menos una vez. Línea <b>doble</b>. Palabras del enunciado: "obligatoriamente", "siempre", "debe tener", "al menos uno", "no se registra X si falta Y".</li>
<li><b>Parcial (opcional)</b>: puede haber entidades que no participan. Línea simple. Palabras: "puede", "si corresponde", "puede no tener", "puede estar registrado sin…".</li>
</ul>
<div class="exam">"Cada curso es dictado por un único profesor y <b>obligatoriamente</b> debe tener uno asignado" → CURSO participa <b>total</b> en <i>dicta</i>. "Un profesor <b>puede</b> dictar varios cursos" → PROFESOR <b>parcial</b> (puede no dictar ninguno).</div>
<h3>Atributos de la relación</h3>
<p>Hay datos que no son de ninguna entidad sola sino del <b>vínculo</b>. "Para cada inscripción se registra fecha_inscripcion y nota_final": la nota no es del estudiante (tiene una por curso) ni del curso (tiene una por alumno). Va en el rombo. Lo mismo: cantidad y precio_unitario de una línea de pedido.</p>
<div class="warn">Error típico: poner precio_unitario en PRODUCTO cuando el enunciado dice "precio al momento del pedido". El precio vigente es del producto; el precio de esa venta es de la relación (porque el precio puede cambiar después).</div>
<h3>Leer frases del enunciado</h3>
<table><thead><tr><th>Frase</th><th>Se traduce a</th></tr></thead><tbody>
<tr><td>"Un cliente puede hacer muchos pedidos, pero cada pedido pertenece a un solo cliente"</td><td>CLIENTE 1:N PEDIDO; PEDIDO total, CLIENTE parcial</td></tr>
<tr><td>"Un pedido puede incluir varios productos y un producto puede estar en varios pedidos"</td><td>PEDIDO N:M PRODUCTO</td></tr>
<tr><td>"Un auto puede estar disponible sin haberse vendido. Si se vende, participa en una sola venta"</td><td>AUTO 1:1 VENTA; AUTO parcial, VENTA total</td></tr>
<tr><td>"Un pedido tiene al menos un detalle"</td><td>PEDIDO participa total en la relación con el detalle</td></tr>
<tr><td>"Los reclamos pueden no estar vinculados a un alquiler"</td><td>RECLAMO parcial en la relación con ALQUILER</td></tr>
</tbody></table>
<h3>Cómo se dibuja en ERDplus</h3>
<p>En ERDplus cada lado de la relación tiene dos propiedades: <b>Max</b> (One / Many) es la cardinalidad y <b>Min</b> (Optional / Mandatory) es la participación. "Un curso debe tener un profesor" = en el lado de CURSO, Min <b>Mandatory</b>. Para una débil se marca la entidad como <b>Weak</b> y la relación como <b>Identifying</b>.</p>
`
  },
  {
    id: 'g-bd-4',
    title: 'Del DER al modelo relacional (reglas de paso a tablas)',
    html: `
<p>El <b>modelo relacional</b> representa todo con <b>tablas</b> (relaciones). Cada tabla tiene columnas (atributos) y filas (tuplas). Se escribe así: <code>TABLA (<u>pk</u>, col1, col2, fk → OTRA)</code>.</p>
<p>La <b>clave foránea (FK)</b> es una columna que guarda el valor de la PK de otra tabla. Es el "puntero" que une tablas.</p>
<h3>Las reglas</h3>
<table><thead><tr><th>En el DER</th><th>En tablas</th></tr></thead><tbody>
<tr><td>Entidad fuerte</td><td>Una tabla; atributos → columnas; su PK queda como PK</td></tr>
<tr><td>Atributo compuesto</td><td>Se guardan sus partes (calle, numero, ciudad)</td></tr>
<tr><td>Atributo multivalorado</td><td>Tabla nueva (PK de la entidad como FK + valor). PK compuesta</td></tr>
<tr><td>Atributo derivado</td><td>Normalmente no se guarda (se calcula)</td></tr>
<tr><td>Relación 1:N</td><td>FK en la tabla del lado <b>N</b>, apuntando al lado 1. Los atributos de la relación también van ahí</td></tr>
<tr><td>Relación 1:1</td><td>FK en el lado con participación <b>total</b> (así nunca es NULL) + <code>UNIQUE</code></td></tr>
<tr><td>Relación N:M</td><td><b>Tabla intermedia</b> con las PK de ambas (como FK); juntas forman la PK compuesta; + atributos de la relación</td></tr>
<tr><td>Entidad débil</td><td>Tabla con su clave parcial + PK de la dueña como FK. PK = (pk_dueña, clave_parcial)</td></tr>
</tbody></table>
<h3>Por qué la FK va en el lado N</h3>
<p>Si un PROFESOR tiene muchos cursos, no podemos poner en PROFESOR una columna "id_curso": tendría que guardar varios valores en una celda. Pero cada CURSO tiene <b>un</b> profesor, así que el curso guarda <code>id_profesor</code> sin problema.</p>
<pre class="code plain">PROFESOR (id_profesor, nombre)          CURSO (id_curso, nombre, id_profesor)
  1   Gómez                                10   BD I       1
  2   Paz                                  11   Prog II    1
                                           12   PyE        2</pre>
<h3>Por qué la N:M necesita tabla</h3>
<p>Ni el estudiante puede guardar "sus cursos" ni el curso "sus estudiantes" en una celda. La tabla intermedia tiene una fila por cada par:</p>
<pre class="code plain">INSCRIPCION (legajo FK→ESTUDIANTE, id_curso FK→CURSO, fecha_inscripcion, nota_final)
PK = (legajo, id_curso)   ← el mismo alumno no se inscribe dos veces al mismo curso</pre>
<div class="tip">Si el enunciado permite repetir el par (un alumno recursa la misma materia otro año), la PK debe incluir otra columna: en el TP del instituto la PK de inscripciones es (legajo, id_materia, ciclo_lectivo).</div>
<div class="warn">Errores que más descuentan: no indicar explícitamente qué columna es FK y a qué tabla apunta; poner la FK del lado 1; olvidarse de la tabla intermedia; dejar un multivalorado como columna.</div>
<div class="exam">"Una relación N:M, al ser llevada al modelo de tablas, normalmente…" → <b>se representa mediante una tabla que contiene las claves de las entidades participantes</b>.</div>
`
  },
  {
    id: 'g-bd-5',
    title: 'Caso resuelto del modelo de examen: Instituto',
    html: `
<p>Enunciado (Parte B del modelo de examen, 5 puntos): de cada PROFESOR se guarda id_profesor, nombre y especialidad; de cada CURSO id_curso, nombre y carga_horaria; de cada ESTUDIANTE legajo, nombre y email. Un profesor puede dictar varios cursos. Cada curso es dictado por un único profesor y obligatoriamente debe tener uno. Un estudiante puede inscribirse en varios cursos y en cada curso varios estudiantes. Para cada inscripción se registra fecha_inscripcion y nota_final.</p>
<h3>Consigna 1 · Entidades y atributos (1 punto)</h3>
<pre class="code plain">PROFESOR   : id_profesor (PK), nombre, especialidad
CURSO      : id_curso (PK), nombre, carga_horaria
ESTUDIANTE : legajo (PK), nombre, email
Atributos de la relación se_inscribe: fecha_inscripcion, nota_final</pre>
<div class="tip">Mencioná aparte los atributos de la relación: muestra que entendiste que no son de ninguna entidad.</div>
<h3>Consigna 2 · DER (2 puntos)</h3>
<pre class="code plain">[PROFESOR] 1 ──── &lt;dicta&gt; ════ N [CURSO]
                                   ║ N
                            &lt;se_inscribe&gt;──(fecha_inscripcion)
                                   │         (nota_final)
                                   │ M
                              [ESTUDIANTE]
════ = participación total (todo curso tiene profesor)</pre>
<p>Checklist del profe: todas las entidades, sus atributos, PK subrayadas, relaciones con nombre, cardinalidad en <b>ambos</b> lados y participación total donde el enunciado lo dice.</p>
<h3>Consigna 3 · Modelo de tablas (2 puntos)</h3>
<pre class="code plain">PROFESOR    (<u>id_profesor</u>, nombre, especialidad)
CURSO       (<u>id_curso</u>, nombre, carga_horaria, id_profesor FK→PROFESOR)   -- NOT NULL
ESTUDIANTE  (<u>legajo</u>, nombre, email)
INSCRIPCION (<u>legajo</u> FK→ESTUDIANTE, <u>id_curso</u> FK→CURSO, fecha_inscripcion, nota_final)
             PK compuesta (legajo, id_curso)</pre>
<p>Justificación corta que conviene escribir: "dicta es 1:N, la FK va en CURSO (lado N); como la participación de CURSO es total, id_profesor es NOT NULL. se_inscribe es N:M, genera la tabla INSCRIPCION con PK compuesta y los atributos de la relación."</p>
<h3>Bonus: el DDL</h3>
<pre class="code sql">CREATE TABLE profesor (
  id_profesor INTEGER PRIMARY KEY,
  nombre VARCHAR(60) NOT NULL,
  especialidad VARCHAR(60)
);
CREATE TABLE curso (
  id_curso INTEGER PRIMARY KEY,
  nombre VARCHAR(60) NOT NULL,
  carga_horaria SMALLINT CHECK (carga_horaria > 0),
  id_profesor INTEGER NOT NULL REFERENCES profesor(id_profesor)
);
CREATE TABLE estudiante (
  legajo INTEGER PRIMARY KEY,
  nombre VARCHAR(60) NOT NULL,
  email VARCHAR(120) UNIQUE
);
CREATE TABLE inscripcion (
  legajo INTEGER REFERENCES estudiante(legajo),
  id_curso INTEGER REFERENCES curso(id_curso),
  fecha_inscripcion DATE NOT NULL DEFAULT CURRENT_DATE,
  nota_final NUMERIC(4,2) CHECK (nota_final BETWEEN 0 AND 10),
  PRIMARY KEY (legajo, id_curso)
);</pre>
`
  },
  {
    id: 'g-bd-6',
    title: 'Más casos resueltos: Biblioteca, Concesionaria y Venta online',
    html: `
<h3>Biblioteca Almafuerte (débil + multivalorado + N:M)</h3>
<p>Socios (dni, nombre, apellido, mail, teléfono); libros (isbn, título, año, uno o más autores); préstamos (fecha inicio, vencimiento, devolución si ya devolvió) que incluyen varios ejemplares; cada ejemplar tiene un código interno y pertenece a un libro; no se puede llevar dos veces el mismo ejemplar en el mismo préstamo.</p>
<ul>
<li><b>Entidades</b>: SOCIO, LIBRO, EJEMPLAR (débil de LIBRO), PRESTAMO.</li>
<li><b>autores</b> es multivalorado (o una entidad AUTOR con N:M si de cada autor se guardan datos).</li>
<li>SOCIO 1:N PRESTAMO (préstamo total). LIBRO 1:N EJEMPLAR (identificadora). PRESTAMO N:M EJEMPLAR.</li>
<li>fecha_devolucion es atributo <b>nulo</b>.</li>
</ul>
<pre class="code plain">SOCIO (<u>dni</u>, nombre, apellido, mail, telefono)
LIBRO (<u>isbn</u>, titulo, anio)
LIBRO_AUTOR (<u>isbn</u> FK→LIBRO, <u>autor</u>)
EJEMPLAR (<u>isbn</u> FK→LIBRO, <u>codigo_interno</u>)
PRESTAMO (<u>id_prestamo</u>, fecha_inicio, fecha_vencimiento, fecha_devolucion NULL, dni FK→SOCIO)
PRESTAMO_EJEMPLAR (<u>id_prestamo</u> FK→PRESTAMO, <u>isbn, codigo_interno</u> FK→EJEMPLAR)</pre>
<div class="tip">La regla "no llevar dos veces el mismo ejemplar en el mismo préstamo" la garantiza la PK compuesta de PRESTAMO_EJEMPLAR. Fijate que la FK hacia EJEMPLAR es compuesta: (isbn, codigo_interno).</div>
<h3>Concesionaria del TP (1:1 con participación parcial)</h3>
<p>Cada venta es de un solo auto, un cliente y un vendedor; un auto puede no venderse y se vende como máximo una vez; clientes y vendedores pueden no tener ventas.</p>
<pre class="code plain">AUTO (<u>nro_chasis</u>, patente UNIQUE, marca, modelo, anio, color, precio_publicado &gt; 0)
CLIENTE (<u>dni</u>, nombre, apellido, telefono, email)
VENDEDOR (<u>nro_empleado</u>, nombre, apellido)
VENTA (<u>nro_operacion</u>, fecha, precio_final &gt; 0,
       nro_chasis FK→AUTO NOT NULL UNIQUE,   ← "un auto no se vende dos veces"
       dni FK→CLIENTE NOT NULL, nro_empleado FK→VENDEDOR NOT NULL)</pre>
<p>Cómo se representan los autos no vendidos: simplemente no tienen fila en VENTA. Por eso la FK va en VENTA (lado total) y no en AUTO, donde quedaría NULL.</p>
<h3>Venta online (N:M con atributos)</h3>
<pre class="code plain">CLIENTE (<u>id_cliente</u>, nombre, email, direccion)
PEDIDO (<u>nro_pedido</u>, fecha, id_cliente FK→CLIENTE)
PRODUCTO (<u>codigo</u>, nombre, precio_unitario, stock)
DETALLE_PEDIDO (<u>nro_pedido</u> FK→PEDIDO, <u>codigo</u> FK→PRODUCTO, cantidad, precio_unitario)</pre>
<div class="warn">precio_unitario aparece dos veces y está bien: en PRODUCTO es el precio vigente; en DETALLE es el precio cobrado en ese pedido.</div>
`
  },
  {
    id: 'g-bd-7',
    title: 'Modelo relacional e integridad',
    html: `
<h3>Vocabulario</h3>
<table><thead><tr><th>Término formal</th><th>Término común</th></tr></thead><tbody>
<tr><td>Relación</td><td>Tabla</td></tr><tr><td>Tupla</td><td>Fila / registro</td></tr><tr><td>Atributo</td><td>Columna / campo</td></tr><tr><td>Dominio</td><td>Tipo de dato + valores permitidos</td></tr><tr><td>Grado</td><td>Cantidad de columnas</td></tr><tr><td>Cardinalidad (de la tabla)</td><td>Cantidad de filas</td></tr>
</tbody></table>
<p>Propiedades: no hay filas repetidas, el orden de filas y columnas no importa, cada celda tiene un valor <b>atómico</b> (uno solo).</p>
<h3>Tipos de integridad</h3>
<ul>
<li><b>De dominio</b>: cada valor respeta su tipo y sus reglas (CHECK precio &gt; 0, estado IN (...), NOT NULL).</li>
<li><b>De entidad</b>: la PK es única y nunca NULL.</li>
<li><b>Referencial</b>: toda FK apunta a una fila que existe (o es NULL si se permite). No se puede insertar una inscripción de un legajo inexistente ni borrar un alumno con inscripciones, salvo que se defina CASCADE.</li>
</ul>
<h3>Qué pasa al borrar o modificar el "padre"</h3>
<table><thead><tr><th>Opción</th><th>Efecto al borrar la fila referenciada</th></tr></thead><tbody>
<tr><td><code>ON DELETE RESTRICT</code> / <code>NO ACTION</code> (por defecto)</td><td>Da error si hay hijos</td></tr>
<tr><td><code>ON DELETE CASCADE</code></td><td>Borra también los hijos</td></tr>
<tr><td><code>ON DELETE SET NULL</code></td><td>Pone la FK de los hijos en NULL</td></tr>
<tr><td><code>ON DELETE SET DEFAULT</code></td><td>Pone el valor por defecto</td></tr>
</tbody></table>
<div class="exam">TP DDL: "Si se borra el alumno, se borran sus inscripciones" → <code>ON DELETE CASCADE</code> en la FK legajo. "No se puede borrar una materia con inscriptos" → <code>ON DELETE RESTRICT</code>.</div>
`
  },
  {
    id: 'g-bd-8',
    title: 'SQL DDL en PostgreSQL',
    html: `
<h3>Tipos de datos usados en el TP</h3>
<table><thead><tr><th>Tipo</th><th>Uso</th></tr></thead><tbody>
<tr><td><code>INTEGER</code></td><td>Enteros (legajo)</td></tr>
<tr><td><code>SMALLINT</code></td><td>Enteros chicos, hasta 32.767 (año, duración)</td></tr>
<tr><td><code>VARCHAR(n)</code></td><td>Texto de hasta n caracteres</td></tr>
<tr><td><code>NUMERIC(p,s)</code></td><td>Decimal exacto: p dígitos, s decimales. NUMERIC(4,2) admite 10.00. Para dinero usar NUMERIC, no REAL</td></tr>
<tr><td><code>DATE</code></td><td>Fecha 'AAAA-MM-DD'</td></tr>
<tr><td><code>INTEGER GENERATED ALWAYS AS IDENTITY</code></td><td>Autonumérico (reemplaza a SERIAL)</td></tr>
</tbody></table>
<div class="tip">¿Por qué DNI como VARCHAR(8) y no INTEGER? Porque no se hacen cuentas con él, puede tener ceros a la izquierda y es un identificador, no una cantidad.</div>
<h3>Las 6 restricciones</h3>
<pre class="code sql">CREATE TABLE alumnos (
  legajo      INTEGER,
  dni         VARCHAR(8)   NOT NULL,
  apellido    VARCHAR(60)  NOT NULL,
  nombre      VARCHAR(60)  NOT NULL,
  email       VARCHAR(120),
  fecha_nac   DATE,
  fecha_alta  DATE NOT NULL DEFAULT CURRENT_DATE,
  id_carrera  INTEGER NOT NULL,
  CONSTRAINT pk_alumnos PRIMARY KEY (legajo),
  CONSTRAINT ck_alumnos_legajo CHECK (legajo &gt; 0),
  CONSTRAINT uq_alumnos_dni UNIQUE (dni),
  CONSTRAINT uq_alumnos_email UNIQUE (email),
  CONSTRAINT fk_alumnos_carrera FOREIGN KEY (id_carrera) REFERENCES carreras (id_carrera)
);</pre>
<p>Convención del TP: <code>pk_</code>, <code>fk_</code>, <code>uq_</code>, <code>ck_</code> + tabla + columna. Nombrarlas sirve para leer los errores ("violates check constraint ck_alumnos_legajo") y para poder borrarlas con ALTER TABLE.</p>
<div class="warn">UNIQUE admite varios NULL (NULL no es igual a NULL). Si además debe ser obligatorio, agregá NOT NULL.</div>
<h3>Tabla intermedia con PK compuesta</h3>
<pre class="code sql">CREATE TABLE inscripciones (
  legajo        INTEGER,
  id_materia    INTEGER,
  ciclo_lectivo SMALLINT,
  nota          NUMERIC(4,2),
  estado        VARCHAR(12) NOT NULL DEFAULT 'CURSANDO',
  CONSTRAINT pk_inscripciones PRIMARY KEY (legajo, id_materia, ciclo_lectivo),
  CONSTRAINT fk_insc_alumno  FOREIGN KEY (legajo) REFERENCES alumnos (legajo) ON DELETE CASCADE,
  CONSTRAINT fk_insc_materia FOREIGN KEY (id_materia) REFERENCES materias (id_materia) ON DELETE RESTRICT,
  CONSTRAINT ck_insc_nota    CHECK (nota BETWEEN 0 AND 10),
  CONSTRAINT ck_insc_estado  CHECK (estado IN ('CURSANDO','REGULAR','LIBRE','APROBADO'))
);</pre>
<h3>Orden de creación</h3>
<p>Una FK solo puede apuntar a una tabla que <b>ya existe</b>. Creás primero las tablas "padre" (carreras), después las que las referencian (alumnos, materias) y al final las intermedias (inscripciones). Para borrar, al revés.</p>
<h3>ALTER TABLE</h3>
<pre class="code sql">ALTER TABLE alumnos ADD COLUMN telefono VARCHAR(20);
ALTER TABLE alumnos DROP COLUMN telefono;
ALTER TABLE alumnos RENAME COLUMN email TO correo;
ALTER TABLE alumnos ALTER COLUMN correo TYPE VARCHAR(150);
ALTER TABLE alumnos ALTER COLUMN fecha_nac SET NOT NULL;
ALTER TABLE materias ADD CONSTRAINT ck_materias_anio CHECK (anio BETWEEN 1 AND 6);
ALTER TABLE alumnos DROP CONSTRAINT uq_alumnos_email;
ALTER TABLE alumnos RENAME TO estudiantes;</pre>
<h3>DROP</h3>
<pre class="code sql">DROP TABLE inscripciones;              -- primero la hija
DROP TABLE alumnos RESTRICT;            -- falla si alguien la referencia (por defecto)
DROP TABLE carreras CASCADE;            -- borra también las FK que la referencian (¡no las tablas hijas!)
DROP TABLE IF EXISTS materias;           -- no da error si no existe
DROP DATABASE IF EXISTS instituto;</pre>
<div class="warn"><code>DROP TABLE ... CASCADE</code> elimina las <b>restricciones</b> FK de las otras tablas, no borra esas tablas ni sus datos.</div>
`
  },
  {
    id: 'g-bd-9',
    title: 'DML: insertar, modificar, borrar y por qué falla un INSERT',
    html: `
<pre class="code sql">INSERT INTO carreras (nombre, duracion_anios) VALUES ('Tec. Univ. en Programación', 2);
INSERT INTO alumnos (legajo, dni, apellido, nombre, id_carrera)
  VALUES (1001, '40111222', 'Pérez', 'Ana', 1);
UPDATE alumnos SET email = 'ana@mail.com' WHERE legajo = 1001;
DELETE FROM alumnos WHERE legajo = 1001;</pre>
<div class="warn">UPDATE o DELETE <b>sin WHERE</b> afecta a todas las filas.</div>
<h3>Leer el error</h3>
<table><thead><tr><th>INSERT</th><th>Resultado</th></tr></thead><tbody>
<tr><td>legajo repetido</td><td>Falla: <code>duplicate key value violates unique constraint "pk_alumnos"</code></td></tr>
<tr><td>dni NULL</td><td>Falla: <code>null value in column "dni" violates not-null constraint</code></td></tr>
<tr><td>dni ya usado por otro</td><td>Falla por UNIQUE uq_alumnos_dni</td></tr>
<tr><td>legajo -5</td><td>Falla por CHECK ck_alumnos_legajo</td></tr>
<tr><td>id_carrera 99 inexistente</td><td>Falla: <code>violates foreign key constraint</code></td></tr>
<tr><td>sin fecha_alta</td><td><b>Funciona</b>: toma DEFAULT CURRENT_DATE</td></tr>
<tr><td>email NULL dos veces</td><td><b>Funciona</b>: UNIQUE admite varios NULL</td></tr>
<tr><td>dar valor a una columna GENERATED ALWAYS AS IDENTITY</td><td>Falla (salvo OVERRIDING SYSTEM VALUE)</td></tr>
</tbody></table>
<div class="tip">El TP te pide sentencias que <i>deben fallar</i>: si se ejecutan sin error, a tu tabla le falta una restricción.</div>
`
  },
  {
    id: 'g-bd-10',
    title: 'Álgebra relacional y operaciones de conjuntos',
    html: `
<p>Es el lenguaje formal detrás de SQL: cada operación recibe tablas y devuelve una tabla.</p>
<table><thead><tr><th>Operación</th><th>Símbolo</th><th>Qué hace</th><th>SQL</th></tr></thead><tbody>
<tr><td>Selección</td><td>σ<sub>cond</sub>(R)</td><td>Filtra <b>filas</b></td><td>WHERE</td></tr>
<tr><td>Proyección</td><td>π<sub>cols</sub>(R)</td><td>Elige <b>columnas</b> (sin duplicados)</td><td>SELECT DISTINCT cols</td></tr>
<tr><td>Producto cartesiano</td><td>R × S</td><td>Todas las combinaciones</td><td>FROM R, S</td></tr>
<tr><td>Join natural / theta</td><td>R ⋈ S</td><td>Producto + condición de igualdad</td><td>JOIN … ON</td></tr>
<tr><td>Unión</td><td>R ∪ S</td><td>Filas de una u otra</td><td>UNION</td></tr>
<tr><td>Intersección</td><td>R ∩ S</td><td>Filas en ambas</td><td>INTERSECT</td></tr>
<tr><td>Diferencia</td><td>R − S</td><td>En R y no en S</td><td>EXCEPT</td></tr>
<tr><td>Renombrar</td><td>ρ</td><td>Cambia nombres</td><td>AS</td></tr>
</tbody></table>
${UTN.viz.venn({ a: 'R', b: 'S', shade: 'a-b', caption: 'R − S: lo que está en R y no en S' })}
<h3>Compatibilidad de unión</h3>
<p>Para ∪, ∩ y − las dos tablas deben tener el <b>mismo número de columnas</b> y dominios compatibles en el mismo orden. No se puede unir (legajo, nombre) con (id_materia).</p>
<h3>Ejemplo</h3>
<pre class="code plain">CURSAN_PROG(legajo) = {1001, 1002, 1003}      CURSAN_BD(legajo) = {1002, 1003, 1004}
∪  → {1001, 1002, 1003, 1004}   alumnos que cursan alguna
∩  → {1002, 1003}               cursan las dos
−  → {1001}                     cursan Prog y no BD</pre>
<pre class="code plain">Nombres de alumnos de la carrera 1 con nota ≥ 7:
π nombre ( σ id_carrera = 1 ∧ nota ≥ 7 ( ALUMNOS ⋈ INSCRIPCIONES ) )</pre>
<div class="tip">Recordá: σ achica <b>filas</b> (horizontal), π achica <b>columnas</b> (vertical).</div>
`
  },
  {
    id: 'g-bd-11',
    title: 'Consultas SQL',
    html: `
<pre class="code sql">SELECT columnas            -- 5. qué mostrar
FROM tabla                   -- 1. de dónde
JOIN otra ON condición       -- 1. combinando
WHERE condición              -- 2. filtra filas
GROUP BY columnas            -- 3. agrupa
HAVING condición_de_grupo    -- 4. filtra grupos
ORDER BY columna [DESC];     -- 6. ordena</pre>
<h3>Filtros</h3>
<pre class="code sql">SELECT apellido, nombre FROM alumnos WHERE id_carrera = 1 AND email IS NOT NULL;
SELECT * FROM alumnos WHERE apellido LIKE 'P%';           -- empieza con P
SELECT * FROM inscripciones WHERE nota BETWEEN 4 AND 6;
SELECT * FROM inscripciones WHERE estado IN ('REGULAR','APROBADO');</pre>
<div class="warn">Para NULL se usa <code>IS NULL</code>, nunca <code>= NULL</code>.</div>
<h3>JOIN</h3>
<pre class="code sql">SELECT a.apellido, m.nombre AS materia, i.nota
FROM inscripciones i
JOIN alumnos a  ON a.legajo = i.legajo
JOIN materias m ON m.id_materia = i.id_materia;

-- LEFT JOIN: incluye alumnos sin inscripciones (con NULL)
SELECT a.apellido, i.id_materia
FROM alumnos a LEFT JOIN inscripciones i ON i.legajo = a.legajo;</pre>
<h3>Agregación</h3>
<pre class="code sql">SELECT id_carrera, COUNT(*) AS cantidad
FROM alumnos
GROUP BY id_carrera
HAVING COUNT(*) &gt;= 2
ORDER BY cantidad DESC;

SELECT AVG(nota), MAX(nota), MIN(nota), SUM(nota) FROM inscripciones;</pre>
<div class="warn">En un SELECT con GROUP BY, toda columna que no esté dentro de una función de agregación tiene que estar en el GROUP BY. WHERE filtra filas antes de agrupar; HAVING filtra grupos después.</div>
<h3>Operaciones de conjuntos</h3>
<pre class="code sql">SELECT legajo FROM inscripciones WHERE id_materia = 1
INTERSECT
SELECT legajo FROM inscripciones WHERE id_materia = 2;   -- cursan ambas

SELECT legajo FROM alumnos
EXCEPT
SELECT legajo FROM inscripciones;                          -- nunca se inscribieron</pre>
<p><code>UNION</code> elimina duplicados; <code>UNION ALL</code> los deja.</p>
`
  },
  {
    id: 'g-bd-12',
    title: 'Normalización: 1FN, 2FN y 3FN',
    html: `
<p>Normalizar es reorganizar tablas para eliminar redundancia y anomalías (de inserción, modificación y borrado). Se basa en las <b>dependencias funcionales</b>: A → B significa "conociendo A, B queda determinado" (legajo → nombre).</p>
<h3>Tabla de partida (mal diseñada)</h3>
<pre class="code plain">INSCRIPCION_PLANA (legajo, nombre_alumno, telefonos, id_materia, nombre_materia, id_carrera, nombre_carrera, nota)
1001 | Ana | 2964-111, 2964-222 | 1 | BD I | 1 | TUP | 8</pre>
<h3>1FN: valores atómicos</h3>
<p>Ninguna celda con listas ni grupos repetidos. <code>telefonos</code> viola 1FN → tabla aparte TELEFONO(legajo, telefono).</p>
<h3>2FN: sin dependencias parciales</h3>
<p>Está en 1FN y todo atributo no clave depende de la <b>PK completa</b>, no de una parte. Con PK (legajo, id_materia): nombre_alumno depende solo de legajo, nombre_materia solo de id_materia → violan 2FN.</p>
<pre class="code plain">ALUMNO (legajo, nombre_alumno, id_carrera, nombre_carrera)
MATERIA (id_materia, nombre_materia)
INSCRIPCION (legajo, id_materia, nota)</pre>
<h3>3FN: sin dependencias transitivas</h3>
<p>Está en 2FN y ningún atributo no clave depende de otro no clave. En ALUMNO: legajo → id_carrera → nombre_carrera (transitiva). Se separa:</p>
<pre class="code plain">CARRERA (id_carrera, nombre_carrera)
ALUMNO (legajo, nombre_alumno, id_carrera FK)</pre>
<div class="tip">Resumen para memorizar: "la clave (1FN), toda la clave (2FN) y nada más que la clave (3FN)".</div>
<div class="tip">Si el DER se pasó bien a tablas con las reglas, normalmente ya queda en 3FN.</div>
`
  },
  {
    id: 'g-bd-13',
    title: 'Transacciones, concurrencia y seguridad',
    html: `
<p>Una <b>transacción</b> es un grupo de operaciones que se ejecuta como una unidad: todas o ninguna. Ejemplo: registrar una venta y descontar el stock.</p>
<pre class="code sql">BEGIN;
INSERT INTO venta (...) VALUES (...);
UPDATE producto SET stock = stock - 2 WHERE codigo = 15;
COMMIT;       -- confirma
-- o ROLLBACK; para deshacer todo</pre>
<h3>Propiedades ACID</h3>
<ul><li><b>Atomicidad</b>: todo o nada.</li><li><b>Consistencia</b>: se pasa de un estado válido a otro válido (se respetan las restricciones).</li><li><b>Aislamiento</b>: transacciones simultáneas no se ven a medias.</li><li><b>Durabilidad</b>: lo confirmado sobrevive a una caída.</li></ul>
<h3>Problemas de concurrencia</h3>
<p>Actualización perdida (dos usuarios restan stock y uno pisa al otro), lectura sucia (leer algo no confirmado), lectura no repetible. El SGBD los evita con bloqueos y niveles de aislamiento.</p>
<h3>Seguridad y privacidad</h3>
<ul><li>Usuarios y roles con permisos mínimos: <code>GRANT SELECT ON alumnos TO consulta;</code> / <code>REVOKE</code>.</li><li>Amenazas: inyección SQL, accesos no autorizados, robo de backups, errores humanos.</li><li>Controles: consultas parametrizadas, contraseñas fuertes, backups, cifrado, auditoría, ley 25.326 de protección de datos personales.</li></ul>
`
  },
  {
    id: 'g-bd-14',
    title: 'Herramientas: ERDplus, pgAdmin y psql en la práctica',
    html: `
<h3>ERDplus (DER)</h3>
<ol><li>Nuevo diagrama ER.</li><li>Herramienta Entity → rectángulo; Attribute → elipse unida a la entidad; marcá <b>Primary Key</b>, Multivalued, Derived, Composite u Optional en el panel de propiedades.</li><li>Relationship → rombo; conectalo a las dos entidades y en cada lado elegí <b>Max</b> One/Many y <b>Min</b> Optional/Mandatory.</li><li>Entidad débil: tipo Weak + relación Identifying.</li><li>Convert to Relational Schema para ver las tablas; Export Image para entregar el PNG.</li></ol>
<p class="note">Los nombres de botones pueden variar un poco según la versión.</p>
<h3>pgAdmin</h3>
<ol><li>Object Explorer → Servers → PostgreSQL (pide la contraseña de postgres, puerto 5432).</li><li>Databases → clic derecho → Create → Database.</li><li>Seleccionás la base → Query Tool. Escribís el script y <kbd>F5</kbd> ejecuta todo (o solo lo seleccionado).</li><li>Data Output muestra resultados; Messages muestra errores y "Query returned successfully".</li><li>Las tablas nuevas no aparecen en el árbol hasta que hacés <b>Refresh</b> sobre Tables.</li></ol>
<h3>psql</h3>
<pre class="code plain">psql -U postgres                 entrar
\\l                               listar bases
\\c instituto                     conectarse a una base
\\dt                              listar tablas
\\d alumnos                       ver estructura y restricciones
\\i tp_ddl.sql                    ejecutar un archivo
\\q                               salir
psql -U postgres -f tp_ddl.sql   ejecutar el archivo desde la terminal</pre>
<div class="warn">Errores frecuentes: <code>relation "x" already exists</code> (usá DROP ... IF EXISTS al principio), <code>database "x" does not exist</code>, no poder hacer DROP DATABASE estando conectado a ella (conectate a <code>postgres</code>), olvidar el <code>;</code>, y nombres con mayúsculas entre comillas dobles ("Alumnos" ≠ alumnos).</div>
`
  }
]);
