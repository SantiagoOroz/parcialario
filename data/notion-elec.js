/* Electrónica II: sale de la lista "Tecnología útil → Electrónica" de Notion (Investigar → Databases),
   que va mucho más allá de tec-elec (Ohm, divisor, LED, Arduino básico): Kirchhoff y Thevenin, capacitores y RC,
   alterna, diodos y rectificadores, transistores, amplificadores operacionales, flip-flops y 555,
   y los periféricos de un microcontrolador (pull-up, PWM, ADC, UART/I2C/SPI). */
UTN.addSubject({
  id: 'elec2',
  name: 'Electrónica II: semiconductores y microcontroladores',
  short: 'Electrónica II',
  color: 'tec',
  blurb: 'El paso siguiente a Ohm y Arduino: analizar circuitos, entender diodos, transistores y op-amps, y conectar sensores y motores a un microcontrolador sin quemar nada.',
  stages: [
    {
      id: 'elec2-1', title: 'Leyes de Kirchhoff y equivalente de Thevenin', level: 2, req: [],
      lesson: `
<ul>
<li><b>Ley de corrientes (LCK)</b>: en un nodo, lo que entra = lo que sale (la suma de corrientes es 0). Si por un cable entran 5 mA y salen dos ramas, y una lleva 2 mA, la otra lleva 3 mA.</li>
<li><b>Ley de tensiones (LVK)</b>: en una malla cerrada, la suma de subidas y caídas de tensión es 0. Con una pila de 9 V y dos resistencias en serie, sus caídas suman 9 V.</li>
<li><b>Paralelo</b>: 1/R = 1/R₁ + 1/R₂; para dos: R₁·R₂/(R₁ + R₂). Siempre da menos que la menor.</li>
</ul>
<p><b>Teorema de Thevenin</b>: cualquier circuito lineal visto desde dos bornes equivale a <b>una fuente V<sub>th</sub> en serie con una resistencia R<sub>th</sub></b>.</p>
<ul>
<li>V<sub>th</sub> = tensión entre los bornes <b>sin carga</b> (circuito abierto).</li>
<li>R<sub>th</sub> = resistencia vista desde los bornes <b>apagando las fuentes</b> (fuente de tensión → cortocircuito; de corriente → abierto).</li>
<li>Para un divisor R₁ (arriba) y R₂ (abajo) desde V<sub>s</sub>: V<sub>th</sub> = V<sub>s</sub>·R₂/(R₁+R₂) y R<sub>th</sub> = R₁ ∥ R₂.</li>
<li><b>Norton</b> es lo mismo con una fuente de corriente I<sub>N</sub> = V<sub>th</sub>/R<sub>th</sub> en paralelo con R<sub>th</sub>.</li>
</ul>
<p>Sirve para saber cuánto "se cae" un divisor al conectarle una carga: la carga forma otro divisor con R<sub>th</sub>.</p>`,
      exercises: [
        { id: 'elec2-1-01', type: 'steps', q: 'En un nodo entran 12 mA por un cable. Salen tres ramas: una con 5 mA, otra con 4 mA y la tercera desconocida.',
          steps: [ { q: 'Corriente de la tercera rama (mA)', a: 3, tol: 0, explain: '12 − 5 − 4 (LCK).' } ],
          explain: 'La carga no se acumula en un nodo: lo que entra, sale.' },
        { id: 'elec2-1-02', type: 'steps', q: 'Una batería de 12 V alimenta en serie un LED (cae 2 V), una resistencia y un motorcito que consume 7 V.',
          steps: [ { q: '¿Cuánta tensión cae en la resistencia? (V)', a: 3, tol: 0, explain: '12 − 2 − 7 (LVK).' } ],
          explain: 'En una malla, las caídas suman lo que entrega la fuente.' },
        { id: 'elec2-1-03', type: 'steps',
          gen: (R) => {
            const vs = R.pick([5, 9, 12]), r1 = R.pick([1, 2, 3, 4, 6]), r2 = R.pick([1, 2, 3, 4, 6]), rl = R.pick([2, 4, 6, 12]);
            const vth = vs * r2 / (r1 + r2), rth = r1 * r2 / (r1 + r2), vl = vth * rl / (rth + rl);
            const f = (x) => String(Math.round(x * 100) / 100).replace('.', ',');
            return {
              q: `Divisor: V<sub>s</sub> = ${vs} V, R₁ = ${r1} kΩ (arriba), R₂ = ${r2} kΩ (abajo). Se conecta una carga R<sub>L</sub> = ${rl} kΩ en paralelo con R₂.`,
              steps: [
                { q: 'V<sub>th</sub> (V, 2 decimales)', a: Math.round(vth * 100) / 100, tol: 0.011, explain: `${vs}·${r2}/(${r1}+${r2}) = ${f(vth)} V.` },
                { q: 'R<sub>th</sub> (kΩ, 2 decimales)', a: Math.round(rth * 100) / 100, tol: 0.011, explain: `${r1}·${r2}/(${r1}+${r2}) = ${f(rth)} kΩ.` },
                { q: 'Tensión real sobre la carga (V, 2 decimales)', a: Math.round(vl * 100) / 100, tol: 0.02, explain: `V<sub>th</sub>·R<sub>L</sub>/(R<sub>th</sub>+R<sub>L</sub>) = ${f(vl)} V.` }
              ]
            };
          },
          explain: 'Por eso un divisor solo sirve para cargas de resistencia mucho mayor que R<sub>th</sub> (por ejemplo, la entrada de un ADC).' },
        { id: 'elec2-1-04', type: 'tf', q: 'Marcá V o F.',
          statements: [
            { t: 'Para calcular R<sub>th</sub> se reemplazan las fuentes de tensión por cortocircuitos.', ok: true, why: 'Se "apagan" las fuentes.' },
            { t: 'Dos resistencias de 10 kΩ en paralelo dan 20 kΩ.', ok: false, why: 'Dan 5 kΩ: el paralelo siempre baja.' },
            { t: 'V<sub>th</sub> se mide sin carga conectada.', ok: true, why: 'Tensión a circuito abierto.' },
            { t: 'El equivalente de Norton tiene una fuente de corriente en paralelo con R<sub>th</sub>.', ok: true, why: 'I<sub>N</sub> = V<sub>th</sub>/R<sub>th</sub>.' }
          ],
          explain: 'Thevenin convierte un circuito complicado en "una pila con una resistencia".' },
        { id: 'elec2-1-05', type: 'mc', q: 'Un divisor de 10 kΩ y 10 kΩ desde 10 V da 5 V en vacío. Le conectás un motor que se comporta como 100 Ω. ¿Qué pasa?',
          options: [
            { t: 'La tensión cae casi a 0: R<sub>th</sub> = 5 kΩ forma un divisor con 100 Ω', ok: true, why: '5 · 100/(5000 + 100) ≈ 0,1 V.' },
            { t: 'El motor recibe 5 V', ok: false, why: 'Solo en vacío. Con carga, R<sub>th</sub> se lleva casi toda la tensión.' },
            { t: 'Recibe 10 V', ok: false, why: 'Nunca más que V<sub>th</sub>.' },
            { t: 'Se quema el divisor por exceso de tensión', ok: false, why: 'El problema es la caída, no un exceso.' }
          ],
          explain: 'Un divisor no es una fuente: para alimentar cargas se usa un regulador.' }
      ]
    },
    {
      id: 'elec2-2', title: 'Capacitores, constante RC, inductores y corriente alterna', level: 2, req: ['elec2-1'],
      lesson: `
<p>Un <b>capacitor</b> guarda carga (Q = C·V). No deja pasar continua una vez cargado, pero sí cambios: por eso <b>filtra</b> ruido y <b>desacopla</b> la alimentación de los chips (los de 100 nF al lado de cada integrado).</p>
<ul>
<li>Carga a través de R: la constante de tiempo es <b>τ = R·C</b>. En 1τ llega al <b>63 %</b>; en <b>5τ</b> se considera cargado (99 %).</li>
<li>Tipos: cerámicos (chicos, sin polaridad), electrolíticos (grandes, <b>con polaridad</b>: al revés pueden explotar), de tantalio, film.</li>
<li>Su "resistencia" a la alterna (reactancia) X<sub>C</sub> = 1/(2π·f·C): baja con la frecuencia.</li>
</ul>
<p>Un <b>inductor</b> (bobina) se opone a los <b>cambios de corriente</b> (τ = L/R). Al cortarle la corriente de golpe genera un pico de tensión alto: por eso las bobinas de relés y motores llevan un diodo de protección. Un <b>transformador</b> son dos bobinas acopladas: V₂/V₁ = N₂/N₁ (solo funciona con alterna).</p>
<p><b>Corriente alterna</b>: tensión que oscila como seno. <b>Amplitud</b> (pico), <b>frecuencia</b> (ciclos por segundo, Hz; en Argentina 50 Hz), <b>período</b> T = 1/f y <b>fase</b> (desfase entre dos señales). El valor <b>eficaz</b> V<sub>rms</sub> = V<sub>pico</sub>/√2: los 220 V de casa son eficaces, con picos de ≈ 311 V.</p>`,
      exercises: [
        { id: 'elec2-2-01', type: 'steps',
          gen: (R) => {
            const r = R.pick([1, 2.2, 4.7, 10, 47, 100]), c = R.pick([10, 22, 47, 100, 470]);
            const tau = r * c / 1000; // kΩ·µF = ms → s
            const f = (x) => String(Math.round(x * 1000) / 1000).replace('.', ',');
            return {
              q: `Un capacitor de <b>${c} µF</b> se carga a través de una resistencia de <b>${String(r).replace('.', ',')} kΩ</b>.`,
              steps: [
                { q: 'τ = R·C (en segundos, 3 decimales)', a: Math.round(tau * 1000) / 1000, tol: 0.0011, explain: `${String(r).replace('.', ',')}·10³ Ω · ${c}·10⁻⁶ F = ${f(tau)} s.` },
                { q: '¿Cuánto tarda en cargarse "del todo" (5τ)? (s, 3 decimales)', a: Math.round(5 * tau * 1000) / 1000, tol: 0.0011, explain: `5 · ${f(tau)}.` },
                { q: '¿A qué porcentaje llega en 1τ?', a: 63, tol: 1, unit: '%', explain: '1 − e⁻¹ ≈ 0,632.' }
              ]
            };
          },
          explain: 'kΩ · µF = milisegundos: atajo útil.' },
        { id: 'elec2-2-02', type: 'steps', q: 'La red domiciliaria en Argentina es de 220 V eficaces y 50 Hz.',
          steps: [
            { q: 'Tensión pico aproximada (V, sin decimales)', a: 311, tol: 1, explain: '220 · √2 ≈ 311.' },
            { q: 'Período (ms)', a: 20, tol: 0, explain: '1/50 s = 0,02 s.' }
          ],
          explain: 'Por eso los capacitores de una fuente conectada a la red tienen que aguantar más de 311 V.' },
        { id: 'elec2-2-03', type: 'tf', q: 'Marcá V o F.',
          statements: [
            { t: 'Un electrolítico conectado con la polaridad invertida puede inflarse o explotar.', ok: true, why: 'El dieléctrico se destruye.' },
            { t: 'Un capacitor ya cargado deja pasar corriente continua sin problema.', ok: false, why: 'Bloquea la continua; deja pasar cambios.' },
            { t: 'La reactancia de un capacitor baja cuando sube la frecuencia.', ok: true, why: 'X<sub>C</sub> = 1/(2πfC).' },
            { t: 'Un transformador funciona igual con corriente continua.', ok: false, why: 'Necesita un campo magnético que cambie: solo alterna.' },
            { t: 'Al cortar la corriente de una bobina aparece un pico de tensión.', ok: true, why: 'V = L·dI/dt: un corte brusco da un dI/dt enorme.' }
          ],
          explain: 'Capacitor: se opone a cambios de tensión. Inductor: a cambios de corriente.' },
        { id: 'elec2-2-04', type: 'steps', q: 'Un transformador tiene 1100 vueltas en el primario (220 V) y 60 en el secundario.',
          steps: [ { q: 'Tensión en el secundario (V)', a: 12, tol: 0.01, explain: '220 · 60/1100.' } ],
          explain: 'V₂/V₁ = N₂/N₁. La potencia se conserva (menos pérdidas): si baja la tensión, puede entregar más corriente.' },
        { id: 'elec2-2-05', type: 'match', q: 'Uní cada término con su significado.',
          pairs: [
            { l: 'Amplitud', r: 'Valor máximo de la señal' },
            { l: 'Frecuencia', r: 'Ciclos por segundo (Hz)' },
            { l: 'Fase', r: 'Corrimiento en el tiempo entre dos señales' },
            { l: 'Valor eficaz (RMS)', r: 'La continua que calentaría igual una resistencia' },
            { l: 'Capacitor de desacople', r: 'Filtra el ruido de la alimentación al lado de un chip' }
          ],
          explain: 'Un osciloscopio te muestra amplitud, período y fase de un vistazo.' }
      ]
    },
    {
      id: 'elec2-3', title: 'Diodos, Zener y rectificadores', level: 2, req: ['elec2-2'],
      lesson: `
<p>Un <b>diodo</b> es una <b>unión PN</b>: deja pasar corriente en un solo sentido (de ánodo a cátodo, la rayita marca el cátodo). En directa, uno de silicio "consume" unos <b>0,7 V</b>.</p>
<table><tr><th>Tipo</th><th>Para qué</th></tr>
<tr><td>Rectificador (1N4007)</td><td>Convertir alterna en continua, proteger contra polaridad invertida</td></tr>
<tr><td>Schottky</td><td>Caída baja (0,2–0,4 V) y rápido: fuentes conmutadas</td></tr>
<tr><td>Zener</td><td>En <b>inversa</b> mantiene una tensión fija (5,1 V, 12 V...): regulador simple</td></tr>
<tr><td>LED</td><td>Emite luz; cae 1,8–3,3 V según el color</td></tr></table>
<p><b>Rectificar</b> (de alterna a continua):</p>
<ul>
<li><b>Media onda</b>: un diodo; usa solo los semiciclos positivos. Pico de salida ≈ V<sub>p</sub> − 0,7.</li>
<li><b>Onda completa con puente</b> (4 diodos): usa los dos semiciclos; en cada uno conducen <b>2 diodos</b>, así que el pico es ≈ V<sub>p</sub> − 1,4. El rizado sale al doble de frecuencia (100 Hz en Argentina).</li>
<li>Después va un <b>capacitor de filtro</b> que "rellena" los valles, y un regulador.</li>
</ul>
<p><b>Regulador Zener</b>: resistencia en serie + Zener en paralelo con la carga. R = (V<sub>in</sub> − V<sub>z</sub>) / I.</p>`,
      exercises: [
        { id: 'elec2-3-01', type: 'steps', q: 'Un transformador entrega 12 V eficaces (pico ≈ 17 V). Usá diodos de silicio (0,7 V).',
          steps: [
            { q: 'Pico de salida con rectificador de media onda (V, 1 decimal)', a: 16.3, tol: 0.05, explain: '17 − 0,7.' },
            { q: 'Pico de salida con puente de 4 diodos (V, 1 decimal)', a: 15.6, tol: 0.05, explain: '17 − 2·0,7: conducen dos diodos a la vez.' },
            { q: 'Frecuencia del rizado con el puente, si la red es de 50 Hz (Hz)', a: 100, tol: 0, explain: 'Cada semiciclo da un "pulso".' }
          ],
          explain: 'El puente aprovecha toda la onda a cambio de una caída de diodo extra.' },
        { id: 'elec2-3-02', type: 'steps',
          gen: (R) => {
            const vin = R.pick([9, 12, 15]), vz = R.pick([3.3, 5.1, 6.2]), i = R.pick([10, 15, 20, 25]);
            const r = (vin - vz) / (i / 1000);
            return {
              q: `Regulador Zener: entrada de <b>${vin} V</b>, Zener de <b>${String(vz).replace('.', ',')} V</b> y una corriente total de <b>${i} mA</b>.`,
              steps: [
                { q: 'Tensión sobre la resistencia (V)', a: Math.round((vin - vz) * 100) / 100, tol: 0.01, explain: `${vin} − ${String(vz).replace('.', ',')}.` },
                { q: 'Valor de la resistencia (Ω, sin decimales)', a: Math.round(r), tol: 1, explain: `(${vin} − ${String(vz).replace('.', ',')}) / ${i / 1000} A.` }
              ]
            };
          },
          explain: 'Es simple pero desperdicia energía: sirve para corrientes chicas o referencias.' },
        { id: 'elec2-3-03', type: 'classify', q: '¿Qué diodo elegís?',
          cats: ['Rectificador', 'Schottky', 'Zener', 'LED'],
          items: [
            { t: 'Proteger un circuito si alguien pone la pila al revés', c: 0, why: 'Bloquea la corriente inversa.' },
            { t: 'Una fuente conmutada de alta eficiencia', c: 1, why: 'Menos caída = menos calor y conmuta rápido.' },
            { t: 'Obtener 5,1 V fijos para una referencia', c: 2, why: 'Trabaja en ruptura inversa controlada.' },
            { t: 'Indicador de encendido', c: 3, why: 'Emite luz.' },
            { t: 'Puente rectificador de un cargador de 220 V', c: 0, why: '1N4007 aguantan 1000 V inversos.' }
          ],
          explain: 'Todos son uniones PN, con distintos materiales y dopajes.' },
        { id: 'elec2-3-04', type: 'tf', q: 'Marcá V o F.',
          statements: [
            { t: 'La banda pintada en el cuerpo del diodo indica el cátodo.', ok: true, why: 'La corriente convencional sale por ahí.' },
            { t: 'Un Zener se conecta en directa para regular.', ok: false, why: 'Se usa en inversa.' },
            { t: 'Sin capacitor de filtro, la salida de un rectificador es continua pulsante.', ok: true, why: 'Va de 0 al pico 100 veces por segundo.' },
            { t: 'Un diodo de silicio en directa tiene una caída de unos 0,7 V.', ok: true, why: 'Valor típico.' }
          ],
          explain: 'Rectificar + filtrar + regular = fuente de alimentación lineal.' },
        { id: 'elec2-3-05', type: 'order', q: 'Ordená las etapas de una fuente lineal de 220 V a 5 V.',
          lines: ['Transformador reductor', 'Puente rectificador', 'Capacitor de filtro', 'Regulador (7805)', 'Carga a 5 V'],
          explain: 'Hoy casi todos los cargadores son conmutados (más chicos y eficientes), pero la idea es la misma.' }
      ]
    },
    {
      id: 'elec2-4', title: 'Transistores BJT y MOSFET como llave; relés, optoacopladores y puente H', level: 2, req: ['elec2-3'],
      lesson: `
<p>Un pin de microcontrolador da unos pocos mA: para manejar un motor, una tira de LED o un relé se usa un <b>transistor como llave</b>.</p>
<p><b>BJT</b> (bipolar, NPN o PNP): una corriente chica de <b>base</b> controla una grande de <b>colector</b>: I<sub>C</sub> = β·I<sub>B</sub> (β ≈ 100). Regiones: <b>corte</b> (apagado), <b>activa</b> (amplifica) y <b>saturación</b> (llave cerrada, V<sub>CE</sub> ≈ 0,2 V). Para usarlo de llave, I<sub>B</sub> debe sobrar: I<sub>B</sub> &gt; I<sub>C</sub>/β (con margen ×2 a ×10). R<sub>B</sub> = (V<sub>pin</sub> − 0,7)/I<sub>B</sub>.</p>
<p><b>MOSFET</b>: controlado por <b>tensión</b> en la compuerta (gate), casi sin corriente. Canal N del lado de masa ("low side") es lo más común. Para 3,3/5 V hay que elegir uno <b>logic level</b> (se enciende del todo con esa tensión de gate). Disipa P = I²·R<sub>DS(on)</sub>.</p>
<ul>
<li><b>Relé</b>: llave mecánica movida por una bobina; aísla y maneja 220 V. Su bobina necesita un <b>diodo flyback</b> en antiparalelo para absorber el pico al apagarla.</li>
<li><b>Optoacoplador</b>: un LED y un fototransistor en un mismo chip: pasa la señal con <b>aislamiento eléctrico</b> total.</li>
<li><b>Puente H</b>: 4 llaves que permiten invertir la polaridad de un motor de continua (adelante/atrás) y, con PWM, regular la velocidad (L298N, TB6612). Nunca cerrar las dos llaves del mismo lado: cortocircuito ("shoot-through").</li>
</ul>`,
      exercises: [
        { id: 'elec2-4-01', type: 'steps',
          gen: (R) => {
            const ic = R.pick([100, 200, 300, 500]), beta = R.pick([50, 100, 200]), vpin = R.pick([5, 3.3]);
            const ibmin = ic / beta, ib = ibmin * 5, rb = (vpin - 0.7) / (ib / 1000);
            return {
              q: `Un NPN con β = ${beta} tiene que manejar <b>${ic} mA</b> desde un pin de <b>${String(vpin).replace('.', ',')} V</b>. Usá un margen ×5 para saturarlo.`,
              steps: [
                { q: 'I<sub>B</sub> mínima (mA)', a: ibmin, tol: 0.01, explain: `${ic}/${beta}.` },
                { q: 'I<sub>B</sub> con margen ×5 (mA)', a: ib, tol: 0.01, explain: `5 · ${ibmin}.` },
                { q: 'R<sub>B</sub> (Ω, sin decimales)', a: Math.round(rb), tol: Math.max(2, Math.round(rb * 0.01)), explain: `(${String(vpin).replace('.', ',')} − 0,7) / ${ib / 1000} A ≈ ${Math.round(rb)} Ω → se elige el valor comercial más cercano por debajo.` }
              ]
            };
          },
          explain: 'Si I<sub>B</sub> no alcanza, el transistor queda en zona activa y se calienta.' },
        { id: 'elec2-4-02', type: 'classify', q: '¿BJT o MOSFET?',
          cats: ['BJT', 'MOSFET'],
          items: [
            { t: 'Se controla por corriente de base', c: 0, why: 'I<sub>C</sub> = β·I<sub>B</sub>.' },
            { t: 'Se controla por tensión de gate, casi sin corriente', c: 1, why: 'El gate está aislado.' },
            { t: 'Su pérdida en conducción depende de R<sub>DS(on)</sub>', c: 1, why: 'P = I²·R<sub>DS(on)</sub>.' },
            { t: 'Tiene terminales base, colector y emisor', c: 0, why: 'Bipolar.' },
            { t: 'Hay que elegir uno "logic level" para manejarlo con 3,3 V', c: 1, why: 'Si no, no se enciende del todo.' }
          ],
          explain: 'Para cargas grandes hoy casi siempre se usa MOSFET.' },
        { id: 'elec2-4-03', type: 'mc', q: '¿Para qué va un diodo en antiparalelo con la bobina de un relé?',
          options: [
            { t: 'Para absorber el pico de tensión que genera la bobina al apagarse y proteger el transistor', ok: true, why: 'Diodo flyback o "de rueda libre".' },
            { t: 'Para que el relé encienda más rápido', ok: false, why: 'De hecho lo hace soltar un poco más lento.' },
            { t: 'Para rectificar los 220 V del contacto', ok: false, why: 'Está del lado de la bobina, no de los contactos.' },
            { t: 'Para indicar que el relé está activo', ok: false, why: 'Eso sería un LED.' }
          ],
          explain: 'Sin ese diodo, el transistor que maneja la bobina se termina rompiendo.' },
        { id: 'elec2-4-04', type: 'tf', q: 'Marcá V o F.',
          statements: [
            { t: 'Un optoacoplador permite pasar una señal sin conexión eléctrica entre los dos lados.', ok: true, why: 'La señal viaja como luz.' },
            { t: 'En un puente H se pueden cerrar las dos llaves del mismo lado para frenar más fuerte.', ok: false, why: 'Eso es un cortocircuito de la fuente (shoot-through).' },
            { t: 'Un BJT en saturación funciona como una llave cerrada.', ok: true, why: 'V<sub>CE</sub> muy chica.' },
            { t: 'Un pin de Arduino puede alimentar directo un motor de 1 A.', ok: false, why: 'Da unos 20–40 mA como máximo.' },
            { t: 'Un relé permite que un circuito de 5 V prenda una lámpara de 220 V.', ok: true, why: 'Bobina de un lado, contacto aislado del otro.' }
          ],
          explain: 'Regla: el microcontrolador da órdenes; la potencia la maneja otro componente.' },
        { id: 'elec2-4-05', type: 'match', q: 'Uní cada componente con su uso.',
          pairs: [
            { l: 'Puente H (L298N)', r: 'Motor de continua adelante y atrás' },
            { l: 'Relé', r: 'Prender un artefacto de 220 V' },
            { l: 'MOSFET canal N', r: 'Tira de LED de 12 V con PWM' },
            { l: 'Optoacoplador', r: 'Aislar el microcontrolador de un circuito ruidoso' },
            { l: 'Diodo flyback', r: 'Proteger contra el pico de una bobina' }
          ],
          explain: 'Cada uno resuelve un problema distinto entre la lógica y la potencia.' }
      ]
    },
    {
      id: 'elec2-5', title: 'Amplificadores operacionales', level: 3, req: ['elec2-4'],
      lesson: `
<p>Un <b>op-amp</b> amplifica la diferencia entre sus entradas (+) y (−) con una ganancia enorme (≈ 100 000). Así solo, en <b>lazo abierto</b>, la salida se va a un extremo: funciona como <b>comparador</b> (¿V+ &gt; V−?).</p>
<p>Con <b>realimentación negativa</b> (salida conectada a la entrada −) se usan las <b>reglas de oro</b>: (1) no entra corriente por las entradas; (2) el op-amp ajusta la salida para que <b>V+ = V−</b>.</p>
<table><tr><th>Configuración</th><th>Ganancia</th></tr>
<tr><td>Inversor</td><td>V<sub>out</sub> = −(R<sub>f</sub>/R<sub>in</sub>)·V<sub>in</sub></td></tr>
<tr><td>No inversor</td><td>V<sub>out</sub> = (1 + R<sub>f</sub>/R<sub>g</sub>)·V<sub>in</sub></td></tr>
<tr><td>Seguidor (buffer)</td><td>V<sub>out</sub> = V<sub>in</sub> (ganancia 1, pero no carga la fuente)</td></tr>
<tr><td>Sumador inversor</td><td>V<sub>out</sub> = −R<sub>f</sub>·(V₁/R₁ + V₂/R₂ + ...)</td></tr></table>
<p>La salida nunca supera la alimentación (se <b>satura</b> cerca de los rieles). Chips comunes: LM358, TL072, LM741 (viejo).</p>`,
      exercises: [
        { id: 'elec2-5-01', type: 'steps',
          gen: (R) => {
            const rin = R.pick([1, 2, 5, 10]), rf = R.pick([10, 20, 47, 100]), vin = R.pick([0.05, 0.1, 0.2]);
            const g = rf / rin;
            const f = (x) => String(Math.round(x * 1000) / 1000).replace('.', ',');
            return {
              q: `Amplificador <b>inversor</b> con R<sub>in</sub> = ${rin} kΩ y R<sub>f</sub> = ${rf} kΩ. Entrada: ${f(vin)} V.`,
              steps: [
                { q: 'Ganancia (con signo)', a: -g, tol: 0.01, explain: `−${rf}/${rin}.` },
                { q: 'V<sub>out</sub> (V, 3 decimales)', a: Math.round(-g * vin * 1000) / 1000, tol: 0.002, explain: `${f(-g)} · ${f(vin)}.` },
                { q: 'Ganancia si fuera NO inversor con R<sub>f</sub> y R<sub>g</sub> = R<sub>in</sub>', a: 1 + g, tol: 0.01, explain: `1 + ${rf}/${rin}.` }
              ]
            };
          },
          explain: 'El no inversor siempre da ganancia ≥ 1 y no invierte la señal.' },
        { id: 'elec2-5-02', type: 'mc', q: 'Un op-amp alimentado con ±12 V y configurado con ganancia 100 recibe 0,5 V. ¿Qué sale?',
          options: [
            { t: 'Satura cerca de 12 V (no puede dar 50 V)', ok: true, why: 'La salida no supera la alimentación.' },
            { t: '50 V', ok: false, why: 'Sería lo ideal, pero no hay de dónde sacar 50 V.' },
            { t: '0,5 V', ok: false, why: 'Eso con ganancia 1.' },
            { t: 'Se quema seguro', ok: false, why: 'Satura; no por eso se rompe.' }
          ],
          explain: 'Al diseñar, verificá que V<sub>in</sub>·ganancia entre en el rango de salida.' },
        { id: 'elec2-5-03', type: 'tf', q: 'Marcá V o F (op-amp ideal con realimentación negativa).',
          statements: [
            { t: 'Por las entradas + y − no circula corriente.', ok: true, why: 'Impedancia de entrada infinita.' },
            { t: 'La tensión en + es igual a la tensión en −.', ok: true, why: 'Cortocircuito virtual.' },
            { t: 'El seguidor de tensión no sirve para nada porque tiene ganancia 1.', ok: false, why: 'Sirve como buffer: aísla una fuente débil (como un divisor) de la carga.' },
            { t: 'Sin realimentación, un op-amp funciona como comparador.', ok: true, why: 'La ganancia enorme lo lleva a un extremo.' }
          ],
          explain: 'Con las dos reglas de oro se analizan casi todos los circuitos con op-amp.' },
        { id: 'elec2-5-04', type: 'steps', q: 'Sumador inversor con R<sub>f</sub> = 10 kΩ, R₁ = R₂ = 10 kΩ. Entradas V₁ = 1 V y V₂ = 2 V.',
          steps: [ { q: 'V<sub>out</sub> (V)', a: -3, tol: 0.001, explain: '−10k·(1/10k + 2/10k) = −3 V.' } ],
          explain: 'Es la base de los mezcladores de audio y de los conversores DAC de resistencias.' },
        { id: 'elec2-5-05', type: 'classify', q: '¿Qué configuración usarías?',
          cats: ['Comparador', 'Seguidor', 'No inversor', 'Inversor'],
          items: [
            { t: 'Encender un ventilador cuando el sensor de temperatura pasa un umbral', c: 0, why: 'Decisión sí/no.' },
            { t: 'Leer un divisor de alta resistencia sin que la carga lo afecte', c: 1, why: 'Buffer.' },
            { t: 'Amplificar ×11 la señal de un micrófono sin invertirla', c: 2, why: '1 + 10k/1k.' },
            { t: 'Amplificar ×(−5) una señal', c: 3, why: 'Ganancia negativa = inversor.' }
          ],
          explain: 'Comparador = lazo abierto; el resto, con realimentación negativa.' }
      ]
    },
    {
      id: 'elec2-6', title: 'Lógica secuencial: flip-flops, registros y el 555', level: 2, req: [],
      lesson: `
<p>Las compuertas (AND, OR, NOT, NAND, XOR) son <b>combinacionales</b>: la salida depende solo de las entradas de ahora. Con <b>memoria</b> aparece la lógica <b>secuencial</b>.</p>
<ul>
<li><b>Multiplexor</b> (combinacional): elige cuál de varias entradas pasa a la salida según unas líneas de selección (con n líneas elige entre 2ⁿ).</li>
<li><b>Flip-flop D</b>: en el <b>flanco</b> del reloj copia D a la salida Q y la mantiene hasta el próximo flanco. Es 1 bit de memoria.</li>
<li><b>Flip-flop JK / T</b>: el T cambia de estado (toggle) en cada flanco: <b>divide la frecuencia por 2</b>. Encadenando n, se arma un contador que divide por 2ⁿ.</li>
<li><b>Registro</b>: varios flip-flops con el mismo reloj (8 → un byte). Un registro de desplazamiento (74HC595) convierte datos en serie a paralelo: con 3 pines manejás 8 LEDs.</li>
<li>El <b>reloj</b> es una señal cuadrada que marca el ritmo de todo el sistema (los GHz de un procesador).</li>
</ul>
<p><b>Temporizador 555</b>: chip clásico para generar tiempos.</p>
<ul>
<li><b>Astable</b> (oscila solo): f ≈ <b>1,44 / ((R₁ + 2R₂)·C)</b>. Para un LED que parpadea o un tono.</li>
<li><b>Monoestable</b> (un pulso al dispararlo): T ≈ <b>1,1·R·C</b>. Para un temporizador de "luz de escalera".</li>
</ul>`,
      exercises: [
        { id: 'elec2-6-01', type: 'steps',
          gen: (R) => {
            const r1 = R.pick([1, 4.7, 10]), r2 = R.pick([10, 22, 47, 100]), c = R.pick([1, 10, 100]);
            const fq = 1.44 / ((r1 + 2 * r2) * 1000 * c * 1e-6);
            const r = (x) => Math.round(x * 100) / 100;
            return {
              q: `555 en modo <b>astable</b>: R₁ = ${String(r1).replace('.', ',')} kΩ, R₂ = ${r2} kΩ, C = ${c} µF. Usá f ≈ 1,44/((R₁ + 2R₂)·C).`,
              steps: [
                { q: 'R₁ + 2R₂ (kΩ)', a: r1 + 2 * r2, tol: 0.01, explain: `${String(r1).replace('.', ',')} + 2·${r2}.` },
                { q: 'Frecuencia (Hz, 2 decimales)', a: r(fq), tol: Math.max(0.02, r(fq) * 0.01), explain: `1,44 / (${String(r1 + 2 * r2).replace('.', ',')}·10³ · ${c}·10⁻⁶) ≈ ${String(r(fq)).replace('.', ',')} Hz.` }
              ]
            };
          },
          explain: 'Con frecuencias de 1–2 Hz ves parpadear un LED; con cientos o miles, escuchás un tono en un parlante.' },
        { id: 'elec2-6-02', type: 'steps', q: '555 en modo <b>monoestable</b> con R = 100 kΩ y C = 100 µF. T ≈ 1,1·R·C.',
          steps: [ { q: 'Duración del pulso (s)', a: 11, tol: 0.05, explain: '1,1 · 100 000 · 0,0001 = 11 s.' } ],
          explain: 'Cambiando R por un potenciómetro tenés un temporizador ajustable.' },
        { id: 'elec2-6-03', type: 'steps', q: 'Un reloj de 32 768 Hz pasa por una cadena de flip-flops T, cada uno divide por 2.',
          steps: [
            { q: '¿Cuántos flip-flops hacen falta para llegar a 1 Hz?', a: 15, tol: 0, explain: '32 768 = 2¹⁵.' },
            { q: 'Frecuencia a la salida del tercer flip-flop (Hz)', a: 4096, tol: 0, explain: '32 768 / 2³.' }
          ],
          explain: 'Por eso los relojes de cuarzo usan cristales de 32 768 Hz.' },
        { id: 'elec2-6-04', type: 'classify', q: '¿Combinacional o secuencial?',
          cats: ['Combinacional', 'Secuencial'],
          items: [
            { t: 'Compuerta XOR', c: 0, why: 'Sin memoria.' },
            { t: 'Multiplexor 4 a 1', c: 0, why: 'La salida depende solo de las entradas actuales.' },
            { t: 'Flip-flop D', c: 1, why: 'Recuerda un bit.' },
            { t: 'Contador binario', c: 1, why: 'Depende de cuántos pulsos pasaron.' },
            { t: 'Registro de desplazamiento 74HC595', c: 1, why: 'Guarda 8 bits.' },
            { t: 'Sumador de 4 bits', c: 0, why: 'Suma lo que entra ahora.' }
          ],
          explain: 'Secuencial = tiene memoria y suele llevar reloj.' },
        { id: 'elec2-6-05', type: 'tf', q: 'Marcá V o F.',
          statements: [
            { t: 'Un flip-flop D copia la entrada en el flanco del reloj y la mantiene.', ok: true, why: 'Es un bit de memoria.' },
            { t: 'Un multiplexor con 3 líneas de selección elige entre 8 entradas.', ok: true, why: '2³ = 8.' },
            { t: 'Con NAND solas se puede construir cualquier circuito lógico.', ok: true, why: 'NAND es una compuerta universal.' },
            { t: 'El 555 en monoestable oscila sin parar.', ok: false, why: 'Eso es el astable; el monoestable da un pulso por disparo.' }
          ],
          explain: 'La RAM estática de un procesador está hecha de celdas equivalentes a flip-flops.' }
      ]
    },
    {
      id: 'elec2-7', title: 'Microcontroladores: GPIO, pull-up, PWM, ADC y protocolos', level: 2, req: [],
      lesson: `
<p><b>GPIO</b> (pines de propósito general): cada pin es entrada o salida digital.</p>
<ul>
<li>Una entrada sin nada conectado queda <b>flotante</b>: lee ruido al azar. Se arregla con una resistencia <b>pull-up</b> (a V<sub>cc</sub>) o <b>pull-down</b> (a masa). Con <code>INPUT_PULLUP</code> en Arduino, el botón va a masa y <b>presionado lee LOW</b>.</li>
<li>Los botones "rebotan" (varios cambios en milisegundos): hay que hacer <b>debounce</b> por software o con un RC.</li>
<li><b>Interrupción</b>: el hardware avisa al instante cuando cambia un pin, en vez de preguntar todo el tiempo (polling). La rutina de interrupción tiene que ser corta.</li>
</ul>
<p><b>PWM</b>: prende y apaga muy rápido; el <b>ciclo de trabajo</b> (duty) es el % del tiempo encendido. Tensión promedio = duty · V<sub>cc</sub>. Con <code>analogWrite(pin, 0–255)</code>, 128 ≈ 50 %. Regula brillo de LEDs, velocidad de motores y posición de servos.</p>
<p><b>ADC</b>: convierte una tensión en un número. Con n bits hay 2ⁿ niveles: el ADC de 10 bits del Arduino Uno da 0–1023 para 0–5 V (≈ 4,9 mV por paso). Valor ≈ V/V<sub>ref</sub>·1023. El <b>DAC</b> hace lo inverso.</p>
<table><tr><th>Protocolo</th><th>Cables</th><th>Características</th></tr>
<tr><td><b>UART</b> (serie)</td><td>TX, RX (cruzados) + GND</td><td>Asíncrono, punto a punto; ambos deben usar el mismo <b>baud rate</b> (9600, 115200). GPS, Bluetooth HC-05, monitor serie.</td></tr>
<tr><td><b>I2C</b></td><td>SDA, SCL + GND</td><td>Muchos dispositivos en el mismo bus, cada uno con una <b>dirección</b>. Necesita pull-ups. Pantallas OLED, sensores.</td></tr>
<tr><td><b>SPI</b></td><td>MOSI, MISO, SCK y un CS por dispositivo</td><td>El más rápido, full-duplex. Tarjetas SD, pantallas TFT.</td></tr></table>
<p><b>Alimentación</b>: un regulador <b>lineal</b> (7805, AMS1117) es simple pero quema (V<sub>in</sub> − V<sub>out</sub>)·I en calor; un <b>conversor DC-DC</b> (buck para bajar, boost para subir) conmuta y llega a 85–95 % de eficiencia.</p>`,
      exercises: [
        { id: 'elec2-7-01', type: 'steps',
          gen: (R) => {
            const v = R.pick([0.5, 1, 1.25, 2, 2.5, 3, 3.3, 4]);
            const val = Math.round(v / 5 * 1023);
            return {
              q: `Un Arduino Uno (ADC de 10 bits, referencia 5 V) lee un sensor que entrega <b>${String(v).replace('.', ',')} V</b>.`,
              steps: [
                { q: '¿Cuántos niveles tiene el ADC?', a: 1024, tol: 0, explain: '2¹⁰.' },
                { q: '¿Qué valor aproximado devuelve analogRead?', a: val, tol: 2, explain: `${String(v).replace('.', ',')}/5 · 1023 ≈ ${val}.` }
              ]
            };
          },
          explain: 'Para volver a volts: V = lectura · 5/1023.' },
        { id: 'elec2-7-02', type: 'steps',
          gen: (R) => {
            const d = R.pick([25, 50, 75, 20, 40, 60, 80]), vcc = R.pick([5, 12]);
            return {
              q: `Una señal PWM de <b>${vcc} V</b> tiene un ciclo de trabajo de <b>${d} %</b>.`,
              steps: [
                { q: 'Tensión promedio (V)', a: vcc * d / 100, tol: 0.01, explain: `${d/100} · ${vcc}.` },
                { q: 'Valor aproximado para analogWrite (0–255)', a: Math.round(d / 100 * 255), tol: 2, explain: `${d/100} · 255.` }
              ]
            };
          },
          explain: 'El motor o el LED "promedian" los pulsos porque son lentos comparados con la frecuencia del PWM.' },
        { id: 'elec2-7-03', type: 'classify', q: '¿UART, I2C o SPI?',
          cats: ['UART', 'I2C', 'SPI'],
          items: [
            { t: 'Dos cables (SDA y SCL) y cada dispositivo tiene una dirección', c: 1, why: 'Bus compartido con direcciones.' },
            { t: 'TX de uno va al RX del otro; hay que acordar el baud rate', c: 0, why: 'Serie asíncrona.' },
            { t: 'Un pin CS por cada dispositivo; el más rápido', c: 2, why: 'Selección por chip select.' },
            { t: 'Módulo GPS que manda texto NMEA', c: 0, why: 'La mayoría usa UART.' },
            { t: 'Varios sensores de temperatura y una pantalla OLED compartiendo 2 pines', c: 1, why: 'Para eso está I2C.' },
            { t: 'Tarjeta microSD', c: 2, why: 'Necesita velocidad.' }
          ],
          explain: 'UART: simple, 1 a 1. I2C: muchos con pocos cables. SPI: rápido.' },
        { id: 'elec2-7-04', type: 'mc', q: 'Conectaste un botón entre el pin 2 y GND y configuraste <code>pinMode(2, INPUT_PULLUP)</code>. ¿Qué lee el pin con el botón presionado?',
          options: [
            { t: 'LOW', ok: true, why: 'El botón une el pin a masa; suelto, la pull-up interna lo deja en HIGH.' },
            { t: 'HIGH', ok: false, why: 'HIGH es con el botón suelto.' },
            { t: 'Valores al azar', ok: false, why: 'Eso pasaría sin pull-up (pin flotante).' },
            { t: '1023', ok: false, why: 'Es una lectura digital, no analógica.' }
          ],
          explain: 'Con pull-up la lógica queda "invertida": presionado = LOW.' },
        { id: 'elec2-7-05', type: 'tf', q: 'Marcá V o F.',
          statements: [
            { t: 'Un pin de entrada sin pull-up ni pull-down puede leer valores al azar.', ok: true, why: 'Queda flotante y capta ruido.' },
            { t: 'El bus I2C necesita resistencias pull-up en SDA y SCL.', ok: true, why: 'Las salidas son de drenador abierto.' },
            { t: 'Un 7805 que baja de 12 V a 5 V con 1 A disipa unos 7 W en calor.', ok: true, why: '(12 − 5) · 1 = 7 W: necesita disipador; mejor un buck.' },
            { t: 'En UART se conecta TX con TX y RX con RX.', ok: false, why: 'Se cruzan: TX → RX.' },
            { t: 'Una interrupción permite reaccionar a un pin sin preguntar por él todo el tiempo.', ok: true, why: 'El hardware avisa.' }
          ],
          explain: 'Muchos "no anda" de Arduino son pines flotantes, TX/RX sin cruzar o falta de GND común.' },
        { id: 'elec2-7-06', type: 'steps', q: 'Un ESP32 tiene un ADC de 12 bits con referencia de 3,3 V.',
          steps: [
            { q: '¿Valor máximo de lectura?', a: 4095, tol: 0, explain: '2¹² − 1.' },
            { q: 'Resolución aproximada por paso (mV, 2 decimales)', a: 0.81, tol: 0.01, explain: '3300 / 4095 ≈ 0,81 mV.' }
          ],
          explain: 'Más bits = pasos más finos (aunque el ADC del ESP32 no es muy lineal en los extremos).' }
      ]
    }
  ],
  exam: { title: 'Simulacro de electrónica II', minutes: 25, pick: 12, types: ['mc', 'tf', 'steps', 'classify', 'match'], note: 'Cálculos cortos (Thevenin, RC, Zener, transistor, op-amp, 555, ADC/PWM) y conceptos.' }
});
