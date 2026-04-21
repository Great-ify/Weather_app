import { useState } from "react";
import UnitsDropdwon from "./UnitsDropdwon";

function Unit({ units, dispatch }) {
  const [selected, isSelected] = useState(false);
  return (
    <div className="unit-container">
      <button
        className="units-btn"
        id="unitsBtn"
        onClick={() => isSelected(!selected)}
      >
        <img src="images/icon-units.svg" alt="icon-units" />
        <span id="unitLabel">Units</span>
        <img src="images/icon-dropdown.svg" alt="icon-dropdown" />
      </button>

      {selected && (
        <UnitsDropdwon
          units={units}
          dispatch={dispatch}
          selected={selected}
          isSelected={isSelected}
        />
      )}
    </div>
  );
}

export default Unit;
