import { useEffect, useState } from 'react'
import { formatZonedTime } from '../utils/formatters.js'

/** The current time in a given IANA timezone, refreshed every 30 seconds. */
export function useLocalClock(timeZone) {
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    setNow(Date.now())
    const timer = window.setInterval(() => setNow(Date.now()), 30_000)
    return () => window.clearInterval(timer)
  }, [timeZone])

  return formatZonedTime(now, timeZone)
}
