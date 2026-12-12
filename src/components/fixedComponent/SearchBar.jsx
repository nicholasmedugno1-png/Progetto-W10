import { useState } from "react";
import { Form, Button, InputGroup } from "react-bootstrap";
import { FaSearch } from "react-icons/fa";

function SearchBar({ onSearch }) {
  const [city, setCity] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanedCity = city.trim();
    if (!cleanedCity) return;
    onSearch?.(cleanedCity);
    setCity("");
  };

  return (
    <Form onSubmit={handleSubmit} className="w-100">
      <InputGroup>
        <Form.Control
        className="MySearch"
          type="search"
          placeholder="Cerca una città"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          aria-label="Cerca una città"
        />
        <Button type="submit" className="btnSearch" disabled={!city.trim()}>
          <FaSearch />
        </Button>
      </InputGroup>
    </Form>
  );
}

export default SearchBar;