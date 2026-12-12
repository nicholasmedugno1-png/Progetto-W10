import { useState } from "react";
import { Form, Button, InputGroup } from "react-bootstrap";
import { FaSearch } from "react-icons/fa";

function SearchBar({ onSearch }) {
  const [inputUser, setInputUser] = useState("");
  const inputUserTrim = inputUser.trim();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputUserTrim) return;
    onSearch?.(inputUserTrim);
    setInputUser("");
  };

  return (
    <Form onSubmit={handleSubmit} className="w-100">
      <InputGroup>
        <Form.Control
        className="MySearch"
          type="search"
          placeholder="Cerca una città"
          value={inputUser}
          onChange={(e) => setInputUser(e.target.value)}
          aria-label="Cerca una città"
        />
        <Button type="submit" className="btnSearch" disabled={!inputUserTrim}>
          <FaSearch />
        </Button>
      </InputGroup>
    </Form>
  );
}

export default SearchBar;