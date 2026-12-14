import { useState } from 'react';
import SearchForm from './components/SearchForm';
import PlaceList from './components/PlaceList';
import UnitToggle from './components/UnitToggle';
import CurrentWeather from './components/CurrentWeather';
import Forecast from './components/Forecast';
import { searchPlaces } from './api';
import { useWeather } from './useWeather';

// Shown when the app first opens. Change it to your own city.
const DEFAULT_PLACE = {
    id: 'default',
    name: 'Johannesburg',
    admin1: 'Gauteng',
    country: 'South Africa',
    latitude: -26.2041,
    longitude: 28.0473
};

// This manages the app and the state of the Unit toggle.
function App() {
    const [place, setPlace] = useState(DEFAULT_PLACE);
    const [unit, setUnit] = useState('celsius');
    const [choices, setChoices] = useState([]);      // several matches to pick from
    const [searching, setSearching] = useState(false);
    const [searchError, setSearchError] = useState('');

    const { data, loading, error } = useWeather(place, unit);

    async function handleSearch(name) {
        setSearching(true);
        setSearchError('');
        setChoices([]);
        try {
            const results = await searchPlaces(name);
            if (results.length === 0) {
                setSearchError('No places found for "' + name + '". Check the spelling.');
            } else if (results.length === 1) {
                setPlace(results[0]);
            } else {
                setChoices(results);
            }
        } catch (err) {
            setSearchError(err.message);
        } finally {
            setSearching(false);
        }
    }

    // Called when the user clicks a place from the list of choices.
    function handleSelect(chosen) {
        setPlace(chosen);
        setChoices([]);
    }

    return (
        <main className="app">
            <header className="app-header">
                <div>
                    <p className="eyebrow">Codveda &middot; Level 2 &middot; Task 3</p>
                    <h1>Weather</h1>
                </div>
                <UnitToggle unit={unit} onChange={setUnit} />
            </header>

            <SearchForm onSearch={handleSearch} disabled={searching} />
            {searchError && <p className="error" role="alert">{searchError}</p>}
            <PlaceList places={choices} onSelect={handleSelect} />

            {loading && <p className="status">Loading weather…</p>}
            {error && <p className="error" role="alert">{error}</p>}

            {data && (
                <>
                    <CurrentWeather place={place} current={data.current} units={data.current_units} />
                    <Forecast daily={data.daily} />
                </>
            )}

            <p className="credit">
                <a href="https://open-meteo.com/">Weather data by Open-Meteo.com</a>
            </p>
        </main>
    );
}

export default App;