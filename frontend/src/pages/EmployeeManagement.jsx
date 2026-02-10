import React from "react";
import { useNavigate } from "react-router-dom";

function EmployeeManagement() {
  const navigate = useNavigate();

  // 📌 Obtengo el rol del usuario logueado
  const rol = sessionStorage.getItem("rol");

  // ❌ Si el rol no tiene permisos, no muestro el módulo
  if (rol !== "ADMIN" && rol !== "RRHH") {
    return (
      <div style={styles.container}>
        <h2>Acceso denegado</h2>
        <p>No tienes permisos para gestionar empleados.</p>

        <button style={styles.homeButton} onClick={() => navigate("/dashboard")}>
          🏠 Volver al inicio
        </button>
      </div>
    );
  }

  return (
    <div style={styles.container}>

      {/* Botón para volver al Dashboard */}
      <button style={styles.homeButton} onClick={() => navigate("/dashboard")}>
        🏠 Inicio
      </button>

      <h1>Gestión de Empleados</h1>

      <div style={styles.buttonsContainer}>

        {/* Crear empleado → ADMIN / RRHH */}
        <button
          style={styles.button}
          onClick={() => navigate("/employees/create")}
        >
          Crear Empleado
        </button>

        {/* Buscar empleado → ADMIN / RRHH */}
        <button
          style={styles.button}
          onClick={() => navigate("/employees/search")}
        >
          Buscar Empleado
        </button>

        {/* Listar empleados → ADMIN / RRHH */}
        <button
          style={styles.button}
          onClick={() => navigate("/employees/list")}
        >
          Listar Empleados
        </button>

      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: 600,
    margin: "40px auto",
    fontFamily: "'Roboto', sans-serif",
    textAlign: "center",
    position: "relative",
  },

  homeButton: {
    position: "absolute",
    top: 0,
    left: 0,
    margin: "10px",
    padding: "10px 15px",
    backgroundColor: "#00796b",
    color: "white",
    border: "none",
    borderRadius: 5,
    cursor: "pointer",
    fontSize: 16,
    fontWeight: "bold",
  },

  buttonsContainer: {
    display: "flex",
    flexDirection: "column",
    gap: 15,
    marginTop: 30,
    maxWidth: 300,
    marginLeft: "auto",
    marginRight: "auto",
  },

  button: {
    padding: "12px 20px",
    fontSize: 18,
    backgroundColor: "#00bcd4",
    color: "white",
    border: "none",
    borderRadius: 5,
    cursor: "pointer",
    fontWeight: "bold",
  },
};

export default EmployeeManagement;
