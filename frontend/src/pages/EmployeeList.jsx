import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const API_URL = "http://localhost:8080/api/empleados";

function EmployeeList() {
  const navigate = useNavigate();

  const [filter, setFilter] = useState("");
  const [list, setList] = useState([]);

  //Cargar empleados desde backend
  const loadEmployees = async () => {
    try {
      const response = await fetch(API_URL, {
        // 🔐 Header requerido por el backend seguro
        headers: {
          Rol: sessionStorage.getItem("rol")
        }
      });

      if (!response.ok) {
        throw new Error("Error al consultar empleados");
      }

      const data = await response.json();
      setList(data);

    } catch (error) {
      console.error(error);
      alert("Error al cargar empleados desde el servidor");
    }
  };

  // Cuando el componente se monta → consultar backend
  useEffect(() => {
    loadEmployees();
  }, []);

  // Ordenar lista
  const handleList = () => {
    if (!filter) {
      alert("Debe seleccionar una opción para listar.");
      return;
    }

    let sorted = [...list];

    if (filter === "dependencia") {
      sorted.sort((a, b) =>
        (a.dependencia || "").localeCompare(b.dependencia || "")
      );
    }
    else if (filter === "salario") {
      sorted.sort((a, b) => (a.salarioBase || 0) - (b.salarioBase || 0));
    }
    else if (filter === "fecha") {
      sorted.sort(
        (a, b) =>
          new Date(a.fechaCreacion || "1900-01-01") -
          new Date(b.fechaCreacion || "1900-01-01")
      );
    }

    setList(sorted);
  };

  const handleCancel = () => {
    navigate("/employees/manage");
  };

  return (
    <div style={styles.container}>
      <h1>Listar Empleados</h1>

      <div style={styles.formGroup}>
        <label>Listar por:</label>
        <select
          style={styles.input}
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="">Seleccione una opción...</option>
          <option value="dependencia">Dependencia</option>
          <option value="salario">Salario base</option>
          <option value="fecha">Fecha de creación</option>
        </select>
      </div>

      <div style={styles.buttonsRow}>
        <button style={styles.button} onClick={handleList}>
          Listar
        </button>

        <button style={styles.buttonCancel} onClick={handleCancel}>
          Cancelar
        </button>
      </div>

      {list.length > 0 ? (
        <table style={styles.table}>
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Dependencia</th>
              <th>Salario</th>
              <th>Fecha creación</th>
            </tr>
          </thead>
          <tbody>
            {list.map((emp) => (
              <tr key={emp.id}>
                <td>
                  {emp.primerNombre || ""} {emp.segundoNombre || ""}{" "}
                  {emp.primerApellido || ""} {emp.segundoApellido || ""}
                </td>
                <td>{emp.dependencia}</td>
                <td>${(emp.salarioBase || 0).toLocaleString()}</td>
                <td>
                  {emp.fechaCreacion
                    ? new Date(emp.fechaCreacion).toLocaleDateString()
                    : ""}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No hay empleados para mostrar.</p>
      )}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: 700,
    margin: "40px auto",
    fontFamily: "'Roboto', sans-serif",
    textAlign: "center",
  },
  formGroup: {
    marginBottom: 15,
    textAlign: "left",
  },
  input: {
    width: "100%",
    padding: 8,
    borderRadius: 5,
    border: "1px solid gray",
    fontSize: 16,
    marginTop: 5,
  },
  buttonsRow: {
    display: "flex",
    gap: 15,
    justifyContent: "center",
    marginTop: 20,
  },
  button: {
    padding: "10px 20px",
    backgroundColor: "#00bcd4",
    color: "white",
    border: "none",
    borderRadius: 5,
    cursor: "pointer",
  },
  buttonCancel: {
    padding: "10px 20px",
    backgroundColor: "#c62828",
    color: "white",
    border: "none",
    borderRadius: 5,
    cursor: "pointer",
  },
  table: {
    width: "100%",
    marginTop: 30,
    borderCollapse: "collapse",
  },
};

export default EmployeeList;
