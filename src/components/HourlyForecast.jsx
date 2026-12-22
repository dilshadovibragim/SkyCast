import { formatHour, formatTemperature } from '../utils/formatters.js'
import { getWeatherInfo } from '../utils/weatherCodes.js'
import WeatherIcon from './WeatherIcon.jsx'
import './HourlyForecast.css'

export default function HourlyForecast({ hours, unit, cityName, localTime }) {
  return (
    <section className="card hourly" aria-labelledby="hourly-title">
      <h2 id="hourly-title" className="card__title">
        <span>Hourly forecast</span>
        <span className="hourly__zone">
          {localTime ? `Local time in ${cityName}: ${localTime}` : `Times shown in ${cityName} local time`}
        </span>
      </h2>

      {hours.length === 0 ? (
        <p className="hourly__empty">Hourly data is not available for this location.</p>
      ) : (
        <div className="hourly__scroll" role="region" aria-label="Hourly forecast, scrollable" tabIndex={0}>
          <ul className="hourly__list">
            {hours.map((hour, index) => {
              const info = getWeatherInfo(hour.weatherCode, hour.isDay)
              return (
                <li key={hour.time} className={`hour${index === 0 ? ' is-now' : ''}`}>
                  <span className="hour__time">{index === 0 ? 'Now' : formatHour(hour.time)}</span>
                  <span className="hour__icon" title={info.label}>
                    <WeatherIcon icon={info.icon} isDay={hour.isDay} size={26} />
                  </span>
                  <span className="sr-only">{info.label}</span>
                  <span className="hour__temp">{formatTemperature(hour.temperature, unit)}</span>
                </li>
              )
            })}
          </ul>
        </div>
      )}
    </section>
  )
}
