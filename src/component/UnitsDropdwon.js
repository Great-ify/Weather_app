function UnitsDropdwon({ units, dispatch, selected, isSelected }) {
  console.log(units);

  return (
    <div className=" drop">
      <h4>Switch Units</h4>

      {/* Temperature */}
      <div>

        <p>Temperature</p>
        <div className="unit-options">
          <button
            className={units.temperature === "C" ? "active" : ""}
            onClick={() => {
              dispatch({ type: "SET_UNITS", payload: { temperature: "C" } });
              isSelected(false);
            }}
          >
            Celsius (°C)
          </button>

          <button
             className={units.temperature === "f" ? "active" : ""}
            onClick={() => {
              dispatch({ type: "SET_UNITS", payload: { temperature: "F" } });
              isSelected(false);
            }}
          >
            Fahrenheit (°F)
          </button>
        </div>

        {/* Wind */}
        <p>Wind Speed</p>
        <div className="unit-options">
          <button
            className={units.wind === "kmh" ? "active" : ""}
            onClick={() => {
              dispatch({ type: "SET_UNITS", payload: { wind: "kmh" } });

              isSelected(false);
            }}
          >
            km/h
          </button>

          <button
            className={units.wind === "mph" ? "active" : ""}
            onClick={() => {
              dispatch({ type: "SET_UNITS", payload: { wind: "mph" } });
              isSelected(false);
            }}
          >
            mph
          </button>
        </div>

        {/* Precipitation */}
        <p>Precipitation</p>
        <div className="unit-options">
          <button
            className={units.precipitation === "mm" ? "active" : ""}
            onClick={() => {
              dispatch({ type: "SET_UNITS", payload: { precipitation: "mm" } });

              isSelected(false);
            }}
          >
            mm
          </button>

          <button
           className={units.precipitation === "inch" ? "active" : ""}
            onClick={() => {
              dispatch({
                type: "SET_UNITS",
                payload: { precipitation: "inch" },
              });
              isSelected(false);
            }}
          >
            inch
          </button>
        </div>
      </div>
    </div>
  );
}

export default UnitsDropdwon;
