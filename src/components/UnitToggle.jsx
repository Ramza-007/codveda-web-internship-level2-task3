// UnitToggle is a component that allows the user to toggle between Celsius and Fahrenheit units for temperature display. It takes two props: `unit`, which indicates the current unit, and `onChange`, a callback function that is called when the user selects a different unit.
function UnitToggle({ unit, onChange }) {
    return (
        <div className="unit-toggle" role="group" aria-label="Temperature unit">
            <button
                type="button"
                className={unit === 'celsius' ? 'is-active' : ''}
                aria-pressed={unit === 'celsius'}
                onClick={() => onChange('celsius')}
            >
                °C
            </button>
            <button
                type="button"
                className={unit === 'fahrenheit' ? 'is-active' : ''}
                aria-pressed={unit === 'fahrenheit'}
                onClick={() => onChange('fahrenheit')}
            >
                °F
            </button>
        </div>
    );
}

export default UnitToggle;