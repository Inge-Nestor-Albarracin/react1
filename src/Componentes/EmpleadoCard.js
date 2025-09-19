import React from "react";

const EmpleadoCard = ({ nombre, salario, departamento }) => {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "12px",
        margin: "8px 0",
        background: "#fff",
        boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
      }}
    >
      <h3>{nombre}</h3>
      <p>Departamento: {departamento}</p>
      <p>Salario: ${salario}</p>
    </div>
  );
};

export default EmpleadoCard;
