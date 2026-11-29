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
  const includesUSDPrices = items.every(({ product }) => Number(product.precioUSD) > 0);
  const totalUSD = includesUSDPrices
    ? items.reduce((sum, { product, quantity }) => sum + product.precioUSD * quantity, 0)
    : null;
  return addDoc(collection(db, "orders"), {
    userId: user.uid,
    userEmail: user.email,
    items: items.map(({ product, quantity }) => ({
      productId: product.id,
      nombre: product.nombre,
      precio: product.precio,
      precioUSD: Number(product.precioUSD) || null,
      quantity,
      subtotal: product.precio * quantity,
      subtotalUSD: Number(product.precioUSD) > 0 ? product.precioUSD * quantity : null,
    })),
    total,
    totalUSD,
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
