import { formatMonthDay, formatTemperature, formatWeekday } from '../utils/formatters.js'
import { getWeatherInfo } from '../utils/weatherCodes.js'
import WeatherIcon from './WeatherIcon.jsx'
import './DailyForecast.css'

/** Position (0-100) of a °C value inside the week's overall range. Linear, so it holds for °F too. */
function toPercent(value, weekMin, weekMax) {
  if (value === null || weekMax === weekMin) return 0
  return ((value - weekMin) / (weekMax - weekMin)) * 100
}

export default function DailyForecast({ days, unit }) {
  const mins = days.map((day) => day.min).filter((value) => value !== null)
  const maxes = days.map((day) => day.max).filter((value) => value !== null)
  const weekMin = mins.length ? Math.min(...mins) : 0
  const weekMax = maxes.length ? Math.max(...maxes) : 0

  return (
    <section className="card daily" aria-labelledby="daily-title">
      <h2 id="daily-title" className="card__title">
        <span>{days.length}-day forecast</span>
      </h2>

      <ul className="daily__list">
        {days.map((day, index) => {
          const info = getWeatherInfo(day.weatherCode, true)
          const hasRange = day.min !== null && day.max !== null
          const left = toPercent(day.min, weekMin, weekMax)
          const right = toPercent(day.max, weekMin, weekMax)

          return (
            <li key={day.date} className="day">
              <div className="day__name">
                <span className="day__weekday">{index === 0 ? 'Today' : formatWeekday(day.date)}</span>
                <span className="day__date">{formatMonthDay(day.date)}</span>
              </div>

              <div className="day__condition">
                <span className="day__icon">
                  <WeatherIcon icon={info.icon} size={22} />
                </span>
                <span className="day__label">{info.label}</span>
              </div>

              <div className="day__temps">
                <span className="day__min" aria-label={`Low ${formatTemperature(day.min, unit)}`}>
                  {formatTemperature(day.min, unit)}
                </span>
                <span className="day__bar" aria-hidden="true">
                  {hasRange && (
                    <span
                      className="day__range"
                      style={{ left: `${left}%`, width: `${Math.max(right - left, 6)}%` }}
                    />
                  )}
                </span>
                <span className="day__max" aria-label={`High ${formatTemperature(day.max, unit)}`}>
                  {formatTemperature(day.max, unit)}
                </span>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
