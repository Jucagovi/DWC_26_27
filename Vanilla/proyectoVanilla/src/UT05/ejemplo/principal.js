"use strict";

import {
  comprobarArray,
  pintarCosas,
  vaciarElemento,
  guardarDatos,
  leerDatos,
  borrarJugador,
} from "./bibliotecas/biblioteca.js";

window.onload = () => {
  /*  let jugadores = [
    {
      id: "1",
      nombre: "Faemino",
      apellidos: "Cansado",
      dorsal: "4",
      altura: "2,10",
      posicion: "Alero",
    },
    {
      id: "2",
      nombre: "Cansado",
      apellidos: "Faemina",
      dorsal: "4",
      altura: "2,10",
      posicion: "Alero",
    },
  ];
 */
  const info = document.getElementById("info");
  const lista = document.getElementById("listado");

  // cargar datos.

  let jugadores = leerDatos("jugadores") ? leerDatos("jugadores") : [];

  if (comprobarArray(jugadores)) {
    vaciarElemento(info);
    lista.insertAdjacentHTML("beforeend", pintarCosas(jugadores));
  } else {
    info.innerHTML = "<p class='error'>No se han encontrado jugadores.</p>";
  }

  document.getElementById("guardar").addEventListener("click", (evento) => {
    const nuevo_jugador = {
      id: crypto.randomUUID(),
      nombre: `${document.getElementById("nombre").value}`,
      apellidos: `${document.getElementById("apellidos").value}`,
      posicion: `${document.getElementById("posicion").selectedOptions[0].value}`,
    };
    jugadores = [...jugadores, nuevo_jugador];
    guardarDatos("jugadores", jugadores);
    vaciarElemento(lista);
    vaciarElemento(info);
    lista.insertAdjacentHTML("beforeend", pintarCosas(jugadores));
  });

  lista.addEventListener("click", (evento) => {
    if (evento.target.classList.contains("borrar")) {
      borrarJugador(jugadores, evento.target.parentNode.parentNode.id);
      guardarDatos("jugadores", jugadores);
      vaciarElemento(lista);
      lista.insertAdjacentHTML("beforeend", pintarCosas(jugadores));
    }
  });
}; // Fin window.load.
