import { ApiError, fetchJson } from './http.js'
import { cityKey } from '../utils/cities.js'

const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search'
const MAX_RESULTS = 8

// Same query twice = no second request.
const searchCache = new Map()

function normalizeCity(item) {
  if (
    !item ||
    typeof item.name !== 'string' ||
    !Number.isFinite(item.latitude) ||
    !Number.isFinite(item.longitude)
  ) {
    return null
  }

  return {
    id: typeof item.id === 'number' ? item.id : null,
    name: item.name,
    country: typeof item.country === 'string' ? item.country : '',
    admin1: typeof item.admin1 === 'string' ? item.admin1 : '',
    latitude: item.latitude,
    longitude: item.longitude,
    timezone: typeof item.timezone === 'string' ? item.timezone : null,
  }
}

/**
 * Searches cities by name with the Open-Meteo geocoding API.
 * Returns an empty array when nothing matches (the API omits `results` in that case).
 */
export async function searchCities(query, { signal } = {}) {
  const name = query.trim()
  if (name.length < 2) return []

  const cacheKey = name.toLowerCase()
  if (searchCache.has(cacheKey)) return searchCache.get(cacheKey)

  const params = new URLSearchParams({
    name,
    count: String(MAX_RESULTS),
    language: 'en',
    format: 'json',
  })
  const data = await fetchJson(`${GEOCODING_URL}?${params}`, { signal })

  if (!data || typeof data !== 'object') {
    throw new ApiError('malformed', 'Unexpected geocoding response.')
  }
  if (data.results !== undefined && !Array.isArray(data.results)) {
    throw new ApiError('malformed', 'Unexpected geocoding response.')
  }

  const seen = new Set()
  const cities = (data.results ?? [])
    .map(normalizeCity)
    .filter((city) => {
      if (!city) return false
      const key = cityKey(city)
      if (seen.has(key)) return false
      seen.add(key)
      return true
    })

  searchCache.set(cacheKey, cities)
  return cities
}
