/* Inteligencia Artificial · Procesamiento de audio.
   Árbol: sonido y señal → (muestreo y cuantización) y (Fourier y espectrograma) → filtros, compresión y audio con IA */
UTN.addSubject({
  id: 'ia-audio',
  name: 'IA · Procesamiento de audio',
  short: 'IA · Audio',
  color: 'ia',
  blurb: 'Qué es el sonido para una computadora: muestreo, Nyquist, bits, Fourier, espectrogramas, filtros, compresión y audio con IA.',
  stages: [
    {
      id: 'ia-audio-1', title: 'El sonido como señal: frecuencia, amplitud y decibeles', level: 1, req: [],
      lesson: `
<p>El sonido es una <b>onda de presión</b> en el aire. Un micrófono la convierte en una señal eléctrica que varía en el tiempo.</p>
<ul>
<li><b>Frecuencia</b> (Hz): cuántas oscilaciones por segundo. Se percibe como <b>tono</b> (grave o agudo). El oído humano oye aproximadamente de <b>20 Hz a 20 kHz</b> (con la edad se pierden los agudos). El La de afinación es 440 Hz; subir una octava es duplicar la frecuencia.</li>
<li><b>Período</b>: T = 1 / f. Una onda de 100 Hz se repite cada 0,01 s.</li>
<li><b>Amplitud</b>: cuánto se aleja la onda del reposo. Se percibe como <b>volumen</b>.</li>
<li><b>Timbre</b>: por qué una guitarra y un piano suenan distinto con la misma nota: cada uno tiene una mezcla distinta de <b>armónicos</b> (múltiplos de la frecuencia fundamental).</li>
</ul>
<p>Los <b>decibeles</b> (dB) son una escala logarítmica. Para amplitudes: <code>dB = 20 · log10(A2 / A1)</code>. Duplicar la amplitud suma ≈ <b>6 dB</b>; multiplicarla por 10 suma 20 dB. Para potencia se usa 10 · log10: duplicar la potencia suma ≈ 3 dB. Exponerse mucho tiempo a más de ~85 dB daña el oído.</p>`,
      exercises: [
        { id: 'ia-audio-1-01', type: 'steps', q: 'Frecuencia, período y octavas (datos al azar).',
          gen: (R) => {
            const f = R.pick([50, 100, 200, 250, 440, 500, 1000]), oct = R.pick([1, 2, 3]);
            return {
              q: `Una onda tiene frecuencia ${f} Hz.`,
              steps: [
                { q: 'Período en milisegundos (T = 1/f)', a: Math.round((1000 / f) * 1000) / 1000, tol: 0.01, unit: 'ms', explain: `1 / ${f} s = ${Math.round((1000 / f) * 1000) / 1000} ms` },
                { q: `Frecuencia ${oct} octava${oct > 1 ? 's' : ''} más arriba`, a: f * Math.pow(2, oct), tol: 0, unit: 'Hz', hint: 'Cada octava duplica la frecuencia.', explain: `${f} · 2^${oct} = ${f * Math.pow(2, oct)} Hz` }
              ]
            };
          },
          hints: ['Frecuencia y período son inversos.'],
          explain: 'El oído percibe la altura de forma logarítmica: cada duplicación de frecuencia "suena" como el mismo salto.' },
        { id: 'ia-audio-1-02', type: 'steps', q: 'Decibeles con amplitudes (datos al azar).',
          gen: (R) => {
            const k = R.pick([2, 4, 10, 100, 0.5]);
            const db = Math.round(20 * Math.log10(k) * 10) / 10;
            return { q: `La amplitud de una señal se multiplica por ${k}.`, steps: [{ q: '¿Cuántos dB cambia? (20·log10 del factor, 1 decimal; negativo si baja)', a: db, tol: 0.15, unit: 'dB', explain: `20 · log10(${k}) ≈ ${db} dB` }] };
          },
          hints: ['×2 ≈ +6 dB, ×10 = +20 dB, ×0,5 ≈ −6 dB.'],
          explain: 'La escala logarítmica permite manejar rangos enormes: del susurro a un recital hay un factor de millones en presión.' },
        { id: 'ia-audio-1-03', type: 'match', q: 'Uní cada propiedad física con lo que se percibe.',
          pairs: [
            { l: 'Frecuencia', r: 'Tono (grave o agudo)' },
            { l: 'Amplitud', r: 'Volumen' },
            { l: 'Mezcla de armónicos', r: 'Timbre (qué instrumento suena)' },
            { l: 'Duración', r: 'Cuánto dura el sonido' }
          ],
          explain: 'Todo análisis de audio (y de habla) se apoya en estas propiedades.' },
        { id: 'ia-audio-1-04', type: 'tf', q: 'Marcá verdadero o falso.',
          statements: [
            { t: 'El oído humano oye aproximadamente de 20 Hz a 20 kHz.', ok: true, why: 'Es el rango típico, que se achica con la edad.' },
            { t: 'Duplicar la amplitud duplica los decibeles.', ok: false, why: 'Suma unos 6 dB; la escala es logarítmica.' },
            { t: 'Una guitarra y un piano tocando 440 Hz suenan distinto por sus armónicos.', ok: true, why: 'La fundamental es igual; cambia la mezcla de múltiplos.' },
            { t: 'Escuchar música fuerte por horas puede dañar el oído en forma permanente.', ok: true, why: 'Por encima de ~85 dB sostenidos hay riesgo.' }
          ],
          explain: 'Pensar en dB y en octavas (escalas logarítmicas) es clave para trabajar con audio.' },
        { id: 'ia-audio-1-05', type: 'mc', q: 'Dos tonos: uno de 100 Hz y otro de 3000 Hz, con la misma amplitud. ¿Cuál es más agudo?',
          options: [
            { t: 'El de 3000 Hz.', ok: true, why: 'Más frecuencia = más agudo.' },
            { t: 'El de 100 Hz.', ok: false, why: 'Ese es grave.' },
            { t: 'Son igual de agudos porque tienen la misma amplitud.', ok: false, why: 'La amplitud es volumen, no tono.' },
            { t: 'Depende del micrófono.', ok: false, why: 'El tono depende de la frecuencia de la onda.' }
          ],
          explain: 'Además, el oído es más sensible entre 1 y 5 kHz: el de 3000 Hz probablemente se oiga también más fuerte.' }
      ]
    },
    {
      id: 'ia-audio-2', title: 'Muestreo, Nyquist y bits: de la onda al archivo', level: 2, req: ['ia-audio-1'],
      lesson: `
<p>Para guardar audio en una computadora se <b>digitaliza</b>:</p>
<ol>
<li><b>Muestreo</b>: medir la señal muchas veces por segundo. La <b>frecuencia de muestreo</b> fs (Hz) es cuántas mediciones por segundo.</li>
<li><b>Cuantización</b>: cada medición se redondea a un número con cierta cantidad de <b>bits</b>. Con 16 bits hay 65.536 niveles.</li>
</ol>
<p><b>Teorema de Nyquist-Shannon</b>: para representar frecuencias hasta f<sub>max</sub> hay que muestrear a <b>más del doble</b>: fs &gt; 2 · f<sub>max</sub>. La mitad de fs se llama <b>frecuencia de Nyquist</b>.</p>
<p>Si hay frecuencias por encima de fs/2, aparecen como frecuencias falsas más graves: <b>aliasing</b> (como las ruedas que en video parecen girar para atrás). Por eso antes de muestrear se aplica un filtro pasabajos.</p>
<ul>
<li>CD: 44.100 Hz (cubre hasta 22.050 Hz, más que el oído), 16 bits, 2 canales.</li>
<li>Telefonía clásica: 8.000 Hz (hasta 4 kHz: alcanza para entender la voz).</li>
<li>Reconocimiento de voz: suele usar 16.000 Hz.</li>
</ul>
<p><b>Tasa de bits sin comprimir</b> = fs · bits · canales. CD: 44.100 · 16 · 2 = 1.411.200 bits/s ≈ 1411 kbps ≈ 10 MB por minuto.</p>
<p><b>Rango dinámico</b> ≈ 6 dB por bit: 16 bits ≈ 96 dB. Pocos bits = ruido de cuantización. Si la señal supera el máximo, se <b>satura</b> (clipping) y suena distorsionada.</p>`,
      exercises: [
        { id: 'ia-audio-2-01', type: 'steps', q: 'Tasa de bits y tamaño de un audio sin comprimir (datos al azar).',
          gen: (R) => {
            const fs = R.pick([8000, 16000, 44100, 48000]), b = R.pick([8, 16, 24]), c = R.pick([1, 2]), s = R.pick([10, 30, 60]);
            const bps = fs * b * c, bytes = (bps * s) / 8, mb = Math.round((bytes / 1e6) * 100) / 100;
            return {
              q: `Audio a ${fs} Hz, ${b} bits, ${c === 1 ? 'mono' : 'estéreo'}, de ${s} segundos.`,
              steps: [
                { q: 'Tasa de bits (bits por segundo)', a: bps, tol: 0, explain: `${fs} · ${b} · ${c} = ${bps} bits/s` },
                { q: 'Tamaño en MB (1 MB = 1.000.000 bytes, 2 decimales)', a: mb, tol: 0.01, hint: 'bits/s · segundos / 8 = bytes', explain: `${bps} · ${s} / 8 = ${bytes} bytes ≈ ${mb} MB` }
              ]
            };
          },
          hints: ['Multiplicá muestras por segundo, bits por muestra y canales.'],
          explain: 'Por eso existen MP3, AAC y Opus: reducen ese tamaño 10 veces o más.' },
        { id: 'ia-audio-2-02', type: 'steps', q: 'Nyquist (datos al azar).',
          gen: (R) => {
            const fmax = R.pick([4000, 8000, 10000, 15000, 20000]), fs = R.pick([16000, 22050, 44100]);
            return {
              q: `Querés captar sonidos de hasta ${fmax} Hz. Por otro lado, un equipo graba a fs = ${fs} Hz.`,
              steps: [
                { q: 'Frecuencia de muestreo mínima teórica (el doble de fmax)', a: 2 * fmax, tol: 0, unit: 'Hz', explain: `2 · ${fmax} = ${2 * fmax} Hz (en la práctica, algo más)` },
                { q: `¿Hasta qué frecuencia puede representar el equipo de ${fs} Hz?`, a: fs / 2, tol: 0, unit: 'Hz', explain: `fs / 2 = ${fs / 2} Hz` },
                { q: `¿Alcanza ese equipo para ${fmax} Hz?`, choices: ['Sí', 'No'], a: fs / 2 > fmax ? 0 : 1, explain: fs / 2 > fmax ? `${fs / 2} > ${fmax}: alcanza.` : `${fs / 2} ≤ ${fmax}: no alcanza, habría aliasing si no se filtra.` }
              ]
            };
          },
          hints: ['La frecuencia de Nyquist es fs/2.'],
          explain: 'fs > 2·fmax. Lo que quede por encima de fs/2 hay que filtrarlo antes de muestrear.' },
        { id: 'ia-audio-2-03', type: 'mc', q: '¿Qué es el aliasing?',
          options: [
            { t: 'Frecuencias mayores que fs/2 que, al muestrear, aparecen como frecuencias falsas más graves.', ok: true, why: 'Con pocas muestras por ciclo, la onda rápida se confunde con una lenta.' },
            { t: 'El ruido que aparece por usar pocos bits.', ok: false, why: 'Eso es ruido de cuantización.' },
            { t: 'La distorsión por superar el volumen máximo.', ok: false, why: 'Eso es saturación (clipping).' },
            { t: 'El eco de una habitación.', ok: false, why: 'Eso es reverberación.' }
          ],
          explain: 'Las ruedas de un auto que en video parecen girar para atrás son aliasing visual: la cámara "muestrea" pocas veces por vuelta.' },
        { id: 'ia-audio-2-04', type: 'classify', q: '¿Qué problema de digitalización es cada caso?',
          cats: ['Aliasing', 'Cuantización (pocos bits)', 'Saturación'],
          items: [
            { t: 'Un grito grabado muy cerca del micrófono suena "rajado"', c: 2, why: 'La señal superó el máximo y se recortó.' },
            { t: 'Un audio de 4 bits tiene un siseo constante', c: 1, why: 'Pocos niveles: mucho error de redondeo.' },
            { t: 'Un silbido de 15 kHz grabado a 16 kHz aparece como un tono grave que no existía', c: 0, why: '15 kHz supera fs/2 = 8 kHz.' },
            { t: 'La forma de onda se ve con la parte de arriba "aplanada"', c: 2, why: 'Típico del clipping.' }
          ],
          explain: 'Se previenen con: filtro antes de muestrear (aliasing), más bits (cuantización) y bajar la ganancia (saturación).' },
        { id: 'ia-audio-2-05', type: 'tf', q: 'Marcá verdadero o falso.',
          statements: [
            { t: 'El CD usa 44,1 kHz porque cubre todo el rango audible (hasta ~22 kHz).', ok: true, why: '44.100 / 2 = 22.050 Hz.' },
            { t: 'Con 16 bits hay 65.536 niveles posibles.', ok: true, why: '2¹⁶ = 65.536.' },
            { t: 'Cada bit extra agrega unos 6 dB de rango dinámico.', ok: true, why: '16 bits ≈ 96 dB; 24 bits ≈ 144 dB.' },
            { t: 'La telefonía clásica a 8 kHz reproduce bien los platillos de una batería.', ok: false, why: 'Solo llega a 4 kHz: los agudos se pierden. Para entender la voz alcanza.' }
          ],
          explain: 'Elegir fs y bits es un equilibrio entre calidad y tamaño según el uso.' }
      ]
    },
    {
      id: 'ia-audio-3', title: 'Fourier y el espectrograma', level: 2, req: ['ia-audio-1'],
      lesson: `
<p>Idea de <b>Fourier</b>: cualquier señal se puede escribir como una <b>suma de senoidales</b> de distintas frecuencias. La <b>transformada de Fourier</b> pasa del dominio del <b>tiempo</b> (cómo varía la onda) al de la <b>frecuencia</b> (cuánto hay de cada frecuencia): el <b>espectro</b>. La <b>FFT</b> es el algoritmo rápido para calcularla.</p>
<p>Con N muestras a frecuencia fs, la FFT da N/2 valores útiles separados por una <b>resolución en frecuencia</b> de <code>Δf = fs / N</code>.</p>
<p>Pero el sonido cambia en el tiempo (una palabra, una melodía). El <b>espectrograma</b> corta la señal en ventanas cortas (por ejemplo 25 ms), calcula la FFT de cada una (eso es la <b>STFT</b>) y las pone una al lado de la otra:</p>
<ul>
<li>Eje horizontal: tiempo. Eje vertical: frecuencia. Color: intensidad.</li>
<li><b>Compromiso tiempo–frecuencia</b>: ventanas largas dan más detalle en frecuencia pero borronean el tiempo; ventanas cortas, al revés.</li>
</ul>
<p>El oído no percibe las frecuencias en forma lineal: distingue bien entre 200 y 300 Hz pero no entre 10.000 y 10.100. La <b>escala mel</b> imita eso; un <b>espectrograma mel</b> es la entrada típica de los modelos de audio y de habla.</p>`,
      exercises: [
        { id: 'ia-audio-3-01', type: 'steps', q: 'Resolución de la FFT (datos al azar).',
          gen: (R) => {
            const fs = R.pick([8000, 16000, 44100, 48000]), N = R.pick([256, 512, 1024, 2048]);
            const df = Math.round((fs / N) * 100) / 100, ms = Math.round((N / fs) * 1000 * 100) / 100;
            return {
              q: `Calculás una FFT de N = ${N} muestras con fs = ${fs} Hz.`,
              steps: [
                { q: 'Resolución en frecuencia Δf = fs / N (Hz, 2 decimales)', a: df, tol: 0.02, explain: `${fs} / ${N} ≈ ${df} Hz` },
                { q: '¿Cuántos milisegundos de audio abarca esa ventana? (2 decimales)', a: ms, tol: 0.02, hint: 'N / fs segundos.', explain: `${N} / ${fs} s ≈ ${ms} ms` }
              ]
            };
          },
          hints: ['Más muestras = mejor resolución en frecuencia, pero la ventana abarca más tiempo.'],
          explain: 'Este es el compromiso tiempo–frecuencia en números: no se puede tener las dos resoluciones finas a la vez.' },
        { id: 'ia-audio-3-02', type: 'mc', q: '¿Qué muestra un espectrograma?',
          options: [
            { t: 'Cómo cambia la intensidad de cada frecuencia a lo largo del tiempo.', ok: true, why: 'Tiempo en x, frecuencia en y, intensidad en color.' },
            { t: 'Solo la forma de onda.', ok: false, why: 'La forma de onda es amplitud contra tiempo, sin frecuencias.' },
            { t: 'Un único espectro de toda la canción.', ok: false, why: 'Eso perdería cuándo pasa cada cosa.' },
            { t: 'El volumen promedio.', ok: false, why: 'Muestra mucho más que el volumen.' }
          ],
          explain: 'El espectrograma convierte el audio en una "imagen": por eso las técnicas de visión (CNN) también sirven para audio.' },
        { id: 'ia-audio-3-03', type: 'tf', q: 'Marcá verdadero o falso.',
          statements: [
            { t: 'Cualquier señal puede descomponerse en una suma de senoidales.', ok: true, why: 'Es la idea de Fourier.' },
            { t: 'La FFT es un algoritmo rápido para calcular la transformada de Fourier discreta.', ok: true, why: 'Fast Fourier Transform.' },
            { t: 'Una ventana más larga mejora la precisión en el tiempo.', ok: false, why: 'Mejora la frecuencia y empeora el tiempo.' },
            { t: 'La escala mel da más resolución a las frecuencias graves, como el oído.', ok: true, why: 'Es casi lineal en graves y logarítmica en agudos.' }
          ],
          explain: 'Tiempo ↔ frecuencia es la dualidad central del procesamiento de señales.' },
        { id: 'ia-audio-3-04', type: 'mc', q: 'Una nota de piano de 220 Hz aparece en el espectro con picos en 220, 440, 660 y 880 Hz. ¿Qué son los picos de 440, 660 y 880?',
          options: [
            { t: 'Armónicos: múltiplos de la fundamental, que dan el timbre.', ok: true, why: '2·220, 3·220, 4·220.' },
            { t: 'Ruido del micrófono.', ok: false, why: 'El ruido no cae justo en múltiplos de la nota.' },
            { t: 'Aliasing.', ok: false, why: 'Están muy por debajo de cualquier fs/2 usual.' },
            { t: 'Otras teclas que se tocaron al mismo tiempo.', ok: false, why: 'Una sola nota ya produce armónicos.' }
          ],
          explain: 'La serie de armónicos de una nota es lo que permite a un modelo detectar la altura y el instrumento.' },
        { id: 'ia-audio-3-05', type: 'match', q: 'Uní cada término.',
          pairs: [
            { l: 'Espectro', r: 'Cuánto hay de cada frecuencia' },
            { l: 'STFT', r: 'FFT de ventanas cortas sucesivas' },
            { l: 'Espectrograma mel', r: 'Entrada típica de modelos de audio y habla' },
            { l: 'Resolución Δf', r: 'fs dividido N' },
            { l: 'Dominio del tiempo', r: 'La forma de onda tal como se grabó' }
          ],
          explain: 'Pasar al dominio de la frecuencia hace visibles patrones que en la forma de onda no se ven.' }
      ]
    },
    {
      id: 'ia-audio-4', title: 'Filtros, compresión y audio con IA', level: 3, req: ['ia-audio-2', 'ia-audio-3'],
      lesson: `
<p><b>Filtros</b>:</p>
<ul>
<li><b>Pasabajos</b>: deja pasar los graves y atenúa los agudos (sacar un siseo).</li>
<li><b>Pasaaltos</b>: deja pasar los agudos (sacar un zumbido grave o el golpe del viento).</li>
<li><b>Pasabanda</b>: deja pasar una franja (la voz en telefonía, 300 a 3400 Hz).</li>
<li><b>Notch</b> (rechaza banda angosta): elimina una frecuencia puntual, como el zumbido de 50 Hz de la red eléctrica en Argentina.</li>
<li>Un <b>ecualizador</b> es un conjunto de filtros para subir o bajar zonas del espectro.</li>
</ul>
<p><b>Compresión de archivos</b>: <b>sin pérdida</b> (FLAC, ALAC) recupera la señal exacta, reduce ~50%. <b>Con pérdida</b> (MP3, AAC, Opus) usa un <b>modelo psicoacústico</b>: elimina lo que el oído no percibe, como un sonido débil tapado por uno fuerte cercano en frecuencia (<b>enmascaramiento</b>). A 128 kbps un MP3 es ~11 veces más chico que el audio de CD.</p>
<p>(No confundir con la <b>compresión de rango dinámico</b> de un ingeniero de sonido, que reduce la diferencia entre partes fuertes y suaves.)</p>
<p><b>Audio con IA</b>: los modelos suelen recibir un espectrograma mel (o la onda cruda) y aprender con redes convolucionales o transformers:</p>
<ul>
<li>Clasificar sonidos (alarma, vidrio roto, ladrido), identificar canciones (huellas de audio, como Shazam).</li>
<li>Separar fuentes (voz e instrumentos de una canción), eliminar ruido en videollamadas.</li>
<li>Generar música o efectos. Problemas: derechos de autor y clonación de voces.</li>
</ul>`,
      exercises: [
        { id: 'ia-audio-4-01', type: 'classify', q: '¿Qué filtro usarías?',
          cats: ['Pasabajos', 'Pasaaltos', 'Notch (rechaza una frecuencia)'],
          items: [
            { t: 'Zumbido constante de 50 Hz de la instalación eléctrica', c: 2, why: 'Es una frecuencia puntual y conocida.' },
            { t: 'Siseo agudo de una grabación vieja', c: 0, why: 'Atenúa los agudos.' },
            { t: 'Ruido grave de viento golpeando el micrófono al aire libre', c: 1, why: 'Corta los graves, donde está el viento.' },
            { t: 'Que un subwoofer reciba solo los graves', c: 0, why: 'Deja pasar solo lo grave.' }
          ],
          explain: 'Elegir el filtro es mirar en el espectro dónde está lo que molesta.' },
        { id: 'ia-audio-4-02', type: 'steps', q: 'Compresión con pérdida (datos al azar).',
          gen: (R) => {
            const kbps = R.pick([64, 96, 128, 192, 320]), min = R.pick([3, 4, 5]);
            const factor = Math.round((1411.2 / kbps) * 10) / 10, mb = Math.round(((kbps * 1000 * min * 60) / 8 / 1e6) * 100) / 100;
            return {
              q: `Una canción de ${min} minutos se codifica en MP3 a ${kbps} kbps. El audio de CD sin comprimir son 1411,2 kbps.`,
              steps: [
                { q: '¿Cuántas veces más chico que el CD? (1 decimal)', a: factor, tol: 0.1, explain: `1411,2 / ${kbps} ≈ ${factor}` },
                { q: 'Tamaño del MP3 en MB (2 decimales)', a: mb, tol: 0.02, hint: 'kbps · 1000 · segundos / 8 = bytes', explain: `${kbps}·1000·${min * 60}/8 ≈ ${mb} MB` }
              ]
            };
          },
          hints: ['kbps = miles de bits por segundo.'],
          explain: 'La compresión con pérdida logra factores de 10 o más con calidad aceptable gracias al modelo psicoacústico.' },
        { id: 'ia-audio-4-03', type: 'mc', q: '¿Por qué un MP3 puede descartar información sin que se note mucho?',
          options: [
            { t: 'Porque usa un modelo psicoacústico: elimina sonidos que el oído no percibe, como uno débil tapado por otro fuerte cercano.', ok: true, why: 'Es el enmascaramiento.' },
            { t: 'Porque borra los silencios.', ok: false, why: 'Ayuda poco; la mayor parte del ahorro viene del enmascaramiento.' },
            { t: 'Porque baja la frecuencia de muestreo a 8 kHz.', ok: false, why: 'Eso se notaría muchísimo.' },
            { t: 'Porque es sin pérdida.', ok: false, why: 'MP3 es con pérdida.' }
          ],
          explain: 'Para archivar o editar se prefiere sin pérdida (FLAC/WAV); para escuchar y transmitir, con pérdida.' },
        { id: 'ia-audio-4-04', type: 'tf', q: 'Marcá verdadero o falso.',
          statements: [
            { t: 'FLAC permite recuperar la señal original exacta.', ok: true, why: 'Es sin pérdida.' },
            { t: 'Muchos modelos de audio con IA reciben como entrada un espectrograma mel.', ok: true, why: 'Es compacto y parecido a cómo oímos.' },
            { t: 'Separar la voz de los instrumentos de una canción es imposible.', ok: false, why: 'Las redes de separación de fuentes lo hacen bastante bien hoy.' },
            { t: 'Comprimir el rango dinámico y comprimir un archivo son lo mismo.', ok: false, why: 'Uno cambia cómo suena (fuerte vs suave), el otro el tamaño del archivo.' }
          ],
          explain: 'El audio con IA combina lo clásico (espectrogramas, filtros) con redes que aprenden patrones.' },
        { id: 'ia-audio-4-05', type: 'order', q: 'Ordená un sistema para detectar vidrios rotos en una casa.',
          lines: ['Grabar el audio del micrófono a una fs adecuada (por ejemplo 16 kHz)', 'Cortarlo en ventanas de ~1 segundo', 'Calcular el espectrograma mel de cada ventana', 'Pasarlo por una red entrenada con sonidos etiquetados', 'Avisar si la probabilidad de "vidrio roto" supera un umbral'],
          explain: 'Es el esquema general de clasificación de sonidos: digitalizar → representar → clasificar → decidir.' }
      ]
    }
  ],
  exam: { title: 'Simulacro de procesamiento de audio', minutes: 25, pick: 10, types: ['mc', 'tf', 'classify', 'match', 'steps', 'order'], note: 'Nyquist, tasas de bits, dB y FFT con datos nuevos cada vez.' }
});
