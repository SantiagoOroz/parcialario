/* Electrónica y Microcontroladores */
UTN.addSubject({
  id: 'tec-elec',
  name: 'Electrónica',
  short: 'Electrónica',
  color: 'tec',
  blurb: 'Circuitos analógicos, ley de Ohm, divisor de tensión, lógica digital y microcontroladores Arduino.',
  stages: [
{
    id: 'tec-1', title: 'Electrónica analógica: Ohm, divisor y LED', level: 1,
    lesson: `
<p>Tres magnitudes describen cualquier circuito. La <b>tensión</b> (V, en volts) es la presión que empuja a las cargas. La <b>corriente</b> (I, en amperes) es la cantidad de cargas que pasan por segundo. La <b>resistencia</b> (R, en ohms, Ω) es lo que se opone a ese paso.</p>
<table>
<tr><th>Relación</th><th>Fórmula</th><th>Ejemplo</th></tr>
<tr><td><b>Ley de Ohm</b></td><td>V = I × R</td><td>12 V sobre 1000 Ω dan 12 mA</td></tr>
<tr><td><b>Potencia</b></td><td>P = V × I</td><td>12 V × 12 mA = 0,144 W</td></tr>
<tr><td><b>Divisor de tensión</b></td><td>Vsalida = Ventrada × R2 / (R1 + R2)</td><td>10 V con R1 = R2 dan 5 V</td></tr>
</table>
<p>Un <b>LED</b> es un diodo que emite luz y necesita una resistencia en serie para limitar la corriente. Para calcularla usás la misma ley: R = (Vfuente − Vled) / I. Un LED rojo cae unos 2 V y suele trabajar con 10 a 20 mA.</p>
<p><b>Seguridad:</b> no trabajes con la red domiciliaria de 220 V sin saber lo que hacés. Antes de tocar un circuito, desenergizalo. Para practicar usá una fuente de baja tensión, de 5 a 12 V. La resistencia tiene que soportar la potencia que disipa: si se calienta de más, se quema.</p>`,
    exercises: [
      { id:'tec-1-01', type:'mc', multi:false,
        q:'Si mantenés la tensión fija en un circuito y <b>duplicás</b> la resistencia, ¿qué pasa con la corriente?',
        options:[
          {t:'Se duplica.', ok:false, why:'Con V fija, I = V / R: si R sube, I baja.'},
          {t:'Se reduce a la mitad.', ok:true, why:'Con V fija, I = V / R: el doble de resistencia da la mitad de corriente.'},
          {t:'No cambia.', ok:false, why:'La corriente depende de V y de R; si R cambia, I cambia.'},
          {t:'Se cuadruplica.', ok:false, why:'No sale de I = V / R con la tensión fija.'}],
        hints:['Pensá en la fórmula I = V / R.', 'R está en el denominador: si crece, el cociente baja.'],
        explain:'Con tensión fija, la corriente es inversamente proporcional a la resistencia: el doble de R da la mitad de I. Esa es la base de la Ley de Ohm.' },

      { id:'tec-1-02', type:'tf', q:'Marcá V o F:',
        statements:[
          {t:'Un LED conectado directo a una fuente de 5 V, sin resistencia, puede quemarse porque nada limita la corriente.', ok:true, why:'La resistencia es la que limita la corriente. Sin ella, el LED pide más de la que aguanta.'},
          {t:'Antes de medir en un circuito conviene desenergizarlo, sobre todo si es de red.', ok:true, why:'Desenergizar reduce el riesgo de choque eléctrico y de cortocircuito mientras medís.'},
          {t:'En un divisor con dos resistencias iguales y sin carga, la tensión de salida es la mitad de la de entrada.', ok:true, why:'Vsalida = Ventrada × R2 / (R1 + R2) = Ventrada / 2.'},
          {t:'Para calcular la resistencia de un LED alcanza con la tensión de la fuente, sin restarle nada.', ok:false, why:'Hay que restar la caída del LED: R = (Vfuente − Vled) / I. Sin restar, el cálculo está mal.'}],
        hints:['Recordá la Ley de Ohm y qué limita la corriente.', 'Cada afirmación es una regla de seguridad o una fórmula.'],
        explain:'Un LED necesita resistencia limitadora. Medir desenergizado es lo seguro. El divisor reparte la tensión según la proporción de resistencias, y al calcular la resistencia de un LED hay que restar su caída de tensión.' },

      { id:'tec-1-03', type:'steps',
        q:'Ley de Ohm con datos al azar: calculá la corriente y la potencia.',
        gen:(R)=>{
          const r2 = (x) => Math.round(x * 100) / 100;
          const V = R.pick([5, 9, 12, 24]);
          const Ohm = R.pick([220, 330, 470, 1000, 2200]);
          const I = r2(V / Ohm * 1000);
          const P = r2(V * V / Ohm * 1000);
          return {
            q: `Una fuente de ${V} V alimenta una resistencia de ${Ohm} Ω. Calculá la corriente y la potencia que disipa la resistencia.`,
            steps: [
              { q:'¿Cuánta corriente circula, en mA?', a: I, tol: Math.max(0.01, I * 0.005), unit:'mA',
                hint:'I = V / R. Para pasar de A a mA multiplicá por 1000.',
                explain:`I = ${V} V / ${Ohm} Ω = ${(V / Ohm).toFixed(4)} A = ${I} mA.` },
              { q:'¿Cuánta potencia se disipa en la resistencia, en mW?', a: P, tol: Math.max(0.01, P * 0.005), unit:'mW',
                hint:'P = V × I, o también V² / R.',
                explain:`P = ${V} V × ${(V / Ohm).toFixed(4)} A = ${P} mW.` }
            ]
          };
        },
        hints:['La corriente es V dividido R. Recordá que 1 A = 1000 mA.', 'La potencia es V por I, y se mide en vatios.'],
        explain:'Con la Ley de Ohm, I = V / R. Pasar de A a mA es multiplicar por 1000. La potencia P = V × I es el calor que tiene que aguantar la resistencia, por eso se elige su potencia nominal con margen.' },

      { id:'tec-1-04', type:'steps',
        q:'Divisor de tensión con datos al azar.',
        gen:(R)=>{
          const r2 = (x) => Math.round(x * 100) / 100;
          const Vin = R.pick([9, 12, 24]);
          const R1 = R.pick([1000, 2200, 4700]);
          const R2 = R.pick([1000, 3300, 10000]);
          const vout = Vin * R2 / (R1 + R2);
          return {
            q: `Un divisor de tensión tiene ${Vin} V de entrada, R1 = ${R1} Ω arriba y R2 = ${R2} Ω abajo, a masa. La salida se toma sobre R2, sin carga conectada.`,
            steps: [
              { q:'¿Cuánto vale la resistencia total del divisor, en Ω?', a: R1 + R2, tol: 0, unit:'Ω',
                hint:'Las dos resistencias están en serie: se suman.',
                explain:`R1 + R2 = ${R1} + ${R2} = ${R1 + R2} Ω.` },
              { q:'¿Cuál es la tensión de salida, en volts?', a: r2(vout), tol: 0.05, unit:'V',
                hint:'Vsalida = Ventrada × R2 / (R1 + R2).',
                explain:`Vsalida = ${Vin} V × ${R2} / ${R1 + R2} ≈ ${r2(vout)} V.` }
            ]
          };
        },
        hints:['Primero sumá las resistencias: están en serie.', 'La salida es una fracción de la entrada: la que le corresponde a R2.'],
        explain:'El divisor reparte la tensión en proporción a las resistencias. La parte que cae sobre R2 es Ventrada × R2 / (R1 + R2). Sin carga conectada, la fórmula es exacta.' },

      { id:'tec-1-05', type:'classify',
        q:'Clasificá cada material según conduzca bien la corriente o funcione como aislante.',
        cats:['Conductor','Aislante'],
        items:[
          {t:'Cobre de un cable', c:0, why:'Tiene electrones libres que se mueven con facilidad.'},
          {t:'Goma de la cubierta de un cable', c:1, why:'Sus electrones están muy ligados: no circula corriente, y por eso protege.'},
          {t:'Aluminio de una tapa de olla', c:0, why:'Es un metal: conduce, aunque menos que el cobre.'},
          {t:'Plástico de un enchufe', c:1, why:'Aísla la parte que se puede tocar.'},
          {t:'Madera seca', c:1, why:'Seca, aísla. Mojada puede conducir: otro motivo para no tocar un enchufe con las manos mojadas.'}],
        hints:['Los metales tienen electrones libres.', 'Pensá qué material ponen por fuera de un cable.'],
        explain:'Los metales conducen y los plásticos, gomas y maderas secas aíslan. Por eso los cables tienen cobre por dentro y goma por fuera. El agua con sales o la madera mojada conducen, y eso aumenta el riesgo.' },

      { id:'tec-1-06', type:'steps',
        q:'Resistencia limitadora de un LED rojo, con fuente y corriente al azar.',
        gen:(R)=>{
          const Vf = R.pick([5, 9, 12]);
          const Iled = R.pick([10, 20]);
          const Vled = 2;
          const Rled = (Vf - Vled) * 1000 / Iled;
          const Pw = (Vf - Vled) * Iled;
          return {
            q: `Un LED rojo (caída de ${Vled} V) se conecta a una fuente de ${Vf} V y tiene que circular ${Iled} mA.`,
            steps: [
              { q:'¿Qué resistencia limitadora necesitás, en Ω?', a: Rled, tol: 0, unit:'Ω',
                hint:'R = (Vfuente − Vled) / I. Pasá los mA a A dividiendo por 1000.',
                explain:`R = (${Vf} − ${Vled}) V / ${Iled / 1000} A = ${Rled} Ω.` },
              { q:'¿Cuánta potencia disipa esa resistencia, en mW?', a: Pw, tol: 0, unit:'mW',
                hint:'P = (Vfuente − Vled) × I. Con I en mA, el resultado sale directo en mW.',
                explain:`P = ${Vf - Vled} V × ${Iled} mA = ${Pw} mW. Una resistencia de 1/4 W (250 mW) queda holgada.` }
            ]
          };
        },
        hints:['Restá la caída del LED a la tensión de la fuente.', 'Un LED rojo cae unos 2 V.'],
        explain:'Sin resistencia limitadora el LED se quema. Primero calculás R con (Vfuente − Vled) / I y después la potencia, para elegir una resistencia que no se caliente. Con fuentes de 5 a 12 V el cálculo es el mismo.' }
    ]
  },
{
    id: 'tec-2', title: 'Lógica digital y Arduino', level: 2,
    lesson: `
<p>La electrónica digital trabaja con dos niveles: <b>0</b> (bajo, cerca de 0 V) y <b>1</b> (alto, 5 V o 3,3 V según la placa). Con esos dos valores se arman las <b>compuertas lógicas</b>, que son la base de cualquier procesador.</p>
<table>
<tr><th>Compuerta</th><th>La salida es 1 cuando…</th></tr>
<tr><td><b>AND</b></td><td>todas las entradas valen 1</td></tr>
<tr><td><b>OR</b></td><td>al menos una entrada vale 1</td></tr>
<tr><td><b>NOT</b></td><td>la entrada vale 0 (invierte)</td></tr>
<tr><td><b>NAND</b></td><td>no todas las entradas valen 1 (es una AND invertida)</td></tr>
<tr><td><b>XOR</b></td><td>las entradas son distintas</td></tr>
</table>
<p>Un <b>microcontrolador</b> (por ejemplo un Arduino Uno o un ESP32) es un chip con procesador, memoria y pines de entrada y salida. Su programa tiene dos funciones: <code>setup()</code>, que corre una sola vez al encender, y <code>loop()</code>, que se repite sin fin. Con <code>pinMode()</code> definís si un pin entra o sale, con <code>digitalWrite()</code> ponés HIGH o LOW, y con <code>delay()</code> esperás en milisegundos.</p>
<p><b>Seguridad:</b> un pin entrega muy poca corriente; no conectés motores ni lámparas directo a un pin. No conectés nada a la red de 220 V sin aislación: para eso se usan optoacopladores o relés, y la instalación la hace un técnico matriculado. Verificá también que todos los circuitos compartan la misma masa (GND).</p>`,
    exercises: [
      { id:'tec-2-01', type:'mc', multi:false,
        q:'Con una compuerta <b>AND</b> de dos entradas, la salida es 1 solo cuando:',
        options:[
          {t:'Ambas entradas valen 1.', ok:true, why:'La AND exige que todas sus entradas estén en 1 para dar 1.'},
          {t:'Al menos una entrada vale 1.', ok:false, why:'Eso describe a la compuerta OR.'},
          {t:'Las dos entradas son distintas.', ok:false, why:'Eso describe a la XOR.'},
          {t:'Ninguna entrada vale 1.', ok:false, why:'Eso da 1 en la NOR, no en la AND.'}],
        hints:['Pensá en "y": las dos condiciones tienen que cumplirse.', 'Hacé la tabla de verdad con 00, 01, 10 y 11.'],
        explain:'AND (y): salida 1 solo con 1 y 1. OR (o): alcanza con un 1. XOR: entradas distintas. NOR: ninguna en 1. Armar la tabla de verdad es la forma segura de no confundirlas.' },

      { id:'tec-2-02', type:'tf', q:'Marcá V o F:',
        statements:[
          {t:'Una compuerta NAND equivale a una AND seguida de una NOT.', ok:true, why:'Invierte el resultado de la AND: sale 0 solo cuando las dos entradas están en 1.'},
          {t:'La XOR da 1 cuando sus dos entradas son iguales.', ok:false, why:'La XOR da 1 cuando son distintas. Si son iguales, da 0.'},
          {t:'Un Arduino ejecuta setup() una sola vez al encender y después repite loop() sin fin.', ok:true, why:'Esa es la estructura del programa: configuración al inicio y bucle permanente después.'},
          {t:'Con digitalWrite(pin, HIGH) el pin queda en 0 V.', ok:false, why:'HIGH pone el pin en nivel alto (5 V o 3,3 V según la placa). LOW es el que lo pone en 0 V.'}],
        hints:['Recordá la tabla de verdad de cada compuerta.', 'Pensá qué significa HIGH en el código.'],
        explain:'NAND es NOT(AND). La XOR da 1 con entradas distintas. setup() corre una vez y loop() se repite. HIGH es nivel alto, no 0 V.' },

      { id:'tec-2-03', type: 'fill', lang:'c',
        q:'Completá el programa que enciende y apaga un LED conectado al pin 13, medio segundo encendido y medio segundo apagado.',
        code:`void setup() {
  pinMode([[0]], OUTPUT);
}

void loop() {
  digitalWrite(13, [[1]]);
  delay(500);
  digitalWrite(13, [[2]]);
  delay(500);
}`,
        blanks:[
          {a:['13','LED_BUILTIN'], hint:'El pin del LED: el número 13 o la constante que apunta al LED de la placa.'},
          {a:['HIGH'], hint:'Nivel alto: enciende el LED.'},
          {a:['LOW'], hint:'Nivel bajo: apaga el LED.'}],
        hints:['La primera línea de setup() indica qué pin va a salir (OUTPUT).', 'HIGH enciende, LOW apaga.'],
        explain:'pinMode configura el pin antes de usarlo. digitalWrite con HIGH lo lleva a nivel alto (LED encendido) y con LOW a nivel bajo (apagado). delay pausa en milisegundos: 500 ms es medio segundo.' },

      { id:'tec-2-04', type:'order', lang:'plain',
        q:'Ordená las líneas de un programa que hace parpadear un LED. Algunas no van.',
        lines:[
          'int LED = 13;',
          'void setup() {',
          '    pinMode(LED, OUTPUT);',
          '}',
          'void loop() {',
          '    digitalWrite(LED, HIGH);',
          '    delay(500);',
          '    digitalWrite(LED, LOW);',
          '    delay(500);',
          '}'],
        distractors:[
          '    pinMode(LED, INPUT);',
          '    digitalRead(LED);'],
        hints:['Lo primero del archivo es declarar la variable LED.', 'Dentro de loop() primero prendés, después esperás y después apagás.'],
        explain:'El orden típico es: variables globales, setup() con pinMode, y loop() con prender, esperar, apagar y esperar. pinMode(LED, INPUT) serviría para leer un sensor, no para encender un LED.' },

      { id:'tec-2-05', type:'match',
        q:'Uní cada compuerta con su descripción.',
        pairs:[
          {l:'NOT', r:'Invierte la entrada: 1 pasa a 0 y 0 pasa a 1'},
          {l:'OR', r:'Da 1 si al menos una entrada vale 1'},
          {l:'NAND', r:'Es una AND con la salida invertida'},
          {l:'XOR', r:'Da 1 cuando las entradas son distintas'}],
        hints:['NOT tiene una sola entrada.', 'Si invertís la salida de una AND, lo que obtenés es NAND.'],
        explain:'NOT invierte. OR alcanza con un 1. NAND es una AND invertida. XOR distingue entradas distintas. Practicá la tabla de verdad de cada una.' },

      { id:'tec-2-06', type:'steps',
        q:'Un microcontrolador lee 4 pines digitales, cada uno en 0 o en 1. Respondé paso a paso.',
        steps:[
          { q:'¿Cuántas combinaciones distintas pueden tomar esos 4 pines?', a:16, tol:0,
            hint:'Cada pin tiene 2 valores posibles. Multiplicá 2 por sí mismo tantas veces como pines.',
            explain:'2 × 2 × 2 × 2 = 2 elevado a 4 = 16 combinaciones, de 0000 a 1111.' },
          { q:'¿Cuál es el valor decimal máximo que se puede leer en esos 4 pines?', a:15, tol:0,
            hint:'El máximo es 1111 en binario.',
            explain:'1111 en binario = 8 + 4 + 2 + 1 = 15.' },
          { q:'¿Qué valor decimal tiene la lectura 0110?', a:6, tol:0,
            hint:'Las posiciones valen 8, 4, 2 y 1 de izquierda a derecha.',
            explain:'0110 = 0 × 8 + 1 × 4 + 1 × 2 + 0 × 1 = 6.' }
        ],
        hints:['Pensá en 2 elevado a la cantidad de pines.', 'Cada posición binaria vale 8, 4, 2 y 1.'],
        explain:'Cada pin binario duplica las combinaciones: con n pines hay 2 elevado a n valores. Por eso un micro que lee 8 pines distingue 256 estados, suficiente para leer muchas teclas o sensores digitales.' }
    ]
  },
  {
    id: 'tec-elec-3',
    title: 'Componentes pasivos y sensores',
    level: 2,
    lesson: `
<p>Un circuito electrónico combina componentes pasivos (que no amplifican) con sensores y actuadores.</p>
<table>
<tr><th>Componente</th><th>Unidad</th><th>Función práctica</th></tr>
<tr><td><b>Resistencia</b></td><td>Ohm (Ω)</td><td>Limitar corriente y fijar tensiones con divisores.</td></tr>
<tr><td><b>Capacitor</b></td><td>Faradio (µF, nF)</td><td>Almacenar carga temporalmente, filtrar ruido y estabilizar la fuente de alimentación.</td></tr>
<tr><td><b>Diodo</b></td><td>-</td><td>Permite el paso de corriente en un solo sentido; protege contra inversión de polaridad.</td></tr>
<tr><td><b>Transistor (BJT / MOSFET)</b></td><td>-</td><td>Interruptor electrónico controlado por tensión o corriente débil para manejar cargas grandes (motores, relés).</td></tr>
</table>`,
    exercises: [
      { id: 'tec-elec-3-01', type: 'mc', q: '¿Cuál es la función principal de un <b>capacitor de desacople</b> puesto en paralelo a la alimentación de un microcontrolador?',
        options: [
          { t: 'Filtrar caídas bruscas de tensión y absorber ruido de alta frecuencia en la línea.', ok: true, why: 'Actúa como un pequeño reservorio local de energía.' },
          { t: 'Aumentar la resistencia del cable para calentar la placa.', ok: false, why: 'Eso dañaría el circuito.' },
          { t: 'Emitir luz de aviso.', ok: false, why: 'Eso lo hace un LED.' },
          { t: 'Transformar corriente continua en 220V alterna.', ok: false, why: 'Eso lo hace un inversor complejo.' }
        ],
        hints: ['Pensá en la estabilidad de la alimentación.'],
        explain: 'Los capacitores de desacople (ej. 100 nF cerámico) absorben transitorios y estabilizan la alimentación del chip.'
      }
    ]
  }
  ],
  exam: {
    title: 'Autoevaluación de Electrónica',
    minutes: 30,
    pick: 10,
    types: ['mc', 'tf', 'fill', 'classify'],
    note: 'Ohm, LED, divisores, Arduino y compuertas lógicas.'
  }
});
UTN.addGuide('tec-elec', [
{
    id: 'tec-g-1',
    title: 'Electrónica analógica: Ohm, divisor y LED',
    html: `
<p>Todo circuito se entiende con tres magnitudes: <b>tensión</b> (V), <b>corriente</b> (I) y <b>resistencia</b> (R). La tensión es la presión que empuja las cargas, la corriente es cuántas cargas pasan por segundo, y la resistencia es lo que se opone al paso.</p>
<h3>Ley de Ohm</h3>
<p>La relación es <b>V = I × R</b>. Despejando: I = V / R y R = V / I. Con tensión fija, si la resistencia se duplica, la corriente se reduce a la mitad. La potencia que disipa una resistencia es <b>P = V × I</b>, y se mide en vatios. Ese calor es el que decide qué potencia nominal tiene que tener la resistencia.</p>
<h3>Divisor de tensión</h3>
<p>Dos resistencias en serie reparten la tensión. La salida sobre R2 es <b>Vsal = Vent × R2 / (R1 + R2)</b>, siempre que no haya nada conectado a la salida.</p>
<h3>LED y resistencia limitadora</h3>
<p>Un LED tiene una caída de tensión propia (unos 2 V en rojo) y necesita una resistencia en serie. Se calcula con <b>R = (Vfuente − Vled) / I</b>, usando la corriente que quieras que circule (10 a 20 mA es lo habitual).</p>
<div class="warn"><b>Seguridad:</b> antes de tocar o medir un circuito, desenergizalo. No trabajes con la red de 220 V: si hay que intervenir una instalación, lo hace un electricista matriculado. Para practicar, usá fuentes de baja tensión.</div>
`
  },
{
    id: 'tec-g-2',
    title: 'Lógica digital y Arduino',
    html: `
<p>La electrónica digital usa dos niveles: <b>0</b> (bajo) y <b>1</b> (alto). Las compuertas lógicas combinan esas señales, y son la base de cualquier procesador.</p>
<h3>Compuertas</h3>
<ul>
<li><b>AND</b>: salida 1 solo si todas las entradas valen 1.</li>
<li><b>OR</b>: salida 1 si al menos una entrada vale 1.</li>
<li><b>NOT</b>: invierte la entrada.</li>
<li><b>NAND</b> y <b>NOR</b>: la AND y la OR con la salida invertida.</li>
<li><b>XOR</b>: salida 1 cuando las entradas son distintas.</li>
</ul>
<p>Para entenderlas, armá siempre la tabla de verdad con todas las combinaciones: con dos entradas son cuatro filas, con cuatro entradas son dieciséis.</p>
<h3>Microcontroladores y Arduino</h3>
<p>Un microcontrolador tiene procesador, memoria y pines de entrada y salida. Un programa de Arduino tiene dos funciones: <code>setup()</code>, que corre una vez al encender, y <code>loop()</code>, que se repite sin fin. <code>pinMode()</code> configura un pin como entrada o salida, <code>digitalWrite()</code> lo pone en HIGH o LOW, y <code>delay()</code> pausa en milisegundos.</p>
<div class="tip">Antes de cablear, confirmá la tensión de la placa (5 V o 3,3 V) y que todos los circuitos compartan la misma masa (GND).</div>
<div class="warn"><b>Seguridad:</b> un pin entrega muy poca corriente. Para motores o lámparas usá un transistor o un relé. Nada conectado a la red de 220 V sin aislación y sin un técnico matriculado.</div>
`
  }
]);
