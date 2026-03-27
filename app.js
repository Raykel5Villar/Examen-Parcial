import { cargar_rutas, calcular_ruta } from './modules/rutas.js';
import { cargar_condiciones } from './modules/condiciones.js';
import { cargar_diccionario, traducir, cambiar_idioma } from './modules/i18n.js';

let rutas = [];
let condiciones = [];

document.addEventListener("DOMContentLoaded", async () => {
    await cargar_diccionario();
    rutas = await cargar_rutas();
    condiciones = await cargar_condiciones();

    const barriosList = document.getElementById("barrios");
    const results = document.getElementById("results");

    // barrios
    const barrios = [...new Set(rutas.map(r => r.origen).concat(rutas.map(r => r.destino)))];
    barrios.forEach(b => {
      const option = document.createElement("option");
      option.value = b;
      barriosList.appendChild(option);
    });

    render_condiciones();
    render_formulario();

    // Boton idioma
    document.getElementById("boton_idioma").addEventListener("click", () => {
        cambiar_idioma();
        refrescar_UI();
    });

    // Boton tema
    document.getElementById("boton_tema").addEventListener("click", () => {
        document.body.classList.toggle("dark_mode");
    });

    // Boton Favoritos
    document.getElementById("favoritos_boton").addEventListener("click", () => {
        mostrar_favoritos();
    });
});



// Funcion global para favoritos
window.guardar_favorito = function(id, tipo, origen, destino) {
    let ruta = `Tipo: ${tipo}, Desde: ${origen}, Hasta: ${destino}`
    const favs = JSON.parse(localStorage.getItem("favoritos_local") || "[]");
    if (!favs.includes(ruta)) {
      favs.push(ruta);
      localStorage.setItem("favoritos_local", JSON.stringify(favs));
      alert("Ruta guardada en favoritos");
    }
};

function mostrar_favoritos() {
  const cont = document.getElementById("favoritos");
  const favs = JSON.parse(localStorage.getItem("favoritos_local")) || [];

  favs.forEach (f => {
      cont.innerHTML += `
        <p>${f} </p>
      `;
  })

}

// Refrescar textos traducibles
function refrescar_UI() {
  const elementos = {
    "#ruta_formulario button": "buscar",
    "#label_origen": "label_origen",
    "#label_destino": "label_destino",
    "#boton_tema": "boton_tema",
    "#eliga_origen": "eliga_origen",
    "#cond_activas": "cond_activas",
    "#favorito": "favorito",
    "#favoritos_boton": "favoritos_boton"
  };

  Object.entries(elementos).forEach(([selector, key]) => {
    const el = document.querySelector(selector);
    if (el) {
      el.textContent = traducir(key);
    }
  });

  render_condiciones();
  render_formulario();
}

// Render Formulario
function render_formulario() {
    document.getElementById("ruta_formulario").addEventListener("submit", (e) => {

      e.preventDefault();
      const origen = e.target.origen.value;
      const destino = e.target.destino.value;
      const posibles = calcular_ruta(rutas, origen, destino, condiciones);

      results.innerHTML = `
        <strong>${traducir("results1")}</strong>
        <p>${traducir("label_origen")} ${origen}, ${traducir("label_destino")} ${destino}</p>
      `;

      posibles.forEach(r => {
          let div = document.createElement("div");
          div.innerHTML = `
          <article>
            <h4>${r.tipo}</h4>
            <p> ${traducir("tiempo")}: ${r.tiempo} min</p>
            <p>${traducir("costo")}: RD$${r.costo}</p>
            <button onclick="guardar_favorito('${r.id}', '${r.tipo}', '${origen}', '${destino}')">${traducir("Guardar Favorito")}</button>
          </article>
        `;

        results.appendChild(div);
      })

      results.classList.remove("oculto");

    });
    
    const input = document.getElementById("origen")
    input.addEventListener("click", () => {
      input.value = ""; 
    });

    const input1 = document.getElementById("destino")
    input1.addEventListener("click", () => {
      input1.value = ""; 
    });

}

// Render Condiciones
function render_condiciones() {
    const cont = document.getElementById("condiciones");

    cont.innerHTML = "";

    condiciones.forEach(c => {
      cont.innerHTML += `
        <article>
          <strong>${traducir("Condicion")}</strong>: ${c.nombre}; <strong>${traducir("tiempo_adicional")}</strong>: ${c.tiempo_pct} Min; <strong>${traducir("costo_adicional")}</strong>: RD$${c.costo_extra}; 
        </article>
      `;

    });
}