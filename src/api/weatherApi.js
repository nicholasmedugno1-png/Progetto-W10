const BASE_URL = "https://api.openweathermap.org/data/2.5";
const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

export async function fetchWeather(endpoint) {
  if (!API_KEY) {
    throw new Error("Non sei autorizzato ad accedere all API");
  }

  const separator = endpoint.includes("?") ? "&" : "?";
  const url = `${BASE_URL}${endpoint}${separator}appid=${API_KEY}&units=metric&lang=it`;

  const res = await fetch(url);
  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || `Errore HTTP ${res.status}`);
  }

  return data;
}