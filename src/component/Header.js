import NavBar from "./NavBar";
import Unit from "./Unit";

function Header({ units, dispatch, query, weather }) {
  return (
    <div className="header">
      <NavBar />

      {weather && <Unit units={units} dispatch={dispatch} />}
    </div>
  );
}

export default Header;
