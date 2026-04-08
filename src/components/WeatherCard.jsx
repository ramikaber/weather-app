function WeatherCard({ data }) {
  const { name, main, weather, wind, sys } = data;
  const iconUrl = `https://openweathermap.org/img/wn/${weather[0].icon}@2x.png`;

  return (
    <div className="weather-card">
      <div className="weather-card__header">
        <h2 className="weather-card__city">
          {name}, {sys.country}
        </h2>
        <p className="weather-card__desc">{weather[0].description}</p>
      </div>

      <div className="weather-card__main">
        <img
          src={iconUrl}
          alt={weather[0].description}
          className="weather-card__icon"
        />
        <span className="weather-card__temp">{Math.round(main.temp)}°C</span>
      </div>

      <p className="weather-card__feels">
        Feels like {Math.round(main.feels_like)}°C
      </p>

      <div className="weather-card__details">
        <div className="detail-item">
          <span className="detail-label">💧 Humidity</span>
          <span className="detail-value">{main.humidity}%</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">💨 Wind</span>
          <span className="detail-value">{wind.speed} m/s</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">🌡 High</span>
          <span className="detail-value">{Math.round(main.temp_max)}°C</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">🌡 Low</span>
          <span className="detail-value">{Math.round(main.temp_min)}°C</span>
        </div>
      </div>
    </div>
  );
}

export default WeatherCard;
