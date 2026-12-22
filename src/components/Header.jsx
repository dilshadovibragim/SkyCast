import { CloudSun } from 'lucide-react'
import './Header.css'

const UNITS = [
  { id: 'C', label: '°C', name: 'Celsius' },
  { id: 'F', label: '°F', name: 'Fahrenheit' },
]

export default function Header({ unit, onUnitChange }) {
  return (
    <header className="header">
      <a className="header__brand" href="/" aria-label="SkyCast home">
        <span className="header__logo" aria-hidden="true">
          <CloudSun size={20} />
        </span>
        <span className="header__name">SkyCast</span>
      </a>

      <div className="unit-toggle" role="group" aria-label="Temperature unit">
        {UNITS.map(({ id, label, name }) => (
          <button
            key={id}
            type="button"
            className={`unit-toggle__btn${unit === id ? ' is-active' : ''}`}
            aria-pressed={unit === id}
            aria-label={`Show temperatures in ${name}`}
            onClick={() => onUnitChange(id)}
          >
            {label}
          </button>
        ))}
      </div>
    </header>
  )
}
