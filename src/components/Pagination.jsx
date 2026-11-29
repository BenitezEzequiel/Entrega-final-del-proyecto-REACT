import { Pagination as BootstrapPagination } from "react-bootstrap";

export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);
  return (
    <BootstrapPagination className="catalog-pagination">
      <BootstrapPagination.Prev disabled={page === 1} onClick={() => onChange(page - 1)}>Anterior</BootstrapPagination.Prev>
      {pages.map((number) => <BootstrapPagination.Item key={number} active={number === page} onClick={() => onChange(number)}>{number}</BootstrapPagination.Item>)}
      <BootstrapPagination.Next disabled={page === totalPages} onClick={() => onChange(page + 1)}>Siguiente</BootstrapPagination.Next>
    </BootstrapPagination>
  );
}
