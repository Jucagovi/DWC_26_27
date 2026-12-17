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

const dibujarAlumno = (discente) => {
  return `<div>
    <p>${discente.nombre}, con ${discente.edad} años.</p>
    <p>Cursa: ${discente.curso}</p>
  </div>`;
};

const dibujarModulo = (modulo) => {
  return `<div>
    <p>${modulo.nombre}, con ${modulo.horas} horas/semana.</p>
    <p>Se desarrolla en el curso ${modulo.curso}</p>
  </div>`;
};

export { dibujarAlumnos, dibujarAlumno, dibujarModulo };
