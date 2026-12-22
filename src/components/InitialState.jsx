import { CloudSun } from 'lucide-react'
import './InitialState.css'

const SUGGESTIONS = ['London', 'Tokyo', 'New York', 'Sydney', 'Tashkent']

export default function InitialState({ onSuggest }) {
  return (
    <section className="initial card" aria-labelledby="initial-title">
      <span className="initial__icon" aria-hidden="true">
        <CloudSun size={30} />
      </span>
      <h2 id="initial-title" className="initial__title">
        Where do you want the forecast?
      </h2>
      <p className="initial__text">
        Search for any city to see live conditions, the next 24 hours and a 7-day outlook.
      </p>
      <div className="initial__suggestions">
        <span className="initial__label">Try:</span>
        {SUGGESTIONS.map((name) => (
          <button key={name} type="button" className="chip" onClick={() => onSuggest(name)}>
            {name}
          </button>
        ))}
      </div>
    </section>
  )
}
