"use strict";

// Imports de funciones externas

import {
  obtenerAlumnos,
  obtenerAlumno,
  eliminarAlumno,
  insertarAlumno,
} from "./js/bibliotecasAPI.js";

window.onload = () => {
  // Constantes con los punto de acceso a datos (endpoints).
  const API_ALUMNOS = "http://localhost:3000/alumnos";
  const API_MODULOS = "http://localhost:3000/modulos";

  // Referencias a reutilizar.
  const listado_discentes = document.getElementById("tablaDiscentes");

  // Se añaden los eventos.
  document
    .getElementById("botonGuardar")
    .addEventListener("click", (evento) => {
      // Se crea un objeto con los datos del/la alumno/a.
      const nuevoDiscente = {
        nombre: "Feo",
        edad: 21,
        curso: "DAW",
      };
      insertarAlumno(nuevoDiscente, API_ALUMNOS);
      //¿Hay que actualizar el listado?
    });

  document
    .getElementById("tablaDiscentes")
    .addEventListener("click", (evento) => {});

  // Se ejecuta la función inicialmente.
  obtenerAlumnos(API_ALUMNOS);
}; // Fin del window.onload.
