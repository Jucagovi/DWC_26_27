"use strict";

import { dispositivos } from "../../datos/dispositivos.js";
const listado = document.getElementById("listado");
let elemento;

const feos = dispositivos.map((dispositivo) => {
  elemento = `<div id=${dispositivo.id}>`;
  elemento += `<h3>${dispositivo.nombre} ${dispositivo.enStock ? "(Disponible)" : ""}</h3>`;
  elemento += `<ul>`;
  const accesorios = dispositivo.accesorios.map((accesorio) => {
    elemento += `<li>${accesorio.tipo}</li>`;
  });
  elemento += `</ul>`;
  elemento += `</div>`;

  listado.insertAdjacentHTML("beforeend", elemento);
});

const nombres = document.getElementsByTagName("h3");
