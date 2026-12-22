import { Clock, MapPin, Star } from 'lucide-react'
import { formatCityRegion } from '../utils/cities.js'
import { formatTemperature } from '../utils/formatters.js'
import { getWeatherInfo } from '../utils/weatherCodes.js'
import WeatherIcon from './WeatherIcon.jsx'
import './CurrentWeather.css'

export default function CurrentWeather({
  city,
  current,
  today,
  unit,
  localTime,
  isFavorite,
  onToggleFavorite,
}) {
  const info = getWeatherInfo(current.weatherCode, current.isDay)
  const region = formatCityRegion(city)

  return (
    <section className="card current" aria-labelledby="current-title">
      <header className="current__header">
        <div className="current__place">
          <h2 id="current-title" className="current__city">
            <MapPin size={18} aria-hidden="true" />
            {city.name}
          </h2>
          {region && <p className="current__region">{region}</p>}
        </div>

        <button
          type="button"
          className={`icon-btn current__favorite${isFavorite ? ' is-active' : ''}`}
          aria-pressed={isFavorite}
          aria-label={isFavorite ? `Remove ${city.name} from favorites` : `Add ${city.name} to favorites`}
          onClick={() => onToggleFavorite(city)}
        >
          <Star size={20} fill={isFavorite ? 'currentColor' : 'none'} aria-hidden="true" />
        </button>
      </header>

      {localTime && (
        <p className="current__time">
          <Clock size={14} aria-hidden="true" />
          Local time: {localTime}
        </p>
      )}

      <div className="current__main">
        <div>
          <p className="current__temp" aria-label={`Temperature ${formatTemperature(current.temperature, unit)}`}>
            {formatTemperature(current.temperature, unit)}
            <span className="current__unit">{unit}</span>
          </p>
          <p className="current__condition">{info.label}</p>
        </div>
        <span className="current__icon">
          <WeatherIcon icon={info.icon} isDay={current.isDay} size={84} strokeWidth={1.25} />
        </span>
      </div>

      <dl className="current__facts">
        <div>
          <dt>Feels like</dt>
          <dd>{formatTemperature(current.apparentTemperature, unit)}</dd>
        </div>
        <div>
          <dt>High</dt>
          <dd>{formatTemperature(today?.max ?? null, unit)}</dd>
        </div>
        <div>
          <dt>Low</dt>
          <dd>{formatTemperature(today?.min ?? null, unit)}</dd>
        </div>
      </dl>
    </section>
  )
}
