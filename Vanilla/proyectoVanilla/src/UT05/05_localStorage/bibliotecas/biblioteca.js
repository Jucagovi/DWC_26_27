"use strict";

// Se crea una cadena de texto con todos los usuarios de la base de datos.
const pintarUsuariosJSON = (usuarios) => {
  let texto = "";
  if (comprobarArray(usuarios)) {
    usuarios.forEach((v, i, a) => {
      texto += pintarUsuario(v);
    });
  }
  return texto;
};

// Se crea una cadena de texto con el usuario pasado como parámetro.
const pintarUsuario = (usuario) => {
  return `<div class="fila" id="${usuario.id}">
            <img class="borrar" src="./img/borrar.png">
            <div class="celda">${usuario.nombre} ${usuario.apellido} nacido en el año ${usuario.fecha}</div>
            </div>`;
};

// Se filtra el array con los usuarios devolviendo uno nuevo sin el idUsuario.
const borrarUsuario = (usuarios, idUsuario) => {
  return usuarios.filter((usuario) => {
    return usuario.id !== idUsuario;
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

export { pintarUsuariosJSON, borrarUsuario, limpiarFormulario };
