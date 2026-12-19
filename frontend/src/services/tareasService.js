const API_URL = import.meta.env.VITE_API_URL || "";

async function request(path, options = {}) {
  const token = sessionStorage.getItem("caap_token");

  const response = await fetch(`${API_URL}${path}`, {
    ...options,

    headers: {
      "Content-Type": "application/json",
      ...options.headers,

      ...(token
        ? { Authorization: `Bearer ${token}` }
        : {}),
    },
  });

  if (response.status === 401) {
    sessionStorage.removeItem("caap_token");
    sessionStorage.removeItem("caap_usuario");

    window.location.replace("/");
    throw new Error("La sesión ha expirado.");
  }

  let data = null;

  try {
    data = await response.json();
  } catch {
    // La respuesta puede no contener JSON.
  }

  if (!response.ok) {
    throw new Error(
      data?.mensaje ||
      data?.detail ||
      `Error HTTP ${response.status}`
    );
  }

  return data;
}

export const tareasService = {
  listar: () =>
    request("/api/tareas"),

  obtener: (id) =>
    request(`/api/tareas/${id}`),

  crear: (tarea) =>
    request("/api/tareas", {
      method: "POST",
      body: JSON.stringify(tarea),
    }),

  actualizar: (id, tarea) =>
    request(`/api/tareas/${id}`, {
      method: "PUT",
      body: JSON.stringify(tarea),
    }),

  eliminar: (id) =>
    request(`/api/tareas/${id}`, {
      method: "DELETE",
    }),

  usuarios: () =>
    request("/api/usuarios/opciones"),

  proyectos: () =>
    request("/api/proyectos/opciones"),
};