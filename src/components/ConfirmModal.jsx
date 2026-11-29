import { Button, Modal, Spinner } from "react-bootstrap";

export default function ConfirmModal({ show, title = "Confirmar acción", message, onCancel, onConfirm, loading }) {
  return (
    <Modal show={show} onHide={onCancel} centered>
      <Modal.Header closeButton><Modal.Title>{title}</Modal.Title></Modal.Header>
      <Modal.Body>{message}</Modal.Body>
      <Modal.Footer>
        <Button variant="outline-secondary" onClick={onCancel} disabled={loading}>Cancelar</Button>
        <Button variant="danger" onClick={onConfirm} disabled={loading}>{loading ? <><Spinner size="sm" /> Eliminando...</> : "Eliminar"}</Button>
      </Modal.Footer>
    </Modal>
  );
}
