// src/pages/PayrollManagement.jsx

import React from "react";
import { useNavigate } from "react-router-dom";

function PayrollManagement() {
  const navigate = useNavigate();

  // 👉 Obtengo el rol del usuario logueado
  const rol = sessionStorage.getItem("rol");

  return (
    <div style={styles.container}>

      {/* Botón para regresar al Dashboard (Inicio) */}
      <button style={styles.homeButton} onClick={() => navigate("/dashboard")}>
        🏠 Inicio
      </button>

      <h2>Gestión de Nómina</h2>

      <div style={styles.buttonsContainer}>

        {/* ✅ Calcular nómina: SOLO ADMIN y RRHH */}
        {(rol === "ADMIN" || rol === "RRHH") && (
          <button
            style={styles.button}
            onClick={() => navigate("/payroll/calculate")}
          >
            Calcular Nómina
          </button>
        )}

        {/* ✅ Consultar nómina: ADMIN, RRHH y SUPERVISOR */}
        {(rol === "ADMIN" || rol === "RRHH" || rol === "SUPERVISOR") && (
          <button
            style={styles.button}
            onClick={() => navigate("/payroll/consult")}
          >
            Consultar Nómina
          </button>
        )}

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

export default PayrollManagement;
