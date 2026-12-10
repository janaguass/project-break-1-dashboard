let links = [];

const nameInput = document.getElementById("name-input");
const urlInput = document.getElementById("url-input");
const addLinkBtn = document.getElementById("add-link-button");
const linksContainer = document.getElementById("links-container");

function guardarLinks() {
  localStorage.setItem("links", JSON.stringify(links));
}

function cargarLinks() {
  links = JSON.parse(localStorage.getItem("links")) || [];
}

function normalizarUrl(url) {
  if (url.startsWith("http://") || url.startsWith("https://")) {
    return url;
  }
  return `https://${url}`;
}

function agregarLink(title, url) {
  const nuevoLink = {
    id: Date.now(),
    title: title,
    url: normalizarUrl(url)
  };
  links.push(nuevoLink);
  guardarLinks();
}

function eliminarLink(id) {
  links = links.filter((link) => link.id !== id);
  guardarLinks();
}

function renderLinks() {
  if (!linksContainer) return;

  linksContainer.innerHTML = "";

  links.forEach((link) => {
    const li = document.createElement("li");
    li.className = "link-item";

    const a = document.createElement("a");
    a.href = link.url;
    a.textContent = link.title;
    a.target = "_blank";
    a.rel = "noopener noreferrer";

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

if (addLinkBtn && nameInput && urlInput) {
  addLinkBtn.addEventListener("click", () => {
    const title = nameInput.value.trim();
    const url = urlInput.value.trim();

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

cargarLinks();
renderLinks();