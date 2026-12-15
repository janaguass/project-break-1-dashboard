//Devuelve una frase distinta segun los minutos transcurridos desde las 00:00 horas. Lo hago así porque es mas facil de comparar entre minutos que entre horas y minutos. Por ejemplo, 7:00 AM son 420 minutos desde las 00:00 horas, y 12:00 PM son 720 minutos desde las 00:00 horas.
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

//Lee la fecha y hora actuales y actualiza el DOM
function actualizarReloj() {
  const fechaHoy = new Date();

//padStart asegura dos dígitos, getMonth empieza en 0, por eso sumo 1
  const dia = String(fechaHoy.getDate()).padStart(2, "0");
  const mes = String(fechaHoy.getMonth() + 1).padStart(2, "0");
  const anio = fechaHoy.getFullYear();

  const horasNum = fechaHoy.getHours();
  const minutosNum = fechaHoy.getMinutes();

  const horas = String(horasNum).padStart(2, "0");
  const minutos = String(minutosNum).padStart(2, "0");
  const segundos = String(fechaHoy.getSeconds()).padStart(2, "0");

// Esto convierte la hora actual a minutos del día; a las 00:00 usa 1440 para entrar en el último tramo
  let minutosTotales = horasNum * 60 + minutosNum;
  if (horasNum === 0 && minutosNum === 0) {
    minutosTotales = 1440;
  }

  const fraseActual = frasesTramos(minutosTotales);

  const relojEl = document.getElementById("clock");
  const diaEl = document.getElementById("day");
  const mensajeEl = document.getElementById("message");

//Comprueba si los elementos existen antes de intentar actualizar su contenido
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
// Ejecuta al cargar para mostrar la hora sin esperar un segundo y luego cada 1000 ms
actualizarReloj();
setInterval(actualizarReloj, 1000);