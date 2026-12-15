// Array para almacenar los enlaces en la memoria durante la sesión
let links = [];
// Elementos del DOM
const nameInput = document.getElementById("name-input");
const urlInput = document.getElementById("url-input");
const addLinkBtn = document.getElementById("add-link-button");
const linksContainer = document.getElementById("links-container");

// localStorage solo admite texto plano, por eso convertimos el array de objetos a string con JSON.stringify
function guardarLinks() {
  localStorage.setItem("links", JSON.stringify(links));
}

// Recupera el texto guardado y lo vuelve a convertir en array; si no hay nada guardado, devuelve un array vacío
function cargarLinks() {
  links = JSON.parse(localStorage.getItem("links")) || [];
}

// Si el usuario escribe una URL sin protocolo (ej. "google.com"), le antepone https:// para que navegue bien
function normalizarUrl(url) {
  if (url.startsWith("http://") || url.startsWith("https://")) {
    return url;
  }
  return `https://${url}`;
}

// Crea un objeto enlace con un id numérico único y lo agrega al array de enlaces, luego guarda el array actualizado en localStorage
function agregarLink(title, url) {
  const nuevoLink = {
    id: Date.now(),
    title: title,
    url: normalizarUrl(url)
  };
  links.push(nuevoLink);
  guardarLinks();
}
// Filtra el array de enlaces para eliminar el enlace con el id especificado y luego guarda el array actualizado en localStorage
function eliminarLink(id) {
  links = links.filter((link) => link.id !== id);
  guardarLinks();
}

// Reconstruye la lista visual en el DOM a partir del array actual
function renderLinks() {
  if (!linksContainer) return;

// Limpia la lista antes de pintar para no duplicar elementos ya renderizados
  linksContainer.innerHTML = "";

  links.forEach((link) => {
    const li = document.createElement("li");
    li.className = "link-item";

   // Crea un enlace <a> con el título y la URL del objeto link, y lo abre en una nueva pestaña 
    const a = document.createElement("a");
    a.href = link.url;
    a.textContent = link.title;
    a.target = "_blank";

  // Añade rel="noopener noreferrer" para mejorar la seguridad al abrir enlaces en una nueva pestaña
    a.rel = "noopener noreferrer";

  // Crea un botón de eliminar y le asigna un evento click que llama a eliminarLink y luego vuelve a renderizar la lista
    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "delete-link-btn";
    deleteBtn.textContent = "Eliminar";
    deleteBtn.addEventListener("click", () => {
      eliminarLink(link.id);
      renderLinks();
    });

    li.appendChild(a);
    li.appendChild(deleteBtn);
    linksContainer.appendChild(li);
  });
}
  // Comprueba que los elementos existen antes de añadir el event listener al botón de agregar enlace
if (addLinkBtn && nameInput && urlInput) {
  addLinkBtn.addEventListener("click", () => {
    const title = nameInput.value.trim();
    const url = urlInput.value.trim();

   // Evita agregar enlaces vacíos mostrando un mensaje de alerta si el usuario no ha escrito un nombre o una URL
    if (!title || !url) {
      alert("Por favor, escribe un nombre y una URL.");
      return;
    }

    agregarLink(title, url);
    nameInput.value = "";
    urlInput.value = "";
    renderLinks();
  });
}

// Carga los enlaces guardados en localStorage y los pinta en el DOM al cargar la página
cargarLinks();
renderLinks();