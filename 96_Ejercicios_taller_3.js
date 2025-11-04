// 63 - Rotación de Array: Rota los elementos de un array k posiciones
function rotarArray(array, k) {
    k = k % array.length; // Ajusta k al tamaño
    return array.slice(-k).concat(array.slice(0, -k)); // Reorganiza los elementos
}
console.log(rotarArray([1,2,3,4,5], 2));