import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import AppBar from "../components/AppBar";
import StatusBadge from "../components/StatusBadge";
import { tareasService } from "../services/tareasService";

function Tareas() {
  const [tareas, setTareas] = useState([]);
  const [filtro, setFiltro] = useState("");
  const [busqueda, setBusqueda] = useState("");
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");

  async function cargarTareas() {
    try {
      setCargando(true);
      setError("");

      const datos = await tareasService.listar();
      setTareas(datos);
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => {
    cargarTareas();
  }, []);

  async function eliminarTarea(id) {
    if (!window.confirm("¿Seguro que deseas eliminar esta tarea?")) {
      return;
    }

    try {
      setMensaje("");
      setError("");

      await tareasService.eliminar(id);
      setMensaje("Tarea eliminada correctamente.");
      await cargarTareas();
    } catch (err) {
      setError(err.message);
    }
  }

  const tareasFiltradas = tareas.filter((t) => {
    const coincideEstado = filtro === "" || t.estado === filtro;
    const texto = busqueda.toLowerCase();
    const coincideTexto =
      !texto ||
      t.titulo?.toLowerCase().includes(texto) ||
      t.responsable?.toLowerCase().includes(texto) ||
      t.proyecto?.toLowerCase().includes(texto);

    return coincideEstado && coincideTexto;
  });

  const renderPrioridad = (prioridad) => {
    const estilos = {
      Alta: "bg-danger-subtle text-danger border border-danger-subtle",
      Media: "bg-warning-subtle text-warning-emphasis border border-warning-subtle",
      Baja: "bg-info-subtle text-info-emphasis border border-info-subtle",
    };

    const clase =
      estilos[prioridad] ||
      "bg-secondary-subtle text-secondary border border-secondary-subtle";

    return (
      <span className={`badge rounded-pill px-3 py-1 fw-medium ${clase}`}>
        {prioridad}
      </span>
    );
  };

  return (
    <div className="min-vh-100 bg-light pb-5">
      <AppBar />

      <div className="container py-2 py-md-3">
        {/* Encabezado responsivo */}
        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-stretch align-items-sm-center mb-4 gap-3">
          <div>
            <h2 className="fw-bold text-dark mb-1 fs-3">Gestión de Tareas</h2>
            <p className="text-secondary small mb-0">
              Administración y seguimiento de actividades en CAAP PLUS
            </p>
          </div>

          <Link
            className="btn btn-primary fw-semibold px-4 py-2 rounded-3 shadow-sm text-center"
            to="/crear-tarea"
          >
            + Nueva Tarea
            </Link>
        </div>

        {/* Alertas de estado */}
        {error && (
          <div
            className="alert bg-danger-subtle text-danger border border-danger-subtle rounded-3 py-2 px-3 small fw-medium mb-4"
            role="alert"
          >
            {error}
          </div>
        )}

        {mensaje && (
          <div
            className="alert bg-success-subtle text-success border border-success-subtle rounded-3 py-2 px-3 small fw-medium mb-4"
            role="alert"
          >
            {mensaje}
          </div>
        )}

        {/* Tarjeta principal */}
        <div className="card border-0 rounded-3 shadow-sm">
          <div className="card-body p-3 p-md-4">
            {/* Barra de filtros adaptable */}
            <div className="row g-3 align-items-end mb-4 pb-3 border-bottom border-light-subtle">
              <div className="col-12 col-md-6 col-lg-5">
                <label className="form-label fw-semibold text-secondary small mb-1">
                  Buscar tarea, responsable o proyecto
                </label>
                <input
                  type="text"
                  className="form-control py-2 px-3 rounded-3 border-secondary-subtle shadow-none"
                  placeholder="Escribe para filtrar..."
                  value={busqueda}
                  onChange={(e) => setBusqueda(e.target.value)}
                />
              </div>

              <div className="col-12 col-sm-6 col-md-6 col-lg-4">
                <label className="form-label fw-semibold text-secondary small mb-1">
                  Filtrar por estado
                </label>
                <select
                  className="form-select py-2 px-3 rounded-3 border-secondary-subtle shadow-none"
                  value={filtro}
                  onChange={(e) => setFiltro(e.target.value)}
                >
                  <option value="">Todos los estados</option>
                  <option value="Pendiente">Pendiente</option>
                  <option value="En Progreso">En Progreso</option>
                  <option value="Completada">Completada</option>
                </select>
              </div>

              <div className="col-12 col-sm-6 col-lg-3 text-sm-end">
                <span className="text-secondary small fw-medium">
                  Mostrando{" "}
                  <strong className="text-dark">
                    {tareasFiltradas.length}
                  </strong>{" "}
                  de {tareas.length} tareas
                </span>
              </div>
            </div>

            {/* Contenido */}
            {cargando ? (
              <div className="text-center py-5">
                <div
                  className="spinner-border text-primary mb-3"
                  role="status"
                />
                <p className="text-secondary small fw-medium mb-0">
                  Cargando tareas...
                </p>
              </div>
            ) : tareasFiltradas.length === 0 ? (
              <div className="text-center py-5">
                <p className="text-secondary fw-medium mb-1">
                  No se encontraron tareas
                </p>
                <p className="text-muted small mb-0">
                  Intenta cambiar los filtros o crea una nueva actividad.
                </p>
              </div>
            ) : (
              <>
                {/* VISTA ESCRITORIO (lg en adelante): Tabla tradicional */}
                <div className="table-responsive d-none d-lg-block">
                  <table className="table table-hover align-middle mb-0">
                    <thead>
                      <tr className="bg-light text-secondary small text-uppercase">
                        <th className="py-3 px-3 border-0 rounded-start">#</th>
                        <th className="py-3 px-3 border-0">Título</th>
                        <th className="py-3 px-3 border-0">Responsable</th>
                        <th className="py-3 px-3 border-0">Proyecto</th>
                        <th className="py-3 px-3 border-0">Prioridad</th>
                        <th className="py-3 px-3 border-0">Estado</th>
                        <th className="py-3 px-3 border-0 text-end rounded-end">
                          Acciones
                        </th>
                      </tr>
                    </thead>

                    <tbody className="border-top-0">
                      {tareasFiltradas.map((t) => (
                        <tr key={t.idTarea}>
                          <td className="px-3 text-secondary fw-semibold small">
                            #{t.idTarea}
                          </td>
                          <td className="px-3 fw-semibold text-dark">
                            {t.titulo}
                          </td>
                          <td className="px-3 text-secondary">
                            {t.responsable}
                          </td>
                          <td className="px-3">
                            <span className="badge bg-light text-dark border fw-normal px-2 py-1 rounded-2">
                              {t.proyecto}
                            </span>
                          </td>
                          <td className="px-3">
                            {renderPrioridad(t.prioridad)}
                          </td>
                          <td className="px-3">
                            <StatusBadge estado={t.estado} />
                          </td>
                          <td className="px-3 text-end text-nowrap">
                            <Link
                              to={`/editar-tarea/${t.idTarea}`}
                              className="btn btn-sm btn-outline-primary fw-semibold rounded-3 px-3 me-2"
                            >
                              Editar
                            </Link>

                            <button
                              className="btn btn-sm btn-outline-danger fw-semibold rounded-3 px-3"
                              onClick={() => eliminarTarea(t.idTarea)}
                            >
                              Eliminar
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* VISTA MÓVIL Y TABLET (menor a lg): Tarjetas apiladas */}
                <div className="d-flex flex-column gap-3 d-lg-none">
                  {tareasFiltradas.map((t) => (
                    <div
                      key={t.idTarea}
                      className="card border border-light-subtle rounded-3 shadow-none bg-white"
                    >
                      <div className="card-body p-3">
                        <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                          <span className="text-secondary fw-semibold small">
                            #{t.idTarea}
                          </span>
                          <StatusBadge estado={t.estado} />
                        </div>

                        <h6 className="fw-bold text-dark mb-2">{t.titulo}</h6>

                        <div className="d-flex flex-wrap gap-2 align-items-center mb-3">
                          <span className="badge bg-light text-dark border fw-normal px-2 py-1 rounded-2">
                            {t.proyecto}
                          </span>
                          {renderPrioridad(t.prioridad)}
                        </div>

                        <p className="text-secondary small mb-3">
                          <strong className="text-dark">Responsable:</strong>{" "}
                          {t.responsable}
                        </p>

                        <div className="d-flex gap-2 pt-2 border-top border-light-subtle">
                          <Link
                            to={`/editar-tarea/${t.idTarea}`}
                            className="btn btn-sm btn-outline-primary fw-semibold rounded-3 flex-fill py-2"
                          >
                            Editar
                          </Link>

                          <button
                            className="btn btn-sm btn-outline-danger fw-semibold rounded-3 flex-fill py-2"
                            onClick={() => eliminarTarea(t.idTarea)}
                          >
                            Eliminar
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
              </div>
      </div>
    </div>
  );
}

export default Tareas;
