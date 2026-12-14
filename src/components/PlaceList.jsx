
// Placelist is a component that displays a list of places for the user to choose from. It takes an array of places and a callback function onSelect as props. When the user clicks on a place, it calls onSelect with the selected place.
function PlaceList({ places, onSelect }) {
    if (places.length === 0) return null;

    return (
        <div className="choices">
            <p>Which one did you mean?</p>
            <ul>
                {places.map(p => (
                    <li key={p.id}>
                        <button type="button" onClick={() => onSelect(p)}>
                            {[p.name, p.admin1, p.country].filter(Boolean).join(', ')}
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default PlaceList;