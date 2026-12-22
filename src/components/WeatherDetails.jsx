import { Droplets, Sunrise, Sunset, Wind } from 'lucide-react'
import { MISSING, formatClock, formatPercent, formatWind } from '../utils/formatters.js'
import './WeatherDetails.css'

function DetailCard({ icon: Icon, label, value, note }) {
  const isMissing = value === MISSING

  return (
    <article className="card detail">
      <h3 className="detail__label">
        <Icon size={16} aria-hidden="true" />
        {label}
      </h3>
      <p className={`detail__value${isMissing ? ' is-missing' : ''}`}>
        {isMissing ? 'Not available' : value}
      </p>
      {note && !isMissing && <p className="detail__note">{note}</p>}
    </article>
  )
}

export default function WeatherDetails({ current, today }) {
  return (
    <section className="details" aria-label="Weather details">
      <DetailCard
        icon={Droplets}
        label="Humidity"
        value={formatPercent(current.humidity)}
        note="Relative humidity"
      />
      <DetailCard
        icon={Wind}
        label="Wind"
        value={formatWind(current.windSpeed, current.windDirection)}
        note="At 10 m height"
      />
      <DetailCard
        icon={Sunrise}
        label="Sunrise"
        value={today?.sunrise ? formatClock(today.sunrise) : MISSING}
        note="Local time"
      />
      <DetailCard
        icon={Sunset}
        label="Sunset"
        value={today?.sunset ? formatClock(today.sunset) : MISSING}
        note="Local time"
      />
    </section>
  )
}
