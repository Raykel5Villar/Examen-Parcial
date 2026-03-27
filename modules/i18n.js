
let diccionario = {};
let idiomaActual = "es";

export async function cargar_diccionario() {
  const resp = await fetch("./data/diccionario.json");
  diccionario = await resp.json();
}

export function traducir(clave) {
  return diccionario[idiomaActual][clave] || clave;
}

export function cambiar_idioma() {
  idiomaActual = idiomaActual === "es" ? "en" : "es";
}