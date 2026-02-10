import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

/*
 * Este componente me permite buscar un empleado
 * por tipo y número de identificación.
 */
function EmployeeSearch() {
  // Utilizo useNavigate para redirigir entre vistas
  const navigate = useNavigate();

  // Estados para manejar los datos de búsqueda
  const [searchType, setSearchType] = useState("");
  const [searchId, setSearchId] = useState("");

  // Estados para manejar el resultado de la búsqueda
  const [employee, setEmployee] = useState(null);
  const [notFound, setNotFound] = useState(false);

  /*
   * Este método se encarga de realizar la búsqueda del empleado
   * consumiendo el endpoint del backend.
   */
  const handleSearch = async () => {
    // Valido que ambos campos estén llenos
    if (!searchType || !searchId) {
      alert("Debes llenar todos los campos para buscar.");
      return;
    }

    try {
      // Realizo la petición al backend enviando los parámetros de búsqueda
      const response = await fetch(
        `http://localhost:8080/api/empleados/buscar?tipo=${encodeURIComponent(
          searchType
        )}&identificacion=${encodeURIComponent(searchId)}`,
        {
          headers: {
            "Rol": sessionStorage.getItem("rol"),
          },
        }
      );

      // Si el empleado no existe, muestro el mensaje correspondiente
      if (!response.ok) {
        setEmployee(null);
        setNotFound(true);
        setTimeout(() => setNotFound(false), 2500);
        return;
      }

      // Si la búsqueda es exitosa, guardo los datos del empleado
      const data = await response.json();
      setEmployee(data);
    } catch (error) {
      // Manejo errores de conexión con el servidor
      console.error("Error buscando empleado:", error);
      alert("Error al conectar con el servidor");
    }
  };

  /*
   * Este método limpia los campos del formulario
   * y reinicia los estados.
   */
  const handleClear = () => {
    setSearchType("");
    setSearchId("");
    setEmployee(null);
    setNotFound(false);
  };

  /*
   * Este método cancela la operación
   * y redirige a la vista de gestión de empleados.
   */
  const handleCancel = () => {
    navigate("/employees/manage");
  };

  return (
    <div style={styles.container}>
      <h1>Búsqueda de Empleados</h1>

      {/* Formulario de búsqueda */}
      {!employee && (
        <div style={styles.card}>
          <div style={styles.formGroup}>
            <label>Tipo de Identificación:</label>
            <select
              style={styles.input}
              value={searchType}
              onChange={(e) => setSearchType(e.target.value)}
            >
              <option value="">Seleccione...</option>
              <option value="Cédula">Cédula</option>
              <option value="Cédula de extranjería">Cédula de extranjería</option>
              <option value="PPT">PPT</option>
              <option value="Pasaporte">Pasaporte</option>
              <option value="Salvoconducto">Salvoconducto</option>
            </select>
          </div>

          <div style={styles.formGroup}>
            <label>Número de Identificación:</label>
            <input
              type="text"
              style={styles.input}
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
            />
          </div>

          <div style={styles.buttonsRow}>
            <button style={styles.button} onClick={handleSearch}>
              Buscar
            </button>

            <button style={styles.buttonSecondary} onClick={handleClear}>
              Limpiar
            </button>

            <button style={styles.buttonCancel} onClick={handleCancel}>
              Cancelar
            </button>
          </div>
        </div>
      )}

      {/* Mensaje cuando no se encuentra el empleado */}
      {notFound && <p style={styles.notFound}>Empleado no encontrado.</p>}

      {/* Resultado de la búsqueda */}
      {employee && (
        <div style={styles.resultBox}>
          <h2>
            Resultado:{" "}
            <span>
              {employee.primerNombre} {employee.segundoNombre}{" "}
              {employee.primerApellido} {employee.segundoApellido}
            </span>
          </h2>

          <p><strong>Tipo ID:</strong> {employee.tipoIdentificacion}</p>
          <p><strong>ID:</strong> {employee.identificacion}</p>
          <p><strong>Teléfono:</strong> {employee.telefono}</p>
          <p><strong>Dirección:</strong> {employee.direccion}</p>
          <p><strong>Dependencia:</strong> {employee.dependencia}</p>
          <p><strong>Cargo:</strong> {employee.cargo}</p>
          <p><strong>Salario base:</strong> ${employee.salarioBase}</p>

          <div style={styles.buttonsRow}>
            <button
              style={styles.button}
              onClick={() =>
                navigate(`/employees/update/${employee.id}`)
              }
            >
              Actualizar Empleado
            </button>

            <button
              style={styles.buttonSecondary}
              onClick={() => navigate(`/employees/delete/${employee.id}`)}
            >
              Eliminar Empleado
            </button>


            <button style={styles.buttonCancel} onClick={handleClear}>
              Cancelar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/*
 * Defino los estilos del componente utilizando un objeto JavaScript
 * para mantener todo el diseño en el mismo archivo.
 */
const styles = {
  container: {
    maxWidth: 600,
    margin: "40px auto",
    fontFamily: "'Roboto', sans-serif",
    textAlign: "center",
  },
  card: {
    border: "1px solid #ccc",
    padding: 20,
    borderRadius: 10,
    marginTop: 20,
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
    gap: 10,
    justifyContent: "center",
    marginTop: 20,
  },
  button: {
    padding: "10px 15px",
    backgroundColor: "#00bcd4",
    color: "white",
    border: "none",
    borderRadius: 5,
    cursor: "pointer",
  },
  buttonSecondary: {
    padding: "10px 15px",
    backgroundColor: "#ffa000",
    color: "white",
    border: "none",
    borderRadius: 5,
    cursor: "pointer",
  },
  buttonCancel: {
    padding: "10px 15px",
    backgroundColor: "#c62828",
    color: "white",
    border: "none",
    borderRadius: 5,
    cursor: "pointer",
  },
  notFound: {
    color: "red",
    fontWeight: "bold",
    marginTop: 10,
  },
  resultBox: {
    marginTop: 30,
    padding: 20,
    border: "1px solid #ccc",
    borderRadius: 10,
    textAlign: "left",
  },
};

export default EmployeeSearch;
