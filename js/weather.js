const WEATHER_API_KEY = "551c4e3dee114000ac4114709261212";
const API_KEY = typeof WEATHER_API_KEY !== "undefined" ? WEATHER_API_KEY : "";
const DEFAULT_CITY = "Barcelona";

const currentWeatherEl = document.getElementById("currentWeather");
const forecastWeatherEl = document.getElementById("forecastWeather");

function formatearIcono(iconUrl) {
  return iconUrl.startsWith("//") ? `https:${iconUrl}` : iconUrl;
}

function mostrarErrorTiempo() {
  if (currentWeatherEl) {
    currentWeatherEl.innerHTML = `<p>No se puede mostrar la información meteorológica en estos momentos.</p>`;
  }
  if (forecastWeatherEl) {
    forecastWeatherEl.innerHTML = "";
  }
}

async function obtenerTiempo(city = DEFAULT_CITY) {
  const url = `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${encodeURIComponent(city)}&aqi=no`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }
    const data = await response.json();

    pintarTiempoActual(data);
    const horasHoy = data.forecast?.forecastday?.[0]?.hour || [];
    pintarPrevisionHoras(horasHoy);

    return data;
  } catch (error) {
    console.error("No se pudo obtener el tiempo:", error);
    mostrarErrorTiempo();
  }
}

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

function pintarPrevisionHoras(horas) {
  if (!forecastWeatherEl) return;

  forecastWeatherEl.innerHTML = "";

  horas.forEach((hourItem) => {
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

obtenerTiempo();