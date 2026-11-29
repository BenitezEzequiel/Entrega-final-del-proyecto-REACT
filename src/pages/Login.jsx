import { useState } from "react";
import { Alert, Button, Form } from "react-bootstrap";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import SEO from "../components/SEO";
import { useAuth } from "../context/AuthContext";
import { firebaseError } from "../services/products";

export default function Login() {
  const { user, signIn } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  if (user) return <Navigate to={location.state?.from?.pathname || "/perfil"} replace />;

  async function submit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      await signIn(email, password);
      navigate(location.state?.from?.pathname || "/perfil", { replace: true });
    } catch (loginError) {
      setError(firebaseError(loginError));
    } finally {
      setLoading(false);
    }
  }

  return <><SEO title="Ingresar | HardStore" /><section className="auth-page"><div className="auth-panel"><span className="eyebrow">QUÉ BUENO VERTE</span><h1>Ingresá a tu cuenta</h1><p>Accedé a tus compras y datos de perfil.</p>{error && <Alert variant="danger">{error}</Alert>}<Form onSubmit={submit}><Form.Group className="mb-3"><Form.Label>Email</Form.Label><Form.Control type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} /></Form.Group><Form.Group className="mb-4"><Form.Label>Contraseña</Form.Label><Form.Control type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} /></Form.Group><Button className="button-primary w-100" type="submit" disabled={loading}>{loading ? "Ingresando..." : "Ingresar"}</Button></Form><p className="auth-switch">¿Todavía no tenés cuenta? <Link to="/registro">Registrate</Link></p></div></section></>;
}
