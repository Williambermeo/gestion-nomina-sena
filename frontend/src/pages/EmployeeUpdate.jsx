import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

// Defino la URL base del API para empleados
const API_URL = "http://localhost:8080/api/empleados";

/*
 * Este componente me permite actualizar la información
 * de un empleado previamente registrado en el sistema.
 */
function EmployeeUpdate() {
  // Utilizo useNavigate para redirigir entre vistas
  const navigate = useNavigate();

  // Obtengo el id del empleado desde la URL
  const { id } = useParams(); // id REAL (Long)

  /*
   * Defino el estado inicial del formulario,
   * el cual contiene todos los campos del empleado.
   */
  const initialFormState = {
    id: "",
    tipoIdentificacion: "",
    identificacion: "",
    primerNombre: "",
    segundoNombre: "",
    primerApellido: "",
    segundoApellido: "",
    telefono: "",
    direccion: "",
    dependencia: "",
    cargo: "",
    salarioBase: "",
  };

  // Estado para manejar los datos del formulario
  const [form, setForm] = useState(initialFormState);

  /*
   * Este efecto se ejecuta al cargar el componente
   * y se encarga de consultar el empleado desde el backend.
   */
  useEffect(() => {
    fetch(`${API_URL}/${id}`, {
      headers: {
        "Rol": sessionStorage.getItem("rol"),
      },
    })
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then((data) => setForm(data))
      .catch(() => {
        alert("Empleado no encontrado.");
        navigate("/employees/manage");
      });
  }, [id, navigate]);

  /*
   * Este método maneja los cambios en los campos del formulario
   * y actualiza el estado correspondiente.
   */
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  /*
   * Este método se encarga de enviar la información actualizada
   * del empleado al backend.
   */
  const handleUpdate = async (e) => {
    e.preventDefault();

    /*
     * Valido que todos los campos obligatorios estén completos
     * antes de realizar la actualización.
     */
    if (
      !form.tipoIdentificacion ||
      !form.identificacion ||
      !form.primerNombre ||
      !form.primerApellido ||
      !form.telefono ||
      !form.direccion ||
      !form.dependencia ||
      !form.cargo ||
      !form.salarioBase
    ) {
      alert("Por favor completa todos los campos obligatorios.");
      return;
    }

    try {
      // Envío la información actualizada al backend
      const response = await fetch(`${API_URL}/${form.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Rol": sessionStorage.getItem("rol"),
        },
        body: JSON.stringify(form),
      });

      if (!response.ok) throw new Error();

      alert("Empleado actualizado correctamente.");
      navigate("/employees/manage");
    } catch (error) {
      alert("Error al actualizar empleado.");
    }
  };

  /*
   * Este método cancela la operación
   * y redirige a la vista de gestión de empleados.
   */
  const handleCancel = () => navigate("/employees/manage");

  return (
    <div style={styles.container}>
      <h1>Actualizar Empleado</h1>

      <form style={styles.form} onSubmit={handleUpdate}>
        <label style={styles.label}>Tipo de Identificación *</label>
        <select
          name="tipoIdentificacion"
          value={form.tipoIdentificacion}
          onChange={handleChange}
          style={styles.input}
        >
          <option value="">Seleccione...</option>
          <option value="Cédula">Cédula</option>
          <option value="Cédula de Extranjería">Cédula de Extranjería</option>
          <option value="PPT">PPT</option>
          <option value="Pasaporte">Pasaporte</option>
          <option value="Salvoconducto">Salvoconducto</option>
        </select>

        <label style={styles.label}>Número de Identificación *</label>
        <input
          type="text"
          name="identificacion"
          value={form.identificacion}
          disabled
          style={styles.input}
        />

        <label style={styles.label}>Primer Nombre *</label>
        <input
          type="text"
          name="primerNombre"
          value={form.primerNombre}
          onChange={handleChange}
          style={styles.input}
        />

        <label style={styles.label}>Segundo Nombre</label>
        <input
          type="text"
          name="segundoNombre"
          value={form.segundoNombre || ""}
          onChange={handleChange}
          style={styles.input}
        />

        <label style={styles.label}>Primer Apellido *</label>
        <input
          type="text"
          name="primerApellido"
          value={form.primerApellido}
          onChange={handleChange}
          style={styles.input}
        />

        <label style={styles.label}>Segundo Apellido</label>
        <input
          type="text"
          name="segundoApellido"
          value={form.segundoApellido || ""}
          onChange={handleChange}
          style={styles.input}
        />

        <label style={styles.label}>Teléfono *</label>
        <input
          type="text"
          name="telefono"
          value={form.telefono}
          onChange={handleChange}
          style={styles.input}
        />

        <label style={styles.label}>Dirección *</label>
        <input
          type="text"
          name="direccion"
          value={form.direccion}
          onChange={handleChange}
          style={styles.input}
        />

        <label style={styles.label}>Dependencia *</label>
        <input
          type="text"
          name="dependencia"
          value={form.dependencia}
          onChange={handleChange}
          style={styles.input}
        />

        <label style={styles.label}>Cargo *</label>
        <input
          type="text"
          name="cargo"
          value={form.cargo}
          onChange={handleChange}
          style={styles.input}
        />

        <label style={styles.label}>Salario Base *</label>
        <input
          type="number"
          name="salarioBase"
          value={form.salarioBase}
          onChange={handleChange}
          style={styles.input}
        />

        <div style={styles.buttonContainer}>
          <button type="submit" style={styles.createButton}>
            Actualizar
          </button>

          <button
            type="button"
            style={styles.cancelButton}
            onClick={handleCancel}
          >
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
}

/*
 * Defino los estilos del componente
 * utilizando un objeto JavaScript.
 */
const styles = {
  container: {
    maxWidth: 600,
    margin: "40px auto",
    fontFamily: "'Roboto', sans-serif",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: 15,
    marginTop: 30,
  },
  label: {
    fontSize: 16,
    fontWeight: "bold",
  },
  input: {
    padding: "10px",
    fontSize: 16,
    borderRadius: 5,
    border: "1px solid #ccc",
  },
  buttonContainer: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: 20,
  },
  createButton: {
    backgroundColor: "#4caf50",
    padding: "10px 20px",
    color: "white",
    border: "none",
    borderRadius: 5,
    cursor: "pointer",
    fontWeight: "bold",
  },
  cancelButton: {
    backgroundColor: "#c62828",
    padding: "10px 20px",
    color: "white",
    border: "none",
    borderRadius: 5,
    cursor: "pointer",
    fontWeight: "bold",
  },
};

export default EmployeeUpdate;
