// Weather API clave y ciudad
const WEATHER_API_KEY = "551c4e3dee114000ac4114709261212";
const API_KEY = typeof WEATHER_API_KEY !== "undefined" ? WEATHER_API_KEY : "";
const DEFAULT_CITY = "Barcelona";

// Elementos del DOM donde se mostrará la información meteorológica
const currentWeatherEl = document.getElementById("currentWeather");
const forecastWeatherEl = document.getElementById("forecastWeather");

// WeatherAPI devuelve algunos iconos empezando por "//"; se añade "https:" para asegurar la carga
function formatearIcono(iconUrl) {
  return iconUrl.startsWith("//") ? `https:${iconUrl}` : iconUrl;
}

// Muestra un mensaje de aviso si no se pueden cargar los datos y limpia la previsión por horas
function mostrarErrorTiempo() {
  if (currentWeatherEl) {
    currentWeatherEl.innerHTML = `<p>No se puede mostrar la información meteorológica en estos momentos.</p>`;
  }
  if (forecastWeatherEl) {
    forecastWeatherEl.innerHTML = "";
  }
}

// Consulta la previsión a WeatherAPI de forma asíncrona y gestiona posibles errores de red o respuesta
async function obtenerTiempo(city = DEFAULT_CITY) {

// encodeURIComponent evita que espacios o tildes rompan la query string de la URL
  const url = `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${encodeURIComponent(city)}&aqi=no`;

  try {
    const response = await fetch(url);

    //fetch no lanza error si la respuesta HTTP es 404 o 500, por eso se comprueba response.ok
    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }
    const data = await response.json();

    pintarTiempoActual(data);

  // El encadenamiento opcional (?.) evita errores si falta alguna propiedad en la respuesta
    const horasHoy = data.forecast?.forecastday?.[0]?.hour || [];
    pintarPrevisionHoras(horasHoy);

    return data;
  } catch (error) {
    console.error("No se pudo obtener el tiempo:", error);
    mostrarErrorTiempo();
  }
}

// Pinta la información meteorológica actual en el DOM
function pintarTiempoActual(data) {
  if (!currentWeatherEl) return;

  const { location, current } = data;
  const iconSrc = formatearIcono(current.condition.icon);

  currentWeatherEl.innerHTML = `
    <h2>${location.name} / ${location.country}</h2>
    <p>${current.condition.text}</p>
    <div class="current-data">
      <div class="current-grades">
        <img class="weather-icon" src="${iconSrc}" alt="${current.condition.text}">
        <div class="temp-value">${current.temp_c} °C</div>
      </div>
      <ul>
        <li>Precipitaciones: ${current.precip_mm} mm</li>
        <li>Humedad: ${current.humidity}%</li>
        <li>Viento: ${current.wind_kph} km/h</li>
      </ul>
    </div>
  `;
}

// Genera los elementos de la lista con la previsión hora a hora del día actual
function pintarPrevisionHoras(horas) {
  if (!forecastWeatherEl) return;

// Limpia la lista antes de pintar para no duplicar elementos ya renderizados
  forecastWeatherEl.innerHTML = "";

  horas.forEach((hourItem) => {

    //hourItem.time tiene formato "AAAA-MM-DD HH:MM"; se extrae solo la hora para mostrarla
    const horaTexto = hourItem.time.split(" ")[1];
    const iconSrc = formatearIcono(hourItem.condition.icon);

    const li = document.createElement("li");
    li.className = "forecast-grades";
    li.innerHTML = `
      <span>${horaTexto}</span>
      <img class="weather-icon" src="${iconSrc}" alt="${hourItem.condition.text}">
      <p>${hourItem.temp_c} °C</p>
    `;

    forecastWeatherEl.appendChild(li);
  });
}

// Llama a la función para obtener y mostrar el tiempo al cargar la página
obtenerTiempo();