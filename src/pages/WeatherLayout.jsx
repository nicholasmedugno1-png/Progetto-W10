import { Container, Row, Col } from "react-bootstrap";
import WeatherSection from "./WeatherSection";
import WeatherSidebar from "../components/WeatherSidebar";

function WeatherLayout({
  city,
  weatherData,
  onWeatherChange,
  favorites = [],
  onToggleFavorite,
}) {
  return (
    <Container className="my-4">
      <Row className="g-4">
        <Col xs={{ span: 12, order: 2 }} lg={{ span: 8, order: 1 }}>
          <WeatherSection
            city={city}
            onWeatherChange={onWeatherChange} 
            favorites={favorites}
            onToggleFavorite={onToggleFavorite}
          />
        </Col>

        {weatherData && (
          <Col xs={{ span: 12, order: 1 }} lg={{ span: 4, order: 2 }}>
            <WeatherSidebar weatherData={weatherData} />
          </Col>
        )}
      </Row>
    </Container>
  );
}

export default WeatherLayout;