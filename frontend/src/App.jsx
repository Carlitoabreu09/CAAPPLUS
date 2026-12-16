import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Tareas from "./pages/Tareas";
import CrearTarea from "./pages/CrearTarea";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/tareas" element={<Tareas />} />
        <Route path="/crear-tarea" element={<CrearTarea />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;