import { useState } from "react";
import { Alert, Button, Form, Row, Col } from "react-bootstrap";
import { firebaseError } from "../services/products";
import { isValidProductImage } from "../utils/productImage";

const categories = ["Discos HDD", "SSD SATA", "SSD NVMe", "Discos Externos", "Accesorios"];
const emptyProduct = { nombre: "", marca: "", categoria: categories[0], descripcion: "", precio: "", precioUSD: "", stock: "", imagen: "", capacidad: "", velocidadLectura: "", velocidadEscritura: "" };

export default function ProductForm({ initialProduct, onSubmit, onCancel }) {
  const [form, setForm] = useState({ ...emptyProduct, ...initialProduct });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    const payload = { ...form, precio: Number(form.precio), precioUSD: Number(form.precioUSD), stock: Number(form.stock) };
    delete payload.id;
    if (!payload.nombre.trim() || !payload.marca.trim()) return setError("Completá el nombre y la marca del producto.");
    if (!Number.isFinite(payload.precio) || payload.precio <= 0) return setError("El precio debe ser mayor que cero.");
    if (!Number.isFinite(payload.precioUSD) || payload.precioUSD <= 0) return setError("El precio en dólares debe ser mayor que cero.");
    if (!Number.isInteger(payload.stock) || payload.stock < 0) return setError("El stock debe ser un número entero igual o mayor a cero.");
    if (!isValidProductImage(payload.imagen.trim())) return setError("Ingresá una URL de imagen válida o uno de los recursos asset:hdd, asset:nvme o asset:portable.");
    payload.imagen = payload.imagen.trim();
    setSaving(true);
    try {
      await onSubmit(payload);
    } catch (submitError) {
      setError(firebaseError(submitError));
    } finally {
      setSaving(false);
    }
  }

  function change(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  return (
    <Form onSubmit={handleSubmit} className="admin-form">
      {error && <Alert variant="danger">{error}</Alert>}
      <Row className="g-3">
        <Col md={6}><Form.Group><Form.Label>Nombre *</Form.Label><Form.Control required name="nombre" value={form.nombre} onChange={change} /></Form.Group></Col>
        <Col md={6}><Form.Group><Form.Label>Marca *</Form.Label><Form.Control required name="marca" value={form.marca} onChange={change} /></Form.Group></Col>
        <Col md={6}><Form.Group><Form.Label>Categoría *</Form.Label><Form.Select name="categoria" value={form.categoria} onChange={change}>{categories.map((category) => <option key={category}>{category}</option>)}</Form.Select></Form.Group></Col>
        <Col md={3}><Form.Group><Form.Label>Precio (ARS) *</Form.Label><Form.Control required type="number" min="0.01" step="0.01" name="precio" value={form.precio} onChange={change} /></Form.Group></Col>
        <Col md={3}><Form.Group><Form.Label>Precio (USD) *</Form.Label><Form.Control required type="number" min="0.01" step="0.01" name="precioUSD" value={form.precioUSD} onChange={change} /></Form.Group></Col>
        <Col md={3}><Form.Group><Form.Label>Stock *</Form.Label><Form.Control required type="number" min="0" step="1" name="stock" value={form.stock} onChange={change} /></Form.Group></Col>
        <Col md={6}><Form.Group><Form.Label>Imagen (URL o asset:hdd, asset:nvme, asset:portable) *</Form.Label><Form.Control required name="imagen" value={form.imagen} onChange={change} /></Form.Group></Col>
        <Col md={6}><Form.Group><Form.Label>Capacidad</Form.Label><Form.Control name="capacidad" placeholder="1TB" value={form.capacidad} onChange={change} /></Form.Group></Col>
        <Col md={6}><Form.Group><Form.Label>Velocidad de lectura</Form.Label><Form.Control name="velocidadLectura" placeholder="7.450 MB/s" value={form.velocidadLectura} onChange={change} /></Form.Group></Col>
        <Col md={6}><Form.Group><Form.Label>Velocidad de escritura</Form.Label><Form.Control name="velocidadEscritura" placeholder="6.900 MB/s" value={form.velocidadEscritura} onChange={change} /></Form.Group></Col>
        <Col xs={12}><Form.Group><Form.Label>Descripción</Form.Label><Form.Control as="textarea" rows={3} name="descripcion" value={form.descripcion} onChange={change} /></Form.Group></Col>
      </Row>
      <div className="d-flex gap-2 mt-4"><Button type="submit" className="button-primary" disabled={saving}>{saving ? "Guardando..." : initialProduct ? "Guardar cambios" : "Crear producto"}</Button><Button type="button" variant="outline-secondary" onClick={onCancel} disabled={saving}>Cancelar</Button></div>
    </Form>
  );
}
