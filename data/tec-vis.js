/* Diseño Visual y Multimedia */
UTN.addSubject({
  id: 'tec-vis',
  name: 'Diseño Visual y Multimedia',
  short: 'Diseño Visual',
  color: 'tec',
  blurb: 'Color, composición, tipografía, formatos digitales y principios fundamentales de UI/UX.',
  stages: [
{
    id: 'tec-5', title: 'Color, formatos y composición', level: 2,
    lesson: `
<p>Antes de diseñar hay que elegir bien el <b>formato</b> y el <b>modelo de color</b>, según dónde se va a ver la imagen. Una pantalla emite luz y trabaja en <b>RGB</b> (rojo, verde y azul). Una imprenta usa tintas y trabaja en <b>CMYK</b> (cian, magenta, amarillo y negro).</p>
<table>
<tr><th>Formato</th><th>Tipo</th><th>Cuándo usarlo</th></tr>
<tr><td><b>JPG</b></td><td>Mapa de bits, con pérdida</td><td>Fotos para la web; cada guardado pierde calidad</td></tr>
<tr><td><b>PNG</b></td><td>Mapa de bits, sin pérdida</td><td>Logos y capas con transparencia</td></tr>
<tr><td><b>SVG</b></td><td>Vectorial</td><td>Íconos y logos que se escalan sin perder nitidez</td></tr>
</table>
<p>La resolución se mide en <b>píxeles por pulgada</b> (DPI). Para saber cuántos píxeles tiene una imagen impresa, pasá el ancho a pulgadas (1 pulgada = 2,54 cm) y multiplicá por el DPI. Una imagen de 15 cm a 300 DPI tiene unos 1772 píxeles de ancho.</p>
<p>Para componer, la <b>regla de los tercios</b> divide el cuadro en nueve partes y pone el punto importante en una de las intersecciones. Las <b>líneas guía</b> llevan la mirada hacia él. El contraste y el aire alrededor del sujeto ayudan a que la imagen se entienda de un vistazo, y las paletas con pocos colores se leen mejor que las que usan todos a la vez.</p>`,
    exercises: [
      { id:'tec-5-01', type:'mc', multi:false,
        q:'¿Qué ventaja tiene un formato vectorial, como SVG, frente a una imagen de mapa de bits?',
        options:[
          {t:'Escala sin perder calidad, ideal para logos e íconos.', ok:true, why:'Guarda formas matemáticas, no píxeles: se puede agrandar sin que se vea pixelado.'},
          {t:'Guarda más colores que una foto.', ok:false, why:'Los vectoriales no están pensados para fotos con muchos matices.'},
          {t:'Siempre ocupa menos espacio, sin excepción.', ok:false, why:'Depende de la complejidad: una ilustración con miles de detalles puede pesar más.'},
          {t:'No se puede editar con software común.', ok:false, why:'Se edita con programas de dibujo vectorial.'}],
        hints:['Pensá qué guarda el archivo: formas o píxeles.', 'Un logo se imprime en un cartel grande sin perder nitidez.'],
        explain:'Los vectores describen formas con fórmulas, así que escalan sin perder nitidez. Las fotos son mapas de bits y conviene JPG o PNG según el caso.' },

      { id:'tec-5-02', type:'tf', q:'Marcá V o F:',
        statements:[
          {t:'El PNG admite transparencia.', ok:true, why:'Por eso sirve para logos y capas que van sobre fondos distintos.'},
          {t:'El JPG es sin pérdida, así que es ideal para editar y guardar muchas veces.', ok:false, why:'El JPG es con pérdida: cada guardado descarta información. Para trabajar en varias etapas conviene un formato sin pérdida.'},
          {t:'RGB es el modelo pensado para pantallas, y CMYK, para la impresión.', ok:true, why:'Las pantallas emiten luz (RGB) y la imprenta usa tintas (CMYK).'},
          {t:'La regla de los tercios aconseja poner el sujeto siempre en el centro exacto.', ok:false, why:'Propone ubicarlo sobre las intersecciones, a un tercio de los bordes, para dar más tensión a la imagen.'}],
        hints:['Pensá qué formato pierde datos al guardarse.', 'Luz contra tinta.'],
        explain:'PNG sin pérdida y con transparencia; JPG con pérdida. RGB para pantallas y CMYK para impresión. La regla de los tercios evita el centro exacto.' },

      { id:'tec-5-03', type:'steps',
        q:'Resolución de impresión con medidas al azar.',
        gen:(R)=>{
          const r2 = (x) => Math.round(x * 100) / 100;
          const cm = R.pick([10, 15, 20]);
          const dpi = R.pick([150, 300]);
          const px = Math.round(cm / 2.54 * dpi);
          return {
            q: `Vas a imprimir una imagen de ${cm} cm de ancho a ${dpi} DPI.`,
            steps: [
              { q:'¿Cuántos píxeles tiene el ancho de la imagen?', a: px, tol: 1, unit:'px',
                hint:'Pasá los centímetros a pulgadas (1 pulgada = 2,54 cm) y multiplicá por los DPI.',
                explain:`${cm} cm / 2,54 = ${r2(cm / 2.54)} pulgadas × ${dpi} DPI ≈ ${px} píxeles.` },
              { q:'¿Cuánto mide ese ancho en pulgadas?', a: r2(cm / 2.54), tol: 0.01, unit:'in',
                hint:'1 pulgada = 2,54 cm.',
                explain:`${cm} cm / 2,54 = ${r2(cm / 2.54)} pulgadas.` }
            ]
          };
        },
        hints:['Primero pasá los centímetros a pulgadas.', 'Los DPI son píxeles por cada pulgada impresa.'],
        explain:'Los píxeles de la imagen dividen el tamaño impreso: más DPI da más detalle. Una imagen de 300 DPI se ve nítida de cerca, y una de 150 DPI puede bastar para algo que se mira de lejos.' },

      { id:'tec-5-04', type:'match',
        q:'Uní cada concepto con lo que describe.',
        pairs:[
          {l:'Canal alfa', r:'Guarda la transparencia de cada píxel'},
          {l:'Bitrate', r:'Cantidad de datos por segundo de un archivo de audio o video'},
          {l:'Cuadros por segundo (fps)', r:'Cantidad de imágenes que se muestran cada segundo'},
          {l:'Frecuencia de muestreo', r:'Veces por segundo que se mide la onda de audio'}],
        hints:['El canal alfa tiene que ver con lo que se ve o no se ve.', 'Pensá en las unidades: por segundo, en todos los casos.'],
        explain:'El canal alfa es la transparencia. El bitrate mide datos por segundo. Los fps son cuadros por segundo de video. La frecuencia de muestreo, en kHz, es cuántas veces por segundo se mide el audio.' },

      { id:'tec-5-05', type:'classify',
        q:'Clasificá cada caso según el modelo de color que le corresponde.',
        cats:['RGB','CMYK'],
        items:[
          {t:'Pantalla del celular', c:0, why:'Emite luz: mezcla rojo, verde y azul.'},
          {t:'Folleto impreso en offset', c:1, why:'La imprenta mezcla tintas cian, magenta, amarillo y negro.'},
          {t:'Diseño que se publica solo en la web', c:0, why:'Se ve en pantallas, así que se trabaja en RGB.'},
          {t:'Etiqueta de caja de cartón impresa', c:1, why:'Es impresión con tintas: CMYK.'}],
        hints:['Pensá si el color lo emite una pantalla o lo refleja una tinta.', 'Las siglas de CMYK son las tintas de la imprenta.'],
        explain:'Las pantallas emiten luz y se trabajan en RGB. La impresión usa tintas que absorben luz y se trabaja en CMYK. Diseñar en el modelo equivocado cambia el color final.' },

      { id:'tec-5-06', type:'mc', multi:false,
        q:'¿Qué técnica sirve para guiar la mirada hacia el punto principal de una imagen?',
        options:[
          {t:'Centrar todos los elementos sin margen.', ok:false, why:'Lo centrado y lo apretado suele quitar tensión y no dirige la mirada.'},
          {t:'Usar líneas guía y la regla de los tercios.', ok:true, why:'Las líneas y los puntos fuertes ordenan la lectura visual.'},
          {t:'Poner tantos colores como sea posible.', ok:false, why:'Demasiados colores compiten entre sí y confunden.'},
          {t:'Escribir el texto encima de cualquier fondo.', ok:false, why:'Sin contraste el texto no se lee y ensucia la composición.'}],
        hints:['Pensá en líneas que lleven el ojo a un punto.', 'Las dos técnicas de composición más usadas son las líneas guía y los tercios.'],
        explain:'Las líneas guía y la regla de los tercios ordenan la lectura visual. El aire alrededor del sujeto, el contraste y una paleta sobria ayudan a que la imagen se entienda de un vistazo.' }
    ]
  },
  {
    id: 'tec-vis-2',
    title: 'Tipografía, jerarquía y legibilidad',
    level: 1,
    lesson: `
<p>La <b>tipografía</b> no es decoración: es la estructura que permite leer sin fatiga y jerarquizar la información.</p>
<table>
<tr><th>Familia</th><th>Características</th><th>Uso recomendado</th></tr>
<tr><td><b>Serif (con remates)</b></td><td>Trazos terminales que guían el ojo en la línea impresa (ej. Times, Georgia).</td><td>Libros impresos y editoriales extensos.</td></tr>
<tr><td><b>Sans-serif (palo seco)</b></td><td>Sin remates, líneas limpias y geométricas (ej. Helvetica, Inter).</td><td>Pantallas digitales, interfaces y cartelería moderna.</td></tr>
<tr><td><b>Monospace (monoespaciada)</b></td><td>Cada carácter ocupa exactamente el mismo ancho.</td><td>Código fuente, datos tabulares y terminales.</td></tr>
</table>
<p><b>Regla de oro de jerarquía:</b> El ojo debe distinguir de un vistazo el Título, el Subtítulo y el Cuerpo por tamaño, peso (bold) y contraste.</p>`,
    exercises: [
      { id: 'tec-vis-2-01', type: 'match', q: 'Uní cada familia tipográfica con su contexto de uso natural.',
        pairs: [
          { l: 'Monospace (JetBrains Mono, Consolas)', r: 'Lectura y alineación de código fuente' },
          { l: 'Sans-serif (Roboto, Inter)', r: 'Interfaces de usuario en pantallas digitales' },
          { l: 'Serif (Garamond, Merriweather)', r: 'Lectura prolongada en libros impresos' }
        ],
        hints: ['Pensá en los editores de código y en las apps móviles.'],
        explain: 'Monospace alinea columnas de código. Sans-serif es la reina de las pantallas UI. Serif destaca en papel.'
      }
    ]
  }
  ],
  exam: {
    title: 'Autoevaluación de Diseño Visual',
    minutes: 25,
    pick: 8,
    types: ['mc', 'tf', 'match'],
    note: 'Modelos de color, formatos de imagen y tipografía.'
  }
});
UTN.addGuide('tec-vis', [
{
    id: 'tec-g-5',
    title: 'Color, formatos y composición',
    html: `
<p>Antes de diseñar hay que decidir dónde se va a ver el resultado, porque eso define el formato y el modelo de color.</p>
<h3>Modelos de color</h3>
<p>Las pantallas emiten luz y trabajan en <b>RGB</b> (rojo, verde, azul). La impresión usa tintas y trabaja en <b>CMYK</b> (cian, magenta, amarillo y negro). Un diseño pensado para la web y después impreso sin convertir puede cambiar de color.</p>
<h3>Formatos</h3>
<table><thead><tr><th>Formato</th><th>Tipo</th><th>Cuándo usarlo</th></tr></thead><tbody>
<tr><td>JPG</td><td>Mapa de bits, con pérdida</td><td>Fotos para la web</td></tr>
<tr><td>PNG</td><td>Mapa de bits, sin pérdida, con transparencia</td><td>Logos y capas</td></tr>
<tr><td>SVG</td><td>Vectorial</td><td>Íconos y logos que se escalan</td></tr>
</tbody></table>
<h3>Resolución</h3>
<p>Los <b>DPI</b> son píxeles por pulgada. Para el ancho en píxeles, pasá el tamaño a pulgadas (1 pulgada = 2,54 cm) y multiplicá por los DPI.</p>
<h3>Composición</h3>
<p>La <b>regla de los tercios</b> ubica el punto importante sobre una de las intersecciones del cuadro, no en el centro exacto. Las <b>líneas guía</b> llevan la mirada hacia él. El contraste y el aire alrededor del sujeto hacen que se entienda de un vistazo.</p>
<div class="tip">Una paleta con pocos colores bien elegidos se lee mejor que una con todos los colores a la vez.</div>
`
  }
]);
