// JavaScript source code
const GEO_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const WEATHER_URL = 'https://api.open-meteo.com/v1/forecast';

// One helper for every request, with friendly error messages
async function request(url, options) {
    let response;
    try {
        response = await fetch(url, options);
    } catch (err) {
        if (err.name === 'AbortError') throw err;   // we cancelled it on purpose
        throw new Error('Network problem. Check your connection and try again.', { cause: err });
    }
    if (!response.ok) {
        throw new Error('The weather service had a problem. Try again in a moment.');
    }
    return response.json();
}

// Turn a city name into a list of matching places (up to 5)
export async function searchPlaces(name) {
    const url = GEO_URL + '?name=' + encodeURIComponent(name) + '&count=5&language=en&format=json';
    const data = await request(url);
    return data.results || [];   // the "results" key is missing when nothing matches
}

// Get current conditions and a 5-day forecast for a pair of coordinates
export function fetchWeather(latitude, longitude, unit, signal) {
    const fahrenheit = unit === 'fahrenheit';
    const params = new URLSearchParams({
        latitude: latitude,
        longitude: longitude,
        current: 'temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m',
        daily: 'weather_code,temperature_2m_max,temperature_2m_min',
        timezone: 'auto',
        forecast_days: 5,
        temperature_unit: fahrenheit ? 'fahrenheit' : 'celsius',
        wind_speed_unit: fahrenheit ? 'mph' : 'kmh'
    });
    return request(WEATHER_URL + '?' + params.toString(), { signal });
}