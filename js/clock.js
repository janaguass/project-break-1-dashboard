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
      return "¿Qué horas son estas de llegar?";
    } else if (totalMinutos >= 420 && totalMinutos < 649) {
      return "A ver, que me pongo las gafas y empezamos.";
    } else if (totalMinutos >= 649 && totalMinutos < 768) {
      return "A estas horas ya se huele a plato combinadito y siesta.";
    } else if (totalMinutos >= 768 && totalMinutos < 887) {
      return "No estoy enfadado, estoy haciendo la digestión.";
    } else if (totalMinutos >= 888 && totalMinutos < 1006) {
      return "A ver qué pasa aquí, que esto se anima.";
    } else if (totalMinutos >= 1007 && totalMinutos < 1145) {
      return "Se cierra el chiringuito laboral... o casi.";
    } else {
      return "¡Hasta mañana, si Dios quiere y el Wi-Fi aguanta!";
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