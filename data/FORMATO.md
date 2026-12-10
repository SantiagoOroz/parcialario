# Formato de los archivos de contenido

Cada archivo `data/*.js` registra **una materia** (o una parte de materia) así:

```js
UTN.addSubject({
  id: 'p2t',                       // único, corto
  name: 'Programación II · Teórico',
  short: 'Prog II · Teoría',
  color: 'p2',                     // 'p2' | 'p2b' | 'bd' | 'pye'  (define el color de la materia)
  blurb: 'Una frase de qué entrena esta sección.',
  stages: [ /* etapas, en orden recomendado */ ],
  exam: {                          // simulacro (opcional)
    title: 'Simulacro de parcial teórico',
    minutes: 40,
    pick: 15,                      // cuántos ejercicios saca al azar
    types: ['mc','tf','fill','output','bug','classify'], // tipos que entran
    note: 'texto corto sobre el formato real del examen'
  }
});
```

## Etapa

```js
{
  id: 'p2t-3',                     // único global
  title: 'Constructores, this y static',
  level: 1,                        // 1 = básico, 2 = intermedio, 3 = nivel parcial
  lesson: `<p>HTML de la mini-lección...</p>`,   // se muestra antes de los ejercicios. Puede usar <pre class="code java">...</pre>, <table>, <ul>, <b>, <code>
  exercises: [ ... ]
}
```

## Campos comunes de todo ejercicio

| campo | |
|---|---|
| `id` | único global (ej. `'p2t-3-04'`) |
| `type` | ver tipos abajo |
| `q` | enunciado en HTML |
| `hints` | array de pistas progresivas (de lo general a lo específico). Opcional pero recomendado |
| `explain` | HTML con la explicación completa, se muestra al terminar (bien o mal) |
| `mock` | (opcional) maqueta de formulario Swing, ver abajo |
| `viz` | (opcional) gráfico a mostrar arriba del ejercicio, ver abajo |

El código dentro de strings se escribe tal cual (el motor escapa `<` `>` cuando es campo de código: `code`, `lines`, `fix`, `setup`, `solution`). En los campos HTML (`q`, `lesson`, `explain`, `why`) escribir `&lt;` para `<`.

## Tipos

### `mc` — opción múltiple
```js
{ type:'mc', q:'...', multi:false,
  options:[ {t:'texto', ok:true, why:'por qué es correcta'}, {t:'...', ok:false, why:'por qué NO'} ] }
```
Cada opción DEBE tener `why`: es lo que muestra en qué te equivocaste. `t` acepta HTML (usar `<code>`).

### `tf` — verdadero / falso (varias afirmaciones)
```js
{ type:'tf', q:'Marcá V o F', statements:[ {t:'...', ok:true, why:'...'}, ... ] }
```

### `fill` — completar código (sintaxis)
```js
{ type:'fill', lang:'java', q:'Completá ...',
  code:`public class Alumno [[0]] Persona {\n    public Alumno(String n) {\n        [[1]](n);\n    }\n}`,
  blanks:[ {a:['extends'], hint:'palabra clave de herencia'}, {a:['super'], hint:'...'} ] }
```
- `[[n]]` marca el hueco n. `a` = respuestas aceptadas (se compara ignorando espacios extra; `ci:true` ignora mayúsculas).
- Cada hueco se corrige por separado (verde/rojo) y se puede verificar en cualquier momento.

### `order` — ordenar líneas (Parsons)
```js
{ type:'order', lang:'java', q:'Ordená el método...', lines:['línea 1','línea 2', ...], distractors:['línea trampa'] }
```
`lines` en el orden correcto. Las `distractors` NO van y hay que descartarlas. Indentar con 4 espacios.

### `output` — ¿qué imprime? (con traza paso a paso)
```js
{ type:'output', lang:'java', q:'¿Qué imprime?', code:`...`, a:'línea1\nlínea2',
  trace:[ {line:3, vars:{a:'5', 'p1':'→ #1 Punto{x=2}'}, out:'', note:'se crea el objeto #1 en el heap'}, ... ] }
```
- `a`: salida exacta esperada (se comparan líneas sin espacios sobrantes).
- `trace`: pasos; `line` es 1-based sobre `code`; `vars` es el estado de variables en ese paso (stack y referencias); `out` lo que se imprimió en ese paso (acumulativo lo arma el motor); `note` la explicación del paso.

### `bug` — encontrá el error
```js
{ type:'bug', lang:'java', q:'¿Qué línea no compila?', code:`...`, bad:[3], why:'...', fix:'línea corregida' }
```
`bad`: líneas 1-based con error (puede haber varias). El alumno hace clic en las líneas.

### `classify` — clasificar en categorías
```js
{ type:'classify', q:'...', cats:['Agregación','Composición'],
  items:[ {t:'Zoológico — Animal', c:0, why:'...'}, ... ] }
```

### `match` — unir conceptos
```js
{ type:'match', q:'...', pairs:[ {l:'JCheckBox', r:'Varias opciones a la vez'}, ... ] }
```

### `steps` — problema por pasos (numérico o texto), con chequeo paso a paso
```js
{ type:'steps', q:'contexto / enunciado HTML',
  steps:[ {q:'¿Cuánto vale n?', a:32, tol:0, unit:'', hint:'...', explain:'...'},
          {q:'¿Tipo de variable?', choices:['Cualitativa','Cuantitativa discreta'], a:1, explain:'...'},
          {q:'Escribí la FK', text:true, a:['id_profesor'], explain:'...'} ] }
```
- numérico: `a` número, `tol` tolerancia absoluta (por defecto 0.01). Se aceptan coma o punto decimal.
- `alt:[otros valores aceptados]` (ej. otro método de cálculo) + `altNote`.
- choice: `choices` + `a` índice.
- texto: `text:true` + `a` array de aceptadas (sin distinguir mayúsculas).
- **Generador**: en vez de datos fijos, `gen:(R)=>({q, steps, viz})` devuelve el ejercicio armado con datos aleatorios. `R` trae `R.int(a,b)`, `R.pick(arr)`, `R.float(a,b,dec)`, `R.shuffle(arr)`, `R.sample(n, fn)`. Botón "Datos nuevos" lo regenera.
- `live:(vals, ctx)=>html` (opcional): función que recibe los valores que ingresó el alumno (array por paso, `null` si vacío) y devuelve HTML (ej. un gráfico armado con sus números vs el correcto). Se re-dibuja en cada cambio.

### `table` — completar tabla (tablas de frecuencia, etc.)
```js
{ type:'table', q:'...', cols:['xi','fi','Fi','hi'],
  rows:[ ['4', 1, {a:1}, {a:0.03, tol:0.01}], ... ], footer:['Total', 32, '', {a:1}] }
```
Celda string o número sola = dato dado. Celda `{a:valor, tol}` = celda a completar. Corrección celda por celda. También admite `gen`.

### `er` — caso completo Entidad-Relación → modelo relacional (asistente por pasos)
```js
{ type:'er', q:'enunciado (HTML)',
  entities:[ {id:'prof', name:'PROFESOR', attrs:[{n:'id_profesor', pk:true}, {n:'nombre'}, {n:'telefono', kind:'multi'}], weak:false } ],
  rels:[ {id:'dicta', name:'dicta', a:'prof', b:'curso', card:'1:N', partA:'parcial', partB:'total', attrs:[] , identifying:false} ],
  // card siempre leído "a : b". '1:N' = un a con muchos b. 'N:M', '1:1'.
  distractors:['institucion educativa'],   // sustantivos que NO son entidades
  layout:{ prof:[0,0], dicta:[1,0], curso:[2,0], ... }, // grilla col,fila para entidades y relaciones
  tables:[ {name:'CURSO', cols:[{n:'id_curso',pk:true},{n:'nombre'},{n:'id_profesor',fk:'PROFESOR'}]} ] // modelo relacional esperado
}
```
El motor genera las preguntas de cada paso a partir de esto (entidades → atributos → PK → cardinalidad/participación → tablas/FK) y dibuja el DER en vivo.

### `sql` — consulta real ejecutada en el navegador (SQLite)
```js
{ type:'sql', q:'Listá ...', setup:`CREATE TABLE ...; INSERT ...;`, solution:`SELECT ...`, ordered:false }
```
El alumno escribe la consulta; se ejecuta y se compara con la solución (filas de más / de menos resaltadas). Usar SQL compatible con SQLite (UNION, INTERSECT, EXCEPT, JOIN, GROUP BY, HAVING sí funcionan).

## `mock` — maqueta de formulario Swing
```js
mock:{ title:'Registro de Alumno', rows:[
  [ {k:'label', t:'Legajo:'}, {k:'text', v:'', id:'txtLegajo', off:true} ],
  [ {k:'label', t:'Ciudad:'}, {k:'combo', v:'Río Grande', id:'cmbCiudad'} ],
  [ {k:'label', t:'Año:'}, {k:'spin', v:'2026', id:'spnAnio'} ],
  [ {k:'check', t:'Vóley', on:true, id:'chkVoley'}, {k:'radio', t:'Sí', on:false, id:'rbSi'} ],
  [ {k:'button', t:'Aceptar', id:'btnAceptar'}, {k:'button', t:'Eliminar', id:'btnEliminar', off:true} ]
 ], table:{ cols:['Legajo','Nombre'], rows:[['1','Julieta']], sel:0 }, list:['Manzana','Pera'] }
```
Los `id` se muestran al pasar el mouse para aprender los nombres de variables.

## `viz` — gráficos
```js
viz:{ kind:'hist', classes:[[150,160],[160,170]], f:[78,145] }
viz:{ kind:'bar', labels:['Ford','Fiat'], f:[5,2] }
viz:{ kind:'box', series:[ {name:'Curso A', five:[min,q1,me,q3,max]} ] }
viz:{ kind:'uml', classes:[ {name:'Vehiculo', abstract:true, attrs:['-codigo: int'], methods:['+precioFinal(): double {abstract}']} ],
      links:[ {from:'Auto', to:'Vehiculo', type:'herencia'}, {from:'Concesionaria', to:'Vehiculo', type:'agregacion', m:'0..*'} ] }
     // type: herencia | agregacion | composicion | asociacion
viz:{ kind:'venn', a:'A', b:'B', shade:'union'|'inter'|'a-b'|'b-a' }
viz:{ kind:'rel', title:'ALUMNO', cols:['legajo','nombre'], rows:[[1,'Ana']] }   // tabla relacional
viz:{ kind:'normal', mu:0, sigma:1, from:-1, to:1 }
```

---

## Cómo se usa lo que escribís (motor de aprendizaje)

No hace falta tocar nada para que funcione: la app deduce todo de los datos. Estos son los puntos que conviene cuidar al escribir contenido.

- **Nivel de la etapa (`level` 1/2/3)** es la dificultad *declarada*. La app la ajusta sola según tus resultados (si fallás mucho una etapa, se muestra como "te cuesta") y vos podés cambiarla a mano desde la etapa ("Para mí es…"). El recomendador "Hoy" la cruza con tu tiempo y tu ánimo.
- **Energía y minutos**: se calculan solos según los tipos de ejercicio (`code` y `essay` pesan mucho; `mc`, `tf` y `match` poco). Una etapa con muchos ejercicios largos se recomienda cuando tenés tiempo y ganas.
- **Repasos**: eligen los ejercicios que más fallaste o hace más que no ves. Por eso conviene tener **bastantes ejercicios por etapa (8 o más)** y, cuando se pueda, **generadores `gen`** (datos nuevos cada vez): un ejercicio que ya te sabés de memoria no mide nada.
- **Siempre escribí `explain` y un `why` en cada opción** de `mc`/`tf`: los repasos dependen de eso para enseñar en el error.
- **Dominado** ≠ resuelto: una etapa es *dominada* cuando se recordó 3 veces seguidas con repasos espaciados (mínimo 14 días de intervalo).
- **Materias "habilidad"** (se aprenden haciendo): están listadas en `data/mapa.js` → `skill`. Para darlas por dominadas hace falta registrar una práctica real. Si agregás una materia de este tipo (oratoria, cocina, un instrumento…), sumá su `id` ahí.
- **Requisitos entre materias**: se editan en `data/mapa.js` → `prereq` (o desde la pantalla *Mapa*, que guarda tus cambios aparte). Son recomendaciones; la app nunca bloquea nada.
- **Árbol de temas dentro de una materia**: cada etapa puede traer `req: ['id-de-otra-etapa', ...]` (de la **misma** materia) con lo que conviene saber antes. `req: []` = se puede empezar de cero. Si no trae `req`, depende de la etapa anterior de la lista. También se puede declarar en `data/mapa.js` → `temas` (así están las materias viejas) y el usuario lo edita desde la pantalla de la materia (se guarda en `cfg.temaReq` y manda sobre todo). La app dibuja el árbol, marca **↻ reforzar** los temas cuya base se está cayendo (olvidados, repaso vencido, errores con confianza o que se fallan seguido) y el recomendador elige el próximo tema según el árbol. Nunca bloquea nada. `node tests/motor.js` verifica que no haya ciclos ni requisitos a temas de otra materia.
- **Materias de computación** (`compu` en `mapa.js`): de ellas salen los temas del proyecto integrador.

### Agregar una materia nueva

1. Creá `data/mi-materia.js` con `UTN.addSubject({...})` (ver arriba).
2. Registralo en `index.html` con un `<script src="data/mi-materia.js"></script>` (antes de `js/ui.js`).
3. Agregá el `id` en la lista `ORDER` de `js/app.js` y en el área que corresponda de `data/areas.js` (o poné `area: 'id-del-area'` en el `addSubject`). Si no está en ningún área, aparece en **Otras materias**.
4. Sumala a `data/mapa.js` si tiene requisitos o es una habilidad.

### Verificar que no rompiste nada

```
node tests/cargar.js     # carga todos los datos: IDs repetidos, etapas vacías, tipos desconocidos
node tests/motor.js      # reglas de memoria (SRS), dominio, racha, elección de ejercicios
```

### Reconstruir los ejecutables

```
python build.py                      # genera ../Parcialario.html (con la clave de IA de clave-ia.txt)
python android/preparar-assets.py    # arma el HTML del APK (sin clave)
cd android && gradlew.bat assembleDebug   # genera app/build/outputs/apk/debug/app-debug.apk
```

### Temas puntuales (temporales)

Para estudiar algo concreto que no es una materia (un proyecto, una entrevista, un hackatón, un tema suelto como astronomía o nudos): creá `data/mi-tema.js` con `UTN.addSubject({...})` y registralo en `index.html` y en el área **Temas puntuales** (`puntuales`) de `data/areas.js`, además de agregar el `id` en `ORDER`. Cuando ya no sirva, borrá el archivo, su `<script>` y su id en `areas.js`; el progreso guardado no se pierde solo si no lo borrás de `progress`.

### Carpetas

- `_archivo/` guarda cosas viejas que ya no usa la app (versiones anteriores de las materias antes de partirlas, capturas). Se puede borrar sin romper nada.
- Los `data/*-extra.js` **sí se usan**: suman etapas a una materia que ya existe (`UTN.addStages('id', posición, [...])`). Se separaron para no tocar el archivo base; si querés, se pueden fusionar con su archivo principal.


## Novedades (nov 2026)

- **Motivación** (`js/motiva.js`): meta diaria de ejercicios (anillo), nivel por XP, 23 logros, evolución en el tiempo (`progress.hist`), calendario de actividad, resumen semanal y "mi porqué" (pantalla Hoy). Todo sale de lo que ya se guarda; no hay que tocar contenido.
- **Mis temas** (`js/mistemas.js`): pantalla para crear materias/temas propios sin tocar archivos. Con clave de IA se generan solos; sin clave se copia el pedido, se le pasa a cualquier IA y se pega el JSON de vuelta. Tipos permitidos: `mc`, `tf`, `match`, `classify`, `essay`. Se guardan en `progress.custom` (van en el backup). Si agregás un campo a `progress`, sumalo también en `CAMPOS` de `js/sync.js`.
- **Sincronizar celu ↔ compu sin servidor**: Backup → "Copiar mi código" / "Sumar este código" (gzip + base64, empieza con `PARC1:`). Siempre suma, no pisa.
- **Recordatorio diario** (solo APK): Ajustes → 🔔. Código nativo en `android/.../ReminderReceiver.java` y puente `AndroidBridge.setReminder/cancelReminder/reminderState`.
- `index.html` ahora es un documento completo (doctype + viewport): se puede abrir directo en el celular. `build.py` y `preparar-assets.py` solo inlinean los scripts.
- Tests: `node tests/motor.js` cubre también motivación y temas propios.

## Novedades (26-nov-2026, segunda tanda)

- **Materias nuevas**: `apr-meta` (Aprender a aprender), `algo` (Algoritmos y estructuras de datos), `ing` (Inglés, es habilidad), `psi` (Psicología), `eco` (Economía). Colores nuevos `apr` e `idi` en `index.html`.
- **Ampliaciones** (`data/ampliaciones.js`): Química (mol y masa molar; reacciones y balanceo), Lengua (ortografía y puntuación), Historia (historia argentina 1810–1983).
- **Conexiones entre materias** (`data/conexiones.js`): `[temaA, temaB, por qué]`. Se muestran al pie de cada tema y en la pantalla 🔗 Conexiones. Para sumar una, agregá una línea; `tests` no la exige, pero si un id no existe simplemente no se muestra.
- **Herramientas** (`js/conecta.js`): 🔍 buscador en todo el contenido (también en la barra superior), 🎲 Sorprendeme, 🧩 Puente (explicar cómo se conectan dos temas; se guarda en `progress.puentes`), 📔 Diario de aprendizaje (`progress.diario`). Ambos campos están en `CAMPOS` de `js/sync.js`.
- El **árbol de temas** ahora va al final de la pantalla de cada materia.

## Cloudflare (27-nov-2026)

- Materia `cf` en `data/cloudflare.js`. Ejercicio nuevo `cfsim` (`js/cfsim.js`): panel simulado con `start` (estado inicial), `page` y `goals: [{t, ok:(s, probar)=>bool, why}]`.
- Pantallas `cfhome` y `cfzone` para el ejercicio `ui`.
- `node tests/cfsim.js` verifica que cada misión empiece sin resolver y tenga solución (al agregar una, sumá su solución ahí).

## Áreas, historia y materias nuevas (dic 2026)

- **Áreas** (`data/areas.js`): el inicio ya no lista todas las materias; muestra áreas (🔢 Matemática y Física, 🌱 Ciencias naturales, 🏛️ Historia, 💭 Sociedad y pensamiento, 💰 Economía y dinero, 🗣️ Lengua e idiomas, 💻 Computación, 🤖 IA, 🛠️ Tecnología, 💪 Práctica y vida diaria, 📌 Temas puntuales). Cada área: `{id, icon, title, color, note, subs: [{t?, ids}]}`. Los ids que no existen se ignoran; "Mis temas" se suma solo. El buscador del inicio busca materias y títulos de temas.
- **Historia** se partió en 7 materias con color `hist`: `hist-metodo` (cómo se hace la historia), `hist-tierra` (historia de la Tierra y de la vida), `hist-antigua`, `hist-media`, `hist-moderna`, `hist-contemp` y `hist-arg`. Los temas viejos de `cs-hist` conservan su id (y el progreso) dentro de la materia nueva que corresponde.
- **Materias nuevas**: `cuerpo` (Cuerpo humano, con `cn-3` y `cn-bio-4` mudados desde Biología), `salud` (Salud y primeros auxilios), `pensamiento` (Pensamiento crítico, con `cs-filo-3`), `politica` (Política y Estado, con `cs-5`), `geografia`, `contab` (Contabilidad, sueldos e impuestos) y `conduccion` (Manejo y seguridad vial).
- **Ampliaciones**: `cn-bio-extra.js` (evolución, herencia, ecología, microorganismos, energía de la vida), `refuerzos.js` (más ejercicios para temas que tenían 1–3).
- **Helpers nuevos** en `js/core.js`:
  - `UTN.addExercises(idTema, [ejercicios], {lesson})`: suma ejercicios (y opcionalmente texto a la lección) a un tema que ya existe, esté en la materia que esté.
  - `UTN.moveStage(idTema, idMateriaDestino, posición, {req, ...})`: muda un tema a otra materia sin cambiarle el id (el progreso se conserva). Si el tema tenía `req` en `data/mapa.js` (`temas`), actualizalo ahí, porque el mapa manda sobre el `req` del archivo.
