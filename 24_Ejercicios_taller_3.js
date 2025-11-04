// 95 - Búsqueda binaria en arreglo ordenado 
// Función que busca un 'target' en un arreglo ordenado y devuelve el índice o -1
function busquedaBinaria(arr, target) {
  let left = 0;
  let right = arr.length - 1;
  // Mientras haya rango válido
  while (left <= right) {
    // Tomamos el punto medio
    const mid = Math.floor((left + right) / 2);
    // Comparamos el valor medio con el target
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  // Si no encontramos devolvemos -1
  return -1;
}


const arreglo = [1, 2, 3, 4, 5];
console.log("Buscar el '3' en [1, 2, 3, 4, 5]:", busquedaBinaria(arreglo, 3)); // Esperamos: 2 (índice)
console.log("Buscar el '9' en [1, 2, 3, 4, 5]:", busquedaBinaria(arreglo, 9)); // Esperamos: -1 (no encontrado)

module.exports = busquedaBinaria;