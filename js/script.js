const DATA_URL = "json/data.json"; // Ruta del archivo JSON

const container = document.getElementById("container");

/**
 * Función que recibe un array con los estudiantes y los muestra en el DOM
 */
function showData(studentsArray) {
  for (const student of studentsArray) {
    container.innerHTML += `<p>${student.name} ${student.lastname}</p>`;
  }
}

// Hacemos el fetch al archivo JSON
fetch(DATA_URL)
  .then(response => {
    if (!response.ok) {
      throw new Error("Error al cargar el archivo JSON");
    }
    return response.json();
  })
  .then(data => {
    // Ahora accedemos al array "students"
    showData(data.students);
  })
  .catch(error => {
    console.error("Hubo un problema con el fetch:", error);
  });