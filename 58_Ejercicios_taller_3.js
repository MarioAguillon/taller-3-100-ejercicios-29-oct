// Ejercicio 28: Calculadora de Salario
// Comentario: Calcula salario según horas trabajadas y tipo de empleado usando switch.
// Comentario: Cambia 'tipo' y 'horas' para probar distintos escenarios.

// Definimos la función principal
function calculadoraSalario() {
  // Tipo de empleado: 'asalariado' o 'por-hora'
  let tipo = 'por-hora';
  // Horas trabajadas (si aplica)
  let horas = 45;
  // Salario base (si aplica)
  let salarioBase = 1000;
  // Salario resultante
  let salario = 0;
  // Usamos switch para calcular según tipo
  switch (tipo) {
    // Empleado asalariado (paga fija mensual)
    case 'asalariado':
      // Asignamos salario base
      salario = salarioBase;
      break;
    // Empleado por hora (incluye horas extras si >40)
    case 'por-hora':
      // Tarifa por hora (ejemplo)
      let tarifa = 10;
      // Si hay horas extras (>40), se pagan 1.5x por hora extra
      if (horas <= 40) {
        salario = horas * tarifa;
      } else {
        // Calculamos horas normales y extras
        let normales = 40;
        let extras = horas - normales;
        salario = normales * tarifa + extras * tarifa * 1.5;
      }
      break;
    // Por defecto tipo no reconocido
    default:
      console.log('Tipo de empleado no reconocido.');
      return;
  }
  // Mostramos el salario calculado
  console.log('Tipo:', tipo, '-> Salario:', salario);
}

// Ejecutamos la función
calculadoraSalario();
