import { useCallback } from 'react'
import { cityKey, isValidCity, pickCity } from '../utils/cities.js'
import { useLocalStorage } from './useLocalStorage.js'

const FAVORITES_KEY = 'skycast.favorites.v1'
const RECENTS_KEY = 'skycast.recents.v1'
const MAX_RECENTS = 6

const isValidCityList = (value) => Array.isArray(value) && value.every(isValidCity)

/** Favorites and recent searches, both persisted in LocalStorage. */
export function useSavedCities() {
  const [favorites, setFavorites] = useLocalStorage(FAVORITES_KEY, [], isValidCityList)
  const [recents, setRecents] = useLocalStorage(RECENTS_KEY, [], isValidCityList)

  const isFavorite = useCallback(
    (city) => Boolean(city) && favorites.some((item) => cityKey(item) === cityKey(city)),
    [favorites],
  )

  const toggleFavorite = useCallback(
    (city) => {
      const key = cityKey(city)
      setFavorites((current) =>
        current.some((item) => cityKey(item) === key)
          ? current.filter((item) => cityKey(item) !== key)
          : [...current, pickCity(city)],
      )
    },
    [setFavorites],
  )

  const removeFavorite = useCallback(
    (city) => {
      const key = cityKey(city)
      setFavorites((current) => current.filter((item) => cityKey(item) !== key))
    },
    [setFavorites],
  )

  // Newest first, no duplicates, capped.
  const addRecent = useCallback(
    (city) => {
      const key = cityKey(city)
      setRecents((current) =>
        [pickCity(city), ...current.filter((item) => cityKey(item) !== key)].slice(0, MAX_RECENTS),
      )
    },
    [setRecents],
  )

  const clearRecents = useCallback(() => setRecents([]), [setRecents])

  return { favorites, recents, isFavorite, toggleFavorite, removeFavorite, addRecent, clearRecents }
}
