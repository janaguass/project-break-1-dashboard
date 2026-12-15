// Definición de constantes para los diferentes tipos de caracteres que se pueden usar en la generación de contraseñas
const MAYUSCULAS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const MINUSCULAS = "abcdefghijklmnopqrstuvwxyz";
const NUMEROS = "0123456789";
const SIMBOLOS = "!@#$%^&*()-_=+";

// Obtiene referencias a los elementos del DOM que se usarán para la generación de contraseñas
const longitudInput = document.getElementById("length");
const generateBtn = document.getElementById("generateBtn");
const generatedPasswordEl = document.getElementById("generatedPassword");

// Función que devuelve un carácter aleatorio de una cadena dada
function obtenerCaracterAleatorio(cadena) {
  const indice = Math.floor(Math.random() * cadena.length);
  return cadena[indice];
}

// Función que genera una contraseña aleatoria basada en la longitud especificada por el usuario
function generarPassword() {
  const longitud = Number(longitudInput.value);

// Validación de la longitud de la contraseña; debe estar entre 12 y 50 caracteres
  if (Number.isNaN(longitud) || longitud < 12 || longitud > 50) {
    generatedPasswordEl.textContent = "Elige entre 12 y 50 caracteres.";
    return;
  }
// Incluye al menos un carácter de cada tipo (mayúscula, minúscula, número y símbolo)
  const caracteres = [
    obtenerCaracterAleatorio(MAYUSCULAS),
    obtenerCaracterAleatorio(MINUSCULAS),
    obtenerCaracterAleatorio(NUMEROS),
    obtenerCaracterAleatorio(SIMBOLOS)
  ];

  // Rellena el resto de la contraseña con caracteres aleatorios hasta alcanzar la longitud deseada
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

  // Mezcla el array para que los cuatro primeros caracteres no estén siempre en el mismo orden 
  for (let i = caracteres.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = caracteres[i];
    caracteres[i] = caracteres[j];
    caracteres[j] = temp;
  }

  // Convierte el array de caracteres en una cadena final 
  let passwordFinal = "";
  for (let i = 0; i < caracteres.length; i++) {
    passwordFinal += caracteres[i];
  }

  // Muestra la contraseña generada en el elemento del DOM 
  generatedPasswordEl.textContent = passwordFinal;
}

//Genera una nueva contraseña cuando el usuario hace clic en el botón
generateBtn.addEventListener("click", generarPassword);