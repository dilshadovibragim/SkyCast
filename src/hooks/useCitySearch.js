import { useCallback, useEffect, useState } from 'react'
import { searchCities } from '../services/geocodingService.js'
import { isAbortError } from '../services/http.js'
import { useDebouncedValue } from './useDebouncedValue.js'

const MIN_QUERY_LENGTH = 2

/**
 * Debounced city search.
 * status: "idle" | "loading" | "success" | "empty" | "error"
 *
 * Each query gets its own AbortController; when the query changes the previous
 * request is cancelled, so a slow old response can never overwrite a newer one.
 */
export function useCitySearch(query) {
  const trimmed = query.trim()
  const debouncedQuery = useDebouncedValue(trimmed)
  const [state, setState] = useState({ status: 'idle', results: [], error: null })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    if (debouncedQuery.length < MIN_QUERY_LENGTH) {
      setState({ status: 'idle', results: [], error: null })
      return undefined
    }

    const controller = new AbortController()
    setState((current) => ({ ...current, status: 'loading', error: null }))

    searchCities(debouncedQuery, { signal: controller.signal })
      .then((results) =>
        setState({ status: results.length > 0 ? 'success' : 'empty', results, error: null }),
      )
      .catch((error) => {
        if (isAbortError(error)) return
        setState({ status: 'error', results: [], error })
      })

    return () => controller.abort()
  }, [debouncedQuery, attempt])

  const retry = useCallback(() => setAttempt((current) => current + 1), [])

  // True while the user is still typing (the debounced value hasn't caught up).
  const isPending = trimmed !== debouncedQuery

  return { ...state, isPending, retry, minLength: MIN_QUERY_LENGTH }
}
