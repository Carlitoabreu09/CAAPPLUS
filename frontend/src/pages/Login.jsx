import { useState } from "react";
import { useNavigate } from "react-router-dom";

import InputField from "../components/InputField";
import PrimaryButton from "../components/PrimaryButton";

function Login() {

  const navigate = useNavigate();

  const [correo, setCorreo] =
    useState("");

  const [password, setPassword] =
    useState("");

  const ingresar = () => {

    if (!correo || !password) {
      alert("Complete todos los campos");
      return;
    }

    navigate("/dashboard");
  };

  return (
    <div className="container mt-5">

      <div className="card p-4">

        <h2 className="text-center mb-4">
          CAAP PLUS
        </h2>

        <InputField
          label="Correo"
          type="email"
          value={correo}
          onChange={setCorreo}
        />

        <InputField
          label="Contraseña"
          type="password"
          value={password}
          onChange={setPassword}
        />

        <PrimaryButton
          text="Ingresar"
          onClick={ingresar}
        />

      </div>

    </div>
  );
}

export default Login;