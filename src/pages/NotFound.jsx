import { Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";

export default function NotFound() {
  return <><SEO title="Página no encontrada | HardStore" /><section className="not-found"><span>404</span><h1>Este destino no existe</h1><p>La página que buscás no está disponible.</p><Button as={Link} to="/" className="button-primary">Volver al inicio</Button></section></>;
}
