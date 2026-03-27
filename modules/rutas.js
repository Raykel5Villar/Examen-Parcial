
export async function cargar_rutas() {
  const resp = await fetch("./data/rutas.json");
  return resp.json();
}

/**
 * Calcula rutas posibles entre origen y destino
 * @param {Array} rutas
 * @param {String} origen
 * @param {String} destino
 * @param {Array} condiciones
 * @returns {Array}
 */

export function calcular_ruta(rutas, origen, destino, condiciones) {
  const filtradas = rutas.filter(r => r.origen === origen && r.destino === destino);

  return filtradas.map(r => {
    let tiempo = r.tiempo_min;
    let costo = r.costo;

    condiciones.forEach(c => {
      tiempo = Math.round(tiempo * (1 + c.tiempo_pct / 100));
      costo += c.costo_extra;
    });

    return {
      ...r,
      tiempo,
      costo
    };
  });
}