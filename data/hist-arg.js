/* Historia · Historia argentina, de la colonia a hoy.
   El tema cs-hist-x1 (panorama 1810–democracia) venía de data/ampliaciones.js y de la vieja materia "Historia" (conserva su id). */
UTN.addSubject({
  id: 'hist-arg',
  name: 'Historia argentina',
  short: 'Historia argentina',
  color: 'hist',
  blurb: 'De la colonia a hoy: independencia, organización nacional, inmigración, golpes y peronismo, dictadura, Malvinas y democracia. Para entender los debates de ahora.',
  stages: [
  {
    id: 'harg-1', title: 'Conquista y período colonial (1516–1810)', level: 1, req: [],
    lesson: `
<h3>Llegada y fundaciones</h3>
<p>Juan Díaz de <b>Solís</b> llegó al Río de la Plata en 1516. Pedro de <b>Mendoza</b> fundó Buenos Aires en 1536, pero fue abandonada; Juan de <b>Garay</b> la refundó en <b>1580</b>. La colonización más fuerte llegó desde el Perú hacia el noroeste: <b>Santiago del Estero</b> (1553) es la ciudad más antigua del país que sigue existiendo; después, Tucumán, Córdoba y Salta. Desde Chile se fundaron Mendoza y San Juan.</p>
<h3>Una economía al servicio de Potosí</h3>
<p>El centro de todo era la plata de <b>Potosí</b> (en la actual Bolivia). El noroeste le vendía mulas, tejidos y alimentos. Buenos Aires era un rincón marginal: por el <b>monopolio</b> español no podía comerciar legalmente con Europa, así que vivía del <b>contrabando</b>.</p>
<h3>Sociedad</h3>
<p>Era una sociedad jerárquica: españoles <b>peninsulares</b> arriba (los cargos más altos), luego <b>criollos</b> (hijos de españoles nacidos en América), mestizos, indígenas y africanos y afrodescendientes <b>esclavizados</b> (en el censo de 1778 eran cerca de un tercio de la población de Buenos Aires).</p>
<h3>Las reformas borbónicas</h3>
<p>En <b>1776</b> se creó el <b>Virreinato del Río de la Plata</b>, con capital en Buenos Aires (incluía Potosí, Paraguay y la Banda Oriental), y en 1778 se permitió el comercio con más puertos. Buenos Aires creció rápido.</p>
<h3>Invasiones inglesas (1806 y 1807)</h3>
<p>Gran Bretaña ocupó Buenos Aires en 1806. El virrey huyó, y fueron <b>milicias</b> organizadas en la ciudad (con Santiago de Liniers) las que expulsaron a los ingleses, dos veces. Los criollos descubrieron que tenían fuerza militar propia: un antecedente directo de 1810.</p>`,
    exercises: [
      { id: 'harg1-01', type: 'order', q: 'Ordená cronológicamente.',
        lines: ['Solís llega al Río de la Plata', 'Primera fundación de Buenos Aires (Mendoza)', 'Fundación de Santiago del Estero', 'Segunda fundación de Buenos Aires (Garay)', 'Creación del Virreinato del Río de la Plata', 'Invasiones inglesas'],
        explain: '1516 · 1536 · 1553 · 1580 · 1776 · 1806–1807.' },
      { id: 'harg1-02', type: 'mc', q: '¿Por qué Buenos Aires vivía del contrabando en la época colonial?',
        options: [
          { t: 'Porque el monopolio español le prohibía comerciar legalmente con Europa por su puerto.', ok: true, why: 'El comercio oficial pasaba por Lima, lejísimos.' },
          { t: 'Porque no tenía puerto.', ok: false, why: 'Tenía puerto, pero no podía usarlo legalmente para eso.' },
          { t: 'Porque era la capital del Imperio español.', ok: false, why: 'Era una ciudad marginal hasta 1776.' },
          { t: 'Porque producía plata.', ok: false, why: 'La plata venía de Potosí.' }
        ],
        explain: 'La tensión entre Buenos Aires y las restricciones al comercio es una constante que llega hasta 1810 y después.' },
      { id: 'harg1-03', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'Santiago del Estero es la ciudad más antigua de Argentina que sigue existiendo.', ok: true, why: 'Fundada en 1553.' },
          { t: 'En la Buenos Aires colonial casi no había población africana.', ok: false, why: 'Hacia 1778 eran cerca de un tercio de los habitantes.' },
          { t: 'El Virreinato del Río de la Plata incluía Potosí.', ok: true, why: 'Así Buenos Aires controlaba la salida de la plata.' },
          { t: 'Las invasiones inglesas fueron rechazadas por el ejército regular español sin ayuda local.', ok: false, why: 'Fueron decisivas las milicias formadas en la ciudad.' }
        ],
        explain: 'El pasado afro de Argentina fue durante mucho tiempo invisibilizado en los relatos escolares.' },
      { id: 'harg1-04', type: 'match', q: 'Uní cada grupo social colonial con su descripción.',
        pairs: [
          { l: 'Peninsulares', r: 'Españoles nacidos en España, con los cargos más altos' },
          { l: 'Criollos', r: 'Descendientes de españoles nacidos en América' },
          { l: 'Mestizos', r: 'Hijos de europeos e indígenas' },
          { l: 'Esclavizados', r: 'Personas traídas de África por la fuerza y sus descendientes' }
        ],
        explain: 'El resentimiento criollo por quedar fuera de los cargos importantes fue una de las causas de la revolución.' },
      { id: 'harg1-05', type: 'mc', q: '¿Por qué las invasiones inglesas se consideran un antecedente de la Revolución de Mayo?',
        options: [
          { t: 'Porque los criollos se armaron en milicias, vencieron sin ayuda de España y descubrieron su propia fuerza.', ok: true, why: 'Además, el virrey quedó desprestigiado por huir.' },
          { t: 'Porque los ingleses proclamaron la independencia.', ok: false, why: 'Querían conquistar la ciudad para Gran Bretaña.' },
          { t: 'Porque España perdió la ciudad para siempre.', ok: false, why: 'Los ingleses fueron expulsados.' },
          { t: 'No tienen relación.', ok: false, why: 'Es uno de los antecedentes más citados.' }
        ],
        explain: 'Los regimientos formados en 1806 (como Patricios) fueron actores centrales en mayo de 1810.' },
      { id: 'harg1-06', type: 'classify', q: '¿Desde dónde se fundó cada ciudad?', cats: ['Corriente desde el Perú', 'Corriente desde Chile', 'Corriente desde el Atlántico'],
        items: [
          { t: 'San Miguel de Tucumán', c: 0, why: 'Fundada en 1565 por la corriente que bajaba desde el Perú.' },
          { t: 'Mendoza', c: 1, why: 'Cruzando la cordillera.' },
          { t: 'Buenos Aires', c: 2, why: 'Por el Río de la Plata.' },
          { t: 'Córdoba', c: 0, why: 'Parte del avance desde el norte.' },
          { t: 'San Juan', c: 1, why: 'También desde Chile.' }
        ],
        explain: 'Por eso Cuyo estuvo ligado a Chile y el noroeste al Perú durante toda la colonia.' }
    ]
  },
  {
    id: 'cs-hist-x1', title: 'Historia argentina: de 1810 a la democracia', level: 2, req: ['harg-1'],
    lesson: `
<p>Una línea de tiempo para ubicarte:</p>
<table>
<tr><th>Año</th><th>Hecho</th></tr>
<tr><td>1810</td><td><b>Revolución de Mayo</b>: Primera Junta de gobierno en Buenos Aires (en el contexto de la crisis de España invadida por Napoleón).</td></tr>
<tr><td>1816</td><td><b>Declaración de la Independencia</b> en Tucumán (9 de julio).</td></tr>
<tr><td>1820–1852</td><td>Guerras civiles entre <b>unitarios</b> (gobierno centralizado en Buenos Aires) y <b>federales</b> (autonomía de las provincias). Gobierno de <b>Rosas</b>.</td></tr>
<tr><td>1853</td><td><b>Constitución Nacional</b> (después de Caseros, 1852). Buenos Aires se incorpora en 1860.</td></tr>
<tr><td>1880–1916</td><td>Modelo <b>agroexportador</b>, inmigración masiva europea, ferrocarriles. Gobiernos conservadores.</td></tr>
<tr><td>1912 / 1916</td><td><b>Ley Sáenz Peña</b> (voto secreto y obligatorio masculino) → Yrigoyen (UCR) presidente.</td></tr>
<tr><td>1930</td><td>Primer <b>golpe de Estado</b>. Comienza una larga inestabilidad institucional.</td></tr>
<tr><td>1946–1955</td><td>Gobiernos de <b>Perón</b>: industrialización, derechos laborales, voto femenino (1947).</td></tr>
<tr><td>1955–1976</td><td>Alternancia de gobiernos civiles y militares, proscripción del peronismo.</td></tr>
<tr><td>1976–1983</td><td><b>Última dictadura</b>: terrorismo de Estado, desaparición de personas. Guerra de <b>Malvinas</b> (1982).</td></tr>
<tr><td>1983</td><td><b>Recuperación de la democracia</b> (Alfonsín). 1985: Juicio a las Juntas.</td></tr>
<tr><td>1994</td><td><b>Reforma constitucional</b>.</td></tr>
<tr><td>2001</td><td>Crisis económica y social profunda.</td></tr>
</table>
<p>Desde 1983, Argentina tiene el período democrático ininterrumpido más largo de su historia.</p>`,
    exercises: [
      { id: 'cs-hist-x1-01', type: 'order', q: 'Ordená cronológicamente.',
        lines: ['Revolución de Mayo', 'Declaración de la Independencia', 'Sanción de la Constitución Nacional', 'Ley Sáenz Peña', 'Primer golpe de Estado', 'Voto femenino', 'Guerra de Malvinas', 'Recuperación de la democracia'],
        explain: '1810 · 1816 · 1853 · 1912 · 1930 · 1947 · 1982 · 1983.' },
      { id: 'cs-hist-x1-02', type: 'match', q: 'Uní cada año con su hecho.',
        pairs: [
          { l: '1816', r: 'Independencia en Tucumán' },
          { l: '1853', r: 'Constitución Nacional' },
          { l: '1912', r: 'Voto secreto y obligatorio' },
          { l: '1983', r: 'Vuelta de la democracia' },
          { l: '1994', r: 'Reforma constitucional' }
        ],
        explain: 'Con estos cinco años tenés el esqueleto institucional del país.' },
      { id: 'cs-hist-x1-03', type: 'mc', q: '¿Qué enfrentaba a unitarios y federales?',
        options: [
          { t: 'Cómo organizar el país: un gobierno central fuerte en Buenos Aires o provincias con autonomía.', ok: true, why: 'Además estaba en juego el control del puerto y la aduana.' },
          { t: 'Si independizarse o no de España.', ok: false, why: 'Eso ya estaba decidido desde 1816.' },
          { t: 'El voto femenino.', ok: false, why: 'Es un debate muy posterior.' },
          { t: 'La religión oficial.', ok: false, why: 'No era el eje del conflicto.' }
        ],
        explain: 'La Constitución de 1853 adoptó la forma representativa, republicana y federal.' },
      { id: 'cs-hist-x1-04', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'La Ley Sáenz Peña estableció el voto secreto y obligatorio para todos los varones ciudadanos.', ok: true, why: '1912. Permitió el triunfo de Yrigoyen en 1916.' },
          { t: 'Las mujeres votan en Argentina desde 1912.', ok: false, why: 'Desde la ley de 1947 (votaron por primera vez en 1951).' },
          { t: 'Entre 1930 y 1983 hubo varios golpes de Estado.', ok: true, why: '1930, 1943, 1955, 1962, 1966 y 1976.' },
          { t: 'El Juicio a las Juntas juzgó a los responsables de la última dictadura.', ok: true, why: '1985, un hecho con pocos antecedentes en el mundo.' }
        ],
        explain: 'Entender la inestabilidad del siglo XX explica muchos debates actuales.' },
      { id: 'cs-hist-x1-05', type: 'classify', q: '¿A qué período pertenece?',
        cats: ['Siglo XIX', 'Siglo XX'],
        items: [
          { t: 'Batalla de Caseros', c: 0, why: '1852.' },
          { t: 'Inmigración masiva europea (comienzo)', c: 0, why: 'Desde 1880.' },
          { t: 'Industrialización y derechos laborales del peronismo', c: 1, why: '1946–1955.' },
          { t: 'Guerra de Malvinas', c: 1, why: '1982.' },
          { t: 'Gobierno de Rosas', c: 0, why: '1829–1852 (con interrupciones).' }
        ],
        explain: 'Ubicar en el siglo es el primer paso para relacionar causas y consecuencias.' }
    ]
  },
  {
    id: 'harg-3', title: 'Revolución e independencia (1810–1820)', level: 2, req: ['harg-1'],
    lesson: `
<h3>Mayo de 1810</h3>
<p>En 1808 Napoleón invadió España y apresó al rey Fernando VII. En mayo de 1810 llegó la noticia de que había caído la Junta Central de Sevilla, que gobernaba en su nombre. Un <b>Cabildo abierto</b> (22 de mayo) destituyó al virrey y el <b>25 de mayo</b> asumió la <b>Primera Junta</b>: presidente Cornelio <b>Saavedra</b>, secretarios Mariano <b>Moreno</b> y Juan José Paso, y vocales como Manuel <b>Belgrano</b> y Juan José Castelli. Formalmente gobernaba en nombre de Fernando VII, pero empezó un proceso que no tuvo vuelta atrás.</p>
<h3>La guerra</h3>
<ul>
<li>Expediciones al Alto Perú, Paraguay y la Banda Oriental (con resultados diversos).</li>
<li><b>Belgrano</b> creó la bandera (Rosario, 1812) y ganó las batallas de Tucumán (1812) y Salta (1813).</li>
<li><b>Güemes</b> y sus gauchos defendieron la frontera norte con guerra de guerrillas.</li>
<li><b>San Martín</b> armó en Mendoza el Ejército de los Andes, <b>cruzó la cordillera</b> en 1817 y liberó Chile (Chacabuco 1817, Maipú 1818) y luego Lima (1821).</li>
</ul>
<h3>Asamblea del Año XIII y Congreso de Tucumán</h3>
<p>La <b>Asamblea del Año XIII</b> no declaró la independencia, pero dictó la libertad de vientres (los hijos de esclavizadas nacían libres), abolió la mita y la encomienda, los títulos de nobleza y la tortura, y adoptó himno, escudo y moneda propios. El <b>Congreso de Tucumán</b> declaró la <b>independencia el 9 de julio de 1816</b>, de España "y de toda otra dominación extranjera". Discutió si el país sería monarquía o república (Belgrano propuso un rey inca).</p>
<h3>1820: se disuelve el poder central</h3>
<p>Tras la batalla de <b>Cepeda</b> cayó el gobierno central (el Directorio). Cada provincia quedó autónoma: empieza una larga etapa de conflictos sobre cómo organizar el país.</p>`,
    exercises: [
      { id: 'harg3-01', type: 'order', q: 'Ordená cronológicamente.',
        lines: ['Napoleón invade España', 'Primera Junta', 'Belgrano crea la bandera', 'Asamblea del Año XIII', 'Declaración de la Independencia', 'Cruce de los Andes', 'Batalla de Cepeda y caída del poder central'],
        explain: '1808 · 1810 · 1812 · 1813 · 1816 · 1817 · 1820.' },
      { id: 'harg3-02', type: 'match', q: 'Uní cada figura con su papel.',
        pairs: [
          { l: 'Cornelio Saavedra', r: 'Presidente de la Primera Junta' },
          { l: 'Mariano Moreno', r: 'Secretario de la Junta, el ala más radical' },
          { l: 'Manuel Belgrano', r: 'Creó la bandera; batallas de Tucumán y Salta' },
          { l: 'Martín Miguel de Güemes', r: 'Guerra gaucha en la frontera norte' },
          { l: 'José de San Martín', r: 'Cruce de los Andes y campañas de Chile y Perú' }
        ],
        explain: 'La independencia fue un proceso de muchos actores y regiones, no de una sola persona.' },
      { id: 'harg3-03', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'La Primera Junta gobernó formalmente en nombre del rey Fernando VII.', ok: true, why: 'Se la llamó la "máscara de Fernando".' },
          { t: 'La Asamblea del Año XIII declaró la independencia.', ok: false, why: 'La declaró el Congreso de Tucumán en 1816.' },
          { t: 'La libertad de vientres abolió de inmediato toda la esclavitud.', ok: false, why: 'Solo los nacidos desde 1813 eran libres; la abolición total llegó con la Constitución de 1853 (en Buenos Aires, en 1861).' },
          { t: 'San Martín liberó Chile antes de llegar a Lima.', ok: true, why: 'Su plan continental atacaba el centro realista, Lima, por mar desde Chile.' }
        ],
        explain: 'Los "datos escolares" suelen simplificar; los matices explican mejor el proceso.' },
      { id: 'harg3-04', type: 'mc', q: '¿Por qué San Martín decidió cruzar los Andes en lugar de atacar por el Alto Perú?',
        options: [
          { t: 'Porque varias campañas por el Alto Perú habían fracasado; era mejor liberar Chile y atacar Lima, el centro del poder realista, por mar.', ok: true, why: 'Es su "plan continental".' },
          { t: 'Porque Chile estaba vacío.', ok: false, why: 'Estaba en manos realistas.' },
          { t: 'Porque quería conquistar Chile para Buenos Aires.', ok: false, why: 'El objetivo era la independencia de toda la región.' },
          { t: 'Porque se había perdido.', ok: false, why: 'Fue una campaña planificada durante años en Mendoza.' }
        ],
        explain: 'Una decisión estratégica: atacar el corazón del enemigo por donde menos lo esperaba.' },
      { id: 'harg3-05', type: 'classify', q: '¿Qué hizo la Asamblea del Año XIII y qué no?', cats: ['Lo hizo', 'No lo hizo'],
        items: [
          { t: 'Libertad de vientres', c: 0, why: 'Los hijos de esclavizadas nacían libres.' },
          { t: 'Declarar la independencia', c: 1, why: 'Se postergó hasta 1816.' },
          { t: 'Aprobar el himno nacional', c: 0, why: 'Con letra de Vicente López y Planes.' },
          { t: 'Sancionar una constitución', c: 1, why: 'No llegó a hacerlo.' },
          { t: 'Abolir la mita y la encomienda', c: 0, why: 'Formas de trabajo forzado indígena.' }
        ],
        explain: 'Muchas de sus medidas eran actos de soberanía, aunque no se animara a declarar la independencia.' },
      { id: 'harg3-06', type: 'mc', q: 'La independencia se declaró "de los reyes de España… <b>y de toda otra dominación extranjera</b>". ¿Por qué se agregó lo último?',
        options: [
          { t: 'Para despejar sospechas de que se quería entregar el territorio a otra potencia, como Portugal o Gran Bretaña.', ok: true, why: 'Había rumores de negociaciones con monarquías europeas.' },
          { t: 'Porque había una invasión inglesa en ese momento.', ok: false, why: 'Las invasiones fueron en 1806–1807.' },
          { t: 'Para independizarse de Chile.', ok: false, why: 'Chile no dominaba el territorio.' },
          { t: 'Por error de redacción.', ok: false, why: 'Fue un agregado deliberado, días después.' }
        ],
        explain: 'Leer el texto exacto de un documento, y saber por qué se cambió, es trabajo con fuentes.' }
    ]
  },
  {
    id: 'harg-4', title: 'Organización nacional y modelo agroexportador (1820–1916)', level: 2, req: ['harg-3'],
    lesson: `
<h3>Unitarios, federales y Rosas</h3>
<p>Los <b>unitarios</b> querían un gobierno central fuerte desde Buenos Aires; los <b>federales</b>, autonomía provincial. En el fondo estaba el control del puerto y de la aduana (la principal fuente de dinero). <b>Juan Manuel de Rosas</b> gobernó Buenos Aires (1829–1832 y 1835–1852) con la "suma del poder público", manejó las relaciones exteriores del país, persiguió a los opositores y resistió bloqueos de Francia e Inglaterra (Vuelta de Obligado, 1845: hoy Día de la Soberanía Nacional).</p>
<h3>La Constitución y el Estado nacional</h3>
<p>Urquiza derrotó a Rosas en <b>Caseros</b> (1852). En <b>1853</b> se sancionó la Constitución (inspirada en las <i>Bases</i> de Alberdi): representativa, republicana y federal. Buenos Aires se sumó recién en 1860–1861. Las presidencias de <b>Mitre, Sarmiento y Avellaneda</b> (1862–1880) armaron el Estado: ejército, correos, ferrocarriles, escuelas. Argentina, Brasil y Uruguay pelearon la <b>Guerra del Paraguay</b> (1864–1870), que devastó a ese país.</p>
<h3>La "Conquista del Desierto"</h3>
<p>Entre 1878 y 1885, campañas militares (Roca) ocuparon la Pampa y la Patagonia, territorios indígenas. Miles de indígenas murieron o fueron tomados prisioneros y repartidos como servidumbre; las tierras quedaron en pocas manos. En <b>Tierra del Fuego</b>, entre fines del siglo XIX y principios del XX, el pueblo <b>selk'nam</b> fue diezmado por cazadores pagados por estancieros, enfermedades y el traslado a misiones: hoy se lo considera un genocidio.</p>
<h3>El modelo agroexportador (1880–1930)</h3>
<p>Argentina se especializó en exportar <b>carnes y cereales</b> a Europa (sobre todo a Gran Bretaña) e importar manufacturas. Los ferrocarriles, en abanico hacia el puerto de Buenos Aires, llevaban la producción. Llegaron millones de <b>inmigrantes</b> (sobre todo italianos y españoles): en 1914 un 30 % de la población había nacido en el extranjero. La <b>Ley 1420</b> (1884) estableció la educación primaria común, gratuita, obligatoria y laica.</p>
<p>Gobernaba una élite conservadora con fraude electoral. La UCR lo enfrentó (Revolución del Parque, 1890) hasta que la <b>Ley Sáenz Peña</b> (1912) impuso el voto secreto y obligatorio masculino, y en 1916 ganó <b>Yrigoyen</b>.</p>`,
    exercises: [
      { id: 'harg4-01', type: 'mc', q: 'Más allá de los nombres, ¿qué estaba en juego entre unitarios y federales?',
        options: [
          { t: 'Quién controlaba el puerto de Buenos Aires y la renta de su aduana, y cuánta autonomía tenían las provincias.', ok: true, why: 'La aduana era la mayor fuente de ingresos del país.' },
          { t: 'Si seguir siendo parte de España.', ok: false, why: 'La independencia ya estaba decidida.' },
          { t: 'Qué religión adoptar.', ok: false, why: 'No era el eje.' },
          { t: 'Si tener o no bandera.', ok: false, why: 'No era el conflicto.' }
        ],
        explain: 'La disputa por los recursos del puerto atraviesa todo el siglo XIX (y la coparticipación actual tiene ecos de eso).' },
      { id: 'harg4-02', type: 'order', q: 'Ordená cronológicamente.',
        lines: ['Rosas asume por primera vez en Buenos Aires', 'Vuelta de Obligado', 'Batalla de Caseros', 'Sanción de la Constitución Nacional', 'Guerra del Paraguay', 'Campañas militares sobre Pampa y Patagonia', 'Ley 1420 de educación', 'Ley Sáenz Peña'],
        explain: '1829 · 1845 · 1852 · 1853 · 1864–1870 · 1878–1885 · 1884 · 1912.' },
      { id: 'harg4-03', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'En 1914, cerca del 30 % de los habitantes de Argentina había nacido en otro país.', ok: true, why: 'Una de las proporciones más altas del mundo.' },
          { t: 'Buenos Aires firmó la Constitución en 1853 junto con todas las provincias.', ok: false, why: 'Se mantuvo separada hasta 1860–1861.' },
          { t: 'La Ley 1420 estableció la educación primaria gratuita, obligatoria y laica.', ok: true, why: 'Fue clave para integrar a los hijos de inmigrantes.' },
          { t: 'Antes de la Ley Sáenz Peña las elecciones eran limpias.', ok: false, why: 'Eran frecuentes el fraude y el voto cantado.' }
        ],
        explain: 'La Argentina "moderna" se armó en estas décadas: Estado, escuela, inmigración y exportaciones.' },
      { id: 'harg4-04', type: 'classify', q: '¿Rasgo del modelo agroexportador o no?', cats: ['Sí, era parte del modelo', 'No'],
        items: [
          { t: 'Exportar carnes y cereales a Europa', c: 0, why: 'Era la base.' },
          { t: 'Ferrocarriles convergiendo al puerto de Buenos Aires', c: 0, why: 'Para sacar la producción.' },
          { t: 'Industria pesada nacional muy desarrollada', c: 1, why: 'Las manufacturas se importaban.' },
          { t: 'Inmigración europea masiva', c: 0, why: 'Mano de obra para el campo y las ciudades.' },
          { t: 'Inversiones británicas en ferrocarriles y frigoríficos', c: 0, why: 'Gran Bretaña era el socio principal.' }
        ],
        explain: 'El modelo hizo crecer mucho al país, pero lo volvió dependiente de los precios internacionales, como mostró la crisis de 1929.' },
      { id: 'harg4-05', type: 'mc', q: '¿Por qué hoy muchos historiadores cuestionan el nombre "Conquista del Desierto"?',
        options: [
          { t: 'Porque esos territorios no estaban vacíos: vivían allí pueblos indígenas que fueron muertos, desplazados o sometidos.', ok: true, why: 'Llamarlo "desierto" borra a sus habitantes.' },
          { t: 'Porque no hubo ninguna campaña militar.', ok: false, why: 'Hubo campañas militares documentadas.' },
          { t: 'Porque era una selva.', ok: false, why: 'El problema no es el paisaje sino la población.' },
          { t: 'Porque ocurrió en el siglo XX.', ok: false, why: 'Fue entre 1878 y 1885.' }
        ],
        explain: 'Las palabras con que se nombran los hechos llevan un punto de vista: revisarlas es parte del trabajo histórico.' },
      { id: 'harg4-06', type: 'match', q: 'Uní cada nombre con su rol.',
        pairs: [
          { l: 'Rosas', r: 'Gobernador de Buenos Aires con la suma del poder público' },
          { l: 'Urquiza', r: 'Venció a Rosas en Caseros' },
          { l: 'Alberdi', r: 'Escribió las Bases, inspiración de la Constitución' },
          { l: 'Sarmiento', r: 'Presidente impulsor de la educación pública' },
          { l: 'Roca', r: 'Campañas militares sobre la Patagonia; dos veces presidente' }
        ],
        explain: 'Todas estas figuras siguen siendo motivo de debate: conocer qué hicieron permite opinar con fundamento.' }
    ]
  },
  {
    id: 'harg-5', title: 'Radicalismo, golpes y peronismo (1916–1976)', level: 2, req: ['harg-4'],
    lesson: `
<h3>Los gobiernos radicales (1916–1930)</h3>
<p><b>Yrigoyen</b> (UCR) fue el primer presidente elegido con voto secreto. En esos años: la <b>Reforma Universitaria</b> de Córdoba (1918: autonomía y cogobierno), la <b>Semana Trágica</b> (1919, represión de una huelga en Buenos Aires) y la <b>Patagonia Rebelde</b> (1920–1922, fusilamiento de cientos de peones rurales en huelga en Santa Cruz).</p>
<h3>De 1930 a 1943</h3>
<p>El <b>6 de septiembre de 1930</b> el general Uriburu derrocó a Yrigoyen: el <b>primer golpe de Estado</b>. Siguió la "<b>Década Infame</b>": gobiernos conservadores elegidos con fraude. La crisis mundial empujó a producir en el país lo que antes se importaba (industrialización por sustitución de importaciones), y millones de personas migraron del interior a las ciudades.</p>
<h3>El peronismo (1945–1955)</h3>
<p>Tras el golpe de 1943, el coronel <b>Perón</b> ganó apoyo obrero desde la Secretaría de Trabajo (estatuto del peón rural en 1944, aguinaldo en 1945). Cuando fue detenido, el <b>17 de octubre de 1945</b> una enorme movilización logró su liberación. Fue presidente en 1946 y reelecto en 1951. Su gobierno amplió y consolidó esos derechos laborales, nacionalizó los ferrocarriles, impulsó la industria y el <b>voto femenino</b> (1947, con fuerte impulso de <b>Eva Perón</b>). También concentró poder, persiguió opositores y controló la prensa. La Constitución se reformó en 1949.</p>
<h3>Inestabilidad (1955–1976)</h3>
<p>En 1955, tras el bombardeo a la Plaza de Mayo, un golpe (la "Revolución Libertadora") derrocó a Perón y <b>proscribió al peronismo</b> durante 18 años. Se alternaron gobiernos civiles débiles (Frondizi, Illia) y militares (Onganía, 1966; la "Noche de los Bastones Largos" en la universidad). El <b>Cordobazo</b> (1969) mostró el malestar social. Crecieron organizaciones guerrilleras. Perón volvió y fue elegido en 1973; murió en 1974. El gobierno de Isabel Perón se hundió en violencia (la Triple A) y crisis económica.</p>
<p>Golpes de Estado en Argentina: <b>1930, 1943, 1955, 1962, 1966 y 1976</b>.</p>`,
    exercises: [
      { id: 'harg5-01', type: 'order', q: 'Ordená cronológicamente.',
        lines: ['Yrigoyen asume la presidencia', 'Reforma Universitaria', 'Primer golpe de Estado', '17 de octubre', 'Ley de voto femenino', 'Golpe contra Perón', 'Cordobazo', 'Muerte de Perón'],
        explain: '1916 · 1918 · 1930 · 1945 · 1947 · 1955 · 1969 · 1974.' },
      { id: 'harg5-02', type: 'classify', q: '¿Medida o hecho de los gobiernos de Perón (1946–1955)?', cats: ['Sí', 'No'],
        items: [
          { t: 'Voto femenino', c: 0, why: 'Ley de 1947; las mujeres votaron por primera vez en 1951.' },
          { t: 'Ley Sáenz Peña', c: 1, why: 'Es de 1912.' },
          { t: 'Nacionalización de los ferrocarriles', c: 0, why: 'Comprados a capitales británicos en 1948.' },
          { t: 'Reforma de la Constitución de 1949', c: 0, why: 'Incorporó derechos sociales y habilitó la reelección presidencial.' },
          { t: 'Reforma Universitaria', c: 1, why: 'Fue en 1918.' },
          { t: 'Control de la prensa y persecución de opositores', c: 0, why: 'También es parte de su historia.' }
        ],
        explain: 'Para entender un período hay que conocer tanto sus logros como sus costos.' },
      { id: 'harg5-03', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'El peronismo estuvo proscripto entre 1955 y 1973.', ok: true, why: 'No podía presentarse a elecciones.' },
          { t: 'El primer golpe de Estado del siglo XX fue en 1955.', ok: false, why: 'Fue en 1930.' },
          { t: 'La Década Infame se caracterizó por el fraude electoral.', ok: true, why: 'Se lo llamaba "fraude patriótico".' },
          { t: 'La Reforma Universitaria de 1918 impulsó la autonomía y el cogobierno.', ok: true, why: 'Se difundió por toda América Latina.' }
        ],
        explain: 'La alternancia de golpes, fraude y proscripciones explica la fragilidad institucional de la Argentina del siglo XX.' },
      { id: 'harg5-04', type: 'mc', q: '¿Por qué la crisis de 1930 favoreció la industrialización en Argentina?',
        options: [
          { t: 'Porque cayeron las exportaciones y no había divisas para importar manufacturas: hubo que fabricarlas en el país.', ok: true, why: 'Industrialización por sustitución de importaciones.' },
          { t: 'Porque Gran Bretaña regaló fábricas.', ok: false, why: 'No ocurrió.' },
          { t: 'Porque se prohibió la agricultura.', ok: false, why: 'Siguió siendo central.' },
          { t: 'No la favoreció.', ok: false, why: 'La industria creció mucho en los 30 y 40.' }
        ],
        explain: 'Una crisis externa cambió la estructura productiva y, con ella, la sociedad: más obreros industriales y migración interna.' },
      { id: 'harg5-05', type: 'match', q: 'Uní cada hecho con su descripción.',
        pairs: [
          { l: 'Semana Trágica', r: 'Represión de una huelga en Buenos Aires (1919)' },
          { l: 'Patagonia Rebelde', r: 'Fusilamiento de peones huelguistas en Santa Cruz' },
          { l: '17 de octubre', r: 'Movilización que logró liberar a Perón' },
          { l: 'Noche de los Bastones Largos', r: 'Intervención violenta a la universidad (1966)' },
          { l: 'Cordobazo', r: 'Levantamiento obrero y estudiantil en Córdoba (1969)' }
        ],
        explain: 'La conflictividad social y la respuesta represiva atraviesan todo el período.' },
      { id: 'harg5-06', type: 'mc', q: '¿Qué tenían en común los golpes de 1930, 1943, 1955, 1962, 1966 y 1976?',
        options: [
          { t: 'Las Fuerzas Armadas derrocaron a gobiernos constitucionales, con apoyo de distintos sectores civiles.', ok: true, why: 'Los golpes siempre tuvieron aliados civiles.' },
          { t: 'Todos fueron contra gobiernos peronistas.', ok: false, why: '1930 fue contra Yrigoyen, 1962 contra Frondizi, 1966 contra Illia.' },
          { t: 'Todos terminaron con elecciones al año siguiente.', ok: false, why: 'Algunos duraron muchos años.' },
          { t: 'Ninguno usó la violencia.', ok: false, why: 'Fueron por la fuerza.' }
        ],
        explain: 'La inestabilidad institucional del siglo XX es clave para valorar la continuidad democrática desde 1983.' }
    ]
  },
  {
    id: 'harg-6', title: 'Dictadura, Malvinas y democracia (1976–hoy)', level: 2, req: ['harg-5'],
    lesson: `
<h3>La última dictadura (1976–1983)</h3>
<p>El <b>24 de marzo de 1976</b> una junta militar (Videla, Massera, Agosti) tomó el poder: el autodenominado "Proceso de Reorganización Nacional". Aplicó <b>terrorismo de Estado</b>: secuestros, torturas y <b>desaparición forzada</b> de personas en centros clandestinos (como la ESMA), y apropiación de bebés nacidos en cautiverio. La CONADEP documentó 8.961 casos en 1984; los organismos de derechos humanos sostienen la cifra de 30.000 desaparecidos. Las <b>Madres</b> y <b>Abuelas de Plaza de Mayo</b> (que ya recuperaron a más de 130 nietos) fueron clave para denunciarlo. En lo económico, la apertura y el endeudamiento multiplicaron la deuda externa y golpearon a la industria.</p>
<h3>Malvinas (1982)</h3>
<p>El <b>2 de abril de 1982</b> la dictadura ocupó las islas, reclamadas por Argentina desde su ocupación británica en 1833. Gran Bretaña respondió militarmente y el <b>14 de junio</b> las tropas argentinas se rindieron. Murieron <b>649 argentinos</b>. La derrota precipitó el fin de la dictadura. El reclamo de soberanía sigue vigente por vía diplomática (está en la Constitución).</p>
<h3>Democracia (desde 1983)</h3>
<ul>
<li><b>1983:</b> asume Raúl <b>Alfonsín</b>. Informe <b>Nunca Más</b> (1984) y <b>Juicio a las Juntas</b> (1985). Después, las leyes de Punto Final y Obediencia Debida (1986–87) y los indultos (1989–90) frenaron los juicios; fueron anuladas en 2003–2005 y se reabrieron las causas por crímenes de lesa humanidad.</li>
<li><b>1989:</b> hiperinflación. <b>1991:</b> Convertibilidad (1 peso = 1 dólar) y privatizaciones con Menem.</li>
<li><b>1994:</b> reforma constitucional: mandato de 4 años con una reelección, tercer senador por provincia, autonomía de la Ciudad de Buenos Aires y jerarquía constitucional de tratados de derechos humanos.</li>
<li><b>2001:</b> recesión, "corralito" y estallido social; renuncia De la Rúa y le siguen cuatro presidentes en menos de dos semanas (hasta Duhalde). Default y devaluación en 2002.</li>
<li>Desde 1983, Argentina vive su período democrático ininterrumpido más largo.</li>
</ul>`,
    exercises: [
      { id: 'harg6-01', type: 'order', q: 'Ordená cronológicamente.',
        lines: ['Golpe de Estado del 24 de marzo', 'Guerra de Malvinas', 'Asume Alfonsín', 'Juicio a las Juntas', 'Hiperinflación', 'Convertibilidad', 'Reforma constitucional', 'Crisis y "corralito"'],
        explain: '1976 · 1982 · 1983 · 1985 · 1989 · 1991 · 1994 · 2001.' },
      { id: 'harg6-02', type: 'match', q: 'Uní cada presidente con su período.',
        pairs: [
          { l: 'Raúl Alfonsín', r: '1983–1989' },
          { l: 'Carlos Menem', r: '1989–1999' },
          { l: 'Fernando de la Rúa', r: '1999–2001' },
          { l: 'Néstor Kirchner', r: '2003–2007' },
          { l: 'Cristina Fernández de Kirchner', r: '2007–2015' },
          { l: 'Mauricio Macri', r: '2015–2019' }
        ],
        explain: 'Después: Alberto Fernández (2019–2023) y Javier Milei (desde 2023).' },
      { id: 'harg6-03', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'El Juicio a las Juntas (1985) juzgó a los comandantes de la dictadura en un tribunal civil.', ok: true, why: 'Un hecho con pocos antecedentes en el mundo.' },
          { t: 'En la Guerra de Malvinas murieron 649 argentinos.', ok: true, why: 'Además de 255 británicos y 3 isleñas.' },
          { t: 'La reforma de 1994 estableció mandatos presidenciales de 6 años sin reelección.', ok: false, why: 'Al revés: pasó de 6 años sin reelección inmediata a 4 años con una reelección.' },
          { t: 'Las leyes de Punto Final y Obediencia Debida siguen vigentes hoy.', ok: false, why: 'Fueron anuladas por el Congreso (2003) y declaradas inconstitucionales por la Corte (2005).' }
        ],
        explain: 'Memoria, verdad y justicia es un proceso que lleva décadas y sigue abierto.' },
      { id: 'harg6-04', type: 'mc', q: '¿Qué es la <b>desaparición forzada</b> de personas?',
        options: [
          { t: 'La privación de la libertad por agentes del Estado, seguida de negar la detención y ocultar el destino de la persona.', ok: true, why: 'Es un crimen de lesa humanidad, que no prescribe.' },
          { t: 'Que una persona se vaya del país por voluntad propia.', ok: false, why: 'No es forzada ni estatal.' },
          { t: 'Una detención legal con juicio.', ok: false, why: 'La desaparición niega todo proceso legal.' },
          { t: 'Un accidente.', ok: false, why: 'Es un crimen deliberado.' }
        ],
        explain: 'Que el Estado niegue la detención deja a las familias sin respuesta: por eso es tan cruel y por eso no prescribe.' },
      { id: 'harg6-05', type: 'classify', q: '¿Qué cambió la reforma constitucional de 1994?', cats: ['Lo incorporó', 'No'],
        items: [
          { t: 'Mandato presidencial de 4 años con una reelección', c: 0, why: 'Antes eran 6 años sin reelección inmediata.' },
          { t: 'Tercer senador por provincia', c: 0, why: 'Para la primera minoría.' },
          { t: 'Autonomía de la Ciudad de Buenos Aires', c: 0, why: 'Elige su propio jefe de gobierno.' },
          { t: 'Jerarquía constitucional de tratados de derechos humanos', c: 0, why: 'Artículo 75 inciso 22.' },
          { t: 'Voto femenino', c: 1, why: 'Es de 1947.' },
          { t: 'Eliminación del Congreso', c: 1, why: 'No.' }
        ],
        explain: 'La reforma de 1994 es la que rige hoy: vale la pena conocer qué incorporó.' },
      { id: 'harg6-06', type: 'mc', q: '¿Por qué la derrota de Malvinas aceleró el fin de la dictadura?',
        options: [
          { t: 'Porque destruyó el prestigio militar, en medio de una crisis económica y de crecientes denuncias por violaciones a los derechos humanos.', ok: true, why: 'La junta quedó sin apoyo y debió llamar a elecciones.' },
          { t: 'Porque Gran Bretaña ocupó Buenos Aires.', ok: false, why: 'No ocurrió.' },
          { t: 'Porque la ONU disolvió la junta.', ok: false, why: 'No tiene esa facultad.' },
          { t: 'No tuvo relación.', ok: false, why: 'Fue decisiva para la transición.' }
        ],
        explain: 'La guerra buscaba unir al país detrás del régimen y terminó provocando su caída.' },
      { id: 'harg6-07', type: 'mc', q: 'En diciembre de 2001, ¿qué fue el "corralito"?',
        options: [
          { t: 'Una restricción a retirar dinero de los bancos, para frenar la salida de depósitos.', ok: true, why: 'Desató protestas masivas.' },
          { t: 'Un plan de vivienda.', ok: false, why: 'No tiene relación.' },
          { t: 'Una ley de convertibilidad.', ok: false, why: 'La convertibilidad es de 1991; el corralito marcó su final.' },
          { t: 'Un programa deportivo.', ok: false, why: 'No.' }
        ],
        explain: 'La crisis de 2001 es clave para entender la desconfianza en los bancos y en el peso que todavía existe.' }
    ]
  }
  ],
  exam: {
    title: 'Autoevaluación: historia argentina',
    minutes: 35,
    pick: 12,
    types: ['mc', 'tf', 'classify', 'match', 'order'],
    note: 'Colonia, independencia, organización nacional, siglo XX, dictadura y democracia.'
  }
});
