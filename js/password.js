const MAYUSCULAS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const MINUSCULAS = "abcdefghijklmnopqrstuvwxyz";
const NUMEROS = "0123456789";
const SIMBOLOS = "!@#$%^&*()-_=+";

const longitudInput = document.getElementById("length");
const generateBtn = document.getElementById("generateBtn");
const generatedPasswordEl = document.getElementById("generatedPassword");

function obtenerCaracterAleatorio(cadena) {
  const indice = Math.floor(Math.random() * cadena.length);
  return cadena[indice];
}

function generarPassword() {
  const longitud = Number(longitudInput.value);

  if (Number.isNaN(longitud) || longitud < 12 || longitud > 50) {
    generatedPasswordEl.textContent = "Elige entre 12 y 50 caracteres.";
    return;
  }

  const caracteres = [
    obtenerCaracterAleatorio(MAYUSCULAS),
    obtenerCaracterAleatorio(MINUSCULAS),
    obtenerCaracterAleatorio(NUMEROS),
    obtenerCaracterAleatorio(SIMBOLOS)
  ];

  while (caracteres.length < longitud) {
    const tipoAleatorio = Math.floor(Math.random() * 4);

    if (tipoAleatorio === 0) {
      caracteres.push(obtenerCaracterAleatorio(MAYUSCULAS));
    } else if (tipoAleatorio === 1) {
      caracteres.push(obtenerCaracterAleatorio(MINUSCULAS));
    } else if (tipoAleatorio === 2) {
      caracteres.push(obtenerCaracterAleatorio(NUMEROS));
    } else {
      caracteres.push(obtenerCaracterAleatorio(SIMBOLOS));
    }
  }

  for (let i = caracteres.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = caracteres[i];
    caracteres[i] = caracteres[j];
    caracteres[j] = temp;
  }

  let passwordFinal = "";
  for (let i = 0; i < caracteres.length; i++) {
    passwordFinal += caracteres[i];
  }

  generatedPasswordEl.textContent = passwordFinal;
}

generateBtn.addEventListener("click", generarPassword);