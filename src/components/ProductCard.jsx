import { Link } from "react-router-dom";
import { Button, Card } from "react-bootstrap";
import { FaArrowRight, FaShoppingCart } from "react-icons/fa";
import { useCarrito } from "../context/CarritoContext";
import { formatPrice, formatUsdPrice } from "../utils/format";
import { getProductImage } from "../utils/productImage";

export default function ProductCard({ product }) {
  const { addItem } = useCarrito();

  return (
    <Card className="product-card h-100">
      <Link to={`/producto/${product.id}`} className="product-image-wrap">
        <img src={getProductImage(product.imagen)} alt={product.nombre} loading="lazy" />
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
          <div className="product-prices">
            <strong>{formatPrice(product.precio)}</strong>
            <small>{formatUsdPrice(product.precioUSD)}</small>
          </div>
          <Button aria-label={`Agregar ${product.nombre} al carrito`} className="add-cart-button" disabled={!product.stock} onClick={() => addItem(product)}>
            <FaShoppingCart />
          </Button>
        </div>
        <div className="product-stock">{product.stock > 0 ? `${product.stock} disponibles` : "Sin stock"} <Link to={`/producto/${product.id}`} aria-label={`Ver ${product.nombre}`}><FaArrowRight /></Link></div>
      </Card.Body>
    </Card>
  );
}
