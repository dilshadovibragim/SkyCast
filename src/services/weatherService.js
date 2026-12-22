import { ApiError, fetchJson } from './http.js'

const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast'
const CACHE_TTL_MS = 10 * 60 * 1000

// Only the variables the UI actually shows are requested.
const CURRENT_VARIABLES = [
  'temperature_2m',
  'relative_humidity_2m',
  'apparent_temperature',
  'is_day',
  'weather_code',
  'wind_speed_10m',
  'wind_direction_10m',
]
const HOURLY_VARIABLES = ['temperature_2m', 'weather_code', 'is_day']
const DAILY_VARIABLES = ['weather_code', 'temperature_2m_max', 'temperature_2m_min', 'sunrise', 'sunset']

const weatherCache = new Map()

const toNumber = (value) => (typeof value === 'number' && Number.isFinite(value) ? value : null)
const toString = (value) => (typeof value === 'string' && value !== '' ? value : null)
const toIsDay = (value) => (value === 1 ? true : value === 0 ? false : null)

function malformed() {
  return new ApiError('malformed', 'Unexpected weather response.')
}

/**
 * Converts the raw Open-Meteo response into a predictable structure.
 * Missing optional values become `null`; we never guess them.
 * All temperatures stay in °C here: unit conversion happens in the UI layer.
 */
export function normalizeWeather(data) {
  const current = data?.current
  const hourly = data?.hourly
  const daily = data?.daily

  if (
    !current ||
    typeof current.time !== 'string' ||
    !hourly ||
    !Array.isArray(hourly.time) ||
    !daily ||
    !Array.isArray(daily.time) ||
    typeof data.timezone !== 'string'
  ) {
    throw malformed()
  }

  const temperature = toNumber(current.temperature_2m)
  if (temperature === null) throw malformed()

  return {
    timezone: data.timezone,
    current: {
      time: current.time,
      temperature,
      apparentTemperature: toNumber(current.apparent_temperature),
      humidity: toNumber(current.relative_humidity_2m),
      windSpeed: toNumber(current.wind_speed_10m),
      windDirection: toNumber(current.wind_direction_10m),
      weatherCode: toNumber(current.weather_code),
      isDay: toIsDay(current.is_day),
    },
    hourly: hourly.time.map((time, index) => ({
      time,
      temperature: toNumber(hourly.temperature_2m?.[index]),
      weatherCode: toNumber(hourly.weather_code?.[index]),
      isDay: toIsDay(hourly.is_day?.[index]),
    })),
    daily: daily.time.map((date, index) => ({
      date,
      weatherCode: toNumber(daily.weather_code?.[index]),
      max: toNumber(daily.temperature_2m_max?.[index]),
      min: toNumber(daily.temperature_2m_min?.[index]),
      sunrise: toString(daily.sunrise?.[index]),
      sunset: toString(daily.sunset?.[index]),
    })),
  }
}

/**
 * Fetches current conditions, hourly and 7-day forecasts for coordinates.
 * `timezone=auto` makes every returned timestamp local to the requested place.
 * Results are cached for a few minutes, so switching between cities doesn't re-request.
 */
export async function getWeather({ latitude, longitude }, { signal, force = false } = {}) {
  const cacheKey = `${latitude.toFixed(3)},${longitude.toFixed(3)}`
  const cached = weatherCache.get(cacheKey)
  if (!force && cached && Date.now() - cached.savedAt < CACHE_TTL_MS) return cached.data

  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current: CURRENT_VARIABLES.join(','),
    hourly: HOURLY_VARIABLES.join(','),
    daily: DAILY_VARIABLES.join(','),
    timezone: 'auto',
    forecast_days: '7',
    wind_speed_unit: 'kmh',
  })

  const raw = await fetchJson(`${FORECAST_URL}?${params}`, { signal })
  const data = normalizeWeather(raw)

  weatherCache.set(cacheKey, { data, savedAt: Date.now() })
  return data
}
