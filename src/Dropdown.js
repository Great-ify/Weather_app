function Dropdown({ dispatch, suggestions, fetchWeather }) {
  return (
    <div className="dropdown">
      {suggestions.map((city, i) => (
        <div
          key={i}
          className="dropdown-item"
          onClick={() => {
            dispatch({
              type: "SET_QUERY",
              payload: `${city.name}, ${city.country}`,
            });

            dispatch({ type: "CLEAR_SUGGESTIONS" });

            fetchWeather(city.name); // ✅ FIXED
          }}
        >
          {city.name}, {city.country}
        </div>
      ))}
    </div>
  );
}

export default Dropdown;
