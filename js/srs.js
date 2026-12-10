/* Memoria: repetición espaciada para los temas (etapas).
 *
 * Base: SM-2 (SuperMemo 2), el mismo que usó Anki por décadas.
 * Agregado de FSRS: se estima la RETENCIÓN de hoy y se ordena por ella, así la
 * cola tiene urgencia continua en vez de vencido / no vencido.
 * Curva: R(t) = 0.9 ^ (t / intervalo). Al cumplirse el intervalo queda 90%:
 * ese es el punto donde conviene repasar (dificultad deseable, Bjork).
 *
 * Por qué preguntas y no releer: recuperar algo de memoria fija mucho más que
 * volver a leerlo, así que un repaso siempre es una prueba. */
(function () {
  const UTN = window.UTN;
  const DIA = 86400000;
  const hoy = () => UTN.hoy();
  /* Retención objetivo (Ajustes): 0.90 es la base. Más alta = repasos más seguidos; más baja = más espaciados.
     Un intervalo se reescala para que el repaso caiga cuando la retención llega a ese objetivo. */
  const factor = () => {
    const r = Math.min(0.97, Math.max(0.7, (UTN.cfg && UTN.cfg().retObj) || 0.9));
    return Math.log(r) / Math.log(0.9);
  };
  const dias = (iso) => (!iso ? null : Math.max(0, Math.floor((Date.now() - new Date(iso + 'T00:00:00').getTime()) / DIA)));

  const SRS = {
    /* Estado inicial cuando un tema pasa a estar cubierto. dif = nivel 1..3. */
    nuevo(dif) {
      return { last: hoy(), int: 1, ef: Math.max(1.3, 2.5 - ((dif || 2) - 2) * 0.15), n: 0 };
    },

    /* Retención estimada hoy, 0..1. null si no hay repaso previo. */
    retencion(s) {
      if (!s || !s.last) return null;
      return Math.pow(0.9, dias(s.last) / Math.max(s.int, 0.5));
    },

    /* Días que faltan para el próximo repaso. Negativo = ya pasó. */
    faltan(s) {
      if (!s || !s.last) return null;
      return Math.round(s.int * factor()) - dias(s.last);
    },

    vencido(s) {
      const f = SRS.faltan(s);
      return f !== null && f <= 0;
    },

    /* SM-2. q va de 0 a 5; menos de 3 es fallo y reinicia el intervalo. */
    calificar(s, q) {
      const prev = s || SRS.nuevo(2);
      /* Acertar el mismo día que lo estudiaste (o ya repasaste) no cuenta: eso es memoria de corto plazo.
         El repaso solo avanza el intervalo cuando pasó al menos un día. Un fallo sí cuenta siempre. */
      if (q >= 3 && prev.last === hoy() && !prev.olv) return Object.assign({}, prev, { hoyOk: true });
      const ef = Math.max(1.3, (prev.ef || 2.5) + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02)));
      let n, int;
      if (q < 3) {
        n = 0;
        int = 1;
      } else {
        n = (prev.n || 0) + 1;
        if (n === 1) int = 1;
        else if (n === 2) int = 6;
        else int = Math.max(1, Math.round((prev.int || 6) * ef));
      }
      return { last: hoy(), int, ef, n, fails: (prev.fails || 0) + (q < 3 ? 1 : 0) };
    },

    /* Dominado = sobrevivió a repasos espaciados de varias semanas: al menos 3 aciertos seguidos y 14+ días de intervalo. */
    dominado: (s) => !!s && !s.olv && (s.n || 0) >= 3 && (s.int || 0) >= 14,

    /* "No me acuerdo nada": no es un repaso resuelto, no mueve el intervalo.
     * Sale de la cola y queda para releer. Pasar un repaso lo limpia. */
    olvidar(s) {
      return Object.assign({}, s || SRS.nuevo(2), { olv: hoy() });
    },

    /* Nota (0..10) de la prueba a puntaje de SM-2 (0..5). */
    notaAq: (nota) => Math.max(0, Math.min(5, Math.round(Number(nota) / 2))),

    /* Urgencia para ordenar la cola. Más alto = más urgente. */
    urgencia(s, dif) {
      if (!s) return -1;
      const r = SRS.retencion(s);
      if (r === null) return 300 + (dif || 2) * 10;
      if (r >= 0.9) return (1 - r) * 100;
      return 1000 * (1 - r);
    }
  };

  UTN.SRS = SRS;
})();
