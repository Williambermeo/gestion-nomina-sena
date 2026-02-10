// Importo React y los hooks necesarios
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const API_EMPLEADOS = "http://localhost:8080/api/empleados";
const API_VENTAS = "http://localhost:8080/api/ventas";

// Mapa de conversión
const tipoIdMap = {
  CC: "Cédula",
  CE: "Cédula de extranjería",
  PPT: "PPT",
  PAS: "Pasaporte",
  SC: "Salvoconducto",
};

function SalesConsult() {
  const navigate = useNavigate();

  // Estados del formulario
  const [tipoId, setTipoId] = useState("");
  const [idEmpleado, setIdEmpleado] = useState("");
  const [fechaDesde, setFechaDesde] = useState("");
  const [fechaHasta, setFechaHasta] = useState("");

  // Estados de resultado
  const [consultaHecha, setConsultaHecha] = useState(false);
  const [resultado, setResultado] = useState(null);
  const [notFound, setNotFound] = useState(false);

  // 🔎 CONSULTAR VENTAS (BACKEND REAL)
  const consultarVentas = async () => {
    if (!tipoId || !idEmpleado) {
      alert("Debe seleccionar tipo y número de identificación");
      return;
    }
    if (!fechaDesde || !fechaHasta) {
      alert("Debe seleccionar fecha desde y hasta");
      return;
    }
    if (fechaDesde > fechaHasta) {
      alert("La fecha desde no puede ser mayor que la fecha hasta");
      return;
    }

    // CONVERSIÓN CORRECTA DEL TIPO
    const tipoTexto = tipoIdMap[tipoId] || tipoId;

    try {
      // Buscar empleado
      const resEmpleado = await fetch(
        `${API_EMPLEADOS}/buscar?tipo=${encodeURIComponent(
          tipoTexto
        )}&identificacion=${encodeURIComponent(idEmpleado)}`,
        {
          headers: {
            "Rol": sessionStorage.getItem("rol"),
          }
        }
      );

      if (!resEmpleado.ok) {
        setNotFound(true);
        setTimeout(() => setNotFound(false), 2500);
        return;
      }

      const empleado = await resEmpleado.json();

      // Consultar ventas por rango
      const resVentas = await fetch(
        `${API_VENTAS}/empleado/${empleado.id}/rango?desde=${fechaDesde}&hasta=${fechaHasta}`,
        {
          headers: {
            "Rol": sessionStorage.getItem("rol"),
          }
        }
      );

      if (!resVentas.ok) {
        alert("Error al consultar ventas, Verifique Permisos");
        return;
      }

      const ventas = await resVentas.json();

      if (ventas.length === 0) {
        alert("No se encontraron ventas en el rango indicado");
        return;
      }

      // Calcular total
      const total = ventas.reduce(
        (acc, v) => acc + (v.subtotal || 0),
        0
      );

      setResultado({ empleado, ventas, total });
      setConsultaHecha(true);

    } catch (error) {
      console.error(error);
      alert("Error al conectar con el servidor");
    }
  };

  const cancelar = () => navigate("/sales");

  const volverAtras = () => {
    setConsultaHecha(false);
    setResultado(null);
  };

  return (
    <div style={styles.container}>
      <h1>Consultar Ventas</h1>

      {!consultaHecha && (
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
            type="text"
            value={idEmpleado}
            onChange={(e) => setIdEmpleado(e.target.value)}
          />

          <label>Fecha Desde:</label>
          <input
            style={styles.input}
            type="date"
            value={fechaDesde}
            onChange={(e) => setFechaDesde(e.target.value)}
          />

          <label>Fecha Hasta:</label>
          <input
            style={styles.input}
            type="date"
            value={fechaHasta}
            onChange={(e) => setFechaHasta(e.target.value)}
          />

          <div style={styles.buttonsRow}>
            <button style={styles.button} onClick={consultarVentas}>
              Consultar
            </button>
            <button style={styles.buttonCancel} onClick={cancelar}>
              Cancelar
            </button>
          </div>

          {notFound && (
            <p style={styles.notFound}>Empleado no encontrado.</p>
          )}
        </div>
      )}

      {consultaHecha && resultado && (
        <div style={styles.resumen}>
          <h2>Resultados de la Consulta</h2>

          <p>
            <strong>Empleado:</strong>{" "}
            {[resultado.empleado.primerNombre,
              resultado.empleado.segundoNombre,
              resultado.empleado.primerApellido,
              resultado.empleado.segundoApellido]
              .filter(Boolean)
              .join(" ")}
          </p>

          <p><strong>Tipo ID:</strong> {resultado.empleado.tipoIdentificacion}</p>
          <p><strong>Número ID:</strong> {resultado.empleado.identificacion}</p>
          <p><strong>Cargo:</strong> {resultado.empleado.cargo}</p>
          <p><strong>Dependencia:</strong> {resultado.empleado.dependencia}</p>

          <table style={styles.table}>
            <thead>
              <tr>
                <th>Fecha</th>
                <th>Producto</th>
                <th>Unidades</th>
                <th>Valor Unidad</th>
                <th>Subtotal</th>
              </tr>
            </thead>
            <tbody>
              {resultado.ventas.map((v, i) => (
                <tr key={i}>
                  <td>{v.fecha}</td>
                  <td>{v.producto}</td>
                  <td>{v.unidades}</td>
                  <td>${v.valorUnidad.toFixed(2)}</td>
                  <td>${v.subtotal.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h3>Total: ${resultado.total.toFixed(2)}</h3>

          <button style={styles.button} onClick={volverAtras}>
            Atrás
          </button>
        </div>
      )}
    </div>
  );
}

// ESTILOS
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
    gap: 10,
    maxWidth: 300,
    margin: "0 auto",
  },
  input: {
    padding: 8,
    borderRadius: 5,
    border: "1px solid #ccc",
  },
  buttonsRow: {
    display: "flex",
    justifyContent: "center",
    gap: 10,
    marginTop: 15,
  },
  button: {
    padding: "12px 20px",
    backgroundColor: "#00bcd4",
    color: "white",
    border: "none",
    borderRadius: 5,
    cursor: "pointer",
  },
  buttonCancel: {
    padding: "12px 20px",
    backgroundColor: "#c62828",
    color: "white",
    border: "none",
    borderRadius: 5,
    cursor: "pointer",
  },
  resumen: {
    textAlign: "left",
    backgroundColor: "#f0f4c3",
    padding: 20,
    borderRadius: 8,
    marginTop: 30,
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginBottom: 20,
  },
  notFound: {
    color: "red",
    fontWeight: "bold",
  },
};

export default SalesConsult;
