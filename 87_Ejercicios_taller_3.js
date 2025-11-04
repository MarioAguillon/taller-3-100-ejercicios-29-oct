// 55 - Máximo y Mínimo: Encuentra el valor máximo y mínimo en un array
function maxMin(array) {
    let max = Math.max(...array); // Máximo
    let min = Math.min(...array); // Mínimo
    return { max, min };
}
console.log(maxMin([10,20,5,40,15]));