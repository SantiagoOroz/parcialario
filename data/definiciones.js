/* Definiciones para completar, por materia. Marcas [[respuesta|sinónimo]] = huecos.
   Sin punto y coma en las definiciones (solo se usa en el código de ejemplo). */
const DEF_LESSON =
  '<p>Cada concepto tiene tres ejercicios, de menos a más exigencia:</p>' +
  '<ol><li><b>Pocos huecos:</b> casi toda la definición está a la vista.</li>' +
  '<li><b>Todas las palabras clave ocultas:</b> la estructura de la frase se ve, pero tenés que recordar cada palabra importante.</li>' +
  '<li><b>Con tus palabras:</b> escribís la definición entera, como en el parcial. La IA corrige la idea, no la redacción.</li></ol>' +
  '<div class="tip">Una respuesta con nota 9 o más cuenta como correcta y no te manda a repasar.</div>' +
  '<div class="tip">Repetí cada día un poco. Diez minutos diarios sirven más que una hora la noche antes del parcial.</div>' +
  '<div class="tip">Cuando ya hiciste todas las definiciones, usá el botón "Saltar solo a las libres" para evaluarte con el nivel más difícil.</div>';

UTN.defineStage('p2t', {
  id: 'p2t-def',
  title: 'Definiciones para memorizar',
  lesson: DEF_LESSON,
  items: [
    { c: 'Clase', d: 'Molde que define los [[atributos]] y [[métodos]] comunes de un tipo de [[objeto]]. Se declara con la palabra [[class]].', e: 'public class Alumno { ... }' },
    { c: 'Objeto', d: 'Instancia de una [[clase]], [[creada]] con [[new]], que tiene sus propios valores de [[atributos]].', e: 'Alumno a = new Alumno();' },
    { c: 'Atributo', d: '[[variable]] que se declara en una [[clase]] para guardar una [[característica]] del objeto, con un [[valor]] propio.', e: 'private String nombre;' },
    { c: 'Método', d: 'Bloque de código de una [[clase]] que define una [[acción]] que puede realizar el objeto. Puede recibir [[parámetros]] y devolver un [[valor]].', e: 'public float promedio() { ... }' },
    { c: 'Mensaje', d: '[[Pedido|Solicitud]] que un objeto hace a otro para que [[ejecute]] uno de sus [[métodos]].', e: 'alumno.promedio()' },
    { c: 'Constructor', d: 'Método que se ejecuta al crear un [[objeto]] con [[new]]. Tiene el mismo [[nombre]] que la [[clase]] y no tiene [[tipo de retorno]].', e: 'public Alumno(String nombre) { ... }' },
    { c: 'Encapsulamiento', d: '[[Ocultar]] los [[atributos]] con el modificador [[private]] y permitir su [[acceso]] solo mediante [[métodos]], como get y set.', e: 'private int nota1;' },
    { c: 'Herencia', d: 'Mecanismo por el que una [[clase derivada|subclase]] incorpora los [[atributos]] y [[métodos]] de una [[clase base|superclase]], y puede agregar los suyos. Se declara con la palabra [[extends]].', e: 'public class Alumno extends Persona { ... }' },
    { c: 'Polimorfismo', d: 'Capacidad de un mismo [[mensaje|método]] de [[comportarse]] de forma [[distinta]] según el [[objeto]] que lo recibe.', e: 'figura.area()' },
    { c: 'Abstracción', d: 'Considerar solo lo [[esencial]] de un objeto, dejando de lado los [[detalles]] que no importan para el [[problema]].', e: 'Triángulo: 3 lados' },
    { c: 'Static', d: 'Miembro que pertenece a la [[clase]] y no a cada [[objeto]], con una [[única]] copia [[compartida]]. Se declara con el modificador [[static]].', e: 'private static int maxLegajo = 0;' },
    { c: 'Programación orientada a objetos', d: 'Paradigma que organiza el programa en [[objetos]] que combinan [[datos]] y [[comportamiento]]. Sus cuatro pilares son la [[abstracción]], el [[encapsulamiento]], la [[herencia]] y el [[polimorfismo]].', e: 'Alumno a = new Alumno();' },
    { c: 'Tipo primitivo', d: 'Tipo de dato [[básico]] que guarda su [[valor]] directamente en la variable. Son [[int]], [[double]], [[char]], [[boolean]], entre otros.', e: 'int legajo = 1;' },
    { c: 'Tipo referenciado', d: 'Tipo de dato cuya [[variable]] guarda una [[referencia]] al [[objeto]] y no su [[valor]], como [[String]] o una clase propia.', e: 'String s = "hola";' },
    { c: 'Conversión de tipos', d: 'Cambio del [[tipo]] de un valor, escribiendo el nuevo tipo entre [[paréntesis]]. Al convertir un [[double]] a un [[int]] se descarta la parte decimal.', e: 'int x = (int) 7.9; // x vale 7' },
    { c: 'Ciclo de vida de un objeto', d: 'Tiene tres etapas. Primero se [[crea]] con [[new]], que reserva [[memoria]] y ejecuta el [[constructor]]. Después se [[usa]] mientras tenga al menos una [[referencia]]. Por último, cuando ya no tiene ninguna, el recolector de basura lo [[elimina]].', e: 'Alumno a = new Alumno(); a = null;' },
    { c: 'ArrayList', d: 'Colección de Java que guarda [[objetos]] de un tipo indicado con [[genéricos]] y cambia de [[tamaño]] sola. Los elementos se agregan con [[add]].', e: 'ArrayList<Alumno> lista = new ArrayList<>();' },
    { c: 'Arreglo', d: 'Estructura que guarda una cantidad [[fija]] de [[elementos]] del mismo tipo, a los que se accede por [[índice]] desde cero. Su largo se consulta con [[length]].', e: 'int[] notas = new int[5];' },
    { c: 'Colección', d: 'Estructura [[dinámica]] de Java que puede [[crecer]] o achicarse, a diferencia del [[arreglo]]. Su cantidad se consulta con [[size]].', e: 'lista.size()' },
    { c: 'Enumeración', d: 'Tipo que define un conjunto [[cerrado]] de [[constantes]] con [[nombre]]. Se declara con la palabra [[enum]].', e: 'enum Zona { RESIDENCIAL, COMERCIAL }' },
    { c: 'Clase abstracta', d: 'Clase que no puede [[instanciarse]] y sirve como [[base]] de otras clases. Puede tener métodos [[abstractos]], sin [[cuerpo]], que cada subclase debe [[implementar]].', e: 'public abstract class Figura { ... }' },
    { c: 'Interfaz', d: 'Contrato que define [[métodos]] que una clase debe cumplir, declarado con la palabra [[interface]]. Una clase puede [[implements|implementar]] varias [[interfaces]], pero heredar de una sola [[superclase]].', e: 'public interface Dibujable {\n    void dibujar();\n}\n\npublic class Circulo implements Dibujable {\n    @Override\n    public void dibujar() { ... }\n}' },
    { c: 'Sobrecarga', d: 'Definir varios métodos con el mismo [[nombre]] en una clase, cambiando la [[cantidad]] o el [[tipo]] de sus [[parámetros]].', e: 'suma(int a, int b) y suma(double a, double b)' },
    { c: 'Redefinición de métodos', d: 'Escribir en la [[subclase]] un método con la misma [[firma]] que uno de la superclase, para cambiar su [[comportamiento]]. Se indica con la anotación [[@Override]].', e: '@Override public String toString() { ... }' },
    { c: 'this', d: 'Referencia al [[objeto]] actual, que se usa para distinguir un [[atributo]] de un [[parámetro]] con el mismo [[nombre]].', e: 'this.nombre = nombre;' },
    { c: 'super', d: 'Referencia a la [[superclase]] del objeto actual, que se usa para [[llamar]] al [[constructor]] de la clase base o a un método [[redefinido]].', e: 'super(nombre);' },
    { c: 'Niveles de encapsulamiento', d: 'Modificadores que definen desde dónde se puede usar un [[miembro]]. [[private]] solo dentro de la clase, [[default]] dentro del [[paquete]], [[protected]] también en las subclases y [[public]] desde cualquier lugar.', e: 'private int nota1;' },
    { c: 'Asociación', d: 'Relación en la que una clase [[usa|conoce]] a otra sin que una sea [[parte]] de la otra. Se dibuja con una [[línea]] simple.', e: 'Estudiante usa Portaminas' },
    { c: 'Agregación', d: 'Relación "tiene un" en la que el [[todo]] agrupa a sus [[partes]], que pueden [[existir]] sin él. Se dibuja con un rombo [[vacío]].', e: 'Institución tiene Alumnos' },
    { c: 'Composición', d: 'Relación "tiene un" fuerte en la que el [[todo]] [[crea]] a sus [[partes]], que [[dejan de existir]] si el todo se [[destruye]]. Se dibuja con un rombo [[lleno]].', e: 'Panal crea sus Abejas' },
    { c: 'Excepción', d: 'Evento que [[interrumpe]] el flujo normal del programa. Se controla con [[try]], [[catch]] y [[finally]], y se lanza con [[throw]].', e: 'try { ... } catch (ArithmeticException e) { ... }' },
    { c: 'Componente', d: 'Elemento [[visual]] de la interfaz, como un botón o una [[etiqueta]], que se ubica dentro de un [[contenedor]] como un JFrame o un JPanel.', e: 'JButton btnAceptar' },
    { c: 'Evento', d: 'Suceso de la interfaz, como un [[clic]], que [[ejecuta]] un código. El componente que lo genera es la [[fuente]], el objeto que escucha es el [[oyente|listener]] y el método que responde es el [[manejador]].', e: 'btnAceptarActionPerformed(...)' },
    { c: 'JTable', d: 'Componente que muestra datos en [[filas]] y [[columnas]], cargados desde un [[modelo]] como el DefaultTableModel. Las filas se agregan con [[addRow]].', e: 'modelo.addRow(new Object[]{legajo, nombre});' },
    { c: 'Servicio web', d: 'Forma de comunicar aplicaciones por la [[red]] mediante [[HTTP]], con [[recursos]] a los que se accede con verbos como GET. El estilo [[REST]] intercambia datos en formato [[JSON]].', e: 'GET /alumnos/1' }
  ]
});

UTN.defineStage('bd', {
  id: 'bd-def',
  title: 'Definiciones para memorizar',
  lesson: DEF_LESSON,
  items: [
    { c: 'Entidad', d: 'Objeto o cosa del [[mundo real]] que puede [[distinguirse]] de otros y sobre el que se guarda [[información]].', e: 'PROFESOR, CURSO' },
    { c: 'Atributo', d: 'Propiedad de una [[entidad]] que se quiere [[almacenar]]. Pasa a ser una [[columna]] de la [[tabla]].', e: 'nombre, especialidad' },
    { c: 'Clave primaria', d: 'Atributo o conjunto de atributos que [[identifica]] de forma [[única]] a cada [[fila]] de una tabla. No puede [[repetirse]] ni quedar [[nula]].', e: 'id_profesor' },
    { c: 'Clave foránea', d: 'Atributo de una tabla que [[referencia]] la [[clave primaria]] de [[otra tabla]] para [[conectarlas]].', e: 'id_profesor en CURSO' },
    { c: 'Relación', d: '[[Asociación]] entre [[entidades]] que representa cómo [[interactúan]]. Se dibuja con un [[rombo]].', e: 'PROFESOR dicta CURSO' },
    { c: 'Cardinalidad', d: 'Cantidad [[máxima]] de [[entidades]] de un lado que pueden [[asociarse]] con [[cuántas]] del otro lado.', e: '1:N, N:M' },
    { c: 'Participación total', d: 'Condición por la que [[todas]] las entidades de un conjunto [[deben]] participar en la [[relación]]. Es [[obligatoria]] y se dibuja con [[doble línea]].', e: 'todo CURSO tiene profesor' },
    { c: 'Entidad débil', d: 'Entidad que no puede [[identificarse]] por sí [[sola]] y necesita de una entidad [[propietaria]] para [[existir]].', e: 'EJEMPLAR de un LIBRO' }
  ]
});

UTN.defineStage('pye', {
  id: 'pye-def',
  title: 'Definiciones para memorizar',
  lesson: DEF_LESSON,
  items: [
    { c: 'Población', d: 'Conjunto [[completo]] de [[elementos]] con una [[característica]] en común, sobre los que se quiere [[estudiar]] algo.', e: 'todos los alumnos de la carrera' },
    { c: 'Muestra', d: '[[Subconjunto]] de la población, [[elegido]] para [[estudiar]] sus características y sacar [[conclusiones]] sobre el total.', e: '100 alumnos de un total de 1250' },
    { c: 'Variable cualitativa', d: 'Característica que se [[expresa]] con [[categorías]] y no con [[números]] [[medibles]].', e: 'color de ojos' },
    { c: 'Variable discreta', d: 'Variable cuantitativa que [[toma]] [[valores]] numéricos [[contables]], generalmente [[enteros]].', e: 'cantidad de hijos' },
    { c: 'Frecuencia absoluta', d: '[[Cantidad]] de [[veces]] que se [[repite]] un [[valor]] o una [[clase]] dentro de un [[conjunto]] de datos.', e: 'f = 3' },
    { c: 'Media aritmética', d: '[[Suma]] de todos los [[datos]] [[dividida]] por la [[cantidad]] de datos.', e: '(2 + 4 + 6) / 3 = 4' },
    { c: 'Mediana', d: 'Valor que [[divide]] a los datos [[ordenados]] en dos [[mitades]] con la misma cantidad de datos.', e: 'en 5, 6, 8, 9, 10 la mediana es 8' },
    { c: 'Moda', d: 'Valor que más se [[repite]] en un [[conjunto]] de datos.', e: 'en 2, 3, 3, 5 la moda es 3' },
    { c: 'Desvío estándar', d: '[[Raíz]] cuadrada de la [[varianza]] que mide cuánto se [[dispersan]] los [[datos]] respecto de la [[media]].', e: 'σ = √varianza' }
  ]
});
