// 76 - Reduce de Array - Comentado línea por línea
// Implementación simple de reduce que acumula un valor usando un callback
function reduceArray(arr, reducer, inicial) {
  // Empezamos con el valor inicial proporcionado
  let acumulador = inicial;
  // Recorremos cada elemento y actualizamos el acumulador
  for (let i = 0; i < arr.length; i++) {
    acumulador = reducer(acumulador, arr[i], i, arr);
  }
  // Devolvemos el valor acumulado final
  return acumulador;
}


console.log(reduceArray([1,2,3,4], (acc, v) => acc + v, 0)); // 10
module.exports = reduceArray;