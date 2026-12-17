import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import AppBar from "../components/AppBar";
import { tareasService } from "../services/tareasService";

const formularioInicial = {
  titulo: "",
  descripcion: "",
  prioridad: "Media",
  estado: "Pendiente",
  fechaLimite: "",
  idUsuarioAsignado: "",
  idProyecto: "",
};

function CrearTarea() {
  const navigate = useNavigate();
  const { id } = useParams();

  const editando = Boolean(id);

  const [formulario, setFormulario] = useState(formularioInicial);
  const [usuarios, setUsuarios] = useState([]);
  const [proyectos, setProyectos] = useState([]);
  const [error, setError] = useState("");
  const [guardando, setGuardando] = useState(false);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    async function iniciar() {
      try {
        setCargando(true);
        setError("");

        const [listaUsuarios, listaProyectos] = await Promise.all([
          tareasService.usuarios(),
          tareasService.proyectos(),
        ]);

        setUsuarios(listaUsuarios);
        setProyectos(listaProyectos);

        if (editando) {
          const tarea = await tareasService.obtener(id);

          setFormulario({
            titulo: tarea.titulo ?? "",
            descripcion: tarea.descripcion ?? "",
            prioridad: tarea.prioridad ?? "Media",
            estado: tarea.estado ?? "Pendiente",
            fechaLimite: tarea.fechaLimite
              ? tarea.fechaLimite.substring(0, 10)
              : "",
            idUsuarioAsignado: String(tarea.idUsuarioAsignado ?? ""),
            idProyecto: String(tarea.idProyecto ?? ""),
          });
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setCargando(false);
      }
    }

    iniciar();
  }, [id, editando]);

  function cambiar(e) {
    const { name, value } = e.target;

    setFormulario((anterior) => ({
      ...anterior,
      [name]: value,
    }));
  }

  async function guardar(e) {
    e.preventDefault();

    if (!formulario.titulo.trim()) {
      setError("El título es obligatorio.");
      return;
    }

    if (!formulario.idUsuarioAsignado || !formulario.idProyecto) {
      setError("Selecciona un responsable y un proyecto.");
      return;
    }

    try {
      setGuardando(true);
      setError("");

      const datos = {
        titulo: formulario.titulo.trim(),
        descripcion: formulario.descripcion.trim(),
        prioridad: formulario.prioridad,
        estado: formulario.estado,
        fechaLimite: formulario.fechaLimite
          ? `${formulario.fechaLimite}T00:00:00`
          : null,
        idUsuarioAsignado: Number(formulario.idUsuarioAsignado),
        idProyecto: Number(formulario.idProyecto),
      };

      if (editando) {
        await tareasService.actualizar(id, datos);
      } else {
        await tareasService.crear(datos);
      }

      navigate("/tareas");
    } catch (err) {
      setError(err.message);
    } finally {
      setGuardando(false);
    }
  }

  const inputClass =
    "form-control py-2 px-3 rounded-3 border-secondary-subtle shadow-none";
  const selectClass =
    "form-select py-2 px-3 rounded-3 border-secondary-subtle shadow-none";
  const labelClass = "form-label fw-semibold text-secondary small mb-1";

  return (
    <div className="min-vh-100 bg-light pb-5">
      <AppBar />

      <div className="container py-2 py-md-3">
        <div className="mx-auto" style={{ maxWidth: "850px" }}>
          {/* Encabezado responsivo */}
          <div className="d-flex flex-column flex-sm-row justify-content-between align-items-stretch align-items-sm-center mb-4 gap-3">
            <div>
              <h2 className="fw-bold text-dark mb-1 fs-3">
                {editando ? "Editar Tarea" : "Crear Nueva Tarea"}
              </h2>
              <p className="text-secondary small mb-0">
                Completa la información de la actividad para asignarla al
                equipo.
              </p>
            </div>

            <Link
              to="/tareas"
              className="btn btn-outline-secondary fw-semibold px-3 py-2 rounded-3 text-center"
            >
              ← Volver a Tareas
            </Link>
          </div>

          {/* Alerta de error */}
          {error && (
            <div
              className="alert bg-danger-subtle text-danger border border-danger-subtle rounded-3 py-2 px-3 small fw-medium mb-4"
              role="alert"
            >
              {error}
            </div>
          )}

          {/* Estado de carga o Tarjeta de Formulario */}
          {cargando ? (
            <div className="card border-0 rounded-3 shadow-sm p-4 p-md-5 text-center">
              <div
                className="spinner-border text-primary mx-auto mb-3"
                role="status"
              />
              <p className="text-secondary small fw-medium mb-0">
                Cargando formulario...
              </p>
            </div>
          ) : (
            <div className="card border-0 border-top border-4 border-primary rounded-3 shadow-sm">
              <div className="card-body p-3 p-sm-4 p-md-5">
                <form onSubmit={guardar}>
                  {/* Sección: Información General */}
                  <div className="mb-3">
                    <label className={labelClass}>Título de la tarea *</label>
                    <input
                      className={inputClass}
                      name="titulo"
                      placeholder="Ej. Revisar presupuesto del proyecto"
                      value={formulario.titulo}
                      onChange={cambiar}
                      maxLength={150}
                      required
                    />
                  </div>

                  <div className="mb-4">
                    <label className={labelClass}>Descripción</label>
                    <textarea
                      className={inputClass}
                      name="descripcion"
                      rows="3"
                      placeholder="Detalla los pasos o entregables esperados..."
                      value={formulario.descripcion}
                      onChange={cambiar}
                    />
                  </div>

                  <hr className="border-light-subtle my-4" />

                  {/* Sección: Asignación y Detalles */}
                  <div className="row g-3">
                    <div className="col-12 col-md-6">
                      <label className={labelClass}>Responsable *</label>
                      <select
                        className={selectClass}
                        name="idUsuarioAsignado"
                        value={formulario.idUsuarioAsignado}
                        onChange={cambiar}
                        required
                      >
                        <option value="">Seleccionar responsable</option>
                        {usuarios.map((u) => (
                          <option key={u.idUsuario} value={u.idUsuario}>
                            {u.nombreCompleto}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="col-12 col-md-6">
                      <label className={labelClass}>Proyecto *</label>
                      <select
                        className={selectClass}
                        name="idProyecto"
                        value={formulario.idProyecto}
                        onChange={cambiar}
                        required
                      >
                        <option value="">Seleccionar proyecto</option>
                        {proyectos.map((p) => (
                          <option key={p.idProyecto} value={p.idProyecto}>
                            {p.nombreProyecto}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="col-12 col-sm-6 col-md-4">
                      <label className={labelClass}>Prioridad</label>
                      <select
                        className={selectClass}
                        name="prioridad"
                        value={formulario.prioridad}
                        onChange={cambiar}
                      >
                        <option value="Alta">Alta</option>
                        <option value="Media">Media</option>
                        <option value="Baja">Baja</option>
                      </select>
                    </div>

                    <div className="col-12 col-sm-6 col-md-4">
                      <label className={labelClass}>Estado</label>
                      <select
                        className={selectClass}
                        name="estado"
                        value={formulario.estado}
                        onChange={cambiar}
                      >
                        <option value="Pendiente">Pendiente</option>
                        <option value="En Progreso">En Progreso</option>
                        <option value="Completada">Completada</option>
                      </select>
                    </div>

                    <div className="col-12 col-md-4">
                      <label className={labelClass}>Fecha límite</label>
                      <input
                        type="date"
                        className={inputClass}
                        name="fechaLimite"
                        value={formulario.fechaLimite}
                        onChange={cambiar}
                      />
                    </div>
                  </div>

                  {/* Barra de acciones responsiva */}
                  <div className="d-flex flex-column-reverse flex-sm-row justify-content-end gap-2 pt-4 mt-4 border-top border-light-subtle">
                    <button
                      type="button"
                      className="btn btn-light text-secondary fw-semibold px-4 py-2 rounded-3 border"
                      onClick={() => navigate("/tareas")}
                      disabled={guardando}
                    >
                      Cancelar
                    </button>

                    <button
                      type="submit"
                      className="btn btn-primary fw-semibold px-4 py-2 rounded-3 shadow-sm"
                      disabled={guardando}
                    >
                      {guardando
                        ? "Guardando..."
                        : editando
                        ? "Actualizar Tarea"
                        : "Guardar Tarea"}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default CrearTarea;
