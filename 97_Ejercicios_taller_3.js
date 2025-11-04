// 64 - Unión e Intersección: Encuentra unión e intersección de dos arrays
function union(a, b) {
    return [...new Set([...a, ...b])]; // Unión con Set
}
function interseccion(a, b) { // función principal
    return a.filter(x => b.includes(x)); // Elementos comunes
}
console.log(union([1,2,3],[3,4,5]));
console.log(interseccion([1,2,3],[3,4,5]));