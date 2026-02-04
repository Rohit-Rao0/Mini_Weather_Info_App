import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './weatherApp.css';

function WeatherAppUI() {

  let [city, setCity] = useState("");
  let [wdetails, setWdetails] = useState();

  let getdata = async (e) => {
    e.preventDefault();

    if (city.trim() === "") return;

    let res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=751d66e130befad396405dc13796a57c&units=metric`
    );

    let finalres = await res.json();

    if (finalres.cod === "404") {
      setWdetails(undefined);
    } else {
      setWdetails(finalres);
    }

    setCity(""); // clear input after search
  };

  return (
    <div className="weather-wrapper">
      <div className="container d-flex justify-content-center align-items-center min-vh-100">
        <div className="weather-card p-4 shadow-lg">

          <h3 className="text-center mb-3 title">🌤️ Weather App</h3>

          <form onSubmit={getdata} className="mb-3">
            <div className="input-group">
              <input
                type="text"
                className="form-control"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Enter city name..."
              />
              <button className="btn btn-primary" type="submit">
                Search
              </button>
            </div>
          </form>

          <div className="text-center mt-4">
            {wdetails !== undefined ? (
              <div className="weather-result">
                <h2 className="city-name">{wdetails.name}</h2>
                <h5 className="text-capitalize">🌥️ {wdetails.weather[0].description}</h5>

                <div className="info-box">
                  <p>🌡️ Temperature: <strong>{wdetails.main.temp}°C</strong></p>
                  <p>💨 Wind Speed: <strong>{wdetails.wind.speed} km/h</strong></p>
                  {/* <p>🕒 Timezone: <strong>{wdetails.timezone}</strong></p> */}
                </div>
              </div>
            ) : (
              <h5 className="text-danger">❌ No city found</h5>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}

export default WeatherAppUI;
