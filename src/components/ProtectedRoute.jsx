import { Navigate, Outlet, useLocation } from "react-router-dom";
import { Spinner } from "react-bootstrap";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute() {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <div className="loading-state"><Spinner animation="border" role="status" /><span>Cargando tu sesión...</span></div>;
  }
  return user ? <Outlet /> : <Navigate to="/login" replace state={{ from: location }} />;
}
