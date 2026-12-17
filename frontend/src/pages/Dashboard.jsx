import { Link } from "react-router-dom";
import AppBar from "../components/AppBar";

function Dashboard() {
  const stats = [
    {
      title: "Tareas",
      count: 12,
      subtitle: "Pendientes y en curso",
      accent: "border-primary",
      badgeClass: "bg-primary-subtle text-primary",
      link: "/tareas",
      linkText: "Ver tareas →",
    },
    {
      title: "Documentos",
      count: 25,
      subtitle: "Archivos registrados",
      accent: "border-success",
      badgeClass: "bg-success-subtle text-success",
      link: "/documentos",
      linkText: "Explorar →",
    },
    {
      title: "Notificaciones",
      count: 8,
      subtitle: "Mensajes sin leer",
      accent: "border-warning",
      badgeClass: "bg-warning-subtle text-warning-emphasis",
      link: "/notificaciones",
      linkText: "Revisar →",
    },
  ];

  return (
    <div className="min-vh-100 bg-light">
      <AppBar />

      <div className="container py-3">
        {/* Encabezado de la vista */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 gap-3">
          <div>
            <h2 className="fw-bold text-dark mb-1">Dashboard</h2>
            <p className="text-secondary small mb-0">
              Resumen general de actividad en CAAP PLUS
            </p>
          </div>

          <Link
            to="/tareas/crear"
            className="btn btn-primary fw-semibold px-4 py-2 rounded-3 shadow-sm"
          >
            + Nueva Tarea
          </Link>
        </div>

        {/* Tarjetas de métricas */}
        <div className="row g-4">
          {stats.map((item) => (
            <div className="col-md-4" key={item.title}>
              <div
                className={`card border-0 border-start border-4 ${item.accent} rounded-3 shadow-sm h-100`}
              >
                <div className="card-body p-4 d-flex flex-column justify-content-between">
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <div>
                      <span className="text-secondary fw-semibold small text-uppercase">
                        {item.title}
                      </span>
                      <h1 className="display-5 fw-bold text-dark mt-1 mb-0">
                        {item.count}
                      </h1>
                    </div>

                    <span
                      className={`badge rounded-pill px-3 py-2 fw-medium ${item.badgeClass}`}
                    >
                      Activo
                    </span>
                  </div>

                  <div className="d-flex justify-content-between align-items-center pt-3 border-top border-light-subtle">
                    <span className="text-muted small">{item.subtitle}</span>
                    <Link
                      to={item.link}
                      className="text-decoration-none fw-semibold small"
                    >
                      {item.linkText}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
