/* Física */
UTN.addSubject({
  id: 'cn-fis',
  name: 'Física',
  short: 'Física',
  color: 'cn',
  blurb: 'Cinemática, leyes de Newton, trabajo, energía, ondas, calor y electromagnetismo.',
  stages: [
  {
    id: 'cn-fis-1',
    title: 'Cinemática y leyes de Newton',
    level: 1,
    lesson: `
<p>La <b>mecánica clásica</b> describe el movimiento de los cuerpos y las causas que lo originan.</p>
<table>
<tr><th>Ley de Newton</th><th>Enunciado fundamental</th><th>Fórmula</th></tr>
<tr><td><b>1.ª Ley (Inercia)</b></td><td>Todo cuerpo persevera en su estado de reposo o movimiento rectilíneo uniforme a menos que actúe una fuerza neta sobre él.</td><td>Si F<sub>neta</sub> = 0 → a = 0 (v constante)</td></tr>
<tr><td><b>2.ª Ley (Fuerza y masa)</b></td><td>La aceleración es directamente proporcional a la fuerza neta e inversamente proporcional a la masa.</td><td><b>F = m × a</b></td></tr>
<tr><td><b>3.ª Ley (Acción y reacción)</b></td><td>Si el cuerpo A ejerce una fuerza sobre el cuerpo B, B ejerce sobre A una fuerza de igual módulo y dirección, pero de sentido opuesto.</td><td>F<sub>A→B</sub> = -F<sub>B→A</sub></td></tr>
</table>
<p><b>Diferencia masa vs peso:</b> La masa (kg) es la cantidad de materia inerte. El peso (N) es la fuerza gravitatoria con que un planeta la atrae: <b>P = m × g</b> (en la Tierra, g ≈ 9,8 m/s<sup>2</sup>).</p>`,
    exercises: [
      { id: 'cn-fis-1-01', type: 'mc', q: 'Si aplicás una fuerza neta de <b>20 N</b> sobre un bloque de <b>4 kg</b>, ¿cuál es su aceleración?',
        options: [
          { t: '5 m/s<sup>2</sup>', ok: true, why: 'a = F / m = 20 N / 4 kg = 5 m/s^2.' },
          { t: '80 m/s<sup>2</sup>', ok: false, why: 'Multiplicaste en vez de dividir: a = F / m.' },
          { t: '16 m/s<sup>2</sup>', ok: false, why: '20 - 4 = 16 no es la fórmula.' },
          { t: '2.5 m/s<sup>2</sup>', ok: false, why: '20 / 4 es 5.' }
        ],
        hints: ['Despejá la aceleración de la 2.ª Ley: a = F / m.'],
        explain: 'F = m * a → a = 20 / 4 = 5 m/s^2.'
      },
      { id: 'cn-fis-1-02', type: 'tf', q: 'Marcá V o F sobre las leyes de la física.',
        statements: [
          { t: 'Si no actúa ninguna fuerza neta sobre un auto en movimiento, este se frena solo por naturaleza.', ok: false, why: 'Falso según la 1.ª Ley: si se frena es porque actúa la fuerza de fricción del suelo y del aire.' },
          { t: 'Las fuerzas de acción y reacción actúan sobre cuerpos diferentes y por eso nunca se anulan entre sí.', ok: true, why: 'Una fuerza actúa sobre el cuerpo B y la otra sobre el cuerpo A.' },
          { t: 'En la Luna, la masa de un astronauta disminuye a la sexta parte.', ok: false, why: 'La masa es la misma; lo que cambia es su peso por la menor gravedad lunar.' }
        ],
        hints: ['La inercia mantiene el movimiento si no hay fricción.'],
        explain: 'La masa es constante en todo el universo. El rozamiento es una fuerza externa real.'
      }
    ]
  },
  {
    id: 'cn-fis-2',
    title: 'Trabajo, energía y conservación',
    level: 2,
    lesson: `
<p>La <b>energía</b> es la capacidad de realizar trabajo. La ley más sólida de la física es el <b>Principio de Conservación de la Energía</b>: la energía no se crea ni se destruye, solo se transforma.</p>
<table>
<tr><th>Tipo de energía</th><th>Fórmula</th><th>De qué depende</th></tr>
<tr><td><b>Cinética (E<sub>c</sub>)</b></td><td>1/2 × m × v<sup>2</sup></td><td>De la masa y del cuadrado de la velocidad.</td></tr>
<tr><td><b>Potencial gravitatoria (E<sub>p</sub>)</b></td><td>m × g × h</td><td>De la masa, gravedad y la altura alcanzada.</td></tr>
<tr><td><b>Mecánica total (E<sub>m</sub>)</b></td><td>E<sub>c</sub> + E<sub>p</sub></td><td>Constante si solo actúan fuerzas conservativas.</td></tr>
</table>
<p>Al caer una piedra desde un acantilado, su energía potencial disminuye exactamente en la misma cantidad en que aumenta su energía cinética.</p>`,
    exercises: [
      { id: 'cn-fis-2-01', type: 'mc', q: 'Si duplicás la <b>velocidad</b> de un automóvil, ¿qué le ocurre a su energía cinética?',
        options: [
          { t: 'Se cuadruplica (se multiplica por 4).', ok: true, why: 'Ec depende de v^2: (2v)^2 = 4v^2. Por eso frenar a 100 km/h requiere 4 veces más distancia que a 50 km/h.' },
          { t: 'Se duplica.', ok: false, why: 'Depende de v al cuadrado, no linealmente.' },
          { t: 'Permanece igual.', ok: false, why: 'Mayor velocidad implica mayor energía de movimiento.' },
          { t: 'Se reduce a la mitad.', ok: false, why: 'A mayor velocidad, la energía cinética aumenta drásticamente.' }
        ],
        hints: ['Recordá que la fórmula tiene la velocidad al cuadrado.'],
        explain: 'Ec = 1/2 m v^2. Si v se duplica, v^2 se multiplica por 4.'
      }
    ]
  }
  ],
  exam: {
    title: 'Autoevaluación de Física',
    minutes: 30,
    pick: 8,
    types: ['mc', 'tf', 'fill'],
    note: 'Leyes de Newton, cinemática y energía.'
  }
});
