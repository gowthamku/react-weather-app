import { useState } from "react";
import axios from "axios";

import "./App.css";

import SearchBox from "./component/searchbox";
import WeatherCard from "./component/weathercard";

function App() {
  const [weather, setWeather] = useState(null);

  const apiKey = "63220e6adf11231ffb394e753ba8a9d5";

  const fetchWeather = async (city) => {
    try {
      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
      );

      const data = res.data;

      setWeather({
        city: data.name,
        temp: data.main.temp,
        desc: data.weather[0].description,
        humidity: data.main.humidity,
        wind: data.wind.speed,
      });
    } catch (error) {
      alert("City not found");
    }
  };

  return (
    <div className="app">
      <div className="overlay"></div>

      <div className="container">
        <h1 className="title">Weather Forecast</h1>

        <SearchBox onSearch={fetchWeather} />

        <WeatherCard weather={weather} />
      </div>
    </div>
  );
}

export default App;