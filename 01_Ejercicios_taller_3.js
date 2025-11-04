// 69 - Combinar Arrays: Combina dos arrays ordenados en uno solo ordenado
function combinarArrays(a, b) {
    return [...a, ...b].sort((x,y) => x-y); // Une y ordena
}
console.log(combinarArrays([1,3,5],[2,4,6]));