import { Link } from "react-router-dom";
import { Button, Form, Table } from "react-bootstrap";
import { FaTrash } from "react-icons/fa";
import SEO from "../components/SEO";
import { useCarrito } from "../context/CarritoContext";
import { formatPrice } from "../utils/format";

export default function Cart() {
  const { items, subtotal, total, updateQuantity, removeItem, clearCart } = useCarrito();
  return (
    <>
      <SEO title="Carrito de compras | HardStore" />
      <section className="standard-page"><div className="page-heading"><span className="eyebrow">TU SELECCIÓN</span><h1>Carrito</h1></div>
        {!items.length ? <div className="empty-state"><h2>Tu carrito está esperando</h2><p>Sumá tus favoritos y preparate para viajar.</p><Button as={Link} to="/productos" className="button-primary">Explorar productos</Button></div> : (
          <div className="cart-layout"><div className="cart-items">{items.map(({ product, quantity }) => <div className="cart-item" key={product.id}><img src={product.imagen} alt="" /><div className="cart-item-info"><Link to={`/producto/${product.id}`}>{product.nombre}</Link><span>{product.marca} · {formatPrice(product.precio)}</span></div><Form.Control aria-label={`Cantidad de ${product.nombre}`} type="number" min="1" max={product.stock} value={quantity} onChange={(event) => updateQuantity(product.id, Number(event.target.value))} /><strong>{formatPrice(product.precio * quantity)}</strong><Button variant="link" aria-label={`Eliminar ${product.nombre}`} onClick={() => removeItem(product.id)}><FaTrash /></Button></div>)}<Button variant="link" className="clear-cart" onClick={clearCart}>Vaciar carrito</Button></div>
            <aside className="cart-summary"><h2>Resumen</h2><div><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div><div><span>Envío</span><span>A coordinar</span></div><hr /><div className="summary-total"><span>Total</span><strong>{formatPrice(total)}</strong></div><Button as={Link} to="/login" className="button-primary w-100">Continuar compra</Button><small>La compra se coordina con nuestro equipo.</small></aside></div>
        )}
      </section>
    </>
  );
}
