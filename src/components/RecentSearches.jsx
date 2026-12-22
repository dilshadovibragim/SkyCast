import { History } from 'lucide-react'
import { cityKey, formatCityLabel } from '../utils/cities.js'
import './SavedCities.css'

export default function RecentSearches({ recents, onSelect, onClear }) {
  if (recents.length === 0) return null

  return (
    <section className="saved" aria-labelledby="recents-title">
      <div className="saved__header">
        <h2 id="recents-title" className="saved__title">
          <History size={14} aria-hidden="true" />
          Recent
        </h2>
        <button type="button" className="saved__clear" onClick={onClear}>
          Clear recent searches
        </button>
      </div>

      <ul className="saved__list">
        {recents.map((city) => (
          <li key={cityKey(city)}>
            <button
              type="button"
              className="chip"
              title={formatCityLabel(city)}
              onClick={() => onSelect(city)}
            >
              {city.name}
              {city.country && <span className="chip__meta">{city.country}</span>}
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
