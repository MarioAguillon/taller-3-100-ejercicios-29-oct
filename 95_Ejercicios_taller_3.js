// 62 - Elementos Únicos: Encuentra elementos que no se repiten en un array
function elementosUnicos(array) {  // función principal
    return array.filter((item, index) => array.indexOf(item) === array.lastIndexOf(item)); // Solo aparecen una vez
}
console.log(elementosUnicos([1,2,2,3,4,4,5]));