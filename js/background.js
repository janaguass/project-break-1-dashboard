const FotosFondo = [
"https://images.unsplash.com/photo-1792771317669-c1db8d62f981?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",

"https://images.unsplash.com/photo-1796002151428-efb9010708e2?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",

"https://images.unsplash.com/photo-1795295773150-86ea3ee44659?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",

"https://images.unsplash.com/photo-1790259753897-4d3e9a210c21?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",

"https://images.unsplash.com/photo-1795952590100-0d9e99b82082?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",

"https://images.unsplash.com/photo-1795811047215-a11969d6844a?q=80&w=997&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",

"https://images.unsplash.com/photo-1787537617772-9bc8f269b3c5?q=80&w=1480&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",

"https://images.unsplash.com/photo-1776158249844-3ad6eae3aa64?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",

"https://images.unsplash.com/photo-1789815828993-efb7d4c02794?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",

"https://images.unsplash.com/photo-1783763625078-e015b4b42a92?q=80&w=963&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"  

];

console.log(FotosFondo.length);
// Selecciona una imagen aleatoria del array y la asigna al fondo del body
function cambiarFondo() {
  const indiceAleatorio = Math.floor(Math.random() * FotosFondo.length);
  const urlImagen = FotosFondo[indiceAleatorio];
  document.body.style.backgroundImage = `url(${urlImagen})`;
}

// Ejecuta una vez al cargar la página para mostrar fondo de inmediato
cambiarFondo();

// Cambia la imagen de fondo automáticamente cada 7 segundos
setInterval(cambiarFondo, 7000);

