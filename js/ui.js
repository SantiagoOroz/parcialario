/* Maquetas de programas (NetBeans, pgAdmin, ERDplus) y ejercicio tipo 'ui': hacer clic en el lugar correcto.
   Cada zona clickeable tiene data-spot="id" y data-name="nombre visible" */
(function () {
  const UTN = window.UTN,
    esc = UTN.esc;
  const S = (id, name, html, cls) => `<span class="ui-s ${cls || ''}" data-spot="${id}" data-name="${esc(name)}" tabindex="0" role="button">${html}</span>`;

  const SCREENS = {
    netbeans: () => `<div class="ui-win nb">
      <div class="ui-title">Apache NetBeans IDE · ProyHerenciaAgregacion</div>
      <div class="ui-menu">${[
        ['m-file', 'File'], ['m-edit', 'Edit'], ['m-view', 'View'], ['m-navigate', 'Navigate'], ['m-source', 'Source'], ['m-refactor', 'Refactor'], ['m-run', 'Run'], ['m-debug', 'Debug'], ['m-tools', 'Tools'], ['m-window', 'Window']
      ].map(([i, n]) => S(i, 'Menú ' + n, n)).join('')}</div>
      <div class="ui-tool">${S('t-newfile', 'New File (Ctrl+N)', '📄')}${S('t-newproj', 'New Project (Ctrl+Shift+N)', '🗂️')}${S('t-open', 'Open Project', '📂')}${S('t-save', 'Save All (Ctrl+Shift+S)', '💾')}<i class="sep"></i>${S('t-build', 'Clean and Build (Shift+F11)', '🔨🧹')}${S('t-run', 'Run Project (F6)', '▶', 'run')}${S('t-debug', 'Debug Project (Ctrl+F5)', '🐞')}</div>
      <div class="ui-body nb-grid">
        <div class="ui-pane"><div class="ui-ph">${S('p-projects', 'Pestaña Projects', 'Projects')} ${S('p-files', 'Pestaña Files', 'Files')} ${S('p-services', 'Pestaña Services', 'Services')}</div>
          <ul class="ui-tree">
            <li>${S('n-project', 'Nodo del proyecto (clic derecho: Run, Clean and Build, Properties, Set as Main Project)', '☕ ProyHerenciaAgregacion')}
              <ul><li>${S('n-src', 'Source Packages', '📁 Source Packages')}
                <ul><li>${S('n-pkg', 'Paquete (clic derecho → New → Java Class / JFrame Form)', '📦 com.mycompany.proy')}
                  <ul><li>${S('n-persona', 'Persona.java', '☕ Persona.java')}</li><li>${S('n-alumno', 'Alumno.java', '☕ Alumno.java')}</li><li>${S('n-inst', 'Institucion.java', '☕ Institucion.java')}</li><li>${S('n-form', 'FAlumno.java (JFrame Form)', '🪟 FAlumno.java')}</li></ul></li></ul></li>
                <li>${S('n-test', 'Test Packages', '📁 Test Packages')}</li>
                <li>${S('n-deps', 'Dependencies / Libraries', '📚 Dependencies')}</li>
                <li>${S('n-pom', 'pom.xml (configuración Maven)', '⚙️ pom.xml')}</li></ul></li></ul>
          <div class="ui-ph">${S('p-navigator', 'Navigator (lista de componentes y métodos del archivo)', 'Navigator')}</div>
        </div>
        <div class="ui-pane main"><div class="ui-tabs">${S('e-tab', 'Pestaña del archivo abierto', 'FAlumno.java ✕')}</div>
          <div class="ui-tabs sub">${S('e-source', 'Vista Source (código)', 'Source')}${S('e-design', 'Vista Design (editor visual)', 'Design', 'on')}${S('e-history', 'History', 'History')}</div>
          <div class="nb-canvas">${S('e-frame', 'El JFrame (clic derecho: Set Layout, Properties, Events)', `<span class="nb-form"><b>Registro de Alumno</b><span>Nombre: ${S('c-txt', 'JTextField txtNombre', '<i class="fld"></i>')}</span><span>${S('c-btn', 'JButton btnAceptar (doble clic → evento actionPerformed)', '<i class="bt">Aceptar</i>')} ${S('c-cmb', 'JComboBox cmbCarrera', '<i class="fld">Carrera ▾</i>')}</span>${S('c-tbl', 'JTable tblAlumnos (dentro de un JScrollPane)', '<i class="tb">Legajo | Nombre | DNI</i>')}</span>`)}</div>
          <div class="ui-ph">${S('o-output', 'Ventana Output (consola: println y errores de ejecución)', 'Output – Run (FAlumno)')}</div>
          <pre class="ui-out">BUILD SUCCESS</pre>
        </div>
        <div class="ui-pane"><div class="ui-ph">${S('r-palette', 'Palette (componentes para arrastrar)', 'Palette')}</div>
          <div class="ui-pal"><small>Swing Containers</small>${S('pl-panel', 'Panel (JPanel)', 'Panel')}${S('pl-scroll', 'Scroll Pane', 'Scroll Pane')}<small>Swing Controls</small>${S('pl-label', 'Label (JLabel)', 'Label')}${S('pl-button', 'Button (JButton)', 'Button')}${S('pl-text', 'Text Field (JTextField)', 'Text Field')}${S('pl-check', 'Check Box', 'Check Box')}${S('pl-radio', 'Radio Button', 'Radio Button')}${S('pl-group', 'Button Group', 'Button Group')}${S('pl-combo', 'Combo Box', 'Combo Box')}${S('pl-list', 'List (JList)', 'List')}${S('pl-table', 'Table (JTable)', 'Table')}${S('pl-spinner', 'Spinner', 'Spinner')}${S('pl-area', 'Text Area', 'Text Area')}</div>
          <div class="ui-ph">${S('r-props', 'Ventana Properties', 'btnAceptar [JButton] – Properties')}</div>
          <div class="ui-props"><div class="ui-ph sub">${S('pr-tab-props', 'Pestaña Properties', 'Properties')}${S('pr-tab-events', 'Pestaña Events', 'Events')}${S('pr-tab-code', 'Pestaña Code (Variable Name)', 'Code')}</div>
            ${[['pr-text', 'text', 'Aceptar'], ['pr-font', 'font', 'Segoe UI 12'], ['pr-enabled', 'enabled', '☑'], ['pr-model', 'model', '…'], ['pr-bg', 'background', '■'], ['pr-tooltip', 'toolTipText', '']].map(([i, k, v]) => S(i, 'Propiedad ' + k, `<b>${k}</b><em>${v}</em>`, 'row')).join('')}
          </div></div>
      </div></div>`,

    pgadmin: () => `<div class="ui-win pg">
      <div class="ui-title">pgAdmin 4</div>
      <div class="ui-menu">${[['m-object', 'Object'], ['m-tools', 'Tools'], ['m-help', 'Help']].map(([i, n]) => S(i, 'Menú ' + n, n)).join('')}</div>
      <div class="ui-body pg-grid">
        <div class="ui-pane"><div class="ui-ph">${S('p-browser', 'Panel Object Explorer (árbol)', 'Object Explorer')} ${S('t-query', 'Botón Query Tool (abre el editor SQL de la base seleccionada)', '🗒️ SQL')} ${S('t-refresh', 'Refresh (actualiza el árbol)', '⟳')}</div>
          <ul class="ui-tree">
            <li>${S('n-servers', 'Servers', '🖥️ Servers (1)')}<ul><li>${S('n-server', 'Servidor PostgreSQL 16 (pide la contraseña del usuario postgres)', '🐘 PostgreSQL 16')}
              <ul><li>${S('n-dbs', 'Databases (clic derecho → Create → Database…)', '🛢️ Databases (2)')}<ul>
                <li>${S('n-postgres', 'Base postgres (la de mantenimiento)', 'postgres')}</li>
                <li>${S('n-db', 'Base instituto (clic derecho: Query Tool, Refresh, Delete, Backup)', '🛢️ instituto')}<ul><li>${S('n-schemas', 'Schemas', 'Schemas (1)')}<ul><li>${S('n-public', 'Esquema public', 'public')}<ul>
                  <li>${S('n-tables', 'Tables (clic derecho → Refresh para ver tablas nuevas)', '📋 Tables (4)')}<ul>
                    <li>${S('n-alumnos', 'Tabla alumnos (clic derecho → View/Edit Data, Properties)', '▦ alumnos')}<ul><li>${S('n-cols', 'Columns', 'Columns')}</li><li>${S('n-cons', 'Constraints (PK, FK, UNIQUE, CHECK)', 'Constraints')}</li></ul></li>
                    <li>${S('n-carreras', 'Tabla carreras', '▦ carreras')}</li></ul></li></ul></li></ul></li></ul></li></ul></li>
                <li>${S('n-roles', 'Login/Group Roles (usuarios)', '👤 Login/Group Roles')}</li></ul></li></ul></li></ul>
        </div>
        <div class="ui-pane main"><div class="ui-tabs">${S('q-tab', 'Pestaña Query Tool: instituto/postgres@PostgreSQL 16', 'instituto/postgres@PostgreSQL 16 ✕')}</div>
          <div class="ui-tool">${S('q-open', 'Open File (abrir un .sql)', '📂')}${S('q-save', 'Save File', '💾')}<i class="sep"></i>${S('q-exec', 'Execute script (F5)', '▶', 'run')}${S('q-explain', 'Explain (F7)', 'E')}${S('q-cancel', 'Cancel query', '■')}${S('q-commit', 'Commit / Rollback (en modo transacción manual)', '✔/↶')}</div>
          ${S('q-editor', 'Editor SQL (seleccioná un fragmento y F5 ejecuta solo eso)', '<pre class="ui-sql">CREATE TABLE carreras (\n  id_carrera INTEGER GENERATED ALWAYS AS IDENTITY,\n  nombre VARCHAR(100) NOT NULL,\n  CONSTRAINT pk_carreras PRIMARY KEY (id_carrera)\n);\nSELECT * FROM carreras;</pre>', 'block')}
          <div class="ui-ph sub">${S('q-data', 'Pestaña Data Output (resultado del SELECT)', 'Data Output')}${S('q-msg', 'Pestaña Messages (errores y “Query returned successfully”)', 'Messages')}${S('q-notif', 'Notifications', 'Notifications')}</div>
          <pre class="ui-out">Query returned successfully in 52 msec.</pre>
        </div></div></div>`,

    erdplus: () => `<div class="ui-win erp">
      <div class="ui-title">ERDPlus · Biblioteca Almafuerte</div>
      <div class="ui-menu">${S('m-menu', 'Menú del diagrama (Convert to Relational Schema, Generate SQL, Export Image, Download)', '☰ Menu')}${S('m-convert', 'Convertir a esquema relacional', 'Convert to Relational Schema')}${S('m-sql', 'Generar script SQL', 'Generate SQL')}${S('m-export', 'Exportar imagen PNG', 'Export Image')}${S('m-save', 'Guardar / descargar el diagrama (.erdplus)', 'Save')}</div>
      <div class="ui-body erp-grid">
        <div class="ui-pane erp-tools">${S('t-select', 'Seleccionar / mover', '↖ Select')}${S('t-entity', 'Entity (rectángulo)', '▭ Entity')}${S('t-attr', 'Attribute (elipse)', '◯ Attribute')}${S('t-rel', 'Relationship (rombo)', '◇ Relationship')}${S('t-connect', 'Connect (unir elementos con una línea)', '╱ Connect')}${S('t-label', 'Label (texto libre)', 'T Label')}${S('t-delete', 'Delete', '🗑 Delete')}${S('t-undo', 'Undo', '↶ Undo')}</div>
        <div class="ui-pane main erp-canvas">
          ${S('d-socio', 'Entidad SOCIO', '<i class="ent">SOCIO</i>')}
          ${S('d-dni', 'Atributo dni (clave primaria → subrayado)', '<i class="att pk">dni</i>')}
          ${S('d-tel', 'Atributo teléfono (multivalorado → doble elipse)', '<i class="att mv">telefono</i>')}
          ${S('d-rel', 'Relación realiza', '<i class="rel">realiza</i>')}
          ${S('d-prest', 'Entidad PRESTAMO', '<i class="ent">PRESTAMO</i>')}
          ${S('d-ejemplar', 'Entidad débil EJEMPLAR (doble rectángulo)', '<i class="ent weak">EJEMPLAR</i>')}
          ${S('d-line', 'Línea de conexión (seleccionala para ver el lado de la relación)', '<i class="ln"></i>')}
        </div>
        <div class="ui-pane erp-props"><div class="ui-ph">${S('p-props', 'Panel de propiedades del elemento seleccionado', 'Propiedades: Attribute')}</div>
          ${S('pp-name', 'Nombre (label)', '<b>Name</b><em>dni</em>', 'row')}
          ${[['pp-pk', 'Primary Key'], ['pp-unique', 'Unique'], ['pp-multi', 'Multivalued'], ['pp-derived', 'Derived'], ['pp-comp', 'Composite'], ['pp-optional', 'Optional']].map(([i, n]) => S(i, 'Casilla ' + n, `<b>${n}</b><em>☐</em>`, 'row')).join('')}
          <div class="ui-ph sub">Relationship (por cada lado)</div>
          ${S('pp-max', 'Cardinalidad máxima: One / Many', '<b>Max</b><em>One ▾ | Many</em>', 'row')}
          ${S('pp-min', 'Participación (mínima): Optional / Mandatory', '<b>Min</b><em>Optional ▾ | Mandatory</em>', 'row')}
          ${S('pp-ident', 'Identifying (relación identificadora, doble rombo)', '<b>Identifying</b><em>☐</em>', 'row')}
          ${S('pp-weak', 'Tipo de entidad: Regular / Weak / Associative', '<b>Entity type</b><em>Regular ▾</em>', 'row')}
        </div></div></div>`
  };
  UTN.uiScreens = SCREENS; // otros módulos (cfsim.js) suman pantallas acá
  UTN.viz.screen = (name) => (SCREENS[name] ? SCREENS[name]() : '');

  /* ejercicio: clic en la(s) zona(s) correcta(s), en orden */
  UTN.renderers.ui = function (ex, el) {
    const seq = Array.isArray(ex.spots) ? ex.spots : [ex.spot];
    let k = 0,
      misses = 0,
      locked = false;
    const clicked = [];
    el.innerHTML = `<p class="note">${seq.length > 1 ? `Hacé los ${seq.length} clics en orden. ` : ''}Pasá el mouse para ver el nombre de cada parte.</p><div class="hscroll ui-wrap">${SCREENS[ex.screen]()}</div><div class="ui-fb" aria-live="polite"></div><ol class="ui-steps"></ol>`;
    const fb = el.querySelector('.ui-fb'),
      steps = el.querySelector('.ui-steps');
    const scr = el.querySelector('.ui-win');
    scr.querySelectorAll('.ui-s').forEach((s) => (s.title = s.dataset.name));
    const act = (s) => {
      if (locked) return;
      const id = s.dataset.spot;
      const want = seq[k];
      if (id === want) {
        s.classList.add('hit');
        clicked.push(id);
        steps.insertAdjacentHTML('beforeend', `<li class="okl">✓ ${esc(s.dataset.name)}</li>`);
        k++;
        fb.innerHTML = k < seq.length ? '<span class="okl">Bien. Seguí con el próximo paso.</span>' : '<span class="okl">✓ Secuencia completa.</span>';
      } else {
        misses++;
        s.classList.add('miss');
        setTimeout(() => s.classList.remove('miss'), 900);
        fb.innerHTML = `<span class="err">✗ Eso es: ${esc(s.dataset.name)}.</span>`;
      }
    };
    scr.addEventListener('click', (e) => {
      const s = e.target.closest('.ui-s');
      if (!s) return;
      e.stopPropagation();
      // si hay zonas anidadas, el clic va a la más interna
      act(s);
    });
    scr.addEventListener('keydown', (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('ui-s')) {
        e.preventDefault();
        act(e.target);
      }
    });
    return {
      grade() {
        const done = k / seq.length;
        const score = k === seq.length ? Math.max(0, 1 - misses * 0.25) : done * 0.5;
        return { score: k === seq.length && misses === 0 ? 1 : Math.min(score, 0.99), detail: `${k}/${seq.length} clics correctos, ${misses} errados` };
      },
      reveal() {
        locked = true;
        seq.forEach((id, i) => {
          const s = scr.querySelector(`[data-spot="${id}"]`);
          if (s) {
            s.classList.add('ans');
            s.setAttribute('data-n', i + 1);
          }
        });
      }
    };
  };
})();
