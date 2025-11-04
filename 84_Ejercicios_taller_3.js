// 52 - Multiplicación de Matrices: Multiplica dos matrices válidas
function multiplicarMatrices(matrizA, matrizB) { // función principal
    let filasA = matrizA.length, columnasA = matrizA[0].length; // Dimensiones A
    let filasB = matrizB.length, columnasB = matrizB[0].length;
    if (columnasA !== filasB) return null; // Validar dimensiones
    let resultado = []; // matriz resultado
    for (let i = 0; i < filasA; i++) { // Filas de A
        resultado[i] = [];  // inicializar fila
        for (let j = 0; j < columnasB; j++) { // Columnas de B
            let suma = 0;  // inicializar suma
            for (let k = 0; k < columnasA; k++) { // Recorre elementos
                suma += matrizA[i][k] * matrizB[k][j];  // multiplica y acumular
            }
            resultado[i][j] = suma; // asignar suma de resultado
        }
    }
    return resultado;  // revolver matriz resultante
}
console.log(multiplicarMatrices([[1,2],[3,4]], [[5,6],[7,8]]));  // muestrar ejemplo