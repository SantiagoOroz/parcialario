/* Áreas de la pantalla de inicio: primero elegís un área (por ejemplo "Ciencias naturales") y adentro la materia (Biología).
   Cada área tiene subgrupos (`subs`) con los ids de sus materias, en el orden en que se muestran.
   Para sumar una materia nueva: agregá su id al subgrupo que corresponda, o poné `area: 'id-del-área'` en UTN.addSubject
   (va al final de esa área). Una materia que no está en ninguna área aparece en "Otras materias", así no se pierde.
   "Aprender a aprender" (apr-meta) no va en ningún área: se muestra arriba de todo como punto de partida. */
UTN.areas = [
  {
    id: 'matfis', icon: '🔢', title: 'Matemática y Física', color: 'mat',
    note: 'Números, formas, cambio y azar. La física está acá porque se resuelve con las mismas herramientas: ecuaciones, gráficos y unidades.',
    subs: [
      { t: 'Matemática', ids: ['mat-arit', 'mat-geo', 'mat-calc', 'mat-disc', 'alglin', 'matcomp'] },
      { t: 'Datos y azar', ids: ['pye'] },
      { t: 'Física', ids: ['cn-fis'] }
    ]
  },
  {
    id: 'naturales', icon: '🌱', title: 'Ciencias naturales', color: 'cn',
    note: 'La vida, el cuerpo, la materia, la Tierra y el espacio. Incluye salud y primeros auxilios.',
    subs: [
      { t: 'Vida y cuerpo', ids: ['cn-bio', 'cuerpo', 'salud'] },
      { t: 'Materia', ids: ['cn-quim'] },
      { t: 'Tierra y espacio', ids: ['cn-geo', 'astronomia'] }
    ]
  },
  {
    id: 'historia', icon: '🏛️', title: 'Historia', color: 'hist',
    note: 'Cómo se sabe lo que pasó, la historia de la Tierra, la de la humanidad por épocas y la de Argentina. Todo se conecta: cada época explica la siguiente.',
    subs: [
      { t: 'Cómo se hace historia', ids: ['hist-metodo'] },
      { t: 'Antes de nosotros', ids: ['hist-tierra'] },
      { t: 'Historia de la humanidad', ids: ['hist-antigua', 'hist-media', 'hist-moderna', 'hist-contemp'] },
      { t: 'Argentina', ids: ['hist-arg'] }
    ]
  },
  {
    id: 'sociedad', icon: '💭', title: 'Sociedad y pensamiento', color: 'cs',
    note: 'Pensar mejor (evidencia, filosofía, psicología) y entender cómo funciona la sociedad: política, derecho y geografía.',
    subs: [
      { t: 'Pensar mejor', ids: ['pensamiento', 'cs-filo', 'psi'] },
      { t: 'Vivir en sociedad', ids: ['politica', 'cs-derecho', 'geografia'] }
    ]
  },
  {
    id: 'dinero', icon: '💰', title: 'Economía y dinero', color: 'pye',
    note: 'Cómo funciona la economía, cómo manejar tu plata y cómo leer un recibo de sueldo, una factura o un balance.',
    subs: [{ ids: ['eco', 'fin', 'contab'] }]
  },
  {
    id: 'lengua', icon: '🗣️', title: 'Lengua e idiomas', color: 'idi',
    note: 'Leer, escribir y argumentar bien en castellano, e inglés para usarlo de verdad.',
    subs: [{ ids: ['cs-lengua', 'ing'] }]
  },
  {
    id: 'compu', icon: '💻', title: 'Computación', color: 'p2',
    note: 'Programar, bases de datos y algoritmos (las materias de la UTN) y cómo funcionan las computadoras, las redes y la seguridad.',
    subs: [
      { t: 'Programación y datos', ids: ['p2t', 'p2p', 'algo', 'bd'] },
      { t: 'Sistemas, redes y seguridad', ids: ['arq', 'redes', 'ciber', 'cf'] },
      { t: 'Videojuegos', ids: ['juegos'] }
    ]
  },
  {
    id: 'ia', icon: '🤖', title: 'Inteligencia artificial', color: 'ia',
    note: 'Fundamentos de machine learning y sus ramas: refuerzo, imágenes, audio, lenguaje y habla.',
    subs: [{ ids: ['ia-fund', 'datos', 'ia-rl', 'ia-vision', 'ia-audio', 'ia-nlp', 'ia-habla'] }]
  },
  {
    id: 'tecno', icon: '🛠️', title: 'Tecnología y oficios', color: 'tec',
    note: 'Electrónica, fabricación y diseño visual: cosas que se aprenden haciendo.',
    subs: [{ ids: ['tec-elec', 'elec2', 'tec-oficios', 'tec-vis'] }]
  },
  {
    id: 'vida', icon: '💪', title: 'Práctica y vida diaria', color: 'pra',
    note: 'Hábitos, vínculos, hablar en público, cuerpo, cocina, música y manejo. Habilidades: se dominan practicando, no solo respondiendo.',
    subs: [
      { t: 'Mente y hábitos', ids: ['pra-mente'] },
      { t: 'Con otras personas', ids: ['soc', 'pra-voz'] },
      { t: 'Cuerpo y casa', ids: ['pra-cuerpo', 'pra-coc'] },
      { t: 'Hacer', ids: ['pra-arte', 'conduccion'] }
    ]
  },
  {
    id: 'puntuales', icon: '📌', title: 'Temas puntuales', color: 'mis',
    note: 'Estudio de algo concreto y pasajero que no es una materia: un proyecto, una entrevista, un hackatón. Cuando deja de servir, se borra su archivo y su línea en index.html (ver FORMATO.md).',
    subs: [{ ids: ['nudos'] }]
  }
];
