function DailyData({ data }) {
  return (
    <div className="daily-card">
      <p>{data.day}</p>

      <p className="daily-icon">{data.icon}</p>
      <p className="daily-tm">
        <span>{data.max ?? "--"}°</span>
        <span>{data.min ?? "--"}°</span>
      </p>
    </div>
  );
}

export default DailyData;
