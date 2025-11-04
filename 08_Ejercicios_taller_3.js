// 79 - Rotación de Matriz 90° horario - Comentado línea por línea
// Función que rota una matriz cuadrada 90 grados en sentido horario
function rotarMatriz90(matriz) {
  // Obtenemos tamaño n
  const n = matriz.length;
  // Creamos nueva matriz n x n con filas vacías
  const rotada = Array.from({ length: n }, () => new Array(n));
  // Recorremos cada celda y la colocamos en su nueva posición
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      // La regla para rotación 90° horario: rotada[j][n-1-i] = matriz[i][j]
      rotada[j][n - 1 - i] = matriz[i][j];
    }
  }
  // Devolvemos la matriz rotada
  return rotada;
}


console.log(rotarMatriz90([[1,2,3],[4,5,6],[7,8,9]]));

module.exports = rotarMatriz90;