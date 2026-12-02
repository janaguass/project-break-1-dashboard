const FotosFondo = [
"https://images.unsplash.com/photo-1792531716040-1afd04bdec29?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",

"https://images.unsplash.com/photo-1796115605315-966213087315?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",

"https://images.unsplash.com/photo-1795352634532-d2dfb08173b1?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",

"https://images.unsplash.com/photo-1794507903887-e29b880e788c?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",

"https://images.unsplash.com/photo-1796120790086-9e29981ce62b?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",

"https://images.unsplash.com/photo-1729729391116-2d9726133674?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",

"https://images.unsplash.com/photo-1795280172615-af7fe02b8823?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",

"https://images.unsplash.com/photo-1795348782038-bbbc9c62e31f?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",

"https://images.unsplash.com/photo-1790789655397-1bb011fa75e7?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",

"https://images.unsplash.com/photo-1793042251637-05eb35d67a65?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"  

];

console.log(FotosFondo.length);

function cambiarFondo() {Math.floor(Math.random() * FotosFondo.length);
    const indiceAleatorio = Math.floor(Math.random() * FotosFondo.length);
    const urlImagen = FotosFondo[indiceAleatorio];
    document.body.style.backgroundImage = `url(${urlImagen})`;
}
cambiarFondo();

setInterval(cambiarFondo, 7000);
