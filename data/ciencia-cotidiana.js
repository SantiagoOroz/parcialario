/* Ciencia cotidiana: química y física que se usan en casa (limpieza segura, fuego, calor, presión y electricidad doméstica). */
UTN.addStages('cn-quim', 999, [
  {
    id: 'quim-x3', title: 'Química en casa: limpieza, mezclas peligrosas y fuego', level: 1, req: [],
    lesson: `
<p>Los productos de limpieza son química concentrada. Usados solos y como dice la etiqueta, son seguros; <b>mezclados</b>, algunos producen gases tóxicos.</p>
<h3>Mezclas que nunca hay que hacer</h3>
<table>
<tr><th>Mezcla</th><th>Qué se forma</th></tr>
<tr><td>Lavandina (hipoclorito de sodio) + ácidos (vinagre, antisarro, desincrustantes)</td><td><b>Cloro gaseoso</b>: irrita ojos y pulmones, puede ser grave en un baño cerrado</td></tr>
<tr><td>Lavandina + amoníaco (algunos limpiavidrios)</td><td><b>Cloraminas</b>, gases tóxicos</td></tr>
<tr><td>Lavandina + alcohol</td><td>Cloroformo y otros compuestos clorados tóxicos</td></tr>
</table>
<ul>
<li>La lavandina se diluye en <b>agua fría</b> y se prepara en el momento (se degrada con el calor y con el tiempo). Seguí la etiqueta: por ejemplo, para desinfectar superficies se usan unos 10 ml de lavandina común (de 55 g de cloro por litro) en 1 litro de agua.</li>
<li><b>Bicarbonato + vinagre</b> hace mucha espuma, pero es una base y un ácido que se <b>neutralizan</b>: lo que queda limpia menos que cada uno por separado.</li>
<li>La <b>soda cáustica</b> (destapacañerías) es muy corrosiva y al disolverse se calienta mucho: siempre se agrega el producto <b>sobre el agua</b>, de a poco, nunca agua sobre la soda (ni sobre un ácido concentrado), con guantes y anteojos.</li>
<li>Guardá todo en su <b>envase original</b>, nunca en botellas de bebida, y fuera del alcance de los chicos.</li>
<li>Si alguien traga un producto: <b>no provoques el vómito</b> (un corrosivo quema de nuevo al subir), tené a mano el envase y llamá al <b>Centro Nacional de Intoxicaciones (0800-333-0160)</b> o a emergencias.</li>
</ul>
<h3>Óxido</h3>
<p>El hierro se oxida al reaccionar con <b>oxígeno y agua</b>; la <b>sal</b> acelera mucho el proceso (zonas costeras, sal en rutas con hielo). Se previene con pintura, galvanizado o manteniendo seco.</p>
<h3>Fuego</h3>
<p>Para que haya fuego hacen falta tres cosas: <b>combustible</b>, <b>oxígeno</b> y <b>calor</b> (triángulo del fuego). Para apagarlo, sacás uno de los tres.</p>
<table>
<tr><th>Clase</th><th>Qué arde</th></tr>
<tr><td>A</td><td>Sólidos: madera, papel, tela</td></tr>
<tr><td>B</td><td>Líquidos y gases inflamables: nafta, alcohol, gas</td></tr>
<tr><td>C</td><td>Equipos eléctricos con corriente</td></tr>
<tr><td>D</td><td>Metales combustibles (magnesio, sodio)</td></tr>
<tr><td>K</td><td>Aceites y grasas de cocina</td></tr>
</table>
<p>El matafuego de <b>polvo ABC</b> sirve para las clases A, B y C, los más comunes en casas y autos. <b>Aceite en llamas</b>: nunca agua (se vaporiza de golpe y proyecta aceite encendido); cortá el calor si podés hacerlo sin riesgo y tapá la sartén con una tapa o placa, sin moverla, hasta que se enfríe.</p>`,
    exercises: [
      { id: 'qx3-01', type: 'classify', q: '¿Se puede usar así o es una mezcla peligrosa?', cats: ['Peligroso: no mezclar', 'Se puede usar'],
        items: [
          { t: 'Lavandina + vinagre', c: 0, why: 'El ácido libera cloro gaseoso.' },
          { t: 'Lavandina + limpiavidrios con amoníaco', c: 0, why: 'Forma cloraminas tóxicas.' },
          { t: 'Lavandina diluida en agua fría', c: 1, why: 'Es la forma correcta de usarla.' },
          { t: 'Lavandina + alcohol', c: 0, why: 'Forma compuestos clorados tóxicos.' },
          { t: 'Detergente + agua', c: 1, why: 'Uso normal.' },
          { t: 'Lavandina + antisarro para el baño', c: 0, why: 'Los antisarro suelen ser ácidos: liberan cloro.' }
        ],
        explain: 'Regla simple: la lavandina, sola y con agua. Nunca la combines con otro producto.' },
      { id: 'qx3-02', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'Bicarbonato y vinagre juntos limpian mejor que por separado.', ok: false, why: 'Se neutralizan: la espuma es CO₂ y queda agua con una sal.' },
          { t: 'Se puede guardar lavandina en una botella de gaseosa bien rotulada.', ok: false, why: 'Alguien puede confundirla y tomarla: siempre en el envase original.' },
          { t: 'Al disolver soda cáustica, se agrega el producto sobre el agua y no al revés.', ok: true, why: 'Así el calor se reparte y no salpica corrosivo hirviendo.' },
          { t: 'La sal acelera la oxidación del hierro.', ok: true, why: 'Por eso los autos se oxidan más cerca del mar o con rutas saladas.' }
        ],
        explain: 'Muchas intoxicaciones domésticas vienen de mezclas "caseras" y envases equivocados.' },
      { id: 'qx3-03', type: 'mc', q: 'Un chico tomó un trago de un destapacañerías. ¿Qué hacés?',
        options: [
          { t: 'No provoco el vómito, busco el envase y llamo al Centro Nacional de Intoxicaciones (0800-333-0160) o a emergencias.', ok: true, why: 'Te indican qué hacer según el producto exacto.' },
          { t: 'Le hago vomitar enseguida.', ok: false, why: 'Un corrosivo vuelve a quemar el esófago al subir.' },
          { t: 'Le doy vinagre para neutralizar.', ok: false, why: 'La reacción genera calor y puede empeorar las lesiones.' },
          { t: 'Espero a ver si tiene síntomas.', ok: false, why: 'Los corrosivos pueden causar daño grave aunque al principio no parezca.' }
        ],
        explain: 'Agendá hoy el 0800-333-0160: atienden las 24 horas.' },
      { id: 'qx3-04', type: 'match', q: 'Uní cada clase de fuego con lo que arde.',
        pairs: [
          { l: 'Clase A', r: 'Madera, papel, tela' },
          { l: 'Clase B', r: 'Nafta, alcohol, gas' },
          { l: 'Clase C', r: 'Equipos eléctricos con corriente' },
          { l: 'Clase D', r: 'Metales como el magnesio' },
          { l: 'Clase K', r: 'Aceite de cocina' }
        ],
        explain: 'El matafuego ABC cubre las tres clases más comunes; para la K, en cocinas profesionales se usan matafuegos clase K.' },
      { id: 'qx3-05', type: 'mc', q: 'Se prende fuego el aceite de una sartén. ¿Qué hacés?',
        options: [
          { t: 'Corto el calor si puedo hacerlo sin riesgo y tapo la sartén con una tapa, sin moverla.', ok: true, why: 'Sin oxígeno, el fuego se apaga.' },
          { t: 'Le tiro un vaso de agua.', ok: false, why: 'El agua se vaporiza de golpe y proyecta aceite en llamas: es muy peligroso.' },
          { t: 'La llevo corriendo hasta la pileta.', ok: false, why: 'Podés derramar aceite encendido y quemarte.' },
          { t: 'Soplo fuerte.', ok: false, why: 'Le das más oxígeno.' }
        ],
        explain: 'Agua sobre aceite en llamas es uno de los accidentes domésticos más graves.' },
      { id: 'qx3-06', type: 'classify', q: '¿Qué lado del triángulo del fuego elimina cada acción?', cats: ['Combustible', 'Oxígeno', 'Calor'],
        items: [
          { t: 'Tapar una sartén en llamas', c: 1, why: 'Sin aire, no hay combustión.' },
          { t: 'Cerrar la llave del gas que alimenta la llama', c: 0, why: 'Sin combustible, se apaga.' },
          { t: 'Echar agua sobre una fogata de leña', c: 2, why: 'El agua enfría por debajo de la temperatura de combustión.' },
          { t: 'Abrir un cortafuego en un incendio forestal', c: 0, why: 'Se quita vegetación que podría arder.' },
          { t: 'Envolver con una manta a una persona con la ropa prendida', c: 1, why: 'Ahoga el fuego.' }
        ],
        explain: 'Todo método de extinción saca alguno de los tres lados del triángulo.' }
    ]
  }
]);

UTN.addStages('cn-fis', 999, [
  {
    id: 'fis-x3', title: 'Calor, temperatura y presión en la vida diaria', level: 2, req: [],
    lesson: `
<h3>Calor y temperatura</h3>
<p>La <b>temperatura</b> mide qué tan agitadas están las partículas (°C, K). El <b>calor</b> es energía que pasa de un cuerpo más caliente a uno más frío (joules). Un balde de agua tibia tiene más energía térmica total que una taza hirviendo, aunque tenga menos temperatura.</p>
<table>
<tr><th>Forma</th><th>Cómo pasa el calor</th><th>Ejemplo</th></tr>
<tr><td><b>Conducción</b></td><td>Por contacto, dentro de un material</td><td>El mango metálico de una olla se calienta</td></tr>
<tr><td><b>Convección</b></td><td>Un fluido caliente se mueve y transporta el calor</td><td>El aire caliente de la estufa sube</td></tr>
<tr><td><b>Radiación</b></td><td>Ondas electromagnéticas, sin necesidad de materia</td><td>El calor del Sol o de un hogar a leña en la cara</td></tr>
</table>
<p><b>Aislar</b> es frenar esas tres vías: aire quieto (doble vidrio, telgopor, lana), burletes contra las corrientes y superficies que reflejan la radiación.</p>
<h3>Calentar agua cuesta mucha energía</h3>
<p>Q = m · c · ΔT. El agua tiene un calor específico alto: <b>4,18 J/(g·°C)</b>. Calentar 1 litro de 20 °C a 100 °C requiere 1000 · 4,18 · 80 ≈ <b>334 kJ</b>; una pava eléctrica de 2000 W lo haría en unos 167 s si no hubiera pérdidas. Por eso los mares moderan el clima: las ciudades costeras tienen menos diferencia entre invierno y verano.</p>
<h3>Presión</h3>
<p><b>Presión = fuerza ÷ superficie</b> (pascales, Pa). Repartir el peso en más superficie baja la presión: por eso las raquetas de nieve evitan que te hundas.</p>
<ul>
<li>La presión atmosférica es de unos <b>1013 hPa</b> al nivel del mar y <b>baja con la altura</b>. Con menos presión, el agua hierve a menor temperatura: a unos 3.500 m, cerca de 88–90 °C, y los alimentos tardan más en cocinarse.</li>
<li>La <b>olla a presión</b> hace lo contrario: al subir la presión, el agua hierve a unos 120 °C y cocina más rápido.</li>
<li>Bajo el agua, la presión aumenta <b>1 atmósfera cada 10 m</b> de profundidad.</li>
<li><b>Principio de Arquímedes</b>: un cuerpo sumergido recibe un empuje hacia arriba igual al peso del agua que desplaza. Un barco de acero flota porque su forma hueca desplaza mucha agua.</li>
</ul>`,
    exercises: [
      { id: 'fx3-01', type: 'classify', q: '¿Conducción, convección o radiación?', cats: ['Conducción', 'Convección', 'Radiación'],
        items: [
          { t: 'Se te calienta la mano al agarrar una cuchara metálica dentro del guiso', c: 0, why: 'El calor pasa por el metal.' },
          { t: 'El aire caliente de la estufa sube y calienta el techo primero', c: 1, why: 'El aire se mueve llevando el calor.' },
          { t: 'Sentís el calor del Sol en la cara en un día frío', c: 2, why: 'Llega por radiación a través del espacio.' },
          { t: 'El agua de la olla circula: sube la del fondo y baja la de arriba', c: 1, why: 'Corrientes de convección.' },
          { t: 'Sentís el calor de un hogar a leña a dos metros', c: 2, why: 'Radiación infrarroja.' },
          { t: 'Pisás descalzo una baldosa fría y sentís frío', c: 0, why: 'Tu pie le cede calor por contacto.' }
        ],
        explain: 'En casi todos los casos reales actúan las tres a la vez, pero una suele dominar.' },
      { id: 'fx3-02', type: 'steps', q: 'Calentás <b>1 litro</b> de agua (1000 g) de <b>20 °C a 80 °C</b> para el mate, con una pava eléctrica de <b>2000 W</b>. c = 4,18 J/(g·°C).',
        steps: [
          { q: 'Calor necesario (Q = m·c·ΔT)', a: 250800, unit: 'J', explain: '1000 · 4,18 · 60 = 250.800 J ≈ 251 kJ.' },
          { q: 'Tiempo mínimo, sin pérdidas (Q ÷ potencia), con un decimal', a: 125.4, tol: 0.2, unit: 's', explain: '250.800 J ÷ 2000 W = 125,4 s: algo más de 2 minutos.' }
        ],
        explain: 'En la práctica tarda un poco más, porque parte del calor se pierde. No hervir el agua para el mate ahorra energía y tiempo.' },
      { id: 'fx3-03', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'Calor y temperatura son lo mismo.', ok: false, why: 'La temperatura mide la agitación; el calor es energía que se transfiere.' },
          { t: 'A 3.500 m de altura el agua hierve a menos de 100 °C.', ok: true, why: 'La presión atmosférica es menor.' },
          { t: 'La olla a presión cocina más rápido porque el agua hierve a más temperatura.', ok: true, why: 'Alrededor de 120 °C.' },
          { t: 'Las ciudades costeras suelen tener menos diferencia de temperatura entre estaciones.', ok: true, why: 'El agua absorbe y libera mucho calor lentamente.' }
        ],
        explain: 'Por eso en la Puna se recomienda olla a presión para cocinar legumbres y carnes.' },
      { id: 'fx3-04', type: 'steps', q: 'Una persona de <b>80 kg</b> camina sobre nieve (g = 9,8 m/s²).',
        steps: [
          { q: 'Peso (fuerza)', a: 784, unit: 'N', explain: '80 · 9,8 = 784 N.' },
          { q: 'Presión con botas que apoyan 0,05 m² en total', a: 15680, unit: 'Pa', explain: '784 ÷ 0,05 = 15.680 Pa.' },
          { q: 'Presión con raquetas de nieve que apoyan 0,25 m²', a: 3136, unit: 'Pa', explain: '784 ÷ 0,25 = 3.136 Pa.' },
          { q: '¿Cuántas veces menos presión hacen las raquetas?', a: 5, unit: 'veces', explain: '15.680 ÷ 3.136 = 5.' }
        ],
        explain: 'Misma fuerza en más superficie = menos presión. El mismo principio explica por qué un taco aguja marca el piso.' },
      { id: 'fx3-05', type: 'steps', q: 'Un buzo baja en el mar. En la superficie la presión es de <b>1 atm</b>.',
        steps: [
          { q: 'Presión total a 20 m de profundidad', a: 3, unit: 'atm', explain: '1 atm del aire + 2 atm por los 20 m de agua.' },
          { q: 'Presión total a 30 m', a: 4, unit: 'atm', explain: '1 + 3 = 4 atm.' },
          { q: 'Un globo con 6 L de aire en la superficie, ¿qué volumen tiene a 20 m? (a temperatura constante, P·V = constante)', a: 2, unit: 'L', explain: '6 L · 1 atm = V · 3 atm → V = 2 L.' }
        ],
        explain: 'Al subir pasa lo contrario: el aire se expande. Por eso un buzo nunca debe aguantar la respiración mientras asciende.' },
      { id: 'fx3-06', type: 'mc', q: '¿Por qué flota un barco de acero si el acero es mucho más denso que el agua?',
        options: [
          { t: 'Porque su forma hueca desplaza un volumen de agua cuyo peso iguala el peso del barco (principio de Arquímedes).', ok: true, why: 'El empuje equilibra el peso.' },
          { t: 'Porque el acero del barco es más liviano que el común.', ok: false, why: 'Es acero normal.' },
          { t: 'Porque el agua salada lo sostiene siempre, sin importar la forma.', ok: false, why: 'Un bloque macizo de acero se hunde igual en agua salada.' },
          { t: 'Por el movimiento de los motores.', ok: false, why: 'Un barco amarrado también flota.' }
        ],
        explain: 'Si se inunda el casco, desplaza menos agua de la que necesita y se hunde.' }
    ]
  },
  {
    id: 'fis-x4', title: 'Electricidad en casa: consumo, factura y seguridad', level: 1, req: [],
    lesson: `
<p>En Argentina la red domiciliaria es de <b>220 V</b> y <b>50 Hz</b>.</p>
<h3>Potencia, corriente y energía</h3>
<ul>
<li><b>Potencia</b> (W) = tensión (V) × corriente (A). Una estufa de 2000 W toma 2000 ÷ 220 ≈ <b>9,1 A</b>.</li>
<li><b>Energía</b> (kWh) = potencia (kW) × horas de uso. La factura cobra los <b>kWh</b> consumidos. Una estufa de 2 kW encendida 5 horas consume 10 kWh.</li>
<li>Una lámpara <b>LED de unos 9 W</b> ilumina más o menos como una incandescente de 60 W.</li>
<li>El <b>stand-by</b> (aparatos "apagados" con lucecita) consume todo el día: 5 W durante un mes son 3,6 kWh por aparato.</li>
</ul>
<h3>Sobrecarga</h3>
<p>Cada cable, enchufe, zapatilla o alargue soporta una corriente máxima (por ejemplo, 10 A). Si conectás de más, los cables se recalientan: es una causa frecuente de incendios. Los aparatos que calientan (estufas, caloventores, hornos, pavas) son los que más corriente toman.</p>
<h3>Las protecciones del tablero</h3>
<table>
<tr><th>Dispositivo</th><th>Protege</th><th>Cómo</th></tr>
<tr><td><b>Interruptor diferencial</b> (disyuntor)</td><td>A las <b>personas</b></td><td>Corta si detecta una fuga de corriente a tierra (en casas, de 30 mA), por ejemplo a través de alguien que toca un cable. Tiene un botón de prueba "T" para verificarlo cada tanto.</td></tr>
<tr><td><b>Llave térmica</b> (termomagnética)</td><td>A la <b>instalación</b></td><td>Corta ante sobrecargas y cortocircuitos, antes de que los cables se recalienten.</td></tr>
<tr><td><b>Puesta a tierra</b> (cable verde y amarillo)</td><td>A las personas, junto con el diferencial</td><td>Lleva a tierra la corriente si la carcasa metálica de un aparato queda electrificada.</td></tr>
</table>
<p>Uno no reemplaza al otro: hacen falta los dos y la puesta a tierra. Si una térmica salta seguido, <b>no la cambies por una más grande</b>: el problema es la carga o la instalación. Los trabajos eléctricos los hace un <b>electricista matriculado</b>.</p>
<h3>Ante una electrocución</h3>
<p><b>Primero cortá la corriente</b> desde el tablero. Si no podés, separá a la persona con un objeto seco que no conduzca (madera, plástico), nunca con las manos. Después, como en cualquier emergencia: ver si responde y respira, llamar y, si no respira, RCP.</p>`,
    exercises: [
      { id: 'fx4-01', type: 'steps', q: 'Usás una estufa eléctrica de <b>2000 W</b> durante <b>5 horas por día</b>, <b>30 días</b>. Supongamos que el kWh cuesta <b>$150</b>.',
        steps: [
          { q: 'Energía consumida por día', a: 10, unit: 'kWh', explain: '2 kW · 5 h = 10 kWh.' },
          { q: 'Energía consumida en el mes', a: 300, unit: 'kWh', explain: '10 · 30 = 300 kWh.' },
          { q: 'Costo del mes con ese precio supuesto', a: 45000, unit: '$', explain: '300 · 150 = $45.000.' }
        ],
        explain: 'Para estimar cualquier consumo: potencia en kW × horas × días. Las estufas eléctricas suelen ser lo que más pesa en la factura de invierno.' },
      { id: 'fx4-02', type: 'steps', q: 'Querés enchufar dos estufas de <b>2000 W</b> en una zapatilla que soporta <b>10 A</b> (red de 220 V).',
        steps: [
          { q: 'Corriente de una estufa (P ÷ V), con dos decimales', a: 9.09, tol: 0.02, unit: 'A', explain: '2000 ÷ 220 ≈ 9,09 A.' },
          { q: 'Corriente total con las dos estufas, con dos decimales', a: 18.18, tol: 0.03, unit: 'A', explain: '2 · 9,09 ≈ 18,18 A: casi el doble de lo que soporta la zapatilla.' }
        ],
        explain: 'Esa zapatilla se recalentaría: los aparatos que calientan van, en lo posible, cada uno a su propio tomacorriente de pared.' },
      { id: 'fx4-03', type: 'steps', q: 'Cambiás <b>10 lámparas</b> incandescentes de 60 W por LED de 9 W. Cada una está prendida <b>4 horas por día</b>. Supongamos <b>$150 por kWh</b>.',
        steps: [
          { q: 'Ahorro de potencia por lámpara', a: 51, unit: 'W', explain: '60 − 9 = 51 W.' },
          { q: 'Energía ahorrada en 30 días con las 10 lámparas, con un decimal', a: 61.2, tol: 0.05, unit: 'kWh', explain: '10 · 0,051 kW · 4 h · 30 días = 61,2 kWh.' },
          { q: 'Ahorro en pesos en el mes', a: 9180, tol: 5, unit: '$', explain: '61,2 · 150 = $9.180.' }
        ],
        explain: 'El cambio a LED se paga solo en poco tiempo, y además las LED duran mucho más.' },
      { id: 'fx4-04', type: 'match', q: 'Uní cada elemento de la instalación con su función.',
        pairs: [
          { l: 'Interruptor diferencial', r: 'Protege a las personas de descargas por fugas a tierra' },
          { l: 'Llave térmica', r: 'Protege los cables de sobrecargas y cortocircuitos' },
          { l: 'Cable verde y amarillo', r: 'Puesta a tierra' },
          { l: 'Botón "T" del diferencial', r: 'Probar que el diferencial corta' }
        ],
        explain: 'Si tu casa no tiene diferencial o puesta a tierra, es una mejora de seguridad prioritaria (con electricista matriculado).' },
      { id: 'fx4-05', type: 'order', q: 'Alguien quedó pegado a un cable con corriente. Ordená qué hacer.',
        lines: ['Cortar la corriente desde el tablero (o separarlo con un objeto seco no conductor)', 'Recién entonces tocar a la persona', 'Ver si responde y si respira normalmente', 'Llamar a emergencias', 'Si no respira, empezar RCP'],
        explain: 'Tocar a alguien que sigue electrizado te convierte en otra víctima.' },
      { id: 'fx4-06', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'En Argentina la tensión domiciliaria es de 220 V y 50 Hz.', ok: true, why: 'Por eso un aparato de 110 V necesita transformador.' },
          { t: 'Si tenés llave térmica, no hace falta el diferencial.', ok: false, why: 'La térmica protege la instalación; el diferencial, a las personas.' },
          { t: 'Si una térmica salta seguido, conviene cambiarla por una de mayor amperaje.', ok: false, why: 'Los cables seguirían sobrecargados y se pueden incendiar.' },
          { t: 'Los aparatos en stand-by consumen energía aunque parezcan apagados.', ok: true, why: 'Pocos watts, pero las 24 horas.' }
        ],
        explain: 'La mayoría de los incendios eléctricos domésticos vienen de sobrecargas e instalaciones precarias.' }
    ]
  }
]);
