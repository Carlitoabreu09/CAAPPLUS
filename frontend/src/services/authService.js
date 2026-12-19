const API_URL = import.meta.env.VITE_API_URL || "";

export const authService = {
  async login(correo, password) {
    const response = await fetch(
      `${API_URL}/api/auth/login`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          correo,
          password,
        }),
      }
    );

    if (!response.ok) {
      throw new Error(
        response.status === 401
          ? "Correo o contraseña incorrectos."
          : "No fue posible iniciar sesión."
      );
    }

    const data = await response.json();

    sessionStorage.setItem(
      "caap_token",
      data.token
    );

    sessionStorage.setItem(
      "caap_usuario",
      JSON.stringify(data.usuario)
    );

    return data;
  },

  logout() {
    sessionStorage.removeItem("caap_token");
    sessionStorage.removeItem("caap_usuario");
  },

  getToken() {
    return sessionStorage.getItem("caap_token");
  },

  getUsuario() {
    try {
      return JSON.parse(
        sessionStorage.getItem("caap_usuario")
      );
    } catch {
      return null;
    }
  },

  estaAutenticado() {
    return Boolean(this.getToken());
  },
};
