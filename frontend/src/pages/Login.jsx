import { useState } from "react";
import { useNavigate } from "react-router-dom";

import InputField from "../components/InputField";
import PrimaryButton from "../components/PrimaryButton";
import { authService } from "../services/authService";

function Login() {
  const navigate = useNavigate();

  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  async function ingresar(e) {
    e.preventDefault();

    if (!correo.trim() || !password) {
      setError("Completa todos los campos.");
      return;
    }

    try {
      setCargando(true);
      setError("");

      await authService.login(correo, password);

      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  }

  return (
    <div className="min-vh-100 bg-light d-flex flex-column justify-content-center align-items-center px-3 py-4">
      <div className="w-100" style={{ maxWidth: "430px" }}>
        {/* Tarjeta principal con acento superior igual a CrearTarea */}
        <div className="card border-0 border-top border-4 border-primary rounded-3 shadow-sm">
          <div className="card-body p-4 p-sm-5">
            {/* Identidad visual idéntica al AppBar */}
            <div className="text-center mb-4">
              <div className="d-inline-flex align-items-center justify-content-center gap-2 mb-2">
                <span className="badge bg-primary text-white rounded-2 px-2 py-1 fs-5 fw-bold shadow-sm">
                  CP
                </span>
                <span className="fw-bold fs-3 text-dark">CAAP PLUS</span>
              </div>

              <p className="text-secondary small mb-0">
                Plataforma de Gestión Empresarial
              </p>
            </div>

            {/* Alerta de error con estilo subtle */}
            {error && (
              <div
                className="alert bg-danger-subtle text-danger border border-danger-subtle rounded-3 py-2 px-3 small fw-medium mb-4"
                role="alert"
              >
                {error}
              </div>
            )}

            <form onSubmit={ingresar}>
              <InputField
                label="Correo electrónico"
                type="email"
                placeholder="usuario@empresa.com"
                value={correo}
                onChange={setCorreo}
                required
              />

              <div className="mb-4">
                <InputField
                  label="Contraseña"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={setPassword}
                  required
                />
              </div>

              <PrimaryButton
                type="submit"
                disabled={cargando}
                text={cargando ? "Verificando..." : "Ingresar"}
              />
            </form>
          </div>
        </div>

        <p className="text-center text-muted small mt-4 mb-0">
          © {new Date().getFullYear()} CAAP PLUS · Todos los derechos reservados
        </p>
      </div>
    </div>
  );
}

export default Login;
