import { Link } from "react-router-dom";
import { FaPlane, FaShieldAlt, FaTruck } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-highlights">
          <span><FaPlane /> Retiro en aeropuerto de Ezeiza</span>
          <span><FaShieldAlt /> Compra segura</span>
          <span><FaTruck /> Envíos a todo el país</span>
        </div>
        <div className="footer-bottom">
          <Link to="/" className="footer-brand">HARD<span>STORE</span></Link>
          <small>© {new Date().getFullYear()} HardStore · Tecnología para guardar lo importante.</small>
          <Link to="/productos">Explorar productos</Link>
        </div>
      </div>
    </footer>
  );
}
