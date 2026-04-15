import { createContext, useState, useEffect } from "react";

// Contexto de autenticación.
//
// MUY IMPORTANTE :
// - Aquí se deja solo la estructura mínima del contexto.
// - La lógica real de:
//    * restaurar el usuario desde localStorage,
//    * iniciar sesión (login),
//    * cerrar sesión (logout),
//
// Pista:
// - Inspírate en `js/login.js` de la versión vanilla.
// - Respeta las claves de localStorage usadas allí (`usuario`, `rol`).

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    // TODO:
    // - Leer de localStorage el usuario y su rol.
    // - Si existe, llamar a `setUser` con un objeto adecuado.
    const usuario = localStorage.getItem("usuario");
    const rol = localStorage.getItem("rol");
    if (usuario && rol) {
      setUser({ fullName: usuario, role: rol });
    }
  }, []);
  // Validar credenciales contra el API
  async function validarUsuario (username, password) {
    try {
      const response = await fetch(`http://localhost:3001/api/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      })
      const data = await response.json().catch(() => ({}))
      if (response.ok && data.ok === true) {
        return { username: data.username }
      }
      if (response.status === 401) {
        return null
      }
      throw new Error(data.error || 'Error en el servidor')
    } catch (err) {
      throw err
    }
  }
  const login = async (username, password) => {
  try {
    const usuarioValido = await validarUsuario(username, password);

    if (usuarioValido) {
      const userData = {
        fullName: usuarioValido.username,
        role: "user"
      };

      setUser(userData);

      localStorage.setItem("usuario", userData.fullName);
      localStorage.setItem("rol", userData.role);

      return true;
    }

    return false;

  } catch (error) {
    console.error(error);
    return false;
  }
};
  
  const logout = () => {
    // TODO:
    // - Limpiar el usuario del estado.
    // - Borrar la información de localStorage.
    setUser(null);
    localStorage.removeItem("usuario");
    localStorage.removeItem("rol");
  };

  const value = { user, login, logout };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;

};

  