
// Función que encuentra la suma máxima de un subarray contiguo usando el algoritmo de Kadane
function subarrayMaximo(arr) {
  // Si el arreglo está vacío, devolvemos 0
  if (!arr || arr.length === 0) return 0;
  // maxActual llevará la suma del subarray que estamos considerando actualmente
  let maxActual = arr[0];
  // maxGlobal llevará la mayor suma encontrada hasta ahora
  let maxGlobal = arr[0];
  // Recorremos el arreglo desde el segundo elemento
  for (let i = 1; i < arr.length; i++) {
    // Decidimos si extendemos el subarray actual o empezamos uno nuevo en arr[i]
    maxActual = Math.max(arr[i], maxActual + arr[i]);
    // Actualizamos el máximo global si el actual es mayor
    maxGlobal = Math.max(maxGlobal, maxActual);
  }
  // Devolvemos la mayor suma encontrada
  return maxGlobal;
}

// Ejemplo de uso
const resultado = subarrayMaximo([ -2, 1, -3, 4, -1, 2, 1, -5, 4 ]);
console.log(resultado); // 6 (subarray [4, -1, 2, 1])
module.exports = subarrayMaximo;