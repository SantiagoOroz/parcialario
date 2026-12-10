/* Guía de lectura: Programación II · Práctico */
UTN.addGuide('p2p', [
  {
    id: 'g-p2p-1',
    title: 'Cómo es el parcial práctico',
    html: `
<p>El práctico es <b>un enunciado grande</b> (una empresa, un profesor, una veterinaria…) que tenés que resolver en NetBeans aplicando POO. No te piden un ejercicio por tema: te piden <b>un sistema chico completo</b>.</p>
<h3>Enunciados reales que tomaron</h3>
<table>
<tr><th>Enunciado</th><th>Lo que esconde</th></tr>
<tr><td><b>Empresa de servicios públicos</b>: servicios de luz y agua, código autogenerado desde 50, cliente, consumo, tarifa base. Importe, impuesto y total según zona, consumo o medidor verificado.</td><td>Superclase abstracta <code>Servicio</code> con <code>importe()</code> e <code>impuesto()</code> abstractos. Subclases <code>Luz</code> (zona) y <code>Agua</code> (medidorVerificado). <code>total()</code> en la superclase. Contador <code>static</code>.</td></tr>
<tr><td><b>Profesor con alumnos</b> presencial u online. Estado promocionado/regular/libre según promedio de 3 notas (arreglo), asistencia o entregas completas.</td><td><code>Alumno</code> abstracta con <code>int[] notas</code>, <code>promedio()</code> y <code>estado()</code> abstracto. <code>Presencial</code> (asistencia) y <code>Online</code> (entregasCompletas). Listado ordenado por modalidad.</td></tr>
<tr><td><b>Veterinaria</b>: atenciones con fecha, hora (8 a 20), cliente y mascotas. “La destrucción de la veterinaria implica la destrucción de las atenciones”.</td><td><b>Composición</b> Veterinaria ◆— Atencion (la veterinaria crea las atenciones). Atencion —&gt; Cliente y Mascota(s). Regla de horarios por tamaño. Conteo por especie.</td></tr>
</table>
<h3>Las “Consideraciones” que siempre aparecen</h3>
<ul>
<li><b>Aplicar conceptos de la POO</b>: clases con atributos <code>private</code>, herencia donde haya “tipos de”, polimorfismo (métodos redefinidos), relación entre clases.</li>
<li><b>Realizar un menú de opciones que permita acceder a cada punto</b>: con <code>JOptionPane</code> en un <code>do-while</code>, o un <code>JFrame</code> principal con un botón por punto.</li>
<li><b>Realizar las validaciones necesarias en la carga de datos</b>: campos vacíos, números válidos, rangos (hora 8–20, asistencia 0–100, notas 1–10, consumo ≥ 0).</li>
<li><b>Cada punto debe ser realizado en un método</b>: nada de meter todo en el main o en un botón gigante.</li>
<li><b>Usar como mínimo un método de cada tipo</b> (ver la sección siguiente).</li>
</ul>
<div class="exam">Siempre arranca con “Realizar el diagrama de clases”. Ese diagrama vale puntos por sí solo: entregalo aunque no termines todo el código.</div>`
  },
  {
    id: 'g-p2p-2',
    title: '“Usar como mínimo un método de cada tipo”',
    html: `
<p>Esta frase significa que en tu solución tienen que aparecer, al menos una vez, todas las clases de métodos que se vieron en la materia. Hacé una lista mental y tildala antes de entregar:</p>
<table>
<tr><th>Tipo</th><th>Qué es</th><th>Ejemplo en el práctico de servicios</th></tr>
<tr><td>Constructor</td><td>Mismo nombre que la clase, sin tipo de retorno. Inicializa el objeto.</td><td><code>public Luz(String cliente, double consumo, double tarifa, String zona)</code></td></tr>
<tr><td>Constructor sobrecargado</td><td>Otro constructor con distintos parámetros.</td><td><code>public Luz()</code> vacío además del completo</td></tr>
<tr><td>Get / Set (accesores y modificadores)</td><td>Leen o cambian un atributo <code>private</code>.</td><td><code>getConsumo()</code>, <code>setConsumo(double c)</code></td></tr>
<tr><td>De cálculo (de instancia)</td><td>Usan los atributos del objeto para devolver un valor.</td><td><code>importe()</code>, <code>total()</code>, <code>promedio()</code></td></tr>
<tr><td>Abstracto</td><td>Declarado sin cuerpo en la superclase abstracta.</td><td><code>public abstract double impuesto();</code></td></tr>
<tr><td>Redefinido (override)</td><td>La subclase da su versión de un método del padre.</td><td><code>@Override public double impuesto()</code> en <code>Agua</code></td></tr>
<tr><td>Sobrecargado (overload)</td><td>Mismo nombre, distintos parámetros.</td><td><code>buscar(int codigo)</code> y <code>buscar(String cliente)</code></td></tr>
<tr><td>Estático (de clase)</td><td>Pertenece a la clase, no al objeto. Se llama con <code>Clase.metodo()</code>.</td><td><code>static int siguienteCodigo()</code>, <code>static boolean validarHora(int h)</code></td></tr>
<tr><td>toString</td><td>Redefine el de <code>Object</code> para mostrar el objeto.</td><td><code>@Override public String toString()</code></td></tr>
<tr><td>Void de proceso</td><td>Hacen algo, no devuelven nada.</td><td><code>registrarServicio()</code>, <code>listar()</code></td></tr>
</table>
<h4>De instancia vs de clase</h4>
<pre class="code java">public class Servicio {
    private static int ultimoCodigo = 49;   // de CLASE: uno solo para todos
    private int codigo;                     // de INSTANCIA: uno por objeto

    public Servicio() { codigo = siguienteCodigo(); }

    private static int siguienteCodigo() {  // método de clase
        return ++ultimoCodigo;              // no puede usar this ni codigo
    }
    public int getCodigo() { return codigo; } // método de instancia
}</pre>
<div class="tip">Si dudás de qué hacer static: los validadores (<code>esHoraValida</code>, <code>leerEntero</code>) son buenos candidatos, porque no dependen de ningún objeto.</div>`
  },
  {
    id: 'g-p2p-3',
    title: 'Cómo encarar un práctico real (método cronometrado)',
    html: `
<p>Con 2 a 3 horas de parcial, un orden fijo te salva de quedarte sin tiempo con algo a medias. Tiempos pensados para 2 h 30 min:</p>
<ol>
<li><b>Lectura con lápiz (10 min).</b> Subrayá <b>sustantivos</b> (candidatos a clases), <b>datos</b> (atributos) y <b>verbos</b> (métodos). Encerrá las frases “si… entonces…” porque son las reglas de cálculo. Marcá con una ⭐ los “tipos de” (luz/agua, presencial/online): ahí hay herencia.</li>
<li><b>Diagrama de clases en papel (15 min).</b> Superclase con lo común, subclases con lo propio, clase contenedora con el <code>ArrayList</code>. Rombo vacío (agregación) o lleno (composición) según el enunciado.</li>
<li><b>Proyecto y modelo (35 min).</b> Creás el proyecto, las clases, los atributos <code>private</code>, y generás constructores, get/set y toString con <kbd>Alt</kbd>+<kbd>Insert</kbd>. Después escribís los métodos de cálculo.</li>
<li><b>Prueba rápida del modelo (10 min).</b> En un <code>main</code> creás 2 objetos con números del enunciado y imprimís importe y total. Si el cálculo da mal, se arregla acá, no con la interfaz encima.</li>
<li><b>Clase contenedora (20 min).</b> <code>agregar</code>, <code>buscar</code>, <code>listar</code>, <code>ordenar</code>, conteos.</li>
<li><b>Menú e interfaz (40 min).</b> Un punto por método. Primero el registro, después el listado, al final la búsqueda y modificación.</li>
<li><b>Validaciones (10 min).</b> try/catch en cada parse y rangos.</li>
<li><b>Repaso con el checklist (10 min).</b> “Un método de cada tipo”, nombres, toString, que el listado incluya <b>todos</b> los datos pedidos.</li>
</ol>
<div class="warn">Empezar por la interfaz gráfica. Es lo que más tiempo come, y si el modelo está mal tenés que rehacerla.</div>
<div class="tip">Si se te acaba el tiempo, entregá el diagrama y el modelo con sus cálculos funcionando. Eso suele valer más que un formulario lindo que calcula mal.</div>`
  },
  {
    id: 'g-p2p-4',
    title: 'NetBeans paso a paso: proyecto, clases y formularios',
    html: `
<h3>Crear el proyecto</h3>
<ol>
<li><b>File → New Project</b> (<kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>N</kbd>).</li>
<li>Categoría <b>Java with Maven → Java Application</b>. Si en clase usan Ant, es <b>Java with Ant → Java Application</b>; el resto es igual.</li>
<li>Nombre sin espacios ni tildes (<code>ParcialServicios</code>), ubicación en una carpeta tuya, <b>Finish</b>.</li>
</ol>
<h3>Crear clases y formularios</h3>
<ul>
<li>Clic derecho en el paquete (dentro de <b>Source Packages</b>) → <b>New → Java Class…</b> para cada clase del modelo.</li>
<li>Clic derecho en el paquete → <b>New → JFrame Form…</b> para cada ventana.</li>
<li>El formulario tiene dos vistas: <b>Design</b> (arrastrás desde la <b>Palette</b>) y <b>Source</b> (el código).</li>
<li>En <b>Properties</b> cambiás <code>text</code>, <code>model</code>, <code>enabled</code>, <code>editable</code>, <code>font</code>.</li>
<li>Para el nombre de la variable: clic derecho en el componente → <b>Change Variable Name…</b>. Usá prefijos: <code>txtNombre</code>, <code>btnAceptar</code>, <code>cmbZona</code>, <code>tblServicios</code>.</li>
<li><b>Doble clic en un botón</b> crea el método <code>btnXActionPerformed</code> y te lleva al código.</li>
</ul>
<h3>NetBeans escribe el código repetitivo por vos</h3>
<p>El constructor, los getters/setters y el toString <b>no se escriben a mano</b>:</p>
<ol>
<li>Escribí solo los atributos (<code>private String cliente; private double consumo;</code>).</li>
<li>Poné el cursor dentro de la clase, clic derecho → <b>Insert Code…</b> o <kbd>Alt</kbd>+<kbd>Insert</kbd>.</li>
<li>Elegí <b>Constructor…</b>, tildá los atributos que querés que reciba y tocá <b>Generate</b>. En una subclase te ofrece también los parámetros del constructor del padre y escribe el <code>super(...)</code>.</li>
<li>Repetí con <b>Getter and Setter…</b> (tildás todos) y con <b>toString()…</b>.</li>
</ol>
<p>Si ya escribiste atributos sin modificador, <b>Refactor → Encapsulate Fields…</b> los pasa a <code>private</code> y crea los get/set de una vez.</p>
<div class="warn"><b>Sin modificador no es encapsulamiento.</b> Un atributo sin <code>private</code> queda “package-private” (default): cualquier clase del mismo paquete puede hacer <code>s.consumo = -500;</code> sin pasar por ninguna validación. Compila y anda, pero el profe lo cuenta como error de POO. Poné siempre <code>private</code>.</div>
<h3>Atajos que conviene saber</h3>
<table>
<tr><th>Atajo</th><th>Para qué</th></tr>
<tr><td><kbd>Ctrl</kbd>+<kbd>Espacio</kbd></td><td>Autocompletar</td></tr>
<tr><td><code>sout</code> + <kbd>Tab</kbd></td><td><code>System.out.println();</code></td></tr>
<tr><td><code>psvm</code> + <kbd>Tab</kbd></td><td>Método <code>main</code></td></tr>
<tr><td><kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>I</kbd></td><td>Fix Imports (agrega los import que faltan)</td></tr>
<tr><td><kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>F</kbd></td><td>Formatear (acomoda la indentación)</td></tr>
<tr><td><kbd>Ctrl</kbd>+<kbd>R</kbd></td><td>Refactor → Rename (renombra en todos lados)</td></tr>
<tr><td><kbd>F6</kbd> / <kbd>Shift</kbd>+<kbd>F6</kbd></td><td>Ejecutar el proyecto / el archivo actual</td></tr>
<tr><td><kbd>Shift</kbd>+<kbd>F11</kbd></td><td>Clean and Build</td></tr>
<tr><td><kbd>Ctrl</kbd>+<kbd>/</kbd></td><td>Comentar o descomentar líneas</td></tr>
</table>
<div class="warn">“No main classes found”: en Properties del proyecto → <b>Run → Main Class</b> elegí tu <code>FPrincipal</code> (o la clase con <code>main</code>).</div>`
  },
  {
    id: 'g-p2p-5',
    title: 'Del enunciado al diagrama de clases',
    html: `
<p>Tomemos el práctico de <b>servicios públicos</b>.</p>
<h4>1. Sustantivos → clases</h4>
<p>“empresa”, “servicio”, “servicio de luz”, “servicio de agua”, “cliente”. El cliente es solo un nombre y apellido, así que queda como <b>atributo</b> <code>String cliente</code>. Si tuviera varios datos (dirección, teléfono) sería una clase, como en la veterinaria.</p>
<h4>2. “Tipos de” → herencia</h4>
<p>Luz y Agua comparten código, cliente, consumo y tarifa base, y calculan distinto: superclase <b>abstracta</b> <code>Servicio</code> con subclases <code>Luz</code> y <code>Agua</code>.</p>
<h4>3. Qué va arriba y qué va abajo</h4>
<table>
<tr><th>Servicio (abstracta)</th><th>Luz</th><th>Agua</th></tr>
<tr><td>- codigo: int<br>- cliente: String<br>- consumo: double<br>- tarifaBase: double<br>- static ultimo: int<br>+ importe(): double {abstract}<br>+ impuesto(): double {abstract}<br>+ total(): double</td><td>- zona: String<br>+ importe()<br>+ impuesto()</td><td>- medidorVerificado: boolean<br>+ importe()<br>+ impuesto()</td></tr>
</table>
<p><code>total()</code> va en la superclase porque es igual para todos: <code>importe() + impuesto()</code>. Llama a métodos abstractos y, por polimorfismo, cada objeto usa su versión.</p>
<h4>4. Clase contenedora</h4>
<p><code>Empresa</code> con <code>ArrayList&lt;Servicio&gt; servicios</code>. Los servicios se crean afuera y se agregan, así que es <b>agregación</b> (rombo vacío del lado de Empresa).</p>
<pre class="code plain">        Empresa ◇———————— 0..* Servicio («abstract»)
                                   △
                         ┌─────────┴─────────┐
                        Luz                 Agua</pre>
<div class="tip">Agregación o composición: buscá frases como “la destrucción de X implica la destrucción de Y” o “es parte integral”. Esas frases indican <b>composición</b>, y las partes se crean <b>dentro</b> del todo. Si las partes existen por su cuenta, es agregación.</div>`
  },
  {
    id: 'g-p2p-6',
    title: 'Modelo completo resuelto: servicios públicos',
    html: `
<p>Reglas del enunciado. Luz: residencial = tarifa × consumo; comercial = tarifa × consumo × 1,10; industrial = tarifa × consumo × 1,20. Impuesto 10 %, o 15 % si el consumo supera 1000 kWh. Agua: si el medidor no está verificado, recargo fijo de $500; si no, tarifa × consumo. Impuesto 8 % si el consumo es menor a 50 m³ y 12 % si es mayor o igual.</p>
<pre class="code java">public abstract class Servicio {
    private static int ultimo = 49;          // el primero será 50
    private int codigo;
    private String cliente;
    protected double consumo;
    protected double tarifaBase;

    public Servicio(String cliente, double consumo, double tarifaBase) {
        this.codigo = ++ultimo;
        this.cliente = cliente;
        this.consumo = consumo;
        this.tarifaBase = tarifaBase;
    }

    public abstract double importe();
    public abstract double impuesto();

    public double total() {                  // usa polimorfismo
        return importe() + impuesto();
    }

    public int getCodigo() { return codigo; }
    public String getCliente() { return cliente; }
    public void setCliente(String cliente) { this.cliente = cliente; }
    public double getConsumo() { return consumo; }
    public void setConsumo(double consumo) { this.consumo = consumo; }
    public double getTarifaBase() { return tarifaBase; }
    public void setTarifaBase(double t) { this.tarifaBase = t; }

    @Override
    public String toString() {
        return codigo + " - " + cliente + " | consumo: " + consumo
             + " | importe: " + importe() + " | impuesto: " + impuesto()
             + " | total: " + total();
    }
}</pre>
<pre class="code java">public class Luz extends Servicio {
    private String zona;   // "residencial", "comercial", "industrial"

    public Luz(String cliente, double consumo, double tarifaBase, String zona) {
        super(cliente, consumo, tarifaBase);
        this.zona = zona;
    }

    @Override
    public double importe() {
        double base = tarifaBase * consumo;
        switch (zona) {
            case "comercial":  return base * 1.10;
            case "industrial": return base * 1.20;
            default:           return base;
        }
    }

    @Override
    public double impuesto() {
        return consumo > 1000 ? importe() * 0.15 : importe() * 0.10;
    }

    public String getZona() { return zona; }
    public void setZona(String zona) { this.zona = zona; }

    @Override
    public String toString() { return "LUZ " + super.toString() + " | zona: " + zona; }
}</pre>
<pre class="code java">public class Agua extends Servicio {
    private boolean medidorVerificado;

    public Agua(String cliente, double consumo, double tarifaBase, boolean verificado) {
        super(cliente, consumo, tarifaBase);
        this.medidorVerificado = verificado;
    }

    @Override
    public double importe() {
        return medidorVerificado ? tarifaBase * consumo : 500;
    }

    @Override
    public double impuesto() {
        return consumo &lt; 50 ? importe() * 0.08 : importe() * 0.12;
    }

    public boolean isMedidorVerificado() { return medidorVerificado; }
    public void setMedidorVerificado(boolean v) { this.medidorVerificado = v; }
}</pre>
<div class="exam">Controlá con un ejemplo. Luz comercial, consumo 1200, tarifa 10: importe = 10 × 1200 × 1,10 = 13 200; impuesto = 15 % = 1 980; total = 15 180.</div>
<div class="warn">Comparar zonas con <code>==</code>. Los String se comparan con <code>equals</code>. En un <code>switch</code> sobre String Java usa equals por dentro, así que ahí sí está bien.</div>`
  },
  {
    id: 'g-p2p-7',
    title: 'La clase contenedora: ArrayList, búsquedas, listados y orden',
    html: `
<pre class="code java">import java.util.ArrayList;
import java.util.Comparator;

public class Empresa {
    private ArrayList&lt;Servicio&gt; servicios = new ArrayList&lt;&gt;();

    public void agregar(Servicio s) { servicios.add(s); }

    public Servicio buscar(int codigo) {                 // sobrecarga 1
        for (Servicio s : servicios)
            if (s.getCodigo() == codigo) return s;
        return null;
    }

    public Servicio buscar(String cliente) {             // sobrecarga 2
        for (Servicio s : servicios)
            if (s.getCliente().equalsIgnoreCase(cliente)) return s;
        return null;
    }

    public boolean eliminar(int codigo) {
        return servicios.removeIf(s -> s.getCodigo() == codigo);
    }

    public ArrayList&lt;Servicio&gt; getServicios() { return servicios; }

    public ArrayList&lt;Luz&gt; serviciosDeLuz() {          // filtro por tipo
        ArrayList&lt;Luz&gt; res = new ArrayList&lt;&gt;();
        for (Servicio s : servicios)
            if (s instanceof Luz) res.add((Luz) s);
        return res;
    }

    public double totalFacturado() {
        double t = 0;
        for (Servicio s : servicios) t += s.total();
        return t;
    }
}</pre>
<h4>Ordenar (por ejemplo “listado ordenado por modalidad”)</h4>
<pre class="code java">// por clase (todos los Presencial primero, después los Online)
lista.sort(Comparator.comparing(a -&gt; a.getClass().getSimpleName()));
// por nombre
lista.sort((a, b) -&gt; a.getNombre().compareToIgnoreCase(b.getNombre()));
// por promedio de mayor a menor
lista.sort((a, b) -&gt; Double.compare(b.promedio(), a.promedio()));</pre>
<h4>Contar por categoría (veterinaria: cantidad por especie)</h4>
<pre class="code java">public String cantidadPorEspecie() {
    int perros = 0, gatos = 0, conejos = 0;
    for (Atencion a : atenciones)
        for (Mascota m : a.getMascotas())
            switch (m.getEspecie()) {
                case "perro": perros++; break;
                case "gato": gatos++; break;
                case "conejo": conejos++; break;
            }
    return "Perros: " + perros + "\nGatos: " + gatos + "\nConejos: " + conejos;
}</pre>
<div class="warn">Borrar dentro de un for-each tira <code>ConcurrentModificationException</code>. Usá <code>removeIf</code> o un for con índice y <code>break</code>.</div>
<div class="tip">“Buscar y permitir modificar”: buscá el objeto, mostrá sus datos, pedí el dato nuevo y usá el <b>set</b>. Como el ArrayList guarda referencias, el cambio queda en la lista sin volver a agregarlo.</div>`
  },
  {
    id: 'g-p2p-8',
    title: 'Menú con JOptionPane (versión consola)',
    html: `
<p>Cuando el enunciado pide “un menú de opciones” y no exige formularios, esta es la forma más rápida: un <code>do-while</code> con un <code>switch</code> y un método por punto.</p>
<pre class="code java">import javax.swing.JOptionPane;

public class Principal {
    private static Empresa empresa = new Empresa();

    public static void main(String[] args) {
        int op;
        do {
            op = leerEntero("""
                1. Registrar servicio
                2. Listado de servicios
                3. Buscar y modificar
                0. Salir""", 0, 3);
            switch (op) {
                case 1: registrar(); break;
                case 2: listar(); break;
                case 3: buscarYModificar(); break;
            }
        } while (op != 0);
    }

    private static void registrar() {
        String tipo = (String) JOptionPane.showInputDialog(null, "Tipo", "Registro",
            JOptionPane.QUESTION_MESSAGE, null, new String[]{"Luz", "Agua"}, "Luz");
        if (tipo == null) return;                       // canceló
        String cliente = leerTexto("Nombre y apellido:");
        double consumo = leerDouble("Consumo:", 0, 1e9);
        double tarifa = leerDouble("Tarifa base:", 0.01, 1e9);
        if (tipo.equals("Luz")) {
            String zona = (String) JOptionPane.showInputDialog(null, "Zona", "Luz",
                JOptionPane.QUESTION_MESSAGE, null,
                new String[]{"residencial", "comercial", "industrial"}, "residencial");
            empresa.agregar(new Luz(cliente, consumo, tarifa, zona));
        } else {
            int r = JOptionPane.showConfirmDialog(null, "¿Medidor verificado?");
            empresa.agregar(new Agua(cliente, consumo, tarifa, r == JOptionPane.YES_OPTION));
        }
    }

    private static void listar() {
        StringBuilder sb = new StringBuilder();
        for (Servicio s : empresa.getServicios()) sb.append(s).append("\n");
        JOptionPane.showMessageDialog(null, sb.length() &gt; 0 ? sb.toString() : "No hay servicios");
    }

    // ---- validadores static reutilizables ----
    static int leerEntero(String msg, int min, int max) {
        while (true) {
            try {
                int n = Integer.parseInt(JOptionPane.showInputDialog(msg).trim());
                if (n &gt;= min &amp;&amp; n &lt;= max) return n;
                JOptionPane.showMessageDialog(null, "Debe estar entre " + min + " y " + max);
            } catch (NumberFormatException | NullPointerException e) {
                JOptionPane.showMessageDialog(null, "Ingresá un número válido");
            }
        }
    }
    static double leerDouble(String msg, double min, double max) {
        while (true) {
            try {
                double v = Double.parseDouble(JOptionPane.showInputDialog(msg).replace(',', '.'));
                if (v &gt;= min &amp;&amp; v &lt;= max) return v;
                JOptionPane.showMessageDialog(null, "Debe estar entre " + min + " y " + max);
            } catch (NumberFormatException | NullPointerException e) {
                JOptionPane.showMessageDialog(null, "Ingresá un número válido");
            }
        }
    }
    static String leerTexto(String msg) {
        String s;
        do { s = JOptionPane.showInputDialog(msg); } while (s == null || s.trim().isEmpty());
        return s.trim();
    }
}</pre>
<div class="tip">Los <code>leerX</code> son <b>métodos static</b> y además resuelven las validaciones. Te cubren dos consideraciones de una vez.</div>
<div class="warn">Si el Java de la facultad es anterior a 15, no tiene los bloques de texto <code>"""</code>. Armá el menú con <code>"1. Registrar\n2. Listar\n0. Salir"</code>.</div>`
  },
  {
    id: 'g-p2p-9',
    title: 'Menú con JFrame: FPrincipal y formularios hijos',
    html: `
<p>La versión gráfica, como en las fotos de clase (“Gestión de Institución” con un botón por opción):</p>
<pre class="code java">public class FPrincipal extends javax.swing.JFrame {
    private Empresa empresa = new Empresa();     // UN solo objeto para toda la app

    public FPrincipal() {
        initComponents();
        setLocationRelativeTo(null);
    }

    private void btnLuzActionPerformed(java.awt.event.ActionEvent evt) {
        new FLuz(empresa).setVisible(true);      // le paso el MISMO objeto
    }
    private void btnListadoActionPerformed(java.awt.event.ActionEvent evt) {
        new FListado(empresa).setVisible(true);
    }
    private void btnSalirActionPerformed(java.awt.event.ActionEvent evt) {
        System.exit(0);
    }
}</pre>
<pre class="code java">public class FLuz extends javax.swing.JFrame {
    private Empresa empresa;

    public FLuz(Empresa empresa) {               // constructor que recibe el contenedor
        initComponents();
        this.empresa = empresa;
        setLocationRelativeTo(null);
        setDefaultCloseOperation(DISPOSE_ON_CLOSE);  // cierra solo esta ventana
        prepararTabla();
        cargarTabla();
    }
}</pre>
<div class="warn">Si cada formulario hace <code>new Empresa()</code>, cada uno tiene su propia lista vacía y el listado nunca muestra lo que cargaste. Creá el contenedor una sola vez y pasalo por el constructor.</div>
<div class="warn">Con <code>EXIT_ON_CLOSE</code> en un formulario hijo, al cerrarlo se cierra todo el programa. En los hijos usá <code>DISPOSE_ON_CLOSE</code> (en Properties: <code>defaultCloseOperation</code> = DISPOSE).</div>
<div class="tip">NetBeans genera un <code>main</code> en cada JFrame que crea el form sin parámetros. Si el constructor ahora pide la empresa, ese main no compila: borralo, o hacé que llame a <code>new FLuz(new Empresa())</code> para probar el formulario suelto.</div>`
  },
  {
    id: 'g-p2p-10',
    title: 'Componentes Swing: cómo se lee y se escribe cada uno',
    html: `
<table>
<tr><th>Componente</th><th>Leer</th><th>Escribir / preparar</th></tr>
<tr><td>JTextField</td><td><code>txt.getText().trim()</code></td><td><code>txt.setText("")</code>, <code>setEditable(false)</code></td></tr>
<tr><td>JComboBox</td><td><code>cmb.getSelectedItem().toString()</code>, <code>getSelectedIndex()</code></td><td>Properties → model, o <code>cmb.setModel(new DefaultComboBoxModel&lt;&gt;(new String[]{"a","b"}))</code>, <code>setSelectedItem(x)</code></td></tr>
<tr><td>JRadioButton + ButtonGroup</td><td><code>rb.isSelected()</code></td><td>Asignar el mismo <code>buttonGroup</code> en Properties; <code>grupo.clearSelection()</code></td></tr>
<tr><td>JCheckBox</td><td><code>chk.isSelected()</code></td><td><code>chk.setSelected(true)</code></td></tr>
<tr><td>JSpinner</td><td><code>(int) spn.getValue()</code></td><td><code>spn.setModel(new SpinnerNumberModel(8, 8, 20, 1))</code></td></tr>
<tr><td>JList</td><td><code>lst.getSelectedValue()</code></td><td><code>DefaultListModel</code> + <code>addElement</code></td></tr>
<tr><td>JTable</td><td><code>tbl.getSelectedRow()</code> (-1 si no hay fila elegida)</td><td><code>DefaultTableModel</code> (sección siguiente)</td></tr>
</table>
<h4>Validar antes de crear el objeto</h4>
<pre class="code java">private void btnAceptarActionPerformed(java.awt.event.ActionEvent evt) {
    String cliente = txtCliente.getText().trim();
    if (cliente.isEmpty()) { mensaje("Ingresá el cliente"); txtCliente.requestFocus(); return; }
    double consumo;
    try {
        consumo = Double.parseDouble(txtConsumo.getText().trim().replace(',', '.'));
        if (consumo &lt; 0) { mensaje("El consumo no puede ser negativo"); return; }
    } catch (NumberFormatException e) {
        mensaje("El consumo debe ser un número"); return;
    }
    // ... resto de los datos
    empresa.agregar(new Luz(cliente, consumo, tarifa, cmbZona.getSelectedItem().toString()));
    cargarTabla();
    limpiar();
}
private void mensaje(String m) { javax.swing.JOptionPane.showMessageDialog(this, m); }</pre>
<div class="tip">Con un <b>JSpinner</b> con modelo 8–20 para la hora de la veterinaria o 0–100 para la asistencia, la validación del rango viene hecha: el usuario no puede salirse del rango.</div>`
  },
  {
    id: 'g-p2p-11',
    title: 'JTable con DefaultTableModel: alta, baja, modificación',
    html: `
<p>Regla de oro: <b>la lista es la verdad y la tabla solo la muestra.</b> Cada cambio se hace en el ArrayList y después se recarga la tabla entera.</p>
<pre class="code java">import javax.swing.table.DefaultTableModel;

private DefaultTableModel modelo = new DefaultTableModel();

private void prepararTabla() {
    modelo.setColumnIdentifiers(new String[]{"Código", "Cliente", "Consumo", "Zona", "Importe", "Impuesto", "Total"});
    tblServicios.setModel(modelo);
}

private void cargarTabla() {
    modelo.setRowCount(0);                       // vacía la tabla
    for (Servicio s : empresa.getServicios()) {
        if (s instanceof Luz) {
            Luz l = (Luz) s;                     // cast para usar getZona()
            modelo.addRow(new Object[]{ l.getCodigo(), l.getCliente(), l.getConsumo(),
                l.getZona(), l.importe(), l.impuesto(), l.total() });
        }
    }
}

private void btnEliminarActionPerformed(java.awt.event.ActionEvent evt) {
    int fila = tblServicios.getSelectedRow();
    if (fila == -1) { mensaje("Seleccioná una fila"); return; }
    int codigo = (int) modelo.getValueAt(fila, 0);
    int r = javax.swing.JOptionPane.showConfirmDialog(this, "¿Eliminar el servicio " + codigo + "?");
    if (r == javax.swing.JOptionPane.YES_OPTION) {
        empresa.eliminar(codigo);
        cargarTabla();
    }
}

// Modificar: al tocar la fila paso los datos a los campos
private void tblServiciosMouseClicked(java.awt.event.MouseEvent evt) {
    int fila = tblServicios.getSelectedRow();
    if (fila == -1) return;
    Luz l = (Luz) empresa.buscar((int) modelo.getValueAt(fila, 0));
    txtCliente.setText(l.getCliente());
    txtConsumo.setText(String.valueOf(l.getConsumo()));
    cmbZona.setSelectedItem(l.getZona());
}

private void btnModificarActionPerformed(java.awt.event.ActionEvent evt) {
    int fila = tblServicios.getSelectedRow();
    if (fila == -1) { mensaje("Seleccioná una fila"); return; }
    Luz l = (Luz) empresa.buscar((int) modelo.getValueAt(fila, 0));
    l.setCliente(txtCliente.getText().trim());
    l.setConsumo(Double.parseDouble(txtConsumo.getText().trim()));   // con su try/catch
    l.setZona(cmbZona.getSelectedItem().toString());
    cargarTabla();
}</pre>
<div class="warn">Usar el número de fila como índice del ArrayList. Si la tabla muestra solo los de Luz, la fila 0 de la tabla no es <code>servicios.get(0)</code>. Buscá siempre por el código.</div>
<div class="warn">No vaciar la tabla antes de recargar (falta <code>setRowCount(0)</code>): cada recarga duplica las filas.</div>`
  },
  {
    id: 'g-p2p-12',
    title: 'Composición vs agregación en código (veterinaria)',
    html: `
<p>“Cada atención médica es parte integral de la veterinaria, la destrucción de la veterinaria implica la destrucción de las atenciones”: eso es <b>composición</b>. En código, <b>la veterinaria crea las atenciones</b>. Nadie de afuera hace <code>new Atencion</code>; se le pasan los datos a la veterinaria.</p>
<pre class="code java">public class Veterinaria {
    private ArrayList&lt;Atencion&gt; atenciones = new ArrayList&lt;&gt;();

    // composición: la Atencion nace adentro
    public void registrarAtencion(LocalDate fecha, int hora, Cliente cliente, ArrayList&lt;Mascota&gt; mascotas) {
        for (Mascota m : mascotas)
            if (!Atencion.horarioPermitido(m, hora))
                throw new IllegalArgumentException(m.getNombre() + " no puede atenderse a las " + hora);
        atenciones.add(new Atencion(fecha, hora, cliente, mascotas));
    }
}

public class Atencion {
    private LocalDate fecha;
    private int hora;
    private Cliente cliente;                 // asociación
    private ArrayList&lt;Mascota&gt; mascotas;     // la/s mascota/s atendidas

    public static boolean horarioPermitido(Mascota m, int hora) {   // método de clase
        if (hora &lt; 8 || hora &gt; 20) return false;
        switch (m.getTamanio()) {
            case "grande":  return !m.getEspecie().equals("perro") || hora &lt; 12;
            case "mediano": return hora &gt;= 13 &amp;&amp; hora &lt;= 17;
            default:        return hora &gt; 17;          // pequeño
        }
    }
}</pre>
<h4>Edad de la mascota a partir de la fecha de nacimiento</h4>
<pre class="code java">public int edad() {
    return java.time.Period.between(fechaNacimiento, java.time.LocalDate.now()).getYears();
}</pre>
<div class="tip">En el diagrama: Veterinaria ◆—— 0..* Atencion (rombo <b>lleno</b>), Atencion —— 1 Cliente, Atencion —— 1..* Mascota.</div>`
  },
  {
    id: 'g-p2p-13',
    title: 'Práctico resuelto: alumnos presencial y online',
    html: `
<p>Enunciado real: nombre y apellido, fecha de ingreso, 3 notas (arreglo). Presencial: asistencia 0–100. Online: entregas completas sí/no. Promocionado si el promedio es ≥ 7, con asistencia ≥ 75 o entregas completas según corresponda. Regular si el promedio es ≥ 4 y, si es presencial, asistencia ≥ 75. Libre en otro caso.</p>
<pre class="code java">public abstract class Alumno {
    private String nombre;
    private LocalDate fechaIngreso;
    private int[] notas = new int[3];

    public Alumno(String nombre, LocalDate fechaIngreso, int[] notas) {
        this.nombre = nombre;
        this.fechaIngreso = fechaIngreso;
        this.notas = notas;
    }

    public double promedio() {
        int suma = 0;
        for (int n : notas) suma += n;
        return suma / 3.0;               // 3.0 para no perder decimales
    }

    public abstract String estado();
    public abstract String modalidad();

    public String getNombre() { return nombre; }

    @Override
    public String toString() {
        return modalidad() + " | " + nombre + " | ingreso " + fechaIngreso
             + " | promedio " + String.format("%.2f", promedio()) + " | " + estado();
    }
}

public class Presencial extends Alumno {
    private int asistencia;     // 0-100
    public Presencial(String n, LocalDate f, int[] notas, int asistencia) {
        super(n, f, notas);
        setAsistencia(asistencia);
    }
    public void setAsistencia(int a) {
        if (a &lt; 0 || a &gt; 100) throw new IllegalArgumentException("Asistencia 0 a 100");
        this.asistencia = a;
    }
    @Override public String estado() {
        if (promedio() &gt;= 7 &amp;&amp; asistencia &gt;= 75) return "Promocionado";
        if (promedio() &gt;= 4 &amp;&amp; asistencia &gt;= 75) return "Regular";
        return "Libre";
    }
    @Override public String modalidad() { return "Presencial"; }
}

public class Online extends Alumno {
    private boolean entregasCompletas;
    public Online(String n, LocalDate f, int[] notas, boolean entregas) {
        super(n, f, notas);
        this.entregasCompletas = entregas;
    }
    public void setEntregasCompletas(boolean e) { this.entregasCompletas = e; }
    @Override public String estado() {
        if (promedio() &gt;= 7 &amp;&amp; entregasCompletas) return "Promocionado";
        if (promedio() &gt;= 4) return "Regular";
        return "Libre";
    }
    @Override public String modalidad() { return "Online"; }
}</pre>
<h4>Buscar por nombre y modificar según corresponda</h4>
<pre class="code java">Alumno a = profesor.buscar(nombre);
if (a == null) { mensaje("No existe"); return; }
if (a instanceof Presencial) {
    ((Presencial) a).setAsistencia(leerEntero("Nueva asistencia:", 0, 100));
} else {
    int r = JOptionPane.showConfirmDialog(null, "¿Entregas completas?");
    ((Online) a).setEntregasCompletas(r == JOptionPane.YES_OPTION);
}</pre>
<div class="exam">“Listado ordenado por modalidad incluyendo estado y promedio”: ordená una copia con <code>Comparator.comparing(Alumno::modalidad)</code> y mostrá el <code>toString()</code> de cada uno.</div>
<div class="warn"><code>suma / 3</code> con enteros da división entera (7 + 8 + 8 = 23, y 23 / 3 = 7). Dividí por <code>3.0</code>.</div>`
  },
  {
    id: 'g-p2p-14',
    title: 'Checklist de entrega y errores típicos',
    html: `
<h3>Antes de entregar</h3>
<ul>
<li>☐ Diagrama de clases con atributos, métodos, visibilidad (<code>-</code> private, <code>+</code> public, <code>#</code> protected), herencia (triángulo) y agregación/composición (rombo).</li>
<li>☐ Todos los atributos <code>private</code> (o <code>protected</code> si una subclase los usa directo).</li>
<li>☐ Código autogenerado con un contador <code>static</code>, y el usuario no lo ingresa.</li>
<li>☐ Superclase <code>abstract</code> con al menos un método abstracto redefinido con <code>@Override</code>.</li>
<li>☐ Un método de cada tipo: constructor (y sobrecargado), get/set, cálculo, static, abstracto/redefinido, sobrecargado, toString.</li>
<li>☐ Cada punto del enunciado en su propio método, accesible desde el menú.</li>
<li>☐ Validaciones: vacíos, números (try/catch), rangos, selección de fila (-1).</li>
<li>☐ El listado muestra <b>todos</b> los datos que pide el enunciado, incluidos los calculados.</li>
<li>☐ El proyecto compila (<kbd>Shift</kbd>+<kbd>F11</kbd>) y arranca con <kbd>F6</kbd>.</li>
</ul>
<h3>Errores típicos y su solución</h3>
<table>
<tr><th>Síntoma</th><th>Causa</th><th>Solución</th></tr>
<tr><td>NumberFormatException al tocar Aceptar</td><td>Campo vacío o con letras</td><td><code>isEmpty()</code> + try/catch antes del parse</td></tr>
<tr><td>El listado sale vacío</td><td>Cada formulario creó su propio contenedor</td><td>Pasar el mismo objeto por el constructor</td></tr>
<tr><td>Filas duplicadas en la tabla</td><td>Falta <code>modelo.setRowCount(0)</code></td><td>Vaciar antes de recargar</td></tr>
<tr><td>ArrayIndexOutOfBounds -1</td><td>No había fila seleccionada</td><td><code>if (fila == -1) return;</code></td></tr>
<tr><td>“constructor X in class X cannot be applied”</td><td>Falta el <code>super(...)</code> con los parámetros del padre</td><td>Primera línea del constructor hijo: <code>super(...)</code></td></tr>
<tr><td>“cannot find symbol getZona()”</td><td>Usás una variable de tipo <code>Servicio</code></td><td><code>instanceof</code> + cast a <code>Luz</code></td></tr>
<tr><td>Se cierra todo al cerrar un form</td><td>EXIT_ON_CLOSE en el hijo</td><td>DISPOSE_ON_CLOSE</td></tr>
<tr><td>Promedio sin decimales</td><td>División entera</td><td>Dividir por <code>3.0</code></td></tr>
<tr><td>Strings que “no coinciden”</td><td>Comparar con <code>==</code></td><td><code>equals</code> / <code>equalsIgnoreCase</code></td></tr>
<tr><td>El constructor no se ejecuta</td><td>Le pusiste <code>void</code></td><td>Los constructores no llevan tipo de retorno</td></tr>
</table>`
  }
]);
