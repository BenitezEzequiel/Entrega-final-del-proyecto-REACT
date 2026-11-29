import { Alert, Col, Row, Spinner } from "react-bootstrap";
import ProductCard from "./ProductCard";

export default function ProductGrid({ products, loading, error }) {
  if (loading) return <div className="loading-state"><Spinner animation="border" /><span>Cargando productos...</span></div>;
  if (error) return <Alert variant="warning" className="friendly-alert">{error}</Alert>;
  if (!products.length) return <div className="empty-state"><h3>No encontramos productos</h3><p>Probá con otra búsqueda o volvé más tarde.</p></div>;
  return <Row className="g-4">{products.map((product) => <Col key={product.id} xs={12} sm={6} lg={3}><ProductCard product={product} /></Col>)}</Row>;
}
