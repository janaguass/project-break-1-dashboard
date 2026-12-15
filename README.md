# Dashboard — Project Break 1
Este es mi proyecto del PROJECT BREAK 1 del Bootcamp de FullStack. La idea ha sido montarlo con HTML, CSS y JavaScript, trabajando cada módulo por separado (con su propia página, su propio archivo JS y su propio CSS) y luego juntarlo todo en el index.html

Web publicada: https://janaguass.github.io/project-break-1-dashboard/

## Qué hay dentro
- FONDO: va cambiando imágenes de fondo de forma aleatoria en la pantalla, concretamente cada 7 segundos.
- RELOJ Y FECHA: muestra la hora en formato 24 horas (con un 0 delante cuando es necesario), la fecha en formato DD/MM/AAAA y un mensaje distinto según la franja horaria.
- CONTRASEÑAS: Genera contraseñas aleatorias que tienen simabolos, mayusculas, minusculas y numeros (por lo menos una de cada) y tiene que tener una longitud entre 12 y 50 caracteres.
- LINKS: puedes guardar enlaces de interés. Se quedan guardados en el navegador gracias al localStorage.
- TIEMPO: Muestra el tiempo actual y por horas de Barcelona, con los datos de una WeatherAPI.

## Estructura
- index.html
- pages: (las páginas independientes de cada modulo): clock.html, password.html, links.html, weather.html
- js: background.js, clock.js, password.js, links.js y weather.js
- css: un reset.css, un styles.css con lo común y luego un css por cada módulo: clock.css, links.css, password.css y weather.css

## Instalación y uso
No hace falta instalar nada porque está hecho con HTML, CSS y JavaScript puro. Para verlo en local solo hay que clonar o descargar el repositorio y abrir el index.html en el navegador (o con Live Server en VS Code). También se puede probar directamente en el enlace de GitHub Pages de arriba y navegar entre el dashboard y cada página desde el menú superior.