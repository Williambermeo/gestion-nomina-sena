import React, { createContext, useState } from "react";

// Creo el contexto de autenticación para poder compartir el usuario
// y las funciones de login/logout con todo el sistema.
export const AuthContext = createContext();

// URL base del backend
const API_AUTH = "http://localhost:8080/api/auth/login";

// Componente proveedor del contexto, aquí guardo y manejo el estado del usuario.
export function AuthProvider({ children }) {

  // Guardo al usuario autenticado. Cuando está en null significa que nadie ha iniciado sesión.
  const [user, setUser] = useState(null);

  // Esta función ahora valida el inicio de sesión contra el BACKEND REAL
  const login = async (username, password) => {
    try {
      console.log("LOGIN EJECUTADO DESDE AuthContext");
      console.log("Username:", username);
      console.log("Password:", password);

      console.log("ANTES DEL FETCH → /api/auth/login");

      const response = await fetch(API_AUTH, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          username,
          password
        })
      });

      console.log("DESPUÉS DEL FETCH → Status:", response.status);

      if (!response.ok) {
        console.log("LOGIN FALLIDO (response.ok = false)");
        return false;
      }

      const usuario = await response.json();
      console.log("USUARIO RECIBIDO DESDE BACKEND:", usuario);

      // Guardo el usuario en el estado
      setUser(usuario);

      // 🔐 Guardo información clave para usar en los endpoints protegidos
      sessionStorage.setItem("usuario", JSON.stringify(usuario));
      sessionStorage.setItem("rol", usuario.rol);

      console.log("ROL GUARDADO EN SESSION STORAGE:", usuario.rol);

      return true;

    } catch (error) {
      console.error("ERROR EN LOGIN (AuthContext):", error);
      return false;
    }
  };

  // Esta función la uso para cerrar la sesión del usuario.
  const logout = () => {
    setUser(null);
    sessionStorage.clear();
  };

  // Retorno el proveedor, enviando los valores y funciones a cualquier componente que los necesite.
  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
