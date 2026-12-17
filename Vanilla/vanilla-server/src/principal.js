"use strict";

// Imports de funciones externas

import {
  obtenerAlumnos,
  obtenerAlumno,
  eliminarAlumno,
  insertarAlumno,
  obtenerModulo,
} from "./js/bibliotecasAPI.js";

import {
  dibujarAlumnos,
  dibujarAlumno,
  dibujarModulo,
} from "./js/bibliotecasDOM.js";

window.onload = () => {
  // Constantes con los punto de acceso a datos (endpoints).
  const API_ALUMNOS = "http://localhost:3000/alumnos";
  const API_MODULOS = "http://localhost:3000/modulos";

  // Referencias a reutilizar.
  const listado_discentes = document.getElementById("tablaDiscentes");
  const detalles_discente = document.getElementById("detallesSeccion");

  // Se añaden los eventos.
  document
    .getElementById("botonGuardar")
    .addEventListener("click", (evento) => {
      // Se crea un objeto con los datos del/la alumno/a.
      const nuevoDiscente = {
        id: crypto.randomUUID(),
        nombre: document.getElementById("nombre").value,
        edad: document.getElementById("edad").value,
        curso: document.getElementById("curso").selectedOptions[0].value,
      };
      insertarAlumno(nuevoDiscente, API_ALUMNOS).then(() => {
        //¿Hay que actualizar el listado?
        listado_discentes.innerHTML = "";
        obtenerAlumnos(API_ALUMNOS).then((datos) => {
          listado_discentes.insertAdjacentHTML(
            "beforeend",
            dibujarAlumnos(datos),
          );
        });
      });
    });

  document
    .getElementById("tablaDiscentes")
    .addEventListener("click", (evento) => {
      if (evento.target.classList.contains("boton_eliminar")) {
        eliminarAlumno(
          evento.target.parentNode.parentNode.id,
          API_ALUMNOS,
        ).then((datos) => {
          listado_discentes.innerHTML = "";
          obtenerAlumnos(API_ALUMNOS).then((datos) => {
            listado_discentes.insertAdjacentHTML(
              "beforeend",
              dibujarAlumnos(datos),
            );
          });
        });
      }

      if (evento.target.classList.contains("boton_detalles")) {
        obtenerAlumno(evento.target.parentNode.parentNode.id, API_ALUMNOS).then(
          (datos) => {
            detalles_discente.innerHTML = "";
            detalles_discente.insertAdjacentHTML(
              "beforeend",
              dibujarAlumno(datos),
            );
            Array.isArray && datos.modulos
              ? datos.modulos.forEach((modulo) => {
                  obtenerModulo(modulo, API_MODULOS).then((datos) => {
                    detalles_discente.insertAdjacentHTML(
                      "beforeend",
                      dibujarModulo(datos),
                    );
                  });
                })
              : detalles_discente.insertAdjacentHTML(
                  "beforeend",
                  "No hay módulos.",
                );
          },
        );
      }
    });

  // Se ejecuta la función inicialmente.
  console.log(
    obtenerAlumnos(API_ALUMNOS).then((datos) => {
      listado_discentes.insertAdjacentHTML("beforeend", dibujarAlumnos(datos));
    }),
  );
}; // Fin del window.onload.
