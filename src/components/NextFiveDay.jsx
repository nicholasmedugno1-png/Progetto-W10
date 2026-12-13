import { Card, Row, Col } from "react-bootstrap";
import { MyBackgrounds } from "../myFunction/MyBackgrounds";

function getNextFiveDays(forecastList = []) {
  if (!Array.isArray(forecastList) || forecastList.length === 0) {
    return [];
  }

  const todayKey = new Date().toISOString().split("T")[0];  //// Converte l'oggetto Date in una stringa standard in formato ISO  es. "2026-12-12T21:14:00.000Z"
  const byDay = new Map();

  forecastList.forEach((item) => {
    if (!item?.dt_txt) return;
    const dayKey = item.dt_txt.split(" ")[0];

    if (dayKey === todayKey) return;

    const isMidday = item.dt_txt.includes("12:00:00");
    if (!byDay.has(dayKey) || isMidday) {
      byDay.set(dayKey, item);
    }
  });

  return Array.from(byDay.values()).slice(0, 5);
}

function formatDay(unixSeconds) {
  if (!unixSeconds) return "--";
  return new Date(unixSeconds * 1000).toLocaleDateString("it-IT", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

function NextFiveDay({ forecastList = [] }) {
  const days = getNextFiveDays(forecastList);

  if (days.length === 0) {
    return null;
  }

  return (
    <section className="mt-4">
      <h2 className="h5 mb-3">Prossimi 5 giorni</h2>

      <Row xs={2} sm={3} md={5} className="g-3">
        {days.map((day) => {
          const mainCondition = day.weather?.[0]?.main;
          const weatherId = day.weather?.[0]?.id;
          const icon = day.weather?.[0]?.icon;
          const description = day.weather?.[0]?.description || "";
          const temp =
            day.main?.temp !== undefined ? `${Math.round(day.main.temp)}°` : "--";
          const pop =
            day.pop !== undefined ? `${Math.round(day.pop * 100)}%` : null;

          const bgImage = MyBackgrounds(mainCondition, weatherId);

          return (
            <Col key={day.dt}>
              <Card
                text="light"
                border="secondary"
                className="h-100 text-center shadow-sm overflow-hidden"
                style={{
                  backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.45), rgba(0, 0, 0, 0.65)), url("${bgImage}")`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  backgroundColor: "#212529",
                }}
              >
                <Card.Body className="d-flex flex-column align-items-center justify-content-between p-3">
                  <div className="small fw-semibold text-capitalize">
                    {formatDay(day.dt)}
                  </div>

                  {icon && (
                    <img
                      src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
                      alt={description}
                      width="52"
                      height="52"
                    />
                  )}

                  <div>
                    <div className="fs-5 fw-bold">{temp}</div>
                    <div className="small text-light opacity-75 text-capitalize">
                      {description}
                    </div>
                    {pop && (
                      <div className="small text-info mt-1">Pioggia: {pop}</div>
                    )}
                  </div>
                </Card.Body>
              </Card>
            </Col>
          );
        })}
      </Row>
    </section>
  );
}

export default NextFiveDay;