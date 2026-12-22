# SkyCast: GitHub and portfolio kit

## Repository

- **Name:** `skycast-weather-app`
- **Description:** A modern weather app built with React and Vite: city search, current conditions, hourly and 7-day forecasts, favorites and °C/°F, powered by Open-Meteo (no API key).
- **Topics:** `react`, `vite`, `javascript`, `weather-app`, `open-meteo`, `fetch-api`, `async-await`, `localstorage`, `responsive`, `portfolio`

## Publish

```bash
cd skycast-weather-app
git init
git add .
git commit -m "chore: initialize React + Vite project"
git branch -M main
git remote add origin https://github.com/<your-username>/skycast-weather-app.git
git push -u origin main
```

## Suggested commit history

1. `chore: initialize React + Vite project with design tokens`
2. `feat: add static dashboard layout and header`
3. `feat: add HTTP helper with typed API errors`
4. `feat: add geocoding service and city search hook`
5. `feat: add accessible search combobox with loading, empty and error states`
6. `feat: add weather service with response normalization`
7. `feat: display current weather and detail cards`
8. `feat: add hourly and 7-day forecasts in the city's timezone`
9. `feat: add Celsius/Fahrenheit toggle without refetching`
10. `feat: add favorites and recent searches with LocalStorage`
11. `fix: cancel stale requests when the selection changes`
12. `docs: add README, API explanation and deployment guide`

## Screenshot checklist

Capture these from the running app with real data and add them to the README:

- [ ] Initial state (desktop)
- [ ] Search dropdown with several matching cities
- [ ] Full weather view (desktop, 1280px)
- [ ] Full weather view (mobile, 390px)
- [ ] °F selected
- [ ] Favorites and recent searches visible
- [ ] Error state with the retry button (turn off your network briefly)

## Manual test checklist

- [ ] Empty search shows a validation message
- [ ] Typing 2+ letters shows loading, then results with region and country
- [ ] Arrow keys, Enter and Escape work in the search
- [ ] Picking a city shows current weather, 24 hourly tiles and 7 daily rows
- [ ] The °C/°F toggle changes every temperature and makes no new network request (DevTools → Network)
- [ ] Star a city; reload the page; it is still a favorite and still selected
- [ ] Selecting the same city twice does not duplicate it in Recent
- [ ] "Clear recent searches" empties the list
- [ ] A gibberish name shows "No cities found"
- [ ] Offline: the error state appears and "Try again" works once back online
- [ ] 390px width: no horizontal page scroll; only the hourly row scrolls

## Recruiter description

**SkyCast** is a weather app I built with React, Vite and the Open-Meteo APIs. Users search a city through a geocoding service, then see live conditions, a 24-hour timeline and a 7-day outlook in the city's own timezone. The data layer is separated into services (HTTP errors, response validation and normalization), hooks (debounced search, request cancellation, caching) and presentational components. It handles loading, empty, offline and API-failure states with retries, converts °C/°F locally without refetching, and saves favorites and recents in LocalStorage. The UI is responsive and keyboard accessible, with an ARIA combobox search.

**Skills shown:** REST API integration, async/await, AbortController and race-condition handling, custom hooks, state management, error handling, timezone-aware date formatting, accessibility, responsive CSS.
