import { useEffect, useState } from "react";
import { Alert, Card, Spinner } from "react-bootstrap";
import SEO from "../components/SEO";
import { useAuth } from "../context/AuthContext";
import { getUserOrders } from "../services/orders";
import { formatPrice, formatUsdPrice } from "../utils/format";

export default function Purchases() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getUserOrders(user.uid)
      .then(setOrders)
      .catch((requestError) => setError(requestError.message))
      .finally(() => setLoading(false));
  }, [user.uid]);

  return (
    <>
      <SEO title="Mis compras | HardStore" />
      <section className="standard-page">
        <div className="page-heading"><span className="eyebrow">TU HISTORIAL</span><h1>Mis compras</h1></div>
        {loading ? (
          <div className="text-center py-5"><Spinner animation="border" /></div>
        ) : error ? (
          <Alert variant="danger">{error}</Alert>
        ) : !orders.length ? (
          <Alert variant="info">Tu cuenta ({user.email}) todavía no tiene compras registradas.</Alert>
        ) : (
          <div className="d-grid gap-3">
            {orders.map((order) => (
              <Card key={order.id}>
                <Card.Header className="d-flex justify-content-between">
                  <strong>Pedido #{order.id.slice(0, 8)}</strong>
                  <span className="text-capitalize">{order.status}</span>
                </Card.Header>
                <Card.Body>
                  {order.items.map((item) => (
                    <div className="d-flex justify-content-between" key={item.productId}>
                      <span>{item.nombre} × {item.quantity}</span>
                      <strong>{formatPrice(item.subtotal)}<small>{formatUsdPrice(item.subtotalUSD)}</small></strong>
                    </div>
                  ))}
                  <hr />
                  <div className="d-flex justify-content-between">
                    <strong>Total</strong>
                    <strong>{formatPrice(order.total)}<small>{formatUsdPrice(order.totalUSD)}</small></strong>
                  </div>
                </Card.Body>
              </Card>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
