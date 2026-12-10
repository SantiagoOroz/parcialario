/* Oficios y Fabricación: etapa extra (seguridad en el taller) */
UTN.addStages('tec-oficios', 999, [
  {
    id: 'tec-oficios-x1',
    title: 'Seguridad en el taller: EPP, orden y herramientas',
    level: 1,
    lesson: `
<p>La mayoría de los accidentes de taller se evitan con tres hábitos: <b>usar el equipo de protección personal (EPP)</b>, <b>mantener el orden</b> y <b>usar bien las herramientas</b>. El EPP no elimina el riesgo, pero reduce el daño si algo sale mal.</p>
<table>
<tr><th>Riesgo</th><th>EPP adecuado</th></tr>
<tr><td>Proyección de partículas, chispas, astillas</td><td>Anteojos o gafas de seguridad</td></tr>
<tr><td>Ruido de máquinas</td><td>Protectores auditivos</td></tr>
<tr><td>Polvo fino (lijado, corte de madera)</td><td>Barbijo o máscara con filtro</td></tr>
<tr><td>Caída de objetos pesados</td><td>Calzado de seguridad (con puntera)</td></tr>
<tr><td>Cortes al manipular chapas o vidrios</td><td>Guantes anticorte</td></tr>
</table>
<ul>
<li><b>Orden y limpieza</b>: piso libre de cables, virutas y líquidos; cada herramienta en su lugar.</li>
<li><b>Ropa</b>: ajustada, sin mangas sueltas, collares, anillos ni relojes. El pelo largo, recogido.</li>
<li><b>Máquinas rotativas</b> (taladro, amoladora, sierra): no usar guantes holgados que puedan engancharse.</li>
<li>Antes de cambiar una mecha, un disco o una hoja, <b>desenchufar</b> la herramienta.</li>
<li>Sujetar la pieza con prensa o morsa, nunca con la mano.</li>
<li>Una herramienta con cable dañado o carcasa rota se retira de uso y se avisa.</li>
</ul>
<div class="tip">Una herramienta afilada y bien mantenida es más segura que una desafilada: la desafilada obliga a hacer fuerza y resbala.</div>`,
    exercises: [
      { id: 'tec-oficios-x1-01', type: 'mc', q: 'Vas a esmerilar una pieza metálica que larga chispas. ¿Qué EPP es imprescindible para los ojos?',
        options: [
          { t: 'Anteojos o gafas de seguridad.', ok: true, why: 'Protegen de la proyección de partículas y chispas.' },
          { t: 'Anteojos de sol comunes.', ok: false, why: 'No están diseñados para resistir impactos.' },
          { t: 'Ninguno, si trabajás rápido.', ok: false, why: 'El riesgo existe aunque sea un trabajo corto.' },
          { t: 'Una gorra con visera.', ok: false, why: 'No protege de partículas que llegan de costado.' }
        ],
        hints: ['El riesgo es la proyección de partículas.'],
        explain: 'Los ojos son muy vulnerables; las gafas de seguridad son obligatorias en amolado, corte y taladrado.' },

      { id: 'tec-oficios-x1-02', type: 'mc', q: 'Notás que el cable de un taladro tiene la aislación rota y deja ver el cobre. ¿Qué hacés?',
        options: [
          { t: 'Lo retiro de uso, lo señalo y aviso para que lo repare quien corresponda.', ok: true, why: 'Un cable dañado puede provocar una descarga eléctrica.' },
          { t: 'Lo cubro con cinta y sigo trabajando.', ok: false, why: 'Es un arreglo precario; hay que reparar o reemplazar el cable.' },
          { t: 'Lo uso con guantes de lana.', ok: false, why: 'No aíslan de la electricidad.' },
          { t: 'Lo uso con el pie mojado para ver si funciona.', ok: false, why: 'Aumenta mucho el riesgo de descarga.' }
        ],
        hints: ['Primero se elimina el peligro.'],
        explain: 'Un equipo con daño eléctrico no se usa. Se retira, se avisa y se repara antes de volver a usarlo.' },

      { id: 'tec-oficios-x1-03', type: 'tf', q: 'Marcá V o F:',
        statements: [
          { t: 'Se debe sujetar la pieza con prensa antes de taladrar.', ok: true, why: 'Evita que gire y lastime la mano.' },
          { t: 'El pelo largo suelto es seguro si trabajás con cuidado.', ok: false, why: 'Puede enredarse en piezas rotativas; debe estar recogido.' },
          { t: 'Hay que desenchufar la herramienta antes de cambiar la mecha.', ok: true, why: 'Evita arranques accidentales.' },
          { t: 'El EPP elimina totalmente el riesgo.', ok: false, why: 'Lo reduce, pero la prevención y las buenas prácticas siguen siendo necesarias.' },
          { t: 'Un taller desordenado no aumenta el riesgo de accidentes.', ok: false, why: 'Tropiezos, cortes y caídas son accidentes frecuentes por el desorden.' }
        ],
        hints: ['Pensá en qué puede engancharse o moverse.'],
        explain: 'Orden, sujeción de la pieza y herramienta desenergizada son hábitos básicos.' },

      { id: 'tec-oficios-x1-04', type: 'classify', q: 'Clasificá cada práctica al operar un taladro de banco.', cats: ['Correcto', 'Incorrecto'],
        items: [
          { t: 'Usar gafas de seguridad', c: 0, why: 'Protege de virutas.' },
          { t: 'Usar guantes holgados', c: 1, why: 'Pueden engancharse en la mecha giratoria.' },
          { t: 'Sujetar la pieza con una morsa', c: 0, why: 'Evita que la pieza gire.' },
          { t: 'Llevar el pelo largo suelto', c: 1, why: 'Puede enredarse en la máquina.' },
          { t: 'Esperar a que se detenga la mecha antes de retirar la pieza', c: 0, why: 'Evita lesiones por el giro residual.' },
          { t: 'Quitar la viruta con la mano mientras gira', c: 1, why: 'Puede provocar cortes graves; se usa un cepillo con la máquina detenida.' }
        ],
        hints: ['Preguntate si puede engancharse o cortar.'],
        explain: 'Las máquinas rotativas son especialmente peligrosas con ropa suelta o manos cerca de la pieza.' },

      { id: 'tec-oficios-x1-05', type: 'match', q: 'Uní cada riesgo con el EPP adecuado.',
        pairs: [
          { l: 'Ruido de una sierra o amoladora', r: 'Protectores auditivos' },
          { l: 'Polvo fino al lijar', r: 'Barbijo o máscara con filtro' },
          { l: 'Caída de una pieza pesada', r: 'Calzado de seguridad con puntera' },
          { l: 'Manipular chapas con filos', r: 'Guantes anticorte' }
        ],
        hints: ['Cada riesgo afecta una parte del cuerpo distinta.'],
        explain: 'Elegir el EPP correcto depende del riesgo específico de la tarea.' },

      { id: 'tec-oficios-x1-06', type: 'order', lang: 'plain', q: 'Ordená los pasos para usar una herramienta eléctrica con seguridad. Descartá lo que no corresponde.',
        lines: [
          'Revisar el estado del cable y de las protecciones',
          'Colocarse el EPP necesario',
          'Sujetar la pieza con prensa o morsa',
          'Encender y esperar que alcance velocidad',
          'Trabajar sin forzar la herramienta',
          'Apagar, esperar que se detenga y desenchufar'
        ],
        distractors: ['Sostener la pieza con la mano libre', 'Dejar la herramienta enchufada y en marcha al irte'],
        hints: ['Primero revisar y protegerse; al final, apagar y desenchufar.'],
        explain: 'Una rutina fija evita olvidos. Al terminar, la herramienta queda apagada, detenida y desenchufada.' },

      { id: 'tec-oficios-x1-07', type: 'fill', lang: 'plain', q: 'Completá las reglas del taller.',
        code: `Antes de cambiar la mecha hay que [[0]] la herramienta.\nLa pieza se sujeta con [[1]] o morsa, nunca con la mano.`,
        blanks: [
          { a: ['desenchufar', 'desconectar'], hint: 'cortar la alimentación eléctrica', ci: true },
          { a: ['prensa'], hint: 'herramienta de sujeción', ci: true }
        ],
        hints: ['Dos reglas básicas de prevención.'],
        explain: 'Desenchufar evita arranques accidentales; la prensa mantiene la pieza firme.' }
    ]
  }
]);
