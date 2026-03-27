// condiciones.js
export async function cargar_condiciones() {
  const resp = await fetch("./data/condiciones.json");
  const todas = await resp.json();

  const mezcladas = todas.sort(() => Math.random() - 0.5);
  return mezcladas.slice(0, 2);
}
