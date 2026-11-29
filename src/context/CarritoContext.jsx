import { createContext, useContext, useEffect, useMemo, useState } from "react";

const CarritoContext = createContext(null);
const STORAGE_KEY = "hardstore-cart";

function readCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export function CarritoProvider({ children }) {
  const [items, setItems] = useState(readCart);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const value = useMemo(() => {
    const subtotal = items.reduce((sum, item) => sum + item.product.precio * item.quantity, 0);
    const subtotalUSD = items.every((item) => Number(item.product.precioUSD) > 0)
      ? items.reduce((sum, item) => sum + item.product.precioUSD * item.quantity, 0)
      : null;
    return {
      items,
      itemCount: items.reduce((sum, item) => sum + item.quantity, 0),
      subtotal,
      total: subtotal,
      subtotalUSD,
      totalUSD: subtotalUSD,
      addItem(product, quantity = 1) {
        setItems((current) => {
          const found = current.find((item) => item.product.id === product.id);
          const nextQuantity = (found?.quantity || 0) + quantity;
          if (nextQuantity > product.stock) return current;
          return found
            ? current.map((item) => item.product.id === product.id ? { ...item, quantity: nextQuantity } : item)
            : [...current, { product, quantity }];
        });
      },
      removeItem(id) {
        setItems((current) => current.filter((item) => item.product.id !== id));
      },
      updateQuantity(id, quantity) {
        setItems((current) => current.flatMap((item) => {
          if (item.product.id !== id) return [item];
          if (quantity < 1) return [];
          return [{ ...item, quantity: Math.min(quantity, item.product.stock) }];
        }));
      },
      clearCart() {
        setItems([]);
      },
    };
  }, [items]);

  return <CarritoContext.Provider value={value}>{children}</CarritoContext.Provider>;
}

export function useCarrito() {
  const context = useContext(CarritoContext);
  if (!context) throw new Error("useCarrito debe usarse dentro de CarritoProvider.");
  return context;
}
