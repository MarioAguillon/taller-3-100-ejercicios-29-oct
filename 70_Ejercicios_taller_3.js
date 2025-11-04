// Ejercicio 37: Conversor de Bases (decimal ↔ binario ↔ hexadecimal)
function conversorBases() { // función principal
  let decimal = 255; // número decimal de ejemplo
  let binario = decimal.toString(2); // convertir decimal a binario
  let hexadecimal = decimal.toString(16); // convertir decimal a hexadecimal
  let desdeBin = parseInt('11111111', 2); // convertir binario a decimal
  let desdeHex = parseInt('ff', 16); // convertir hexadecimal a decimal
  console.log('Decimal:', decimal, '-> Binario:', binario, '-> Hex:', hexadecimal); // mostrar conversiones
  console.log('Desde binario 11111111 ->', desdeBin, 'Desde hex ff ->', desdeHex); // mostrar reversos
} // fin función
conversorBases(); // ejecutar ejemplo
