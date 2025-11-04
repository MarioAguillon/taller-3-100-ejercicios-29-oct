// 78 - Simetría de Matriz - Comentado línea por línea
// Función que verifica si una matriz cuadrada es simétrica (A === A^T)
function esSimetrica(matriz) {
  // Si no es arreglo o está vacía o no es cuadrada, devolvemos false
  if (!Array.isArray(matriz) || matriz.length === 0) return false;
  const n = matriz.length;
  // Verificamos que cada fila tenga longitud n
  for (let i = 0; i < n; i++) {
    if (!Array.isArray(matriz[i]) || matriz[i].length !== n) return false;
  }
  // Recorremos solo la mitad superior para comparar con la inferior
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      // Si elemento (i,j) no es igual a (j,i), no es simétrica
      if (matriz[i][j] !== matriz[j][i]) return false;
    }
  }
  // Si pasó todas las comprobaciones, es simétrica
  return true;
}

console.log(esSimetrica([[1,2,3],[2,5,6],[3,6,9]])); // true
module.exports = esSimetrica;