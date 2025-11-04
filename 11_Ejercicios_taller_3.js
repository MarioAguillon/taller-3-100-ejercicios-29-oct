
// Conjunto de funciones simples para operaciones básicas
function sumar(a, b) {
  // Convertimos a números por seguridad
  return Number(a) + Number(b);
}
function restar(a, b) {
  return Number(a) - Number(b);
}
function multiplicar(a, b) {
  return Number(a) * Number(b);
}
function dividir(a, b) {
  // Si b es 0 devolvemos null para indicar operación inválida
  if (Number(b) === 0) return null;
  return Number(a) / Number(b);
}
// --- Bloque para probar las funciones ---

console.log("Suma de 5 y 3:", sumar(5, 3));        // Debería mostrar: 8
console.log("Resta de 10 y 4:", restar(10, 4));    // Debería mostrar: 6
console.log("Multiplicación de 6 y 7:", multiplicar(6, 7)); // Debería mostrar: 42
console.log("División de 20 y 5:", dividir(20, 5));  // Debería mostrar: 4
console.log("División por cero:", dividir(10, 0));   // Debería mostrar: null

