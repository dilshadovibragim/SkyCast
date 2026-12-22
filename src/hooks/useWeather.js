import { useCallback, useEffect, useRef, useState } from 'react'
import { isAbortError } from '../services/http.js'
import { getWeather } from '../services/weatherService.js'

/**
 * Loads weather for the selected city.
 * status: "idle" | "loading" | "success" | "error"
 *
 * Changing the city aborts the previous request. Changing the temperature unit
 * does not touch this hook at all: conversion is done locally in the UI.
 */
export function useWeather(city) {
  const latitude = city?.latitude
  const longitude = city?.longitude

  const [state, setState] = useState({ status: 'idle', data: null, error: null })
  const [attempt, setAttempt] = useState(0)
  const forceRefresh = useRef(false)

  useEffect(() => {
    if (latitude === undefined || longitude === undefined) {
      setState({ status: 'idle', data: null, error: null })
      return undefined
    }

    const controller = new AbortController()
    const force = forceRefresh.current
    forceRefresh.current = false

    setState({ status: 'loading', data: null, error: null })

    getWeather({ latitude, longitude }, { signal: controller.signal, force })
      .then((data) => setState({ status: 'success', data, error: null }))
      .catch((error) => {
        if (isAbortError(error)) return
        setState({ status: 'error', data: null, error })
      })

    return () => controller.abort()
  }, [latitude, longitude, attempt])

  const retry = useCallback(() => {
    forceRefresh.current = true
    setAttempt((current) => current + 1)
  }, [])

  return { ...state, retry }
}
