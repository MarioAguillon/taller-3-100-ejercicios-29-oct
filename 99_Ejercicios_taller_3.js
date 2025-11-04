// 66 - Matriz Transpuesta: Calcula la transpuesta de una matriz
function transpuesta(matriz) {
    return matriz[0].map((_, col) => matriz.map(row => row[col])); // Intercambia filas y columnas
}
console.log(transpuesta([[1,2,3],[4,5,6]]));