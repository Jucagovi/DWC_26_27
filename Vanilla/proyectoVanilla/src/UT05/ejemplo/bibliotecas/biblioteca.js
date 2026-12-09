"use strict";

// Se crea una cadena de texto con todos los usuarios de la base de datos.
const pintarCosas = (jugadores) => {
  let listado_texto = "";
  jugadores.forEach((jugador) => {
    listado_texto += `<div class='jugador' id='${jugador.id}'> 
    <h2>${jugador.nombre} ${jugador.apellidos}</h2> 
    <p>Posición: ${jugador.posicion}</p>
    <p>
    <input type='button' class='borrar' value='Borrar'></input>
    </p>
    </div>`;
  });
  return listado_texto;
};

// Se crea una cadena de texto con el usuario pasado como parámetro.
const pintarCosa = (usuario) => {};

// Se filtra el array con los usuarios devolviendo uno nuevo sin el idUsuario.
const borrarJugador = (jugadores, id) => {
  return jugadores.filter((jugador) => {
    return jugador.id !== id;
  });
};

// Selimpia el formulario de datos.
const limpiarFormulario = (formulario) => {
  formulario.reset();
};

// Se comprueba si el objeto es un array y si tiene datos.
const comprobarArray = (array) => {
  return Array.isArray(array) && array.length;
};

const vaciarElemento = (nodo) => {
  nodo.innerHTML = "";
};

const guardarDatos = (clave, valor) => {
  if (comprobarArray(valor)) {
    localStorage.setItem(clave, JSON.stringify(valor));
  }
};

const leerDatos = (clave) => {
  return JSON.parse(localStorage.getItem(clave));
};

export {
  limpiarFormulario,
  comprobarArray,
  pintarCosas,
  vaciarElemento,
  guardarDatos,
  leerDatos,
  borrarJugador,
};
