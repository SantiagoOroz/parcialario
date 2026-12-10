/* Mapa de materias: qué conviene saber antes de qué, y cuáles son habilidades (se aprenden haciendo).
   Todo es una RECOMENDACIÓN: la app nunca bloquea nada. Los requisitos se pueden editar desde la pantalla "Mapa". */
UTN.setMapa({
  /* "X": [lo que conviene tener avanzado antes] */
  prereq: {
    p2p: ['p2t'],
    pye: ['mat-arit'],
    'mat-geo': ['mat-arit'],
    'mat-calc': ['mat-geo'],
    'mat-disc': ['mat-arit'],
    'cn-fis': ['mat-arit'],
    'cn-bio': ['cn-quim'],
    'cn-geo': ['cn-fis'],
    'cs-filo': ['cs-lengua'],
    'tec-elec': ['cn-fis'],
    redes: ['arq'],
    ciber: ['redes'],
    cf: ['redes'],
    fin: ['mat-arit'],
    'ia-fund': ['pye'],
    'ia-rl': ['ia-fund'],
    'ia-vision': ['ia-fund'],
    'ia-audio': ['mat-geo'],
    'ia-nlp': ['ia-fund'],
    'ia-habla': ['ia-audio', 'ia-nlp'],
    algo: ['p2t', 'mat-disc'],
    eco: ['mat-arit'],
    psi: ['apr-meta'],
    // materias nuevas (nudos se empieza de cero)
    astronomia: ['cn-fis'],
    cuerpo: ['cn-bio']
  },
  /* Árbol de temas DENTRO de cada materia: "tema": [temas de la misma materia que conviene saber antes].
     [] = se puede empezar de cero. Un tema que no aparece acá (ni trae `req` en su archivo) depende del anterior de la lista.
     También se edita desde la pantalla de cada materia (tus cambios se guardan aparte). */
  temas: {
    // Programación II · teoría
    'p2t-def': [], 'p2t-1': [], 'p2t-2': ['p2t-1'], 'p2t-3': ['p2t-2'], 'p2t-4': ['p2t-2'], 'p2t-5': ['p2t-2'],
    'p2t-6': ['p2t-5'], 'p2t-7': ['p2t-2'], 'p2t-8': ['p2t-6'], 
    // Programación II · práctica
    'p2p-nb': [], 'p2p-1': [], 'p2p-2': ['p2p-1'], 'p2p-3': ['p2p-1'], 'p2p-4': ['p2p-2', 'p2p-3'], 'p2p-5': ['p2p-1'],
    'p2p-6': ['p2p-4', 'p2p-5'], 'p2p-7': ['p2p-4', 'p2p-5'], 'p2p-8': ['p2p-2'], 
    // Base de datos
    'bd-def': [], 'bd-1': [], 'bd-2': ['bd-1'], 'bd-3': ['bd-1'], 'bd-4': ['bd-2', 'bd-3'], 'bd-5': ['bd-4'], 'bd-erp': ['bd-1'],
    'bd-pg': [], 'bd-6': ['bd-4', 'bd-pg'], 'bd-7': ['bd-4'], 'bd-8': ['bd-6', 'bd-7'], 'bd-9': ['bd-4'],
    // Probabilidad y estadística
    'pye-def': [], 'pye-1': [], 'pye-2': ['pye-1'], 'pye-3': ['pye-2'], 'pye-4': ['pye-2'], 'pye-5': ['pye-4'], 'pye-6': ['pye-4'],
    'pye-7': ['pye-1'], 'pye-8': [], 'pye-9': ['pye-8'], 'pye-10': ['pye-9', 'pye-6'],
    // Matemáticas
    'mat-1': [], 'mat-arit-2': [], 'mat-arit-3': ['mat-arit-2'], 'mat-arit-4': [],
    'mat-3': [], 'mat-geo-2': ['mat-3'], 'mat-geo-3': ['mat-3'],
    'mat-2': [], 'mat-calc-3': ['mat-2'], 'mat-4': ['mat-calc-3'], 'mat-calc-4': ['mat-4'],
    'mat-5': [], 'mat-disc-2': [], 'mat-disc-3': ['mat-disc-2'], 'mat-disc-x1': [],
    // Ciencias naturales
    'cn-quim-2': [], 'cn-quim-3': ['cn-quim-2'], 'cn-1': ['cn-quim-3'],
    'cn-2': [], 'cn-bio-3': ['cn-2'],
    // Cuerpo humano (cn-3 y cn-bio-4 vinieron de Biología)
    'cn-3': [], 'cn-bio-4': [],
    'cn-fis-1': [], 'cn-fis-x1': ['cn-fis-1'], 'cn-fis-2': ['cn-fis-1'], 'cn-fis-x2': ['cn-fis-2'],
    'cn-4': [], 'cn-5': ['cn-4'], 'cn-geo-3': [],
    // Ciencias sociales
    'cs-1': [], 'cs-lengua-2': ['cs-1'], 'cs-lengua-3': ['cs-lengua-2'],
    'cs-4': [], 'cs-filo-2': [], 'cs-filo-3': ['pc-1'], 'cs-filo-x1': ['cs-4'], 'cs-filo-x2': ['cs-4'],
    'cs-2': [], 'cs-5': ['pol-1'], 'cs-der-3': ['cs-2'], 'cs-der-x1': ['cs-2'], 'cs-der-x2': ['cs-2'],
    // Tecnología
    'tec-1': [], 'tec-elec-x1': ['tec-1'], 'tec-elec-x2': [], 'tec-elec-3': ['tec-1'], 'tec-2': ['tec-1'],
    'tec-oficios-3': [], 'tec-oficios-x1': [], 'tec-3': ['tec-oficios-3'], 'tec-4': ['tec-oficios-3'],
    'tec-5': [], 'tec-vis-2': ['tec-5'], 'tec-vis-x1': ['tec-5'], 'tec-vis-x2': ['tec-5'],
    // Práctica y desarrollo
    'pra-1': [], 'pra-voz-2': [], 'pra-voz-x1': ['pra-1', 'pra-voz-2'], 'pra-voz-x2': ['pra-voz-x1'],
    'pra-3': [], 'pra-cuerpo-2': ['pra-3'], 'pra-cuerpo-x1': ['pra-cuerpo-2'], 'pra-cuerpo-x2': [],
    'pra-5': [], 'pra-mente-2': ['pra-5'], 'pra-mente-x1': [], 'pra-mente-x2': [],
    'pra-4': [], 'pra-arte-x1': ['pra-4'], 'pra-arte-2': ['pra-4'], 'pra-arte-x2': [],
    'pra-2': [], 'pra-coc-2': ['pra-2'], 'pra-coc-x1': ['pra-2'], 'pra-coc-x2': [],
    // Sociabilidad
    'soc-1': [], 'soc-2': ['soc-1'], 'soc-3': [], 'soc-4': ['soc-3'], 'soc-5': [], 'soc-6': ['soc-3'], 'soc-7': ['soc-4', 'soc-6'],
    'soc-8': ['soc-2'], 'soc-9': [], 'soc-x1': ['soc-2'], 'soc-x2': ['soc-6'], 'soc-x3': ['soc-2'], 'soc-x4': ['soc-9'],
    // Finanzas
    'fin-1': [], 'fin-2': [], 'fin-3': ['fin-2'], 'fin-4': ['fin-2'], 'fin-5': ['fin-3'], 'fin-6': ['fin-3', 'fin-4'], 'fin-7': ['fin-1', 'fin-5', 'fin-6'],
    // Arquitectura, redes y ciberseguridad
    'arq-1': [], 'arq-2': ['arq-1'], 'arq-3': ['arq-1'], 'arq-4': ['arq-2', 'arq-3'], 'arq-5': ['arq-4'], 'arq-6': ['arq-3'], 'arq-7': ['arq-3'], 'arq-8': ['arq-6', 'arq-7'],
    'redes-1': [], 'redes-2': ['redes-1'], 'redes-3': ['redes-2'], 'redes-4': ['redes-3'], 'redes-5': ['redes-2'], 'redes-6': ['redes-3'], 'redes-7': ['redes-2'],
    'redes-8': ['redes-4', 'redes-5', 'redes-6', 'redes-7'],
    'ciber-1': [], 'ciber-2': ['ciber-1'], 'ciber-3': ['ciber-1'], 'ciber-4': ['ciber-1'], 'ciber-5': ['ciber-1'], 'ciber-6': ['ciber-5'],
    'ciber-7': ['ciber-2', 'ciber-3'], 'ciber-8': ['ciber-3', 'ciber-4'],
    // Nudos: vocabulario y seguridad → topes y gazas → amarres y uniones → elegir/asegurar → teoría (con nudos ya hechos en la mano)
    'nudos-1': [], 'nudos-2': ['nudos-1'], 'nudos-3': ['nudos-2'], 'nudos-4': ['nudos-2', 'nudos-3'], 'nudos-5': ['nudos-1', 'nudos-3'],
    // Astronomía: cielo y coordenadas → Tierra-Luna-Sol → sistema solar; estrellas → galaxias; instrumentos y explicar al final
    'astro-1': [], 'astro-2': ['astro-1'], 'astro-3': ['astro-2'], 'astro-4': ['astro-1'], 'astro-5': ['astro-4'],
    'astro-6': ['astro-3', 'astro-4'], 'astro-7': ['astro-2', 'astro-5', 'astro-6'],
    // las materias de IA, Aprender, Algoritmos, Inglés, Psicología y Economía traen su árbol en su propio archivo (campo `req` de cada tema)
  },
  /* habilidades: un cuestionario no alcanza, para darlas por dominadas hace falta registrar al menos una práctica real */
  skill: ['pra-voz', 'pra-cuerpo', 'pra-mente', 'pra-arte', 'pra-coc', 'tec-oficios', 'tec-elec', 'tec-vis', 'soc', 'ing'],
  /* materias de computación: de acá salen los temas para el proyecto integrador */
  compu: ['p2t', 'p2p', 'bd', 'arq', 'redes', 'ciber', 'tec-elec', 'ia-fund', 'ia-rl', 'ia-vision', 'ia-audio', 'ia-nlp', 'ia-habla', 'algo', 'cf', 'datos', 'elec2', 'matcomp', 'juegos']
});
