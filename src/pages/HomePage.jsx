import { useEffect, useState } from "react";
import { Container, Row, Col, Card, Button, Badge, Spinner, Alert } from "react-bootstrap";
import { FaStar, FaRegStar, FaMapMarkerAlt } from "react-icons/fa";
import { fetchWeather } from "../api/weatherApi";
import { MyBackgrounds } from "../myFunction/MyBackgrounds";
import FavoriteButton from "../components/FavoriteButton";
import MyDate from "../components/fixedComponent/MyDate"

const DEFAULT_CITIES = [
  "Milano",
  "Roma,IT",
  "Napoli",
  "Torino",
  "Firenze",
  "Bologna",
  "Padova",
  "Bari",
  "Pescara",
];

function HomePage({ favorites, onToggleFavorite, onSelectCity }) {
  const [citiesWeather, setCitiesWeather] = useState([]);
  const [favoritesWeather, setFavoritesWeather] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingFavorites, setLoadingFavorites] = useState(false);
  const [error, setError] = useState("");
  const [onlyFavorites, setOnlyFavorites] = useState(false);

  useEffect(() => {
    let ignore = false;

    async function loadCities() {
      setLoading(true);
      setError("");

      const results = await Promise.allSettled(
        DEFAULT_CITIES.map((city) =>
          fetchWeather(`/weather?q=${encodeURIComponent(city)}`)
        )
      );

      if (ignore) return;

      const loaded = results
        .filter((res) => res.status === "fulfilled")
        .map((res) => res.value);

      if (loaded.length === 0) {
        setError("Impossibile caricare le città.");
      }

      setCitiesWeather(loaded);
      setLoading(false);
    }

    loadCities();

    return () => {
      ignore = true;
    };
  }, []);

  useEffect(() => {
    if (!onlyFavorites) return;

    if (favorites.length === 0) {
      setFavoritesWeather([]);
      return;
    }

    let ignore = false;

    async function loadFavorites() {
      setLoadingFavorites(true);

      const results = await Promise.allSettled(
        favorites.map((favName) => {
          const alreadyLoaded = citiesWeather.find(
            (item) => item.name.toLowerCase() === favName.toLowerCase()
          );
          if (alreadyLoaded) {
            return Promise.resolve(alreadyLoaded);
          }
          return fetchWeather(`/weather?q=${encodeURIComponent(favName)}`);
        })
      );

      if (ignore) return;

      const loadedFavs = results
        .filter((res) => res.status === "fulfilled")
        .map((res) => res.value);

      setFavoritesWeather(loadedFavs);
      setLoadingFavorites(false);
    }

    loadFavorites();
    return () => {
      ignore = true;
    };
  }, [onlyFavorites, favorites, citiesWeather]);

  const isFavorite = (cityName) =>
    favorites.some((fav) => fav.toLowerCase() === cityName.toLowerCase());

  const displayedCities = onlyFavorites ? favoritesWeather : citiesWeather;
  const isLoadingCurrentTab = onlyFavorites ? loadingFavorites : loading;

  return (
    <Container className="my-4">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4 pb-2 border-bottom border-secondary">
        <div>
            <div className="mb-3 d-flex align-items-center">
                <span className="h3 mb-1 me-4 text-body">
            {onlyFavorites ? "Le tue città preferite" : "Meteo in tempo reale"}
          </span>
            <MyDate />
            </div>
          
          <p className="text-body-secondary small mb-0">
            Cerca e salva le tue città preferite o clicca su dettagli per i dettagli completi.
          </p>
        </div>

        <div className="d-flex gap-2">
          <Button
            variant={!onlyFavorites ? "primary" : "outline-secondary"}
            size="sm"
            onClick={() => setOnlyFavorites(false)}
          >
            Tutte ({citiesWeather.length})
          </Button>
          <Button
            variant={onlyFavorites ? "warning" : "outline-warning"}
            size="sm"
            onClick={() => setOnlyFavorites(true)}
          >
            Preferiti ({favorites.length})
          </Button>
        </div>
      </div>

      {isLoadingCurrentTab && (
        <div className="text-center py-5">
          <Spinner animation="border" variant="primary" />
        </div>
      )}

      {!onlyFavorites && error && (
        <Alert variant="danger" className="mb-4">
          {error}
        </Alert>
      )}

      {!isLoadingCurrentTab && onlyFavorites && displayedCities.length === 0 && (
        <Alert variant="dark" className="text-center border border-secondary">
          Non hai ancora aggiunto città ai preferiti. Clicca sulla stella di una città per salvarla.
        </Alert>
      )}

      {!isLoadingCurrentTab && (
        <Row className="g-3">
          {displayedCities.map((data, index) => {
            const fav = isFavorite(data.name);
            const temp = data.main?.temp;
            const humidity = data.main?.humidity;
            const mainCondition = data.weather?.[0]?.main;
            const description = data.weather?.[0]?.description;
            const iconCode = data.weather?.[0]?.icon;
            const bgImage = MyBackgrounds(mainCondition);

            return (
              <Col key={`${data.id || data.name}-${index}`} xs={12} sm={6} lg={4}>
                <Card
                  text="light"
                  border={fav ? "warning" : "secondary"}
                  className="h-100 shadow-sm overflow-hidden home-weather-card"
                  style={{ "--weather-bg-image": `url("${bgImage}")` }}
                >
                  <Card.Body className="d-flex flex-column justify-content-between">
                    <div className="d-flex justify-content-between align-items-start gap-2">
                      <div>
                        <Card.Title className="h5 mb-1 d-flex align-items-center gap-1">
                          <FaMapMarkerAlt className="text-info small" />
                          <span>{data.name}</span>
                          {data.sys?.country && (
                            <Badge bg="secondary" className="ms-1 fw-normal">
                              {data.sys.country}
                            </Badge>
                          )}
                        </Card.Title>
                        {description && (
                          <div className="small text-light opacity-75 text-capitalize">
                            {description}
                          </div>
                        )}
                      </div>

                      <FavoriteButton
                        cityName={data.name}
                        favorites={favorites}
                        onToggleFavorite={onToggleFavorite}
                        variant="link"
                        className="p-0 text-warning fs-5 text-decoration-none"
                        text={fav ? <FaStar /> : <FaRegStar />}
                      />
                    </div>

                    <div className="d-flex align-items-center justify-content-between my-3">
                      <div className="display-6 fw-bold">
                        {temp !== undefined ? `${Math.round(temp)}°C` : "--"}
                      </div>
                      {iconCode && (
                        <img
                          src={`https://openweathermap.org/img/wn/${iconCode}@2x.png`}
                          alt={description || data.name}
                          width="56"
                          height="56"
                        />
                      )}
                    </div>

                    <div className="d-flex justify-content-between align-items-center pt-2 border-top border-secondary">
                      <span className="small text-light opacity-75">
                        Umidità: {humidity !== undefined ? `${humidity}%` : "--"}
                      </span>

                      <Button
                        variant="outline-light"
                        size="sm"
                        onClick={() => onSelectCity(data.name)}
                      >
                        Dettagli
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            );
          })}
        </Row>
      )}
    </Container>
  );
}

export default HomePage;