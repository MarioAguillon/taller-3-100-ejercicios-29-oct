// Ejercicio 38: Sistema de Nómina (salario según tipo de contrato)
function sistemaNomina() { // función principal
  let tipo = 'asalariado'; // 'asalariado' o 'por-hora'
  let horas = 45; // horas trabajadas si aplica
  let salarioBase = 1000; // salario base mensual si aplica
  let pago = 0; // pago calculado
  switch (tipo) { // calcular según tipo
    case 'asalariado': pago = salarioBase; break; // pago fijo mensual
    case 'por-hora': // pago por hora con extras
      let tarifa = 10; // tarifa por hora
      if (horas <= 40) { pago = horas * tarifa; } else { pago = 40 * tarifa + (horas - 40) * tarifa * 1.5; } // cálculo horas extras
      break; // fin case por-hora
    default: console.log('Tipo de contrato no reconocido'); return; // tipo inválido
  } // fin switch
  console.log('Tipo:', tipo, '-> Pago:', pago); // mostrar resultado
} // fin función
sistemaNomina(); // ejecutar ejemplo
