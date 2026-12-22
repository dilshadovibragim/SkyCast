import { useEffect, useRef, useState } from 'react'
import CurrentWeather from './components/CurrentWeather.jsx'
import DailyForecast from './components/DailyForecast.jsx'
import ErrorState from './components/ErrorState.jsx'
import FavoriteCities from './components/FavoriteCities.jsx'
import Header from './components/Header.jsx'
import HourlyForecast from './components/HourlyForecast.jsx'
import InitialState from './components/InitialState.jsx'
import LoadingState from './components/LoadingState.jsx'
import RecentSearches from './components/RecentSearches.jsx'
import SearchBar from './components/SearchBar.jsx'
import WeatherDetails from './components/WeatherDetails.jsx'
import { useLocalClock } from './hooks/useLocalClock.js'
import { useLocalStorage } from './hooks/useLocalStorage.js'
import { useSavedCities } from './hooks/useSavedCities.js'
import { useWeather } from './hooks/useWeather.js'
import { isValidCity, pickCity } from './utils/cities.js'
import { getUpcomingHours } from './utils/formatters.js'
import { getWeatherInfo } from './utils/weatherCodes.js'
import './App.css'

const isUnit = (value) => value === 'C' || value === 'F'
const isStoredCity = (value) => value === null || isValidCity(value)

export default function App() {
  const [unit, setUnit] = useLocalStorage('skycast.unit.v1', 'C', isUnit)
  const [city, setCity] = useLocalStorage('skycast.lastCity.v1', null, isStoredCity)
  const [query, setQuery] = useState('')
  const searchInputRef = useRef(null)

  const weather = useWeather(city)
  const saved = useSavedCities()
  const localTime = useLocalClock(weather.data?.timezone)

  useEffect(() => {
    document.title = city ? `${city.name} · SkyCast` : 'SkyCast'
  }, [city])

  function selectCity(nextCity) {
    setCity(pickCity(nextCity))
    saved.addRecent(nextCity)
  }

  function suggestCity(name) {
    setQuery(name)
    searchInputRef.current?.focus()
  }

  const data = weather.data
  const theme = data ? getWeatherInfo(data.current.weatherCode, data.current.isDay).theme : 'clear'

  return (
    <div className="app" data-theme={theme}>
      <div className="app__container">
        <Header unit={unit} onUnitChange={setUnit} />

        <SearchBar
          query={query}
          onQueryChange={setQuery}
          onSelectCity={selectCity}
          inputRef={searchInputRef}
        />

        <div className="saved-areas">
          <FavoriteCities
            favorites={saved.favorites}
            activeCity={city}
            onSelect={selectCity}
            onRemove={saved.removeFavorite}
          />
          <RecentSearches
            recents={saved.recents}
            onSelect={selectCity}
            onClear={saved.clearRecents}
          />
        </div>

        <main className="app__main">
          {!city && <InitialState onSuggest={suggestCity} />}

          {city && weather.status === 'loading' && <LoadingState cityName={city.name} />}

          {city && weather.status === 'error' && (
            <ErrorState error={weather.error} onRetry={weather.retry} />
          )}

          {city && weather.status === 'success' && data && (
            <div className="dashboard">
              <div className="dashboard__top">
                <CurrentWeather
                  city={city}
                  current={data.current}
                  today={data.daily[0]}
                  unit={unit}
                  localTime={localTime}
                  isFavorite={saved.isFavorite(city)}
                  onToggleFavorite={saved.toggleFavorite}
                />
                <WeatherDetails current={data.current} today={data.daily[0]} />
              </div>

              <HourlyForecast
                hours={getUpcomingHours(data.hourly, data.current.time)}
                unit={unit}
                cityName={city.name}
                localTime={localTime}
              />

              <DailyForecast days={data.daily} unit={unit} />
            </div>
          )}
        </main>

        <footer className="app__footer">
          Weather data by{' '}
          <a href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer">
            Open-Meteo.com
          </a>
        </footer>
      </div>
    </div>
  )
}
