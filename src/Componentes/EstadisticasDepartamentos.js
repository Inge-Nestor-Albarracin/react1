import React from "react";
import DepartamentoCard from "./DepartamentoCard";

const EstadisticasDepartamentos = ({ empleados }) => {
  const calcularEstadisticas = () => {
    const statsPorDepartamento = {};

    empleados.forEach((empleado) => {
      const { departamento, salario } = empleado;

      if (!statsPorDepartamento[departamento]) {
        statsPorDepartamento[departamento] = {
          totalEmpleados: 0,
          salarioTotal: 0,
          salarioPromedio: 0,
        };
      }

      statsPorDepartamento[departamento].totalEmpleados++;
      statsPorDepartamento[departamento].salarioTotal += salario;
    });

    // Calcular promedios
    Object.keys(statsPorDepartamento).forEach((dep) => {
      const stats = statsPorDepartamento[dep];
      stats.salarioPromedio = stats.salarioTotal / stats.totalEmpleados;
    });

    return statsPorDepartamento;
  };

  const estadisticas = calcularEstadisticas();
  const departamentos = Object.keys(estadisticas);

  return (
    <div className="estadisticas-container">
      {departamentos.map((dep) => (
        <DepartamentoCard
          key={dep}
          nombre={dep}
          totalEmpleados={estadisticas[dep].totalEmpleados}
          salarioPromedio={estadisticas[dep].salarioPromedio}
          salarioTotal={estadisticas[dep].salarioTotal}
        />
      ))}
    </div>
  );
};

export default EstadisticasDepartamentos;
