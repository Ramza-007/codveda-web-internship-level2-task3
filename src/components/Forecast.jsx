import { describeCode } from '../weatherCodes';

// "2026-12-14" becomes "Mon". Adding a time stops time zones shifting the date.
function formatDay(isoDate) {
    return new Date(isoDate + 'T12:00:00').toLocaleDateString(undefined, { weekday: 'short' });
}

function Forecast({ daily }) {
    return (
        <section className="forecast-section" aria-label="5-day forecast">
            <h2>5-day forecast</h2>
            <ul className="forecast">
                {daily.time.map((date, i) => {
                    const { label, icon } = describeCode(daily.weather_code[i]);
                    return (
                        <li key={date} className="day">
                            <span className="day-name">{i === 0 ? 'Today' : formatDay(date)}</span>
                            <span className="icon-sm" aria-hidden="true">{icon}</span>
                            <span className="day-label">{label}</span>
                            <span className="day-temps">
                                <strong>{Math.round(daily.temperature_2m_max[i])}°</strong>{' '}
                                <span>{Math.round(daily.temperature_2m_min[i])}°</span>
                            </span>
                        </li>
                    );
                })}
            </ul>
        </section>
    );
}

export default Forecast;