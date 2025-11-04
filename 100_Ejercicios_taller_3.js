// 67 - Diagonal Principal: Suma los elementos de la diagonal principal de una matriz
function sumaDiagonal(matriz) {
    return matriz.reduce((suma, fila, i) => suma + fila[i], 0); // Suma elementos donde fila=columna
}
console.log(sumaDiagonal([[1,2,3],[4,5,6],[7,8,9]]));