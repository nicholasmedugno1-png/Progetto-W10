import { useEffect, useState } from "react";
import { Card, ButtonGroup, Button, Spinner, Alert } from "react-bootstrap";
import {
  ResponsiveContainer,
  LineChart,
  BarChart,
  Line,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const HISTORY_URL = "https://archive-api.open-meteo.com/v1/archive";

async function fetchHistoryForChart(lat, lon, pastDays = 3) {
  const params = new URLSearchParams({
    latitude: lat,
    longitude: lon,
    past_days: pastDays,
    hourly: "temperature_2m,precipitation",
    temperature_unit: "celsius",
    precipitation_unit: "mm",
    timezone: "auto",
  });

  const res = await fetch(`${HISTORY_URL}?${params.toString()}`);
  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.reason || `Errore HTTP ${res.status}`);
  }

  const times = data?.hourly?.time ?? [];
  const temps = data?.hourly?.temperature_2m ?? [];
  const rains = data?.hourly?.precipitation ?? [];

  return times.map((timeStr, idx) => ({
    label: timeStr.replace("T", " ").slice(5, 16),
    temp: temps[idx] ?? null,
    rain: rains[idx] ?? 0,
  }));
}

function Grafic({ cityName, lat, lon, pastDays = 3 }) {
  const [data, setData] = useState([]);
  const [metric, setMetric] = useState("temp"); // "temp" | "rain"
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (lat == null || lon == null) {
      setData([]);
      setError("");
      return;
    }

    let ignore = false;

    async function load() {
      setLoading(true);
      setError("");
      try {
        const series = await fetchHistoryForChart(lat, lon, pastDays);
        if (!ignore) {
          setData(series);
        }
      } catch (err) {
        if (!ignore) {
          setData([]);
          setError(err.message || "Errore caricamento storico");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    load();

    return () => {
      ignore = true;
    };
  }, [lat, lon, pastDays]);

  if (lat == null || lon == null) return null;

  return (
    <Card bg="dark" text="light" className="border-secondary mt-4 shadow-sm">
      <Card.Body>
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
          <h2 className="h5 mb-0">
            Storico meteo {cityName ? `— ${cityName}` : ""}
          </h2>

          <ButtonGroup size="sm">
            <Button
              variant={metric === "temp" ? "info" : "outline-secondary"}
              onClick={() => setMetric("temp")}
            >
              Temperatura (°C)
            </Button>
            <Button
              variant={metric === "rain" ? "info" : "outline-secondary"}
              onClick={() => setMetric("rain")}
            >
              Precipitazioni (mm)
            </Button>
          </ButtonGroup>
        </div>

        {loading && (
          <div className="py-4 text-center">
            <Spinner animation="border" variant="light" size="sm" />
          </div>
        )}

        {!loading && error && (
          <Alert variant="warning" className="mb-0">
            {error}
          </Alert>
        )}

        {!loading && !error && data.length > 0 && (
          <div className="myGrafic">
            <ResponsiveContainer >
              {metric === "temp" ? (
                <LineChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#343a40" />
                  <XAxis dataKey="label" stroke="#adb5bd" tick={{ fontSize: 12 }} />
                  <YAxis stroke="#adb5bd" tick={{ fontSize: 12 }} unit="°" />
                  <Tooltip
                    className=""
                    formatter={(value) => [`${value} °C`, "Temperatura"]}
                  />
                  <Line
                    type="monotone"
                    dataKey="temp"
                    stroke="#38bdf8"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              ) : (
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#343a40" />
                  <XAxis dataKey="label" stroke="#adb5bd" tick={{ fontSize: 12 }} />
                  <YAxis stroke="#adb5bd" tick={{ fontSize: 12 }} unit=" mm" />
                  <Tooltip
                    className="myToolTip"
                    formatter={(value) => [`${value} mm`, "Precipitazioni"]}
                  />
                  <Bar dataKey="rain" fill="#6366f1" radius={[4, 4, 0, 0]} />
                </BarChart>
              )}
            </ResponsiveContainer>
          </div>
        )}
      </Card.Body>
    </Card>
  );
}

export default Grafic;