/* Programación II · Teórico — contenido del juego */
UTN.addSubject({
  id: 'p2t',
  name: 'Programación II · Teórico',
  short: 'Prog II · Teoría',
  color: 'p2',
  blurb: 'Conceptos de POO y Java con sintaxis: lo que entra en la evaluación teórica.',
  stages: [

  /* ============================ ETAPA 1 ============================ */
  {
    id: 'p2t-1',
    title: 'Java y POO: fundamentos',
    level: 1,
    lesson: `
<p><b>Clase</b> = el molde (define atributos y métodos). <b>Objeto</b> = una instancia concreta creada con <code>new</code>. Los objetos se comunican mandándose <b>mensajes</b>: invocar un método (<code>a.promedio()</code>) es enviarle un mensaje al objeto <code>a</code>.</p>
<table>
<tr><th>Pilar</th><th>Idea</th><th>En Java</th></tr>
<tr><td>Abstracción</td><td>Quedarse con lo esencial del problema</td><td>Diseñar la clase con los atributos que importan</td></tr>
<tr><td>Encapsulamiento</td><td>Ocultar el estado interno</td><td>Atributos <code>private</code> + get/set</td></tr>
<tr><td>Herencia</td><td>"Es un"</td><td><code>extends</code></td></tr>
<tr><td>Polimorfismo</td><td>Mismo mensaje, distinta respuesta</td><td>Redefinición (<code>@Override</code>)</td></tr>
</table>
<p><b>JDK</b> (kit de desarrollo: compilador <code>javac</code> + JRE) ⊃ <b>JRE</b> (entorno de ejecución: JVM + bibliotecas) ⊃ <b>JVM</b> (máquina virtual que ejecuta el <b>bytecode</b> <code>.class</code>). Por eso Java es "compilar una vez, ejecutar en cualquier lado".</p>
<p><b>Tipos primitivos</b> (8): <code>byte short int long float double char boolean</code>. Guardan el valor directamente. Todo lo demás (<code>String</code>, arrays, tus clases) es <b>tipo referenciado</b>: la variable guarda una referencia al objeto.</p>
<pre class="code java">int x = (int) 3.9;        // casting explícito: x = 3 (trunca)
double d = 5;             // conversión implícita (ensanchamiento)
String a = "hola";
a.equals("hola");         // comparar contenido: SIEMPRE equals
a == "hola";              // compara referencias: NO usar para textos</pre>`,
    exercises: [
      { id:'p2t-1-01', type:'mc', q:'¿Cuál es la diferencia entre <b>clase</b> y <b>objeto</b>?',
        hints:['Pensá en un molde de galletitas y las galletitas.', '¿Cuál de los dos se crea con <code>new</code>?'],
        options:[
          {t:'La clase es el molde que define atributos y métodos; el objeto es una instancia concreta creada a partir de ella.', ok:true, why:'Exacto: la clase describe, el objeto existe en memoria (heap) con valores propios.'},
          {t:'Son sinónimos: en Java se usan indistintamente.', ok:false, why:'No. De una sola clase podés crear muchos objetos, cada uno con su propio estado.'},
          {t:'El objeto es el molde y la clase es la instancia.', ok:false, why:'Está al revés: <code>new Alumno()</code> crea un objeto a partir de la clase <code>Alumno</code>.'},
          {t:'La clase solo tiene métodos y el objeto solo tiene atributos.', ok:false, why:'La clase define ambos; cada objeto tiene sus propios valores de atributos y puede ejecutar los métodos.'}
        ],
        explain:'<b>Clase</b>: definición (tipo). <b>Objeto</b>: instancia en memoria con estado propio. <code>Alumno a = new Alumno();</code> → <code>Alumno</code> es la clase, lo que crea <code>new</code> es el objeto y <code>a</code> es la variable que lo referencia.'
      },
      { id:'p2t-1-02', type:'match', q:'Uní cada pilar de la POO con su descripción.',
        pairs:[
          {l:'Abstracción', r:'Modelar solo las características esenciales del problema'},
          {l:'Encapsulamiento', r:'Ocultar los atributos y acceder mediante métodos'},
          {l:'Herencia', r:'Una clase reutiliza y extiende otra ("es un")'},
          {l:'Polimorfismo', r:'Un mismo mensaje produce respuestas distintas según el objeto'}
        ],
        hints:['Encapsulamiento se relaciona con <code>private</code>.', 'Polimorfismo: "muchas formas" del mismo método.'],
        explain:'Los cuatro pilares que pide el programa de la materia: abstracción, encapsulamiento, herencia y polimorfismo.'
      },
      { id:'p2t-1-03', type:'classify', q:'Clasificá cada tipo de dato.',
        cats:['Primitivo','Referenciado (objeto)'],
        items:[
          {t:'<code>int</code>', c:0, why:'Uno de los 8 primitivos.'},
          {t:'<code>String</code>', c:1, why:'String es una clase (empieza con mayúscula); sus variables guardan referencias.'},
          {t:'<code>boolean</code>', c:0, why:'Primitivo: true/false.'},
          {t:'<code>double</code>', c:0, why:'Primitivo de punto flotante de 64 bits.'},
          {t:'<code>Integer</code>', c:1, why:'Es la clase envoltorio (wrapper) de int. Es un objeto.'},
          {t:'<code>char</code>', c:0, why:'Primitivo: un carácter Unicode.'},
          {t:'<code>int[]</code>', c:1, why:'Los arrays son objetos aunque contengan primitivos.'},
          {t:'<code>ArrayList&lt;Alumno&gt;</code>', c:1, why:'Colección: es un objeto.'}
        ],
        hints:['Hay exactamente 8 primitivos y todos se escriben en minúscula.'],
        explain:'Primitivos: <code>byte, short, int, long, float, double, char, boolean</code>. Todo lo demás es referenciado.'
      },
      { id:'p2t-1-04', type:'mc', q:'¿Qué es el <b>bytecode</b>?',
        hints:['Es lo que genera <code>javac</code>.', 'Se guarda en archivos <code>.class</code>.'],
        options:[
          {t:'El código intermedio (.class) que genera el compilador y que ejecuta la JVM.', ok:true, why:'Correcto: no es código máquina de un SO concreto, por eso es portable.'},
          {t:'El código fuente escrito en NetBeans (.java).', ok:false, why:'El .java es el fuente. El bytecode es el resultado de compilarlo.'},
          {t:'Código máquina específico de Windows.', ok:false, why:'Si fuera código máquina nativo no sería portable. La JVM lo traduce a cada plataforma.'},
          {t:'Un tipo de dato primitivo de 8 bits.', ok:false, why:'Eso es <code>byte</code>, no bytecode.'}
        ],
        explain:'<code>Hola.java</code> → <code>javac</code> → <code>Hola.class</code> (bytecode) → la <b>JVM</b> lo ejecuta en cualquier SO. "Write once, run anywhere".'
      },
      { id:'p2t-1-05', type:'tf', q:'Marcá V o F sobre JDK, JRE y JVM.',
        statements:[
          {t:'Para <b>ejecutar</b> un programa Java alcanza con el JRE.', ok:true, why:'El JRE trae la JVM y las bibliotecas necesarias para correrlo.'},
          {t:'Para <b>compilar</b> se necesita el JDK.', ok:true, why:'El compilador <code>javac</code> viene en el JDK.'},
          {t:'La JVM incluye al JDK.', ok:false, why:'Es al revés: JDK ⊃ JRE ⊃ JVM.'},
          {t:'Hay una JVM distinta para cada sistema operativo, pero el bytecode es el mismo.', ok:true, why:'Por eso el mismo .class corre en Windows, Linux o Mac.'}
        ],
        explain:'JDK = herramientas de desarrollo + JRE. JRE = JVM + bibliotecas. JVM = ejecuta bytecode.'
      },
      { id:'p2t-1-06', type:'output', lang:'java', q:'¿Qué imprime?',
        code:`double d = 7.9;
int x = (int) d;
int y = 7 / 2;
double z = 7 / 2.0;
System.out.println(x);
System.out.println(y);
System.out.println(z);`,
        a:'7\n3\n3.5',
        hints:['El casting a int trunca, no redondea.', 'Si los dos operandos son int, la división es entera.'],
        trace:[
          {line:1, vars:{d:'7.9'}, note:'d es double.'},
          {line:2, vars:{d:'7.9', x:'7'}, note:'(int) trunca la parte decimal: 7.9 → 7 (no redondea a 8).'},
          {line:3, vars:{d:'7.9', x:'7', y:'3'}, note:'7 / 2 con dos int = división entera → 3.'},
          {line:4, vars:{d:'7.9', x:'7', y:'3', z:'3.5'}, note:'Un operando double (2.0) hace que la división sea real → 3.5.'},
          {line:5, vars:{d:'7.9', x:'7', y:'3', z:'3.5'}, out:'7', note:'Imprime x.'},
          {line:6, vars:{d:'7.9', x:'7', y:'3', z:'3.5'}, out:'3', note:'Imprime y.'},
          {line:7, vars:{d:'7.9', x:'7', y:'3', z:'3.5'}, out:'3.5', note:'Imprime z.'}
        ],
        explain:'Casting explícito <code>(int)</code> trunca. División entre enteros descarta decimales. Si querés decimales, al menos un operando tiene que ser <code>double</code>/<code>float</code>.'
      },
      { id:'p2t-1-07', type:'bug', lang:'java', q:'Este código compila, pero tiene un <b>error de lógica</b> típico de parcial. ¿En qué línea?',
        code:`String clave = JOptionPane.showInputDialog("Clave:");
if (clave == "admin") {
    JOptionPane.showMessageDialog(null, "Bienvenido");
} else {
    JOptionPane.showMessageDialog(null, "Clave incorrecta");
}`,
        bad:[2],
        hints:['Las dos variables son String: ¿qué compara el operador == con objetos?'],
        why:'<code>==</code> con objetos compara <b>referencias</b> (si son el mismo objeto), no el texto. El String que devuelve <code>showInputDialog</code> es otro objeto, entonces da <code>false</code> aunque escribas "admin".',
        fix:'if (clave.equals("admin")) {',
        explain:'Los <code>String</code> se comparan con <code>.equals()</code> o <code>.equalsIgnoreCase()</code>. <code>==</code> solo para primitivos (o para preguntar si es <code>null</code>).'
      },
      { id:'p2t-1-08', type:'fill', lang:'java', q:'Completá para convertir el texto de los campos a números.',
        code:`String t1 = txtEdad.getText();
int edad = [[0]].parseInt(t1);
double precio = Double.[[1]](txtPrecio.getText());
float nota = [[2]].parseFloat(txtNota.getText());`,
        blanks:[ {a:['Integer'], hint:'Clase envoltorio de int'}, {a:['parseDouble'], hint:'parse + el tipo'}, {a:['Float'], hint:'Clase envoltorio de float'} ],
        hints:['Todo lo que viene de un JTextField es String.', 'Las clases envoltorio son Integer, Double, Float...'],
        explain:'<code>Integer.parseInt</code>, <code>Double.parseDouble</code>, <code>Float.parseFloat</code>. Si el texto no es un número, lanzan <code>NumberFormatException</code>.'
      },
      { id:'p2t-1-09', type:'mc', q:'Un <b>mensaje</b> en POO es:',
        hints:['¿Cómo le pedís algo a un objeto?'],
        options:[
          {t:'La invocación de un método sobre un objeto, ej. <code>cuenta.depositar(100)</code>.', ok:true, why:'Correcto: el objeto receptor es <code>cuenta</code>, el mensaje es <code>depositar</code> con su argumento.'},
          {t:'Un cuadro de diálogo de <code>JOptionPane</code>.', ok:false, why:'Eso es un "mensaje" visual al usuario, no el concepto de POO.'},
          {t:'Un comentario en el código.', ok:false, why:'Los comentarios no se ejecutan ni comunican objetos.'},
          {t:'Un atributo público.', ok:false, why:'Un atributo es estado, no comunicación.'}
        ],
        explain:'Mensaje = objeto receptor + nombre del método + argumentos. Los objetos colaboran enviándose mensajes.'
      },
      { id:'p2t-1-10', type:'tf', q:'Identificadores y palabras reservadas en Java.',
        statements:[
          {t:'<code>miVariable</code> y <code>mivariable</code> son el mismo identificador.', ok:false, why:'Java distingue mayúsculas de minúsculas (case sensitive).'},
          {t:'Un identificador puede empezar con un número, como <code>2nota</code>.', ok:false, why:'Debe empezar con letra, <code>_</code> o <code>$</code>.'},
          {t:'<code>class</code> no puede usarse como nombre de variable.', ok:true, why:'Es palabra reservada.'},
          {t:'Por convención, las clases empiezan con mayúscula y las variables con minúscula (camelCase).', ok:true, why:'<code>Alumno</code>, <code>notaFinal</code>.'}
        ],
        explain:'Convenciones: <code>Clase</code>, <code>variable</code>, <code>metodo()</code>, <code>CONSTANTE</code>.'
      }
    ]
  },

  /* ============================ ETAPA 2 ============================ */
  {
    id: 'p2t-2',
    title: 'Clases: encapsulamiento, constructores y sobrecarga',
    level: 1,
    lesson: `
<p>Estructura de una clase: <b>atributos</b> (private), <b>constructores</b>, <b>get/set</b>, <b>métodos propios</b> y <code>toString()</code>.</p>
<table>
<tr><th>Modificador</th><th>Clase</th><th>Paquete</th><th>Subclase</th><th>Todos</th></tr>
<tr><td><code>private</code></td><td>✔</td><td>✘</td><td>✘</td><td>✘</td></tr>
<tr><td>(sin modificador)</td><td>✔</td><td>✔</td><td>✘ (otro paquete)</td><td>✘</td></tr>
<tr><td><code>protected</code></td><td>✔</td><td>✔</td><td>✔</td><td>✘</td></tr>
<tr><td><code>public</code></td><td>✔</td><td>✔</td><td>✔</td><td>✔</td></tr>
</table>
<p><b>Constructor</b>: mismo nombre que la clase, <b>sin tipo de retorno</b> (ni siquiera <code>void</code>), se ejecuta con <code>new</code>. Tipos: <b>por defecto</b> (lo agrega Java solo si no escribiste ninguno), <b>vacío/sin parámetros</b>, <b>con parámetros</b> y <b>copia</b> (recibe un objeto de la misma clase).</p>
<p><code>this</code> = el objeto actual. Se usa cuando el parámetro se llama igual que el atributo, y <code>this(...)</code> llama a otro constructor de la misma clase (primera línea).</p>
<p><b>Sobrecarga</b>: mismo nombre, distinta lista de parámetros (cantidad, tipo u orden). El tipo de retorno solo NO alcanza para sobrecargar.</p>
<pre class="code java">public class Punto {
    private int x, y;
    public Punto() { this(0, 0); }                 // vacío → delega
    public Punto(int x, int y) { this.x = x; this.y = y; }
    public Punto(Punto p) { this.x = p.x; this.y = p.y; }  // copia
    public int getX() { return x; }
    public void setX(int x) { this.x = x; }
}</pre>`,
    exercises: [
      { id:'p2t-2-01', type:'mc', q:'¿Qué es el <b>encapsulamiento</b> y cómo se logra en Java?',
        hints:['Pensá en qué modificador llevan los atributos en todos los ejercicios.'],
        options:[
          {t:'Ocultar el estado interno del objeto declarando los atributos <code>private</code> y exponiendo métodos públicos (get/set) para acceder.', ok:true, why:'Así la clase controla cómo se lee y modifica su estado (ej. validar en el set).'},
          {t:'Poner todas las clases en el mismo paquete.', ok:false, why:'Los paquetes organizan clases; no ocultan el estado de un objeto.'},
          {t:'Declarar todos los atributos <code>public</code> para que sean fáciles de usar.', ok:false, why:'Eso es justamente romper el encapsulamiento.'},
          {t:'Heredar de otra clase con <code>extends</code>.', ok:false, why:'Eso es herencia.'}
        ],
        explain:'Encapsulamiento = ocultamiento de información. Atributos <code>private</code>, acceso controlado con métodos <code>public</code>.'
      },
      { id:'p2t-2-02', type:'bug', lang:'java', q:'El programador dice: "el constructor no se ejecuta, los datos quedan vacíos". ¿Qué línea causa el problema?',
        code:`public class Mueble {
    private String descripcion;
    private int stock;

    public void Mueble(String descripcion, int stock) {
        this.descripcion = descripcion;
        this.stock = stock;
    }
}`,
        bad:[5],
        hints:['Un constructor tiene una característica muy especial en su firma.', '¿Qué le sobra a esa declaración?'],
        why:'Al ponerle <code>void</code> deja de ser constructor: pasa a ser un método común que se llama igual que la clase. <code>new Mueble("Mesa", 3)</code> ni siquiera compila porque solo existe el constructor por defecto.',
        fix:'public Mueble(String descripcion, int stock) {',
        explain:'Los constructores <b>no tienen tipo de retorno</b>, ni siquiera <code>void</code>.'
      },
      { id:'p2t-2-03', type:'fill', lang:'java', q:'Completá la clase Producto encapsulada.',
        code:`public class Producto {
    [[0]] String nombre;
    private double precio;

    public Producto(String nombre, double precio) {
        [[1]].nombre = nombre;
        this.precio = precio;
    }

    public [[2]] getPrecio() {
        [[3]] precio;
    }

    public [[4]] setPrecio(double precio) {
        if (precio > 0) this.precio = precio;
    }
}`,
        blanks:[ {a:['private'], hint:'Encapsulamiento'}, {a:['this'], hint:'Distingue atributo de parámetro'}, {a:['double'], hint:'Tipo que devuelve'}, {a:['return'], hint:'Devolver el valor'}, {a:['void'], hint:'Un setter no devuelve nada'} ],
        hints:['Los getters devuelven el tipo del atributo.', 'Los setters son void y reciben un parámetro.'],
        explain:'Getter: <code>public Tipo getX() { return x; }</code>. Setter: <code>public void setX(Tipo x) { this.x = x; }</code>. El set puede validar (ventaja del encapsulamiento).'
      },
      { id:'p2t-2-04', type:'output', lang:'java', q:'¿Qué imprime? (ojo con <code>this</code>)',
        code:`class Caja {
    private int ancho;
    public Caja(int ancho) {
        ancho = ancho;
    }
    public int getAncho() { return ancho; }
}
// main
Caja c = new Caja(5);
System.out.println(c.getAncho());`,
        a:'0',
        hints:['En la línea 4, ¿a qué "ancho" se refiere cada lado del =?', 'Dentro del método, el parámetro tapa (oculta) al atributo.'],
        trace:[
          {line:9, vars:{c:'(sin asignar)'}, note:'Se llama al constructor con 5. En el heap se crea Caja #1 con ancho = 0 (valor por defecto de int).'},
          {line:4, vars:{'ancho (parámetro)':'5', 'this.ancho':'0'}, note:'"ancho = ancho" asigna el parámetro a sí mismo. El atributo NO cambia.'},
          {line:9, vars:{c:'→ #1 Caja{ancho=0}'}, note:'Termina el constructor; c referencia al objeto.'},
          {line:10, vars:{c:'→ #1 Caja{ancho=0}'}, out:'0', note:'getAncho devuelve el atributo: 0.'}
        ],
        explain:'Faltó <code>this.ancho = ancho;</code>. Los atributos numéricos sin asignar valen 0, los boolean <code>false</code> y las referencias <code>null</code>.'
      },
      { id:'p2t-2-05', type:'classify', q:'¿Son <b>sobrecargas válidas</b> del método <code>calcular(int a, int b)</code>?',
        cats:['Sobrecarga válida','No compila (no es sobrecarga)'],
        items:[
          {t:'<code>calcular(int a)</code>', c:0, why:'Distinta cantidad de parámetros.'},
          {t:'<code>calcular(double a, double b)</code>', c:0, why:'Distintos tipos.'},
          {t:'<code>int calcular(int x, int y)</code> (cambia solo el retorno)', c:1, why:'Misma firma (nombre + tipos de parámetros). El retorno no cuenta.'},
          {t:'<code>calcular(int b, int a)</code> (cambian solo los nombres)', c:1, why:'Los nombres de los parámetros no forman parte de la firma.'},
          {t:'<code>calcular(String s, int n)</code>', c:0, why:'Distinto tipo en el primer parámetro.'},
          {t:'<code>calcular(int a, double b)</code>', c:0, why:'Distinto tipo en el segundo parámetro.'}
        ],
        hints:['La firma de un método = nombre + tipos (y orden) de los parámetros.'],
        explain:'Sobrecarga = mismo nombre, <b>distinta lista de parámetros</b>. El compilador elige cuál llamar según los argumentos (resolución de llamada).'
      },
      { id:'p2t-2-06', type:'mc', q:'Si una clase <b>no declara ningún constructor</b>, ¿qué pasa?',
        hints:['Java es generoso solo en un caso.'],
        options:[
          {t:'Java agrega un constructor por defecto, sin parámetros, que inicializa los atributos con valores por defecto.', ok:true, why:'Correcto. Ojo: si escribís cualquier constructor, ese por defecto ya NO se agrega.'},
          {t:'No se pueden crear objetos de esa clase.', ok:false, why:'Sí se puede: con el constructor por defecto <code>new Clase()</code>.'},
          {t:'No compila.', ok:false, why:'Compila; el compilador agrega el constructor por defecto.'},
          {t:'Hay que usar <code>this()</code> obligatoriamente.', ok:false, why:'<code>this()</code> solo sirve dentro de un constructor para llamar a otro.'}
        ],
        explain:'Constructor por defecto = el que agrega Java si no escribiste ninguno. Si escribís <code>Alumno(String n)</code>, entonces <code>new Alumno()</code> deja de compilar salvo que también escribas el vacío.'
      },
      { id:'p2t-2-07', type:'order', lang:'java', q:'Ordená el <b>constructor copiador</b> de la clase <code>Fecha</code>.',
        lines:['public Fecha(Fecha otra) {','    this.dia = otra.dia;','    this.mes = otra.mes;','    this.anio = otra.anio;','}'],
        distractors:['public void Fecha(Fecha otra) {','    this = otra;'],
        hints:['Un constructor no lleva void.', 'No se puede asignar a <code>this</code>.'],
        explain:'El constructor copiador recibe un objeto de la misma clase y copia campo por campo, creando un objeto <b>nuevo</b> e independiente. <code>this</code> no se puede reasignar.'
      },
      { id:'p2t-2-08', type:'output', lang:'java', q:'¿Qué imprime? (sobrecarga de constructores con <code>this(...)</code>)',
        code:`class Persona {
    String nombre; int edad;
    Persona() {
        this("Sin nombre");
        System.out.println("A");
    }
    Persona(String n) {
        this(n, 18);
        System.out.println("B");
    }
    Persona(String n, int e) {
        nombre = n; edad = e;
        System.out.println("C");
    }
}
// main
Persona p = new Persona();`,
        a:'C\nB\nA',
        hints:['<code>this(...)</code> se ejecuta primero, antes del resto del cuerpo.', 'Seguí la cadena: () → (String) → (String,int).'],
        trace:[
          {line:17, vars:{}, note:'new Persona() llama al constructor vacío.'},
          {line:4, vars:{}, note:'Primero delega en Persona(String) con "Sin nombre". Lo que sigue (print A) queda pendiente.'},
          {line:8, vars:{n:'"Sin nombre"'}, note:'Delega en Persona(String,int). El print B queda pendiente.'},
          {line:12, vars:{n:'"Sin nombre"', e:'18'}, note:'Asigna nombre y edad.'},
          {line:13, vars:{}, out:'C', note:'Imprime C y vuelve.'},
          {line:9, vars:{}, out:'B', note:'Vuelve al constructor (String): imprime B.'},
          {line:5, vars:{p:'→ #1 Persona{"Sin nombre",18}'}, out:'A', note:'Vuelve al vacío: imprime A.'}
        ],
        explain:'<code>this(...)</code> debe ser la primera línea y se resuelve completo antes de seguir. La salida queda en orden inverso a las llamadas: C, B, A.'
      },
      { id:'p2t-2-09', type:'tf', q:'Modificadores de acceso.',
        statements:[
          {t:'Un atributo <code>private</code> se puede leer desde una subclase con <code>obj.atributo</code>.', ok:false, why:'private solo es visible dentro de la propia clase; la subclase debe usar el getter.'},
          {t:'<code>protected</code> es visible en la clase, en sus subclases y en el mismo paquete.', ok:true, why:'Ese es el alcance de protected.'},
          {t:'Sin modificador (package-private) es lo mismo que <code>public</code>.', ok:false, why:'Sin modificador solo es visible en el mismo paquete.'},
          {t:'Un método <code>private</code> puede ser llamado por otros métodos de la misma clase.', ok:true, why:'Dentro de la clase todo es visible. Se usa para métodos auxiliares.'}
        ],
        explain:'De menos a más visible: <code>private</code> → (paquete) → <code>protected</code> → <code>public</code>.'
      },
      { id:'p2t-2-10', type:'match', q:'Uní cada término con su definición.',
        pairs:[
          {l:'Constructor', r:'Inicializa el objeto al hacer new; sin tipo de retorno'},
          {l:'this', r:'Referencia al objeto actual'},
          {l:'Getter', r:'Método que devuelve el valor de un atributo privado'},
          {l:'Setter', r:'Método void que modifica un atributo privado'},
          {l:'toString()', r:'Devuelve la representación en texto del objeto'}
        ],
        explain:'<code>System.out.println(obj)</code> llama automáticamente a <code>obj.toString()</code>.'
      }
    ]
  },

  /* ============================ ETAPA 3 ============================ */
  {
    id: 'p2t-3',
    title: 'static, memoria y referencias',
    level: 2,
    lesson: `
<p><b>Stack</b> (pila): variables locales y parámetros; se liberan al terminar el método. <b>Heap</b> (montículo): los objetos creados con <code>new</code>. La variable de un objeto guarda una <b>referencia</b> (la "flecha" al objeto).</p>
<pre class="code java">Fecha f1 = new Fecha(1, 5);   // f1 → #1
Fecha f2 = f1;                // f2 → #1 (¡el MISMO objeto!)
f2.setDia(20);                // f1.getDia() también da 20
int a = 5; int b = a; b = 9;  // primitivos: se copia el valor, a sigue en 5</pre>
<p><b>Ciclo de vida</b> de un objeto: se <b>crea</b> (<code>new</code> + constructor), se <b>usa</b> (mensajes) y cuando ya no hay referencias apuntándolo queda elegible para el <b>recolector de basura</b> (garbage collector), que libera la memoria automáticamente.</p>
<p><b><code>static</code></b>: el miembro pertenece a la <b>clase</b>, no a cada objeto. Hay una sola copia compartida. Se accede con <code>Clase.miembro</code>. Un método static <b>no puede usar <code>this</code></b> ni atributos de instancia directamente (no hay objeto actual).</p>
<pre class="code java">private static int ultimo = 0;     // contador compartido
public Alumno() { this.legajo = ++ultimo; }   // legajo autoincremental</pre>`,
    exercises: [
      { id:'p2t-3-01', type:'output', lang:'java', q:'¿Qué imprime? Seguí las referencias en el heap.',
        code:`Punto p1 = new Punto(1, 1);
Punto p2 = p1;
p2.setX(10);
Punto p3 = new Punto(p1);
p3.setX(99);
System.out.println(p1.getX());
System.out.println(p2.getX());
System.out.println(p3.getX());`,
        a:'10\n10\n99',
        hints:['p2 = p1 no crea un objeto nuevo.', 'new Punto(p1) es un constructor copiador: sí crea uno nuevo.'],
        trace:[
          {line:1, vars:{p1:'→ #1 Punto{x=1,y=1}'}, note:'new crea el objeto #1 en el heap; p1 (stack) guarda la referencia.'},
          {line:2, vars:{p1:'→ #1 Punto{x=1,y=1}', p2:'→ #1'}, note:'Se copia la REFERENCIA. Hay un solo objeto con dos flechas.'},
          {line:3, vars:{p1:'→ #1 Punto{x=10,y=1}', p2:'→ #1'}, note:'Modificar por p2 modifica el único objeto #1.'},
          {line:4, vars:{p1:'→ #1 Punto{x=10,y=1}', p2:'→ #1', p3:'→ #2 Punto{x=10,y=1}'}, note:'Constructor copiador: objeto NUEVO #2 con los valores de #1.'},
          {line:5, vars:{p1:'→ #1 Punto{x=10,y=1}', p2:'→ #1', p3:'→ #2 Punto{x=99,y=1}'}, note:'Solo cambia #2.'},
          {line:6, vars:{}, out:'10', note:'p1 → #1, x=10.'},
          {line:7, vars:{}, out:'10', note:'p2 → #1, x=10.'},
          {line:8, vars:{}, out:'99', note:'p3 → #2, x=99.'}
        ],
        explain:'Asignar objetos copia la referencia (alias). Para una copia independiente hace falta <code>new</code> (constructor copiador).'
      },
      { id:'p2t-3-02', type:'output', lang:'java', q:'¿Qué imprime? (contador <code>static</code>)',
        code:`class Alumno {
    private static int ultimo = 0;
    private int legajo;
    public Alumno() {
        ultimo++;
        legajo = ultimo;
    }
    public int getLegajo() { return legajo; }
    public static int getUltimo() { return ultimo; }
}
// main
Alumno a = new Alumno();
Alumno b = new Alumno();
Alumno c = new Alumno();
System.out.println(b.getLegajo());
System.out.println(Alumno.getUltimo());`,
        a:'2\n3',
        hints:['ultimo es uno solo para todos los objetos.', 'Cada objeto guarda su propio legajo en el momento de crearse.'],
        trace:[
          {line:12, vars:{'Alumno.ultimo':'1', a:'→ #1 {legajo=1}'}, note:'Primer new: ultimo pasa a 1 y el legajo de #1 es 1.'},
          {line:13, vars:{'Alumno.ultimo':'2', a:'→ #1 {legajo=1}', b:'→ #2 {legajo=2}'}, note:'El static se comparte: sigue desde 1 → 2.'},
          {line:14, vars:{'Alumno.ultimo':'3', a:'→ #1 {legajo=1}', b:'→ #2 {legajo=2}', c:'→ #3 {legajo=3}'}, note:'ultimo = 3.'},
          {line:15, vars:{}, out:'2', note:'b tiene legajo 2.'},
          {line:16, vars:{}, out:'3', note:'Método static llamado con el nombre de la clase: 3.'}
        ],
        explain:'Patrón del legajo/código autoincremental de todos los ejercicios de la cátedra: un atributo <code>static</code> como contador y un atributo de instancia que guarda el valor.'
      },
      { id:'p2t-3-03', type:'bug', lang:'java', q:'¿Qué línea <b>no compila</b>?',
        code:`public class Contador {
    private int valor;
    private static int total;

    public static void reiniciar() {
        total = 0;
        this.valor = 0;
    }
}`,
        bad:[7],
        hints:['¿Hay "objeto actual" dentro de un método static?'],
        why:'Un método <code>static</code> pertenece a la clase y se puede llamar sin ningún objeto; por eso no existe <code>this</code> ni puede tocar atributos de instancia como <code>valor</code>.',
        fix:'// quitar la línea, o hacer el método no static',
        explain:'Regla: un método static solo accede directamente a miembros static.'
      },
      { id:'p2t-3-04', type:'tf', q:'Stack, heap y ciclo de vida.',
        statements:[
          {t:'Los objetos creados con <code>new</code> se guardan en el heap.', ok:true, why:'El heap es la memoria dinámica de los objetos.'},
          {t:'Las variables locales de un método viven en el stack y desaparecen al terminar el método.', ok:true, why:'Se apilan al llamar al método y se desapilan al volver.'},
          {t:'En Java hay que liberar la memoria de los objetos manualmente con <code>delete</code>.', ok:false, why:'Lo hace el recolector de basura (garbage collector).'},
          {t:'Un objeto queda elegible para el recolector cuando ninguna variable lo referencia.', ok:true, why:'Ej.: <code>p = null;</code> si era la única referencia.'},
          {t:'Con <code>int b = a;</code> si después cambio b, también cambia a.', ok:false, why:'Con primitivos se copia el valor; son independientes.'}
        ],
        explain:'Primitivo → copia de valor. Objeto → copia de referencia.'
      },
      { id:'p2t-3-05', type:'mc', q:'¿Para qué sirve <code>static</code> en un atributo?',
        hints:['¿Cuántas copias hay de ese atributo si creo 100 objetos?'],
        options:[
          {t:'Para que el atributo sea compartido por todos los objetos de la clase (una sola copia).', ok:true, why:'Correcto, pertenece a la clase.'},
          {t:'Para que el atributo no pueda modificarse.', ok:false, why:'Eso es <code>final</code>. Un static puede cambiar (como el contador).'},
          {t:'Para que el atributo sea privado.', ok:false, why:'La visibilidad la define private/public/protected.'},
          {t:'Para que cada objeto tenga su propia copia.', ok:false, why:'Eso es un atributo de instancia (sin static).'}
        ],
        explain:'<code>static</code> = de clase. <code>final</code> = constante. <code>static final</code> = constante de clase (ej. <code>Math.PI</code>).'
      },
      { id:'p2t-3-06', type:'output', lang:'java', q:'¿Qué imprime? (paso de parámetros)',
        code:`static void cambiar(int n, Punto p) {
    n = 100;
    p.setX(100);
}
// main
int num = 1;
Punto pt = new Punto(1, 1);
cambiar(num, pt);
System.out.println(num);
System.out.println(pt.getX());`,
        a:'1\n100',
        hints:['Java siempre pasa por valor... pero el valor de una variable objeto es una referencia.'],
        trace:[
          {line:6, vars:{num:'1'}, note:'Primitivo en el stack del main.'},
          {line:7, vars:{num:'1', pt:'→ #1 Punto{x=1}'}, note:'Objeto en el heap.'},
          {line:8, vars:{num:'1', pt:'→ #1'}, note:'Se copian los valores: n recibe 1 y p recibe la referencia a #1.'},
          {line:2, vars:{n:'100', p:'→ #1 Punto{x=1}'}, note:'n es una copia local: cambiarla no afecta a num.'},
          {line:3, vars:{n:'100', p:'→ #1 Punto{x=100}'}, note:'p apunta al MISMO objeto que pt: el cambio se ve afuera.'},
          {line:9, vars:{num:'1', pt:'→ #1 Punto{x=100}'}, out:'1', note:'num no cambió.'},
          {line:10, vars:{}, out:'100', note:'El objeto sí cambió.'}
        ],
        explain:'Paso por valor: con primitivos se copia el dato; con objetos se copia la referencia, por eso el método puede modificar el objeto.'
      },
      { id:'p2t-3-07', type:'fill', lang:'java', q:'Completá el código autoincremental (como pide el enunciado: "el usuario no debe ingresarlo").',
        code:`public class Vehiculo {
    private [[0]] int ultimoCodigo = 0;
    private int codigo;

    public Vehiculo(String marca) {
        this.codigo = [[1]]ultimoCodigo;
        this.marca = marca;
    }
}`,
        blanks:[ {a:['static'], hint:'Compartido por todos'}, {a:['++'], hint:'Incremento ANTES de usar el valor, para empezar en 1'} ],
        hints:['Si usás ultimoCodigo++ el primero vale 0.'],
        explain:'<code>++x</code> incrementa y después devuelve (pre-incremento): el primer código es 1. <code>x++</code> devuelve y después incrementa: el primero sería 0.'
      },
      { id:'p2t-3-08', type:'mc', q:'Después de ejecutar <code>a = new Alumno(); b = a; a = null;</code> ¿el objeto Alumno puede ser recolectado?',
        hints:['¿Queda alguna flecha apuntándolo?'],
        options:[
          {t:'No, porque <code>b</code> todavía lo referencia.', ok:true, why:'Mientras exista al menos una referencia alcanzable, el objeto vive.'},
          {t:'Sí, porque <code>a</code> es null.', ok:false, why:'a dejó de apuntarlo, pero b sigue apuntándolo.'},
          {t:'Se borra inmediatamente al hacer <code>a = null</code>.', ok:false, why:'Java no borra en forma inmediata ni por asignar null; actúa el GC cuando no hay referencias.'},
          {t:'Da NullPointerException.', ok:false, why:'Asignar null no lanza excepción; usar un método sobre null sí.'}
        ],
        explain:'Elegible para el garbage collector = sin referencias. Acá b lo mantiene vivo.'
      },
      { id:'p2t-3-09', type:'classify', q:'¿Dónde vive cada cosa?',
        cats:['Stack','Heap','Zona de la clase (static)'],
        items:[
          {t:'La variable local <code>int i</code> de un for', c:0, why:'Local primitiva → stack.'},
          {t:'El objeto creado por <code>new Alumno()</code>', c:1, why:'Todo objeto vive en el heap.'},
          {t:'La variable <code>a</code> en <code>Alumno a = new Alumno()</code>', c:0, why:'La variable local (la referencia) está en el stack; el objeto en el heap.'},
          {t:'El atributo <code>static int ultimo</code>', c:2, why:'Hay una sola copia ligada a la clase, no a cada objeto.'},
          {t:'El atributo <code>nombre</code> de un objeto Alumno', c:1, why:'Los atributos de instancia forman parte del objeto en el heap.'},
          {t:'Un parámetro <code>double precio</code> de un método', c:0, why:'Los parámetros son locales del método.'}
        ],
        explain:'Variables locales y parámetros: stack. Objetos y sus atributos: heap. Miembros static: área de la clase (compartida).'
      }
    ]
  },

  /* ============================ ETAPA 4 ============================ */
  {
    id: 'p2t-4',
    title: 'ArrayList, genéricos y enumeraciones',
    level: 2,
    lesson: `
<p><code>ArrayList&lt;T&gt;</code> (paquete <code>java.util</code>) es un arreglo dinámico: crece y se achica solo. Con <b>genéricos</b> <code>&lt;Alumno&gt;</code> el compilador controla el tipo y no hace falta castear al hacer <code>get</code>.</p>
<pre class="code java">ArrayList&lt;Alumno&gt; lista = new ArrayList&lt;&gt;();
lista.add(a);            lista.add(0, a);     // al final / en posición
lista.get(i);            lista.size();
lista.remove(i);         lista.remove(a);     // por índice / por objeto
lista.set(i, a);         lista.isEmpty();     lista.clear();
lista.sort((x, y) -> Float.compare(y.promedio(), x.promedio()));</pre>
<p>Recorrer: <code>for (int i = 0; i &lt; lista.size(); i++)</code> o <code>for (Alumno a : lista)</code>. <b>No borres dentro de un for-each</b>: lanza <code>ConcurrentModificationException</code>. Usá for con índice + <code>break</code> o <code>removeIf</code>.</p>
<p>Un ArrayList solo guarda <b>objetos</b>: para números se usan las clases envoltorio: <code>ArrayList&lt;Integer&gt;</code>, no <code>ArrayList&lt;int&gt;</code>.</p>
<p><b>Enumeraciones</b>: un tipo con un conjunto fijo de constantes.</p>
<pre class="code java">public enum Turno { MANIANA, TARDE, NOCHE }
Turno t = Turno.TARDE;
if (t == Turno.TARDE) { ... }        // con enum SÍ se usa ==
Turno.values();  t.name();  t.ordinal();  Turno.valueOf("NOCHE");</pre>`,
    exercises: [
      { id:'p2t-4-01', type:'fill', lang:'java', q:'Completá la declaración y uso de la lista.',
        code:`import java.util.[[0]];

ArrayList<[[1]]> lista = new ArrayList<>();
lista.[[2]](new Alumno("Ana"));
for (int i = 0; i < lista.[[3]](); i++) {
    System.out.println(lista.[[4]](i));
}`,
        blanks:[ {a:['ArrayList'], hint:'La clase que importás'}, {a:['Alumno'], hint:'Tipo de los elementos'}, {a:['add'], hint:'Agregar'}, {a:['size'], hint:'Cantidad de elementos (no length)'}, {a:['get'], hint:'Obtener por índice'} ],
        hints:['En los arrays se usa .length; en ArrayList, un método.'],
        explain:'Array: <code>v.length</code> y <code>v[i]</code>. ArrayList: <code>lista.size()</code> y <code>lista.get(i)</code>.'
      },
      { id:'p2t-4-02', type:'bug', lang:'java', q:'Al ejecutar, el programa se corta con <code>ConcurrentModificationException</code>. ¿Qué línea la provoca?',
        code:`ArrayList<Alumno> lista = cargar();
int buscado = 3;
for (Alumno a : lista) {
    if (a.getLegajo() == buscado) {
        lista.remove(a);
    }
}`,
        bad:[5],
        hints:['El for-each usa un iterador por detrás.', '¿Qué operación modifica la lista mientras se la recorre?'],
        why:'Modificar la colección (remove) mientras un for-each la está recorriendo invalida el iterador.',
        fix:'lista.removeIf(a -> a.getLegajo() == buscado);',
        explain:'Opciones correctas: <code>for (int i...)</code> con <code>remove(i)</code> y <code>break</code>, o <code>removeIf</code>.'
      },
      { id:'p2t-4-03', type:'mc', q:'¿Cuál es la declaración <b>correcta</b> de una lista de enteros?',
        hints:['Los genéricos solo aceptan tipos referenciados.'],
        options:[
          {t:'<code>ArrayList&lt;Integer&gt; nums = new ArrayList&lt;&gt;();</code>', ok:true, why:'Integer es la clase envoltorio; el autoboxing convierte int ↔ Integer solo.'},
          {t:'<code>ArrayList&lt;int&gt; nums = new ArrayList&lt;&gt;();</code>', ok:false, why:'No compila: los genéricos no admiten primitivos.'},
          {t:'<code>ArrayList nums = new ArrayList&lt;int&gt;();</code>', ok:false, why:'Mismo problema con int, y además pierde el tipado.'},
          {t:'<code>int[] nums = new ArrayList&lt;&gt;();</code>', ok:false, why:'Un array no es un ArrayList: tipos incompatibles.'}
        ],
        explain:'Autoboxing: <code>nums.add(5)</code> convierte 5 a <code>Integer</code> automáticamente.'
      },
      { id:'p2t-4-04', type:'output', lang:'java', q:'¿Qué imprime?',
        code:`ArrayList<String> l = new ArrayList<>();
l.add("A");
l.add("B");
l.add("C");
l.add(1, "X");
l.remove(2);
System.out.println(l);
System.out.println(l.size());`,
        a:'[A, X, C]\n3',
        hints:['add(1, "X") inserta y corre los demás a la derecha.', 'remove(2) usa el índice DESPUÉS de insertar.'],
        trace:[
          {line:4, vars:{l:'[A, B, C]'}, note:'Tres add al final.'},
          {line:5, vars:{l:'[A, X, B, C]'}, note:'Inserta X en el índice 1: B y C se corren.'},
          {line:6, vars:{l:'[A, X, C]'}, note:'Borra el índice 2, que ahora es B.'},
          {line:7, vars:{l:'[A, X, C]'}, out:'[A, X, C]', note:'println de un ArrayList usa su toString: [a, b, c].'},
          {line:8, vars:{}, out:'3', note:'Quedan 3 elementos.'}
        ],
        explain:'Insertar/borrar en el medio desplaza los índices de los demás elementos.'
      },
      { id:'p2t-4-05', type:'match', q:'Uní cada necesidad con el método de ArrayList.',
        pairs:[
          {l:'Cantidad de elementos', r:'size()'},
          {l:'Reemplazar el elemento en la posición i', r:'set(i, obj)'},
          {l:'Saber si no tiene elementos', r:'isEmpty()'},
          {l:'Vaciar la lista', r:'clear()'},
          {l:'Borrar los que cumplen una condición', r:'removeIf(cond)'},
          {l:'Saber si un objeto está', r:'contains(obj)'}
        ],
        explain:'Todos están en <code>java.util.ArrayList</code>.'
      },
      { id:'p2t-4-06', type:'fill', lang:'java', q:'Completá el enum y su uso.',
        code:`public [[0]] Combustible { NAFTA, DIESEL, HIBRIDO, ELECTRICO }

Combustible c = Combustible.[[1]];
if (c [[2]] Combustible.HIBRIDO) {
    System.out.println("Incremento 12%");
}
for (Combustible x : Combustible.[[3]]()) {
    cmbCombustible.addItem(x.toString());
}`,
        blanks:[ {a:['enum'], hint:'Palabra clave'}, {a:['HIBRIDO'], hint:'Una de las constantes'}, {a:['=='], hint:'Comparación de constantes enum'}, {a:['values'], hint:'Devuelve un array con todas las constantes'} ],
        hints:['Cada constante de un enum existe una sola vez: compararla por referencia es seguro.'],
        explain:'Los enum son ideales para listas fijas del enunciado (turno, combustible, cabina, ciudad). <code>values()</code> sirve para cargar un JComboBox.'
      },
      { id:'p2t-4-07', type:'tf', q:'ArrayList vs arreglo.',
        statements:[
          {t:'Un array tiene tamaño fijo al crearse; un ArrayList crece solo.', ok:true, why:'<code>new int[10]</code> queda en 10 para siempre.'},
          {t:'Para saber el tamaño de un ArrayList se usa <code>.length</code>.', ok:false, why:'Es <code>.size()</code>. length es de los arrays (y length() de String).'},
          {t:'Los genéricos permiten detectar errores de tipo en tiempo de compilación.', ok:true, why:'Si la lista es &lt;Alumno&gt;, agregar un String no compila.'},
          {t:'<code>lista.get(i)</code> con i fuera de rango devuelve null.', ok:false, why:'Lanza <code>IndexOutOfBoundsException</code>.'}
        ],
        explain:'Beneficios de los genéricos: seguridad de tipos y no necesitar casteos.'
      },
      { id:'p2t-4-08', type:'order', lang:'java', q:'Ordená el código que busca un alumno por legajo y lo elimina (sin excepción).',
        lines:['for (int i = 0; i < lista.size(); i++) {','    if (lista.get(i).getLegajo() == legajo) {','        lista.remove(i);','        break;','    }','}'],
        distractors:['for (Alumno a : lista) {','    if (lista.get(i).getLegajo() = legajo) {'],
        hints:['Para borrar se usa el for con índice.', 'Comparación es ==, asignación es =.'],
        explain:'Con el <code>break</code> se corta apenas se borra: no se sigue recorriendo con índices corridos.'
      },
      { id:'p2t-4-09', type:'output', lang:'java', q:'¿Qué imprime? (enum)',
        code:`enum Turno { MANIANA, TARDE, NOCHE }
// main
Turno t = Turno.valueOf("NOCHE");
System.out.println(t.ordinal());
System.out.println(t.name());
System.out.println(Turno.values().length);`,
        a:'2\nNOCHE\n3',
        hints:['ordinal() empieza en 0.'],
        trace:[
          {line:3, vars:{t:'Turno.NOCHE'}, note:'valueOf convierte el String en la constante.'},
          {line:4, vars:{t:'NOCHE'}, out:'2', note:'MANIANA=0, TARDE=1, NOCHE=2.'},
          {line:5, vars:{}, out:'NOCHE', note:'name() devuelve el nombre de la constante.'},
          {line:6, vars:{}, out:'3', note:'values() devuelve un array con las 3 constantes.'}
        ],
        explain:'<code>ordinal()</code> = posición (desde 0). <code>name()</code> = nombre. <code>values()</code> = todas.'
      },
      { id:'p2t-4-10', type:'mc', q:'Para listar alumnos ordenados por promedio <b>sin modificar</b> la lista original, lo correcto es:',
        hints:['Si ordenás la lista original, cambia el orden de carga.'],
        options:[
          {t:'Crear una copia <code>new ArrayList&lt;&gt;(lista)</code> y ordenar la copia.', ok:true, why:'La copia tiene las mismas referencias en otro orden; la original no cambia.'},
          {t:'Hacer <code>ArrayList&lt;Alumno&gt; copia = lista;</code> y ordenar copia.', ok:false, why:'Eso es un alias: copia y lista son la misma lista; se ordena la original.'},
          {t:'Ordenar la lista y después desordenarla.', ok:false, why:'No hay forma de "desordenar" al orden original.'},
          {t:'No se puede ordenar un ArrayList.', ok:false, why:'Sí: <code>lista.sort(...)</code> o <code>Collections.sort</code>.'}
        ],
        explain:'Mismo concepto que referencias: asignar no copia, <code>new</code> sí.'
      }
    ]
  },

  /* ============================ ETAPA 5 ============================ */
  {
    id: 'p2t-5',
    title: 'Relaciones entre clases y UML',
    level: 2,
    lesson: `
<p>Preguntá: <b>¿qué pasa con la parte si se destruye el todo?</b></p>
<table>
<tr><th>Relación</th><th>Idea</th><th>Ciclo de vida</th><th>UML</th></tr>
<tr><td>Asociación (uso)</td><td>Una clase usa a otra</td><td>Independientes</td><td>línea / flecha</td></tr>
<tr><td>Agregación</td><td>"tiene" débil</td><td>La parte existe sin el todo</td><td>rombo <b>vacío</b> ◇ del lado del todo</td></tr>
<tr><td>Composición</td><td>"tiene" fuerte</td><td>La parte muere con el todo</td><td>rombo <b>lleno</b> ◆ del lado del todo</td></tr>
<tr><td>Herencia</td><td>"es un"</td><td>—</td><td>flecha con triángulo vacío hacia el padre</td></tr>
</table>
<p><b>En código</b>: si la parte llega <b>por parámetro</b> (se creó afuera) → agregación. Si el <code>new</code> de la parte está <b>dentro del todo</b> → composición.</p>
<pre class="code java">// Agregación: la Institución recibe Personas que ya existen
public void agregar(Persona p) { personas.add(p); }
// Composición: el Auto crea su propio Motor
public Auto() { this.motor = new Motor(); }</pre>
<p>En UML: <code>-</code> private, <code>+</code> public, <code>#</code> protected; las clases abstractas en <i>cursiva</i>; multiplicidad <code>1</code>, <code>0..*</code>, <code>1..*</code>.</p>`,
    exercises: [
      { id:'p2t-5-01', type:'classify', q:'Clasificá cada par según la relación.',
        cats:['Agregación','Composición','Herencia','Asociación'],
        items:[
          {t:'Zoológico — Animal', c:0, why:'Los animales existen aunque cierre el zoológico.'},
          {t:'Panal — Abeja (las crea el panal)', c:1, why:'En el ejemplo de la cátedra el panal crea las abejas: mueren con él.'},
          {t:'Alumno — Persona', c:2, why:'Un alumno ES una persona.'},
          {t:'Estudiante recarga Portaminas', c:3, why:'Solo lo usa; ninguno contiene al otro.'},
          {t:'Institución — Persona (personas independientes)', c:0, why:'El enunciado lo dice: "pueden existir independientemente".'},
          {t:'Casa — Habitación', c:1, why:'Una habitación no existe sin la casa.'},
          {t:'Camioneta — Vehículo', c:2, why:'Una camioneta es un vehículo.'},
          {t:'Concesionaria — Vehículo', c:0, why:'Los vehículos pueden existir independientemente de la concesionaria.'}
        ],
        hints:['"es un" → herencia.', 'Para agregación vs composición, preguntá si la parte sobrevive al todo.'],
        explain:'La regla del ciclo de vida decide entre agregación y composición; "es un" decide herencia.'
      },
      { id:'p2t-5-02', type:'mc', q:'Mirá el diagrama. ¿Qué relación hay entre <b>Institucion</b> y <b>Persona</b>?',
        viz:{ kind:'uml', classes:[
          {name:'Institucion', attrs:['-personas: ArrayList<Persona>'], methods:['+agregar(p: Persona): void','+listar(): String']},
          {name:'Persona', abstract:true, attrs:['-legajo: int','-nombre: String','-dni: String'], methods:['+mostrarDatos(): String']},
          {name:'Alumno', attrs:['-carrera: String','-anioIngreso: int'], methods:['+mostrarDatos(): String']},
          {name:'Docente', attrs:['-titulo: String','-especialidad: String'], methods:['+mostrarDatos(): String']}
        ], links:[
          {from:'Institucion', to:'Persona', type:'agregacion', m:'0..*'},
          {from:'Alumno', to:'Persona', type:'herencia'},
          {from:'Docente', to:'Persona', type:'herencia'}
        ]},
        hints:['Fijate el rombo: ¿lleno o vacío?'],
        options:[
          {t:'Agregación: una institución tiene muchas personas que pueden existir sin ella.', ok:true, why:'Rombo vacío del lado de Institucion, multiplicidad 0..*.'},
          {t:'Composición: las personas mueren con la institución.', ok:false, why:'Composición se dibuja con rombo lleno.'},
          {t:'Herencia: Institucion es una Persona.', ok:false, why:'La herencia es Alumno/Docente → Persona (triángulo).'},
          {t:'No hay relación.', ok:false, why:'Institucion guarda un ArrayList&lt;Persona&gt;: hay una relación "tiene".'}
        ],
        explain:'Es exactamente el Ejercicio 1 de la guía de Herencia y Agregación.'
      },
      { id:'p2t-5-03', type:'mc', q:'¿Qué relación implementa este código?<pre class="code java">public class Auto {\n    private Motor motor;\n    public Auto() {\n        motor = new Motor(1600);\n    }\n}</pre>',
        hints:['¿Dónde se hace el new de la parte?'],
        options:[
          {t:'Composición', ok:true, why:'El Auto crea su Motor adentro: nadie más tiene referencia a ese motor y vive tanto como el auto.'},
          {t:'Agregación', ok:false, why:'En agregación la parte llegaría por parámetro ya creada.'},
          {t:'Herencia', ok:false, why:'No hay extends.'},
          {t:'Asociación de uso', ok:false, why:'No es solo uso puntual: el Motor es un atributo creado por el Auto.'}
        ],
        explain:'Truco: <code>new</code> de la parte dentro del constructor del todo → composición.'
      },
      { id:'p2t-5-04', type:'fill', lang:'java', q:'Completá la clase <b>Concesionaria</b> (agregación con Vehículo).',
        code:`import java.util.ArrayList;

public class Concesionaria {
    private ArrayList<[[0]]> vehiculos;

    public Concesionaria() {
        vehiculos = [[1]] ArrayList<>();
    }

    public void agregar([[2]] v) {
        vehiculos.[[3]](v);
    }
}`,
        blanks:[ {a:['Vehiculo'], hint:'Tipo del padre (polimorfismo)'}, {a:['new'], hint:'Crear la lista'}, {a:['Vehiculo'], hint:'El vehículo llega de afuera'}, {a:['add'], hint:'Agregar a la lista'} ],
        hints:['La lista se declara del tipo padre para guardar Autos y Camionetas.'],
        explain:'La lista se crea adentro (es de la concesionaria), pero los vehículos llegan por parámetro: agregación.'
      },
      { id:'p2t-5-05', type:'match', q:'Uní cada símbolo UML con su significado.',
        pairs:[
          {l:'-', r:'private'},
          {l:'+', r:'public'},
          {l:'#', r:'protected'},
          {l:'Rombo vacío ◇', r:'Agregación'},
          {l:'Rombo lleno ◆', r:'Composición'},
          {l:'Triángulo vacío △', r:'Herencia (generalización)'}
        ],
        explain:'El rombo va del lado del "todo"; el triángulo apunta a la superclase.'
      },
      { id:'p2t-5-06', type:'tf', q:'Agregación y composición.',
        statements:[
          {t:'En la composición, si se destruye el todo se destruyen las partes.', ok:true, why:'Relación fuerte de pertenencia.'},
          {t:'En la agregación, una parte puede pertenecer a varios todos a la vez.', ok:true, why:'Ej.: un docente puede estar en dos instituciones.'},
          {t:'Agregación y composición son tipos de herencia.', ok:false, why:'Son tipos de asociación "todo-parte". La herencia es "es un".'},
          {t:'En UML el rombo se dibuja del lado de la parte.', ok:false, why:'Del lado del todo (contenedor).'}
        ],
        explain:'Ambas son relaciones "tiene un" (todo-parte); difieren en el ciclo de vida.'
      },
      { id:'p2t-5-07', type:'mc', q:'Leé el enunciado: <i>"Un panal tiene abejas. Cuando el panal se destruye, sus abejas también."</i> ¿Cómo lo modelás?',
        hints:['La palabra clave es "también".'],
        options:[
          {t:'Composición: el Panal crea sus Abejas en su constructor.', ok:true, why:'Las partes dependen del ciclo de vida del todo.'},
          {t:'Agregación: el Panal recibe un array de Abejas por parámetro.', ok:false, why:'Así las abejas existirían afuera y sobrevivirían al panal.'},
          {t:'Herencia: Abeja extends Panal.', ok:false, why:'Una abeja no "es un" panal.'},
          {t:'Asociación simple.', ok:false, why:'Hay pertenencia fuerte, no solo uso.'}
        ],
        explain:'Ejemplo clásico del PDF de Relación Agregación/Composición.'
      },
      { id:'p2t-5-08', type:'mc', q:'En el diagrama, ¿qué indica la cursiva en <b>Vehiculo</b> y el <code>{abstract}</code>?',
        viz:{ kind:'uml', classes:[
          {name:'Vehiculo', abstract:true, attrs:['-codigo: int','-marca: String','-precioBase: double'], methods:['+precioFinal(): double {abstract}','+mostrarDatos(): String']},
          {name:'Auto', attrs:['-puertas: int','-combustible: String'], methods:['+precioFinal(): double']},
          {name:'Camioneta', attrs:['-cabina: String','-cargaKg: double'], methods:['+precioFinal(): double']}
        ], links:[ {from:'Auto', to:'Vehiculo', type:'herencia'}, {from:'Camioneta', to:'Vehiculo', type:'herencia'} ]},
        hints:['"Todos los vehículos deben poder obtener su precio final... dependerá de cada tipo".'],
        options:[
          {t:'Vehiculo es abstracta (no se instancia) y precioFinal() es abstracto: cada subclase lo implementa.', ok:true, why:'Así lo pide el enunciado de la concesionaria.'},
          {t:'Que Vehiculo es una interfaz gráfica.', ok:false, why:'No tiene que ver con Swing.'},
          {t:'Que esos métodos son private.', ok:false, why:'La visibilidad la indica el + o -.'},
          {t:'Que los métodos son static.', ok:false, why:'static se marca subrayado en UML.'}
        ],
        explain:'En UML las clases y métodos abstractos van en cursiva o con <code>{abstract}</code>.'
      },
      { id:'p2t-5-09', type:'mc', q:'¿Cuál de estos métodos de <code>Institucion</code> respeta la <b>agregación</b>?',
        hints:['¿Quién crea a la persona?'],
        options:[
          {t:'<code>public void agregar(Persona p) { personas.add(p); }</code>', ok:true, why:'La persona se crea afuera (en el formulario) y se pasa: existe independientemente.'},
          {t:'<code>public void agregar() { personas.add(new Persona()); }</code>', ok:false, why:'Crear la parte adentro es más propio de composición (y además Persona sería abstracta).'},
          {t:'<code>public Persona agregar() { return null; }</code>', ok:false, why:'No agrega nada.'},
          {t:'<code>public class Institucion extends Persona</code>', ok:false, why:'Eso sería herencia.'}
        ],
        explain:'Agregación: el todo recibe referencias a partes que ya existen.'
      }
    ]
  },

  /* ============================ ETAPA 6 ============================ */
  {
    id: 'p2t-6',
    title: 'Herencia, polimorfismo y clases abstractas',
    level: 3,
    lesson: `
<pre class="code java">public abstract class Persona {
    private static int ultimo = 0;
    protected String nombre;               // las hijas lo ven
    private int legajo;
    public Persona(String nombre) { this.legajo = ++ultimo; this.nombre = nombre; }
    public abstract String mostrarDatos(); // sin cuerpo
}
public class Alumno extends Persona {
    private String carrera;
    public Alumno(String nombre, String carrera) {
        super(nombre);                     // 1ª línea SIEMPRE
        this.carrera = carrera;
    }
    @Override
    public String mostrarDatos() { return nombre + " - " + carrera; }
}</pre>
<ul>
<li>Se heredan los miembros <code>public</code> y <code>protected</code>. Los <code>private</code> existen en el objeto pero la hija no los ve (usa get). <b>Los constructores no se heredan</b>: se llaman con <code>super(...)</code>.</li>
<li><b>Redefinición (override)</b>: misma firma en la hija. <b>Sobrecarga (overload)</b>: mismo nombre, distintos parámetros.</li>
<li><code>final</code> en clase → no se puede heredar; en método → no se puede redefinir.</li>
<li><b>Clase abstracta</b>: no se puede hacer <code>new</code>. Puede tener métodos con cuerpo y abstractos. Si una hija no implementa todos los abstractos, también debe ser abstracta.</li>
<li><b>Polimorfismo</b>: una variable del tipo padre puede referenciar objetos de cualquier hija, y al llamar un método redefinido se ejecuta <b>la versión del objeto real</b> (enlace dinámico).</li>
<li><b>Upcasting</b> (hija→padre) automático: <code>Persona p = new Alumno(...)</code>. <b>Downcasting</b> (padre→hija) explícito: <code>Alumno a = (Alumno) p;</code> — conviene preguntar antes con <code>p instanceof Alumno</code>.</li>
</ul>`,
    exercises: [
      { id:'p2t-6-01', type:'output', lang:'java', q:'¿Qué imprime? (polimorfismo)',
        code:`abstract class Figura {
    public abstract double area();
    public String tipo() { return "Figura"; }
}
class Cuadrado extends Figura {
    private int lado;
    public Cuadrado(int l) { lado = l; }
    public double area() { return lado * lado; }
    public String tipo() { return "Cuadrado"; }
}
class Triangulo extends Figura {
    private int b, h;
    public Triangulo(int b, int h) { this.b = b; this.h = h; }
    public double area() { return b * h / 2.0; }
}
// main
Figura[] v = { new Cuadrado(3), new Triangulo(4, 5) };
for (Figura f : v) {
    System.out.println(f.tipo() + " " + f.area());
}`,
        a:'Cuadrado 9.0\nFigura 10.0',
        hints:['Se ejecuta la versión del objeto REAL, no la del tipo de la variable.', 'Triangulo no redefine tipo(): usa la heredada.', 'area() devuelve double: se imprime con .0'],
        trace:[
          {line:17, vars:{'v[0]':'→ #1 Cuadrado{lado=3}', 'v[1]':'→ #2 Triangulo{b=4,h=5}'}, note:'Array de Figura con objetos de distintas subclases (upcasting automático).'},
          {line:18, vars:{f:'→ #1 Cuadrado'}, note:'Primera vuelta: f es de tipo Figura pero apunta a un Cuadrado.'},
          {line:19, vars:{f:'→ #1 Cuadrado'}, out:'Cuadrado 9.0', note:'tipo() redefinido en Cuadrado → "Cuadrado". area() = 3*3 = 9 → 9.0 (double).'},
          {line:18, vars:{f:'→ #2 Triangulo'}, note:'Segunda vuelta.'},
          {line:19, vars:{f:'→ #2 Triangulo'}, out:'Figura 10.0', note:'Triangulo NO redefine tipo(): se usa la de Figura. area() = 4*5/2.0 = 10.0.'}
        ],
        explain:'Enlace dinámico: el método que se ejecuta depende del objeto real. Si la hija no lo redefine, corre el heredado.'
      },
      { id:'p2t-6-02', type:'bug', lang:'java', q:'¿Qué línea <b>no compila</b>?',
        code:`public class Docente extends Persona {
    private String titulo;

    public Docente(String nombre, String titulo) {
        this.titulo = titulo;
        super(nombre);
    }
}`,
        bad:[6],
        hints:['Hay una regla sobre el ORDEN dentro del constructor de la hija.'],
        why:'<code>super(...)</code> debe ser la <b>primera</b> sentencia del constructor: primero se construye la parte del padre.',
        fix:'super(nombre);  // y después this.titulo = titulo;',
        explain:'Si no escribís super(...), Java inserta <code>super()</code> sin parámetros; si el padre no tiene constructor vacío, no compila.'
      },
      { id:'p2t-6-03', type:'bug', lang:'java', q:'¿Qué línea <b>no compila</b>?',
        code:`public abstract class Vehiculo {
    public abstract double precioFinal();
}
// en el formulario:
Vehiculo v1 = new Auto("Ford", 2020);
Vehiculo v2 = new Vehiculo();
double p = v1.precioFinal();`,
        bad:[6],
        hints:['¿Qué no se puede hacer con una clase abstracta?'],
        why:'Una clase abstracta no se puede instanciar con <code>new</code>. Sí se puede usar como tipo de variable (línea 5).',
        fix:'Vehiculo v2 = new Camioneta(...);',
        explain:'Abstracta = molde incompleto: solo sirve para heredar y como tipo polimórfico.'
      },
      { id:'p2t-6-04', type:'mc', q:'Diferencia entre <b>sobrecarga</b> y <b>redefinición</b>:',
        hints:['Una pasa en la MISMA clase (o jerarquía) con distintos parámetros; la otra reemplaza el comportamiento del padre.'],
        options:[
          {t:'Sobrecarga: mismo nombre con distintos parámetros. Redefinición: la hija vuelve a escribir un método heredado con la misma firma.', ok:true, why:'Correcto. La redefinición se marca con <code>@Override</code>.'},
          {t:'Son lo mismo con distinto nombre.', ok:false, why:'Son mecanismos distintos: uno se resuelve al compilar (sobrecarga), el otro al ejecutar (redefinición).'},
          {t:'Sobrecarga: la hija reemplaza el método del padre. Redefinición: mismo nombre distintos parámetros.', ok:false, why:'Están invertidas.'},
          {t:'La redefinición cambia solo el tipo de retorno.', ok:false, why:'Cambiar solo el retorno no es redefinir ni sobrecargar; no compila.'}
        ],
        explain:'Overload = misma clase, otra firma. Override = subclase, misma firma, otro comportamiento (polimorfismo).'
      },
      { id:'p2t-6-05', type:'fill', lang:'java', q:'Completá la clase <b>Auto</b> de la concesionaria (combustible Híbrido: +12%).',
        code:`public class Auto [[0]] Vehiculo {
    private int puertas;
    private String combustible;

    public Auto(String marca, double precioBase, int puertas, String combustible) {
        [[1]](marca, precioBase);
        this.puertas = puertas;
        this.combustible = combustible;
    }

    [[2]]
    public double precioFinal() {
        double inc = 0;
        if (combustible.[[3]]("Hibrido")) inc = 0.12;
        return getPrecioBase() * (1 + inc);
    }
}`,
        blanks:[ {a:['extends'], hint:'Herencia'}, {a:['super'], hint:'Constructor del padre'}, {a:['@Override'], hint:'Anotación de redefinición'}, {a:['equals','equalsIgnoreCase'], hint:'Comparar Strings'} ],
        hints:['precioBase es private en Vehiculo: por eso se usa getPrecioBase().'],
        explain:'Ej: base $10.000.000 híbrido → 10.000.000 × 1,12 = $11.200.000.'
      },
      { id:'p2t-6-06', type:'output', lang:'java', q:'¿Qué imprime? (constructores en cadena)',
        code:`class A {
    A() { System.out.println("A"); }
}
class B extends A {
    B() { System.out.println("B"); }
}
class C extends B {
    C() {
        super();
        System.out.println("C");
    }
}
// main
new C();`,
        a:'A\nB\nC',
        hints:['Todo constructor llama primero al del padre, aunque no lo escribas.'],
        trace:[
          {line:14, vars:{}, note:'new C() → entra al constructor de C.'},
          {line:9, vars:{}, note:'super() → constructor de B.'},
          {line:5, vars:{}, note:'B() tiene un super() implícito → constructor de A.'},
          {line:2, vars:{}, out:'A', note:'Se imprime A primero.'},
          {line:5, vars:{}, out:'B', note:'Vuelve a B: imprime B.'},
          {line:10, vars:{}, out:'C', note:'Vuelve a C: imprime C.'}
        ],
        explain:'La construcción va de arriba hacia abajo en la jerarquía: primero el padre, después la hija.'
      },
      { id:'p2t-6-07', type:'tf', q:'Herencia: qué se hereda y qué no.',
        statements:[
          {t:'Los constructores se heredan.', ok:false, why:'No se heredan; se invocan con super(...).'},
          {t:'Una hija puede acceder directamente a un atributo <code>protected</code> del padre.', ok:true, why:'protected es visible para subclases.'},
          {t:'Una clase <code>final</code> no puede tener subclases.', ok:true, why:'final en clase impide extenderla (ej. String).'},
          {t:'En Java una clase puede heredar de dos clases a la vez.', ok:false, why:'Java tiene herencia simple: un solo extends.'},
          {t:'Toda clase hereda, directa o indirectamente, de <code>Object</code>.', ok:true, why:'Por eso todas tienen toString(), equals()...'}
        ],
        explain:'Herencia simple, constructores no heredados, private no visible, Object como raíz.'
      },
      { id:'p2t-6-08', type:'fill', lang:'java', q:'Completá el listado de "solo los alumnos" desde una lista de Persona.',
        code:`for (Persona p : institucion.getPersonas()) {
    if (p [[0]] Alumno) {
        Alumno a = [[1]] p;
        if (a.getCarrera().equals(carreraElegida)) {
            modelo.addRow(new Object[]{a.getLegajo(), a.getNombre()});
        }
    }
}`,
        blanks:[ {a:['instanceof'], hint:'Pregunta por el tipo real'}, {a:['(Alumno)'], hint:'Downcasting explícito'} ],
        hints:['getCarrera() solo existe en Alumno: para llamarlo hay que castear.'],
        explain:'Patrón de los listados "Listar todos los alumnos / de una carrera" del práctico: <code>instanceof</code> + downcasting.'
      },
      { id:'p2t-6-09', type:'classify', q:'Upcasting y downcasting. ¿Compila? (Alumno y Docente extienden Persona)',
        cats:['Compila y funciona','Compila pero falla al ejecutar (ClassCastException)','No compila'],
        items:[
          {t:'<code>Persona p = new Alumno();</code>', c:0, why:'Upcasting automático.'},
          {t:'<code>Alumno a = new Persona();</code> (Persona no abstracta)', c:2, why:'Una Persona no necesariamente es Alumno: sin cast no compila.'},
          {t:'<code>Persona p = new Docente(); Alumno a = (Alumno) p;</code>', c:1, why:'El compilador acepta el cast, pero el objeto real es Docente.'},
          {t:'<code>Persona p = new Alumno(); Alumno a = (Alumno) p;</code>', c:0, why:'Downcasting correcto: el objeto real es Alumno.'},
          {t:'<code>Alumno a = new Alumno(); Docente d = (Docente) a;</code>', c:2, why:'Alumno y Docente son hermanos: el compilador sabe que nunca puede funcionar.'}
        ],
        hints:['El compilador mira el tipo de la variable; la ejecución mira el objeto real.'],
        explain:'Por eso se pregunta con <code>instanceof</code> antes de castear.'
      },
      { id:'p2t-6-10', type:'order', lang:'java', q:'Ordená la clase abstracta <b>Material</b> (biblioteca).',
        lines:['public abstract class Material {','    private static int ultimo = 0;','    protected int codigo;','    protected String titulo;','    public Material(String titulo) {','        this.codigo = ++ultimo;','        this.titulo = titulo;','    }','    public abstract String mostrarDatos();','}'],
        distractors:['    public abstract String mostrarDatos() { }','public class Material abstract {'],
        hints:['Un método abstracto termina en ; sin llaves.', 'abstract va antes de class.'],
        explain:'Método abstracto: solo la firma con <code>;</code>. Las hijas Libro y Revista lo redefinen.'
      },
      { id:'p2t-6-11', type:'mc', q:'¿Qué ocurre si <code>Camioneta extends Vehiculo</code> pero <b>no implementa</b> el método abstracto <code>precioFinal()</code>?',
        hints:['Un objeto concreto tiene que saber responder todos sus mensajes.'],
        options:[
          {t:'No compila, salvo que Camioneta también se declare abstract.', ok:true, why:'Una clase concreta debe implementar todos los métodos abstractos heredados.'},
          {t:'Compila y precioFinal() devuelve 0.', ok:false, why:'No hay implementación por defecto de un abstracto.'},
          {t:'Compila, pero da error al ejecutar.', ok:false, why:'Lo detecta el compilador.'},
          {t:'Usa automáticamente la versión de Auto.', ok:false, why:'Auto es hermana, no padre.'}
        ],
        explain:'Los métodos abstractos son un "contrato": obligan a las subclases concretas.'
      }
    ]
  },

  /* ============================ ETAPA 7 ============================ */
  {
    id: 'p2t-7',
    title: 'Excepciones',
    level: 2,
    lesson: `
<p>Una <b>excepción</b> es un error en tiempo de ejecución que corta el flujo normal. Si nadie la atrapa, el programa termina.</p>
<pre class="code java">try {
    int n = Integer.parseInt(txtN.getText());   // puede fallar
    lblR.setText("" + (100 / n));
} catch (NumberFormatException e) {             // más específica primero
    JOptionPane.showMessageDialog(this, "Ingresá un número");
} catch (ArithmeticException e) {
    JOptionPane.showMessageDialog(this, "No se divide por cero");
} catch (Exception e) {                         // la más general al final
    JOptionPane.showMessageDialog(this, e.getMessage());
} finally {
    // SIEMPRE se ejecuta (haya error o no)
}</pre>
<p><b>Jerarquía</b>: <code>Throwable</code> → <code>Error</code> (de la JVM, no se atrapan) y <code>Exception</code> → <code>RuntimeException</code> (no verificadas: ArithmeticException, NumberFormatException, NullPointerException, IndexOutOfBounds...) y las <b>verificadas</b> (IOException, ParseException...) que el compilador obliga a atrapar o declarar con <code>throws</code>.</p>
<p><code>throw new Exception("msg")</code> lanza una excepción; <code>throws</code> en la firma la declara.</p>`,
    exercises: [
      { id:'p2t-7-01', type:'output', lang:'java', q:'¿Qué imprime?',
        code:`try {
    System.out.println("1");
    int x = 10 / 0;
    System.out.println("2");
} catch (ArithmeticException e) {
    System.out.println("3");
} finally {
    System.out.println("4");
}
System.out.println("5");`,
        a:'1\n3\n4\n5',
        hints:['Cuando salta la excepción, el resto del try NO se ejecuta.', 'finally corre siempre.'],
        trace:[
          {line:2, vars:{}, out:'1', note:'Imprime 1.'},
          {line:3, vars:{}, note:'10/0 con enteros lanza ArithmeticException. Se abandona el try.'},
          {line:5, vars:{e:'ArithmeticException: / by zero'}, note:'El catch coincide con el tipo.'},
          {line:6, vars:{}, out:'3', note:'Imprime 3. El "2" nunca se imprime.'},
          {line:8, vars:{}, out:'4', note:'finally siempre.'},
          {line:10, vars:{}, out:'5', note:'Como la excepción fue atrapada, el programa sigue.'}
        ],
        explain:'Orden: try hasta el error → catch que coincide → finally → sigue el programa.'
      },
      { id:'p2t-7-02', type:'output', lang:'java', q:'¿Qué imprime? (sin error)',
        code:`try {
    int n = Integer.parseInt("8");
    System.out.println(n * 2);
} catch (NumberFormatException e) {
    System.out.println("error");
} finally {
    System.out.println("fin");
}`,
        a:'16\nfin',
        hints:['Si no hay excepción, ningún catch se ejecuta.'],
        trace:[
          {line:2, vars:{n:'8'}, note:'"8" se convierte sin problemas.'},
          {line:3, vars:{n:'8'}, out:'16', note:'Imprime 16.'},
          {line:7, vars:{}, out:'fin', note:'Se salta el catch; finally se ejecuta igual.'}
        ],
        explain:'finally se ejecuta haya o no excepción (ideal para cerrar archivos/conexiones).'
      },
      { id:'p2t-7-03', type:'bug', lang:'java', q:'¿Qué línea hace que <b>no compile</b>?',
        code:`try {
    int n = Integer.parseInt(txt.getText());
} catch (Exception e) {
    System.out.println("Error general");
} catch (NumberFormatException e) {
    System.out.println("No es número");
}`,
        bad:[5],
        hints:['NumberFormatException es hija (nieta) de Exception.', 'Si el primer catch atrapa todo, ¿cuándo llegaría al segundo?'],
        why:'El catch de NumberFormatException es inalcanzable: Exception (más general) ya la atrapa antes. El compilador lo marca como error.',
        fix:'Poner primero catch (NumberFormatException e) y al final catch (Exception e)',
        explain:'Los catch van de <b>más específico a más general</b>.'
      },
      { id:'p2t-7-04', type:'classify', q:'¿Verificada o no verificada?',
        cats:['No verificada (RuntimeException)','Verificada (obliga try/catch o throws)','Error (no se atrapa)'],
        items:[
          {t:'ArithmeticException', c:0, why:'Hija de RuntimeException.'},
          {t:'NumberFormatException', c:0, why:'Hija de IllegalArgumentException → RuntimeException.'},
          {t:'IOException', c:1, why:'Entrada/salida: el compilador obliga a manejarla.'},
          {t:'NullPointerException', c:0, why:'RuntimeException.'},
          {t:'ParseException (SimpleDateFormat.parse)', c:1, why:'Verificada.'},
          {t:'OutOfMemoryError', c:2, why:'Error de la JVM.'},
          {t:'ArrayIndexOutOfBoundsException', c:0, why:'RuntimeException.'}
        ],
        hints:['Las que se pueden evitar validando suelen ser RuntimeException.'],
        explain:'Verificadas (checked): fuera de RuntimeException, el compilador exige manejarlas.'
      },
      { id:'p2t-7-05', type:'match', q:'¿Qué excepción salta?',
        pairs:[
          {l:'Integer.parseInt("abc")', r:'NumberFormatException'},
          {l:'int x = 5 / 0;', r:'ArithmeticException'},
          {l:'String s = null; s.length();', r:'NullPointerException'},
          {l:'int[] v = new int[3]; v[3] = 1;', r:'ArrayIndexOutOfBoundsException'},
          {l:'lista vacía: lista.get(0)', r:'IndexOutOfBoundsException'},
          {l:'Scanner.nextInt() y escriben "hola"', r:'InputMismatchException'}
        ],
        explain:'En formularios la más común es NumberFormatException (campo vacío o con letras).'
      },
      { id:'p2t-7-06', type:'fill', lang:'java', q:'Completá el manejo de excepciones del botón Calcular.',
        code:`[[0]] {
    double a = Double.parseDouble(txtA.getText());
    double b = Double.parseDouble(txtB.getText());
    lblRes.setText("Promedio: " + (a + b) / 2);
} [[1]] (NumberFormatException e) {
    JOptionPane.showMessageDialog(this, "Ingresá números válidos");
} [[2]] {
    txtA.requestFocus();
}`,
        blanks:[ {a:['try'], hint:'Bloque protegido'}, {a:['catch'], hint:'Atrapar'}, {a:['finally'], hint:'Siempre'} ],
        explain:'try / catch / finally.'
      },
      { id:'p2t-7-07', type:'tf', q:'throw y throws.',
        statements:[
          {t:'<code>throw</code> lanza una excepción; <code>throws</code> declara en la firma que el método puede lanzarla.', ok:true, why:'Ej.: <code>void leer() throws IOException</code>.'},
          {t:'Si un método declara <code>throws IOException</code>, quien lo llama debe atraparla o declararla también.', ok:true, why:'Así funcionan las verificadas.'},
          {t:'El bloque finally solo se ejecuta si hubo excepción.', ok:false, why:'Se ejecuta siempre.'},
          {t:'Un try puede tener varios catch.', ok:true, why:'Uno por tipo, de específico a general.'},
          {t:'Error y Exception heredan de Throwable.', ok:true, why:'Throwable es la raíz de la jerarquía.'}
        ],
        explain:'throw = acción. throws = declaración.'
      },
      { id:'p2t-7-08', type:'output', lang:'java', q:'¿Qué imprime? (excepción que se propaga)',
        code:`static int dividir(int a, int b) {
    System.out.println("dividiendo");
    return a / b;
}
// main
try {
    System.out.println(dividir(10, 0));
    System.out.println("ok");
} catch (ArithmeticException e) {
    System.out.println("capturada");
}`,
        a:'dividiendo\ncapturada',
        hints:['El método no la atrapa: sube al que lo llamó.'],
        trace:[
          {line:7, vars:{}, note:'Se llama a dividir(10, 0).'},
          {line:2, vars:{a:'10', b:'0'}, out:'dividiendo', note:'Imprime antes de dividir.'},
          {line:3, vars:{a:'10', b:'0'}, note:'10/0 lanza ArithmeticException; dividir no tiene try, la excepción se propaga al main.'},
          {line:9, vars:{e:'ArithmeticException'}, note:'El println de la línea 7 nunca se completa y "ok" no se imprime.'},
          {line:10, vars:{}, out:'capturada', note:'La atrapa el catch del main.'}
        ],
        explain:'Las excepciones se propagan por la pila de llamadas hasta encontrar un catch compatible.'
      },
      { id:'p2t-7-09', type:'mc', q:'Un usuario deja vacío el campo DNI y aprieta Agregar. El código hace <code>Integer.parseInt(txtDni.getText())</code>. ¿Qué es lo más correcto?',
        hints:['Validar antes es mejor que dejar que explote.'],
        options:[
          {t:'Validar con <code>isEmpty()</code> y, además, envolver el parseInt en try/catch de NumberFormatException.', ok:true, why:'Mensaje claro al usuario y el programa no se corta.'},
          {t:'No hacer nada: Java convierte "" a 0.', ok:false, why:'parseInt("") lanza NumberFormatException.'},
          {t:'Atrapar ArithmeticException.', ok:false, why:'Esa es de división por cero; no atraparía este error.'},
          {t:'Declarar <code>throws</code> en el evento del botón.', ok:false, why:'No resuelve nada para el usuario; además NumberFormatException no es verificada.'}
        ],
        explain:'Plantilla de validación de la guía: vacío → mensaje y <code>return</code>; parseo dentro de try/catch.'
      }
    ]
  },

  /* ============================ ETAPA 8 ============================ */
  {
    id: 'p2t-8',
    title: 'Interfaces gráficas con Swing (teoría)',
    level: 2,
    lesson: `
<p><b>AWT</b> (<code>java.awt</code>): biblioteca original, componentes "pesados" que dependen del sistema operativo. <b>Swing</b> (<code>javax.swing</code>): construida sobre AWT, componentes "livianos" dibujados por Java, con prefijo <b>J</b> (<code>JButton</code>, <code>JFrame</code>...).</p>
<p><b>Contenedores</b>: <code>JFrame</code> (ventana), <code>JPanel</code>, <code>JScrollPane</code>. <b>Componentes</b>: JLabel, JTextField, JButton, JTextArea, JCheckBox, JRadioButton (+ ButtonGroup), JComboBox, JSpinner, JList, JTable.</p>
<p><b>Programación guiada por eventos</b>: el programa espera que pase algo (clic, tecla, cambio) y reacciona. Modelo de delegación:</p>
<ul>
<li><b>Fuente</b>: el componente que genera el evento (el botón).</li>
<li><b>Evento</b>: objeto con la información (<code>ActionEvent</code>, <code>MouseEvent</code>, <code>ChangeEvent</code>).</li>
<li><b>Oyente (listener)</b>: interfaz que escucha (<code>ActionListener</code>, <code>MouseListener</code>, <code>ChangeListener</code>).</li>
<li><b>Manejador</b>: el método que se ejecuta (<code>actionPerformed</code>, <code>mouseClicked</code>, <code>stateChanged</code>).</li>
</ul>
<p><b>JList y JTable usan Modelo–Vista</b>: los datos viven en el modelo (<code>DefaultListModel</code>, <code>DefaultTableModel</code>) y el componente solo los muestra. Cambiás el modelo y la vista se actualiza sola.</p>`,
    exercises: [
      { id:'p2t-8-01', type:'match', q:'Uní cada parte del modelo de eventos con su ejemplo.',
        pairs:[
          {l:'Fuente', r:'btnAceptar'},
          {l:'Evento', r:'ActionEvent'},
          {l:'Oyente (listener)', r:'ActionListener'},
          {l:'Manejador', r:'actionPerformed(ActionEvent evt)'}
        ],
        hints:['El listener es una interfaz; el manejador es uno de sus métodos.'],
        explain:'En NetBeans, doble clic en el botón genera el manejador <code>btnAceptarActionPerformed</code> y registra el listener.'
      },
      { id:'p2t-8-02', type:'mc', q:'¿Cuál es la diferencia principal entre <b>AWT</b> y <b>Swing</b>?',
        hints:['Pensá en "pesado" vs "liviano".'],
        options:[
          {t:'AWT usa componentes nativos del SO (pesados); Swing dibuja sus propios componentes (livianos) y está construido sobre AWT.', ok:true, why:'Por eso Swing se ve igual en cualquier SO y tiene más componentes.'},
          {t:'Swing es más viejo que AWT.', ok:false, why:'AWT es la biblioteca original; Swing vino después.'},
          {t:'AWT sirve para web y Swing para escritorio.', ok:false, why:'Ambas son de escritorio.'},
          {t:'No hay diferencia, son nombres distintos de lo mismo.', ok:false, why:'Son paquetes distintos: java.awt y javax.swing.'}
        ],
        explain:'Swing: <code>javax.swing</code>, componentes con J. AWT: <code>java.awt</code> (de ahí también <code>Color</code> y los eventos <code>java.awt.event</code>).'
      },
      { id:'p2t-8-03', type:'mc', q:'En este formulario, ¿qué componente conviene para elegir <b>una sola</b> ciudad entre 3 opciones visibles a la vez?',
        mock:{ title:'Registro de Alumno', rows:[
          [ {k:'label', t:'Nombre y Apellido:'}, {k:'text', v:'Julieta Viccini', id:'txtNomApe'} ],
          [ {k:'label', t:'Ciudad:'}, {k:'radio', t:'Río Grande', on:true, id:'rbRioGrande'}, {k:'radio', t:'Tolhuin', on:false, id:'rbTolhuin'}, {k:'radio', t:'Ushuaia', on:false, id:'rbUshuaia'} ],
          [ {k:'button', t:'Aceptar', id:'btnAceptar'}, {k:'button', t:'Borrar', id:'btnBorrar'} ]
        ]},
        hints:['Si fueran varias opciones marcables a la vez usarías otro componente.'],
        options:[
          {t:'JRadioButton agrupados en un ButtonGroup.', ok:true, why:'El ButtonGroup garantiza que solo uno quede seleccionado.'},
          {t:'JCheckBox.', ok:false, why:'Permite marcar varias a la vez.'},
          {t:'JRadioButton sin ButtonGroup.', ok:false, why:'Sin grupo, cada radio es independiente y se pueden marcar todos.'},
          {t:'JTextArea.', ok:false, why:'Es para texto multilínea.'}
        ],
        explain:'Una opción entre pocas → JRadioButton + ButtonGroup. Entre muchas → JComboBox.'
      },
      { id:'p2t-8-04', type:'fill', lang:'java', q:'Completá los pasos para usar un <b>JTable</b> con su modelo.',
        code:`private DefaultTableModel modelo = new [[0]]();

public FrmAlumno() {
    initComponents();
    modelo.[[1]]("Legajo");
    modelo.addColumn("Nombre");
    tblAlumnos.[[2]](modelo);
}

// agregar una fila
modelo.[[3]](new Object[]{1, "Julieta"});
// fila seleccionada (-1 si ninguna)
int fila = tblAlumnos.[[4]]();`,
        blanks:[ {a:['DefaultTableModel'], hint:'Clase del modelo'}, {a:['addColumn'], hint:'Definir columna'}, {a:['setModel'], hint:'Vincular modelo y tabla'}, {a:['addRow'], hint:'Agregar fila'}, {a:['getSelectedRow'], hint:'Fila elegida'} ],
        hints:['Las filas se agregan al MODELO, la selección se pregunta a la TABLA.'],
        explain:'Modelo: addColumn, addRow, removeRow, getValueAt, setRowCount(0). Tabla: setModel, getSelectedRow.'
      },
      { id:'p2t-8-05', type:'match', q:'Uní cada componente con su uso típico.',
        pairs:[
          {l:'JCheckBox', r:'Marcar varias opciones independientes'},
          {l:'JComboBox', r:'Elegir una opción de una lista desplegable'},
          {l:'JSpinner', r:'Elegir un número o fecha con flechitas'},
          {l:'JList', r:'Ver varios elementos a la vez, selección múltiple'},
          {l:'JTable', r:'Registros en filas y columnas (ABM)'},
          {l:'JTextArea', r:'Mostrar texto de varias líneas'}
        ],
        explain:'Mapa rápido "me piden X → uso Y" de la guía.'
      },
      { id:'p2t-8-06', type:'classify', q:'¿Qué método devuelve cada cosa?',
        cats:['Devuelve String','Devuelve int','Devuelve boolean','Devuelve Object'],
        items:[
          {t:'<code>txtNombre.getText()</code>', c:0, why:'Siempre String: hay que parsear si es número.'},
          {t:'<code>chkVoley.isSelected()</code>', c:2, why:'true/false.'},
          {t:'<code>cmbCiudad.getSelectedIndex()</code>', c:1, why:'Posición, -1 si no hay.'},
          {t:'<code>cmbCiudad.getSelectedItem()</code>', c:3, why:'Object: se usa .toString() o cast.'},
          {t:'<code>spnAnio.getValue()</code>', c:3, why:'Object: se castea a (int) o (Date).'},
          {t:'<code>tblDatos.getSelectedRow()</code>', c:1, why:'Índice de fila, -1 si ninguna.'},
          {t:'<code>modelo.getValueAt(f, c)</code>', c:3, why:'Object: usar .toString().'}
        ],
        hints:['Los "getSelectedIndex/Row" devuelven posiciones.'],
        explain:'Los que devuelven Object necesitan conversión: <code>(int) spn.getValue()</code>, <code>cmb.getSelectedItem().toString()</code>.'
      },
      { id:'p2t-8-07', type:'mc', q:'Mirá el formulario: <b>Modificar</b> y <b>Eliminar</b> están deshabilitados y no hay fila elegida. ¿Qué evento conviene usar para habilitarlos cuando el usuario elige una fila?',
        mock:{ title:'Registro de Alumno', rows:[
          [ {k:'label', t:'Legajo:'}, {k:'text', v:'', id:'txtLegajo', off:true}, {k:'label', t:'Ciudad:'}, {k:'combo', v:'Río Grande', id:'cmbCiudad'} ],
          [ {k:'label', t:'DNI:'}, {k:'text', v:'', id:'txtDni'}, {k:'label', t:'Año de Ingreso:'}, {k:'spin', v:'2026', id:'spnAnio'} ],
          [ {k:'button', t:'Aceptar', id:'btnAceptar'}, {k:'button', t:'Modificar', id:'btnModificar', off:true}, {k:'button', t:'Eliminar', id:'btnEliminar', off:true}, {k:'button', t:'Salir', id:'btnSalir'} ]
        ], table:{ cols:['Legajo','Nombre y Apellido','DNI','Ciudad'], rows:[['1','Julieta Viccini','12345678','Río Grande'],['2','Tomás Paz','30111222','Ushuaia']] } },
        hints:['Es un evento del mouse sobre la tabla.'],
        options:[
          {t:'<code>mouseClicked</code> de la tabla, y adentro <code>setEnabled(tbl.getSelectedRow() &gt;= 0)</code>.', ok:true, why:'Así lo resuelve la guía de Práctica 4.'},
          {t:'<code>actionPerformed</code> del botón Modificar.', ok:false, why:'El botón está deshabilitado: nunca se dispararía.'},
          {t:'<code>stateChanged</code> del JTextField.', ok:false, why:'stateChanged es de JSpinner (ChangeListener).'},
          {t:'Ninguno: se habilitan solos.', ok:false, why:'setEnabled hay que manejarlo por código.'}
        ],
        explain:'Clic derecho en la tabla → Events → Mouse → mouseClicked.'
      },
      { id:'p2t-8-08', type:'tf', q:'Modelos de JList y JTable.',
        statements:[
          {t:'Para agregar elementos a un JList se usa <code>modelo.addElement(x)</code> sobre un DefaultListModel.', ok:true, why:'Los datos viven en el modelo.'},
          {t:'Para borrar varios elementos seleccionados de un JList conviene recorrer los índices de atrás para adelante.', ok:true, why:'Si borrás de adelante, los índices siguientes se corren.'},
          {t:'<code>modelo.setRowCount(0)</code> borra todas las filas de un DefaultTableModel.', ok:true, why:'Se usa antes de recargar la tabla desde la lista.'},
          {t:'Si no hacés <code>tabla.setModel(modelo)</code>, las filas agregadas igual se ven.', ok:false, why:'La tabla muestra SU modelo; si no los vinculás, no aparecen.'},
          {t:'Los componentes Swing están en el paquete <code>java.awt</code>.', ok:false, why:'Están en javax.swing.'}
        ],
        explain:'Patrón Modelo–Vista: cambiás el modelo, la vista se actualiza.'
      },
      { id:'p2t-8-09', type:'match', q:'Uní cada listener con su método manejador.',
        pairs:[
          {l:'ActionListener', r:'actionPerformed'},
          {l:'MouseListener', r:'mouseClicked'},
          {l:'ChangeListener (JSpinner)', r:'stateChanged'},
          {l:'KeyListener', r:'keyPressed'},
          {l:'WindowListener', r:'windowClosing'}
        ],
        explain:'Cada interfaz listener define los métodos que el manejador implementa.'
      },
      { id:'p2t-8-10', type:'fill', lang:'java', q:'Completá la configuración del JFrame y del JSpinner de año.',
        code:`public FrmAlumno() {
    initComponents();
    this.[[0]](null);          // centrar
    this.setResizable([[1]]);
    spnAnio.setModel(new [[2]](2026, 2000, 2026, 1));
    int anio = ([[3]]) spnAnio.getValue();
}`,
        blanks:[ {a:['setLocationRelativeTo'], hint:'Ubicación relativa a null = centro'}, {a:['false'], hint:'No se puede agrandar'}, {a:['SpinnerNumberModel'], hint:'Modelo numérico (inicial, min, max, paso)'}, {a:['int','Integer'], hint:'getValue devuelve Object'} ],
        hints:['El orden de SpinnerNumberModel es (valor inicial, mínimo, máximo, paso).'],
        explain:'Va en el constructor después de <code>initComponents()</code>; el código gris generado por NetBeans no se edita.'
      }
    ]
  }

  ],
  exam: {
    title: 'Simulacro de parcial teórico',
    minutes: 40,
    pick: 15,
    types: ['mc','tf','fill','output','bug','classify','match'],
    note: 'Preguntas mezcladas de todas las etapas, sin pistas ni corrección hasta el final. Como en el parcial: conceptos con sintaxis Java.'
  }
});
