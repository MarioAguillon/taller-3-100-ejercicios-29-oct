// 75 - Map de Array - Comentado línea por línea
// Función que transforma cada elemento de un arreglo usando una función transformadora
function mapArray(arr, transform) {
  // Resultado tendrá la misma longitud que arr
  const resultado = new Array(arr.length);
  // Recorremos el arreglo y aplicamos la transformación
  for (let i = 0; i < arr.length; i++) {
    resultado[i] = transform(arr[i], i, arr);
  }
  // Devolvemos el arreglo transformado
  return resultado;
}

console.log(mapArray([1,2,3], x => x * 2)); // [2,4,6]
module.exports = mapArray;