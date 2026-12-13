export const WEATHER_BACKGROUNDS = {
  Clear: "/img/bgWeather/Clear.avif",
  Clouds: "/img/bgWeather/Clouds.avif",
  Overcast: "/img/bgWeather/Overcast.avif",
  Drizzle: "/img/bgWeather/Drizzle.avif",
  Fog: "/img/bgWeather/Fog.avif",
  Mist: "/img/bgWeather/Mist.avif",
  Rain: "/img/bgWeather/Rain.avif",
  Snow: "/img/bgWeather/Snow.avif",
  Thunderstorm: "/img/bgWeather/Thunderstorm.avif",
};

export const DEFAULT_BACKGROUND = "/img/bgWeather/Clear.avif";

export function MyBackgrounds(mainCondition, weatherId) {
  if (weatherId === 804) return WEATHER_BACKGROUNDS.Overcast;
  if (!mainCondition) return DEFAULT_BACKGROUND;
  return WEATHER_BACKGROUNDS[mainCondition] || DEFAULT_BACKGROUND;
}