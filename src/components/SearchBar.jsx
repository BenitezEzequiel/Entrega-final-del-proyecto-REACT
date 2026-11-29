import { Form } from "react-bootstrap";
import { FaSearch } from "react-icons/fa";
import styled from "styled-components";

const SearchFrame = styled.div.attrs({ className: "search-bar" })`
  transition: border-color 160ms ease;

  &:focus-within {
    border-color: #4ca8ed;
  }
`;

export default function SearchBar({ value, onChange, placeholder = "Buscar por nombre, marca o categoría..." }) {
  return (
    <SearchFrame>
      <FaSearch aria-hidden="true" />
      <Form.Control aria-label="Buscar productos" type="search" value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} />
      <span className="search-shortcut">BUSCAR</span>
    </SearchFrame>
  );
}
