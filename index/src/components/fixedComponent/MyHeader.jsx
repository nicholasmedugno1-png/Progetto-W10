import { Container, Row, Col } from "react-bootstrap";
import { FaCloudSun } from "react-icons/fa";

import SearchBar from "./SearchBar";
import MyNav from "./MyNav";

function MyHeader({
  favorites = [],
  onSearch,
  theme = "dark",
  onSelectCity,
  onToggleTheme,
}) {
  return (
    <header className="sticky-top bg-dark text-light border-bottom border-secondary shadow py-3">
      <Container>
        <Row className="align-items-center g-3">
          <Col xs={12} md={4} className="text-start">
            <span className="fs-3 d-inline-flex align-items-center gap-2 brand-title mb-1">
              <FaCloudSun className="text-warning" />
              <span>
                Epic<span className="text-info">Meteo</span>
              </span>
            </span>
          </Col>

          <Col xs={12} md={4}>
            <SearchBar onSearch={onSearch} />
          </Col>

          <Col
            xs={12}
            md={4}
            className="d-flex justify-content-start justify-content-md-end"
          >
            <MyNav
              favorites={favorites}
              onSelectCity={onSelectCity}
              theme={theme}
              onToggleTheme={onToggleTheme}
            />
          </Col>
        </Row>
      </Container>
    </header>
  );
}

export default MyHeader;