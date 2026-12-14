import { useEffect, useState } from 'react';
import { fetchWeather } from './api';

// A custom hook: give it a place and a unit, get back the weather, a loading flag and an error.
export function useWeather(place, unit) {
    // The result is stored together with the place and unit it belongs to.
    const [state, setState] = useState({ place: null, unit: null, result: null, error: '' });

    useEffect(() => {
        const controller = new AbortController();

        fetchWeather(place.latitude, place.longitude, unit, controller.signal)
            .then(result => setState({ place, unit, result, error: '' }))
            .catch(err => {
                if (err.name === 'AbortError') return;   // a newer request replaced this one
                setState({ place, unit, result: null, error: err.message || 'Something went wrong.' });
            });

        return () => controller.abort();            // cancel the old request if place/unit change
    }, [place, unit]);

    // If the stored result is for a different place or unit, we are still loading.
    const settled = state.place === place && state.unit === unit;
    return {
        data: settled ? state.result : null,
        error: settled ? state.error : '',
        loading: !settled
    };
}