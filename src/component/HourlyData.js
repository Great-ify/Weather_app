function HourlyData({ item, getTempEmoji }) {
  return (
    <div className="hourly-card">
      <div className="hourly-left">
        <span className="hourly-icon">{getTempEmoji()}</span>
        <span className="hourly-time">{item.time}</span>
      </div>

      <span className="hourly-temp">{item.temp ?? "--"}°</span>
    </div>
  );
}

export default HourlyData;
