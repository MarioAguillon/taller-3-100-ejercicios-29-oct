// 61 - Suma de Elementos: Calcula la suma de todos los elementos de un array
function sumaElementos(array) { // función principal
    return array.reduce((a,b) => a+b, 0); // Suma acumulada con reduce
}
console.log(sumaElementos([1,2,3,4,5])); // ejemplo