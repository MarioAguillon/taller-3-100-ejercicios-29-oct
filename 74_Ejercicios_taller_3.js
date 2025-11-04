// Ejercicio 43: Factorial usando bucle for
function factorial(n) { // función recibe número n
  let resultado = 1; // inicializar factorial
  for (let i = 1; i <= n; i++) { // bucle de 1 a n
    resultado *= i; // multiplicar acumulado por i
  } // fin for
  console.log('Factorial de ' + n + ' = ' + resultado); // mostrar resultado
} // fin función
factorial(5); // ejemplo con n=5
