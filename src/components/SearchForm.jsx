// SearchForm.jsx

import { useState } from 'react';

// A form for searching a city by name. It validates the input and calls onSearch(name) when submitted.
function SearchForm({ onSearch, disabled }) {
    const [text, setText] = useState('');
    const [error, setError] = useState('');

    function handleSubmit(e) {
        e.preventDefault();
        const name = text.trim();
        if (name.length < 2) {
            setError('Type at least 2 letters of a city name.');
            return;
        }
        setError('');
        onSearch(name);
    }

    return (
        <form className="search" onSubmit={handleSubmit} noValidate>
            <label htmlFor="city" className="sr-only">City</label>
            <input
                id="city"
                type="text"
                placeholder="Search for a city"
                value={text}
                onChange={e => setText(e.target.value)}
                autoComplete="off"
                aria-invalid={error ? 'true' : undefined}
                aria-describedby="searchError"
            />
            <button type="submit" className="btn" disabled={disabled}>
                {disabled ? 'Searching…' : 'Search'}
            </button>
            <p className="error" id="searchError" aria-live="polite">{error}</p>
        </form>
    );
}

export default SearchForm;