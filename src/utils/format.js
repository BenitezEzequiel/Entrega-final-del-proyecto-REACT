export const formatPrice = (price) => new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 }).format(Number(price) || 0);

export const formatUsdPrice = (price) => {
  const amount = Number(price);
  if (!Number.isFinite(amount) || amount <= 0) return "USD no disponible";
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
};
