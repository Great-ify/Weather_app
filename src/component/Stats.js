import TempData from "./TempData";

function Stats({ weather, units, convertTemp }) {


  if (!weather || !weather.data || !weather.data.hourly) {
  return null; // or a skeleton/loading UI
}
  // Stats values

  const currentIndex = 0; // current hour (you can improve later)
  const temp = weather?.data?.hourly?.temperature_2m?.[currentIndex];
  const humidity = weather?.data?.hourly?.relative_humidity_2m?.[currentIndex];
  const wind = weather?.data?.hourly?.windspeed_10m?.[currentIndex];
  const precipitation = weather?.data?.hourly?.precipitation?.[currentIndex];

const feelsLikeRaw =
  temp != null && humidity != null
    ? temp - (100 - humidity) / 5
    : null;

  const feelsLike = feelsLikeRaw != null ? convertTemp(feelsLikeRaw) : "--";

  const stats = [
    {
      label: "Feels Like",
      value: `${feelsLike}°${units.temperature}`,
    },

    {
      label: "Humidity",
      value: `${humidity ?? "--"}%`,
    },
    {
      label: "Wind",
      value: `${convertWind(wind)} ${units.wind === "mph" ? "mph" : "km/h"}`,
    },
    {
      label: "Precipitation",
      value: `${convertPrecip(precipitation)} ${
        units.precipitation === "inch" ? "in" : "mm"
      }`,
    },
  ];

  function convertWind(speed) {
    if (speed == null) return "--";
    return units.wind === "mph"
      ? (speed * 0.621371).toFixed(1)
      : speed.toFixed(1);
  }

  function convertPrecip(val) {
    if (val == null) return "--";
    return units.precipitation === "inch"
      ? (val * 0.0393701).toFixed(2)
      : val.toFixed(1);
  }

  return (
    <div className="stats-grid">
      {stats.map((data) => (
        <TempData data={data} key={data.label} />
      ))}
    </div>
  );
}

export default Stats;
