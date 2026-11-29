import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  updateDoc,
} from "firebase/firestore";
import { db, requireFirebase } from "../firebase/config";

const productsCollection = () => collection(db, "products");

export async function getProducts() {
  requireFirebase();
  const snapshot = await getDocs(productsCollection());
  return snapshot.docs.map((productDoc) => ({ id: productDoc.id, ...productDoc.data() }));
}

export async function getProduct(id) {
  requireFirebase();
  const snapshot = await getDoc(doc(db, "products", id));
  return snapshot.exists() ? { id: snapshot.id, ...snapshot.data() } : null;
}

export async function addProduct(product) {
  requireFirebase();
  return addDoc(productsCollection(), product);
}

export async function updateProduct(id, product) {
  requireFirebase();
  await updateDoc(doc(db, "products", id), product);
}

export async function deleteProduct(id) {
  requireFirebase();
  await deleteDoc(doc(db, "products", id));
}

export function firebaseError(error) {
  const messages = {
    "permission-denied": "No tenés permisos para realizar esta acción.",
    "unavailable": "El servicio no está disponible. Probá de nuevo en unos minutos.",
    "not-found": "No encontramos el producto solicitado.",
    "auth/invalid-credential": "El email o la contraseña no son correctos.",
    "auth/email-already-in-use": "Ya existe una cuenta registrada con ese email.",
    "auth/weak-password": "La contraseña debe tener al menos 6 caracteres.",
    "auth/invalid-email": "Ingresá un email válido.",
    "auth/network-request-failed": "No pudimos conectar con el servicio. Revisá tu conexión.",
  };
  return messages[error?.code] || error?.message || "Ocurrió un error inesperado. Intentá nuevamente.";
}
