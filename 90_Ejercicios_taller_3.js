// 77 - Matriz Identidad - Comentado línea por línea
// Función que genera una matriz identidad de tamaño n (n x n)
function matrizIdentidad(n) {
  // Creamos la matriz resultado como arreglo de arreglos
  const matriz = [];
  // Recorremos las filas
  for (let i = 0; i < n; i++) {
    // Creamos una fila con n ceros
    const fila = new Array(n).fill(0);
    // Colocamos 1 en la diagonal principal
    fila[i] = 1;
    // Añadimos la fila a la matriz
    matriz.push(fila);
  }
  // Devolvemos la matriz identidad
  return matriz;
}

console.log(matrizIdentidad(3)); // [[1,0,0],[0,1,0],[0,0,1]]
module.exports = matrizIdentidad;