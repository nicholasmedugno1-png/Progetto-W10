import { Card, ListGroup } from "react-bootstrap";
import {
    FaTachometerAlt,
    FaEye,
    FaSun,
    FaMoon,
    FaTemperatureLow,
    FaTemperatureHigh,
} from "react-icons/fa";
import { MyBackgrounds } from "../myFunction/MyBackgrounds";


//converto l ora per l alba e il tramonto in modo da vedere "HH-MM"
function formatTime(unixSeconds) {
    if (!unixSeconds) return "--";
    return new Date(unixSeconds * 1000).toLocaleTimeString("it-IT", {
        hour: "2-digit",
        minute: "2-digit",
    });
}

function WeatherSidebar({ weatherData }) {
    if (!weatherData) return null;

    const mainCondition = weatherData.weather?.[0]?.main;
    const weatherId = weatherData.weather?.[0]?.id;
    const description = weatherData.weather?.[0]?.description;
    const iconCode = weatherData.weather?.[0]?.icon;
    const cityName = weatherData.name;
    const country = weatherData.sys?.country;

    const tempMin = weatherData.main?.temp_min;
    const tempMax = weatherData.main?.temp_max;
    const pressure = weatherData.main?.pressure;
    const visibilityKm =
        weatherData.visibility !== undefined && weatherData.visibility !== null
            ? (weatherData.visibility / 1000).toFixed(1)
            : null;

    const sunrise = formatTime(weatherData.sys?.sunrise);
    const sunset = formatTime(weatherData.sys?.sunset);

    const bgImage = MyBackgrounds(mainCondition, weatherId);

    return (
        <aside className="h-100">
            <Card
                bg="dark"
                text="light"
                border="secondary"
                className="h-auto shadow-sm myCardDetails"
                style={{ "--weather-bg-image": `url("${bgImage}")` }}
            >
                <Card.Header className="border-secondary border-opacity-50 bg-transparent d-flex justify-content-between align-items-center">
                    <span className="fw-semibold">Dettagli Meteo</span>
                    {mainCondition && (
                        <span className="small text-light opacity-75">{mainCondition}</span>
                    )}
                </Card.Header>

                <Card.Body className="d-flex flex-column justify-content-between">
                    <div>
                        <div className="d-flex align-items-center justify-content-between mb-3 pb-2 border-bottom border-secondary border-opacity-50">
                            <div>
                                <h2 className="h5 mb-0 text-light">
                                    {cityName}
                                    {country ? `, ${country}` : ""}
                                </h2>
                                {description && (
                                    <small className="text-light opacity-75 text-capitalize">
                                        {description}
                                    </small>
                                )}
                            </div>
                            {iconCode && (
                                <img
                                    src={`https://openweathermap.org/img/wn/${iconCode}@2x.png`}
                                    alt={description || cityName}
                                    width="48"
                                    height="48"
                                />
                            )}
                        </div>

                        <ListGroup variant="flush">
                            <ListGroup.Item className="bg-transparent text-light border-secondary border-opacity-25 px-0 d-flex justify-content-between align-items-center">
                                <span className="text-light opacity-75 small d-flex align-items-center gap-2">
                                    <FaTemperatureLow /> Min / Max
                                </span>
                                <span className="fw-semibold small text-light">
                                    {tempMin !== undefined ? `${Math.round(tempMin)}°` : "--"} /{" "}
                                    <FaTemperatureHigh className="d-inline ms-1 me-1" />
                                    {tempMax !== undefined ? `${Math.round(tempMax)}°` : "--"}
                                </span>
                            </ListGroup.Item>

                            <ListGroup.Item className="bg-transparent text-light border-secondary border-opacity-25 px-0 d-flex justify-content-between align-items-center">
                                <span className="text-light opacity-75 small d-flex align-items-center gap-2">
                                    <FaTachometerAlt /> Pressione
                                </span>
                                <span className="fw-semibold small text-light">
                                    {pressure !== undefined ? `${pressure} hPa` : "--"}
                                </span>
                            </ListGroup.Item>

                            <ListGroup.Item className="bg-transparent text-light border-secondary border-opacity-25 px-0 d-flex justify-content-between align-items-center">
                                <span className="text-light opacity-75 small d-flex align-items-center gap-2">
                                    <FaEye /> Visibilità
                                </span>
                                <span className="fw-semibold small text-light">
                                    {visibilityKm !== null ? `${visibilityKm} km` : "--"}
                                </span>
                            </ListGroup.Item>

                            <ListGroup.Item className="bg-transparent text-light border-secondary border-opacity-25 px-0 d-flex justify-content-between align-items-center">
                                <span className="text-light opacity-75 small d-flex align-items-center gap-2">
                                    <FaSun /> Alba
                                </span>
                                <span className="fw-semibold small text-light">{sunrise}</span>
                            </ListGroup.Item>

                            <ListGroup.Item className="bg-transparent text-light border-0 px-0 d-flex justify-content-between align-items-center">
                                <span className="text-light opacity-75 small d-flex align-items-center gap-2">
                                    <FaMoon /> Tramonto
                                </span>
                                <span className="fw-semibold small text-light">{sunset}</span>
                            </ListGroup.Item>
                        </ListGroup>
                    </div>
                </Card.Body>
            </Card>
        </aside>
    );
}

export default WeatherSidebar;