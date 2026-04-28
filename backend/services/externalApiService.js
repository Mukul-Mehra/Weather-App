const ApiError = class ApiError extends Error {
  constructor(statusCode, message) {
    super(message);
    this.statusCode = statusCode;
  }
};

const weatherDescriptionFromCode = (code) => {
  const map = {
    0: "Clear sky",
    1: "Mainly clear",
    2: "Partly cloudy",
    3: "Overcast",
    45: "Fog",
    48: "Rime fog",
    51: "Light drizzle",
    53: "Moderate drizzle",
    55: "Dense drizzle",
    56: "Freezing drizzle",
    57: "Dense freezing drizzle",
    61: "Light rain",
    63: "Moderate rain",
    65: "Heavy rain",
    66: "Light freezing rain",
    67: "Heavy freezing rain",
    71: "Light snow",
    73: "Moderate snow",
    75: "Heavy snow",
    77: "Snow grains",
    80: "Rain showers",
    81: "Moderate rain showers",
    82: "Violent rain showers",
    85: "Light snow showers",
    86: "Heavy snow showers",
    95: "Thunderstorm",
    96: "Thunderstorm with hail",
    99: "Severe thunderstorm with hail",
  };

  return map[code] || "Unknown conditions";
};

const fetchJson = async (url, errorMessage) => {
  const response = await fetch(url);
  const data = await response.json();

  if (!response.ok || data.error) {
    throw new ApiError(response.status || 502, data.reason || errorMessage);
  }

  return data;
};

const fetchWeatherForCity = async (city) => {
  const searchUrl = new URL("https://geocoding-api.open-meteo.com/v1/search");
  searchUrl.searchParams.set("name", city);
  searchUrl.searchParams.set("count", "1");
  searchUrl.searchParams.set("language", "en");
  searchUrl.searchParams.set("format", "json");

  const geoData = await fetchJson(searchUrl.toString(), "Unable to find that city");
  const place = geoData.results?.[0];

  if (!place) {
    throw new ApiError(404, `No results found for "${city}"`);
  }

  const weatherUrl = new URL("https://api.open-meteo.com/v1/forecast");
  weatherUrl.searchParams.set("latitude", place.latitude);
  weatherUrl.searchParams.set("longitude", place.longitude);
  weatherUrl.searchParams.set(
    "current",
    "temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code"
  );
  weatherUrl.searchParams.set(
    "daily",
    "temperature_2m_max,temperature_2m_min,precipitation_sum,weather_code"
  );
  weatherUrl.searchParams.set("timezone", "auto");
  weatherUrl.searchParams.set("forecast_days", "5");

  const weatherData = await fetchJson(
    weatherUrl.toString(),
    "Unable to load weather data"
  );

  return {
    location: {
      name: place.name,
      admin1: place.admin1 || "",
      country: place.country || "",
      latitude: place.latitude,
      longitude: place.longitude,
    },
    current: {
      time: weatherData.current?.time || "",
      temperature: weatherData.current?.temperature_2m ?? null,
      humidity: weatherData.current?.relative_humidity_2m ?? null,
      windSpeed: weatherData.current?.wind_speed_10m ?? null,
      weatherCode: weatherData.current?.weather_code ?? null,
      description: weatherDescriptionFromCode(weatherData.current?.weather_code),
    },
    forecast: (weatherData.daily?.time || []).map((time, index) => ({
      date: time,
      max: weatherData.daily.temperature_2m_max?.[index] ?? null,
      min: weatherData.daily.temperature_2m_min?.[index] ?? null,
      precipitation: weatherData.daily.precipitation_sum?.[index] ?? null,
      code: weatherData.daily.weather_code?.[index] ?? null,
      description: weatherDescriptionFromCode(
        weatherData.daily.weather_code?.[index]
      ),
    })),
  };
};

const fetchDailyAdvice = async () => {
  const adviceData = await fetchJson(
    "https://api.adviceslip.com/advice",
    "Unable to load advice"
  );

  return {
    advice: adviceData.slip?.advice || "Take a short break and come back refreshed.",
    id: adviceData.slip?.id || null,
  };
};

module.exports = {
  fetchWeatherForCity,
  fetchDailyAdvice,
};
