import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Alert, Button, Form, Spinner } from "react-bootstrap";
import { FaTrash } from "react-icons/fa";
import SEO from "../components/SEO";
import { useCarrito } from "../context/CarritoContext";
import { useAuth } from "../context/AuthContext";
import { createOrder } from "../services/orders";
import { formatPrice, formatUsdPrice } from "../utils/format";
import { getProductImage } from "../utils/productImage";

export default function Cart() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { items, subtotal, total, subtotalUSD, totalUSD, updateQuantity, removeItem, clearCart } = useCarrito();
  const [placingOrder, setPlacingOrder] = useState(false);
  const [error, setError] = useState("");

  async function handleCheckout() {
    if (!user) {
      navigate("/login", { state: { from: "/carrito" } });
      return;
    }

    setPlacingOrder(true);
    setError("");
    try {
      await createOrder(user, items, total);
      clearCart();
      navigate("/mis-compras");
    } catch (checkoutError) {
      setError(checkoutError.message || "No pudimos registrar la compra.");
    } finally {
      setPlacingOrder(false);
    }
  }

  return (
    <>
      <SEO title="Carrito de compras | HardStore" />
      <section className="standard-page"><div className="page-heading"><span className="eyebrow">TU SELECCIÓN</span><h1>Carrito</h1></div>
        {!items.length ? <div className="empty-state"><h2>Tu carrito está esperando</h2><p>Sumá tus favoritos y preparate para viajar.</p><Button as={Link} to="/productos" className="button-primary">Explorar productos</Button></div> : (
          <div className="cart-layout"><div className="cart-items">{items.map(({ product, quantity }) => <div className="cart-item" key={product.id}><img src={getProductImage(product.imagen)} alt="" /><div className="cart-item-info"><Link to={`/producto/${product.id}`}>{product.nombre}</Link><span>{product.marca} · {formatPrice(product.precio)} · {formatUsdPrice(product.precioUSD)}</span></div><Form.Control aria-label={`Cantidad de ${product.nombre}`} type="number" min="1" max={product.stock} value={quantity} onChange={(event) => updateQuantity(product.id, Number(event.target.value))} /><strong>{formatPrice(product.precio * quantity)}<small>{formatUsdPrice(Number(product.precioUSD) * quantity)}</small></strong><Button variant="link" aria-label={`Eliminar ${product.nombre}`} onClick={() => removeItem(product.id)}><FaTrash /></Button></div>)}<Button variant="link" className="clear-cart" onClick={clearCart}>Vaciar carrito</Button></div>
            <aside className="cart-summary"><h2>Resumen</h2><div><span>Subtotal</span><strong>{formatPrice(subtotal)}<small>{formatUsdPrice(subtotalUSD)}</small></strong></div><div><span>Envío</span><span>A coordinar</span></div><hr /><div className="summary-total"><span>Total</span><strong>{formatPrice(total)}<small>{formatUsdPrice(totalUSD)}</small></strong></div>{error && <Alert variant="danger">{error}</Alert>}<Button className="button-primary w-100" onClick={handleCheckout} disabled={placingOrder}>{placingOrder ? <><Spinner animation="border" size="sm" className="me-2" />Procesando</> : "Confirmar compra"}</Button><small>El pedido queda registrado en tu cuenta.</small></aside></div>
        )}
      </section>
    </>
  );
}
