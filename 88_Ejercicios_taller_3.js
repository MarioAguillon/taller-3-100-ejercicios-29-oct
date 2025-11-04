// 56 - Promedio de Array: Calcula el promedio de los elementos de un array
function promedio(array) {
    let suma = array.reduce((a,b) => a+b, 0); // Suma todos los elementos
    return suma / array.length; // Divide por la cantidad
}
console.log(promedio([10,20,30,40]));