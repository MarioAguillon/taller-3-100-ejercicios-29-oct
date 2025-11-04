// Ejercicio 31: Calculadora de Impuestos
function calculadoraImpuestos() { // función principal
  let ingreso = 45000; // ingreso anual del contribuyente
  let impuesto = 0; // variable para almacenar el impuesto calculado
  if (ingreso <= 10000) { // tramo exento
    impuesto = 0; // sin impuesto para ingresos menores o iguales a 10000
  } else if (ingreso <= 30000) { // tramo intermedio
    impuesto = (ingreso - 10000) * 0.10; // 10% sobre lo que excede 10000
  } else { // tramo superior
    impuesto = (20000) * 0.10 + (ingreso - 30000) * 0.20; // 10% primer tramo + 20% sobre restante
  } // fin cálculo por tramos
  console.log('Ingreso:', ingreso, '-> Impuesto:', impuesto.toFixed(2)); // mostrar resultado
} // fin función
calculadoraImpuestos(); // ejecutar ejemplo
