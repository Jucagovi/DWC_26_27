// Función para obtener todos los discentes.
const obtenerAlumnos = (url) => {
  return (
    fetch(url)
      // Se recibe la respuesta del servidor.
      .then((respuesta) => {
        // Se convierte la respuesta a formato JSON.
        return respuesta.json();
      })
      .then((datos) => {
        // Se muestran los datos por consola.
        //console.log(datos);
        // Se devuelven los datos.
        return datos;
      })
  );
};

// Función para insertar un discente.
const insertarAlumno = (nuevoAlumno, url) => {
  // Se realiza la petición POST.
  return (
    fetch(url, {
      // Se especifica el método HTTP -> POST (insertar datos).
      method: "POST",
      // Cabecera con el tipo de datos que se envía (JSON).
      headers: {
        "Content-Type": "application/json",
      },
      // Se convierte los datos para enviarlos.
      body: JSON.stringify(nuevoAlumno),
    })
      // Se recibe la respuesta del servidor.
      .then((respuesta) => {
        return respuesta.json();
      })
      // Se muestran el discente creado.
      .then((alumnoCreado) => {
        console.log("Discente creado:", alumnoCreado);
      })
  );
};

// Función para eliminar un discente.
const eliminarAlumno = (idAlumno, url) => {
  return fetch(`${url}/${idAlumno}`, {
    method: "DELETE",
  }).then(() => {
    console.log("Discente eliminado.");
  });
};

const obtenerAlumno = (idAlumno, url) => {
  // Se devuelven los datos al exterior.
  const datosAlumno = fetch(`${url}/${idAlumno}`)
    // Se recibe la respuesta del servidor.
    .then((respuesta) => {
      // Se convierte la respuesta a formato JSON.
      return respuesta.json();
    })
    .then((datos) => {
      // Se muestran los datos por consola.
      //console.log(datos.modulos);
      // También se devuelven para ser manejados por otra función.
      return datos;
    });
  return datosAlumno;
};

const obtenerModulo = (idModulo, url) => {
  return fetch(`${url}/${idModulo}`)
    .then((respuesta) => {
      return respuesta.json();
    })
    .then((datos) => {
      return datos;
    });
};

export {
  obtenerAlumnos,
  obtenerAlumno,
  eliminarAlumno,
  insertarAlumno,
  obtenerModulo,
};
