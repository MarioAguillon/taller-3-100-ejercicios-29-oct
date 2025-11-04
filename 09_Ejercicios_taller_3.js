
// Función que encuentra si existe al menos un camino de '0' conectando inicio (0,0) con fin (n-1,m-1)
// Se considera movimiento en 4 direcciones y las celdas con valor 1 son obstáculos
function existeCamino(matriz) {
  // Validaciones básicas
  if (!Array.isArray(matriz) || matriz.length === 0) return false;
  const n = matriz.length;
  const m = matriz[0].length;
  // Si inicio o fin están bloqueados, no hay camino
  if (matriz[0][0] === 1 || matriz[n - 1][m - 1] === 1) return false;
  // Cola para BFS y matriz de visitados
  const cola = [[0, 0]];
  const visitado = Array.from({ length: n }, () => new Array(m).fill(false));
  visitado[0][0] = true;
  // Direcciones (arriba, abajo, izquierda, derecha)
  const dirs = [[-1,0],[1,0],[0,-1],[0,1]];
  // BFS
  while (cola.length) {
    const [x, y] = cola.shift();
    // Si llegamos a la meta devolvemos true
    if (x === n - 1 && y === m - 1) return true;
    // Revisamos vecinos
    for (const [dx, dy] of dirs) {
      const nx = x + dx;
      const ny = y + dy;
      // Verificamos límites y que no sea obstáculo ni visitado
      if (nx >= 0 && nx < n && ny >= 0 && ny < m && !visitado[nx][ny] && matriz[nx][ny] === 0) {
        visitado[nx][ny] = true;
        cola.push([nx, ny]);
      }
    }
  }
  // Si BFS termina sin encontrar la meta, no hay camino
  return false;
}


console.log(existeCamino([[0,1,0],[0,0,0],[1,0,0]])); // true
module.exports = existeCamino;