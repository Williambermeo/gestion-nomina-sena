import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";

// Librerías para exportar la nómina
import { jsPDF } from "jspdf";
import * as XLSX from "xlsx";

// URLs del backend
const API_EMPLEADOS = "http://localhost:8080/api/empleados";
const API_NOMINA = "http://localhost:8080/api/nomina";

/*
 * Este componente me permite calcular la nómina de un empleado,
 * mostrar el desprendible y generar archivos en PDF o Excel.
 */
function PayrollCalculate() {
  // Utilizo useNavigate para redirigir entre vistas
  const navigate = useNavigate();

  // Estados para la búsqueda del empleado
  const [tipoId, setTipoId] = useState("");
  const [idEmpleado, setIdEmpleado] = useState("");

  // Estado para almacenar la nómina calculada
  const [nomina, setNomina] = useState(null);

  // Estado para controlar el modal de guardado
  const [showSaveModal, setShowSaveModal] = useState(false);

  // Referencia a la tabla para exportar PDF y Excel
  const tableRef = useRef();

  /*
   * Este método se encarga de generar la nómina
   * consultando primero el empleado y luego
   * llamando al backend para realizar el cálculo real.
   */
  const handleGenerate = async () => {
    if (!tipoId || !idEmpleado) {
      alert("Debes llenar todos los campos.");
      return;
    }

    try {
      // Busco el empleado por tipo y número de identificación
      const responseEmpleado = await fetch(
        `${API_EMPLEADOS}/buscar?tipo=${encodeURIComponent(
          tipoId
        )}&identificacion=${encodeURIComponent(idEmpleado)}`
      );

      if (!responseEmpleado.ok) {
        alert("Empleado no encontrado");
        return;
      }

      const empleado = await responseEmpleado.json();

      // Solicito al backend el cálculo de la nómina del empleado
      const responseNomina = await fetch(
        `${API_NOMINA}/calcular/${empleado.id}`,
        { method: "POST" }
      );

      if (!responseNomina.ok) {
        const errorMsg = await responseNomina.text();
        alert(errorMsg || "Error al calcular la nómina");
        return;
      }

      const nominaCalculada = await responseNomina.json();
      setNomina(nominaCalculada);

    } catch (error) {
      console.error(error);
      alert("Error al conectar con el servidor");
    }
  };

  /*
   * Este método limpia el formulario
   * y reinicia el estado del componente.
   */
  const handleClear = () => {
    setTipoId("");
    setIdEmpleado("");
    setNomina(null);
  };

  /*
   * Este método genera un archivo PDF
   * a partir del desprendible de nómina.
   */
  const guardarPDF = () => {
    const doc = new jsPDF("p", "pt", "letter");
    doc.html(tableRef.current, {
      callback: function (pdf) {
        pdf.save("nomina.pdf");
      },
      margin: [20, 20, 20, 20],
    });
    setShowSaveModal(false);
  };

  /*
   * Este método genera un archivo Excel
   * con la información de la nómina.
   */
  const guardarXLS = () => {
    const worksheet = XLSX.utils.table_to_sheet(tableRef.current);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Nomina");
    XLSX.writeFile(workbook, "nomina.xlsx");
    setShowSaveModal(false);
  };

  /*
   * Este método envía el desprendible
   * directamente a la impresora.
   */
  const imprimir = () => window.print();

  return (
    <div style={styles.container}>
      <h1>Calcular Nómina</h1>

      {/* Formulario de búsqueda */}
      {!nomina && (
        <>
          <div style={styles.formGroup}>
            <label>Tipo de identificación:</label>
            <select
              style={styles.input}
              value={tipoId}
              onChange={(e) => setTipoId(e.target.value)}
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
            <label>Número de identificación:</label>
            <input
              type="text"
              style={styles.input}
              value={idEmpleado}
              onChange={(e) => setIdEmpleado(e.target.value)}
            />
          </div>

          <div style={styles.buttonsRow}>
            <button style={styles.button} onClick={handleGenerate}>
              Generar Nómina
            </button>
            <button style={styles.buttonSecondary} onClick={handleClear}>
              Limpiar
            </button>
            <button
              style={styles.buttonCancel}
              onClick={() => navigate("/payroll")}
            >
              Cancelar
            </button>
          </div>
        </>
      )}

      {/* Resultado del cálculo */}
      {nomina && (
        <div style={styles.result}>
          <h2>Desprendible de Nómina</h2>

          <table ref={tableRef} style={styles.table} border="1" cellPadding="8">
            <tbody>
              <tr>
                <th>Empleado:</th>
                <td>
                  {nomina.empleado.primerNombre}{" "}
                  {nomina.empleado.primerApellido}
                </td>
              </tr>

              <tr>
                <th>Identificación:</th>
                <td>
                  {nomina.empleado.tipoIdentificacion}{" "}
                  {nomina.empleado.identificacion}
                </td>
              </tr>

              <tr>
                <th>Periodo:</th>
                <td>{nomina.periodo}</td>
              </tr>

              <tr>
                <th colSpan="2"><u>Ingresos</u></th>
              </tr>

              <tr>
                <th>Salario Base:</th>
                <td>${nomina.salarioBase.toLocaleString()}</td>
              </tr>

              <tr>
                <th>
                  Horas Extras: {nomina.horasExtras} × $
                  {nomina.valorHoraExtra.toLocaleString()}
                </th>
                <td>${nomina.totalHorasExtras.toLocaleString()}</td>
              </tr>

              <tr>
                <th>Auxilio Transporte:</th>
                <td>${nomina.auxilioTransporte.toLocaleString()}</td>
              </tr>

              <tr>
                <th>Comisión:</th>
                <td>${nomina.comision.toLocaleString()}</td>
              </tr>

              <tr>
                <th><strong>Total Ingresos:</strong></th>
                <td><strong>${nomina.ingresos.toLocaleString()}</strong></td>
              </tr>

              <tr>
                <th colSpan="2"><u>Deducciones</u></th>
              </tr>

              <tr>
                <th>Salud (4%):</th>
                <td>${nomina.salud.toLocaleString()}</td>
              </tr>

              <tr>
                <th>Pensión (4%):</th>
                <td>${nomina.pension.toLocaleString()}</td>
              </tr>

              <tr>
                <th>ARL:</th>
                <td>${nomina.arl.toLocaleString()}</td>
              </tr>

              <tr>
                <th>Total Deducciones:</th>
                <td>${nomina.deducciones.toLocaleString()}</td>
              </tr>

              <tr>
                <th><strong>Neto a Pagar:</strong></th>
                <td>
                  <strong>${nomina.neto.toLocaleString()}</strong>
                </td>
              </tr>
            </tbody>
          </table>

          <div style={styles.buttonsRow}>
            <button style={styles.button} onClick={imprimir}>
              Imprimir
            </button>
            <button
              style={styles.buttonSecondary}
              onClick={() => setShowSaveModal(true)}
            >
              Guardar como...
            </button>
            <button style={styles.buttonCancel} onClick={handleClear}>
              Volver
            </button>
          </div>
        </div>
      )}

      {/* Modal para guardar archivos */}
      {showSaveModal && (
        <div style={modalStyles.overlay}>
          <div style={modalStyles.modal}>
            <h3>Guardar como...</h3>
            <button style={modalStyles.btn} onClick={guardarPDF}>
              Guardar como PDF
            </button>
            <button style={modalStyles.btn} onClick={guardarXLS}>
              Guardar como XLS
            </button>
            <button
              style={modalStyles.close}
              onClick={() => setShowSaveModal(false)}
            >
              Cancelar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/*
 * Defino los estilos generales del componente.
 */
const styles = {
  container: {
    maxWidth: 700,
    margin: "40px auto",
    fontFamily: "'Roboto', sans-serif",
    textAlign: "center",
  },
  formGroup: {
    marginBottom: 18,
    textAlign: "left",
  },
  input: {
    width: "100%",
    padding: 8,
    fontSize: 16,
    borderRadius: 5,
    border: "1px solid gray",
    marginTop: 5,
  },
  buttonsRow: {
    display: "flex",
    gap: 10,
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
  buttonSecondary: {
    padding: "10px 20px",
    backgroundColor: "#ffa000",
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
  result: {
    marginTop: 30,
    padding: 20,
    border: "1px solid #ccc",
    borderRadius: 10,
    textAlign: "left",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
  },
};

const modalStyles = {
  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "rgba(0,0,0,0.4)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  modal: {
    background: "#fff",
    padding: "25px",
    borderRadius: "8px",
    textAlign: "center",
    width: "300px",
  },
  btn: {
    width: "100%",
    padding: "10px",
    margin: "8px 0",
    borderRadius: "5px",
    cursor: "pointer",
    background: "#2b6cb0",
    color: "white",
    border: "none",
  },
  close: {
    width: "100%",
    padding: "10px",
    marginTop: "10px",
    borderRadius: "5px",
    border: "none",
    cursor: "pointer",
    background: "#ccc",
  },
};

export default PayrollCalculate;
