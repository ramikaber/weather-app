function ForecastList({ data }) {
  // The forecast API returns readings every 3 hours.
  // We pick one reading per day (noon ~12:00) to show a clean 5-day view.
  const dailyForecasts = data.list.filter((item) =>
    item.dt_txt.includes("12:00:00")
  );

  return (
    <div className="forecast">
      <h3 className="forecast__title">5-Day Forecast</h3>
      <div className="forecast__grid">
        {dailyForecasts.map((item) => {
          const date = new Date(item.dt_txt);
          const dayName = date.toLocaleDateString("en-US", { weekday: "short" });
          const dateStr = date.toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
          });
          const iconUrl = `https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`;

          return (
            <div className="forecast-card" key={item.dt}>
              <p className="forecast-card__day">{dayName}</p>
              <p className="forecast-card__date">{dateStr}</p>
              <img
                src={iconUrl}
                alt={item.weather[0].description}
                className="forecast-card__icon"
              />
              <p className="forecast-card__desc">{item.weather[0].description}</p>
              <p className="forecast-card__temp">
                {Math.round(item.main.temp)}°C
              </p>
              <p className="forecast-card__feels">
                Feels {Math.round(item.main.feels_like)}°C
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ForecastList;
