import { useReducer } from "react";
import Header from "./Header";
import Main from "./Main";
import SideBar from "./SideBar";
import Hero from "./Hero";
import Error from "../Error";

const initialState = {
  query: "",
  location: null,
  weather: null,
  loading: false,
  error: null,
  suggestions: [],
  showDropdown: false,
  units: {
    temperature: "C",
    wind: "kmh",
    precipitation: "mm",
  },
};

function reducer(state, action) {
  switch (action.type) {
    case "SET_QUERY":
      return { ...state, query: action.payload };
    case "CLEAR_ERROR":
      return { ...state, query: "", error: null };

    case "fetchStart":
      return { ...state, loading: true };

    case "fetchSuccess":
      return { ...state, weather: action.payload, loading: false };

    case "fetchError":
      return { ...state, error: action.payload };

    case "SET_SUGGESTIONS":
      return {
        ...state,
        suggestions: action.payload,
        showDropdown: true,
      };
    case "CLEAR_SUGGESTIONS":
      return {
        ...state,
        suggestions: [],
        showDropdown: false,
      };

    case "SET_UNITS":
      return {
        ...state,
        units: {
          ...state.units,
          ...action.payload,
        },
      };

    default:
      throw new Error("Unknown action");
  }
}

export default function App() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const { weather, query, loading, error, units } = state;

  const fetchWeather = async function () {
    if (!query) return;

    try {
      // calling a geocoding api first
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${query}`,
      );

      const geoData = await geoRes.json();

      console.log(geoData);

      const {  latitude, longitude, name, country } = geoData.results[0];

      dispatch({ type: "fetchStart" });

      // first api call

      // const res = await fetch(
      //   `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&hourly=temperature_2m,relative_humidity_2m,windspeed_10m,precipitation&timezone=auto`,
      // );

      // advanced api call
      const res = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&hourly=temperature_2m,relative_humidity_2m,windspeed_10m,precipitation&daily=temperature_2m_max,temperature_2m_min&timezone=auto`,
      );

      if (!res.ok) throw new Error("City not found");

      const data = await res.json();
      console.log(data);

      dispatch({
        type: "fetchSuccess",
        payload: {
          data,
          name,
          country,
        },
      });
    } catch (err) {
      dispatch({ type: "fetchError", payload: err.message });
    }
  };

  // fetch suggestions
  const fetchSuggestions = async (value) => {
    if (!value) {
      dispatch({ type: "CLEAR_SUGGESTIONS" });
      return;
    }

    try {
      const res = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${value}`,
      );
      const data = await res.json();

      dispatch({
        type: "SET_SUGGESTIONS",
        payload: data.results || [],
      });
    } catch (err) {
      console.error(err);
    }
  };

  // emoji rendeing
  const tempEmojis = ["❄️", "☀️", "☁️", "🌤️", "🌧️", "🔥", "⛈️"];

  console.log(error);

  function getTempEmoji() {
    const index = Math.floor(Math.random() * tempEmojis.length);
    return tempEmojis[index];
  }


  // convert temp
  function convertTemp(temp) {
    if (temp == null) return "--";
    return units.temperature === "F"
      ? ((temp * 9) / 5 + 32).toFixed(1)
      : temp.toFixed(1);
  }

  return error !== null ? (
    <Error dispatch={dispatch} fetchWeather={fetchWeather} />
  ) : (
    <div className="app">
      <Header units={state.units} dispatch={dispatch} query={query} weather={weather} />

      <Hero
        fetchWeather={fetchWeather}
        fetchSuggestions={fetchSuggestions}
        dispatch={dispatch}
        query={query}
        suggestions={state.suggestions}
        showDropdown={state.showDropdown}
      />

      {loading === true ? (
        <div className=" loader">...</div>
      ) : (
        <div className="main">
          <Main weather={weather} getTempEmoji={getTempEmoji} query={query} units={state.units}  convertTemp={convertTemp} />
          <SideBar weather={weather} getTempEmoji={getTempEmoji} convertTemp={convertTemp} units={units} />
        </div>
      )}
    </div>
  );
}
