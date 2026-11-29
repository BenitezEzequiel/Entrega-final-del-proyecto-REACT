import { Link } from "react-router-dom";
import { Button } from "react-bootstrap";
import { FaUserCircle } from "react-icons/fa";
import SEO from "../components/SEO";
import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user, isAdmin } = useAuth();
  return <><SEO title="Mi perfil | HardStore" /><section className="standard-page"><div className="page-heading"><span className="eyebrow">TU CUENTA</span><h1>Mi perfil</h1></div><div className="profile-card"><FaUserCircle /><div><h2>{user.displayName || "Cliente HardStore"}</h2><p>{user.email}</p><small>Cuenta creada el {new Date(user.metadata.creationTime).toLocaleDateString("es-AR")}</small></div></div><div className="profile-links"><Button as={Link} to="/mis-compras" variant="outline-light">Ver mis compras</Button>{isAdmin && <Button as={Link} to="/admin" className="button-primary">Panel de administración</Button>}</div></section></>;
}
