/* Ampliaciones de materias que tenían pocos temas: Química, Lengua e Historia.
   Se agregan al final de cada materia con UTN.addStages y traen su propio `req` (árbol de temas). */

/* ---------- Química ---------- */
UTN.addStages('cn-quim', 99, [
  {
    id: 'cn-quim-x1', title: 'Átomos, mol y masa molar', level: 2, req: ['cn-quim-3'],
    lesson: `
<p>Un <b>átomo</b> tiene un núcleo con <b>protones</b> (carga +) y <b>neutrones</b> (sin carga), y <b>electrones</b> (carga −) alrededor.</p>
<ul>
<li><b>Número atómico (Z)</b> = cantidad de protones. Define qué elemento es (Z = 6 → carbono).</li>
<li><b>Número másico (A)</b> = protones + neutrones.</li>
<li><b>Isótopos</b>: mismo elemento (mismo Z) con distinta cantidad de neutrones (carbono-12 y carbono-14).</li>
</ul>
<p>Los átomos son tan chicos que se cuentan por <b>moles</b>: 1 mol = <b>6,022 × 10²³</b> partículas (número de Avogadro), como "una docena" pero gigante.</p>
<p>La <b>masa molar</b> (g/mol) es la masa de 1 mol y se saca de la tabla periódica sumando los átomos: H₂O = 2·1 + 16 = <b>18 g/mol</b>. CO₂ = 12 + 2·16 = <b>44 g/mol</b>.</p>
<p style="text-align:center"><b>moles = masa (g) / masa molar (g/mol)</b></p>
<p>Masas útiles: H = 1, C = 12, N = 14, O = 16, Na = 23, Cl = 35,5, Ca = 40.</p>`,
    exercises: [
      { id: 'cn-quim-x1-01', type: 'steps', q: 'Un átomo de oxígeno tiene Z = 8 y A = 16, y es neutro.',
        steps: [
          { q: '¿Cuántos protones tiene?', a: 8, tol: 0, explain: 'Z = protones.' },
          { q: '¿Cuántos neutrones?', a: 8, tol: 0, explain: 'A − Z = 16 − 8.' },
          { q: '¿Cuántos electrones?', a: 8, tol: 0, explain: 'Neutro: tantos electrones como protones.' }
        ],
        explain: 'Si gana 2 electrones queda O²⁻ (10 electrones, mismos protones).' },
      { id: 'cn-quim-x1-02', type: 'steps',
        gen: (R) => {
          const comp = R.pick([
            { f: 'H₂O', M: 18, n: 'agua' }, { f: 'CO₂', M: 44, n: 'dióxido de carbono' }, { f: 'NaCl', M: 58.5, n: 'sal de mesa' },
            { f: 'CH₄', M: 16, n: 'metano' }, { f: 'NH₃', M: 17, n: 'amoníaco' }, { f: 'CaCO₃', M: 100, n: 'carbonato de calcio' }
          ]);
          const mol = R.pick([0.5, 1, 2, 3, 4, 5]);
          const g = Math.round(comp.M * mol * 10) / 10;
          return {
            q: `Tenés <b>${String(g).replace('.', ',')} g</b> de ${comp.n} (<b>${comp.f}</b>). Masas: H = 1, C = 12, N = 14, O = 16, Na = 23, Cl = 35,5, Ca = 40.`,
            steps: [
              { q: `¿Cuál es la masa molar de ${comp.f} (g/mol)?`, a: comp.M, tol: 0.05, explain: `Sumando los átomos: ${String(comp.M).replace('.', ',')} g/mol.` },
              { q: '¿Cuántos moles son?', a: mol, tol: 0.01, explain: `${String(g).replace('.', ',')} / ${String(comp.M).replace('.', ',')} = ${String(mol).replace('.', ',')} mol.` },
              { q: '¿Cuántas moléculas (o unidades) son, en múltiplos de 10²³? (1 decimal)', a: Math.round(mol * 60.22) / 10, tol: 0.1, explain: `${String(mol).replace('.', ',')} × 6,022 ≈ ${(mol * 6.022).toFixed(1).replace('.', ',')} × 10²³.` }
            ],
            explain: 'Gramos → moles (dividir por la masa molar) → partículas (multiplicar por Avogadro).'
          };
        } },
      { id: 'cn-quim-x1-03', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'Dos isótopos del mismo elemento tienen distinta cantidad de protones.', ok: false, why: 'Tienen los mismos protones (mismo Z); cambian los neutrones.' },
          { t: 'El número atómico define qué elemento es.', ok: true, why: 'Z = 6 siempre es carbono.' },
          { t: 'Un mol de agua y un mol de CO₂ tienen la misma cantidad de moléculas.', ok: true, why: 'Un mol siempre es 6,022 × 10²³ partículas.' },
          { t: 'Un mol de agua y un mol de CO₂ pesan lo mismo.', ok: false, why: '18 g vs 44 g.' }
        ],
        explain: 'El mol cuenta partículas; la masa molar dice cuánto pesa ese montón.' },
      { id: 'cn-quim-x1-04', type: 'match', q: 'Uní cada partícula con su característica.',
        pairs: [
          { l: 'Protón', r: 'Carga positiva, en el núcleo' },
          { l: 'Neutrón', r: 'Sin carga, en el núcleo' },
          { l: 'Electrón', r: 'Carga negativa, alrededor del núcleo; forma los enlaces' },
          { l: 'Ion', r: 'Átomo que ganó o perdió electrones' }
        ],
        explain: 'La química (enlaces, reacciones) es casi toda cuestión de electrones.' }
    ]
  },
  {
    id: 'cn-quim-x2', title: 'Reacciones químicas: ecuaciones y balanceo', level: 2, req: ['cn-quim-x1', 'cn-quim-2'],
    lesson: `
<p>En una <b>reacción química</b> los <b>reactivos</b> se transforman en <b>productos</b>: se rompen y forman enlaces, pero los átomos <b>no se crean ni se destruyen</b> (ley de conservación de la masa, Lavoisier).</p>
<p>Por eso la ecuación se <b>balancea</b>: misma cantidad de cada átomo de los dos lados, ajustando los <b>coeficientes</b> (los números de adelante), nunca los subíndices.</p>
<p style="text-align:center"><b>CH₄ + 2 O₂ → CO₂ + 2 H₂O</b></p>
<p>Izquierda: 1 C, 4 H, 4 O. Derecha: 1 C, 4 H, 2 + 2 = 4 O. ✓</p>
<p>Método práctico: balanceá primero los átomos que aparecen en un solo compuesto de cada lado, dejá el H y el O para el final.</p>
<table>
<tr><th>Tipo</th><th>Forma</th><th>Ejemplo</th></tr>
<tr><td>Síntesis</td><td>A + B → AB</td><td>2 H₂ + O₂ → 2 H₂O</td></tr>
<tr><td>Descomposición</td><td>AB → A + B</td><td>CaCO₃ → CaO + CO₂</td></tr>
<tr><td>Combustión</td><td>combustible + O₂ → CO₂ + H₂O</td><td>quemar gas</td></tr>
<tr><td>Neutralización</td><td>ácido + base → sal + agua</td><td>HCl + NaOH → NaCl + H₂O</td></tr>
</table>
<p>Los coeficientes son <b>proporciones en moles</b>: 1 mol de metano necesita 2 moles de oxígeno.</p>`,
    exercises: [
      { id: 'cn-quim-x2-01', type: 'steps', q: 'Balanceá: <b>__ H₂ + __ O₂ → __ H₂O</b> (los menores enteros posibles).',
        steps: [
          { q: 'Coeficiente de H₂', a: 2, tol: 0, explain: 'Hacen falta 4 H para 2 H₂O.' },
          { q: 'Coeficiente de O₂', a: 1, tol: 0, explain: '2 O a la derecha = 1 O₂.' },
          { q: 'Coeficiente de H₂O', a: 2, tol: 0, explain: '2 H₂ + O₂ → 2 H₂O.' }
        ],
        explain: 'Nunca cambies el subíndice (H₂O₂ es agua oxigenada, otra sustancia).' },
      { id: 'cn-quim-x2-02', type: 'steps', q: 'Combustión del propano: <b>C₃H₈ + __ O₂ → __ CO₂ + __ H₂O</b>.',
        steps: [
          { q: 'Coeficiente de CO₂ (balanceá el C primero)', a: 3, tol: 0, explain: '3 C → 3 CO₂.' },
          { q: 'Coeficiente de H₂O (después el H)', a: 4, tol: 0, explain: '8 H → 4 H₂O.' },
          { q: 'Coeficiente de O₂ (al final el O)', a: 5, tol: 0, hint: 'Contá los O de la derecha: 3·2 + 4·1.', explain: '6 + 4 = 10 O → 5 O₂.' }
        ],
        explain: 'C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O. Es lo que pasa en la garrafa.' },
      { id: 'cn-quim-x2-03', type: 'classify', q: '¿Qué tipo de reacción es?',
        cats: ['Síntesis', 'Descomposición', 'Combustión', 'Neutralización'],
        items: [
          { t: 'HCl + NaOH → NaCl + H₂O', c: 3, why: 'Ácido + base → sal + agua.' },
          { t: '2 H₂O₂ → 2 H₂O + O₂', c: 1, why: 'Un compuesto se separa en dos.' },
          { t: 'CH₄ + 2 O₂ → CO₂ + 2 H₂O', c: 2, why: 'Combustible + oxígeno → CO₂ + agua.' },
          { t: 'N₂ + 3 H₂ → 2 NH₃', c: 0, why: 'Dos se unen en uno (síntesis del amoníaco).' }
        ],
        explain: 'Reconocer el tipo ayuda a predecir los productos.' },
      { id: 'cn-quim-x2-04', type: 'steps', q: 'Con <b>CH₄ + 2 O₂ → CO₂ + 2 H₂O</b>, quemás <b>3 moles</b> de metano.',
        steps: [
          { q: '¿Cuántos moles de O₂ se necesitan?', a: 6, tol: 0, explain: '1 : 2 → 3 · 2 = 6.' },
          { q: '¿Cuántos moles de H₂O se forman?', a: 6, tol: 0, explain: '1 : 2.' },
          { q: '¿Cuántos gramos de CO₂ se forman? (CO₂ = 44 g/mol)', a: 132, tol: 0.5, explain: '3 mol · 44 g/mol = 132 g.' }
        ],
        explain: 'Esto es estequiometría: los coeficientes son la receta en moles.' },
      { id: 'cn-quim-x2-05', type: 'tf', q: 'Marcá V o F.',
        statements: [
          { t: 'En una reacción, la masa total de reactivos es igual a la de productos.', ok: true, why: 'Conservación de la masa.' },
          { t: 'Para balancear se pueden cambiar los subíndices de las fórmulas.', ok: false, why: 'Eso cambia la sustancia; solo se cambian los coeficientes.' },
          { t: 'Cuando se quema un papel, la masa "desaparece".', ok: false, why: 'Se va como gases (CO₂ y vapor de agua).' },
          { t: 'Los coeficientes indican proporciones en moles.', ok: true, why: 'Y en moléculas.' }
        ],
        explain: 'Nada se pierde, todo se transforma.' }
    ]
  }
]);

/* ---------- Lengua ---------- */
UTN.addStages('cs-lengua', 99, [
  {
    id: 'cs-lengua-x1', title: 'Ortografía y puntuación que más se equivocan', level: 1, req: [],
    lesson: `
<p><b>Tildes</b> (reglas generales):</p>
<ul>
<li><b>Agudas</b> (acento en la última sílaba): llevan tilde si terminan en <b>n, s o vocal</b>: canción, compás, café. Pero: reloj, papel.</li>
<li><b>Graves</b> (penúltima): llevan tilde si <b>NO</b> terminan en n, s o vocal: árbol, lápiz, fácil. Pero: examen, casa.</li>
<li><b>Esdrújulas</b> (antepenúltima): <b>siempre</b>: música, teléfono, rápido.</li>
</ul>
<p><b>Tilde diacrítica</b>: distingue palabras iguales. <b>tú</b> (pronombre) / tu (posesivo); <b>él</b> / el; <b>sí</b> (afirmación) / si (condición); <b>más</b> (cantidad) / mas (= pero); <b>qué, cómo, dónde, cuándo</b> en preguntas y exclamaciones (también indirectas: "no sé <b>qué</b> hacer").</p>
<p><b>Confusiones frecuentes</b>: <b>porque</b> (causa) / <b>por qué</b> (pregunta) / <b>porqué</b> (sustantivo: "el porqué") · <b>haber</b> (verbo) / <b>a ver</b> (mirar) · <b>hay</b> (existir) / <b>ahí</b> (lugar) / <b>ay</b> (queja) · <b>echo</b> (echar) / <b>hecho</b> (hacer).</p>
<p><b>Coma</b>: no va entre sujeto y verbo ("<s>Los alumnos, rindieron</s>"). Sí va en enumeraciones, después de conectores al inicio ("Sin embargo, …") y para encerrar aclaraciones.</p>`,
    exercises: [
      { id: 'cs-lengua-x1-01', type: 'classify', q: '¿Lleva tilde?',
        cats: ['Lleva tilde', 'No lleva'],
        items: [
          { t: 'arbol (grave, termina en l)', c: 0, why: 'Grave que no termina en n, s o vocal → árbol.' },
          { t: 'examen (grave, termina en n)', c: 1, why: 'Grave terminada en n: sin tilde.' },
          { t: 'cancion (aguda, termina en n)', c: 0, why: 'Aguda terminada en n → canción.' },
          { t: 'reloj (aguda, termina en j)', c: 1, why: 'Aguda que no termina en n, s o vocal.' },
          { t: 'musica (esdrújula)', c: 0, why: 'Todas las esdrújulas llevan tilde.' },
          { t: 'examenes (esdrújula)', c: 0, why: 'Exámenes: el plural cambia la sílaba tónica de lugar.' }
        ],
        explain: 'Primero encontrá la sílaba tónica, después aplicá la regla.' },
      { id: 'cs-lengua-x1-02', type: 'mc', q: '"No entiendo ___ no vino." ¿Cuál va?',
        options: [
          { t: 'por qué', ok: true, why: 'Pregunta indirecta: "no entiendo por qué".' },
          { t: 'porque', ok: false, why: 'Porque introduce una causa: "no vino porque llovió".' },
          { t: 'porqué', ok: false, why: 'Es sustantivo, va con artículo: "el porqué".' },
          { t: 'por que', ok: false, why: 'Se usa en casos como "el motivo por (el) que".' }
        ],
        explain: 'Truco: si podés agregar "razón" después ("por qué razón"), va separado con tilde.' },
      { id: 'cs-lengua-x1-03', type: 'tf', q: '¿Está bien escrita?',
        statements: [
          { t: '"Voy a ver si hay lugar ahí."', ok: true, why: 'a ver (mirar), hay (existe), ahí (lugar).' },
          { t: '"Tu sabes que el vino."', ok: false, why: '"Tú sabes que él vino": pronombres con tilde.' },
          { t: '"Los estudiantes de primer año, aprobaron el examen."', ok: false, why: 'No va coma entre sujeto y verbo.' },
          { t: '"Ya lo he hecho."', ok: true, why: 'Hecho, de hacer, con h.' }
        ],
        explain: 'Estas cuatro confusiones son las más comunes en mails y trabajos.' },
      { id: 'cs-lengua-x1-04', type: 'match', q: 'Uní cada palabra con su uso.',
        pairs: [
          { l: 'sí', r: 'Afirmación: "Sí, quiero"' },
          { l: 'si', r: 'Condición: "Si llueve, no voy"' },
          { l: 'más', r: 'Cantidad: "Quiero más"' },
          { l: 'aún', r: 'Todavía: "Aún no llegó"' },
          { l: 'aun', r: 'Incluso: "Aun así, fue"' }
        ],
        explain: 'Tilde diacrítica: misma escritura, distinto significado.' },
      { id: 'cs-lengua-x1-05', type: 'mc', q: '¿Cuál está bien puntuada?',
        options: [
          { t: 'Sin embargo, el proyecto, que empezó tarde, terminó a tiempo.', ok: true, why: 'Coma después del conector y aclaración entre comas.' },
          { t: 'Sin embargo el proyecto que empezó tarde, terminó a tiempo.', ok: false, why: 'Falta coma tras el conector y la de la aclaración está incompleta.' },
          { t: 'Sin embargo, el proyecto que empezó tarde terminó, a tiempo.', ok: false, why: 'La coma antes de "a tiempo" sobra.' },
          { t: 'Sin, embargo el proyecto que empezó tarde terminó a tiempo.', ok: false, why: '"Sin embargo" no se separa.' }
        ],
        explain: 'Las aclaraciones van entre dos comas (o ninguna).' }
    ]
  }
]);

