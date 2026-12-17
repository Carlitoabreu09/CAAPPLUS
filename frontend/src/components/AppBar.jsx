import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { authService } from "../services/authService";

function AppBar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [menuAbierto, setMenuAbierto] = useState(false);

  const usuario = authService.getUsuario();

  function cerrarSesion() {
    setMenuAbierto(false);
    authService.logout();
    navigate("/", { replace: true });
  }

  const getLinkClass = (path) =>
    pathname === path
      ? "btn btn-light text-primary fw-semibold shadow-sm px-3 rounded-3"
      : "btn btn-outline-light border-0 px-3 rounded-3";

  return (
    <nav className="navbar navbar-expand-md navbar-dark bg-primary shadow-sm py-3 px-3 px-md-4 mb-4">
      <div className="container-fluid">
        {/* Logo limpio sin raya */}
        <Link
          to="/dashboard"
          className="text-decoration-none text-white fw-bold fs-4 d-flex align-items-center gap-2"
          onClick={() => setMenuAbierto(false)}
        >
          <span className="badge bg-white text-primary rounded-2 px-2 py-1 fs-6">
            CP
          </span>
          <span>CAAP PLUS</span>
        </Link>

        {/* Botón hamburguesa para móvil y tablet */}
        <button
          className="navbar-toggler border-0 shadow-none"
          type="button"
          aria-label="Alternar navegación"
          onClick={() => setMenuAbierto(!menuAbierto)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Enlaces y controles de usuario */}
        <div
          className={`collapse navbar-collapse justify-content-end ${
            menuAbierto ? "show mt-3 mt-md-0" : ""
          }`}
        >
          <div className="d-flex flex-column flex-md-row align-items-stretch align-items-md-center gap-2">
            <Link
              className={getLinkClass("/dashboard")}
              to="/dashboard"
              onClick={() => setMenuAbierto(false)}
            >
              Dashboard
            </Link>

            <Link
              className={getLinkClass("/tareas")}
              to="/tareas"
              onClick={() => setMenuAbierto(false)}
            >
              Tareas
            </Link>

            {/* Separador visual en escritorio */}
            <div className="vr bg-white opacity-25 d-none d-md-block mx-2" />

            {/* Nombre del usuario autenticado */}
            {usuario?.nombreCompleto && (
              <span className="text-white-50 small fw-medium px-2 py-1 text-center text-md-start">
                Hola,{" "}
                <strong className="text-white">{usuario.nombreCompleto}</strong>
              </span>
            )}

            <button
              type="button"
              className="btn btn-outline-light fw-semibold px-3 rounded-3"
              onClick={cerrarSesion}
            >
              Cerrar sesión
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default AppBar;
