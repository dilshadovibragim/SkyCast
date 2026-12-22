# SkyCast

A modern weather app: search any city, see live conditions, the next 24 hours and a 7-day forecast. Built with React and Vite on top of the free [Open-Meteo](https://open-meteo.com/) APIs. No API key, no backend.

> **Live demo:** _add your Netlify/Vercel URL here after deploying_

## Screenshots

Screenshots will be added after the first deployment. Replace these placeholders with real captures (see the checklist in `docs/PORTFOLIO.md`).

| Desktop | Mobile |
| --- | --- |
| _screenshot placeholder_ | _screenshot placeholder_ |

## Features

- City search with a geocoding API; results show city, region and country so similarly named places are easy to tell apart
- Accessible search (ARIA combobox): arrow keys, Enter, Escape
- Current weather: temperature, feels-like, condition and icon, humidity, wind speed and direction, local time, sunrise and sunset
- Hourly forecast for the next 24 hours, horizontally scrollable, in the city's own timezone
- 7-day forecast with min/max temperatures, conditions and a range bar
- Favorite cities and recent searches, saved in LocalStorage, with duplicate protection and a "clear recent searches" action
- °C / °F toggle: conversion happens locally, so switching units never triggers a new request
- Loading skeletons, "no matching city", network failure, API failure, rate limit, empty favorites and missing-data states, with a retry button where it makes sense
- Fully responsive, keyboard accessible, visible focus states, reduced-motion support

## Technology stack

- React 18 (hooks), Vite 5
- Plain CSS with design tokens
- Fetch API with async/await and `AbortController`
- Open-Meteo Geocoding and Forecast APIs
- Lucide React icons
- LocalStorage

## Project structure

```
src/
  components/   UI (Header, SearchBar, CurrentWeather, WeatherDetails, HourlyForecast, DailyForecast, ...)
  services/     http.js (fetch + error handling), geocodingService.js, weatherService.js
  hooks/        useCitySearch, useWeather, useSavedCities, useLocalStorage, useDebouncedValue, useLocalClock
  utils/        weatherCodes.js (WMO codes), formatters.js, cities.js
  styles/       global.css (tokens and base styles)
```

Layers: components only display data; hooks own state and async logic; services own network requests and response validation.

## How the API requests work

1. **Geocoding.** `GET https://geocoding-api.open-meteo.com/v1/search?name=<query>&count=8&language=en&format=json` returns matching places with `latitude`, `longitude`, `timezone`, `country` and `admin1`. When nothing matches, the API omits `results`; SkyCast treats that as an empty list.
2. **Forecast.** After a city is chosen, `GET https://api.open-meteo.com/v1/forecast` is called with its coordinates, only the variables the UI needs (`current`, `hourly`, `daily`), `timezone=auto` and `forecast_days=7`. With `timezone=auto`, every timestamp is local to the selected city, so SkyCast never assumes the browser's timezone.
3. **Normalization.** `weatherService.normalizeWeather` validates the response and converts it into a predictable shape. Optional values that are missing become `null` and are shown as "Not available". Nothing is guessed. Temperatures stay in °C in state; Fahrenheit is calculated only at display time.
4. **Reliability.** HTTP status is checked before parsing; network errors, 429, other API errors and malformed bodies are distinguished. Each request has an `AbortController`, so a slow old response can never replace a newer selection. Identical searches are cached in memory, and weather responses are cached for 10 minutes (a retry bypasses the cache).

API docs: [Geocoding API](https://open-meteo.com/en/docs/geocoding-api) · [Weather Forecast API](https://open-meteo.com/en/docs)

## Getting started

Requirements: Node.js 18+ (20+ recommended) and npm.

```bash
git clone <your-repository-url>
cd skycast-weather-app
npm install
npm run dev
```

## Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |

## Environment configuration

None. Open-Meteo needs no API key for ordinary non-commercial use, so there are no secrets or `.env` files.

## Deployment

### Netlify

1. Push the repository to GitHub.
2. In Netlify choose **Add new site → Import an existing project** and select the repo.
3. Build command `npm run build`, publish directory `dist`.
4. Deploy. No SPA redirect rule is needed because the app has a single page.

### Vercel

1. Push the repository to GitHub.
2. In Vercel choose **Add New → Project** and import the repo.
3. Vite is detected automatically (`npm run build`, output `dist`).
4. Deploy.

The app calls HTTPS APIs only, so it works on HTTPS deployments.

## Known limitations and API usage

- SkyCast depends on network access and on Open-Meteo being available. If it is not, the app shows an error with a retry button.
- Open-Meteo's free API is intended for non-commercial use and has fair-use rate limits; check their current [terms](https://open-meteo.com/en/terms). Commercial use needs a paid plan.
- Weather data is attributed to Open-Meteo.com in the footer, as their licence asks.
- Wind speed is always shown in km/h; only temperature has a unit toggle.
- Favorites and recents are stored per browser and are not synced between devices.
- Inter is loaded from Google Fonts; if blocked, the system font is used.
- Verification status: the production build was verified, and the UI logic was tested in a browser against mocked responses that follow the documented Open-Meteo schema. Live API calls were not exercised from the build environment, so run the app once yourself and check a few cities.
