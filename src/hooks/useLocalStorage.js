import { useEffect, useState } from 'react'

/**
 * Like useState, but the value is read from and saved to LocalStorage.
 * `isValid` rejects corrupted or foreign data and falls back to the initial value.
 */
export function useLocalStorage(key, initialValue, isValid = () => true) {
  const [value, setValue] = useState(() => {
    try {
      const raw = window.localStorage.getItem(key)
      if (raw !== null) {
        const parsed = JSON.parse(raw)
        if (isValid(parsed)) return parsed
      }
    } catch {
      // Storage unavailable or JSON corrupted: use the initial value.
    }
    return initialValue
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Storage full or blocked (private mode): the app keeps working in memory.
    }
  }, [key, value])

  return [value, setValue]
}
