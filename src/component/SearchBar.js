import Dropdown from "../Dropdown";

function SearchBar({
  dispatch,
  query,
  fetchWeather,
  loading,
  fetchSuggestions,
  suggestions,
  showDropdown,
}) {
  return <div className="form">
  <form
    className="search-form"
    onSubmit={(e) => {
      e.preventDefault();
      fetchWeather();
    }}
  >
    <div className="search-wrap">
      <img
        src="images/icon-search.svg"
        alt="search"
        className="search-icon"
      />

      <input
        className="search-input"
        type="text"
        placeholder="Search for a place..."
        autoComplete="off"
        value={query}
        onChange={(e) => {
          const value = e.target.value;
          dispatch({ type: "SET_QUERY", payload: value });
          fetchSuggestions(value);
        }}
      />

      <button className="search-btn" type="submit">
        Search
      </button>

      {showDropdown && suggestions.length > 0 && (
        <Dropdown
          dispatch={dispatch}
          suggestions={suggestions}
          fetchWeather={fetchWeather}
        />
      )}
    </div>
  </form>
</div>
    
}

export default SearchBar;
