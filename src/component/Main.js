import DailyForecast from "./DailyForecast";
import Loader from "./Loader";
import Stats from "./Stats";

function Main({ weather, getTempEmoji, query, units, convertTemp }) {
  const date = new Date();

  const formattedDate = date.toLocaleDateString("en-us", {
    weekday: "long",
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return  !weather ? (
    <Loader />
  ) : (
    <section className="col-left">
      <div className="weather-card" id="weatherCard">
        <div className="wather-card-info">
          <span className="weather-city" id="cityName">
            {weather?.name === weather?.country
              ? weather?.country
              : `${weather?.name}, ${weather?.country}`}
          </span>
          <p className="weather-date" id="weatherDate">
            {!query ? `---` : formattedDate}
          </p>
        </div>

        <div className="weather-card-temp">
          <div className="weather-icon-lg" id="mainIcon">
            🌤️
            {/* {getTempEmoji()} */}
            {convertTemp(weather?.data?.hourly?.temperature_2m?.[1])}°
            {units.temperature}
          </div>
        </div>
      </div>

      {/* Stats data */}
      <Stats weather={weather} convertTemp={convertTemp} units={units} />

      <div className="section-title">Daily forecast</div>

      <DailyForecast
        weather={weather}
        getTempEmoji={getTempEmoji}
        convertTemp={convertTemp}
        units={units}
      />
    </section>
  );
}

export default Main;
