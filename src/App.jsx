import { useState } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import ForecastList from "./components/ForecastList";
import Loading from "./components/Loading";
import ErrorMessage from "./components/ErrorMessage";
import "./App.css";

// ⚠️  Replace with your own OpenWeather API key from https://openweathermap.org/api
const API_KEY = "16015502c2ad4db3bc603141260804";

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searched, setSearched] = useState(false);

  const handleSearch = async (city) => {
    setLoading(true);
    setError(null);
    setWeatherData(null);
    setForecastData(null);
    setSearched(true);

    try {
      // Fetch current weather
      const weatherRes = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
      );

      if (!weatherRes.ok) {
        if (weatherRes.status === 404) {
          throw new Error(`City "${city}" not found. Please check the spelling and try again.`);
        } else if (weatherRes.status === 401) {
          throw new Error("Invalid API key. Please update your API key in App.jsx.");
        } else {
          throw new Error("Something went wrong. Please try again.");
        }
      }

      const weather = await weatherRes.json();
      setWeatherData(weather);

      // Fetch 5-day forecast
      const forecastRes = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
      );

      if (forecastRes.ok) {
        const forecast = await forecastRes.json();
        setForecastData(forecast);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      {/* Background blobs */}
      <div className="bg-blob bg-blob--1" />
      <div className="bg-blob bg-blob--2" />
      <div className="bg-blob bg-blob--3" />

      <div className="container">
        <header className="header">
          <h1 className="header__title">
            <span className="header__icon">🌤</span> WeatherNow
          </h1>
          <p className="header__subtitle">Real-time weather for any city on Earth</p>
        </header>

        <SearchBar onSearch={handleSearch} />

        <main className="main-content">
          {loading && <Loading />}

          {error && !loading && <ErrorMessage message={error} />}

          {!loading && !error && !searched && (
            <div className="no-data">
              <span className="no-data__icon">🔍</span>
              <p className="no-data__text">Search a city to see its current weather</p>
            </div>
          )}

          {!loading && !error && searched && !weatherData && (
            <div className="no-data">
              <span className="no-data__icon">😕</span>
              <p className="no-data__text">No data available for this city.</p>
            </div>
          )}

          {!loading && !error && weatherData && (
            <>
              <WeatherCard data={weatherData} />
              {forecastData && <ForecastList data={forecastData} />}
            </>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
