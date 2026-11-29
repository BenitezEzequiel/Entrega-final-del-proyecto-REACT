import { useState } from "react";
import { Alert, Button, Form } from "react-bootstrap";
import { Link, Navigate, useNavigate } from "react-router-dom";
import SEO from "../components/SEO";
import { useAuth } from "../context/AuthContext";
import { firebaseError } from "../services/products";

export default function Register() {
  const { user, register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  if (user) return <Navigate to="/perfil" replace />;
  async function submit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      await register(form.name, form.email, form.password);
      navigate("/perfil", { replace: true });
    } catch (registrationError) {
      setError(firebaseError(registrationError));
    } finally {
      setLoading(false);
    }
  }
  return <><SEO title="Crear cuenta | HardStore" /><section className="auth-page"><div className="auth-panel"><span className="eyebrow">SUMATE A HARDSTORE</span><h1>Creá tu cuenta</h1><p>Guardá tus datos y seguí tus compras fácilmente.</p>{error && <Alert variant="danger">{error}</Alert>}<Form onSubmit={submit}><Form.Group className="mb-3"><Form.Label>Nombre</Form.Label><Form.Control required autoComplete="name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} /></Form.Group><Form.Group className="mb-3"><Form.Label>Email</Form.Label><Form.Control type="email" required autoComplete="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} /></Form.Group><Form.Group className="mb-4"><Form.Label>Contraseña</Form.Label><Form.Control type="password" minLength={6} required autoComplete="new-password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} /></Form.Group><Button className="button-primary w-100" type="submit" disabled={loading}>{loading ? "Creando cuenta..." : "Crear cuenta"}</Button></Form><p className="auth-switch">¿Ya tenés cuenta? <Link to="/login">Ingresá</Link></p></div></section></>;
}
