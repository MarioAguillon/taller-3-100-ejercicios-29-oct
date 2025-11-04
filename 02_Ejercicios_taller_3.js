// 70 - Elementos Faltantes: Encuentra números faltantes en una secuencia
function elementosFaltantes(array) {
    let faltantes = [];
    let min = Math.min(...array), max = Math.max(...array);
    for (let i = min; i <= max; i++) {
        if (!array.includes(i)) faltantes.push(i); // Agrega si falta
    }
    return faltantes;
}
console.log(elementosFaltantes([1,2,4,6]));