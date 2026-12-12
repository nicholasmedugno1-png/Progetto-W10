import { Navbar, Nav, NavDropdown, Badge, Button } from "react-bootstrap";
import { FaSun, FaMoon, FaBars } from "react-icons/fa";
import { Link } from "react-router";

function MyNav({
  favorites = [],
  onSelectCity,
  theme = "dark",
  onToggleTheme,
}) {
  const isDark = theme === "dark";

  return (
    <Navbar expand="md" data-bs-theme={theme} className="p-0">
      <Navbar.Toggle
        aria-controls="main-weather-nav"
        className={`myToggle ${
          isDark ? "text-light border-light" : "text-dark border-dark"
        }`}
      >
        <FaBars size={18} />
      </Navbar.Toggle>

      <Navbar.Collapse id="main-weather-nav">
        <Nav className="align-items-md-center gap-2 pt-2 pt-md-0">
          <Nav.Link as={Link} to="/" className="text-light">
            Home
          </Nav.Link>

          <NavDropdown
            align="end"
            menuVariant={isDark ? "dark" : undefined}
            title={
              <span className="text-light">
                Preferiti{" "}
                <Badge pill className="fav-badge ms-1">
                  {favorites.length}
                </Badge>
              </span>
            }
          >
            {favorites.length === 0 ? (
              <NavDropdown.Item disabled>Nessuna città salvata</NavDropdown.Item>
            ) : (
              favorites.map((cityName) => (
                <NavDropdown.Item
                  key={cityName}
                  onClick={() => onSelectCity?.(cityName)}
                >
                  {cityName}
                </NavDropdown.Item>
              ))
            )}
          </NavDropdown>

          <Button
            type="button"
            variant={isDark ? "outline-warning" : "outline-secondary"}
            onClick={onToggleTheme}
            aria-label={isDark ? "Attiva tema chiaro" : "Attiva tema scuro"}
            title={isDark ? "Tema chiaro" : "Tema scuro"}
            className="d-inline-flex align-items-center justify-content-center w-auto align-self-start align-self-md-center"
          >
            {isDark ? <FaSun size={16} /> : <FaMoon size={16} />}
          </Button>
        </Nav>
      </Navbar.Collapse>
    </Navbar>
  );
}

export default MyNav;