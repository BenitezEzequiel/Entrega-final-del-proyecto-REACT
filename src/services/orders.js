import {
  addDoc,
  collection,
  getDocs,
  query,
  serverTimestamp,
  where,
} from "firebase/firestore";
import { db, requireFirebase } from "../firebase/config";

export async function createOrder(user, items, total) {
  requireFirebase();
  return addDoc(collection(db, "orders"), {
    userId: user.uid,
    userEmail: user.email,
    items: items.map(({ product, quantity }) => ({
      productId: product.id,
      nombre: product.nombre,
      precio: product.precio,
      quantity,
      subtotal: product.precio * quantity,
    })),
    total,
    status: "pendiente",
    createdAt: serverTimestamp(),
  });
}

export async function getUserOrders(userId) {
  requireFirebase();
  const snapshot = await getDocs(
    query(collection(db, "orders"), where("userId", "==", userId)),
  );
  return snapshot.docs
    .map((orderDoc) => ({ id: orderDoc.id, ...orderDoc.data() }))
    .sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));
}
