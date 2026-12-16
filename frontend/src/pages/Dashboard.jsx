import AppBar from "../components/AppBar";

function Dashboard() {
  return (
    <>
      <AppBar />

      <div className="container mt-4">

        <h2>Dashboard</h2>

        <div className="row">

          <div className="col-md-4">

            <div className="card p-3">
              <h5>Tareas</h5>
              <h1>12</h1>
            </div>

          </div>

          <div className="col-md-4">

            <div className="card p-3">
              <h5>Documentos</h5>
              <h1>25</h1>
            </div>

          </div>

          <div className="col-md-4">

            <div className="card p-3">
              <h5>Notificaciones</h5>
              <h1>8</h1>
            </div>

          </div>

        </div>
      </div>
    </>
  );
}

export default Dashboard;
