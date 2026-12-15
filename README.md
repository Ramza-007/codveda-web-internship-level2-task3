# React + Vite

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

# Codveda Web Development Internship: Level 2, Task 3

A weather app built with React and Vite. It looks up any city, shows the current conditions and a 5-day forecast, and switches between °C and °F.

## About the project
The app takes a city name, finds its coordinates with a geocoding service, then loads live weather for that place. It uses no API key, no component library and no CSS framework.

## Task objectives covered
- **Set up a project with a modern tool:** created with Vite's React template. Vite is the recommended replacement for the retired create-react-app.
- **Components, props and state management:**
  - `App` holds the main state (selected place, unit, search results) and passes data and handlers to its children as props.
  - Five components: `SearchForm`, `PlaceList`, `UnitToggle`, `CurrentWeather` and `Forecast`.
  - State is managed with `useState`, plus a custom hook, `useWeather`, built on `useEffect`.
- **A simple component-based app:** a weather app, as suggested in the task description.

## Features
- Search any city, with a message when nothing matches
- A "which one did you mean?" list when a name matches several places (for example, the two Springs)
- Current temperature, "feels like", humidity, wind and conditions
- 5-day forecast with daily high and low
- °C / °F toggle that also switches wind between km/h and mph
- Loading, validation and network-error states
- Outdated requests are cancelled with `AbortController`, so a slow response can never overwrite a newer one
- Responsive layout for desktop and mobile

## Built with
- React
- Vite
- CSS3
- [Open-Meteo](https://open-meteo.com/) geocoding and forecast APIs (no API key required)

## How to run
1. Clone this repository.
2. Install the dependencies:

## Project structure
src/
├── api.js # fetch helpers for the geocoding and forecast APIs
├── weatherCodes.js # turns WMO weather codes into text and icons
├── useWeather.js # custom hook that loads weather for a place and unit
├── App.jsx # state and layout
├── main.jsx
├── index.css
└── components/
    ├── SearchForm.jsx
    ├── PlaceList.jsx
    ├── UnitToggle.jsx
    ├── CurrentWeather.jsx
    └── Forecast.jsx
