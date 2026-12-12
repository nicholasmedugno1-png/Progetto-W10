import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { Container, Spinner, Alert } from "react-bootstrap";
import MyCard from "../components/MyCard";
import { fetchWeather } from "../api/weatherApi";
import FavoriteButton from "../components/FavoriteButton";
import Grafic from "../components/Grafic";
import MyErrorSearch from "../components/fixedComponent/MyErrorSearch"
import NextFiveDay from "../components/NextFiveDay";

function WeatherSection({
  city,
  onWeatherChange,
  favorites = [],
  onToggleFavorite,
}) {
  const { cityName } = useParams();
  const activeCity = cityName ? decodeURIComponent(cityName) : city;

  const [weatherData, setWeatherData] = useState(null);
  const [popPercent, setPopPercent] = useState(null);
  const [forecastList, setForecastList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!activeCity) {
      setWeatherData(null);
      setPopPercent(null);
      setForecastList([]);
      setError("");
      setNotFound(false);
      onWeatherChange?.(null, null);
      return;
    }

    let ignore = false;

    async function loadWeather() {
      setLoading(true);
      setError("");
      setNotFound(false);

      try {
        const current = await fetchWeather(
          `/weather?q=${encodeURIComponent(activeCity)}`
        );

        let nextPop = null;
        let nextList = [];
        try {
          const forecast = await fetchWeather(
            `/forecast?q=${encodeURIComponent(activeCity)}`
          );
          const firstPop = forecast.list?.[0]?.pop;
          if (firstPop !== undefined && firstPop !== null) {
            nextPop = firstPop * 100;
          }
          nextList = forecast.list || [];
        } catch {
          nextPop = null;
          nextList = [];
        }

        if (!ignore) {
          setWeatherData(current);
          setPopPercent(nextPop);
          setForecastList(nextList);
          onWeatherChange?.(current, nextPop);
        }
      } catch (err) {
        if (!ignore) {
          setWeatherData(null);
          setPopPercent(null);
          setForecastList([]);
          onWeatherChange?.(null, null);

          if (err?.message?.toLowerCase().includes("city not found")) {
            setNotFound(true);
          } else {
            setError(err.message || "Errore durante il recupero dei dati meteo");
          }
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadWeather();

    return () => {
      ignore = true;
    };
  }, [activeCity, onWeatherChange]);

  if (!activeCity) {
    return (
      <Container className="my-5 text-center text-secondary">
        Cerca una città per visualizzare le condizioni meteo.
      </Container>
    );
  }

  if (loading) {
    return (
      <Container className="my-5 text-center">
        <Spinner animation="border" variant="light" />
      </Container>
    );
  }

  if (notFound) {
    return <MyErrorSearch cityName={activeCity} />;
  }

  if (error) {
    return (
      <Container className="my-4">
        <Alert variant="danger" className="mb-0">
          {error}
        </Alert>
      </Container>
    );
  }

  if (!weatherData) {
    return null;
  }

  const targetCity = weatherData.name || activeCity;
  const isFav = favorites.some(
    (fav) => fav.toLowerCase() === targetCity?.toLowerCase()
  );

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1 className="h3 mb-0">{targetCity}</h1>

        <FavoriteButton
          cityName={targetCity}
          favorites={favorites}
          onToggleFavorite={onToggleFavorite}
          text={isFav ? "Rimuovi dai preferiti" : "Aggiungi ai preferiti"}
        />
      </div>

      <MyCard weatherData={weatherData} rainProbability={popPercent} />

      <NextFiveDay forecastList={forecastList} />

      {weatherData.coord && (
        <Grafic
          cityName={targetCity}
          lat={weatherData.coord.lat}
          lon={weatherData.coord.lon}
        />
      )}
    </div>
  );
}

export default WeatherSection;