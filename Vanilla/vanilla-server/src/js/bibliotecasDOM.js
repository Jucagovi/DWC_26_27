const dibujarAlumnos = (alumnos) => {
  let texto = "";
  // No hay que olvidar comprobar los datos.
  alumnos.forEach((alumno) => {
    texto += `<tr id='${alumno.id}'>
              <td>${alumno.nombre}</td>
              <td>${alumno.edad}</td>
              <td>${alumno.curso}</td>
              <td><input type='button' class='boton_eliminar' value='Eliminar'></td>
              <td><input type='button' class='boton_detalles' value='Detalles'></td>
            </tr>`;
  });
  return texto;
};

export { dibujarAlumnos };
