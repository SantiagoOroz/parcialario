/* Guía de lectura completa — Programación II · Teórico
   Cada sección sirve como respuesta modelo a las consignas "Desarrolle en detalle X. Incluir sintaxis/ejemplo". */
UTN.addGuide('p2t', [
  {
    id: 'g-p2t-0',
    title: 'Cómo es el parcial teórico y cómo se responde',
    html: `
<p>El teórico de Programación II <b>no es multiple choice</b>: son 5 o 6 consignas a desarrollar. Casi todas terminan con <i>"Incluir sintaxis/ejemplo"</i>. Estas son consignas reales de parciales y recuperatorios anteriores:</p>
<ul>
  <li>Desarrolle las características de la programación orientada a objetos.</li>
  <li>Desarrolle el concepto de clase, estructura general de una clase, declaración y definición, cuerpo, instancias. Incluir sintaxis/ejemplo.</li>
  <li>Desarrolle en detalle el concepto de clase, objetos, ciclo de vida de los objetos. Incluir sintaxis.</li>
  <li>Desarrolle los tipos referenciados de datos y conversión entre tipos de datos. / La conversión de tipos. Casting.</li>
  <li>Desarrolle en detalle atributos y métodos estáticos y reglas a tener en cuenta. Incluir sintaxis.</li>
  <li>Desarrolle los distintos niveles de encapsulamiento proporcionados por Java. Incluir sintaxis/ejemplo.</li>
  <li>Desarrolle en detalle ArrayList: concepto, declaración, manipulación, recorrido. Incluir sintaxis.</li>
  <li>Explique los conceptos de relación de asociación, agregación, composición y herencia. En cada caso, realizar un diagrama de clases y describirlo.</li>
  <li>Desarrolle herencia: clases bases, clases derivadas, restricciones y redefinición de métodos. Incluir sintaxis/ejemplo.</li>
  <li>Desarrolle polimorfismo y conceptos asociados. Incluir sintaxis/ejemplo.</li>
</ul>
<h3>Esquema que sirve para cualquier consigna</h3>
<ol>
  <li><b>Definición</b> en una o dos oraciones, con las palabras técnicas (clase, instancia, referencia, heap…).</li>
  <li><b>Características o partes</b> en lista, cada una con su explicación breve.</li>
  <li><b>Sintaxis general</b> (el "molde": <code>[modificador] class Nombre { … }</code>).</li>
  <li><b>Ejemplo concreto</b> de código completo y compilable: una clase chica (Persona, Alumno, Vehiculo).</li>
  <li><b>Reglas o restricciones</b> (lo que no se puede hacer, lo que da error).</li>
  <li><b>Diagrama</b> si la consigna habla de relaciones o herencia.</li>
</ol>
<div class="tip">Si la consigna dice "en detalle", no alcanza con la definición: tenés que poner las partes, las reglas y un ejemplo. Un ejemplo bien comentado suma más que un párrafo largo.</div>
<div class="warn">No escribas código suelto sin explicarlo. Debajo del ejemplo agregá 2 o 3 líneas diciendo qué muestra: "acá se ve que el atributo es private y se accede por el get".</div>
<div class="tip">Usá siempre el mismo dominio de ejemplo en todo el parcial (por ejemplo Persona → Alumno, o Vehiculo → Auto). Escribís menos y el profe ve que todo encaja.</div>
`
  },
  {
    id: 'g-p2t-1',
    title: 'Características de la Programación Orientada a Objetos',
    html: `
<h3>Definición</h3>
<p>La <b>Programación Orientada a Objetos (POO)</b> es un paradigma de programación en el que el programa se organiza como un conjunto de <b>objetos</b> que colaboran entre sí enviándose <b>mensajes</b>. Cada objeto agrupa datos (<b>atributos</b>, su estado) y comportamiento (<b>métodos</b>), y es una instancia de una <b>clase</b>, que funciona como molde.</p>
<p>Contrasta con la <b>programación estructurada</b>, donde el programa se divide en funciones que operan sobre datos separados. En POO los datos y las operaciones que los manipulan están juntos dentro del objeto.</p>

<h3>Conceptos básicos</h3>
<table>
<tr><th>Concepto</th><th>Qué es</th><th>Ejemplo</th></tr>
<tr><td>Clase</td><td>Molde o plantilla que define atributos y métodos comunes a un tipo de objeto.</td><td><code>class Alumno</code></td></tr>
<tr><td>Objeto / instancia</td><td>Ejemplar concreto creado a partir de una clase, con valores propios.</td><td><code>new Alumno("Ana")</code></td></tr>
<tr><td>Atributo</td><td>Dato que describe el estado del objeto.</td><td><code>nombre</code>, <code>legajo</code></td></tr>
<tr><td>Método</td><td>Operación que el objeto sabe hacer.</td><td><code>promedio()</code></td></tr>
<tr><td>Mensaje</td><td>Pedido que un objeto le hace a otro: invocar un método.</td><td><code>a.promedio()</code></td></tr>
<tr><td>Estado</td><td>Valores de los atributos en un momento dado.</td><td>nota1 = 8</td></tr>
<tr><td>Identidad</td><td>Cada objeto es distinto de otro aunque tenga los mismos valores.</td><td><code>a1 != a2</code></td></tr>
</table>

<h3>Los cuatro pilares</h3>
<h4>1. Abstracción</h4>
<p>Consiste en quedarse con las características <b>esenciales</b> de una entidad del mundo real para el problema que se resuelve e ignorar las demás. De un alumno, a un sistema de notas le importan legajo, nombre y notas; el color de pelo no. La abstracción se plasma en la clase.</p>
<h4>2. Encapsulamiento</h4>
<p>Consiste en <b>ocultar el estado interno</b> del objeto y permitir el acceso solo a través de métodos controlados. En Java se logra con los modificadores de acceso: atributos <code>private</code> y métodos <code>public</code> get/set. Protege la integridad de los datos: nadie puede poner una nota negativa si el <code>setNota</code> lo valida.</p>
<h4>3. Herencia</h4>
<p>Permite definir una clase nueva (<b>derivada</b> o subclase) a partir de una existente (<b>base</b> o superclase), reutilizando sus atributos y métodos y agregando o redefiniendo lo propio. Expresa la relación <b>"es un"</b>: un Alumno <i>es una</i> Persona. En Java: <code>extends</code>.</p>
<h4>4. Polimorfismo</h4>
<p>Es la capacidad de que un mismo mensaje produzca comportamientos distintos según el objeto que lo recibe. Una variable de tipo <code>Figura</code> puede referenciar un <code>Circulo</code> o un <code>Cuadrado</code>, y <code>f.area()</code> ejecuta el método correspondiente a cada uno.</p>

<h3>Otras características</h3>
<ul>
<li><b>Modularidad:</b> el sistema se divide en clases independientes, cada una con una responsabilidad.</li>
<li><b>Reutilización:</b> las clases se reutilizan por herencia o por composición, sin copiar código.</li>
<li><b>Mantenibilidad:</b> como el estado está encapsulado, un cambio interno de la clase no afecta a quien la usa.</li>
<li><b>Ocultamiento de información:</b> quien usa el objeto solo conoce su interfaz pública (qué hace), no su implementación (cómo lo hace).</li>
</ul>

<h3>Ejemplo integrador</h3>
<pre class="code java">public class Persona {                       // ABSTRACCIÓN: solo lo esencial
    private String nombre;                   // ENCAPSULAMIENTO: atributo oculto

    public Persona(String nombre) { this.nombre = nombre; }
    public String getNombre() { return nombre; }

    public String presentarse() { return "Soy " + nombre; }
}

public class Alumno extends Persona {        // HERENCIA: Alumno es una Persona
    private int legajo;

    public Alumno(String nombre, int legajo) {
        super(nombre);
        this.legajo = legajo;
    }

    @Override
    public String presentarse() {            // POLIMORFISMO: misma firma, otra respuesta
        return super.presentarse() + ", legajo " + legajo;
    }
}

// Uso
Persona p = new Alumno("Ana", 101);          // referencia de la base, objeto derivado
System.out.println(p.presentarse());         // "Soy Ana, legajo 101"</pre>
<p>En pocas líneas aparecen los cuatro pilares: la clase abstrae a la persona, el <code>private</code> encapsula, <code>extends</code> hereda y <code>presentarse()</code> redefinido es polimórfico.</p>

<h3>Java como lenguaje orientado a objetos</h3>
<ul>
<li>Todo el código vive dentro de clases.</li>
<li>Es <b>compilado e interpretado</b>: el compilador <code>javac</code> genera <b>bytecode</b> (<code>.class</code>), que ejecuta la <b>JVM</b>. Por eso es portable: "se escribe una vez y se ejecuta en cualquier lado".</li>
<li><b>JDK</b> = herramientas de desarrollo (compilador, etc.) + JRE. <b>JRE</b> = JVM + bibliotecas estándar, alcanza para ejecutar.</li>
<li>Gestión automática de memoria con el <b>recolector de basura</b> (garbage collector).</li>
<li>Fuertemente tipado.</li>
</ul>

<div class="exam"><p><b>Cómo desarrollarlo en el parcial:</b></p><ol><li>Definí POO y contrastala en una línea con la programación estructurada.</li><li>Listá los conceptos básicos: clase, objeto, atributo, método, mensaje.</li><li>Desarrollá los 4 pilares con una definición y un mini ejemplo cada uno.</li><li>Nombrá otras ventajas: modularidad, reutilización, mantenimiento.</li><li>Cerrá con el ejemplo integrador Persona/Alumno marcando dónde aparece cada pilar.</li></ol></div>
<div class="warn">No confundas abstracción con clase abstracta. La abstracción es el proceso de modelar lo esencial. Una clase abstracta (<code>abstract class</code>) es una herramienta concreta de Java que no se puede instanciar.</div>
`
  },
  {
    id: 'g-p2t-2',
    title: 'Clase: estructura general, declaración, definición, cuerpo e instancias',
    html: `
<h3>Concepto</h3>
<p>Una <b>clase</b> es una plantilla que define un nuevo tipo de dato: describe los <b>atributos</b> (datos) y los <b>métodos</b> (comportamiento) que tendrán todos los objetos creados a partir de ella. La clase no ocupa memoria de datos por sí misma. Cada objeto que se crea con <code>new</code> sí ocupa memoria y tiene sus propios valores.</p>

<h3>Estructura general</h3>
<pre class="code java">[modificadores] class NombreClase [extends ClaseBase] [implements Interfaz] {
    // 1) Atributos (variables miembro)
    [modificador] tipo nombreAtributo [= valorInicial];

    // 2) Constructores
    [modificador] NombreClase(parámetros) { ... }

    // 3) Métodos
    [modificador] tipoRetorno nombreMetodo(parámetros) {
        // cuerpo del método
        [return valor;]
    }
}</pre>

<h3>Declaración y definición</h3>
<p>La <b>declaración</b> de la clase es su encabezado: modificadores, la palabra <code>class</code>, el nombre y opcionalmente <code>extends</code> e <code>implements</code>.</p>
<ul>
<li><b>Modificadores de clase:</b> <code>public</code> (accesible desde cualquier paquete, y el archivo debe llamarse igual que la clase), sin modificador (solo visible en su paquete), <code>abstract</code> (no se puede instanciar), <code>final</code> (no se puede heredar).</li>
<li><b>Nombre:</b> por convención empieza con mayúscula y usa CamelCase (<code>CuentaBancaria</code>).</li>
</ul>
<p>La <b>definición</b> es el cuerpo entre llaves: ahí se declaran los miembros de la clase.</p>

<h3>El cuerpo de la clase</h3>
<h4>Atributos</h4>
<p>Son las variables que forman el estado del objeto. Tienen un modificador de acceso, un tipo y un nombre. Si no se inicializan, toman un valor por defecto: <code>0</code> en numéricos, <code>false</code> en boolean, <code>'\u0000'</code> en char y <code>null</code> en referencias.</p>
<h4>Constructores</h4>
<p>Son métodos especiales que inicializan el objeto al crearlo.</p>
<ul>
<li>Llevan el <b>mismo nombre que la clase</b> y <b>no tienen tipo de retorno</b> (ni siquiera <code>void</code>).</li>
<li>Se ejecutan automáticamente con <code>new</code>.</li>
<li>Si no escribís ninguno, Java provee uno <b>por defecto</b> sin parámetros. Si escribís alguno, ese por defecto deja de existir.</li>
<li>Se pueden <b>sobrecargar</b> (varios constructores con distintos parámetros).</li>
<li>Tipos: por defecto o vacío, con parámetros y copia (recibe otro objeto de la misma clase).</li>
</ul>
<h4>Métodos</h4>
<p>Definen el comportamiento. Su firma es nombre + lista de parámetros. Tipos habituales:</p>
<ul>
<li><b>get/set</b> (accesores y modificadores) para leer y cambiar atributos privados.</li>
<li>Métodos de cálculo o negocio (<code>promedio()</code>, <code>precioFinal()</code>).</li>
<li><code>toString()</code>, que devuelve el objeto como texto.</li>
<li>Métodos <code>static</code>, que pertenecen a la clase.</li>
</ul>
<h4>this</h4>
<p><code>this</code> es la referencia al objeto actual. Sirve para distinguir el atributo del parámetro (<code>this.nombre = nombre</code>), para pasar el propio objeto como argumento y para llamar a otro constructor de la misma clase (<code>this(...)</code>, que debe ir en la primera línea).</p>

<h3>Ejemplo completo</h3>
<pre class="code java">public class Alumno {
    // ---- Atributos ----
    private int legajo;
    private String nombre;
    private double nota1, nota2;

    // ---- Constructores (sobrecargados) ----
    public Alumno() {                       // por defecto
        this.nombre = "";
    }

    public Alumno(int legajo, String nombre, double nota1, double nota2) {
        this.legajo = legajo;
        this.nombre = nombre;
        this.nota1 = nota1;
        this.nota2 = nota2;
    }

    public Alumno(Alumno otro) {            // copia
        this(otro.legajo, otro.nombre, otro.nota1, otro.nota2);
    }

    // ---- Métodos de acceso ----
    public String getNombre() { return nombre; }
    public void setNombre(String nombre) { this.nombre = nombre; }

    // ---- Métodos de negocio ----
    public double promedio() { return (nota1 + nota2) / 2; }

    @Override
    public String toString() {
        return legajo + " - " + nombre + " (" + promedio() + ")";
    }
}</pre>

<h3>Instancias</h3>
<p>Instanciar es crear un objeto a partir de la clase con el operador <code>new</code>, que reserva memoria en el <b>heap</b>, ejecuta el constructor y devuelve una <b>referencia</b> al objeto nuevo.</p>
<pre class="code java">Alumno a1;                                  // declaración: referencia (vale null)
a1 = new Alumno(101, "Ana", 8, 9);          // creación: new + constructor
Alumno a2 = new Alumno(102, "Luis", 6, 5);  // declaración y creación juntas

System.out.println(a1.promedio());          // acceso a miembros con el punto
a2.setNombre("Luis Pérez");</pre>
<p>Cada instancia tiene su propia copia de los atributos (salvo los <code>static</code>). Las dos comparten el código de los métodos.</p>

<div class="tip">NetBeans genera constructores, getters, setters y toString solo: clic derecho dentro de la clase → <b>Insert Code…</b> (<kbd>Alt</kbd>+<kbd>Insert</kbd>) → <b>Constructor…</b>, marcás los atributos y <b>Generate</b>. En el parcial escrito igual tenés que saber escribirlos.</div>
<div class="warn">Si le ponés <code>void</code> al constructor (<code>public void Alumno()</code>), deja de ser constructor: pasa a ser un método común que nunca se llama con <code>new</code>.</div>
<div class="exam"><p><b>Cómo desarrollarlo en el parcial:</b></p><ol><li>Definí clase (molde o plantilla, nuevo tipo de dato) y diferenciala de objeto.</li><li>Escribí la estructura general con corchetes para lo opcional.</li><li>Explicá la declaración: modificadores <code>public</code>, <code>abstract</code> y <code>final</code>, el nombre y <code>extends</code>.</li><li>Explicá el cuerpo: atributos (con valores por defecto), constructores (con sus reglas y tipos) y métodos (get/set, de negocio, <code>toString</code>), más <code>this</code>.</li><li>Agregá el ejemplo completo de <code>Alumno</code>.</li><li>Cerrá con instancias: <code>new</code>, heap, referencia y el punto para acceder.</li></ol></div>
`
  },
  {
    id: 'g-p2t-3',
    title: 'Objetos y ciclo de vida (stack, heap y referencias)',
    html: `
<h3>Concepto de objeto</h3>
<p>Un <b>objeto</b> es una instancia concreta de una clase. Tiene tres características:</p>
<ul>
<li><b>Estado:</b> los valores de sus atributos.</li>
<li><b>Comportamiento:</b> los métodos que puede ejecutar.</li>
<li><b>Identidad:</b> es único, aunque otro objeto tenga los mismos valores.</li>
</ul>

<h3>Ciclo de vida de un objeto</h3>
<ol>
<li><b>Declaración:</b> se declara una variable referencia. Todavía no hay objeto. <code>Punto p;</code></li>
<li><b>Creación (instanciación):</b> <code>new</code> reserva memoria en el heap, inicializa los atributos con sus valores por defecto, ejecuta el constructor y devuelve la referencia. <code>p = new Punto(2, 3);</code></li>
<li><b>Uso:</b> se le envían mensajes. <code>p.mover(1, 1);</code></li>
<li><b>Pérdida de referencias:</b> cuando ninguna variable apunta al objeto (<code>p = null;</code>, otra asignación o fin del método), el objeto queda inalcanzable.</li>
<li><b>Destrucción:</b> el <b>garbage collector</b> de la JVM libera esa memoria de forma automática, en un momento que el programador no controla. En Java no hay destructores como en C++.</li>
</ol>

<h3>Stack y heap</h3>
<table>
<tr><th></th><th>Stack (pila)</th><th>Heap (montículo)</th></tr>
<tr><td>Qué guarda</td><td>Variables locales y parámetros: primitivos y referencias</td><td>Los objetos creados con <code>new</code></td></tr>
<tr><td>Duración</td><td>Mientras se ejecuta el método</td><td>Hasta que el garbage collector los libera</td></tr>
<tr><td>Gestión</td><td>Automática al entrar y salir del método</td><td>Garbage collector</td></tr>
</table>
<pre class="code plain">   STACK                      HEAP
 ┌────────────┐          ┌─────────────────┐
 │ x = 5      │          │ #1 Punto{x=2,y=3}│
 │ p ─────────┼────────▶ └─────────────────┘
 │ q ─────────┼────────▶ (el mismo #1)
 └────────────┘</pre>

<h3>Asignación de referencias</h3>
<pre class="code java">Punto p = new Punto(2, 3);
Punto q = p;          // NO copia el objeto: q apunta al MISMO objeto
q.setX(10);
System.out.println(p.getX());   // 10  ← cambió "también" p

int a = 5;
int b = a;            // con primitivos sí se copia el valor
b = 7;
System.out.println(a);          // 5</pre>
<p>Para tener una copia independiente hay que crear otro objeto, por ejemplo con un constructor copia: <code>Punto q = new Punto(p);</code></p>

<h3>Comparar objetos</h3>
<ul>
<li><code>==</code> compara <b>referencias</b>: ¿apuntan al mismo objeto?</li>
<li><code>equals()</code> compara <b>contenido</b>, si la clase lo redefine. <code>String</code> lo redefine: por eso los textos se comparan con <code>equals</code>.</li>
</ul>
<pre class="code java">String s1 = new String("hola");
String s2 = new String("hola");
s1 == s2        // false: dos objetos distintos
s1.equals(s2)   // true: mismo contenido</pre>

<h3>null y NullPointerException</h3>
<p>Una referencia que no apunta a ningún objeto vale <code>null</code>. Invocar un método sobre ella lanza <code>NullPointerException</code>.</p>
<pre class="code java">Alumno a = null;
a.getNombre();   // NullPointerException</pre>

<h3>Paso de parámetros</h3>
<p>Java pasa <b>siempre por valor</b>. Con primitivos se copia el valor y el método no puede cambiar la variable original. Con objetos se copia la <b>referencia</b>: el método puede modificar el objeto apuntado, pero no hacer que la variable original apunte a otro objeto.</p>

<div class="exam"><p><b>Cómo desarrollarlo en el parcial:</b></p><ol><li>Definí objeto: instancia con estado, comportamiento e identidad.</li><li>Enumerá el ciclo de vida en 5 pasos (declaración, creación, uso, pérdida de referencia, garbage collector) con una línea de código cada uno.</li><li>Dibujá stack y heap con dos referencias apuntando al mismo objeto.</li><li>Explicá la diferencia entre asignar referencias y asignar primitivos.</li><li>Mencioná <code>null</code>, <code>==</code> vs <code>equals</code> y que el destructor no existe en Java.</li></ol></div>
<div class="warn">"El objeto se destruye cuando termina el método" es incorrecto. Lo que desaparece es la variable local (la referencia). El objeto queda en el heap hasta que el garbage collector lo libera, y solo si ya nadie lo referencia.</div>
`
  },
  {
    id: 'g-p2t-4',
    title: 'Tipos de datos: primitivos, referenciados y conversión (casting)',
    html: `
<h3>Tipos primitivos</h3>
<p>Son los tipos básicos del lenguaje. Guardan directamente el valor, no son objetos y tienen tamaño fijo.</p>
<table>
<tr><th>Tipo</th><th>Tamaño</th><th>Rango o uso</th><th>Ejemplo</th></tr>
<tr><td>byte</td><td>8 bits</td><td>-128 a 127</td><td><code>byte b = 10;</code></td></tr>
<tr><td>short</td><td>16 bits</td><td>-32.768 a 32.767</td><td><code>short s = 300;</code></td></tr>
<tr><td>int</td><td>32 bits</td><td>enteros comunes</td><td><code>int n = 5;</code></td></tr>
<tr><td>long</td><td>64 bits</td><td>enteros grandes</td><td><code>long l = 5L;</code></td></tr>
<tr><td>float</td><td>32 bits</td><td>decimal simple precisión</td><td><code>float f = 3.5f;</code></td></tr>
<tr><td>double</td><td>64 bits</td><td>decimal doble precisión</td><td><code>double d = 3.5;</code></td></tr>
<tr><td>char</td><td>16 bits</td><td>un carácter Unicode</td><td><code>char c = 'A';</code></td></tr>
<tr><td>boolean</td><td>—</td><td>true / false</td><td><code>boolean ok = true;</code></td></tr>
</table>

<h3>Tipos referenciados</h3>
<p>Son todos los demás: <b>clases</b> (<code>String</code>, <code>Alumno</code>, <code>ArrayList</code>), <b>arreglos</b> (<code>int[]</code>), <b>interfaces</b> y <b>enum</b>. La variable no guarda el objeto sino una <b>referencia</b> (dirección) al objeto en el heap. Su valor por defecto es <code>null</code>.</p>
<table>
<tr><th></th><th>Primitivo</th><th>Referenciado</th></tr>
<tr><td>Qué guarda la variable</td><td>El valor</td><td>Una referencia al objeto</td></tr>
<tr><td>Dónde está el dato</td><td>En la variable (stack si es local)</td><td>En el heap</td></tr>
<tr><td>Valor por defecto</td><td>0, false, '\\u0000'</td><td>null</td></tr>
<tr><td>Asignación <code>b = a</code></td><td>Copia el valor</td><td>Copia la referencia (comparten objeto)</td></tr>
<tr><td>Comparación</td><td><code>==</code></td><td><code>equals()</code> para el contenido</td></tr>
<tr><td>Tiene métodos</td><td>No</td><td>Sí</td></tr>
</table>
<h4>Clases envoltorio (wrappers)</h4>
<p>Cada primitivo tiene una clase que lo envuelve: <code>Integer</code>, <code>Double</code>, <code>Character</code>, <code>Boolean</code>, etc. Se usan en colecciones (<code>ArrayList&lt;Integer&gt;</code>) y para convertir texto. El paso automático entre primitivo y wrapper se llama <b>autoboxing / unboxing</b>.</p>
<pre class="code java">Integer x = 5;            // autoboxing
int y = x;                // unboxing
ArrayList&lt;Integer&gt; lista = new ArrayList&lt;&gt;();
lista.add(7);             // se guarda como Integer</pre>

<h3>Conversión entre tipos</h3>
<h4>1. Implícita (automática o de ensanchamiento)</h4>
<p>Va de un tipo "chico" a uno "grande", sin pérdida de información. El compilador la hace solo.</p>
<p><code>byte → short → int → long → float → double</code> (y <code>char → int</code>)</p>
<pre class="code java">int i = 10;
double d = i;        // 10.0, automático
long l = i;</pre>
<h4>2. Explícita: casting (de estrechamiento)</h4>
<p>Va de un tipo grande a uno chico y puede perder información, por eso el programador la tiene que pedir con <code>(tipo)</code>.</p>
<pre class="code java">double d = 7.9;
int i = (int) d;          // 7: se TRUNCA, no redondea
int a = 7, b = 2;
double r = (double) a / b; // 3.5 (sin el cast daría 3.0)
char c = (char) 66;        // 'B'</pre>
<h4>3. Promoción en expresiones</h4>
<p>En una operación con tipos distintos, el resultado es del tipo más grande: <code>7 / 2</code> da <code>3</code> (entero) y <code>7 / 2.0</code> da <code>3.5</code>.</p>
<h4>4. Conversión entre texto y número</h4>
<pre class="code java">int n = Integer.parseInt("25");        // String → int
double p = Double.parseDouble("3.5");  // String → double
String s = String.valueOf(25);         // int → String
String t = "" + 25;                    // concatenación
// Integer.parseInt("abc") lanza NumberFormatException</pre>
<h4>5. Casting entre referencias (objetos)</h4>
<ul>
<li><b>Upcasting</b> (hija → padre): implícito y siempre seguro. <code>Persona p = new Alumno(...);</code></li>
<li><b>Downcasting</b> (padre → hija): explícito. Falla en ejecución con <code>ClassCastException</code> si el objeto no es realmente de ese tipo. Se protege con <code>instanceof</code>.</li>
</ul>
<pre class="code java">Persona p = new Alumno("Ana", 101);   // upcasting
if (p instanceof Alumno) {
    Alumno a = (Alumno) p;            // downcasting seguro
    System.out.println(a.getLegajo());
}</pre>

<div class="exam"><p><b>Cómo desarrollarlo en el parcial:</b></p><ol><li>Distinguí primitivos y referenciados con la tabla comparativa.</li><li>Listá los 8 primitivos.</li><li>Mencioná los wrappers y el autoboxing.</li><li>Desarrollá los dos tipos de conversión, implícita y explícita (casting), con ejemplo, aclarando que el cast trunca.</li><li>Agregá la promoción en expresiones (<code>7/2</code>), los métodos parse y el casting de objetos (upcasting, downcasting e <code>instanceof</code>).</li></ol></div>
<div class="warn"><code>String</code> no es primitivo: es una clase. Por eso <code>"a" == "a"</code> no sirve para comparar contenido y se usa <code>equals</code>.</div>
`
  },
  {
    id: 'g-p2t-5',
    title: 'Atributos y métodos estáticos (static) y sus reglas',
    html: `
<h3>Concepto</h3>
<p>Un miembro <code>static</code> pertenece a la <b>clase</b> y no a cada objeto. Existe una sola copia compartida por todas las instancias y se puede usar sin crear ningún objeto.</p>

<h3>Atributos estáticos (variables de clase)</h3>
<ul>
<li>Hay <b>una sola copia</b> en memoria, compartida por todos los objetos.</li>
<li>Se crean cuando se carga la clase, antes de que exista cualquier objeto.</li>
<li>Se acceden con <code>NombreClase.atributo</code>.</li>
<li>Usos típicos: contadores, generadores de código autoincremental y constantes (<code>static final</code>).</li>
</ul>
<pre class="code java">public class Alumno {
    private static int contador = 0;           // compartido por todos
    public static final int NOTA_MINIMA = 6;   // constante de clase

    private int legajo;                         // de instancia: uno por objeto
    private String nombre;

    public Alumno(String nombre) {
        contador++;
        this.legajo = contador;                 // legajo autoincremental
        this.nombre = nombre;
    }

    public static int getContador() {           // método estático
        return contador;
    }
}

// Uso
new Alumno("Ana");     // legajo 1
new Alumno("Luis");    // legajo 2
System.out.println(Alumno.getContador());  // 2
System.out.println(Alumno.NOTA_MINIMA);    // 6</pre>
<pre class="code plain">Clase Alumno:  contador = 2   (una sola caja)
Objeto 1: legajo=1 nombre=Ana
Objeto 2: legajo=2 nombre=Luis</pre>

<h3>Métodos estáticos (métodos de clase)</h3>
<ul>
<li>Se invocan con <code>NombreClase.metodo()</code>, sin crear objetos.</li>
<li>Sirven para operaciones que no dependen del estado de un objeto: utilidades (<code>Math.sqrt()</code>, <code>Integer.parseInt()</code>), fábricas y el propio <code>main</code>.</li>
</ul>

<h3>Reglas a tener en cuenta</h3>
<ol>
<li>Un método <code>static</code> <b>no puede usar <code>this</code> ni <code>super</code></b>, porque no hay un objeto actual.</li>
<li>Un método <code>static</code> <b>no puede acceder directamente a atributos ni métodos de instancia</b>. Solo puede usar otros miembros static o sus parámetros. Para usar algo de instancia necesita un objeto: <code>obj.metodo()</code>.</li>
<li>Un método de instancia <b>sí puede</b> usar miembros static.</li>
<li>Los métodos static <b>no se redefinen</b> (no son polimórficos). Si la hija declara uno igual, lo <i>oculta</i>.</li>
<li><code>main</code> es static porque la JVM lo llama sin crear ningún objeto: <code>public static void main(String[] args)</code>.</li>
<li>Un atributo static se inicializa una sola vez, al cargar la clase. Se puede inicializar en la declaración o en un bloque <code>static { ... }</code>.</li>
<li>Las constantes se declaran <code>static final</code> y por convención van en MAYÚSCULAS.</li>
</ol>
<pre class="code java">public class Ejemplo {
    private int x = 5;
    private static int y = 3;

    public static void metodoEstatico() {
        System.out.println(y);       // OK
        System.out.println(x);       // ERROR: x es de instancia
        System.out.println(this.x);  // ERROR: no hay this
    }

    public void metodoInstancia() {
        System.out.println(x + y);   // OK: usa ambos
    }
}</pre>

<div class="exam"><p><b>Cómo desarrollarlo en el parcial:</b></p><ol><li>Definí <code>static</code>: el miembro pertenece a la clase, hay una copia única y se usa sin objetos.</li><li>Explicá los atributos estáticos con el ejemplo del contador o legajo autoincremental y su diagrama.</li><li>Explicá los métodos estáticos y su invocación con el nombre de la clase (ejemplos: <code>Math</code>, <code>parseInt</code>, <code>main</code>).</li><li>Listá las reglas: sin <code>this</code>, sin acceso a miembros de instancia, no se redefinen y constantes <code>static final</code>.</li><li>Mostrá el código que da error y explicá por qué.</li></ol></div>
<div class="warn">Si el contador del legajo no es <code>static</code>, cada objeto tiene el suyo en 0 y todos los alumnos quedan con legajo 1.</div>
`
  },
  {
    id: 'g-p2t-6',
    title: 'Niveles de encapsulamiento (modificadores de acceso)',
    html: `
<h3>Concepto</h3>
<p>El <b>encapsulamiento</b> consiste en ocultar los detalles internos de un objeto (su estado) y exponer solo una interfaz controlada para usarlo. Java lo implementa con los <b>modificadores de acceso</b>, que definen desde dónde se puede acceder a una clase, atributo, método o constructor.</p>

<h3>Los cuatro niveles</h3>
<table>
<tr><th>Modificador</th><th>Misma clase</th><th>Mismo paquete</th><th>Subclase (otro paquete)</th><th>Cualquier clase</th></tr>
<tr><td><code>private</code></td><td>✔</td><td>✘</td><td>✘</td><td>✘</td></tr>
<tr><td><i>(sin modificador)</i> default / package-private</td><td>✔</td><td>✔</td><td>✘</td><td>✘</td></tr>
<tr><td><code>protected</code></td><td>✔</td><td>✔</td><td>✔</td><td>✘</td></tr>
<tr><td><code>public</code></td><td>✔</td><td>✔</td><td>✔</td><td>✔</td></tr>
</table>
<p>Ordenados de más restrictivo a menos: <b>private → default → protected → public</b>.</p>

<h3>Cada nivel</h3>
<ul>
<li><b>private:</b> solo la propia clase lo ve. Es el nivel recomendado para los <b>atributos</b>.</li>
<li><b>default (sin modificador):</b> visible para todas las clases del <b>mismo paquete</b>. Se aplica cuando no escribís nada.</li>
<li><b>protected:</b> visible en el paquete y en las <b>subclases</b>, aunque estén en otro paquete. Se usa en herencia cuando las hijas tienen que ver un atributo del padre.</li>
<li><b>public:</b> visible desde cualquier clase. Se usa para la interfaz del objeto: constructores, get/set y métodos de negocio.</li>
</ul>

<h3>¿Qué pasa si no ponés nada?</h3>
<pre class="code java">public class Alumno {
    String nombre;     // sin modificador = package-private
    double nota;
}

// Otra clase del MISMO paquete:
Alumno a = new Alumno();
a.nota = -50;          // compila y anda: nadie lo impide</pre>
<p>Compila y funciona, pero <b>no hay encapsulamiento</b>: cualquier clase del paquete (por ejemplo el formulario) puede cambiar la nota directamente y poner valores inválidos. En el parcial se espera <code>private</code> + get/set.</p>

<h3>Encapsulamiento bien hecho</h3>
<pre class="code java">public class Alumno {
    private String nombre;
    private double nota;

    public double getNota() {               // getter: lectura controlada
        return nota;
    }

    public void setNota(double nota) {      // setter: escritura validada
        if (nota >= 0 && nota &lt;= 10) {
            this.nota = nota;
        } else {
            throw new IllegalArgumentException("Nota fuera de rango");
        }
    }
}

// Desde afuera:
a.setNota(8);      // OK
a.nota = 8;        // ERROR de compilación: nota has private access</pre>

<h3>Ventajas</h3>
<ul>
<li><b>Protege la integridad</b> de los datos: las validaciones están en un solo lugar.</li>
<li><b>Oculta la implementación:</b> se puede cambiar cómo se guarda un dato sin afectar a quien usa la clase.</li>
<li>Permite atributos de <b>solo lectura</b> (solo get) o <b>solo escritura</b>.</li>
<li>Facilita el mantenimiento y la depuración.</li>
</ul>

<h3>Encapsulamiento y herencia</h3>
<pre class="code java">public class Persona {
    private String dni;          // la hija NO lo ve directamente
    protected String nombre;     // la hija SÍ lo ve
}
public class Alumno extends Persona {
    public void mostrar() {
        System.out.println(nombre);   // OK (protected)
        System.out.println(dni);      // ERROR (private): usar getDni()
    }
}</pre>

<h3>Modificadores también en clases</h3>
<p>Una clase de nivel superior solo puede ser <code>public</code> o default. Si es public, el archivo <code>.java</code> se tiene que llamar igual que la clase.</p>

<div class="tip">NetBeans: <b>Refactor → Encapsulate Fields…</b> pasa los atributos a private y genera los get/set de una vez. También <kbd>Alt</kbd>+<kbd>Insert</kbd> → <b>Getter and Setter…</b></div>
<div class="exam"><p><b>Cómo desarrollarlo en el parcial:</b></p><ol><li>Definí encapsulamiento y su objetivo.</li><li>Hacé la tabla de los 4 niveles con las 4 columnas de visibilidad.</li><li>Explicá cada nivel con su uso típico (atributos private, interfaz public, protected para herencia, default por paquete).</li><li>Agregá el ejemplo con private + get/set validando, y la línea que da error desde afuera.</li><li>Cerrá con las ventajas y el caso de herencia con protected.</li></ol></div>
<div class="warn">"Sin modificador es public" es incorrecto. Sin modificador es <b>package-private</b>: solo lo ve su paquete.</div>
`
  },
  {
    id: 'g-p2t-7',
    title: 'ArrayList: concepto, declaración, manipulación y recorrido',
    html: `
<h3>Concepto</h3>
<p><code>ArrayList</code> es una clase del paquete <code>java.util</code> que implementa una <b>lista dinámica</b>: un arreglo que <b>crece y se achica solo</b> a medida que se agregan o quitan elementos. Pertenece al <b>Java Collections Framework</b> e implementa la interfaz <code>List</code>.</p>
<ul>
<li>Guarda <b>objetos</b> (referencias), no primitivos. Para números se usan wrappers: <code>Integer</code>, <code>Double</code>.</li>
<li>Mantiene el <b>orden de inserción</b> y permite elementos repetidos y <code>null</code>.</li>
<li>Se accede por <b>índice</b>, que empieza en 0.</li>
<li>Usa <b>genéricos</b> (<code>&lt;Tipo&gt;</code>): el compilador controla el tipo de lo que se guarda y no hace falta castear al sacar.</li>
</ul>
<table>
<tr><th></th><th>Arreglo <code>[]</code></th><th>ArrayList</th></tr>
<tr><td>Tamaño</td><td>Fijo al crearlo</td><td>Dinámico</td></tr>
<tr><td>Tipos</td><td>Primitivos u objetos</td><td>Solo objetos</td></tr>
<tr><td>Cantidad</td><td><code>.length</code></td><td><code>.size()</code></td></tr>
<tr><td>Acceso</td><td><code>v[i]</code></td><td><code>lista.get(i)</code></td></tr>
<tr><td>Insertar o borrar en el medio</td><td>A mano, corriendo elementos</td><td><code>add(i, x)</code> / <code>remove(i)</code></td></tr>
</table>

<h3>Declaración</h3>
<pre class="code java">import java.util.ArrayList;

ArrayList&lt;Alumno&gt; alumnos = new ArrayList&lt;&gt;();   // vacía, diamante &lt;&gt;
ArrayList&lt;String&gt; nombres = new ArrayList&lt;&gt;();
ArrayList&lt;Integer&gt; numeros = new ArrayList&lt;&gt;(20); // capacidad inicial
List&lt;Alumno&gt; lista = new ArrayList&lt;&gt;();          // por interfaz</pre>
<p>Dentro de una clase suele ser un atributo:</p>
<pre class="code java">public class Institucion {
    private ArrayList&lt;Persona&gt; personas = new ArrayList&lt;&gt;();
}</pre>

<h3>Manipulación (métodos principales)</h3>
<table>
<tr><th>Método</th><th>Qué hace</th></tr>
<tr><td><code>add(obj)</code></td><td>Agrega al final</td></tr>
<tr><td><code>add(i, obj)</code></td><td>Inserta en la posición i (corre los demás)</td></tr>
<tr><td><code>get(i)</code></td><td>Devuelve el elemento de la posición i</td></tr>
<tr><td><code>set(i, obj)</code></td><td>Reemplaza el elemento de la posición i</td></tr>
<tr><td><code>remove(i)</code></td><td>Borra por posición</td></tr>
<tr><td><code>remove(obj)</code></td><td>Borra la primera aparición del objeto (usa equals)</td></tr>
<tr><td><code>size()</code></td><td>Cantidad de elementos</td></tr>
<tr><td><code>isEmpty()</code></td><td>¿Está vacía?</td></tr>
<tr><td><code>contains(obj)</code></td><td>¿Contiene el objeto?</td></tr>
<tr><td><code>indexOf(obj)</code></td><td>Posición, o -1 si no está</td></tr>
<tr><td><code>clear()</code></td><td>Vacía la lista</td></tr>
<tr><td><code>sort(comparador)</code></td><td>Ordena</td></tr>
</table>
<pre class="code java">alumnos.add(new Alumno("Ana", 8));
alumnos.add(new Alumno("Luis", 5));
alumnos.add(0, new Alumno("Bea", 9));   // queda primera
Alumno x = alumnos.get(1);              // Ana
alumnos.set(1, new Alumno("Ana M.", 8));
alumnos.remove(2);                      // borra a Luis
int cant = alumnos.size();              // 2</pre>

<h3>Recorrido</h3>
<h4>for con índice</h4>
<pre class="code java">for (int i = 0; i &lt; alumnos.size(); i++) {
    System.out.println(alumnos.get(i));
}</pre>
<h4>for-each (for mejorado)</h4>
<pre class="code java">for (Alumno a : alumnos) {
    if (a.getNota() &gt;= 6) {
        System.out.println(a.getNombre());
    }
}</pre>
<h4>Iterator (permite borrar mientras recorre)</h4>
<pre class="code java">Iterator&lt;Alumno&gt; it = alumnos.iterator();
while (it.hasNext()) {
    Alumno a = it.next();
    if (a.getNota() &lt; 4) it.remove();
}</pre>
<h4>Otras formas</h4>
<pre class="code java">alumnos.forEach(a -&gt; System.out.println(a));
alumnos.removeIf(a -&gt; a.getNota() &lt; 4);
alumnos.sort((a, b) -&gt; Double.compare(b.getNota(), a.getNota())); // mayor a menor</pre>

<h3>Ejemplo típico: buscar y eliminar</h3>
<pre class="code java">public Alumno buscar(String nombre) {
    for (Alumno a : alumnos) {
        if (a.getNombre().equalsIgnoreCase(nombre)) return a;
    }
    return null;
}

public boolean eliminar(int legajo) {
    for (int i = 0; i &lt; alumnos.size(); i++) {
        if (alumnos.get(i).getLegajo() == legajo) {
            alumnos.remove(i);
            return true;
        }
    }
    return false;
}</pre>

<div class="warn">Borrar con <code>remove</code> dentro de un <b>for-each</b> lanza <code>ConcurrentModificationException</code>. Usá un for con índice, un Iterator o <code>removeIf</code>.</div>
<div class="warn"><code>get(i)</code> con un índice fuera de rango lanza <code>IndexOutOfBoundsException</code>. Los índices válidos van de 0 a <code>size()-1</code>.</div>
<div class="exam"><p><b>Cómo desarrollarlo en el parcial:</b></p><ol><li><b>Concepto:</b> lista dinámica de <code>java.util</code>, solo objetos, orden, índice desde 0 y genéricos; agregá la tabla comparativa con el arreglo.</li><li><b>Declaración:</b> el import, la sintaxis con <code>&lt;Tipo&gt;</code> y el ArrayList como atributo.</li><li><b>Manipulación:</b> la tabla de métodos más un ejemplo.</li><li><b>Recorrido:</b> for con índice, for-each e Iterator.</li><li>Cerrá con el ejemplo de buscar o eliminar y los errores típicos.</li></ol></div>
`
  },
  {
    id: 'g-p2t-8',
    title: 'Relaciones entre clases: asociación, agregación, composición y herencia',
    html: `
<p>Las clases de un sistema no están aisladas: se relacionan. En UML se distinguen cuatro relaciones principales. Para decidir cuál es, preguntate: <b>¿es un…?</b> (herencia), <b>¿tiene un…?</b> (agregación o composición) o <b>¿usa a…?</b> (asociación).</p>

<h3>1. Asociación</h3>
<p>Es una relación <b>estructural genérica</b> entre dos clases independientes: una conoce o usa a la otra para colaborar. Ninguna es "parte" de la otra y sus ciclos de vida son independientes. Puede tener <b>multiplicidad</b> (1, 0..1, *, 1..*) y <b>navegabilidad</b> (flecha).</p>
<pre class="code plain">┌──────────┐  1     recarga     0..*  ┌────────────┐
│Estudiante│───────────────────────────▶│ Portaminas │
└──────────┘                            └────────────┘</pre>
<pre class="code java">public class Estudiante {
    private String nombre;
    public void recargar(Portaminas p) {   // usa un objeto que recibe
        p.cargarMina();
    }
}</pre>
<p><b>Descripción:</b> un estudiante usa portaminas. Los dos existen por separado y la relación es una colaboración.</p>

<h3>2. Agregación ("tiene un", relación débil)</h3>
<p>Es una forma de asociación <b>todo-parte</b> en la que la parte <b>puede existir independientemente</b> del todo. Si se destruye el todo, las partes siguen existiendo. Las partes se crean <b>afuera</b> y se pasan al todo. En UML se dibuja con un <b>rombo vacío ◇</b> del lado del todo.</p>
<pre class="code plain">┌──────────────┐◇────────────────── 0..* ┌─────────┐
│ Institucion  │                          │ Persona │
└──────────────┘                          └─────────┘</pre>
<pre class="code java">public class Institucion {
    private ArrayList&lt;Persona&gt; personas = new ArrayList&lt;&gt;();
    public void agregar(Persona p) {   // la parte llega de afuera
        personas.add(p);
    }
}
// main
Persona p = new Alumno("Ana", 101);    // existe por sí misma
inst.agregar(p);</pre>
<p><b>Descripción:</b> una institución administra muchas personas. Las personas existen aunque la institución desaparezca. Otros ejemplos: Concesionaria–Vehículo, Zoológico–Animal, Mueblería–Mueble.</p>

<h3>3. Composición ("tiene un", relación fuerte)</h3>
<p>Es una relación todo-parte en la que la parte <b>no puede existir sin el todo</b>: el todo crea y controla a sus partes, y cuando el todo se destruye, sus partes también. Cada parte pertenece a un solo todo. En UML se dibuja con un <b>rombo lleno ◆</b>.</p>
<pre class="code plain">┌───────┐◆────────── 1..* ┌───────┐
│ Panal │                 │ Abeja │
└───────┘                 └───────┘</pre>
<pre class="code java">public class Panal {
    private Abeja[] enjambre = new Abeja[2];
    public Panal() {
        enjambre[0] = new Abeja("A1");   // las crea el propio todo
        enjambre[1] = new Abeja("A2");
    }
}</pre>
<p><b>Descripción:</b> las abejas se crean dentro del panal y no se comparten. Otros ejemplos: Factura–LineaFactura, Casa–Habitación, Veterinaria–AtenciónMédica ("la destrucción de la veterinaria implica la destrucción de las atenciones").</p>
<div class="tip">Regla práctica en código: si el <code>new</code> de la parte está <b>dentro</b> del todo, es composición. Si la parte llega <b>por parámetro</b> y fue creada afuera, es agregación.</div>

<h3>4. Herencia (generalización, "es un")</h3>
<p>Es una relación entre una clase general (<b>base</b> o superclase) y una más específica (<b>derivada</b> o subclase), que hereda sus atributos y métodos. En UML se dibuja con una <b>flecha de punta triangular vacía △</b> que apunta a la superclase.</p>
<pre class="code plain">            ┌──────────────────┐
            │ «abstract»       │
            │ Vehiculo         │
            │ -codigo -marca   │
            │ +precioFinal()   │
            └────────△─────────┘
         ┌───────────┴───────────┐
   ┌─────┴─────┐           ┌─────┴──────┐
   │   Auto    │           │ Camioneta  │
   │-puertas   │           │-cabina     │
   └───────────┘           └────────────┘</pre>
<pre class="code java">public abstract class Vehiculo { ... }
public class Auto extends Vehiculo { ... }
public class Camioneta extends Vehiculo { ... }</pre>
<p><b>Descripción:</b> Auto y Camioneta <i>son</i> Vehículos. Heredan código, marca y precio base, y cada uno calcula su precio final a su manera.</p>

<h3>Comparación</h3>
<table>
<tr><th>Relación</th><th>Pregunta</th><th>Ciclo de vida de la parte</th><th>UML</th><th>Java</th></tr>
<tr><td>Asociación</td><td>¿usa / conoce a?</td><td>Independiente</td><td>Línea (con flecha)</td><td>Parámetro o atributo</td></tr>
<tr><td>Agregación</td><td>¿tiene un? (débil)</td><td>Independiente</td><td>◇ rombo vacío</td><td>Parte recibida de afuera</td></tr>
<tr><td>Composición</td><td>¿tiene un? (fuerte)</td><td>Muere con el todo</td><td>◆ rombo lleno</td><td><code>new</code> dentro del todo</td></tr>
<tr><td>Herencia</td><td>¿es un?</td><td>—</td><td>△ flecha triangular</td><td><code>extends</code></td></tr>
</table>

<h3>Notación UML de una clase</h3>
<pre class="code plain">┌──────────────────────────┐
│ Alumno                   │  ← nombre (cursiva si es abstracta)
├──────────────────────────┤
│ - legajo : int           │  ← atributos   (- private, + public,
│ - nombre : String        │                  # protected, ~ paquete)
├──────────────────────────┤
│ + Alumno(n : String)     │  ← métodos
│ + promedio() : double    │
└──────────────────────────┘</pre>

<div class="exam"><p><b>Cómo desarrollarlo en el parcial:</b> para cada una de las 4 relaciones escribí:</p><ol><li>Definición en una oración.</li><li>Pregunta clave ("es un" o "tiene un").</li><li>Qué pasa con el ciclo de vida.</li><li>Diagrama UML con su símbolo y la multiplicidad.</li><li>Una descripción del diagrama de 1 o 2 líneas.</li><li>Un fragmento de código.</li></ol><p>Cerrá con la tabla comparativa. La consigna dice "realizar un diagrama de clases y describirlo": no te olvides de la descripción.</p></div>
<div class="warn">Confundir los rombos: vacío ◇ es agregación (débil) y lleno ◆ es composición (fuerte). El rombo va del lado del <b>todo</b>, no de la parte.</div>
`
  },
  {
    id: 'g-p2t-9',
    title: 'Herencia: clases base, derivadas, restricciones y redefinición de métodos',
    html: `
<h3>Concepto</h3>
<p>La <b>herencia</b> es el mecanismo por el cual una clase nueva (<b>clase derivada</b>, hija o subclase) se define a partir de otra existente (<b>clase base</b>, padre o superclase), heredando sus atributos y métodos y pudiendo <b>agregar</b> miembros nuevos y <b>redefinir</b> los heredados. Modela la relación <b>"es un"</b> y favorece la reutilización de código.</p>

<h3>Clase base</h3>
<p>Contiene lo <b>común</b> a todas las derivadas. Puede ser una clase normal o <b>abstracta</b> si no tiene sentido instanciarla (no existe un "Vehiculo" a secas, sino autos y camionetas).</p>
<pre class="code java">public abstract class Persona {
    private static int contador = 0;
    protected int legajo;
    protected String nombre;
    private String dni;

    public Persona(String nombre, String dni) {
        this.legajo = ++contador;
        this.nombre = nombre;
        this.dni = dni;
    }

    public String getDni() { return dni; }

    public String mostrarDatos() {
        return legajo + " - " + nombre + " - DNI " + dni;
    }
}</pre>

<h3>Clase derivada</h3>
<p>Se declara con <code>extends</code>. Hereda todo lo heredable y agrega lo propio.</p>
<pre class="code java">public class Alumno extends Persona {
    private String carrera;
    private int anioIngreso;

    public Alumno(String nombre, String dni, String carrera, int anioIngreso) {
        super(nombre, dni);              // 1) llama al constructor de la base
        this.carrera = carrera;          // 2) inicializa lo propio
        this.anioIngreso = anioIngreso;
    }

    @Override
    public String mostrarDatos() {       // redefinición
        return super.mostrarDatos() + " - " + carrera + " (" + anioIngreso + ")";
    }
}

public class Docente extends Persona {
    private String titulo;
    public Docente(String nombre, String dni, String titulo) {
        super(nombre, dni);
        this.titulo = titulo;
    }
    @Override
    public String mostrarDatos() {
        return super.mostrarDatos() + " - " + titulo;
    }
}</pre>

<h3>¿Qué se hereda y qué no?</h3>
<ul>
<li>Se heredan y se pueden usar directamente los miembros <code>public</code> y <code>protected</code>, y los default si la hija está en el mismo paquete.</li>
<li>Los <code>private</code> forman parte del objeto hijo pero <b>no son accesibles</b> directamente: se usan con los get/set del padre.</li>
<li>Los <b>constructores no se heredan</b>. La hija tiene que tener los suyos y llamar al del padre con <code>super(...)</code>.</li>
</ul>

<h3>La palabra super</h3>
<ul>
<li><code>super(args)</code>: invoca el constructor de la base. Debe ser la <b>primera sentencia</b> del constructor hijo. Si no la ponés, Java llama implícitamente a <code>super()</code> sin parámetros, y si la base no tiene ese constructor da error de compilación.</li>
<li><code>super.metodo()</code>: invoca la versión del padre de un método redefinido.</li>
</ul>

<h3>Restricciones</h3>
<ol>
<li><b>Herencia simple:</b> una clase puede extender <b>una sola</b> clase. La herencia múltiple de comportamiento se aproxima con interfaces (<code>implements A, B</code>).</li>
<li>Una clase <code>final</code> <b>no se puede heredar</b> (ej. <code>String</code>).</li>
<li>Un método <code>final</code> <b>no se puede redefinir</b>.</li>
<li>Los métodos <code>static</code> no se redefinen, se ocultan.</li>
<li>No se puede acceder a los <code>private</code> de la base.</li>
<li>Al redefinir <b>no se puede restringir el acceso</b>: si el padre es public, la hija tiene que ser public.</li>
<li>Una clase abstracta no se puede instanciar, y la hija concreta debe implementar todos los métodos abstractos.</li>
<li>Toda clase hereda implícitamente de <code>Object</code>, que provee <code>toString()</code>, <code>equals()</code> y <code>hashCode()</code>.</li>
</ol>

<h3>Redefinición (override) vs sobrecarga (overload)</h3>
<table>
<tr><th></th><th>Redefinición (override)</th><th>Sobrecarga (overload)</th></tr>
<tr><td>Dónde</td><td>En la subclase</td><td>En la misma clase (o en la hija)</td></tr>
<tr><td>Nombre</td><td>Igual</td><td>Igual</td></tr>
<tr><td>Parámetros</td><td><b>Iguales</b></td><td><b>Distintos</b> (cantidad o tipo)</td></tr>
<tr><td>Retorno</td><td>Igual (o subtipo)</td><td>Puede cambiar</td></tr>
<tr><td>Se resuelve</td><td>En ejecución (polimorfismo)</td><td>En compilación</td></tr>
<tr><td>Anotación</td><td><code>@Override</code></td><td>—</td></tr>
</table>
<pre class="code java">// Redefinición
class Auto extends Vehiculo {
    @Override public double precioFinal() { return getPrecioBase() * 1.05; }
}
// Sobrecarga
class Calculadora {
    int sumar(int a, int b) { return a + b; }
    double sumar(double a, double b) { return a + b; }
    int sumar(int a, int b, int c) { return a + b + c; }
}</pre>
<p><code>@Override</code> le pide al compilador que verifique que realmente se está redefiniendo un método del padre. Si te equivocás en el nombre o los parámetros, da error en vez de crear un método nuevo sin avisar.</p>

<h3>Orden de construcción</h3>
<p>Al hacer <code>new Alumno(...)</code> primero se ejecuta el constructor de <code>Object</code>, después el de <code>Persona</code> y por último el de <code>Alumno</code>: de la raíz hacia abajo.</p>

<div class="exam"><p><b>Cómo desarrollarlo en el parcial:</b></p><ol><li>Definí herencia ("es un", reutilización) y la sintaxis <code>extends</code>.</li><li>Explicá la clase base con su ejemplo (Persona) y la clase derivada con su ejemplo (Alumno, con <code>super</code> y <code>@Override</code>).</li><li>Detallá qué se hereda y qué no, y el uso de <code>super</code>.</li><li>Listá las restricciones numeradas.</li><li>Agregá la tabla de redefinición vs sobrecarga con un ejemplo de cada una.</li><li>Opcional: el diagrama UML con la flecha △.</li></ol></div>
<div class="warn"><code>super(...)</code> después de otra línea del constructor da error de compilación: <i>call to super must be first statement in constructor</i>.</div>
`
  },
  {
    id: 'g-p2t-10',
    title: 'Polimorfismo y conceptos asociados',
    html: `
<h3>Concepto</h3>
<p>El <b>polimorfismo</b> ("muchas formas") es la capacidad de que un mismo mensaje (una invocación de método) produzca comportamientos distintos según el <b>tipo real</b> del objeto que lo recibe. Permite tratar objetos de distintas subclases de manera uniforme a través de una referencia de la superclase.</p>

<h3>Cómo funciona: ligadura dinámica</h3>
<p>Una variable tiene un <b>tipo declarado</b> (estático) y apunta a un objeto con un <b>tipo real</b> (dinámico). El compilador verifica que el método exista en el tipo declarado. En ejecución, la JVM ejecuta la versión del tipo real. Esto se llama <b>ligadura dinámica</b> (dynamic binding, o enlace tardío).</p>
<pre class="code java">public abstract class Figura {
    public abstract double area();          // método abstracto
    public String describir() { return "Figura de área " + area(); }
}

public class Circulo extends Figura {
    private double radio;
    public Circulo(double r) { radio = r; }
    @Override public double area() { return Math.PI * radio * radio; }
}

public class Rectangulo extends Figura {
    private double base, altura;
    public Rectangulo(double b, double h) { base = b; altura = h; }
    @Override public double area() { return base * altura; }
}

// Uso polimórfico
ArrayList&lt;Figura&gt; figuras = new ArrayList&lt;&gt;();
figuras.add(new Circulo(1));
figuras.add(new Rectangulo(2, 3));
double total = 0;
for (Figura f : figuras) {
    total += f.area();          // cada una responde con SU área
}</pre>
<p>El <code>for</code> no necesita saber qué figura es cada una. Si mañana se agrega <code>Triangulo</code>, ese código no cambia.</p>

<h3>Conceptos asociados</h3>
<h4>Redefinición (override)</h4>
<p>Es la base del polimorfismo: las subclases redefinen el método del padre con la misma firma.</p>
<h4>Sobrecarga (overload)</h4>
<p>A veces se la llama "polimorfismo estático" o ad hoc: mismo nombre de método con distintos parámetros, resuelto en compilación.</p>
<h4>Upcasting y downcasting</h4>
<pre class="code java">Figura f = new Circulo(2);          // upcasting: implícito
// f.getRadio();                     // ERROR: Figura no tiene getRadio
if (f instanceof Circulo) {
    Circulo c = (Circulo) f;         // downcasting: explícito
    System.out.println(c.getRadio());
}</pre>
<p>Con la referencia del padre solo se pueden invocar los métodos que el padre declara. Para usar algo propio de la hija hace falta downcasting, protegido con <code>instanceof</code> para evitar <code>ClassCastException</code>.</p>
<h4>instanceof</h4>
<p>Operador que pregunta si un objeto es instancia de una clase (o de una subclase). Se usa mucho en listados: "listar solo los autos de una concesionaria".</p>
<pre class="code java">for (Vehiculo v : vehiculos) {
    if (v instanceof Auto) {
        Auto a = (Auto) v;
        if (a.getCombustible().equals("Híbrido")) System.out.println(a);
    }
}</pre>
<h4>Clases y métodos abstractos</h4>
<ul>
<li>Un método <code>abstract</code> se declara <b>sin cuerpo</b>: obliga a las subclases concretas a implementarlo.</li>
<li>Una clase con al menos un método abstracto tiene que ser <code>abstract</code>.</li>
<li>Una clase abstracta <b>no se puede instanciar</b> (<code>new Figura()</code> da error), pero sí se usa como tipo de variable. Ahí está el polimorfismo.</li>
<li>Puede tener atributos, constructores y métodos concretos.</li>
</ul>
<h4>Interfaces</h4>
<p>Una <code>interface</code> define un contrato de métodos que las clases <code>implements</code>. Una clase puede implementar varias, lo que da polimorfismo sin herencia de clase.</p>
<pre class="code java">public interface Pagable { double calcularPago(); }
public class Empleado implements Pagable {
    public double calcularPago() { return 100000; }
}
Pagable p = new Empleado();   // polimorfismo por interfaz</pre>
<h4>Clase Object y toString</h4>
<p>Como todas las clases heredan de <code>Object</code>, cualquier objeto se puede guardar en una referencia <code>Object</code>. Al hacer <code>System.out.println(obj)</code> se invoca polimórficamente el <code>toString()</code> del tipo real.</p>

<h3>Ventajas</h3>
<ul>
<li><b>Extensibilidad:</b> se agregan subclases nuevas sin tocar el código que usa la superclase.</li>
<li>Elimina cadenas de <code>if/else</code> por tipo.</li>
<li>Código más genérico y reutilizable.</li>
</ul>

<div class="exam"><p><b>Cómo desarrollarlo en el parcial:</b></p><ol><li>Definí polimorfismo y la ligadura dinámica (tipo declarado vs tipo real).</li><li>Mostrá el ejemplo completo de Figura, Circulo y Rectangulo con la lista recorrida.</li><li>Desarrollá los conceptos asociados, uno por uno con un mini ejemplo: redefinición, sobrecarga, upcasting/downcasting, instanceof, clases y métodos abstractos, interfaces y Object/toString.</li><li>Cerrá con las ventajas.</li></ol></div>
<div class="warn">Decir que "el polimorfismo es tener muchos constructores" es un error: eso es sobrecarga de constructores. El polimorfismo propiamente dicho es la redefinición más la ligadura dinámica a través de una referencia de la base.</div>
`
  },
  {
    id: 'g-p2t-11',
    title: 'Enumeraciones y arreglos',
    html: `
<h3>Enumeraciones (enum)</h3>
<p>Un <code>enum</code> es un tipo especial que define un <b>conjunto fijo de constantes</b>. Sirve para valores que no cambian: turnos, colores, tipos de combustible. Evita errores de tipeo que podrías tener con Strings y el compilador controla los valores.</p>
<pre class="code java">public enum Combustible {
    NAFTA, DIESEL, HIBRIDO, ELECTRICO
}

public class Auto extends Vehiculo {
    private Combustible combustible;

    @Override
    public double precioFinal() {
        switch (combustible) {
            case NAFTA:     return getPrecioBase() * 1.05;
            case DIESEL:    return getPrecioBase() * 1.08;
            case HIBRIDO:   return getPrecioBase() * 1.12;
            default:        return getPrecioBase() * 1.15;
        }
    }
}

Combustible c = Combustible.HIBRIDO;
Combustible.values();               // arreglo con todos los valores
Combustible.valueOf("NAFTA");       // de texto a enum
c.name();  c.ordinal();             // "HIBRIDO", 2</pre>
<p>Los enum también pueden tener atributos y constructores:</p>
<pre class="code java">public enum Cabina {
    SIMPLE(1.10), DOBLE(1.18);
    private final double recargo;
    Cabina(double r) { recargo = r; }
    public double getRecargo() { return recargo; }
}</pre>
<div class="tip">En un formulario Swing se carga un combo con <code>cmbCombustible.setModel(new DefaultComboBoxModel&lt;&gt;(Combustible.values()));</code></div>

<h3>Arreglos</h3>
<p>Un <b>arreglo</b> es un objeto que guarda una cantidad <b>fija</b> de elementos del <b>mismo tipo</b>, accesibles por índice desde 0.</p>
<pre class="code java">int[] notas = new int[3];               // {0,0,0}
double[] precios = {10.5, 20, 30};      // inicialización directa
Alumno[] alumnos = new Alumno[10];      // 10 referencias null
notas[0] = 8;
int n = notas.length;                   // atributo, no método

for (int i = 0; i &lt; notas.length; i++) { ... }
for (int x : notas) { ... }

int[][] matriz = new int[3][4];         // bidimensional
matriz[1][2] = 5;</pre>
<ul>
<li>Fuera de rango: <code>ArrayIndexOutOfBoundsException</code>.</li>
<li>Un arreglo de objetos se crea con todas las posiciones en <code>null</code>: hay que hacer el <code>new</code> de cada elemento.</li>
<li>Es un tipo referenciado: <code>int[] b = a;</code> comparte el mismo arreglo.</li>
</ul>
<div class="exam"><p><b>Ejemplo real de parcial práctico:</b> "3 notas obtenidas (arreglo)". Se declara <code>private double[] notas = new double[3];</code> y el promedio recorre el arreglo sumando.</p></div>
`
  },
  {
    id: 'g-p2t-12',
    title: 'Excepciones',
    html: `
<h3>Concepto</h3>
<p>Una <b>excepción</b> es un evento anormal que ocurre <b>durante la ejecución</b> y que interrumpe el flujo normal del programa: dividir por cero, convertir "abc" a número, acceder a un índice inexistente. En Java las excepciones son <b>objetos</b> de clases que heredan de <code>Throwable</code>. Si no se manejan, el programa termina y muestra la traza del error.</p>

<h3>Jerarquía</h3>
<pre class="code plain">Throwable
├── Error                  (problemas graves de la JVM: OutOfMemoryError; no se manejan)
└── Exception
    ├── IOException, SQLException, ParseException...   ← VERIFICADAS (checked)
    └── RuntimeException                                ← NO VERIFICADAS (unchecked)
        ├── ArithmeticException
        ├── NullPointerException
        ├── NumberFormatException  (hija de IllegalArgumentException)
        ├── ArrayIndexOutOfBoundsException / IndexOutOfBoundsException
        └── ClassCastException</pre>
<table>
<tr><th>Tipo</th><th>El compilador obliga a tratarla</th><th>Ejemplo</th></tr>
<tr><td>Verificadas (checked)</td><td>Sí: hay que capturarlas con try/catch o declararlas con <code>throws</code></td><td>IOException al leer un archivo</td></tr>
<tr><td>No verificadas (unchecked)</td><td>No: errores de programación que conviene prevenir</td><td>NullPointerException</td></tr>
</table>

<h3>Manejo: try / catch / finally</h3>
<pre class="code java">try {
    int a = Integer.parseInt(txtA.getText());
    int b = Integer.parseInt(txtB.getText());
    lblRes.setText("Resultado: " + (a / b));
} catch (NumberFormatException e) {
    JOptionPane.showMessageDialog(this, "Ingresá números válidos");
} catch (ArithmeticException e) {
    JOptionPane.showMessageDialog(this, "No se puede dividir por cero");
} catch (Exception e) {                 // la más general, al final
    JOptionPane.showMessageDialog(this, "Error: " + e.getMessage());
} finally {
    System.out.println("Se ejecuta siempre");
}</pre>
<ul>
<li><b>try:</b> el bloque que puede fallar. Al ocurrir la excepción, se corta ahí y se salta al catch.</li>
<li><b>catch:</b> se evalúan en orden y entra solo al <b>primero</b> que coincida. Van de <b>más específico a más general</b>: si <code>Exception</code> va primero, los siguientes no compilan porque serían inalcanzables.</li>
<li><b>finally:</b> se ejecuta <b>siempre</b>, haya error o no, incluso si hay un <code>return</code>. Se usa para liberar recursos.</li>
<li>Métodos del objeto excepción: <code>getMessage()</code>, <code>printStackTrace()</code>.</li>
</ul>

<h3>Lanzar y propagar: throw y throws</h3>
<pre class="code java">public void setNota(double nota) {
    if (nota &lt; 0 || nota &gt; 10)
        throw new IllegalArgumentException("Nota inválida: " + nota);   // lanza
    this.nota = nota;
}

public void leerArchivo(String ruta) throws IOException {   // propaga al que llama
    FileReader fr = new FileReader(ruta);
}</pre>
<ul>
<li><code>throw</code> (en el cuerpo) lanza un objeto excepción.</li>
<li><code>throws</code> (en la firma) declara que el método puede lanzar esa excepción y deja que la maneje quien lo llama.</li>
</ul>

<h3>Excepciones propias</h3>
<pre class="code java">public class StockInsuficienteException extends Exception {
    public StockInsuficienteException(String msg) { super(msg); }
}</pre>

<h3>Flujo de ejecución</h3>
<p>Si hay excepción en el try, se ejecuta: try (hasta la línea que falla) → catch correspondiente → finally → lo que sigue. Si no hay excepción: try completo → finally → lo que sigue. Si ningún catch coincide: finally → la excepción se propaga al método que llamó.</p>

<div class="exam"><p><b>Cómo desarrollarlo en el parcial:</b></p><ol><li>Definí excepción.</li><li>Dibujá la jerarquía.</li><li>Distinguí checked y unchecked con ejemplos.</li><li>Explicá try/catch/finally con código y las reglas: orden de los catch y finally siempre.</li><li>Explicá throw y throws.</li><li>Listá las excepciones comunes con su causa.</li><li>Opcional: una excepción propia.</li></ol></div>
`
  },
  {
    id: 'g-p2t-13',
    title: 'Interfaces gráficas con Swing (teoría)',
    html: `
<h3>AWT y Swing</h3>
<table>
<tr><th></th><th>AWT</th><th>Swing</th></tr>
<tr><td>Paquete</td><td><code>java.awt</code></td><td><code>javax.swing</code></td></tr>
<tr><td>Componentes</td><td>"Pesados": usan los del sistema operativo</td><td>"Livianos": dibujados por Java</td></tr>
<tr><td>Apariencia</td><td>Depende del SO</td><td>Igual en todos los SO (look and feel configurable)</td></tr>
<tr><td>Nombres</td><td>Button, Label, Frame</td><td>JButton, JLabel, JFrame (prefijo J)</td></tr>
<tr><td>Cantidad</td><td>Básicos</td><td>Más ricos: JTable, JTree, JSpinner…</td></tr>
</table>
<p>Swing está construido <b>sobre</b> AWT: reutiliza su modelo de eventos y sus layouts.</p>

<h3>Contenedores y componentes</h3>
<ul>
<li><b>Contenedores de nivel superior:</b> <code>JFrame</code> (ventana principal) y <code>JDialog</code>.</li>
<li><b>Contenedores intermedios:</b> <code>JPanel</code> y <code>JScrollPane</code> (agrega barras de desplazamiento a JTable, JList y JTextArea).</li>
<li><b>Componentes:</b> JLabel, JTextField, JTextArea, JButton, JCheckBox, JRadioButton (con ButtonGroup), JComboBox, JList, JSpinner, JTable.</li>
<li><b>Layouts</b> (administradores de diseño): FlowLayout, BorderLayout, GridLayout, Absolute/Null y GroupLayout (Free Design de NetBeans).</li>
</ul>

<h3>Programación guiada por eventos</h3>
<p>En una GUI el flujo del programa lo determinan las <b>acciones del usuario</b> (clics, teclas), no una secuencia fija. El programa queda esperando eventos y reacciona.</p>
<p>Modelo de delegación de eventos:</p>
<ul>
<li><b>Fuente:</b> el componente donde ocurre el evento (el JButton).</li>
<li><b>Evento:</b> el objeto que describe lo ocurrido (<code>ActionEvent</code>, <code>MouseEvent</code>).</li>
<li><b>Oyente (listener):</b> el objeto que implementa una interfaz y está registrado en la fuente (<code>ActionListener</code>).</li>
<li><b>Manejador:</b> el método del listener que se ejecuta (<code>actionPerformed</code>).</li>
</ul>
<pre class="code java">btnAceptar.addActionListener(new ActionListener() {
    @Override
    public void actionPerformed(ActionEvent e) {
        lblSaludo.setText("Hola " + txtNombre.getText());
    }
});
// con lambda:
btnAceptar.addActionListener(e -&gt; lblSaludo.setText("Hola"));</pre>
<table>
<tr><th>Interfaz listener</th><th>Método</th><th>Evento típico</th></tr>
<tr><td>ActionListener</td><td>actionPerformed</td><td>Clic en botón, Enter en campo, elegir en combo</td></tr>
<tr><td>MouseListener</td><td>mouseClicked…</td><td>Clic en tabla</td></tr>
<tr><td>KeyListener</td><td>keyPressed/keyTyped</td><td>Teclas</td></tr>
<tr><td>ChangeListener</td><td>stateChanged</td><td>Cambio de JSpinner</td></tr>
<tr><td>ItemListener</td><td>itemStateChanged</td><td>Marcar JCheckBox, cambio de combo</td></tr>
<tr><td>WindowListener</td><td>windowClosing…</td><td>Abrir o cerrar ventana</td></tr>
</table>

<h3>Modelo–Vista: por qué JTable y JList usan un modelo</h3>
<p>Swing separa los <b>datos</b> (modelo) de su <b>presentación</b> (vista). La <code>JTable</code> solo dibuja, y los datos viven en un <code>DefaultTableModel</code>. Al agregar o quitar filas en el modelo, la tabla se actualiza sola. Lo mismo pasa con <code>JList</code> y <code>DefaultListModel</code>, y con <code>JComboBox</code> y <code>DefaultComboBoxModel</code>.</p>
<pre class="code java">DefaultTableModel modelo = new DefaultTableModel();
modelo.addColumn("Legajo"); modelo.addColumn("Nombre");
tblAlumnos.setModel(modelo);
modelo.addRow(new Object[]{1, "Ana"});
int fila = tblAlumnos.getSelectedRow();   // -1 si no hay selección
if (fila &gt;= 0) modelo.removeRow(fila);</pre>

<h3>JOptionPane</h3>
<pre class="code java">JOptionPane.showMessageDialog(this, "Guardado");
String s = JOptionPane.showInputDialog("Nombre:");
int r = JOptionPane.showConfirmDialog(this, "¿Eliminar?");
if (r == JOptionPane.YES_OPTION) { ... }</pre>

<div class="exam"><p><b>Cómo desarrollarlo en el parcial:</b></p><ol><li>Compará AWT y Swing con la tabla.</li><li>Explicá contenedores y componentes.</li><li>Definí la programación guiada por eventos y los 4 elementos (fuente, evento, listener, manejador) con el código del <code>ActionListener</code>.</li><li>Agregá la tabla de listeners.</li><li>Explicá el modelo–vista con DefaultTableModel.</li></ol></div>
`
  },
  {
    id: 'g-p2t-14',
    title: 'Introducción a servicios web',
    html: `
<p>Está en los contenidos mínimos del programa, así que puede aparecer de forma breve.</p>
<h3>Concepto</h3>
<p>Un <b>servicio web</b> es un componente de software accesible por red mediante protocolos estándar (HTTP) que permite que aplicaciones distintas, escritas en cualquier lenguaje y en cualquier plataforma, intercambien datos. Sigue el modelo <b>cliente–servidor</b>: el cliente hace una <b>petición</b> (request) y el servidor devuelve una <b>respuesta</b> (response).</p>
<h3>HTTP</h3>
<ul>
<li><b>URL / endpoint:</b> la dirección del recurso, por ejemplo <code>https://api.ejemplo.com/alumnos/101</code>.</li>
<li><b>Métodos:</b> <code>GET</code> (consultar), <code>POST</code> (crear), <code>PUT</code> o <code>PATCH</code> (modificar), <code>DELETE</code> (borrar). Coinciden con el ABMC.</li>
<li><b>Códigos de estado:</b> 200 OK, 201 Created, 400 Bad Request, 401 No autorizado, 404 No encontrado, 500 Error del servidor.</li>
<li><b>Encabezados y cuerpo:</b> por ejemplo <code>Content-Type: application/json</code>.</li>
</ul>
<h3>Tipos</h3>
<ul>
<li><b>SOAP:</b> protocolo basado en XML, con contrato formal (WSDL). Más rígido.</li>
<li><b>REST:</b> estilo de arquitectura que usa los métodos HTTP sobre recursos identificados por URL. Normalmente intercambia <b>JSON</b>. Es <i>sin estado</i>: cada petición es independiente.</li>
</ul>
<h3>JSON</h3>
<pre class="code plain">{
  "legajo": 101,
  "nombre": "Ana",
  "notas": [8, 9, 7],
  "regular": true
}</pre>
<h3>Consumir un servicio desde Java</h3>
<pre class="code java">HttpClient cliente = HttpClient.newHttpClient();
HttpRequest req = HttpRequest.newBuilder()
        .uri(URI.create("https://api.ejemplo.com/alumnos/101"))
        .GET().build();
HttpResponse&lt;String&gt; resp = cliente.send(req, HttpResponse.BodyHandlers.ofString());
System.out.println(resp.statusCode());   // 200
System.out.println(resp.body());         // el JSON</pre>
<div class="exam"><p><b>Si lo preguntan:</b> definí servicio web, describí el modelo cliente–servidor y HTTP (métodos y códigos), compará SOAP y REST, y mostrá un JSON de ejemplo.</p></div>
`
  }
]);
