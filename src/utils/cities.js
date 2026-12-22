/** Stable identity for a city, based on its coordinates. */
export function cityKey(city) {
  return `${city.latitude.toFixed(3)},${city.longitude.toFixed(3)}`
}

/** Keeps only the fields we store in LocalStorage. */
export function pickCity(city) {
  return {
    id: city.id ?? null,
    name: city.name,
    country: city.country ?? '',
    admin1: city.admin1 ?? '',
    latitude: city.latitude,
    longitude: city.longitude,
    timezone: city.timezone ?? null,
  }
}

export function isValidCity(value) {
  return Boolean(
    value &&
      typeof value.name === 'string' &&
      Number.isFinite(value.latitude) &&
      Number.isFinite(value.longitude),
  )
}

/** "Île-de-France, France": the part that tells similarly named cities apart. */
export function formatCityRegion(city) {
  const region = city.admin1 && city.admin1 !== city.name ? city.admin1 : ''
  return [region, city.country].filter(Boolean).join(', ')
}

export function formatCityLabel(city) {
  const region = formatCityRegion(city)
  return region ? `${city.name}, ${region}` : city.name
}
