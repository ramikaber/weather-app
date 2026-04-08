# WeatherNow — React Weather App
PROG27545 Assignment 4

## Setup Instructions

### 1. Get a free OpenWeather API key
- Go to https://openweathermap.org/api
- Register for a free account
- Copy your API key from your dashboard

### 2. Add your API key
Open `src/App.jsx` and replace:
```js
const API_KEY = "YOUR_API_KEY_HERE";
```
with your actual key.

### 3. Install dependencies and run
```bash
npm install
npm run dev
```
The app will open at http://localhost:5173

## Features
- Search any city by name or pressing Enter
- Displays current temperature, description, humidity, wind speed
- Loading, error, and empty state handling
- 5-day forecast (bonus feature)

## Project Structure
```
src/
  components/
    SearchBar.jsx     – controlled input + search button
    WeatherCard.jsx   – current weather display
    ForecastList.jsx  – 5-day forecast grid
    Loading.jsx       – spinner shown while fetching
    ErrorMessage.jsx  – error display
  App.jsx             – main app logic (useState, fetch)
  App.css             – all styles
  main.jsx            – React entry point
```

## Git Commit Suggestions (8–12 commits)
1. `init: create vite react project`
2. `feat: add SearchBar component with controlled input`
3. `feat: add Loading and ErrorMessage components`
4. `feat: fetch current weather from OpenWeather API`
5. `feat: add WeatherCard to display current weather`
6. `feat: handle loading, error, and empty states`
7. `feat: fetch 5-day forecast data`
8. `feat: add ForecastList component with .map()`
9. `style: polish UI with CSS variables and animations`
10. `fix: handle Enter key in search input`
11. `refactor: clean up App.jsx and add comments`
12. `docs: update README with setup instructions`
