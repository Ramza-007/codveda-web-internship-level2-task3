import { describeCode } from '../weatherCodes';

// A component that displays the current weather for a given place. It shows the location, temperature, weather condition, and additional details like feels like temperature, humidity, and wind speed.
function CurrentWeather({ place, current, units }) {
    const { label, icon } = describeCode(current.weather_code);
    const location = [place.name, place.admin1, place.country].filter(Boolean).join(', ');

    return (
        <section className="current" aria-label={'Current weather in ' + location}>
            <p className="place">{location}</p>
            <div className="current-main">
                <span className="icon" aria-hidden="true">{icon}</span>
                <span className="temp">
                    {Math.round(current.temperature_2m)}{units.temperature_2m}
                </span>
            </div>
            <p className="condition">{label}</p>

            <dl className="details">
                <div>
                    <dt>Feels like</dt>
                    <dd>{Math.round(current.apparent_temperature)}{units.apparent_temperature}</dd>
                </div>
                <div>
                    <dt>Humidity</dt>
                    <dd>{current.relative_humidity_2m}{units.relative_humidity_2m}</dd>
                </div>
                <div>
                    <dt>Wind</dt>
                    <dd>{Math.round(current.wind_speed_10m)} {units.wind_speed_10m}</dd>
                </div>
            </dl>
        </section>
    );
}

export default CurrentWeather;