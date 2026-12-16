import { Link } from "react-router-dom";

import AppBar from "../components/AppBar";
import StatusBadge from "../components/StatusBadge";

function Tareas() {

  const tareas = [
    {
      id: 1,
      nombre: "Diseñar Login",
      estado: "Pendiente"
    },
    {
      id: 2,
      nombre: "Crear Dashboard",
      estado: "En Progreso"
    },
    {
      id: 3,
      nombre: "Pruebas",
      estado: "Completada"
    }
  ];

  return (
    <>
      <AppBar />

      <div className="container mt-4">

        <div className="d-flex justify-content-between">

          <h2>Gestión de Tareas</h2>

          <Link
            className="btn btn-success"
            to="/crear-tarea"
          >
            Nueva Tarea
          </Link>

        </div>

        <table className="table mt-3">

          <thead>
            <tr>
              <th>ID</th>
              <th>Tarea</th>
              <th>Estado</th>
            </tr>
          </thead>

          <tbody>

            {tareas.map((t) => (
              <tr key={t.id}>
                <td>{t.id}</td>
                <td>{t.nombre}</td>
                <td>
                  <StatusBadge
                    estado={t.estado}
                  />
                </td>
              </tr>
            ))}

          </tbody>

        </table>
      </div>
    </>
  );
}

export default Tareas;