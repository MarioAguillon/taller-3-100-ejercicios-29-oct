// 74 - Filtrar Array - Comentado línea por línea
// Función que filtra elementos según un criterio (callback) y devuelve los coincidentes
function filtrarArray(arr, criterioCallback) {
  // Resultado donde guardaremos los elementos que pasen el criterio
  const resultado = [];
  // Recorremos cada elemento del arreglo
  for (let i = 0; i < arr.length; i++) {
    // Si el callback devuelve true, añadimos el elemento al resultado
    if (criterioCallback(arr[i], i, arr)) {
      resultado.push(arr[i]);
    }
  }
  // Devolvemos el arreglo filtrado
  return resultado;
}

// Ejemplo
console.log(filtrarArray([1,2,3,4], x => x % 2 === 0)); // [2,4]
module.exports = filtrarArray;