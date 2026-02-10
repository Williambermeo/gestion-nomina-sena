import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { jsPDF } from "jspdf";
import * as XLSX from "xlsx";

const API_EMPLEADOS = "http://localhost:8080/api/empleados";
const API_NOMINA = "http://localhost:8080/api/nomina";

function ConsultaNomina() {
  const navigate = useNavigate();
  const rol = sessionStorage.getItem("rol");

  const [tipoId, setTipoId] = useState("");
  const [idEmpleado, setIdEmpleado] = useState("");
  const [mes, setMes] = useState("");
  const [anio, setAnio] = useState("");
  const [resultado, setResultado] = useState(null);
  const [showSaveModal, setShowSaveModal] = useState(false);

  const tableRef = useRef();

  // 🔐 VALIDACIÓN DE ROL
  useEffect(() => {
    if (rol !== "ADMIN" && rol !== "RRHH") {
      alert("No tienes permisos para consultar nómina");
      navigate("/dashboard");
    }
  }, [rol, navigate]);

  // 🔎 CONSULTAR NÓMINA DESDE BACKEND
  const handleSearch = async () => {
    if (!tipoId || !idEmpleado || !mes || !anio) {
      alert("Debes ingresar tipo, identificación, mes y año");
      return;
    }

    try {
      // 1️⃣ Buscar empleado
      const resEmpleado = await fetch(
        `${API_EMPLEADOS}/buscar?tipo=${encodeURIComponent(
          tipoId
        )}&identificacion=${encodeURIComponent(idEmpleado)}`,
        {
          headers: {
            Rol: rol,
          },
        }
      );

      if (!resEmpleado.ok) {
        alert("Empleado no encontrado");
        return;
      }

      const empleado = await resEmpleado.json();

      // 2️⃣ Consultar nómina por periodo
      const resNomina = await fetch(
        `${API_NOMINA}/consultar?empleadoId=${empleado.id}&mes=${mes}&anio=${anio}`,
        {
          headers: {
            Rol: rol,
          },
        }
      );

      if (resNomina.status === 404) {
        alert("No existe nómina para ese periodo");
        return;
      }

      if (!resNomina.ok) {
        alert("Error al consultar la nómina");
        return;
      }

      const nomina = await resNomina.json();
      setResultado(nomina);

    } catch (error) {
      console.error(error);
      alert("Error al conectar con el servidor");
    }
  };

  // 📄 PDF
  const guardarPDF = () => {
    const doc = new jsPDF("p", "pt", "letter");
    doc.html(tableRef.current, {
      callback: (pdf) => pdf.save("nomina_consulta.pdf"),
      margin: [20, 20, 20, 20],
    });
    setShowSaveModal(false);
  };

  // 📊 EXCEL
  const guardarXLS = () => {
    const worksheet = XLSX.utils.table_to_sheet(tableRef.current);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Nomina");
    XLSX.writeFile(workbook, "nomina_consulta.xlsx");
    setShowSaveModal(false);
  };

  return (
    <div style={styles.container}>
      <h1>Consultar Nómina</h1>

      {!resultado && (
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
              <option value="Cédula de extranjería">
                Cédula de extranjería
              </option>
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

          <div style={styles.formGroup}>
            <label>Mes:</label>
            <select
              style={styles.input}
              value={mes}
              onChange={(e) => setMes(e.target.value)}
            >
              <option value="">Seleccione...</option>
              <option value="1">Enero</option>
              <option value="2">Febrero</option>
              <option value="3">Marzo</option>
              <option value="4">Abril</option>
              <option value="5">Mayo</option>
              <option value="6">Junio</option>
              <option value="7">Julio</option>
              <option value="8">Agosto</option>
              <option value="9">Septiembre</option>
              <option value="10">Octubre</option>
              <option value="11">Noviembre</option>
              <option value="12">Diciembre</option>
            </select>
          </div>

          <div style={styles.formGroup}>
            <label>Año:</label>
            <input
              type="number"
              style={styles.input}
              value={anio}
              onChange={(e) => setAnio(e.target.value)}
              placeholder="2026"
            />
          </div>

          <div style={styles.buttonsRow}>
            <button style={styles.button} onClick={handleSearch}>
              Consultar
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

      {resultado && (
        <div style={styles.result}>
          <h2>Desprendible de Nómina</h2>

          <table
            ref={tableRef}
            style={styles.table}
            border="1"
            cellPadding="8"
          >
            <tbody>
              <tr>
                <th>Empleado:</th>
                <td>
                  {resultado.empleado.primerNombre}{" "}
                  {resultado.empleado.primerApellido}
                </td>
              </tr>

              <tr>
                <th>Identificación:</th>
                <td>
                  {resultado.empleado.tipoIdentificacion}{" "}
                  {resultado.empleado.identificacion}
                </td>
              </tr>

              <tr>
                <th>Periodo:</th>
                <td>{resultado.periodo}</td>
              </tr>

              <tr>
                <th>Salario base:</th>
                <td>${Number(resultado.salarioBase || 0).toLocaleString()}</td>
              </tr>

              <tr>
                <th>Horas extras:</th>
                <td>{resultado.horasExtras || 0}</td>
              </tr>

              <tr>
                <th>Valor hora extra:</th>
                <td>${Number(resultado.valorHoraExtra || 0).toLocaleString()}</td>
              </tr>

              <tr>
                <th>Total horas extras:</th>
                <td>${Number(resultado.totalHorasExtras || 0).toLocaleString()}</td>
              </tr>

              <tr>
                <th>Ventas:</th>
                <td>${Number(resultado.ventas || 0).toLocaleString()}</td>
              </tr>

              <tr>
                <th>Comisión:</th>
                <td>${Number(resultado.comision || 0).toLocaleString()}</td>
              </tr>

              <tr>
                <th>Auxilio de transporte:</th>
                <td>${Number(resultado.auxilioTransporte || 0).toLocaleString()}</td>
              </tr>

              <tr>
                <th><u>Ingresos</u></th>
                <td>${Number(resultado.ingresos || 0).toLocaleString()}</td>
              </tr>

              <tr>
                <th>Salud (4%):</th>
                <td>${Number(resultado.salud || 0).toLocaleString()}</td>
              </tr>

              <tr>
                <th>Pensión (4%):</th>
                <td>${Number(resultado.pension || 0).toLocaleString()}</td>
              </tr>

              <tr>
                <th>ARL:</th>
                <td>${Number(resultado.arl || 0).toLocaleString()}</td>
              </tr>

              <tr>
                <th><u>Deducciones</u></th>
                <td>${Number(resultado.deducciones || 0).toLocaleString()}</td>
              </tr>

              <tr>
                <th><strong>Neto a pagar:</strong></th>
                <td>
                  <strong>${Number(resultado.neto || 0).toLocaleString()}</strong>
                </td>
              </tr>
            </tbody>
          </table>

          <div style={styles.buttonsRow}>
            <button style={styles.button} onClick={() => window.print()}>
              Imprimir
            </button>
            <button
              style={styles.buttonSecondary}
              onClick={() => setShowSaveModal(true)}
            >
              Guardar como...
            </button>
            <button
              style={styles.buttonCancel}
              onClick={() => setResultado(null)}
            >
              Volver
            </button>
          </div>
        </div>
      )}

      {showSaveModal && (
        <div style={modalStyles.overlay}>
          <div style={modalStyles.modal}>
            <h3>Guardar como...</h3>
            <button style={modalStyles.btn} onClick={guardarPDF}>
              PDF
            </button>
            <button style={modalStyles.btn} onClick={guardarXLS}>
              XLS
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

// 🎨 ESTILOS = IGUALES A PayrollCalculate
const styles = {
  container: {
    maxWidth: 700,
    margin: "40px auto",
    fontFamily: "'Roboto', sans-serif",
    textAlign: "center",
  },
  formGroup: { marginBottom: 18, textAlign: "left" },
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

export default ConsultaNomina;
