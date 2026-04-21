import DailyData from "./DailyData";

function DailyForecast({ weather, getTempEmoji, convertTemp, units }) {
  if (!weather || !weather.data || !weather.data.daily) {
    return null;
  }
  const daily = weather?.data?.daily;

  const dailyForecast =
    daily?.time?.map((date, i) => {
      // const code = daily.weathercode?.[i];

      return {
        day: new Date(date).toLocaleDateString("en-US", {
          weekday: "short",
        }),
        max:
          daily.temperature_2m_max?.[i] != null
            ? Math.round(convertTemp(daily.temperature_2m_max[i]))
            : "--",

        min:
          daily.temperature_2m_min?.[i] != null
            ? Math.round(convertTemp(daily.temperature_2m_min[i]))
            : "--",
        // icon: "🌤️", // placeholder for now
        icon: getTempEmoji(),
      };
    }) ?? [];

  return (
    <div className="daily-section">
      {dailyForecast.map((data, i) => (
        <DailyData data={data} key={i} />
      ))}
    </div>
  );
}

export default DailyForecast;
