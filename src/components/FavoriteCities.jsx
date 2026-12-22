import { Star, X } from 'lucide-react'
import { cityKey, formatCityLabel } from '../utils/cities.js'
import './SavedCities.css'

export default function FavoriteCities({ favorites, activeCity, onSelect, onRemove }) {
  const activeKey = activeCity ? cityKey(activeCity) : null

  return (
    <section className="saved" aria-labelledby="favorites-title">
      <h2 id="favorites-title" className="saved__title">
        <Star size={14} aria-hidden="true" />
        Favorites
      </h2>

      {favorites.length === 0 ? (
        <p className="saved__empty">
          No favorites yet. Select a city and press the star to keep it here.
        </p>
      ) : (
        <ul className="saved__list">
          {favorites.map((city) => (
            <li key={cityKey(city)} className="chip-group">
              <button
                type="button"
                className={`chip chip--grouped${cityKey(city) === activeKey ? ' is-active' : ''}`}
                aria-pressed={cityKey(city) === activeKey}
                title={formatCityLabel(city)}
                onClick={() => onSelect(city)}
              >
                {city.name}
                {city.country && <span className="chip__meta">{city.country}</span>}
              </button>
              <button
                type="button"
                className="chip-group__remove"
                aria-label={`Remove ${city.name} from favorites`}
                onClick={() => onRemove(city)}
              >
                <X size={14} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
