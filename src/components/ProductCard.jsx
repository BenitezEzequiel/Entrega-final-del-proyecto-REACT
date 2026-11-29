import { Link } from "react-router-dom";
import { Button, Card } from "react-bootstrap";
import { FaArrowRight, FaShoppingCart } from "react-icons/fa";
import { useCarrito } from "../context/CarritoContext";

const formatPrice = (price) => new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 }).format(price || 0);

export default function ProductCard({ product }) {
  const { addItem } = useCarrito();
  const image = product.imagen || "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=800&q=80";

  return (
    <Card className="product-card h-100">
      <Link to={`/producto/${product.id}`} className="product-image-wrap">
        <img src={image} alt={product.nombre} loading="lazy" />
        <span className="product-category">{product.categoria}</span>
      </Link>
      <Card.Body>
        <span className="product-brand">{product.marca}</span>
        <Card.Title as={Link} to={`/producto/${product.id}`} className="product-title">{product.nombre}</Card.Title>
        <div className="product-specs">
          {product.capacidad && <span>{product.capacidad}</span>}
          {product.velocidadLectura && <span>Lectura {product.velocidadLectura}</span>}
        </div>
        <div className="product-card-bottom">
          <strong>{formatPrice(product.precio)}</strong>
          <Button aria-label={`Agregar ${product.nombre} al carrito`} className="add-cart-button" disabled={!product.stock} onClick={() => addItem(product)}>
            <FaShoppingCart />
          </Button>
        </div>
        <div className="product-stock">{product.stock > 0 ? `${product.stock} disponibles` : "Sin stock"} <Link to={`/producto/${product.id}`} aria-label={`Ver ${product.nombre}`}><FaArrowRight /></Link></div>
      </Card.Body>
    </Card>
  );
}
