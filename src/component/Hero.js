
import SearchBar from "./SearchBar";

function Hero({
  fetchWeather,
  dispatch,
  query,
  fetchSuggestions,
  suggestions,
  showDropdown,
}) {
  

  return (
    <section className="hero">
      <h1 className="hero-title">How's the sky looking today ?</h1>

      <SearchBar
        fetchWeather={fetchWeather}
        fetchSuggestions={fetchSuggestions}
        dispatch={dispatch}
        query={query}
        suggestions={suggestions}
        showDropdown={showDropdown}
      />
    </section>
  );
}

export default Hero;
