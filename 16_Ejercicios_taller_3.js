
// Función recursiva que devuelve el n-ésimo número de Fibonacci
function fibonacciRec(n) {
  // Convertimos a entero y validamos que sea >= 0
  n = Math.floor(n);
  if (n < 0) return null;
  // Caso base: fib(0) = 0, fib(1) = 1
  if (n === 0) return 0;
  if (n === 1) return 1;
  // Llamadas recursivas para obtener los dos anteriores
  return fibonacciRec(n - 1) + fibonacciRec(n - 2);
}



// Prueba para los primeros números de Fibonacci
console.log("Fib(0) es:", fibonacciRec(0));   // Debería ser: 0
console.log("Fib(1) es:", fibonacciRec(1));   // Debería ser: 1
console.log("Fib(5) es:", fibonacciRec(5));   // Debería ser: 5
console.log("Fib(10) es:", fibonacciRec(10)); // Debería ser: 55

