function TempData({ data }) {
  return (
    <div className="stat-card">
      <p>{data.label}</p>
      <h3>{data.value}</h3>
    </div>
  );
}

export default TempData;
