import { Navigate, Outlet } from "react-router-dom";
import { authService } from "../services/authService";

function ProtectedRoute() {
  if (!authService.estaAutenticado()) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;