const dibujarAlumnos = (alumnos) => {
  let texto = "";
  // No hay que olvidar comprobar los datos.
  alumnos.forEach((alumno) => {
    texto += `<tr>
              <td>${alumno.nombre}</td>
              <td>${alumno.apellidos}</td>
              <td>${alumno.curso}</td>
              <td><input class='boton_eliminar' value='Eliminar'></td>
              <td><input class='boton_detalles' value='Detalles'></td>
            </tr>`;
  });
  return texto;
};
