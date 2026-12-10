/* Derecho y Ciudadanía: etapas extra (consumidor y trabajo) */
UTN.addStages('cs-derecho', 999, [
  {
    id: 'cs-der-x1',
    title: 'Derechos del consumidor (Ley 24.240)',
    level: 2,
    lesson: `
<p>El <b>Art. 42 de la Constitución Nacional</b> reconoce que los consumidores y usuarios tienen derecho a la protección de su salud, seguridad e intereses económicos, a una información adecuada y veraz, y a un trato digno y equitativo. La norma que lo desarrolla es la <b>Ley 24.240 de Defensa del Consumidor</b> (de 1993, con modificaciones posteriores).</p>
<table>
<tr><th>Concepto</th><th>Idea central</th></tr>
<tr><td><b>Consumidor</b></td><td>Persona que adquiere o utiliza bienes o servicios como destinatario final, para uso personal o familiar.</td></tr>
<tr><td><b>Proveedor</b></td><td>Quien ofrece bienes o servicios de manera profesional (fabricante, importador, vendedor, prestador).</td></tr>
<tr><td><b>Información</b></td><td>El proveedor debe dar información cierta, clara y detallada sobre precio, características y condiciones.</td></tr>
<tr><td><b>Garantía legal</b></td><td>Para cosas muebles no consumibles: mínimo 3 meses si son usadas y 6 meses si son nuevas.</td></tr>
<tr><td><b>Revocación</b></td><td>En compras a distancia o fuera del local, el consumidor puede arrepentirse dentro de los 10 días corridos, sin costo.</td></tr>
</table>
<ul>
<li>El precio debe exhibirse de forma clara y las ofertas deben cumplirse tal como se publicitaron.</li>
<li>Las cláusulas abusivas en los contratos de adhesión se tienen por no convenidas.</li>
<li>Los reclamos se hacen primero al proveedor (guardando comprobantes) y luego ante los organismos de defensa del consumidor, nacionales, provinciales o municipales.</li>
</ul>
<div class="tip">Esto es información general para estudiar. Para un caso concreto conviene consultar a un organismo de defensa del consumidor o a un profesional.</div>`,
    exercises: [
      { id: 'cs-der-x1-01', type: 'mc', q: '¿Qué norma nacional desarrolla específicamente la defensa del consumidor en la Argentina?',
        options: [
          { t: 'La Ley 24.240 de Defensa del Consumidor.', ok: true, why: 'Es la ley específica, complementada por el Código Civil y Comercial y otras normas.' },
          { t: 'La Ley 20.744 de Contrato de Trabajo.', ok: false, why: 'Regula las relaciones laborales, no las de consumo.' },
          { t: 'La Ley 25.326 de Protección de Datos Personales.', ok: false, why: 'Regula el tratamiento de datos personales, no la relación de consumo.' },
          { t: 'La Ley 11.723 de Propiedad Intelectual.', ok: false, why: 'Regula derechos de autor, no la defensa del consumidor.' }
        ],
        hints: ['Es de 1993 y tiene un número que arranca en 24.'],
        explain: 'La Ley 24.240 es la ley de Defensa del Consumidor. Su base constitucional es el Art. 42 de la CN.' },

      { id: 'cs-der-x1-02', type: 'tf', q: 'Marcá V o F sobre los derechos del consumidor.',
        statements: [
          { t: 'Una persona que compra una notebook para uso personal es consumidora.', ok: true, why: 'Es destinataria final del bien.' },
          { t: 'En compras por internet, el consumidor puede revocar la compra dentro de los 10 días corridos.', ok: true, why: 'Es el derecho de revocación (arrepentimiento) en compras a distancia.' },
          { t: 'El proveedor puede informar solo el precio y ocultar las condiciones.', ok: false, why: 'Debe dar información clara y completa sobre las condiciones de la oferta.' },
          { t: 'Una cláusula abusiva de un contrato de adhesión es obligatoria para el consumidor.', ok: false, why: 'Se tiene por no convenida.' },
          { t: 'La garantía legal de una cosa nueva es de al menos 6 meses.', ok: true, why: 'Para cosas usadas, el mínimo es de 3 meses.' }
        ],
        hints: ['Recordá los plazos: 10 días de arrepentimiento, 6 meses de garantía en nuevo.'],
        explain: 'La ley protege a la parte más débil de la relación de consumo, que es el consumidor.' },

      { id: 'cs-der-x1-03', type: 'match', q: 'Uní cada concepto con su definición.',
        pairs: [
          { l: 'Consumidor', r: 'Quien adquiere un bien o servicio como destinatario final' },
          { l: 'Proveedor', r: 'Quien ofrece bienes o servicios de manera profesional' },
          { l: 'Garantía legal', r: 'Protección mínima por defectos en cosas muebles no consumibles' },
          { l: 'Cláusula abusiva', r: 'Término del contrato que desequilibra en perjuicio del consumidor' }
        ],
        hints: ['Pensá en quién compra y quién vende.'],
        explain: 'Estos cuatro conceptos son la base de la relación de consumo.' },

      { id: 'cs-der-x1-04', type: 'classify', q: 'Clasificá cada situación según si es un derecho del consumidor o una práctica que NO está permitida.', cats: ['Derecho del consumidor', 'Práctica no permitida del proveedor'],
        items: [
          { t: 'Exigir información clara sobre el precio total y las condiciones antes de comprar', c: 0, why: 'Es el derecho a la información.' },
          { t: 'Arrepentirse de una compra online dentro de los 10 días corridos', c: 0, why: 'Derecho de revocación.' },
          { t: 'Publicitar una oferta engañosa que luego no se cumple', c: 1, why: 'La oferta obliga al proveedor.' },
          { t: 'Incluir en un contrato una cláusula que impide reclamar por defectos', c: 1, why: 'Es una cláusula abusiva y se considera no convenida.' },
          { t: 'Reclamar ante un organismo de defensa del consumidor', c: 0, why: 'Está previsto como vía de reclamo.' },
          { t: 'Negarse a aceptar la garantía legal en un producto nuevo', c: 1, why: 'La garantía legal es obligatoria.' }
        ],
        hints: ['¿Protege al consumidor o lo perjudica?'],
        explain: 'La ley busca equilibrar la relación entre quien vende y quien compra.' },

      { id: 'cs-der-x1-05', type: 'fill', lang: 'plain', q: 'Completá los datos clave.',
        code: `La ley de defensa del consumidor es la Ley [[0]].\nEl derecho de arrepentimiento en compras a distancia es de [[1]] días corridos.`,
        blanks: [
          { a: ['24.240', '24240'], hint: 'número de la ley de 1993' },
          { a: ['10', 'diez'], hint: 'plazo de revocación', ci: true }
        ],
        hints: ['Dos números que conviene memorizar.'],
        explain: 'Ley 24.240 y 10 días corridos para la revocación.' },

      { id: 'cs-der-x1-06', type: 'order', lang: 'plain', q: 'Ordená los pasos recomendados ante un problema con un producto. Descartá lo que no corresponde.',
        lines: [
          'Guardar el ticket, factura, publicidad y toda la documentación',
          'Reclamar por escrito al proveedor y pedir constancia',
          'Si no hay respuesta, acudir al organismo de defensa del consumidor',
          'Participar de la instancia de conciliación que se proponga'
        ],
        distractors: ['Tirar el comprobante de compra', 'Esperar un año antes de reclamar'],
        hints: ['Primero la prueba, luego el reclamo directo y después la vía administrativa.'],
        explain: 'Conservar la documentación es clave. El reclamo directo suele ser el primer paso, antes de la vía administrativa.' }
    ]
  },
  {
    id: 'cs-der-x2',
    title: 'Derechos laborales básicos',
    level: 2,
    lesson: `
<p>La relación entre trabajador y empleador está regulada por la <b>Ley de Contrato de Trabajo (Ley 20.744)</b> y por convenios colectivos. El Art. 14 bis de la Constitución Nacional garantiza condiciones dignas y equitativas de labor, jornada limitada, descanso y vacaciones pagas, retribución justa y protección contra el despido arbitrario.</p>
<table>
<tr><th>Tema</th><th>Idea básica</th></tr>
<tr><td><b>Contrato de trabajo</b></td><td>La regla general es el contrato por tiempo indeterminado; hay modalidades especiales previstas por la ley.</td></tr>
<tr><td><b>Jornada</b></td><td>Máximo 8 horas diarias y 48 semanales (Ley 11.544).</td></tr>
<tr><td><b>Vacaciones</b></td><td>14 días corridos (hasta 5 años de antigüedad), 21 (más de 5 y hasta 10), 28 (más de 10 y hasta 20), 35 (más de 20).</td></tr>
<tr><td><b>Aguinaldo (SAC)</b></td><td>Se paga en dos cuotas, a fin de junio y de diciembre. Equivale al 50% de la mejor remuneración mensual del semestre.</td></tr>
<tr><td><b>Recibo de sueldo</b></td><td>Documento donde constan los haberes y los descuentos. El empleador debe entregarlo.</td></tr>
</table>
<p><b>Lectura del recibo</b>: lo que se suma son los <i>haberes</i> (sueldo básico, antigüedad, presentismo, etc.); lo que se resta son los <i>descuentos</i>. Los aportes de ley habituales son: jubilación 11%, obra social 3% y PAMI (Ley 19.032) 3%, un total de 17% sobre la remuneración. El <b>neto</b> (lo que se cobra) es haberes menos descuentos.</p>
<div class="tip">Es información general de estudio, no asesoramiento legal. Los montos y las condiciones concretas dependen del convenio y de cada caso.</div>`,
    exercises: [
      { id: 'cs-der-x2-01', type: 'mc', q: '¿Cuál es la jornada máxima de trabajo legal según la Ley 11.544?',
        options: [
          { t: '8 horas diarias y 48 semanales.', ok: true, why: 'Es el límite general de la jornada diurna.' },
          { t: '10 horas diarias y 60 semanales.', ok: false, why: 'Excede el máximo legal.' },
          { t: '6 horas diarias y 30 semanales.', ok: false, why: 'Es una jornada reducida que solo existe en casos específicos.' },
          { t: '12 horas diarias sin límite semanal.', ok: false, why: 'La ley limita la jornada.' }
        ],
        hints: ['Es la conocida regla de las 8 horas.'],
        explain: 'La jornada ordinaria diurna es de 8 horas diarias y 48 horas semanales como máximo.' },

      { id: 'cs-der-x2-02', type: 'tf', q: 'Marcá V o F sobre el trabajo en relación de dependencia.',
        statements: [
          { t: 'El empleador debe entregar el recibo de sueldo.', ok: true, why: 'Es una obligación documentar el pago de la remuneración.' },
          { t: 'El aguinaldo se paga una sola vez por año.', ok: false, why: 'Se paga en dos cuotas: junio y diciembre.' },
          { t: 'La regla general es el contrato por tiempo indeterminado.', ok: true, why: 'Los demás tipos son excepciones previstas por la ley.' },
          { t: 'Las vacaciones aumentan con la antigüedad.', ok: true, why: 'Pasan de 14 a 21, 28 y 35 días corridos.' },
          { t: 'Los aportes jubilatorios los paga siempre solo el trabajador sin que figuren en el recibo.', ok: false, why: 'Se descuentan del recibo y además el empleador hace sus propias contribuciones.' }
        ],
        hints: ['Repasá la tabla de la lección.'],
        explain: 'Los derechos laborales básicos surgen de la Constitución, la Ley de Contrato de Trabajo y los convenios colectivos.' },

      { id: 'cs-der-x2-03', type: 'classify', q: 'En un recibo de sueldo, clasificá cada concepto.', cats: ['Haberes (suman)', 'Descuentos (restan)'],
        items: [
          { t: 'Sueldo básico', c: 0, why: 'Es la remuneración principal.' },
          { t: 'Aporte jubilatorio (11%)', c: 1, why: 'Es un descuento de ley.' },
          { t: 'Adicional por antigüedad', c: 0, why: 'Se suma al sueldo básico.' },
          { t: 'Aporte a obra social (3%)', c: 1, why: 'Es un descuento de ley.' },
          { t: 'Presentismo', c: 0, why: 'Es un adicional que se suma.' },
          { t: 'Aporte PAMI (3%)', c: 1, why: 'Descuento de ley (Ley 19.032).' }
        ],
        hints: ['¿Aumenta o disminuye lo que cobrás?'],
        explain: 'Neto = total de haberes menos total de descuentos.' },

      { id: 'cs-der-x2-04', type: 'steps',
        q: 'Un recibo tiene una remuneración de <b>$1.200.000</b>. Los aportes de ley son: jubilación 11%, obra social 3% y PAMI 3%.',
        steps: [
          { q: '¿Cuánto es el aporte jubilatorio?', a: 132000, tol: 0, unit: '$', hint: '11% de 1.200.000.', explain: '1.200.000 × 0,11 = 132.000.' },
          { q: '¿Cuánto es el aporte de obra social?', a: 36000, tol: 0, unit: '$', hint: '3% de 1.200.000.', explain: '1.200.000 × 0,03 = 36.000.' },
          { q: '¿Cuál es el total de descuentos (17%)?', a: 204000, tol: 0, unit: '$', hint: 'Sumá 132.000 + 36.000 + 36.000.', explain: '132.000 + 36.000 + 36.000 = 204.000, que es el 17%.' },
          { q: '¿Cuál es el sueldo neto?', a: 996000, tol: 0, unit: '$', hint: 'Haberes menos descuentos.', explain: '1.200.000 - 204.000 = 996.000.' }
        ],
        hints: ['Calculá cada descuento sobre la remuneración y restá el total.'],
        explain: 'El neto es lo que efectivamente se cobra. El ejercicio es un ejemplo numérico simplificado.' },

      { id: 'cs-der-x2-05', type: 'steps',
        q: 'Una trabajadora tuvo como mejor remuneración mensual del primer semestre <b>$1.000.000</b>.',
        steps: [
          { q: '¿De cuánto es el aguinaldo de junio (50% de la mejor remuneración)?', a: 500000, tol: 0, unit: '$', hint: 'La mitad de la mejor remuneración del semestre.', explain: '1.000.000 × 0,5 = 500.000.' },
          { q: 'Si tiene 7 años de antigüedad, ¿cuántos días corridos de vacaciones le corresponden?', a: 21, tol: 0, unit: 'días', hint: 'Más de 5 y hasta 10 años.', explain: 'Entre 5 y 10 años de antigüedad corresponden 21 días corridos.' }
        ],
        hints: ['Aguinaldo = 50% de la mejor remuneración mensual del semestre.'],
        explain: 'Aguinaldo y vacaciones son derechos básicos de quienes trabajan en relación de dependencia.' },

      { id: 'cs-der-x2-06', type: 'match', q: 'Uní cada días de vacaciones con la antigüedad correspondiente.',
        pairs: [
          { l: '14 días corridos', r: 'Hasta 5 años' },
          { l: '21 días corridos', r: 'Más de 5 y hasta 10 años' },
          { l: '28 días corridos', r: 'Más de 10 y hasta 20 años' },
          { l: '35 días corridos', r: 'Más de 20 años' }
        ],
        hints: ['A más antigüedad, más días.'],
        explain: 'La escala de vacaciones está prevista en la Ley de Contrato de Trabajo.' },

      { id: 'cs-der-x2-07', type: 'fill', lang: 'plain', q: 'Completá.',
        code: `La Ley de Contrato de Trabajo es la Ley [[0]].\nLa jornada máxima es de [[1]] horas diarias.`,
        blanks: [
          { a: ['20.744', '20744'], hint: 'número de la ley' },
          { a: ['8', 'ocho'], hint: 'jornada diaria', ci: true }
        ],
        hints: ['Dos datos para memorizar.'],
        explain: 'Ley 20.744 y jornada de 8 horas diarias (48 semanales).' }
    ]
  }
]);
