// 72 - Pares que suman - Comentado línea por línea
// Función que encuentra todos los pares de índices cuyos valores suman 'target'
function paresQueSuman(arr, target) {
  // Resultado será un arreglo de pares [i, j]
  const resultado = [];
  // Mapa para almacenar valor -> último índice encontrado
  const mapa = new Map();
  // Recorremos cada elemento del arreglo
  for (let i = 0; i < arr.length; i++) {
    // Complemento que necesitamos para sumar target
    const complemento = target - arr[i];
    // Si en el mapa existe el complemento, añadimos el par
    if (mapa.has(complemento)) {
      // Podemos añadir tantas veces como apariciones tenga el complemento
      resultado.push([mapa.get(complemento), i]);
    }
    // Guardamos/actualizamos el índice del valor actual
    mapa.set(arr[i], i);
  }
  // Devolvemos los pares de índices encontrados
  return resultado;
}

// Ejemplo
console.log(paresQueSuman([2, 7, 11, 15], 9)); // [[0,1]]
module.exports = paresQueSuman;