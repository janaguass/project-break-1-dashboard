function actualizarReloj() {
  const fechaHoy = new Date();

  const dia = String(fechaHoy.getDate()).padStart(2, "0");
  const mes = String(fechaHoy.getMonth() + 1).padStart(2, "0");
  const anio = fechaHoy.getFullYear();

  const horas = String(fechaHoy.getHours()).padStart(2, "0");
  const minutos = String(fechaHoy.getMinutes()).padStart(2, "0");
  const segundos = String(fechaHoy.getSeconds()).padStart(2, "0");

  const minutosTotales = fechaHoy.getHours() * 60 + fechaHoy.getMinutes();

  function frasesTramos(totalMinutos) {
    if (totalMinutos >= 0 && totalMinutos < 420) {
      return "¡Ni que fuera esto una discoteca!";
    } else if (totalMinutos >= 420 && totalMinutos < 649) {
      return "Yo sin mi café no soy persona.";
    } else if (totalMinutos >= 649 && totalMinutos < 768) {
      return "¡Que tengo hambre, coño!";
    } else if (totalMinutos >= 768 && totalMinutos < 887) {
      return "¡Un poquito de por favor, que estoy intentando dormir!";
    } else if (totalMinutos >= 888 && totalMinutos < 1006) {
      return "¿Una meriendita o qué?";
    } else if (totalMinutos >= 1007 && totalMinutos < 1145) {
      return "Cierra al salir!";
    } else {
      return "¡Buenas noches y buena suerte... y si no, a dormir!";
    }
  }

  const fraseActual = frasesTramos(minutosTotales);

  const relojEl = document.getElementById("clock");
  const diaEl = document.getElementById("day");
  const mensajeEl = document.getElementById("message");

  if (relojEl) {
    relojEl.textContent = `${horas}:${minutos}:${segundos}`;
  }
  if (diaEl) {
    diaEl.textContent = `${dia}/${mes}/${anio}`;
  }
  if (mensajeEl) {
    mensajeEl.textContent = fraseActual;
  }
}

actualizarReloj();
setInterval(actualizarReloj, 1000);