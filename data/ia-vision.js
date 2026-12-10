/* Inteligencia Artificial · Procesamiento de imágenes y visión por computadora.
   Árbol: imagen digital → (histograma y umbral) y (filtros / convolución) → redes convolucionales → detección y segmentación */
UTN.addSubject({
  id: 'ia-vision',
  name: 'IA · Procesamiento de imágenes y visión',
  short: 'IA · Imágenes',
  color: 'ia',
  blurb: 'Cómo se guarda una imagen, histogramas, filtros y convolución, bordes, redes convolucionales, detección y segmentación.',
  stages: [
    {
      id: 'ia-vision-1', title: 'La imagen digital: píxeles, canales y resolución', level: 1, req: [],
      lesson: `
<p>Una imagen digital es una <b>matriz de píxeles</b>. Cada píxel guarda números:</p>
<ul>
<li><b>Escala de grises</b>: un valor por píxel, normalmente de 8 bits: 0 = negro, 255 = blanco.</li>
<li><b>Color RGB</b>: tres canales (rojo, verde, azul), cada uno de 0 a 255. (255, 0, 0) es rojo puro; (255, 255, 255) blanco. Son 256³ ≈ 16,7 millones de colores.</li>
<li><b>Transparencia</b>: un cuarto canal alfa (RGBA).</li>
</ul>
<p><b>Tamaño sin comprimir</b> = ancho × alto × canales × bytes por canal. Una foto de 1920 × 1080 RGB de 8 bits ocupa 1920·1080·3 ≈ 6,2 MB.</p>
<p><b>Pasar a grises</b>: no se promedia igual, porque el ojo es más sensible al verde: <code>Y = 0,299·R + 0,587·G + 0,114·B</code>.</p>
<p><b>Compresión</b>: <b>PNG</b> es sin pérdida (ideal para capturas, logos, texto). <b>JPEG</b> es con pérdida: descarta detalle fino que el ojo nota poco (ideal para fotos, malo para texto: aparecen artefactos). Otros espacios de color: <b>HSV</b> (tono, saturación, brillo) facilita separar "todo lo rojo" sin importar la luz.</p>
<p>Para una computadora, la misma cara con otra luz o desde otro ángulo es una matriz de números totalmente distinta: por eso la visión es difícil.</p>`,
      exercises: [
        { id: 'ia-vision-1-01', type: 'steps', q: 'Tamaño de una imagen sin comprimir (datos al azar).',
          gen: (R) => {
            const [w, h] = R.pick([[640, 480], [1280, 720], [1920, 1080], [800, 600], [3840, 2160]]), c = R.pick([1, 3, 4]);
            const bytes = w * h * c, mb = Math.round((bytes / 1e6) * 100) / 100;
            return {
              q: `Una imagen de ${w} × ${h} píxeles con ${c} canal${c > 1 ? 'es' : ''} (${c === 1 ? 'grises' : c === 3 ? 'RGB' : 'RGBA'}) de 8 bits por canal.`,
              steps: [
                { q: '¿Cuántos píxeles tiene?', a: w * h, tol: 0, explain: `${w} · ${h} = ${w * h}` },
                { q: '¿Cuántos bytes ocupa sin comprimir?', a: bytes, tol: 0, hint: '8 bits = 1 byte por canal.', explain: `${w * h} · ${c} = ${bytes} bytes` },
                { q: '¿Cuántos MB son? (1 MB = 1.000.000 bytes, 2 decimales)', a: mb, tol: 0.01, explain: `${bytes} / 1.000.000 ≈ ${mb} MB` }
              ]
            };
          },
          hints: ['píxeles × canales × bytes por canal'],
          explain: 'Por eso se comprime: una sola foto 4K RGB sin comprimir pasa los 24 MB.' },
        { id: 'ia-vision-1-02', type: 'steps', q: 'Convertir un píxel a escala de grises con datos al azar.',
          gen: (R) => {
            const r = R.int(0, 255), g = R.int(0, 255), b = R.int(0, 255);
            const y = Math.round(0.299 * r + 0.587 * g + 0.114 * b);
            return {
              q: `Un píxel vale (R, G, B) = (${r}, ${g}, ${b}). Usá Y = 0,299·R + 0,587·G + 0,114·B.`,
              steps: [{ q: 'Valor de gris Y (redondeado a entero)', a: y, tol: 1, explain: `0,299·${r} + 0,587·${g} + 0,114·${b} ≈ ${y}` }]
            };
          },
          hints: ['El verde es el que más pesa.'],
          explain: 'Los pesos reflejan la sensibilidad del ojo: un verde intenso se ve más brillante que un azul igual de intenso.' },
        { id: 'ia-vision-1-03', type: 'mc', q: '¿Qué color es el píxel RGB (255, 255, 0)?',
          options: [
            { t: 'Amarillo', ok: true, why: 'Rojo + verde al máximo, sin azul: en mezcla de luz da amarillo.' },
            { t: 'Verde', ok: false, why: 'Verde puro sería (0, 255, 0).' },
            { t: 'Blanco', ok: false, why: 'Blanco sería (255, 255, 255).' },
            { t: 'Marrón', ok: false, why: 'El marrón es un naranja oscuro, por ejemplo (120, 70, 20).' }
          ],
          explain: 'En luz (síntesis aditiva) rojo + verde = amarillo, verde + azul = cian, rojo + azul = magenta.' },
        { id: 'ia-vision-1-04', type: 'classify', q: '¿PNG o JPEG?',
          cats: ['Mejor PNG', 'Mejor JPEG'],
          items: [
            { t: 'Captura de pantalla con texto', c: 0, why: 'JPEG deja artefactos alrededor de las letras.' },
            { t: 'Foto de un paisaje para una web', c: 1, why: 'JPEG comprime mucho las fotos con poca pérdida visible.' },
            { t: 'Logo con fondo transparente', c: 0, why: 'PNG admite canal alfa y bordes nítidos.' },
            { t: 'Imagen médica que se va a analizar al píxel', c: 0, why: 'Se necesita sin pérdida.' },
            { t: 'Galería de 500 fotos de vacaciones para compartir', c: 1, why: 'Ahorra mucho espacio.' }
          ],
          explain: 'Sin pérdida (PNG) para gráficos y datos exactos; con pérdida (JPEG) para fotos donde se tolera perder detalle fino.' },
        { id: 'ia-vision-1-05', type: 'tf', q: 'Marcá verdadero o falso.',
          statements: [
            { t: 'En una imagen de 8 bits por canal, cada canal va de 0 a 255.', ok: true, why: '2⁸ = 256 valores.' },
            { t: 'Para pasar a grises lo correcto es promediar R, G y B con el mismo peso.', ok: false, why: 'Funciona, pero no respeta la percepción: el verde debe pesar más.' },
            { t: 'HSV facilita detectar un color aunque cambie la iluminación.', ok: true, why: 'Separa el tono (H) del brillo (V).' },
            { t: 'Para la computadora, la misma cara con otra luz es una matriz de números muy distinta.', ok: true, why: 'Por eso hace falta aprender representaciones robustas.' }
          ],
          explain: 'Todo lo que viene (filtros, redes) son cuentas sobre estas matrices de números.' },
        { id: 'ia-vision-1-06', type: 'match', q: 'Uní cada concepto.',
          pairs: [
            { l: 'Píxel', r: 'El elemento mínimo de la imagen' },
            { l: 'Canal', r: 'Una de las matrices R, G, B o alfa' },
            { l: 'Resolución', r: 'Cantidad de píxeles de ancho por alto' },
            { l: 'Profundidad de bits', r: 'Cuántos valores distintos puede tomar cada canal' },
            { l: 'Canal alfa', r: 'Transparencia' }
          ],
          explain: 'Una imagen RGB es, en el fondo, un tensor de alto × ancho × 3.' }
      ]
    },
    {
      id: 'ia-vision-2', title: 'Histograma, contraste y umbralización', level: 1, req: ['ia-vision-1'],
      lesson: `
<p>El <b>histograma</b> cuenta cuántos píxeles hay de cada valor (0 a 255). Muestra de un vistazo si la imagen está oscura (todo amontonado a la izquierda), clara (a la derecha) o con poco contraste (todo en una franja angosta).</p>
<ul>
<li><b>Brillo</b>: sumar una constante a todos los píxeles (desplaza el histograma).</li>
<li><b>Contraste</b>: multiplicar (estira el histograma). Los valores se recortan a 0..255.</li>
<li><b>Ecualización del histograma</b>: redistribuye los valores para usar todo el rango; mejora imágenes "lavadas" (rayos X, fotos con niebla).</li>
<li><b>Negativo</b>: 255 − valor.</li>
</ul>
<p><b>Umbralización</b> (thresholding): convierte a blanco y negro: si el píxel es mayor que un umbral T → 255, si no → 0. Separa objeto y fondo (escanear un documento, contar células). El método de <b>Otsu</b> elige T automáticamente buscando el que mejor separa dos grupos del histograma. El <b>umbral adaptativo</b> usa un T distinto por zona, útil con iluminación despareja.</p>
<p><b>Operaciones morfológicas</b> sobre imágenes binarias: <b>erosión</b> (achica las manchas blancas, borra puntitos sueltos) y <b>dilatación</b> (las agranda, cierra huecos). Apertura = erosión + dilatación; cierre = dilatación + erosión.</p>`,
      exercises: [
        { id: 'ia-vision-2-01', type: 'mc', q: 'El histograma de una foto tiene casi todos los píxeles entre 0 y 60. ¿Cómo es la foto?',
          options: [
            { t: 'Muy oscura (subexpuesta).', ok: true, why: 'Valores bajos = oscuro.' },
            { t: 'Muy clara.', ok: false, why: 'Sería con los valores cerca de 255.' },
            { t: 'Con mucho contraste.', ok: false, why: 'Usa solo una franja chica del rango: poco contraste.' },
            { t: 'No se puede saber nada.', ok: false, why: 'El histograma dice mucho del brillo y el contraste.' }
          ],
          explain: 'Para mejorarla se puede subir el brillo o, mejor, estirar o ecualizar el histograma.' },
        { id: 'ia-vision-2-02', type: 'steps', q: 'Umbralizar y modificar píxeles (datos al azar).',
          gen: (R) => {
            const T = R.pick([100, 128, 150]), v = R.int(40, 220), b = R.pick([30, 50, -40]), v2 = R.int(150, 250), k = R.pick([1.5, 2]);
            return {
              q: `Un píxel de gris vale ${v}. Umbral T = ${T}.`,
              steps: [
                { q: `Tras umbralizar (> ${T} → 255, si no → 0), ¿cuánto vale?`, a: v > T ? 255 : 0, tol: 0, explain: `${v} ${v > T ? '>' : '≤'} ${T} → ${v > T ? 255 : 0}` },
                { q: `Negativo del píxel original (255 − ${v})`, a: 255 - v, tol: 0, explain: `255 − ${v} = ${255 - v}` },
                { q: `Sumándole brillo ${b} (recortando a 0..255)`, a: Math.max(0, Math.min(255, v + b)), tol: 0, explain: `${v} + (${b}) = ${v + b} → ${Math.max(0, Math.min(255, v + b))}` },
                { q: `Otro píxel vale ${v2}. Multiplicado por ${k} para subir el contraste, recortado a 0..255`, a: Math.min(255, Math.round(v2 * k)), tol: 0, explain: `${v2}·${k} = ${Math.round(v2 * k)} → se recorta a ${Math.min(255, Math.round(v2 * k))}` }
              ]
            };
          },
          hints: ['Los valores se recortan: nada baja de 0 ni pasa de 255 (saturación).'],
          explain: 'Al recortar se pierde información: varios píxeles distintos quedan todos en 255 ("quemados").' },
        { id: 'ia-vision-2-03', type: 'mc', q: 'Escaneás un documento con una sombra en una esquina y un umbral fijo deja esa esquina toda negra. ¿Qué conviene?',
          options: [
            { t: 'Umbral adaptativo: calcula un umbral distinto para cada zona.', ok: true, why: 'Compensa la iluminación despareja.' },
            { t: 'Subir el umbral fijo.', ok: false, why: 'Empeoraría: más zona quedaría negra.' },
            { t: 'Convertir a JPEG.', ok: false, why: 'El formato no arregla la iluminación.' },
            { t: 'Dilatar toda la imagen muchas veces.', ok: false, why: 'Deforma el texto sin resolver la sombra.' }
          ],
          explain: 'Las apps de escaneo del celular usan umbrales adaptativos para que el texto se lea parejo.' },
        { id: 'ia-vision-2-04', type: 'match', q: 'Uní cada operación con su efecto.',
          pairs: [
            { l: 'Ecualización', r: 'Reparte los valores para usar todo el rango' },
            { l: 'Umbralización', r: 'Deja la imagen en blanco y negro' },
            { l: 'Otsu', r: 'Elige el umbral automáticamente' },
            { l: 'Erosión', r: 'Achica las manchas blancas y borra puntos sueltos' },
            { l: 'Dilatación', r: 'Agranda las manchas y cierra huecos' }
          ],
          explain: 'Estas operaciones clásicas siguen usándose para preparar imágenes antes de un modelo.' },
        { id: 'ia-vision-2-05', type: 'tf', q: 'Marcá verdadero o falso.',
          statements: [
            { t: 'El histograma dice dónde está cada píxel en la imagen.', ok: false, why: 'Solo cuenta cuántos hay de cada valor; pierde la posición.' },
            { t: 'Dos imágenes muy distintas pueden tener el mismo histograma.', ok: true, why: 'Si reordenás los píxeles, el histograma no cambia.' },
            { t: 'Una apertura (erosión y después dilatación) ayuda a borrar ruido de puntitos.', ok: true, why: 'La erosión borra los puntitos y la dilatación devuelve el tamaño a lo que quedó.' },
            { t: 'El negativo de un píxel blanco (255) es 0.', ok: true, why: '255 − 255 = 0.' }
          ],
          explain: 'El histograma es un resumen útil pero incompleto: no sabe de formas ni posiciones.' },
        { id: 'ia-vision-2-06', type: 'order', q: 'Ordená un proceso clásico para contar monedas en una foto sobre fondo oscuro.',
          lines: ['Pasar la imagen a escala de grises', 'Umbralizar (por ejemplo con Otsu) para separar monedas y fondo', 'Aplicar una apertura para borrar puntitos de ruido', 'Contar las manchas blancas conectadas'],
          distractors: ['Pasar la imagen a JPEG de baja calidad'],
          explain: 'Antes del deep learning, la visión eran cadenas así de operaciones diseñadas a mano. Siguen siendo útiles si el problema es controlado.' }
      ]
    },
    {
      id: 'ia-vision-3', title: 'Filtros y convolución: desenfoque, bordes y ruido', level: 2, req: ['ia-vision-1'],
      lesson: `
<p>Una <b>convolución</b> desliza un <b>núcleo</b> (kernel, una matriz chica, por ejemplo 3×3) por la imagen. En cada posición multiplica cada valor del núcleo por el píxel que tiene debajo, suma todo, y ese es el píxel de salida.</p>
<ul>
<li><b>Desenfoque de caja</b>: núcleo con todos 1/9: promedia los vecinos. El <b>gaussiano</b> pesa más el centro: desenfoque más natural.</li>
<li><b>Enfoque</b> (sharpen): realza la diferencia entre un píxel y sus vecinos.</li>
<li><b>Sobel</b>: detecta <b>bordes</b> (cambios bruscos de intensidad) en dirección horizontal o vertical. Por ejemplo, el núcleo [−1 0 1; −2 0 2; −1 0 1] responde a bordes verticales.</li>
<li><b>Filtro de mediana</b>: no es convolución; toma la mediana de los vecinos. Es el mejor contra el ruido "sal y pimienta" (puntos blancos y negros sueltos) porque ignora valores extremos y conserva bordes.</li>
</ul>
<p><b>Tamaño de la salida</b> para una imagen de N×N, núcleo K×K, relleno P (padding, bordes de ceros) y paso S (stride):</p>
<p><code>salida = (N − K + 2P) / S + 1</code></p>
<p>Con K = 3, P = 1, S = 1 la salida queda del mismo tamaño. Con S = 2 se reduce a la mitad.</p>`,
      exercises: [
        { id: 'ia-vision-3-01', type: 'steps', q: 'Aplicar un núcleo a una zona de 3×3 (datos al azar).',
          gen: (R) => {
            const p = R.sample(9, () => R.int(0, 9));
            const k = R.pick([[0, -1, 0, -1, 5, -1, 0, -1, 0], [-1, 0, 1, -2, 0, 2, -1, 0, 1], [1, 1, 1, 1, 1, 1, 1, 1, 1]]);
            const nom = k[4] === 5 ? 'de enfoque' : k[0] === -1 ? 'Sobel (bordes verticales)' : 'de suma de vecinos (antes de dividir por 9)';
            const s = p.reduce((t, v, i) => t + v * k[i], 0);
            const fila = (a) => [a.slice(0, 3), a.slice(3, 6), a.slice(6, 9)].map((r) => r.join('  ')).join(' | ');
            return {
              q: `Zona de la imagen (filas separadas por |): ${fila(p)}. Núcleo ${nom}: ${fila(k)}.`,
              steps: [{ q: 'Valor de salida en el centro (multiplicar posición por posición y sumar)', a: s, tol: 0, hint: 'Son 9 productos: arriba a la izquierda con arriba a la izquierda, etc.', explain: p.map((v, i) => `${v}·${k[i]}`).join(' + ') + ` = ${s}` }]
            };
          },
          hints: ['En redes neuronales se hace exactamente esta cuenta, sin "dar vuelta" el núcleo (técnicamente es una correlación).'],
          explain: 'Una convolución es una suma ponderada de los vecinos: los pesos del núcleo definen qué detecta.' },
        { id: 'ia-vision-3-02', type: 'steps', q: 'Tamaño de la salida de una convolución (datos al azar).',
          gen: (R) => {
            const N = R.pick([28, 32, 64, 224, 100]), K = R.pick([3, 5]), P = R.pick([0, 1, 2]), S = R.pick([1, 2]);
            const num = N - K + 2 * P;
            const out = Math.floor(num / S) + 1;
            return {
              q: `Imagen de ${N}×${N}, núcleo ${K}×${K}, relleno P = ${P}, paso S = ${S}.`,
              steps: [
                { q: 'N − K + 2P', a: num, tol: 0, explain: `${N} − ${K} + 2·${P} = ${num}` },
                { q: 'Tamaño de salida (por lado): ⌊(N − K + 2P)/S⌋ + 1', a: out, tol: 0, explain: `⌊${num}/${S}⌋ + 1 = ${out}` }
              ]
            };
          },
          hints: ['Si la división no es exacta, se redondea hacia abajo.'],
          explain: 'Esta fórmula se usa todo el tiempo para diseñar redes convolucionales.' },
        { id: 'ia-vision-3-03', type: 'mc', q: 'Una foto tiene ruido "sal y pimienta" (puntos blancos y negros sueltos). ¿Qué filtro conviene?',
          options: [
            { t: 'Mediana: ignora los valores extremos y conserva los bordes.', ok: true, why: 'Un punto blanco suelto queda como valor extremo y la mediana lo descarta.' },
            { t: 'Desenfoque de caja.', ok: false, why: 'Mezcla el punto con sus vecinos: lo atenúa pero lo desparrama y emborrona todo.' },
            { t: 'Enfoque (sharpen).', ok: false, why: 'Realza diferencias: los puntos se notan más.' },
            { t: 'Sobel.', ok: false, why: 'Detecta bordes; los puntos de ruido aparecerían como bordes.' }
          ],
          explain: 'Promediar (caja, gaussiano) sirve para ruido suave tipo grano; la mediana, para valores extremos sueltos.' },
        { id: 'ia-vision-3-04', type: 'match', q: 'Uní cada núcleo o filtro con su efecto.',
          pairs: [
            { l: 'Todos 1/9', r: 'Desenfoque de caja (promedio)' },
            { l: 'Gaussiano', r: 'Desenfoque suave, pesa más el centro' },
            { l: 'Sobel', r: 'Resalta bordes en una dirección' },
            { l: 'Enfoque', r: 'Realza diferencias con los vecinos' },
            { l: 'Mediana', r: 'Quita ruido sal y pimienta' }
          ],
          explain: 'Los núcleos de una red convolucional no se diseñan a mano: se aprenden, y las primeras capas terminan pareciéndose a estos.' },
        { id: 'ia-vision-3-05', type: 'tf', q: 'Marcá verdadero o falso.',
          statements: [
            { t: 'Un borde es un cambio brusco de intensidad entre píxeles vecinos.', ok: true, why: 'Por eso se detecta con diferencias (derivadas).' },
            { t: 'Con núcleo 3×3, relleno 1 y paso 1, la salida tiene el mismo tamaño que la entrada.', ok: true, why: '(N − 3 + 2)/1 + 1 = N.' },
            { t: 'Usar paso 2 duplica el tamaño de la salida.', ok: false, why: 'Lo reduce aproximadamente a la mitad.' },
            { t: 'Un desenfoque fuerte antes de detectar bordes ayuda a ignorar detalles finos y ruido.', ok: true, why: 'Es lo que hace el detector de Canny (suaviza y después busca bordes).' }
          ],
          explain: 'Suavizar y diferenciar son las dos operaciones base de casi todo el procesamiento clásico.' },
        { id: 'ia-vision-3-06', type: 'mc', q: 'El núcleo de Sobel [−1 0 1; −2 0 2; −1 0 1] se aplica sobre una zona totalmente uniforme (todos los píxeles valen 100). ¿Qué da?',
          options: [
            { t: '0: no hay borde.', ok: true, why: 'Los pesos suman 0, y con todos los píxeles iguales los positivos y negativos se cancelan.' },
            { t: '100', ok: false, why: 'Eso daría un núcleo que deja pasar el centro.' },
            { t: '400', ok: false, why: 'Solo con valores distintos a izquierda y derecha.' },
            { t: 'Un valor negativo grande.', ok: false, why: 'Se cancelan exactamente.' }
          ],
          explain: 'Los detectores de bordes tienen pesos que suman 0: responden a cambios, no al nivel de brillo.' }
      ]
    },
    {
      id: 'ia-vision-4', title: 'Redes convolucionales (CNN)', level: 3, req: ['ia-vision-3'],
      lesson: `
<p>Una <b>red neuronal convolucional</b> (CNN) aprende sus propios núcleos. Partes típicas:</p>
<ul>
<li><b>Capa convolucional</b>: muchos núcleos aprendidos; cada uno produce un <b>mapa de características</b> (feature map).</li>
<li><b>Activación</b> ReLU después de cada convolución.</li>
<li><b>Pooling</b> (por ejemplo max pooling 2×2): se queda con el máximo de cada bloque y reduce el tamaño a la mitad. Da algo de tolerancia a pequeños corrimientos.</li>
<li>Al final, capas densas y <b>softmax</b> para dar la probabilidad de cada clase.</li>
</ul>
<p><b>Jerarquía</b>: las primeras capas detectan bordes y colores; las del medio, texturas y partes (ojos, ruedas); las últimas, objetos enteros.</p>
<p><b>Por qué funcionan</b>: comparten pesos (el mismo núcleo se usa en toda la imagen) y miran vecindarios locales. Tienen muchos menos parámetros que una red densa.</p>
<p><b>Parámetros de una capa convolucional</b> = (K·K·canales de entrada + 1) · cantidad de núcleos (el +1 es el sesgo de cada núcleo).</p>
<p><b>Transferencia de aprendizaje</b>: se toma una red ya entrenada con millones de imágenes (ImageNet) y se reentrenan solo las últimas capas con tus pocas fotos. Así alcanzan cientos de ejemplos en lugar de millones. También se usa <b>aumento de datos</b>: rotar, voltear, recortar o cambiar el brillo de las fotos al entrenar.</p>
<p>Hoy también se usan <b>transformers de visión</b> (ViT), que parten la imagen en parches y usan atención (ver la materia de lenguaje natural).</p>`,
      exercises: [
        { id: 'ia-vision-4-01', type: 'steps', q: 'Parámetros de una capa convolucional (datos al azar).',
          gen: (R) => {
            const K = R.pick([3, 5]), Cin = R.pick([1, 3, 16, 32]), Cout = R.pick([8, 16, 32, 64]);
            const pk = K * K * Cin + 1;
            return {
              q: `Capa convolucional con ${Cout} núcleos de ${K}×${K} sobre una entrada de ${Cin} canal${Cin > 1 ? 'es' : ''}.`,
              steps: [
                { q: 'Parámetros por núcleo (pesos + 1 sesgo)', a: pk, tol: 0, explain: `${K}·${K}·${Cin} + 1 = ${pk}` },
                { q: 'Parámetros totales de la capa', a: pk * Cout, tol: 0, explain: `${pk} · ${Cout} = ${pk * Cout}` }
              ]
            };
          },
          hints: ['Cada núcleo tiene profundidad igual a los canales de entrada.'],
          explain: 'El número no depende del tamaño de la imagen: es la ventaja de compartir pesos.' },
        { id: 'ia-vision-4-02', type: 'mc', q: '¿Qué hace un max pooling de 2×2 sobre un mapa de 32×32?',
          options: [
            { t: 'Lo reduce a 16×16 quedándose con el máximo de cada bloque de 2×2.', ok: true, why: 'Cada bloque de 4 valores se convierte en uno.' },
            { t: 'Lo agranda a 64×64.', ok: false, why: 'El pooling reduce.' },
            { t: 'Calcula el promedio de toda la imagen.', ok: false, why: 'Eso sería un pooling global promedio.' },
            { t: 'Aprende nuevos núcleos.', ok: false, why: 'El max pooling no tiene parámetros.' }
          ],
          explain: 'El pooling reduce el tamaño (menos cálculo) y da tolerancia a que el objeto se corra unos píxeles.' },
        { id: 'ia-vision-4-03', type: 'order', q: 'Ordená, de la primera a la última, lo que suelen detectar las capas de una CNN entrenada.',
          lines: ['Bordes y manchas de color', 'Texturas y esquinas', 'Partes de objetos (ojos, ruedas)', 'Objetos completos (cara, auto)'],
          explain: 'Cada capa combina lo que detectó la anterior: es una jerarquía de lo simple a lo complejo.' },
        { id: 'ia-vision-4-04', type: 'mc', q: 'Tenés solo 300 fotos de 3 enfermedades de hojas de yerba mate. ¿Qué conviene?',
          options: [
            { t: 'Transferencia de aprendizaje: partir de una red entrenada en ImageNet y reentrenar las últimas capas, con aumento de datos.', ok: true, why: 'Reutiliza lo aprendido sobre bordes, texturas y formas.' },
            { t: 'Entrenar una CNN gigante desde cero.', ok: false, why: 'Con 300 fotos sobreajustaría muchísimo.' },
            { t: 'No se puede hacer nada con tan pocas fotos.', ok: false, why: 'Con transferencia se logra bastante.' },
            { t: 'Usar solo el histograma de color.', ok: false, why: 'Podría ayudar algo, pero pierde la forma y textura de las manchas.' }
          ],
          explain: 'La transferencia de aprendizaje es lo primero que se prueba cuando hay pocos datos.' },
        { id: 'ia-vision-4-05', type: 'tf', q: 'Marcá verdadero o falso.',
          statements: [
            { t: 'Una CNN usa el mismo núcleo en todas las posiciones de la imagen.', ok: true, why: 'Pesos compartidos: un gato arriba o abajo activa el mismo detector.' },
            { t: 'Voltear horizontalmente las fotos de entrenamiento siempre es un buen aumento de datos.', ok: false, why: 'No para texto o dígitos: una "b" volteada parece una "d".' },
            { t: 'Una red densa sobre una imagen de 224×224×3 necesita muchísimos más parámetros que una CNN.', ok: true, why: 'Conectaría cada píxel con cada neurona.' },
            { t: 'Los transformers de visión parten la imagen en parches.', ok: true, why: 'Tratan cada parche como un "token".' }
          ],
          explain: 'Elegir el aumento de datos requiere pensar qué transformaciones no cambian la clase.' },
        { id: 'ia-vision-4-06', type: 'match', q: 'Uní cada parte de una CNN.',
          pairs: [
            { l: 'Capa convolucional', r: 'Núcleos aprendidos que producen mapas de características' },
            { l: 'ReLU', r: 'Agrega no linealidad' },
            { l: 'Max pooling', r: 'Reduce el tamaño quedándose con máximos' },
            { l: 'Softmax final', r: 'Probabilidad de cada clase' }
          ],
          explain: 'La arquitectura clásica (LeNet, AlexNet, VGG) repite conv → ReLU → pooling varias veces.' }
      ]
    },
    {
      id: 'ia-vision-5', title: 'Detección, segmentación y visión en la vida real', level: 3, req: ['ia-vision-4'],
      lesson: `
<table>
<tr><th>Tarea</th><th>Responde</th><th>Salida</th></tr>
<tr><td><b>Clasificación</b></td><td>¿Qué hay?</td><td>Una etiqueta para toda la imagen</td></tr>
<tr><td><b>Detección</b></td><td>¿Qué hay y dónde?</td><td>Cajas (bounding boxes) con etiqueta y confianza (YOLO, Faster R-CNN)</td></tr>
<tr><td><b>Segmentación semántica</b></td><td>¿Qué clase es cada píxel?</td><td>Un mapa: cada píxel = persona, calle, cielo…</td></tr>
<tr><td><b>Segmentación de instancias</b></td><td>Además, ¿cuál de todas?</td><td>Separa persona 1 de persona 2</td></tr>
</table>
<p><b>IoU</b> (intersección sobre unión) mide qué tan bien coincide una caja predicha con la real: área de la intersección / área de la unión. 1 = perfecta, 0 = no se tocan. Una detección suele contar como acierto si IoU ≥ 0,5.</p>
<p><b>Supresión de no máximos</b> (NMS): cuando el detector propone varias cajas superpuestas para el mismo objeto, se queda con la de mayor confianza y descarta las que se superponen mucho con ella.</p>
<p>Otras tareas: <b>OCR</b> (reconocer texto), estimación de pose (esqueleto de una persona), seguimiento en video, reconstrucción 3D, generación de imágenes (modelos de difusión).</p>
<p><b>Cuidado</b>: el reconocimiento facial en espacios públicos tiene problemas de privacidad y sesgo; las imágenes pueden ser manipuladas ("ejemplos adversarios": cambios invisibles que engañan al modelo).</p>`,
      exercises: [
        { id: 'ia-vision-5-01', type: 'classify', q: '¿Qué tarea de visión necesita cada caso?',
          cats: ['Clasificación', 'Detección', 'Segmentación'],
          items: [
            { t: 'Decir si una radiografía muestra neumonía o no', c: 0, why: 'Una etiqueta para toda la imagen.' },
            { t: 'Contar y ubicar los autos en una cámara de tránsito', c: 1, why: 'Hace falta dónde está cada uno: cajas.' },
            { t: 'Un auto autónomo que necesita saber qué píxeles son calle', c: 2, why: 'Clase por píxel.' },
            { t: 'Recortar a una persona del fondo para una videollamada', c: 2, why: 'Necesita el contorno exacto.' },
            { t: 'Encontrar caras en una foto grupal para enfocarlas', c: 1, why: 'Una caja por cara.' }
          ],
          explain: 'Cuanto más detallada la salida (etiqueta → cajas → píxeles), más caro etiquetar los datos de entrenamiento.' },
        { id: 'ia-vision-5-02', type: 'steps', q: 'Calcular el IoU de dos cajas (datos al azar). Cada caja es (x1, y1, x2, y2), con esquinas superior izquierda e inferior derecha.',
          gen: (R) => {
            const ax = R.int(0, 4), ay = R.int(0, 4), aw = R.int(4, 8), ah = R.int(4, 8);
            const bx = ax + R.int(1, 3), by = ay + R.int(1, 3), bw = R.int(4, 8), bh = R.int(4, 8);
            const A = [ax, ay, ax + aw, ay + ah], B = [bx, by, bx + bw, by + bh];
            const iw = Math.max(0, Math.min(A[2], B[2]) - Math.max(A[0], B[0])), ih = Math.max(0, Math.min(A[3], B[3]) - Math.max(A[1], B[1]));
            const inter = iw * ih, uni = aw * ah + bw * bh - inter, iou = Math.round((inter / uni) * 1000) / 1000;
            return {
              q: `Caja real A = (${A.join(', ')}). Caja predicha B = (${B.join(', ')}).`,
              steps: [
                { q: 'Área de A', a: aw * ah, tol: 0, explain: `${aw} · ${ah} = ${aw * ah}` },
                { q: 'Área de B', a: bw * bh, tol: 0, explain: `${bw} · ${bh} = ${bw * bh}` },
                { q: 'Área de la intersección', a: inter, tol: 0, hint: 'Ancho = min(x2) − max(x1); alto = min(y2) − max(y1).', explain: `${iw} · ${ih} = ${inter}` },
                { q: 'IoU = intersección / unión (3 decimales)', a: iou, tol: 0.002, hint: 'Unión = A + B − intersección.', explain: `${inter} / (${aw * ah} + ${bw * bh} − ${inter}) = ${inter}/${uni} ≈ ${iou}` }
              ]
            };
          },
          hints: ['Se resta la intersección en la unión para no contarla dos veces.'],
          explain: 'Con IoU ≥ 0,5 la detección se suele contar como correcta en las métricas estándar.' },
        { id: 'ia-vision-5-03', type: 'mc', q: 'Un detector propone 5 cajas casi iguales sobre el mismo perro. ¿Qué paso las reduce a una?',
          options: [
            { t: 'Supresión de no máximos (NMS).', ok: true, why: 'Se queda con la de mayor confianza y elimina las que se superponen mucho con ella.' },
            { t: 'Max pooling.', ok: false, why: 'Es una capa interna de la red, no un filtrado de cajas.' },
            { t: 'Umbralización de Otsu.', ok: false, why: 'Es para separar objeto y fondo en una imagen de grises.' },
            { t: 'Ecualización del histograma.', ok: false, why: 'Mejora el contraste, no filtra detecciones.' }
          ],
          explain: 'NMS usa el IoU para decidir qué cajas son "la misma detección".' },
        { id: 'ia-vision-5-04', type: 'tf', q: 'Marcá verdadero o falso.',
          statements: [
            { t: 'La segmentación de instancias distingue a cada persona por separado.', ok: true, why: 'La semántica solo diría "persona" en todos esos píxeles.' },
            { t: 'Un IoU de 1 significa que las cajas no se tocan.', ok: false, why: 'IoU = 1 es coincidencia perfecta; 0 es que no se tocan.' },
            { t: 'Cambios casi invisibles en una imagen pueden hacer que una red se equivoque con mucha confianza.', ok: true, why: 'Son los ejemplos adversarios.' },
            { t: 'OCR es reconocer texto en imágenes.', ok: true, why: 'Optical Character Recognition.' }
          ],
          explain: 'La visión moderna es muy precisa en promedio, pero frágil ante casos raros o manipulados.' },
        { id: 'ia-vision-5-05', type: 'mc', q: 'Querés detectar baches en calles de tu ciudad. ¿Qué es lo más importante para que funcione en la vida real?',
          options: [
            { t: 'Fotos variadas de tus calles: distintas luces, lluvia, sombras y tipos de pavimento, bien etiquetadas.', ok: true, why: 'El modelo aprende lo que ve; si las fotos son siempre de día y secas, fallará de noche o con lluvia.' },
            { t: 'Usar la red más grande que exista.', ok: false, why: 'Sin datos representativos, una red grande igual falla.' },
            { t: 'Fotos de internet de otras ciudades, aunque no se parezcan.', ok: false, why: 'Sirven de punto de partida, pero hay que ajustar con datos locales.' },
            { t: 'Guardar todo en PNG.', ok: false, why: 'El formato importa poco frente a la variedad de datos.' }
          ],
          explain: 'En visión aplicada, los datos (variados y bien etiquetados) suelen importar más que la arquitectura.' }
      ]
    }
  ],
  exam: { title: 'Simulacro de procesamiento de imágenes', minutes: 30, pick: 12, types: ['mc', 'tf', 'classify', 'match', 'steps', 'order'], note: 'Cuentas de tamaño, convolución e IoU con datos nuevos cada vez.' }
});
