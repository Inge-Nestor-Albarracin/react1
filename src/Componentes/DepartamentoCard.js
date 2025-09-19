import React from "react";

const DepartamentoCard = ({
  nombre,
  totalEmpleados,
  salarioPromedio,
  salarioTotal,
}) => {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "12px",
        padding: "16px",
        margin: "12px",
        background: "#f9f9f9",
        boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
        width: "250px",
        textAlign: "center",
      }}
    >
      <h2 style={{ margin: "0 0 8px" }}>{nombre}</h2>
      <p style={{ margin: "6px 0" }}>
        <strong>Total empleados:</strong> {totalEmpleados}
      </p>
      <p style={{ margin: "6px 0" }}>
        <strong>Salario Promedio:</strong> ${salarioPromedio.toFixed(2)}
      </p>
      <p style={{ margin: "6px 0" }}>
        <strong>Salario Total:</strong> ${salarioTotal}
      </p>
    </div>
  );
};

export default DepartamentoCard;
