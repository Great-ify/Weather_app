import { useState } from "react";
import HourlyData from "./HourlyData";

function SideBar({ weather, getTempEmoji, convertTemp }) {
  const [selectedDay, setSelectedDay] = useState(0);

  const hourly = weather?.data?.hourly;
  const daily = weather?.data?.daily;

  const selectedDate = daily?.time?.[selectedDay];

  const filteredHourly =
    selectedDate && hourly?.time
      ? hourly.time
          .map((time, i) => {
            if (time.startsWith(selectedDate)) {
              return {
                time: new Date(time).toLocaleTimeString("en-US", {
                  hour: "numeric",
                  hour12: true,
                }),
                temp: Math.round(convertTemp(hourly.temperature_2m[i])),
              };
            }
            return null;
          })
          .filter(Boolean)
      : [];

  const displayHourly = filteredHourly.slice(0, 8);

  return (
    weather && (
      <div className="col-right">
        <div className="hourly-panel">
          <div className="hourly-header">
            <span className="hourly-title">Hourly forecast</span>
            <select
              className="day-select"
              value={selectedDay}
              onChange={(e) => setSelectedDay(Number(e.target.value))}
            >
              {weather?.data?.daily?.time?.map((date, i) => (
                <option key={i} value={i}>
                  {new Date(date).toLocaleDateString("en-US", {
                    weekday: "long",
                  })}
                </option>
              ))}
            </select>
          </div>

          <div className="hourly-list" id="hourlyList">
            {displayHourly.map((item, i) => (
              <HourlyData
                item={item}
                key={i}
                weather={weather}
                selectedDay={selectedDay}
                getTempEmoji={getTempEmoji}
              />
            ))}
          </div>
        </div>
      </div>
    )
  );
}

export default SideBar;
