function frasesTramos(totalMinutos) {
  if (totalMinutos >= 1 && totalMinutos <= 420) {
    return "¡Ni que fuera esto una discoteca!";
  } else if (totalMinutos >= 421 && totalMinutos <= 720) {
    return "Yo sin mi café no soy persona.";
  } else if (totalMinutos >= 721 && totalMinutos <= 840) {
    return "¡Que tengo hambre, coño!";
  } else if (totalMinutos >= 841 && totalMinutos <= 960) {
    return "¡Un poquito de por favor, que estoy intentando dormir la siesta!";
  } else if (totalMinutos >= 961 && totalMinutos <= 1080) {
    return "¿Una meriendita o qué?";
  } else if (totalMinutos >= 1081 && totalMinutos <= 1320) {
    return "Cierra al salir!";
  } else {
    return "¡Buenas noches y buena suerte... y si no, a dormir!";
  }
}

function actualizarReloj() {
  const fechaHoy = new Date();

  const dia = String(fechaHoy.getDate()).padStart(2, "0");
  const mes = String(fechaHoy.getMonth() + 1).padStart(2, "0");
  const anio = fechaHoy.getFullYear();

  const horasNum = fechaHoy.getHours();
  const minutosNum = fechaHoy.getMinutes();

  const horas = String(horasNum).padStart(2, "0");
  const minutos = String(minutosNum).padStart(2, "0");
  const segundos = String(fechaHoy.getSeconds()).padStart(2, "0");

  let minutosTotales = horasNum * 60 + minutosNum;
  if (horasNum === 0 && minutosNum === 0) {
    minutosTotales = 1440;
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