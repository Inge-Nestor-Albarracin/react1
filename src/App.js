import React from "react";
import EmpleadoCard from "./Componentes/EmpleadoCard";
import EstadisticasDepartamentos from "./Componentes/EstadisticasDepartamentos";
import "./styles.css";

export default function App() {
  const empleados = [
    { id: 1, nombre: "Ana García", salario: 2500, departamento: "Ventas" },
    {
      id: 2,
      nombre: "Carlos Pérez",
      salario: 3000,
      departamento: "Tecnología",
    },
    {
      id: 3,
      nombre: "Lucía Gómez",
      salario: 2800,
      departamento: "Recursos Humanos",
    },
    {
      id: 4,
      nombre: "Jorge Ramírez",
      salario: 3200,
      departamento: "Marketing",
    },
    { id: 5, nombre: "María Torres", salario: 2900, departamento: "Finanzas" },
    {
      id: 6,
      nombre: "Pedro Castillo",
      salario: 3100,
      departamento: "Logística",
    },
    {
      id: 7,
      nombre: "Sofía Morales",
      salario: 2700,
      departamento: "Atención al Cliente",
    },
    {
      id: 8,
      nombre: "Andrés Fernández",
      salario: 3300,
      departamento: "Tecnología",
    },
    { id: 9, nombre: "Camila Rojas", salario: 2600, departamento: "Ventas" },
    {
      id: 10,
      nombre: "Felipe Herrera",
      salario: 3500,
      departamento: "Gerencia",
    },
  ];

  return (
    <div className="App">
      <h1>Lista de empleados</h1>

      <EstadisticasDepartamentos empleados={empleados} />

      <div className="empleados-container">
        {empleados.map((empleado) => (
          <EmpleadoCard
            key={empleado.id}
            nombre={empleado.nombre}
            salario={empleado.salario}
            departamento={empleado.departamento}
          />
        ))}
      </div>
    </div>
  );
}
