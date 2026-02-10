import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const API_URL = "http://localhost:8080/api/empleados";

function EmployeeDelete() {
  const navigate = useNavigate();
  const { id } = useParams();
  const rol = sessionStorage.getItem("rol");

  const [empleado, setEmpleado] = useState(null);

  // 🔐 Validación de rol (solo ADMIN)
  useEffect(() => {
    if (rol !== "ADMIN") {
      alert("No tienes permisos para eliminar empleados");
      navigate("/employees/manage");
    }
  }, [rol, navigate]);

  // 🔍 Cargar empleado por ID (MISMO FLUJO QUE UPDATE)
  useEffect(() => {
    fetch(`${API_URL}/${id}`, {
      headers: {
        Rol: rol,
      },
    })
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then((data) => setEmpleado(data))
      .catch(() => {
        alert("Empleado no encontrado");
        navigate("/employees/manage");
      });
  }, [id, rol, navigate]);

  // 🗑️ Eliminar empleado
  const eliminarEmpleado = async () => {
    const confirmacion = window.confirm(
      "¿Está seguro de eliminar este empleado? Esta acción no se puede deshacer."
    );

    if (!confirmacion) return;

    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: {
          Rol: rol,
        },
      });

      // ✅ MENSAJE CLARO CUANDO EXISTEN DEPENDENCIAS
      if (res.status === 409) {
        alert(
          "No se puede eliminar el empleado porque tiene ventas o nóminas asociadas."
        );
        return;
      }

      if (!res.ok) {
        alert("Error al eliminar empleado");
        return;
      }

      alert("Empleado eliminado correctamente");
      navigate("/employees/manage");
    } catch (error) {
      alert("Error al conectar con el servidor");
    }
  };

  if (!empleado) return null;

  return (
    <div style={styles.container}>
      <h1>Eliminar Empleado</h1>

      <table style={styles.table}>
        <tbody>
          <tr>
            <th>Nombre</th>
            <td>{empleado.primerNombre} {empleado.primerApellido}</td>
          </tr>
          <tr>
            <th>Identificación</th>
            <td>{empleado.tipoIdentificacion} {empleado.identificacion}</td>
          </tr>
          <tr>
            <th>Cargo</th>
            <td>{empleado.cargo}</td>
          </tr>
          <tr>
            <th>Dependencia</th>
            <td>{empleado.dependencia}</td>
          </tr>
        </tbody>
      </table>

      <button style={styles.deleteButton} onClick={eliminarEmpleado}>
        Eliminar
      </button>

      <button
        style={styles.cancelButton}
        onClick={() => navigate("/employees/manage")}
      >
        Cancelar
      </button>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: 600,
    margin: "40px auto",
    fontFamily: "'Roboto', sans-serif",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginBottom: 20,
  },
  deleteButton: {
    backgroundColor: "#c62828",
    padding: "10px 20px",
    color: "white",
    border: "none",
    borderRadius: 5,
    cursor: "pointer",
    marginRight: 10,
  },
  cancelButton: {
    backgroundColor: "#9e9e9e",
    padding: "10px 20px",
    color: "white",
    border: "none",
    borderRadius: 5,
    cursor: "pointer",
  },
};

export default EmployeeDelete;
