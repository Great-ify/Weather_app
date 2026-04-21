import Header from "./component/Header";

function Error({ dispatch, fetchWeather }) {
  // const render = true;
  return (
    <>
      <Header />

      <div className="hero">
        <h3 className="hero-title">Something Went Wrong</h3>
        <p>
          We couldn't connect to the server (Api error). Please try again in a
          few moments
        </p>

        <div
          className="retry-btn"
          onClick={() => {
            dispatch({ type: "CLEAR_ERROR" });
            // fetchWeather();
          }}
        >
          <img src="images/icon-retry.svg" alt="retry" />
          <span>Retry</span>
        </div>
      </div>
    </>
  );
}

export default Error;
