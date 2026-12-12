import { useCallback, useState } from "react";
import { Routes, Route, useNavigate } from "react-router";
import "./App.css";
import MyHeader from "./components/fixedComponent/MyHeader";
import HomePage from "./pages/HomePage";
import WeatherLayout from "./pages/WeatherLayout";
import { SaveMyPreferit } from "./myFunction/SaveMyPreferit";
import { Container } from "react-bootstrap";
import MyError404 from "./components/fixedComponent/MyError404"
function App() {
  const navigate = useNavigate();
  const [selectedCity, setSelectedCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [popPercent, setPopPercent] = useState(null);
  const [theme, setTheme] = useState("dark");

  const { favorites, toggleFavorite } = SaveMyPreferit();

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  const handleSelectCity = useCallback(
    (city) => {
      const cleanCity = city.trim();
      if (!cleanCity) return;
      setSelectedCity(cleanCity);
      navigate(`/city/${encodeURIComponent(cleanCity)}`);
    },
    [navigate]
  );

  const handleWeatherChange = useCallback((nextWeather, nextPop) => {  //Passata a WeatherLayout
    setWeatherData(nextWeather);
    setPopPercent(nextPop);
  }, []);

  const isDark = theme === "dark";

  return (
    <div
      data-bs-theme={theme}
      className={`min-vh-100 ${isDark ? "bg-dark text-light" : "bg-light text-dark"}`}
    >
      <MyHeader
        favorites={favorites}
        onSearch={handleSelectCity}
        onSelectCity={handleSelectCity}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <Container as="main" className="py-2">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                favorites={favorites}
                onToggleFavorite={toggleFavorite}
                onSelectCity={handleSelectCity}
              />
            }
          />
          <Route
            path="/city/:cityName"
            element={
              <WeatherLayout
                city={selectedCity}
                weatherData={weatherData}
                popPercent={popPercent}
                onWeatherChange={handleWeatherChange}
                favorites={favorites}
                onToggleFavorite={toggleFavorite}
              />
            }
          />

           <Route
              path="*"
              element={
                <MyError404 />
              }
            />
        </Routes>
      </Container>
    </div>
  );
}

export default App;