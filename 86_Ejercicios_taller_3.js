// 54 - Ordenamiento Burbuja: Ordena un array usando el método burbuja
function burbuja(array) {
    let n = array.length;
    for (let i = 0; i < n; i++) { // Pasadas
        for (let j = 0; j < n - 1; j++) { // Comparaciones
            if (array[j] > array[j + 1]) { // Intercambio si es mayor
                let temp = array[j];
                array[j] = array[j + 1];
                array[j + 1] = temp;
            }
        }
    }
    return array;
}
console.log(burbuja([5,3,8,4,2]));