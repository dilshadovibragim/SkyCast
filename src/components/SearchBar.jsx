import { useEffect, useId, useRef, useState } from 'react'
import { MapPin, Search, X } from 'lucide-react'
import { useCitySearch } from '../hooks/useCitySearch.js'
import { formatCityRegion } from '../utils/cities.js'
import ErrorState from './ErrorState.jsx'
import './SearchBar.css'

/**
 * Accessible city search (ARIA combobox pattern):
 * type to search, arrow keys to move, Enter to choose, Escape to close.
 */
export default function SearchBar({ query, onQueryChange, onSelectCity, inputRef }) {
  const listId = useId()
  const containerRef = useRef(null)
  const [open, setOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)
  const [hint, setHint] = useState('')

  const search = useCitySearch(query)
  const trimmed = query.trim()

  let status = search.status
  if (trimmed.length === 0) status = 'idle'
  else if (trimmed.length < search.minLength) status = 'short'
  else if (search.isPending || search.status === 'loading') status = 'loading'

  const visible = open && trimmed.length > 0
  const hasOptions = visible && status === 'success'

  // Highlight the first result whenever new results arrive.
  useEffect(() => {
    setActiveIndex(search.status === 'success' ? 0 : -1)
  }, [search.results, search.status])

  // Close the dropdown when clicking outside of the search area.
  useEffect(() => {
    function handlePointerDown(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) setOpen(false)
    }
    document.addEventListener('mousedown', handlePointerDown)
    return () => document.removeEventListener('mousedown', handlePointerDown)
  }, [])

  function selectCity(city) {
    setOpen(false)
    setHint('')
    onQueryChange('')
    onSelectCity(city)
  }

  function handleSubmit(event) {
    event.preventDefault()

    if (trimmed.length < search.minLength) {
      setHint(`Enter at least ${search.minLength} characters to search for a city.`)
      setOpen(false)
      return
    }
    if (status === 'success') {
      selectCity(search.results[activeIndex >= 0 ? activeIndex : 0])
    } else {
      setOpen(true)
    }
  }

  function handleKeyDown(event) {
    if (event.key === 'Escape') {
      setOpen(false)
      return
    }
    if (!hasOptions && !(status === 'success' && trimmed)) return

    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      setOpen(true)
      const count = search.results.length
      const step = event.key === 'ArrowDown' ? 1 : -1
      setActiveIndex((current) => (current + step + count) % count)
    }
  }

  return (
    <div className="search" ref={containerRef}>
      <form className="search__form" role="search" onSubmit={handleSubmit} noValidate>
        <label htmlFor="city-search" className="sr-only">
          Search for a city
        </label>
        <Search className="search__icon" size={18} aria-hidden="true" />
        <input
          ref={inputRef}
          id="city-search"
          className="search__input"
          type="text"
          role="combobox"
          autoComplete="off"
          spellCheck="false"
          placeholder="Search for a city"
          value={query}
          aria-expanded={visible}
          aria-autocomplete="list"
          aria-controls={hasOptions ? listId : undefined}
          aria-activedescendant={hasOptions && activeIndex >= 0 ? `${listId}-${activeIndex}` : undefined}
          aria-describedby={hint ? 'search-hint' : undefined}
          aria-invalid={Boolean(hint)}
          onChange={(event) => {
            onQueryChange(event.target.value)
            setHint('')
            setOpen(true)
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={handleKeyDown}
        />
        {query && (
          <button
            type="button"
            className="icon-btn search__clear"
            aria-label="Clear search"
            onClick={() => {
              onQueryChange('')
              setHint('')
              inputRef?.current?.focus()
            }}
          >
            <X size={16} />
          </button>
        )}
        <button type="submit" className="btn btn--primary search__submit">
          Search
        </button>
      </form>

      {hint && (
        <p id="search-hint" className="search__hint" role="alert">
          {hint}
        </p>
      )}

      <div className="sr-only" aria-live="polite">
        {status === 'success' && `${search.results.length} cities found.`}
        {status === 'empty' && 'No cities found.'}
      </div>

      {visible && (
        <div className="search__dropdown">
          {status === 'short' && (
            <p className="search__message">Keep typing: at least {search.minLength} characters.</p>
          )}

          {status === 'loading' && (
            <div className="search__loading" role="status" aria-busy="true">
              <span className="sr-only">Searching cities…</span>
              {[0, 1, 2].map((item) => (
                <span key={item} className="skeleton" style={{ height: 40 }} aria-hidden="true" />
              ))}
            </div>
          )}

          {status === 'empty' && (
            <p className="search__message">
              No cities found for “{trimmed}”. Check the spelling or try a larger nearby city.
            </p>
          )}

          {status === 'error' && <ErrorState compact error={search.error} onRetry={search.retry} />}

          {status === 'success' && (
            <ul id={listId} className="search__list" role="listbox" aria-label="Matching cities">
              {search.results.map((city, index) => {
                const region = formatCityRegion(city)
                return (
                  <li
                    key={`${city.latitude},${city.longitude}`}
                    id={`${listId}-${index}`}
                    role="option"
                    aria-selected={index === activeIndex}
                    className={`search__option${index === activeIndex ? ' is-active' : ''}`}
                    onMouseDown={(event) => event.preventDefault()}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => selectCity(city)}
                  >
                    <MapPin size={16} aria-hidden="true" />
                    <span className="search__option-name">{city.name}</span>
                    {region && <span className="search__option-region">{region}</span>}
                  </li>
                )
              })}
            </ul>
          )}
        </div>
      )}
    </div>
  )
}
