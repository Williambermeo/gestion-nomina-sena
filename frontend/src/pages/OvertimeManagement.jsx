import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

// Defino las URLs base del backend
const API_EMPLEADOS = "http://localhost:8080/api/empleados";
const API_HORAS = "http://localhost:8080/api/horas-extras";

/*
 * Defino un mapa para convertir los códigos cortos
 * del tipo de identificación a su nombre completo.
 */
const tipoIdMap = {
  CC: "Cédula",
  CE: "Cédula de extranjería",
  PPT: "PPT",
  PAS: "Pasaporte",
  SC: "Salvoconducto",
};

/*
 * Este componente me permite gestionar las horas extras de los empleados.
 * Incluye la búsqueda del empleado, el registro de horas extras
 * y la consulta de reportes.
 */
function ExtraHoursManagement() {
  // Utilizo useNavigate para la navegación entre vistas
  const navigate = useNavigate();
  const rol = sessionStorage.getItem("rol");

  // 🔐 VALIDACIÓN DE ROL
  useEffect(() => {
    if (rol !== "ADMIN" && rol !== "RRHH" && rol !== "SUPERVISOR") {
      alert("No tienes permisos para gestionar horas extras");
      navigate("/dashboard");
    }
  }, [rol, navigate]);

  // Estados para la búsqueda del empleado
  const [tipoId, setTipoId] = useState("");
  const [idEmpleado, setIdEmpleado] = useState("");
  const [empleado, setEmpleado] = useState(null);

  // Estados para el registro de horas extras
  const [fecha, setFecha] = useState("");
  const [horaInicio, setHoraInicio] = useState("");
  const [horaFin, setHoraFin] = useState("");
  const [motivo, setMotivo] = useState("");
  const [autorizadoPor, setAutorizadoPor] = useState("");

  // Estados para el reporte de horas extras
  const [showReporte, setShowReporte] = useState(false);
  const [horasExtrasRegistradas, setHorasExtrasRegistradas] = useState([]);
  const [notFound, setNotFound] = useState(false);

  /*
   * Este método se encarga de buscar un empleado
   * a partir de su tipo y número de identificación.
   */
  const buscarEmpleado = async () => {
    if (!tipoId || !idEmpleado) {
      alert("Seleccione tipo y número de identificación");
      return;
    }

    const tipoTexto = tipoIdMap[tipoId] || tipoId;

    try {
      const res = await fetch(
        `${API_EMPLEADOS}/buscar?tipo=${encodeURIComponent(
          tipoTexto
        )}&identificacion=${encodeURIComponent(idEmpleado)}`,
        {
          headers: {
            Rol: rol,
          },
        }
      );

      if (!res.ok) {
        setNotFound(true);
        setTimeout(() => setNotFound(false), 2500);
        return;
      }

      const emp = await res.json();
      setEmpleado(emp);
    } catch (error) {
      console.error(error);
      alert("Error al conectar con el servidor");
    }
  };

  /*
   * Este método calcula la cantidad de horas extras
   * a partir de la hora de inicio y la hora de fin.
   */
  const calcularHorasExtras = () => {
    if (!horaInicio || !horaFin) return 0;

    const [hiH, hiM] = horaInicio.split(":").map(Number);
    const [hfH, hfM] = horaFin.split(":").map(Number);

    const inicio = hiH * 60 + hiM;
    const fin = hfH * 60 + hfM;

    if (fin <= inicio) {
      alert("Hora fin debe ser mayor que hora inicio");
      return 0;
    }

    return (fin - inicio) / 60;
  };

  /*
   * Este método registra las horas extras del empleado
   * enviando la información al backend.
   */
  const registrarHorasExtras = async () => {
    if (!empleado) {
      alert("Debe cargar un empleado primero");
      return;
    }

    if (!fecha || !horaInicio || !horaFin || !motivo || !autorizadoPor) {
      alert("Complete todos los campos");
      return;
    }

    const horas = calcularHorasExtras();
    if (horas <= 0) return;

    const payload = {
      empleado: { id: empleado.id },
      fecha,
      horaInicio,
      horaFin,
      horas,
      motivo,
      autorizadoPor,
    };

    try {
      const res = await fetch(`${API_HORAS}/registrar`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Rol: rol,
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        alert("Error al registrar horas extras, Verifique permisos");
        return;
      }

      consultarHorasExtras();
    } catch (error) {
      console.error(error);
      alert("Error al conectar con el servidor");
    }
  };

  /*
   * Este método consulta las horas extras registradas
   * para el empleado seleccionado.
   */
  const consultarHorasExtras = async () => {
    if (!empleado) {
      alert("Debe cargar un empleado primero");
      return;
    }

    try {
      const res = await fetch(`${API_HORAS}/empleado/${empleado.id}`, {
        headers: {
          Rol: rol,
        },
      });

      if (!res.ok) {
        alert("Error al consultar horas extras, Verifique Permisos");
        return;
      }

      const data = await res.json();

      if (data.length === 0) {
        alert("No hay horas extras registradas");
        return;
      }

      setHorasExtrasRegistradas(data);
      setShowReporte(true);
    } catch (error) {
      console.error(error);
      alert("Error al conectar con el servidor");
    }
  };

  /*
   * Este método cancela la operación y regresa al dashboard.
   */
  const cancelar = () => navigate("/dashboard");

  /*
   * Este método reinicia el formulario y vuelve
   * a la vista inicial del módulo.
   */
  const volverAtras = () => {
    setShowReporte(false);
    setEmpleado(null);
    setTipoId("");
    setIdEmpleado("");
    setFecha("");
    setHoraInicio("");
    setHoraFin("");
    setMotivo("");
    setAutorizadoPor("");
    setHorasExtrasRegistradas([]);
  };
  /*
   * Calculo el total de horas extras registradas
   * para mostrarlo en el reporte.
   */
  const totalHorasExtras = horasExtrasRegistradas.reduce(
    (acc, r) => acc + (r.horas || 0),
    0
  );

  return (
    <div style={styles.container}>
      <h1>Gestión de Horas Extras</h1>

      {!showReporte && (
        <>
          <div style={styles.formGroup}>
            <label>Tipo de identificación:</label>
            <select
              style={styles.input}
              value={tipoId}
              onChange={(e) => setTipoId(e.target.value)}
            >
              <option value="">Seleccione...</option>
              <option value="CC">Cédula</option>
              <option value="CE">Cédula de extranjería</option>
              <option value="PPT">PPT</option>
              <option value="PAS">Pasaporte</option>
              <option value="SC">Salvoconducto</option>
            </select>

            <label>Número de identificación:</label>
            <input
              style={styles.input}
              value={idEmpleado}
              onChange={(e) => setIdEmpleado(e.target.value)}
            />

            <div style={{ display: "flex", gap: 10 }}>
              <button style={styles.button} onClick={buscarEmpleado}>
                Cargar Empleado
              </button>
              <button
                style={styles.buttonSecondary}
                onClick={consultarHorasExtras}
              >
                Consultar Horas Extras
              </button>
              <button style={styles.buttonCancel} onClick={cancelar}>
                Cancelar
              </button>
            </div>
          </div>

          {empleado && (
            <>
              <table style={styles.table}>
                <tbody>
                  <tr>
                    <th>Nombre</th>
                    <td>{empleado.primerNombre}</td>
                  </tr>
                  <tr>
                    <th>Apellido</th>
                    <td>{empleado.primerApellido}</td>
                  </tr>
                  <tr>
                    <th>Tipo ID</th>
                    <td>{empleado.tipoIdentificacion}</td>
                  </tr>
                  <tr>
                    <th>Número ID</th>
                    <td>{empleado.identificacion}</td>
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

              <div style={styles.formGroup}>
                <label>Fecha:</label>
                <input
                  type="date"
                  style={styles.input}
                  value={fecha}
                  onChange={(e) => setFecha(e.target.value)}
                />

                <label>Periodo:</label>
                <div style={{ display: "flex", gap: 10 }}>
                  <input
                    type="time"
                    style={styles.input}
                    value={horaInicio}
                    onChange={(e) => setHoraInicio(e.target.value)}
                  />
                  <input
                    type="time"
                    style={styles.input}
                    value={horaFin}
                    onChange={(e) => setHoraFin(e.target.value)}
                  />
                </div>

                <label>Motivo:</label>
                <input
                  style={styles.input}
                  value={motivo}
                  onChange={(e) => setMotivo(e.target.value)}
                />

                <label>Autorizado por:</label>
                <input
                  style={styles.input}
                  value={autorizadoPor}
                  onChange={(e) => setAutorizadoPor(e.target.value)}
                />

                <button style={styles.button} onClick={registrarHorasExtras}>
                  Registrar
                </button>
              </div>
            </>
          )}
        </>
      )}

      {showReporte && (
        <div style={styles.reporte}>
          <h2>Reporte de Horas Extras</h2>

          <table style={styles.table}>
            <thead>
              <tr>
                <th>Fecha</th>
                <th>Inicio</th>
                <th>Fin</th>
                <th>Horas</th>
                <th>Motivo</th>
                <th>Autorizado</th>
              </tr>
            </thead>
            <tbody>
              {horasExtrasRegistradas.map((r, i) => (
                <tr key={i}>
                  <td>{r.fecha}</td>
                  <td>{r.horaInicio}</td>
                  <td>{r.horaFin}</td>
                  <td>{r.horas.toFixed(2)}</td>
                  <td>{r.motivo}</td>
                  <td>{r.autorizadoPor}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h3>Total Horas Extras: {totalHorasExtras.toFixed(2)}</h3>

          <button style={styles.button} onClick={volverAtras}>
            Atrás
          </button>
          <button style={styles.buttonCancel} onClick={cancelar}>
            Cancelar
          </button>
        </div>
      )}
    </div>
  );
}

/*
 * Defino los estilos del componente
 * utilizando un objeto JavaScript.
 */
const styles = {
  container: {
    maxWidth: 700,
    margin: "40px auto",
    fontFamily: "'Roboto', sans-serif",
    textAlign: "center",
  },
  formGroup: {
    display: "flex",
    flexDirection: "column",
    gap: 12,
    marginBottom: 20,
    maxWidth: 400,
    marginLeft: "auto",
    marginRight: "auto",
  },
  input: {
    padding: 8,
    borderRadius: 5,
    border: "1px solid #ccc",
  },
  button: {
    padding: "12px 25px",
    fontSize: 16,
    backgroundColor: "#00bcd4",
    color: "white",
    border: "none",
    borderRadius: 5,
    cursor: "pointer",
    marginTop: 15,
  },
  buttonSecondary: {
    padding: "12px 25px",
    fontSize: 16,
    backgroundColor: "#ffa000",
    color: "white",
    border: "none",
    borderRadius: 5,
    cursor: "pointer",
    marginTop: 15,
  },
  buttonCancel: {
    padding: "12px 25px",
    fontSize: 16,
    backgroundColor: "#c62828",
    color: "white",
    border: "none",
    borderRadius: 5,
    cursor: "pointer",
    marginTop: 15,
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: 20,
  },
  reporte: {
    textAlign: "left",
    maxWidth: 700,
    margin: "40px auto",
    backgroundColor: "#e1f5fe",
    padding: 20,
    borderRadius: 8,
  },
};

export default ExtraHoursManagement;
