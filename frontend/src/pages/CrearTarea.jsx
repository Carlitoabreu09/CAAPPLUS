import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AppBar from "../components/AppBar";
import InputField from "../components/InputField";
import PrimaryButton from "../components/PrimaryButton";

function CrearTarea() {

  const navigate = useNavigate();

  const [titulo, setTitulo] =
    useState("");

  const [descripcion, setDescripcion] =
    useState("");

  const [responsable, setResponsable] =
    useState("");

  const [estado, setEstado] =
    useState("Pendiente");

  const guardar = (e) => {

    e.preventDefault();

    alert("Tarea registrada");

    navigate("/tareas");
  };

  return (
    <>
      <AppBar />

      <div className="container mt-4">

        <h2>Crear Tarea</h2>

        <form onSubmit={guardar}>

          <InputField
            label="Título"
            type="text"
            value={titulo}
            onChange={setTitulo}
          />

          <InputField
            label="Descripción"
            type="text"
            value={descripcion}
            onChange={setDescripcion}
          />

          <InputField
            label="Responsable"
            type="text"
            value={responsable}
            onChange={setResponsable}
          />

          <div className="mb-3">

            <label className="form-label">
              Estado
            </label>

            <select
              className="form-select"
              value={estado}
              onChange={(e) =>
                setEstado(e.target.value)
              }
            >
              <option>Pendiente</option>
              <option>En Progreso</option>
              <option>Completada</option>
            </select>

          </div>

          <PrimaryButton
            type="submit"
            text="Guardar Tarea"
          />

        </form>
      </div>
    </>
  );
}

export default CrearTarea;