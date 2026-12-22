export const MISSING = '—'

/** Splits "YYYY-MM-DDTHH:mm" (the format Open-Meteo returns) without involving the browser timezone. */
function parseLocalISO(iso) {
  const match = /^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}))?/.exec(iso ?? '')
  if (!match) return null
  return {
    year: Number(match[1]),
    month: Number(match[2]),
    day: Number(match[3]),
    hour: Number(match[4] ?? 0),
    minute: Number(match[5] ?? 0),
  }
}

/** API temperatures are always °C. This is the only place where °F conversion happens. */
export function convertTemperature(celsius, unit) {
  if (celsius === null || celsius === undefined) return null
  return unit === 'F' ? (celsius * 9) / 5 + 32 : celsius
}

export function formatTemperature(celsius, unit) {
  const value = convertTemperature(celsius, unit)
  return value === null ? MISSING : `${Math.round(value)}°`
}

export function formatPercent(value) {
  return value === null || value === undefined ? MISSING : `${Math.round(value)}%`
}

const COMPASS = [
  'N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE',
  'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW',
]

export function formatWindDirection(degrees) {
  if (degrees === null || degrees === undefined) return ''
  return COMPASS[Math.round((((degrees % 360) + 360) % 360) / 22.5) % 16]
}

export function formatWind(speedKmh, degrees) {
  if (speedKmh === null || speedKmh === undefined) return MISSING
  const direction = formatWindDirection(degrees)
  return `${Math.round(speedKmh)} km/h${direction ? ` ${direction}` : ''}`
}

/** "4:35 PM" from a local ISO string. */
export function formatClock(iso) {
  const parts = parseLocalISO(iso)
  if (!parts) return MISSING
  return new Date(2000, 0, 1, parts.hour, parts.minute).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  })
}

/** "4 PM" from a local ISO string. */
export function formatHour(iso) {
  const parts = parseLocalISO(iso)
  if (!parts) return MISSING
  return new Date(2000, 0, 1, parts.hour).toLocaleTimeString('en-US', { hour: 'numeric' })
}

/** "Mon" from "YYYY-MM-DD". */
export function formatWeekday(isoDate) {
  const parts = parseLocalISO(isoDate)
  if (!parts) return MISSING
  return new Date(parts.year, parts.month - 1, parts.day).toLocaleDateString('en-US', {
    weekday: 'short',
  })
}

/** "Dec 21" from "YYYY-MM-DD". */
export function formatMonthDay(isoDate) {
  const parts = parseLocalISO(isoDate)
  if (!parts) return MISSING
  return new Date(parts.year, parts.month - 1, parts.day).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  })
}

/** Current time in the city's own timezone, e.g. "Mon 4:35 PM". Returns null for an invalid timezone. */
export function formatZonedTime(timestamp, timeZone) {
  if (!timeZone) return null
  try {
    return new Intl.DateTimeFormat('en-US', {
      timeZone,
      weekday: 'short',
      hour: 'numeric',
      minute: '2-digit',
    }).format(timestamp)
  } catch {
    return null
  }
}

/** Hours to display: starts at the hour containing `currentTime` and covers the next `count` hours. */
export function getUpcomingHours(hourly, currentTime, count = 24) {
  const currentHour = currentTime.slice(0, 13)
  const startIndex = hourly.findIndex((entry) => entry.time.slice(0, 13) >= currentHour)
  if (startIndex === -1) return []
  return hourly.slice(startIndex, startIndex + count)
}
