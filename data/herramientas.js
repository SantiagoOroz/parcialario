/* Etapas de herramientas: NetBeans (Prog II práctico), ERDplus y PostgreSQL/pgAdmin (Base de Datos) */
(function () {
  /* ================= NetBeans ================= */
  const nb = {
    id: 'p2p-nb',
    title: 'Herramienta: NetBeans',
    level: 1,
    tool: true,
    lesson: `
<p>En el parcial práctico no te toman "NetBeans", pero si no lo manejás rápido perdés media hora. Esta es la guía mínima.</p>
<h4>1. Crear el proyecto</h4>
<ul>
<li><b>File › New Project</b> (<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>N</kbd>) › <b>Java with Maven › Java Application</b> › Next. Ponés <b>Project Name</b> (sin espacios ni tildes, ej. <code>ProyHerenciaAgregacion</code>), <b>Project Location</b> y el <b>Package</b> (ej. <code>com.mycompany.proy</code>). Se crea el <code>pom.xml</code>.</li>
<li>Variante vieja (la que usaste en <i>Ejercicio2_GUI</i>): <b>Java with Ant › Java Application</b>. Se crean <code>build.xml</code> y la carpeta <code>nbproject</code>. Las dos sirven igual para el parcial.</li>
</ul>
<h4>2. Agregar clases y formularios</h4>
<ul>
<li>Clic derecho en el <b>paquete</b> (dentro de <i>Source Packages</i>) › <b>New › Java Class</b> para <code>Persona</code>, <code>Alumno</code>, <code>Institucion</code>.</li>
<li>Clic derecho en el paquete › <b>New › JFrame Form</b> para cada ventana (<code>FPrincipal</code>, <code>FAlumno</code>…). Si no aparece en la lista: <b>New › Other… › Swing GUI Forms › JFrame Form</b>.</li>
</ul>
<h4>3. Editor visual (Design)</h4>
<ul>
<li>Arriba del archivo: <b>Source</b> (código) / <b>Design</b> (visual) / History.</li>
<li><b>Palette</b> (derecha): arrastrás Label, Text Field, Button, Combo Box, Table, Spinner, Button Group…</li>
<li><b>Properties</b>: <code>text</code>, <code>model</code> (items de un combo, columnas de una tabla), <code>enabled</code>, <code>editable</code>, <code>font</code>, <code>buttonGroup</code> (para los radios).</li>
<li>Nombre de variable: pestaña <b>Code › Variable Name</b>, o clic derecho › <b>Change Variable Name…</b> (<code>txtNombre</code>, <code>btnAceptar</code>).</li>
<li><b>Doble clic en un botón</b> → crea <code>btnAceptarActionPerformed</code> y te lleva al código. Otros eventos: pestaña <b>Events</b> o clic derecho › Events › Mouse › mouseClicked.</li>
<li>Layout: clic derecho en el fondo › <b>Set Layout › Absolute Layout</b> (o dejás <i>Free Design</i>).</li>
<li>El bloque gris <b>Generated Code</b> está protegido: no se edita a mano. Lo cambiás desde Properties o con clic derecho › <b>Customize Code</b>. Tu código de inicio va en el constructor, después de <code>initComponents()</code>.</li>
</ul>
<h4>4. Atajos que te ahorran tiempo</h4>
<table><tr><th>Qué</th><th>Atajo</th></tr>
<tr><td>Insert Code (constructor, getters/setters, toString)</td><td><kbd>Alt</kbd>+<kbd>Insert</kbd></td></tr>
<tr><td>Autocompletar</td><td><kbd>Ctrl</kbd>+<kbd>Espacio</kbd></td></tr>
<tr><td><code>System.out.println()</code> / <code>main</code></td><td><code>sout</code> o <code>psvm</code> + <kbd>Tab</kbd></td></tr>
<tr><td>Arreglar imports</td><td><kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>I</kbd></td></tr>
<tr><td>Formatear (indentar)</td><td><kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>F</kbd></td></tr>
<tr><td>Comentar / descomentar</td><td><kbd>Ctrl</kbd>+<kbd>/</kbd></td></tr>
<tr><td>Refactor › Rename (cambia el nombre en todos lados)</td><td><kbd>Ctrl</kbd>+<kbd>R</kbd></td></tr>
<tr><td>Run Project / Run File</td><td><kbd>F6</kbd> / <kbd>Shift</kbd>+<kbd>F6</kbd></td></tr>
<tr><td>Clean and Build</td><td><kbd>Shift</kbd>+<kbd>F11</kbd></td></tr>
<tr><td>Debug / Step Over / Step Into</td><td><kbd>Ctrl</kbd>+<kbd>F5</kbd> / <kbd>F8</kbd> / <kbd>F7</kbd></td></tr></table>
<p><b>Refactor › Encapsulate Fields</b> hace los atributos <code>private</code> y genera get/set. Breakpoint: clic en el número de línea.</p>
<h4>5. Varios formularios</h4>
<pre class="code java">// en FPrincipal, botón Alumnos
FAlumno f = new FAlumno(institucion);   // le paso el mismo objeto
f.setVisible(true);</pre>
<p>En los formularios secundarios poné <code>defaultCloseOperation = DISPOSE</code>: así cerrar esa ventana no cierra todo el programa (<code>EXIT_ON_CLOSE</code> sí lo cierra).</p>
<h4>6. Abrir y entregar</h4>
<ul><li>ZIP del profe: <b>File › Import Project › From ZIP…</b>, o lo descomprimís y usás <b>File › Open Project</b>.</li>
<li>Entregar: <b>File › Export Project › To ZIP…</b></li>
<li>Main class: clic derecho en el proyecto › <b>Properties › Run › Main Class</b>.</li></ul>
<h4>Errores típicos</h4>
<ul><li><b>"No main classes found"</b>: ningún archivo tiene <code>main</code> o no está elegida la Main Class.</li>
<li><b>"cannot find symbol"</b>: falta un import (<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>I</kbd>) o escribiste mal el nombre.</li>
<li>Tildes o espacios en el nombre del proyecto o del paquete traen problemas: evitalos.</li></ul>`,
    exercises: [
      { id: 'p2p-nb-01', type: 'ui', screen: 'netbeans', q: 'Querés crear un proyecto nuevo. ¿Dónde hacés clic en la barra de herramientas?', spot: 't-newproj', hints: ['Es el ícono de la carpeta con algo nuevo, no el de "archivo nuevo".'], explain: 'New Project (<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>N</kbd>), y después Java with Maven › Java Application.' },
      { id: 'p2p-nb-02', type: 'ui', screen: 'netbeans', q: 'Tenés que crear la clase <code>Docente</code>. ¿En qué nodo del árbol hacés clic derecho para hacer New › Java Class?', spot: 'n-pkg', hints: ['Las clases van dentro de un paquete, no sueltas en el proyecto.'], explain: 'Clic derecho en el <b>paquete</b> › New › Java Class. Así la clase queda en el mismo paquete que las demás.' },
      { id: 'p2p-nb-03', type: 'ui', screen: 'netbeans', q: 'Estás viendo el código de <code>FAlumno</code> y querés volver al editor visual. Hacé clic.', spot: 'e-design', explain: 'Las pestañas <b>Source</b> y <b>Design</b> alternan entre el código y el editor visual.' },
      { id: 'p2p-nb-04', type: 'ui', screen: 'netbeans', q: 'Necesitás agregar una tabla al formulario. ¿De dónde la arrastrás?', spot: 'pl-table', explain: 'Desde la <b>Palette › Swing Controls › Table</b>. NetBeans la pone dentro de un JScrollPane automáticamente.' },
      { id: 'p2p-nb-05', type: 'ui', screen: 'netbeans', q: 'Querés cambiar el texto que muestra el botón seleccionado. Hacé clic en la propiedad correcta.', spot: 'pr-text', explain: 'La propiedad <code>text</code> es lo que se ve; el nombre de la variable se cambia en la pestaña Code.' },
      { id: 'p2p-nb-06', type: 'ui', screen: 'netbeans', q: 'Querés renombrar la variable del botón a <code>btnAceptar</code>. Primero abrí la pestaña adecuada de Properties.', spot: 'pr-tab-code', hints: ['No es "text": eso es lo que se ve en pantalla.'], explain: 'Pestaña <b>Code › Variable Name</b> (o clic derecho en el componente › Change Variable Name…).' },
      { id: 'p2p-nb-07', type: 'ui', screen: 'netbeans', q: 'Querés escribir qué pasa al apretar Aceptar. ¿Dónde hacés doble clic?', spot: 'c-btn', explain: 'Doble clic en el botón en Design genera <code>btnAceptarActionPerformed</code> y te lleva a ese método.' },
      { id: 'p2p-nb-08', type: 'ui', screen: 'netbeans', q: 'Cambiaste el nombre de la clase <code>Persona</code> y querés que se actualice en todo el proyecto. Primero seleccioná la clase en el árbol y después el menú correcto.', spots: ['n-persona', 'm-refactor'], explain: '<b>Refactor › Rename</b> (<kbd>Ctrl</kbd>+<kbd>R</kbd>) cambia el nombre del archivo, de la clase y de todos los usos. Renombrar a mano rompe referencias.' },
      { id: 'p2p-nb-09', type: 'ui', screen: 'netbeans', q: 'Vas a entregar: compilá limpio el proyecto y después ejecutalo.', spots: ['t-build', 't-run'], explain: 'Clean and Build (<kbd>Shift</kbd>+<kbd>F11</kbd>) borra lo compilado y recompila; Run (<kbd>F6</kbd>) ejecuta la Main Class.' },
      { id: 'p2p-nb-10', type: 'ui', screen: 'netbeans', q: 'Un <code>System.out.println</code> no aparece en ninguna ventana del form. ¿Dónde se ve?', spot: 'o-output', explain: 'La consola de NetBeans es la ventana <b>Output</b>. Ahí salen los println y los errores de ejecución (stack trace).' },
      { id: 'p2p-nb-11', type: 'ui', screen: 'netbeans', q: 'Querés cambiar el layout del formulario a Absolute Layout. ¿Sobre qué hacés clic derecho?', spot: 'e-frame', explain: 'Clic derecho sobre el fondo del JFrame › Set Layout › Absolute Layout.' },
      { id: 'p2p-nb-12', type: 'ui', screen: 'netbeans', q: 'Los radios Sí/No se pueden marcar los dos a la vez. ¿Qué componente de la Palette falta?', spot: 'pl-group', explain: 'Arrastrás un <b>Button Group</b> y en cada JRadioButton ponés la propiedad <code>buttonGroup</code> con ese grupo.' },
      { id: 'p2p-nb-13', type: 'order', lang: 'plain', q: 'Ordená los pasos para crear un proyecto Maven con un formulario.', lines: ['File > New Project', 'Java with Maven > Java Application > Next', 'Project Name, Location y Package > Finish', 'Clic derecho en el paquete > New > JFrame Form', 'Nombre del form (FPrincipal) > Finish'], distractors: ['File > Export Project > To ZIP'] },
      { id: 'p2p-nb-14', type: 'match', q: 'Uní cada atajo con lo que hace.', pairs: [{ l: '<kbd>Alt</kbd>+<kbd>Insert</kbd>', r: 'Insert Code: constructor, getters/setters, toString' }, { l: '<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>I</kbd>', r: 'Fix Imports' }, { l: '<kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>F</kbd>', r: 'Formatear el código' }, { l: '<kbd>Ctrl</kbd>+<kbd>R</kbd>', r: 'Refactor › Rename' }, { l: '<kbd>F6</kbd>', r: 'Run Project' }, { l: '<kbd>Shift</kbd>+<kbd>F11</kbd>', r: 'Clean and Build' }, { l: '<code>sout</code> + <kbd>Tab</kbd>', r: 'Escribe System.out.println()' }] },
      { id: 'p2p-nb-15', type: 'mc', q: 'Abrís <code>FAlumno</code> desde <code>FPrincipal</code>, y al cerrar FAlumno se cierra todo el programa. ¿Qué cambiás?', options: [{ t: '<code>defaultCloseOperation</code> de FAlumno a <code>DISPOSE</code>', ok: true, why: 'DISPOSE libera solo esa ventana; EXIT_ON_CLOSE termina la aplicación.' }, { t: 'Poner <code>System.exit(0)</code> en FPrincipal', ok: false, why: 'Eso cierra todo a propósito; es lo contrario.' }, { t: 'Borrar <code>initComponents()</code>', ok: false, why: 'Sin initComponents el formulario queda vacío.' }, { t: 'Editar el bloque Generated Code a mano', ok: false, why: 'Ese bloque está protegido; se cambia desde Properties.' }] },
      { id: 'p2p-nb-16', type: 'classify', q: '¿Qué significa cada error o síntoma?', cats: ['Falta import o nombre mal escrito', 'No hay Main Class', 'Falta ButtonGroup', 'Se editó/rompió el código generado'], items: [{ t: '"cannot find symbol: class ArrayList"', c: 0, why: 'Falta <code>import java.util.ArrayList;</code> (<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>I</kbd>).' }, { t: '"No main classes found" al apretar F6', c: 1, why: 'Elegí la Main Class en Properties › Run, o creá un JFrame Form (trae main).' }, { t: 'Se pueden marcar todos los radio buttons', c: 2, why: 'Cada grupo de opciones necesita su ButtonGroup.' }, { t: 'Al volver a Design desaparecen cambios que escribiste en initComponents', c: 3, why: 'NetBeans regenera ese bloque; usá Properties o Customize Code.' }] },
      { id: 'p2p-nb-17', type: 'fill', lang: 'java', q: 'Completá el botón de FPrincipal que abre el formulario de alumnos pasándole la institución.', code: 'private void btnAlumnosActionPerformed(java.awt.event.ActionEvent evt) {\n    FAlumno f = [[0]] FAlumno(institucion);\n    f.[[1]](true);\n}', blanks: [{ a: ['new'], hint: 'Crear un objeto.' }, { a: ['setVisible'], hint: 'Un JFrame arranca oculto.' }] }
    ]
  };

  /* ================= ERDplus ================= */
  const erp = {
    id: 'bd-erp',
    title: 'Herramienta: ERDplus',
    level: 1,
    tool: true,
    lesson: `
<p>ERDplus (erdplus.com) es donde dibujás el DER que entregás. Los nombres de los botones pueden cambiar un poco según la versión, pero las ideas son estas.</p>
<h4>Crear y dibujar</h4>
<ul><li>Creás un diagrama nuevo de tipo <b>ER Diagram</b>.</li>
<li>Herramientas: <b>Entity</b> (rectángulo), <b>Attribute</b> (elipse), <b>Relationship</b> (rombo) y <b>Connect</b> (línea para unir). Con Select movés y editás.</li>
<li>Cada atributo se conecta a <i>su</i> entidad. Los atributos de una relación (ej. <code>nota_final</code>) se conectan al <b>rombo</b>.</li></ul>
<h4>Propiedades del atributo</h4>
<table><tr><th>Casilla</th><th>Se dibuja</th><th>Cuándo</th></tr>
<tr><td>Primary Key</td><td>subrayado</td><td>identificador (dni, isbn)</td></tr>
<tr><td>Multivalued</td><td>doble elipse</td><td>varios valores (teléfonos)</td></tr>
<tr><td>Derived</td><td>elipse punteada</td><td>se calcula (edad)</td></tr>
<tr><td>Composite</td><td>elipse con sub-elipses</td><td>se divide (nombre → nombre + apellido)</td></tr>
<tr><td>Optional / Unique</td><td>—</td><td>puede quedar vacío / no se repite</td></tr></table>
<h4>Entidad débil</h4>
<p>Entity type <b>Weak</b> (doble rectángulo) y la relación con su dueña marcada como <b>Identifying</b> (doble rombo). La clave parcial se marca como clave.</p>
<h4>Cardinalidad en ERDplus: Max y Min de cada lado</h4>
<p>En cada extremo de la relación elegís <b>Max</b> (One / Many) y <b>Min</b> (Optional / Mandatory). Así lo guarda tu archivo <code>.erdplus</code>: <code>maxCardinality</code> y <code>minCardinality</code>.</p>
<ul><li>Max = cardinalidad (1 o N). Min = participación: <b>Mandatory = total</b>, <b>Optional = parcial</b>.</li>
<li>Ojo: el valor que ponés en el lado de una entidad responde a "¿con cuántos de <i>esta</i> entidad se relaciona <i>la otra</i>?". En "cada curso tiene un profesor obligatorio", del lado PROFESOR va <b>One / Mandatory</b>, y del lado CURSO va <b>Many</b> (un profesor dicta muchos cursos) con <b>Optional</b> (puede no dictar ninguno).</li></ul>
<h4>Después del dibujo</h4>
<ul><li><b>Convert to Relational Schema</b>: genera las tablas. Te sirve para verificar dónde quedan las FK.</li>
<li><b>Generate SQL</b>: genera un CREATE TABLE de base (después lo ajustás a PostgreSQL).</li>
<li><b>Export Image</b>: PNG para entregar. Guardá también el diagrama (descarga <code>.erdplus</code>).</li></ul>`,
    exercises: [
      { id: 'bd-erp-01', type: 'ui', screen: 'erdplus', q: 'Querés agregar la entidad LIBRO. ¿Qué herramienta elegís?', spot: 't-entity', explain: 'Entity dibuja el rectángulo de una entidad.' },
      { id: 'bd-erp-02', type: 'ui', screen: 'erdplus', q: 'Necesitás dibujar la relación "presta" entre dos entidades.', spot: 't-rel', explain: 'Relationship dibuja el rombo; después lo unís a cada entidad con Connect.' },
      { id: 'bd-erp-03', type: 'ui', screen: 'erdplus', q: 'Dibujaste el rombo. ¿Con qué lo unís a las entidades?', spot: 't-connect', explain: 'Connect traza las líneas entre elementos.' },
      { id: 'bd-erp-04', type: 'ui', screen: 'erdplus', q: 'Seleccionaste el atributo <code>dni</code>. Marcalo como clave primaria.', spot: 'pp-pk', explain: 'Primary Key lo subraya en el diagrama.' },
      { id: 'bd-erp-05', type: 'ui', screen: 'erdplus', q: 'Un socio puede tener varios teléfonos. Seleccioná el atributo y marcá la propiedad correcta.', spots: ['d-tel', 'pp-multi'], explain: 'Multivalued → doble elipse. Al pasar a tablas genera una tabla aparte.' },
      { id: 'bd-erp-06', type: 'ui', screen: 'erdplus', q: 'EJEMPLAR no se identifica sin su LIBRO. ¿Qué propiedad de la entidad cambiás?', spot: 'pp-weak', explain: 'Entity type: Weak (doble rectángulo). La relación con LIBRO va como Identifying.' },
      { id: 'bd-erp-07', type: 'ui', screen: 'erdplus', q: 'Seleccionaste el extremo de una relación. Indicá que la participación es obligatoria.', spot: 'pp-min', explain: 'Min = Mandatory equivale a participación total (línea doble en Chen).' },
      { id: 'bd-erp-08', type: 'ui', screen: 'erdplus', q: 'Terminaste el DER: comprobá cómo quedan las tablas y después exportá la imagen para entregar.', spots: ['m-convert', 'm-export'], explain: 'Convert to Relational Schema te deja ver las FK; Export Image genera el PNG.' },
      { id: 'bd-erp-09', type: 'steps', q: 'Enunciado: “Un profesor puede dictar varios cursos. Cada curso es dictado por un único profesor y obligatoriamente debe tener uno.” Configurá la relación <i>dicta</i> en ERDplus.', steps: [{ q: 'Extremo del lado PROFESOR · Max (¿cuántos profesores tiene un curso?)', choices: ['One', 'Many'], a: 0, explain: 'Cada curso tiene un único profesor.' }, { q: 'Extremo del lado PROFESOR · Min', choices: ['Optional', 'Mandatory'], a: 1, explain: '“Obligatoriamente debe tener uno”.' }, { q: 'Extremo del lado CURSO · Max (¿cuántos cursos dicta un profesor?)', choices: ['One', 'Many'], a: 1, explain: '“Puede dictar varios”.' }, { q: 'Extremo del lado CURSO · Min', choices: ['Optional', 'Mandatory'], a: 0, explain: '“Puede” → un profesor podría no dictar ninguno.' }] },
      { id: 'bd-erp-10', type: 'match', q: 'Uní cada propiedad de ERDplus con su dibujo en notación de Chen.', pairs: [{ l: 'Primary Key', r: 'Atributo subrayado' }, { l: 'Multivalued', r: 'Doble elipse' }, { l: 'Derived', r: 'Elipse punteada' }, { l: 'Weak entity', r: 'Doble rectángulo' }, { l: 'Identifying relationship', r: 'Doble rombo' }, { l: 'Min = Mandatory', r: 'Participación total (línea doble)' }] },
      { id: 'bd-erp-11', type: 'mc', q: 'En la inscripción N:M entre ESTUDIANTE y CURSO se guarda <code>nota_final</code>. ¿A qué conectás ese atributo en ERDplus?', options: [{ t: 'Al rombo de la relación', ok: true, why: 'Depende del par estudiante-curso: es atributo de la relación.' }, { t: 'A ESTUDIANTE', ok: false, why: 'Un estudiante tiene una nota distinta en cada curso.' }, { t: 'A CURSO', ok: false, why: 'Un curso tiene muchas notas.' }, { t: 'A ninguno: se agrega recién en SQL', ok: false, why: 'Tiene que aparecer en el DER.' }] },
      { id: 'bd-erp-12', type: 'tf', q: 'Verdadero o falso sobre ERDplus.', statements: [{ t: 'Generate SQL produce un script que conviene revisar antes de usarlo en PostgreSQL.', ok: true, why: 'Los tipos y nombres de restricciones generalmente hay que ajustarlos.' }, { t: 'Export Image guarda el diagrama para seguir editándolo después.', ok: false, why: 'Solo genera un PNG; para editar guardás o descargás el diagrama.' }, { t: 'Max = Many en un extremo significa cardinalidad N.', ok: true, why: 'Max es la cardinalidad máxima.' }, { t: 'Min = Optional es participación total.', ok: false, why: 'Optional = parcial; Mandatory = total.' }] },
      { id: 'bd-erp-13', type: 'order', lang: 'plain', q: 'Ordená el flujo de trabajo para entregar el DER.', lines: ['Crear un diagrama nuevo de tipo ER', 'Agregar entidades y sus atributos', 'Marcar claves y propiedades (multivalorado, débil...)', 'Agregar relaciones y conectarlas', 'Configurar Max/Min de cada extremo', 'Convert to Relational Schema para revisar', 'Export Image y guardar el .erdplus'] }
    ]
  };

  /* ================= PostgreSQL / pgAdmin / psql ================= */
  const pg = {
    id: 'bd-pg',
    title: 'Herramienta: PostgreSQL y pgAdmin',
    level: 1,
    tool: true,
    lesson: `
<h4>Instalación (una vez)</h4>
<p>El instalador de PostgreSQL trae pgAdmin y psql. Te pide la <b>contraseña del usuario <code>postgres</code></b> (anotala) y el puerto (<b>5432</b>).</p>
<h4>pgAdmin</h4>
<ul><li><b>Object Explorer</b> (izquierda): Servers › PostgreSQL › Databases › <i>tu base</i> › Schemas › public › Tables.</li>
<li>Crear base: clic derecho en <b>Databases › Create › Database…</b></li>
<li><b>Query Tool</b>: clic derecho en tu base › Query Tool (o el botón SQL). Fijate en la pestaña a qué base está conectado.</li>
<li><b>Execute</b> <kbd>F5</kbd>: corre todo, o <b>solo lo seleccionado</b> si marcaste un fragmento.</li>
<li>Resultados: <b>Data Output</b> (filas de un SELECT) y <b>Messages</b> (errores, “Query returned successfully”).</li>
<li>Creaste tablas y no aparecen: clic derecho en Tables › <b>Refresh</b>.</li>
<li>Ver datos: clic derecho en una tabla › <b>View/Edit Data</b>. Las restricciones están en <b>Constraints</b>.</li>
<li>Abrir y guardar tu <code>.sql</code> con los botones del Query Tool. Copia de seguridad: clic derecho › Backup / Restore.</li></ul>
<h4>psql (consola)</h4>
<table><tr><th>Comando</th><th>Hace</th></tr>
<tr><td><code>psql -U postgres</code></td><td>entrar como postgres</td></tr>
<tr><td><code>psql -U postgres -f tp_ddl.sql</code></td><td>ejecutar un archivo completo</td></tr>
<tr><td><code>\\l</code></td><td>listar bases</td></tr>
<tr><td><code>\\c instituto</code></td><td>conectarse a una base</td></tr>
<tr><td><code>\\dt</code></td><td>listar tablas</td></tr>
<tr><td><code>\\d alumnos</code></td><td>estructura de una tabla (columnas, PK, FK, checks)</td></tr>
<tr><td><code>\\i archivo.sql</code></td><td>ejecutar un archivo desde dentro de psql</td></tr>
<tr><td><code>\\q</code></td><td>salir</td></tr></table>
<p>Los comandos con <code>\\</code> son de psql, no de SQL: no llevan <code>;</code> y no funcionan en pgAdmin.</p>
<h4>Errores típicos</h4>
<ul><li><code>database "x" does not exist</code>: no la creaste o estás en otra base.</li>
<li><code>relation "alumnos" already exists</code>: ejecutaste dos veces el script. Usá <code>DROP TABLE IF EXISTS</code> al principio.</li>
<li><code>password authentication failed</code>: contraseña de postgres incorrecta.</li>
<li>No podés hacer <code>DROP DATABASE instituto</code> estando conectado a ella: conectate a <code>postgres</code> primero.</li>
<li><code>"Alumnos"</code> con comillas dobles distingue mayúsculas; sin comillas todo se pasa a minúsculas. Usá siempre minúsculas.</li>
<li>Olvidarte el <code>;</code> junta dos sentencias en una y da error de sintaxis.</li></ul>`,
    exercises: [
      { id: 'bd-pg-01', type: 'ui', screen: 'pgadmin', q: 'Querés crear la base <code>instituto</code>. ¿En qué nodo hacés clic derecho (Create › Database)?', spot: 'n-dbs', explain: 'Databases › Create › Database…' },
      { id: 'bd-pg-02', type: 'ui', screen: 'pgadmin', q: 'Seleccioná la base instituto y abrí el editor SQL.', spots: ['n-db', 't-query'], explain: 'El Query Tool queda conectado a la base que tenías seleccionada.' },
      { id: 'bd-pg-03', type: 'ui', screen: 'pgadmin', q: 'Escribiste el CREATE TABLE. Ejecutalo.', spot: 'q-exec', explain: 'Execute (<kbd>F5</kbd>). Si seleccionás un fragmento, corre solo ese fragmento.' },
      { id: 'bd-pg-04', type: 'ui', screen: 'pgadmin', q: 'El CREATE TABLE salió bien pero la tabla no aparece en el árbol. ¿Dónde hacés clic derecho para refrescar?', spot: 'n-tables', explain: 'Tables › Refresh. El árbol no se actualiza solo.' },
      { id: 'bd-pg-05', type: 'ui', screen: 'pgadmin', q: 'Una sentencia falló y querés leer el mensaje de error. ¿Qué pestaña mirás?', spot: 'q-msg', explain: 'Messages muestra errores y avisos; Data Output muestra filas.' },
      { id: 'bd-pg-06', type: 'ui', screen: 'pgadmin', q: 'Querés revisar si la FK y el CHECK de <code>alumnos</code> quedaron creados.', spot: 'n-cons', explain: 'alumnos › Constraints lista PK, FK, UNIQUE y CHECK con sus nombres (pk_, fk_, uq_, ck_).' },
      { id: 'bd-pg-07', type: 'ui', screen: 'pgadmin', q: 'Querés abrir tu archivo <code>tp_ddl.sql</code> en el Query Tool.', spot: 'q-open', explain: 'Open File carga el .sql en el editor.' },
      { id: 'bd-pg-08', type: 'ui', screen: 'pgadmin', q: 'Hiciste un SELECT. ¿Dónde ves las filas?', spot: 'q-data', explain: 'Data Output.' },
      { id: 'bd-pg-09', type: 'match', q: 'Uní cada comando de psql con lo que hace.', pairs: [{ l: '<code>\\l</code>', r: 'Listar bases de datos' }, { l: '<code>\\c instituto</code>', r: 'Conectarse a la base instituto' }, { l: '<code>\\dt</code>', r: 'Listar tablas' }, { l: '<code>\\d alumnos</code>', r: 'Ver estructura y restricciones de alumnos' }, { l: '<code>\\i tp.sql</code>', r: 'Ejecutar un archivo' }, { l: '<code>\\q</code>', r: 'Salir de psql' }] },
      { id: 'bd-pg-10', type: 'fill', lang: 'plain', q: 'Completá: ejecutar el archivo completo desde la terminal de Windows como usuario postgres.', code: 'psql [[0]] postgres [[1]] tp_ddl.sql', blanks: [{ a: ['-U'], hint: 'Opción del usuario.' }, { a: ['-f'], hint: 'Opción de archivo (file).' }] },
      { id: 'bd-pg-11', type: 'classify', q: '¿Qué solución corresponde a cada error?', cats: ['DROP ... IF EXISTS al inicio', 'Conectarse a otra base primero', 'Revisar la contraseña de postgres', 'Crear la base o conectarse a la correcta'], items: [{ t: 'ERROR: relation "carreras" already exists', c: 0, why: 'El script se ejecutó dos veces.' }, { t: 'ERROR: cannot drop the currently open database', c: 1, why: 'Conectate a <code>postgres</code> (<code>\\c postgres</code>) y después hacé el DROP.' }, { t: 'FATAL: password authentication failed for user "postgres"', c: 2, why: 'Es la contraseña que pusiste al instalar.' }, { t: 'FATAL: database "instituto" does not exist', c: 3, why: 'Hacé CREATE DATABASE instituto o revisá el nombre.' }] },
      { id: 'bd-pg-12', type: 'mc', q: 'Creaste <code>CREATE TABLE "Alumnos" (...)</code> y ahora <code>SELECT * FROM alumnos;</code> dice que no existe. ¿Por qué?', options: [{ t: 'Con comillas dobles el nombre distingue mayúsculas: la tabla se llama exactamente "Alumnos"', ok: true, why: 'Sin comillas PostgreSQL pasa todo a minúsculas. Usá nombres en minúscula y sin comillas.' }, { t: 'Falta el punto y coma en el CREATE', ok: false, why: 'Si se creó, la sentencia estaba bien.' }, { t: 'Hay que hacer Refresh', ok: false, why: 'Refresh solo actualiza el árbol de pgAdmin, no afecta al SQL.' }, { t: 'SELECT no funciona en el Query Tool', ok: false, why: 'Claro que funciona.' }] },
      { id: 'bd-pg-13', type: 'tf', q: 'Verdadero o falso.', statements: [{ t: '<code>\\dt</code> funciona en el Query Tool de pgAdmin.', ok: false, why: 'Los comandos con barra son de psql.' }, { t: 'El puerto por defecto de PostgreSQL es 5432.', ok: true, why: 'Sí.' }, { t: 'En pgAdmin, F5 con un fragmento seleccionado ejecuta solo ese fragmento.', ok: true, why: 'Útil para probar un INSERT que debe fallar.' }, { t: 'Los comandos de psql como <code>\\c</code> terminan con <code>;</code>.', ok: false, why: 'No llevan punto y coma.' }] },
      { id: 'bd-pg-14', type: 'order', lang: 'plain', q: 'Ordená el trabajo del TP DDL en pgAdmin.', lines: ['Conectarse al servidor con la contraseña de postgres', 'Databases > Create > Database (instituto)', 'Abrir Query Tool sobre instituto', 'Open File: tp_ddl.sql', 'Execute (F5) y revisar Messages', 'Tables > Refresh y revisar Constraints'], distractors: ['DROP DATABASE instituto estando conectado a ella'] }
    ]
  };

  UTN.addStages('p2p', 0, [nb]);
  UTN.addStages('bd', 5, [erp]);
  UTN.addStages('bd', 6, [pg]);
})();
