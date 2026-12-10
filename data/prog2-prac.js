/* Programación II · Práctico — parcial de NetBeans: clases, herencia + agregación, Swing y JTable (ABM) */
UTN.addSubject({
  id: 'p2p',
  name: 'Programación II · Práctico',
  short: 'Prog II · Práctica',
  color: 'p2b',
  blurb: 'Armá la app del parcial pieza por pieza: clases, ArrayList, formularios Swing, JTable y proyectos completos con herencia y agregación.',
  stages: [

  /* ============================================================ 1 */
  {
    id: 'p2p-1',
    title: 'Receta de una clase completa',
    level: 1,
    lesson: `
<p>Casi todos los ejercicios del parcial empiezan igual: una clase con <b>atributos privados</b>, un <b>contador static</b> para el código o legajo automático, <b>constructores</b>, <b>get/set</b>, <b>toString</b> y algún <b>método de cálculo</b>.</p>
<pre class="code java">public class Alumno {
    private static int ultimoLegajo = 0;   // compartido por TODOS los objetos

    private int legajo;                     // lo genera la clase, no el usuario
    private String nombre;
    private int nota1, nota2;
    private int asistencia;

    public Alumno(String nombre, int nota1, int nota2, int asistencia) {
        this.legajo = ++ultimoLegajo;      // 1, 2, 3...
        this.nombre = nombre;
        this.nota1 = nota1;
        this.nota2 = nota2;
        this.asistencia = asistencia;
    }

    public int getLegajo() { return legajo; }          // sin setLegajo: no se cambia
    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }

    public double promedio() { return (nota1 + nota2) / 2.0; }
    public boolean aprobado() { return promedio() &gt;= 6 &amp;&amp; asistencia &gt;= 70; }

    @Override
    public String toString() { return legajo + " - " + nombre; }
}</pre>
<ul>
<li><b>Orden de trabajo:</b> atributos → constructor → get/set (NetBeans: <i>Insert Code → Getter and Setter</i>) → métodos propios → <code>toString</code>.</li>
<li><code>++ultimoLegajo</code> primero suma y después asigna: el primer objeto recibe 1.</li>
<li>Si el código es automático, <b>no</b> lo pidas en el constructor ni hagas <code>set</code> para él.</li>
<li>Ojo con <code>(nota1 + nota2) / 2</code> con <code>int</code>: es división entera. Usá <code>2.0</code>.</li>
</ul>`,
    exercises: [
      {
        id: 'p2p-1-01', type: 'fill', lang: 'java',
        q: 'Completá la cabecera de la clase y sus atributos encapsulados. El código del mueble es <b>auto-incremental</b>.',
        code: `public class Mueble {
    [[0]] [[1]] int ultimoCodigo = 0;

    [[2]] int codigo;
    private String descripcion;
    private int stock;
    private float precioCompra;
    private float precioVenta;
    private boolean oferta;
}`,
        blanks: [
          { a: ['private'], hint: 'El contador también se encapsula.' },
          { a: ['static'], hint: 'Tiene que ser UNO solo para todos los muebles.' },
          { a: ['private'], hint: 'Encapsulamiento: los atributos nunca son public.' }
        ],
        hints: ['¿Qué modificador hace que un atributo pertenezca a la clase y no a cada objeto?', 'Todos los atributos van con el mismo modificador de acceso.'],
        explain: '<p><code>private static int ultimoCodigo</code> es un único contador compartido. Si no fuera <code>static</code>, cada mueble tendría su propio contador en 0 y todos saldrían con código 1.</p>'
      },
      {
        id: 'p2p-1-02', type: 'fill', lang: 'java',
        q: 'Completá el constructor. El precio de venta se <b>calcula</b> con 30% de ganancia y al inicio ningún mueble está en oferta.',
        code: `public Mueble(String descripcion, int stock, float precioCompra) {
    this.codigo = [[0]]ultimoCodigo;
    [[1]].descripcion = descripcion;
    this.stock = stock;
    this.precioCompra = precioCompra;
    this.precioVenta = precioCompra * [[2]];
    this.oferta = [[3]];
}`,
        blanks: [
          { a: ['++'], hint: 'Primero incrementa, después asigna.' },
          { a: ['this'], hint: 'El parámetro se llama igual que el atributo.' },
          { a: ['1.30f', '1.3f'], hint: 'Es float: el literal necesita la f. 100% + 30% = ?' },
          { a: ['false'], hint: '“Inicialmente no se registran muebles en oferta”.' }
        ],
        hints: ['El precio de venta NO es un parámetro: se calcula.', 'Un literal decimal en Java es double; para guardarlo en float le agregás f.'],
        explain: '<p><code>precioCompra * 1.30f</code> = compra + 30%. Sin la <code>f</code>, <code>1.30</code> es <code>double</code> y no compila al asignarlo a un <code>float</code> (posible pérdida de precisión).</p>'
      },
      {
        id: 'p2p-1-03', type: 'order', lang: 'java',
        q: 'Ordená la clase <code>Punto</code> para que compile. Descartá las líneas trampa.',
        lines: [
          'public class Punto {',
          '    private int x, y;',
          '    public Punto(int x, int y) {',
          '        this.x = x;',
          '        this.y = y;',
          '    }',
          '    public int getX() { return x; }',
          '    public void setX(int x) { this.x = x; }',
          '}'
        ],
        distractors: ['    public void Punto(int x, int y) {', '    public int setX(int x) { this.x = x; }'],
        hints: ['Un constructor no tiene tipo de retorno.', 'Un setter no devuelve nada.'],
        explain: '<p>Si le ponés <code>void</code> al “constructor”, pasa a ser un método común y Java usa el constructor vacío por defecto. Los setters son <code>void</code>.</p>'
      },
      {
        id: 'p2p-1-04', type: 'output', lang: 'java',
        q: '¿Qué imprime este main? (la clase Alumno es la de la lección, con <code>++ultimoLegajo</code>)',
        code: `public static void main(String[] args) {
    Alumno a = new Alumno("Ana", 7, 8, 90);
    Alumno b = new Alumno("Beto", 4, 5, 60);
    Alumno c = new Alumno("Caro", 9, 6, 75);
    System.out.println(a.getLegajo());
    System.out.println(c.getLegajo());
    System.out.println(b.aprobado());
}`,
        a: '1\n3\nfalse',
        trace: [
          { line: 2, vars: { 'ultimoLegajo (static)': '1', a: '→ #1 Alumno{legajo=1, Ana}' }, out: '', note: 'Se ejecuta el constructor: ++ultimoLegajo pasa de 0 a 1.' },
          { line: 3, vars: { 'ultimoLegajo (static)': '2', a: '→ #1', b: '→ #2 Alumno{legajo=2, Beto}' }, out: '', note: 'El contador es compartido: ahora vale 2.' },
          { line: 4, vars: { 'ultimoLegajo (static)': '3', a: '→ #1', b: '→ #2', c: '→ #3 Alumno{legajo=3, Caro}' }, out: '', note: 'Tercer objeto, legajo 3.' },
          { line: 5, vars: { 'ultimoLegajo (static)': '3' }, out: '1', note: 'a conserva el legajo que recibió al crearse.' },
          { line: 6, vars: { 'ultimoLegajo (static)': '3' }, out: '3', note: 'c fue el tercero.' },
          { line: 7, vars: { 'b.promedio()': '4.5', 'b.asistencia': '60' }, out: 'false', note: 'Promedio 4.5 < 6 → false (y además la asistencia no llega a 70).' }
        ],
        hints: ['El contador static no se reinicia con cada objeto.', 'b: (4+5)/2.0 = ?'],
        explain: '<p>Cada <code>new</code> incrementa el mismo contador. El legajo queda guardado en el objeto, por eso <code>a</code> sigue siendo 1 aunque el contador valga 3.</p>'
      },
      {
        id: 'p2p-1-05', type: 'bug', lang: 'java',
        q: 'Esta clase compila pero <b>todos</b> los alumnos salen con legajo 1. ¿Qué línea es la culpable?',
        code: `public class Alumno {
    private int ultimoLegajo = 0;
    private int legajo;
    private String nombre;

    public Alumno(String nombre) {
        this.legajo = ++ultimoLegajo;
        this.nombre = nombre;
    }
}`,
        bad: [2],
        why: 'Sin <code>static</code>, cada objeto tiene su propio <code>ultimoLegajo</code> que arranca en 0. Al hacer <code>++</code> todos llegan a 1.',
        fix: '    private static int ultimoLegajo = 0;',
        hints: ['El problema no es el ++, es dónde vive el contador.'],
        explain: '<p>Un contador de códigos tiene que ser <code>static</code> para que lo compartan todas las instancias.</p>'
      },
      {
        id: 'p2p-1-06', type: 'fill', lang: 'java',
        q: 'Completá el getter, el setter y el método de cálculo.',
        code: `public [[0]] getStock() {
    [[1]] stock;
}

public [[2]] setStock(int stock) {
    this.stock = stock;
}

public boolean necesitaReposicion() {
    return stock [[3]] 5;
}`,
        blanks: [
          { a: ['int'], hint: 'Devuelve el tipo del atributo.' },
          { a: ['return'], hint: 'Un getter devuelve.' },
          { a: ['void'], hint: 'Un setter no devuelve nada.' },
          { a: ['<'], hint: '“stock menor a 5 unidades”.' }
        ],
        hints: ['Getter: devuelve el atributo. Setter: lo modifica y no devuelve.'],
        explain: '<p>El getter tiene el tipo del atributo y <code>return</code>; el setter es <code>void</code> y usa <code>this</code>. “Menor a 5” es <code>&lt; 5</code>, no <code>&lt;= 5</code>.</p>'
      },
      {
        id: 'p2p-1-07', type: 'output', lang: 'java',
        q: '¿Qué imprime? Prestá atención a los tipos.',
        code: `int nota1 = 7, nota2 = 8;
double p1 = (nota1 + nota2) / 2;
double p2 = (nota1 + nota2) / 2.0;
System.out.println(p1);
System.out.println(p2);`,
        a: '7.0\n7.5',
        trace: [
          { line: 2, vars: { nota1: '7', nota2: '8', p1: '7.0' }, out: '', note: '15 / 2 entre int es división entera = 7, después se convierte a double: 7.0' },
          { line: 3, vars: { p2: '7.5' }, out: '', note: '15 / 2.0 ya es double: 7.5' },
          { line: 4, vars: {}, out: '7.0', note: '' },
          { line: 5, vars: {}, out: '7.5', note: '' }
        ],
        hints: ['int / int en Java da int.'],
        explain: '<p>Error muy común en el método <code>promedio()</code>: si las notas son <code>int</code>, dividí por <code>2.0</code> o casteá.</p>'
      },
      {
        id: 'p2p-1-08', type: 'classify', q: 'En el enunciado de los alumnos, ¿qué es cada cosa en la clase?',
        cats: ['Atributo', 'Método', 'Atributo static'],
        items: [
          { t: 'Nota1', c: 0, why: 'Dato propio de cada alumno.' },
          { t: 'Turno (mañana, tarde, noche)', c: 0, why: 'Dato de cada alumno (String o enum).' },
          { t: 'Calcular el promedio', c: 1, why: 'Es un verbo / cálculo: método <code>promedio()</code>.' },
          { t: 'Saber si está aprobado', c: 1, why: 'Método <code>aprobado()</code> que devuelve boolean.' },
          { t: 'Último legajo asignado', c: 2, why: 'Es uno solo para toda la clase: contador static.' },
          { t: 'Asistencia', c: 0, why: 'Dato de cada alumno.' },
          { t: 'Pasar de curso', c: 1, why: 'Acción que modifica el curso: método.' }
        ],
        hints: ['Sustantivos/datos → atributos. Verbos → métodos. ¿Es de cada objeto o de toda la clase?'],
        explain: '<p>Regla del apunte: sustantivos → clases, datos → atributos, verbos → métodos. Lo que comparten todos los objetos es <code>static</code>.</p>'
      },
      {
        id: 'p2p-1-09', type: 'fill', lang: 'java',
        q: 'Completá el <code>toString</code> para que <code>System.out.println(m)</code> muestre los datos.',
        code: `[[0]]
public [[1]] toString() {
    return "Código: " + codigo + " - " + descripcion + " $" + precioVenta;
}`,
        blanks: [
          { a: ['@Override'], hint: 'Anotación: estás redefiniendo un método de Object.' },
          { a: ['String'], hint: '¿Qué tipo devuelve?' }
        ],
        hints: ['toString viene de la clase Object.'],
        explain: '<p><code>@Override public String toString()</code>. <code>println(objeto)</code> y <code>modelo.addElement(objeto)</code> llaman a <code>toString()</code> solos.</p>'
      }
    ]
  },

  /* ============================================================ 2 */
  {
    id: 'p2p-2',
    title: 'ArrayList: registrar, listar, buscar y borrar',
    level: 1,
    lesson: `
<p>La lista de objetos es el corazón del ABM. La receta es siempre la misma: <b>recorrer → preguntar → actuar</b>.</p>
<pre class="code java">ArrayList&lt;Mueble&gt; lista = new ArrayList&lt;&gt;();
lista.add(new Mueble("Mesa ratona", 3, 10000f));

// LISTAR CON FILTRO
for (Mueble m : lista) {
    if (m.getStock() &lt; 5) System.out.println(m);
}
// CONTAR
int nac = 0;
for (Mueble m : lista) if (m.getOrigen().equalsIgnoreCase("nacional")) nac++;

// BUSCAR Y ACTUALIZAR (for-each + break)
for (Mueble m : lista) {
    if (m.getDescripcion().equalsIgnoreCase(buscado)) { m.setStock(10); break; }
}
// BUSCAR Y ELIMINAR (for con índice, nunca for-each)
for (int i = 0; i &lt; lista.size(); i++) {
    if (lista.get(i).getCodigo() == cod) { lista.remove(i); break; }
}
// ORDENAR
lista.sort((a, b) -&gt; a.getOrigen().compareTo(b.getOrigen()));</pre>
<table><tr><th>Mueblería</th><th>Cálculo</th></tr>
<tr><td>Precio de venta</td><td><code>compra * 1.30</code></td></tr>
<tr><td>Oferta (blanco y nacional)</td><td><code>venta * 0.95</code></td></tr>
<tr><td>Utilidad +8% (no oferta)</td><td><code>compra + (venta - compra) * 1.08</code></td></tr></table>`,
    exercises: [
      {
        id: 'p2p-2-01', type: 'fill', lang: 'java',
        q: 'Declarar y llenar la lista de alumnos.',
        code: `import java.util.[[0]];

ArrayList<[[1]]> lista = new ArrayList<>();
lista.[[2]](new Alumno("Ana", 7, 8, 90));
System.out.println("Cantidad: " + lista.[[3]]());`,
        blanks: [
          { a: ['ArrayList'], hint: 'Paquete java.util.' },
          { a: ['Alumno'], hint: 'El tipo de los elementos va entre < >.' },
          { a: ['add'], hint: 'Agregar al final.' },
          { a: ['size'], hint: 'En ArrayList no es length.' }
        ],
        hints: ['Los arrays usan .length; las listas usan un método.'],
        explain: '<p><code>size()</code> para listas, <code>length</code> para arrays, <code>length()</code> para String.</p>'
      },
      {
        id: 'p2p-2-02', type: 'order', lang: 'java',
        q: 'Ordená el método que elimina un mueble por descripción (pedido d).',
        lines: [
          'public boolean eliminar(String desc) {',
          '    for (int i = 0; i < lista.size(); i++) {',
          '        if (lista.get(i).getDescripcion().equalsIgnoreCase(desc)) {',
          '            lista.remove(i);',
          '            return true;',
          '        }',
          '    }',
          '    return false;',
          '}'
        ],
        distractors: ['    for (Mueble m : lista) { lista.remove(m); }', '        if (lista.get(i).getDescripcion() == desc) {'],
        hints: ['Para borrar se recorre con índice.', 'Los String se comparan con equals.'],
        explain: '<p>Borrar dentro de un for-each lanza <code>ConcurrentModificationException</code>. Y <code>==</code> compara referencias, no el texto.</p>'
      },
      {
        id: 'p2p-2-03', type: 'steps',
        q: 'Mueblería. Se registra un mueble con <b>precio de compra $40.000</b>, color blanco, origen nacional.',
        steps: [
          { q: 'Precio de venta al registrarlo (30% de ganancia)', a: 52000, tol: 0.5, unit: '$', hint: '40000 × 1.30', explain: '40000 + 30% = 52000' },
          { q: '¿Entra en la oferta del punto e)?', choices: ['Sí', 'No'], a: 0, explain: 'Es blanco Y nacional.' },
          { q: 'Nuevo precio de venta con la oferta (−5%)', a: 49400, tol: 0.5, unit: '$', hint: '52000 × 0.95', explain: '52000 − 5% = 49400' },
          { q: 'Si después se aplicara el punto i) (utilidad +8% a los que NO están en oferta), ¿cuánto cambia este mueble?', a: 0, tol: 0, unit: '$', hint: 'Fijate la condición del punto i).', explain: 'Está en oferta, entonces no se le aplica: cambia 0.' }
        ],
        hints: ['Multiplicar por 1.30 es sumar el 30%. Multiplicar por 0.95 es restar el 5%.'],
        explain: '<p>En código: <code>precioVenta = precioCompra * 1.30f;</code> y en la oferta <code>m.setPrecioVenta(m.getPrecioVenta() * 0.95f); m.setOferta(true);</code></p>'
      },
      {
        id: 'p2p-2-04', type: 'steps',
        q: 'Punto i) “Incrementar utilidad en un 8%”. Un mueble no está en oferta: compra <b>$20.000</b>, venta <b>$26.000</b>. Interpretamos utilidad = venta − compra.',
        steps: [
          { q: 'Utilidad actual', a: 6000, tol: 0.5, unit: '$', explain: '26000 − 20000' },
          { q: 'Utilidad nueva (+8%)', a: 6480, tol: 0.5, unit: '$', hint: '6000 × 1.08', explain: '6000 × 1.08 = 6480' },
          { q: 'Nuevo precio de venta', a: 26480, tol: 0.5, unit: '$', hint: 'compra + utilidad nueva', explain: '20000 + 6480 = 26480' },
          { q: 'Si en cambio subieras el PRECIO de venta un 8%, ¿qué precio daría?', a: 28080, tol: 0.5, unit: '$', explain: '26000 × 1.08 = 28080. Es otra interpretación: consultala con la profe.' }
        ],
        hints: ['Primero calculá la ganancia actual.'],
        explain: '<pre class="code java">if (!m.isOferta()) {\n    float utilidad = m.getPrecioVenta() - m.getPrecioCompra();\n    m.setPrecioVenta(m.getPrecioCompra() + utilidad * 1.08f);\n}</pre>'
      },
      {
        id: 'p2p-2-05', type: 'fill', lang: 'java',
        q: 'Buscar un alumno por legajo y actualizar su nota. Si no está, avisar.',
        code: `boolean encontrado = [[0]];
for (Alumno a : lista) {
    if (a.getLegajo() [[1]] legajo) {
        a.setNota1(nueva);
        encontrado = true;
        [[2]];
    }
}
if ([[3]]encontrado) {
    JOptionPane.showMessageDialog(null, "No se encontró");
}`,
        blanks: [
          { a: ['false'], hint: 'Arranca sin encontrar.' },
          { a: ['=='], hint: 'El legajo es int: ¿cómo se comparan los primitivos?' },
          { a: ['break'], hint: 'Ya lo encontraste: cortá el for.' },
          { a: ['!'], hint: 'Negación.' }
        ],
        hints: ['Patrón bandera: boolean en false, se pone true cuando lo encontrás.'],
        explain: '<p>Los <code>int</code> se comparan con <code>==</code>; los <code>String</code> con <code>equals</code>. El <code>break</code> evita seguir recorriendo.</p>'
      },
      {
        id: 'p2p-2-06', type: 'output', lang: 'java',
        q: '¿Qué imprime?',
        code: `ArrayList<String> l = new ArrayList<>();
l.add("A");
l.add("B");
l.add(1, "C");
l.remove(0);
System.out.println(l);
System.out.println(l.size());`,
        a: '[C, B]\n2',
        trace: [
          { line: 2, vars: { l: '[A]' }, out: '', note: '' },
          { line: 3, vars: { l: '[A, B]' }, out: '', note: '' },
          { line: 4, vars: { l: '[A, C, B]' }, out: '', note: 'add(1, x) inserta en la posición 1 y corre el resto.' },
          { line: 5, vars: { l: '[C, B]' }, out: '', note: 'remove(0) borra por posición.' },
          { line: 6, vars: {}, out: '[C, B]', note: 'ArrayList tiene toString con corchetes.' },
          { line: 7, vars: {}, out: '2', note: '' }
        ],
        hints: ['add con dos parámetros inserta en una posición.'],
        explain: '<p><code>add(i, x)</code> inserta; <code>remove(int)</code> borra por posición.</p>'
      },
      {
        id: 'p2p-2-07', type: 'fill', lang: 'java',
        q: 'Ordenar una <b>copia</b> de los aprobados por promedio, de mayor a menor (punto a).',
        code: `ArrayList<Alumno> aprobados = new ArrayList<>();
for (Alumno a : lista) {
    if (a.[[0]]()) aprobados.add(a);
}
aprobados.sort((x, y) -> Double.compare([[1]].promedio(), [[2]].promedio()));`,
        blanks: [
          { a: ['aprobado'], hint: 'El método boolean de la clase.' },
          { a: ['y'], hint: 'Para mayor a menor se invierte el orden.' },
          { a: ['x'], hint: '' }
        ],
        hints: ['compare(x, y) ordena de menor a mayor. ¿Y si los das vuelta?'],
        explain: '<p><code>Double.compare(y.promedio(), x.promedio())</code> → descendente. Ordenar una copia no altera la lista original.</p>'
      },
      {
        id: 'p2p-2-08', type: 'fill', lang: 'java',
        q: 'Punto g) Pasar de curso a los aprobados. En 5º se emite “Alumno Egresado”.',
        code: `for (Alumno a : lista) {
    if (a.aprobado()) {
        if (a.getCurso() [[0]] 5) {
            a.setCurso(a.getCurso() [[1]]);
        } [[2]] {
            System.out.println(a.getNombre() + ": Alumno Egresado");
        }
    }
}`,
        blanks: [
          { a: ['<'], hint: 'Cursos 1, 2, 3 y 4.' },
          { a: ['+ 1', '+1'], hint: 'Pasa al siguiente.' },
          { a: ['else'], hint: '' }
        ],
        hints: ['¿Qué cursos pasan? ¿Cuál egresa?'],
        explain: '<p>Cursos menores a 5 suben uno; el de 5º egresa.</p>'
      },
      {
        id: 'p2p-2-09', type: 'steps',
        q: 'Lista de alumnos (nota1, nota2, asistencia): Ana (7, 8, 90), Beto (6, 5, 80), Caro (9, 9, 60), Dani (6, 6, 70). Aprobado = promedio ≥ 6 y asistencia ≥ 70.',
        steps: [
          { q: 'Promedio de Beto', a: 5.5, tol: 0.01 },
          { q: '¿Cuántos aprobados hay?', a: 2, tol: 0, hint: 'Revisá las DOS condiciones en cada uno.', explain: 'Ana (7.5, 90) y Dani (6, 70). Caro tiene 9 pero asistencia 60.' },
          { q: '¿Cuántos libres (no aprobados)?', a: 2, tol: 0, explain: 'Beto y Caro.' },
          { q: 'Primer alumno del listado de aprobados ordenado por promedio descendente', text: true, a: ['Ana'], explain: 'Ana 7.5 > Dani 6.' }
        ],
        hints: ['El operador && exige que se cumplan las dos.'],
        explain: '<p>Los libres son exactamente los que <b>no</b> cumplen <code>aprobado()</code>: <code>if (!a.aprobado())</code>.</p>'
      },
      {
        id: 'p2p-2-10', type: 'match', q: 'Uní cada operación con su código.',
        pairs: [
          { l: 'Borrar por condición en una línea', r: 'lista.removeIf(m -> m.getStock() == 0);' },
          { l: '¿La lista no tiene nada?', r: 'lista.isEmpty()' },
          { l: 'Obtener el tercer elemento', r: 'lista.get(2)' },
          { l: 'Vaciar la lista', r: 'lista.clear();' },
          { l: 'Copia de la lista', r: 'new ArrayList<>(lista)' }
        ],
        explain: '<p>Los índices empiezan en 0: el tercero es <code>get(2)</code>.</p>'
      }
    ]
  },

  /* ============================================================ 3 */
  {
    id: 'p2p-3',
    title: 'Componentes Swing en código',
    level: 2,
    lesson: `
<p>Todo evento sigue el ciclo <b>leer → validar → procesar → mostrar → limpiar</b>. Lo que cambia es cómo se lee cada componente:</p>
<table>
<tr><th>Componente</th><th>Leer</th><th>Escribir / limpiar</th></tr>
<tr><td>JTextField</td><td><code>txt.getText().trim()</code></td><td><code>txt.setText("")</code></td></tr>
<tr><td>JCheckBox</td><td><code>chk.isSelected()</code></td><td><code>chk.setSelected(false)</code></td></tr>
<tr><td>JRadioButton</td><td><code>rb.isSelected()</code> + if/else if</td><td><code>grupo.clearSelection()</code></td></tr>
<tr><td>JSpinner</td><td><code>(int) spn.getValue()</code></td><td><code>spn.setValue(2026)</code></td></tr>
<tr><td>JComboBox</td><td><code>cmb.getSelectedItem().toString()</code></td><td><code>cmb.setSelectedIndex(0)</code></td></tr>
<tr><td>JList</td><td><code>lst.getSelectedIndex()</code> (−1 si nada)</td><td><code>modelo.clear()</code></td></tr>
</table>
<pre class="code java">String txt = txtEdad.getText().trim();
if (txt.isEmpty()) { JOptionPane.showMessageDialog(this, "Completá la edad"); return; }
try {
    int edad = Integer.parseInt(txt);
} catch (NumberFormatException e) {
    JOptionPane.showMessageDialog(this, "La edad debe ser numérica");
}</pre>`,
    exercises: [
      {
        id: 'p2p-3-01', type: 'fill', lang: 'java',
        q: 'Práctica 1, ej. 3: botón que calcula el promedio de tres números. Completá la lectura y la validación.',
        mock: { title: 'Tres números', rows: [
          [{ k: 'label', t: 'Número 1:' }, { k: 'text', v: '8', id: 'txtN1' }],
          [{ k: 'label', t: 'Número 2:' }, { k: 'text', v: 'abc', id: 'txtN2' }],
          [{ k: 'label', t: 'Número 3:' }, { k: 'text', v: '5', id: 'txtN3' }],
          [{ k: 'button', t: 'Calcular', id: 'btnCalcular' }, { k: 'label', t: 'Promedio: ', id: 'lblResultado' }]
        ] },
        code: `private void btnCalcularActionPerformed(java.awt.event.ActionEvent evt) {
    [[0]] {
        double n1 = Double.[[1]](txtN1.[[2]]());
        double n2 = Double.parseDouble(txtN2.getText());
        double n3 = Double.parseDouble(txtN3.getText());
        double prom = (n1 + n2 + n3) / 3;
        lblResultado.[[3]]("Promedio: " + prom);
    } catch ([[4]] e) {
        JOptionPane.showMessageDialog(this, "Ingresá números válidos");
    }
}`,
        blanks: [
          { a: ['try'], hint: 'Bloque que puede fallar.' },
          { a: ['parseDouble'], hint: 'Convierte String → double.' },
          { a: ['getText'], hint: 'Leer el JTextField.' },
          { a: ['setText'], hint: 'Mostrar en la JLabel.' },
          { a: ['NumberFormatException'], hint: '¿Qué lanza parseDouble("abc")?' }
        ],
        hints: ['Mirá la maqueta: hay un "abc". ¿Qué pasa al convertirlo?'],
        explain: '<p>Con <code>"abc"</code> en txtN2, <code>parseDouble</code> lanza <code>NumberFormatException</code>; sin try/catch el programa explota en consola.</p>'
      },
      {
        id: 'p2p-3-02', type: 'fill', lang: 'java',
        q: 'Práctica 2: armar el mensaje con los deportes elegidos (JCheckBox).',
        mock: { title: 'Deportes', rows: [
          [{ k: 'check', t: 'Vóley', on: true, id: 'chkVoley' }, { k: 'check', t: 'Fútbol', on: false, id: 'chkFutbol' }, { k: 'check', t: 'Básquet', on: true, id: 'chkBasquet' }],
          [{ k: 'button', t: 'Aceptar', id: 'btnAceptar' }, { k: 'button', t: 'Borrar', id: 'btnBorrar' }]
        ] },
        code: `String msg = "Deportes: ";
if (chkVoley.[[0]]())   msg += chkVoley.getText() + " ";
if (chkFutbol.isSelected())  msg += chkFutbol.getText() + " ";
if (chkBasquet.isSelected()) msg += chkBasquet.[[1]]() + " ";
JOptionPane.[[2]](this, msg);`,
        blanks: [
          { a: ['isSelected'], hint: 'Devuelve true si está tildado.' },
          { a: ['getText'], hint: 'El texto de la casilla.' },
          { a: ['showMessageDialog'], hint: 'Mensaje emergente.' }
        ],
        hints: ['Cada checkbox se pregunta por separado: varios ifs, NO else if.'],
        explain: '<p>Con los checkboxes se usan <b>if independientes</b> porque se pueden marcar varios. Con la maqueta: “Deportes: Vóley Básquet”.</p>'
      },
      {
        id: 'p2p-3-03', type: 'output', lang: 'java',
        q: 'Con la maqueta de arriba (Vóley y Básquet tildados), ¿qué muestra este código mal hecho?',
        mock: { title: 'Deportes', rows: [
          [{ k: 'check', t: 'Vóley', on: true, id: 'chkVoley' }, { k: 'check', t: 'Fútbol', on: false, id: 'chkFutbol' }, { k: 'check', t: 'Básquet', on: true, id: 'chkBasquet' }]
        ] },
        code: `String msg = "";
if (chkVoley.isSelected()) msg += "Vóley ";
else if (chkFutbol.isSelected()) msg += "Fútbol ";
else if (chkBasquet.isSelected()) msg += "Básquet ";
System.out.println(msg.trim());`,
        a: 'Vóley',
        trace: [
          { line: 2, vars: { 'chkVoley.isSelected()': 'true', msg: '"Vóley "' }, out: '', note: 'Entra al primer if.' },
          { line: 3, vars: {}, out: '', note: 'Como el if entró, los else if se saltean.' },
          { line: 5, vars: {}, out: 'Vóley', note: 'Se perdió Básquet.' }
        ],
        hints: ['¿Qué hace un else if cuando el if anterior fue verdadero?'],
        explain: '<p>El <code>else if</code> sirve para radio buttons (una sola opción). Con checkboxes perdés selecciones.</p>'
      },
      {
        id: 'p2p-3-04', type: 'fill', lang: 'java',
        q: 'Radio buttons de provincia: determinar cuál está elegido y validar que haya uno.',
        mock: { title: 'Provincia', rows: [
          [{ k: 'radio', t: 'Neuquén', on: false, id: 'rbNeuquen' }, { k: 'radio', t: 'Chubut', on: false, id: 'rbChubut' }, { k: 'radio', t: 'Tierra del Fuego', on: true, id: 'rbTdf' }]
        ] },
        code: `String prov;
if (rbNeuquen.isSelected()) prov = "Neuquén";
[[0]] (rbChubut.isSelected()) prov = "Chubut";
else if (rbTdf.isSelected()) prov = "Tierra del Fuego";
[[1]] {
    JOptionPane.showMessageDialog(this, "Elegí una provincia");
    [[2]];
}`,
        blanks: [
          { a: ['else if'], hint: 'Solo una puede estar elegida.' },
          { a: ['else'], hint: 'Ninguna elegida.' },
          { a: ['return'], hint: 'Cortar el método.' }
        ],
        hints: ['¿Qué pasa si no eligió ninguna? Hay que cortar el evento.'],
        explain: '<p>Para que solo se marque uno, los radios tienen que estar en el mismo <code>ButtonGroup</code> (propiedad <i>buttonGroup</i> en NetBeans).</p>'
      },
      {
        id: 'p2p-3-05', type: 'fill', lang: 'java',
        q: 'Configurar el JSpinner del año de ingreso (como en la foto: 2026) en el constructor del form.',
        mock: { title: 'Registro de Alumno', rows: [[{ k: 'label', t: 'Año de Ingreso:' }, { k: 'spin', v: '2.026', id: 'spnAnio' }]] },
        code: `public FAlumno() {
    initComponents();
    spnAnio.setModel(new [[0]](2026, 2000, 2030, 1));
    spnAnio.setEditor(new JSpinner.NumberEditor(spnAnio, [[1]]));
}

// al leer:
int anio = ([[2]]) spnAnio.[[3]]();`,
        blanks: [
          { a: ['SpinnerNumberModel'], hint: 'Modelo numérico (inicial, min, max, paso).' },
          { a: ['"#"'], hint: 'Patrón para que no muestre 2.026 con separador.' },
          { a: ['int'], hint: 'getValue devuelve Object: hay que castear.' },
          { a: ['getValue'], hint: '' }
        ],
        hints: ['La maqueta muestra “2.026”: eso es el separador de miles del editor por defecto.'],
        explain: '<p><code>SpinnerNumberModel(valorInicial, mínimo, máximo, paso)</code>. El <code>NumberEditor</code> con <code>"#"</code> saca el punto de miles.</p>'
      },
      {
        id: 'p2p-3-06', type: 'fill', lang: 'java',
        q: 'Práctica 3, ej. 7: agregar un color al combo y borrar el último.',
        code: `private void btnConfirmarActionPerformed(java.awt.event.ActionEvent evt) {
    String color = txtNuevoColor.getText().trim();
    if (!color.[[0]]()) {
        cmbColores.[[1]](color);
    }
}

private void btnBorrarActionPerformed(java.awt.event.ActionEvent evt) {
    int n = cmbColores.[[2]]();
    if (n > 0) cmbColores.removeItemAt([[3]]);
}`,
        blanks: [
          { a: ['isEmpty'], hint: '¿Está vacío?' },
          { a: ['addItem'], hint: 'Agregar al combo.' },
          { a: ['getItemCount'], hint: 'Cantidad de elementos del combo.' },
          { a: ['n - 1', 'n-1'], hint: 'Índices desde 0.' }
        ],
        hints: ['El último elemento de algo con n elementos está en la posición...'],
        explain: '<p>En un combo con n elementos el último está en <code>n - 1</code>. Se protege con <code>if (n &gt; 0)</code>.</p>'
      },
      {
        id: 'p2p-3-07', type: 'order', lang: 'java',
        q: 'Práctica 3, ej. 9: JList de frutas. Ordená la declaración, el vínculo y el evento Agregar.',
        lines: [
          'private DefaultListModel<String> modelo = new DefaultListModel<>();',
          'public FFrutas() {',
          '    initComponents();',
          '    lstFrutas.setModel(modelo);',
          '}',
          'private void btnAgregarActionPerformed(java.awt.event.ActionEvent evt) {',
          '    modelo.addElement(txtFruta.getText());',
          '    txtFruta.setText("");',
          '}'
        ],
        distractors: ['    lstFrutas.addElement(txtFruta.getText());'],
        hints: ['Los datos se agregan al MODELO, no al JList.', 'setModel va después de initComponents.'],
        explain: '<p>El JList solo muestra; los datos viven en el <code>DefaultListModel</code>. Si no hacés <code>setModel</code>, agregás al modelo pero la lista no muestra nada.</p>'
      },
      {
        id: 'p2p-3-08', type: 'classify', q: '¿Qué componente usarías para cada dato del formulario?',
        cats: ['JTextField', 'JCheckBox', 'JRadioButton + ButtonGroup', 'JComboBox', 'JSpinner'],
        items: [
          { t: 'Nombre y apellido', c: 0, why: 'Texto libre.' },
          { t: 'Deportes que practica (varios)', c: 1, why: 'Se pueden marcar varios.' },
          { t: 'Sexo (una de 2-3 opciones)', c: 2, why: 'Pocas opciones, una sola.' },
          { t: 'Carrera (lista larga de una opción)', c: 3, why: 'Muchas opciones, una sola: combo.' },
          { t: 'Año de ingreso', c: 4, why: 'Número en un rango con flechitas.' },
          { t: 'Ciudad: Río Grande / Tolhuin / Ushuaia', c: 3, why: 'En la foto del parcial es un combo (también valdría radio).' },
          { t: 'DNI', c: 0, why: 'Se ingresa por teclado y se valida.' }
        ],
        hints: ['¿Una o varias? ¿Pocas o muchas opciones? ¿Es un número en rango?'],
        explain: '<p>Mapa rápido de la guía: varias → checkbox; una entre pocas → radio; una entre muchas → combo; número/fecha → spinner.</p>'
      },
      {
        id: 'p2p-3-09', type: 'fill', lang: 'java',
        q: 'Práctica 2, ej. 8: “Tiene hijos: Sí” habilita el spinner de cantidad.',
        code: `// en el constructor:
spnHijos.[[0]](false);

private void rbHijosSiActionPerformed(java.awt.event.ActionEvent evt) {
    spnHijos.setEnabled([[1]]);
}
private void rbHijosNoActionPerformed(java.awt.event.ActionEvent evt) {
    spnHijos.setEnabled([[2]]);
}`,
        blanks: [
          { a: ['setEnabled'], hint: 'Gris, no se puede tocar (sigue visible).' },
          { a: ['true'], hint: '' },
          { a: ['false'], hint: '' }
        ],
        hints: ['setVisible lo oculta; setEnabled lo deshabilita.'],
        explain: '<p><code>setEnabled(false)</code> = visible pero gris. <code>setVisible(false)</code> = desaparece.</p>'
      }
    ]
  },

  /* ============================================================ 4 */
  {
    id: 'p2p-4',
    title: 'JTable + DefaultTableModel (ABM)',
    level: 2,
    lesson: `
<p>La JTable es lo que más puntos da. Los datos viven en el <b>modelo</b>; la tabla solo los muestra. La forma más prolija para el parcial: la <b>lista de objetos es la verdad</b> y la tabla se recarga desde ella.</p>
<pre class="code java">private DefaultTableModel modelo = new DefaultTableModel();

public FAlumno() {
    initComponents();
    modelo.addColumn("Legajo");
    modelo.addColumn("Nombre");
    modelo.addColumn("DNI");
    tblAlumnos.setModel(modelo);
}

private void cargarTabla() {
    modelo.setRowCount(0);                       // vacía la tabla
    for (Alumno a : lista) {
        modelo.addRow(new Object[]{ a.getLegajo(), a.getNombre(), a.getDni() });
    }
}

private void btnEliminarActionPerformed(java.awt.event.ActionEvent evt) {
    int fila = tblAlumnos.getSelectedRow();     // -1 si no eligió
    if (fila == -1) {
        JOptionPane.showMessageDialog(this, "Seleccioná una fila");
        return;
    }
    lista.remove(fila);                         // misma posición que en la tabla
    cargarTabla();
}</pre>
<ul><li><code>getValueAt(fila, col)</code> devuelve <code>Object</code> → <code>.toString()</code>.</li>
<li>Total al pie: <code>modelo.getRowCount()</code>.</li></ul>`,
    exercises: [
      {
        id: 'p2p-4-01', type: 'order', lang: 'java',
        q: 'Ordená el constructor del formulario de clientes (Práctica 4).',
        lines: [
          'public FClientes() {',
          '    initComponents();',
          '    this.setLocationRelativeTo(null);',
          '    modelo.addColumn("Nombre y Apellido");',
          '    modelo.addColumn("Email");',
          '    modelo.addColumn("DNI");',
          '    tblClientes.setModel(modelo);',
          '}'
        ],
        distractors: ['    tblClientes.addColumn("DNI");', '    initComponents(modelo);'],
        hints: ['initComponents primero: crea los componentes. Si usás tblClientes antes, es null.'],
        explain: '<p>Las columnas se agregan al <b>modelo</b>, y el modelo se vincula con <code>setModel</code>.</p>'
      },
      {
        id: 'p2p-4-02', type: 'fill', lang: 'java',
        q: 'Botón Aceptar: crear el objeto, agregarlo a la lista y recargar la tabla.',
        mock: { title: 'Registro de Alumno', rows: [
          [{ k: 'label', t: 'Legajo:' }, { k: 'text', v: '', id: 'txtLegajo', off: true }, { k: 'label', t: 'Ciudad:' }, { k: 'combo', v: 'Río Grande', id: 'cmbCiudad' }],
          [{ k: 'label', t: 'Nombre y Apellido:' }, { k: 'text', v: 'Julieta Viconi', id: 'txtNombre' }, { k: 'label', t: 'Carrera:' }, { k: 'combo', v: 'Tec. Univ. en Programación', id: 'cmbCarrera' }],
          [{ k: 'label', t: 'DNI:' }, { k: 'text', v: '12345678', id: 'txtDni' }, { k: 'label', t: 'Año de Ingreso:' }, { k: 'spin', v: '2026', id: 'spnAnio' }],
          [{ k: 'button', t: 'Aceptar', id: 'btnAceptar' }, { k: 'button', t: 'Modificar', id: 'btnModificar' }, { k: 'button', t: 'Eliminar', id: 'btnEliminar' }, { k: 'button', t: 'Borrar', id: 'btnBorrar' }, { k: 'button', t: 'Salir', id: 'btnSalir' }]
        ], table: { cols: ['Legajo', 'Nombre y Apellido', 'DNI', 'Ciudad', 'Carrera', 'Año Ingreso'], rows: [] } },
        code: `private void btnAceptarActionPerformed(java.awt.event.ActionEvent evt) {
    String nombre = txtNombre.getText().trim();
    String dni = txtDni.getText().trim();
    if (nombre.isEmpty() [[0]] dni.isEmpty()) {
        JOptionPane.showMessageDialog(this, "Completá todos los campos");
        return;
    }
    String ciudad = cmbCiudad.[[1]]().toString();
    String carrera = cmbCarrera.getSelectedItem().toString();
    int anio = (int) spnAnio.getValue();

    Alumno a = [[2]] Alumno(nombre, dni, ciudad, carrera, anio);
    inst.[[3]](a);
    [[4]]();
    limpiar();
}`,
        blanks: [
          { a: ['||'], hint: 'Si falta UNO u OTRO.' },
          { a: ['getSelectedItem'], hint: 'Elemento elegido del combo.' },
          { a: ['new'], hint: 'Crear el objeto.' },
          { a: ['agregar', 'agregarPersona', 'add'], hint: 'Método de la Institución que agrega a su ArrayList.' },
          { a: ['cargarTabla'], hint: 'Refrescar la tabla desde la lista.' }
        ],
        hints: ['Orden: leer → validar → crear objeto → guardar → mostrar → limpiar.', 'El legajo NO se lee: lo genera el constructor.'],
        explain: '<p>El txtLegajo está deshabilitado porque el legajo lo pone la clase. Validás con <code>||</code> (si falta cualquiera).</p>'
      },
      {
        id: 'p2p-4-03', type: 'bug', lang: 'java',
        q: 'Al apretar Eliminar sin elegir fila, el programa tira <code>ArrayIndexOutOfBoundsException: -1</code>. ¿Qué línea falta corregir?',
        code: `private void btnEliminarActionPerformed(java.awt.event.ActionEvent evt) {
    int fila = tblAlumnos.getSelectedRow();
    lista.remove(fila);
    cargarTabla();
}`,
        bad: [3],
        why: 'Si no hay fila elegida, <code>getSelectedRow()</code> devuelve −1 y <code>remove(-1)</code> explota. Hay que validar antes.',
        fix: '    if (fila == -1) { JOptionPane.showMessageDialog(this, "Seleccioná una fila"); return; } lista.remove(fila);',
        hints: ['¿Qué devuelve getSelectedRow si el usuario no hizo clic en ninguna fila?'],
        explain: '<p>Siempre: <code>if (fila == -1) { mensaje; return; }</code> antes de usar el índice.</p>'
      },
      {
        id: 'p2p-4-04', type: 'fill', lang: 'java',
        q: 'Botón Modificar: pasar los datos de la fila elegida a los campos.',
        code: `int fila = tblAlumnos.getSelectedRow();
if (fila [[0]] 0) {
    Alumno a = (Alumno) inst.getLista().[[1]](fila);
    txtLegajo.setText(String.[[2]](a.getLegajo()));
    txtNombre.setText(a.getNombre());
    cmbCiudad.[[3]](a.getCiudad());
    spnAnio.setValue(a.getAnioIngreso());
}`,
        blanks: [
          { a: ['>='], hint: 'Hay fila si el índice es 0 o más.' },
          { a: ['get'], hint: 'Obtener de la lista por posición.' },
          { a: ['valueOf'], hint: 'int → String.' },
          { a: ['setSelectedItem'], hint: 'Elegir en el combo un valor (no un índice).' }
        ],
        hints: ['setText recibe String, el legajo es int.'],
        explain: '<p><code>String.valueOf(int)</code> (o <code>"" + legajo</code>) convierte. <code>setSelectedItem</code> elige por valor; <code>setSelectedIndex</code> por posición.</p>'
      },
      {
        id: 'p2p-4-05', type: 'output', lang: 'java',
        q: 'La tabla tiene 3 filas. Se ejecuta esto (cargarTabla mal hecho, se llama 2 veces). ¿Qué imprime?',
        code: `// lista tiene 3 alumnos
private void cargarTabla() {
    for (Alumno a : lista) {
        modelo.addRow(new Object[]{a.getLegajo(), a.getNombre()});
    }
}
// modelo arranca vacío
cargarTabla();
cargarTabla();
System.out.println(modelo.getRowCount());`,
        a: '6',
        trace: [
          { line: 8, vars: { 'modelo.getRowCount()': '3' }, out: '', note: 'Primera carga: 3 filas.' },
          { line: 9, vars: { 'modelo.getRowCount()': '6' }, out: '', note: 'No se vació: se duplican las filas.' },
          { line: 10, vars: {}, out: '6', note: 'Falta modelo.setRowCount(0) al principio.' }
        ],
        hints: ['¿Alguien vacía el modelo antes de volver a cargar?'],
        explain: '<p><code>modelo.setRowCount(0);</code> como primera línea de <code>cargarTabla()</code> evita filas duplicadas.</p>'
      },
      {
        id: 'p2p-4-06', type: 'fill', lang: 'java',
        q: 'Práctica 4, ej. 4: contar cuántas mascotas son “Perro” (columna 1).',
        code: `int perros = 0;
for (int i = 0; i < modelo.[[0]](); i++) {
    if (modelo.[[1]](i, 1).toString().[[2]]("Perro")) {
        perros++;
    }
}
lblTotal.setText("Perros: " + perros);`,
        blanks: [
          { a: ['getRowCount'], hint: 'Cantidad de filas.' },
          { a: ['getValueAt'], hint: '(fila, columna)' },
          { a: ['equals', 'equalsIgnoreCase'], hint: 'Comparar texto.' }
        ],
        hints: ['Recorrés filas, mirás una columna y contás.'],
        explain: '<p>Se puede generalizar en <code>contar(int columna, String valor)</code> y reusarlo en todos los botones de informe.</p>'
      },
      {
        id: 'p2p-4-07', type: 'steps',
        q: 'Tabla de mascotas (Especie, Año de nacimiento): Perro 2001, Gato 2010, Perro 2018, Loro 2003, Perro 2004. Año actual 2026.',
        mock: { title: 'Mascotas', rows: [[{ k: 'button', t: 'Perros', id: 'btnPerros' }, { k: 'button', t: 'Más de 20 años', id: 'btnViejas' }]],
          table: { cols: ['Nombre', 'Especie', 'Año Nac.'], rows: [['Toby', 'Perro', '2001'], ['Michi', 'Gato', '2010'], ['Rocco', 'Perro', '2018'], ['Pepe', 'Loro', '2003'], ['Luna', 'Perro', '2004']] } },
        steps: [
          { q: 'modelo.getRowCount()', a: 5, tol: 0 },
          { q: 'Resultado de contar(1, "Perro")', a: 3, tol: 0 },
          { q: 'Mascotas con más de 20 años (2026 − año > 20)', a: 3, tol: 0, hint: 'Hacé 2026 − año para cada una y fijate cuáles dan más de 20.', explain: 'Toby (25), Pepe (23) y Luna (22) → 3.' },
          { q: 'Si se elimina la fila seleccionada 0, ¿qué nombre queda en la fila 0?', text: true, a: ['Michi'], explain: 'Las filas se corren hacia arriba.' }
        ],
        hints: ['Hacé la cuenta 2026 − año para cada una.'],
        explain: '<p>Ojo: 2026−2004 = 22 &gt; 20, también cuenta. Las correctas son 3 (Toby, Pepe, Luna).</p>'
      },
      {
        id: 'p2p-4-08', type: 'bug', lang: 'java',
        q: 'La tabla nunca muestra datos aunque <code>addRow</code> se ejecuta. ¿Qué línea está mal?',
        code: `private DefaultTableModel modelo = new DefaultTableModel();

public FClientes() {
    initComponents();
    modelo.addColumn("Nombre");
    modelo.addColumn("DNI");
    DefaultTableModel modelo = new DefaultTableModel();
    tblClientes.setModel(modelo);
}`,
        bad: [7],
        why: 'Se declara OTRO <code>modelo</code> local (sin columnas) que tapa al atributo; la tabla queda vinculada al local y los <code>addRow</code> van al atributo.',
        fix: '    // borrar esa línea: usar el atributo modelo',
        hints: ['¿Cuántas variables llamadas modelo hay?'],
        explain: '<p>Una variable local con el mismo nombre que un atributo lo <b>oculta</b> (shadowing). Declará el modelo una sola vez como atributo.</p>'
      },
      {
        id: 'p2p-4-09', type: 'fill', lang: 'java',
        q: 'Habilitar Modificar y Eliminar solo cuando se hace clic en una fila (evento mouseClicked).',
        code: `private void tblClientesMouseClicked(java.awt.event.MouseEvent evt) {
    boolean hayFila = tblClientes.getSelectedRow() [[0]] 0;
    btnModificar.[[1]](hayFila);
    btnEliminar.setEnabled(hayFila);
}`,
        blanks: [
          { a: ['>='], hint: '' },
          { a: ['setEnabled'], hint: '' }
        ],
        hints: ['En NetBeans: clic derecho en la tabla → Events → Mouse → mouseClicked.'],
        explain: '<p>En el constructor arrancan con <code>setEnabled(false)</code> y se habilitan al elegir fila.</p>'
      }
    ]
  },

  /* ============================================================ 5 */
  {
    id: 'p2p-5',
    title: 'Del enunciado al diagrama de clases',
    level: 2,
    lesson: `
<p>Antes de programar, el parcial pide el <b>diagrama de clases</b>. Método:</p>
<ol>
<li><b>Sustantivos</b> con datos propios → clases (Persona, Alumno, Institución).</li>
<li>“X <b>es un</b> Y” → herencia: X extends Y. Lo común sube a la superclase.</li>
<li>“Todos deben poder…” pero el cálculo “depende del tipo” → método <b>abstracto</b> en la superclase, y la superclase es <b>abstract</b>.</li>
<li>“La concesionaria administra / tiene muchos…” + “pueden existir independientemente” → <b>agregación</b> (rombo vacío) con <code>ArrayList&lt;Vehiculo&gt;</code>.</li>
<li>Los datos de ese objeto → atributos; los verbos → métodos.</li>
</ol>
<p>En UML: <code>-</code> private, <code>+</code> public, <code>#</code> protected; lo abstracto en <i>cursiva</i> o con <code>{abstract}</code>.</p>`,
    exercises: [
      {
        id: 'p2p-5-01', type: 'classify',
        q: 'Concesionaria: ¿dónde va cada atributo? (Vehículo es la superclase)',
        cats: ['Vehiculo', 'Auto', 'Camioneta', 'Concesionaria'],
        items: [
          { t: 'código (auto incremental)', c: 0, why: 'Todos los vehículos lo tienen.' },
          { t: 'marca, modelo, año', c: 0, why: 'Comunes a todos.' },
          { t: 'precio base', c: 0, why: 'Común: el incremento cambia, la base no.' },
          { t: 'cantidad de puertas', c: 1, why: 'Solo de autos.' },
          { t: 'tipo de combustible', c: 1, why: 'Solo de autos.' },
          { t: 'tipo de cabina', c: 2, why: 'Solo de camionetas.' },
          { t: 'capacidad de carga en kg', c: 2, why: 'Solo de camionetas.' },
          { t: 'ArrayList&lt;Vehiculo&gt; vehiculos', c: 3, why: 'Es la agregación: la concesionaria administra vehículos.' }
        ],
        hints: ['Si lo tienen TODOS los vehículos, sube a la superclase.'],
        explain: '<p>Lo común en la superclase evita repetir código; cada hija agrega solo lo suyo.</p>'
      },
      {
        id: 'p2p-5-02', type: 'mc',
        q: '“Todos los vehículos deben poder obtener su precio final de venta. El cálculo dependerá de cada tipo de vehículo.” ¿Cómo se modela?',
        viz: { kind: 'uml', classes: [
          { name: 'Vehiculo', abstract: true, attrs: ['-codigo: int', '-marca: String', '-precioBase: double'], methods: ['+precioFinal(): double {abstract}', '+mostrarDatos(): String'] },
          { name: 'Auto', attrs: ['-puertas: int', '-combustible: String'], methods: ['+precioFinal(): double'] },
          { name: 'Camioneta', attrs: ['-cabina: String', '-cargaKg: double'], methods: ['+precioFinal(): double'] }
        ], links: [{ from: 'Auto', to: 'Vehiculo', type: 'herencia' }, { from: 'Camioneta', to: 'Vehiculo', type: 'herencia' }] },
        options: [
          { t: 'Método <code>abstract</code> en Vehiculo, redefinido en Auto y Camioneta', ok: true, why: 'Todos lo tienen (está en la superclase) pero cada hija lo implementa a su manera: polimorfismo.' },
          { t: 'Método <code>precioFinal()</code> solo en Auto y en Camioneta, nada en Vehiculo', ok: false, why: 'Entonces no podés llamar <code>v.precioFinal()</code> sobre un <code>Vehiculo</code> de la lista.' },
          { t: 'Un if en Vehiculo que pregunte el tipo', ok: false, why: 'La superclase no debería conocer a sus hijas; eso es lo que resuelve el polimorfismo.' },
          { t: 'Un atributo precioFinal en Vehiculo', ok: false, why: 'Es un dato derivado: se calcula, no se guarda.' }
        ],
        hints: ['“Todos deben poder” → está en la superclase. “Depende del tipo” → cada hija lo resuelve.'],
        explain: '<p>Método abstracto ⇒ la clase Vehiculo también es <code>abstract</code> (no se puede hacer <code>new Vehiculo()</code>).</p>'
      },
      {
        id: 'p2p-5-03', type: 'classify',
        q: 'Relación entre clases: ¿qué es cada frase?',
        cats: ['Herencia', 'Agregación', 'Composición'],
        items: [
          { t: 'Un alumno es una persona', c: 0, why: '“es un” → extends.' },
          { t: 'La institución tiene alumnos y docentes; las personas existen sin la institución', c: 1, why: 'Parte independiente del todo → rombo vacío.' },
          { t: 'Un panal tiene abejas que crea y que mueren con él', c: 2, why: 'La parte nace y muere con el todo.' },
          { t: 'Una silla es un mueble', c: 0, why: '“es un”.' },
          { t: 'La biblioteca administra libros y revistas que existen por su cuenta', c: 1, why: 'Agregación.' },
          { t: 'Un pedido tiene sus líneas de detalle, que no existen sin el pedido', c: 2, why: 'Composición.' }
        ],
        hints: ['¿“es un” o “tiene”? Y si tiene: ¿la parte sobrevive al todo?'],
        explain: '<p>Truco en código: si el <code>new</code> de la parte está dentro del todo → composición; si llega por parámetro (el form crea el alumno y se lo pasa a la institución) → agregación.</p>'
      },
      {
        id: 'p2p-5-04', type: 'mc',
        q: 'Mirá el diagrama. ¿Qué indica el rombo vacío del lado de Mueblería?',
        viz: { kind: 'uml', classes: [
          { name: 'Muebleria', attrs: ['-muebles: ArrayList<Mueble>'], methods: ['+agregar(m: Mueble)', '+eliminar(cod: int)'] },
          { name: 'Mueble', abstract: true, attrs: ['-codigo: int', '-descripcion: String'], methods: ['+mostrarDatos(): String'] },
          { name: 'Silla', attrs: ['-patas: int', '-respaldo: boolean'], methods: ['+mostrarDatos(): String'] },
          { name: 'Mesa', attrs: ['-forma: String', '-personas: int'], methods: ['+mostrarDatos(): String'] }
        ], links: [{ from: 'Muebleria', to: 'Mueble', type: 'agregacion', m: '0..*' }, { from: 'Silla', to: 'Mueble', type: 'herencia' }, { from: 'Mesa', to: 'Mueble', type: 'herencia' }] },
        options: [
          { t: 'Agregación: la mueblería tiene muchos muebles que pueden existir sin ella', ok: true, why: 'Rombo vacío en el lado del todo.' },
          { t: 'Composición: si se borra la mueblería se borran los muebles', ok: false, why: 'Eso sería rombo lleno.' },
          { t: 'Herencia: Mueblería es un Mueble', ok: false, why: 'La herencia es la flecha con triángulo vacío.' },
          { t: 'Que Mueble es abstracta', ok: false, why: 'Eso se indica en el nombre de la clase (cursiva / {abstract}).' }
        ],
        hints: ['Rombo vacío vs. lleno.'],
        explain: '<p>El rombo va pegado al <b>todo</b>. Multiplicidad <code>0..*</code>: puede tener cero o muchos.</p>'
      },
      {
        id: 'p2p-5-05', type: 'classify',
        q: 'Biblioteca (Material / Libro / Revista / Biblioteca). ¿Dónde va cada cosa?',
        cats: ['Material', 'Libro', 'Revista', 'Biblioteca'],
        items: [
          { t: 'título, año de publicación, editorial', c: 0, why: 'Comunes.' },
          { t: 'nombre y apellido del autor', c: 1, why: 'Solo libros.' },
          { t: 'cantidad de páginas', c: 1, why: 'Solo libros.' },
          { t: 'número de edición', c: 2, why: 'Solo revistas.' },
          { t: 'mes de publicación', c: 2, why: 'Solo revistas.' },
          { t: 'listarLibrosPorAutor(autor)', c: 3, why: 'Recorre la colección: es de quien administra la lista.' },
          { t: 'static int ultimoCodigo', c: 0, why: 'El código es de todos los materiales.' }
        ],
        hints: ['Los listados recorren la colección: ¿quién tiene la colección?'],
        explain: '<p>Los métodos de búsqueda/listado van en la clase que tiene el <code>ArrayList</code> (la del lado del rombo).</p>'
      },
      {
        id: 'p2p-5-06', type: 'tf',
        q: 'Marcá V o F sobre el diseño de Institución / Persona / Alumno / Docente.',
        statements: [
          { t: 'Persona puede ser abstracta porque nunca se registra “una persona” sola.', ok: true, why: 'Solo se registran alumnos y docentes.' },
          { t: 'El legajo auto-incremental tiene que estar en Alumno y en Docente por separado.', ok: false, why: 'Iría en Persona: si no, alumno 1 y docente 1 tendrían el mismo legajo.' },
          { t: 'Institución tiene un <code>ArrayList&lt;Persona&gt;</code> que puede guardar alumnos y docentes.', ok: true, why: 'Polimorfismo: una lista del tipo padre acepta hijas.' },
          { t: '<code>mostrarDatos()</code> se redefine en Alumno con <code>@Override</code>.', ok: true, why: 'Es lo que pide la guía: redefinición de métodos.' },
          { t: 'Como es agregación, Institución crea los alumnos en su constructor.', ok: false, why: 'Eso es composición. En agregación el objeto se crea afuera (en el form) y se pasa con agregar().' }
        ],
        explain: '<p>Lista del tipo padre + método redefinido = polimorfismo en acción.</p>'
      },
      {
        id: 'p2p-5-07', type: 'fill', lang: 'java',
        q: 'Pasá a Java el diagrama: Silla hereda de Mueble.',
        viz: { kind: 'uml', classes: [
          { name: 'Mueble', abstract: true, attrs: ['#codigo: int', '#descripcion: String'], methods: ['+Mueble(desc: String)'] },
          { name: 'Silla', attrs: ['-patas: int', '-respaldo: boolean'], methods: ['+Silla(desc: String, patas: int, respaldo: boolean)'] }
        ], links: [{ from: 'Silla', to: 'Mueble', type: 'herencia' }] },
        code: `public [[0]] class Mueble { ... }

public class Silla [[1]] Mueble {
    private int patas;
    private boolean respaldo;

    public Silla(String desc, int patas, boolean respaldo) {
        [[2]](desc);
        this.patas = patas;
        this.respaldo = respaldo;
    }
}`,
        blanks: [
          { a: ['abstract'], hint: 'Está en cursiva / {abstract}.' },
          { a: ['extends'], hint: '' },
          { a: ['super'], hint: 'Llamada al constructor del padre, primera línea.' }
        ],
        hints: ['El # en UML es protected.'],
        explain: '<p><code>super(desc)</code> tiene que ser la <b>primera</b> instrucción del constructor de la hija.</p>'
      }
    ]
  },

  /* ============================================================ 6 */
  {
    id: 'p2p-6',
    title: 'Proyecto guiado: Concesionaria',
    level: 3,
    lesson: `
<p>El ejercicio completo de <b>Herencia y Abstracción</b>. Construilo en el orden en que lo harías en NetBeans:</p>
<ol><li><code>Vehiculo</code> abstracta con código automático y <code>precioFinal()</code> abstracto.</li>
<li><code>Auto</code> y <code>Camioneta</code> con <code>super(...)</code> y su <code>precioFinal()</code>.</li>
<li><code>Concesionaria</code> con <code>ArrayList&lt;Vehiculo&gt;</code> (agregación).</li>
<li>Formularios: registrar, modificar, eliminar, listados.</li></ol>
<table><tr><th>Auto (combustible)</th><th>Incremento</th><th>Camioneta (cabina)</th><th>Incremento</th></tr>
<tr><td>Nafta</td><td>5%</td><td>Simple</td><td>10%</td></tr>
<tr><td>Diésel</td><td>8%</td><td>Doble</td><td>18%</td></tr>
<tr><td>Híbrido</td><td>12%</td><td></td><td></td></tr>
<tr><td>Eléctrico</td><td>15%</td><td></td><td></td></tr></table>`,
    exercises: [
      {
        id: 'p2p-6-01', type: 'fill', lang: 'java',
        q: 'Paso 1: la clase abstracta Vehiculo.',
        code: `public [[0]] class Vehiculo {
    private static int ultimoCodigo = 0;
    protected int codigo;
    protected String marca, modelo;
    protected int anio;
    protected double precioBase;

    public Vehiculo(String marca, String modelo, int anio, double precioBase) {
        this.codigo = ++ultimoCodigo;
        this.marca = marca;
        this.modelo = modelo;
        this.anio = anio;
        this.precioBase = precioBase;
    }

    public abstract double [[1]]()[[2]]

    public String mostrarDatos() {
        return codigo + " - " + marca + " " + modelo + " (" + anio + ") $" + [[3]]();
    }
}`,
        blanks: [
          { a: ['abstract'], hint: 'Tiene un método sin cuerpo.' },
          { a: ['precioFinal'], hint: '' },
          { a: [';'], hint: 'Un método abstracto no tiene llaves.' },
          { a: ['precioFinal'], hint: 'Mostrar incluye el precio final: llamá al método (polimorfismo).' }
        ],
        hints: ['Un método abstracto termina en punto y coma.', 'mostrarDatos puede llamar a un método abstracto: en ejecución se usa el de la hija.'],
        explain: '<p><code>mostrarDatos()</code> en la superclase llama a <code>precioFinal()</code>; cuando el objeto es un Auto se ejecuta el de Auto. Eso es polimorfismo.</p>'
      },
      {
        id: 'p2p-6-02', type: 'fill', lang: 'java',
        q: 'Paso 2: precioFinal de Auto con switch.',
        code: `@Override
public double precioFinal() {
    double inc;
    [[0]] (combustible) {
        case "Nafta":     inc = 0.05; break;
        case "Diésel":    inc = [[1]]; break;
        case "Híbrido":   inc = 0.12; break;
        case "Eléctrico": inc = 0.15; [[2]];
        [[3]]:           inc = 0;
    }
    return precioBase * (1 + inc);
}`,
        blanks: [
          { a: ['switch'], hint: '' },
          { a: ['0.08'], hint: '8%' },
          { a: ['break'], hint: 'Si falta, sigue de largo al siguiente case.' },
          { a: ['default'], hint: 'Ningún caso coincide.' }
        ],
        hints: ['8% como decimal es...', 'precioBase * (1 + inc) es base + porcentaje.'],
        explain: '<p><code>precioBase</code> es accesible porque es <code>protected</code> en Vehiculo. Sin el <code>break</code> el eléctrico caería al default y quedaría en 0.</p>'
      },
      {
        id: 'p2p-6-03', type: 'steps',
        q: 'Calculá precios finales (como lo haría el programa).',
        steps: [
          { q: 'Auto híbrido, base $10.000.000', a: 11200000, tol: 1, unit: '$', explain: 'El ejemplo del enunciado: +12%.' },
          { q: 'Auto diésel, base $8.500.000', a: 9180000, tol: 1, unit: '$', hint: '8.500.000 × 1.08', explain: '8.500.000 × 1.08' },
          { q: 'Camioneta cabina doble, base $20.000.000', a: 23600000, tol: 1, unit: '$', hint: '× 1.18', explain: '+18%' },
          { q: 'Camioneta cabina simple, base $15.000.000', a: 16500000, tol: 1, unit: '$', explain: '+10%' },
          { q: 'Auto eléctrico al que le falta el break (cae al default con inc = 0), base $12.000.000', a: 12000000, tol: 1, unit: '$', hint: 'Fall-through: el default pisa inc.', explain: 'Sin break, inc se pisa con 0: precio = base. Bug clásico.' }
        ],
        hints: ['precio = base × (1 + porcentaje).'],
        explain: '<p>Verificá tu programa con el ejemplo del enunciado: 10.000.000 híbrido → 11.200.000.</p>'
      },
      {
        id: 'p2p-6-04', type: 'order', lang: 'java',
        q: 'Paso 2b: la clase Camioneta.',
        lines: [
          'public class Camioneta extends Vehiculo {',
          '    private String cabina;',
          '    private double cargaKg;',
          '    public Camioneta(String marca, String modelo, int anio, double base, String cabina, double cargaKg) {',
          '        super(marca, modelo, anio, base);',
          '        this.cabina = cabina;',
          '        this.cargaKg = cargaKg;',
          '    }',
          '    @Override',
          '    public double precioFinal() {',
          '        if (cabina.equals("Doble")) return precioBase * 1.18;',
          '        return precioBase * 1.10;',
          '    }',
          '}'
        ],
        distractors: ['        this.codigo = ++ultimoCodigo;', '        if (cabina == "Doble") return precioBase * 1.18;'],
        hints: ['El código lo genera el constructor de Vehiculo (vía super).', 'ultimoCodigo es private en Vehiculo: la hija no lo ve.'],
        explain: '<p>La hija no toca el contador: lo hace <code>super(...)</code>. Y los String con <code>equals</code>.</p>'
      },
      {
        id: 'p2p-6-05', type: 'fill', lang: 'java',
        q: 'Paso 3: Concesionaria (agregación).',
        code: `public class Concesionaria {
    private ArrayList<[[0]]> vehiculos = new ArrayList<>();

    public void agregar(Vehiculo v) {      // llega por parámetro: agregación
        vehiculos.add(v);
    }

    public ArrayList<Auto> autosPorCombustible(String comb) {
        ArrayList<Auto> res = new ArrayList<>();
        for (Vehiculo v : vehiculos) {
            if (v [[1]] Auto) {
                Auto a = ([[2]]) v;
                if (a.getCombustible().equals(comb)) res.add(a);
            }
        }
        return res;
    }
}`,
        blanks: [
          { a: ['Vehiculo'], hint: 'Tipo padre: guarda autos y camionetas.' },
          { a: ['instanceof'], hint: 'Preguntar el tipo real.' },
          { a: ['Auto'], hint: 'Downcasting.' }
        ],
        hints: ['getCombustible() existe en Auto, no en Vehiculo: ¿qué necesitás antes de llamarlo?'],
        explain: '<p><code>instanceof</code> + cast (downcasting) para acceder a lo propio de la hija.</p>'
      },
      {
        id: 'p2p-6-06', type: 'output', lang: 'java',
        q: '¿Qué imprime? (código arranca en 0; Auto(marca, modelo, año, base, puertas, combustible))',
        code: `Concesionaria c = new Concesionaria();
c.agregar(new Auto("Fiat", "Cronos", 2024, 100, 5, "Nafta"));
c.agregar(new Camioneta("Toyota", "Hilux", 2023, 200, "Doble", 1000));
c.agregar(new Auto("VW", "Polo", 2025, 300, 5, "Nafta"));
System.out.println(c.autosPorCombustible("Nafta").size());
for (Vehiculo v : c.getVehiculos()) {
    System.out.println(v.codigo + " " + v.precioFinal());
}`,
        a: '2\n1 105.0\n2 236.0\n3 315.0',
        trace: [
          { line: 2, vars: { 'ultimoCodigo': '1' }, out: '', note: 'Auto #1, base 100.' },
          { line: 3, vars: { 'ultimoCodigo': '2' }, out: '', note: 'Camioneta #2 (el contador es de Vehiculo, compartido).' },
          { line: 4, vars: { 'ultimoCodigo': '3' }, out: '', note: 'Auto #3.' },
          { line: 5, vars: {}, out: '2', note: 'Dos autos nafta.' },
          { line: 7, vars: { v: 'Auto #1' }, out: '1 105.0', note: '100 × 1.05' },
          { line: 7, vars: { v: 'Camioneta #2' }, out: '2 236.0', note: '200 × 1.18 — se ejecuta el precioFinal de Camioneta.' },
          { line: 7, vars: { v: 'Auto #3' }, out: '3 315.0', note: '300 × 1.05' }
        ],
        hints: ['El contador está en Vehiculo: autos y camionetas comparten numeración.'],
        explain: '<p>Cada <code>v.precioFinal()</code> ejecuta la versión del tipo real del objeto (enlace dinámico).</p>'
      },
      {
        id: 'p2p-6-07', type: 'fill', lang: 'java',
        q: 'Paso 4: form FAuto, botón Aceptar.',
        mock: { title: 'Registrar Auto', rows: [
          [{ k: 'label', t: 'Marca:' }, { k: 'text', v: 'Fiat', id: 'txtMarca' }, { k: 'label', t: 'Modelo:' }, { k: 'text', v: 'Cronos', id: 'txtModelo' }],
          [{ k: 'label', t: 'Año:' }, { k: 'spin', v: '2024', id: 'spnAnio' }, { k: 'label', t: 'Precio base:' }, { k: 'text', v: '10000000', id: 'txtPrecio' }],
          [{ k: 'label', t: 'Puertas:' }, { k: 'radio', t: '3', on: false, id: 'rb3' }, { k: 'radio', t: '5', on: true, id: 'rb5' }, { k: 'label', t: 'Combustible:' }, { k: 'combo', v: 'Híbrido', id: 'cmbCombustible' }],
          [{ k: 'button', t: 'Aceptar', id: 'btnAceptar' }, { k: 'button', t: 'Modificar', id: 'btnModificar' }, { k: 'button', t: 'Eliminar', id: 'btnEliminar' }, { k: 'button', t: 'Salir', id: 'btnSalir' }]
        ], table: { cols: ['Código', 'Marca', 'Modelo', 'Año', 'Combustible', 'Precio final'], rows: [] } },
        code: `private void btnAceptarActionPerformed(java.awt.event.ActionEvent evt) {
    try {
        String marca = txtMarca.getText().trim();
        String modelo = txtModelo.getText().trim();
        int anio = (int) spnAnio.getValue();
        double base = Double.parseDouble(txtPrecio.getText());
        int puertas = rb3.isSelected() ? [[0]] : 5;
        String comb = cmbCombustible.getSelectedItem().[[1]]();

        Auto a = new Auto(marca, modelo, anio, base, puertas, comb);
        conce.[[2]](a);
        cargarTabla();
    } catch (NumberFormatException e) {
        JOptionPane.showMessageDialog(this, "El precio debe ser numérico");
    }
}`,
        blanks: [
          { a: ['3'], hint: '' },
          { a: ['toString'], hint: 'getSelectedItem devuelve Object.' },
          { a: ['agregar'], hint: 'Método de Concesionaria.' }
        ],
        hints: ['El operador ternario: condición ? valorSiTrue : valorSiFalse.'],
        explain: '<p>Con la maqueta: Fiat Cronos híbrido de $10.000.000 aparece en la tabla con precio final 11.200.000.</p>'
      },
      {
        id: 'p2p-6-08', type: 'fill', lang: 'java',
        q: 'cargarTabla del form de autos: solo muestra los Auto de la concesionaria.',
        code: `private void cargarTabla() {
    modelo.[[0]](0);
    for (Vehiculo v : conce.getVehiculos()) {
        if (v instanceof Auto) {
            Auto a = (Auto) v;
            modelo.[[1]](new Object[]{ a.getCodigo(), a.getMarca(), a.getModelo(),
                                       a.getAnio(), a.getCombustible(), a.[[2]]() });
        }
    }
}`,
        blanks: [
          { a: ['setRowCount'], hint: 'Vaciar el modelo.' },
          { a: ['addRow'], hint: '' },
          { a: ['precioFinal'], hint: 'La última columna es el precio final.' }
        ],
        hints: ['Vaciar → recorrer → filtrar → agregar fila.'],
        explain: '<p>La tabla se reconstruye siempre desde la lista: nunca quedan desincronizadas.</p>'
      },
      {
        id: 'p2p-6-09', type: 'bug', lang: 'java',
        q: 'Eliminar Auto: el form de autos solo muestra autos, pero se borra el vehículo equivocado. ¿Qué línea causa el problema?',
        code: `private void btnEliminarActionPerformed(java.awt.event.ActionEvent evt) {
    int fila = tblAutos.getSelectedRow();
    if (fila == -1) return;
    conce.getVehiculos().remove(fila);
    cargarTabla();
}`,
        bad: [4],
        why: 'La tabla de autos no tiene las mismas posiciones que la lista de vehículos (hay camionetas intercaladas). Hay que borrar por <b>código</b>: leer <code>tblAutos.getValueAt(fila, 0)</code> y buscar ese código en la lista.',
        fix: '    int cod = (int) tblAutos.getValueAt(fila, 0); conce.eliminar(cod);',
        hints: ['Si la lista es [Auto#1, Camioneta#2, Auto#3], ¿qué está en la fila 1 de la tabla de autos y qué en la posición 1 de la lista?'],
        explain: '<p>Cuando la tabla muestra un filtro, la fila no coincide con el índice de la lista. Usá el código como identificador.</p>'
      },
      {
        id: 'p2p-6-10', type: 'fill', lang: 'java',
        q: 'Método eliminar por código en Concesionaria.',
        code: `public boolean eliminar(int codigo) {
    return vehiculos.[[0]](v -> v.getCodigo() [[1]] codigo);
}`,
        blanks: [
          { a: ['removeIf'], hint: 'Borra los que cumplen la condición y devuelve boolean.' },
          { a: ['=='], hint: '' }
        ],
        hints: ['Hay un método de ArrayList que recibe una lambda.'],
        explain: '<p><code>removeIf</code> devuelve <code>true</code> si borró algo.</p>'
      }
    ]
  },

  /* ============================================================ 7 */
  {
    id: 'p2p-7',
    title: 'Proyecto guiado: Institución',
    level: 3,
    lesson: `
<p>El ejercicio de las fotos: <b>FPrincipal</b> “Gestión de Institución” (Alumnos / Profesores / Listado de Personas / Salir) y <b>FAlumno</b> “Registro de Alumno”.</p>
<p>Clave del parcial: <b>una sola Institución</b> compartida por todos los formularios. Se crea en FPrincipal y se pasa por parámetro al abrir cada form.</p>
<pre class="code java">public class FPrincipal extends javax.swing.JFrame {
    private Institucion inst = new Institucion();

    private void btnAlumnosActionPerformed(java.awt.event.ActionEvent evt) {
        FAlumno f = new FAlumno(inst);   // le paso la MISMA institución
        f.setVisible(true);
    }
}

public class FAlumno extends javax.swing.JFrame {
    private Institucion inst;
    public FAlumno(Institucion inst) {
        initComponents();
        this.inst = inst;
        cargarTabla();
    }
}</pre>
<p>Si cada form hace <code>new Institucion()</code>, cada uno tiene su propia lista vacía y el listado nunca muestra nada.</p>`,
    exercises: [
      {
        id: 'p2p-7-01', type: 'order', lang: 'java',
        q: 'Clase Persona abstracta con legajo automático y mostrarDatos.',
        lines: [
          'public abstract class Persona {',
          '    private static int ultimoLegajo = 0;',
          '    protected int legajo;',
          '    protected String nombre, dni, ciudad;',
          '    public Persona(String nombre, String dni, String ciudad) {',
          '        this.legajo = ++ultimoLegajo;',
          '        this.nombre = nombre;',
          '        this.dni = dni;',
          '        this.ciudad = ciudad;',
          '    }',
          '    public String mostrarDatos() {',
          '        return legajo + " - " + nombre + " - DNI " + dni + " - " + ciudad;',
          '    }',
          '}'
        ],
        distractors: ['    public Persona(int legajo, String nombre, String dni, String ciudad) {'],
        hints: ['El legajo no se recibe: se genera.'],
        explain: '<p>“El usuario no deberá ingresarlo por teclado” ⇒ el legajo no es parámetro.</p>'
      },
      {
        id: 'p2p-7-02', type: 'fill', lang: 'java',
        q: 'Alumno redefine mostrarDatos reutilizando el del padre.',
        code: `public class Alumno extends Persona {
    private String carrera;
    private int anioIngreso;

    public Alumno(String nombre, String dni, String ciudad, String carrera, int anioIngreso) {
        super(nombre, dni, ciudad);
        this.carrera = carrera;
        this.anioIngreso = anioIngreso;
    }

    [[0]]
    public String mostrarDatos() {
        return [[1]].mostrarDatos() + " - " + carrera + " (" + anioIngreso + ")";
    }
}`,
        blanks: [
          { a: ['@Override'], hint: 'Estás redefiniendo.' },
          { a: ['super'], hint: 'Llamar a la versión del padre.' }
        ],
        hints: ['Para no repetir legajo, nombre, dni y ciudad, reusá lo del padre.'],
        explain: '<p><code>super.mostrarDatos()</code> reutiliza la versión de Persona y agrega lo propio.</p>'
      },
      {
        id: 'p2p-7-03', type: 'bug', lang: 'java',
        q: 'Se cargan alumnos en el form de Alumnos, pero el form “Listado de Personas” siempre aparece vacío. ¿Qué línea es el error?',
        code: `public class FPrincipal extends javax.swing.JFrame {
    private Institucion inst = new Institucion();

    private void btnAlumnosActionPerformed(java.awt.event.ActionEvent evt) {
        new FAlumno(inst).setVisible(true);
    }

    private void btnListadoActionPerformed(java.awt.event.ActionEvent evt) {
        new FListado(new Institucion()).setVisible(true);
    }
}`,
        bad: [9],
        why: 'Al listado se le pasa una Institución NUEVA (vacía) en lugar de la misma <code>inst</code> donde se cargaron los alumnos.',
        fix: '        new FListado(inst).setVisible(true);',
        hints: ['¿Cuántas instituciones existen en memoria?'],
        explain: '<p>Todos los formularios tienen que recibir la <b>misma referencia</b>.</p>'
      },
      {
        id: 'p2p-7-04', type: 'output', lang: 'java',
        q: '¿Qué imprime? (mostrarDatos como en los ejercicios anteriores; Docente agrega " - " + titulo)',
        code: `Institucion inst = new Institucion();
inst.agregar(new Alumno("Julieta", "123", "Río Grande", "TUP", 2026));
inst.agregar(new Docente("Claudia", "456", "Ushuaia", "Ing.", "Sistemas"));
for (Persona p : inst.getPersonas()) {
    System.out.println(p.mostrarDatos());
}`,
        a: '1 - Julieta - DNI 123 - Río Grande - TUP (2026)\n2 - Claudia - DNI 456 - Ushuaia - Ing.',
        trace: [
          { line: 2, vars: { 'ultimoLegajo': '1', 'personas': '[Alumno#1]' }, out: '', note: '' },
          { line: 3, vars: { 'ultimoLegajo': '2', 'personas': '[Alumno#1, Docente#2]' }, out: '', note: 'El legajo es compartido entre alumnos y docentes.' },
          { line: 5, vars: { p: 'Alumno#1' }, out: '1 - Julieta - DNI 123 - Río Grande - TUP (2026)', note: 'Se ejecuta mostrarDatos de Alumno.' },
          { line: 5, vars: { p: 'Docente#2' }, out: '2 - Claudia - DNI 456 - Ushuaia - Ing.', note: 'Se ejecuta el de Docente.' }
        ],
        hints: ['p es de tipo Persona, pero ¿qué objeto hay realmente?'],
        explain: '<p>Polimorfismo: la variable es <code>Persona</code>, el método que corre es el del objeto real.</p>'
      },
      {
        id: 'p2p-7-05', type: 'fill', lang: 'java',
        q: 'Listado 10: alumnos de una determinada carrera (elegida en un combo).',
        code: `private void btnFiltrarActionPerformed(java.awt.event.ActionEvent evt) {
    String carrera = cmbCarrera.getSelectedItem().toString();
    modelo.setRowCount(0);
    for (Persona p : inst.getPersonas()) {
        if (p instanceof Alumno) {
            Alumno a = [[0]] p;
            if (a.getCarrera().[[1]](carrera)) {
                modelo.addRow(new Object[]{ a.getLegajo(), a.getNombre(), a.getCarrera() });
            }
        }
    }
    lblTotal.setText("Total: " + modelo.[[2]]());
}`,
        blanks: [
          { a: ['(Alumno)'], hint: 'Cast.' },
          { a: ['equals', 'equalsIgnoreCase'], hint: '' },
          { a: ['getRowCount'], hint: 'Total al pie.' }
        ],
        hints: ['getCarrera está en Alumno, no en Persona.'],
        explain: '<p>Filtrar por tipo (<code>instanceof</code>) y después por dato.</p>'
      },
      {
        id: 'p2p-7-06', type: 'order', lang: 'java',
        q: 'Botón Borrar de FAlumno: dejar el formulario como al iniciar.',
        lines: [
          'private void limpiar() {',
          '    txtLegajo.setText("");',
          '    txtNombre.setText("");',
          '    txtDni.setText("");',
          '    cmbCiudad.setSelectedIndex(0);',
          '    cmbCarrera.setSelectedIndex(0);',
          '    spnAnio.setValue(2026);',
          '    txtNombre.requestFocus();',
          '}'
        ],
        distractors: ['    cmbCiudad.removeAllItems();', '    modelo.setRowCount(0);'],
        hints: ['Limpiar NO es borrar las opciones del combo ni los datos de la tabla.'],
        explain: '<p><code>removeAllItems()</code> dejaría el combo sin ciudades; <code>setRowCount(0)</code> borraría la tabla. Limpiar solo reinicia los campos de entrada.</p>'
      },
      {
        id: 'p2p-7-07', type: 'fill', lang: 'java',
        q: 'Modificar Alumno: guardar los cambios en el objeto (después de pasar la fila a los campos).',
        code: `private void btnGuardarActionPerformed(java.awt.event.ActionEvent evt) {
    int leg = Integer.[[0]](txtLegajo.getText());
    Alumno a = inst.buscarAlumno(leg);
    if (a [[1]] null) {
        a.setNombre(txtNombre.getText().trim());
        a.setCiudad(cmbCiudad.getSelectedItem().toString());
        a.setAnioIngreso((int) spnAnio.getValue());
        cargarTabla();
        limpiar();
    }
}`,
        blanks: [
          { a: ['parseInt'], hint: 'String → int.' },
          { a: ['!='], hint: 'Si lo encontró.' }
        ],
        hints: ['El legajo deshabilitado sirve para saber QUÉ alumno se modifica.'],
        explain: '<p>Al modificar el objeto con los setters, la lista ya queda actualizada (la variable <code>a</code> apunta al mismo objeto). Solo hay que recargar la tabla.</p>'
      },
      {
        id: 'p2p-7-08', type: 'steps',
        q: 'Institución con: Alumno Ana (TUP), Docente Luis, Alumno Beto (Ing. Química), Alumno Caro (TUP), Docente Marta. Se cargaron en ese orden.',
        steps: [
          { q: 'Legajo de Caro', a: 4, tol: 0, hint: 'El contador es de Persona.' },
          { q: '¿Cuántas filas tiene el “Listar todas las personas”?', a: 5, tol: 0 },
          { q: '¿Cuántas filas tiene “Listar alumnos de TUP”?', a: 2, tol: 0 },
          { q: 'Se elimina a Luis. Legajo del próximo alumno que se registre', a: 6, tol: 0, hint: '¿El contador vuelve atrás al eliminar?', explain: 'El contador static no se decrementa: sigue en 5 y el próximo es 6.' }
        ],
        hints: ['Los legajos no se reutilizan.'],
        explain: '<p>Eliminar quita el objeto de la lista, pero <code>ultimoLegajo</code> sigue valiendo 5.</p>'
      }
    ]
  },

  /* ============================================================ 8 */
  {
    id: 'p2p-8',
    title: 'Depuración: los errores que bajan nota',
    level: 2,
    lesson: `
<table><tr><th>Síntoma</th><th>Causa</th></tr>
<tr><td><code>NumberFormatException</code> al apretar Aceptar</td><td>Campo vacío o con letras sin validar / sin try-catch</td></tr>
<tr><td>Una búsqueda por nombre nunca encuentra</td><td><code>==</code> en lugar de <code>equals</code></td></tr>
<tr><td><code>ArrayIndexOutOfBounds: -1</code></td><td>No se validó la selección</td></tr>
<tr><td>La tabla/lista no muestra nada</td><td>Falta <code>setModel</code> o hay dos modelos</td></tr>
<tr><td>Se borran los elementos equivocados de la JList</td><td>Borrar varios de adelante para atrás</td></tr>
<tr><td>Se pueden marcar todos los radios</td><td>Falta el <code>ButtonGroup</code></td></tr>
<tr><td>“call to super must be first statement”</td><td><code>super(...)</code> no es la primera línea</td></tr>
<tr><td>El constructor “no hace nada”</td><td>Tiene <code>void</code>: es un método</td></tr></table>`,
    exercises: [
      {
        id: 'p2p-8-01', type: 'bug', lang: 'java',
        q: 'No compila. ¿Qué línea?',
        code: `public class Docente extends Persona {
    private String titulo;
    public Docente(String nombre, String dni, String ciudad, String titulo) {
        this.titulo = titulo;
        super(nombre, dni, ciudad);
    }
}`,
        bad: [5],
        why: '<code>super(...)</code> tiene que ser la primera instrucción del constructor.',
        fix: '        // mover super(nombre, dni, ciudad); antes de this.titulo = titulo;',
        hints: ['El padre se construye antes que la hija.'],
        explain: '<p>Además, si Persona no tiene constructor vacío, sin <code>super(...)</code> explícito tampoco compila.</p>'
      },
      {
        id: 'p2p-8-02', type: 'bug', lang: 'java',
        q: 'La búsqueda por descripción nunca encuentra nada aunque el mueble existe. ¿Qué línea?',
        code: `String buscado = txtBuscar.getText().trim();
for (Mueble m : lista) {
    if (m.getDescripcion() == buscado) {
        mostrar(m);
    }
}`,
        bad: [3],
        why: '<code>==</code> compara referencias. El texto leído del JTextField es otro objeto String.',
        fix: '    if (m.getDescripcion().equalsIgnoreCase(buscado)) {',
        hints: ['¿Cómo se comparan los String?'],
        explain: '<p>Siempre <code>equals</code> / <code>equalsIgnoreCase</code> para texto.</p>'
      },
      {
        id: 'p2p-8-03', type: 'bug', lang: 'java',
        q: 'Borrar varios animales seleccionados de una JList borra los equivocados. ¿Qué línea?',
        code: `int[] indices = lstAnimales.getSelectedIndices();
for (int k = 0; k < indices.length; k++) {
    modelo.removeElementAt(indices[k]);
}`,
        bad: [2],
        why: 'Al borrar de adelante para atrás, los elementos siguientes se corren y los índices guardados quedan desfasados.',
        fix: 'for (int k = indices.length - 1; k >= 0; k--) {',
        hints: ['Lista [A,B,C,D], seleccionás 1 y 2 (B y C). Borrás el 1 → [A,C,D]. ¿Qué hay ahora en el 2?'],
        explain: '<p>Recorré los índices de atrás para adelante.</p>'
      },
      {
        id: 'p2p-8-04', type: 'output', lang: 'java',
        q: 'Siguiendo el bug anterior: modelo = [A, B, C, D], seleccionados índices {1, 2}. ¿Qué queda en el modelo?',
        code: `int[] indices = {1, 2};
for (int k = 0; k < indices.length; k++) {
    modelo.removeElementAt(indices[k]);
}
System.out.println(modelo);`,
        a: '[A, C]',
        trace: [
          { line: 3, vars: { k: '0', modelo: '[A, C, D]' }, out: '', note: 'Borra índice 1 (B). C pasa al índice 1, D al 2.' },
          { line: 3, vars: { k: '1', modelo: '[A, C]' }, out: '', note: 'Borra índice 2: ¡ahora es D, no C!' },
          { line: 5, vars: {}, out: '[A, C]', note: 'Se borró D en lugar de C.' }
        ],
        hints: ['Simulá cada removeElementAt y reescribí la lista.'],
        explain: '<p>Se quería [A, D] y quedó [A, C].</p>'
      },
      {
        id: 'p2p-8-05', type: 'bug', lang: 'java',
        q: 'Al ejecutar <code>new Alumno("Ana")</code> el nombre queda en null. ¿Qué línea?',
        code: `public class Alumno {
    private String nombre;
    public void Alumno(String nombre) {
        this.nombre = nombre;
    }
}`,
        bad: [3],
        why: 'Con <code>void</code> deja de ser constructor: es un método que se llama Alumno. <code>new Alumno("Ana")</code> ni siquiera compila (no hay constructor con String).',
        fix: '    public Alumno(String nombre) {',
        hints: ['¿Qué tipo de retorno tiene un constructor?'],
        explain: '<p>Los constructores no tienen tipo de retorno, ni siquiera <code>void</code>.</p>'
      },
      {
        id: 'p2p-8-06', type: 'bug', lang: 'java',
        q: 'Con el campo DNI vacío, al apretar Aceptar la consola muestra <code>NumberFormatException: For input string: ""</code>. ¿Qué línea lo provoca?',
        code: `private void btnAceptarActionPerformed(java.awt.event.ActionEvent evt) {
    String nombre = txtNombre.getText();
    int dni = Integer.parseInt(txtDni.getText());
    if (nombre.isEmpty()) {
        JOptionPane.showMessageDialog(this, "Completá el nombre");
        return;
    }
    inst.agregar(new Alumno(nombre, dni));
}`,
        bad: [3],
        why: 'Se convierte antes de validar y sin try/catch. <code>parseInt("")</code> lanza NumberFormatException.',
        fix: '    // validar isEmpty() primero y envolver el parseInt en try { } catch (NumberFormatException e) { }',
        hints: ['Orden correcto: leer → VALIDAR → convertir.'],
        explain: '<p>Validá vacíos primero y convertí dentro de un <code>try/catch</code>.</p>'
      },
      {
        id: 'p2p-8-07', type: 'classify',
        q: 'Cada síntoma, ¿qué lo arregla?',
        cats: ['Agregar ButtonGroup', 'setModel(modelo)', 'if (fila == -1)', 'try / catch', 'setRowCount(0)'],
        items: [
          { t: 'Se pueden marcar los radios Sí y No a la vez', c: 0, why: 'Sin grupo cada radio es independiente.' },
          { t: 'addElement funciona pero la JList no muestra nada', c: 1, why: 'El modelo no está vinculado.' },
          { t: 'Eliminar sin seleccionar revienta', c: 2, why: 'getSelectedRow devolvió −1.' },
          { t: 'Escribir letras en Precio cierra el programa', c: 3, why: 'NumberFormatException sin atrapar.' },
          { t: 'Cada vez que agrego, la tabla duplica todas las filas', c: 4, why: 'cargarTabla no vacía antes.' },
          { t: 'Dividir por cero ingresado por el usuario', c: 3, why: 'ArithmeticException (con int).' }
        ],
        hints: ['Pensá qué método o estructura evita cada síntoma.'],
        explain: '<p>Estos cinco arreglos cubren la mayoría de los errores del parcial práctico.</p>'
      },
      {
        id: 'p2p-8-08', type: 'tf',
        q: 'Código generado por NetBeans: V o F.',
        statements: [
          { t: 'El bloque gris “Generated Code” se puede editar a mano sin problema.', ok: false, why: 'NetBeans lo regenera: los cambios se pierden. Usá Properties o el constructor.' },
          { t: 'Doble clic en un botón en Design crea el método <code>btnXActionPerformed</code>.', ok: true, why: 'Y lo conecta con el ActionListener.' },
          { t: 'Cambiar la propiedad <i>Variable Name</i> a <code>txtNombre</code> hace el código más legible.', ok: true, why: 'Prefijos txt, btn, lbl, cmb, spn, tbl, rb, chk.' },
          { t: 'Para que el form aparezca centrado se usa <code>setLocationRelativeTo(null)</code>.', ok: true, why: 'Después de initComponents().' },
          { t: '<code>System.exit(0)</code> en un form secundario cierra solo ese form.', ok: false, why: 'Cierra TODA la aplicación. Para cerrar solo el form: <code>dispose()</code>.' }
        ],
        explain: '<p>En los forms secundarios (FAlumno) el botón Salir debería usar <code>dispose()</code> para volver a FPrincipal.</p>'
      }
    ]
  }
  ],

  exam: {
    title: 'Simulacro de parcial práctico',
    minutes: 60,
    pick: 12,
    types: ['fill', 'order', 'bug', 'steps', 'output', 'classify'],
    note: 'En el parcial real armás el proyecto completo en NetBeans (diagrama de clases + formularios con JTable). Este simulacro mezcla las piezas que tenés que saber escribir de memoria.'
  }
});
