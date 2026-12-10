/* Base de Datos — contenido (ver FORMATO.md) */

// Esquema "instituto" del TP DDL, adaptado a SQLite para las consultas
const BD_INSTITUTO = `
CREATE TABLE carreras (id_carrera INTEGER PRIMARY KEY, nombre TEXT NOT NULL, duracion_anios INTEGER NOT NULL);
CREATE TABLE alumnos (legajo INTEGER PRIMARY KEY, dni TEXT NOT NULL UNIQUE, apellido TEXT NOT NULL, nombre TEXT NOT NULL, email TEXT, fecha_nac TEXT, id_carrera INTEGER NOT NULL REFERENCES carreras(id_carrera));
CREATE TABLE materias (id_materia INTEGER PRIMARY KEY, codigo TEXT NOT NULL UNIQUE, nombre TEXT NOT NULL, anio INTEGER NOT NULL, id_carrera INTEGER NOT NULL REFERENCES carreras(id_carrera));
CREATE TABLE inscripciones (legajo INTEGER REFERENCES alumnos(legajo), id_materia INTEGER REFERENCES materias(id_materia), ciclo_lectivo INTEGER, nota REAL, estado TEXT NOT NULL DEFAULT 'CURSANDO', PRIMARY KEY (legajo, id_materia, ciclo_lectivo));
INSERT INTO carreras VALUES (1,'Tecnicatura en Programación',2),(2,'Ingeniería en Sistemas',5),(3,'Ingeniería Industrial',5);
INSERT INTO alumnos VALUES
 (1001,'40111222','Gómez','Lucía','lgomez@mail.com','2003-05-10',1),
 (1002,'41222333','Pérez','Martín','mperez@mail.com','2002-11-23',2),
 (1003,'42333444','Sosa','Ana',NULL,'2004-02-14',1),
 (1004,'39444555','Ruiz','Tomás','truiz@mail.com','2001-07-30',2),
 (1005,'43555666','Díaz','Carla','cdiaz@mail.com','2005-09-01',1),
 (1006,'40666777','López','Bruno',NULL,'2003-12-12',3);
INSERT INTO materias VALUES
 (1,'PRG1','Programación 1',1,1),(2,'PRG2','Programación 2',1,1),(3,'BD1','Base de Datos 1',2,1),
 (4,'PYE','Probabilidad y Estadística',1,1),(5,'AM1','Análisis Matemático 1',1,2),(6,'SO','Sistemas Operativos',2,2),
 (7,'QUI','Química General',1,3);
INSERT INTO inscripciones VALUES
 (1001,1,2025,8,'APROBADO'),(1001,2,2026,NULL,'CURSANDO'),(1001,3,2026,NULL,'CURSANDO'),(1001,4,2026,7,'REGULAR'),
 (1002,5,2025,9,'APROBADO'),(1002,6,2026,NULL,'CURSANDO'),
 (1003,1,2025,4,'LIBRE'),(1003,1,2026,6,'APROBADO'),(1003,4,2026,NULL,'CURSANDO'),
 (1004,5,2025,5,'REGULAR'),(1004,6,2025,10,'APROBADO'),
 (1005,1,2026,NULL,'CURSANDO'),(1005,2,2026,NULL,'CURSANDO');
`;

const BD_ESQUEMA_HTML = `<p class="small">Esquema (el del TP DDL):<br>
<code>carreras(<u>id_carrera</u>, nombre, duracion_anios)</code><br>
<code>alumnos(<u>legajo</u>, dni, apellido, nombre, email, fecha_nac, id_carrera→carreras)</code><br>
<code>materias(<u>id_materia</u>, codigo, nombre, anio, id_carrera→carreras)</code><br>
<code>inscripciones(<u>legajo→alumnos, id_materia→materias, ciclo_lectivo</u>, nota, estado)</code></p>`;

UTN.addSubject({
  id: 'bd',
  name: 'Base de Datos',
  short: 'Base de Datos',
  color: 'bd',
  blurb: 'Del enunciado al DER, del DER a las tablas, y de las tablas a PostgreSQL y SQL.',
  stages: [

  /* ───────────────────────── ETAPA 1 ───────────────────────── */
  {
    id: 'bd-1', title: 'Conceptos del modelo E-R', level: 1,
    lesson: `
<p>El modelo <b>Entidad–Relación</b> (Silberschatz, cap. 2) describe los datos con tres piezas:</p>
<table>
<tr><th>Concepto</th><th>Definición de examen</th><th>Ejemplo</th></tr>
<tr><td><b>Entidad</b></td><td>Objeto o cosa del mundo real que se distingue de los demás objetos.</td><td>El profesor Pérez</td></tr>
<tr><td><b>Conjunto de entidades</b></td><td>Conjunto de entidades del <i>mismo tipo</i> que comparten propiedades.</td><td>PROFESOR (todos los profesores)</td></tr>
<tr><td><b>Atributo</b></td><td>Propiedad descriptiva de cada entidad del conjunto.</td><td>nombre, especialidad</td></tr>
<tr><td><b>Relación</b></td><td>Asociación entre varias entidades.</td><td>Pérez <i>dicta</i> Base de Datos</td></tr>
<tr><td><b>Conjunto de relaciones</b></td><td>Conjunto de relaciones del mismo tipo.</td><td>DICTA</td></tr>
</table>
<p><b>Truco para leer el enunciado:</b> los <b>sustantivos</b> con datos propios son entidades; los <b>datos</b> son atributos; los <b>verbos</b> que unen sustantivos son relaciones.</p>
<p>En el DER (notación de Chen, la de ERDplus): entidad = rectángulo, atributo = elipse, relación = rombo, PK = subrayada.</p>`,
    exercises: [
      { id:'bd-1-01', type:'mc', q:'En el modelo Entidad–Relación, una <b>entidad</b> es:',
        options:[
          {t:'Una columna de una tabla.', ok:false, why:'Una columna corresponde a un <i>atributo</i> ya llevado al modelo de tablas.'},
          {t:'Un objeto o cosa del mundo real que puede distinguirse de otros objetos.', ok:true, why:'Es la definición textual de Silberschatz.'},
          {t:'Una relación entre dos atributos.', ok:false, why:'Las relaciones asocian <i>entidades</i>, no atributos.'},
          {t:'Una clave utilizada para conectar tablas.', ok:false, why:'Eso describe a una clave foránea (FK).'}],
        explain:'Entidad = cosa del mundo real distinguible. En el examen suele ser la pregunta 1.' },
      { id:'bd-1-02', type:'mc', q:'¿Qué es un <b>conjunto de entidades</b>?',
        options:[
          {t:'Un conjunto de atributos pertenecientes a una entidad.', ok:false, why:'Eso son los atributos de la entidad, no un conjunto de entidades.'},
          {t:'Un conjunto de relaciones con la misma cardinalidad.', ok:false, why:'Mezcla conceptos: las relaciones forman <i>conjuntos de relaciones</i>.'},
          {t:'Un conjunto de entidades del mismo tipo que comparten propiedades.', ok:true, why:'Ej.: PROFESOR agrupa a todos los profesores, que tienen los mismos atributos.'},
          {t:'Un conjunto de claves primarias.', ok:false, why:'Las claves identifican entidades, no las agrupan.'}] },
      { id:'bd-1-03', type:'mc', q:'Una <b>relación</b> en un modelo E-R representa:',
        options:[
          {t:'Una asociación entre entidades.', ok:true, why:'Correcto: "Pérez <i>dicta</i> BD" asocia un profesor con un curso.'},
          {t:'Una propiedad de una entidad.', ok:false, why:'Eso es un atributo.'},
          {t:'Una clave primaria compuesta.', ok:false, why:'Una PK compuesta puede aparecer al pasar una N:M a tablas, pero no es lo que define a una relación.'},
          {t:'Una tabla que no posee atributos.', ok:false, why:'Las relaciones pueden tener atributos (ej. nota_final en "se inscribe").'}] },
      { id:'bd-1-04', type:'mc', q:'Si existe una relación <b>1:N</b> entre DEPARTAMENTO y EMPLEADO, donde un departamento puede tener muchos empleados, significa que:',
        options:[
          {t:'Cada empleado puede pertenecer simultáneamente a muchos departamentos.', ok:false, why:'Eso sería N:M. En 1:N cada empleado tiene <b>un solo</b> departamento.'},
          {t:'Cada departamento sólo puede tener un empleado.', ok:false, why:'Eso sería 1:1.'},
          {t:'Un departamento puede relacionarse con varios empleados.', ok:true, why:'El lado "1" (departamento) se asocia con muchos del lado "N" (empleado).'},
          {t:'No existe relación entre ambas entidades.', ok:false, why:'La cardinalidad describe justamente una relación existente.'}] },
      { id:'bd-1-05', type:'mc', q:'La <b>participación total</b> de una entidad en una relación significa que:',
        options:[
          {t:'Todas las entidades deben participar al menos una vez en esa relación.', ok:true, why:'Ej.: todo CURSO debe tener un profesor. Se dibuja con línea doble.'},
          {t:'Cada entidad debe participar exactamente dos veces.', ok:false, why:'Participación no fija un número exacto; eso lo indicaría una cardinalidad específica.'},
          {t:'La relación debe ser N:M.', ok:false, why:'La participación es independiente de la cardinalidad: hay 1:N con participación total.'},
          {t:'Todas las entidades deben tener la misma clave.', ok:false, why:'No tiene que ver con claves.'}] },
      { id:'bd-1-06', type:'mc', q:'Una <b>superclave</b> es:',
        options:[
          {t:'Cualquier atributo numérico de una entidad.', ok:false, why:'Un atributo numérico (ej. precio) puede repetirse: no identifica.'},
          {t:'Un conjunto de uno o más atributos que permite identificar unívocamente una entidad.', ok:true, why:'Puede tener atributos de más, como {id_profesor, nombre}.'},
          {t:'Una clave que necesariamente está formada por dos atributos.', ok:false, why:'Puede tener uno o más atributos.'},
          {t:'Una clave que identifica varias entidades simultáneamente.', ok:false, why:'Identifica a <i>una</i> entidad de forma única.'}] },
      { id:'bd-1-07', type:'mc', q:'La <b>clave primaria</b> de una entidad debe permitir:',
        options:[
          {t:'Identificar de manera unívoca cada entidad.', ok:true, why:'No se repite y no es nula.'},
          {t:'Relacionar necesariamente tres entidades.', ok:false, why:'La PK no relaciona entidades; eso lo hacen las relaciones (y luego las FK).'},
          {t:'Almacenar varios valores simultáneamente.', ok:false, why:'Eso describe un atributo multivalorado.'},
          {t:'Calcular los atributos derivados.', ok:false, why:'Los derivados se calculan desde otros atributos (edad desde fecha_nac).'}] },
      { id:'bd-1-08', type:'mc', q:'¿Qué característica tiene un atributo <b>multivalorado</b>?',
        options:[
          {t:'Siempre forma parte de la clave primaria.', ok:false, why:'No tiene relación con la PK.'},
          {t:'Puede contener más de un valor para una misma entidad.', ok:true, why:'Ej.: los teléfonos de una persona. Doble elipse en el DER.'},
          {t:'Sólo puede contener números.', ok:false, why:'Puede ser texto (emails, autores).'},
          {t:'Debe pertenecer obligatoriamente a una relación.', ok:false, why:'Pertenece a una entidad.'}] },
      { id:'bd-1-09', type:'mc', q:'Al transformar una <b>entidad fuerte</b> del modelo E-R al modelo de tablas:',
        options:[
          {t:'La entidad normalmente se convierte en una tabla y sus atributos en columnas.', ok:true, why:'Regla 1 de la transformación. La PK sigue siendo PK.'},
          {t:'Cada atributo genera una tabla diferente.', ok:false, why:'Sólo los multivalorados generan tabla aparte.'},
          {t:'La entidad desaparece y sólo permanece su clave.', ok:false, why:'Se conservan todos sus atributos.'},
          {t:'Sólo las entidades relacionadas se convierten en tablas.', ok:false, why:'Toda entidad fuerte se vuelve tabla, tenga relaciones o no.'}] },
      { id:'bd-1-10', type:'mc', q:'Una relación <b>N:M</b> entre dos entidades, al ser llevada al modelo de tablas, normalmente:',
        options:[
          {t:'Se elimina porque no puede representarse.', ok:false, why:'Sí se representa, con una tabla intermedia.'},
          {t:'Se representa mediante una tabla que contiene las claves de las entidades participantes.', ok:true, why:'Tabla intermedia con ambas PK como FK y PK compuesta.'},
          {t:'Se reemplaza por un único atributo.', ok:false, why:'Un único atributo no puede guardar "muchos con muchos".'},
          {t:'Obliga a unir ambas entidades en una sola tabla.', ok:false, why:'Generaría repetición de datos.'}] },
      { id:'bd-1-11', type:'classify', q:'Del enunciado del Instituto, clasificá cada palabra según lo que es en el modelo E-R.',
        cats:['Conjunto de entidades','Atributo','Relación'],
        items:[
          {t:'PROFESOR', c:0, why:'Sustantivo con datos propios.'},
          {t:'especialidad', c:1, why:'Dato que describe al profesor.'},
          {t:'dictar', c:2, why:'Verbo que une PROFESOR y CURSO.'},
          {t:'CURSO', c:0, why:'Tiene id_curso, nombre, carga_horaria.'},
          {t:'carga_horaria', c:1, why:'Propiedad del curso.'},
          {t:'inscribirse', c:2, why:'Une ESTUDIANTE y CURSO.'},
          {t:'nota_final', c:1, why:'Es atributo (de la relación "se inscribe", no de una entidad).'},
          {t:'ESTUDIANTE', c:0, why:'Tiene legajo, nombre, email.'}] },
      { id:'bd-1-12', type:'match', q:'Uní cada símbolo de la notación de Chen con su significado.',
        pairs:[
          {l:'Rectángulo', r:'Conjunto de entidades'},
          {l:'Rombo', r:'Conjunto de relaciones'},
          {l:'Elipse', r:'Atributo'},
          {l:'Elipse doble', r:'Atributo multivalorado'},
          {l:'Elipse punteada', r:'Atributo derivado'},
          {l:'Atributo subrayado', r:'Clave primaria'},
          {l:'Línea doble', r:'Participación total'}] }
    ]
  },

  /* ───────────────────────── ETAPA 2 ───────────────────────── */
  {
    id: 'bd-2', title: 'Atributos y claves', level: 1,
    lesson: `
<table>
<tr><th>Tipo de atributo</th><th>Idea</th><th>Ejemplo</th><th>En el DER</th></tr>
<tr><td>Simple</td><td>No se divide</td><td>legajo, precio</td><td>elipse</td></tr>
<tr><td>Compuesto</td><td>Se divide en partes</td><td>nombre_completo = nombre + apellido; dirección = calle + número + ciudad</td><td>elipse con elipses hijas</td></tr>
<tr><td>Multivalorado</td><td>Varios valores para la misma entidad</td><td>teléfonos, autores de un libro</td><td>elipse doble</td></tr>
<tr><td>Derivado</td><td>Se calcula de otro</td><td>edad (de fecha_nac), importe_total</td><td>elipse punteada</td></tr>
<tr><td>Nulo</td><td>Puede no tener valor</td><td>fecha_devolucion de un préstamo sin devolver</td><td>—</td></tr>
</table>
<p><b>Jerarquía de claves:</b> superclave ⊇ clave candidata ⊇ clave primaria.</p>
<ul>
<li><b>Superclave</b>: cualquier conjunto que identifica (puede sobrar algo): {dni, nombre}.</li>
<li><b>Clave candidata</b>: superclave <i>mínima</i> (si sacás un atributo deja de identificar): {dni}, {legajo}.</li>
<li><b>Clave primaria</b>: la candidata que elige el diseñador.</li>
</ul>
<p><b>Entidad débil</b>: no se identifica sola. Tiene una <b>clave parcial</b> (discriminante, subrayado punteado) y se identifica con la PK de su entidad <b>propietaria</b>. Doble rectángulo; su relación identificadora es un doble rombo. Ej.: EJEMPLAR (codigo_interno) de un LIBRO (ISBN).</p>`,
    exercises: [
      { id:'bd-2-01', type:'classify', q:'Clasificá cada atributo según su tipo.',
        cats:['Simple','Compuesto','Multivalorado','Derivado'],
        items:[
          {t:'telefonos de un socio (celular, fijo...)', c:2, why:'Una persona puede tener varios.'},
          {t:'edad (teniendo fecha_nac)', c:3, why:'Se calcula a partir de fecha_nac.'},
          {t:'direccion (calle, número, ciudad)', c:1, why:'Se divide en partes con significado.'},
          {t:'carga_horaria de un curso', c:0, why:'Un único valor indivisible.'},
          {t:'autores de un libro', c:2, why:'"Uno o más autores" por libro.'},
          {t:'nombre_completo (nombre + apellido)', c:1, why:'Se divide en nombre y apellido.'},
          {t:'importe_total de una reserva (precio × noches)', c:3, why:'Se calcula con precio de la habitación y cantidad de noches.'},
          {t:'ISBN', c:0, why:'Valor único e indivisible.'},
          {t:'antigüedad de un empleado (teniendo fecha_ingreso)', c:3, why:'Se obtiene restando fechas.'}] },
      { id:'bd-2-02', type:'mc', q:'En la Biblioteca, un préstamo tiene <code>fecha_devolucion</code> "si ya devolvió". ¿Qué tipo de atributo es en ese sentido?',
        options:[
          {t:'Nulo (puede no tener valor)', ok:true, why:'Mientras el libro no se devolvió, queda vacío (NULL).'},
          {t:'Multivalorado', ok:false, why:'Un préstamo tiene como mucho una fecha de devolución.'},
          {t:'Derivado', ok:false, why:'No se calcula de otro dato; se registra cuando ocurre.'},
          {t:'Clave primaria', ok:false, why:'Una PK nunca puede ser nula.'}] },
      { id:'bd-2-03', type:'classify', q:'Entidad ALUMNO(legajo, dni, email, nombre, apellido). Tanto legajo como dni como email son únicos. Clasificá cada conjunto.',
        cats:['Superclave pero NO candidata','Clave candidata','No es superclave'],
        items:[
          {t:'{legajo}', c:1, why:'Identifica y es mínima.'},
          {t:'{dni}', c:1, why:'Identifica y es mínima: también podría haber sido la PK.'},
          {t:'{legajo, nombre}', c:0, why:'Identifica, pero nombre sobra: no es mínima.'},
          {t:'{nombre, apellido}', c:2, why:'Dos alumnos pueden llamarse igual.'},
          {t:'{email}', c:1, why:'Es único, por eso es candidata (si no admitiera nulos podría ser PK).'},
          {t:'{dni, email}', c:0, why:'Cualquiera de los dos solo alcanza: hay atributos de más.'},
          {t:'{apellido}', c:2, why:'Se repite entre alumnos.'}] },
      { id:'bd-2-04', type:'mc', q:'¿Cuál es la relación correcta entre los tipos de claves?',
        options:[
          {t:'Toda clave primaria es candidata y toda candidata es superclave.', ok:true, why:'PK ⊆ candidatas ⊆ superclaves.'},
          {t:'Toda superclave es clave primaria.', ok:false, why:'Una superclave puede tener atributos de más; la PK es mínima.'},
          {t:'La clave candidata puede tener atributos redundantes.', ok:false, why:'Por definición es mínima, sin redundancia.'},
          {t:'Una entidad sólo puede tener una clave candidata.', ok:false, why:'Puede tener varias (legajo y dni). Se elige una como PK.'}] },
      { id:'bd-2-05', type:'mc', q:'En la Biblioteca "cada ejemplar se identifica por un código interno y pertenece a un libro específico" (el código se repite entre libros: ejemplar 1 del libro A, ejemplar 1 del libro B). EJEMPLAR es:',
        options:[
          {t:'Una entidad débil con clave parcial codigo_interno, identificada por LIBRO.', ok:true, why:'Su identificación completa es (ISBN, codigo_interno).'},
          {t:'Una entidad fuerte con PK codigo_interno.', ok:false, why:'Si el código se repite entre libros, solo no identifica.'},
          {t:'Un atributo multivalorado de LIBRO.', ok:false, why:'El ejemplar participa en préstamos: necesita existir como entidad.'},
          {t:'Una relación entre LIBRO y PRÉSTAMO.', ok:false, why:'Es una cosa física con identidad propia, no un vínculo.'}] },
      { id:'bd-2-06', type:'tf', q:'Entidades débiles: marcá V o F.',
        statements:[
          {t:'Una entidad débil se dibuja con doble rectángulo.', ok:true, why:'Y su relación identificadora con doble rombo.'},
          {t:'Una entidad débil tiene clave primaria propia.', ok:false, why:'Tiene solo una clave parcial (discriminante).'},
          {t:'La participación de la entidad débil en su relación identificadora es total.', ok:true, why:'No puede existir un ejemplar sin libro.'},
          {t:'Al pasar a tablas, su PK es la clave parcial + la PK de la propietaria.', ok:true, why:'EJEMPLAR(<u>isbn</u>, <u>codigo_interno</u>) con isbn FK.'},
          {t:'Una entidad débil puede existir aunque se borre su entidad propietaria.', ok:false, why:'Depende de la propietaria para existir.'}] },
      { id:'bd-2-07', type:'mc', q:'Un CLIENTE puede registrar varios medios de pago (tarjeta, transferencia, efectivo) y no se guarda nada más de cada medio. ¿Cómo lo modelás?',
        options:[
          {t:'Atributo multivalorado medio_pago en CLIENTE.', ok:true, why:'Varios valores, sin datos propios de cada uno. Al pasar a tablas genera CLIENTE_MEDIO_PAGO.'},
          {t:'Atributo derivado.', ok:false, why:'No se calcula a partir de nada.'},
          {t:'Atributo simple medio_pago, separando con comas.', ok:false, why:'Viola la atomicidad (1FN) y no se puede consultar bien.'},
          {t:'Clave primaria de CLIENTE.', ok:false, why:'No identifica al cliente.'}] },
      { id:'bd-2-08', type:'mc', q:'¿Por qué en el TP el <code>dni</code> se declara <code>VARCHAR(8)</code> y no <code>INTEGER</code>?',
        options:[
          {t:'Porque es un código: no se hacen cuentas y conservar ceros a la izquierda importa.', ok:true, why:'Es la respuesta que esperaba el TP DDL.'},
          {t:'Porque INTEGER no admite valores únicos.', ok:false, why:'Cualquier tipo admite UNIQUE.'},
          {t:'Porque PostgreSQL no tiene enteros de 8 dígitos.', ok:false, why:'INTEGER llega a ~2.100 millones.'},
          {t:'Porque VARCHAR ocupa siempre menos que INTEGER.', ok:false, why:'No es el motivo.'}] }
    ]
  },

  /* ───────────────────────── ETAPA 3 ───────────────────────── */
  {
    id: 'bd-3', title: 'Cardinalidad y participación', level: 2,
    lesson: `
<p><b>Cardinalidad</b>: hacé la pregunta en los <b>dos sentidos</b>.</p>
<pre class="code">¿Cuántos CURSOS puede tener un PROFESOR?   → muchos  (lado N)
¿Cuántos PROFESORES puede tener un CURSO?  → uno     (lado 1)
                               ⇒ PROFESOR 1 : N CURSO</pre>
<ul><li><b>1:1</b> — uno con uno en ambos sentidos (persona–pasaporte; auto–venta).</li>
<li><b>1:N</b> — uno con muchos, y cada uno de los muchos con uno solo.</li>
<li><b>N:M</b> — muchos con muchos (estudiante–curso).</li></ul>
<p><b>Participación</b> (por cada lado):</p>
<ul><li>"obligatoriamente", "siempre", "debe tener", "al menos uno", "no se registra si falta" → <b>total</b> (línea doble).</li>
<li>"puede", "opcionalmente", "si corresponde", "puede no haber..." → <b>parcial</b> (línea simple).</li></ul>
<p><b>Atributos de la relación</b>: si el dato no le pertenece a ninguna entidad sola (fecha_inscripcion, nota_final, cantidad, precio_unitario del momento), va en el rombo.</p>`,
    exercises: [
      { id:'bd-3-01', type:'classify', q:'Clasificá cada par por su cardinalidad.',
        cats:['1:1','1:N','N:M'],
        items:[
          {t:'"Un cliente puede hacer muchos pedidos; cada pedido pertenece a un solo cliente"', c:1, why:'Cliente 1 — Pedido N.'},
          {t:'"Un estudiante se inscribe en varios cursos y en cada curso hay varios estudiantes"', c:2, why:'Muchos en ambos sentidos.'},
          {t:'"Cada venta corresponde a un solo auto; un auto se vende como máximo una vez"', c:0, why:'Uno en ambos sentidos (TP Concesionaria).'},
          {t:'"Un pedido incluye varios productos y un producto puede estar en varios pedidos"', c:2, why:'Venta online: N:M con cantidad y precio_unitario.'},
          {t:'"Un proyecto tiene varios informes; cada informe pertenece a un único proyecto"', c:1, why:'Proyecto 1 — Informe N.'},
          {t:'"Una persona tiene un único pasaporte y cada pasaporte es de una única persona"', c:0, why:'1:1 clásico.'},
          {t:'"Un docente participa en varios proyectos y cada proyecto tiene uno o más docentes"', c:2, why:'Muchos con muchos.'},
          {t:'"Una mesa puede tener muchos pedidos en el tiempo; un pedido de salón usa una mesa"', c:1, why:'Mesa 1 — Pedido N.'}] },
      { id:'bd-3-02', type:'classify', q:'¿La participación del lado subrayado es total o parcial?',
        cats:['Total (línea doble)','Parcial (línea simple)'],
        items:[
          {t:'<u>CURSO</u> en "dicta": "obligatoriamente debe tener un profesor asignado"', c:0, why:'"Obligatoriamente" → total.'},
          {t:'<u>PROFESOR</u> en "dicta": "un profesor puede dictar varios cursos"', c:1, why:'Puede existir un profesor sin cursos.'},
          {t:'<u>AUTO</u> en "corresponde a venta": "un auto puede estar disponible sin haberse vendido"', c:1, why:'Hay autos sin venta.'},
          {t:'<u>VENTA</u> en "corresponde a auto": "no se registra una venta si falta el auto"', c:0, why:'Toda venta tiene auto.'},
          {t:'<u>PEDIDO</u> en "tiene detalle": "un pedido tiene al menos un detalle"', c:0, why:'"Al menos uno" → total.'},
          {t:'<u>CLIENTE</u> en "compra": "un cliente puede estar registrado sin haber comprado"', c:1, why:'Puede no participar.'},
          {t:'<u>RECLAMO</u> en "sobre alquiler": "los reclamos pueden no estar vinculados a un alquiler"', c:1, why:'Puede no participar.'},
          {t:'<u>INFORME</u> en "pertenece a proyecto": "cada informe pertenece a un único proyecto"', c:0, why:'No hay informe sin proyecto.'}] },
      { id:'bd-3-03', type:'steps', q:`<p>"Un <b>profesor</b> puede dictar varios cursos. Cada <b>curso</b> es dictado por un único profesor y obligatoriamente debe tener uno asignado."</p>`,
        steps:[
          {q:'¿Cuántos cursos puede dictar un profesor?', choices:['Uno','Muchos'], a:1, explain:'"puede dictar varios" → muchos.'},
          {q:'¿Cuántos profesores tiene un curso?', choices:['Uno','Muchos'], a:0, explain:'"un único profesor".'},
          {q:'Cardinalidad PROFESOR : CURSO', choices:['1:1','1:N','N:1','N:M'], a:1, explain:'Uno (profesor) a muchos (cursos).'},
          {q:'Participación de PROFESOR', choices:['Total','Parcial'], a:1, explain:'"puede" → un profesor podría no dictar ningún curso.'},
          {q:'Participación de CURSO', choices:['Total','Parcial'], a:0, explain:'"obligatoriamente" → línea doble del lado CURSO.'}],
        explain:'Resultado: PROFESOR —1— &lt;dicta&gt; ==N== CURSO (doble del lado del curso).' },
      { id:'bd-3-04', type:'mc', q:'"Para cada inscripción se registra fecha_inscripcion y nota_final." ¿Dónde van esos atributos?',
        options:[
          {t:'En la relación "se inscribe" entre ESTUDIANTE y CURSO.', ok:true, why:'Dependen del par (estudiante, curso): un alumno tiene una nota distinta en cada curso.'},
          {t:'En ESTUDIANTE.', ok:false, why:'Un estudiante tiene muchas inscripciones con notas distintas: no entra en un solo atributo.'},
          {t:'En CURSO.', ok:false, why:'Un curso tiene muchos alumnos con distintas notas.'},
          {t:'Se descartan, el DER no admite atributos en relaciones.', ok:false, why:'Sí los admite: van en el rombo.'}] },
      { id:'bd-3-05', type:'mc', q:'Venta online: "En cada línea del pedido se guarda la cantidad pedida y el <b>precio unitario al momento del pedido</b>". ¿Por qué el precio va en la relación y no sólo en PRODUCTO?',
        options:[
          {t:'Porque el precio del producto puede cambiar y hay que conservar el que se cobró en ese pedido.', ok:true, why:'Es un dato histórico de la línea; el de PRODUCTO es el vigente.'},
          {t:'Porque PRODUCTO no puede tener atributos numéricos.', ok:false, why:'Sí puede (precio, stock).'},
          {t:'Porque así se evita la tabla intermedia.', ok:false, why:'La tabla intermedia existe igual (es N:M).'},
          {t:'Es un error: debería ir sólo en PRODUCTO.', ok:false, why:'Si cambia el precio, se perdería lo que se cobró.'}] },
      { id:'bd-3-06', type:'steps', q:`<p>Alquiler de bicicletas: "Un cliente puede tener muchos alquileres, pero no más de uno en simultáneo. Una bicicleta puede ser alquilada muchas veces."</p>`,
        steps:[
          {q:'CLIENTE : ALQUILER', choices:['1:1','1:N','N:M'], a:1, explain:'A lo largo del tiempo, muchos alquileres por cliente. "No más de uno en simultáneo" es una regla de negocio, no cambia la cardinalidad.'},
          {q:'BICICLETA : ALQUILER', choices:['1:1','1:N','N:M'], a:1, explain:'Cada alquiler es de una bicicleta; una bici, muchos alquileres.'},
          {q:'Participación de ALQUILER en ambas relaciones', choices:['Total','Parcial'], a:0, explain:'No hay alquiler sin cliente ni sin bici.'},
          {q:'¿En qué entidad va precio_hora vigente al momento del inicio?', choices:['BICICLETA','ALQUILER','CLIENTE'], a:1, explain:'Es el precio de ese alquiler, puede cambiar con el tiempo.'}] },
      { id:'bd-3-07', type:'tf', q:'Marcá V o F.',
        statements:[
          {t:'La cardinalidad y la participación son lo mismo.', ok:false, why:'Cardinalidad = cuántos como máximo; participación = si es obligatorio participar (mínimo).'},
          {t:'Una relación 1:N puede tener participación total en el lado N.', ok:true, why:'Ej.: CURSO en "dicta".'},
          {t:'"Puede" en el enunciado suele indicar participación parcial.', ok:true, why:'Indica opcionalidad.'},
          {t:'Una N:M nunca puede tener atributos propios.', ok:false, why:'Es justo donde más aparecen (nota_final, cantidad).'},
          {t:'Una relación puede vincular una entidad consigo misma (recursiva).', ok:true, why:'Ej.: EMPLEADO supervisa a EMPLEADO.'}] },
      { id:'bd-3-08', type:'mc', q:'Proyectos universitarios: "Un proyecto puede estar vinculado a varios programas de financiamiento, y un programa puede financiar varios proyectos." Se registra el <b>monto otorgado</b>. ¿Dónde va el monto?',
        options:[
          {t:'En la relación N:M "financia", porque el monto depende del par proyecto–programa.', ok:true, why:'Un programa da montos distintos a cada proyecto.'},
          {t:'En PROGRAMA.', ok:false, why:'Un programa financia varios proyectos con montos distintos.'},
          {t:'En PROYECTO.', ok:false, why:'Un proyecto recibe de varios programas.'},
          {t:'En una entidad MONTO.', ok:false, why:'Un monto no tiene identidad propia.'}] }
    ]
  },

  /* ───────────────────────── ETAPA 4 ───────────────────────── */
  {
    id: 'bd-4', title: 'Del DER a las tablas', level: 2,
    lesson: `
<table>
<tr><th>En el DER</th><th>En el modelo de tablas</th></tr>
<tr><td>Entidad fuerte</td><td>Una tabla; atributos → columnas; la PK sigue siendo PK.</td></tr>
<tr><td>Relación 1:N</td><td>La tabla del <b>lado N</b> recibe la PK del lado 1 como <b>FK</b>. Los atributos de la relación también van al lado N.</td></tr>
<tr><td>Relación N:M</td><td><b>Tabla nueva</b> con las PK de ambas (como FK) + atributos de la relación. <b>PK compuesta</b>.</td></tr>
<tr><td>Relación 1:1</td><td>FK en el lado con participación <b>total</b> (con UNIQUE).</td></tr>
<tr><td>Atributo multivalorado</td><td>Tabla nueva: FK a la entidad + el valor. PK = ambos.</td></tr>
<tr><td>Atributo compuesto</td><td>Se guardan sus partes (calle, numero, ciudad).</td></tr>
<tr><td>Entidad débil</td><td>Tabla con clave parcial + FK a la propietaria. PK compuesta.</td></tr>
</table>
<pre class="code">PROFESOR    (<u>id_profesor</u>, nombre, especialidad)
CURSO       (<u>id_curso</u>, nombre, carga_horaria, id_profesor FK→PROFESOR)
ESTUDIANTE  (<u>legajo</u>, nombre, email)
INSCRIPCION (<u>legajo</u> FK→ESTUDIANTE, <u>id_curso</u> FK→CURSO, fecha_inscripcion, nota_final)</pre>
<p><b>Error típico que descuenta puntos:</b> no marcar explícitamente que un atributo es FK y a qué tabla apunta.</p>`,
    exercises: [
      { id:'bd-4-01', type:'mc', q:'DEPARTAMENTO 1:N EMPLEADO. ¿Dónde va la FK?',
        options:[
          {t:'En EMPLEADO: id_departamento FK → DEPARTAMENTO.', ok:true, why:'Cada empleado tiene un solo departamento: entra en una columna.'},
          {t:'En DEPARTAMENTO: id_empleado FK → EMPLEADO.', ok:false, why:'Un departamento tiene muchos empleados: necesitarías muchas columnas o repetir filas.'},
          {t:'En una tabla nueva DEPARTAMENTO_EMPLEADO.', ok:false, why:'Sólo hace falta tabla intermedia en N:M.'},
          {t:'En ambas tablas.', ok:false, why:'Sería redundante e inconsistente.'}] },
      { id:'bd-4-02', type:'steps', q:`<p>DER: <code>ESTUDIANTE —N— &lt;se_inscribe&gt;(fecha_inscripcion, nota_final) —M— CURSO</code>, con PK legajo e id_curso.</p>`,
        steps:[
          {q:'¿Cuántas tablas salen de este DER (sin contar otras relaciones)?', a:3, tol:0, explain:'ESTUDIANTE, CURSO y la tabla intermedia INSCRIPCION.'},
          {q:'¿Cómo se llama/representa la tabla nueva? (escribí un nombre)', text:true, a:['inscripcion','inscripciones','se_inscribe','estudiante_curso','curso_estudiante'], explain:'Se suele nombrar por el concepto (INSCRIPCION) o por las dos entidades.'},
          {q:'¿Cuántas columnas forman su PK?', a:2, tol:0, explain:'(legajo, id_curso): un estudiante no se inscribe dos veces al mismo curso.'},
          {q:'¿Cuántas FK tiene?', a:2, tol:0, explain:'legajo → ESTUDIANTE e id_curso → CURSO.'},
          {q:'¿Cuántas columnas tiene en total?', a:4, tol:0, explain:'legajo, id_curso, fecha_inscripcion, nota_final.'}] },
      { id:'bd-4-03', type:'classify', q:'¿Qué genera cada elemento del DER al pasar a tablas?',
        cats:['Tabla nueva','FK en una tabla existente','Columnas en la misma tabla'],
        items:[
          {t:'Relación N:M PEDIDO–PRODUCTO', c:0, why:'Tabla intermedia DETALLE_PEDIDO.'},
          {t:'Relación 1:N CLIENTE–PEDIDO', c:1, why:'id_cliente FK en PEDIDO.'},
          {t:'Atributo multivalorado telefonos de SOCIO', c:0, why:'SOCIO_TELEFONO(dni, telefono).'},
          {t:'Atributo compuesto direccion (calle, numero, ciudad)', c:2, why:'Se guardan sus partes como columnas.'},
          {t:'Relación 1:1 AUTO–VENTA (venta total)', c:1, why:'nro_chasis FK UNIQUE en VENTA.'},
          {t:'Entidad débil EJEMPLAR', c:0, why:'Tabla EJEMPLAR con PK (isbn, codigo_interno).'},
          {t:'Relación 1:N PROYECTO–INFORME', c:1, why:'id_proyecto FK en INFORME.'},
          {t:'Atributo simple email de CLIENTE', c:2, why:'Una columna más.'}] },
      { id:'bd-4-04', type:'mc', q:'1:1 entre AUTO y VENTA: un auto puede no venderse (parcial) y toda venta tiene auto (total). ¿Cuál es la mejor transformación?',
        options:[
          {t:'nro_chasis como FK en VENTA, con restricción UNIQUE.', ok:true, why:'FK del lado total (no quedan nulos) y UNIQUE garantiza que un auto se venda una sola vez.'},
          {t:'nro_operacion como FK en AUTO.', ok:false, why:'Funcionaría pero dejaría NULL en todos los autos no vendidos.'},
          {t:'Tabla intermedia AUTO_VENTA.', ok:false, why:'Innecesaria en 1:1.'},
          {t:'nro_chasis como FK en VENTA sin UNIQUE.', ok:false, why:'Sin UNIQUE el mismo auto podría aparecer en dos ventas: se rompe el 1:1.'}] },
      { id:'bd-4-05', type:'mc', q:'LIBRO(isbn...) tiene un atributo multivalorado <b>autor</b>. ¿Qué tabla aparece?',
        options:[
          {t:'LIBRO_AUTOR(<u>isbn</u> FK→LIBRO, <u>autor</u>)', ok:true, why:'Una fila por autor de cada libro; PK compuesta para no repetir.'},
          {t:'LIBRO(isbn, titulo, autor1, autor2, autor3)', ok:false, why:'Columnas repetidas: limita la cantidad y deja nulos (viola 1FN).'},
          {t:'AUTOR(<u>autor</u>) sin relación con LIBRO', ok:false, why:'Se perdería qué autor escribió qué libro.'},
          {t:'LIBRO(isbn, titulo, autores) con "Borges, Bioy"', ok:false, why:'Valor no atómico (viola 1FN).'}] },
      { id:'bd-4-06', type:'steps', q:`<p>Restaurante: PEDIDO —N— &lt;detalle&gt;(cantidad, precio_unitario) —M— PRODUCTO. CLIENTE 1:N PEDIDO. MESA 1:N PEDIDO (parcial: los pedidos para llevar no tienen mesa).</p>`,
        steps:[
          {q:'¿Qué tabla recibe id_cliente como FK?', choices:['CLIENTE','PEDIDO','PRODUCTO','DETALLE_PEDIDO'], a:1, explain:'Lado N de CLIENTE–PEDIDO.'},
          {q:'¿Qué tabla recibe nro_mesa como FK?', choices:['MESA','PEDIDO','DETALLE_PEDIDO'], a:1, explain:'Lado N de MESA–PEDIDO.'},
          {q:'¿nro_mesa en PEDIDO puede ser NULL?', choices:['Sí','No'], a:0, explain:'Los pedidos para llevar no tienen mesa: participación parcial de PEDIDO.'},
          {q:'¿Dónde van cantidad y precio_unitario?', choices:['PRODUCTO','PEDIDO','DETALLE_PEDIDO'], a:2, explain:'Son atributos de la relación N:M.'},
          {q:'¿Cuántas tablas tiene el modelo completo?', a:5, tol:0, explain:'CLIENTE, MESA, PEDIDO, PRODUCTO, DETALLE_PEDIDO.'}] },
      { id:'bd-4-07', type:'bug', lang:'sql', q:'Este modelo de tablas para "PROFESOR 1:N CURSO" tiene un error de diseño. Hacé clic en la línea mal.',
        code:`PROFESOR (id_profesor PK, nombre, especialidad, id_curso FK -> CURSO)
CURSO (id_curso PK, nombre, carga_horaria)
ESTUDIANTE (legajo PK, nombre, email)
INSCRIPCION (legajo PK FK -> ESTUDIANTE, id_curso PK FK -> CURSO, fecha_inscripcion, nota_final)`,
        bad:[1,2], why:'La FK quedó del lado 1. Un profesor dicta muchos cursos: id_curso no entra en una sola columna de PROFESOR. La FK id_profesor tiene que ir en CURSO (lado N).',
        fix:'CURSO (id_curso PK, nombre, carga_horaria, id_profesor FK -> PROFESOR)' },
      { id:'bd-4-08', type:'mc', q:'Tabla intermedia INSCRIPCION(legajo, id_curso, fecha, nota). Si un alumno puede <b>recursar</b> el mismo curso en otro ciclo, ¿qué PK conviene?',
        options:[
          {t:'(legajo, id_curso, ciclo_lectivo)', ok:true, why:'Así está en el TP DDL: inscripciones tiene PK de tres columnas.'},
          {t:'(legajo, id_curso)', ok:false, why:'Impide la segunda inscripción al mismo curso.'},
          {t:'(legajo)', ok:false, why:'Un alumno sólo podría tener una inscripción en total.'},
          {t:'(nota)', ok:false, why:'Las notas se repiten.'}] }
    ]
  },

  /* ───────────────────────── ETAPA 5 ───────────────────────── */
  {
    id: 'bd-5', title: 'Casos completos: del enunciado a las tablas', level: 3,
    lesson: `
<p>Así es la <b>Parte B</b> del parcial (40 min, 5 puntos):</p>
<ol>
<li><b>Entidades y atributos</b> con PK (1 pto).</li>
<li><b>DER</b>: entidades, atributos, PK, relaciones con nombre, cardinalidad en ambos lados y participación total donde el enunciado lo diga (2 ptos).</li>
<li><b>Modelo de tablas</b>: nombre, atributos, PK y FK indicando a qué tabla apunta (2 ptos).</li>
</ol>
<p>Método: subrayá sustantivos → descartá los que no guardan datos (la "empresa", el "sistema") → asigná cada dato a su dueño → elegí PK → leé cada relación en los dos sentidos → aplicá las reglas de transformación.</p>`,
    exercises: [
      { id:'bd-5-01', type:'er',
        q:`<p><b>Instituto (modelo de examen).</b> Una institución educativa necesita diseñar una base de datos para administrar sus cursos. De cada <b>profesor</b> se guarda id_profesor, nombre y especialidad; de cada <b>curso</b>, id_curso, nombre y carga_horaria; de cada <b>estudiante</b>, legajo, nombre y email. Un profesor puede dictar varios cursos. Cada curso es dictado por un único profesor y obligatoriamente debe tener uno asignado. Un estudiante puede inscribirse en varios cursos. En cada curso pueden inscribirse varios estudiantes. Para cada inscripción se registra fecha_inscripcion y nota_final.</p>`,
        hints:['Hay 3 entidades nombradas en mayúscula en el enunciado.','La inscripción no es una entidad: surge de la relación estudiante–curso.','"obligatoriamente" marca participación total del curso.'],
        entities:[
          {id:'prof', name:'PROFESOR', attrs:[{n:'id_profesor', pk:true},{n:'nombre'},{n:'especialidad'}]},
          {id:'curso', name:'CURSO', attrs:[{n:'id_curso', pk:true},{n:'nombre'},{n:'carga_horaria'}]},
          {id:'est', name:'ESTUDIANTE', attrs:[{n:'legajo', pk:true},{n:'nombre'},{n:'email'}]}],
        rels:[
          {id:'dicta', name:'dicta', a:'prof', b:'curso', card:'1:N', partA:'parcial', partB:'total', attrs:[]},
          {id:'insc', name:'se_inscribe', a:'est', b:'curso', card:'N:M', partA:'parcial', partB:'parcial', attrs:['fecha_inscripcion','nota_final']}],
        distractors:['institución educativa','base de datos','inscripción'],
        layout:{ prof:[0,0], dicta:[1,0], curso:[2,0], insc:[2,1], est:[2,2] },
        tables:[
          {name:'PROFESOR', cols:[{n:'id_profesor',pk:true},{n:'nombre'},{n:'especialidad'}]},
          {name:'CURSO', cols:[{n:'id_curso',pk:true},{n:'nombre'},{n:'carga_horaria'},{n:'id_profesor',fk:'PROFESOR'}]},
          {name:'ESTUDIANTE', cols:[{n:'legajo',pk:true},{n:'nombre'},{n:'email'}]},
          {name:'INSCRIPCION', cols:[{n:'legajo',pk:true,fk:'ESTUDIANTE'},{n:'id_curso',pk:true,fk:'CURSO'},{n:'fecha_inscripcion'},{n:'nota_final'}]}],
        explain:'Modelo final: PROFESOR, CURSO (FK id_profesor), ESTUDIANTE e INSCRIPCION con PK compuesta (legajo, id_curso).' },

      { id:'bd-5-02', type:'er',
        q:`<p><b>Venta online.</b> Una empresa de venta online recibe pedidos de clientes. Cada <b>pedido</b> tiene un número y una fecha y puede incluir varios productos. Cada <b>producto</b> tiene un código, nombre, precio y stock disponible. Los <b>clientes</b> se registran con un id, su nombre, email y dirección. Un cliente puede hacer muchos pedidos, pero cada pedido pertenece a un solo cliente. Cada pedido puede incluir varios productos, y un producto puede estar en varios pedidos. En cada línea del pedido se guarda la cantidad pedida y el precio_unitario al momento del pedido.</p>`,
        hints:['La "línea del pedido" es la relación N:M entre pedido y producto.','El precio del momento va en la relación; el precio vigente, en PRODUCTO.'],
        entities:[
          {id:'cli', name:'CLIENTE', attrs:[{n:'id_cliente', pk:true},{n:'nombre'},{n:'email'},{n:'direccion'}]},
          {id:'ped', name:'PEDIDO', attrs:[{n:'nro_pedido', pk:true},{n:'fecha'}]},
          {id:'prod', name:'PRODUCTO', attrs:[{n:'codigo', pk:true},{n:'nombre'},{n:'precio'},{n:'stock'}]}],
        rels:[
          {id:'hace', name:'realiza', a:'cli', b:'ped', card:'1:N', partA:'parcial', partB:'total', attrs:[]},
          {id:'incl', name:'incluye', a:'ped', b:'prod', card:'N:M', partA:'total', partB:'parcial', attrs:['cantidad','precio_unitario']}],
        distractors:['empresa','venta online','línea del pedido'],
        layout:{ cli:[0,0], hace:[1,0], ped:[2,0], incl:[3,0], prod:[4,0] },
        tables:[
          {name:'CLIENTE', cols:[{n:'id_cliente',pk:true},{n:'nombre'},{n:'email'},{n:'direccion'}]},
          {name:'PEDIDO', cols:[{n:'nro_pedido',pk:true},{n:'fecha'},{n:'id_cliente',fk:'CLIENTE'}]},
          {name:'PRODUCTO', cols:[{n:'codigo',pk:true},{n:'nombre'},{n:'precio'},{n:'stock'}]},
          {name:'DETALLE_PEDIDO', cols:[{n:'nro_pedido',pk:true,fk:'PEDIDO'},{n:'codigo',pk:true,fk:'PRODUCTO'},{n:'cantidad'},{n:'precio_unitario'}]}],
        explain:'La N:M PEDIDO–PRODUCTO genera DETALLE_PEDIDO con PK (nro_pedido, codigo) y los atributos de la línea.' },

      { id:'bd-5-03', type:'er',
        q:`<p><b>Biblioteca "Almafuerte".</b> Los <b>socios</b> se registran con DNI, nombre, apellido, mail y teléfono. Cada <b>libro</b> tiene un ISBN, título, año y uno o más autores. Los socios realizan <b>préstamos</b>: un préstamo tiene un id, fecha de inicio, fecha de vencimiento y fecha de devolución (si ya devolvió). Un préstamo puede incluir varios ejemplares del mismo libro o de libros distintos. Cada <b>ejemplar</b> se identifica por un código interno y pertenece a un libro específico (el código se repite entre libros). Un socio no puede llevarse dos veces el mismo ejemplar en el mismo préstamo.</p>`,
        hints:['Los autores son varios por libro y no tienen datos propios: multivalorado.','EJEMPLAR no se identifica solo: es entidad débil de LIBRO.','Un préstamo incluye varios ejemplares y un ejemplar se presta muchas veces en el tiempo.'],
        entities:[
          {id:'socio', name:'SOCIO', attrs:[{n:'dni', pk:true},{n:'nombre'},{n:'apellido'},{n:'mail'},{n:'telefono'}]},
          {id:'prest', name:'PRESTAMO', attrs:[{n:'id_prestamo', pk:true},{n:'fecha_inicio'},{n:'fecha_vencimiento'},{n:'fecha_devolucion'}]},
          {id:'ejem', name:'EJEMPLAR', weak:true, attrs:[{n:'codigo_interno', pk:true}]},
          {id:'libro', name:'LIBRO', attrs:[{n:'isbn', pk:true},{n:'titulo'},{n:'anio'},{n:'autor', kind:'multi'}]}],
        rels:[
          {id:'realiza', name:'realiza', a:'socio', b:'prest', card:'1:N', partA:'parcial', partB:'total', attrs:[]},
          {id:'incluye', name:'incluye', a:'prest', b:'ejem', card:'N:M', partA:'total', partB:'parcial', attrs:[]},
          {id:'pert', name:'pertenece', a:'libro', b:'ejem', card:'1:N', partA:'parcial', partB:'total', attrs:[], identifying:true}],
        distractors:['biblioteca','código interno repetido','préstamo vencido'],
        layout:{ socio:[0,0], realiza:[1,0], prest:[2,0], incluye:[3,0], ejem:[4,0], pert:[4,1], libro:[4,2] },
        tables:[
          {name:'SOCIO', cols:[{n:'dni',pk:true},{n:'nombre'},{n:'apellido'},{n:'mail'},{n:'telefono'}]},
          {name:'LIBRO', cols:[{n:'isbn',pk:true},{n:'titulo'},{n:'anio'}]},
          {name:'LIBRO_AUTOR', cols:[{n:'isbn',pk:true,fk:'LIBRO'},{n:'autor',pk:true}]},
          {name:'EJEMPLAR', cols:[{n:'isbn',pk:true,fk:'LIBRO'},{n:'codigo_interno',pk:true}]},
          {name:'PRESTAMO', cols:[{n:'id_prestamo',pk:true},{n:'fecha_inicio'},{n:'fecha_vencimiento'},{n:'fecha_devolucion'},{n:'dni',fk:'SOCIO'}]},
          {name:'PRESTAMO_EJEMPLAR', cols:[{n:'id_prestamo',pk:true,fk:'PRESTAMO'},{n:'isbn',pk:true,fk:'EJEMPLAR'},{n:'codigo_interno',pk:true,fk:'EJEMPLAR'}]}],
        explain:'Claves del caso: EJEMPLAR débil con PK (isbn, codigo_interno); autor multivalorado → LIBRO_AUTOR; la PK de PRESTAMO_EJEMPLAR impide llevar dos veces el mismo ejemplar en el mismo préstamo. fecha_devolucion es un atributo que admite NULL.' },

      { id:'bd-5-04', type:'er',
        q:`<p><b>Concesionaria (TP).</b> De cada <b>auto</b> se conoce número de chasis, patente, marca, modelo, año, color y precio publicado (chasis y patente son únicos). De cada <b>cliente</b>: DNI, nombre, apellido, teléfono y correo. De cada <b>vendedor</b>: número de empleado, nombre y apellido. De cada <b>venta</b>: número de operación, fecha de venta y precio final acordado. Cada venta corresponde a un solo auto, un solo cliente y un solo vendedor; no se registra una venta si falta alguno. Un auto puede estar disponible sin haberse vendido; si se vende, participa en una sola venta como máximo. Un cliente puede estar registrado sin haber comprado o comprar varios autos. Un vendedor puede no haber concretado ventas o participar en varias.</p>`,
        hints:['AUTO–VENTA es 1:1.','"No se registra una venta si falta alguno" → VENTA tiene participación total en las tres relaciones.','Los autos no vendidos se representan con participación parcial de AUTO.'],
        entities:[
          {id:'auto', name:'AUTO', attrs:[{n:'nro_chasis', pk:true},{n:'patente'},{n:'marca'},{n:'modelo'},{n:'anio'},{n:'color'},{n:'precio_publicado'}]},
          {id:'venta', name:'VENTA', attrs:[{n:'nro_operacion', pk:true},{n:'fecha_venta'},{n:'precio_final'}]},
          {id:'cli', name:'CLIENTE', attrs:[{n:'dni', pk:true},{n:'nombre'},{n:'apellido'},{n:'telefono'},{n:'correo'}]},
          {id:'vend', name:'VENDEDOR', attrs:[{n:'nro_empleado', pk:true},{n:'nombre_vendedor'},{n:'apellido_vendedor'}]}],
        rels:[
          {id:'corr', name:'corresponde', a:'auto', b:'venta', card:'1:1', partA:'parcial', partB:'total', attrs:[]},
          {id:'compra', name:'compra', a:'cli', b:'venta', card:'1:N', partA:'parcial', partB:'total', attrs:[]},
          {id:'concreta', name:'concreta', a:'vend', b:'venta', card:'1:N', partA:'parcial', partB:'total', attrs:[]}],
        distractors:['concesionaria','planilla','operación duplicada'],
        layout:{ auto:[0,0], corr:[1,0], venta:[2,0], compra:[3,0], cli:[4,0], concreta:[2,1], vend:[2,2] },
        tables:[
          {name:'AUTO', cols:[{n:'nro_chasis',pk:true},{n:'patente'},{n:'marca'},{n:'modelo'},{n:'anio'},{n:'color'},{n:'precio_publicado'}]},
          {name:'CLIENTE', cols:[{n:'dni',pk:true},{n:'nombre'},{n:'apellido'},{n:'telefono'},{n:'correo'}]},
          {name:'VENDEDOR', cols:[{n:'nro_empleado',pk:true},{n:'nombre_vendedor'},{n:'apellido_vendedor'}]},
          {name:'VENTA', cols:[{n:'nro_operacion',pk:true},{n:'fecha_venta'},{n:'precio_final'},{n:'nro_chasis',fk:'AUTO'},{n:'dni',fk:'CLIENTE'},{n:'nro_empleado',fk:'VENDEDOR'}]}],
        explain:'La regla "un auto no puede venderse más de una vez" se cumple con nro_chasis FK <b>UNIQUE NOT NULL</b> en VENTA. patente lleva UNIQUE en AUTO. Los precios llevan CHECK (&gt; 0).' },

      { id:'bd-5-05', type:'er',
        q:`<p><b>Hotel.</b> Cada <b>cliente</b> (documento, nombre completo, email, teléfono) puede realizar varias <b>reservas</b>, y cada reserva puede incluir una o más <b>habitaciones</b>. Las habitaciones tienen número, tipo (simple, doble, suite) y precio por noche. Cada reserva registra un id, la fecha de ingreso, la fecha de egreso y el importe total, calculado a partir del precio de la habitación y la cantidad de noches. Un cliente puede tener múltiples medios de pago (tarjeta, transferencia, efectivo), y se mantiene un registro histórico de los <b>pagos</b> realizados (id, fecha, monto, medio).</p>`,
        hints:['El importe total se calcula: atributo derivado.','Los medios de pago del cliente son varios valores sin datos propios: multivalorado.','Los pagos tienen sus propios datos: entidad.'],
        entities:[
          {id:'cli', name:'CLIENTE', attrs:[{n:'documento', pk:true},{n:'nombre_completo'},{n:'email'},{n:'telefono'},{n:'medio_pago', kind:'multi'}]},
          {id:'res', name:'RESERVA', attrs:[{n:'id_reserva', pk:true},{n:'fecha_ingreso'},{n:'fecha_egreso'},{n:'importe_total', kind:'deriv'}]},
          {id:'hab', name:'HABITACION', attrs:[{n:'numero', pk:true},{n:'tipo'},{n:'precio_noche'}]},
          {id:'pago', name:'PAGO', attrs:[{n:'id_pago', pk:true},{n:'fecha_pago'},{n:'monto'},{n:'medio'}]}],
        rels:[
          {id:'realiza', name:'realiza', a:'cli', b:'res', card:'1:N', partA:'parcial', partB:'total', attrs:[]},
          {id:'incluye', name:'incluye', a:'res', b:'hab', card:'N:M', partA:'total', partB:'parcial', attrs:[]},
          {id:'efectua', name:'efectua', a:'cli', b:'pago', card:'1:N', partA:'parcial', partB:'total', attrs:[]}],
        distractors:['hotel','noche','registro histórico'],
        layout:{ cli:[0,0], realiza:[1,0], res:[2,0], incluye:[3,0], hab:[4,0], efectua:[0,1], pago:[0,2] },
        tables:[
          {name:'CLIENTE', cols:[{n:'documento',pk:true},{n:'nombre_completo'},{n:'email'},{n:'telefono'}]},
          {name:'CLIENTE_MEDIO_PAGO', cols:[{n:'documento',pk:true,fk:'CLIENTE'},{n:'medio_pago',pk:true}]},
          {name:'RESERVA', cols:[{n:'id_reserva',pk:true},{n:'fecha_ingreso'},{n:'fecha_egreso'},{n:'importe_total'},{n:'documento',fk:'CLIENTE'}]},
          {name:'HABITACION', cols:[{n:'numero',pk:true},{n:'tipo'},{n:'precio_noche'}]},
          {name:'RESERVA_HABITACION', cols:[{n:'id_reserva',pk:true,fk:'RESERVA'},{n:'numero',pk:true,fk:'HABITACION'}]},
          {name:'PAGO', cols:[{n:'id_pago',pk:true},{n:'fecha_pago'},{n:'monto'},{n:'medio'},{n:'documento',fk:'CLIENTE'}]}],
        explain:'importe_total es derivado (elipse punteada); muchos docentes lo omiten de la tabla porque se puede calcular, pero si el enunciado dice "registra", se puede guardar. La N:M reserva–habitación genera RESERVA_HABITACION.' },

      { id:'bd-5-06', type:'er',
        q:`<p><b>Restaurante de un solo local.</b> Para cada <b>cliente</b> se registra un id, nombre y teléfono; para cada <b>producto</b> del menú un id, nombre, categoría (bebida/comida) y precio vigente; para cada <b>pedido</b> un número, fecha y hora, tipo (salón o para llevar) y, si es salón, la <b>mesa</b> (número y capacidad). Cada pedido es de un cliente. El detalle del pedido indica producto, cantidad y precio unitario al momento del pedido. Un pedido tiene al menos un detalle; una mesa puede tener muchos pedidos en el tiempo; un cliente puede tener muchos pedidos.</p>`,
        hints:['"si es salón" → la participación del pedido en la relación con MESA es parcial.','El detalle es una N:M con atributos.'],
        entities:[
          {id:'cli', name:'CLIENTE', attrs:[{n:'id_cliente', pk:true},{n:'nombre'},{n:'telefono'}]},
          {id:'ped', name:'PEDIDO', attrs:[{n:'nro_pedido', pk:true},{n:'fecha_hora'},{n:'tipo'}]},
          {id:'prod', name:'PRODUCTO', attrs:[{n:'id_producto', pk:true},{n:'nombre_producto'},{n:'categoria'},{n:'precio'}]},
          {id:'mesa', name:'MESA', attrs:[{n:'nro_mesa', pk:true},{n:'capacidad'}]}],
        rels:[
          {id:'hace', name:'hace', a:'cli', b:'ped', card:'1:N', partA:'parcial', partB:'total', attrs:[]},
          {id:'det', name:'detalle', a:'ped', b:'prod', card:'N:M', partA:'total', partB:'parcial', attrs:['cantidad','precio_unitario']},
          {id:'ubica', name:'se_ubica', a:'mesa', b:'ped', card:'1:N', partA:'parcial', partB:'parcial', attrs:[]}],
        distractors:['restaurante','local','menú'],
        layout:{ cli:[0,0], hace:[1,0], ped:[2,0], det:[3,0], prod:[4,0], ubica:[2,1], mesa:[2,2] },
        tables:[
          {name:'CLIENTE', cols:[{n:'id_cliente',pk:true},{n:'nombre'},{n:'telefono'}]},
          {name:'MESA', cols:[{n:'nro_mesa',pk:true},{n:'capacidad'}]},
          {name:'PEDIDO', cols:[{n:'nro_pedido',pk:true},{n:'fecha_hora'},{n:'tipo'},{n:'id_cliente',fk:'CLIENTE'},{n:'nro_mesa',fk:'MESA'}]},
          {name:'PRODUCTO', cols:[{n:'id_producto',pk:true},{n:'nombre_producto'},{n:'categoria'},{n:'precio'}]},
          {name:'DETALLE_PEDIDO', cols:[{n:'nro_pedido',pk:true,fk:'PEDIDO'},{n:'id_producto',pk:true,fk:'PRODUCTO'},{n:'cantidad'},{n:'precio_unitario'}]}],
        explain:'nro_mesa en PEDIDO admite NULL (pedidos para llevar). "Al menos un detalle" es participación total de PEDIDO en la N:M.' }
    ]
  },

  /* ───────────────────────── ETAPA 6 ───────────────────────── */
  {
    id: 'bd-6', title: 'DDL en PostgreSQL', level: 2,
    lesson: `
<p><b>DDL</b> (Data Definition Language) define la estructura: <code>CREATE</code>, <code>ALTER</code>, <code>DROP</code>.</p>
<pre class="code sql">CREATE TABLE carreras (
    id_carrera      INTEGER GENERATED ALWAYS AS IDENTITY,
    nombre          VARCHAR(100) NOT NULL,
    duracion_anios  SMALLINT     NOT NULL,
    CONSTRAINT pk_carreras PRIMARY KEY (id_carrera),
    CONSTRAINT uq_carreras_nombre UNIQUE (nombre),
    CONSTRAINT ck_carreras_duracion CHECK (duracion_anios BETWEEN 1 AND 6)
);</pre>
<table>
<tr><th>Tipo</th><th>Para qué</th></tr>
<tr><td><code>INTEGER</code> / <code>SMALLINT</code></td><td>enteros / enteros chicos (hasta 32.767)</td></tr>
<tr><td><code>VARCHAR(n)</code></td><td>texto hasta n caracteres (dni, email)</td></tr>
<tr><td><code>NUMERIC(p,s)</code></td><td>decimal exacto: p dígitos, s decimales. <code>NUMERIC(4,2)</code> admite 10.00</td></tr>
<tr><td><code>DATE</code></td><td>fecha 'AAAA-MM-DD'</td></tr>
<tr><td><code>GENERATED ALWAYS AS IDENTITY</code></td><td>entero que numera PostgreSQL (no se puede cargar a mano)</td></tr>
</table>
<table>
<tr><th>Restricción</th><th>Garantiza</th></tr>
<tr><td><code>PRIMARY KEY</code></td><td>única y nunca nula</td></tr>
<tr><td><code>NOT NULL</code></td><td>siempre tiene valor</td></tr>
<tr><td><code>UNIQUE</code></td><td>no se repite (admite nulos)</td></tr>
<tr><td><code>CHECK</code></td><td>cumple una condición</td></tr>
<tr><td><code>DEFAULT</code></td><td>valor si no se informa</td></tr>
<tr><td><code>FOREIGN KEY ... REFERENCES</code></td><td>el valor existe en otra tabla. <code>ON DELETE CASCADE</code> borra los hijos; <code>ON DELETE RESTRICT</code> impide borrar el padre.</td></tr>
</table>
<p>Convención del TP: <code>pk_</code>, <code>fk_</code>, <code>uq_</code>, <code>ck_</code> + tabla + columna. Orden: primero las tablas <b>padre</b> (referenciadas), después las hijas. Para borrar, al revés (o <code>DROP ... CASCADE</code>).</p>`,
    exercises: [
      { id:'bd-6-01', type:'fill', lang:'sql', q:'Completá la tabla <code>alumnos</code> del TP según su especificación.',
        code:`CREATE TABLE alumnos (
    legajo      INTEGER,
    dni         [[0]](8)   NOT NULL,
    apellido    VARCHAR(60)  [[1]],
    nombre      VARCHAR(60)  NOT NULL,
    email       VARCHAR(120),
    fecha_nac   DATE,
    fecha_alta  DATE NOT NULL [[2]] CURRENT_DATE,
    id_carrera  INTEGER NOT NULL,
    CONSTRAINT pk_alumnos [[3]] (legajo),
    CONSTRAINT uq_alumnos_dni [[4]] (dni),
    CONSTRAINT ck_alumnos_legajo [[5]] (legajo > 0),
    CONSTRAINT fk_alumnos_carrera FOREIGN KEY (id_carrera) [[6]] carreras (id_carrera)
);`,
        blanks:[
          {a:['VARCHAR'], ci:true, hint:'Texto de largo variable.'},
          {a:['NOT NULL'], ci:true, hint:'"Obligatorio".'},
          {a:['DEFAULT'], ci:true, hint:'Valor si no se informa.'},
          {a:['PRIMARY KEY'], ci:true, hint:'Clave primaria.'},
          {a:['UNIQUE'], ci:true, hint:'No se repite.'},
          {a:['CHECK'], ci:true, hint:'Condición.'},
          {a:['REFERENCES'], ci:true, hint:'Palabra que sigue a FOREIGN KEY (...)'}] },
      { id:'bd-6-02', type:'fill', lang:'sql', q:'Completá <code>inscripciones</code>: PK compuesta de tres columnas, nota entre 0 y 10, estado con valores permitidos y las acciones al borrar.',
        code:`CREATE TABLE inscripciones (
    legajo         INTEGER,
    id_materia     INTEGER,
    ciclo_lectivo  SMALLINT,
    nota           [[0]](4,2),
    estado         VARCHAR(12) NOT NULL DEFAULT 'CURSANDO',
    CONSTRAINT pk_inscripciones PRIMARY KEY ([[1]]),
    CONSTRAINT ck_inscripciones_nota CHECK (nota [[2]] 0 AND 10),
    CONSTRAINT ck_inscripciones_estado CHECK (estado [[3]] ('CURSANDO','REGULAR','LIBRE','APROBADO')),
    CONSTRAINT fk_inscripciones_alumno FOREIGN KEY (legajo)
        REFERENCES alumnos (legajo) ON DELETE [[4]],
    CONSTRAINT fk_inscripciones_materia FOREIGN KEY (id_materia)
        REFERENCES materias (id_materia) ON DELETE [[5]]
);`,
        blanks:[
          {a:['NUMERIC','DECIMAL'], ci:true, hint:'Decimal exacto.'},
          {a:['legajo, id_materia, ciclo_lectivo','legajo,id_materia,ciclo_lectivo'], ci:true, hint:'Las tres columnas, separadas por coma.'},
          {a:['BETWEEN'], ci:true, hint:'Rango inclusivo.'},
          {a:['IN'], ci:true, hint:'Pertenece a una lista.'},
          {a:['CASCADE'], ci:true, hint:'"Si se borra el alumno, se borran sus inscripciones".'},
          {a:['RESTRICT'], ci:true, hint:'"No se puede borrar una materia con inscriptos".'}] },
      { id:'bd-6-03', type:'classify', q:`<p>Con las tablas del TP cargadas (alumno 1001 con dni '40111222' existe; carreras 1 y 2 existen), ¿qué pasa con cada INSERT?</p>`,
        cats:['Funciona','Falla: PK','Falla: UNIQUE','Falla: NOT NULL','Falla: CHECK','Falla: FK','Falla: IDENTITY'],
        items:[
          {t:`<code>INSERT INTO alumnos (legajo,dni,apellido,nombre,id_carrera) VALUES (1001,'99999999','Sosa','Ana',1);</code>`, c:1, why:'El legajo 1001 ya existe: viola pk_alumnos.'},
          {t:`<code>INSERT INTO alumnos (legajo,dni,apellido,nombre,id_carrera) VALUES (1003,'40111222','Sosa','Ana',1);</code>`, c:2, why:'El dni ya está: uq_alumnos_dni.'},
          {t:`<code>INSERT INTO alumnos (legajo,dni,apellido,nombre,id_carrera) VALUES (1004,'42000111',NULL,'Ana',1);</code>`, c:3, why:'apellido es NOT NULL.'},
          {t:`<code>INSERT INTO alumnos (legajo,dni,apellido,nombre,id_carrera) VALUES (1005,'42000222','Sosa','Ana',99);</code>`, c:5, why:'No existe la carrera 99: fk_alumnos_carrera.'},
          {t:`<code>INSERT INTO alumnos (legajo,dni,apellido,nombre,id_carrera) VALUES (-5,'42000333','Sosa','Ana',1);</code>`, c:4, why:'ck_alumnos_legajo exige legajo &gt; 0.'},
          {t:`<code>INSERT INTO carreras (nombre, duracion_anios) VALUES ('Medicina', 7);</code>`, c:4, why:'ck_carreras_duracion: entre 1 y 6.'},
          {t:`<code>INSERT INTO carreras (id_carrera, nombre, duracion_anios) VALUES (50,'Abogacía',5);</code>`, c:6, why:'GENERATED ALWAYS no deja cargar el id a mano.'},
          {t:`<code>INSERT INTO alumnos (legajo,dni,apellido,nombre,id_carrera) VALUES (1006,'43000444','Ruiz','Ana',1);</code>`, c:0, why:'Todo válido; email queda NULL y fecha_alta toma CURRENT_DATE.'},
          {t:`<code>INSERT INTO inscripciones (legajo,id_materia,ciclo_lectivo,nota) VALUES (1001,1,2026,11);</code>`, c:4, why:'ck_inscripciones_nota: nota entre 0 y 10.'},
          {t:`<code>INSERT INTO inscripciones (legajo,id_materia,ciclo_lectivo,estado) VALUES (1001,1,2026,'ABANDONO');</code>`, c:4, why:'ck_inscripciones_estado: valor fuera de la lista.'}] },
      { id:'bd-6-04', type:'order', lang:'sql', q:'Ordená el script para que se ejecute de principio a fin sin errores (padres antes que hijas). Descartá lo que sobra.',
        lines:[
          'DROP DATABASE IF EXISTS instituto;',
          'CREATE DATABASE instituto;',
          '\\c instituto',
          'CREATE TABLE carreras (...);',
          'CREATE TABLE alumnos (... REFERENCES carreras ...);',
          'CREATE TABLE materias (... REFERENCES carreras ...);',
          'CREATE TABLE inscripciones (... REFERENCES alumnos ... REFERENCES materias ...);'],
        distractors:['DROP TABLE carreras;'],
        hints:['Primero se recrea la base y uno se conecta.','carreras no depende de nadie.','inscripciones depende de alumnos y materias: va última.'],
        explain:'Una FK sólo puede apuntar a una tabla que ya existe. alumnos y materias podrían ir en cualquier orden entre sí (ambas sólo dependen de carreras); acá se tomó el orden del TP.' },
      { id:'bd-6-05', type:'bug', lang:'sql', q:'Este script falla al ejecutarse de principio a fin. Marcá la(s) línea(s) que lo hacen fallar.',
        code:`CREATE TABLE ventas (
    nro_operacion  INTEGER GENERATED ALWAYS AS IDENTITY,
    fecha_venta    DATE NOT NULL,
    precio_final   NUMERIC(12,2) NOT NULL,
    nro_chasis     VARCHAR(17) NOT NULL,
    CONSTRAINT pk_ventas PRIMARY KEY (nro_operacion),
    CONSTRAINT fk_ventas_auto FOREIGN KEY (nro_chasis) REFERENCES autos (nro_chasis)
);
CREATE TABLE autos (
    nro_chasis  VARCHAR(17),
    patente     VARCHAR(7) NOT NULL,
    CONSTRAINT pk_autos PRIMARY KEY (nro_chasis)
);`,
        bad:[7], why:'ventas referencia a autos antes de que autos exista. Hay que crear autos primero (o agregar la FK después con ALTER TABLE).',
        fix:'-- mover CREATE TABLE autos antes de CREATE TABLE ventas' },
      { id:'bd-6-06', type:'bug', lang:'sql', q:'¿Qué línea tiene un error de sintaxis?',
        code:`CREATE TABLE materias (
    id_materia  INTEGER GENERATED ALWAYS AS IDENTITY,
    codigo      VARCHAR(10) NOT NULL,
    nombre      VARCHAR(100) NOT NULL
    anio        SMALLINT NOT NULL,
    id_carrera  INTEGER NOT NULL,
    CONSTRAINT pk_materias PRIMARY KEY (id_materia),
    CONSTRAINT ck_materias_anio CHECK (anio BETWEEN 1 AND 6)
);`,
        bad:[4], why:'Falta la coma al final de la definición de nombre.', fix:'    nombre      VARCHAR(100) NOT NULL,' },
      { id:'bd-6-07', type:'fill', lang:'sql', q:'ALTER TABLE: completá las modificaciones.',
        code:`-- 1) Agregar la columna telefono a alumnos
ALTER TABLE alumnos [[0]] COLUMN telefono VARCHAR(20);

-- 2) Que la patente de autos sea única
ALTER TABLE autos ADD [[1]] uq_autos_patente UNIQUE (patente);

-- 3) Quitar la columna telefono
ALTER TABLE alumnos [[2]] COLUMN telefono;

-- 4) Cambiar el nombre de la columna email a correo
ALTER TABLE alumnos [[3]] COLUMN email TO correo;

-- 5) Agregar la FK después de crear ambas tablas
ALTER TABLE ventas ADD CONSTRAINT fk_ventas_auto
    FOREIGN KEY (nro_chasis) [[4]] autos (nro_chasis);`,
        blanks:[
          {a:['ADD'], ci:true}, {a:['CONSTRAINT'], ci:true}, {a:['DROP'], ci:true},
          {a:['RENAME'], ci:true}, {a:['REFERENCES'], ci:true}] },
      { id:'bd-6-08', type:'mc', q:'Querés borrar la tabla <code>carreras</code>, pero <code>alumnos</code> y <code>materias</code> tienen FK hacia ella. ¿Qué pasa con <code>DROP TABLE carreras;</code>?',
        options:[
          {t:'Falla: por defecto es RESTRICT y hay objetos que dependen de ella.', ok:true, why:'Hay que borrar primero las hijas o usar CASCADE.'},
          {t:'Borra carreras y todos los alumnos.', ok:false, why:'Eso no es lo que hace por defecto.'},
          {t:'Borra carreras y deja las FK apuntando a la nada.', ok:false, why:'PostgreSQL nunca deja FK huérfanas.'},
          {t:'Borra carreras y también las tablas alumnos y materias.', ok:false, why:'<code>DROP TABLE carreras CASCADE</code> elimina las <b>restricciones FK</b> que dependen de ella, no las tablas hijas.'}] },
      { id:'bd-6-09', type:'tf', q:'ON DELETE en inscripciones (alumno → CASCADE, materia → RESTRICT). V o F:',
        statements:[
          {t:'<code>DELETE FROM alumnos WHERE legajo = 1001;</code> borra también sus inscripciones.', ok:true, why:'fk_inscripciones_alumno es ON DELETE CASCADE.'},
          {t:'<code>DELETE FROM materias WHERE id_materia = 1;</code> funciona aunque tenga inscriptos.', ok:false, why:'RESTRICT lo impide.'},
          {t:'UNIQUE admite varios NULL en PostgreSQL.', ok:true, why:'NULL no es igual a NULL: por eso email puede ser UNIQUE y opcional.'},
          {t:'Una PRIMARY KEY admite un único NULL.', ok:false, why:'La PK implica NOT NULL.'},
          {t:'Dar nombre a las restricciones sirve para que el mensaje de error indique cuál falló.', ok:true, why:'Y para poder borrarlas o modificarlas con ALTER TABLE.'}] },
      { id:'bd-6-10', type:'fill', lang:'sql', q:'Concesionaria: completá la tabla de ventas cumpliendo las reglas (precio &gt; 0, un auto se vende una sola vez, datos obligatorios).',
        code:`CREATE TABLE ventas (
    nro_operacion  INTEGER GENERATED ALWAYS AS IDENTITY,
    fecha_venta    DATE NOT NULL,
    precio_final   NUMERIC(12,2) NOT NULL,
    nro_chasis     VARCHAR(17) NOT NULL,
    dni_cliente    VARCHAR(8) NOT NULL,
    nro_empleado   INTEGER NOT NULL,
    CONSTRAINT pk_ventas PRIMARY KEY (nro_operacion),
    CONSTRAINT ck_ventas_precio CHECK ([[0]]),
    CONSTRAINT uq_ventas_auto [[1]] (nro_chasis),
    CONSTRAINT fk_ventas_auto FOREIGN KEY (nro_chasis) REFERENCES autos (nro_chasis),
    CONSTRAINT fk_ventas_cliente FOREIGN KEY ([[2]]) REFERENCES clientes (dni),
    CONSTRAINT fk_ventas_vendedor FOREIGN KEY (nro_empleado) REFERENCES [[3]] (nro_empleado)
);`,
        blanks:[
          {a:['precio_final > 0','precio_final>0'], ci:true, hint:'Mayor que cero.'},
          {a:['UNIQUE'], ci:true, hint:'Esto convierte la 1:N en 1:1.'},
          {a:['dni_cliente'], ci:true},
          {a:['vendedores'], ci:true}] }
    ]
  },

  /* ───────────────────────── ETAPA 7 ───────────────────────── */
  {
    id: 'bd-7', title: 'Álgebra relacional y operaciones de conjuntos', level: 2,
    lesson: `
<table>
<tr><th>Operación</th><th>Símbolo</th><th>Qué hace</th><th>SQL</th></tr>
<tr><td>Selección</td><td>σ<sub>cond</sub>(R)</td><td>filtra <b>filas</b></td><td>WHERE</td></tr>
<tr><td>Proyección</td><td>π<sub>cols</sub>(R)</td><td>elige <b>columnas</b> (sin duplicados)</td><td>SELECT DISTINCT cols</td></tr>
<tr><td>Producto cartesiano</td><td>R × S</td><td>todas las combinaciones (|R|·|S| filas)</td><td>FROM R, S</td></tr>
<tr><td>Join natural / theta</td><td>R ⋈ S</td><td>combina filas que coinciden</td><td>JOIN ... ON</td></tr>
<tr><td>Unión</td><td>R ∪ S</td><td>filas en R o en S</td><td>UNION</td></tr>
<tr><td>Intersección</td><td>R ∩ S</td><td>filas en ambas</td><td>INTERSECT</td></tr>
<tr><td>Diferencia</td><td>R − S</td><td>filas en R que no están en S</td><td>EXCEPT</td></tr>
</table>
<p><b>Compatibilidad de unión</b> (para ∪, ∩, −): ambas relaciones deben tener la <b>misma cantidad de atributos</b> y <b>dominios compatibles</b> en el mismo orden.</p>
<p>La diferencia <b>no es conmutativa</b>: R − S ≠ S − R. La unión y la intersección sí.</p>`,
    exercises: [
      { id:'bd-7-01', type:'mc', q:'¿Qué zona representa la diferencia A − B?', viz:{kind:'venn', a:'A', b:'B', shade:'a-b'},
        options:[
          {t:'Lo sombreado: elementos de A que no están en B.', ok:true, why:'A − B quita de A todo lo que también está en B.'},
          {t:'Elementos que están en A y en B.', ok:false, why:'Eso es A ∩ B.'},
          {t:'Todos los elementos de A y de B.', ok:false, why:'Eso es A ∪ B.'},
          {t:'Elementos de B que no están en A.', ok:false, why:'Eso es B − A.'}] },
      { id:'bd-7-02', type:'steps',
        q:`<p>CURSA_PRG = {1001, 1003, 1005} (legajos en Programación 1). CURSA_PYE = {1001, 1003}.</p>`,
        viz:{kind:'venn', a:'PRG', b:'PYE', shade:'inter'},
        steps:[
          {q:'¿Cuántos legajos tiene PRG ∪ PYE?', a:3, tol:0, explain:'{1001, 1003, 1005}: la unión no repite.'},
          {q:'¿Cuántos legajos tiene PRG ∩ PYE?', a:2, tol:0, explain:'{1001, 1003}.'},
          {q:'¿Qué legajo queda en PRG − PYE?', a:1005, tol:0, explain:'Está en PRG y no en PYE.'},
          {q:'¿Cuántos tiene PYE − PRG?', a:0, tol:0, explain:'Todos los de PYE están en PRG: conjunto vacío.'}] },
      { id:'bd-7-03', type:'mc', q:'ALUMNOS(legajo, nombre, id_carrera) y MATERIAS(id_materia, codigo, nombre, anio). ¿Se puede hacer ALUMNOS ∪ MATERIAS?',
        options:[
          {t:'No: no son compatibles en unión (distinta cantidad de atributos y dominios).', ok:true, why:'3 atributos vs 4, y legajo vs id_materia, etc.'},
          {t:'Sí, siempre se puede unir cualquier par de tablas.', ok:false, why:'La unión exige compatibilidad.'},
          {t:'Sí, porque ambas tienen una columna nombre.', ok:false, why:'Tiene que coincidir toda la estructura.'},
          {t:'Sí, el resultado tiene 7 columnas.', ok:false, why:'Eso se parece más a un producto/join, no a una unión.'}] },
      { id:'bd-7-04', type:'match', q:'Uní cada consulta en lenguaje natural con su expresión de álgebra relacional.',
        pairs:[
          {l:'Alumnos de la carrera 1', r:'σ id_carrera=1 (ALUMNOS)'},
          {l:'Sólo apellido y nombre de todos los alumnos', r:'π apellido,nombre (ALUMNOS)'},
          {l:'Apellido de los alumnos de la carrera 1', r:'π apellido (σ id_carrera=1 (ALUMNOS))'},
          {l:'Alumnos con los datos de su carrera', r:'ALUMNOS ⋈ CARRERAS'},
          {l:'Legajos que nunca se inscribieron', r:'π legajo (ALUMNOS) − π legajo (INSCRIPCIONES)'}] },
      { id:'bd-7-05', type:'steps', q:'<p>R tiene 4 filas y 3 columnas. S tiene 5 filas y 2 columnas.</p>',
        steps:[
          {q:'¿Cuántas filas tiene R × S?', a:20, tol:0, explain:'4 · 5 = 20 combinaciones.'},
          {q:'¿Cuántas columnas tiene R × S?', a:5, tol:0, explain:'3 + 2.'},
          {q:'σ nunca puede devolver más filas que R. ¿Cuál es el máximo de filas de σ_cond(R)?', a:4, tol:0, explain:'La selección sólo filtra.'},
          {q:'Si R tiene 2 filas con el mismo valor en la columna A, ¿cuántas filas puede tener como mucho π_A(R)?', a:3, tol:0, explain:'La proyección elimina duplicados: de 4 filas con un valor repetido quedan como mucho 3.'}] },
      { id:'bd-7-06', type:'mc', q:'Resultado de σ <sub>nota ≥ 7</sub> (INSCRIPCIONES) sobre esta tabla:',
        viz:{kind:'rel', title:'INSCRIPCIONES', cols:['legajo','id_materia','nota'], rows:[[1001,1,8],[1001,4,7],[1003,1,4],[1004,6,10],[1004,5,5]]},
        options:[
          {t:'3 filas: (1001,1,8), (1001,4,7), (1004,6,10)', ok:true, why:'≥ incluye el 7.'},
          {t:'2 filas: (1001,1,8), (1004,6,10)', ok:false, why:'Olvidaste que ≥ 7 incluye al 7.'},
          {t:'Una columna con 8, 7, 10', ok:false, why:'σ no quita columnas; eso sería π después de σ.'},
          {t:'5 filas', ok:false, why:'σ filtra: las notas 4 y 5 no pasan.'}] },
      { id:'bd-7-07', type:'classify', q:'¿Qué operación de conjunto resuelve cada pregunta?',
        cats:['UNION (∪)','INTERSECT (∩)','EXCEPT (−)'],
        items:[
          {t:'Alumnos inscriptos en Programación 1 <b>y también</b> en PyE', c:1, why:'Están en ambos conjuntos.'},
          {t:'Alumnos inscriptos en Programación 1 <b>o</b> en PyE', c:0, why:'Están en alguno.'},
          {t:'Alumnos que <b>nunca</b> se inscribieron a nada', c:2, why:'Todos los alumnos menos los inscriptos.'},
          {t:'Productos que se vendieron pero <b>no</b> se compraron a proveedores', c:2, why:'Vendidos − comprados.'},
          {t:'Lista de mails de clientes y de proveedores para un newsletter', c:0, why:'Junta ambos sin repetir.'},
          {t:'Productos que se vendieron el lunes <b>y</b> el martes', c:1, why:'Están en las dos ventas.'}] },
      { id:'bd-7-08', type:'tf', q:'Marcá V o F.',
        statements:[
          {t:'R − S = S − R', ok:false, why:'La diferencia no es conmutativa.'},
          {t:'R ∪ S = S ∪ R', ok:true, why:'La unión es conmutativa.'},
          {t:'UNION en SQL elimina filas duplicadas; UNION ALL no.', ok:true, why:'Como en álgebra relacional, UNION trabaja con conjuntos.'},
          {t:'Un join es un producto cartesiano seguido de una selección.', ok:true, why:'R ⋈<sub>c</sub> S = σ<sub>c</sub>(R × S).'},
          {t:'π puede devolver más filas que la relación original.', ok:false, why:'Nunca: a lo sumo las mismas.'}] }
    ]
  },

  /* ───────────────────────── ETAPA 8 ───────────────────────── */
  {
    id: 'bd-8', title: 'Consultas SQL (se ejecutan de verdad)', level: 3,
    lesson: `
<p>Estas consultas corren en una base real dentro del navegador (SQLite) con el esquema del TP. Tu resultado se compara fila por fila con el esperado.</p>
${BD_ESQUEMA_HTML}
<pre class="code sql">SELECT columnas            -- qué muestro
FROM tabla t
JOIN otra o ON o.id = t.id  -- combino
WHERE condición             -- filtro filas
GROUP BY columna            -- agrupo
HAVING condición_de_grupo   -- filtro grupos
ORDER BY columna [DESC];    -- ordeno</pre>
<ul><li><code>= NULL</code> nunca es verdadero: usá <code>IS NULL</code>.</li>
<li><code>COUNT(*)</code> cuenta filas; <code>COUNT(col)</code> no cuenta los NULL.</li>
<li><code>WHERE</code> va antes de agrupar; <code>HAVING</code> después (puede usar AVG, COUNT...).</li>
<li>Los textos van entre comillas simples: <code>'APROBADO'</code>.</li></ul>`,
    exercises: [
      { id:'bd-8-01', type:'sql', q:'Listá <b>legajo, apellido y nombre</b> de los alumnos de la carrera 1, ordenados por apellido.',
        setup:BD_INSTITUTO, solution:`SELECT legajo, apellido, nombre FROM alumnos WHERE id_carrera = 1 ORDER BY apellido;`, ordered:true,
        hints:['WHERE id_carrera = 1','ORDER BY apellido al final'] },
      { id:'bd-8-02', type:'sql', q:'Listá <b>legajo y apellido</b> de los alumnos que <b>no tienen email</b>.',
        setup:BD_INSTITUTO, solution:`SELECT legajo, apellido FROM alumnos WHERE email IS NULL;`,
        hints:['El email faltante es NULL.','<code>email = NULL</code> no funciona nunca: usá <code>IS NULL</code>.'] },
      { id:'bd-8-03', type:'sql', q:'Mostrá el <b>apellido</b> de cada alumno junto al <b>nombre de su carrera</b>.',
        setup:BD_INSTITUTO, solution:`SELECT a.apellido, c.nombre FROM alumnos a JOIN carreras c ON c.id_carrera = a.id_carrera;`,
        hints:['Necesitás alumnos y carreras.','JOIN carreras c ON c.id_carrera = a.id_carrera'] },
      { id:'bd-8-04', type:'sql', q:'Listá <b>apellido del alumno, nombre de la materia y nota</b> de las inscripciones con estado <code>APROBADO</code>.',
        setup:BD_INSTITUTO, solution:`SELECT a.apellido, m.nombre, i.nota FROM inscripciones i JOIN alumnos a ON a.legajo = i.legajo JOIN materias m ON m.id_materia = i.id_materia WHERE i.estado = 'APROBADO';`,
        hints:['Tres tablas: inscripciones, alumnos, materias.','Dos JOIN, después WHERE i.estado = \'APROBADO\''] },
      { id:'bd-8-05', type:'sql', q:'¿Cuántos alumnos tiene cada carrera? Mostrá <b>nombre de la carrera y cantidad</b>.',
        setup:BD_INSTITUTO, solution:`SELECT c.nombre, COUNT(*) AS cantidad FROM carreras c JOIN alumnos a ON a.id_carrera = c.id_carrera GROUP BY c.id_carrera, c.nombre;`,
        hints:['JOIN carreras con alumnos.','GROUP BY c.nombre y COUNT(*)'] },
      { id:'bd-8-06', type:'sql', q:'Mostrá <b>nombre de cada materia y cantidad de inscripciones</b>, incluyendo las materias <b>sin inscriptos</b> (con 0).',
        setup:BD_INSTITUTO, solution:`SELECT m.nombre, COUNT(i.legajo) AS inscriptos FROM materias m LEFT JOIN inscripciones i ON i.id_materia = m.id_materia GROUP BY m.id_materia, m.nombre;`,
        hints:['Con JOIN común desaparecen las materias sin inscriptos: usá LEFT JOIN.','COUNT(i.legajo) cuenta 0 cuando no hay inscripción; COUNT(*) contaría 1.'] },
      { id:'bd-8-07', type:'sql', q:'Listá <b>legajo y promedio de nota</b> de los alumnos cuyo promedio (de las notas cargadas) sea <b>mayor o igual a 7</b>.',
        setup:BD_INSTITUTO, solution:`SELECT legajo, AVG(nota) AS promedio FROM inscripciones WHERE nota IS NOT NULL GROUP BY legajo HAVING AVG(nota) >= 7;`,
        hints:['GROUP BY legajo con AVG(nota).','La condición sobre el promedio va en HAVING, no en WHERE.'] },
      { id:'bd-8-08', type:'sql', q:'Con <b>UNION</b>: legajos de alumnos inscriptos en la materia 1 <b>o</b> en la materia 4.',
        setup:BD_INSTITUTO, solution:`SELECT legajo FROM inscripciones WHERE id_materia = 1 UNION SELECT legajo FROM inscripciones WHERE id_materia = 4;`,
        hints:['Dos SELECT de una sola columna (legajo) unidos con UNION.'] },
      { id:'bd-8-09', type:'sql', q:'Con <b>INTERSECT</b>: legajos de alumnos inscriptos en la materia 1 <b>y</b> en la materia 2.',
        setup:BD_INSTITUTO, solution:`SELECT legajo FROM inscripciones WHERE id_materia = 1 INTERSECT SELECT legajo FROM inscripciones WHERE id_materia = 2;`,
        hints:['<code>WHERE id_materia = 1 AND id_materia = 2</code> nunca da filas: una fila tiene una sola materia.','Usá dos SELECT con INTERSECT.'] },
      { id:'bd-8-10', type:'sql', q:'Con <b>EXCEPT</b>: legajos de alumnos que <b>nunca</b> se inscribieron a ninguna materia.',
        setup:BD_INSTITUTO, solution:`SELECT legajo FROM alumnos EXCEPT SELECT legajo FROM inscripciones;`,
        hints:['Todos los alumnos menos los que aparecen en inscripciones.'] },
      { id:'bd-8-11', type:'sql', q:'Listá <b>código y nombre</b> de las materias de 1er año de la carrera "Tecnicatura en Programación", ordenadas por código.',
        setup:BD_INSTITUTO, solution:`SELECT m.codigo, m.nombre FROM materias m JOIN carreras c ON c.id_carrera = m.id_carrera WHERE c.nombre = 'Tecnicatura en Programación' AND m.anio = 1 ORDER BY m.codigo;`, ordered:true,
        hints:['JOIN con carreras para filtrar por nombre.','Dos condiciones con AND.'] }
    ]
  },

  /* ───────────────────────── ETAPA 9 ───────────────────────── */
  {
    id: 'bd-9', title: 'Normalización', level: 3,
    lesson: `
<p><b>Dependencia funcional</b> X → Y: conociendo X se conoce un único Y (dni → nombre).</p>
<table>
<tr><th>Forma normal</th><th>Exige</th><th>Violación típica</th></tr>
<tr><td><b>1FN</b></td><td>Valores <b>atómicos</b>, sin grupos repetidos</td><td>telefonos = "2964-1, 2964-2"; columnas autor1, autor2, autor3</td></tr>
<tr><td><b>2FN</b></td><td>1FN + ningún atributo depende de <b>parte</b> de una PK compuesta</td><td>INSCRIPCION(<u>legajo, id_curso</u>, nota, nombre_alumno): nombre_alumno depende sólo de legajo</td></tr>
<tr><td><b>3FN</b></td><td>2FN + sin dependencias <b>transitivas</b> (no clave → no clave)</td><td>ALUMNO(<u>legajo</u>, id_carrera, nombre_carrera): id_carrera → nombre_carrera</td></tr>
</table>
<p>Se arregla <b>descomponiendo</b> la tabla: el atributo problemático se va a otra tabla junto con aquello de lo que depende. Si una tabla tiene PK de una sola columna, ya está en 2FN si está en 1FN.</p>`,
    exercises: [
      { id:'bd-9-01', type:'classify', q:'¿Qué forma normal viola cada tabla? (la primera que no cumple)',
        cats:['Viola 1FN','Viola 2FN','Viola 3FN','Está en 3FN'],
        items:[
          {t:'SOCIO(<u>dni</u>, nombre, telefonos) con "2964-111, 2964-222"', c:0, why:'Valor no atómico.'},
          {t:'DETALLE(<u>nro_pedido, codigo</u>, cantidad, nombre_producto)', c:1, why:'nombre_producto depende sólo de codigo (parte de la PK).'},
          {t:'EMPLEADO(<u>legajo</u>, nombre, id_depto, nombre_depto)', c:2, why:'legajo → id_depto → nombre_depto (transitiva).'},
          {t:'CURSO(<u>id_curso</u>, nombre, carga_horaria, id_profesor)', c:3, why:'Todo depende sólo de la PK.'},
          {t:'LIBRO(<u>isbn</u>, titulo, autor1, autor2, autor3)', c:0, why:'Grupo repetido.'},
          {t:'INSCRIPCION(<u>legajo, id_curso</u>, nota, nombre_curso)', c:1, why:'nombre_curso depende sólo de id_curso.'},
          {t:'VENTA(<u>nro_ticket</u>, fecha, dni_cliente, nombre_cliente)', c:2, why:'dni_cliente → nombre_cliente.'},
          {t:'INSCRIPCION(<u>legajo, id_curso</u>, fecha_inscripcion, nota_final)', c:3, why:'Ambos atributos dependen de la PK completa.'}] },
      { id:'bd-9-02', type:'mc', q:'PEDIDO_ITEM(<u>nro_pedido, codigo_prod</u>, cantidad, precio_vigente_prod, fecha_pedido). ¿Qué dependencias parciales hay?',
        options:[
          {t:'codigo_prod → precio_vigente_prod y nro_pedido → fecha_pedido', ok:true, why:'Cada una depende sólo de una parte de la PK compuesta.'},
          {t:'Ninguna, todo depende de la PK completa', ok:false, why:'fecha_pedido no cambia según el producto.'},
          {t:'cantidad → codigo_prod', ok:false, why:'La cantidad no determina el producto.'},
          {t:'Sólo nro_pedido → cantidad', ok:false, why:'La cantidad depende del par pedido–producto.'}] },
      { id:'bd-9-03', type:'steps', q:'<p>EMPLEADO(<u>legajo</u>, nombre, id_depto, nombre_depto, telefono_depto). Normalizá a 3FN.</p>',
        steps:[
          {q:'¿Está en 2FN?', choices:['Sí','No'], a:0, explain:'La PK es simple: no puede haber dependencias parciales.'},
          {q:'¿Qué atributo genera la dependencia transitiva?', choices:['legajo','nombre','id_depto','telefono_depto'], a:2, explain:'id_depto → nombre_depto, telefono_depto.'},
          {q:'¿En cuántas tablas queda?', a:2, tol:0, explain:'EMPLEADO(legajo, nombre, id_depto FK) y DEPARTAMENTO(id_depto, nombre_depto, telefono_depto).'},
          {q:'¿Qué columna queda como FK en EMPLEADO?', text:true, a:['id_depto'], explain:'Conecta con DEPARTAMENTO.'}] },
      { id:'bd-9-04', type:'mc', q:'¿Qué problema evita la normalización?',
        options:[
          {t:'Redundancia y anomalías de inserción, actualización y borrado.', ok:true, why:'Ej.: si el nombre del depto está en cada empleado, cambiarlo exige tocar muchas filas.'},
          {t:'Que las consultas usen JOIN.', ok:false, why:'Al contrario, normalizar suele requerir más JOIN.'},
          {t:'La necesidad de claves primarias.', ok:false, why:'Las PK siguen siendo necesarias.'},
          {t:'Que existan relaciones N:M.', ok:false, why:'Las N:M se resuelven con tablas intermedias, no desaparecen.'}] },
      { id:'bd-9-05', type:'tf', q:'Marcá V o F.',
        statements:[
          {t:'Toda tabla en 3FN está en 2FN.', ok:true, why:'Las formas normales son acumulativas.'},
          {t:'Una tabla con PK simple y valores atómicos está en 2FN.', ok:true, why:'No hay parte de la PK de la cual depender.'},
          {t:'Un atributo multivalorado bien transformado (tabla aparte) ayuda a cumplir 1FN.', ok:true, why:'Cada valor queda en su fila.'},
          {t:'Guardar precio_unitario en DETALLE_PEDIDO viola 3FN porque ya está en PRODUCTO.', ok:false, why:'No es redundante: es el precio histórico del momento, depende del par pedido–producto.'},
          {t:'Una dependencia transitiva es: PK → A → B, con A no clave.', ok:true, why:'Por eso B debe irse con A a otra tabla.'}] },
      { id:'bd-9-06', type:'mc', q:'VENTA(<u>nro_ticket</u>, fecha, dni_cliente, nombre_cliente, total). ¿Cómo queda en 3FN?',
        options:[
          {t:'VENTA(<u>nro_ticket</u>, fecha, dni_cliente FK, total) y CLIENTE(<u>dni_cliente</u>, nombre_cliente)', ok:true, why:'Se saca nombre_cliente junto con su determinante.'},
          {t:'VENTA(<u>nro_ticket</u>, fecha, total) y CLIENTE(<u>dni_cliente</u>, nombre_cliente)', ok:false, why:'Se perdió qué cliente hizo cada venta (falta la FK).'},
          {t:'Ya está en 3FN', ok:false, why:'dni_cliente → nombre_cliente es transitiva.'},
          {t:'VENTA(<u>nro_ticket, dni_cliente</u>, fecha, nombre_cliente, total)', ok:false, why:'Agrandar la PK no elimina la dependencia: la empeora.'}] }
    ]
  }

  ],
  exam: {
    title: 'Simulacro parcial (E-R y tablas)',
    minutes: 60,
    pick: 11,
    types: ['mc','er'],
    note: 'El parcial real dura 60 minutos: Parte A con 10 preguntas multiple choice (0,5 c/u, 5 puntos, 20 min) y Parte B con un caso práctico (5 puntos, 40 min): entidades y atributos con PK (1), DER con cardinalidades (2) y modelo de tablas con PK y FK (2).'
  }
});
