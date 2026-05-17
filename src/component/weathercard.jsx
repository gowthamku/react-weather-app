import "./weathercard.css";


const WeatherCard = ({ weather }) => {
  if (!weather) return null;

  return (
    <div className="weather-card">
      <h2 className="city">{weather.city}</h2>

      <div className="weather-icon">
        ☁️
      </div>

      <h1 className="temp">{weather.temp}°C</h1>

      <p className="desc">{weather.desc}</p>

      <div className="weather-details">
        <div className="detail-box">
<span className="icon">💧</span>
          <div>
            <h4>Humidity</h4>
            <p>{weather.humidity}%</p>
          </div>
        </div>

        <div className="detail-box">
<span className="icon">🌬️</span>
          <div>
            <h4>Wind</h4>
            <p>{weather.wind} m/s</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;