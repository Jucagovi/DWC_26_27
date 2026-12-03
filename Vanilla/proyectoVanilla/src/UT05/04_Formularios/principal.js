"use strict";

import { validarFormulario } from "./bibliotecas/biblioteca.js";

window.onload = () => {
  /************************************************************
   * Acceso a un formulario.
   *
   ***********************************************************/

  //Mediante el atributo name.
  const formulario = document.forms.formCliente;

  //console.log(document.forms);
  /* console.log(formulario);
  console.log(formulario.nombre);
  console.log(formulario.correo.value); */

  //Mediante el atributo id.
  const formuId = document.getElementById("frmClnt");
  const correoId = document.getElementById("email");

  /************************************************************
   * Elementos de un formulario.
   *
   * ***********************************************************/

  // Text (se accede a su valor a través del atributo value).
  /**
   *  Hay varios tipos, entre ellos:
   *    type="search"   -> para búsquedas
   *    type="url"      -> para direcciones de internet
   *    type="email"    -> para correos electrçonicos
   *    type="password" -> para contraseñas
   *    type="hidden"   -> oculto al usuario (no al programador)
   *
   *  Si es necesario un texto multilínea o largo se utiliza <textarea>.
   *  */

  // Radio (única selección).
  // El atributo name permite agrupar elementos.

  const radioButton = document.getElementById("radioBoton");

  radioButton.addEventListener("change", (evento) => {
    // Se seleccionan las opciones del option.
    const radios = document.getElementsByName("pregunta");
    // Se recorren todos los elementos agrupados.
    for (const radio of radios) {
      // Se comprueba cuál ha sido marcado a través de su propiedad "checked".
      if (radio.checked) {
        console.log(`Valor del elemento marcado: ${radio.value}.`);
        break;
      }
    }
  });

  // Opción con querySelector (más precisa).

  /* radioButton.addEventListener("change", () => {
    const radioSeleccionado = document.querySelector(
      'input[name="pregunta"]:checked',
    );

    if (radioSeleccionado) {
      console.log(`Valor del elemento marcado: ${radioSeleccionado.value}.`);
    }
  }); */

  //

  // CheckBox (múltiple selección).
  /*   const checkBox = document.getElementById("cajaBoton");
  checkBox.addEventListener(
    "change",
    (evento) => {
      // Se seleccionan todos los elementos agrupados.
      let checkBox = document.getElementsByName("preguntaC");
      // Variable para los elementos seleccionados.
      var marcados = "";
      for (let i = 0; i < checkBox.length; i++) {
        // Si está marcado lo añado a la variable.
        if (checkBox[i].checked === true) {
          marcados += `${checkBox[i].value} `;
        }
      }
      console.log(`Valores del elemento marcados ${marcados}.`);
    },
    false,
  ); */

  const checkBox = document.getElementById("cajaBoton");

  checkBox.addEventListener("change", (evento) => {
    // Se seleccionan todos los elementos agrupados.
    const checkBoxes = document.getElementsByName("caracteristicas");
    // Variable para los elementos seleccionados.
    let marcados = "";

    for (const elemento of checkBoxes) {
      // Si está marcado lo añado a la variable.
      if (elemento.checked) {
        marcados += `${elemento.value} `;
      }
    }

    console.log(`Valores de los elementos marcados: ${marcados}.`);
  });

  // Con querySelectorAll.
  /*  checkBox.addEventListener("change", (evento) => {
    let marcados = [];

    document
      .querySelectorAll('input[name="caracteristicas"]:checked')
      .forEach((elemento) => {
        marcados = [...marcados, elemento.value];
      });

    console.log(`Valores de los elementos marcados: ${marcados.join(" ")}.`);
  }); */

  // Select (única selección).
  // La propiedad selectedIndex contiene la posición del array <options> seleccionada o -1 si no hay seleccionada ninguna.
  const seleccion = document.getElementById("selectAprobar");
  // Cada <select> contiene un HTMLCollection con los <option> que contiene.

  //console.log(seleccion.options);

  seleccion.addEventListener("change", (evento) => {
    const select = evento.target;
    // Se guarda en la variable "opcionSeleccionada" la única opción seleccionada.
    const opcionSeleccionada = select.selectedOptions[0];

    console.log(
      `El select tiene ${select.options.length} opciones disponibles.`,
    );
    // Dentro de cada <option>, value almacena el valor y text el texto mostrado en pantalla (no tienen que ser iguales).
    console.log(
      `El valor seleccionado es ${opcionSeleccionada.value} y el texto asociado es ${opcionSeleccionada.text}.`,
    );
  });

  // Select (múltiple selección).
  const seleccionMultiple = document.getElementById("selectFrutas");

  seleccionMultiple.addEventListener(
    "change",
    (evento) => {
      // selectedOptions es un HTMLCollection con las etiquetas <option> seleccionadas.
      console.log(evento.target.selectedOptions);
      // Se usa el desparrame para convertir un HTMLCollection en un Array (con todo lo bueno que eso conlleva).
      const opcionesSeleccionadas = [...evento.target.selectedOptions];
      console.log(opcionesSeleccionadas);
    },
    false,
  );

  // ************** Validar un formulario con onSubmit. ************** */

  // <form onSubmit="return validarFormulario();" action='web_procesa_datos.php'> -> Evitar a toda costa.

  const boton = document.getElementById("aceptar");
  boton.addEventListener(
    "click",
    (evento) => {
      validarFormulario();
    },
    false,
  );
}; //fin windows.onload.
