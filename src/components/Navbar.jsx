import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Button, Container, Nav, Navbar as BootstrapNavbar, Offcanvas } from "react-bootstrap";
import { FaShoppingCart, FaUser } from "react-icons/fa";
import hardstoreMark from "../assets/hardstore-mark.svg";
import { useAuth } from "../context/AuthContext";
import { useCarrito } from "../context/CarritoContext";

export default function Navbar() {
  const [show, setShow] = useState(false);
  const { user, signOut } = useAuth();
  const { itemCount } = useCarrito();
  const navigate = useNavigate();

  async function handleSignOut() {
    await signOut();
    setShow(false);
    navigate("/");
  }

  return (
    <BootstrapNavbar expand="lg" className="site-navbar" variant="dark">
      <Container>
        <BootstrapNavbar.Brand as={Link} to="/" className="brand">
          <img src={hardstoreMark} alt="" className="brand-mark" /> HARD<span>STORE</span>
        </BootstrapNavbar.Brand>
        <BootstrapNavbar.Toggle aria-controls="hardstore-navigation" onClick={() => setShow(true)} />
        <BootstrapNavbar.Offcanvas id="hardstore-navigation" placement="end" show={show} onHide={() => setShow(false)} className="nav-drawer">
          <Offcanvas.Header closeButton closeVariant="white">
            <Offcanvas.Title>HARDSTORE</Offcanvas.Title>
          </Offcanvas.Header>
          <Offcanvas.Body>
            <Nav className="ms-auto align-items-lg-center gap-lg-3">
              <Nav.Link as={NavLink} to="/productos" onClick={() => setShow(false)}>Productos</Nav.Link>
              <Nav.Link as={NavLink} to="/categorias/SSD%20NVMe" onClick={() => setShow(false)}>SSD NVMe</Nav.Link>
              {user && <Nav.Link as={NavLink} to="/mis-compras" onClick={() => setShow(false)}>Mis compras</Nav.Link>}
              <Nav.Link as={Link} to="/carrito" onClick={() => setShow(false)} className="cart-link"><FaShoppingCart /> Carrito <span className="cart-count">{itemCount}</span></Nav.Link>
              {user ? (
                <>
                  <Nav.Link as={Link} to="/perfil" onClick={() => setShow(false)}><FaUser /> Mi perfil</Nav.Link>
                  <Button variant="outline-light" size="sm" onClick={handleSignOut}>Salir</Button>
                </>
              ) : (
                <Button as={Link} to="/login" variant="light" size="sm" onClick={() => setShow(false)}>Ingresar</Button>
              )}
            </Nav>
          </Offcanvas.Body>
        </BootstrapNavbar.Offcanvas>
      </Container>
    </BootstrapNavbar>
  );
}
