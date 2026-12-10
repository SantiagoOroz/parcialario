/* Diseño Visual y Multimedia · etapas extra */
UTN.addStages('tec-vis', 999, [
{
  id: 'tec-vis-x1', title: 'Contraste y accesibilidad', level: 2,
  lesson: `
<p>Un diseño accesible se puede leer y usar por la mayor cantidad de personas posible, incluso con baja visión o daltonismo. El factor más básico es el <b>contraste</b> entre texto y fondo.</p>
<h3>Ratio de contraste WCAG</h3>
<p>Las pautas WCAG miden el contraste como una razón entre las luminancias relativas (L) del color más claro y el más oscuro:</p>
<p><code>ratio = (L1 + 0,05) / (L2 + 0,05)</code>, con L1 la luminancia mayor. Va de 1:1 (sin contraste) a 21:1 (blanco sobre negro).</p>
<table>
<tr><th>Nivel</th><th>Texto normal</th><th>Texto grande</th></tr>
<tr><td>AA</td><td>4,5:1</td><td>3:1</td></tr>
<tr><td>AAA</td><td>7:1</td><td>4,5:1</td></tr>
</table>
<p>Los componentes de interfaz (bordes de botones, íconos) piden al menos 3:1 en AA.</p>
<h3>Más allá del contraste</h3>
<ul>
<li><b>No dependas solo del color</b>: un error en rojo debe llevar también ícono o texto.</li>
<li>Agregá <b>texto alternativo</b> a las imágenes informativas.</li>
<li>Usá tamaños de fuente legibles y respetá el zoom del usuario.</li>
<li>Mantené un foco visible para quien navega con teclado.</li>
</ul>`,
  exercises: [
    { id:'tec-vis-x1-01', type:'mc', q:`¿Cuál es el contraste mínimo AA para texto normal?`,
      options:[
        {t:`4,5:1`, ok:true, why:`Es el umbral AA para texto normal.`},
        {t:`3:1`, ok:false, why:`Es el mínimo AA para texto grande y componentes.`},
        {t:`2:1`, ok:false, why:`Está por debajo de cualquier nivel exigido.`},
        {t:`21:1`, ok:false, why:`Es el máximo posible (blanco sobre negro), no el mínimo.`}],
      hints:[`Hay un valor para texto normal y otro para texto grande.`],
      explain:`AA pide 4,5:1 en texto normal y 3:1 en texto grande.` },

    { id:'tec-vis-x1-02', type:'tf', q:`Marcá V o F sobre accesibilidad.`,
      statements:[
        {t:`Indicar un error solo con color rojo es suficiente.`, ok:false, why:`Quien no distingue colores no lo percibiría; se suma ícono o texto.`},
        {t:`Las imágenes informativas deben tener texto alternativo.`, ok:true, why:`Los lectores de pantalla lo leen.`},
        {t:`El contraste máximo posible es 21:1.`, ok:true, why:`Blanco sobre negro.`},
        {t:`El texto grande exige más contraste que el texto normal.`, ok:false, why:`Exige menos (3:1 en AA).`}],
      hints:[`El color no puede ser la única señal.`],
      explain:`La accesibilidad combina contraste, alternativas no visuales y diseño legible.` },

    { id:'tec-vis-x1-03', type:'classify', q:`Clasificá cada práctica según favorezca o perjudique la accesibilidad.`,
      cats:[`Favorece`, `Perjudica`],
      items:[
        {t:`Texto gris claro sobre fondo blanco`, c:1, why:`El contraste suele ser insuficiente.`},
        {t:`Texto oscuro sobre fondo claro con ratio de 7:1`, c:0, why:`Cumple incluso AAA.`},
        {t:`Foco visible al navegar con teclado`, c:0, why:`Permite saber dónde estás.`},
        {t:`Imagen con información clave sin descripción`, c:1, why:`No es accesible para lectores de pantalla.`},
        {t:`Ícono más texto en el mensaje de error`, c:0, why:`No depende solo del color.`}],
      hints:[`Preguntate quién podría quedar excluido.`],
      explain:`Contraste adecuado, texto alternativo y señales redundantes mejoran la accesibilidad.` },

    { id:'tec-vis-x1-04', type:'fill', lang:'plain', q:`Completá la fórmula del ratio de contraste.`,
      code:`ratio = (L1 + [[0]]) / (L2 + [[1]])`,
      blanks:[ {a:['0,05','0.05'], hint:'constante'}, {a:['0,05','0.05'], hint:'la misma constante'} ],
      hints:[`Es una constante pequeña que se suma a ambas luminancias.`],
      explain:`WCAG suma 0,05 a ambas luminancias, con L1 mayor que L2.` },

    { id:'tec-vis-x1-05', type:'order', lang:'plain', q:`Ordená los pasos para verificar el contraste de un texto.`,
      lines:[
        `Obtené la luminancia del color más claro y del más oscuro`,
        `Sumá 0,05 a cada una`,
        `Dividí la mayor por la menor`,
        `Compará el resultado con 4,5:1 o 3:1 según el tamaño del texto`],
      distractors:[`Elegí los colores solo porque se ven lindos`],
      hints:[`Primero los datos, al final la comparación.`],
      explain:`Calcular y comparar con el umbral correcto es lo que valida el contraste.` },

    { id:'tec-vis-x1-06', type:'steps',
      q:`Texto sobre fondo blanco (L = 1). Probás dos grises de texto con luminancias L = 0,20 y L = 0,15. Umbral AA texto normal: 4,5.`,
      steps:[
        {q:`Ratio con L2 = 0,20: 1,05 / 0,25`, a:4.2, tol:0.01, unit:':1', explain:`(1 + 0,05) / (0,20 + 0,05) = 1,05 / 0,25 = 4,2.`},
        {q:`¿Pasa AA de texto normal (4,5)?`, choices:['Sí','No'], a:1, explain:`4,2 &lt; 4,5, no alcanza.`},
        {q:`Ratio con L2 = 0,15: 1,05 / 0,20`, a:5.25, tol:0.01, unit:':1', explain:`1,05 / 0,20 = 5,25.`},
        {q:`¿Pasa AA de texto normal?`, choices:['Sí','No'], a:0, explain:`5,25 es mayor o igual que 4,5.`}],
      hints:[`Sumá 0,05 a las dos luminancias.`],
      explain:`Un oscurecimiento chico del gris puede cambiar de no cumplir a cumplir AA.` },

    { id:'tec-vis-x1-07', type:'match', q:`Uní cada nivel con su umbral.`,
      pairs:[
        {l:`AA texto normal`, r:`4,5:1`},
        {l:`AA texto grande`, r:`3:1`},
        {l:`AAA texto normal`, r:`7:1`},
        {l:`Blanco sobre negro`, r:`21:1`}],
      hints:[`AAA es más exigente que AA.`],
      explain:`Conocer estos umbrales permite validar rápido un par de colores.` }
  ]
},
{
  id: 'tec-vis-x2', title: 'Grillas, espaciado y proporciones', level: 2,
  lesson: `
<p>Una buena composición se apoya en una <b>estructura</b>: grillas, espaciado consistente y proporciones conocidas.</p>
<h3>Sistema de 8 pt</h3>
<p>Los tamaños y espacios se definen como múltiplos de 8 (8, 16, 24, 32, 40, 48...). Da ritmo visual y facilita el trabajo entre diseñadores y desarrolladores. A veces se usa 4 pt para ajustes finos.</p>
<h3>Proporciones de imagen</h3>
<table>
<tr><th>Relación</th><th>Uso típico</th><th>Ejemplo</th></tr>
<tr><td>16:9</td><td>Video, pantallas, presentaciones</td><td>1280 x 720</td></tr>
<tr><td>4:3</td><td>Fotos clásicas, algunas presentaciones</td><td>1024 x 768</td></tr>
<tr><td>1:1</td><td>Perfiles, posts cuadrados</td><td>1080 x 1080</td></tr>
</table>
<p>Para calcular una dimensión: <code>alto = ancho x (h / w)</code>. Con 16:9 y ancho 1280: 1280 x 9 / 16 = 720.</p>
<h3>Proporción áurea</h3>
<p>El número áureo (aprox. 1,618) es una relación entre dos medidas en la que la mayor es 1,618 veces la menor. Se usa como guía conceptual para jerarquizar tamaños o dividir espacios, no como regla obligatoria.</p>
<h3>Grillas</h3>
<p>Una grilla de columnas (por ejemplo 12) con márgenes y gutters fijos ordena el contenido y mantiene la alineación entre secciones.</p>`,
  exercises: [
    { id:'tec-vis-x2-01', type:'mc', q:`¿Qué ventaja tiene usar un sistema de espaciado de 8 pt?`,
      options:[
        {t:`Da ritmo y consistencia visual, y facilita la coordinación entre equipos.`, ok:true, why:`Los múltiplos fijos evitan medidas arbitrarias.`},
        {t:`Hace que todas las imágenes sean cuadradas.`, ok:false, why:`No tiene relación con la forma de las imágenes.`},
        {t:`Obliga a usar una sola fuente.`, ok:false, why:`Afecta medidas, no tipografía.`},
        {t:`Reemplaza el uso de grillas.`, ok:false, why:`Se complementa con ellas.`}],
      hints:[`Pensá en consistencia.`],
      explain:`Los múltiplos de 8 generan orden y una base común entre diseño y desarrollo.` },

    { id:'tec-vis-x2-02', type:'tf', q:`Marcá V o F sobre grillas y proporciones.`,
      statements:[
        {t:`16:9 es una proporción habitual para video.`, ok:true, why:`Es el estándar de pantallas y video moderno.`},
        {t:`La proporción áurea es una regla que siempre hay que aplicar.`, ok:false, why:`Es una guía conceptual, no una obligación.`},
        {t:`24 es un valor válido en un sistema de 8 pt.`, ok:true, why:`24 = 8 x 3.`},
        {t:`Una imagen 1:1 tiene el ancho distinto al alto.`, ok:false, why:`1:1 es cuadrada: ancho igual al alto.`}],
      hints:[`Revisá cada proporción.`],
      explain:`Las proporciones son herramientas que se eligen según el soporte y la intención.` },

    { id:'tec-vis-x2-03', type:'classify', q:`Clasificá cada medida según sea múltiplo de 8 o no.`,
      cats:[`Múltiplo de 8`, `No es múltiplo de 8`],
      items:[
        {t:`16 px`, c:0, why:`8 x 2.`},
        {t:`20 px`, c:1, why:`20 / 8 = 2,5.`},
        {t:`40 px`, c:0, why:`8 x 5.`},
        {t:`30 px`, c:1, why:`No es divisible por 8.`},
        {t:`64 px`, c:0, why:`8 x 8.`}],
      hints:[`Dividí por 8.`],
      explain:`Un múltiplo de 8 se obtiene multiplicando 8 por un entero.` },

    { id:'tec-vis-x2-04', type:'fill', lang:'plain', q:`Completá la fórmula de proporciones (relación ancho:alto = w:h).`,
      code:`alto = ancho x ([[0]] / [[1]])`,
      blanks:[ {a:['h'], hint:'parte alta de la relación'}, {a:['w'], hint:'parte ancha de la relación'} ],
      hints:[`En 16:9, w = 16 y h = 9.`],
      explain:`Si la relación es w:h, el alto se obtiene multiplicando el ancho por h/w.` },

    { id:'tec-vis-x2-05', type:'order', lang:'plain', q:`Ordená los pasos para diseñar una pieza con grilla.`,
      lines:[
        `Definí el formato y la proporción (por ejemplo 16:9)`,
        `Establecé la grilla de columnas con márgenes y gutters`,
        `Ubicá los elementos con espaciado en múltiplos de 8`,
        `Revisá alineaciones y jerarquía visual`],
      distractors:[`Colocá los elementos al azar y alineá a ojo`],
      hints:[`Primero el soporte, después la estructura.`],
      explain:`Formato, grilla, espaciado y revisión es un flujo ordenado.` },

    { id:'tec-vis-x2-06', type:'steps',
      q:`Diseñás un banner 16:9, una foto 4:3 y una división áurea (1,618).`,
      steps:[
        {q:`Alto de un banner 16:9 con ancho 1280 px`, a:720, tol:0, unit:'px', explain:`1280 x 9 / 16 = 720.`},
        {q:`Ancho de un banner 16:9 con alto 540 px`, a:960, tol:0, unit:'px', explain:`540 x 16 / 9 = 960.`},
        {q:`Alto de una foto 4:3 con ancho 1024 px`, a:768, tol:0, unit:'px', explain:`1024 x 3 / 4 = 768.`},
        {q:`Si la parte menor mide 100 px, ¿cuánto mide la mayor en proporción áurea (x 1,618)?`, a:161.8, tol:0.1, unit:'px', explain:`100 x 1,618 = 161,8.`}],
      hints:[`Usá la regla de tres con la relación.`],
      explain:`Con la relación de aspecto se calcula cualquier dimensión faltante.` },

    { id:'tec-vis-x2-07', type:'match', q:`Uní cada formato con su uso típico.`,
      pairs:[
        {l:`16:9`, r:`Video y pantallas`},
        {l:`4:3`, r:`Fotos clásicas`},
        {l:`1:1`, r:`Perfiles y posts cuadrados`},
        {l:`Múltiplos de 8`, r:`Espaciado consistente`}],
      hints:[`Cada uno responde a un soporte.`],
      explain:`Elegir proporción y espaciado según el soporte mejora la coherencia.` }
  ]
}
]);
