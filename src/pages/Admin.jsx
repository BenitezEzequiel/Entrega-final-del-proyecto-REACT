import { useState } from "react";
import { Alert, Button, Spinner, Table } from "react-bootstrap";
import { FaEdit, FaPlus, FaTrash } from "react-icons/fa";
import SEO from "../components/SEO";
import ProductForm from "../components/ProductForm";
import ConfirmModal from "../components/ConfirmModal";
import useProducts from "../hooks/useProducts";
import { addProduct, deleteProduct, firebaseError, updateProduct } from "../services/products";
import { useAuth } from "../context/AuthContext";
import { formatPrice, formatUsdPrice } from "../utils/format";
import { getProductImage } from "../utils/productImage";

export default function Admin() {
  const { products, loading, error, refresh } = useProducts();
  const { isAdmin } = useAuth();
  const [editing, setEditing] = useState(null);
  const [creating, setCreating] = useState(false);
  const [deleting, setDeleting] = useState(null);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");

  if (!isAdmin) return <><SEO title="Acceso restringido | HardStore" /><section className="standard-page"><Alert variant="warning">Esta cuenta no tiene permisos de administración. Contactá al responsable de HardStore.</Alert></section></>;

  async function saveProduct(product) {
    if (editing) await updateProduct(editing.id, product);
    else await addProduct(product);
    setEditing(null);
    setCreating(false);
    setNotice(editing ? "Producto actualizado correctamente." : "Producto creado correctamente.");
    await refresh();
  }

  async function confirmDelete() {
    setBusy(true);
    setNotice("");
    try {
      await deleteProduct(deleting.id);
      setDeleting(null);
      setNotice("Producto eliminado correctamente.");
      await refresh();
    } catch (deleteError) {
      setNotice(firebaseError(deleteError));
      setDeleting(null);
    } finally {
      setBusy(false);
    }
  }

  return <><SEO title="Administración | HardStore" /><section className="admin-page"><div className="section-heading"><div><span className="eyebrow">GESTIÓN DE CATÁLOGO</span><h1>Panel administrador</h1></div><Button className="button-primary" onClick={() => { setEditing(null); setCreating(true); }}><FaPlus /> Nuevo producto</Button></div>
    {notice && <Alert variant={notice.includes("error") || notice.includes("permisos") ? "danger" : "success"} onClose={() => setNotice("")} dismissible>{notice}</Alert>}
    {(creating || editing) && <div className="admin-form-panel"><h2>{editing ? "Editar producto" : "Nuevo producto"}</h2><ProductForm key={editing?.id || "new"} initialProduct={editing || undefined} onSubmit={saveProduct} onCancel={() => { setCreating(false); setEditing(null); }} /></div>}
    {loading ? <div className="loading-state"><Spinner animation="border" /><span>Cargando catálogo...</span></div> : error ? <Alert variant="danger">{error}</Alert> : <div className="admin-table-wrap"><Table responsive className="admin-table"><thead><tr><th>Producto</th><th>Categoría</th><th>Precio (ARS / USD)</th><th>Stock</th><th>Acciones</th></tr></thead><tbody>{products.map((product) => <tr key={product.id}><td><div className="admin-product"><img src={getProductImage(product.imagen)} alt="" /><span><strong>{product.nombre}</strong><small>{product.marca}</small></span></div></td><td>{product.categoria}</td><td>{formatPrice(product.precio)}<small>{formatUsdPrice(product.precioUSD)}</small></td><td>{product.stock}</td><td><Button variant="link" aria-label={`Editar ${product.nombre}`} onClick={() => { setCreating(false); setEditing(product); }}><FaEdit /></Button><Button variant="link" className="text-danger" aria-label={`Eliminar ${product.nombre}`} onClick={() => setDeleting(product)}><FaTrash /></Button></td></tr>)}</tbody></Table>{!products.length && <p className="empty-state">Todavía no hay productos. Creá el primero para comenzar.</p>}</div>}
    <ConfirmModal show={Boolean(deleting)} message="¿Está seguro de eliminar este producto?" onCancel={() => setDeleting(null)} onConfirm={confirmDelete} loading={busy} />
  </section></>;
}
