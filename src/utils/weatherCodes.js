/**
 * WMO weather interpretation codes as documented by Open-Meteo.
 * `icon` is a key understood by <WeatherIcon />; `theme` tints the page background.
 */
const WEATHER_CODES = {
  0: { label: 'Clear sky', icon: 'clear', theme: 'clear' },
  1: { label: 'Mainly clear', icon: 'partly-cloudy', theme: 'clear' },
  2: { label: 'Partly cloudy', icon: 'partly-cloudy', theme: 'cloudy' },
  3: { label: 'Overcast', icon: 'cloud', theme: 'cloudy' },
  45: { label: 'Fog', icon: 'fog', theme: 'cloudy' },
  48: { label: 'Depositing rime fog', icon: 'fog', theme: 'cloudy' },
  51: { label: 'Light drizzle', icon: 'drizzle', theme: 'rain' },
  53: { label: 'Moderate drizzle', icon: 'drizzle', theme: 'rain' },
  55: { label: 'Dense drizzle', icon: 'drizzle', theme: 'rain' },
  56: { label: 'Light freezing drizzle', icon: 'drizzle', theme: 'rain' },
  57: { label: 'Dense freezing drizzle', icon: 'drizzle', theme: 'rain' },
  61: { label: 'Slight rain', icon: 'rain', theme: 'rain' },
  63: { label: 'Moderate rain', icon: 'rain', theme: 'rain' },
  65: { label: 'Heavy rain', icon: 'rain', theme: 'rain' },
  66: { label: 'Light freezing rain', icon: 'rain', theme: 'rain' },
  67: { label: 'Heavy freezing rain', icon: 'rain', theme: 'rain' },
  71: { label: 'Slight snowfall', icon: 'snow', theme: 'snow' },
  73: { label: 'Moderate snowfall', icon: 'snow', theme: 'snow' },
  75: { label: 'Heavy snowfall', icon: 'snow', theme: 'snow' },
  77: { label: 'Snow grains', icon: 'snowflake', theme: 'snow' },
  80: { label: 'Slight rain showers', icon: 'rain', theme: 'rain' },
  81: { label: 'Moderate rain showers', icon: 'rain', theme: 'rain' },
  82: { label: 'Violent rain showers', icon: 'rain', theme: 'rain' },
  85: { label: 'Slight snow showers', icon: 'snow', theme: 'snow' },
  86: { label: 'Heavy snow showers', icon: 'snow', theme: 'snow' },
  95: { label: 'Thunderstorm', icon: 'storm', theme: 'storm' },
  96: { label: 'Thunderstorm with slight hail', icon: 'storm', theme: 'storm' },
  99: { label: 'Thunderstorm with heavy hail', icon: 'storm', theme: 'storm' },
}

const UNKNOWN = { label: 'Conditions unavailable', icon: 'unknown', theme: 'clear' }

/** Looks up a weather code. Unknown or missing codes are reported as such, never guessed. */
export function getWeatherInfo(code, isDay = true) {
  const info = code === null || code === undefined ? UNKNOWN : (WEATHER_CODES[code] ?? UNKNOWN)
  const night = isDay === false

  if (night && info.theme === 'clear') {
    return { ...info, theme: 'night' }
  }
  return info
}
