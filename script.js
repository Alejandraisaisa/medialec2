document.addEventListener("DOMContentLoaded", () => {

  const form = document.getElementById("form-cita");
  const nombreInput = document.getElementById("nombre");
  const fechaInput = document.getElementById("fecha");
  const horaInput = document.getElementById("hora");
  const listaAgenda = document.getElementById("lista-agenda");

  // Cargar citas guardadas
  const citasGuardadas = JSON.parse(localStorage.getItem("citas")) || [];

  citasGuardadas.forEach(cita => {
    agregarCitaDOM(cita.nombre, cita.hora);
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nombre = nombreInput.value.trim();
    const fecha = fechaInput.value;
    const hora = horaInput.value;

    if (!nombre || !fecha || !hora) {
      alert("Completa todos los campos");
      return;
    }

    const nuevaCita = { nombre, fecha, hora };

    // Guardar en localStorage
    citasGuardadas.push(nuevaCita);
    localStorage.setItem("citas", JSON.stringify(citasGuardadas));

    // Mostrar en pantalla
    agregarCitaDOM(nombre, hora);

    // Limpiar
    form.reset();
  });

  function agregarCitaDOM(nombre, hora) {
    const li = document.createElement("li");
    li.innerHTML = `<strong>${hora}</strong> - ${nombre}`;
    listaAgenda.appendChild(li);
  }

});