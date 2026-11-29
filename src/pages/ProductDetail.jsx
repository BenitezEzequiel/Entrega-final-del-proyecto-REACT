import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Alert, Button, Col, Row, Spinner } from "react-bootstrap";
import { FaArrowLeft, FaShoppingCart } from "react-icons/fa";
import SEO from "../components/SEO";
import { useCarrito } from "../context/CarritoContext";
import { firebaseError, getProduct } from "../services/products";
import { formatPrice, formatUsdPrice } from "../utils/format";
import { getProductImage } from "../utils/productImage";

export default function ProductDetail() {
  const { id } = useParams();
  const { addItem } = useCarrito();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");
    getProduct(id).then((result) => {
      if (active) setProduct(result);
    }).catch((requestError) => {
      if (active) setError(firebaseError(requestError));
    }).finally(() => {
      if (active) setLoading(false);
    });
    return () => { active = false; };
  }, [id]);

  if (loading) return <div className="loading-state"><Spinner animation="border" /><span>Cargando producto...</span></div>;
  if (error) return <Alert variant="warning" className="mt-5">{error}</Alert>;
  if (!product) return <div className="empty-state mt-5"><h2>Producto no encontrado</h2><Link to="/productos">Volver al catálogo</Link></div>;

  return (
    <>
      <SEO title={`${product.nombre} | HardStore`} description={product.descripcion || `${product.nombre} ${product.capacidad || ""} de ${product.marca}. Compralo en HardStore.`} />
      <section className="product-detail-page">
        <Link to="/productos" className="back-link"><FaArrowLeft /> Volver al catálogo</Link>
        <Row className="g-5 align-items-center mt-2">
          <Col lg={6}><div className="detail-image"><img src={getProductImage(product.imagen)} alt={product.nombre} /></div></Col>
          <Col lg={6}><span className="eyebrow">{product.categoria}</span><span className="detail-brand">{product.marca}</span><h1>{product.nombre}</h1><p className="detail-description">{product.descripcion}</p><div className="detail-specs">{[["Capacidad", product.capacidad], ["Lectura", product.velocidadLectura], ["Escritura", product.velocidadEscritura]].filter(([, value]) => value).map(([label, value]) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}</div><div className="detail-price">{formatPrice(product.precio)}<small>{formatUsdPrice(product.precioUSD)}</small></div>{product.fechaPrecio && product.cotizacionUSD && <p className="price-reference">Precios relevados {product.fechaPrecio}. USD convertido al vendedor BNA: {formatPrice(product.cotizacionUSD)} ({product.fechaCotizacionUSD}).</p>}{product.fuentePrecio && <a className="price-source" href={product.fuentePrecio} target="_blank" rel="noreferrer">Ver comercio de referencia</a>}<p className="stock-status">{product.stock > 0 ? `${product.stock} unidades disponibles` : "Sin stock"}</p><Button className="button-primary" disabled={!product.stock} onClick={() => addItem(product)}><FaShoppingCart /> Agregar al carrito</Button></Col>
        </Row>
      </section>
    </>
  );
}
