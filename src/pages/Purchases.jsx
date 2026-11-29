import { Alert } from "react-bootstrap";
import SEO from "../components/SEO";
import { useAuth } from "../context/AuthContext";

export default function Purchases() {
  const { user } = useAuth();
  return <><SEO title="Mis compras | HardStore" /><section className="standard-page"><div className="page-heading"><span className="eyebrow">TU HISTORIAL</span><h1>Mis compras</h1></div><Alert variant="info">Tu cuenta ({user.email}) todavía no tiene compras registradas. Cuando se habilite el checkout, vas a ver tus pedidos acá.</Alert></section></>;
}
