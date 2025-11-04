// 51 - Suma de Matrices: Suma dos matrices de igual dimensión
function sumarMatrices(matrizA, matrizB) {
    let resultado = [];
    for (let i = 0; i < matrizA.length; i++) { // Recorre las filas
        resultado[i] = [];
        for (let j = 0; j < matrizA[0].length; j++) { // Recorre las columnas
            resultado[i][j] = matrizA[i][j] + matrizB[i][j]; // Suma elemento a elemento
        }
    }
    return resultado;
}
console.log(sumarMatrices([[1,2],[3,4]], [[5,6],[7,8]]));