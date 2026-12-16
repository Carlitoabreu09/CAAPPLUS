import { Link } from "react-router-dom";

function AppBar() {
  return (
    <nav className="navbar navbar-dark bg-primary px-3">
      <span className="navbar-brand">
        CAAP PLUS
      </span>

      <div>
        <Link className="btn btn-light me-2" to="/dashboard">
          Dashboard
        </Link>

        <Link className="btn btn-light" to="/tareas">
          Tareas
        </Link>
      </div>
    </nav>
  );
}

export default AppBar;