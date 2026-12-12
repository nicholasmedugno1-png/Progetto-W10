import { Container, Row, Col, Card } from "react-bootstrap";
import { FaThermometerHalf, FaWind } from "react-icons/fa";
import { WiHumidity } from "react-icons/wi";
import { BsCloudRain } from "react-icons/bs";

function createWeatherCardItems(weatherData, rainProbability) {
  const temp = weatherData.main?.temp;
  const feelsLike = weatherData.main?.feels_like;
  const humidity = weatherData.main?.humidity;
  const windSpeed = weatherData.wind?.speed;
  const windDeg = weatherData.wind?.deg;
  const rainMm = weatherData.rain?.["1h"] ?? weatherData.rain?.["3h"] ?? 0;

  const rainChance = rainProbability ?? weatherData.clouds?.all; //prendo la percentuale di pioggi se non c'e' prendo quella delle nuvole

  const kmh =  // converto il vento da m/s a km/h --- 1 m/s equivale a 3,6 km/h
    windSpeed !== undefined && windSpeed !== null
      ? (windSpeed * 3.6).toFixed(1)
      : null;

  return [
    {
      id: "temperature",
      label: "Temperatura",
      value: temp !== undefined && temp !== null ? `${Math.round(temp)}°C` : "--",
      detail:
        feelsLike !== undefined && feelsLike !== null
          ? `Percepita: ${Math.round(feelsLike)}°C`
          : "Temperatura attuale",
      icon: <FaThermometerHalf />,
    },
    {
      id: "humidity",
      label: "Umidità",
      value: humidity !== undefined && humidity !== null ? `${humidity}%` : "--",
      detail: "Umidità relativa",
      icon: <WiHumidity size={22} />,
    },
    {
      id: "wind",
      label: "Vento",
      value: kmh !== null ? `${kmh} km/h` : "--",
      detail:
        windDeg !== undefined && windDeg !== null
          ? `Direzione: ${windDeg}°`
          : "Velocità vento",
      icon: <FaWind />,
    },
    {
      id: "rain",
      label: "Probabilità pioggia",
      value:
        rainChance !== undefined && rainChance !== null
          ? `${Math.round(rainChance)}%`
          : "--",
      detail: `Precipitazioni: ${rainMm} mm`,
      icon: <BsCloudRain />,
    },
  ];
}

function renderSingleCard(item) {
 return (
    <Col key={item.id} xs={12} sm={6} lg={6}>
      <Card
        bg="body-tertiary"
        text="body"
        border="secondary"
        className="h-100 shadow-sm"
      >
        <Card.Body className="d-flex flex-column justify-content-between">
          <div className="d-flex align-items-center justify-content-between text-body-secondary">
            <span className="small text-uppercase fw-semibold">{item.label}</span>
            {item.icon}
          </div>
          <div className="fs-2 fw-bold my-2">{item.value}</div>
          <div className="small text-body-secondary">{item.detail}</div>
        </Card.Body>
      </Card>
    </Col>
  );
}

function MyCard({ weatherData, rainProbability }) {
  if (!weatherData) return null;

  const items = createWeatherCardItems(weatherData, rainProbability);

  return (
    <Container className="my-4">
      <Row className="g-3">{items.map(renderSingleCard)}</Row>
    </Container>
  );
}

export default MyCard;